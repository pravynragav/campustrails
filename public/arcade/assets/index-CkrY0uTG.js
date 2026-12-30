(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const d of u.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function s(l){if(l.ep)return;l.ep=!0;const u=i(l);fetch(l.href,u)}})();var ip={exports:{}},Gl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var h_;function ob(){if(h_)return Gl;h_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,u){var d=null;if(u!==void 0&&(d=""+u),l.key!==void 0&&(d=""+l.key),"key"in l){u={};for(var h in l)h!=="key"&&(u[h]=l[h])}else u=l;return l=u.ref,{$$typeof:o,type:s,key:d,ref:l!==void 0?l:null,props:u}}return Gl.Fragment=e,Gl.jsx=i,Gl.jsxs=i,Gl}var p_;function lb(){return p_||(p_=1,ip.exports=ob()),ip.exports}var g=lb(),ap={exports:{}},Mt={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var m_;function cb(){if(m_)return Mt;m_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),v=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),E=Symbol.iterator;function T(O){return O===null||typeof O!="object"?null:(O=E&&O[E]||O["@@iterator"],typeof O=="function"?O:null)}var L={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},b=Object.assign,M={};function A(O,ie,Ae){this.props=O,this.context=ie,this.refs=M,this.updater=Ae||L}A.prototype.isReactComponent={},A.prototype.setState=function(O,ie){if(typeof O!="object"&&typeof O!="function"&&O!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,O,ie,"setState")},A.prototype.forceUpdate=function(O){this.updater.enqueueForceUpdate(this,O,"forceUpdate")};function P(){}P.prototype=A.prototype;function w(O,ie,Ae){this.props=O,this.context=ie,this.refs=M,this.updater=Ae||L}var z=w.prototype=new P;z.constructor=w,b(z,A.prototype),z.isPureReactComponent=!0;var R=Array.isArray;function y(){}var C={H:null,A:null,T:null,S:null},B=Object.prototype.hasOwnProperty;function I(O,ie,Ae){var Ne=Ae.ref;return{$$typeof:o,type:O,key:ie,ref:Ne!==void 0?Ne:null,props:Ae}}function V(O,ie){return I(O.type,ie,O.props)}function H(O){return typeof O=="object"&&O!==null&&O.$$typeof===o}function k(O){var ie={"=":"=0",":":"=2"};return"$"+O.replace(/[=:]/g,function(Ae){return ie[Ae]})}var j=/\/+/g;function Q(O,ie){return typeof O=="object"&&O!==null&&O.key!=null?k(""+O.key):ie.toString(36)}function W(O){switch(O.status){case"fulfilled":return O.value;case"rejected":throw O.reason;default:switch(typeof O.status=="string"?O.then(y,y):(O.status="pending",O.then(function(ie){O.status==="pending"&&(O.status="fulfilled",O.value=ie)},function(ie){O.status==="pending"&&(O.status="rejected",O.reason=ie)})),O.status){case"fulfilled":return O.value;case"rejected":throw O.reason}}throw O}function q(O,ie,Ae,Ne,Te){var ke=typeof O;(ke==="undefined"||ke==="boolean")&&(O=null);var ee=!1;if(O===null)ee=!0;else switch(ke){case"bigint":case"string":case"number":ee=!0;break;case"object":switch(O.$$typeof){case o:case e:ee=!0;break;case _:return ee=O._init,q(ee(O._payload),ie,Ae,Ne,Te)}}if(ee)return Te=Te(O),ee=Ne===""?"."+Q(O,0):Ne,R(Te)?(Ae="",ee!=null&&(Ae=ee.replace(j,"$&/")+"/"),q(Te,ie,Ae,"",function(Qe){return Qe})):Te!=null&&(H(Te)&&(Te=V(Te,Ae+(Te.key==null||O&&O.key===Te.key?"":(""+Te.key).replace(j,"$&/")+"/")+ee)),ie.push(Te)),1;ee=0;var ae=Ne===""?".":Ne+":";if(R(O))for(var Le=0;Le<O.length;Le++)Ne=O[Le],ke=ae+Q(Ne,Le),ee+=q(Ne,ie,Ae,ke,Te);else if(Le=T(O),typeof Le=="function")for(O=Le.call(O),Le=0;!(Ne=O.next()).done;)Ne=Ne.value,ke=ae+Q(Ne,Le++),ee+=q(Ne,ie,Ae,ke,Te);else if(ke==="object"){if(typeof O.then=="function")return q(W(O),ie,Ae,Ne,Te);throw ie=String(O),Error("Objects are not valid as a React child (found: "+(ie==="[object Object]"?"object with keys {"+Object.keys(O).join(", ")+"}":ie)+"). If you meant to render a collection of children, use an array instead.")}return ee}function ne(O,ie,Ae){if(O==null)return O;var Ne=[],Te=0;return q(O,Ne,"","",function(ke){return ie.call(Ae,ke,Te++)}),Ne}function Z(O){if(O._status===-1){var ie=O._result,Ae=ie();Ae.then(function(Ne){(O._status===0||O._status===-1)&&(O._status=1,O._result=Ne,Ae.status===void 0&&(Ae.status="fulfilled",Ae.value=Ne))},function(Ne){(O._status===0||O._status===-1)&&(O._status=2,O._result=Ne,Ae.status===void 0&&(Ae.status="rejected",Ae.reason=Ne))}),O._status===-1&&(O._status=0,O._result=Ae)}if(O._status===1)return O._result.default;throw O._result}var le=typeof reportError=="function"?reportError:function(O){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var ie=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof O=="object"&&O!==null&&typeof O.message=="string"?String(O.message):String(O),error:O});if(!window.dispatchEvent(ie))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",O);return}console.error(O)};function be(O){var ie=C.T,Ae={};Ae.types=ie!==null?ie.types:null,C.T=Ae;try{var Ne=O(),Te=C.S;Te!==null&&Te(Ae,Ne),typeof Ne=="object"&&Ne!==null&&typeof Ne.then=="function"&&Ne.then(y,le)}catch(ke){le(ke)}finally{ie!==null&&Ae.types!==null&&(ie.types=Ae.types),C.T=ie}}function Pe(O){var ie=C.T;if(ie!==null){var Ae=ie.types;Ae===null?ie.types=[O]:Ae.indexOf(O)===-1&&Ae.push(O)}else be(Pe.bind(null,O))}var lt={map:ne,forEach:function(O,ie,Ae){ne(O,function(){ie.apply(this,arguments)},Ae)},count:function(O){var ie=0;return ne(O,function(){ie++}),ie},toArray:function(O){return ne(O,function(ie){return ie})||[]},only:function(O){if(!H(O))throw Error("React.Children.only expected to receive a single React element child.");return O}};return Mt.Activity=v,Mt.Children=lt,Mt.Component=A,Mt.Fragment=i,Mt.Profiler=l,Mt.PureComponent=w,Mt.StrictMode=s,Mt.Suspense=p,Mt.ViewTransition=x,Mt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=C,Mt.__COMPILER_RUNTIME={__proto__:null,c:function(O){return C.H.useMemoCache(O)}},Mt.addTransitionType=Pe,Mt.cache=function(O){return function(){return O.apply(null,arguments)}},Mt.cacheSignal=function(){return null},Mt.cloneElement=function(O,ie,Ae){if(O==null)throw Error("The argument must be a React element, but you passed "+O+".");var Ne=b({},O.props),Te=O.key;if(ie!=null)for(ke in ie.key!==void 0&&(Te=""+ie.key),ie)!B.call(ie,ke)||ke==="key"||ke==="__self"||ke==="__source"||ke==="ref"&&ie.ref===void 0||(Ne[ke]=ie[ke]);var ke=arguments.length-2;if(ke===1)Ne.children=Ae;else if(1<ke){for(var ee=Array(ke),ae=0;ae<ke;ae++)ee[ae]=arguments[ae+2];Ne.children=ee}return I(O.type,Te,Ne)},Mt.createContext=function(O){return O={$$typeof:d,_currentValue:O,_currentValue2:O,_threadCount:0,Provider:null,Consumer:null},O.Provider=O,O.Consumer={$$typeof:u,_context:O},O},Mt.createElement=function(O,ie,Ae){var Ne,Te={},ke=null;if(ie!=null)for(Ne in ie.key!==void 0&&(ke=""+ie.key),ie)B.call(ie,Ne)&&Ne!=="key"&&Ne!=="__self"&&Ne!=="__source"&&(Te[Ne]=ie[Ne]);var ee=arguments.length-2;if(ee===1)Te.children=Ae;else if(1<ee){for(var ae=Array(ee),Le=0;Le<ee;Le++)ae[Le]=arguments[Le+2];Te.children=ae}if(O&&O.defaultProps)for(Ne in ee=O.defaultProps,ee)Te[Ne]===void 0&&(Te[Ne]=ee[Ne]);return I(O,ke,Te)},Mt.createRef=function(){return{current:null}},Mt.forwardRef=function(O){return{$$typeof:h,render:O}},Mt.isValidElement=H,Mt.lazy=function(O){return{$$typeof:_,_payload:{_status:-1,_result:O},_init:Z}},Mt.memo=function(O,ie){return{$$typeof:m,type:O,compare:ie===void 0?null:ie}},Mt.startTransition=be,Mt.unstable_useCacheRefresh=function(){return C.H.useCacheRefresh()},Mt.use=function(O){return C.H.use(O)},Mt.useActionState=function(O,ie,Ae){return C.H.useActionState(O,ie,Ae)},Mt.useCallback=function(O,ie){return C.H.useCallback(O,ie)},Mt.useContext=function(O){return C.H.useContext(O)},Mt.useDebugValue=function(){},Mt.useDeferredValue=function(O,ie){return C.H.useDeferredValue(O,ie)},Mt.useEffect=function(O,ie){return C.H.useEffect(O,ie)},Mt.useEffectEvent=function(O){return C.H.useEffectEvent(O)},Mt.useId=function(){return C.H.useId()},Mt.useImperativeHandle=function(O,ie,Ae){return C.H.useImperativeHandle(O,ie,Ae)},Mt.useInsertionEffect=function(O,ie){return C.H.useInsertionEffect(O,ie)},Mt.useLayoutEffect=function(O,ie){return C.H.useLayoutEffect(O,ie)},Mt.useMemo=function(O,ie){return C.H.useMemo(O,ie)},Mt.useOptimistic=function(O,ie){return C.H.useOptimistic(O,ie)},Mt.useReducer=function(O,ie,Ae){return C.H.useReducer(O,ie,Ae)},Mt.useRef=function(O){return C.H.useRef(O)},Mt.useState=function(O){return C.H.useState(O)},Mt.useSyncExternalStore=function(O,ie,Ae){return C.H.useSyncExternalStore(O,ie,Ae)},Mt.useTransition=function(){return C.H.useTransition()},Mt.version="19.3.1",Mt}var g_;function Pm(){return g_||(g_=1,ap.exports=cb()),ap.exports}var we=Pm(),sp={exports:{}},kl={},rp={exports:{}},op={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var v_;function ub(){return v_||(v_=1,(function(o){function e(W,q){var ne=W.length;W.push(q);e:for(;0<ne;){var Z=ne-1>>>1,le=W[Z];if(0<l(le,q))W[Z]=q,W[ne]=le,ne=Z;else break e}}function i(W){return W.length===0?null:W[0]}function s(W){if(W.length===0)return null;var q=W[0],ne=W.pop();if(ne!==q){W[0]=ne;e:for(var Z=0,le=W.length,be=le>>>1;Z<be;){var Pe=2*(Z+1)-1,lt=W[Pe],O=Pe+1,ie=W[O];if(0>l(lt,ne))O<le&&0>l(ie,lt)?(W[Z]=ie,W[O]=ne,Z=O):(W[Z]=lt,W[Pe]=ne,Z=Pe);else if(O<le&&0>l(ie,ne))W[Z]=ie,W[O]=ne,Z=O;else break e}}return q}function l(W,q){var ne=W.sortIndex-q.sortIndex;return ne!==0?ne:W.id-q.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;o.unstable_now=function(){return u.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var p=[],m=[],_=1,v=null,x=3,E=!1,T=!1,L=!1,b=!1,M=typeof setTimeout=="function"?setTimeout:null,A=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;function w(W){for(var q=i(m);q!==null;){if(q.callback===null)s(m);else if(q.startTime<=W)s(m),q.sortIndex=q.expirationTime,e(p,q);else break;q=i(m)}}function z(W){if(L=!1,w(W),!T)if(i(p)!==null)T=!0,R||(R=!0,H());else{var q=i(m);q!==null&&Q(z,q.startTime-W)}}var R=!1,y=-1,C=5,B=-1;function I(){return b?!0:!(o.unstable_now()-B<C)}function V(){if(b=!1,R){var W=o.unstable_now();B=W;var q=!0;try{e:{T=!1,L&&(L=!1,A(y),y=-1),E=!0;var ne=x;try{t:{for(w(W),v=i(p);v!==null&&!(v.expirationTime>W&&I());){var Z=v.callback;if(typeof Z=="function"){v.callback=null,x=v.priorityLevel;var le=Z(v.expirationTime<=W);if(W=o.unstable_now(),typeof le=="function"){v.callback=le,w(W),q=!0;break t}v===i(p)&&s(p),w(W)}else s(p);v=i(p)}if(v!==null)q=!0;else{var be=i(m);be!==null&&Q(z,be.startTime-W),q=!1}}break e}finally{v=null,x=ne,E=!1}q=void 0}}finally{q?H():R=!1}}}var H;if(typeof P=="function")H=function(){P(V)};else if(typeof MessageChannel<"u"){var k=new MessageChannel,j=k.port2;k.port1.onmessage=V,H=function(){j.postMessage(null)}}else H=function(){M(V,0)};function Q(W,q){y=M(function(){W(o.unstable_now())},q)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(W){W.callback=null},o.unstable_forceFrameRate=function(W){0>W||125<W?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):C=0<W?Math.floor(1e3/W):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(W){switch(x){case 1:case 2:case 3:var q=3;break;default:q=x}var ne=x;x=q;try{return W()}finally{x=ne}},o.unstable_requestPaint=function(){b=!0},o.unstable_runWithPriority=function(W,q){switch(W){case 1:case 2:case 3:case 4:case 5:break;default:W=3}var ne=x;x=W;try{return q()}finally{x=ne}},o.unstable_scheduleCallback=function(W,q,ne){var Z=o.unstable_now();switch(typeof ne=="object"&&ne!==null?(ne=ne.delay,ne=typeof ne=="number"&&0<ne?Z+ne:Z):ne=Z,W){case 1:var le=-1;break;case 2:le=250;break;case 5:le=1073741823;break;case 4:le=1e4;break;default:le=5e3}return le=ne+le,W={id:_++,callback:q,priorityLevel:W,startTime:ne,expirationTime:le,sortIndex:-1},ne>Z?(W.sortIndex=ne,e(m,W),i(p)===null&&W===i(m)&&(L?(A(y),y=-1):L=!0,Q(z,ne-Z))):(W.sortIndex=le,e(p,W),T||E||(T=!0,R||(R=!0,H()))),W},o.unstable_shouldYield=I,o.unstable_wrapCallback=function(W){var q=x;return function(){var ne=x;x=q;try{return W.apply(this,arguments)}finally{x=ne}}}})(op)),op}var x_;function fb(){return x_||(x_=1,rp.exports=ub()),rp.exports}var lp={exports:{}},Qn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var __;function db(){if(__)return Qn;__=1;var o=Pm();function e(_){var v="https://react.dev/errors/"+_;if(1<arguments.length){v+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)v+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+_+"; visit "+v+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),u=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(_,v,x){var E=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:E==null?null:E===d?d:""+E,children:_,containerInfo:v,implementation:x}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(_,v){if(_==="font")return"";if(typeof v=="string")return v==="use-credentials"?v:""}return Qn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Qn.browser=function(_){return{$$typeof:u,_reason:_}},Qn.createPortal=function(_,v){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!v||v.nodeType!==1&&v.nodeType!==9&&v.nodeType!==11)throw Error(e(299));return h(_,v,null,x)},Qn.flushSync=function(_){var v=p.T,x=s.p;try{if(p.T=null,s.p=2,_)return _()}finally{p.T=v,s.p=x,s.d.f()}},Qn.preconnect=function(_,v){typeof _=="string"&&(v?(v=v.crossOrigin,v=typeof v=="string"?v==="use-credentials"?v:"":void 0):v=null,s.d.C(_,v))},Qn.prefetchDNS=function(_){typeof _=="string"&&s.d.D(_)},Qn.preinit=function(_,v){if(typeof _=="string"&&v&&typeof v.as=="string"){var x=v.as,E=m(x,v.crossOrigin),T=typeof v.integrity=="string"?v.integrity:void 0,L=typeof v.fetchPriority=="string"?v.fetchPriority:void 0;x==="style"?s.d.S(_,typeof v.precedence=="string"?v.precedence:void 0,{crossOrigin:E,integrity:T,fetchPriority:L}):x==="script"&&s.d.X(_,{crossOrigin:E,integrity:T,fetchPriority:L,nonce:typeof v.nonce=="string"?v.nonce:void 0})}},Qn.preinitModule=function(_,v){if(typeof _=="string")if(typeof v=="object"&&v!==null){if(v.as==null||v.as==="script"){var x=m(v.as,v.crossOrigin);s.d.M(_,{crossOrigin:x,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0})}}else v==null&&s.d.M(_)},Qn.preload=function(_,v){if(typeof _=="string"&&typeof v=="object"&&v!==null&&typeof v.as=="string"){var x=v.as,E=m(x,v.crossOrigin);s.d.L(_,x,{crossOrigin:E,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,type:typeof v.type=="string"?v.type:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0,referrerPolicy:typeof v.referrerPolicy=="string"?v.referrerPolicy:void 0,imageSrcSet:typeof v.imageSrcSet=="string"?v.imageSrcSet:void 0,imageSizes:typeof v.imageSizes=="string"?v.imageSizes:void 0,media:typeof v.media=="string"?v.media:void 0})}},Qn.preloadModule=function(_,v){if(typeof _=="string")if(v){var x=m(v.as,v.crossOrigin);s.d.m(_,{as:typeof v.as=="string"&&v.as!=="script"?v.as:void 0,crossOrigin:x,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0})}else s.d.m(_)},Qn.requestFormReset=function(_){s.d.r(_)},Qn.unstable_batchedUpdates=function(_,v){return _(v)},Qn.useFormState=function(_,v,x){return p.H.useFormState(_,v,x)},Qn.useFormStatus=function(){return p.H.useHostTransitionStatus()},Qn.version="19.3.1",Qn}var S_;function hb(){if(S_)return lp.exports;S_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),lp.exports=db(),lp.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var y_;function pb(){if(y_)return kl;y_=1;var o=fb(),e=Pm(),i=hb();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function u(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(u(t)!==t)throw Error(s(188))}function m(t){var n=t.alternate;if(!n){if(n=u(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var c=a.return;if(c===null)break;var f=c.alternate;if(f===null){if(r=c.return,r!==null){a=r;continue}break}if(c.child===f.child){for(f=c.child;f;){if(f===a)return p(c),t;if(f===r)return p(c),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=c,r=f;else{for(var S=!1,D=c.child;D;){if(D===a){S=!0,a=c,r=f;break}if(D===r){S=!0,r=c,a=f;break}D=D.sibling}if(!S){for(D=f.child;D;){if(D===a){S=!0,a=f,r=c;break}if(D===r){S=!0,r=f,a=c;break}D=D.sibling}if(!S)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function _(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=_(t),n!==null)return n;t=t.sibling}return null}function v(t,n,a,r,c,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,c,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&v(t.child,n,a,r,c,f))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function E(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function T(t){var n=[null,null],a=x(t);return a===null||L(n,t,a.child,{foundSelf:!1}),n}function L(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&L(t,n,a.child,r))return!0;a=a.sibling}return!1}function b(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var M=null,A=null;function P(t,n,a){return t===a?!0:t===n?(M=t,!0):!1}function w(t,n,a){return t===a?(A=t,!1):t===n?(A!==null&&(M=t),!0):!1}function z(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function R(t,n,a){for(var r=0,c=t;c;c=a(c))r++;c=0;for(var f=n;f;f=a(f))c++;for(;0<r-c;)t=a(t),r--;for(;0<c-r;)n=a(n),c--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var y=Object.assign,C=Symbol.for("react.element"),B=Symbol.for("react.transitional.element"),I=Symbol.for("react.portal"),V=Symbol.for("react.fragment"),H=Symbol.for("react.strict_mode"),k=Symbol.for("react.profiler"),j=Symbol.for("react.consumer"),Q=Symbol.for("react.context"),W=Symbol.for("react.forward_ref"),q=Symbol.for("react.suspense"),ne=Symbol.for("react.suspense_list"),Z=Symbol.for("react.memo"),le=Symbol.for("react.lazy"),be=Symbol.for("react.activity"),Pe=Symbol.for("react.legacy_hidden"),lt=Symbol.for("react.memo_cache_sentinel"),O=Symbol.for("react.view_transition"),ie=Symbol.for("react.recoverable"),Ae=Symbol.iterator;function Ne(t){return t===null||typeof t!="object"?null:(t=Ae&&t[Ae]||t["@@iterator"],typeof t=="function"?t:null)}var Te=Symbol.for("react.client.reference");function ke(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Te?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case V:return"Fragment";case k:return"Profiler";case H:return"StrictMode";case q:return"Suspense";case ne:return"SuspenseList";case be:return"Activity";case O:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case I:return"Portal";case Q:return t.displayName||"Context";case j:return(t._context.displayName||"Context")+".Consumer";case W:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Z:return n=t.displayName||null,n!==null?n:ke(t.type)||"Memo";case le:n=t._payload,t=t._init;try{return ke(t(n))}catch{}}return null}var ee=Array.isArray,ae=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Le=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Qe={pending:!1,data:null,method:null,action:null},ye=[],He=-1;function tt(t){return{current:t}}function ut(t){0>He||(t.current=ye[He],ye[He]=null,He--)}function st(t,n){He++,ye[He]=t.current,t.current=n}var Ht=tt(null),Kt=tt(null),Yt=tt(null),jt=tt(null);function un(t,n){switch(st(Yt,n),st(Kt,t),st(Ht,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?Mx(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=Mx(n),t=bx(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}ut(Ht),st(Ht,t)}function $(){ut(Ht),ut(Kt),ut(Yt)}function An(t){var n=t.memoizedState;n!==null&&(mo._currentValue=n.memoizedState,st(jt,t)),n=Ht.current;var a=bx(n,t.type);n!==a&&(st(Kt,t),st(Ht,a))}function Ee(t){Kt.current===t&&(ut(Ht),ut(Kt)),jt.current===t&&(ut(jt),mo._currentValue=Qe)}var vt,Ve;function Xt(t){if(vt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);vt=n&&n[1]||"",Ve=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+vt+t+Ve}var Je=!1;function dt(t,n){if(!t||Je)return"";Je=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var Re=function(){throw Error()};if(Object.defineProperty(Re.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Re,[])}catch(Ze){var te=Ze}Reflect.construct(t,[],Re)}else{try{Re.call()}catch(Ze){te=Ze}Re=!1;try{var ge=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),Re=!0,new t}finally{Re&&(ge!==void 0?Object.defineProperty(t.prototype,"props",ge):delete t.prototype.props)}}}else{try{throw Error()}catch(Ze){te=Ze}(Re=t())&&typeof Re.catch=="function"&&Re.catch(function(){})}}catch(Ze){if(Ze&&te&&typeof Ze.stack=="string")return[Ze.stack,te.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),S=f[0],D=f[1];if(S&&D){var X=S.split(`
`),oe=D.split(`
`);for(c=r=0;r<X.length&&!X[r].includes("DetermineComponentFrameRoot");)r++;for(;c<oe.length&&!oe[c].includes("DetermineComponentFrameRoot");)c++;if(r===X.length||c===oe.length)for(r=X.length-1,c=oe.length-1;1<=r&&0<=c&&X[r]!==oe[c];)c--;for(;1<=r&&0<=c;r--,c--)if(X[r]!==oe[c]){if(r!==1||c!==1)do if(r--,c--,0>c||X[r]!==oe[c]){var xe=`
`+X[r].replace(" at new "," at ");return t.displayName&&xe.includes("<anonymous>")&&(xe=xe.replace("<anonymous>",t.displayName)),xe}while(1<=r&&0<=c);break}}}finally{Je=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Xt(a):""}function G(t,n){switch(t.tag){case 26:case 27:case 5:return Xt(t.type);case 16:return Xt("Lazy");case 13:return t.child!==n&&n!==null?Xt("Suspense Fallback"):Xt("Suspense");case 19:return Xt("SuspenseList");case 0:case 15:return dt(t.type,!1);case 11:return dt(t.type.render,!1);case 1:return dt(t.type,!0);case 31:return Xt("Activity");case 30:return Xt("ViewTransition");default:return""}}function N(t){try{var n="",a=null;do n+=G(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var fe=Object.prototype.hasOwnProperty,ze=o.unstable_scheduleCallback,ce=o.unstable_cancelCallback,_e=o.unstable_shouldYield,Fe=o.unstable_requestPaint,ve=o.unstable_now,Se=o.unstable_getCurrentPriorityLevel,Y=o.unstable_ImmediatePriority,F=o.unstable_UserBlockingPriority,ue=o.unstable_NormalPriority,pe=o.unstable_LowPriority,Oe=o.unstable_IdlePriority,Ie=o.log,Ue=o.unstable_setDisableYieldValue,qe=null,et=null;function Be(t){if(typeof Ie=="function"&&Ue(t),et&&typeof et.setStrictMode=="function")try{et.setStrictMode(qe,t)}catch{}}var $e=Math.clz32?Math.clz32:yt,_t=Math.log,De=Math.LN2;function yt(t){return t>>>=0,t===0?32:31-(_t(t)/De|0)|0}var St=256,Wt=262144,Hi=4194304;function wn(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function fs(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var c=0,f=t.suspendedLanes,S=t.pingedLanes;t=t.warmLanes;var D=r&134217727;return D!==0?(r=D&~f,r!==0?c=wn(r):(S&=D,S!==0?c=wn(S):a||(a=D&~t,a!==0&&(c=wn(a))))):(D=r&~f,D!==0?c=wn(D):S!==0?c=wn(S):a||(a=r&~t,a!==0&&(c=wn(a)))),c===0?0:n!==0&&n!==c&&(n&f)===0&&(f=c&-c,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:c}function Ai(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function ds(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-$e(a),c=1<<r;n|=t[r],a&=~c}return n}function Gi(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ba(){var t=Hi;return Hi<<=1,(Hi&62914560)===0&&(Hi=4194304),t}function Fa(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function sa(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Jn(t,n,a,r,c,f){var S=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var D=t.entanglements,X=t.expirationTimes,oe=t.hiddenUpdates;for(a=S&~a;0<a;){var xe=31-$e(a),Re=1<<xe;D[xe]=0,X[xe]=-1;var te=oe[xe];if(te!==null)for(oe[xe]=null,xe=0;xe<te.length;xe++){var ge=te[xe];ge!==null&&(ge.lane&=-536870913)}a&=~Re}r!==0&&wi(t,r,0),f!==0&&c===0&&t.tag!==0&&(t.suspendedLanes|=f&~(S&~n))}function wi(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-$e(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function mi(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-$e(a),c=1<<r;c&n|t[r]&n&&(t[r]|=n),a&=~c}}function gi(t,n){var a=n&-n;return a=(a&42)!==0?1:ra(a),(a&(t.suspendedLanes|n))!==0?0:a}function ra(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ki(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function oa(){var t=Le.p;return t!==0?t:(t=window.event,t===void 0?32:r_(t.type))}function hs(t,n){var a=Le.p;try{return Le.p=t,n()}finally{Le.p=a}}var Vi=Math.random().toString(36).slice(2),yn="__reactFiber$"+Vi,jn="__reactProps$"+Vi,U="__reactContainer$"+Vi,K="__reactEvents$"+Vi,Me="__reactListeners$"+Vi,he="__reactHandles$"+Vi,me="__reactResources$"+Vi,je="__reactMarker$"+Vi,nt="__reactLoad$"+Vi;function Xe(t){delete t[yn],delete t[jn],delete t[Me],delete t[he]}function Ye(t){var n;if(n=t[yn])return n;for(var a=t.parentNode;a;){if(n=a[U]||a[yn]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=Hx(t);t!==null;){if(a=t[yn])return a;t=Hx(t)}return n}t=a,a=t.parentNode}return null}function at(t){if(t=t[yn]||t[U]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function mt(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function At(t){var n=t[me];return n||(n=t[me]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function We(t){t[je]=!0}function Dt(t){t[nt]=void 0}var vn=new Set,en={};function Gt(t,n){xn(t,n),xn(t+"Capture",n)}function xn(t,n){for(en[t]=n,t=0;t<n.length;t++)vn.add(n[t])}var ot=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Bn={},kt={};function Ha(t){return fe.call(kt,t)?!0:fe.call(Bn,t)?!1:ot.test(t)?kt[t]=!0:(Bn[t]=!0,!1)}var xt=!1;function $s(){var t=xt;return xt=!1,t}function Ci(t,n,a){if(Ha(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function ji(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function wt(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function Zt(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function vi(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function hn(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var c=r.get,f=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(S){a=""+S,f.call(this,S)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(S){a=""+S},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Mn(t){if(!t._valueTracker){var n=vi(t)?"checked":"value";t._valueTracker=hn(t,n,""+t[n])}}function Xi(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=vi(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var pc=/[\n"\\]/g;function Wi(t){return t.replace(pc,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Of(t,n,a,r,c,f,S,D){t.name="",S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"?t.type=S:t.removeAttribute("type"),n!=null?S==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+Zt(n)):t.value!==""+Zt(n)&&(t.value=""+Zt(n)):S!=="submit"&&S!=="reset"||t.removeAttribute("value"),n!=null?S==="number"&&t.value==n?Pf(t,Zt(t.value)):Pf(t,Zt(n)):a!=null?Pf(t,Zt(a)):r!=null&&t.removeAttribute("value"),c==null&&f!=null&&(t.defaultChecked=!!f),c!=null&&(t.checked=c&&typeof c!="function"&&typeof c!="symbol"),D!=null&&typeof D!="function"&&typeof D!="symbol"&&typeof D!="boolean"?t.name=""+Zt(D):t.removeAttribute("name")}function f0(t,n,a,r,c,f,S,D){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){Mn(t);return}a=a!=null?""+Zt(a):"",n=n!=null?""+Zt(n):a,D||n===t.value||(t.value=n),t.defaultValue=n}r=r??c,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=D?t.checked:!!r,t.defaultChecked=!!r,S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"&&(t.name=S),Mn(t)}function Pf(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function Lr(t,n,a,r){if(t=t.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<t.length;a++)c=n.hasOwnProperty("$"+t[a].value),t[a].selected!==c&&(t[a].selected=c),c&&r&&(t[a].defaultSelected=!0)}else{for(a=""+Zt(a),n=null,c=0;c<t.length;c++){if(t[c].value===a){t[c].selected=!0,r&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function d0(t,n,a){if(n!=null&&(n=""+Zt(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+Zt(a):""}function h0(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(ee(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=Zt(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),Mn(t)}function Ur(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var RS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function p0(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||RS.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function m0(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",xt=!0);for(var c in n)r=n[c],n.hasOwnProperty(c)&&a[c]!==r&&(p0(t,c,r),xt=!0)}else for(var f in n)n.hasOwnProperty(f)&&p0(t,f,n[f])}function zf(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var NS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),DS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function mc(t){return DS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Sa(){}var If=null;function Bf(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Or=null,Pr=null;function g0(t){var n=at(t);if(n&&(t=n.stateNode)){var a=t[jn]||null;e:switch(t=n.stateNode,n.type){case"input":if(Of(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Wi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var c=r[jn]||null;if(!c)throw Error(s(90));Of(r,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&Xi(r)}break e;case"textarea":d0(t,a.value,a.defaultValue);break e;case"select":n=a.value,n!=null&&Lr(t,!!a.multiple,n,!1)}}}var Ff=!1;function v0(t,n,a){if(Ff)return t(n,a);Ff=!0;try{var r=t(n);return r}finally{if(Ff=!1,(Or!==null||Pr!==null)&&(mu(),Or&&(n=Or,t=Pr,Pr=Or=null,g0(n),t)))for(n=0;n<t.length;n++)g0(t[n])}}function $o(t,n){var a=t.stateNode;if(a===null)return null;var r=a[jn]||null;if(r===null)return null;a=r[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break e;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var Ga=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Hf=!1;if(Ga)try{var el={};Object.defineProperty(el,"passive",{get:function(){Hf=!0}}),window.addEventListener("test",el,el),window.removeEventListener("test",el,el)}catch{Hf=!1}var ps=null,Gf=null,gc=null;function x0(){if(gc)return gc;var t,n=Gf,a=n.length,r,c="value"in ps?ps.value:ps.textContent,f=c.length;for(t=0;t<a&&n[t]===c[t];t++);var S=a-t;for(r=1;r<=S&&n[a-r]===c[f-r];r++);return gc=c.slice(t,1<r?1-r:void 0)}function vc(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function xc(){return!0}function _0(){return!1}function ii(t){function n(a,r,c,f,S){this._reactName=a,this._targetInst=c,this.type=r,this.nativeEvent=f,this.target=S,this.currentTarget=null;for(var D in t)t.hasOwnProperty(D)&&(a=t[D],this[D]=a?a(f):f[D]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?xc:_0,this.isPropagationStopped=_0,this}return y(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=xc)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=xc)},persist:function(){},isPersistent:xc}),n}var ms={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},_c=ii(ms),tl=y({},ms,{view:0,detail:0}),LS=ii(tl),kf,Vf,nl,Sc=y({},tl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Xf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==nl&&(nl&&t.type==="mousemove"?(kf=t.screenX-nl.screenX,Vf=t.screenY-nl.screenY):Vf=kf=0,nl=t),kf)},movementY:function(t){return"movementY"in t?t.movementY:Vf}}),S0=ii(Sc),US=y({},Sc,{dataTransfer:0}),OS=ii(US),PS=y({},tl,{relatedTarget:0}),jf=ii(PS),zS=y({},ms,{animationName:0,elapsedTime:0,pseudoElement:0}),IS=ii(zS),BS=y({},ms,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),FS=ii(BS),HS=y({},ms,{data:0}),y0=ii(HS),GS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},kS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},VS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function jS(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=VS[t])?!!n[t]:!1}function Xf(){return jS}var XS=y({},tl,{key:function(t){if(t.key){var n=GS[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=vc(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?kS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Xf,charCode:function(t){return t.type==="keypress"?vc(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?vc(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),WS=ii(XS),qS=y({},Sc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),M0=ii(qS),YS=y({},ms,{submitter:0}),ZS=ii(YS),QS=y({},tl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Xf}),KS=ii(QS),JS=y({},ms,{propertyName:0,elapsedTime:0,pseudoElement:0}),$S=ii(JS),ey=y({},Sc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),ty=ii(ey),ny=y({},ms,{newState:0,oldState:0,source:0}),iy=ii(ny),ay=[9,13,27,32],Wf=Ga&&"CompositionEvent"in window,il=null;Ga&&"documentMode"in document&&(il=document.documentMode);var sy=Ga&&"TextEvent"in window&&!il,b0=Ga&&(!Wf||il&&8<il&&11>=il),E0=" ",T0=!1;function A0(t,n){switch(t){case"keyup":return ay.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function w0(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var zr=!1;function ry(t,n){switch(t){case"compositionend":return w0(n);case"keypress":return n.which!==32?null:(T0=!0,E0);case"textInput":return t=n.data,t===E0&&T0?null:t;default:return null}}function oy(t,n){if(zr)return t==="compositionend"||!Wf&&A0(t,n)?(t=x0(),gc=Gf=ps=null,zr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return b0&&n.locale!=="ko"?null:n.data;default:return null}}var ly={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function C0(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!ly[t.type]:n==="textarea"}function R0(t,n,a,r){Or?Pr?Pr.push(r):Pr=[r]:Or=r,n=yu(n,"onChange"),0<n.length&&(a=new _c("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var al=null,sl=null;function cy(t){gx(t,0)}function yc(t){var n=mt(t);if(Xi(n))return t}function N0(t,n){if(t==="change")return n}var D0=!1;if(Ga){var qf;if(Ga){var Yf="oninput"in document;if(!Yf){var L0=document.createElement("div");L0.setAttribute("oninput","return;"),Yf=typeof L0.oninput=="function"}qf=Yf}else qf=!1;D0=qf&&(!document.documentMode||9<document.documentMode)}function U0(){al&&(al.detachEvent("onpropertychange",O0),sl=al=null)}function O0(t){if(t.propertyName==="value"&&yc(sl)){var n=[];R0(n,sl,t,Bf(t)),v0(cy,n)}}function uy(t,n,a){t==="focusin"?(U0(),al=n,sl=a,al.attachEvent("onpropertychange",O0)):t==="focusout"&&U0()}function fy(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return yc(sl)}function dy(t,n){if(t==="click")return yc(n)}function hy(t,n){if(t==="input"||t==="change")return yc(n)}function py(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var Ri=typeof Object.is=="function"?Object.is:py;function rl(t,n){if(Ri(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var c=a[r];if(!fe.call(n,c)||!Ri(t[c],n[c]))return!1}return!0}function Zf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function P0(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function z0(t,n){var a=P0(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=P0(a)}}function I0(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?I0(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function B0(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Zf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Zf(t.document)}return n}function Qf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var my=Ga&&"documentMode"in document&&11>=document.documentMode,Ir=null,Kf=null,ol=null,Jf=!1;function F0(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Jf||Ir==null||Ir!==Zf(r)||(r=Ir,"selectionStart"in r&&Qf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),ol&&rl(ol,r)||(ol=r,r=yu(Kf,"onSelect"),0<r.length&&(n=new _c("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=Ir)))}function er(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var Br={animationend:er("Animation","AnimationEnd"),animationiteration:er("Animation","AnimationIteration"),animationstart:er("Animation","AnimationStart"),transitionrun:er("Transition","TransitionRun"),transitionstart:er("Transition","TransitionStart"),transitioncancel:er("Transition","TransitionCancel"),transitionend:er("Transition","TransitionEnd")},$f={},H0={};Ga&&(H0=document.createElement("div").style,"AnimationEvent"in window||(delete Br.animationend.animation,delete Br.animationiteration.animation,delete Br.animationstart.animation),"TransitionEvent"in window||delete Br.transitionend.transition);function tr(t){if($f[t])return $f[t];if(!Br[t])return t;var n=Br[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in H0)return $f[t]=n[a];return t}var G0=tr("animationend"),k0=tr("animationiteration"),V0=tr("animationstart"),gy=tr("transitionrun"),vy=tr("transitionstart"),xy=tr("transitioncancel"),j0=tr("transitionend"),X0=new Map,ed="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");ed.push("scrollEnd");function la(t,n){X0.set(t,n),Gt(n,[t])}var _y=0;function ka(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=da.identifierPrefix;var a=_y++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function W0(t){if(t==null||typeof t=="string")return t;var n=null,a=ao;if(a!==null)for(var r=0;r<a.length;r++){var c=t[a[r]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??t.default}function Va(t,n){return t=W0(t),n=W0(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Mc=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},qi=[],Fr=0,td=0;function bc(){for(var t=Fr,n=td=Fr=0;n<t;){var a=qi[n];qi[n++]=null;var r=qi[n];qi[n++]=null;var c=qi[n];qi[n++]=null;var f=qi[n];if(qi[n++]=null,r!==null&&c!==null){var S=r.pending;S===null?c.next=c:(c.next=S.next,S.next=c),r.pending=c}f!==0&&q0(a,c,f)}}function Ec(t,n,a,r){qi[Fr++]=t,qi[Fr++]=n,qi[Fr++]=a,qi[Fr++]=r,td|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function nd(t,n,a,r){return Ec(t,n,a,r),Tc(t)}function nr(t,n){return Ec(t,null,null,n),Tc(t)}function q0(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var c=!1,f=t.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(c=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,c&&n!==null&&(c=31-$e(a),t=f.hiddenUpdates,r=t[c],r===null?t[c]=[n]:r.push(n),n.lane=a|536870912),f):null}function Tc(t){if(50<Rl)throw Rl=0,pu=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Hr={};function Sy(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function xi(t,n,a,r){return new Sy(t,n,a,r)}function id(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ja(t,n){var a=t.alternate;return a===null?(a=xi(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Y0(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Ac(t,n,a,r,c,f){var S=0;if(r=t,typeof r=="function")id(r)&&(S=1);else if(typeof r=="string")S=YM(t,a,Ht.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(r){case be:return t=xi(31,a,n,c),t.elementType=be,t.lanes=f,t;case V:return ir(a.children,c,f,n);case H:S=8,c|=24;break;case k:return t=xi(12,a,n,c|2),t.elementType=k,t.lanes=f,t;case q:return t=xi(13,a,n,c),t.elementType=q,t.lanes=f,t;case ne:return t=xi(19,a,n,c),t.elementType=ne,t.lanes=f,t;case Pe:case O:return t=c|32,t=xi(30,a,n,t),t.elementType=O,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case Q:S=10;break e;case j:S=9;break e;case W:S=11;break e;case Z:S=14;break e;case le:S=16,r=null;break e}S=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=xi(S,a,n,c),n.elementType=t,n.type=r,n.lanes=f,n}function ir(t,n,a,r){return t=xi(7,t,r,n),t.lanes=a,t}function ad(t,n,a){return t=xi(6,t,null,n),t.lanes=a,t}function Z0(t){var n=xi(18,null,null,0);return n.stateNode=t,n}function sd(t,n,a){return n=xi(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Q0=new WeakMap;function Yi(t,n){if(typeof t=="object"&&t!==null){var a=Q0.get(t);return a!==void 0?a:(n={value:t,source:n,stack:N(n)},Q0.set(t,n),n)}return{value:t,source:n,stack:N(n)}}var Gr=[],kr=0,wc=null,ll=0,Zi=[],Qi=0,gs=null,ya=1,Ma="";function Xa(t,n){Gr[kr++]=ll,Gr[kr++]=wc,wc=t,ll=n}function K0(t,n,a){Zi[Qi++]=ya,Zi[Qi++]=Ma,Zi[Qi++]=gs,gs=t;var r=ya;t=Ma;var c=32-$e(r)-1;r&=~(1<<c),a+=1;var f=32-$e(n)+c;if(30<f){var S=c-c%5;f=(r&(1<<S)-1).toString(32),r>>=S,c-=S,ya=1<<32-$e(n)+c|a<<c|r,Ma=f+t}else ya=1<<f|a<<c|r,Ma=t}function Cc(t){t.return!==null&&(Xa(t,1),K0(t,1,0))}function rd(t){for(;t===wc;)wc=Gr[--kr],Gr[kr]=null,ll=Gr[--kr],Gr[kr]=null;for(;t===gs;)gs=Zi[--Qi],Zi[Qi]=null,Ma=Zi[--Qi],Zi[Qi]=null,ya=Zi[--Qi],Zi[Qi]=null}function J0(t,n){Zi[Qi++]=ya,Zi[Qi++]=Ma,Zi[Qi++]=gs,ya=n.id,Ma=n.overflow,gs=t}var Fn=null,fn=null,Lt=!1,vs=null,Ki=!1,od=Error(s(519));function xs(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw cl(Yi(n,t)),od}function $0(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[yn]=t,n[jn]=r,a){case"dialog":Ot("cancel",n),Ot("close",n);break;case"iframe":case"object":case"embed":Ot("load",n);break;case"video":case"audio":for(a=0;a<Dl.length;a++)Ot(Dl[a],n);break;case"source":Ot("error",n);break;case"img":case"image":case"link":Ot("error",n),Ot("load",n);break;case"details":Ot("toggle",n);break;case"input":Ot("invalid",n),f0(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Ot("invalid",n);break;case"textarea":Ot("invalid",n),h0(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||Sx(n.textContent,a)?(r.popover!=null&&(Ot("beforetoggle",n),Ot("toggle",n)),r.onScroll!=null&&Ot("scroll",n),r.onScrollEnd!=null&&Ot("scrollend",n),r.onClick!=null&&(n.onclick=Sa),n=!0):n=!1,n||xs(t,!0)}function Rc(t){for(Fn=t.return;Fn;)switch(Fn.tag){case 5:case 31:case 13:Ki=!1;return;case 27:case 3:Ki=!0;return;default:Fn=Fn.return}}function Vr(t){if(t!==Fn)return!1;if(!Lt)return Rc(t),Lt=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Ih(t.type,t.memoizedProps)),a=!a),a&&fn&&xs(t),Rc(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));fn=Fx(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));fn=Fx(t)}else n===27?(n=fn,Os(t.type)?(t=Wh,Wh=null,fn=t):fn=n):fn=Fn?$i(t.stateNode.nextSibling):null;return!0}function ar(){fn=Fn=null,Lt=!1}function ld(){var t=vs;return t!==null&&(yi===null?yi=t:yi.push.apply(yi,t),vs=null),t}function cl(t){vs===null?vs=[t]:vs.push(t)}var cd=tt(null),sr=null,Wa=null;function _s(t,n,a){st(cd,n._currentValue),n._currentValue=a}function qa(t){t._currentValue=cd.current,ut(cd)}function Nc(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function ud(t,n,a,r){var c=t.child;for(c!==null&&(c.return=t);c!==null;){var f=c.dependencies;if(f!==null){var S=c.child;f=f.firstContext;e:for(;f!==null;){var D=f;f=c;for(var X=0;X<n.length;X++)if(D.context===n[X]){f.lanes|=a,D=f.alternate,D!==null&&(D.lanes|=a),Nc(f.return,a,t),r||(S=null);break e}f=D.next}}else if(c.tag===18){if(S=c.return,S===null)throw Error(s(341));S.lanes|=a,f=S.alternate,f!==null&&(f.lanes|=a),Nc(S,a,t),S=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,S=c.alternate,S!==null&&(S.lanes|=a),Nc(c.return,a,t),S=c.child,S=S!==null?S.sibling:null):S=c.child;if(S!==null)S.return=c;else for(S=c;S!==null;){if(S===t){S=null;break}if(c=S.sibling,c!==null){c.return=S.return,S=c;break}S=S.return}c=S}}function rr(t,n,a,r){t=null;for(var c=n,f=!1;c!==null;){if(!f){if((c.flags&524288)!==0)f=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var S=c.alternate;if(S===null)throw Error(s(387));if(S=S.memoizedProps,S!==null){var D=c.type;Ri(c.pendingProps.value,S.value)||(t!==null?t.push(D):t=[D])}}else if(c===jt.current){if(S=c.alternate,S===null)throw Error(s(387));S.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(t!==null?t.push(mo):t=[mo])}c=c.return}return t!==null&&ud(n,t,a,r),n.flags|=262144,t!==null}function Dc(t){for(t=t.firstContext;t!==null;){if(!Ri(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function or(t){sr=t,Wa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Xn(t){return eg(sr,t)}function Lc(t,n){return sr===null&&or(t),eg(t,n)}function eg(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Wa===null){if(t===null)throw Error(s(308));Wa=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else Wa=Wa.next=n;return a}var yy=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},My=o.unstable_scheduleCallback,by=o.unstable_NormalPriority,Cn={$$typeof:Q,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function fd(){return{controller:new yy,data:new Map,refCount:0}}function ul(t){t.refCount--,t.refCount===0&&My(by,function(){t.controller.abort()})}function tg(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var fl=null;function Ey(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var dl=null,dd=0,lr=0,jr=null;function Ty(t,n){if(dl===null){var a=dl=[];dd=0,lr=Ch(),jr={status:"pending",value:void 0,then:function(r){a.push(r)}}}return dd++,n.then(ng,ng),n}function ng(){if(--dd===0&&(fl=null,dl!==null)){jr!==null&&(jr.status="fulfilled");var t=dl;dl=null,lr=0,jr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function Ay(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(r.status="rejected",r.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),r}var ig=ae.S;ae.S=function(t,n){if(Zv=ve(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&Ty(t,n),fl!==null)for(var a=lo;a!==null;)tg(a,fl),a=a.next;if(a=t.types,a!==null){for(var r=lo;r!==null;)tg(r,a),r=r.next;if(lr!==0){r=fl,r===null&&(r=fl=[]);for(var c=0;c<a.length;c++){var f=a[c];r.indexOf(f)===-1&&r.push(f)}}}ig!==null&&ig(t,n)};var cr=tt(null);function hd(){var t=cr.current;return t!==null?t:cn.pooledCache}function Uc(t,n){n===null?st(cr,cr.current):st(cr,n.pool)}function ag(){var t=hd();return t===null?null:{parent:Cn._currentValue,pool:t}}var Xr=Error(s(460)),pd=Error(s(474)),Oc=Error(s(542)),Pc={then:function(){}};function sg(t){return t=t.status,t==="fulfilled"||t==="rejected"}function rg(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Sa,Sa),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,lg(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Sa,Sa);else{if(t=cn,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=r}},function(r){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,lg(t),t}throw fr=n,Xr}}function ur(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(fr=a,Xr):a}}var fr=null;function og(){if(fr===null)throw Error(s(459));var t=fr;return fr=null,t}function lg(t){if(t===Xr||t===Oc)throw Error(s(483))}var Wr=null,hl=0;function zc(t){var n=hl;return hl+=1,Wr===null&&(Wr=[]),rg(Wr,t,n)}function Ss(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function Ic(t,n){throw n.$$typeof===C?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function cg(t){function n(re,J){if(t){var de=re.deletions;de===null?(re.deletions=[J],re.flags|=16):de.push(J)}}function a(re,J){if(!t)return null;for(;J!==null;)n(re,J),J=J.sibling;return null}function r(re){for(var J=new Map;re!==null;)re.key===null?J.set(re.index,re):J.set(re.key,re),re=re.sibling;return J}function c(re,J){return re=ja(re,J),re.index=0,re.sibling=null,re}function f(re,J,de){return re.index=de,t?(de=re.alternate,de!==null?(de=de.index,de<J?(re.flags|=2,J):de):(re.flags|=134217730,J)):(re.flags|=1048576,J)}function S(re){return t&&re.alternate===null&&(re.flags|=134217730),re}function D(re,J,de,Ce){return J===null||J.tag!==6?(J=ad(de,re.mode,Ce),J.return=re,J):(J=c(J,de),J.return=re,J)}function X(re,J,de,Ce){var it=de.type;return it===V?(re=xe(re,J,de.props.children,Ce,de.key),Ss(re,de),re):J!==null&&(J.elementType===it||typeof it=="object"&&it!==null&&it.$$typeof===le&&ur(it)===J.type)?(J=c(J,de.props),Ss(J,de),J.return=re,J):(J=Ac(de.type,de.key,de.props,null,re.mode,Ce),Ss(J,de),J.return=re,J)}function oe(re,J,de,Ce){return J===null||J.tag!==4||J.stateNode.containerInfo!==de.containerInfo||J.stateNode.implementation!==de.implementation?(J=sd(de,re.mode,Ce),J.return=re,J):(J=c(J,de.children||[]),J.return=re,J)}function xe(re,J,de,Ce,it){return J===null||J.tag!==7?(J=ir(de,re.mode,Ce,it),J.return=re,J):(J=c(J,de),J.return=re,J)}function Re(re,J,de){if(typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint")return J=ad(""+J,re.mode,de),J.return=re,J;if(typeof J=="object"&&J!==null){switch(J.$$typeof){case B:return de=Ac(J.type,J.key,J.props,null,re.mode,de),Ss(de,J),de.return=re,de;case I:return J=sd(J,re.mode,de),J.return=re,J;case le:return J=ur(J),Re(re,J,de)}if(ee(J)||Ne(J))return J=ir(J,re.mode,de,null),J.return=re,J;if(typeof J.then=="function")return Re(re,zc(J),de);if(J.$$typeof===Q)return Re(re,Lc(re,J),de);Ic(re,J)}return null}function te(re,J,de,Ce){var it=J!==null?J.key:null;if(typeof de=="string"&&de!==""||typeof de=="number"||typeof de=="bigint")return it!==null?null:D(re,J,""+de,Ce);if(typeof de=="object"&&de!==null){switch(de.$$typeof){case B:return de.key===it?X(re,J,de,Ce):null;case I:return de.key===it?oe(re,J,de,Ce):null;case le:return de=ur(de),te(re,J,de,Ce)}if(ee(de)||Ne(de))return it!==null?null:xe(re,J,de,Ce,null);if(typeof de.then=="function")return te(re,J,zc(de),Ce);if(de.$$typeof===Q)return te(re,J,Lc(re,de),Ce);Ic(re,de)}return null}function ge(re,J,de,Ce,it){if(typeof Ce=="string"&&Ce!==""||typeof Ce=="number"||typeof Ce=="bigint")return re=re.get(de)||null,D(J,re,""+Ce,it);if(typeof Ce=="object"&&Ce!==null){switch(Ce.$$typeof){case B:return re=re.get(Ce.key===null?de:Ce.key)||null,X(J,re,Ce,it);case I:return re=re.get(Ce.key===null?de:Ce.key)||null,oe(J,re,Ce,it);case le:return Ce=ur(Ce),ge(re,J,de,Ce,it)}if(ee(Ce)||Ne(Ce))return re=re.get(de)||null,xe(J,re,Ce,it,null);if(typeof Ce.then=="function")return ge(re,J,de,zc(Ce),it);if(Ce.$$typeof===Q)return ge(re,J,de,Lc(J,Ce),it);Ic(J,Ce)}return null}function Ze(re,J,de,Ce){for(var it=null,It=null,ft=J,gt=J=0,Dn=null;ft!==null&&gt<de.length;gt++){ft.index>gt?(Dn=ft,ft=null):Dn=ft.sibling;var Vt=te(re,ft,de[gt],Ce);if(Vt===null){ft===null&&(ft=Dn);break}t&&ft&&Vt.alternate===null&&n(re,ft),J=f(Vt,J,gt),It===null?it=Vt:It.sibling=Vt,It=Vt,ft=Dn}if(gt===de.length)return a(re,ft),Lt&&Xa(re,gt),it;if(ft===null){for(;gt<de.length;gt++)ft=Re(re,de[gt],Ce),ft!==null&&(J=f(ft,J,gt),It===null?it=ft:It.sibling=ft,It=ft);return Lt&&Xa(re,gt),it}for(ft=r(ft);gt<de.length;gt++)Dn=ge(ft,re,gt,de[gt],Ce),Dn!==null&&(t&&(Vt=Dn.alternate,Vt!==null&&ft.delete(Vt.key===null?gt:Vt.key)),J=f(Dn,J,gt),It===null?it=Dn:It.sibling=Dn,It=Dn);return t&&ft.forEach(function(Fs){return n(re,Fs)}),Lt&&Xa(re,gt),it}function ct(re,J,de,Ce){if(de==null)throw Error(s(151));for(var it=null,It=null,ft=J,gt=J=0,Dn=null,Vt=de.next();ft!==null&&!Vt.done;gt++,Vt=de.next()){ft.index>gt?(Dn=ft,ft=null):Dn=ft.sibling;var Fs=te(re,ft,Vt.value,Ce);if(Fs===null){ft===null&&(ft=Dn);break}t&&ft&&Fs.alternate===null&&n(re,ft),J=f(Fs,J,gt),It===null?it=Fs:It.sibling=Fs,It=Fs,ft=Dn}if(Vt.done)return a(re,ft),Lt&&Xa(re,gt),it;if(ft===null){for(;!Vt.done;gt++,Vt=de.next())Vt=Re(re,Vt.value,Ce),Vt!==null&&(J=f(Vt,J,gt),It===null?it=Vt:It.sibling=Vt,It=Vt);return Lt&&Xa(re,gt),it}for(ft=r(ft);!Vt.done;gt++,Vt=de.next())Vt=ge(ft,re,gt,Vt.value,Ce),Vt!==null&&(t&&(Dn=Vt.alternate,Dn!==null&&ft.delete(Dn.key===null?gt:Dn.key)),J=f(Vt,J,gt),It===null?it=Vt:It.sibling=Vt,It=Vt);return t&&ft.forEach(function(rb){return n(re,rb)}),Lt&&Xa(re,gt),it}function Rt(re,J,de,Ce){if(typeof de=="object"&&de!==null&&de.type===V&&de.key===null&&de.props.ref===void 0&&(de=de.props.children),typeof de=="object"&&de!==null){switch(de.$$typeof){case B:e:{for(var it=de.key;J!==null;){if(J.key===it){if(it=de.type,it===V){if(J.tag===7){a(re,J.sibling),Ce=c(J,de.props.children),Ss(Ce,de),Ce.return=re,re=Ce;break e}}else if(J.elementType===it||typeof it=="object"&&it!==null&&it.$$typeof===le&&ur(it)===J.type){a(re,J.sibling),Ce=c(J,de.props),Ss(Ce,de),Ce.return=re,re=Ce;break e}a(re,J);break}else n(re,J);J=J.sibling}de.type===V?(Ce=ir(de.props.children,re.mode,Ce,de.key),Ss(Ce,de),Ce.return=re,re=Ce):(Ce=Ac(de.type,de.key,de.props,null,re.mode,Ce),Ss(Ce,de),Ce.return=re,re=Ce)}return S(re);case I:e:{for(it=de.key;J!==null;){if(J.key===it)if(J.tag===4&&J.stateNode.containerInfo===de.containerInfo&&J.stateNode.implementation===de.implementation){a(re,J.sibling),Ce=c(J,de.children||[]),Ce.return=re,re=Ce;break e}else{a(re,J);break}else n(re,J);J=J.sibling}Ce=sd(de,re.mode,Ce),Ce.return=re,re=Ce}return S(re);case le:return de=ur(de),Rt(re,J,de,Ce)}if(ee(de))return Ze(re,J,de,Ce);if(Ne(de)){if(it=Ne(de),typeof it!="function")throw Error(s(150));return de=it.call(de),ct(re,J,de,Ce)}if(typeof de.then=="function")return Rt(re,J,zc(de),Ce);if(de.$$typeof===Q)return Rt(re,J,Lc(re,de),Ce);Ic(re,de)}return typeof de=="string"&&de!==""||typeof de=="number"||typeof de=="bigint"?(de=""+de,J!==null&&J.tag===6?(a(re,J.sibling),Ce=c(J,de),Ce.return=re,re=Ce):(a(re,J),Ce=ad(de,re.mode,Ce),Ce.return=re,re=Ce),S(re)):a(re,J)}return function(re,J,de,Ce){try{hl=0;var it=Rt(re,J,de,Ce);return Wr=null,it}catch(ft){if(ft===Xr||ft===Oc)throw ft;var It=xi(29,ft,null,re.mode);return It.lanes=Ce,It.return=re,It}finally{}}}var dr=cg(!0),ug=cg(!1),ys=!1;function md(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function gd(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ms(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function bs(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Qt&2)!==0){var c=r.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),r.pending=n,n=Tc(t),q0(t,null,a),n}return Ec(t,r,n,a),Tc(t)}function pl(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,mi(t,a)}}function vd(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var c=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var S={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?c=f=S:f=f.next=S,a=a.next}while(a!==null);f===null?c=f=n:f=f.next=n}else c=f=n;a={baseState:r.baseState,firstBaseUpdate:c,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var xd=!1;function ml(){if(xd){var t=jr;if(t!==null)throw t}}function gl(t,n,a,r){xd=!1;var c=t.updateQueue;ys=!1;var f=c.firstBaseUpdate,S=c.lastBaseUpdate,D=c.shared.pending;if(D!==null){c.shared.pending=null;var X=D,oe=X.next;X.next=null,S===null?f=oe:S.next=oe,S=X;var xe=t.alternate;xe!==null&&(xe=xe.updateQueue,D=xe.lastBaseUpdate,D!==S&&(D===null?xe.firstBaseUpdate=oe:D.next=oe,xe.lastBaseUpdate=X))}if(f!==null){var Re=c.baseState;S=0,xe=oe=X=null,D=f;do{var te=D.lane&-536870913,ge=te!==D.lane;if(ge?(zt&te)===te:(r&te)===te){te!==0&&te===lr&&(xd=!0),xe!==null&&(xe=xe.next={lane:0,tag:D.tag,payload:D.payload,callback:null,next:null});e:{var Ze=t,ct=D;te=n;var Rt=a;switch(ct.tag){case 1:if(Ze=ct.payload,typeof Ze=="function"){Re=Ze.call(Rt,Re,te);break e}Re=Ze;break e;case 3:Ze.flags=Ze.flags&-65537|128;case 0:if(Ze=ct.payload,te=typeof Ze=="function"?Ze.call(Rt,Re,te):Ze,te==null)break e;Re=y({},Re,te);break e;case 2:ys=!0}}te=D.callback,te!==null&&(t.flags|=64,ge&&(t.flags|=8192),ge=c.callbacks,ge===null?c.callbacks=[te]:ge.push(te))}else ge={lane:te,tag:D.tag,payload:D.payload,callback:D.callback,next:null},xe===null?(oe=xe=ge,X=Re):xe=xe.next=ge,S|=te;if(D=D.next,D===null){if(D=c.shared.pending,D===null)break;ge=D,D=ge.next,ge.next=null,c.lastBaseUpdate=ge,c.shared.pending=null}}while(!0);xe===null&&(X=Re),c.baseState=X,c.firstBaseUpdate=oe,c.lastBaseUpdate=xe,f===null&&(c.shared.lanes=0),Ns|=S,t.lanes=S,t.memoizedState=Re}}function fg(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function dg(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)fg(a[t],n)}var Es=tt(null),Bc=tt(0);function hg(t,n){t=Ja,st(Bc,t),st(Es,n),Ja=t|n.baseLanes}function _d(){st(Bc,Ja),st(Es,Es.current)}function Sd(){Ja=Bc.current,ut(Es),ut(Bc)}var Wn=tt(null),$n=null;function Ts(t){var n=t.alternate;st(qn,qn.current&1),st(Wn,t),$n===null&&(n===null||Es.current!==null||n.memoizedState!==null)&&($n=t)}function yd(t){st(qn,qn.current),st(Wn,t),$n===null&&($n=t)}function pg(t){t.tag===22?(st(qn,qn.current),st(Wn,t),$n===null&&($n=t)):As()}function As(){st(qn,qn.current),st(Wn,Wn.current)}function Ni(t){ut(Wn),$n===t&&($n=null),ut(qn)}var qn=tt(0);function vl(t,n){st(Wn,Wn.current),st(qn,n)}function Md(t){ut(qn),ut(Wn),$n===t&&($n=null)}function Fc(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||jh(a)||Xh(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Ya=0,Ct=null,ln=null,Rn=null,Hc=!1,qr=!1,hr=!1,Gc=0,xl=0,Yr=null,wy=0;function bn(){throw Error(s(321))}function bd(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!Ri(t[a],n[a]))return!1;return!0}function Ed(t,n,a,r,c,f){return Ya=f,Ct=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,ae.H=t===null||t.memoizedState===null?Kg:Jg,hr=!1,f=a(r,c),hr=!1,qr&&(f=gg(n,a,r,c)),mg(t),f}function mg(t){ae.H=Yc;var n=ln!==null&&ln.next!==null;if(Ya=0,Rn=ln=Ct=null,Hc=!1,xl=0,Yr=null,n)throw Error(s(300));t===null||Nn||(t=t.dependencies,t!==null&&Dc(t)&&(Nn=!0))}function gg(t,n,a,r){Ct=t;var c=0;do{if(qr&&(Yr=null),xl=0,qr=!1,25<=c)throw Error(s(301));if(c+=1,Rn=ln=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}ae.H=Py,f=n(a,r)}while(qr);return f}function Cy(){var t=ae.H,n=t.useState()[0];return n=typeof n.then=="function"?_l(n):n,t=t.useState()[0],(ln!==null?ln.memoizedState:null)!==t&&(Ct.flags|=1024),n}function Td(){var t=Gc!==0;return Gc=0,t}function Ad(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function wd(t){if(Hc){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}Hc=!1}Ya=0,Rn=ln=Ct=null,qr=!1,xl=Gc=0,Yr=null}function ai(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Rn===null?Ct.memoizedState=Rn=t:Rn=Rn.next=t,Rn}function Tn(){if(ln===null){var t=Ct.alternate;t=t!==null?t.memoizedState:null}else t=ln.next;var n=Rn===null?Ct.memoizedState:Rn.next;if(n!==null)Rn=n,ln=t;else{if(t===null)throw Ct.alternate===null?Error(s(467)):Error(s(310));ln=t,t={memoizedState:ln.memoizedState,baseState:ln.baseState,baseQueue:ln.baseQueue,queue:ln.queue,next:null},Rn===null?Ct.memoizedState=Rn=t:Rn=Rn.next=t}return Rn}function kc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function _l(t){var n=xl;return xl+=1,Yr===null&&(Yr=[]),t=rg(Yr,t,n),n=Ct,(Rn===null?n.memoizedState:Rn.next)===null&&(n=n.alternate,ae.H=n===null||n.memoizedState===null?Kg:Jg),t}function Vc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return _l(t);if(t.$$typeof===ie)return;if(t.$$typeof===Q)return Xn(t)}throw Error(s(438,String(t)))}function Cd(t){var n=null,a=Ct.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=Ct.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=kc(),Ct.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=lt;return n.index++,a}function Za(t,n){return typeof n=="function"?n(t):n}function jc(t){var n=Tn();return Rd(n,ln,t)}function Rd(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var c=t.baseQueue,f=r.pending;if(f!==null){if(c!==null){var S=c.next;c.next=f.next,f.next=S}n.baseQueue=c=f,r.pending=null}if(f=t.baseState,c===null)t.memoizedState=f;else{n=c.next;var D=S=null,X=null,oe=n,xe=!1;do{var Re=oe.lane&-536870913;if(Re!==oe.lane?(zt&Re)===Re:(Ya&Re)===Re){var te=oe.revertLane;if(te===0)X!==null&&(X=X.next={lane:0,revertLane:0,gesture:null,action:oe.action,hasEagerState:oe.hasEagerState,eagerState:oe.eagerState,next:null}),Re===lr&&(xe=!0);else if((Ya&te)===te){oe=oe.next,te===lr&&(xe=!0);continue}else Re={lane:0,revertLane:oe.revertLane,gesture:null,action:oe.action,hasEagerState:oe.hasEagerState,eagerState:oe.eagerState,next:null},X===null?(D=X=Re,S=f):X=X.next=Re,Ct.lanes|=te,Ns|=te;Re=oe.action,hr&&a(f,Re),f=oe.hasEagerState?oe.eagerState:a(f,Re)}else te={lane:Re,revertLane:oe.revertLane,gesture:oe.gesture,action:oe.action,hasEagerState:oe.hasEagerState,eagerState:oe.eagerState,next:null},X===null?(D=X=te,S=f):X=X.next=te,Ct.lanes|=Re,Ns|=Re;oe=oe.next}while(oe!==null&&oe!==n);if(X===null?S=f:X.next=D,!Ri(f,t.memoizedState)&&(Nn=!0,xe&&(a=jr,a!==null)))throw a;t.memoizedState=f,t.baseState=S,t.baseQueue=X,r.lastRenderedState=f}return c===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Nd(t){var n=Tn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,c=a.pending,f=n.memoizedState;if(c!==null){a.pending=null;var S=c=c.next;do f=t(f,S.action),S=S.next;while(S!==c);Ri(f,n.memoizedState)||(Nn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function vg(t,n,a){var r=Ct,c=Tn(),f=Lt;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var S=!Ri((ln||c).memoizedState,a);if(S&&(c.memoizedState=a,Nn=!0),c=c.queue,Ud(Sg.bind(null,r,c,t),[t]),t=c.getSnapshot!==n||S||Rn!==null&&(Rn.memoizedState.tag&1)!==0,Zr(t?9:8,{destroy:void 0},_g.bind(null,r,c,a,n),null),t){if(r.flags|=2048,cn===null)throw Error(s(349));f||(Ya&127)!==0||xg(r,n,a)}return a}function xg(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=Ct.updateQueue,n===null?(n=kc(),Ct.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function _g(t,n,a,r){n.value=a,n.getSnapshot=r,yg(n)&&Mg(t)}function Sg(t,n,a){return a(function(){yg(n)&&Mg(t)})}function yg(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!Ri(t,a)}catch{return!0}}function Mg(t){var n=nr(t,2);n!==null&&Mi(n,t,2)}function Dd(t){var n=ai();if(typeof t=="function"){var a=t;if(t=a(),hr){Be(!0);try{a()}finally{Be(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Za,lastRenderedState:t},n}function bg(t,n,a,r){return t.baseState=a,Rd(t,ln,typeof r=="function"?r:Za)}function Ry(t,n,a,r,c){if(qc(t))throw Error(s(485));if(t=n.action,t!==null){var f={payload:c,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(S){f.listeners.push(S)}};ae.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,Eg(n,f)):(f.next=a.next,n.pending=a.next=f)}}function Eg(t,n){var a=n.action,r=n.payload,c=t.state;if(n.isTransition){var f=ae.T,S={};S.types=f!==null?f.types:null,ae.T=S;try{var D=a(c,r),X=ae.S;X!==null&&X(S,D),Tg(t,n,D)}catch(oe){Ld(t,n,oe)}finally{f!==null&&S.types!==null&&(f.types=S.types),ae.T=f}}else try{f=a(c,r),Tg(t,n,f)}catch(oe){Ld(t,n,oe)}}function Tg(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){Ag(t,n,r)},function(r){return Ld(t,n,r)}):Ag(t,n,a)}function Ag(t,n,a){n.status="fulfilled",n.value=a,wg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,Eg(t,a)))}function Ld(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,wg(n),n=n.next;while(n!==r)}t.action=null}function wg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function Cg(t,n){return n}function Rg(t,n){if(Lt){var a=cn.formState;if(a!==null){e:{var r=Ct;if(Lt){if(fn){t:{for(var c=fn,f=Ki;c.nodeType!==8;){if(!f){c=null;break t}if(c=$i(c.nextSibling),c===null){c=null;break t}}f=c.data,c=f==="F!"||f==="F"?c:null}if(c){fn=$i(c.nextSibling),r=c.data==="F!";break e}}xs(r)}r=!1}r&&(n=a[0])}}return a=ai(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Cg,lastRenderedState:n},a.queue=r,a=Yg.bind(null,Ct,r),r.dispatch=a,r=Dd(!1),f=Bd.bind(null,Ct,!1,r.queue),r=ai(),c={state:n,dispatch:null,action:t,pending:null},r.queue=c,a=Ry.bind(null,Ct,c,f,a),c.dispatch=a,r.memoizedState=t,[n,a,!1]}function Ng(t){var n=Tn();return Dg(n,ln,t)}function Dg(t,n,a){if(n=Rd(t,n,Cg)[0],t=jc(Za)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=_l(n)}catch(S){throw S===Xr?Oc:S}else r=n;n=Tn();var c=n.queue,f=c.dispatch;return a!==n.memoizedState&&(Ct.flags|=2048,Zr(9,{destroy:void 0},Ny.bind(null,c,a),null)),[r,f,t]}function Ny(t,n){t.action=n}function Lg(t){var n=Tn(),a=ln;if(a!==null)return Dg(n,a,t);Tn(),n=n.memoizedState,a=Tn();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function Zr(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=Ct.updateQueue,n===null&&(n=kc(),Ct.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function Ug(){return Tn().memoizedState}function Xc(t,n,a,r){var c=ai();Ct.flags|=t,c.memoizedState=Zr(1|n,{destroy:void 0},a,r===void 0?null:r)}function Wc(t,n,a,r){var c=Tn();r=r===void 0?null:r;var f=c.memoizedState.inst;ln!==null&&r!==null&&bd(r,ln.memoizedState.deps)?c.memoizedState=Zr(n,f,a,r):(Ct.flags|=t,c.memoizedState=Zr(1|n,f,a,r))}function Og(t,n){Xc(8390656,8,t,n)}function Ud(t,n){Wc(2048,8,t,n)}function Dy(t){Ct.flags|=4;var n=Ct.updateQueue;if(n===null)n=kc(),Ct.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function Pg(t){var n=Tn().memoizedState;return Dy({ref:n,nextImpl:t}),function(){if((Qt&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function zg(t,n){return Wc(4,2,t,n)}function Ig(t,n){return Wc(4,4,t,n)}function Bg(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Fg(t,n,a){a=a!=null?a.concat([t]):null,Wc(4,4,Bg.bind(null,n,t),a)}function Od(){}function Hg(t,n){var a=Tn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&bd(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function Gg(t,n){var a=Tn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&bd(n,r[1]))return r[0];if(r=t(),hr){Be(!0);try{t()}finally{Be(!1)}}return a.memoizedState=[r,n],r}function Pd(t,n,a){return a===void 0||(Ya&1073741824)!==0&&(zt&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=Kv(),Ct.lanes|=t,Ns|=t,a)}function kg(t,n,a,r){return Ri(a,n)?a:Es.current!==null?(t=Pd(t,a,r),Ri(t,n)||(Nn=!0),t):(Ya&106)===0||(Ya&1073741824)!==0&&(zt&261930)===0?(Nn=!0,t.memoizedState=a):(t=Kv(),Ct.lanes|=t,Ns|=t,n)}function Vg(t,n,a,r,c){var f=Le.p;Le.p=f!==0&&8>f?f:8;var S=ae.T,D={};D.types=S!==null?S.types:null,ae.T=D,Bd(t,!1,n,a);try{var X=c(),oe=ae.S;if(oe!==null&&oe(D,X),X!==null&&typeof X=="object"&&typeof X.then=="function"){var xe=Ay(X,r);Sl(t,n,xe,Oi(t))}else Sl(t,n,r,Oi(t))}catch(Re){Sl(t,n,{then:function(){},status:"rejected",reason:Re},Oi())}finally{Le.p=f,S!==null&&D.types!==null&&(S.types=D.types),ae.T=S}}function Ly(){}function zd(t,n,a,r){if(t.tag!==5)throw Error(s(476));var c=jg(t).queue;Vg(t,c,n,Qe,a===null?Ly:function(){return Xg(t),a(r)})}function jg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:Qe,baseState:Qe,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Za,lastRenderedState:Qe},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Za,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Xg(t){var n=jg(t);n.next===null&&(n=t.alternate.memoizedState),Sl(t,n.next.queue,{},Oi())}function Id(){return Xn(mo)}function Wg(){return Tn().memoizedState}function qg(){return Tn().memoizedState}function Uy(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=Oi();t=Ms(a);var r=bs(n,t,a);r!==null&&(Mi(r,n,a),pl(r,n,a)),n={cache:fd()},t.payload=n;return}n=n.return}}function Oy(t,n,a){var r=Oi();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},qc(t)?Zg(n,a):(a=nd(t,n,a,r),a!==null&&(Mi(a,t,r),Qg(a,n,r)))}function Yg(t,n,a){var r=Oi();Sl(t,n,a,r)}function Sl(t,n,a,r){var c={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(qc(t))Zg(n,c);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var S=n.lastRenderedState,D=f(S,a);if(c.hasEagerState=!0,c.eagerState=D,Ri(D,S))return Ec(t,n,c,0),cn===null&&bc(),!1}catch{}finally{}if(a=nd(t,n,c,r),a!==null)return Mi(a,t,r),Qg(a,n,r),!0}return!1}function Bd(t,n,a,r){if(r={lane:2,revertLane:Ch(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},qc(t)){if(n)throw Error(s(479))}else n=nd(t,a,r,2),n!==null&&Mi(n,t,2)}function qc(t){var n=t.alternate;return t===Ct||n!==null&&n===Ct}function Zg(t,n){qr=Hc=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function Qg(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,mi(t,a)}}var Yc={readContext:Xn,use:Vc,useCallback:bn,useContext:bn,useEffect:bn,useImperativeHandle:bn,useLayoutEffect:bn,useInsertionEffect:bn,useMemo:bn,useReducer:bn,useRef:bn,useState:bn,useDebugValue:bn,useDeferredValue:bn,useTransition:bn,useSyncExternalStore:bn,useId:bn,useHostTransitionStatus:bn,useFormState:bn,useActionState:bn,useOptimistic:bn,useMemoCache:bn,useCacheRefresh:bn,useEffectEvent:bn},Kg={readContext:Xn,use:Vc,useCallback:function(t,n){return ai().memoizedState=[t,n===void 0?null:n],t},useContext:Xn,useEffect:Og,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,Xc(4194308,4,Bg.bind(null,n,t),a)},useLayoutEffect:function(t,n){return Xc(4194308,4,t,n)},useInsertionEffect:function(t,n){Xc(4,2,t,n)},useMemo:function(t,n){var a=ai();n=n===void 0?null:n;var r=t();if(hr){Be(!0);try{t()}finally{Be(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=ai();if(a!==void 0){var c=a(n);if(hr){Be(!0);try{a(n)}finally{Be(!1)}}}else c=n;return r.memoizedState=r.baseState=c,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:c},r.queue=t,t=t.dispatch=Oy.bind(null,Ct,t),[r.memoizedState,t]},useRef:function(t){var n=ai();return t={current:t},n.memoizedState=t},useState:function(t){t=Dd(t);var n=t.queue,a=Yg.bind(null,Ct,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Od,useDeferredValue:function(t,n){var a=ai();return Pd(a,t,n)},useTransition:function(){var t=Dd(!1);return t=Vg.bind(null,Ct,t.queue,!0,!1),ai().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=Ct,c=ai();if(Lt){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),cn===null)throw Error(s(349));(zt&127)!==0||xg(r,n,a)}c.memoizedState=a;var f={value:a,getSnapshot:n};return c.queue=f,Og(Sg.bind(null,r,f,t),[t]),r.flags|=2048,Zr(9,{destroy:void 0},_g.bind(null,r,f,a,n),null),a},useId:function(){var t=ai(),n=cn.identifierPrefix;if(Lt){var a=Ma,r=ya;a=(r&~(1<<32-$e(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=Gc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=wy++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Id,useFormState:Rg,useActionState:Rg,useOptimistic:function(t){var n=ai();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Bd.bind(null,Ct,!0,a),a.dispatch=n,[t,n]},useMemoCache:Cd,useCacheRefresh:function(){return ai().memoizedState=Uy.bind(null,Ct)},useEffectEvent:function(t){var n=ai(),a={impl:t};return n.memoizedState=a,function(){if((Qt&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},Jg={readContext:Xn,use:Vc,useCallback:Hg,useContext:Xn,useEffect:Ud,useImperativeHandle:Fg,useInsertionEffect:zg,useLayoutEffect:Ig,useMemo:Gg,useReducer:jc,useRef:Ug,useState:function(){return jc(Za)},useDebugValue:Od,useDeferredValue:function(t,n){var a=Tn();return kg(a,ln.memoizedState,t,n)},useTransition:function(){var t=jc(Za)[0],n=Tn().memoizedState;return[typeof t=="boolean"?t:_l(t),n]},useSyncExternalStore:vg,useId:Wg,useHostTransitionStatus:Id,useFormState:Ng,useActionState:Ng,useOptimistic:function(t,n){var a=Tn();return bg(a,ln,t,n)},useMemoCache:Cd,useCacheRefresh:qg,useEffectEvent:Pg},Py={readContext:Xn,use:Vc,useCallback:Hg,useContext:Xn,useEffect:Ud,useImperativeHandle:Fg,useInsertionEffect:zg,useLayoutEffect:Ig,useMemo:Gg,useReducer:Nd,useRef:Ug,useState:function(){return Nd(Za)},useDebugValue:Od,useDeferredValue:function(t,n){var a=Tn();return ln===null?Pd(a,t,n):kg(a,ln.memoizedState,t,n)},useTransition:function(){var t=Nd(Za)[0],n=Tn().memoizedState;return[typeof t=="boolean"?t:_l(t),n]},useSyncExternalStore:vg,useId:Wg,useHostTransitionStatus:Id,useFormState:Lg,useActionState:Lg,useOptimistic:function(t,n){var a=Tn();return ln!==null?bg(a,ln,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Cd,useCacheRefresh:qg,useEffectEvent:Pg};function Fd(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:y({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Hd={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=Oi(),c=Ms(r);c.payload=n,a!=null&&(c.callback=a),n=bs(t,c,r),n!==null&&(Mi(n,t,r),pl(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=Oi(),c=Ms(r);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=bs(t,c,r),n!==null&&(Mi(n,t,r),pl(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=Oi(),r=Ms(a);r.tag=2,n!=null&&(r.callback=n),n=bs(t,r,a),n!==null&&(Mi(n,t,a),pl(n,t,a))}};function $g(t,n,a,r,c,f,S){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,f,S):n.prototype&&n.prototype.isPureReactComponent?!rl(a,r)||!rl(c,f):!0}function ev(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&Hd.enqueueReplaceState(n,n.state,null)}function pr(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=y({},a));for(var c in t)a[c]===void 0&&(a[c]=t[c])}return a}function tv(t){Mc(t)}function nv(t){console.error(t)}function iv(t){Mc(t)}function Zc(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function av(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function Gd(t,n,a){return a=Ms(a),a.tag=3,a.payload={element:null},a.callback=function(){Zc(t,n)},a}function sv(t){return t=Ms(t),t.tag=3,t}function rv(t,n,a,r){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var f=r.value;t.payload=function(){return c(f)},t.callback=function(){av(n,a,r)}}var S=a.stateNode;S!==null&&typeof S.componentDidCatch=="function"&&(t.callback=function(){av(n,a,r),typeof c!="function"&&(Ds===null?Ds=new Set([this]):Ds.add(this));var D=r.stack;this.componentDidCatch(r.value,{componentStack:D!==null?D:""})})}function zy(t,n,a,r,c){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&rr(n,a,c,!0),a=Wn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return $n===null?gu():a.alternate===null&&En===0&&(En=3),a.flags&=-257,a.flags|=65536,a.lanes=c,r===Pc?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Th(t,r,c)),!1;case 22:return a.flags|=65536,r===Pc?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Th(t,r,c)),!1}throw Error(s(435,a.tag))}return Th(t,r,c),gu(),!1}if(Lt)return n=Wn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,r!==od&&(t=Error(s(422),{cause:r}),cl(Yi(t,a)))):(r!==od&&(n=Error(s(423),{cause:r}),cl(Yi(n,a))),t=t.current.alternate,t.flags|=65536,c&=-c,t.lanes|=c,r=Yi(r,a),c=Gd(t.stateNode,r,c),vd(t,c),En!==4&&(En=2)),!1;var f=Error(s(520),{cause:r});if(f=Yi(f,a),Cl===null?Cl=[f]:Cl.push(f),En!==4&&(En=2),n===null)return!0;r=Yi(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=c&-c,a.lanes|=t,t=Gd(a.stateNode,r,t),vd(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Ds===null||!Ds.has(f))))return a.flags|=65536,c&=-c,a.lanes|=c,c=sv(c),rv(c,t,a,r),vd(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var kd=Error(s(461)),Nn=!1;function Un(t,n,a,r){n.child=t===null?ug(n,null,a,r):dr(n,t.child,a,r)}function ov(t,n,a,r,c){a=a.render;var f=n.ref;if("ref"in r){var S={};for(var D in r)D!=="ref"&&(S[D]=r[D])}else S=r;return or(n),r=Ed(t,n,a,S,f,c),D=Td(),t!==null&&!Nn?(Ad(t,n,c),Qa(t,n,c)):(Lt&&D&&Cc(n),n.flags|=1,Un(t,n,r,c),n.child)}function lv(t,n,a,r,c){if(t===null){var f=a.type;return typeof f=="function"&&!id(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,cv(t,n,f,r,c)):(t=Ac(a.type,null,r,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!Qd(t,c)){var S=f.memoizedProps;if(a=a.compare,a=a!==null?a:rl,a(S,r)&&t.ref===n.ref)return Qa(t,n,c)}return n.flags|=1,t=ja(f,r),t.ref=n.ref,t.return=n,n.child=t}function cv(t,n,a,r,c){if(t!==null){var f=t.memoizedProps;if(rl(f,r)&&t.ref===n.ref)if(Nn=!1,n.pendingProps=r=f,Qd(t,c))(t.flags&131072)!==0&&(Nn=!0);else return n.lanes=t.lanes,Qa(t,n,c)}return Vd(t,n,a,r,c)}function uv(t,n,a,r){var c=r.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(r=n.child=t.child,c=0;r!==null;)c=c|r.lanes|r.childLanes,r=r.sibling;r=c&~f}else r=0,n.child=null;return fv(t,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Uc(n,f!==null?f.cachePool:null),f!==null?hg(n,f):_d(),pg(n);else return r=n.lanes=536870912,fv(t,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(Uc(n,f.cachePool),hg(n,f),As(),n.memoizedState=null):(t!==null&&Uc(n,null),_d(),As());return Un(t,n,c,a),n.child}function yl(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function fv(t,n,a,r,c){var f=hd();return f=f===null?null:{parent:Cn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&Uc(n,null),_d(),pg(n),t!==null&&rr(t,n,r,!0),n.childLanes=c,null}function Qc(t,n){return n=Kc({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function dv(t,n,a){return dr(n,t.child,null,a),t=Qc(n,n.pendingProps),t.flags|=2,Ni(n),n.memoizedState=null,t}function Iy(t,n,a){var r=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Lt){if(r.mode==="hidden")return t=Qc(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},yl(null,t);if(yd(n),(t=fn)?(t=Bx(t,Ki),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:gs!==null?{id:ya,overflow:Ma}:null,retryLane:536870912,hydrationErrors:null},a=Z0(t),a.return=n,n.child=a,Fn=n,fn=null)):t=null,t===null)throw xs(n);return n.lanes=536870912,null}return Qc(n,r)}var f=t.memoizedState;if(f!==null){var S=f.dehydrated;if(yd(n),c)if(n.flags&256)n.flags&=-257,n=dv(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(Nn||rr(t,n,a,!1),c=(a&t.childLanes)!==0,Nn||c){if(Es.current===null){if(r=cn,r!==null&&(S=gi(r,a),S!==0&&S!==f.retryLane))throw f.retryLane=S,nr(t,S),Mi(r,t,S),kd;gu()}n=dv(t,n,a)}else t=f.treeContext,fn=$i(S.nextSibling),Fn=n,Lt=!0,vs=null,Ki=!1,t!==null&&J0(n,t),n=Qc(n,r),n.flags|=134221824;return n}return t=ja(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Qr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function Vd(t,n,a,r,c){return or(n),a=Ed(t,n,a,r,void 0,c),r=Td(),t!==null&&!Nn?(Ad(t,n,c),Qa(t,n,c)):(Lt&&r&&Cc(n),n.flags|=1,Un(t,n,a,c),n.child)}function hv(t,n,a,r,c,f){return or(n),n.updateQueue=null,a=gg(n,r,a,c),mg(t),r=Td(),t!==null&&!Nn?(Ad(t,n,f),Qa(t,n,f)):(Lt&&r&&Cc(n),n.flags|=1,Un(t,n,a,f),n.child)}function pv(t,n,a,r,c){if(or(n),n.stateNode===null){var f=Hr,S=a.contextType;typeof S=="object"&&S!==null&&(f=Xn(S)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=Hd,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},md(n),S=a.contextType,f.context=typeof S=="object"&&S!==null?Xn(S):Hr,f.state=n.memoizedState,S=a.getDerivedStateFromProps,typeof S=="function"&&(Fd(n,a,S,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(S=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),S!==f.state&&Hd.enqueueReplaceState(f,f.state,null),gl(n,r,f,c),ml(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){f=n.stateNode;var D=n.memoizedProps,X=pr(a,D);f.props=X;var oe=f.context,xe=a.contextType;S=Hr,typeof xe=="object"&&xe!==null&&(S=Xn(xe));var Re=a.getDerivedStateFromProps;xe=typeof Re=="function"||typeof f.getSnapshotBeforeUpdate=="function",D=n.pendingProps!==D,xe||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(D||oe!==S)&&ev(n,f,r,S),ys=!1;var te=n.memoizedState;f.state=te,gl(n,r,f,c),ml(),oe=n.memoizedState,D||te!==oe||ys?(typeof Re=="function"&&(Fd(n,a,Re,r),oe=n.memoizedState),(X=ys||$g(n,a,X,r,te,oe,S))?(xe||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=oe),f.props=r,f.state=oe,f.context=S,r=X):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,gd(t,n),S=n.memoizedProps,xe=pr(a,S),f.props=xe,Re=n.pendingProps,te=f.context,oe=a.contextType,X=Hr,typeof oe=="object"&&oe!==null&&(X=Xn(oe)),D=a.getDerivedStateFromProps,(oe=typeof D=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(S!==Re||te!==X)&&ev(n,f,r,X),ys=!1,te=n.memoizedState,f.state=te,gl(n,r,f,c),ml();var ge=n.memoizedState;S!==Re||te!==ge||ys||t!==null&&t.dependencies!==null&&Dc(t.dependencies)?(typeof D=="function"&&(Fd(n,a,D,r),ge=n.memoizedState),(xe=ys||$g(n,a,xe,r,te,ge,X)||t!==null&&t.dependencies!==null&&Dc(t.dependencies))?(oe||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,ge,X),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,ge,X)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||S===t.memoizedProps&&te===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||S===t.memoizedProps&&te===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=ge),f.props=r,f.state=ge,f.context=X,r=xe):(typeof f.componentDidUpdate!="function"||S===t.memoizedProps&&te===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||S===t.memoizedProps&&te===t.memoizedState||(n.flags|=1024),r=!1)}return f=r,Qr(t,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&r?(n.child=dr(n,t.child,null,c),n.child=dr(n,null,a,c)):Un(t,n,a,c),n.memoizedState=f.state,t=n.child):t=Qa(t,n,c),t}function mv(t,n,a,r){return ar(),n.flags|=256,Un(t,n,a,r),n.child}var jd={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Xd(t){return{baseLanes:t,cachePool:ag()}}function Wd(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=Ui),t}function gv(t,n,a){var r=n.pendingProps,c=!1,f=(n.flags&128)!==0,S;if((S=f)||(S=t!==null&&t.memoizedState===null?!1:(qn.current&2)!==0),S&&(c=!0,n.flags&=-129),S=(n.flags&32)!==0,n.flags&=-33,t===null){if(Lt){if(c?Ts(n):As(),(t=fn)?(t=Bx(t,Ki),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:gs!==null?{id:ya,overflow:Ma}:null,retryLane:536870912,hydrationErrors:null},a=Z0(t),a.return=n,n.child=a,Fn=n,fn=null)):t=null,t===null)throw xs(n);return Xh(t)?n.lanes=32:n.lanes=536870912,null}return f=r.children,r=r.fallback,c?(As(),c=n.mode,f=Kc({mode:"hidden",children:f},c),r=ir(r,c,a,null),f.return=n,r.return=n,f.sibling=r,n.child=f,r=n.child,r.memoizedState=Xd(a),r.childLanes=Wd(t,S,a),n.memoizedState=jd,yl(null,r)):(Ts(n),qd(n,f))}var D=t.memoizedState;if(D!==null){var X=D.dehydrated;if(X!==null)return By(t,n,f,S,r,X,D,a)}return c?(As(),c=r.fallback,f=n.mode,D=t.child,X=D.sibling,r=ja(D,{mode:"hidden",children:r.children}),r.subtreeFlags=D.subtreeFlags&1206910976,X!==null?c=ja(X,c):(c=ir(c,f,a,null),c.flags|=2),c.return=n,r.return=n,r.sibling=c,n.child=r,yl(null,r),r=n.child,c=t.child.memoizedState,c===null?c=Xd(a):(f=c.cachePool,f!==null?(D=Cn._currentValue,f=f.parent!==D?{parent:D,pool:D}:f):f=ag(),c={baseLanes:c.baseLanes|a,cachePool:f}),r.memoizedState=c,r.childLanes=Wd(t,S,a),n.memoizedState=jd,yl(t.child,r)):(Ts(n),a=t.child,t=a.sibling,a=ja(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(S=n.deletions,S===null?(n.deletions=[t],n.flags|=16):S.push(t)),n.child=a,n.memoizedState=null,a)}function qd(t,n){return n=Kc({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Kc(t,n){return t=xi(22,t,null,n),t.lanes=0,t}function Jc(t,n,a){return dr(n,t.child,null,a),t=qd(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function By(t,n,a,r,c,f,S,D){if(a)return n.flags&256?(Ts(n),n.flags&=-257,Jc(t,n,D)):n.memoizedState!==null?(As(),n.child=t.child,n.flags|=128,null):(As(),f=c.fallback,S=n.mode,c=Kc({mode:"visible",children:c.children},S),f=ir(f,S,D,null),f.flags|=2,c.return=n,f.return=n,c.sibling=f,n.child=c,dr(n,t.child,null,D),c=n.child,c.memoizedState=Xd(D),c.childLanes=Wd(t,r,D),n.memoizedState=jd,yl(null,c));if(Ts(n),Xh(f)){if(r=f.nextSibling&&f.nextSibling.dataset,r)var X=r.dgst;return r=X,r!==""&&(c=Error(s(419)),c.stack="",c.digest=r,cl({value:c,source:null,stack:null})),Jc(t,n,D)}if(Nn||rr(t,n,D,!1),r=(D&t.childLanes)!==0,Nn||r){if(Es.current!==null)return Jc(t,n,D);if(r=cn,r!==null&&(c=gi(r,D),c!==0&&c!==S.retryLane))throw S.retryLane=c,nr(t,c),Mi(r,t,c),kd;return jh(f)||gu(),Jc(t,n,D)}return jh(f)?(n.flags|=192,n.child=t.child,null):(t=S.treeContext,fn=$i(f.nextSibling),Fn=n,Lt=!0,vs=null,Ki=!1,t!==null&&J0(n,t),n=qd(n,c.children),n.flags|=134221824,n)}function vv(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),Nc(t.return,n,a)}function xv(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&Fc(a)===null&&(n=t),t=t.sibling}return n}function $c(t,n,a,r,c,f){var S=t.memoizedState;S===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:c,treeForkCount:f}:(S.isBackwards=n,S.rendering=null,S.renderingStartTime=0,S.last=r,S.tail=a,S.tailMode=c,S.treeForkCount=f)}function Yd(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function Zd(t,n,a){var r=n.pendingProps,c=r.revealOrder,f=r.tail;r=r.children;var S=qn.current;if(n.flags&128)return vl(n,S),null;var D=(S&2)!==0;if(D?(S=S&1|2,n.flags|=128):S&=1,vl(n,S),c==="backwards"&&t!==null?(Yd(t),Un(t,n,r,a),Yd(t)):Un(t,n,r,a),r=Lt?ll:0,!D&&t!==null&&(t.flags&128)!==0)e:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&vv(t,a,n);else if(t.tag===19)vv(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break e;for(;t.sibling===null;){if(t.return===null||t.return===n)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(c){case"backwards":a=xv(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,Yd(n)),$c(n,!0,c,null,f,r);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&Fc(t)===null){n.child=c;break}t=c.sibling,c.sibling=a,a=c,c=t}$c(n,!0,a,null,f,r);break;case"together":$c(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=xv(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),$c(n,!1,c,a,f,r)}return n.child}function _v(t,n,a){var r=n.pendingProps;return _s(n,n.type,r.value),Un(t,n,r.children,a),n.child}function Qa(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Ns|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(rr(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=ja(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ja(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function Qd(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Dc(t)))}function Fy(t,n,a){switch(n.tag){case 3:un(n,n.stateNode.containerInfo),_s(n,Cn,t.memoizedState.cache),ar();break;case 27:case 5:An(n);break;case 4:un(n,n.stateNode.containerInfo);break;case 10:_s(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,yd(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return Ts(n),n.flags|=128,null;r=rr(t,n,a,!1);var c=n.child.childLanes;return r||(a&c)!==0?gv(t,n,a):(Ts(n),t=Qa(t,n,a),t!==null?t.sibling:null)}Ts(n);break;case 19:if(n.flags&128)return Zd(t,n,a);if(c=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(rr(t,n,a,!1),r=(a&n.childLanes)!==0),c){if(r)return Zd(t,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),vl(n,qn.current),r)break;return null;case 22:return n.lanes=0,uv(t,n,a,n.pendingProps);case 24:_s(n,Cn,t.memoizedState.cache)}return Qa(t,n,a)}function Sv(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)Nn=!0;else{if(!Qd(t,a)&&(n.flags&128)===0)return Nn=!1,Fy(t,n,a);Nn=(t.flags&131072)!==0}else Nn=!1,Lt&&(n.flags&1048576)!==0&&K0(n,ll,n.index);switch(n.lanes=0,n.tag){case 16:e:{var r=n.pendingProps;if(t=ur(n.elementType),n.type=t,typeof t=="function")id(t)?(r=pr(t,r),n.tag=1,n=pv(null,n,t,r,a)):(n.tag=0,n=Vd(null,n,t,r,a));else{if(t!=null){var c=t.$$typeof;if(c===W){n.tag=11,n=ov(null,n,t,r,a);break e}else if(c===Z){n.tag=14,n=lv(null,n,t,r,a);break e}else if(c===Q){n.tag=10,n.type=t,n=_v(null,n,a);break e}}throw n=ke(t)||t,Error(s(306,n,""))}}return n;case 0:return Vd(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,c=pr(r,n.pendingProps),pv(t,n,r,c,a);case 3:e:{if(un(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;c=f.element,gd(t,n),gl(n,r,null,a);var S=n.memoizedState;if(r=S.cache,_s(n,Cn,r),r!==f.cache&&ud(n,[Cn],a,!0),ml(),r=S.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:S.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=mv(t,n,r,a);break e}else if(r!==c){c=Yi(Error(s(424)),n),cl(c),n=mv(t,n,r,a);break e}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(fn=$i(t.firstChild),Fn=n,Lt=!0,vs=null,Ki=!0,a=ug(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(ar(),r===c){n=Qa(t,n,a);break e}Un(t,n,r,a)}n=n.child}return n;case 26:return Qr(t,n),t===null?(a=Xx(n.type,null,n.pendingProps,null))?n.memoizedState=a:Lt||(n.stateNode=Ex(n.type,n.pendingProps,Yt.current,n)):n.memoizedState=Xx(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return An(n),t===null&&Lt&&(r=n.stateNode=Gx(n.type,n.pendingProps,Yt.current),Fn=n,Ki=!0,c=fn,Os(n.type)?(Wh=c,fn=$i(r.firstChild)):fn=c),Un(t,n,n.pendingProps.children,a),Qr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Lt&&((c=r=fn)&&(r=UM(r,n.type,n.pendingProps,Ki),r!==null?(n.stateNode=r,Fn=n,fn=$i(r.firstChild),Ki=!1,c=!0):c=!1),c||xs(n)),An(n),c=n.type,f=n.pendingProps,S=t!==null?t.memoizedProps:null,r=f.children,Ih(c,f)?r=null:S!==null&&Ih(c,S)&&(n.flags|=32),n.memoizedState!==null&&(c=Ed(t,n,Cy,null,null,a),mo._currentValue=c),Qr(t,n),Un(t,n,r,a),n.child;case 6:return t===null&&Lt&&((t=a=fn)&&(a=OM(a,n.pendingProps,Ki),a!==null?(n.stateNode=a,Fn=n,fn=null,t=!0):t=!1),t||xs(n)),null;case 13:return gv(t,n,a);case 4:return un(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=dr(n,null,r,a):Un(t,n,r,a),n.child;case 11:return ov(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,Qr(t,n),Un(t,n,r,a),n.child;case 8:return Un(t,n,n.pendingProps.children,a),n.child;case 12:return Un(t,n,n.pendingProps.children,a),n.child;case 10:return _v(t,n,a);case 9:return c=n.type._context,r=n.pendingProps.children,or(n),c=Xn(c),r=r(c),n.flags|=1,Un(t,n,r,a),n.child;case 14:return lv(t,n,n.type,n.pendingProps,a);case 15:return cv(t,n,n.type,n.pendingProps,a);case 19:return Zd(t,n,a);case 31:return Iy(t,n,a);case 22:return uv(t,n,a,n.pendingProps);case 24:return or(n),r=Xn(Cn),t===null?(c=hd(),c===null&&(c=cn,f=fd(),c.pooledCache=f,f.refCount++,f!==null&&(c.pooledCacheLanes|=a),c=f),n.memoizedState={parent:r,cache:c},md(n),_s(n,Cn,c)):((t.lanes&a)!==0&&(gd(t,n),gl(n,null,null,a),ml()),c=t.memoizedState,f=n.memoizedState,c.parent!==r?(c={parent:r,cache:r},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),_s(n,Cn,r)):(r=f.cache,_s(n,Cn,r),r!==c.cache&&ud(n,[Cn],a,!0))),Un(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:Lt&&Cc(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:Qr(t,n),Un(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Ka(t){t.flags|=4}function Kd(t,n,a,r,c){var f;if((f=(t.mode&32)!==0)&&(f=a===null?Zx(n,r):Zx(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),f){if(t.flags|=16777216,(c&335544128)===c)if(t.stateNode.complete)t.flags|=8192;else if(tx())t.flags|=8192;else throw fr=Pc,pd}else t.flags&=-16777217}function yv(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Qx(n))if(tx())t.flags|=8192;else throw fr=Pc,pd}function eu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Ba():536870912,t.lanes|=n,to|=n)}function Ml(t,n){if(!Lt)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function dn(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags&1206910976,r|=c.flags&1206910976,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags,r|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function Hy(t,n,a){var r=n.pendingProps;switch(rd(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return dn(n),null;case 1:return dn(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),qa(Cn),$(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Vr(n)?Ka(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,ld())),dn(n),null;case 26:var c=n.type,f=n.memoizedState;return t===null?(Ka(n),f!==null?(dn(n),yv(n,f)):(dn(n),Kd(n,c,null,r,a))):f?f!==t.memoizedState?(Ka(n),dn(n),yv(n,f)):(dn(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&Ka(n),dn(n),Kd(n,c,t,r,a)),null;case 27:if(Ee(n),a=Yt.current,c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Ka(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return dn(n),n.subtreeFlags&=-33554433,null}t=Ht.current,Vr(n)?$0(n):(t=Gx(c,r,a),n.stateNode=t,Ka(n))}return dn(n),n.subtreeFlags&=-33554433,null;case 5:if(Ee(n),c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Ka(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return dn(n),n.subtreeFlags&=-33554433,null}if(f=Ht.current,Vr(n))$0(n);else{var S=Ul(Yt.current);switch(f){case 1:f=S.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:f=S.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":f=S.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":f=S.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":f=S.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?S.createElement("select",{is:r.is}):S.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?S.createElement(c,{is:r.is}):S.createElement(c)}}f[yn]=n,f[jn]=r;e:for(S=n.child;S!==null;){if(S.tag===5||S.tag===6)f.appendChild(S.stateNode);else if(S.tag!==4&&S.tag!==27&&S.child!==null){S.child.return=S,S=S.child;continue}if(S===n)break e;for(;S.sibling===null;){if(S.return===null||S.return===n)break e;S=S.return}S.sibling.return=S.return,S=S.sibling}n.stateNode=f;e:switch(Zn(f,c,r),c){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}r&&Ka(n)}}return dn(n),n.subtreeFlags&=-33554433,Kd(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&Ka(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=Yt.current,Vr(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,c=Fn,c!==null)switch(c.tag){case 27:case 5:r=c.memoizedProps}t[yn]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||Sx(t.nodeValue,a)),t||xs(n,!0)}else t=Ul(t).createTextNode(r),t[yn]=n,n.stateNode=t}return dn(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=Vr(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[yn]=n}else ar(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;dn(n),t=!1}else a=ld(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(Ni(n),n):(Ni(n),null);if((n.flags&128)!==0)throw Error(s(558))}return dn(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(c=Vr(n),r!==null&&r.dehydrated!==null){if(t===null){if(!c)throw Error(s(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(s(317));c[yn]=n}else ar(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;dn(n),c=!1}else c=ld(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(Ni(n),n):(Ni(n),null)}return Ni(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,c=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(c=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==c&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),eu(n,n.updateQueue),dn(n),null);case 4:return $(),t===null&&Lh(n.stateNode.containerInfo),n.flags|=67108864,dn(n),null;case 10:return qa(n.type),dn(n),null;case 19:if(Md(n),r=n.memoizedState,r===null)return dn(n),null;if(c=(n.flags&128)!==0,f=r.rendering,f===null)if(c)Ml(r,!1);else{if(En!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=Fc(t),f!==null){for(n.flags|=128,Ml(r,!1),t=f.updateQueue,n.updateQueue=t,eu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Y0(a,t),a=a.sibling;return vl(n,qn.current&1|2),Lt&&Xa(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&ve()>du&&(n.flags|=128,c=!0,Ml(r,!1),n.lanes=4194304)}else{if(!c)if(t=Fc(f),t!==null){if(n.flags|=128,c=!0,t=t.updateQueue,n.updateQueue=t,eu(n,t),Ml(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!f.alternate&&!Lt)return dn(n),null}else 2*ve()-r.renderingStartTime>du&&a!==536870912&&(n.flags|=128,c=!0,Ml(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(t=r.last,t!==null?t.sibling=f:n.child=f,r.last=f)}if(r.tail!==null){t=r.tail;e:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=ve(),t.sibling=null,f=qn.current,f=c?f&1|2:f&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||Lt?vl(n,f):(a=f,st(Wn,n),st(qn,a),$n===null&&($n=n)),Lt&&Xa(n,r.treeForkCount),t}return dn(n),null;case 22:case 23:return Ni(n),Sd(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(dn(n),n.subtreeFlags&6&&(n.flags|=8192)):dn(n),a=n.updateQueue,a!==null&&eu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&ut(cr),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),qa(Cn),dn(n),null;case 25:return null;case 30:return n.flags|=33554432,dn(n),null}throw Error(s(156,n.tag))}function Gy(t,n){switch(rd(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return qa(Cn),$(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return Ee(n),null;case 31:if(n.memoizedState!==null){if(Ni(n),n.alternate===null)throw Error(s(340));ar()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(Ni(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));ar()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Md(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return $(),null;case 10:return qa(n.type),null;case 22:case 23:return Ni(n),Sd(),t!==null&&ut(cr),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return qa(Cn),null;case 25:return null;default:return null}}function Mv(t,n){switch(rd(n),n.tag){case 3:qa(Cn),$();break;case 26:case 27:case 5:Ee(n);break;case 4:$();break;case 31:n.memoizedState!==null&&Ni(n);break;case 13:Ni(n);break;case 19:Md(n);break;case 10:qa(n.type);break;case 22:case 23:Ni(n),Sd(),t!==null&&ut(cr);break;case 24:qa(Cn)}}function bl(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var c=r.next;a=c;do{if((a.tag&t)===t){r=void 0;var f=a.create,S=a.inst;r=f(),S.destroy=r}a=a.next}while(a!==c)}}catch(D){nn(n,n.return,D)}}function ws(t,n,a){try{var r=n.updateQueue,c=r!==null?r.lastEffect:null;if(c!==null){var f=c.next;r=f;do{if((r.tag&t)===t){var S=r.inst,D=S.destroy;if(D!==void 0){S.destroy=void 0,c=n;var X=a,oe=D;try{oe()}catch(xe){nn(c,X,xe)}}}r=r.next}while(r!==f)}}catch(xe){nn(n,n.return,xe)}}function bv(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{dg(n,a)}catch(r){nn(t,t.return,r)}}}function Ev(t,n,a){a.props=pr(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){nn(t,n,r)}}function ba(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var c=t.stateNode,f=ka(t.memoizedProps,c);(c.ref===null||c.ref.name!==f)&&(c.ref=Dx(f)),r=c.ref;break;case 7:if(t.stateNode===null){var S=new Pi(t);v(t.child,!1,DM,S,void 0,void 0),t.stateNode=S}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(D){nn(t,n,D)}}function Yn(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(c){nn(t,n,c)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){nn(t,n,c)}else a.current=null}function tu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Ix(t.stateNode,n[a])}function Tv(t){for(var n=t.return;n!==null&&($d(n)&&Ix(t.stateNode,n.stateNode),!Jd(n));)n=n.return}function El(t){for(var n=t.return;n!==null&&($d(n)&&LM(t.stateNode,n.stateNode),!Jd(n));)n=n.return}function Jd(t){return t.tag===5||t.tag===3||t.tag===27}function $d(t){return t&&t.tag===7&&t.stateNode!==null}function eh(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break e;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(c){nn(t,t.return,c)}}function th(t,n,a){try{var r=t.stateNode;hM(r,t.type,a,n),r[jn]=n}catch(c){nn(t,t.return,c)}}function Av(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Os(t.type)||t.tag===4}function nh(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Av(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Os(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function ih(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Sa)),tu(t,r),xt=!0;else if(c!==4&&(c===27&&(tu(t,r),r=null,Os(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(ih(t,n,a,r),t=t.sibling;t!==null;)ih(t,n,a,r),t=t.sibling}function nu(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?a.insertBefore(c,n):a.appendChild(c),tu(t,r),xt=!0;else if(c!==4&&(c===27&&(tu(t,r),r=null,Os(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(nu(t,n,a,r),t=t.sibling;t!==null;)nu(t,n,a,r),t=t.sibling}function wv(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Zn(n,r,a),n[yn]=t,n[jn]=a}catch(f){nn(t,t.return,f)}}var iu=!1,Di=null;function Cv(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(iu=!0)}var Ea=null;function Rv(){var t=Ea;return Ea=null,t}var _i=0;function Kr(t,n,a,r,c){return _i=0,Nv(t.child,n,a,r,c)}function Nv(t,n,a,r,c){for(var f=!1;t!==null;){if(t.tag===5){var S=t.stateNode;if(r!==null){var D=Hh(S);r.push(D),D.view&&(f=!0)}else f||Hh(S).view&&(f=!0);iu=!0,Rx(S,_i===0?n:n+"_"+_i,a),_i++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&c||Nv(t.child,n,a,r,c)&&(f=!0));t=t.sibling}return f}function Ta(t,n){for(;t!==null;)t.tag===5?Nx(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Ta(t.child,n)),t=t.sibling}function au(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(au(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=Va(n.default,n.share),n!=="none"&&(Kr(t,a,n,null,!1)||Ta(t.child,!1))}t=t.sibling}}function ah(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,c=ka(r,a),f=Va(r.default,a.paired?r.share:r.enter);f!=="none"?Kr(t,c,f,null,!1)?(au(t),a.paired||n||so(t,r.onEnter)):Ta(t.child,!1):au(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)ah(t,n),t=t.sibling;else au(t)}function sh(t){if(Di!==null&&Di.size!==0){var n=Di;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var c=n.get(r);if(c!==void 0){var f=Va(a.default,a.share);if(f!=="none"&&(Kr(t,r,f,null,!1)?(f=t.stateNode,c.paired=f,f.paired=c,so(t,a.onShare)):Ta(t.child,!1)),n.delete(r),n.size===0)break}}}sh(t)}t=t.sibling}}}function rh(t){if(t.tag===30){var n=t.memoizedProps,a=ka(n,t.stateNode),r=Di!==null?Di.get(a):void 0,c=Va(n.default,r!==void 0?n.share:n.exit);c!=="none"&&(Kr(t,a,c,null,!1)?r!==void 0?(c=t.stateNode,r.paired=c,c.paired=r,Di.delete(a),so(t,n.onShare)):so(t,n.onExit):Ta(t.child,!1)),Di!==null&&sh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)rh(t),t=t.sibling;else Di!==null&&sh(t)}function Dv(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=ka(n,t.stateNode);n=Va(n.default,n.update),t.flags&=-5,n!=="none"&&Kr(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Dv(t);t=t.sibling}}function oh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Ta(t.child,!1))}oh(t)}t=t.sibling}}function su(t){if(t.tag===30)t.stateNode.paired=null,Ta(t.child,!1),oh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)su(t),t=t.sibling;else oh(t)}function Lv(t){for(t=t.child;t!==null;)t.tag===30?Ta(t.child,!1):(t.subtreeFlags&33554432)!==0&&Lv(t),t=t.sibling}function lh(t,n,a,r,c,f,S){for(var D=!1;n!==null;){if(n.tag===5){var X=n.stateNode;if(f!==null&&_i<f.length){var oe=f[_i],xe=Hh(X);(oe.view||xe.view)&&(D=!0);var Re;if(Re=(t.flags&4)===0)if(xe.clip)Re=!0;else{Re=oe.rect;var te=xe.rect;Re=Re.y!==te.y||Re.x!==te.x||Re.height!==te.height||Re.width!==te.width}Re&&(t.flags|=4),xe.abs?xe=!oe.abs:(oe=oe.rect,xe=xe.rect,xe=oe.height!==xe.height||oe.width!==xe.width),xe&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Rx(X,_i===0?a:a+"_"+_i,c),D&&(t.flags&4)!==0||(Ea===null&&(Ea=[]),Ea.push(X,_i===0?r:r+"_"+_i,n.memoizedProps)),_i++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&S?t.flags|=n.flags&32:lh(t,n.child,a,r,c,f,S)&&(D=!0));n=n.sibling}return D}function Uv(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,c=ka(a,r),f=Va(a.default,a.update),S;S=t.memoizedState,t.memoizedState=null,r=t;var D=t.child;_i=0,c=lh(r,D,c,c,f,S,!1),(t.flags&4)!==0&&c&&so(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&Uv(t);t=t.sibling}}var Hn=!1,Jt=!1,Aa=!1,ch=!1,Ov=typeof WeakSet=="function"?WeakSet:Set,Gn=null,wa=!1,Tl=!1,ru=!1,uh=!1;function ky(t,n,a){if(t=t.containerInfo,Ph=go,t=B0(t),Qf(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else e:{r=(r=t.ownerDocument)&&r.defaultView||window;var c=r.getSelection&&r.getSelection();if(c&&c.rangeCount!==0){r=c.anchorNode;var f=c.anchorOffset,S=c.focusNode;c=c.focusOffset;try{r.nodeType,S.nodeType}catch{r=null;break e}var D=0,X=-1,oe=-1,xe=0,Re=0,te=t,ge=null;t:for(;;){for(var Ze;te!==r||f!==0&&te.nodeType!==3||(X=D+f),te!==S||c!==0&&te.nodeType!==3||(oe=D+c),te.nodeType===3&&(D+=te.nodeValue.length),(Ze=te.firstChild)!==null;)ge=te,te=Ze;for(;;){if(te===t)break t;if(ge===r&&++xe===f&&(X=D),ge===S&&++Re===c&&(oe=D),(Ze=te.nextSibling)!==null)break;te=ge,ge=te.parentNode}te=Ze}r=X===-1||oe===-1?null:{start:X,end:oe}}else r=null}r=r||{start:0,end:0}}else r=null;for(zh={focusedElem:t,selectionRange:r},go=!1,a=(a&335544064)===a,Gn=n,n=a?9270:1024;Gn!==null;){if(t=Gn,a&&(r=t.deletions,r!==null))for(f=0;f<r.length;f++)a&&rh(r[f]);if(t.alternate===null&&(t.flags&2)!==0)a&&Cv(t),ou(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&rh(r),ou(a);continue}else if(r!==null&&r.memoizedState!==null){a&&Cv(t),ou(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,Gn=r):(a&&Dv(t),ou(a))}}Di=null}function ou(t){for(;Gn!==null;){var n=Gn,a=t,r=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&r!==null){a=void 0,c=r.memoizedProps,r=r.memoizedState;var f=n.stateNode;try{var S=pr(n.type,c);a=f.getSnapshotBeforeUpdate(S,r),f.__reactInternalSnapshotBeforeUpdate=a}catch(D){nn(n,n.return,D)}}break;case 3:if((c&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)Vh(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":Vh(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=ka(r.memoizedProps,r.stateNode),c=n.memoizedProps,c=Va(c.default,c.update),c!=="none"&&Kr(r,a,c,r.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,Gn=r;break}Gn=n.return}}function Pv(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:Ca(t,a),r&4&&bl(5,a);break;case 1:if(Ca(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(S){nn(a,a.return,S)}else{var c=pr(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(c,n,t.__reactInternalSnapshotBeforeUpdate)}catch(S){nn(a,a.return,S)}}r&64&&bv(a),r&512&&ba(a,a.return);break;case 3:if(Ca(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{dg(t,n)}catch(S){nn(a,a.return,S)}}break;case 27:n===null&&r&4&&wv(a);case 26:case 5:Ca(t,a),n===null&&r&4&&eh(a),r&512&&ba(a,a.return);break;case 12:Ca(t,a);break;case 31:Ca(t,a),r&4&&Fv(t,a);break;case 13:Ca(t,a),r&4&&Hv(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=eM.bind(null,a),PM(t,a))));break;case 22:if(r=a.memoizedState!==null||Hn,!r){var f=n!==null&&n.memoizedState!==null||Jt;n=Hn,c=Jt,Hn=r,(Jt=f)&&!c?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),fa(t,a,r)):Ca(t,a),Hn=n,Jt=c}break;case 30:Ca(t,a),r&512&&ba(a,a.return);break;case 7:r&512&&ba(a,a.return);default:Ca(t,a)}}function fh(t,n){for(t=t.child;t!==null;)zv(t,n),t=t.sibling}function zv(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var c=t.stateNode,f=t.memoizedProps.style,S=f!=null&&f.hasOwnProperty("display")?f.display:null;c.style.display=S==null||typeof S=="boolean"?"":(""+S).trim()}}catch(X){nn(t,t.return,X)}dh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,xt=!0}catch(X){nn(t,t.return,X)}break;case 18:try{var D=t.stateNode;n?Cx(D,!0):Cx(t.stateNode,!1)}catch(X){nn(t,t.return,X)}break;case 22:case 23:t.memoizedState===null&&fh(t,n);break;default:fh(t,n)}}function dh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){e:{var a=t,r=n;switch(a.tag){case 4:zv(a,r);break e;case 22:a.memoizedState===null&&dh(a,r);break e;default:dh(a,r)}}t=t.sibling}}function Iv(t){var n=t.alternate;n!==null&&(t.alternate=null,Iv(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Xe(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var mn=null,Si=!1;function ca(t,n,a){for(a=a.child;a!==null;)Bv(t,n,a),a=a.sibling}function Bv(t,n,a){if(et&&typeof et.onCommitFiberUnmount=="function")try{et.onCommitFiberUnmount(qe,a)}catch{}switch(a.tag){case 26:Jt||Yn(a,n),ca(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Jt&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Jt||Yn(a,n),El(a);var r=mn,c=Si;Os(a.type)&&(mn=a.stateNode,Si=!1),ca(t,n,a),kx(a.stateNode,a.type,a.memoizedProps),mn=r,Si=c;break;case 5:Jt||Yn(a,n),El(a);case 6:if(a.tag===6&&El(a),r=mn,c=Si,mn=null,ca(t,n,a),mn=r,Si=c,mn!==null)if(Si)try{(mn.nodeType===9?mn.body:mn.nodeName==="HTML"?mn.ownerDocument.body:mn).removeChild(a.stateNode),xt=!0}catch(f){nn(a,n,f)}else try{mn.removeChild(a.stateNode),xt=!0}catch(f){nn(a,n,f)}break;case 18:mn!==null&&(Si?(t=mn,wx(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),vo(t)):wx(mn,a.stateNode));break;case 4:r=mn,c=Si,mn=a.stateNode.containerInfo,Si=!0,ca(t,n,a),mn=r,Si=c;break;case 0:case 11:case 14:case 15:ws(2,a,n),Jt||ws(4,a,n),ca(t,n,a);break;case 1:Jt||(Yn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&Ev(a,n,r)),ca(t,n,a);break;case 21:ca(t,n,a);break;case 22:Jt=(r=Jt)||a.memoizedState!==null,ca(t,n,a),Jt=r;break;case 30:Yn(a,n),ca(t,n,a);break;case 7:Jt||Yn(a,n),ca(t,n,a);break;default:ca(t,n,a)}}function Fv(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{vo(t)}catch(a){nn(n,n.return,a)}}}function Hv(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{vo(t)}catch(a){nn(n,n.return,a)}}function Vy(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new Ov),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new Ov),n;default:throw Error(s(435,t.tag))}}function lu(t,n){var a=Vy(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var c=tM.bind(null,t,r);r.then(c,c)}})}function si(t,n,a){var r=n.deletions;if(r!==null)for(var c=0;c<r.length;c++){var f=r[c],S=t,D=n,X=D;e:for(;X!==null;){switch(X.tag){case 27:if(Os(X.type)){mn=X.stateNode,Si=!1;break e}break;case 5:mn=X.stateNode,Si=!1;break e;case 3:case 4:mn=X.stateNode.containerInfo,Si=!0;break e}X=X.return}if(mn===null)throw Error(s(160));Bv(S,D,f),mn=null,Si=!1,S=f.alternate,S!==null&&(S.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Gv(n,t,a),n=n.sibling}var ua=null;function Gv(t,n,a){var r=t.alternate,c=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(c&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var f=0;f<r.length;f++){var S=r[f];S.ref.impl=S.nextImpl}si(n,t,a),ri(t),c&4&&(ws(3,t,t.return),bl(3,t),ws(5,t,t.return));break;case 1:si(n,t,a),ri(t),c&512&&(Jt||r===null||Yn(r,r.return)),c&64&&Hn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=ua,si(n,t,a),ri(t),c&512&&(Jt||r===null||Yn(r,r.return)),c&4)if(c=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(Hn)t.stateNode=Ex(t.type,t.memoizedProps,n.containerInfo,t);else{e:{n=t.type,a=t.memoizedProps,c=f.ownerDocument||f;t:switch(n){case"title":r=c.getElementsByTagName("title")[0],(!r||r[je]||r[yn]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=c.createElement(n),c.head.insertBefore(r,c.querySelector("head > title"))),Zn(r,n,a),r[yn]=t,We(r),n=r;break e;case"link":if(f=Yx("link","href",c).get(n+(a.href||""))){for(S=0;S<f.length;S++)if(r=f[S],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(S,1);break t}}r=c.createElement(n),Zn(r,n,a),c.head.appendChild(r);break;case"meta":if(f=Yx("meta","content",c).get(n+(a.content||""))){for(S=0;S<f.length;S++)if(r=f[S],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(S,1);break t}}r=c.createElement(n),Zn(r,n,a),c.head.appendChild(r);break;default:throw Error(s(468,n))}r[yn]=t,We(r),n=r}t.stateNode=n}else Hn||Qh(f,t.type,t.stateNode);else t.stateNode=qx(f,a,t.memoizedProps);else c!==a?(c===null?(n=r.stateNode,n===null||Jt||n.parentNode.removeChild(n)):c.count--,a===null?Hn||Qh(f,t.type,t.stateNode):qx(f,a,t.memoizedProps)):a===null&&t.stateNode!==null&&th(t,t.memoizedProps,r.memoizedProps);break;case 27:si(n,t,a),ri(t),c&512&&(Jt||r===null||Yn(r,r.return)),r!==null&&c&4&&th(t,t.memoizedProps,r.memoizedProps);break;case 5:if(f=Aa,Aa=!1,si(n,t,a),Aa=f,ri(t),c&512&&(Jt||r===null||Yn(r,r.return)),t.flags&32){n=t.stateNode;try{Ur(n,""),xt=!0}catch(xe){nn(t,t.return,xe)}}c&4&&t.stateNode!=null&&(n=t.memoizedProps,th(t,n,r!==null?r.memoizedProps:n)),c&1024&&(ch=!0);break;case 6:if(si(n,t,a),ri(t),c&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,xt=!0}catch(xe){nn(t,t.return,xe)}}break;case 3:if(xt=!1,bu=null,f=ua,ua=Ol(n.containerInfo),si(n,t,a),ua=f,ri(t),c&4&&r!==null&&r.memoizedState.isDehydrated)try{vo(n.containerInfo)}catch(xe){nn(t,t.return,xe)}ch&&(ch=!1,kv(t)),xt=!1;break;case 4:c=Aa,Aa=Hn,r=$s(),f=ua,ua=Ol(t.stateNode.containerInfo),si(n,t,a),ri(t),ua=f,xt&&Tl&&(ru=!0),xt=r,Aa=c;break;case 12:si(n,t,a),ri(t);break;case 31:si(n,t,a),ri(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,lu(t,n)));break;case 13:si(n,t,a),ri(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(fu=ve()),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,lu(t,n)));break;case 22:f=t.memoizedState!==null,S=r!==null&&r.memoizedState!==null;var D=Hn,X=Jt,oe=Aa;Hn=D||f,Aa=oe||f,Jt=X||S,si(n,t,a),Jt=X,Aa=oe,Hn=D,ri(t),c&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||r===null||S||Hn||Jt||(n=S||Jt,a=Hn,r=Jt,Hn=f||Hn,Jt=n,Cs(t,2),Hn=a,Jt=r),!f&&Aa||fh(t,f)),c&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,lu(t,a))));break;case 19:si(n,t,a),ri(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,lu(t,n)));break;case 30:c&512&&(Jt||r===null||Yn(r,r.return)),c=$s(),f=Tl,S=(a&335544064)===a,D=t.memoizedProps,Tl=S&&Va(D.default,D.update)!=="none",si(n,t,a),ri(t),S&&r!==null&&xt&&(t.flags|=4),Tl=f,xt=c;break;case 21:break;case 7:c&512&&(Jt||r===null||Yn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:si(n,t,a),ri(t)}}function ri(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(Av(r)){a=r;break}r=r.return}r=null;for(var c=t.return;c!==null;){if($d(c)){var f=c.stateNode;r===null?r=[f]:r.push(f)}if(Jd(c))break;c=c.return}var S=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var D=a.stateNode,X=nh(t);nu(t,X,D,S);break;case 5:var oe=a.stateNode;a.flags&32&&(Ur(oe,""),a.flags&=-33);var xe=nh(t);nu(t,xe,oe,S);break;case 3:case 4:var Re=a.stateNode.containerInfo,te=nh(t);ih(t,te,Re,S);break;default:throw Error(s(161))}}catch(ge){nn(t,t.return,ge)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function kv(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;kv(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,go=!0,n.reset(),go=!1),t=t.sibling}}function Jr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Vv(n,t),n=n.sibling;else Uv(n)}function Vv(t,n){var a=t.alternate;if(a===null)ah(t,!1);else switch(t.tag){case 3:if(uh=wa=!1,Rv(),Jr(n,t),!wa&&!ru){if(t=Ea,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var c=t[r+1];Nx(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),uh=!0}Ea=null;break;case 5:Jr(n,t);break;case 4:r=wa,wa=!1,Jr(n,t),wa&&(ru=!0),wa=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?ah(t,!1):Jr(n,t));break;case 30:r=wa,c=Rv(),wa=!1,Jr(n,t),wa&&(t.flags|=4);var f=t.memoizedProps,S=t.stateNode;n=ka(f,S),S=ka(a.memoizedProps,S);var D=Va(f.default,f.update);D==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=t.child,_i=0,n=lh(t,a,n,S,D,f,!0),_i!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(so(t,t.memoizedProps.onUpdate),Ea=c):c!==null&&(c.push.apply(c,Ea),Ea=c),wa=(t.flags&32)!==0?!0:r;break;default:Jr(n,t)}}function Ca(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Pv(t,n.alternate,n),n=n.sibling}function Cs(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:ws(4,a,a.return),Cs(a,r);break;case 1:Yn(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&Ev(a,a.return,c),Cs(a,r);break;case 27:(r&2)!==0&&kx(a.stateNode,a.type,a.memoizedProps);case 5:Yn(a,a.return),a.tag!==5&&a.tag!==27||El(a),Cs(a,r);break;case 6:El(a);break;case 26:Yn(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||Jt||c.parentNode.removeChild(c),Cs(a,r);break;case 22:a.memoizedState===null&&Cs(a,r);break;case 30:Yn(a,a.return),Cs(a,r);break;case 7:Yn(a,a.return);default:Cs(a,r)}t=t.sibling}}function fa(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,c=t,f=n,S=f.flags,D=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:fa(c,f,a),bl(4,f);break;case 1:if(fa(c,f,a),r=f,c=r.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(xe){nn(r,r.return,xe)}if(r=f,c=r.updateQueue,c!==null){var X=r.stateNode;try{var oe=c.shared.hiddenCallbacks;if(oe!==null)for(c.shared.hiddenCallbacks=null,c=0;c<oe.length;c++)fg(oe[c],X)}catch(xe){nn(r,r.return,xe)}}D&&S&64&&bv(f),ba(f,f.return);break;case 27:(a&2)!==0&&wv(f);case 5:f.tag!==5&&f.tag!==27||Tv(f),fa(c,f,a),D&&r===null&&S&4&&eh(f),ba(f,f.return);break;case 6:Tv(f);break;case 26:X=f.stateNode,f.memoizedState!==null||X===null||Hn||Qh(Ol(X.ownerDocument),f.type,X),fa(c,f,a),D&&r===null&&S&4&&eh(f),ba(f,f.return);break;case 12:fa(c,f,a);break;case 31:fa(c,f,a),D&&S&4&&Fv(c,f);break;case 13:fa(c,f,a),D&&S&4&&Hv(c,f);break;case 22:f.memoizedState===null&&fa(c,f,a),ba(f,f.return);break;case 30:fa(c,f,a),ba(f,f.return);break;case 7:ba(f,f.return);default:fa(c,f,a)}n=n.sibling}}function hh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&ul(a))}function ph(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&ul(t))}function Ji(t,n,a,r){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)jv(t,n,a,r),n=n.sibling;else c&&Lv(n)}function jv(t,n,a,r){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&su(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:Ji(t,n,a,r),f&2048&&bl(9,n);break;case 1:Ji(t,n,a,r);break;case 3:Ji(t,n,a,r),c&&uh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&ul(f)));break;case 12:if(f&2048){Ji(t,n,a,r),f=n.stateNode;try{var S=n.memoizedProps,D=S.id,X=S.onPostCommit;typeof X=="function"&&X(D,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(oe){nn(n,n.return,oe)}}else Ji(t,n,a,r);break;case 31:Ji(t,n,a,r);break;case 13:Ji(t,n,a,r);break;case 23:break;case 22:S=n.stateNode,D=n.alternate,n.memoizedState!==null?(c&&D!==null&&D.memoizedState===null&&su(D),S._visibility&2?Ji(t,n,a,r):Al(t,n)):(c&&D!==null&&D.memoizedState!==null&&su(n),S._visibility&2?Ji(t,n,a,r):(S._visibility|=2,$r(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),f&2048&&hh(D,n);break;case 24:Ji(t,n,a,r),f&2048&&ph(n.alternate,n);break;case 30:c&&(f=n.alternate,f!==null&&(Ta(f.child,!0),Ta(n.child,!0))),Ji(t,n,a,r);break;default:Ji(t,n,a,r)}}function $r(t,n,a,r,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,S=n,D=a,X=r,oe=S.flags;switch(S.tag){case 0:case 11:case 15:$r(f,S,D,X,c),bl(8,S);break;case 23:break;case 22:var xe=S.stateNode;S.memoizedState!==null?xe._visibility&2?$r(f,S,D,X,c):Al(f,S):(xe._visibility|=2,$r(f,S,D,X,c)),c&&oe&2048&&hh(S.alternate,S);break;case 24:$r(f,S,D,X,c),c&&oe&2048&&ph(S.alternate,S);break;default:$r(f,S,D,X,c)}n=n.sibling}}function Al(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,c=r.flags;switch(r.tag){case 22:Al(a,r),c&2048&&hh(r.alternate,r);break;case 24:Al(a,r),c&2048&&ph(r.alternate,r);break;default:Al(a,r)}n=n.sibling}}var mr=8192;function gr(t,n,a){if(t.subtreeFlags&mr)for(t=t.child;t!==null;)Xv(t,n,a),t=t.sibling}function Xv(t,n,a){switch(t.tag){case 26:gr(t,n,a),t.flags&mr&&(t.memoizedState!==null?ZM(a,ua,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&Jx(a,t)));break;case 5:gr(t,n,a),t.flags&mr&&(t=t.stateNode,(n&335544128)===n&&Jx(a,t));break;case 3:case 4:var r=ua;ua=Ol(t.stateNode.containerInfo),gr(t,n,a),ua=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=mr,mr=16777216,gr(t,n,a),mr=r):gr(t,n,a));break;case 30:if((t.flags&mr)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var c=t.stateNode;c.paired=null,Di===null&&(Di=new Map),Di.set(r,c)}gr(t,n,a);break;default:gr(t,n,a)}}function Wv(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function wl(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Gn=r,Yv(r,t)}Wv(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)qv(t),t=t.sibling}function qv(t){switch(t.tag){case 0:case 11:case 15:wl(t),t.flags&2048&&ws(9,t,t.return);break;case 3:wl(t);break;case 12:wl(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,cu(t)):wl(t);break;default:wl(t)}}function cu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Gn=r,Yv(r,t)}Wv(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:ws(8,n,n.return),cu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,cu(n));break;default:cu(n)}t=t.sibling}}function Yv(t,n){for(;Gn!==null;){var a=Gn;switch(a.tag){case 0:case 11:case 15:ws(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:ul(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,Gn=r;else e:for(a=t;Gn!==null;){r=Gn;var c=r.sibling,f=r.return;if(Iv(r),r===a){Gn=null;break e}if(c!==null){c.return=f,Gn=c;break e}Gn=f}}}var jy={getCacheForType:function(t){var n=Xn(Cn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Xn(Cn).controller.signal}},Xy=typeof WeakMap=="function"?WeakMap:Map,Qt=0,cn=null,Ut=null,zt=0,tn=0,Li=null,Rs=!1,eo=!1,mh=!1,Ja=0,En=0,Ns=0,vr=0,uu=0,Ui=0,to=0,Cl=null,yi=null,gh=!1,fu=0,Zv=0,du=1/0,hu=null,Ds=null,_n=0,da=null,xr=null,Ra=0,vh=0,xh=null,Qv=null,no=null,io=null,ao=null,Rl=0,pu=null;function Oi(){return(Qt&2)!==0&&zt!==0?zt&-zt:ae.T!==null?Ch():oa()}function Kv(){if(Ui===0)if((zt&536870912)===0||Lt){var t=Wt;Wt<<=1,(Wt&3932160)===0&&(Wt=262144),Ui=t}else Ui=536870912;return t=Wn.current,t!==null&&(t.flags|=32),Ui}function so(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=Dx(ka(t.memoizedProps,a))),io===null&&(io=[]),io.push(n.bind(null,r))}}function Mi(t,n,a){(t===cn&&(tn===2||tn===9)||t.cancelPendingCommit!==null)&&(ro(t,0),Ls(t,zt,Ui,!1)),sa(t,a),((Qt&2)===0||t!==cn)&&(t===cn&&((Qt&2)===0&&(vr|=a),En===4&&Ls(t,zt,Ui,!1)),Na(t))}function Jv(t,n,a){if((Qt&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Ai(t,n),c=r?Yy(t,n):Sh(t,n,!0),f=r;do{if(c===0){eo&&!r&&Ls(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!Wy(a)){c=Sh(t,n,!1),f=!1;continue}if(c===2){if(f=n,t.errorRecoveryDisabledLanes&f)var S=0;else S=t.pendingLanes&-536870913,S=S!==0?S:S&536870912?536870912:0;if(S!==0){n=S;e:{var D=t;c=Cl;var X=D.current.memoizedState.isDehydrated;if(X&&(ro(D,S).flags|=256),S=Sh(D,S,!1),S!==2&&S!==6){if(mh&&!X){D.errorRecoveryDisabledLanes|=f,vr|=f,c=4;break e}f=yi,yi=c,f!==null&&(yi===null?yi=f:yi.push.apply(yi,f))}c=S}if(f=!1,c!==2)continue}}if(c===1){ro(t,0),Ls(t,n,0,!0);break}e:{switch(r=t,f=c,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Ls(r,n,Ui,!Rs);break e;case 2:yi=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(c=fu+300-ve(),10<c)){if(Ls(r,n,Ui,!Rs),fs(r,0,!0)!==0)break e;Ra=n,r.timeoutHandle=Fh($v.bind(null,r,a,yi,hu,gh,n,Ui,vr,to,Rs,f,"Throttled",-0,0),c);break e}$v(r,a,yi,hu,gh,n,Ui,vr,to,Rs,f,null,-0,0)}}break}while(!0);Na(t)}function $v(t,n,a,r,c,f,S,D,X,oe,xe,Re,te,ge){t.timeoutHandle=-1;var Ze=n.subtreeFlags,ct=(f&335544064)===f;if(Re=null,(ct||Ze&8192||(Ze&16785408)===16785408)&&(Re={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Sa},Di=null,Xv(n,f,Re),ct&&(Ze=Re,ct=t.containerInfo,ct=(ct.nodeType===9?ct:ct.ownerDocument).__reactViewTransition,ct!=null&&(Ze.count++,Ze.waitingForViewTransition=!0,Ze=Il.bind(Ze),ct.finished.then(Ze,Ze))),Ze=(f&62914560)===f?fu-ve():(f&4194048)===f?Zv-ve():0,Ze=QM(Re,Ze),Ze!==null)){Ra=f,t.cancelPendingCommit=Ze(ox.bind(null,t,n,f,a,r,c,S,D,X,oe,xe,Re,null,te,ge)),Ls(t,f,S,!oe);return}ox(t,n,f,a,r,c,S,D,X,oe,xe,Re)}function Wy(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var c=a[r],f=c.getSnapshot;c=c.value;try{if(!Ri(f(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ls(t,n,a,r){n=ds(t,n),n&=~uu,n&=~vr,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var c=n;0<c;){var f=31-$e(c),S=1<<f;r[f]=-1,c&=~S}a!==0&&wi(t,a,n)}function mu(){return(Qt&6)===0?(Nl(0),!1):!0}function _h(){if(Ut!==null){if(tn===0)var t=Ut.return;else t=Ut,Wa=sr=null,wd(t),Wr=null,hl=0,t=Ut;for(;t!==null;)Mv(t.alternate,t),t=t.return;Ut=null}}function ro(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,gM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Ra=0,_h(),cn=t,Ut=a=ja(t.current,null),zt=n,tn=0,Li=null,Rs=!1,eo=Ai(t,n),mh=!1,to=Ui=uu=vr=Ns=En=0,yi=Cl=null,gh=!1,Ja=ds(t,n),bc(),a}function ex(t,n){Ct=null,ae.H=Yc,n===Xr||n===Oc?(n=og(),tn=3):n===pd?(n=og(),tn=4):tn=n===kd?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Li=n,Ut===null&&(En=1,Zc(t,Yi(n,t.current)))}function tx(){var t=Wn.current;return t===null?!0:(zt&4194048)===zt?$n===null:(zt&62914560)===zt||(zt&536870912)!==0?t===$n:!1}function nx(){var t=ae.H;return ae.H=Yc,t===null?Yc:t}function ix(){var t=ae.A;return ae.A=jy,t}function gu(){En=4,Rs||(zt&4194048)!==zt&&Wn.current!==null||(eo=!0),(Ns&134217727)===0&&(vr&134217727)===0||cn===null||Ls(cn,zt,Ui,!1)}function Sh(t,n,a){var r=Qt;Qt|=2;var c=nx(),f=ix();(cn!==t||zt!==n)&&(hu=null,ro(t,n)),n=!1;var S=En;e:do try{if(tn!==0&&Ut!==null){var D=Ut,X=Li;switch(tn){case 8:_h(),S=6;break e;case 3:case 2:case 9:case 6:Wn.current===null&&(n=!0);var oe=tn;if(tn=0,Li=null,oo(t,D,X,oe),a&&eo){S=0;break e}break;default:oe=tn,tn=0,Li=null,oo(t,D,X,oe)}}qy(),S=En;break}catch(xe){ex(t,xe)}while(!0);return n&&t.shellSuspendCounter++,Wa=sr=null,Qt=r,ae.H=c,ae.A=f,Ut===null&&(cn=null,zt=0,bc()),S}function qy(){for(;Ut!==null;)ax(Ut)}function Yy(t,n){var a=Qt;Qt|=2;var r=nx(),c=ix();cn!==t||zt!==n?(hu=null,du=ve()+500,ro(t,n)):eo=Ai(t,n);e:do try{if(tn!==0&&Ut!==null){n=Ut;var f=Li;t:switch(tn){case 1:tn=0,Li=null,oo(t,n,f,1);break;case 2:case 9:if(sg(f)){tn=0,Li=null,sx(n);break}n=function(){tn!==2&&tn!==9||cn!==t||(tn=7),Na(t)},f.then(n,n);break e;case 3:tn=7;break e;case 4:tn=5;break e;case 7:sg(f)?(tn=0,Li=null,sx(n)):(tn=0,Li=null,oo(t,n,f,7));break;case 5:var S=null;switch(Ut.tag){case 26:S=Ut.memoizedState;case 5:case 27:var D=Ut;if(S?Qx(S):D.stateNode.complete){tn=0,Li=null;var X=D.sibling;if(X!==null)Ut=X;else{var oe=D.return;oe!==null?(Ut=oe,vu(oe)):Ut=null}break t}}tn=0,Li=null,oo(t,n,f,5);break;case 6:tn=0,Li=null,oo(t,n,f,6);break;case 8:_h(),En=6;break e;default:throw Error(s(462))}}Zy();break}catch(xe){ex(t,xe)}while(!0);return Wa=sr=null,ae.H=r,ae.A=c,Qt=a,Ut!==null?0:(cn=null,zt=0,bc(),En)}function Zy(){for(;Ut!==null&&!_e();)ax(Ut)}function ax(t){var n=Sv(t.alternate,t,Ja);t.memoizedProps=t.pendingProps,n===null?vu(t):Ut=n}function sx(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=hv(a,n,n.pendingProps,n.type,void 0,zt);break;case 11:n=hv(a,n,n.pendingProps,n.type.render,n.ref,zt);break;case 5:wd(n);var r=n;r===Fn&&(Lt?(Rc(r),r.tag===5&&r.stateNode!=null&&(fn=r.stateNode)):(Rc(r),Lt=!0));default:Mv(a,n),n=Ut=Y0(n,Ja),n=Sv(a,n,Ja)}t.memoizedProps=t.pendingProps,n===null?vu(t):Ut=n}function oo(t,n,a,r){Wa=sr=null,wd(n),Wr=null,hl=0;var c=n.return;try{if(zy(t,c,n,a,zt)){En=1,Zc(t,Yi(a,t.current)),Ut=null;return}}catch(f){if(c!==null)throw Ut=c,f;En=1,Zc(t,Yi(a,t.current)),Ut=null;return}n.flags&32768?(Lt||r===1?t=!0:eo||(zt&536870912)!==0?t=!1:(Rs=t=!0,(r===2||r===9||r===3||r===6)&&(r=Wn.current,r!==null&&r.tag===13&&(r.flags|=16384))),rx(n,t)):vu(n)}function vu(t){var n=t;do{if((n.flags&32768)!==0){rx(n,Rs);return}t=n.return;var a=Hy(n.alternate,n,Ja);if(a!==null){Ut=a;return}if(n=n.sibling,n!==null){Ut=n;return}Ut=n=t}while(n!==null);En===0&&(En=5)}function rx(t,n){do{var a=Gy(t.alternate,t);if(a!==null){a.flags&=32767,Ut=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Ut=t;return}Ut=t=a}while(t!==null);En=6,Ut=null}function ox(t,n,a,r,c,f,S,D,X,oe,xe,Re){t.cancelPendingCommit=null;do xu();while(_n!==0);if((Qt&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===cn&&(Ut=cn=null,zt=0),xr=n,da=t,Ra=a,xh=c,Qv=r,Qy(t,n,a,S,D,X,Re)}}function Qy(t,n,a,r,c,f,S){var D=n.lanes|n.childLanes;if(vh=D,D|=td,Jn(t,a,D,r,c,f),io=null,(a&335544064)===a?(ao=Ey(t),r=10262):(ao=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,nM(ue,function(){return Eh(),null})):(t.callbackNode=null,t.callbackPriority=0),iu=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=ae.T,ae.T=null,c=Le.p,Le.p=2,f=Qt,Qt|=4;try{ky(t,n,a)}finally{Qt=f,Le.p=c,ae.T=r}}_n=1,iu?no=MM(S,t.containerInfo,ao,yh,Mh,Jy,bh,Eh,Ky):(yh(),Mh(),bh())}function Ky(t){if(_n!==0){var n=da.onRecoverableError;n(t,{componentStack:null})}}function Jy(){_n===3&&(_n=0,Vv(xr,da),_n=4)}function yh(){if(_n===1){_n=0;var t=da,n=xr,a=Ra,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=ae.T,ae.T=null;var c=Le.p;Le.p=2;var f=Qt;Qt|=4;try{Tl=ru=!1,Gv(n,t,a),a=zh;var S=B0(t.containerInfo),D=a.focusedElem,X=a.selectionRange;if(S!==D&&D&&D.ownerDocument&&I0(D.ownerDocument.documentElement,D)){if(X!==null&&Qf(D)){var oe=X.start,xe=X.end;if(xe===void 0&&(xe=oe),"selectionStart"in D)D.selectionStart=oe,D.selectionEnd=Math.min(xe,D.value.length);else{var Re=D.ownerDocument||document,te=Re&&Re.defaultView||window;if(te.getSelection){var ge=te.getSelection(),Ze=D.textContent.length,ct=Math.min(X.start,Ze),Rt=X.end===void 0?ct:Math.min(X.end,Ze);!ge.extend&&ct>Rt&&(S=Rt,Rt=ct,ct=S);var re=z0(D,ct),J=z0(D,Rt);if(re&&J&&(ge.rangeCount!==1||ge.anchorNode!==re.node||ge.anchorOffset!==re.offset||ge.focusNode!==J.node||ge.focusOffset!==J.offset)){var de=Re.createRange();de.setStart(re.node,re.offset),ge.removeAllRanges(),ct>Rt?(ge.addRange(de),ge.extend(J.node,J.offset)):(de.setEnd(J.node,J.offset),ge.addRange(de))}}}}for(Re=[],ge=D;ge=ge.parentNode;)ge.nodeType===1&&Re.push({element:ge,left:ge.scrollLeft,top:ge.scrollTop});for(typeof D.focus=="function"&&D.focus(),D=0;D<Re.length;D++){var Ce=Re[D];Ce.element.scrollLeft=Ce.left,Ce.element.scrollTop=Ce.top}}go=!!Ph,zh=Ph=null}finally{Qt=f,Le.p=c,ae.T=r}}t.current=n,_n=2}}function Mh(){if(_n===2){_n=0;var t=da,n=xr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=ae.T,ae.T=null;var r=Le.p;Le.p=2;var c=Qt;Qt|=4;try{Pv(t,n.alternate,n)}finally{Qt=c,Le.p=r,ae.T=a}}_n=3}}function bh(){if(_n===4||_n===3){_n=0;var t=no;no=null,Fe();var n=da,a=xr,r=Ra,c=Qv,f=(r&335544064)===r?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?_n=5:(_n=0,xr=da=null,lx(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(Ds=null),ki(r),a=a.stateNode,et&&typeof et.onCommitFiberRoot=="function")try{et.onCommitFiberRoot(qe,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=ae.T,f=Le.p,Le.p=2,ae.T=null;try{for(var S=n.onRecoverableError,D=0;D<c.length;D++){var X=c[D];S(X.value,{componentStack:X.stack})}}finally{ae.T=a,Le.p=f}}if(c=io,S=ao,ao=null,c!==null&&(io=null,S===null&&(S=[]),t!==null))for(X=0;X<c.length;X++)a=(0,c[X])(S),a!==void 0&&t.finished.finally(a);(Ra&3)!==0&&xu(),Na(n),f=n.pendingLanes,(r&261930)!==0&&(f&42)!==0?n===pu?Rl++:(Rl=0,pu=n):(Rl=0,pu=null),Nl(0)}}function lx(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,ul(n)))}function xu(){return no!==null&&(no.skipTransition(),no=null),yh(),Mh(),bh(),Eh()}function Eh(){if(_n!==5)return!1;var t=da,n=vh;vh=0;var a=ki(Ra),r=ae.T,c=Le.p;try{Le.p=32>a?32:a,ae.T=null,a=xh,xh=null;var f=da,S=Ra;if(_n=0,xr=da=null,Ra=0,(Qt&6)!==0)throw Error(s(331));var D=Qt;if(Qt|=4,qv(f.current),jv(f,f.current,S,a),Qt=D,Nl(0,!1),et&&typeof et.onPostCommitFiberRoot=="function")try{et.onPostCommitFiberRoot(qe,f)}catch{}return!0}finally{Le.p=c,ae.T=r,lx(t,n)}}function cx(t,n,a){n=Yi(a,n),n=Gd(t.stateNode,n,2),t=bs(t,n,2),t!==null&&(sa(t,2),Na(t))}function nn(t,n,a){if(t.tag===3)cx(t,t,a);else for(;n!==null;){if(n.tag===3){cx(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Ds===null||!Ds.has(r))){t=Yi(a,t),a=sv(2),r=bs(n,a,2),r!==null&&(rv(a,r,n,t),sa(r,2),Na(r));break}}n=n.return}}function Th(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new Xy;var c=new Set;r.set(n,c)}else c=r.get(n),c===void 0&&(c=new Set,r.set(n,c));c.has(a)||(mh=!0,c.add(a),t=$y.bind(null,t,n,a),n.then(t,t))}function $y(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,cn===t&&(zt&a)===a&&((En===4||En===3&&(zt&62914560)===zt&&300>ve()-fu)&&(Qt&2)===0?ro(t,0):uu|=a,to===zt&&(to=0)),Na(t)}function ux(t,n){n===0&&(n=Ba()),t=nr(t,n),t!==null&&(sa(t,n),Na(t))}function eM(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),ux(t,a)}function tM(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,c=t.memoizedState;c!==null&&(a=c.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),ux(t,a)}function nM(t,n){return ze(t,n)}var lo=null,co=null,Ah=!1,_u=!1,wh=!1,Us=0;function Na(t){t!==co&&t.next===null&&(co===null?lo=co=t:co=co.next=t),_u=!0,Ah||(Ah=!0,aM())}function Nl(t,n){if(!wh&&_u){wh=!0;do for(var a=!1,r=lo;r!==null;){if(t!==0){var c=r.pendingLanes;if(c===0)var f=0;else{var S=r.suspendedLanes,D=r.pingedLanes;f=(1<<31-$e(42|t)+1)-1,f&=c&~(S&~D),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,px(r,f))}else f=zt,f=fs(r,r===cn?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||Ai(r,f)||(a=!0,px(r,f));r=r.next}while(a);wh=!1}}function iM(){fx()}function fx(){_u=Ah=!1;var t=0;Us!==0&&mM()&&(t=Us);for(var n=ve(),a=null,r=lo;r!==null;){var c=r.next,f=dx(r,n);f===0?(r.next=null,a===null?lo=c:a.next=c,c===null&&(co=a)):(a=r,(t!==0||(f&3)!==0)&&(_u=!0)),r=c}_n!==0&&_n!==5||Nl(t),Us!==0&&(Us=0)}function dx(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,c=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var S=31-$e(f),D=1<<S,X=c[S];X===-1?((D&a)===0||(D&r)!==0)&&(c[S]=Gi(D,n)):X<=n&&(t.expiredLanes|=D),f&=~D}if(n=cn,a=zt,a=fs(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(tn===2||tn===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&ce(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Ai(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&ce(r),ki(a)){case 2:case 8:a=F;break;case 32:a=ue;break;case 268435456:a=Oe;break;default:a=ue}return r=hx.bind(null,t),a=ze(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&ce(r),t.callbackPriority=2,t.callbackNode=null,2}function hx(t,n){if(_n!==0&&_n!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(xu()&&t.callbackNode!==a)return null;var r=zt;return r=fs(t,t===cn?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(Jv(t,r,n),dx(t,ve()),t.callbackNode!=null&&t.callbackNode===a?hx.bind(null,t):null)}function px(t,n){if(xu())return null;Jv(t,n,!0)}function aM(){vM(function(){(Qt&6)!==0?ze(Y,iM):fx()})}function Ch(){if(Us===0){var t=lr;t===0&&(t=St,St<<=1,(St&261888)===0&&(St=256)),Us=t}return Us}function mx(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:mc(t)}function sM(t,n,a,r,c){if(n==="submit"&&a&&a.stateNode===c){var f=mx((c[jn]||null).action),S=r.submitter;S&&(n=(n=S[jn]||null)?mx(n.formAction):S.getAttribute("formAction"),n!==null&&(f=n,S=null));var D=new _c("action","action",null,r,c);t.push({event:D,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Us!==0){var X=new FormData(c,S);zd(a,{pending:!0,data:X,method:c.method,action:f},null,X)}}else typeof f=="function"&&(D.preventDefault(),X=new FormData(c,S),zd(a,{pending:!0,data:X,method:c.method,action:f},f,X))},currentTarget:c}]})}}for(var Rh=0;Rh<ed.length;Rh++){var Nh=ed[Rh],rM=Nh.toLowerCase(),oM=Nh[0].toUpperCase()+Nh.slice(1);la(rM,"on"+oM)}la(G0,"onAnimationEnd"),la(k0,"onAnimationIteration"),la(V0,"onAnimationStart"),la("dblclick","onDoubleClick"),la("focusin","onFocus"),la("focusout","onBlur"),la(gy,"onTransitionRun"),la(vy,"onTransitionStart"),la(xy,"onTransitionCancel"),la(j0,"onTransitionEnd"),xn("onMouseEnter",["mouseout","mouseover"]),xn("onMouseLeave",["mouseout","mouseover"]),xn("onPointerEnter",["pointerout","pointerover"]),xn("onPointerLeave",["pointerout","pointerover"]),Gt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Gt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Gt("onBeforeInput",["compositionend","keypress","textInput","paste"]),Gt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Gt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Gt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Dl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),lM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Dl));function gx(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],c=r.event;r=r.listeners;e:{var f=void 0;if(n)for(var S=r.length-1;0<=S;S--){var D=r[S],X=D.instance,oe=D.currentTarget;if(D=D.listener,X!==f&&c.isPropagationStopped())break e;f=D,c.currentTarget=oe;try{f(c)}catch(xe){Mc(xe)}c.currentTarget=null,f=X}else for(S=0;S<r.length;S++){if(D=r[S],X=D.instance,oe=D.currentTarget,D=D.listener,X!==f&&c.isPropagationStopped())break e;f=D,c.currentTarget=oe;try{f(c)}catch(xe){Mc(xe)}c.currentTarget=null,f=X}}}}function Ot(t,n){var a=n[K];a===void 0&&(a=n[K]=new Set);var r=t+"__bubble";a.has(r)||(vx(n,t,2,!1),a.add(r))}function Dh(t,n,a){var r=0;n&&(r|=4),vx(a,t,r,n)}var Su="_reactListening"+Math.random().toString(36).slice(2);function Lh(t){if(!t[Su]){t[Su]=!0,vn.forEach(function(a){a!=="selectionchange"&&(lM.has(a)||Dh(a,!1,t),Dh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Su]||(n[Su]=!0,Dh("selectionchange",!1,n))}}function vx(t,n,a,r){switch(r_(n)){case 2:var c=eb;break;case 8:c=tb;break;default:c=Jh}a=c.bind(null,n,a,t),c=void 0,!Hf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),r?c!==void 0?t.addEventListener(n,a,{capture:!0,passive:c}):t.addEventListener(n,a,!0):c!==void 0?t.addEventListener(n,a,{passive:c}):t.addEventListener(n,a,!1)}function Uh(t,n,a,r,c){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)e:for(;;){if(r===null)return;var S=r.tag;if(S===3||S===4){var D=r.stateNode.containerInfo;if(D===c)break;if(S===4)for(S=r.return;S!==null;){var X=S.tag;if((X===3||X===4)&&S.stateNode.containerInfo===c)return;S=S.return}for(;D!==null;){if(S=Ye(D),S===null)return;if(X=S.tag,X===5||X===6||X===26||X===27){r=f=S;continue e}D=D.parentNode}}r=r.return}v0(function(){var oe=f,xe=Bf(a),Re=[];e:{var te=X0.get(t);if(te!==void 0){var ge=_c,Ze=t;switch(t){case"keypress":if(vc(a)===0)break e;case"keydown":case"keyup":ge=WS;break;case"focusin":Ze="focus",ge=jf;break;case"focusout":Ze="blur",ge=jf;break;case"beforeblur":case"afterblur":ge=jf;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ge=S0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ge=OS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ge=KS;break;case G0:case k0:case V0:ge=IS;break;case j0:ge=$S;break;case"scroll":case"scrollend":ge=LS;break;case"wheel":ge=ty;break;case"copy":case"cut":case"paste":ge=FS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ge=M0;break;case"submit":ge=ZS;break;case"toggle":case"beforetoggle":ge=iy}var ct=(n&4)!==0,Rt=!ct&&(t==="scroll"||t==="scrollend"),re=ct?te!==null?te+"Capture":null:te;ct=[];for(var J=oe,de;J!==null;){var Ce=J;if(de=Ce.stateNode,Ce=Ce.tag,Ce!==5&&Ce!==26&&Ce!==27||de===null||re===null||(Ce=$o(J,re),Ce!=null&&ct.push(Ll(J,Ce,de))),Rt)break;J=J.return}0<ct.length&&(te=new ge(te,Ze,null,a,xe),Re.push({event:te,listeners:ct}))}}if((n&7)===0){e:{if(ge=t==="mouseover"||t==="pointerover",te=t==="mouseout"||t==="pointerout",ge&&a!==If&&(Ze=a.relatedTarget||a.fromElement)&&(Ye(Ze)||Ze[U]))break e;(te||ge)&&(Ze=xe.window===xe?xe:(ge=xe.ownerDocument)?ge.defaultView||ge.parentWindow:window,te?(ge=a.relatedTarget||a.toElement,te=oe,ge=ge?Ye(ge):null,ge!==null&&(Rt=u(ge),ct=ge.tag,ge!==Rt||ct!==5&&ct!==27&&ct!==6)&&(ge=null)):(te=null,ge=oe),te!==ge&&(ct=S0,Ce="onMouseLeave",re="onMouseEnter",J="mouse",(t==="pointerout"||t==="pointerover")&&(ct=M0,Ce="onPointerLeave",re="onPointerEnter",J="pointer"),Rt=te==null?Ze:mt(te),de=ge==null?Ze:mt(ge),Ze=new ct(Ce,J+"leave",te,a,xe),Ze.target=Rt,Ze.relatedTarget=de,Ce=null,Ye(xe)===oe&&(ct=new ct(re,J+"enter",ge,a,xe),ct.target=de,ct.relatedTarget=Rt,Ce=ct),Rt=Ce,ct=te&&ge?R(te,ge,cM):null,te!==null&&xx(Re,Ze,te,ct,!1),ge!==null&&Rt!==null&&xx(Re,Rt,ge,ct,!0)))}e:{if(te=oe?mt(oe):window,ge=te.nodeName&&te.nodeName.toLowerCase(),ge==="select"||ge==="input"&&te.type==="file")var it=N0;else if(C0(te))if(D0)it=hy;else{it=fy;var It=uy}else ge=te.nodeName,!ge||ge.toLowerCase()!=="input"||te.type!=="checkbox"&&te.type!=="radio"?oe&&zf(oe.elementType)&&(it=N0):it=dy;if(it&&(it=it(t,oe))){R0(Re,it,a,xe);break e}It&&It(t,te,oe)}switch(It=oe?mt(oe):window,t){case"focusin":(C0(It)||It.contentEditable==="true")&&(Ir=It,Kf=oe,ol=null);break;case"focusout":ol=Kf=Ir=null;break;case"mousedown":Jf=!0;break;case"contextmenu":case"mouseup":case"dragend":Jf=!1,F0(Re,a,xe);break;case"selectionchange":if(my)break;case"keydown":case"keyup":F0(Re,a,xe)}var ft;if(Wf)e:{switch(t){case"compositionstart":var gt="onCompositionStart";break e;case"compositionend":gt="onCompositionEnd";break e;case"compositionupdate":gt="onCompositionUpdate";break e}gt=void 0}else zr?A0(t,a)&&(gt="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(gt="onCompositionStart");gt&&(b0&&a.locale!=="ko"&&(zr||gt!=="onCompositionStart"?gt==="onCompositionEnd"&&zr&&(ft=x0()):(ps=xe,Gf="value"in ps?ps.value:ps.textContent,zr=!0)),It=yu(oe,gt),0<It.length&&(gt=new y0(gt,t,null,a,xe),Re.push({event:gt,listeners:It}),ft?gt.data=ft:(ft=w0(a),ft!==null&&(gt.data=ft)))),(ft=sy?ry(t,a):oy(t,a))&&(gt=yu(oe,"onBeforeInput"),0<gt.length&&(It=new y0("onBeforeInput","beforeinput",null,a,xe),Re.push({event:It,listeners:gt}),It.data=ft)),sM(Re,t,oe,a,xe)}gx(Re,n)})}function Ll(t,n,a){return{instance:t,listener:n,currentTarget:a}}function yu(t,n){for(var a=n+"Capture",r=[];t!==null;){var c=t,f=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||f===null||(c=$o(t,a),c!=null&&r.unshift(Ll(t,c,f)),c=$o(t,n),c!=null&&r.push(Ll(t,c,f))),t.tag===3)return r;t=t.return}return[]}function cM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function xx(t,n,a,r,c){for(var f=n._reactName,S=[];a!==null&&a!==r;){var D=a,X=D.alternate,oe=D.stateNode;if(D=D.tag,X!==null&&X===r)break;D!==5&&D!==26&&D!==27||oe===null||(X=oe,c?(oe=$o(a,f),oe!=null&&S.unshift(Ll(a,oe,X))):c||(oe=$o(a,f),oe!=null&&S.push(Ll(a,oe,X)))),a=a.return}S.length!==0&&t.push({event:n,listeners:S})}var uM=/\r\n?/g,fM=/\u0000|\uFFFD/g;function _x(t){return(typeof t=="string"?t:""+t).replace(uM,`
`).replace(fM,"")}function Sx(t,n){return n=_x(n),_x(t)===n}function an(t,n,a,r,c,f){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||Ur(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&Ur(t,""+r);else return;break;case"className":ji(t,"class",r);break;case"tabIndex":ji(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":ji(t,a,r);break;case"style":m0(t,r,f);return;case"data":if(n!=="object"){ji(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=mc(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&an(t,n,"name",c.name,c,null),an(t,n,"formEncType",c.formEncType,c,null),an(t,n,"formMethod",c.formMethod,c,null),an(t,n,"formTarget",c.formTarget,c,null)):(an(t,n,"encType",c.encType,c,null),an(t,n,"method",c.method,c,null),an(t,n,"target",c.target,c,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=mc(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=Sa);return;case"onScroll":r!=null&&Ot("scroll",t);return;case"onScrollEnd":r!=null&&Ot("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=mc(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":Ot("beforetoggle",t),Ot("toggle",t),Ci(t,"popover",r);break;case"xlinkActuate":wt(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":wt(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":wt(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":wt(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":wt(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":wt(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":wt(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":wt(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":wt(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Ci(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=NS.get(a)||a,Ci(t,a,r);else return}xt=!0}function Oh(t,n,a,r,c,f){switch(a){case"style":m0(t,r,f);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")Ur(t,r);else if(typeof r=="number"||typeof r=="bigint")Ur(t,""+r);else return;break;case"onScroll":r!=null&&Ot("scroll",t);return;case"onScrollEnd":r!=null&&Ot("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Sa);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!en.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),f=a.slice(2,c?a.length-7:void 0),n=t[jn]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(f,n,c),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(f,r,c);break e}xt=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):Ci(t,a,r)}return}xt=!0}function Zn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ot("error",t),Ot("load",t);var r=!1,c=!1,f;for(f in a)if(a.hasOwnProperty(f)){var S=a[f];if(S!=null)switch(f){case"src":r=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:an(t,n,f,S,a,null)}}c&&an(t,n,"srcSet",a.srcSet,a,null),r&&an(t,n,"src",a.src,a,null);return;case"input":Ot("invalid",t);var D=f=S=c=null,X=null,oe=null;for(r in a)if(a.hasOwnProperty(r)){var xe=a[r];if(xe!=null)switch(r){case"name":c=xe;break;case"type":S=xe;break;case"checked":X=xe;break;case"defaultChecked":oe=xe;break;case"value":f=xe;break;case"defaultValue":D=xe;break;case"children":case"dangerouslySetInnerHTML":if(xe!=null)throw Error(s(137,n));break;default:an(t,n,r,xe,a,null)}}f0(t,f,D,X,oe,S,c,!1);return;case"select":Ot("invalid",t),r=S=f=null;for(c in a)if(a.hasOwnProperty(c)&&(D=a[c],D!=null))switch(c){case"value":f=D;break;case"defaultValue":S=D;break;case"multiple":r=D;default:an(t,n,c,D,a,null)}n=f,a=S,t.multiple=!!r,n!=null?Lr(t,!!r,n,!1):a!=null&&Lr(t,!!r,a,!0);return;case"textarea":Ot("invalid",t),f=c=r=null;for(S in a)if(a.hasOwnProperty(S)&&(D=a[S],D!=null))switch(S){case"value":r=D;break;case"defaultValue":c=D;break;case"children":f=D;break;case"dangerouslySetInnerHTML":if(D!=null)throw Error(s(91));break;default:an(t,n,S,D,a,null)}h0(t,r,c,f);return;case"option":for(X in a)if(a.hasOwnProperty(X)&&(r=a[X],r!=null))switch(X){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:an(t,n,X,r,a,null)}return;case"dialog":Ot("beforetoggle",t),Ot("toggle",t),Ot("cancel",t),Ot("close",t);break;case"iframe":case"object":Ot("load",t);break;case"video":case"audio":for(r=0;r<Dl.length;r++)Ot(Dl[r],t);break;case"image":Ot("error",t),Ot("load",t);break;case"details":Ot("toggle",t);break;case"embed":case"source":case"link":Ot("error",t),Ot("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(oe in a)if(a.hasOwnProperty(oe)&&(r=a[oe],r!=null))switch(oe){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:an(t,n,oe,r,a,null)}return;default:if(zf(n)){for(xe in a)a.hasOwnProperty(xe)&&(r=a[xe],r!==void 0&&Oh(t,n,xe,r,a,void 0));return}}for(D in a)a.hasOwnProperty(D)&&(r=a[D],r!=null&&an(t,n,D,r,a,null))}var dM={};function hM(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,f=null,S=null,D=null,X=null,oe=null,xe=null;for(ge in a){var Re=a[ge];if(a.hasOwnProperty(ge)&&Re!=null)switch(ge){case"checked":break;case"value":break;case"defaultValue":X=Re;default:r.hasOwnProperty(ge)||an(t,n,ge,null,r,Re)}}for(var te in r){var ge=r[te];if(Re=a[te],r.hasOwnProperty(te)&&(ge!=null||Re!=null))switch(te){case"type":ge!==Re&&(xt=!0),f=ge;break;case"name":ge!==Re&&(xt=!0),c=ge;break;case"checked":ge!==Re&&(xt=!0),oe=ge;break;case"defaultChecked":ge!==Re&&(xt=!0),xe=ge;break;case"value":ge!==Re&&(xt=!0),S=ge;break;case"defaultValue":ge!==Re&&(xt=!0),D=ge;break;case"children":case"dangerouslySetInnerHTML":if(ge!=null)throw Error(s(137,n));break;default:ge!==Re&&an(t,n,te,ge,r,Re)}}Of(t,S,D,X,oe,xe,f,c);return;case"select":ge=S=D=te=null;for(f in a)if(X=a[f],a.hasOwnProperty(f)&&X!=null)switch(f){case"value":break;case"multiple":ge=X;default:r.hasOwnProperty(f)||an(t,n,f,null,r,X)}for(c in r)if(f=r[c],X=a[c],r.hasOwnProperty(c)&&(f!=null||X!=null))switch(c){case"value":f!==X&&(xt=!0),te=f;break;case"defaultValue":f!==X&&(xt=!0),D=f;break;case"multiple":f!==X&&(xt=!0),S=f;default:f!==X&&an(t,n,c,f,r,X)}n=D,a=S,r=ge,te!=null?Lr(t,!!a,te,!1):!!r!=!!a&&(n!=null?Lr(t,!!a,n,!0):Lr(t,!!a,a?[]:"",!1));return;case"textarea":ge=te=null;for(D in a)if(c=a[D],a.hasOwnProperty(D)&&c!=null&&!r.hasOwnProperty(D))switch(D){case"value":break;case"children":break;default:an(t,n,D,null,r,c)}for(S in r)if(c=r[S],f=a[S],r.hasOwnProperty(S)&&(c!=null||f!=null))switch(S){case"value":c!==f&&(xt=!0),te=c;break;case"defaultValue":c!==f&&(xt=!0),ge=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:c!==f&&an(t,n,S,c,r,f)}d0(t,te,ge);return;case"option":for(var Ze in a)if(te=a[Ze],a.hasOwnProperty(Ze)&&te!=null&&!r.hasOwnProperty(Ze))switch(Ze){case"selected":t.selected=!1;break;default:an(t,n,Ze,null,r,te)}for(X in r)if(te=r[X],ge=a[X],r.hasOwnProperty(X)&&te!==ge&&(te!=null||ge!=null))switch(X){case"selected":te!==ge&&(xt=!0),t.selected=te&&typeof te!="function"&&typeof te!="symbol";break;default:an(t,n,X,te,r,ge)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ct in a)te=a[ct],a.hasOwnProperty(ct)&&te!=null&&!r.hasOwnProperty(ct)&&an(t,n,ct,null,r,te);for(oe in r)if(te=r[oe],ge=a[oe],r.hasOwnProperty(oe)&&te!==ge&&(te!=null||ge!=null))switch(oe){case"children":case"dangerouslySetInnerHTML":if(te!=null)throw Error(s(137,n));break;default:an(t,n,oe,te,r,ge)}return;default:if(zf(n)){for(var Rt in a)te=a[Rt],a.hasOwnProperty(Rt)&&te!==void 0&&!r.hasOwnProperty(Rt)&&Oh(t,n,Rt,void 0,r,te);for(xe in r)te=r[xe],ge=a[xe],!r.hasOwnProperty(xe)||te===ge||te===void 0&&ge===void 0||Oh(t,n,xe,te,r,ge);return}}for(var re in a)te=a[re],a.hasOwnProperty(re)&&te!=null&&!r.hasOwnProperty(re)&&an(t,n,re,null,r,te);for(Re in r)te=r[Re],ge=a[Re],!r.hasOwnProperty(Re)||te===ge||te==null&&ge==null||an(t,n,Re,te,r,ge)}function yx(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function pM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var c=a[r],f=c.transferSize,S=c.initiatorType,D=c.duration;if(f&&D&&yx(S)){for(S=0,D=c.responseEnd,r+=1;r<a.length;r++){var X=a[r],oe=X.startTime;if(oe>D)break;var xe=X.transferSize,Re=X.initiatorType;xe&&yx(Re)&&(X=X.responseEnd,S+=xe*(X<D?1:(D-oe)/(X-oe)))}if(--r,n+=8*(f+S)/(c.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Ph=null,zh=null;function Ul(t){return t.nodeType===9?t:t.ownerDocument}function Mx(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function bx(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Ex(t,n,a,r){return a=Ul(a).createElement(t),a[yn]=r,a[jn]=n,Zn(a,t,n),We(a),a}function Ih(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Bh=null;function mM(){var t=window.event;return t&&t.type==="popstate"?t===Bh?!1:(Bh=t,!0):(Bh=null,!1)}var Fh=typeof setTimeout=="function"?setTimeout:void 0,gM=typeof clearTimeout=="function"?clearTimeout:void 0,Tx=typeof Promise=="function"?Promise:void 0,Ax=typeof requestAnimationFrame=="function"?requestAnimationFrame:Fh,vM=typeof queueMicrotask=="function"?queueMicrotask:typeof Tx<"u"?function(t){return Tx.resolve(null).then(t).catch(xM)}:Fh;function xM(t){setTimeout(function(){throw t})}function Os(t){return t==="head"}function wx(t,n){var a=n,r=0;do{var c=a.nextSibling;if(t.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(c),vo(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")qh(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,qh(a);for(var f=a.firstChild;f;){var S=f.nextSibling,D=f.nodeName;f[je]||D==="SCRIPT"||D==="STYLE"||D==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=S}}else a==="body"&&qh(t.ownerDocument.body);a=c}while(a);vo(n)}function Cx(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function Rx(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var c=r=0;c<n.length;c++){var f=n[c];0<f.width&&0<f.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function Nx(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function _M(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Hh(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return _M(n,a,t)}function SM(t){return t.documentElement.clientHeight}function yM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function MM(t,n,a,r,c,f,S,D,X){var oe=n.nodeType===9?n:n.ownerDocument;try{var xe=oe.startViewTransition({update:function(){var te=oe.defaultView,ge=te.navigation&&te.navigation.transition,Ze=oe.fonts.status;r();var ct=[];if(Ze==="loaded"&&(SM(oe),oe.fonts.status==="loading"&&ct.push(oe.fonts.ready)),Ze=ct.length,t!==null)for(var Rt=t.suspenseyImages,re=0,J=0;J<Rt.length;J++){var de=Rt[J];if(!de.complete){var Ce=de.getBoundingClientRect();if(0<Ce.bottom&&0<Ce.right&&Ce.top<te.innerHeight&&Ce.left<te.innerWidth){if(re+=Kx(de),re>Eu){ct.length=Ze;break}de=new Promise(yM.bind(de)),ct.push(de)}}}if(0<ct.length)return te=Promise.race([Promise.all(ct),new Promise(function(it){return setTimeout(it,500)})]).then(c,c),(ge?Promise.allSettled([ge.finished,te]):te).then(f,f);if(c(),ge)return ge.finished.then(f,f);f()},types:a});oe.__reactViewTransition=xe;var Re=[];return xe.ready.then(function(){for(var te=oe.documentElement.getAnimations({subtree:!0}),ge=0;ge<te.length;ge++){var Ze=te[ge],ct=Ze.effect,Rt=ct.pseudoElement;if(Rt!=null&&Rt.startsWith("::view-transition")){Re.push(Ze),Ze=ct.getKeyframes();for(var re=Rt=void 0,J=!0,de=0;de<Ze.length;de++){var Ce=Ze[de],it=Ce.width;if(Rt===void 0)Rt=it;else if(Rt!==it){J=!1;break}if(it=Ce.height,re===void 0)re=it;else if(re!==it){J=!1;break}delete Ce.width,delete Ce.height,Ce.transform==="none"&&delete Ce.transform}J&&Rt!==void 0&&re!==void 0&&(ct.setKeyframes(Ze),J=getComputedStyle(ct.target,ct.pseudoElement),J.width!==Rt||J.height!==re)&&(J=Ze[0],J.width=Rt,J.height=re,J=Ze[Ze.length-1],J.width=Rt,J.height=re,ct.setKeyframes(Ze))}}S()},function(te){oe.__reactViewTransition===xe&&(oe.__reactViewTransition=null);try{if(typeof te=="object"&&te!==null)switch(te.name){case"InvalidStateError":(te.message==="View transition was skipped because document visibility state is hidden."||te.message==="Skipping view transition because document visibility state has become hidden."||te.message==="Skipping view transition because viewport size changed."||te.message==="Transition was aborted because of invalid state")&&(te=null)}te!==null&&X(te)}finally{r(),c(),S()}}),xe.finished.finally(function(){for(var te=0;te<Re.length;te++)Re[te].cancel();oe.__reactViewTransition===xe&&(oe.__reactViewTransition=null),D()}),xe}catch{return r(),c(),S(),null}}function _r(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}_r.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:y({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},_r.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],c=0;c<a.length;c++){var f=a[c].effect;f!==null&&f.target===t&&f.pseudoElement===n&&r.push(a[c])}return r},_r.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Dx(t){return{name:t,group:new _r("group",t),imagePair:new _r("image-pair",t),old:new _r("old",t),new:new _r("new",t)}}function Pi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}Pi.prototype.addEventListener=function(t,n,a){var r=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(Ux(f,t,n,a)===-1){var S=this,D=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(D=function(X){S.removeEventListener(t,n,a),typeof n=="function"?n.call(this,X):n.handleEvent(X)}),r!==null&&(c=S.removeEventListener.bind(S,t,n,a),r.addEventListener("abort",c,{once:!0}),c=r.removeEventListener.bind(r,"abort",c)),r=uo(a),f.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:D,cleanup:c}),v(this._fragmentFiber.child,!1,bM,t,D,r)}this._eventListeners=f}};function bM(t,n,a,r){return b(t).addEventListener(n,a,r),!1}Pi.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=Ux(r,t,n,a),n!==-1)){var c=r[n];a=c.attachedListener;var f=c.cleanup;c=uo(c.optionsOrUseCapture),v(this._fragmentFiber.child,!1,EM,t,a,c),r.splice(n,1),f!==null&&f()}};function EM(t,n,a,r){return b(t).removeEventListener(n,a,r),!1}function uo(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Lx(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Ux(t,n,a,r){if(t.length===0)return-1;r=Lx(r);for(var c=0;c<t.length;c++){var f=t[c];if(f.type===n&&f.listener===a&&Lx(f.optionsOrUseCapture)===r)return c}return-1}Pi.prototype.dispatchEvent=function(t){var n=x(this._fragmentFiber);if(n===null)return!0;n=b(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var f=a[c];r.addEventListener(f.type,f.attachedListener,uo(f.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(c=0;c<a.length;c++)f=a[c],r.removeEventListener(f.type,f.attachedListener,uo(f.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},Pi.prototype.focus=function(t){v(this._fragmentFiber.child,!0,Ox,t,void 0,void 0)};function Ox(t,n){return t.tag===6?!1:(t=b(t),zM(t,n))}Pi.prototype.focusLast=function(t){var n=[];v(this._fragmentFiber.child,!0,Gh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Ox(n[a],t);a--);};function Gh(t,n){return n.push(t),!1}Pi.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=b(t),t=Ul(t).activeElement,t!==null&&v(this._fragmentFiber.child,!1,TM,t,void 0,void 0))};function TM(t,n){return t.tag===6?!1:(t=b(t),t===n||t.contains(n)?(n.blur(),!0):!1)}Pi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),v(this._fragmentFiber.child,!1,AM,t,void 0,void 0)};function AM(t,n){return t.tag===6||(t=b(t),n.observe(t)),!1}Pi.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),v(this._fragmentFiber.child,!1,wM,t,void 0,void 0);for(var a=n=0;a<ha.length;a++){var r=ha[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):ha[n++]=r}ha.length=n}};function wM(t,n){return t.tag===6||(t=b(t),n.unobserve(t)),!1}var ha=[],kh=!1;function CM(t,n,a){ha.push({fragmentInstance:t,observer:n,instance:a}),kh||(kh=!0,IM(function(){kh=!1;var r=ha;ha=[];for(var c=0;c<r.length;c++){var f=r[c];f.observer.unobserve(f.instance)}}))}Pi.prototype.getClientRects=function(){var t=[];return v(this._fragmentFiber.child,!1,RM,t,void 0,void 0),t};function RM(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=b(t),n.push.apply(n,t.getClientRects());return!1}Pi.prototype.getRootNode=function(t){var n=x(this._fragmentFiber);return n===null?this:b(n).getRootNode(t)},Pi.prototype.compareDocumentPosition=function(t){var n=x(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];v(this._fragmentFiber.child,!1,Gh,a,void 0,void 0);var r=b(n);if(a.length===0){if(a=r,E(this._fragmentFiber)){e:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break e}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=r=a.compareDocumentPosition(t);return a===t?c=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=T(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(t=b(a).compareDocumentPosition(t),c=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=b(a[0]),c=b(a[a.length-1]);var f=E(this._fragmentFiber)?n.parentElement:r;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var S=n.compareDocumentPosition(t),D=c.compareDocumentPosition(t),X=S&Node.DOCUMENT_POSITION_CONTAINED_BY||D&Node.DOCUMENT_POSITION_CONTAINED_BY;return D=r&&f&&S&Node.DOCUMENT_POSITION_FOLLOWING&&D&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||f&&c===t||X||D?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!f&&c===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:S,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||NM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function NM(t,n,a,r,c){var f=Ye(c);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)e:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break e}f=f.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=c.ownerDocument,c===f||c===f.documentElement||c===f.body;e:{for(f=n,n=x(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break e}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=R(a,f,z),n===null?n=!1:(v(n,!0,P,f,a),f=M,M=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===r)&&(n=R(r,f,z),n===null?n=!1:(v(n,!0,w,f,r),f=M,A=M=null,n=f!==null)),n):!1}function Px(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}Pi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];v(this._fragmentFiber.child,!1,Gh,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=T(this._fragmentFiber);if(r=a?r[1]||r[0]||x(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=b(r),Px(t,a);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var c=n[r];c.tag===6?(c=b(c),Px(c,a)):b(c).scrollIntoView(t),r+=a?-1:1}};function DM(t,n){return t=b(t),zx(t,n),!1}function zx(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function Ix(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.addEventListener(c.type,c.attachedListener,uo(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var S=0,D=0;D<ha.length;D++){var X=ha[D];(X.fragmentInstance!==n||X.observer!==f||X.instance!==t)&&(ha[S++]=X)}ha.length=S,f.observe(t)}),zx(t,n))}function LM(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.removeEventListener(c.type,c.attachedListener,uo(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?CM(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function Vh(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Vh(a),Xe(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function UM(t,n,a,r){for(;t.nodeType===1;){var c=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[je])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==c.rel||t.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||t.getAttribute("title")!==(c.title==null?null:c.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(c.src==null?null:c.src)||t.getAttribute("type")!==(c.type==null?null:c.type)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=c.name==null?null:""+c.name;if(c.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=$i(t.nextSibling),t===null)break}return null}function OM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=$i(t.nextSibling),t===null))return null;return t}function Bx(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=$i(t.nextSibling),t===null))return null;return t}function jh(t){return t.data==="$?"||t.data==="$~"}function Xh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function PM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function $i(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Wh=null;function Fx(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return $i(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function Hx(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function zM(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function IM(t){Ax(function(){Ax(function(n){return t(n)})})}function Gx(t,n,a){switch(n=Ul(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function kx(t,n,a){for(var r in a){var c=a[r];a.hasOwnProperty(r)&&c!=null&&an(t,n,r,null,dM,c)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Sa&&(t.onclick=null),Xe(t)}function qh(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Xe(t)}var ea=new Map,Vx=new Set;function Ol(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var $a=Le.d;Le.d={f:BM,r:FM,D:HM,C:GM,L:kM,m:VM,X:XM,S:jM,M:WM};function BM(){var t=$a.f(),n=mu();return t||n}function FM(t){var n=at(t);n!==null&&n.tag===5&&n.type==="form"?Xg(n):$a.r(t)}var fo=typeof document>"u"?null:document;function jx(t,n,a){var r=fo;if(r&&typeof n=="string"&&n){var c=Wi(n);c='link[rel="'+t+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),Vx.has(c)||(Vx.add(c),t={rel:t,crossOrigin:a,href:n},r.querySelector(c)===null&&(n=r.createElement("link"),Zn(n,"link",t),We(n),r.head.appendChild(n)))}}function HM(t){$a.D(t),jx("dns-prefetch",t,null)}function GM(t,n){$a.C(t,n),jx("preconnect",t,n)}function kM(t,n,a){$a.L(t,n,a);var r=fo;if(r&&t&&n){var c='link[rel="preload"][as="'+Wi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+Wi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+Wi(a.imageSizes)+'"]')):c+='[href="'+Wi(t)+'"]';var f=c;switch(n){case"style":f=ho(t);break;case"script":f=po(t)}if(!(ea.has(f)||(t=y({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),ea.set(f,t),r.querySelector(c)!==null||n==="style"&&r.querySelector(Pl(f))||n==="script"&&r.querySelector(zl(f))))){var S=r.createElement("link");Zn(S,"link",t),n==="style"&&(S[nt]=!0,S.onload=S.onerror=function(){Dt(S)}),We(S),r.head.appendChild(S)}}}function VM(t,n){$a.m(t,n);var a=fo;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+Wi(r)+'"][href="'+Wi(t)+'"]',f=c;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=po(t)}if(!ea.has(f)&&(t=y({rel:"modulepreload",href:t},n),ea.set(f,t),a.querySelector(c)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(zl(f)))return}r=a.createElement("link"),Zn(r,"link",t),We(r),a.head.appendChild(r)}}}function jM(t,n,a){$a.S(t,n,a);var r=fo;if(r&&t){var c=At(r).hoistableStyles,f=ho(t);n=n||"default";var S=c.get(f);if(!S){var D={loading:0,preload:null};if(S=r.querySelector(Pl(f)))D.loading=5;else{t=y({rel:"stylesheet",href:t,"data-precedence":n},a),(a=ea.get(f))&&Yh(t,a);var X=S=r.createElement("link");We(X),Zn(X,"link",t),X._p=new Promise(function(oe,xe){X.onload=oe,X.onerror=xe}),X.addEventListener("load",function(){D.loading|=1}),X.addEventListener("error",function(){D.loading|=2}),D.loading|=4,Mu(S,n,r)}S={type:"stylesheet",instance:S,count:1,state:D},c.set(f,S)}}}function XM(t,n){$a.X(t,n);var a=fo;if(a&&t){var r=At(a).hoistableScripts,c=po(t),f=r.get(c);f||(f=a.querySelector(zl(c)),f||(t=y({src:t,async:!0},n),(n=ea.get(c))&&Zh(t,n),f=a.createElement("script"),We(f),Zn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function WM(t,n){$a.M(t,n);var a=fo;if(a&&t){var r=At(a).hoistableScripts,c=po(t),f=r.get(c);f||(f=a.querySelector(zl(c)),f||(t=y({src:t,async:!0,type:"module"},n),(n=ea.get(c))&&Zh(t,n),f=a.createElement("script"),We(f),Zn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function Xx(t,n,a,r){var c=(c=Yt.current)?Ol(c):null;if(!c)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=ho(a.href),n=At(c).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=ho(a.href);var f=At(c).hoistableStyles,S=f.get(t);if(S||(c=c.ownerDocument||c,S={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,S),(f=c.querySelector(Pl(t)))?f._p||(S.instance=f,S.state.loading=5):(f=ea.get(t),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},ea.set(t,f)),qM(c,t,f,S.state))),n&&r===null)throw Error(s(528,""));return S}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=po(a),n=At(c).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function ho(t){return'href="'+Wi(t)+'"'}function Pl(t){return'link[rel="stylesheet"]['+t+"]"}function Wx(t){return y({},t,{"data-precedence":t.precedence,precedence:null})}function qM(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[nt]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[nt]=!0,n.onload=n.onerror=Dt.bind(null,n),Zn(n,"link",a),We(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function po(t){return'[src="'+Wi(t)+'"]'}function zl(t){return"script[async]"+t}function qx(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+Wi(a.href)+'"]');if(r)return n.instance=r,We(r),r;var c=y({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),We(r),Zn(r,"style",c),Mu(r,a.precedence,t),n.instance=r;case"stylesheet":c=ho(a.href);var f=t.querySelector(Pl(c));if(f)return n.state.loading|=4,n.instance=f,We(f),f;r=Wx(a),(c=ea.get(c))&&Yh(r,c),f=(t.ownerDocument||t).createElement("link"),We(f);var S=f;return S._p=new Promise(function(D,X){S.onload=D,S.onerror=X}),Zn(f,"link",r),n.state.loading|=4,Mu(f,a.precedence,t),n.instance=f;case"script":return f=po(a.src),(c=t.querySelector(zl(f)))?(n.instance=c,We(c),c):(r=a,(c=ea.get(f))&&(r=y({},a),Zh(r,c)),t=t.ownerDocument||t,c=t.createElement("script"),We(c),Zn(c,"link",r),t.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Mu(r,a.precedence,t));return n.instance}function Mu(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=r.length?r[r.length-1]:null,f=c,S=0;S<r.length;S++){var D=r[S];if(D.dataset.precedence===n)f=D;else if(f!==c)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function Yh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Zh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var bu=null;function Yx(t,n,a){if(bu===null){var r=new Map,c=bu=new Map;c.set(a,r)}else c=bu,r=c.get(a),r||(r=new Map,c.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),c=0;c<a.length;c++){var f=a[c];if(!(f[je]||f[yn]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var S=f.getAttribute(n)||"";S=t+S;var D=r.get(S);D?D.push(f):r.set(S,[f])}}return r}function Qh(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function YM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Zx(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Qx(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Kx(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Jx(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=Kx(n),t.suspenseyImages.push(n)),t=KM.bind(t),n.decode().then(t,t))}function ZM(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=ho(r.href),f=n.querySelector(Pl(c));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=Il.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,We(f);return}f=n.ownerDocument||n,r=Wx(r),(c=ea.get(c))&&Yh(r,c),f=f.createElement("link"),We(f);var S=f;S._p=new Promise(function(D,X){S.onload=D,S.onerror=X}),Zn(f,"link",r),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=Il.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Eu=0;function QM(t,n){return t.stylesheets&&t.count===0&&Au(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&Au(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&Eu===0&&(Eu=62500*pM());var c=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Au(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>Eu?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(c)}}:null}function $x(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Au(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function Il(){this.count--,$x(this)}function KM(){this.imgCount--,$x(this)}var Tu=null;function Au(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Tu=new Map,n.forEach(JM,t),Tu=null,Il.call(t))}function JM(t,n){if(!(n.state.loading&4)){var a=Tu.get(t);if(a)var r=a.get(null);else{a=new Map,Tu.set(t,a);for(var c=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<c.length;f++){var S=c[f];(S.nodeName==="LINK"||S.getAttribute("media")!=="not all")&&(a.set(S.dataset.precedence,S),r=S)}r&&a.set(null,r)}c=n.instance,S=c.getAttribute("data-precedence"),f=a.get(S)||r,f===r&&a.set(null,c),a.set(S,c),this.count++,r=Il.bind(this),c.addEventListener("load",r),c.addEventListener("error",r),f?f.parentNode.insertBefore(c,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(c,t.firstChild)),n.state.loading|=4}}var mo={$$typeof:Q,Provider:null,Consumer:null,_currentValue:Qe,_currentValue2:Qe,_threadCount:0};function $M(t,n,a,r,c,f,S,D,X){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Fa(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Fa(0),this.hiddenUpdates=Fa(null),this.identifierPrefix=r,this.onUncaughtError=c,this.onCaughtError=f,this.onRecoverableError=S,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=X,this.transitionTypes=null,this.incompleteTransitions=new Map}function e_(t,n,a,r,c,f,S,D,X,oe,xe,Re){return t=new $M(t,n,a,S,X,oe,xe,Re,D),n=1,f===!0&&(n|=24),f=xi(3,null,null,n),t.current=f,f.stateNode=t,n=fd(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},md(f),t}function t_(t){return t?(t=Hr,t):Hr}function n_(t,n,a,r,c,f){c=t_(c),r.context===null?r.context=c:r.pendingContext=c,r=Ms(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=bs(t,r,n),a!==null&&(Mi(a,t,n),pl(a,t,n))}function i_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function Kh(t,n){i_(t,n),(t=t.alternate)&&i_(t,n)}function a_(t){if(t.tag===13||t.tag===31){var n=nr(t,67108864);n!==null&&Mi(n,t,67108864),Kh(t,67108864)}}function s_(t){if(t.tag===13||t.tag===31){var n=Oi();n=ra(n);var a=nr(t,n);a!==null&&Mi(a,t,n),Kh(t,n)}}var go=!0;function eb(t,n,a,r){var c=ae.T;ae.T=null;var f=Le.p;try{Le.p=2,Jh(t,n,a,r)}finally{Le.p=f,ae.T=c}}function tb(t,n,a,r){var c=ae.T;ae.T=null;var f=Le.p;try{Le.p=8,Jh(t,n,a,r)}finally{Le.p=f,ae.T=c}}function Jh(t,n,a,r){if(go){var c=$h(r);if(c===null)Uh(t,n,r,wu,a),o_(t,r);else if(ib(c,t,n,a,r))r.stopPropagation();else if(o_(t,r),n&4&&-1<nb.indexOf(t)){for(;c!==null;){var f=at(c);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var S=wn(f.pendingLanes);if(S!==0){var D=f;for(D.pendingLanes|=2,D.entangledLanes|=2;S;){var X=1<<31-$e(S);D.entanglements[1]|=X,S&=~X}Na(f),(Qt&6)===0&&(du=ve()+500,Nl(0))}}break;case 31:case 13:D=nr(f,2),D!==null&&Mi(D,f,2),mu(),Kh(f,2)}if(f=$h(r),f===null&&Uh(t,n,r,wu,a),f===c)break;c=f}c!==null&&r.stopPropagation()}else Uh(t,n,r,null,a)}}function $h(t){return t=Bf(t),ep(t)}var wu=null;function ep(t){if(wu=null,t=Ye(t),t!==null){var n=u(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=d(n),t!==null)return t;t=null}else if(a===31){if(t=h(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return wu=t,null}function r_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Se()){case Y:return 2;case F:return 8;case ue:case pe:return 32;case Oe:return 268435456;default:return 32}default:return 32}}var tp=!1,Ps=null,zs=null,Is=null,Bl=new Map,Fl=new Map,Bs=[],nb="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function o_(t,n){switch(t){case"focusin":case"focusout":Ps=null;break;case"dragenter":case"dragleave":zs=null;break;case"mouseover":case"mouseout":Is=null;break;case"pointerover":case"pointerout":Bl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Fl.delete(n.pointerId)}}function Hl(t,n,a,r,c,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[c]},n!==null&&(n=at(n),n!==null&&a_(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function ib(t,n,a,r,c){switch(n){case"focusin":return Ps=Hl(Ps,t,n,a,r,c),!0;case"dragenter":return zs=Hl(zs,t,n,a,r,c),!0;case"mouseover":return Is=Hl(Is,t,n,a,r,c),!0;case"pointerover":var f=c.pointerId;return Bl.set(f,Hl(Bl.get(f)||null,t,n,a,r,c)),!0;case"gotpointercapture":return f=c.pointerId,Fl.set(f,Hl(Fl.get(f)||null,t,n,a,r,c)),!0}return!1}function l_(t){var n=Ye(t.target);if(n!==null){var a=u(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){t.blockedOn=n,hs(t.priority,function(){s_(a)});return}}else if(n===31){if(n=h(a),n!==null){t.blockedOn=n,hs(t.priority,function(){s_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Cu(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=$h(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);If=r,a.target.dispatchEvent(r),If=null}else return n=at(a),n!==null&&a_(n),t.blockedOn=a,!1;n.shift()}return!0}function c_(t,n,a){Cu(t)&&a.delete(n)}function ab(){tp=!1,Ps!==null&&Cu(Ps)&&(Ps=null),zs!==null&&Cu(zs)&&(zs=null),Is!==null&&Cu(Is)&&(Is=null),Bl.forEach(c_),Fl.forEach(c_)}function Ru(t,n){t.blockedOn===n&&(t.blockedOn=null,tp||(tp=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,ab)))}var Nu=null;function u_(t){Nu!==t&&(Nu=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Nu===t&&(Nu=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],c=t[n+2];if(typeof r!="function"){if(ep(r||a)===null)continue;break}var f=at(a);f!==null&&(t.splice(n,3),n-=3,zd(f,{pending:!0,data:c,method:a.method,action:r},r,c))}}))}function vo(t){function n(X){return Ru(X,t)}Ps!==null&&Ru(Ps,t),zs!==null&&Ru(zs,t),Is!==null&&Ru(Is,t),Bl.forEach(n),Fl.forEach(n);for(var a=0;a<Bs.length;a++){var r=Bs[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<Bs.length&&(a=Bs[0],a.blockedOn===null);)l_(a),a.blockedOn===null&&Bs.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var c=a[r],f=a[r+1],S=c[jn]||null;if(typeof f=="function")S||u_(a);else if(S){var D=null;if(f&&f.hasAttribute("formAction")){if(c=f,S=f[jn]||null)D=S.formAction;else if(ep(c)!==null)continue}else D=S.action;typeof D=="function"?a[r+1]=D:(a.splice(r,3),r-=3),u_(a)}}}function f_(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(S){return c=S})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,c=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function np(t){this._internalRoot=t}Du.prototype.render=np.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=Oi();n_(a,r,t,n,null,null)},Du.prototype.unmount=np.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;n_(t.current,2,null,t,null,null),mu(),n[U]=null}};function Du(t){this._internalRoot=t}Du.prototype.unstable_scheduleHydration=function(t){if(t){var n=oa();t={blockedOn:null,target:t,priority:n};for(var a=0;a<Bs.length&&n!==0&&n<Bs[a].priority;a++);Bs.splice(a,0,t),a===0&&l_(t)}};var d_=e.version;if(d_!=="19.3.1")throw Error(s(527,d_,"19.3.1"));Le.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=m(n),t=t!==null?_(t):null,t=t===null?null:t.stateNode,t};var sb={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:ae,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Lu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Lu.isDisabled&&Lu.supportsFiber)try{qe=Lu.inject(sb),et=Lu}catch{}}return kl.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",c=tv,f=nv,S=iv;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(S=n.onRecoverableError)),n=e_(t,1,!1,null,null,a,r,null,c,f,S,f_),t[U]=n.current,Lh(t),new np(n)},kl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,c="",f=tv,S=nv,D=iv,X=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(S=a.onCaughtError),a.onRecoverableError!==void 0&&(D=a.onRecoverableError),a.formState!==void 0&&(X=a.formState)),n=e_(t,1,!0,n,a??null,r,c,X,f,S,D,f_),n.context=t_(null),a=n.current,r=Oi(),r=ra(r),c=Ms(r),c.callback=null,bs(a,c,r),a=r,n.current.lanes=a,sa(n,a),Na(n),t[U]=n.current,Lh(t),new Du(n)},kl.version="19.3.1",kl}var M_;function mb(){if(M_)return sp.exports;M_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),sp.exports=pb(),sp.exports}var gb=mb();/**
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
 */const _b=we.forwardRef(({color:o="currentColor",size:e=24,strokeWidth:i=2,absoluteStrokeWidth:s,className:l="",children:u,iconNode:d,...h},p)=>we.createElement("svg",{ref:p,...xb,width:e,height:e,stroke:o,strokeWidth:s?Number(i)*24/Number(e):i,className:D1("lucide",l),...h},[...d.map(([m,_])=>we.createElement(m,_)),...Array.isArray(u)?u:[u]]));/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pt=(o,e)=>{const i=we.forwardRef(({className:s,...l},u)=>we.createElement(_b,{ref:u,iconNode:e,className:D1(`lucide-${vb(o)}`,s),...l}));return i.displayName=`${o}`,i};/**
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
 */const wb=[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2",key:"5owen"}],["circle",{cx:"7",cy:"17",r:"2",key:"u2ysq9"}],["path",{d:"M9 17h6",key:"r8uit2"}],["circle",{cx:"17",cy:"17",r:"2",key:"axvx0g"}]],cp=Pt("Car",wb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cb=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],L1=Pt("Check",Cb);/**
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
 */const $b=[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}],["path",{d:"M12 7v6",key:"lw1j43"}],["path",{d:"M9 10h6",key:"9gxzsh"}]],Vp=Pt("MessageSquarePlus",$b);/**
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
 */const u2=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]],jp=Pt("Send",u2);/**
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
 */const b2=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],fc=Pt("X",b2);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E2=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],T2=Pt("Zap",E2),A2="/arcade/".replace(/\/$/,""),w2=`${A2}/api`;async function In(o,e){const i=await fetch(`${w2}${o}`,{headers:{"Content-Type":"application/json",...(e==null?void 0:e.headers)||{}},...e}),s=await i.json().catch(()=>({}));if(!i.ok)throw new Error(s.error||`Request failed (${i.status})`);return s}function C2(){return In("/meta")}function A_(o){return In("/quiz-packs")}function R2(o){return In("/players/guest",{method:"POST",body:JSON.stringify(o)})}function N2(o){return In("/attempts",{method:"POST",body:JSON.stringify(o)})}function D2(o,e){return In(`/attempts/${encodeURIComponent(o)}/answer`,{method:"POST",body:JSON.stringify(e)})}function L2(o,e){return In(`/attempts/${encodeURIComponent(o)}/submit`,{method:"POST",body:JSON.stringify(e)})}function Xp(o,e){const i=new URLSearchParams({period:o,packId:e});return In(`/leaderboard?${i.toString()}`)}function U2(o,e){return In("/leaderboard/report",{method:"POST",body:JSON.stringify({playerId:o,reason:e})})}function z1(o){return In("/submissions",{method:"POST",body:JSON.stringify(o)})}function O2(o){return In("/feedback",{method:"POST",body:JSON.stringify(o)})}function P2(o){return In("/admin/login",{method:"POST",body:JSON.stringify({password:o})})}function z2(o){return In("/admin/submissions",{headers:{"x-admin-token":o}})}function I2(o,e,i){return In(`/admin/submissions/${encodeURIComponent(e)}`,{method:"PATCH",headers:{"x-admin-token":o},body:JSON.stringify({moderationStatus:i})})}function B2(o,e){return In(`/admin/submissions/${encodeURIComponent(e)}`,{method:"DELETE",headers:{"x-admin-token":o}})}function F2(o,e="all"){return In("/admin/leaderboard/reset",{method:"POST",headers:{"x-admin-token":o},body:JSON.stringify({packId:e})})}function H2(o){return In("/admin/questions",{headers:{"x-admin-token":o}})}function G2(o,e,i){return In(`/admin/packs/${encodeURIComponent(e)}/questions`,{method:"PUT",headers:{"x-admin-token":o},body:JSON.stringify({questionIds:i})})}function k2(o="campus-loop"){return In(`/campus-run/leaderboard?routeId=${encodeURIComponent(o)}`)}function V2(o){return In("/campus-run/records",{method:"POST",body:JSON.stringify(o)})}function j2({packs:o,onLeaderboardReset:e,onPacksUpdated:i,onClose:s}){const[l,u]=we.useState(""),[d,h]=we.useState(null),[p,m]=we.useState("questions"),[_,v]=we.useState([]),[x,E]=we.useState([]),[T,L]=we.useState([]),[b,M]=we.useState([]),[A,P]=we.useState([]),[w,z]=we.useState(""),[R,y]=we.useState([]),[C,B]=we.useState(!1),[I,V]=we.useState("all"),[H,k]=we.useState(!1),[j,Q]=we.useState(null),[W,q]=we.useState(!1),[ne,Z]=we.useState(null),le=we.useCallback(async ee=>{q(!0),Z(null);try{const[ae,Le]=await Promise.all([z2(ee),H2(ee)]);v(ae.submissions),E(ae.feedback),L(Le.groups),M(Le.questions),P(Le.packs),Le.packs.length>0&&z(Qe=>{const ye=Qe&&Le.packs.some(tt=>tt.id===Qe)?Qe:Le.packs[0].id,He=Le.packs.find(tt=>tt.id===ye);return He&&y(He.selectedQuestionIds),ye})}catch(ae){Z(ae instanceof Error?ae.message:"Failed to load admin data.")}finally{q(!1)}},[]);we.useEffect(()=>{d&&le(d)},[d,le]);const be=A.find(ee=>ee.id===w)||null;function Pe(ee){z(ee);const ae=A.find(Le=>Le.id===ee);y(ae?ae.selectedQuestionIds:[]),Q(null),Z(null)}function lt(ee){y(ae=>ae.includes(ee)?ae.filter(Le=>Le!==ee):[...ae,ee])}function O(ee,ae){const Le=!!(be!=null&&be.scored),Qe=b.filter(ye=>ye.group===ee&&(!Le||ye.scoredCapable)).map(ye=>ye.id);y(ye=>{if(ae){const tt=new Set(ye);for(const ut of Qe)tt.add(ut);return Array.from(tt)}const He=new Set(Qe);return ye.filter(tt=>!He.has(tt))})}async function ie(ee=!1){if(!(!d||!be)){B(!0),Z(null),Q(null);try{const ae=await G2(d,be.id,ee?null:R);P(Le=>Le.map(Qe=>Qe.id===be.id?{...Qe,selectedQuestionIds:ae.selectedQuestionIds}:Qe)),y(ae.selectedQuestionIds),Q(ee?`Reset "${be.title}" back to default (${ae.selectedQuestionIds.length} questions).`:`Saved "${be.title}" with ${ae.selectedQuestionIds.length} questions!`),i()}catch(ae){Z(ae instanceof Error?ae.message:"Could not save pack questions.")}finally{B(!1)}}}async function Ae(ee){ee.preventDefault(),Z(null),q(!0);try{const ae=await P2(l);h(ae.adminToken),u("")}catch(ae){Z(ae instanceof Error?ae.message:"Invalid password.")}finally{q(!1)}}async function Ne(ee,ae){if(d)try{await I2(d,ee,ae),await le(d)}catch(Le){Z(Le instanceof Error?Le.message:"Could not update status.")}}async function Te(ee){if(d)try{await B2(d,ee),await le(d)}catch(ae){Z(ae instanceof Error?ae.message:"Could not delete item.")}}async function ke(){if(d){if(!H){k(!0);return}Z(null),Q(null);try{const ee=await F2(d,I);Q(`Leaderboard reset! Cleared ${ee.clearedCount} score entry(s).`),k(!1),e()}catch(ee){Z(ee instanceof Error?ee.message:"Could not reset leaderboard.")}}}return g.jsx("div",{className:"modal-backdrop",role:"dialog","aria-modal":"true","aria-labelledby":"admin-modal-title",children:g.jsxs("div",{className:"modal-card",style:{maxWidth:680},children:[g.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12},children:[g.jsxs("h2",{id:"admin-modal-title",style:{margin:0,display:"flex",alignItems:"center",gap:8},children:[g.jsx(O1,{size:20,color:"#8b5cf6"}),"Admin Vault"]}),g.jsx("button",{type:"button",className:"icon-btn",onClick:s,"aria-label":"Close admin modal",children:g.jsx(fc,{size:18})})]}),j&&g.jsx("div",{className:"success-box",children:j}),ne&&g.jsx("div",{className:"error-box",children:ne}),d?g.jsxs("div",{children:[g.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:8,marginBottom:14},children:[g.jsxs("button",{type:"button",className:`btn btn-sm ${p==="questions"?"btn-purple":"btn-secondary"}`,onClick:()=>m("questions"),children:[g.jsx(Zb,{size:14})," Section Questions (",b.length,")"]}),g.jsxs("button",{type:"button",className:`btn btn-sm ${p==="submissions"?"btn-purple":"btn-secondary"}`,onClick:()=>m("submissions"),children:["Submissions (",_.length,")"]}),g.jsx("button",{type:"button",className:`btn btn-sm ${p==="leaderboard"?"btn-purple":"btn-secondary"}`,onClick:()=>m("leaderboard"),children:"Leaderboard Reset"})]}),p==="questions"&&g.jsxs("div",{children:[g.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:8,marginBottom:12},children:A.map(ee=>{const ae=ee.id===w;return g.jsxs("button",{type:"button",className:`btn btn-sm ${ae?"btn-lime":"btn-secondary"}`,onClick:()=>Pe(ee.id),children:[ee.title," (",ae?R.length:ee.selectedQuestionIds.length,")"]},ee.id)})}),be&&g.jsxs(g.Fragment,{children:[g.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:8,padding:10,borderRadius:12,background:"#f8fafc",border:"2px solid var(--border-card)",marginBottom:12},children:[g.jsx("div",{style:{fontSize:"0.84rem",fontWeight:700,color:"var(--text-muted)"},children:be.scored?"Scored section: choose questions with official answers.":"Unscored fun section: any question from any group works."}),g.jsxs("div",{style:{display:"flex",gap:8},children:[g.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",disabled:C,onClick:()=>void ie(!0),children:[g.jsx(Bo,{size:13})," Reset Default"]}),g.jsxs("button",{type:"button",className:"btn btn-purple btn-sm",disabled:C||R.length===0,onClick:()=>void ie(!1),children:[g.jsx(c2,{size:13})," Save (",R.length,")"]})]})]}),g.jsx("div",{style:{display:"grid",gap:12,maxHeight:390,overflowY:"auto",paddingRight:4},children:T.map(ee=>{const ae=b.filter(Qe=>Qe.group===ee.id),Le=ae.filter(Qe=>R.includes(Qe.id)).length;return g.jsxs("div",{style:{padding:12,borderRadius:14,background:"#ffffff",border:"2px solid var(--border-card)"},children:[g.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:8,marginBottom:8,flexWrap:"wrap"},children:[g.jsxs("strong",{style:{fontSize:"0.92rem"},children:[ee.label," (",Le,"/",ae.length,")"]}),g.jsxs("div",{style:{display:"flex",gap:6},children:[g.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>O(ee.id,!0),children:"Select All"}),g.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>O(ee.id,!1),children:"Clear"})]})]}),g.jsx("div",{style:{display:"grid",gap:6},children:ae.map(Qe=>{const ye=be.scored&&!Qe.scoredCapable,He=R.includes(Qe.id);return g.jsxs("label",{style:{display:"flex",alignItems:"flex-start",gap:8,padding:"6px 8px",borderRadius:10,background:He?"#f5f3ff":"#f8fafc",opacity:ye?.52:1,cursor:ye?"not-allowed":"pointer",fontSize:"0.84rem"},children:[g.jsx("input",{type:"checkbox",checked:He,disabled:ye,onChange:()=>lt(Qe.id),style:{marginTop:3}}),g.jsxs("div",{style:{flex:1},children:[g.jsxs("div",{style:{fontWeight:700,lineHeight:1.3},children:[g.jsx("span",{className:"tag-pill",style:{marginRight:6,fontSize:"0.72rem"},children:Qe.id}),Qe.prompt]}),g.jsxs("div",{style:{fontSize:"0.75rem",color:"var(--text-muted)",marginTop:2},children:[Qe.tag,Qe.correctLabel?` • Ans: ${Qe.correctLabel}`:" • Vibe-only (unscored)"]})]})]},Qe.id)})})]},ee.id)})})]})]}),p==="leaderboard"&&g.jsxs("div",{style:{padding:14,borderRadius:14,background:"#fff7ed",border:"2px solid #fdba74",marginBottom:16},children:[g.jsx("div",{style:{fontWeight:800,marginBottom:8,color:"#9a3412"},children:"Leaderboard Controls"}),g.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"},children:[g.jsxs("select",{"aria-label":"Select pack leaderboard to reset",className:"select",style:{flex:1,minWidth:180},value:I,onChange:ee=>{V(ee.target.value),k(!1)},children:[g.jsx("option",{value:"all",children:"Reset Entire Leaderboard"}),g.jsx("option",{value:"campus-run",children:"Reset Campus Run Times"}),o.filter(ee=>ee.scored).map(ee=>g.jsxs("option",{value:ee.id,children:["Reset ",ee.title," Only"]},ee.id))]}),g.jsxs("button",{type:"button",className:"btn btn-orange btn-sm",onClick:()=>void ke(),children:[g.jsx(Bo,{size:14}),H?"Confirm Reset?":"Reset Leaderboard"]}),H&&g.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>k(!1),children:"Cancel"})]})]}),p==="submissions"&&g.jsxs("div",{children:[g.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12},children:[g.jsxs("span",{className:"tag-pill tag-pill-live",children:[_.length," Brainrot Questions • ",x.length," Notes"]}),g.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>void le(d),children:"Refresh"})]}),W?g.jsx("p",{style:{color:"var(--text-muted)"},children:"Loading submissions..."}):_.length===0?g.jsx("p",{style:{color:"var(--text-muted)"},children:"No user-submitted brainrot questions yet."}):g.jsx("div",{style:{display:"grid",gap:10,marginBottom:18},children:_.map(ee=>g.jsxs("div",{style:{padding:14,borderRadius:14,background:"#f8fafc",border:"2px solid var(--border-card)"},children:[g.jsxs("div",{style:{display:"flex",justifyContent:"space-between",gap:8,marginBottom:6,flexWrap:"wrap"},children:[g.jsx("span",{className:"tag-pill",children:ee.category}),g.jsx("span",{className:ee.moderationStatus==="approved"?"tag-pill tag-pill-live":ee.moderationStatus==="rejected"?"tag-pill tag-pill-soon":"tag-pill tag-pill-fun",children:ee.moderationStatus})]}),g.jsx("div",{style:{fontWeight:800,marginBottom:6},children:ee.prompt}),ee.options.length>0&&g.jsxs("div",{style:{fontSize:"0.85rem",color:"var(--text-muted)",marginBottom:8},children:["Options: ",ee.options.join(" | ")]}),g.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:8},children:[g.jsxs("span",{style:{fontSize:"0.78rem",color:"var(--text-muted)",fontWeight:700},children:["By ",ee.suggestedByNickname]}),g.jsxs("div",{style:{display:"flex",gap:6},children:[g.jsxs("button",{type:"button",className:"btn btn-lime btn-sm",onClick:()=>void Ne(ee.id,"approved"),children:[g.jsx(L1,{size:14})," Approve"]}),g.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>void Ne(ee.id,"rejected"),children:"Reject"}),g.jsx("button",{type:"button",className:"icon-btn","aria-label":"Delete submission",onClick:()=>void Te(ee.id),children:g.jsx(m2,{size:14,color:"#dc2626"})})]})]})]},ee.id))}),x.length>0&&g.jsxs("div",{children:[g.jsx("h3",{style:{margin:"12px 0 8px",fontSize:"1rem"},children:"General Notes"}),g.jsx("div",{style:{display:"grid",gap:8},children:x.map(ee=>g.jsxs("div",{style:{padding:10,borderRadius:12,background:"#f8fafc",border:"2px solid var(--border-card)",fontSize:"0.86rem"},children:[g.jsxs("strong",{children:[ee.topic,":"]})," ",ee.message]},ee.id))})]})]})]}):g.jsxs("form",{onSubmit:Ae,children:[g.jsxs("div",{className:"field",children:[g.jsx("label",{htmlFor:"admin-pass-input",className:"field-label",children:"Admin Password"}),g.jsx("input",{id:"admin-pass-input",type:"password",className:"input",value:l,onChange:ee=>u(ee.target.value),placeholder:"Enter admin password",required:!0,autoFocus:!0})]}),g.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:10},children:[g.jsx("button",{type:"button",className:"btn btn-secondary",onClick:s,children:"Cancel"}),g.jsx("button",{type:"submit",className:"btn btn-purple",disabled:W,children:W?"Checking...":"Unlock Vault"})]})]})]})})}let Vl=null;function X2(){if(typeof window>"u")return null;const o=window.AudioContext||window.webkitAudioContext;return o?(Vl||(Vl=new o),Vl.state==="suspended"&&Vl.resume().catch(()=>{}),Vl):null}function es(o,e,i="triangle",s=.08,l=0){const u=X2();if(!u)return;const d=u.createOscillator(),h=u.createGain();d.type=i,d.frequency.setValueAtTime(o,u.currentTime+l),h.gain.setValueAtTime(s,u.currentTime+l),h.gain.exponentialRampToValueAtTime(.001,u.currentTime+l+e),d.connect(h),h.connect(u.destination),d.start(u.currentTime+l),d.stop(u.currentTime+l+e)}function Bi(o,e){if(o)try{e==="tap"?es(520,.07,"sine",.06):e==="correct"?(es(587.33,.1,"triangle",.09,0),es(880,.14,"triangle",.09,.08)):e==="miss"?(es(320,.11,"sawtooth",.05,0),es(240,.14,"sawtooth",.05,.09)):e==="finish"&&(es(523.25,.12,"triangle",.08,0),es(659.25,.12,"triangle",.08,.1),es(783.99,.14,"triangle",.08,.2),es(1046.5,.24,"triangle",.09,.3))}catch{}}const Tr=[{id:"bike",name:"Bike",emoji:"🏍️",tagline:"Fast & nimble • Quick turns",maxSpeed:64,accel:58,turnSpeed:2.9,primaryColor:959977,accentColor:988970},{id:"auto",name:"Auto",emoji:"🛺",tagline:"Classic 3-wheeler • Agile drift",maxSpeed:54,accel:48,turnSpeed:2.65,primaryColor:16436245,accentColor:1483594},{id:"buggy",name:"E-Buggy",emoji:"⚡",tagline:"Electric campus EV • Smooth torque",maxSpeed:50,accel:52,turnSpeed:2.55,primaryColor:16317180,accentColor:1357990},{id:"bus",name:"College Yellow Big Bus",emoji:"🚌",tagline:"Heavy highway boss • Unstoppable",maxSpeed:46,accel:34,turnSpeed:1.95,primaryColor:16498468,accentColor:1976635}],I1=[{x:0,z:-220,w:880,d:18,name:"College Main Ln"},{x:10,z:-80,w:830,d:14},{x:10,z:62,w:830,d:14},{x:-30,z:235,w:740,d:14},{x:-425,z:30,w:16,d:560,name:"Mathiyasena Rd"},{x:-270,z:24,w:14,d:525},{x:-78,z:24,w:14,d:525},{x:118,z:24,w:14,d:525},{x:318,z:24,w:14,d:525}],nc=[{id:"aids",num:"36",name:"AI&DS Block",shortName:"#36 AI&DS",x:-135,z:-345,w:46,d:26,h:14,color:14739455,roofColor:5195493},{id:"acic",num:"★",name:"ACIC Mepco Innovative Foundation",shortName:"ACIC Foundation",x:16,z:-348,w:54,d:30,h:13,color:15857145,roofColor:959977},{id:"convention",num:"18",name:"Mepco Convention Centre",shortName:"#18 Convention Centre",x:-355,z:-290,w:86,d:54,h:20,color:16317180,roofColor:2450411},{id:"library",num:"3",name:"Library Block",shortName:"#3 Library",x:-218,z:-282,w:52,d:38,h:16,color:16708551,roofColor:889992},{id:"cse",num:"6",name:"Computer Engg. Block",shortName:"#6 CSE Block",x:-45,z:-290,w:84,d:64,h:18,color:14870768,roofColor:6514417,shape:"courtyard"},{id:"mech",num:"7",name:"Mechanical Engg. Block",shortName:"#7 Mech Block",x:112,z:-282,w:72,d:46,h:15,color:15857145,roofColor:16347926},{id:"guesthouse",num:"33",name:"Guest House",shortName:"#33 Guest House",x:264,z:-272,w:42,d:24,h:10,color:16776171,roofColor:8702998},{id:"narmada",num:"22",name:"Narmada Hostel",shortName:"#22 Narmada Hostel",x:405,z:-285,w:84,d:84,h:16,color:16708338,roofColor:15485081,shape:"star"},{id:"admin",num:"1",name:"Ayya Nadar Janaki Ammal Administrative Block",shortName:"#1 Admin Block",x:-350,z:-148,w:102,d:36,h:20,color:16777215,roofColor:15680580},{id:"civil",num:"2",name:"Civil Engineering Block",shortName:"#2 Civil Block",x:-214,z:-150,w:48,d:44,h:15,color:15857145,roofColor:959977,shape:"courtyard"},{id:"eee",num:"4",name:"EEE Block",shortName:"#4 EEE Block",x:-144,z:-150,w:48,d:38,h:15,color:16710083,roofColor:15381256,shape:"courtyard"},{id:"tmb",num:"17",name:"TMB Bank with ATM",shortName:"#17 TMB ATM",x:-102,z:-178,w:18,d:16,h:8,color:16777215,roofColor:1483594},{id:"ece",num:"5",name:"ECE Block",shortName:"#5 ECE Block",x:20,z:-150,w:84,d:34,h:16,color:15793658,roofColor:1357990},{id:"safety",num:"8",name:"Safety Engineering Block",shortName:"#8 Safety Block",x:162,z:-150,w:34,d:30,h:13,color:16317180,roofColor:16096779},{id:"brahmaputra",num:"24",name:"Brahmaputra Hostel",shortName:"#24 Brahmaputra",x:256,z:-150,w:74,d:42,h:16,color:15726335,roofColor:3900150},{id:"kavery",num:"23",name:"Kavery Hostel",shortName:"#23 Kavery Hostel",x:396,z:-150,w:72,d:42,h:16,color:16643327,roofColor:11032055,shape:"h"},{id:"sh",num:"13",name:"Science & Humanities Block",shortName:"#13 S&H Block",x:-210,z:-12,w:64,d:48,h:16,color:16317180,roofColor:1096065,shape:"courtyard"},{id:"canteen",num:"14",name:"Students' Amenities Centre - I (Canteen)",shortName:"#14 Canteen (Amenities I)",x:-124,z:-42,w:36,d:28,h:11,color:16772565,roofColor:16347926},{id:"principal",num:"30",name:"Principal's Quarters",shortName:"#30 Principal Qtrs",x:-136,z:24,w:30,d:22,h:9,color:16776171,roofColor:13273604},{id:"workshop",num:"9",name:"Central Workshop & Dispensary",shortName:"#9 Workshop & Dispensary",x:-14,z:-16,w:56,d:44,h:14,color:16777215,roofColor:16007006},{id:"krishna",num:"20",name:"Krishna Hostel",shortName:"#20 Krishna Hostel",x:218,z:-10,w:72,d:52,h:16,color:15793652,roofColor:2278750,shape:"y"},{id:"godavari",num:"21",name:"Godavari Hostel",shortName:"#21 Godavari Hostel",x:396,z:-10,w:72,d:52,h:16,color:15531775,roofColor:440020,shape:"h"},{id:"staffb",num:"32",name:"Staff Quarters - B-S Blocks",shortName:"#32 Staff Qtrs B-S",x:-460,z:76,w:36,d:148,h:10,color:16317180,roofColor:6583435},{id:"yamuna",num:"25",name:"Yamuna Hostel",shortName:"#25 Yamuna Hostel",x:-350,z:128,w:72,d:38,h:15,color:16642808,roofColor:15485081},{id:"ganga",num:"26",name:"Ganga Hostel",shortName:"#26 Ganga Hostel",x:-212,z:128,w:54,d:38,h:15,color:16118783,roofColor:9133302},{id:"stadium",num:"15",name:"Indoor Stadium & Gymnasium",shortName:"#15 Indoor Stadium",x:26,z:92,w:54,d:26,h:12,color:15857145,roofColor:959977},{id:"yoga",num:"19",name:"Yoga & Rifle Shooting Range",shortName:"#19 Yoga & Range",x:86,z:88,w:26,d:22,h:9,color:16710083,roofColor:8702998},{id:"pavilion",num:"16",name:"Sports Pavilion & Gallery",shortName:"#16 Sports Pavilion",x:-46,z:174,w:22,d:48,h:10,color:16317180,roofColor:16347926},{id:"waterplant",num:"34",name:"Mineral Water Plant",shortName:"#34 Water Plant",x:86,z:126,w:20,d:18,h:8,color:14742270,roofColor:165063},{id:"arch",num:"11",name:"Architecture Block",shortName:"#11 Architecture",x:216,z:144,w:68,d:56,h:16,color:16776171,roofColor:14251782,shape:"courtyard"},{id:"biotech",num:"10",name:"Biotechnology Block",shortName:"#10 Biotech Block",x:392,z:142,w:60,d:44,h:15,color:15531509,roofColor:366185},{id:"staffa",num:"31",name:"Staff Quarters - A Block",shortName:"#31 Staff Qtrs A",x:-234,z:196,w:26,d:20,h:9,color:16317180,roofColor:6583435},{id:"sindhu",num:"27",name:"Sindhu Hostel",shortName:"#27 Sindhu Hostel",x:-350,z:288,w:74,d:44,h:16,color:16317180,roofColor:6514417},{id:"mahanathi",num:"28",name:"Mahanathi Hostel",shortName:"#28 Mahanathi",x:-212,z:288,w:72,d:44,h:16,color:15793658,roofColor:1357990},{id:"thamirabharani",num:"29",name:"Thamirabharani Hostel",shortName:"#29 Thamirabharani",x:-160,z:348,w:78,d:44,h:16,color:16708338,roofColor:15680580},{id:"mca",num:"12",name:"Management Studies & MCA Block",shortName:"#12 MCA / Mgmt",x:222,z:298,w:76,d:68,h:17,color:16317180,roofColor:16347926,shape:"courtyard"},{id:"amenities2",num:"35",name:"Students' Amenities Centre - II",shortName:"#35 Amenities II",x:374,z:306,w:34,d:26,h:10,color:16772565,roofColor:16096779}],W2=[{id:"tk1",kind:"jigarthanda",label:"Jigarthanda Token",emoji:"🥤",points:50,boost:2.2,x:-108,z:-80},{id:"tk2",kind:"chickenpuffs",label:"Chicken Puffs Token",emoji:"🥟",points:50,boost:1.5,x:-78,z:-50},{id:"tk3",kind:"munch",label:"Munch Token",emoji:"🍫",points:50,boost:1,x:-140,z:-80},{id:"tk4",kind:"dairymilk",label:"Dairy Milk Token",emoji:"💜",points:60,boost:1.4,x:-78,z:-18},{id:"tk5",kind:"jigarthanda",label:"Jigarthanda Token",emoji:"🥤",points:50,boost:2.2,x:-162,z:-80},{id:"tk6",kind:"chickenpuffs",label:"Chicken Puffs Token",emoji:"🥟",points:50,boost:1.5,x:-78,z:-72}],Wp=[{id:"db1",label:"Staff Ahead near Admin Block",x:-305,z:-220},{id:"db2",label:"Staff Ahead near ECE Block",x:35,z:-220},{id:"db3",label:"Staff Ahead near Krishna Hostel",x:225,z:-80},{id:"db4",label:"Staff Ahead near Play Ground",x:118,z:165},{id:"db5",label:"Staff Ahead near S&H Road",x:-270,z:62},{id:"db6",label:"Staff Ahead near MCA Block",x:318,z:235}],cf=[{id:"cat1",title:"CAT 1",subtitle:"Found near Library & CSE Zone",locationHint:"North Academic Wing (#3 Library / #6 CSE)",bonusPoints:100,x:-144,z:-220,question:{prompt:"CAT 1 Paper Unlocked! Quick check: What is the price of a Veg Puff at the canteen?",options:["₹12","₹20","₹30"],correctIndex:1}},{id:"cat2",title:"CAT 2",subtitle:"Found near Hostel Corridor",locationHint:"East Hostel Junction (#20 Krishna / #24 Brahmaputra)",bonusPoints:100,x:318,z:-80,question:{prompt:"CAT 2 Paper Unlocked! Quick check: Hostel social hour kicks off right after:",options:["6:00 AM","4:15 PM","10:30 PM study time"],correctIndex:2}},{id:"cat3",title:"CAT 3 (Special Test Bonus!)",subtitle:"Found in South Campus",locationHint:"South-East Zone (#11 Architecture / #12 MCA)",bonusPoints:200,x:118,z:235,question:{prompt:"SPECIAL TEST BONUS (CAT 3)! Finish the Last Wednesday Feast trio: Palkova, Beeda & ____?",options:["Jigarthanda","Noodles","Munch"],correctIndex:0}}],qs=[{id:"cp1",label:"ECE & CSE Junction",x:30,z:-220},{id:"cp2",label:"Narmada & Guest House Corner",x:318,z:-220},{id:"cp3",label:"Krishna & Godavari Road",x:318,z:62},{id:"cp4",label:"Mepco Play Ground Track",x:118,z:185},{id:"cp5",label:"Amenities Centre (Canteen)",x:-78,z:-80},{id:"cp6",label:"Convention Centre Finish!",x:-385,z:-220}],Hs={minX:-485,maxX:485,minZ:-375,maxZ:380},up={x:-310,z:-220,heading:Math.PI/2};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const zm="187",q2=0,w_=1,Y2=2,uf=1,B1=2,ec=3,wr=0,fi=1,ia=2,Ar=0,ic=1,Pa=2,C_=3,R_=4,Z2=5,zo=100,Q2=101,K2=102,J2=103,$2=104,eE=200,tE=201,nE=202,iE=203,F1=204,H1=205,aE=206,sE=207,rE=208,oE=209,lE=210,cE=211,uE=212,fE=213,dE=214,qp=0,Yp=1,Zp=2,ac=3,Qp=4,Kp=5,Jp=6,$p=7,G1=0,hE=1,pE=2,ls=0,Im=1,Bm=2,Fm=3,wf=4,Hm=5,Gm=6,km=7,k1=300,Go=301,sc=302,fp=303,dp=304,rc=1e3,ci=1001,em=1002,Kn=1003,mE=1004,Uu=1005,Ei=1006,hp=1007,Ys=1008,Fi=1009,V1=1010,j1=1011,oc=1012,Vm=1013,za=1014,va=1015,di=1016,jm=1017,Xm=1018,ko=1020,X1=35902,W1=35899,q1=1021,Y1=1022,Oa=1023,Ks=1026,Zs=1027,Wm=1028,qm=1029,Cr=1030,Ym=1031,Zm=1033,ff=33776,df=33777,hf=33778,pf=33779,tm=35840,nm=35841,im=35842,am=35843,sm=36196,rm=37492,om=37496,lm=37488,cm=37489,xf=37490,um=37491,fm=37808,dm=37809,hm=37810,pm=37811,mm=37812,gm=37813,vm=37814,xm=37815,_m=37816,Sm=37817,ym=37818,Mm=37819,bm=37820,Em=37821,Tm=36492,Am=36494,wm=36495,Cm=36283,Rm=36284,_f=36285,Nm=36286,gE=3200,Dm=0,vE=1,Ws="",bi="srgb",Sf="srgb-linear",yf="linear",$t="srgb",pp=7680,xE=519,_E=512,SE=513,yE=514,Z1=515,ME=516,bE=517,Q1=518,K1=519,J1=35044,N_="300 es",xa=2e3,lc=2001;function EE(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Mf(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function TE(){const o=Mf("canvas");return o.style.display="block",o}const D_={};function bf(...o){const e="THREE."+o.shift();console.log(e,...o)}function $1(o){const e=o[0];if(typeof e=="string"&&e.startsWith("TSL:")){const i=o[1];i&&i.isStackTrace?o[0]+=" "+i.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function bt(...o){o=$1(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.warn(i.getError(e)):console.warn(e,...o)}}function qt(...o){o=$1(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.error(i.getError(e)):console.error(e,...o)}}function mf(...o){const e=o.join(" ");e in D_||(D_[e]=!0,bt(...o))}function AE(o,e,i){return new Promise(function(s,l){function u(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(u,i);break;default:s()}}setTimeout(u,i)})}const wE={[qp]:qp,[Zp]:Jp,[Qp]:Qp,[ac]:Kp,[Yp]:Yp,[Jp]:Zp,[$p]:$p,[Kp]:ac};class Rr{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const u=l.indexOf(i);u!==-1&&l.splice(u,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let u=0,d=l.length;u<d;u++)l[u].call(this,e);e.target=null}}}const ei=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mp=Math.PI/180,Lm=180/Math.PI;function Nr(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(ei[o&255]+ei[o>>8&255]+ei[o>>16&255]+ei[o>>24&255]+"-"+ei[e&255]+ei[e>>8&255]+"-"+ei[e>>16&15|64]+ei[e>>24&255]+"-"+ei[i&63|128]+ei[i>>8&255]+"-"+ei[i>>16&255]+ei[i>>24&255]+ei[s&255]+ei[s>>8&255]+ei[s>>16&255]+ei[s>>24&255]).toLowerCase()}function Ft(o,e,i){return Math.max(e,Math.min(i,o))}function CE(o,e){return(o%e+e)%e}function gp(o,e,i){return(1-i)*o+i*e}function RE(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function Cf(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function eS(o,e){if(e.constructor===Float32Array)return o;const i=Cf(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/i,-1)}function tS(o,e){if(e.constructor===Float32Array)return o;const i=Cf(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*i)}const o0=class o0{constructor(e=0,i=0){this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Ft(this.x,e.x,i.x),this.y=Ft(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Ft(this.x,e,i),this.y=Ft(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ft(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Ft(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),u=this.x-e.x,d=this.y-e.y;return this.x=u*s-d*l+e.x,this.y=u*l+d*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};o0.prototype.isVector2=!0;let rt=o0;class Yo{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,u,d,h){let p=s[l+0],m=s[l+1],_=s[l+2],v=s[l+3],x=u[d+0],E=u[d+1],T=u[d+2],L=u[d+3];if(v!==L||p!==x||m!==E||_!==T){let b=p*x+m*E+_*T+v*L;b<0&&(x=-x,E=-E,T=-T,L=-L,b=-b);let M=1-h;if(b<.9995){const A=Math.acos(b),P=Math.sin(A);M=Math.sin(M*A)/P,h=Math.sin(h*A)/P,p=p*M+x*h,m=m*M+E*h,_=_*M+T*h,v=v*M+L*h}else{p=p*M+x*h,m=m*M+E*h,_=_*M+T*h,v=v*M+L*h;const A=1/Math.sqrt(p*p+m*m+_*_+v*v);p*=A,m*=A,_*=A,v*=A}}e[i]=p,e[i+1]=m,e[i+2]=_,e[i+3]=v}static multiplyQuaternionsFlat(e,i,s,l,u,d){const h=s[l],p=s[l+1],m=s[l+2],_=s[l+3],v=u[d],x=u[d+1],E=u[d+2],T=u[d+3];return e[i]=h*T+_*v+p*E-m*x,e[i+1]=p*T+_*x+m*v-h*E,e[i+2]=m*T+_*E+h*x-p*v,e[i+3]=_*T-h*v-p*x-m*E,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,u=e._z,d=e._order,h=Math.cos,p=Math.sin,m=h(s/2),_=h(l/2),v=h(u/2),x=p(s/2),E=p(l/2),T=p(u/2);switch(d){case"XYZ":this._x=x*_*v+m*E*T,this._y=m*E*v-x*_*T,this._z=m*_*T+x*E*v,this._w=m*_*v-x*E*T;break;case"YXZ":this._x=x*_*v+m*E*T,this._y=m*E*v-x*_*T,this._z=m*_*T-x*E*v,this._w=m*_*v+x*E*T;break;case"ZXY":this._x=x*_*v-m*E*T,this._y=m*E*v+x*_*T,this._z=m*_*T+x*E*v,this._w=m*_*v-x*E*T;break;case"ZYX":this._x=x*_*v-m*E*T,this._y=m*E*v+x*_*T,this._z=m*_*T-x*E*v,this._w=m*_*v+x*E*T;break;case"YZX":this._x=x*_*v+m*E*T,this._y=m*E*v+x*_*T,this._z=m*_*T-x*E*v,this._w=m*_*v-x*E*T;break;case"XZY":this._x=x*_*v-m*E*T,this._y=m*E*v-x*_*T,this._z=m*_*T+x*E*v,this._w=m*_*v+x*E*T;break;default:bt("Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],u=i[8],d=i[1],h=i[5],p=i[9],m=i[2],_=i[6],v=i[10],x=s+h+v;if(x>0){const E=.5/Math.sqrt(x+1);this._w=.25/E,this._x=(_-p)*E,this._y=(u-m)*E,this._z=(d-l)*E}else if(s>h&&s>v){const E=2*Math.sqrt(1+s-h-v);this._w=(_-p)/E,this._x=.25*E,this._y=(l+d)/E,this._z=(u+m)/E}else if(h>v){const E=2*Math.sqrt(1+h-s-v);this._w=(u-m)/E,this._x=(l+d)/E,this._y=.25*E,this._z=(p+_)/E}else{const E=2*Math.sqrt(1+v-s-h);this._w=(d-l)/E,this._x=(u+m)/E,this._y=(p+_)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ft(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,u=e._z,d=e._w,h=i._x,p=i._y,m=i._z,_=i._w;return this._x=s*_+d*h+l*m-u*p,this._y=l*_+d*p+u*h-s*m,this._z=u*_+d*m+s*p-l*h,this._w=d*_-s*h-l*p-u*m,this._onChangeCallback(),this}slerp(e,i){let s=e._x,l=e._y,u=e._z,d=e._w,h=this.dot(e);h<0&&(s=-s,l=-l,u=-u,d=-d,h=-h);let p=1-i;if(h<.9995){const m=Math.acos(h),_=Math.sin(m);p=Math.sin(p*m)/_,i=Math.sin(i*m)/_,this._x=this._x*p+s*i,this._y=this._y*p+l*i,this._z=this._z*p+u*i,this._w=this._w*p+d*i,this._onChangeCallback()}else this._x=this._x*p+s*i,this._y=this._y*p+l*i,this._z=this._z*p+u*i,this._w=this._w*p+d*i,this.normalize();return this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),u=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),u*Math.sin(i),u*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const l0=class l0{constructor(e=0,i=0,s=0){this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(L_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(L_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[3]*s+u[6]*l,this.y=u[1]*i+u[4]*s+u[7]*l,this.z=u[2]*i+u[5]*s+u[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,u=e.elements,d=1/(u[3]*i+u[7]*s+u[11]*l+u[15]);return this.x=(u[0]*i+u[4]*s+u[8]*l+u[12])*d,this.y=(u[1]*i+u[5]*s+u[9]*l+u[13])*d,this.z=(u[2]*i+u[6]*s+u[10]*l+u[14])*d,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,u=e.x,d=e.y,h=e.z,p=e.w,m=2*(d*l-h*s),_=2*(h*i-u*l),v=2*(u*s-d*i);return this.x=i+p*m+d*v-h*_,this.y=s+p*_+h*m-u*v,this.z=l+p*v+u*_-d*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[4]*s+u[8]*l,this.y=u[1]*i+u[5]*s+u[9]*l,this.z=u[2]*i+u[6]*s+u[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Ft(this.x,e.x,i.x),this.y=Ft(this.y,e.y,i.y),this.z=Ft(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Ft(this.x,e,i),this.y=Ft(this.y,e,i),this.z=Ft(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ft(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,u=e.z,d=i.x,h=i.y,p=i.z;return this.x=l*p-u*h,this.y=u*d-s*p,this.z=s*h-l*d,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return vp.copy(this).projectOnVector(e),this.sub(vp)}reflect(e){return this.sub(vp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Ft(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};l0.prototype.isVector3=!0;let se=l0;const vp=new se,L_=new Yo,c0=class c0{constructor(e,i,s,l,u,d,h,p,m){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,u,d,h,p,m)}set(e,i,s,l,u,d,h,p,m){const _=this.elements;return _[0]=e,_[1]=l,_[2]=h,_[3]=i,_[4]=u,_[5]=p,_[6]=s,_[7]=d,_[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,u=this.elements,d=s[0],h=s[3],p=s[6],m=s[1],_=s[4],v=s[7],x=s[2],E=s[5],T=s[8],L=l[0],b=l[3],M=l[6],A=l[1],P=l[4],w=l[7],z=l[2],R=l[5],y=l[8];return u[0]=d*L+h*A+p*z,u[3]=d*b+h*P+p*R,u[6]=d*M+h*w+p*y,u[1]=m*L+_*A+v*z,u[4]=m*b+_*P+v*R,u[7]=m*M+_*w+v*y,u[2]=x*L+E*A+T*z,u[5]=x*b+E*P+T*R,u[8]=x*M+E*w+T*y,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],d=e[4],h=e[5],p=e[6],m=e[7],_=e[8];return i*d*_-i*h*m-s*u*_+s*h*p+l*u*m-l*d*p}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],d=e[4],h=e[5],p=e[6],m=e[7],_=e[8],v=_*d-h*m,x=h*p-_*u,E=m*u-d*p,T=i*v+s*x+l*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const L=1/T;return e[0]=v*L,e[1]=(l*m-_*s)*L,e[2]=(h*s-l*d)*L,e[3]=x*L,e[4]=(_*i-l*p)*L,e[5]=(l*u-h*i)*L,e[6]=E*L,e[7]=(s*p-m*i)*L,e[8]=(d*i-s*u)*L,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,u,d,h){const p=Math.cos(u),m=Math.sin(u);return this.set(s*p,s*m,-s*(p*d+m*h)+d+e,-l*m,l*p,-l*(-m*d+p*h)+h+i,0,0,1),this}scale(e,i){return mf("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xp.makeScale(e,i)),this}rotate(e){return mf("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xp.makeRotation(-e)),this}translate(e,i){return mf("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xp.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}};c0.prototype.isMatrix3=!0;let Tt=c0;const xp=new Tt,U_=new Tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),O_=new Tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function NE(){const o={enabled:!0,workingColorSpace:Sf,spaces:{},convert:function(l,u,d){return this.enabled===!1||u===d||!u||!d||(this.spaces[u].transfer===$t&&(l.r=cs(l.r),l.g=cs(l.g),l.b=cs(l.b)),this.spaces[u].primaries!==this.spaces[d].primaries&&(l.applyMatrix3(this.spaces[u].toXYZ),l.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===$t&&(l.r=Ho(l.r),l.g=Ho(l.g),l.b=Ho(l.b))),l},workingToColorSpace:function(l,u){return this.convert(l,this.workingColorSpace,u)},colorSpaceToWorking:function(l,u){return this.convert(l,u,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===Ws?yf:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,u=this.workingColorSpace){return l.fromArray(this.spaces[u].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,u,d){return l.copy(this.spaces[d].fromXYZ).multiply(this.spaces[u].toXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[Sf]:{primaries:e,whitePoint:s,transfer:yf,toXYZ:U_,fromXYZ:O_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:bi},outputColorSpaceConfig:{drawingBufferColorSpace:bi}},[bi]:{primaries:e,whitePoint:s,transfer:$t,toXYZ:U_,fromXYZ:O_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:bi}}}),o}const Bt=NE();function cs(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Ho(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let xo;class DE{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{xo===void 0&&(xo=Mf("canvas")),xo.width=e.width,xo.height=e.height;const l=xo.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),s=xo}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Mf("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),u=l.data;for(let d=0;d<u.length;d++)u[d]=cs(u[d]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(cs(i[s]/255)*255):i[s]=cs(i[s]);return{data:i,width:e.width,height:e.height}}else return bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let LE=0;class Qm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:LE++}),this.uuid=Nr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?e.set(i.displayWidth,i.displayHeight,0):i!==null?e.set(i.width||0,i.height||0,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let u;if(Array.isArray(l)){u=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?u.push(_p(l[d].image)):u.push(_p(l[d]))}else u=_p(l);s.url=u}return i||(e.images[this.uuid]=s),s}}function _p(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?DE.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(bt("Texture: Unable to serialize Texture."),{})}let UE=0;const Sp=new se;class ni extends Rr{constructor(e=ni.DEFAULT_IMAGE,i=ni.DEFAULT_MAPPING,s=ci,l=ci,u=Ei,d=Ys,h=Oa,p=Fi,m=ni.DEFAULT_ANISOTROPY,_=Ws){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:UE++}),this.uuid=Nr(),this.name="",this.source=new Qm(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=u,this.minFilter=d,this.anisotropy=m,this.format=h,this.internalFormat=null,this.type=p,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sp).x}get height(){return this.source.getSize(Sp).y}get depth(){return this.source.getSize(Sp).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const s=e[i];if(s===void 0){bt(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){bt(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==k1)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rc:e.x=e.x-Math.floor(e.x);break;case ci:e.x=e.x<0?0:1;break;case em:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case rc:e.y=e.y-Math.floor(e.y);break;case ci:e.y=e.y<0?0:1;break;case em:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}ni.DEFAULT_IMAGE=null;ni.DEFAULT_MAPPING=k1;ni.DEFAULT_ANISOTROPY=1;const u0=class u0{constructor(e=0,i=0,s=0,l=1){this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,u=this.w,d=e.elements;return this.x=d[0]*i+d[4]*s+d[8]*l+d[12]*u,this.y=d[1]*i+d[5]*s+d[9]*l+d[13]*u,this.z=d[2]*i+d[6]*s+d[10]*l+d[14]*u,this.w=d[3]*i+d[7]*s+d[11]*l+d[15]*u,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,u;const p=e.elements,m=p[0],_=p[4],v=p[8],x=p[1],E=p[5],T=p[9],L=p[2],b=p[6],M=p[10];if(Math.abs(_-x)<.01&&Math.abs(v-L)<.01&&Math.abs(T-b)<.01){if(Math.abs(_+x)<.1&&Math.abs(v+L)<.1&&Math.abs(T+b)<.1&&Math.abs(m+E+M-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const P=(m+1)/2,w=(E+1)/2,z=(M+1)/2,R=(_+x)/4,y=(v+L)/4,C=(T+b)/4;return P>w&&P>z?P<.01?(s=0,l=.707106781,u=.707106781):(s=Math.sqrt(P),l=R/s,u=y/s):w>z?w<.01?(s=.707106781,l=0,u=.707106781):(l=Math.sqrt(w),s=R/l,u=C/l):z<.01?(s=.707106781,l=.707106781,u=0):(u=Math.sqrt(z),s=y/u,l=C/u),this.set(s,l,u,i),this}let A=Math.sqrt((b-T)*(b-T)+(v-L)*(v-L)+(x-_)*(x-_));return Math.abs(A)<.001&&(A=1),this.x=(b-T)/A,this.y=(v-L)/A,this.z=(x-_)/A,this.w=Math.acos((m+E+M-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Ft(this.x,e.x,i.x),this.y=Ft(this.y,e.y,i.y),this.z=Ft(this.z,e.z,i.z),this.w=Ft(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Ft(this.x,e,i),this.y=Ft(this.y,e,i),this.z=Ft(this.z,e,i),this.w=Ft(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ft(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};u0.prototype.isVector4=!0;let pn=u0;class OE extends Rr{constructor(e=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ei,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=s.depth,this.scissor=new pn(0,0,e,i),this.scissorTest=!1,this.viewport=new pn(0,0,e,i),this.textures=[];const l=s.count;for(let u=0;u<l;u++)this.textures[u]=new ni({width:e,height:i,depth:s.depth}),this.textures[u].isRenderTargetTexture=!0,this.textures[u].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(e={}){const i={minFilter:Ei,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,u=this.textures.length;l<u;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new Qm(l)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const i=e.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hi extends OE{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class nS extends ni{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class PE extends ni{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Af=class Af{constructor(e,i,s,l,u,d,h,p,m,_,v,x,E,T,L,b){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,u,d,h,p,m,_,v,x,E,T,L,b)}set(e,i,s,l,u,d,h,p,m,_,v,x,E,T,L,b){const M=this.elements;return M[0]=e,M[4]=i,M[8]=s,M[12]=l,M[1]=u,M[5]=d,M[9]=h,M[13]=p,M[2]=m,M[6]=_,M[10]=v,M[14]=x,M[3]=E,M[7]=T,M[11]=L,M[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Af().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return this.determinantAffine()===0?(e.set(1,0,0),i.set(0,1,0),s.set(0,0,1),this):(e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const i=this.elements,s=e.elements,l=1/_o.setFromMatrixColumn(e,0).length(),u=1/_o.setFromMatrixColumn(e,1).length(),d=1/_o.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*u,i[5]=s[5]*u,i[6]=s[6]*u,i[7]=0,i[8]=s[8]*d,i[9]=s[9]*d,i[10]=s[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,u=e.z,d=Math.cos(s),h=Math.sin(s),p=Math.cos(l),m=Math.sin(l),_=Math.cos(u),v=Math.sin(u);if(e.order==="XYZ"){const x=d*_,E=d*v,T=h*_,L=h*v;i[0]=p*_,i[4]=-p*v,i[8]=m,i[1]=E+T*m,i[5]=x-L*m,i[9]=-h*p,i[2]=L-x*m,i[6]=T+E*m,i[10]=d*p}else if(e.order==="YXZ"){const x=p*_,E=p*v,T=m*_,L=m*v;i[0]=x+L*h,i[4]=T*h-E,i[8]=d*m,i[1]=d*v,i[5]=d*_,i[9]=-h,i[2]=E*h-T,i[6]=L+x*h,i[10]=d*p}else if(e.order==="ZXY"){const x=p*_,E=p*v,T=m*_,L=m*v;i[0]=x-L*h,i[4]=-d*v,i[8]=T+E*h,i[1]=E+T*h,i[5]=d*_,i[9]=L-x*h,i[2]=-d*m,i[6]=h,i[10]=d*p}else if(e.order==="ZYX"){const x=d*_,E=d*v,T=h*_,L=h*v;i[0]=p*_,i[4]=T*m-E,i[8]=x*m+L,i[1]=p*v,i[5]=L*m+x,i[9]=E*m-T,i[2]=-m,i[6]=h*p,i[10]=d*p}else if(e.order==="YZX"){const x=d*p,E=d*m,T=h*p,L=h*m;i[0]=p*_,i[4]=L-x*v,i[8]=T*v+E,i[1]=v,i[5]=d*_,i[9]=-h*_,i[2]=-m*_,i[6]=E*v+T,i[10]=x-L*v}else if(e.order==="XZY"){const x=d*p,E=d*m,T=h*p,L=h*m;i[0]=p*_,i[4]=-v,i[8]=m*_,i[1]=x*v+L,i[5]=d*_,i[9]=E*v-T,i[2]=T*v-E,i[6]=h*_,i[10]=L*v+x}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zE,e,IE)}lookAt(e,i,s){const l=this.elements;return zi.subVectors(e,i),zi.lengthSq()===0&&(zi.z=1),zi.normalize(),Gs.crossVectors(s,zi),Gs.lengthSq()===0&&(Math.abs(s.z)===1?zi.x+=1e-4:zi.z+=1e-4,zi.normalize(),Gs.crossVectors(s,zi)),Gs.normalize(),Ou.crossVectors(zi,Gs),l[0]=Gs.x,l[4]=Ou.x,l[8]=zi.x,l[1]=Gs.y,l[5]=Ou.y,l[9]=zi.y,l[2]=Gs.z,l[6]=Ou.z,l[10]=zi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,u=this.elements,d=s[0],h=s[4],p=s[8],m=s[12],_=s[1],v=s[5],x=s[9],E=s[13],T=s[2],L=s[6],b=s[10],M=s[14],A=s[3],P=s[7],w=s[11],z=s[15],R=l[0],y=l[4],C=l[8],B=l[12],I=l[1],V=l[5],H=l[9],k=l[13],j=l[2],Q=l[6],W=l[10],q=l[14],ne=l[3],Z=l[7],le=l[11],be=l[15];return u[0]=d*R+h*I+p*j+m*ne,u[4]=d*y+h*V+p*Q+m*Z,u[8]=d*C+h*H+p*W+m*le,u[12]=d*B+h*k+p*q+m*be,u[1]=_*R+v*I+x*j+E*ne,u[5]=_*y+v*V+x*Q+E*Z,u[9]=_*C+v*H+x*W+E*le,u[13]=_*B+v*k+x*q+E*be,u[2]=T*R+L*I+b*j+M*ne,u[6]=T*y+L*V+b*Q+M*Z,u[10]=T*C+L*H+b*W+M*le,u[14]=T*B+L*k+b*q+M*be,u[3]=A*R+P*I+w*j+z*ne,u[7]=A*y+P*V+w*Q+z*Z,u[11]=A*C+P*H+w*W+z*le,u[15]=A*B+P*k+w*q+z*be,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],u=e[12],d=e[1],h=e[5],p=e[9],m=e[13],_=e[2],v=e[6],x=e[10],E=e[14],T=e[3],L=e[7],b=e[11],M=e[15],A=p*E-m*x,P=h*E-m*v,w=h*x-p*v,z=d*E-m*_,R=d*x-p*_,y=d*v-h*_;return i*(L*A-b*P+M*w)-s*(T*A-b*z+M*R)+l*(T*P-L*z+M*y)-u*(T*w-L*R+b*y)}determinantAffine(){const e=this.elements,i=e[0],s=e[4],l=e[8],u=e[1],d=e[5],h=e[9],p=e[2],m=e[6],_=e[10];return i*(d*_-h*m)-s*(u*_-h*p)+l*(u*m-d*p)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],d=e[4],h=e[5],p=e[6],m=e[7],_=e[8],v=e[9],x=e[10],E=e[11],T=e[12],L=e[13],b=e[14],M=e[15],A=i*h-s*d,P=i*p-l*d,w=i*m-u*d,z=s*p-l*h,R=s*m-u*h,y=l*m-u*p,C=_*L-v*T,B=_*b-x*T,I=_*M-E*T,V=v*b-x*L,H=v*M-E*L,k=x*M-E*b,j=A*k-P*H+w*V+z*I-R*B+y*C;if(j===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const Q=1/j;return e[0]=(h*k-p*H+m*V)*Q,e[1]=(l*H-s*k-u*V)*Q,e[2]=(L*y-b*R+M*z)*Q,e[3]=(x*R-v*y-E*z)*Q,e[4]=(p*I-d*k-m*B)*Q,e[5]=(i*k-l*I+u*B)*Q,e[6]=(b*w-T*y-M*P)*Q,e[7]=(_*y-x*w+E*P)*Q,e[8]=(d*H-h*I+m*C)*Q,e[9]=(s*I-i*H-u*C)*Q,e[10]=(T*R-L*w+M*A)*Q,e[11]=(v*w-_*R-E*A)*Q,e[12]=(h*B-d*V-p*C)*Q,e[13]=(i*V-s*B+l*C)*Q,e[14]=(L*P-T*z-b*A)*Q,e[15]=(_*z-v*P+x*A)*Q,this}scale(e){const i=this.elements,s=e.x,l=e.y,u=e.z;return i[0]*=s,i[4]*=l,i[8]*=u,i[1]*=s,i[5]*=l,i[9]*=u,i[2]*=s,i[6]*=l,i[10]*=u,i[3]*=s,i[7]*=l,i[11]*=u,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),u=1-s,d=e.x,h=e.y,p=e.z,m=u*d,_=u*h;return this.set(m*d+s,m*h-l*p,m*p+l*h,0,m*h+l*p,_*h+s,_*p-l*d,0,m*p-l*h,_*p+l*d,u*p*p+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,u,d){return this.set(1,s,u,0,e,1,d,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,u=i._x,d=i._y,h=i._z,p=i._w,m=u+u,_=d+d,v=h+h,x=u*m,E=u*_,T=u*v,L=d*_,b=d*v,M=h*v,A=p*m,P=p*_,w=p*v,z=s.x,R=s.y,y=s.z;return l[0]=(1-(L+M))*z,l[1]=(E+w)*z,l[2]=(T-P)*z,l[3]=0,l[4]=(E-w)*R,l[5]=(1-(x+M))*R,l[6]=(b+A)*R,l[7]=0,l[8]=(T+P)*y,l[9]=(b-A)*y,l[10]=(1-(x+L))*y,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;e.x=l[12],e.y=l[13],e.z=l[14];const u=this.determinantAffine();if(u===0)return s.set(1,1,1),i.identity(),this;let d=_o.set(l[0],l[1],l[2]).length();const h=_o.set(l[4],l[5],l[6]).length(),p=_o.set(l[8],l[9],l[10]).length();u<0&&(d=-d),pa.copy(this);const m=1/d,_=1/h,v=1/p;return pa.elements[0]*=m,pa.elements[1]*=m,pa.elements[2]*=m,pa.elements[4]*=_,pa.elements[5]*=_,pa.elements[6]*=_,pa.elements[8]*=v,pa.elements[9]*=v,pa.elements[10]*=v,i.setFromRotationMatrix(pa),s.x=d,s.y=h,s.z=p,this}makePerspective(e,i,s,l,u,d,h=xa,p=!1){const m=this.elements,_=2*u/(i-e),v=2*u/(s-l),x=(i+e)/(i-e),E=(s+l)/(s-l);let T,L;if(p)T=u/(d-u),L=d*u/(d-u);else if(h===xa)T=-(d+u)/(d-u),L=-2*d*u/(d-u);else if(h===lc)T=-d/(d-u),L=-d*u/(d-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return m[0]=_,m[4]=0,m[8]=x,m[12]=0,m[1]=0,m[5]=v,m[9]=E,m[13]=0,m[2]=0,m[6]=0,m[10]=T,m[14]=L,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,i,s,l,u,d,h=xa,p=!1){const m=this.elements,_=2/(i-e),v=2/(s-l),x=-(i+e)/(i-e),E=-(s+l)/(s-l);let T,L;if(p)T=1/(d-u),L=d/(d-u);else if(h===xa)T=-2/(d-u),L=-(d+u)/(d-u);else if(h===lc)T=-1/(d-u),L=-u/(d-u);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return m[0]=_,m[4]=0,m[8]=0,m[12]=x,m[1]=0,m[5]=v,m[9]=0,m[13]=E,m[2]=0,m[6]=0,m[10]=T,m[14]=L,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}};Af.prototype.isMatrix4=!0;let rn=Af;const _o=new se,pa=new rn,zE=new se(0,0,0),IE=new se(1,1,1),Gs=new se,Ou=new se,zi=new se,P_=new rn,z_=new Yo;class Js{constructor(e=0,i=0,s=0,l=Js.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,u=l[0],d=l[4],h=l[8],p=l[1],m=l[5],_=l[9],v=l[2],x=l[6],E=l[10];switch(i){case"XYZ":this._y=Math.asin(Ft(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-_,E),this._z=Math.atan2(-d,u)):(this._x=Math.atan2(x,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Ft(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(h,E),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-v,u),this._z=0);break;case"ZXY":this._x=Math.asin(Ft(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-v,E),this._z=Math.atan2(-d,m)):(this._y=0,this._z=Math.atan2(p,u));break;case"ZYX":this._y=Math.asin(-Ft(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(x,E),this._z=Math.atan2(p,u)):(this._x=0,this._z=Math.atan2(-d,m));break;case"YZX":this._z=Math.asin(Ft(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-_,m),this._y=Math.atan2(-v,u)):(this._x=0,this._y=Math.atan2(h,E));break;case"XZY":this._z=Math.asin(-Ft(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(x,m),this._y=Math.atan2(h,u)):(this._x=Math.atan2(-_,E),this._y=0);break;default:bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return P_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(P_,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return z_.setFromEuler(this),this.setFromQuaternion(z_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Js.DEFAULT_ORDER="XYZ";class iS{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let BE=0;const I_=new se,So=new Yo,ts=new rn,Pu=new se,jl=new se,FE=new se,HE=new Yo,B_=new se(1,0,0),F_=new se(0,1,0),H_=new se(0,0,1),G_={type:"added"},GE={type:"removed"},yo={type:"childadded",child:null},yp={type:"childremoved",child:null};class On extends Rr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:BE++}),this.uuid=Nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=On.DEFAULT_UP.clone();const e=new se,i=new Js,s=new Yo,l=new se(1,1,1);function u(){s.setFromEuler(i,!1)}function d(){i.setFromQuaternion(s,void 0,!1)}i._onChange(u),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new rn},normalMatrix:{value:new Tt}}),this.matrix=new rn,this.matrixWorld=new rn,this.matrixAutoUpdate=On.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=On.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new iS,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return So.setFromAxisAngle(e,i),this.quaternion.multiply(So),this}rotateOnWorldAxis(e,i){return So.setFromAxisAngle(e,i),this.quaternion.premultiply(So),this}rotateX(e){return this.rotateOnAxis(B_,e)}rotateY(e){return this.rotateOnAxis(F_,e)}rotateZ(e){return this.rotateOnAxis(H_,e)}translateOnAxis(e,i){return I_.copy(e).applyQuaternion(this.quaternion),this.position.add(I_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(B_,e)}translateY(e){return this.translateOnAxis(F_,e)}translateZ(e){return this.translateOnAxis(H_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ts.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?Pu.copy(e):Pu.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),jl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ts.lookAt(jl,Pu,this.up):ts.lookAt(Pu,jl,this.up),this.quaternion.setFromRotationMatrix(ts),l&&(ts.extractRotation(l.matrixWorld),So.setFromRotationMatrix(ts),this.quaternion.premultiply(So.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(qt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(G_),yo.child=e,this.dispatchEvent(yo),yo.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(GE),yp.child=e,this.dispatchEvent(yp),yp.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ts.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ts.multiply(e.parent.matrixWorld)),e.applyMatrix4(ts),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(G_),yo.child=e,this.dispatchEvent(yo),yo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const d=this.children[s].getObjectByProperty(e,i);if(d!==void 0)return d}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let u=0,d=l.length;u<d;u++)l[u].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jl,e,FE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jl,HE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const i=e.x,s=e.y,l=e.z,u=this.matrix.elements;u[12]+=i-u[0]*i-u[4]*s-u[8]*l,u[13]+=s-u[1]*i-u[5]*s-u[9]*l,u[14]+=l-u[2]*i-u[6]*s-u[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i,s=!1){const l=this.parent;if(e===!0&&l!==null&&l.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),i===!0){const u=this.children;for(let d=0,h=u.length;d<h;d++)u[d].updateWorldMatrix(!1,!0,s)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,l.name=this.name,l.castShadow=this.castShadow,l.receiveShadow=this.receiveShadow,l.visible=this.visible,l.frustumCulled=this.frustumCulled,l.renderOrder=this.renderOrder,l.static=this.static,l.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(h=>({...h})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function u(h,p){return h[p.uuid]===void 0&&(h[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=u(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const p=h.shapes;if(Array.isArray(p))for(let m=0,_=p.length;m<_;m++){const v=p[m];u(e.shapes,v)}else u(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let p=0,m=this.material.length;p<m;p++)h.push(u(e.materials,this.material[p]));l.material=h}else l.material=u(e.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const p=this.animations[h];l.animations.push(u(e.animations,p))}}if(i){const h=d(e.geometries),p=d(e.materials),m=d(e.textures),_=d(e.images),v=d(e.shapes),x=d(e.skeletons),E=d(e.animations),T=d(e.nodes);h.length>0&&(s.geometries=h),p.length>0&&(s.materials=p),m.length>0&&(s.textures=m),_.length>0&&(s.images=_),v.length>0&&(s.shapes=v),x.length>0&&(s.skeletons=x),E.length>0&&(s.animations=E),T.length>0&&(s.nodes=T)}return s.object=l,s;function d(h){const p=[];for(const m in h){const _=h[m];delete _.metadata,p.push(_)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}On.DEFAULT_UP=new se(0,1,0);On.DEFAULT_MATRIX_AUTO_UPDATE=!0;On.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ti extends On{constructor(){super(),this.isGroup=!0,this.type="Group"}}const kE={type:"move"};class Mp{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new se,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new se),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new se,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new se,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,u=null,d=null;const h=this._targetRay,p=this._grip,m=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(m&&e.hand){d=!0;for(const L of e.hand.values()){const b=i.getJointPose(L,s),M=this._getHandJoint(m,L);b!==null&&(M.matrix.fromArray(b.transform.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale),M.matrixWorldNeedsUpdate=!0,M.jointRadius=b.radius),M.visible=b!==null}const _=m.joints["index-finger-tip"],v=m.joints["thumb-tip"],x=_.position.distanceTo(v.position),E=.02,T=.005;m.inputState.pinching&&x>E+T?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&x<=E-T&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(u=i.getPose(e.gripSpace,s),u!==null&&(p.matrix.fromArray(u.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,u.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(u.linearVelocity)):p.hasLinearVelocity=!1,u.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(u.angularVelocity)):p.hasAngularVelocity=!1,p.eventsEnabled&&p.dispatchEvent({type:"gripUpdated",data:e,target:this})));h!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&u!==null&&(l=u),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(kE)))}return h!==null&&(h.visible=l!==null),p!==null&&(p.visible=u!==null),m!==null&&(m.visible=d!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new Ti;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}const aS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ks={h:0,s:0,l:0},zu={h:0,s:0,l:0};function bp(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Et{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=bi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Bt.colorSpaceToWorking(this,i),this}setRGB(e,i,s,l=Bt.workingColorSpace){return this.r=e,this.g=i,this.b=s,Bt.colorSpaceToWorking(this,l),this}setHSL(e,i,s,l=Bt.workingColorSpace){if(e=CE(e,1),i=Ft(i,0,1),s=Ft(s,0,1),i===0)this.r=this.g=this.b=s;else{const u=s<=.5?s*(1+i):s+i-s*i,d=2*s-u;this.r=bp(d,u,e+1/3),this.g=bp(d,u,e),this.b=bp(d,u,e-1/3)}return Bt.colorSpaceToWorking(this,l),this}setStyle(e,i=bi){function s(u){u!==void 0&&parseFloat(u)<1&&bt("Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let u;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,i);if(u=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(u[4]),this.setRGB(Math.min(100,parseFloat(u[1]))/100,Math.min(100,parseFloat(u[2]))/100,Math.min(100,parseFloat(u[3]))/100,i);break;case"hsl":case"hsla":if(u=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,i);break;default:bt("Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const u=l[1],d=u.length;if(d===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(u,16),i);bt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=bi){const s=aS[e.toLowerCase()];return s!==void 0?this.setHex(s,i):bt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}copyLinearToSRGB(e){return this.r=Ho(e.r),this.g=Ho(e.g),this.b=Ho(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bi){return Bt.workingToColorSpace(ti.copy(this),e),Math.round(Ft(ti.r*255,0,255))*65536+Math.round(Ft(ti.g*255,0,255))*256+Math.round(Ft(ti.b*255,0,255))}getHexString(e=bi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Bt.workingColorSpace){Bt.workingToColorSpace(ti.copy(this),i);const s=ti.r,l=ti.g,u=ti.b,d=Math.max(s,l,u),h=Math.min(s,l,u);let p,m;const _=(h+d)/2;if(h===d)p=0,m=0;else{const v=d-h;switch(m=_<=.5?v/(d+h):v/(2-d-h),d){case s:p=(l-u)/v+(l<u?6:0);break;case l:p=(u-s)/v+2;break;case u:p=(s-l)/v+4;break}p/=6}return e.h=p,e.s=m,e.l=_,e}getRGB(e,i=Bt.workingColorSpace){return Bt.workingToColorSpace(ti.copy(this),i),e.r=ti.r,e.g=ti.g,e.b=ti.b,e}getStyle(e=bi){Bt.workingToColorSpace(ti.copy(this),e);const i=ti.r,s=ti.g,l=ti.b;return e!==bi?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(ks),this.setHSL(ks.h+e,ks.s+i,ks.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(ks),e.getHSL(zu);const s=gp(ks.h,zu.h,i),l=gp(ks.s,zu.s,i),u=gp(ks.l,zu.l,i);return this.setHSL(s,l,u),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,u=e.elements;return this.r=u[0]*i+u[3]*s+u[6]*l,this.g=u[1]*i+u[4]*s+u[7]*l,this.b=u[2]*i+u[5]*s+u[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ti=new Et;Et.NAMES=aS;class Km{constructor(e,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new Et(e),this.density=i}clone(){return new Km(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class VE extends On{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Js,this.environmentIntensity=1,this.environmentRotation=new Js,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}}const ma=new se,ns=new se,Ep=new se,is=new se,Mo=new se,bo=new se,k_=new se,Tp=new se,Ap=new se,wp=new se,Cp=new pn,Rp=new pn,Np=new pn;class aa{constructor(e=new se,i=new se,s=new se){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),ma.subVectors(e,i),l.cross(ma);const u=l.lengthSq();return u>0?l.multiplyScalar(1/Math.sqrt(u)):l.set(0,0,0)}static getBarycoord(e,i,s,l,u){ma.subVectors(l,i),ns.subVectors(s,i),Ep.subVectors(e,i);const d=ma.dot(ma),h=ma.dot(ns),p=ma.dot(Ep),m=ns.dot(ns),_=ns.dot(Ep),v=d*m-h*h;if(v===0)return u.set(0,0,0),null;const x=1/v,E=(m*p-h*_)*x,T=(d*_-h*p)*x;return u.set(1-E-T,T,E)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,is)===null?!1:is.x>=0&&is.y>=0&&is.x+is.y<=1}static getInterpolation(e,i,s,l,u,d,h,p){return this.getBarycoord(e,i,s,l,is)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(u,is.x),p.addScaledVector(d,is.y),p.addScaledVector(h,is.z),p)}static getInterpolatedAttribute(e,i,s,l,u,d){return Cp.setScalar(0),Rp.setScalar(0),Np.setScalar(0),Cp.fromBufferAttribute(e,i),Rp.fromBufferAttribute(e,s),Np.fromBufferAttribute(e,l),d.setScalar(0),d.addScaledVector(Cp,u.x),d.addScaledVector(Rp,u.y),d.addScaledVector(Np,u.z),d}static isFrontFacing(e,i,s,l){return ma.subVectors(s,i),ns.subVectors(e,i),ma.cross(ns).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ma.subVectors(this.c,this.b),ns.subVectors(this.a,this.b),ma.cross(ns).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return aa.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return aa.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,u){return aa.getInterpolation(e,this.a,this.b,this.c,i,s,l,u)}containsPoint(e){return aa.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return aa.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,u=this.c;let d,h;Mo.subVectors(l,s),bo.subVectors(u,s),Tp.subVectors(e,s);const p=Mo.dot(Tp),m=bo.dot(Tp);if(p<=0&&m<=0)return i.copy(s);Ap.subVectors(e,l);const _=Mo.dot(Ap),v=bo.dot(Ap);if(_>=0&&v<=_)return i.copy(l);const x=p*v-_*m;if(x<=0&&p>=0&&_<=0&&p-_>0)return d=p/(p-_),i.copy(s).addScaledVector(Mo,d);wp.subVectors(e,u);const E=Mo.dot(wp),T=bo.dot(wp);if(T>=0&&E<=T)return i.copy(u);const L=E*m-p*T;if(L<=0&&m>=0&&T<=0)return h=m/(m-T),i.copy(s).addScaledVector(bo,h);const b=_*T-E*v;if(b<=0&&v-_>=0&&E-T>=0)return k_.subVectors(u,l),h=(v-_)/(v-_+(E-T)),i.copy(l).addScaledVector(k_,h);const M=1/(b+L+x);return d=L*M,h=x*M,i.copy(s).addScaledVector(Mo,d).addScaledVector(bo,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Dr{constructor(e=new se(1/0,1/0,1/0),i=new se(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(ga.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(ga.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=ga.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const u=s.getAttribute("position");if(i===!0&&u!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let d=0,h=u.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,ga):ga.fromBufferAttribute(u,d),ga.applyMatrix4(e.matrixWorld),this.expandByPoint(ga);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Iu.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Iu.copy(s.boundingBox)),Iu.applyMatrix4(e.matrixWorld),this.union(Iu)}const l=e.children;for(let u=0,d=l.length;u<d;u++)this.expandByObject(l[u],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ga),ga.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xl),Bu.subVectors(this.max,Xl),Eo.subVectors(e.a,Xl),To.subVectors(e.b,Xl),Ao.subVectors(e.c,Xl),Vs.subVectors(To,Eo),js.subVectors(Ao,To),Sr.subVectors(Eo,Ao);let i=[0,-Vs.z,Vs.y,0,-js.z,js.y,0,-Sr.z,Sr.y,Vs.z,0,-Vs.x,js.z,0,-js.x,Sr.z,0,-Sr.x,-Vs.y,Vs.x,0,-js.y,js.x,0,-Sr.y,Sr.x,0];return!Dp(i,Eo,To,Ao,Bu)||(i=[1,0,0,0,1,0,0,0,1],!Dp(i,Eo,To,Ao,Bu))?!1:(Fu.crossVectors(Vs,js),i=[Fu.x,Fu.y,Fu.z],Dp(i,Eo,To,Ao,Bu))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ga).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ga).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(as[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),as[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),as[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),as[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),as[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),as[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),as[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),as[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(as),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const as=[new se,new se,new se,new se,new se,new se,new se,new se],ga=new se,Iu=new Dr,Eo=new se,To=new se,Ao=new se,Vs=new se,js=new se,Sr=new se,Xl=new se,Bu=new se,Fu=new se,yr=new se;function Dp(o,e,i,s,l){for(let u=0,d=o.length-3;u<=d;u+=3){yr.fromArray(o,u);const h=l.x*Math.abs(yr.x)+l.y*Math.abs(yr.y)+l.z*Math.abs(yr.z),p=e.dot(yr),m=i.dot(yr),_=s.dot(yr);if(Math.max(-Math.max(p,m,_),Math.min(p,m,_))>h)return!1}return!0}const Ln=new se,Hu=new rt;let jE=0;class us extends Rr{constructor(e,i,s=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jE++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=J1,this.updateRanges=[],this.gpuType=va,this.version=0,this._normalizationScale=e!==void 0?Cf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,u=this.itemSize;l<u;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)Hu.fromBufferAttribute(this,i),Hu.applyMatrix3(e),this.setXY(i,Hu.x,Hu.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)Ln.fromBufferAttribute(this,i),Ln.applyMatrix3(e),this.setXYZ(i,Ln.x,Ln.y,Ln.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)Ln.fromBufferAttribute(this,i),Ln.applyMatrix4(e),this.setXYZ(i,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)Ln.fromBufferAttribute(this,i),Ln.applyNormalMatrix(e),this.setXYZ(i,Ln.x,Ln.y,Ln.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)Ln.fromBufferAttribute(this,i),Ln.transformDirection(e),this.setXYZ(i,Ln.x,Ln.y,Ln.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=this._denormalize(s)),s}setComponent(e,i,s){return this.normalized&&(s=this._normalize(s)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,u){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l),u=this._normalize(u)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=u,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const i=this._normalizationScale;return i!==void 0?Math.max(e/i,-1):eS(e,this.array)}_normalize(e){const i=this._normalizationScale;return i!==void 0?Math.round(e*i):tS(e,this.array)}}class sS extends us{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class rS extends us{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class on extends us{constructor(e,i,s){super(new Float32Array(e),i,s)}}const XE=new Dr,Wl=new se,Lp=new se;class dc{constructor(e=new se,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):XE.setFromPoints(e).getCenter(s);let l=0;for(let u=0,d=e.length;u<d;u++)l=Math.max(l,s.distanceToSquared(e[u]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wl.subVectors(e,this.center);const i=Wl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Wl,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wl.copy(e.center).add(Lp)),this.expandByPoint(Wl.copy(e.center).sub(Lp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let WE=0;const ta=new rn,Up=new On,wo=new se,Ii=new Dr,ql=new Dr,kn=new se;class pi extends Rr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:WE++}),this.uuid=Nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(EE(e)?rS:sS)(e,1):this.index=e,this}setIndirect(e,i=0){return this.indirect=e,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const u=new Tt().getNormalMatrix(e);s.applyNormalMatrix(u),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ta.makeRotationFromQuaternion(e),this.applyMatrix4(ta),this}rotateX(e){return ta.makeRotationX(e),this.applyMatrix4(ta),this}rotateY(e){return ta.makeRotationY(e),this.applyMatrix4(ta),this}rotateZ(e){return ta.makeRotationZ(e),this.applyMatrix4(ta),this}translate(e,i,s){return ta.makeTranslation(e,i,s),this.applyMatrix4(ta),this}scale(e,i,s){return ta.makeScale(e,i,s),this.applyMatrix4(ta),this}lookAt(e){return Up.lookAt(e),Up.updateMatrix(),this.applyMatrix4(Up.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wo).negate(),this.translate(wo.x,wo.y,wo.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,u=e.length;l<u;l++){const d=e[l];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new on(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const u=e[l];i.setXYZ(l,u.x,u.y,u.z||0)}e.length>i.count&&bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dr);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new se(-1/0,-1/0,-1/0),new se(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const u=i[s];Ii.setFromBufferAttribute(u),this.morphTargetsRelative?(kn.addVectors(this.boundingBox.min,Ii.min),this.boundingBox.expandByPoint(kn),kn.addVectors(this.boundingBox.max,Ii.max),this.boundingBox.expandByPoint(kn)):(this.boundingBox.expandByPoint(Ii.min),this.boundingBox.expandByPoint(Ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dc);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new se,1/0);return}if(e){const s=this.boundingSphere.center;if(Ii.setFromBufferAttribute(e),i)for(let u=0,d=i.length;u<d;u++){const h=i[u];ql.setFromBufferAttribute(h),this.morphTargetsRelative?(kn.addVectors(Ii.min,ql.min),Ii.expandByPoint(kn),kn.addVectors(Ii.max,ql.max),Ii.expandByPoint(kn)):(Ii.expandByPoint(ql.min),Ii.expandByPoint(ql.max))}Ii.getCenter(s);let l=0;for(let u=0,d=e.count;u<d;u++)kn.fromBufferAttribute(e,u),l=Math.max(l,s.distanceToSquared(kn));if(i)for(let u=0,d=i.length;u<d;u++){const h=i[u],p=this.morphTargetsRelative;for(let m=0,_=h.count;m<_;m++)kn.fromBufferAttribute(h,m),p&&(wo.fromBufferAttribute(e,m),kn.add(wo)),l=Math.max(l,s.distanceToSquared(kn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,u=i.uv;let d=this.getAttribute("tangent");(d===void 0||d.count!==s.count)&&(d=new us(new Float32Array(4*s.count),4),this.setAttribute("tangent",d));const h=[],p=[],m=new Uint8Array(s.count);for(let B=0;B<s.count;B++)h[B]=new se,p[B]=new se;const _=new se,v=new se,x=new se,E=new rt,T=new rt,L=new rt,b=new se,M=new se;function A(B,I,V){m[B]=m[I]=m[V]=1,_.fromBufferAttribute(s,B),v.fromBufferAttribute(s,I),x.fromBufferAttribute(s,V),E.fromBufferAttribute(u,B),T.fromBufferAttribute(u,I),L.fromBufferAttribute(u,V),v.sub(_),x.sub(_),T.sub(E),L.sub(E);const H=1/(T.x*L.y-L.x*T.y);isFinite(H)&&(b.copy(v).multiplyScalar(L.y).addScaledVector(x,-T.y).multiplyScalar(H),M.copy(x).multiplyScalar(T.x).addScaledVector(v,-L.x).multiplyScalar(H),h[B].add(b),h[I].add(b),h[V].add(b),p[B].add(M),p[I].add(M),p[V].add(M))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let B=0,I=P.length;B<I;++B){const V=P[B],H=V.start,k=V.count;for(let j=H,Q=H+k;j<Q;j+=3)A(e.getX(j+0),e.getX(j+1),e.getX(j+2))}const w=new se,z=new se,R=new se,y=new se;function C(B){R.fromBufferAttribute(l,B),y.copy(R);const I=h[B];w.copy(I),w.sub(R.multiplyScalar(R.dot(I))).normalize(),z.crossVectors(y,I);const H=z.dot(p[B])<0?-1:1;d.setXYZW(B,w.x,w.y,w.z,H)}for(let B=0,I=s.count;B<I;++B)m[B]&&C(B);this._transformed=!0}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==i.count)s=new us(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let x=0,E=s.count;x<E;x++)s.setXYZ(x,0,0,0);const l=new se,u=new se,d=new se,h=new se,p=new se,m=new se,_=new se,v=new se;if(e)for(let x=0,E=e.count;x<E;x+=3){const T=e.getX(x+0),L=e.getX(x+1),b=e.getX(x+2);l.fromBufferAttribute(i,T),u.fromBufferAttribute(i,L),d.fromBufferAttribute(i,b),_.subVectors(d,u),v.subVectors(l,u),_.cross(v),h.fromBufferAttribute(s,T),p.fromBufferAttribute(s,L),m.fromBufferAttribute(s,b),h.add(_),p.add(_),m.add(_),s.setXYZ(T,h.x,h.y,h.z),s.setXYZ(L,p.x,p.y,p.z),s.setXYZ(b,m.x,m.y,m.z)}else for(let x=0,E=i.count;x<E;x+=3)l.fromBufferAttribute(i,x+0),u.fromBufferAttribute(i,x+1),d.fromBufferAttribute(i,x+2),_.subVectors(d,u),v.subVectors(l,u),_.cross(v),s.setXYZ(x+0,_.x,_.y,_.z),s.setXYZ(x+1,_.x,_.y,_.z),s.setXYZ(x+2,_.x,_.y,_.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)kn.fromBufferAttribute(e,i),kn.normalize(),e.setXYZ(i,kn.x,kn.y,kn.z)}toNonIndexed(){function e(h,p){const m=h.array,_=h.itemSize,v=h.normalized,x=new m.constructor(p.length*_);let E=0,T=0;for(let L=0,b=p.length;L<b;L++){h.isInterleavedBufferAttribute?E=p[L]*h.data.stride+h.offset:E=p[L]*_;for(let M=0;M<_;M++)x[T++]=m[E++]}return new us(x,_,v)}if(this.index===null)return bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new pi,s=this.index.array,l=this.attributes;for(const h in l){const p=l[h],m=e(p,s);i.setAttribute(h,m)}const u=this.morphAttributes;for(const h in u){const p=[],m=u[h];for(let _=0,v=m.length;_<v;_++){const x=m[_],E=e(x,s);p.push(E)}i.morphAttributes[h]=p}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,p=d.length;h<p;h++){const m=d[h];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(e[m]=p[m]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const m=s[p];e.data.attributes[p]=m.toJSON(e.data)}const l={};let u=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],_=[];for(let v=0,x=m.length;v<x;v++){const E=m[v];_.push(E.toJSON(e.data))}_.length>0&&(l[p]=_,u=!0)}u&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const l=e.attributes;for(const m in l){const _=l[m];this.setAttribute(m,_.clone(i))}const u=e.morphAttributes;for(const m in u){const _=[],v=u[m];for(let x=0,E=v.length;x<E;x++)_.push(v[x].clone(i));this.morphAttributes[m]=_}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let m=0,_=d.length;m<_;m++){const v=d[m];this.addGroup(v.start,v.count,v.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qE{constructor(e,i){this.isInterleavedBuffer=!0,this.array=e,this.stride=i,this.count=e!==void 0?e.length/i:0,this.usage=J1,this.updateRanges=[],this.version=0,this.uuid=Nr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,i,s){e*=this.stride,s*=i.stride;for(let l=0,u=this.stride;l<u;l++)this.array[e+l]=i.array[s+l];return this}set(e,i=0){return this.array.set(e,i),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const i=V_(this.array);e.arrayBuffers[i]===void 0&&(e.arrayBuffers[i]=this.array.slice(0).buffer);const s=new this.array.constructor(e.arrayBuffers[i]),l=new this.constructor(s,this.stride);return l.setUsage(this.usage),l}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const i=V_(this.array);e.arrayBuffers[i]===void 0&&(e.arrayBuffers[i]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const s={uuid:this.uuid,buffer:i,type:this.array.constructor.name,stride:this.stride};return s.usage=this.usage,s}}function V_(o){return o.buffer._uuid===void 0&&(o.buffer._uuid=Nr()),o.byteOffset===0&&o.byteLength===o.buffer.byteLength?o.buffer._uuid:o.buffer._uuid+":"+o.byteOffset+":"+o.byteLength}const oi=new se;class Ef{constructor(e,i,s,l=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=i,this.offset=s,this.normalized=l,this._normalizationScale=e!==void 0?Cf(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let i=0,s=this.data.count;i<s;i++)oi.fromBufferAttribute(this,i),oi.applyMatrix4(e),this.setXYZ(i,oi.x,oi.y,oi.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)oi.fromBufferAttribute(this,i),oi.applyNormalMatrix(e),this.setXYZ(i,oi.x,oi.y,oi.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)oi.fromBufferAttribute(this,i),oi.transformDirection(e),this.setXYZ(i,oi.x,oi.y,oi.z);return this}getComponent(e,i){let s=this.array[e*this.data.stride+this.offset+i];return this.normalized&&(s=this._denormalize(s)),s}setComponent(e,i,s){return this.normalized&&(s=this._normalize(s)),this.data.array[e*this.data.stride+this.offset+i]=s,this}setX(e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset]=i,this}setY(e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+1]=i,this}setZ(e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+2]=i,this}setW(e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+3]=i,this}getX(e){let i=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(i=this._denormalize(i)),i}getY(e){let i=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(i=this._denormalize(i)),i}getZ(e){let i=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(i=this._denormalize(i)),i}getW(e){let i=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(i=this._denormalize(i)),i}setXY(e,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=i,this.data.array[e+1]=s,this}setXYZ(e,i,s,l){return e=e*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l)),this.data.array[e+0]=i,this.data.array[e+1]=s,this.data.array[e+2]=l,this}setXYZW(e,i,s,l,u){return e=e*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l),u=this._normalize(u)),this.data.array[e+0]=i,this.data.array[e+1]=s,this.data.array[e+2]=l,this.data.array[e+3]=u,this}clone(e){if(e===void 0){bf("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let u=0;u<this.itemSize;u++)i.push(this.data.array[l+u])}return new us(new this.array.constructor(i),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ef(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){bf("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let u=0;u<this.itemSize;u++)i.push(this.data.array[l+u])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const i=this._normalizationScale;return i!==void 0?Math.max(e/i,-1):eS(e,this.data.array)}_normalize(e){const i=this._normalizationScale;return i!==void 0?Math.round(e*i):tS(e,this.data.array)}}const Op=new se,YE=new se,ZE=new Tt;class os{constructor(e=new se(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=Op.subVectors(s,i).cross(YE.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i,s=!0){const l=e.delta(Op),u=this.normal.dot(l);if(u===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const d=-(e.start.dot(this.normal)+this.constant)/u;return s===!0&&(d<0||d>1)?null:i.copy(e.start).addScaledVector(l,d)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||ZE.getNormalMatrix(e),l=this.coplanarPoint(Op).applyMatrix4(e),u=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(u),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let QE=0;class Zo extends Rr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:QE++}),this.uuid=Nr(),this.name="",this.type="Material",this.blending=ic,this.side=wr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=F1,this.blendDst=H1,this.blendEquation=zo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=ac,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xE,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pp,this.stencilZFail=pp,this.stencilZPass=pp,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){bt(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){bt(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector2&&s&&s.isVector2||l&&l.isEuler&&s&&s.isEuler||l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(u=>u.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(u){const d=[];for(const h in u){const p=u[h];delete p.metadata,d.push(p)}return d}if(i){const u=l(e.textures),d=l(e.images);u.length>0&&(s.textures=u),d.length>0&&(s.images=d)}return s}fromJSON(e,i){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(s=>new os().fromJSON(s))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=i[e.map]||null),e.matcap!==void 0&&(this.matcap=i[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=i[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=i[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=i[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new rt().fromArray(s)}return e.displacementMap!==void 0&&(this.displacementMap=i[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=i[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=i[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=i[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=i[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=i[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=i[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=i[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=i[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=i[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=i[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=i[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=i[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=i[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=i[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=i[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let u=0;u!==l;++u)s[u]=i[u].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class oS extends Zo{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Co;const Yl=new se,Ro=new se,No=new se,Do=new rt,Zl=new rt,lS=new rn,Gu=new se,Ql=new se,ku=new se,j_=new rt,Pp=new rt,X_=new rt;class KE extends On{constructor(e=new oS){if(super(),this.isSprite=!0,this.type="Sprite",Co===void 0){Co=new pi;const i=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),s=new qE(i,5);Co.setIndex([0,1,2,0,2,3]),Co.setAttribute("position",new Ef(s,3,0,!1)),Co.setAttribute("uv",new Ef(s,2,3,!1))}this.geometry=Co,this.material=e,this.center=new rt(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,i){e.camera===null&&qt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ro.setFromMatrixScale(this.matrixWorld),lS.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),No.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ro.multiplyScalar(-No.z);const s=this.material.rotation;let l,u;s!==0&&(u=Math.cos(s),l=Math.sin(s));const d=this.center;Vu(Gu.set(-.5,-.5,0),No,d,Ro,l,u),Vu(Ql.set(.5,-.5,0),No,d,Ro,l,u),Vu(ku.set(.5,.5,0),No,d,Ro,l,u),j_.set(0,0),Pp.set(1,0),X_.set(1,1);let h=e.ray.intersectTriangle(Gu,Ql,ku,!1,Yl);if(h===null&&(Vu(Ql.set(-.5,.5,0),No,d,Ro,l,u),Pp.set(0,1),h=e.ray.intersectTriangle(Gu,ku,Ql,!1,Yl),h===null))return;const p=e.ray.origin.distanceTo(Yl);p<e.near||p>e.far||i.push({distance:p,point:Yl.clone(),uv:aa.getInterpolation(Yl,Gu,Ql,ku,j_,Pp,X_,new rt),face:null,object:this})}copy(e,i){return super.copy(e,i),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const i=super.toJSON(e);return i.object.center=this.center.toArray(),i}}function Vu(o,e,i,s,l,u){Do.subVectors(o,i).addScalar(.5).multiply(s),l!==void 0?(Zl.x=u*Do.x-l*Do.y,Zl.y=l*Do.x+u*Do.y):Zl.copy(Do),o.copy(e),o.x+=Zl.x,o.y+=Zl.y,o.applyMatrix4(lS)}const ss=new se,zp=new se,ju=new se,Xu=new se;class JE{constructor(e=new se,i=new se(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ss)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=ss.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(ss.copy(this.origin).addScaledVector(this.direction,i),ss.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){zp.copy(e).add(i).multiplyScalar(.5),ju.copy(i).sub(e).normalize(),Xu.copy(this.origin).sub(zp);const u=e.distanceTo(i)*.5,d=-this.direction.dot(ju),h=Xu.dot(this.direction),p=-Xu.dot(ju),m=Xu.lengthSq(),_=Math.abs(1-d*d);let v,x,E,T;if(_>0)if(v=d*p-h,x=d*h-p,T=u*_,v>=0)if(x>=-T)if(x<=T){const L=1/_;v*=L,x*=L,E=v*(v+d*x+2*h)+x*(d*v+x+2*p)+m}else x=u,v=Math.max(0,-(d*x+h)),E=-v*v+x*(x+2*p)+m;else x=-u,v=Math.max(0,-(d*x+h)),E=-v*v+x*(x+2*p)+m;else x<=-T?(v=Math.max(0,-(-d*u+h)),x=v>0?-u:Math.min(Math.max(-u,-p),u),E=-v*v+x*(x+2*p)+m):x<=T?(v=0,x=Math.min(Math.max(-u,-p),u),E=x*(x+2*p)+m):(v=Math.max(0,-(d*u+h)),x=v>0?u:Math.min(Math.max(-u,-p),u),E=-v*v+x*(x+2*p)+m);else x=d>0?-u:u,v=Math.max(0,-(d*x+h)),E=-v*v+x*(x+2*p)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,v),l&&l.copy(zp).addScaledVector(ju,x),E}intersectSphere(e,i){if(e.radius<0)return null;ss.subVectors(e.center,this.origin);const s=ss.dot(this.direction),l=ss.dot(ss)-s*s,u=e.radius*e.radius;if(l>u)return null;const d=Math.sqrt(u-l),h=s-d,p=s+d;return p<0?null:h<0?this.at(p,i):this.at(h,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,u,d,h,p;const m=1/this.direction.x,_=1/this.direction.y,v=1/this.direction.z,x=this.origin;return m>=0?(s=(e.min.x-x.x)*m,l=(e.max.x-x.x)*m):(s=(e.max.x-x.x)*m,l=(e.min.x-x.x)*m),_>=0?(u=(e.min.y-x.y)*_,d=(e.max.y-x.y)*_):(u=(e.max.y-x.y)*_,d=(e.min.y-x.y)*_),s>d||u>l||((u>s||isNaN(s))&&(s=u),(d<l||isNaN(l))&&(l=d),v>=0?(h=(e.min.z-x.z)*v,p=(e.max.z-x.z)*v):(h=(e.max.z-x.z)*v,p=(e.min.z-x.z)*v),s>p||h>l)||((h>s||s!==s)&&(s=h),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,ss)!==null}intersectTriangle(e,i,s,l,u){const d=this.origin,h=this.direction,p=h.x,m=h.y,_=h.z,v=e.x-d.x,x=e.y-d.y,E=e.z-d.z,T=i.x-d.x,L=i.y-d.y,b=i.z-d.z,M=s.x-d.x,A=s.y-d.y,P=s.z-d.z,w=Math.abs(p),z=Math.abs(m),R=Math.abs(_);let y,C,B,I,V,H,k,j,Q,W,q,ne;if(w>=z&&w>=R?(B=p,H=v,Q=T,ne=M,p>=0?(y=m,C=_,I=x,V=E,k=L,j=b,W=A,q=P):(y=_,C=m,I=E,V=x,k=b,j=L,W=P,q=A)):z>=R?(B=m,H=x,Q=L,ne=A,m>=0?(y=_,C=p,I=E,V=v,k=b,j=T,W=P,q=M):(y=p,C=_,I=v,V=E,k=T,j=b,W=M,q=P)):(B=_,H=E,Q=b,ne=P,_>=0?(y=p,C=m,I=v,V=x,k=T,j=L,W=M,q=A):(y=m,C=p,I=x,V=v,k=L,j=T,W=A,q=M)),B===0)return null;const Z=y/B,le=C/B,be=1/B,Pe=I-Z*H,lt=V-le*H,O=k-Z*Q,ie=j-le*Q,Ae=W-Z*ne,Ne=q-le*ne,Te=Ae*ie-Ne*O,ke=Pe*Ne-lt*Ae,ee=O*lt-ie*Pe;if(l){if(Te<0||ke<0||ee<0)return null}else if((Te<0||ke<0||ee<0)&&(Te>0||ke>0||ee>0))return null;const ae=Te+ke+ee;if(ae===0)return null;const Le=be*(Te*H+ke*Q+ee*ne);return(ae>0?Le<0:Le>0)?null:this.at(Le/ae,u)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _a extends Zo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Js,this.combine=G1,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const W_=new rn,Mr=new JE,Wu=new dc,q_=new se,qu=new se,Yu=new se,Zu=new se,Ip=new se,Qu=new se,Y_=new se,Ku=new se;class Ge extends On{constructor(e=new pi,i=new _a){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,d=l.length;u<d;u++){const h=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=u}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,u=s.morphAttributes.position,d=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const h=this.morphTargetInfluences;if(u&&h){Qu.set(0,0,0);for(let p=0,m=u.length;p<m;p++){const _=h[p],v=u[p];_!==0&&(Ip.fromBufferAttribute(v,e),d?Qu.addScaledVector(Ip,_):Qu.addScaledVector(Ip.sub(i),_))}i.add(Qu)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,i){const s=this.geometry,l=this.material,u=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Wu.copy(s.boundingSphere),Wu.applyMatrix4(u),Mr.copy(e.ray).recast(e.near),!(Wu.containsPoint(Mr.origin)===!1&&(Mr.intersectSphere(Wu,q_)===null||Mr.origin.distanceToSquared(q_)>(e.far-e.near)**2))&&(W_.copy(u).invert(),Mr.copy(e.ray).applyMatrix4(W_),!(s.boundingBox!==null&&Mr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,Mr)))}_computeIntersections(e,i,s){let l;const u=this.geometry,d=this.material,h=u.index,p=u.attributes.position,m=u.attributes.uv,_=u.attributes.uv1,v=u.attributes.normal,x=u.groups,E=u.drawRange;if(h!==null)if(Array.isArray(d))for(let T=0,L=x.length;T<L;T++){const b=x[T],M=d[b.materialIndex],A=Math.max(b.start,E.start),P=Math.min(h.count,Math.min(b.start+b.count,E.start+E.count));for(let w=A,z=P;w<z;w+=3){const R=h.getX(w),y=h.getX(w+1),C=h.getX(w+2);l=Ju(this,M,e,s,m,_,v,R,y,C),l&&(l.faceIndex=Math.floor(w/3),l.face.materialIndex=b.materialIndex,i.push(l))}}else{const T=Math.max(0,E.start),L=Math.min(h.count,E.start+E.count);for(let b=T,M=L;b<M;b+=3){const A=h.getX(b),P=h.getX(b+1),w=h.getX(b+2);l=Ju(this,d,e,s,m,_,v,A,P,w),l&&(l.faceIndex=Math.floor(b/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(d))for(let T=0,L=x.length;T<L;T++){const b=x[T],M=d[b.materialIndex],A=Math.max(b.start,E.start),P=Math.min(p.count,Math.min(b.start+b.count,E.start+E.count));for(let w=A,z=P;w<z;w+=3){const R=w,y=w+1,C=w+2;l=Ju(this,M,e,s,m,_,v,R,y,C),l&&(l.faceIndex=Math.floor(w/3),l.face.materialIndex=b.materialIndex,i.push(l))}}else{const T=Math.max(0,E.start),L=Math.min(p.count,E.start+E.count);for(let b=T,M=L;b<M;b+=3){const A=b,P=b+1,w=b+2;l=Ju(this,d,e,s,m,_,v,A,P,w),l&&(l.faceIndex=Math.floor(b/3),i.push(l))}}}}function $E(o,e,i,s,l,u,d,h){let p;if(e.side===fi?p=s.intersectTriangle(d,u,l,!0,h):p=s.intersectTriangle(l,u,d,e.side===wr,h),p===null)return null;Ku.copy(h),Ku.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(Ku);return m<i.near||m>i.far?null:{distance:m,point:Ku.clone(),object:o}}function Ju(o,e,i,s,l,u,d,h,p,m){o.getVertexPosition(h,qu),o.getVertexPosition(p,Yu),o.getVertexPosition(m,Zu);const _=$E(o,e,i,s,qu,Yu,Zu,Y_);if(_){const v=new se;aa.getBarycoord(Y_,qu,Yu,Zu,v),l&&(_.uv=aa.getInterpolatedAttribute(l,h,p,m,v,new rt)),u&&(_.uv1=aa.getInterpolatedAttribute(u,h,p,m,v,new rt)),d&&(_.normal=aa.getInterpolatedAttribute(d,h,p,m,v,new se),_.normal.dot(s.direction)>0&&_.normal.multiplyScalar(-1));const x={a:h,b:p,c:m,normal:new se,materialIndex:0};aa.getNormal(qu,Yu,Zu,x.normal),_.face=x,_.barycoord=v}return _}class cS extends ni{constructor(e=null,i=1,s=1,l,u,d,h,p,m=Kn,_=Kn,v,x){super(null,d,h,p,m,_,l,u,v,x),this.isDataTexture=!0,this.image={data:e,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Z_ extends us{constructor(e,i,s,l=1){super(e,i,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=l}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Lo=new rn,Q_=new rn,$u=[],K_=new Dr,eT=new rn,Kl=new Ge,Jl=new dc;class rs extends Ge{constructor(e,i,s){super(e,i),this.isInstancedMesh=!0,this.instanceMatrix=new Z_(new Float32Array(s*16),16),this.instanceColor=null,this.morphTexture=null,this.count=s,this.boundingBox=null,this.boundingSphere=null;for(let l=0;l<s;l++)this.setMatrixAt(l,eT)}computeBoundingBox(){const e=this.geometry,i=this.count;this.boundingBox===null&&(this.boundingBox=new Dr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,Lo),K_.copy(e.boundingBox).applyMatrix4(Lo),this.boundingBox.union(K_)}computeBoundingSphere(){const e=this.geometry,i=this.count;this.boundingSphere===null&&(this.boundingSphere=new dc),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,Lo),Jl.copy(e.boundingSphere).applyMatrix4(Lo),this.boundingSphere.union(Jl)}copy(e,i){return super.copy(e,i),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,i){return this.instanceColor===null?i.setRGB(1,1,1):i.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,i){return i.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,i){const s=i.morphTargetInfluences,l=this.morphTexture.source.data.data,u=s.length+1,d=e*u+1;for(let h=0;h<s.length;h++)s[h]=l[d+h]}raycast(e,i){const s=this.matrixWorld,l=this.count;if(Kl.geometry=this.geometry,Kl.material=this.material,Kl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jl.copy(this.boundingSphere),Jl.applyMatrix4(s),e.ray.intersectsSphere(Jl)!==!1))for(let u=0;u<l;u++){this.getMatrixAt(u,Lo),Q_.multiplyMatrices(s,Lo),Kl.matrixWorld=Q_,Kl.raycast(e,$u);for(let d=0,h=$u.length;d<h;d++){const p=$u[d];p.instanceId=u,p.object=this,i.push(p)}$u.length=0}}setColorAt(e,i){return this.instanceColor===null&&(this.instanceColor=new Z_(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),i.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,i){return i.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,i){const s=i.morphTargetInfluences,l=s.length+1;this.morphTexture===null&&(this.morphTexture=new cS(new Float32Array(l*this.count),l,this.count,Wm,va));const u=this.morphTexture.source.data.data;let d=0;for(let m=0;m<s.length;m++)d+=s[m];const h=this.geometry.morphTargetsRelative?1:1-d,p=l*e;return u[p]=h,u.set(s,p+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const br=new dc,tT=new rt(.5,.5),ef=new se;class cc{constructor(e=new os,i=new os,s=new os,l=new os,u=new os,d=new os){this.planes=[e,i,s,l,u,d]}set(e,i,s,l,u,d){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(s),h[3].copy(l),h[4].copy(u),h[5].copy(d),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=xa,s=!1){const l=this.planes,u=e.elements,d=u[0],h=u[1],p=u[2],m=u[3],_=u[4],v=u[5],x=u[6],E=u[7],T=u[8],L=u[9],b=u[10],M=u[11],A=u[12],P=u[13],w=u[14],z=u[15];if(l[0].setComponents(m-d,E-_,M-T,z-A).normalize(),l[1].setComponents(m+d,E+_,M+T,z+A).normalize(),l[2].setComponents(m+h,E+v,M+L,z+P).normalize(),l[3].setComponents(m-h,E-v,M-L,z-P).normalize(),s)l[4].setComponents(p,x,b,w).normalize(),l[5].setComponents(m-p,E-x,M-b,z-w).normalize();else if(l[4].setComponents(m-p,E-x,M-b,z-w).normalize(),i===xa)l[5].setComponents(m+p,E+x,M+b,z+w).normalize();else if(i===lc)l[5].setComponents(p,x,b,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),br.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),br.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(br)}intersectsSprite(e){br.center.set(0,0,0);const i=tT.distanceTo(e.center);return br.radius=.7071067811865476+i,br.applyMatrix4(e.matrixWorld),this.intersectsSphere(br)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let u=0;u<6;u++)if(i[u].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(ef.x=l.normal.x>0?e.max.x:e.min.x,ef.y=l.normal.y>0?e.max.y:e.min.y,ef.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(ef)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const J_=new rn;class Jm{constructor(){this.coordinateSystem=xa,this._frustums=[],this._count=0}setFromArrayCamera(e){const i=e.cameras,s=this._frustums;for(let l=0;l<i.length;l++){const u=i[l];J_.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),s[l]===void 0&&(s[l]=new cc),s[l].setFromProjectionMatrix(J_,u.coordinateSystem,u.reversedDepth)}return this._count=i.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsObject(e))return!0;return!1}intersectsSprite(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSphere(e))return!0;return!1}intersectsBox(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsBox(e))return!0;return!1}containsPoint(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const i=this._frustums,s=e._frustums;for(let l=0;l<e._count;l++)i[l]===void 0&&(i[l]=new cc),i[l].copy(s[l]);return this._count=e._count,this}clone(){return new Jm().copy(this)}}class uS extends ni{constructor(e=[],i=Go,s,l,u,d,h,p,m,_){super(e,i,s,l,u,d,h,p,m,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class $m extends ni{constructor(e,i,s,l,u,d,h,p,m){super(e,i,s,l,u,d,h,p,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Vo extends ni{constructor(e,i,s=za,l,u,d,h=Kn,p=Kn,m,_=Ks,v=1){if(_!==Ks&&_!==Zs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const x={width:e,height:i,depth:v};super(x,l,u,d,h,p,_,s,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return i.compareFunction=this.compareFunction,i}}class fS extends Vo{constructor(e,i=za,s=Go,l,u,d=Kn,h=Kn,p,m=Ks){const _={width:e,height:e,depth:1},v=[_,_,_,_,_,_];super(e,e,i,s,l,u,d,h,p,m),this.image=v,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class dS extends ni{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ht extends pi{constructor(e=1,i=1,s=1,l=1,u=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:u,depthSegments:d};const h=this;l=Math.floor(l),u=Math.floor(u),d=Math.floor(d);const p=[],m=[],_=[],v=[];let x=0,E=0;T("z","y","x",-1,-1,s,i,e,d,u,0),T("z","y","x",1,-1,s,i,-e,d,u,1),T("x","z","y",1,1,e,s,i,l,d,2),T("x","z","y",1,-1,e,s,-i,l,d,3),T("x","y","z",1,-1,e,i,s,l,u,4),T("x","y","z",-1,-1,e,i,-s,l,u,5),this.setIndex(p),this.setAttribute("position",new on(m,3)),this.setAttribute("normal",new on(_,3)),this.setAttribute("uv",new on(v,2));function T(L,b,M,A,P,w,z,R,y,C,B){const I=w/y,V=z/C,H=w/2,k=z/2,j=R/2,Q=y+1,W=C+1;let q=0,ne=0;const Z=new se;for(let le=0;le<W;le++){const be=le*V-k;for(let Pe=0;Pe<Q;Pe++){const lt=Pe*I-H;Z[L]=lt*A,Z[b]=be*P,Z[M]=j,m.push(Z.x,Z.y,Z.z),Z[L]=0,Z[b]=0,Z[M]=R>0?1:-1,_.push(Z.x,Z.y,Z.z),v.push(Pe/y),v.push(1-le/C),q+=1}}for(let le=0;le<C;le++)for(let be=0;be<y;be++){const Pe=x+be+Q*le,lt=x+be+Q*(le+1),O=x+(be+1)+Q*(le+1),ie=x+(be+1)+Q*le;p.push(Pe,lt,ie),p.push(lt,O,ie),ne+=6}h.addGroup(E,ne,B),E+=ne,x+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ht(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class e0 extends pi{constructor(e=1,i=32,s=0,l=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:i,thetaStart:s,thetaLength:l},i=Math.max(3,i);const u=[],d=[],h=[],p=[],m=new se,_=new rt;d.push(0,0,0),h.push(0,0,1),p.push(.5,.5);for(let v=0,x=3;v<=i;v++,x+=3){const E=s+v/i*l;m.x=e*Math.cos(E),m.y=e*Math.sin(E),d.push(m.x,m.y,m.z),h.push(0,0,1),_.x=(d[x]/e+1)/2,_.y=(d[x+1]/e+1)/2,p.push(_.x,_.y)}for(let v=1;v<=i;v++)u.push(v,v+1,0);this.setIndex(u),this.setAttribute("position",new on(d,3)),this.setAttribute("normal",new on(h,3)),this.setAttribute("uv",new on(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new e0(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class sn extends pi{constructor(e=1,i=1,s=1,l=32,u=1,d=!1,h=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:s,radialSegments:l,heightSegments:u,openEnded:d,thetaStart:h,thetaLength:p};const m=this;l=Math.floor(l),u=Math.floor(u);const _=[],v=[],x=[],E=[];let T=0;const L=[],b=s/2;let M=0;A(),d===!1&&(e>0&&P(!0),i>0&&P(!1)),this.setIndex(_),this.setAttribute("position",new on(v,3)),this.setAttribute("normal",new on(x,3)),this.setAttribute("uv",new on(E,2));function A(){const w=new se,z=new se;let R=0;const y=(i-e)/s;for(let C=0;C<=u;C++){const B=[],I=C/u,V=I*(i-e)+e;for(let H=0;H<=l;H++){const k=H/l,j=k*p+h,Q=Math.sin(j),W=Math.cos(j);z.x=V*Q,z.y=-I*s+b,z.z=V*W,v.push(z.x,z.y,z.z),w.set(Q,y,W).normalize(),x.push(w.x,w.y,w.z),E.push(k,1-I),B.push(T++)}L.push(B)}for(let C=0;C<l;C++)for(let B=0;B<u;B++){const I=L[B][C],V=L[B+1][C],H=L[B+1][C+1],k=L[B][C+1];(e>0||B!==0)&&(_.push(I,V,k),R+=3),(i>0||B!==u-1)&&(_.push(V,H,k),R+=3)}m.addGroup(M,R,0),M+=R}function P(w){const z=T,R=new rt,y=new se;let C=0;const B=w===!0?e:i,I=w===!0?1:-1;for(let H=1;H<=l;H++)v.push(0,b*I,0),x.push(0,I,0),E.push(.5,.5),T++;const V=T;for(let H=0;H<=l;H++){const j=H/l*p+h,Q=Math.cos(j),W=Math.sin(j);y.x=B*W,y.y=b*I,y.z=B*Q,v.push(y.x,y.y,y.z),x.push(0,I,0),R.x=Q*.5+.5,R.y=W*.5*I+.5,E.push(R.x,R.y),T++}for(let H=0;H<l;H++){const k=z+H,j=V+H;w===!0?_.push(j,j+1,k):_.push(j+1,j,k),C+=3}m.addGroup(M,C,w===!0?1:2),M+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Qs extends sn{constructor(e=1,i=1,s=32,l=1,u=!1,d=0,h=Math.PI*2){super(0,e,i,s,l,u,d,h),this.type="ConeGeometry",this.parameters={radius:e,height:i,radialSegments:s,heightSegments:l,openEnded:u,thetaStart:d,thetaLength:h}}static fromJSON(e){return new Qs(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Rf extends pi{constructor(e=[],i=[],s=1,l=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:i,radius:s,detail:l};const u=[],d=[];h(l),m(s),_(),this.setAttribute("position",new on(u,3)),this.setAttribute("normal",new on(u.slice(),3)),this.setAttribute("uv",new on(d,2)),l===0?this.computeVertexNormals():this.normalizeNormals();function h(A){const P=new se,w=new se,z=new se;for(let R=0;R<i.length;R+=3)E(i[R+0],P),E(i[R+1],w),E(i[R+2],z),p(P,w,z,A)}function p(A,P,w,z){const R=z+1,y=[];for(let C=0;C<=R;C++){y[C]=[];const B=A.clone().lerp(w,C/R),I=P.clone().lerp(w,C/R),V=R-C;for(let H=0;H<=V;H++)H===0&&C===R?y[C][H]=B:y[C][H]=B.clone().lerp(I,H/V)}for(let C=0;C<R;C++)for(let B=0;B<2*(R-C)-1;B++){const I=Math.floor(B/2);B%2===0?(x(y[C][I+1]),x(y[C+1][I]),x(y[C][I])):(x(y[C][I+1]),x(y[C+1][I+1]),x(y[C+1][I]))}}function m(A){const P=new se;for(let w=0;w<u.length;w+=3)P.x=u[w+0],P.y=u[w+1],P.z=u[w+2],P.normalize().multiplyScalar(A),u[w+0]=P.x,u[w+1]=P.y,u[w+2]=P.z}function _(){const A=new se;for(let P=0;P<u.length;P+=3){A.x=u[P+0],A.y=u[P+1],A.z=u[P+2];const w=b(A)/2/Math.PI+.5,z=M(A)/Math.PI+.5;d.push(w,1-z)}T(),v()}function v(){for(let A=0;A<d.length;A+=6){const P=d[A+0],w=d[A+2],z=d[A+4],R=Math.max(P,w,z),y=Math.min(P,w,z);R>.9&&y<.1&&(P<.2&&(d[A+0]+=1),w<.2&&(d[A+2]+=1),z<.2&&(d[A+4]+=1))}}function x(A){u.push(A.x,A.y,A.z)}function E(A,P){const w=A*3;P.x=e[w+0],P.y=e[w+1],P.z=e[w+2]}function T(){const A=new se,P=new se,w=new se,z=new se,R=new rt,y=new rt,C=new rt;for(let B=0,I=0;B<u.length;B+=9,I+=6){A.set(u[B+0],u[B+1],u[B+2]),P.set(u[B+3],u[B+4],u[B+5]),w.set(u[B+6],u[B+7],u[B+8]),R.set(d[I+0],d[I+1]),y.set(d[I+2],d[I+3]),C.set(d[I+4],d[I+5]),z.copy(A).add(P).add(w).divideScalar(3);const V=b(z);L(R,I+0,A,V),L(y,I+2,P,V),L(C,I+4,w,V)}}function L(A,P,w,z){z<0&&A.x===1&&(d[P]=A.x-1),w.x===0&&w.z===0&&(d[P]=z/2/Math.PI+.5)}function b(A){return Math.atan2(A.z,-A.x)}function M(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rf(e.vertices,e.indices,e.radius,e.detail)}}class Nf extends Rf{constructor(e=1,i=0){const s=(1+Math.sqrt(5))/2,l=[-1,s,0,1,s,0,-1,-s,0,1,-s,0,0,-1,s,0,1,s,0,-1,-s,0,1,-s,s,0,-1,s,0,1,-s,0,-1,-s,0,1],u=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(l,u,e,i),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new Nf(e.radius,e.detail)}}class t0 extends pi{constructor(e=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],i=12,s=0,l=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:i,phiStart:s,phiLength:l},i=Math.floor(i),l=Ft(l,0,Math.PI*2);const u=[],d=[],h=[],p=[],m=[],_=1/i,v=new se,x=new rt,E=new se,T=new se,L=new se;let b=0,M=0;for(let A=0;A<=e.length-1;A++)switch(A){case 0:b=e[A+1].x-e[A].x,M=e[A+1].y-e[A].y,E.x=M*1,E.y=-b,E.z=M*0,L.copy(E),E.normalize(),p.push(E.x,E.y,E.z);break;case e.length-1:L.normalize(),p.push(L.x,L.y,L.z);break;default:b=e[A+1].x-e[A].x,M=e[A+1].y-e[A].y,E.x=M*1,E.y=-b,E.z=M*0,T.copy(E),E.x+=L.x,E.y+=L.y,E.z+=L.z,E.normalize(),p.push(E.x,E.y,E.z),L.copy(T)}for(let A=0;A<=i;A++){const P=s+A*_*l,w=Math.sin(P),z=Math.cos(P);for(let R=0;R<=e.length-1;R++){v.x=e[R].x*w,v.y=e[R].y,v.z=e[R].x*z,d.push(v.x,v.y,v.z),x.x=A/i,x.y=R/(e.length-1),h.push(x.x,x.y);const y=p[3*R+0]*w,C=p[3*R+1],B=p[3*R+0]*z;m.push(y,C,B)}}for(let A=0;A<i;A++)for(let P=0;P<e.length-1;P++){const w=P+A*e.length,z=w,R=w+e.length,y=w+e.length+1,C=w+1;u.push(z,R,C),u.push(y,C,R)}this.setIndex(u),this.setAttribute("position",new on(d,3)),this.setAttribute("uv",new on(h,2)),this.setAttribute("normal",new on(m,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t0(e.points,e.segments,e.phiStart,e.phiLength)}}class n0 extends Rf{constructor(e=1,i=0){const s=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],l=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(s,l,e,i),this.type="OctahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new n0(e.radius,e.detail)}}class Ia extends pi{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const u=e/2,d=i/2,h=Math.floor(s),p=Math.floor(l),m=h+1,_=p+1,v=e/h,x=i/p,E=[],T=[],L=[],b=[];for(let M=0;M<_;M++){const A=M*x-d;for(let P=0;P<m;P++){const w=P*v-u;T.push(w,-A,0),L.push(0,0,1),b.push(P/h),b.push(1-M/p)}}for(let M=0;M<p;M++)for(let A=0;A<h;A++){const P=A+m*M,w=A+m*(M+1),z=A+1+m*(M+1),R=A+1+m*M;E.push(P,w,R),E.push(w,z,R)}this.setIndex(E),this.setAttribute("position",new on(T,3)),this.setAttribute("normal",new on(L,3)),this.setAttribute("uv",new on(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ia(e.width,e.height,e.widthSegments,e.heightSegments)}}class Qo extends pi{constructor(e=1,i=32,s=16,l=0,u=Math.PI*2,d=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:s,phiStart:l,phiLength:u,thetaStart:d,thetaLength:h},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const p=Math.min(d+h,Math.PI);let m=0;const _=[],v=new se,x=new se,E=[],T=[],L=[],b=[];for(let M=0;M<=s;M++){const A=[],P=M/s,w=d+P*h,z=e*Math.cos(w),R=Math.sqrt(e*e-z*z);let y=0;M===0&&d===0?y=.5/i:M===s&&p===Math.PI&&(y=-.5/i);for(let C=0;C<=i;C++){const B=C/i,I=l+B*u;v.x=-R*Math.cos(I),v.y=z,v.z=R*Math.sin(I),T.push(v.x,v.y,v.z),x.copy(v).normalize(),L.push(x.x,x.y,x.z),b.push(B+y,1-P),A.push(m++)}_.push(A)}for(let M=0;M<s;M++)for(let A=0;A<i;A++){const P=_[M][A+1],w=_[M][A],z=_[M+1][A],R=_[M+1][A+1];(M!==0||d>0)&&E.push(P,w,R),(M!==s-1||p<Math.PI)&&E.push(w,z,R)}this.setIndex(E),this.setAttribute("position",new on(T,3)),this.setAttribute("normal",new on(L,3)),this.setAttribute("uv",new on(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qo(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class uc extends pi{constructor(e=1,i=.4,s=12,l=48,u=Math.PI*2,d=0,h=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:i,radialSegments:s,tubularSegments:l,arc:u,thetaStart:d,thetaLength:h},s=Math.floor(s),l=Math.floor(l);const p=[],m=[],_=[],v=[],x=new se,E=new se,T=new se;for(let L=0;L<=s;L++){const b=d+L/s*h;for(let M=0;M<=l;M++){const A=M/l*u;E.x=(e+i*Math.cos(b))*Math.cos(A),E.y=(e+i*Math.cos(b))*Math.sin(A),E.z=i*Math.sin(b),m.push(E.x,E.y,E.z),x.x=e*Math.cos(A),x.y=e*Math.sin(A),T.subVectors(E,x).normalize(),_.push(T.x,T.y,T.z),v.push(M/l),v.push(L/s)}}for(let L=1;L<=s;L++)for(let b=1;b<=l;b++){const M=(l+1)*L+b-1,A=(l+1)*(L-1)+b-1,P=(l+1)*(L-1)+b,w=(l+1)*L+b;p.push(M,A,w),p.push(A,P,w)}this.setIndex(p),this.setAttribute("position",new on(m,3)),this.setAttribute("normal",new on(_,3)),this.setAttribute("uv",new on(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new uc(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function jo(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];if($_(l))l.isRenderTargetTexture?(bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone();else if(Array.isArray(l))if($_(l[0])){const u=[];for(let d=0,h=l.length;d<h;d++)u[d]=l[d].clone();e[i][s]=u}else e[i][s]=l.slice();else e[i][s]=l}}return e}function li(o){const e={};for(let i=0;i<o.length;i++){const s=jo(o[i]);for(const l in s)e[l]=s[l]}return e}function $_(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function nT(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function hS(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Bt.workingColorSpace}const Xo={clone:jo,merge:li};var iT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,aT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ui extends Zo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=iT,this.fragmentShader=aT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=jo(e.uniforms),this.uniformsGroups=nT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}fromJSON(e,i){if(super.fromJSON(e,i),e.uniforms!==void 0)for(const s in e.uniforms){const l=e.uniforms[s];switch(this.uniforms[s]={},l.type){case"t":this.uniforms[s].value=i[l.value]||null;break;case"c":this.uniforms[s].value=new Et().setHex(l.value);break;case"v2":this.uniforms[s].value=new rt().fromArray(l.value);break;case"v3":this.uniforms[s].value=new se().fromArray(l.value);break;case"v4":this.uniforms[s].value=new pn().fromArray(l.value);break;case"m3":this.uniforms[s].value=new Tt().fromArray(l.value);break;case"m4":this.uniforms[s].value=new rn().fromArray(l.value);break;default:this.uniforms[s].value=l.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const s in e.extensions)this.extensions[s]=e.extensions[s];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class pS extends ui{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class pt extends Zo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dm,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Js,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class sT extends Zo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class rT extends Zo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class i0 extends On{static registerNode(e){this.prototype._lightNode=e}constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(e),this.intensity=i}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,i}}class oT extends i0{constructor(e,i,s){super(e,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Et(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}toJSON(e){const i=super.toJSON(e);return i.object.groundColor=this.groundColor.getHex(),i}}const Bp=new rn,e1=new se,t1=new se;class mS{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=Fi,this.map=null,this.mapPass=null,this.matrix=new rn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cc,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new pn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera;e1.setFromMatrixPosition(e.matrixWorld),i.position.copy(e1),t1.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(t1),i.updateMatrixWorld(),this._updateMatrix(i,this.matrix,this._frustum)}_updateMatrix(e,i,s,l){Bp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),s.setFromProjectionMatrix(Bp,e.coordinateSystem,e.reversedDepth);const u=this._frameExtents,d=l?l.z/u.x:1,h=l?l.w/u.y:1,p=l?l.x/u.x:0,m=l?l.y/u.y:0;e.coordinateSystem===lc||e.reversedDepth?i.set(.5*d,0,0,.5*d+p,0,.5*h,0,.5*h+m,0,0,1,0,0,0,0,1):i.set(.5*d,0,0,.5*d+p,0,.5*h,0,.5*h+m,0,0,.5,.5,0,0,0,1),i.multiply(Bp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const tf=new se,nf=new Yo,Da=new se;class gS extends On{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rn,this.projectionMatrix=new rn,this.projectionMatrixInverse=new rn,this.coordinateSystem=xa,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(tf,nf,Da),Da.x===1&&Da.y===1&&Da.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tf,nf,Da.set(1,1,1)).invert()}updateWorldMatrix(e,i,s=!1){super.updateWorldMatrix(e,i,s),this.matrixWorld.decompose(tf,nf,Da),Da.x===1&&Da.y===1&&Da.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tf,nf,Da.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Xs=new se,n1=new rt,i1=new rt;class na extends gS{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Lm*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(mp*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Lm*2*Math.atan(Math.tan(mp*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){Xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Xs.x,Xs.y).multiplyScalar(-e/Xs.z),Xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Xs.x,Xs.y).multiplyScalar(-e/Xs.z)}getViewSize(e,i){return this.getViewBounds(e,n1,i1),i.subVectors(i1,n1)}setViewOffset(e,i,s,l,u,d){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(mp*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,u=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const p=d.fullWidth,m=d.fullHeight;u+=d.offsetX*l/p,i-=d.offsetY*s/m,l*=d.width/p,s*=d.height/m}const h=this.filmOffset;h!==0&&(u+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+l,i,i-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class lT extends mS{constructor(){super(new na(90,1,.5,500)),this.isPointLightShadow=!0}}class cT extends i0{constructor(e,i,s=0,l=2){super(e,i),this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=l,this.shadow=new lT}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,i){return super.copy(e,i),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const i=super.toJSON(e);return i.object.distance=this.distance,i.object.decay=this.decay,i.object.shadow=this.shadow.toJSON(),i}}class a0 extends gS{constructor(e=-1,i=1,s=1,l=-1,u=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=u,this.far=d,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,u,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let u=s-e,d=s+e,h=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=m*this.view.offsetX,d=u+m*this.view.width,h-=_*this.view.offsetY,p=h-_*this.view.height}this.projectionMatrix.makeOrthographic(u,d,h,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class uT extends mS{constructor(){super(new a0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class fT extends i0{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.target=new On,this.shadow=new uT}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const i=super.toJSON(e);return i.object.shadow=this.shadow.toJSON(),i.object.target=this.target.uuid,i}}const Uo=-90,Oo=1;class Um extends On{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new na(Uo,Oo,e,i);l.layers=this.layers,this.add(l);const u=new na(Uo,Oo,e,i);u.layers=this.layers,this.add(u);const d=new na(Uo,Oo,e,i);d.layers=this.layers,this.add(d);const h=new na(Uo,Oo,e,i);h.layers=this.layers,this.add(h);const p=new na(Uo,Oo,e,i);p.layers=this.layers,this.add(p);const m=new na(Uo,Oo,e,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,u,d,h,p]=i;for(const m of i)this.remove(m);if(e===xa)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===lc)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of i)this.add(m),m.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[u,d,h,p,m,_]=this.children,v=e.getRenderTarget(),x=e.getActiveCubeFace(),E=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const L=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let b=!1;e.isWebGLRenderer===!0?b=e.state.buffers.depth.getReversed():b=e.reversedDepthBuffer,e.setRenderTarget(s,0,l),b&&e.autoClear===!1&&e.clearDepth(),e.render(i,u),e.setRenderTarget(s,1,l),b&&e.autoClear===!1&&e.clearDepth(),e.render(i,d),e.setRenderTarget(s,2,l),b&&e.autoClear===!1&&e.clearDepth(),e.render(i,h),e.setRenderTarget(s,3,l),b&&e.autoClear===!1&&e.clearDepth(),e.render(i,p),e.setRenderTarget(s,4,l),b&&e.autoClear===!1&&e.clearDepth(),e.render(i,m),s.texture.mipmapsAutoUpdate=L,e.setRenderTarget(s,5,l),b&&e.autoClear===!1&&e.clearDepth(),e.render(i,_),e.setRenderTarget(v,x,E),e.xr.enabled=T,s.texture.needsPMREMUpdate=!0}}class dT extends na{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class hT{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=pT.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function pT(){this._document.hidden===!1&&this.reset()}function a1(o,e,i,s){const l=mT(s);switch(i){case q1:return o*e;case Wm:return o*e/l.components*l.byteLength;case qm:return o*e/l.components*l.byteLength;case Cr:return o*e*2/l.components*l.byteLength;case Ym:return o*e*2/l.components*l.byteLength;case Y1:return o*e*3/l.components*l.byteLength;case Oa:return o*e*4/l.components*l.byteLength;case Zm:return o*e*4/l.components*l.byteLength;case ff:case df:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case hf:case pf:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case nm:case am:return Math.max(o,16)*Math.max(e,8)/4;case tm:case im:return Math.max(o,8)*Math.max(e,8)/2;case sm:case rm:case lm:case cm:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case om:case xf:case um:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case fm:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case dm:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case hm:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case pm:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case mm:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case gm:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case vm:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case xm:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case _m:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Sm:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case ym:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Mm:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case bm:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Em:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Tm:case Am:case wm:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Cm:case Rm:return Math.ceil(o/4)*Math.ceil(e/4)*8;case _f:case Nm:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function mT(o){switch(o){case Fi:case V1:return{byteLength:1,components:1};case oc:case j1:case di:return{byteLength:2,components:1};case jm:case Xm:return{byteLength:2,components:4};case za:case Vm:case va:return{byteLength:4,components:1};case X1:case W1:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zm}}));typeof window<"u"&&(window.__THREE__?bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zm);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function vS(){let o=null,e=!1,i=null,s=null;function l(u,d){s=o.requestAnimationFrame(l),i(u,d)}return{start:function(){e!==!0&&i!==null&&o!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(u){i=u},setContext:function(u){o=u}}}function gT(o){const e=new WeakMap;function i(h,p){const m=h.array,_=h.usage,v=m.byteLength,x=o.createBuffer();o.bindBuffer(p,x),o.bufferData(p,m,_),h.onUploadCallback();let E;if(m instanceof Float32Array)E=o.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)E=o.HALF_FLOAT;else if(m instanceof Uint16Array)h.isFloat16BufferAttribute?E=o.HALF_FLOAT:E=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)E=o.SHORT;else if(m instanceof Uint32Array)E=o.UNSIGNED_INT;else if(m instanceof Int32Array)E=o.INT;else if(m instanceof Int8Array)E=o.BYTE;else if(m instanceof Uint8Array)E=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)E=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:x,type:E,bytesPerElement:m.BYTES_PER_ELEMENT,version:h.version,size:v}}function s(h,p,m){const _=p.array,v=p.updateRanges;if(o.bindBuffer(m,h),v.length===0)o.bufferSubData(m,0,_);else{v.sort((E,T)=>E.start-T.start);let x=0;for(let E=1;E<v.length;E++){const T=v[x],L=v[E];L.start<=T.start+T.count+1?T.count=Math.max(T.count,L.start+L.count-T.start):(++x,v[x]=L)}v.length=x+1;for(let E=0,T=v.length;E<T;E++){const L=v[E];o.bufferSubData(m,L.start*_.BYTES_PER_ELEMENT,_,L.start,L.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function u(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=e.get(h);p&&(o.deleteBuffer(p.buffer),e.delete(h))}function d(h,p){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const _=e.get(h);(!_||_.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const m=e.get(h);if(m===void 0)e.set(h,i(h,p));else if(m.version<h.version){if(m.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,h,p),m.version=h.version}}return{get:l,remove:u,update:d}}var vT=`#ifdef USE_ALPHAHASH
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
#endif`,wT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,CT=`vec3 objectNormal = vec3( normal );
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
#endif`,wA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,CA=`#ifdef USE_METALNESSMAP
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
#endif`,ew=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tw=`float getShadowMask() {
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
}`,nw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,iw=`#ifdef USE_SKINNING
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
#endif`,aw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sw=`#ifdef USE_SKINNING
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
#endif`,rw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ow=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,uw=`#ifdef USE_TRANSMISSION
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
#endif`,fw=`#ifdef USE_TRANSMISSION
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
#endif`,dw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const gw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vw=`uniform sampler2D t2D;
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
}`,xw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_w=`uniform float backgroundBlurriness;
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
}`,Sw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mw=`#include <common>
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
}`,bw=`#if DEPTH_PACKING == 3200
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
}`,Ew=`#define DISTANCE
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
}`,Tw=`#define DISTANCE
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
}`,Aw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ww=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cw=`uniform float scale;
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
}`,Rw=`uniform vec3 diffuse;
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
}`,Nw=`#include <common>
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
}`,Dw=`uniform vec3 diffuse;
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
}`,Lw=`#define LAMBERT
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
}`,Uw=`#define LAMBERT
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
}`,Ow=`#define MATCAP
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
}`,Pw=`#define MATCAP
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
}`,zw=`#define NORMAL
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
}`,Iw=`#define NORMAL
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
}`,Bw=`#define PHONG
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
}`,Fw=`#define PHONG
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
}`,Hw=`#define STANDARD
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
}`,Gw=`#define STANDARD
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
}`,kw=`#define TOON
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
}`,Vw=`#define TOON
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
}`,jw=`uniform float size;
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
}`,Xw=`uniform vec3 diffuse;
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
}`,Ww=`#include <common>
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
}`,qw=`uniform vec3 color;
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
}`,Yw=`uniform float rotation;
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
}`,Zw=`uniform vec3 diffuse;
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
}`,Nt={alphahash_fragment:vT,alphahash_pars_fragment:xT,alphamap_fragment:_T,alphamap_pars_fragment:ST,alphatest_fragment:yT,alphatest_pars_fragment:MT,aomap_fragment:bT,aomap_pars_fragment:ET,batching_pars_vertex:TT,batching_vertex:AT,begin_vertex:wT,beginnormal_vertex:CT,bsdfs:RT,iridescence_fragment:NT,bumpmap_pars_fragment:DT,clipping_planes_fragment:LT,clipping_planes_pars_fragment:UT,clipping_planes_pars_vertex:OT,clipping_planes_vertex:PT,color_fragment:zT,color_pars_fragment:IT,color_pars_vertex:BT,color_vertex:FT,common:HT,defaultnormal_vertex:GT,displacementmap_pars_vertex:kT,displacementmap_vertex:VT,emissivemap_fragment:jT,emissivemap_pars_fragment:XT,colorspace_fragment:WT,colorspace_pars_fragment:qT,envmap_fragment:YT,envmap_common_pars_fragment:ZT,envmap_pars_fragment:QT,envmap_pars_vertex:KT,envmap_physical_pars_fragment:lA,envmap_vertex:JT,fog_vertex:$T,fog_pars_vertex:eA,fog_fragment:tA,fog_pars_fragment:nA,gradientmap_pars_fragment:iA,lightmap_pars_fragment:aA,lights_lambert_fragment:sA,lights_lambert_pars_fragment:rA,lights_pars_begin:oA,lights_toon_fragment:cA,lights_toon_pars_fragment:uA,lights_phong_fragment:fA,lights_phong_pars_fragment:dA,lights_physical_fragment:hA,lights_physical_pars_fragment:pA,lights_fragment_begin:mA,lights_fragment_maps:gA,lights_fragment_end:vA,lightprobes_pars_fragment:xA,logdepthbuf_fragment:_A,logdepthbuf_pars_fragment:SA,logdepthbuf_pars_vertex:yA,logdepthbuf_vertex:MA,map_fragment:bA,map_pars_fragment:EA,map_particle_fragment:TA,map_particle_pars_fragment:AA,metalnessmap_fragment:wA,metalnessmap_pars_fragment:CA,morphinstance_vertex:RA,morphcolor_vertex:NA,morphnormal_vertex:DA,morphtarget_pars_vertex:LA,morphtarget_vertex:UA,normal_fragment_begin:OA,normal_fragment_maps:PA,normal_pars_fragment:zA,normal_pars_vertex:IA,normal_vertex:BA,normalmap_pars_fragment:FA,clearcoat_normal_fragment_begin:HA,clearcoat_normal_fragment_maps:GA,clearcoat_pars_fragment:kA,iridescence_pars_fragment:VA,opaque_fragment:jA,packing:XA,premultiplied_alpha_fragment:WA,project_vertex:qA,dithering_fragment:YA,dithering_pars_fragment:ZA,roughnessmap_fragment:QA,roughnessmap_pars_fragment:KA,shadowmap_pars_fragment:JA,shadowmap_pars_vertex:$A,shadowmap_vertex:ew,shadowmask_pars_fragment:tw,skinbase_vertex:nw,skinning_pars_vertex:iw,skinning_vertex:aw,skinnormal_vertex:sw,specularmap_fragment:rw,specularmap_pars_fragment:ow,tonemapping_fragment:lw,tonemapping_pars_fragment:cw,transmission_fragment:uw,transmission_pars_fragment:fw,uv_pars_fragment:dw,uv_pars_vertex:hw,uv_vertex:pw,worldpos_vertex:mw,background_vert:gw,background_frag:vw,backgroundCube_vert:xw,backgroundCube_frag:_w,cube_vert:Sw,cube_frag:yw,depth_vert:Mw,depth_frag:bw,distance_vert:Ew,distance_frag:Tw,equirect_vert:Aw,equirect_frag:ww,linedashed_vert:Cw,linedashed_frag:Rw,meshbasic_vert:Nw,meshbasic_frag:Dw,meshlambert_vert:Lw,meshlambert_frag:Uw,meshmatcap_vert:Ow,meshmatcap_frag:Pw,meshnormal_vert:zw,meshnormal_frag:Iw,meshphong_vert:Bw,meshphong_frag:Fw,meshphysical_vert:Hw,meshphysical_frag:Gw,meshtoon_vert:kw,meshtoon_frag:Vw,points_vert:jw,points_frag:Xw,shadow_vert:Ww,shadow_frag:qw,sprite_vert:Yw,sprite_frag:Zw},Ke={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Tt},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Tt}},envmap:{envMap:{value:null},envMapRotation:{value:new Tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Tt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0},uvTransform:{value:new Tt}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Tt},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0}}},Ua={basic:{uniforms:li([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.fog]),vertexShader:Nt.meshbasic_vert,fragmentShader:Nt.meshbasic_frag},lambert:{uniforms:li([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new Et(0)},envMapIntensity:{value:1}}]),vertexShader:Nt.meshlambert_vert,fragmentShader:Nt.meshlambert_frag},phong:{uniforms:li([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Nt.meshphong_vert,fragmentShader:Nt.meshphong_frag},standard:{uniforms:li([Ke.common,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.roughnessmap,Ke.metalnessmap,Ke.fog,Ke.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag},toon:{uniforms:li([Ke.common,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.gradientmap,Ke.fog,Ke.lights,{emissive:{value:new Et(0)}}]),vertexShader:Nt.meshtoon_vert,fragmentShader:Nt.meshtoon_frag},matcap:{uniforms:li([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,{matcap:{value:null}}]),vertexShader:Nt.meshmatcap_vert,fragmentShader:Nt.meshmatcap_frag},points:{uniforms:li([Ke.points,Ke.fog]),vertexShader:Nt.points_vert,fragmentShader:Nt.points_frag},dashed:{uniforms:li([Ke.common,Ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Nt.linedashed_vert,fragmentShader:Nt.linedashed_frag},depth:{uniforms:li([Ke.common,Ke.displacementmap]),vertexShader:Nt.depth_vert,fragmentShader:Nt.depth_frag},normal:{uniforms:li([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,{opacity:{value:1}}]),vertexShader:Nt.meshnormal_vert,fragmentShader:Nt.meshnormal_frag},sprite:{uniforms:li([Ke.sprite,Ke.fog]),vertexShader:Nt.sprite_vert,fragmentShader:Nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Nt.background_vert,fragmentShader:Nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Tt}},vertexShader:Nt.backgroundCube_vert,fragmentShader:Nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Nt.cube_vert,fragmentShader:Nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Nt.equirect_vert,fragmentShader:Nt.equirect_frag},distance:{uniforms:li([Ke.common,Ke.displacementmap,{referencePosition:{value:new se},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Nt.distance_vert,fragmentShader:Nt.distance_frag},shadow:{uniforms:li([Ke.lights,Ke.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:Nt.shadow_vert,fragmentShader:Nt.shadow_frag}};Ua.physical={uniforms:li([Ua.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Tt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Tt},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Tt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Tt},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Tt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Tt}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag};const af={r:0,b:0,g:0},Qw=new rn,xS=new Tt;xS.set(-1,0,0,0,1,0,0,0,1);function Kw(o,e,i,s,l,u){const d=new Et(0);let h=l===!0?0:1,p,m,_=null,v=0,x=null;function E(A){let P=A.isScene===!0?A.background:null;if(P&&P.isTexture){const w=A.backgroundBlurriness>0;P=e.get(P,w)}return P}function T(A){let P=!1;const w=E(A);w===null?b(d,h):w&&w.isColor&&(b(w,1),P=!0);const z=o.xr.getEnvironmentBlendMode();z==="additive"?i.buffers.color.setClear(0,0,0,1,u):z==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,u),(o.autoClear||P)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function L(A,P){const w=E(P);w&&w.isCubeTexture?(m===void 0&&(m=new Ge(new ht(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:jo(Ua.backgroundCube.uniforms),vertexShader:Ua.backgroundCube.vertexShader,fragmentShader:Ua.backgroundCube.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(z,R,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(m)),m.material.uniforms.envMap.value=w,m.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(Qw.makeRotationFromEuler(P.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&m.material.uniforms.backgroundRotation.value.premultiply(xS),m.material.toneMapped=Bt.getTransfer(w.colorSpace)!==$t,(_!==w||v!==w.version||x!==o.toneMapping)&&(m.material.needsUpdate=!0,_=w,v=w.version,x=o.toneMapping),m.layers.enableAll(),A.unshift(m,m.geometry,m.material,0,0,null)):w&&w.isTexture&&(p===void 0&&(p=new Ge(new Ia(2,2),new ui({name:"BackgroundMaterial",uniforms:jo(Ua.background.uniforms),vertexShader:Ua.background.vertexShader,fragmentShader:Ua.background.fragmentShader,side:wr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(p)),p.material.uniforms.t2D.value=w,p.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,p.material.toneMapped=Bt.getTransfer(w.colorSpace)!==$t,w.matrixAutoUpdate===!0&&w.updateMatrix(),p.material.uniforms.uvTransform.value.copy(w.matrix),(_!==w||v!==w.version||x!==o.toneMapping)&&(p.material.needsUpdate=!0,_=w,v=w.version,x=o.toneMapping),p.layers.enableAll(),A.unshift(p,p.geometry,p.material,0,0,null))}function b(A,P){A.getRGB(af,hS(o)),i.buffers.color.setClear(af.r,af.g,af.b,P,u)}function M(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return d},setClearColor:function(A,P=1){d.set(A),h=P,b(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(A){h=A,b(d,h)},render:T,addToRenderList:L,dispose:M}}function Jw(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=x(null);let u=l,d=!1;function h(V,H,k,j,Q){let W=!1;const q=v(V,j,k,H);u!==q&&(u=q,m(u.object)),W=E(V,j,k,Q),W&&T(V,j,k,Q),Q!==null&&e.update(Q,o.ELEMENT_ARRAY_BUFFER),(W||d)&&(d=!1,w(V,H,k,j),Q!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(Q).buffer))}function p(){return o.createVertexArray()}function m(V){return o.bindVertexArray(V)}function _(V){return o.deleteVertexArray(V)}function v(V,H,k,j){const Q=j.wireframe===!0;let W=s[H.id];W===void 0&&(W={},s[H.id]=W);const q=V.isInstancedMesh===!0?V.id:0;let ne=W[q];ne===void 0&&(ne={},W[q]=ne);let Z=ne[k.id];Z===void 0&&(Z={},ne[k.id]=Z);let le=Z[Q];return le===void 0&&(le=x(p()),Z[Q]=le),le}function x(V){const H=[],k=[],j=[];for(let Q=0;Q<i;Q++)H[Q]=0,k[Q]=0,j[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:k,attributeDivisors:j,object:V,attributes:{},index:null}}function E(V,H,k,j){const Q=u.attributes,W=H.attributes;let q=0;const ne=k.getAttributes();for(const Z in ne)if(ne[Z].location>=0){const be=Q[Z];let Pe=W[Z];if(Pe===void 0&&(Z==="instanceMatrix"&&V.instanceMatrix&&(Pe=V.instanceMatrix),Z==="instanceColor"&&V.instanceColor&&(Pe=V.instanceColor)),be===void 0||be.attribute!==Pe||Pe&&be.data!==Pe.data)return!0;q++}return u.attributesNum!==q||u.index!==j}function T(V,H,k,j){const Q={},W=H.attributes;let q=0;const ne=k.getAttributes();for(const Z in ne)if(ne[Z].location>=0){let be=W[Z];be===void 0&&(Z==="instanceMatrix"&&V.instanceMatrix&&(be=V.instanceMatrix),Z==="instanceColor"&&V.instanceColor&&(be=V.instanceColor));const Pe={};Pe.attribute=be,be&&be.data&&(Pe.data=be.data),Q[Z]=Pe,q++}u.attributes=Q,u.attributesNum=q,u.index=j}function L(){const V=u.newAttributes;for(let H=0,k=V.length;H<k;H++)V[H]=0}function b(V){M(V,0)}function M(V,H){const k=u.newAttributes,j=u.enabledAttributes,Q=u.attributeDivisors;k[V]=1,j[V]===0&&(o.enableVertexAttribArray(V),j[V]=1),Q[V]!==H&&(o.vertexAttribDivisor(V,H),Q[V]=H)}function A(){const V=u.newAttributes,H=u.enabledAttributes;for(let k=0,j=H.length;k<j;k++)H[k]!==V[k]&&(o.disableVertexAttribArray(k),H[k]=0)}function P(V,H,k,j,Q,W,q){q===!0?o.vertexAttribIPointer(V,H,k,Q,W):o.vertexAttribPointer(V,H,k,j,Q,W)}function w(V,H,k,j){L();const Q=j.attributes,W=k.getAttributes(),q=H.defaultAttributeValues;for(const ne in W){const Z=W[ne];if(Z.location>=0){let le=Q[ne];if(le===void 0&&(ne==="instanceMatrix"&&V.instanceMatrix&&(le=V.instanceMatrix),ne==="instanceColor"&&V.instanceColor&&(le=V.instanceColor)),le!==void 0){const be=le.normalized,Pe=le.itemSize,lt=e.get(le);if(lt===void 0)continue;const O=lt.buffer,ie=lt.type,Ae=lt.bytesPerElement,Ne=ie===o.INT||ie===o.UNSIGNED_INT||le.gpuType===Vm;if(le.isInterleavedBufferAttribute){const Te=le.data,ke=Te.isInterleavedBuffer===!0?Te.stride:Te.itemSize,ee=le.offset;if(Te.isInstancedInterleavedBuffer||Te.isInstancedBufferAttribute){for(let ae=0;ae<Z.locationSize;ae++)M(Z.location+ae,Te.meshPerAttribute);V.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let ae=0;ae<Z.locationSize;ae++)b(Z.location+ae);o.bindBuffer(o.ARRAY_BUFFER,O);for(let ae=0;ae<Z.locationSize;ae++)P(Z.location+ae,Pe/Z.locationSize,ie,be,ke*Ae,(ee+Pe/Z.locationSize*ae)*Ae,Ne)}else{if(le.isInstancedBufferAttribute){for(let Te=0;Te<Z.locationSize;Te++)M(Z.location+Te,le.meshPerAttribute);V.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Te=0;Te<Z.locationSize;Te++)b(Z.location+Te);o.bindBuffer(o.ARRAY_BUFFER,O);for(let Te=0;Te<Z.locationSize;Te++)P(Z.location+Te,Pe/Z.locationSize,ie,be,Pe*Ae,Pe/Z.locationSize*Te*Ae,Ne)}}else if(q!==void 0){const be=q[ne];if(be!==void 0)switch(be.length){case 2:o.vertexAttrib2fv(Z.location,be);break;case 3:o.vertexAttrib3fv(Z.location,be);break;case 4:o.vertexAttrib4fv(Z.location,be);break;default:o.vertexAttrib1fv(Z.location,be)}}}}A()}function z(){B();for(const V in s){const H=s[V];for(const k in H){const j=H[k];for(const Q in j){const W=j[Q];for(const q in W)_(W[q].object),delete W[q];delete j[Q]}}delete s[V]}}function R(V){if(s[V.id]===void 0)return;const H=s[V.id];for(const k in H){const j=H[k];for(const Q in j){const W=j[Q];for(const q in W)_(W[q].object),delete W[q];delete j[Q]}}delete s[V.id]}function y(V){for(const H in s){const k=s[H];for(const j in k){const Q=k[j];if(Q[V.id]===void 0)continue;const W=Q[V.id];for(const q in W)_(W[q].object),delete W[q];delete Q[V.id]}}}function C(V){for(const H in s){const k=s[H],j=V.isInstancedMesh===!0?V.id:0,Q=k[j];if(Q!==void 0){for(const W in Q){const q=Q[W];for(const ne in q)_(q[ne].object),delete q[ne];delete Q[W]}delete k[j],Object.keys(k).length===0&&delete s[H]}}}function B(){I(),d=!0,u!==l&&(u=l,m(u.object))}function I(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:B,resetDefaultState:I,dispose:z,releaseStatesOfGeometry:R,releaseStatesOfObject:C,releaseStatesOfProgram:y,initAttributes:L,enableAttribute:b,disableUnusedAttributes:A}}function $w(o,e,i){let s;function l(p){s=p}function u(p,m){o.drawArrays(s,p,m),i.update(m,s,1)}function d(p,m,_){_!==0&&(o.drawArraysInstanced(s,p,m,_),i.update(m,s,_))}function h(p,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,p,0,m,0,_);let x=0;for(let E=0;E<_;E++)x+=m[E];i.update(x,s,1)}this.setMode=l,this.render=u,this.renderInstances=d,this.renderMultiDraw=h}function eC(o,e,i,s){let l;function u(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const y=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(y){return!(y!==Oa&&s.convert(y)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(y){const C=y===di&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Fi&&y!==va&&!C&&s.convert(y)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function p(y){if(y==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const _=p(m);_!==m&&(bt("WebGLRenderer:",m,"not supported, using",_,"instead."),m=_);const v=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),x=i.logarithmicDepthBuffer===!0&&v===!1;i.reversedDepthBuffer===!0&&v===!1&&bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&v===!0&&bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const E=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),L=o.getParameter(o.MAX_TEXTURE_SIZE),b=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),M=o.getParameter(o.MAX_VERTEX_ATTRIBS),A=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),P=o.getParameter(o.MAX_VARYING_VECTORS),w=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),z=o.getParameter(o.MAX_SAMPLES),R=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:p,textureFormatReadable:d,textureTypeReadable:h,precision:m,logarithmicDepthBuffer:x,reversedDepthBuffer:v,maxTextures:E,maxVertexTextures:T,maxTextureSize:L,maxCubemapSize:b,maxAttributes:M,maxVertexUniforms:A,maxVaryings:P,maxFragmentUniforms:w,maxSamples:z,samples:R}}function tC(o){const e=this;let i=null,s=0,l=!1,u=!1;const d=new os,h=new Tt,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(v,x){const E=v.length!==0||x||s!==0||l;return l=x,s=v.length,E},this.beginShadows=function(){u=!0,_(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(v,x){i=_(v,x,0)},this.setState=function(v,x,E){const T=v.clippingPlanes,L=v.clipIntersection,b=v.clipShadows,M=o.get(v);if(!l||T===null||T.length===0||u&&!b)u?_(null):m();else{const A=u?0:s,P=A*4;let w=M.clippingState||null;p.value=w,w=_(T,x,P,E);for(let z=0;z!==P;++z)w[z]=i[z];M.clippingState=w,this.numIntersection=L?this.numPlanes:0,this.numPlanes+=A}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function _(v,x,E,T){const L=v!==null?v.length:0;let b=null;if(L!==0){if(b=p.value,T!==!0||b===null){const M=E+L*4,A=x.matrixWorldInverse;h.getNormalMatrix(A),(b===null||b.length<M)&&(b=new Float32Array(M));for(let P=0,w=E;P!==L;++P,w+=4)d.copy(v[P]).applyMatrix4(A,h),d.normal.toArray(b,w),b[w+3]=d.constant}p.value=b,p.needsUpdate=!0}return e.numPlanes=L,e.numIntersection=0,b}}class s0 extends hi{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new uS(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new ht(5,5,5),u=new ui({name:"CubemapFromEquirect",uniforms:jo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:fi,blending:Ar});u.uniforms.tEquirect.value=i;const d=new Ge(l,u),h=i.minFilter;return i.minFilter===Ys&&(i.minFilter=Ei),new Um(1,10,this).update(e,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,i=!0,s=!0,l=!0){const u=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(i,s,l);e.setRenderTarget(u)}}const s1=256,nC=3,iC=20,_S=256,SS=16,aC=3,sC=new se,rC=new Et;class Tf{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Um(1,10,null),this._boxMesh=new Ge(new ht(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,i=0,s=.1,l=100,u={}){const{size:d=256,position:h=sC}=u,p=this._renderer;this._setSize(d);const m=this._allocateTarget(),_=this._getSourceTarget(!0);i>0&&(_.texture.mipmapsAutoUpdate=!1);const v=p.autoClear,x=p.autoClearColor,E=p.autoClearDepth,T=p.autoClearStencil,L=e.background;p.autoClear=!0,p.autoClearColor=!0,p.autoClearDepth=!0,p.autoClearStencil=!0,L===null&&(e.background=p.getClearColor(rC));const b=new Um(s,l,_);return b.position.copy(h),b.update(p,e),p.autoClear=v,p.autoClearColor=x,p.autoClearDepth=E,p.autoClearStencil=T,e.background=L,i>0&&(_.texture.mipmapsAutoUpdate=!0,this._blur(m,i)),this._applyPMREM(m),m}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=l1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=o1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,i){return i>0?1-Math.sqrt(1-e/i):0}_setSize(e){this._cubeSize=Math.max(s1,RE(e))}_fromTexture(e,i){e.mapping===Go||e.mapping===sc?this._setSize(e.image.length===0?s1:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const s=i||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(s),s}_allocateTarget(){const e=this._cubeSize,i=r1(e,!1,!1),s=Math.log2(e)-nC;for(let l=0;l<=s;l++)i.texture.mipmaps.push({width:e>>l,height:e>>l});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(e=!1){const i=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==i||e&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=r1(i,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,i,s){const l=this._boxMesh,u=this._cubeCamera;l.material=s,u.renderTarget=e,u.activeMipmapLevel=i;const d=e.width>>i;e.viewport.set(0,0,d,d),u.update(this._renderer,l),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let i;e.mapping===Go||e.mapping===sc?(this._cubemapMaterial===null&&(this._cubemapMaterial=l1()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=o1()),i=this._equirectMaterial),i.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=oC(),this._integrationMaterial=lC());const i=this._cubeSize,s=e.texture.mipmaps.length-1,l=this._ggxMaterial.uniforms;l.envMap.value=this._sourceTarget.texture;const u=this._integrationMaterial.uniforms;u.envMap.value=this._sourceTarget.texture,u.sourceLod.value=Math.log2(i/SS);for(let d=0;d<=s;d++){const h=Tf.lodToRoughness(d,s);if(d>s-aC)u.roughness.value=h,this._renderCube(e,d,this._integrationMaterial);else{const p=h>0?Math.log2(i)+.5*Math.log2(6/(_S*Math.pow(h,4)))+.5:0;l.roughness.value=h,l.lodBias.value=p,this._renderCube(e,d,this._ggxMaterial)}}}_blur(e,i){this._blurMaterial===null&&(this._blurMaterial=cC());const s=this._blurMaterial,l=s.uniforms,u=this._sourceTarget;l.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,l.envMap.value=u.texture,this._renderCube(e,0,s),l.envMap.value=e.texture,this._renderCube(u,0,s)}}function r1(o,e,i){return new s0(o,{minFilter:Ys,generateMipmaps:e,type:di,colorSpace:Sf,depthBuffer:i})}function hc(o,e,i){return new ui({name:o,uniforms:e,vertexShader:Nt.cube_vert,fragmentShader:i,side:fi,blending:Ar,depthTest:!1,depthWrite:!1})}function oC(){return hc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_S}u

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
	`)}function lC(){return hc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:SS}},`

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
	`)}function cC(){return hc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${iC}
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
	`)}function o1(){return hc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function l1(){return hc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function uC(o){let e=new WeakMap,i=new WeakMap,s=null;function l(x,E=!1){return x==null?null:E?d(x):u(x)}function u(x){if(x&&x.isTexture){const E=x.mapping;if(E===fp||E===dp)if(e.has(x)){const T=e.get(x).texture;return h(T,x.mapping)}else{const T=x.image;if(T&&T.height>0){const L=new s0(T.height);return L.fromEquirectangularTexture(o,x),e.set(x,L),x.addEventListener("dispose",m),h(L.texture,x.mapping)}else return null}}return x}function d(x){if(x&&x.isTexture&&x.isPMREMTexture!==!0){const E=x.mapping,T=E===fp||E===dp,L=E===Go||E===sc;if(T||L){let b=i.get(x);const M=b!==void 0?b.texture.pmremVersion:0;if(x.isRenderTargetTexture&&x.pmremVersion!==M)return s===null&&(s=new Tf(o)),b=T?s.fromEquirectangular(x,b):s.fromCubemap(x,b),b.texture.pmremVersion=x.pmremVersion,i.set(x,b),b.texture;if(b!==void 0)return b.texture;{const A=x.image;return T&&A&&A.height>0||L&&A&&p(A)?(s===null&&(s=new Tf(o)),b=T?s.fromEquirectangular(x):s.fromCubemap(x),b.texture.pmremVersion=x.pmremVersion,i.set(x,b),x.addEventListener("dispose",_),b.texture):null}}}return x}function h(x,E){return E===fp?x.mapping=Go:E===dp&&(x.mapping=sc),x}function p(x){let E=0;const T=6;for(let L=0;L<T;L++)x[L]!==void 0&&E++;return E===T}function m(x){const E=x.target;E.removeEventListener("dispose",m);const T=e.get(E);T!==void 0&&(e.delete(E),T.dispose())}function _(x){const E=x.target;E.removeEventListener("dispose",_);const T=i.get(E);T!==void 0&&(i.delete(E),T.dispose())}function v(){e=new WeakMap,i=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:l,dispose:v}}function fC(o){const e={};function i(s){if(e[s]!==void 0)return e[s];const l=o.getExtension(s);return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&mf("WebGLRenderer: "+s+" extension not supported."),l}}}function dC(o,e,i,s){const l={},u=new WeakMap,d=new FinalizationRegistry(T=>delete l[T]);function h(T){p(T.target)}function p(T){T.index!==null&&e.remove(T.index);for(const b in T.attributes)e.remove(T.attributes[b]);T.removeEventListener("dispose",h),delete l[T.id],d.unregister(T);const L=u.get(T);L&&(e.remove(L),u.delete(T)),s.releaseStatesOfGeometry(T),T.isInstancedBufferGeometry===!0&&delete T._maxInstanceCount,i.memory.geometries--}function m(T,L){return l[L.id]!==void 0||(L.addEventListener("dispose",h),l[L.id]=new WeakRef(L),d.register(L,L.id,L),i.memory.geometries++),L}function _(T){const L=T.attributes;for(const b in L)e.update(L[b],o.ARRAY_BUFFER)}function v(T){const L=T.index,b=T.attributes.position;let M=0;if(b===void 0)return;const A=L!==null?L.array.length:b.array.length/3-1,P=b.count>=65535?rS:sS,w=new P(Math.ceil(A/3)*6,1),z=w.array;if(L!==null){const y=L.array;M=L.version;for(let C=0,B=0;C<A;C+=3){const I=y[C+0],V=y[C+1],H=y[C+2];z[B++]=I,z[B++]=V,z[B++]=V,z[B++]=H,z[B++]=H,z[B++]=I}}else{M=b.version;for(let y=0,C=0;y<A;y+=3){const B=y+0,I=y+1,V=y+2;z[C++]=B,z[C++]=I,z[C++]=I,z[C++]=V,z[C++]=V,z[C++]=B}}w.version=M;const R=u.get(T);R&&e.remove(R),u.set(T,w)}function x(T){const L=u.get(T);if(L){const b=T.index;b!==null&&L.version<b.version&&v(T)}else v(T);return u.get(T)}function E(){for(const T in l){const L=l[T].deref();L!==void 0&&p(L)}}return{get:m,update:_,getWireframeAttribute:x,dispose:E}}function hC(o,e,i){let s;function l(v){s=v}let u,d;function h(v){u=v.type,d=v.bytesPerElement}function p(v,x){o.drawElements(s,x,u,v*d),i.update(x,s,1)}function m(v,x,E){E!==0&&(o.drawElementsInstanced(s,x,u,v*d,E),i.update(x,s,E))}function _(v,x,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,x,0,u,v,0,E);let L=0;for(let b=0;b<E;b++)L+=x[b];i.update(L,s,1)}this.setMode=l,this.setIndex=h,this.render=p,this.renderInstances=m,this.renderMultiDraw=_}function pC(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(u,d,h){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=h*(u/3);break;case o.LINES:i.lines+=h*(u/2);break;case o.LINE_STRIP:i.lines+=h*(u-1);break;case o.LINE_LOOP:i.lines+=h*u;break;case o.POINTS:i.points+=h*u;break;default:qt("WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function mC(o,e,i){const s=new WeakMap,l=new pn;function u(d,h,p){const m=d.morphTargetInfluences,_=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,v=_!==void 0?_.length:0;let x=s.get(h);if(x===void 0||x.count!==v){let I=function(){C.dispose(),s.delete(h),h.removeEventListener("dispose",I)};var E=I;x!==void 0&&x.texture.dispose();const T=h.morphAttributes.position!==void 0,L=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,M=h.morphAttributes.position||[],A=h.morphAttributes.normal||[],P=h.morphAttributes.color||[];let w=0;T===!0&&(w=1),L===!0&&(w=2),b===!0&&(w=3);let z=h.attributes.position.count*w,R=1;z>e.maxTextureSize&&(R=Math.ceil(z/e.maxTextureSize),z=e.maxTextureSize);const y=new Float32Array(z*R*4*v),C=new nS(y,z,R,v);C.type=va,C.needsUpdate=!0;const B=w*4;for(let V=0;V<v;V++){const H=M[V],k=A[V],j=P[V],Q=z*R*4*V;for(let W=0;W<H.count;W++){const q=W*B;T===!0&&(l.fromBufferAttribute(H,W),y[Q+q+0]=l.x,y[Q+q+1]=l.y,y[Q+q+2]=l.z,y[Q+q+3]=0),L===!0&&(l.fromBufferAttribute(k,W),y[Q+q+4]=l.x,y[Q+q+5]=l.y,y[Q+q+6]=l.z,y[Q+q+7]=0),b===!0&&(l.fromBufferAttribute(j,W),y[Q+q+8]=l.x,y[Q+q+9]=l.y,y[Q+q+10]=l.z,y[Q+q+11]=j.itemSize===4?l.w:1)}}x={count:v,texture:C,size:new rt(z,R)},s.set(h,x),h.addEventListener("dispose",I)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let T=0;for(let b=0;b<m.length;b++)T+=m[b];const L=h.morphTargetsRelative?1:1-T;p.getUniforms().setValue(o,"morphTargetBaseInfluence",L),p.getUniforms().setValue(o,"morphTargetInfluences",m)}p.getUniforms().setValue(o,"morphTargetsTexture",x.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:u}}function gC(o,e,i,s,l){let u=new WeakMap;function d(m){const _=l.render.frame,v=m.geometry,x=e.get(m,v);if(u.get(x)!==_&&(e.update(x),u.set(x,_)),m.isInstancedMesh&&(m.hasEventListener("dispose",p)===!1&&m.addEventListener("dispose",p),u.get(m)!==_&&(i.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,o.ARRAY_BUFFER),u.set(m,_))),m.isSkinnedMesh){const E=m.skeleton;u.get(E)!==_&&(E.update(),u.set(E,_))}return x}function h(){u=new WeakMap}function p(m){const _=m.target;_.removeEventListener("dispose",p),s.releaseStatesOfObject(_),i.remove(_.instanceMatrix),_.instanceColor!==null&&i.remove(_.instanceColor)}return{update:d,dispose:h}}const vC={[Im]:"LINEAR_TONE_MAPPING",[Bm]:"REINHARD_TONE_MAPPING",[Fm]:"CINEON_TONE_MAPPING",[wf]:"ACES_FILMIC_TONE_MAPPING",[Gm]:"AGX_TONE_MAPPING",[km]:"NEUTRAL_TONE_MAPPING",[Hm]:"CUSTOM_TONE_MAPPING"};function xC(o,e,i,s,l,u){const d=new hi(e,i,{type:o,depthBuffer:l,stencilBuffer:u,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let h=null,p=null,m=null;const _=new pi;_.setAttribute("position",new on([-1,3,0,-1,-1,0,3,-1,0],3)),_.setAttribute("uv",new on([0,2,0,0,2,0],2));const v=new pS({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),x=new Ge(_,v),E=new a0(-1,1,1,-1,0,1);let T=null,L=null,b=!1,M,A=null,P=[],w=!1;this.setSize=function(z,R){d.setSize(z,R),h!==null&&h.setSize(z,R),p!==null&&p.setSize(z,R);for(let y=0;y<P.length;y++){const C=P[y];C.setSize&&C.setSize(z,R)}},this.setEffects=function(z){P=z,w=P.length>0&&P[0].isRenderPass===!0;const R=d.width,y=d.height;P.length>0&&h===null&&(h=new hi(R,y,{type:di,depthBuffer:!1,stencilBuffer:!1}),p=new hi(R,y,{type:di,depthBuffer:!1,stencilBuffer:!1}));const C=l===!0&&P.some(B=>B.needsDepthTexture===!0);C!==(d.depthTexture!==null)&&(C===!0&&m===null&&(m=new Vo(R,y),u===!0&&(m.format=Zs,m.type=ko)),d.dispose(),d.depthTexture=C?m:null,d.resolveDepthBuffer=C,d.storeMultisampledDepthBuffer=C);for(let B=0;B<P.length;B++){const I=P[B];I.setSize&&I.setSize(R,y),C&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(m)}},this.begin=function(z,R){if(b||z.toneMapping===ls&&P.length===0)return!1;if(A=R,R!==null){const y=R.width,C=R.height;(d.width!==y||d.height!==C)&&this.setSize(y,C)}return w===!1&&z.setRenderTarget(d),M=z.toneMapping,z.toneMapping=ls,!0},this.hasRenderPass=function(){return w},this.end=function(z,R){z.toneMapping=M,b=!0;let y=d,C=h;for(let B=0;B<P.length;B++){const I=P[B];I.enabled!==!1&&(I.render(z,C,y,R),I.needsSwap!==!1&&(y=C,C=C===h?p:h))}if(T!==z.outputColorSpace||L!==z.toneMapping){T=z.outputColorSpace,L=z.toneMapping,v.defines={},Bt.getTransfer(T)===$t&&(v.defines.SRGB_TRANSFER="");const B=vC[L];B&&(v.defines[B]=""),v.needsUpdate=!0}v.uniforms.tDiffuse.value=y.texture,z.setRenderTarget(A),z.render(x,E),A=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){d.dispose(),h!==null&&h.dispose(),p!==null&&p.dispose(),_.dispose(),v.dispose()}}const yS=new ni,MS=new Vo(1,1),bS=new fS(1),ES=new nS,TS=new PE,AS=new uS,c1=[],u1=[],f1=new Float32Array(16),d1=new Float32Array(9),h1=new Float32Array(4);function Ko(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let u=c1[l];if(u===void 0&&(u=new Float32Array(l),c1[l]=u),e!==0){s.toArray(u,0);for(let d=1,h=0;d!==e;++d)h+=i,o[d].toArray(u,h)}return u}function Pn(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function zn(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function Df(o,e){let i=u1[e];i===void 0&&(i=new Int32Array(e),u1[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function _C(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function SC(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Pn(i,e))return;o.uniform2fv(this.addr,e),zn(i,e)}}function yC(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(Pn(i,e))return;o.uniform3fv(this.addr,e),zn(i,e)}}function MC(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Pn(i,e))return;o.uniform4fv(this.addr,e),zn(i,e)}}function bC(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(Pn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),zn(i,e)}else{if(Pn(i,s))return;h1.set(s),o.uniformMatrix2fv(this.addr,!1,h1),zn(i,s)}}function EC(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(Pn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),zn(i,e)}else{if(Pn(i,s))return;d1.set(s),o.uniformMatrix3fv(this.addr,!1,d1),zn(i,s)}}function TC(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(Pn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),zn(i,e)}else{if(Pn(i,s))return;f1.set(s),o.uniformMatrix4fv(this.addr,!1,f1),zn(i,s)}}function AC(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function wC(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Pn(i,e))return;o.uniform2iv(this.addr,e),zn(i,e)}}function CC(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Pn(i,e))return;o.uniform3iv(this.addr,e),zn(i,e)}}function RC(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Pn(i,e))return;o.uniform4iv(this.addr,e),zn(i,e)}}function NC(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function DC(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Pn(i,e))return;o.uniform2uiv(this.addr,e),zn(i,e)}}function LC(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Pn(i,e))return;o.uniform3uiv(this.addr,e),zn(i,e)}}function UC(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Pn(i,e))return;o.uniform4uiv(this.addr,e),zn(i,e)}}function Lf(o){return o.version===0&&(o.compareFunction=K1,o.needsUpdate=!0),o}function OC(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let u;this.type===o.SAMPLER_2D_SHADOW?u=Lf(MS):u=yS,i.setTexture2D(e||u,l)}function PC(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||TS,l)}function zC(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let u;this.type===o.SAMPLER_CUBE_SHADOW?u=Lf(bS):u=AS,i.setTextureCube(e||u,l)}function IC(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||ES,l)}function BC(o){switch(o){case 5126:return _C;case 35664:return SC;case 35665:return yC;case 35666:return MC;case 35674:return bC;case 35675:return EC;case 35676:return TC;case 5124:case 35670:return AC;case 35667:case 35671:return wC;case 35668:case 35672:return CC;case 35669:case 35673:return RC;case 5125:return NC;case 36294:return DC;case 36295:return LC;case 36296:return UC;case 35678:case 36198:case 36298:case 36306:case 35682:return OC;case 35679:case 36299:case 36307:return PC;case 35680:case 36300:case 36308:case 36293:return zC;case 36289:case 36303:case 36311:case 36292:return IC}}function FC(o,e){o.uniform1fv(this.addr,e)}function HC(o,e){const i=Ko(e,this.size,2);o.uniform2fv(this.addr,i)}function GC(o,e){const i=Ko(e,this.size,3);o.uniform3fv(this.addr,i)}function kC(o,e){const i=Ko(e,this.size,4);o.uniform4fv(this.addr,i)}function VC(o,e){const i=Ko(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function jC(o,e){const i=Ko(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function XC(o,e){const i=Ko(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function WC(o,e){o.uniform1iv(this.addr,e)}function qC(o,e){o.uniform2iv(this.addr,e)}function YC(o,e){o.uniform3iv(this.addr,e)}function ZC(o,e){o.uniform4iv(this.addr,e)}function QC(o,e){o.uniform1uiv(this.addr,e)}function KC(o,e){o.uniform2uiv(this.addr,e)}function JC(o,e){o.uniform3uiv(this.addr,e)}function $C(o,e){o.uniform4uiv(this.addr,e)}function e3(o,e,i){const s=this.cache,l=e.length,u=Df(i,l);Pn(s,u)||(o.uniform1iv(this.addr,u),zn(s,u));let d;this.type===o.SAMPLER_2D_SHADOW?d=Lf(MS):d=yS;for(let h=0;h!==l;++h)i.setTexture2D(e[h]||d,u[h])}function t3(o,e,i){const s=this.cache,l=e.length,u=Df(i,l);Pn(s,u)||(o.uniform1iv(this.addr,u),zn(s,u));for(let d=0;d!==l;++d)i.setTexture3D(e[d]||TS,u[d])}function n3(o,e,i){const s=this.cache,l=e.length,u=Df(i,l);Pn(s,u)||(o.uniform1iv(this.addr,u),zn(s,u));let d;this.type===o.SAMPLER_CUBE_SHADOW?d=Lf(bS):d=AS;for(let h=0;h!==l;++h)i.setTextureCube(e[h]||d,u[h])}function i3(o,e,i){const s=this.cache,l=e.length,u=Df(i,l);Pn(s,u)||(o.uniform1iv(this.addr,u),zn(s,u));for(let d=0;d!==l;++d)i.setTexture2DArray(e[d]||ES,u[d])}function a3(o){switch(o){case 5126:return FC;case 35664:return HC;case 35665:return GC;case 35666:return kC;case 35674:return VC;case 35675:return jC;case 35676:return XC;case 5124:case 35670:return WC;case 35667:case 35671:return qC;case 35668:case 35672:return YC;case 35669:case 35673:return ZC;case 5125:return QC;case 36294:return KC;case 36295:return JC;case 36296:return $C;case 35678:case 36198:case 36298:case 36306:case 35682:return e3;case 35679:case 36299:case 36307:return t3;case 35680:case 36300:case 36308:case 36293:return n3;case 36289:case 36303:case 36311:case 36292:return i3}}class s3{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=BC(i.type)}}class r3{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=a3(i.type)}}class o3{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let u=0,d=l.length;u!==d;++u){const h=l[u];h.setValue(e,i[h.id],s)}}}const Fp=/(\w+)(\])?(\[|\.)?/g;function p1(o,e){o.seq.push(e),o.map[e.id]=e}function l3(o,e,i){const s=o.name,l=s.length;for(Fp.lastIndex=0;;){const u=Fp.exec(s),d=Fp.lastIndex;let h=u[1];const p=u[2]==="]",m=u[3];if(p&&(h=h|0),m===void 0||m==="["&&d+2===l){p1(i,m===void 0?new s3(h,o,e):new r3(h,o,e));break}else{let v=i.map[h];v===void 0&&(v=new o3(h),p1(i,v)),i=v}}}class gf{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let d=0;d<s;++d){const h=e.getActiveUniform(i,d),p=e.getUniformLocation(i,h.name);l3(h,p,this)}const l=[],u=[];for(const d of this.seq)d.type===e.SAMPLER_2D_SHADOW||d.type===e.SAMPLER_CUBE_SHADOW||d.type===e.SAMPLER_2D_ARRAY_SHADOW?l.push(d):u.push(d);l.length>0&&(this.seq=l.concat(u))}setValue(e,i,s,l){const u=this.map[i];u!==void 0&&u.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let u=0,d=i.length;u!==d;++u){const h=i[u],p=s[h.id];p.needsUpdate!==!1&&h.setValue(e,p.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,u=e.length;l!==u;++l){const d=e[l];d.id in i&&s.push(d)}return s}}function m1(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const c3=37297;let u3=0;function f3(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),u=Math.min(e+6,i.length);for(let d=l;d<u;d++){const h=d+1;s.push(`${h===e?">":" "} ${h}: ${i[d]}`)}return s.join(`
`)}const g1=new Tt;function d3(o){Bt._getMatrix(g1,Bt.workingColorSpace,o);const e=`mat3( ${g1.elements.map(i=>i.toFixed(4))} )`;switch(Bt.getTransfer(o)){case yf:return[e,"LinearTransferOETF"];case $t:return[e,"sRGBTransferOETF"];default:return bt("WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function v1(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),u=(o.getShaderInfoLog(e)||"").trim();if(s&&u==="")return"";const d=/ERROR: 0:(\d+)/.exec(u);if(d){const h=parseInt(d[1]);return i.toUpperCase()+`

`+u+`

`+f3(o.getShaderSource(e),h)}else return u}function h3(o,e){const i=d3(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const p3={[Im]:"Linear",[Bm]:"Reinhard",[Fm]:"Cineon",[wf]:"ACESFilmic",[Gm]:"AgX",[km]:"Neutral",[Hm]:"Custom"};function m3(o,e){const i=p3[e];return i===void 0?(bt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const sf=new se;function g3(){Bt.getLuminanceCoefficients(sf);const o=sf.x.toFixed(4),e=sf.y.toFixed(4),i=sf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function v3(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tc).join(`
`)}function x3(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function _3(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const u=o.getActiveAttrib(e,l),d=u.name;let h=1;u.type===o.FLOAT_MAT2&&(h=2),u.type===o.FLOAT_MAT3&&(h=3),u.type===o.FLOAT_MAT4&&(h=4),i[d]={type:u.type,location:o.getAttribLocation(e,d),locationSize:h}}return i}function tc(o){return o!==""}function x1(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function _1(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const S3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Om(o){return o.replace(S3,y3)}function y3(o,e){const i=Nt[e];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Om(i)}const M3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function S1(o){return o.replace(M3,b3)}function b3(o,e,i,s){let l="";for(let u=parseInt(e);u<parseInt(i);u++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return l}function y1(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}const E3={[uf]:"SHADOWMAP_TYPE_PCF",[ec]:"SHADOWMAP_TYPE_VSM"};function T3(o){return E3[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const A3={[sc]:"ENVMAP_MODE_REFRACTION"};function w3(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":A3[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const C3={[G1]:"ENVMAP_BLENDING_MULTIPLY",[hE]:"ENVMAP_BLENDING_MIX",[pE]:"ENVMAP_BLENDING_ADD"};function R3(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":C3[o.combine]||"ENVMAP_BLENDING_NONE"}function N3(o,e,i,s){const l=o.getContext(),u=i.defines;let d=i.vertexShader,h=i.fragmentShader;const p=T3(i),m=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",_=w3(i),v=R3(i),x=v3(i),E=x3(u),T=l.createProgram();let L,b,M=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(L=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(tc).join(`
`),L.length>0&&(L+=`
`),b=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(tc).join(`
`),b.length>0&&(b+=`
`)):(L=[y1(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tc).join(`
`),b=[y1(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+_:"",i.envMap?"#define "+v:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==ls?"#define TONE_MAPPING":"",i.toneMapping!==ls?Nt.tonemapping_pars_fragment:"",i.toneMapping!==ls?m3("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Nt.colorspace_pars_fragment,h3("linearToOutputTexel",i.outputColorSpace),g3(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(tc).join(`
`)),d=Om(d),d=x1(d,i),d=_1(d,i),h=Om(h),h=x1(h,i),h=_1(h,i),d=S1(d),h=S1(h),i.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,L=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+L,b=["#define varying in",i.glslVersion===N_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===N_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);const A=M+L+d,P=M+b+h,w=m1(l,l.VERTEX_SHADER,A),z=m1(l,l.FRAGMENT_SHADER,P);l.attachShader(T,w),l.attachShader(T,z),i.index0AttributeName!==void 0?l.bindAttribLocation(T,0,i.index0AttributeName):i.hasPositionAttribute===!0&&l.bindAttribLocation(T,0,"position"),l.linkProgram(T);function R(I){if(o.debug.checkShaderErrors){const V=l.getProgramInfoLog(T)||"",H=l.getShaderInfoLog(w)||"",k=l.getShaderInfoLog(z)||"",j=V.trim(),Q=H.trim(),W=k.trim();let q=!0,ne=!0;if(l.getProgramParameter(T,l.LINK_STATUS)===!1)if(q=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,T,w,z);else{const Z=v1(l,w,"vertex"),le=v1(l,z,"fragment");qt("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(T,l.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+j+`
`+Z+`
`+le)}else j!==""?bt("WebGLProgram: Program Info Log:",j):(Q===""||W==="")&&(ne=!1);ne&&(I.diagnostics={runnable:q,programLog:j,vertexShader:{log:Q,prefix:L},fragmentShader:{log:W,prefix:b}})}l.deleteShader(w),l.deleteShader(z),y=new gf(l,T),C=_3(l,T)}let y;this.getUniforms=function(){return y===void 0&&R(this),y};let C;this.getAttributes=function(){return C===void 0&&R(this),C};let B=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=l.getProgramParameter(T,c3)),B},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(T),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=u3++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=w,this.fragmentShader=z,this}let D3=0;class L3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,i,s){const l=this._getShaderCacheForMaterial(e);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(s)===!1&&(l.add(s),s.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new U3(e),i.set(e,s)),s}}class U3{constructor(e){this.id=D3++,this.code=e,this.usedTimes=0}}function O3(o){return o===Cr||o===xf||o===_f}function P3(o,e,i,s,l,u){const d=new iS,h=new L3,p=new Set,m=[],_=new Map,v=s.logarithmicDepthBuffer,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(y){return p.add(y),y===0?"uv":`uv${y}`}function T(y,C,B,I,V,H){const k=I.fog,j=V.geometry,Q=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?I.environment:null,W=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,q=e.get(y.envMap||Q,W),ne=x[y.type];let Z=s.precision;y.precision!==null&&(Z=s.getMaxPrecision(y.precision),Z!==y.precision&&bt("WebGLProgram.getParameters:",y.precision,"not supported, using",Z,"instead."));const le=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,be=le!==void 0?le.length:0;let Pe=0;j.morphAttributes.position!==void 0&&(Pe=1),j.morphAttributes.normal!==void 0&&(Pe=2),j.morphAttributes.color!==void 0&&(Pe=3);let lt,O,ie,Ae;if(ne){const De=Ua[ne];lt=De.vertexShader,O=De.fragmentShader}else{lt=y.vertexShader,O=y.fragmentShader;const De=h.getVertexShaderStage(y),yt=h.getFragmentShaderStage(y);h.update(y,De,yt),ie=De.id,Ae=yt.id}const Ne=o.getRenderTarget(),Te=o.state.buffers.depth.getReversed(),ke=V.isInstancedMesh===!0,ee=V.isBatchedMesh===!0,ae=!!y.map,Le=!!y.matcap,Qe=!!q,ye=Qe&&q.isPMREMTexture===!0,He=!!y.aoMap,tt=!!y.lightMap,ut=!!y.bumpMap&&y.wireframe===!1,st=!!y.normalMap,Ht=!!y.displacementMap,Kt=!!y.emissiveMap,Yt=!!y.metalnessMap,jt=!!y.roughnessMap,un=y.anisotropy>0,$=y.clearcoat>0,An=y.diffuseRoughness>0,Ee=y.dispersion>0,vt=y.retroreflectivity>0,Ve=y.iridescence>0,Xt=y.sheen>0,Je=y.transmission>0,dt=un&&!!y.anisotropyMap,G=$&&!!y.clearcoatMap,N=$&&!!y.clearcoatNormalMap,fe=$&&!!y.clearcoatRoughnessMap,ze=An&&!!y.diffuseRoughnessMap,ce=Ve&&!!y.iridescenceMap,_e=Ve&&!!y.iridescenceThicknessMap,Fe=Xt&&!!y.sheenColorMap,ve=Xt&&!!y.sheenRoughnessMap,Se=!!y.specularMap,Y=!!y.specularColorMap,F=!!y.specularIntensityMap,ue=Je&&!!y.transmissionMap,pe=Je&&!!y.thicknessMap,Oe=!!y.gradientMap,Ie=!!y.alphaMap,Ue=y.alphaTest>0,qe=!!y.alphaHash,et=!!y.extensions;let Be=ls;y.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(Be=o.toneMapping);const $e=ye?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,_t={shaderID:ne,shaderType:y.type,shaderName:y.name,vertexShader:lt,fragmentShader:O,defines:y.defines,customVertexShaderID:ie,customFragmentShaderID:Ae,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:Z,batching:ee,batchingColor:ee&&V._colorsTexture!==null,instancing:ke,instancingColor:ke&&V.instanceColor!==null,instancingMorph:ke&&V.morphTexture!==null,outputColorSpace:Ne===null?o.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:Bt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:ae,matcap:Le,envMap:Qe,envMapMode:Qe&&q.mapping,envMapPMREM:ye,envMapMaxLod:ye?$e.length-1:null,envMapSize:ye?$e[0].width:null,aoMap:He,lightMap:tt,bumpMap:ut,normalMap:st,displacementMap:Ht,emissiveMap:Kt,normalMapObjectSpace:st&&y.normalMapType===vE,normalMapTangentSpace:st&&y.normalMapType===Dm,packedNormalMap:st&&y.normalMapType===Dm&&O3(y.normalMap.format),metalnessMap:Yt,roughnessMap:jt,anisotropy:un,anisotropyMap:dt,clearcoat:$,clearcoatMap:G,clearcoatNormalMap:N,clearcoatRoughnessMap:fe,diffuseRoughness:An,diffuseRoughnessMap:ze,dispersion:Ee,retroreflection:vt,iridescence:Ve,iridescenceMap:ce,iridescenceThicknessMap:_e,sheen:Xt,sheenColorMap:Fe,sheenRoughnessMap:ve,specularMap:Se,specularColorMap:Y,specularIntensityMap:F,transmission:Je,transmissionMap:ue,thicknessMap:pe,gradientMap:Oe,opaque:y.transparent===!1&&y.blending===ic&&y.alphaToCoverage===!1,alphaMap:Ie,alphaTest:Ue,alphaHash:qe,combine:y.combine,mapUv:ae&&E(y.map.channel),aoMapUv:He&&E(y.aoMap.channel),lightMapUv:tt&&E(y.lightMap.channel),bumpMapUv:ut&&E(y.bumpMap.channel),normalMapUv:st&&E(y.normalMap.channel),displacementMapUv:Ht&&E(y.displacementMap.channel),emissiveMapUv:Kt&&E(y.emissiveMap.channel),metalnessMapUv:Yt&&E(y.metalnessMap.channel),roughnessMapUv:jt&&E(y.roughnessMap.channel),anisotropyMapUv:dt&&E(y.anisotropyMap.channel),clearcoatMapUv:G&&E(y.clearcoatMap.channel),clearcoatNormalMapUv:N&&E(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&E(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ze&&E(y.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&E(y.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&E(y.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&E(y.sheenColorMap.channel),sheenRoughnessMapUv:ve&&E(y.sheenRoughnessMap.channel),specularMapUv:Se&&E(y.specularMap.channel),specularColorMapUv:Y&&E(y.specularColorMap.channel),specularIntensityMapUv:F&&E(y.specularIntensityMap.channel),transmissionMapUv:ue&&E(y.transmissionMap.channel),thicknessMapUv:pe&&E(y.thicknessMap.channel),alphaMapUv:Ie&&E(y.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(st||un),vertexNormals:!!j.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!j.attributes.uv&&(ae||Ie),fog:!!k,useFog:y.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||j.attributes.normal===void 0&&st===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:Te,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:j.attributes.position!==void 0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:Pe,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:H.filter(De=>De.texture!==null).length,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:y.dithering,shadowMapEnabled:o.shadowMap.enabled&&B.length>0,shadowMapType:o.shadowMap.type,toneMapping:Be,decodeVideoTexture:ae&&y.map.isVideoTexture===!0&&Bt.getTransfer(y.map.colorSpace)===$t,decodeVideoTextureEmissive:Kt&&y.emissiveMap.isVideoTexture===!0&&Bt.getTransfer(y.emissiveMap.colorSpace)===$t,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ia,flipSided:y.side===fi,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:et&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&y.extensions.multiDraw===!0||ee)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return _t.vertexUv1s=p.has(1),_t.vertexUv2s=p.has(2),_t.vertexUv3s=p.has(3),p.clear(),_t}function L(y){const C=[];if(y.shaderID?C.push(y.shaderID):(C.push(y.customVertexShaderID),C.push(y.customFragmentShaderID)),y.defines!==void 0)for(const B in y.defines)C.push(B),C.push(y.defines[B]);return y.isRawShaderMaterial===!1&&(b(C,y),M(C,y),C.push(o.outputColorSpace)),C.push(y.customProgramCacheKey),C.join()}function b(y,C){y.push(C.precision),y.push(C.outputColorSpace),y.push(C.envMapMode),y.push(C.envMapPMREM),y.push(C.envMapMaxLod),y.push(C.envMapSize),y.push(C.mapUv),y.push(C.alphaMapUv),y.push(C.lightMapUv),y.push(C.aoMapUv),y.push(C.bumpMapUv),y.push(C.normalMapUv),y.push(C.displacementMapUv),y.push(C.emissiveMapUv),y.push(C.metalnessMapUv),y.push(C.roughnessMapUv),y.push(C.anisotropyMapUv),y.push(C.clearcoatMapUv),y.push(C.clearcoatNormalMapUv),y.push(C.clearcoatRoughnessMapUv),y.push(C.diffuseRoughnessMapUv),y.push(C.iridescenceMapUv),y.push(C.iridescenceThicknessMapUv),y.push(C.sheenColorMapUv),y.push(C.sheenRoughnessMapUv),y.push(C.specularMapUv),y.push(C.specularColorMapUv),y.push(C.specularIntensityMapUv),y.push(C.transmissionMapUv),y.push(C.thicknessMapUv),y.push(C.combine),y.push(C.fogExp2),y.push(C.sizeAttenuation),y.push(C.morphTargetsCount),y.push(C.numSunLights),y.push(C.numDirLights),y.push(C.numPointLights),y.push(C.numSpotLights),y.push(C.numSpotLightMaps),y.push(C.numHemiLights),y.push(C.numRectAreaLights),y.push(C.numSunLightShadows),y.push(C.numDirLightShadows),y.push(C.numPointLightShadows),y.push(C.numSpotLightShadows),y.push(C.numSpotLightShadowsWithMaps),y.push(C.numLightProbes),y.push(C.numLightProbeGrids),y.push(C.shadowMapType),y.push(C.toneMapping),y.push(C.numClippingPlanes),y.push(C.numClipIntersection),y.push(C.depthPacking)}function M(y,C){d.disableAll(),C.instancing&&d.enable(0),C.instancingColor&&d.enable(1),C.instancingMorph&&d.enable(2),C.matcap&&d.enable(3),C.envMap&&d.enable(4),C.normalMapObjectSpace&&d.enable(5),C.normalMapTangentSpace&&d.enable(6),C.clearcoat&&d.enable(7),C.iridescence&&d.enable(8),C.alphaTest&&d.enable(9),C.vertexColors&&d.enable(10),C.vertexAlphas&&d.enable(11),C.vertexUv1s&&d.enable(12),C.vertexUv2s&&d.enable(13),C.vertexUv3s&&d.enable(14),C.vertexTangents&&d.enable(15),C.anisotropy&&d.enable(16),C.alphaHash&&d.enable(17),C.batching&&d.enable(18),C.dispersion&&d.enable(19),C.retroreflection&&d.enable(24),C.diffuseRoughness&&d.enable(25),C.batchingColor&&d.enable(20),C.gradientMap&&d.enable(21),C.packedNormalMap&&d.enable(22),C.vertexNormals&&d.enable(23),y.push(d.mask),d.disableAll(),C.fog&&d.enable(0),C.useFog&&d.enable(1),C.flatShading&&d.enable(2),C.logarithmicDepthBuffer&&d.enable(3),C.reversedDepthBuffer&&d.enable(4),C.skinning&&d.enable(5),C.morphTargets&&d.enable(6),C.morphNormals&&d.enable(7),C.morphColors&&d.enable(8),C.premultipliedAlpha&&d.enable(9),C.shadowMapEnabled&&d.enable(10),C.doubleSided&&d.enable(11),C.flipSided&&d.enable(12),C.useDepthPacking&&d.enable(13),C.dithering&&d.enable(14),C.transmission&&d.enable(15),C.sheen&&d.enable(16),C.opaque&&d.enable(17),C.pointsUvs&&d.enable(18),C.decodeVideoTexture&&d.enable(19),C.decodeVideoTextureEmissive&&d.enable(20),C.alphaToCoverage&&d.enable(21),C.numLightProbeGrids>0&&d.enable(22),C.hasPositionAttribute&&d.enable(23),y.push(d.mask)}function A(y){const C=x[y.type];let B;if(C){const I=Ua[C];B=Xo.clone(I.uniforms)}else B=y.uniforms;return B}function P(y,C){let B=_.get(C);return B!==void 0?++B.usedTimes:(B=new N3(o,C,y,l),m.push(B),_.set(C,B)),B}function w(y){if(--y.usedTimes===0){const C=m.indexOf(y);m[C]=m[m.length-1],m.pop(),_.delete(y.cacheKey),y.destroy()}}function z(y){h.remove(y)}function R(){h.dispose()}return{getParameters:T,getProgramCacheKey:L,getUniforms:A,acquireProgram:P,releaseProgram:w,releaseShaderCache:z,programs:m,dispose:R}}function z3(){let o=new WeakMap;function e(d){return o.has(d)}function i(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function s(d){o.delete(d)}function l(d,h,p){o.get(d)[h]=p}function u(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:u}}function I3(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.materialVariant!==e.materialVariant?o.materialVariant-e.materialVariant:o.z!==e.z?o.z-e.z:o.id-e.id}function M1(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function b1(){const o=[];let e=0;const i=[],s=[],l=[];function u(){e=0,i.length=0,s.length=0,l.length=0}function d(x){let E=0;return x.isInstancedMesh&&(E+=2),x.isSkinnedMesh&&(E+=1),E}function h(x,E,T,L,b,M){let A=o[e];return A===void 0?(A={id:x.id,object:x,geometry:E,material:T,materialVariant:d(x),groupOrder:L,renderOrder:x.renderOrder,z:b,group:M},o[e]=A):(A.id=x.id,A.object=x,A.geometry=E,A.material=T,A.materialVariant=d(x),A.groupOrder=L,A.renderOrder=x.renderOrder,A.z=b,A.group=M),e++,A}function p(x,E,T,L,b,M,A){A.reversedDepth===!0&&(b=-b);const P=h(x,E,T,L,b,M);T.transmission>0?s.push(P):T.transparent===!0?l.push(P):i.push(P)}function m(x,E,T,L,b,M){const A=h(x,E,T,L,b,M);T.transmission>0?s.unshift(A):T.transparent===!0?l.unshift(A):i.unshift(A)}function _(x,E){i.length>1&&i.sort(x||I3),s.length>1&&s.sort(E||M1),l.length>1&&l.sort(E||M1)}function v(){for(let x=e,E=o.length;x<E;x++){const T=o[x];if(T.id===null)break;T.id=null,T.object=null,T.geometry=null,T.material=null,T.group=null}}return{opaque:i,transmissive:s,transparent:l,init:u,push:p,unshift:m,finish:v,sort:_}}function B3(){let o=new WeakMap;function e(s,l){const u=o.get(s);let d;return u===void 0?(d=new b1,o.set(s,[d])):l>=u.length?(d=new b1,u.push(d)):d=u[l],d}function i(){o=new WeakMap}return{get:e,dispose:i}}function F3(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={direction:new se,color:new Et};break;case"SpotLight":i={position:new se,direction:new se,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new se,color:new Et,distance:0,decay:0};break;case"HemisphereLight":i={direction:new se,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":i={color:new Et,position:new se,halfWidth:new se,halfHeight:new se};break}return o[e.id]=i,i}}}function H3(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let G3=0;function k3(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function V3(o){const e=new F3,i=H3(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new se);const l=new se,u=new rn,d=new rn;function h(m){let _=0,v=0,x=0;for(let H=0;H<9;H++)s.probe[H].set(0,0,0);let E=0,T=0,L=0,b=0,M=0,A=0,P=0,w=0,z=0,R=0,y=0,C=0,B=0,I=0;m.sort(k3);for(let H=0,k=m.length;H<k;H++){const j=m[H],Q=j.color,W=j.intensity,q=j.distance;let ne=null;if(j.shadow&&j.shadow.map&&(j.shadow.map.texture.format===Cr?ne=j.shadow.map.texture:ne=j.shadow.map.depthTexture||j.shadow.map.texture),j.isAmbientLight)_+=Q.r*W,v+=Q.g*W,x+=Q.b*W;else if(j.isLightProbe){for(let Z=0;Z<9;Z++)s.probe[Z].addScaledVector(j.sh.coefficients[Z],W);I++}else if(j.isSunLight){const Z=e.get(j);if(Z.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){const le=j.shadow,be=i.get(j);be.shadowIntensity=le.intensity,be.shadowBias=le.bias,be.shadowNormalBias=le.normalBias,be.shadowRadius=le.radius,be.shadowMapSize.copy(le.mapSize).multiply(le.getFrameExtents()),s.sunShadow[T]=be,s.sunShadowMap[T]=ne;const Pe=le.getViewportCount();for(let lt=0;lt<Pe;lt++)s.sunShadowMatrix[L+lt]=le.getMatrix(lt),s.sunShadowCascade[L+lt]=le._cascadeData[lt];L+=Pe,T++}s.sun[E]=Z,E++}else if(j.isDirectionalLight){const Z=e.get(j);if(Z.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){const le=j.shadow,be=i.get(j);be.shadowIntensity=le.intensity,be.shadowBias=le.bias,be.shadowNormalBias=le.normalBias,be.shadowRadius=le.radius,be.shadowMapSize=le.mapSize,s.directionalShadow[b]=be,s.directionalShadowMap[b]=ne,s.directionalShadowMatrix[b]=j.shadow.matrix,z++}s.directional[b]=Z,b++}else if(j.isSpotLight){const Z=e.get(j);Z.position.setFromMatrixPosition(j.matrixWorld),Z.color.copy(Q).multiplyScalar(W),Z.distance=q,Z.coneCos=Math.cos(j.angle),Z.penumbraCos=Math.cos(j.angle*(1-j.penumbra)),Z.decay=j.decay,s.spot[A]=Z;const le=j.shadow;if(j.map&&(s.spotLightMap[C]=j.map,C++,le.updateMatrices(j),j.castShadow&&B++),s.spotLightMatrix[A]=le.matrix,j.castShadow){const be=i.get(j);be.shadowIntensity=le.intensity,be.shadowBias=le.bias,be.shadowNormalBias=le.normalBias,be.shadowRadius=le.radius,be.shadowMapSize=le.mapSize,s.spotShadow[A]=be,s.spotShadowMap[A]=ne,y++}A++}else if(j.isRectAreaLight){const Z=e.get(j);Z.color.copy(Q).multiplyScalar(W),Z.halfWidth.set(j.width*.5,0,0),Z.halfHeight.set(0,j.height*.5,0),s.rectArea[P]=Z,P++}else if(j.isPointLight){const Z=e.get(j);if(Z.color.copy(j.color).multiplyScalar(j.intensity),Z.distance=j.distance,Z.decay=j.decay,j.castShadow){const le=j.shadow,be=i.get(j);be.shadowIntensity=le.intensity,be.shadowBias=le.bias,be.shadowNormalBias=le.normalBias,be.shadowRadius=le.radius,be.shadowMapSize=le.mapSize,be.shadowCameraNear=le.camera.near,be.shadowCameraFar=le.camera.far,s.pointShadow[M]=be,s.pointShadowMap[M]=ne,s.pointShadowMatrix[M]=j.shadow.matrix,R++}s.point[M]=Z,M++}else if(j.isHemisphereLight){const Z=e.get(j);Z.skyColor.copy(j.color).multiplyScalar(W),Z.groundColor.copy(j.groundColor).multiplyScalar(W),s.hemi[w]=Z,w++}}P>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ke.LTC_FLOAT_1,s.rectAreaLTC2=Ke.LTC_FLOAT_2):(s.rectAreaLTC1=Ke.LTC_HALF_1,s.rectAreaLTC2=Ke.LTC_HALF_2)),s.ambient[0]=_,s.ambient[1]=v,s.ambient[2]=x;const V=s.hash;(V.sunLength!==E||V.directionalLength!==b||V.pointLength!==M||V.spotLength!==A||V.rectAreaLength!==P||V.hemiLength!==w||V.numSunShadows!==T||V.numDirectionalShadows!==z||V.numPointShadows!==R||V.numSpotShadows!==y||V.numSpotMaps!==C||V.numLightProbes!==I)&&(s.sun.length=E,s.directional.length=b,s.spot.length=A,s.rectArea.length=P,s.point.length=M,s.hemi.length=w,s.sunShadow.length=T,s.sunShadowMap.length=T,s.sunShadowMatrix.length=L,s.sunShadowCascade.length=L,s.directionalShadow.length=z,s.directionalShadowMap.length=z,s.directionalShadowMatrix.length=z,s.pointShadow.length=R,s.pointShadowMap.length=R,s.pointShadowMatrix.length=R,s.spotShadow.length=y,s.spotShadowMap.length=y,s.spotLightMatrix.length=y+C-B,s.spotLightMap.length=C,s.numSpotLightShadowsWithMaps=B,s.numLightProbes=I,V.sunLength=E,V.directionalLength=b,V.pointLength=M,V.spotLength=A,V.rectAreaLength=P,V.hemiLength=w,V.numSunShadows=T,V.numDirectionalShadows=z,V.numPointShadows=R,V.numSpotShadows=y,V.numSpotMaps=C,V.numLightProbes=I,s.version=G3++)}function p(m,_){let v=0,x=0,E=0,T=0,L=0,b=0;const M=_.matrixWorldInverse;for(let A=0,P=m.length;A<P;A++){const w=m[A];if(w.isSunLight){const z=s.sun[v];z.direction.setFromMatrixPosition(w.matrixWorld),z.direction.transformDirection(M),v++}else if(w.isDirectionalLight){const z=s.directional[x];z.direction.setFromMatrixPosition(w.matrixWorld),l.setFromMatrixPosition(w.target.matrixWorld),z.direction.sub(l),z.direction.transformDirection(M),x++}else if(w.isSpotLight){const z=s.spot[T];z.position.setFromMatrixPosition(w.matrixWorld),z.position.applyMatrix4(M),z.direction.setFromMatrixPosition(w.matrixWorld),l.setFromMatrixPosition(w.target.matrixWorld),z.direction.sub(l),z.direction.transformDirection(M),T++}else if(w.isRectAreaLight){const z=s.rectArea[L];z.position.setFromMatrixPosition(w.matrixWorld),z.position.applyMatrix4(M),d.identity(),u.copy(w.matrixWorld),u.premultiply(M),d.extractRotation(u),z.halfWidth.set(w.width*.5,0,0),z.halfHeight.set(0,w.height*.5,0),z.halfWidth.applyMatrix4(d),z.halfHeight.applyMatrix4(d),L++}else if(w.isPointLight){const z=s.point[E];z.position.setFromMatrixPosition(w.matrixWorld),z.position.applyMatrix4(M),E++}else if(w.isHemisphereLight){const z=s.hemi[b];z.direction.setFromMatrixPosition(w.matrixWorld),z.direction.transformDirection(M),b++}}}return{setup:h,setupView:p,state:s}}function E1(o){const e=new V3(o),i=[],s=[],l=[];function u(v){_.camera=v,i.length=0,s.length=0,l.length=0}function d(v){v.isLightProbeGrid?l.push(v):i.push(v)}function h(v){s.push(v)}function p(){e.setup(i),l.sort((v,x)=>v.priority-x.priority||v.id-x.id)}function m(v){e.setupView(i,v)}const _={lightsArray:i,shadowsArray:s,lightProbeGridArray:l,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:u,state:_,setupLights:p,setupLightsView:m,pushLight:d,pushShadow:h}}function j3(o){let e=new WeakMap;function i(l,u=0){const d=e.get(l);let h;return d===void 0?(h=new E1(o),e.set(l,[h])):u>=d.length?(h=new E1(o),d.push(h)):h=d[u],h}function s(){e=new WeakMap}return{get:i,dispose:s}}const X3=`void main() {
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
}`,q3=[new se(1,0,0),new se(-1,0,0),new se(0,1,0),new se(0,-1,0),new se(0,0,1),new se(0,0,-1)],Y3=[new se(0,-1,0),new se(0,-1,0),new se(0,0,1),new se(0,0,-1),new se(0,-1,0),new se(0,-1,0)],T1=new rn,$l=new se,Hp=new se;function Z3(o,e,i){let s=new cc;const l=new rt,u=new rt,d=new pn,h=new sT,p=new rT,m={},_=i.maxTextureSize,v={[wr]:fi,[fi]:wr,[ia]:ia},x=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:X3,fragmentShader:W3}),E=x.clone();E.defines.HORIZONTAL_PASS=1;const T=new pi;T.setAttribute("position",new us(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const L=new Ge(T,x),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uf;let M=this.type;this.render=function(R,y,C){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||R.length===0)return;this.type===B1&&(bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=uf);const B=o.getRenderTarget(),I=o.getActiveCubeFace(),V=o.getActiveMipmapLevel(),H=o.state;H.setBlending(Ar),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const k=M!==this.type;k&&y.traverse(function(j){j.material&&(Array.isArray(j.material)?j.material.forEach(Q=>Q.needsUpdate=!0):j.material.needsUpdate=!0)});for(let j=0,Q=R.length;j<Q;j++){const W=R[j],q=W.shadow;if(q===void 0){bt("WebGLShadowMap:",W,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;l.copy(q.mapSize);const ne=q.getFrameExtents();l.multiply(ne),u.copy(q.mapSize),(l.x>_||l.y>_)&&(l.x>_&&(u.x=Math.floor(_/ne.x),l.x=u.x*ne.x,q.mapSize.x=u.x),l.y>_&&(u.y=Math.floor(_/ne.y),l.y=u.y*ne.y,q.mapSize.y=u.y));const Z=o.state.buffers.depth.getReversed();if(q.camera._reversedDepth=Z,q.map===null||k===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===ec){if(W.isPointLight){bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new hi(l.x,l.y,{format:Cr,type:di,minFilter:Ei,magFilter:Ei,generateMipmaps:!1}),q.map.texture.name=W.name+".shadowMap",q.map.depthTexture=new Vo(l.x,l.y,va),q.map.depthTexture.name=W.name+".shadowMapDepth",q.map.depthTexture.format=Ks,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Kn,q.map.depthTexture.magFilter=Kn}else W.isPointLight?(q.map=new s0(l.x),q.map.depthTexture=new fS(l.x,za)):(q.map=new hi(l.x,l.y),q.map.depthTexture=new Vo(l.x,l.y,za)),q.map.depthTexture.name=W.name+".shadowMap",q.map.depthTexture.format=Ks,this.type===uf?(q.map.depthTexture.compareFunction=Z?Q1:Z1,q.map.depthTexture.minFilter=Ei,q.map.depthTexture.magFilter=Ei):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Kn,q.map.depthTexture.magFilter=Kn);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==l.x||q.map.height!==l.y)&&q.map.setSize(l.x,l.y);const le=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();W.isPointLight!==!0&&q.updateMatrices(W,C);const be=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:C.layers;for(let Pe=0;Pe<le;Pe++){const lt=q.getCamera(Pe);if(W.isPointLight){const O=q.camera,ie=q.matrix,Ae=W.distance||O.far;Ae!==O.far&&(O.far=Ae,O.updateProjectionMatrix()),$l.setFromMatrixPosition(W.matrixWorld),O.position.copy($l),Hp.copy(O.position),Hp.add(q3[Pe]),O.up.copy(Y3[Pe]),O.lookAt(Hp),O.updateMatrixWorld(),ie.makeTranslation(-$l.x,-$l.y,-$l.z),T1.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),q._frustum.setFromProjectionMatrix(T1,O.coordinateSystem,O.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)o.setRenderTarget(q.map,Pe),o.clear();else{Pe===0&&(o.setRenderTarget(q.map),o.clear());const O=q.getViewport(Pe);d.set(u.x*O.x,u.y*O.y,u.x*O.z,u.y*O.w),H.viewport(d)}s=q.getFrustum(Pe),w(y,C,lt,W,be,this.type)}q.isPointLightShadow!==!0&&this.type===ec&&A(q,C),q.needsUpdate=!1}M=this.type,b.needsUpdate=!1,o.setRenderTarget(B,I,V)};function A(R,y){const C=e.update(L);x.defines.VSM_SAMPLES!==R.blurSamples&&(x.defines.VSM_SAMPLES=R.blurSamples,E.defines.VSM_SAMPLES=R.blurSamples,x.needsUpdate=!0,E.needsUpdate=!0),R.mapPass===null?R.mapPass=new hi(l.x,l.y,{format:Cr,type:di}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),x.uniforms.shadow_pass.value=R.map.depthTexture,x.uniforms.resolution.value.set(R.map.width,R.map.height),x.uniforms.radius.value=R.radius,o.setRenderTarget(R.mapPass),o.clear(),o.renderBufferDirect(y,null,C,x,L,null),E.uniforms.shadow_pass.value=R.mapPass.texture,E.uniforms.resolution.value.set(R.map.width,R.map.height),E.uniforms.radius.value=R.radius,o.setRenderTarget(R.map),o.clear(),o.renderBufferDirect(y,null,C,E,L,null)}function P(R,y,C,B){let I=null;const V=C.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(V!==void 0)I=V;else if(I=C.isPointLight===!0?p:h,o.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){const H=I.uuid,k=y.uuid;let j=m[H];j===void 0&&(j={},m[H]=j);let Q=j[k];Q===void 0&&(Q=I.clone(),j[k]=Q,y.addEventListener("dispose",z)),I=Q}if(I.visible=y.visible,I.wireframe=y.wireframe,B===ec?I.side=y.shadowSide!==null?y.shadowSide:y.side:I.side=y.shadowSide!==null?y.shadowSide:v[y.side],I.alphaMap=y.alphaMap,I.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,I.map=y.map,I.clipShadows=y.clipShadows,I.clippingPlanes=y.clippingPlanes,I.clipIntersection=y.clipIntersection,I.displacementMap=y.displacementMap,I.displacementScale=y.displacementScale,I.displacementBias=y.displacementBias,I.wireframeLinewidth=y.wireframeLinewidth,I.linewidth=y.linewidth,C.isPointLight===!0&&I.isMeshDistanceMaterial===!0){const H=o.properties.get(I);H.light=C}return I}function w(R,y,C,B,I,V){if(R.visible===!1)return;if(R.layers.test(I)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&V===ec)&&(!R.frustumCulled||R.intersectsFrustum(s))){R.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,R.matrixWorld);const j=e.update(R),Q=R.material;if(Array.isArray(Q)){const W=j.groups;for(let q=0,ne=W.length;q<ne;q++){const Z=W[q],le=Q[Z.materialIndex];if(le&&le.visible){const be=P(R,le,B,V);R.onBeforeShadow(o,R,y,C,j,be,Z),o.renderBufferDirect(C,null,j,be,R,Z),R.onAfterShadow(o,R,y,C,j,be,Z)}}}else if(Q.visible){const W=P(R,Q,B,V);R.onBeforeShadow(o,R,y,C,j,W,null),o.renderBufferDirect(C,null,j,W,R,null),R.onAfterShadow(o,R,y,C,j,W,null)}}const k=R.children;for(let j=0,Q=k.length;j<Q;j++)w(k[j],y,C,B,I,V)}function z(R){R.target.removeEventListener("dispose",z);for(const C in m){const B=m[C],I=R.target.uuid;I in B&&(B[I].dispose(),delete B[I])}}}function Q3(o,e){function i(){let F=!1;const ue=new pn;let pe=null;const Oe=new pn(0,0,0,0);return{setMask:function(Ie){pe!==Ie&&!F&&(o.colorMask(Ie,Ie,Ie,Ie),pe=Ie)},setLocked:function(Ie){F=Ie},setClear:function(Ie,Ue,qe,et,Be){Be===!0&&(Ie*=et,Ue*=et,qe*=et),ue.set(Ie,Ue,qe,et),Oe.equals(ue)===!1&&(o.clearColor(Ie,Ue,qe,et),Oe.copy(ue))},reset:function(){F=!1,pe=null,Oe.set(-1,0,0,0)}}}function s(){let F=!1,ue=!1,pe=null,Oe=null,Ie=null;return{setReversed:function(Ue){if(ue!==Ue){const qe=e.get("EXT_clip_control");Ue?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),ue=Ue;const et=Ie;Ie=null,this.setClear(et)}},getReversed:function(){return ue},setTest:function(Ue){Ue?Te(o.DEPTH_TEST):ke(o.DEPTH_TEST)},setMask:function(Ue){pe!==Ue&&!F&&(o.depthMask(Ue),pe=Ue)},setFunc:function(Ue){if(ue&&(Ue=wE[Ue]),Oe!==Ue){switch(Ue){case qp:o.depthFunc(o.NEVER);break;case Yp:o.depthFunc(o.ALWAYS);break;case Zp:o.depthFunc(o.LESS);break;case ac:o.depthFunc(o.LEQUAL);break;case Qp:o.depthFunc(o.EQUAL);break;case Kp:o.depthFunc(o.GEQUAL);break;case Jp:o.depthFunc(o.GREATER);break;case $p:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Oe=Ue}},setLocked:function(Ue){F=Ue},setClear:function(Ue){Ie!==Ue&&(Ie=Ue,ue&&(Ue=1-Ue),o.clearDepth(Ue))},reset:function(){F=!1,pe=null,Oe=null,Ie=null,ue=!1}}}function l(){let F=!1,ue=null,pe=null,Oe=null,Ie=null,Ue=null,qe=null,et=null,Be=null;return{setTest:function($e){F||($e?Te(o.STENCIL_TEST):ke(o.STENCIL_TEST))},setMask:function($e){ue!==$e&&!F&&(o.stencilMask($e),ue=$e)},setFunc:function($e,_t,De){(pe!==$e||Oe!==_t||Ie!==De)&&(o.stencilFunc($e,_t,De),pe=$e,Oe=_t,Ie=De)},setOp:function($e,_t,De){(Ue!==$e||qe!==_t||et!==De)&&(o.stencilOp($e,_t,De),Ue=$e,qe=_t,et=De)},setLocked:function($e){F=$e},setClear:function($e){Be!==$e&&(o.clearStencil($e),Be=$e)},reset:function(){F=!1,ue=null,pe=null,Oe=null,Ie=null,Ue=null,qe=null,et=null,Be=null}}}const u=new i,d=new s,h=new l;let p={};const m=new WeakMap;let _={},v={},x={},E=new WeakMap,T=[],L=null,b=!1,M=null,A=null,P=null,w=null,z=null,R=null,y=null,C=new Et(0,0,0),B=0,I=!1,V=null,H=null,k=null,j=null,Q=null;const W=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,ne=0;const Z=o.getParameter(o.VERSION);Z.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(Z)[1]),q=ne>=1):Z.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),q=ne>=2);let le=null,be={};const Pe=o.getParameter(o.SCISSOR_BOX),lt=o.getParameter(o.VIEWPORT),O=new pn().fromArray(Pe),ie=new pn().fromArray(lt);function Ae(F,ue,pe,Oe){const Ie=new Uint8Array(4),Ue=o.createTexture();o.bindTexture(F,Ue),o.texParameteri(F,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(F,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let qe=0;qe<pe;qe++)F===o.TEXTURE_3D||F===o.TEXTURE_2D_ARRAY?o.texImage3D(ue,0,o.RGBA,1,1,Oe,0,o.RGBA,o.UNSIGNED_BYTE,Ie):o.texImage2D(ue+qe,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ie);return Ue}const Ne={};Ne[o.TEXTURE_2D]=Ae(o.TEXTURE_2D,o.TEXTURE_2D,1),Ne[o.TEXTURE_CUBE_MAP]=Ae(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[o.TEXTURE_2D_ARRAY]=Ae(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Ne[o.TEXTURE_3D]=Ae(o.TEXTURE_3D,o.TEXTURE_3D,1,1),u.setClear(0,0,0,1),d.setClear(1),h.setClear(0),Te(o.DEPTH_TEST),d.setFunc(ac),ut(!1),st(w_),Te(o.CULL_FACE),He(Ar);function Te(F){_[F]!==!0&&(o.enable(F),_[F]=!0)}function ke(F){_[F]!==!1&&(o.disable(F),_[F]=!1)}function ee(F,ue){return x[F]!==ue?(o.bindFramebuffer(F,ue),x[F]=ue,F===o.DRAW_FRAMEBUFFER&&(x[o.FRAMEBUFFER]=ue),F===o.FRAMEBUFFER&&(x[o.DRAW_FRAMEBUFFER]=ue),!0):!1}function ae(F,ue){let pe=T,Oe=!1;if(F){pe=E.get(ue),pe===void 0&&(pe=[],E.set(ue,pe));const Ie=F.textures;if(pe.length!==Ie.length||pe[0]!==o.COLOR_ATTACHMENT0){for(let Ue=0,qe=Ie.length;Ue<qe;Ue++)pe[Ue]=o.COLOR_ATTACHMENT0+Ue;pe.length=Ie.length,Oe=!0}}else pe[0]!==o.BACK&&(pe[0]=o.BACK,Oe=!0);Oe&&o.drawBuffers(pe)}function Le(F){return L!==F?(o.useProgram(F),L=F,!0):!1}const Qe={[zo]:o.FUNC_ADD,[Q2]:o.FUNC_SUBTRACT,[K2]:o.FUNC_REVERSE_SUBTRACT};Qe[J2]=o.MIN,Qe[$2]=o.MAX;const ye={[eE]:o.ZERO,[tE]:o.ONE,[nE]:o.SRC_COLOR,[F1]:o.SRC_ALPHA,[lE]:o.SRC_ALPHA_SATURATE,[rE]:o.DST_COLOR,[aE]:o.DST_ALPHA,[iE]:o.ONE_MINUS_SRC_COLOR,[H1]:o.ONE_MINUS_SRC_ALPHA,[oE]:o.ONE_MINUS_DST_COLOR,[sE]:o.ONE_MINUS_DST_ALPHA,[cE]:o.CONSTANT_COLOR,[uE]:o.ONE_MINUS_CONSTANT_COLOR,[fE]:o.CONSTANT_ALPHA,[dE]:o.ONE_MINUS_CONSTANT_ALPHA};function He(F,ue,pe,Oe,Ie,Ue,qe,et,Be,$e){if(F===Ar){b===!0&&(ke(o.BLEND),b=!1);return}if(b===!1&&(Te(o.BLEND),b=!0),F!==Z2){if(F!==M||$e!==I){if((A!==zo||z!==zo)&&(o.blendEquation(o.FUNC_ADD),A=zo,z=zo),$e)switch(F){case ic:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Pa:o.blendFunc(o.ONE,o.ONE);break;case C_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case R_:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:qt("WebGLState: Invalid blending: ",F);break}else switch(F){case ic:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Pa:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case C_:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case R_:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",F);break}P=null,w=null,R=null,y=null,C.set(0,0,0),B=0,M=F,I=$e}return}Ie=Ie||ue,Ue=Ue||pe,qe=qe||Oe,(ue!==A||Ie!==z)&&(o.blendEquationSeparate(Qe[ue],Qe[Ie]),A=ue,z=Ie),(pe!==P||Oe!==w||Ue!==R||qe!==y)&&(o.blendFuncSeparate(ye[pe],ye[Oe],ye[Ue],ye[qe]),P=pe,w=Oe,R=Ue,y=qe),(et.equals(C)===!1||Be!==B)&&(o.blendColor(et.r,et.g,et.b,Be),C.copy(et),B=Be),M=F,I=!1}function tt(F,ue){F.side===ia?ke(o.CULL_FACE):Te(o.CULL_FACE);let pe=F.side===fi;ue&&(pe=!pe),ut(pe),F.blending===ic&&F.transparent===!1?He(Ar):He(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),d.setFunc(F.depthFunc),d.setTest(F.depthTest),d.setMask(F.depthWrite),u.setMask(F.colorWrite);const Oe=F.stencilWrite;h.setTest(Oe),Oe&&(h.setMask(F.stencilWriteMask),h.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),h.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Kt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Te(o.SAMPLE_ALPHA_TO_COVERAGE):ke(o.SAMPLE_ALPHA_TO_COVERAGE)}function ut(F){V!==F&&(F?o.frontFace(o.CW):o.frontFace(o.CCW),V=F)}function st(F){F!==q2?(Te(o.CULL_FACE),F!==H&&(F===w_?o.cullFace(o.BACK):F===Y2?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):ke(o.CULL_FACE),H=F}function Ht(F){F!==k&&(q&&o.lineWidth(F),k=F)}function Kt(F,ue,pe){F?(Te(o.POLYGON_OFFSET_FILL),(j!==ue||Q!==pe)&&(j=ue,Q=pe,d.getReversed()&&(ue=-ue,pe=-pe),o.polygonOffset(ue,pe))):ke(o.POLYGON_OFFSET_FILL)}function Yt(F){F?Te(o.SCISSOR_TEST):ke(o.SCISSOR_TEST)}function jt(F){F===void 0&&(F=o.TEXTURE0+W-1),le!==F&&(o.activeTexture(F),le=F)}function un(F,ue,pe){pe===void 0&&(le===null?pe=o.TEXTURE0+W-1:pe=le);let Oe=be[pe];Oe===void 0&&(Oe={type:void 0,texture:void 0},be[pe]=Oe),(Oe.type!==F||Oe.texture!==ue)&&(le!==pe&&(o.activeTexture(pe),le=pe),o.bindTexture(F,ue||Ne[F]),Oe.type=F,Oe.texture=ue)}function $(){const F=be[le];F!==void 0&&F.type!==void 0&&(o.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function An(){try{o.compressedTexImage2D(...arguments)}catch(F){qt("WebGLState:",F)}}function Ee(){try{o.compressedTexImage3D(...arguments)}catch(F){qt("WebGLState:",F)}}function vt(){try{o.texSubImage2D(...arguments)}catch(F){qt("WebGLState:",F)}}function Ve(){try{o.texSubImage3D(...arguments)}catch(F){qt("WebGLState:",F)}}function Xt(){try{o.compressedTexSubImage2D(...arguments)}catch(F){qt("WebGLState:",F)}}function Je(){try{o.compressedTexSubImage3D(...arguments)}catch(F){qt("WebGLState:",F)}}function dt(){try{o.texStorage2D(...arguments)}catch(F){qt("WebGLState:",F)}}function G(){try{o.texStorage3D(...arguments)}catch(F){qt("WebGLState:",F)}}function N(){try{o.texImage2D(...arguments)}catch(F){qt("WebGLState:",F)}}function fe(){try{o.texImage3D(...arguments)}catch(F){qt("WebGLState:",F)}}function ze(F){return v[F]!==void 0?v[F]:o.getParameter(F)}function ce(F,ue){v[F]!==ue&&(o.pixelStorei(F,ue),v[F]=ue)}function _e(F){O.equals(F)===!1&&(o.scissor(F.x,F.y,F.z,F.w),O.copy(F))}function Fe(F){ie.equals(F)===!1&&(o.viewport(F.x,F.y,F.z,F.w),ie.copy(F))}function ve(F,ue){let pe=m.get(ue);pe===void 0&&(pe=new WeakMap,m.set(ue,pe));let Oe=pe.get(F);Oe===void 0&&(Oe=o.getUniformBlockIndex(ue,F.name),o.uniformBlockBinding(ue,Oe,Oe),pe.set(F,Oe))}function Se(F,ue,pe){const Ie=m.get(ue).get(F);p[Ie]!==pe&&(o.bindBufferBase(o.UNIFORM_BUFFER,Ie,pe),p[Ie]=pe)}function Y(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),_={},v={},le=null,be={},x={},p={},E=new WeakMap,T=[],L=null,b=!1,M=null,A=null,P=null,w=null,z=null,R=null,y=null,C=new Et(0,0,0),B=0,I=!1,V=null,H=null,k=null,j=null,Q=null,O.set(0,0,o.canvas.width,o.canvas.height),ie.set(0,0,o.canvas.width,o.canvas.height),u.reset(),d.reset(),h.reset()}return{buffers:{color:u,depth:d,stencil:h},enable:Te,disable:ke,bindFramebuffer:ee,drawBuffers:ae,useProgram:Le,setBlending:He,setMaterial:tt,setFlipSided:ut,setCullFace:st,setLineWidth:Ht,setPolygonOffset:Kt,setScissorTest:Yt,activeTexture:jt,bindTexture:un,unbindTexture:$,compressedTexImage2D:An,compressedTexImage3D:Ee,texImage2D:N,texImage3D:fe,pixelStorei:ce,getParameter:ze,updateUBOMapping:ve,uniformBlockBinding:Se,texStorage2D:dt,texStorage3D:G,texSubImage2D:vt,texSubImage3D:Ve,compressedTexSubImage2D:Xt,compressedTexSubImage3D:Je,scissor:_e,viewport:Fe,reset:Y}}function K3(o,e,i,s,l,u,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new rt,_=new WeakMap,v=new Set;let x;const E=new WeakMap,T=new Set,L=new FinalizationRegistry(G=>T.delete(G));let b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(G,N){return b?new OffscreenCanvas(G,N):Mf("canvas")}function A(G,N,fe){let ze=1;const ce=dt(G);if((ce.width>fe||ce.height>fe)&&(ze=fe/Math.max(ce.width,ce.height)),ze<1)if(typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&G instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&G instanceof ImageBitmap||typeof VideoFrame<"u"&&G instanceof VideoFrame){const _e=Math.floor(ze*ce.width),Fe=Math.floor(ze*ce.height);x===void 0&&(x=M(_e,Fe));const ve=N?M(_e,Fe):x;return ve.width=_e,ve.height=Fe,ve.getContext("2d").drawImage(G,0,0,_e,Fe),bt("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+_e+"x"+Fe+")."),ve}else return"data"in G&&bt("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),G;return G}function P(G){return G.generateMipmaps}function w(G){o.generateMipmap(G)}function z(G){return G.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:G.isWebGL3DRenderTarget?o.TEXTURE_3D:G.isWebGLArrayRenderTarget||G.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function R(G,N,fe,ze,ce,_e=!1){if(G!==null){if(o[G]!==void 0)return o[G];bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+G+"'")}let Fe;ze&&(Fe=e.get("EXT_texture_norm16"),Fe||bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ve=N;if(N===o.RED&&(fe===o.FLOAT&&(ve=o.R32F),fe===o.HALF_FLOAT&&(ve=o.R16F),fe===o.UNSIGNED_BYTE&&(ve=o.R8),fe===o.UNSIGNED_SHORT&&Fe&&(ve=Fe.R16_EXT),fe===o.SHORT&&Fe&&(ve=Fe.R16_SNORM_EXT)),N===o.RED_INTEGER&&(fe===o.UNSIGNED_BYTE&&(ve=o.R8UI),fe===o.UNSIGNED_SHORT&&(ve=o.R16UI),fe===o.UNSIGNED_INT&&(ve=o.R32UI),fe===o.BYTE&&(ve=o.R8I),fe===o.SHORT&&(ve=o.R16I),fe===o.INT&&(ve=o.R32I)),N===o.RG&&(fe===o.FLOAT&&(ve=o.RG32F),fe===o.HALF_FLOAT&&(ve=o.RG16F),fe===o.UNSIGNED_BYTE&&(ve=o.RG8),fe===o.UNSIGNED_SHORT&&Fe&&(ve=Fe.RG16_EXT),fe===o.SHORT&&Fe&&(ve=Fe.RG16_SNORM_EXT)),N===o.RG_INTEGER&&(fe===o.UNSIGNED_BYTE&&(ve=o.RG8UI),fe===o.UNSIGNED_SHORT&&(ve=o.RG16UI),fe===o.UNSIGNED_INT&&(ve=o.RG32UI),fe===o.BYTE&&(ve=o.RG8I),fe===o.SHORT&&(ve=o.RG16I),fe===o.INT&&(ve=o.RG32I)),N===o.RGB_INTEGER&&(fe===o.UNSIGNED_BYTE&&(ve=o.RGB8UI),fe===o.UNSIGNED_SHORT&&(ve=o.RGB16UI),fe===o.UNSIGNED_INT&&(ve=o.RGB32UI),fe===o.BYTE&&(ve=o.RGB8I),fe===o.SHORT&&(ve=o.RGB16I),fe===o.INT&&(ve=o.RGB32I)),N===o.RGBA_INTEGER&&(fe===o.UNSIGNED_BYTE&&(ve=o.RGBA8UI),fe===o.UNSIGNED_SHORT&&(ve=o.RGBA16UI),fe===o.UNSIGNED_INT&&(ve=o.RGBA32UI),fe===o.BYTE&&(ve=o.RGBA8I),fe===o.SHORT&&(ve=o.RGBA16I),fe===o.INT&&(ve=o.RGBA32I)),N===o.RGB&&(fe===o.UNSIGNED_SHORT&&Fe&&(ve=Fe.RGB16_EXT),fe===o.SHORT&&Fe&&(ve=Fe.RGB16_SNORM_EXT),fe===o.UNSIGNED_INT_5_9_9_9_REV&&(ve=o.RGB9_E5),fe===o.UNSIGNED_INT_10F_11F_11F_REV&&(ve=o.R11F_G11F_B10F)),N===o.RGBA){const Se=_e?yf:Bt.getTransfer(ce);fe===o.FLOAT&&(ve=o.RGBA32F),fe===o.HALF_FLOAT&&(ve=o.RGBA16F),fe===o.UNSIGNED_BYTE&&(ve=Se===$t?o.SRGB8_ALPHA8:o.RGBA8),fe===o.UNSIGNED_SHORT&&Fe&&(ve=Fe.RGBA16_EXT),fe===o.SHORT&&Fe&&(ve=Fe.RGBA16_SNORM_EXT),fe===o.UNSIGNED_SHORT_4_4_4_4&&(ve=o.RGBA4),fe===o.UNSIGNED_SHORT_5_5_5_1&&(ve=o.RGB5_A1)}return(ve===o.R16F||ve===o.R32F||ve===o.RG16F||ve===o.RG32F||ve===o.RGBA16F||ve===o.RGBA32F)&&e.get("EXT_color_buffer_float"),ve}function y(G,N){let fe;return G?N===null||N===za||N===ko?fe=o.DEPTH24_STENCIL8:N===va?fe=o.DEPTH32F_STENCIL8:N===oc&&(fe=o.DEPTH24_STENCIL8,bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):N===null||N===za||N===ko?fe=o.DEPTH_COMPONENT24:N===va?fe=o.DEPTH_COMPONENT32F:N===oc&&(fe=o.DEPTH_COMPONENT16),fe}function C(G,N){return P(G)===!0||G.isFramebufferTexture&&G.minFilter!==Kn&&G.minFilter!==Ei?Math.log2(Math.max(N.width,N.height))+1:G.mipmaps.length>0?G.mipmaps.length:G.isCompressedTexture&&Array.isArray(G.image)?N.mipmaps.length:1}function B(G){const N=new WeakRef(G);s.get(G).__ref=N,T.add(N),L.register(G,N,N)}function I(G){const N=s.get(G).__ref;N!==void 0&&(T.delete(N),L.unregister(N))}function V(G){k(G.target)}function H(G){j(G.target)}function k(G){G.removeEventListener("dispose",V),I(G),W(G),G.isVideoTexture&&_.delete(G),G.isHTMLTexture&&v.delete(G)}function j(G){G.removeEventListener("dispose",H),I(G),ne(G)}function Q(){for(const G of T){const N=G.deref();N!==void 0&&(N.isRenderTarget===!0?j(N):k(N))}T.clear(),v.clear()}function W(G){const N=s.get(G);if(N.__webglInit===void 0)return;const fe=G.source,ze=E.get(fe);if(ze){const ce=ze[N.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&q(G),Object.keys(ze).length===0&&E.delete(fe)}s.remove(G)}function q(G){const N=s.get(G);o.deleteTexture(N.__webglTexture);const fe=G.source,ze=E.get(fe);delete ze[N.__cacheKey],d.memory.textures--}function ne(G){const N=s.get(G);N.__depthDisposeCallback&&N.__depthDisposeCallback();const fe=G.depthTexture;if(fe&&fe.renderTarget===G&&k(fe),G.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(N.__webglFramebuffer[ce]))for(let _e=0;_e<N.__webglFramebuffer[ce].length;_e++)o.deleteFramebuffer(N.__webglFramebuffer[ce][_e]);else o.deleteFramebuffer(N.__webglFramebuffer[ce]);N.__webglDepthbuffer&&o.deleteRenderbuffer(N.__webglDepthbuffer[ce])}else{if(Array.isArray(N.__webglFramebuffer))for(let ce=0;ce<N.__webglFramebuffer.length;ce++)o.deleteFramebuffer(N.__webglFramebuffer[ce]);else o.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&o.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&o.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let ce=0;ce<N.__webglColorRenderbuffer.length;ce++)N.__webglColorRenderbuffer[ce]&&o.deleteRenderbuffer(N.__webglColorRenderbuffer[ce]);N.__webglDepthRenderbuffer&&o.deleteRenderbuffer(N.__webglDepthRenderbuffer)}const ze=G.textures;for(let ce=0,_e=ze.length;ce<_e;ce++){const Fe=s.get(ze[ce]);Fe.__webglTexture&&(o.deleteTexture(Fe.__webglTexture),d.memory.textures--),s.remove(ze[ce])}s.remove(G)}let Z=0;function le(){Z=0}function be(){return Z}function Pe(G){Z=G}function lt(){const G=Z;return G>=l.maxTextures&&bt("WebGLTextures: Trying to use "+(G+1)+" texture units while this GPU supports only "+l.maxTextures),Z+=1,G}function O(G){const N=[];return N.push(G.wrapS),N.push(G.wrapT),N.push(G.wrapR||0),N.push(G.magFilter),N.push(G.minFilter),N.push(G.anisotropy),N.push(G.internalFormat),N.push(G.format),N.push(G.type),N.push(G.generateMipmaps),N.push(G.mipmapsAutoUpdate),N.push(G.premultiplyAlpha),N.push(G.flipY),N.push(G.unpackAlignment),N.push(G.colorSpace),N.join()}function ie(G,N){const fe=s.get(G);if(G.isVideoTexture&&Xt(G),G.isRenderTargetTexture===!1&&G.isExternalTexture!==!0&&G.version>0&&fe.__version!==G.version){const ze=G.image;if(ze===null)bt("WebGLRenderer: Texture marked for update but no image data found.");else if(ze.complete===!1)bt("WebGLRenderer: Texture marked for update but image is incomplete");else{tt(fe,G,N);return}}else G.isExternalTexture&&(fe.__webglTexture=G.sourceTexture?G.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,fe.__webglTexture,o.TEXTURE0+N)}function Ae(G,N){const fe=s.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&fe.__version!==G.version){tt(fe,G,N);return}else G.isExternalTexture&&(fe.__webglTexture=G.sourceTexture?G.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,fe.__webglTexture,o.TEXTURE0+N)}function Ne(G,N){const fe=s.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&fe.__version!==G.version){tt(fe,G,N);return}i.bindTexture(o.TEXTURE_3D,fe.__webglTexture,o.TEXTURE0+N)}function Te(G,N){const fe=s.get(G);if(G.version>0&&fe.__version!==G.version){ut(fe,G,N);return}i.bindTexture(o.TEXTURE_CUBE_MAP,fe.__webglTexture,o.TEXTURE0+N)}const ke={[rc]:o.REPEAT,[ci]:o.CLAMP_TO_EDGE,[em]:o.MIRRORED_REPEAT},ee={[Kn]:o.NEAREST,[mE]:o.NEAREST_MIPMAP_NEAREST,[Uu]:o.NEAREST_MIPMAP_LINEAR,[Ei]:o.LINEAR,[hp]:o.LINEAR_MIPMAP_NEAREST,[Ys]:o.LINEAR_MIPMAP_LINEAR},ae={[_E]:o.NEVER,[K1]:o.ALWAYS,[SE]:o.LESS,[Z1]:o.LEQUAL,[yE]:o.EQUAL,[Q1]:o.GEQUAL,[ME]:o.GREATER,[bE]:o.NOTEQUAL};function Le(G,N){if(N.type===va&&e.has("OES_texture_float_linear")===!1&&(N.magFilter===Ei||N.magFilter===hp||N.magFilter===Uu||N.magFilter===Ys||N.minFilter===Ei||N.minFilter===hp||N.minFilter===Uu||N.minFilter===Ys)&&bt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(G,o.TEXTURE_WRAP_S,ke[N.wrapS]),o.texParameteri(G,o.TEXTURE_WRAP_T,ke[N.wrapT]),(G===o.TEXTURE_3D||G===o.TEXTURE_2D_ARRAY)&&o.texParameteri(G,o.TEXTURE_WRAP_R,ke[N.wrapR]),o.texParameteri(G,o.TEXTURE_MAG_FILTER,ee[N.magFilter]),o.texParameteri(G,o.TEXTURE_MIN_FILTER,ee[N.minFilter]),N.compareFunction&&(o.texParameteri(G,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(G,o.TEXTURE_COMPARE_FUNC,ae[N.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(N.magFilter===Kn||N.minFilter!==Uu&&N.minFilter!==Ys||N.type===va&&e.has("OES_texture_float_linear")===!1)return;if(N.anisotropy>1||s.get(N).__currentAnisotropy){const fe=e.get("EXT_texture_filter_anisotropic");o.texParameterf(G,fe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(N.anisotropy,l.getMaxAnisotropy())),s.get(N).__currentAnisotropy=N.anisotropy}}}function Qe(G,N){let fe=!1;G.__webglInit===void 0&&(G.__webglInit=!0,N.addEventListener("dispose",V),B(N));const ze=N.source;let ce=E.get(ze);ce===void 0&&(ce={},E.set(ze,ce));const _e=O(N);if(_e!==G.__cacheKey){ce[_e]===void 0&&(ce[_e]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,fe=!0),ce[_e].usedTimes++;const Fe=ce[G.__cacheKey];Fe!==void 0&&(ce[G.__cacheKey].usedTimes--,Fe.usedTimes===0&&q(N)),G.__cacheKey=_e,G.__webglTexture=ce[_e].texture}return fe}function ye(G,N,fe){return Math.floor(Math.floor(G/fe)/N)}function He(G,N,fe,ze){const _e=G.updateRanges;if(_e.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,N.width,N.height,fe,ze,N.data);else{_e.sort((F,ue)=>F.start-ue.start);let Fe=0;for(let F=1;F<_e.length;F++){const ue=_e[Fe],pe=_e[F],Oe=ue.start+ue.count,Ie=ye(pe.start,N.width,4),Ue=ye(ue.start,N.width,4);pe.start<=Oe+1&&Ie===Ue&&ye(pe.start+pe.count-1,N.width,4)===Ie?ue.count=Math.max(ue.count,pe.start+pe.count-ue.start):(++Fe,_e[Fe]=pe)}_e.length=Fe+1;const ve=i.getParameter(o.UNPACK_ROW_LENGTH),Se=i.getParameter(o.UNPACK_SKIP_PIXELS),Y=i.getParameter(o.UNPACK_SKIP_ROWS);i.pixelStorei(o.UNPACK_ROW_LENGTH,N.width);for(let F=0,ue=_e.length;F<ue;F++){const pe=_e[F],Oe=Math.floor(pe.start/4),Ie=Math.ceil(pe.count/4),Ue=Oe%N.width,qe=Math.floor(Oe/N.width),et=Ie,Be=1;i.pixelStorei(o.UNPACK_SKIP_PIXELS,Ue),i.pixelStorei(o.UNPACK_SKIP_ROWS,qe),i.texSubImage2D(o.TEXTURE_2D,0,Ue,qe,et,Be,fe,ze,N.data)}G.clearUpdateRanges(),i.pixelStorei(o.UNPACK_ROW_LENGTH,ve),i.pixelStorei(o.UNPACK_SKIP_PIXELS,Se),i.pixelStorei(o.UNPACK_SKIP_ROWS,Y)}}function tt(G,N,fe){let ze=o.TEXTURE_2D;(N.isDataArrayTexture||N.isCompressedArrayTexture)&&(ze=o.TEXTURE_2D_ARRAY),N.isData3DTexture&&(ze=o.TEXTURE_3D);const ce=Qe(G,N),_e=N.source;i.bindTexture(ze,G.__webglTexture,o.TEXTURE0+fe);const Fe=s.get(_e);if(_e.version!==Fe.__version||ce===!0){if(i.activeTexture(o.TEXTURE0+fe),(typeof ImageBitmap<"u"&&N.image instanceof ImageBitmap)===!1){const Be=Bt.getPrimaries(Bt.workingColorSpace),$e=N.colorSpace===Ws?null:Bt.getPrimaries(N.colorSpace),_t=N.colorSpace===Ws||Be===$e?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,N.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t)}i.pixelStorei(o.UNPACK_ALIGNMENT,N.unpackAlignment);let Se=A(N.image,!1,l.maxTextureSize);Se=Je(N,Se);const Y=u.convert(N.format,N.colorSpace),F=u.convert(N.type);let ue=R(N.internalFormat,Y,F,N.normalized,N.colorSpace,N.isVideoTexture);Le(ze,N);let pe;const Oe=N.mipmaps,Ie=N.isVideoTexture!==!0,Ue=Fe.__version===void 0||ce===!0,qe=_e.dataReady,et=C(N,Se);if(N.isDepthTexture)ue=y(N.format===Zs,N.type),Ue&&(Ie?i.texStorage2D(o.TEXTURE_2D,1,ue,Se.width,Se.height):i.texImage2D(o.TEXTURE_2D,0,ue,Se.width,Se.height,0,Y,F,null));else if(N.isDataTexture)if(Oe.length>0){Ie&&Ue&&i.texStorage2D(o.TEXTURE_2D,et,ue,Oe[0].width,Oe[0].height);for(let Be=0,$e=Oe.length;Be<$e;Be++)pe=Oe[Be],Ie?qe&&i.texSubImage2D(o.TEXTURE_2D,Be,0,0,pe.width,pe.height,Y,F,pe.data):i.texImage2D(o.TEXTURE_2D,Be,ue,pe.width,pe.height,0,Y,F,pe.data);N.generateMipmaps=!1}else Ie?(Ue&&i.texStorage2D(o.TEXTURE_2D,et,ue,Se.width,Se.height),qe&&He(N,Se,Y,F)):i.texImage2D(o.TEXTURE_2D,0,ue,Se.width,Se.height,0,Y,F,Se.data);else if(N.isCompressedTexture)if(N.isCompressedArrayTexture){Ie&&Ue&&i.texStorage3D(o.TEXTURE_2D_ARRAY,et,ue,Oe[0].width,Oe[0].height,Se.depth);for(let Be=0,$e=Oe.length;Be<$e;Be++)if(pe=Oe[Be],N.format!==Oa)if(Y!==null)if(Ie){if(qe)if(N.layerUpdates.size>0){const _t=a1(pe.width,pe.height,N.format,N.type);for(const De of N.layerUpdates){const yt=pe.data.subarray(De*_t/pe.data.BYTES_PER_ELEMENT,(De+1)*_t/pe.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Be,0,0,De,pe.width,pe.height,1,Y,yt)}}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Be,0,0,0,pe.width,pe.height,Se.depth,Y,pe.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Be,ue,pe.width,pe.height,Se.depth,0,pe.data,0,0);else bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ie?qe&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Be,0,0,0,pe.width,pe.height,Se.depth,Y,F,pe.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Be,ue,pe.width,pe.height,Se.depth,0,Y,F,pe.data);N.layerUpdates.size>0&&N.clearLayerUpdates()}else{Ie&&Ue&&i.texStorage2D(o.TEXTURE_2D,et,ue,Oe[0].width,Oe[0].height);for(let Be=0,$e=Oe.length;Be<$e;Be++)pe=Oe[Be],N.format!==Oa?Y!==null?Ie?qe&&i.compressedTexSubImage2D(o.TEXTURE_2D,Be,0,0,pe.width,pe.height,Y,pe.data):i.compressedTexImage2D(o.TEXTURE_2D,Be,ue,pe.width,pe.height,0,pe.data):bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?qe&&i.texSubImage2D(o.TEXTURE_2D,Be,0,0,pe.width,pe.height,Y,F,pe.data):i.texImage2D(o.TEXTURE_2D,Be,ue,pe.width,pe.height,0,Y,F,pe.data)}else if(N.isDataArrayTexture)if(Ie){if(Ue&&i.texStorage3D(o.TEXTURE_2D_ARRAY,et,ue,Se.width,Se.height,Se.depth),qe)if(N.layerUpdates.size>0){const Be=a1(Se.width,Se.height,N.format,N.type);for(const $e of N.layerUpdates){const _t=Se.data.subarray($e*Be/Se.data.BYTES_PER_ELEMENT,($e+1)*Be/Se.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,$e,Se.width,Se.height,1,Y,F,_t)}N.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Se.width,Se.height,Se.depth,Y,F,Se.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,ue,Se.width,Se.height,Se.depth,0,Y,F,Se.data);else if(N.isData3DTexture)Ie?(Ue&&i.texStorage3D(o.TEXTURE_3D,et,ue,Se.width,Se.height,Se.depth),qe&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Se.width,Se.height,Se.depth,Y,F,Se.data)):i.texImage3D(o.TEXTURE_3D,0,ue,Se.width,Se.height,Se.depth,0,Y,F,Se.data);else if(N.isFramebufferTexture){if(Ue)if(Ie)i.texStorage2D(o.TEXTURE_2D,et,ue,Se.width,Se.height);else{let Be=Se.width,$e=Se.height;for(let _t=0;_t<et;_t++)i.texImage2D(o.TEXTURE_2D,_t,ue,Be,$e,0,Y,F,null),Be>>=1,$e>>=1}}else if(N.isHTMLTexture){if("texElementImage2D"in o){const Be=o.canvas;if(Be.hasAttribute("layoutsubtree")||Be.setAttribute("layoutsubtree","true"),Se.parentNode!==Be){Be.appendChild(Se),v.add(N),Be.onpaint=$e=>{const _t=$e.changedElements;for(const De of v)_t.includes(De.image)&&(De.needsUpdate=!0)},Be.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,Se);else{const _t=o.RGBA,De=o.RGBA,yt=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,0,_t,De,yt,Se)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(Oe.length>0){if(Ie&&Ue){const Be=dt(Oe[0]);i.texStorage2D(o.TEXTURE_2D,et,ue,Be.width,Be.height)}for(let Be=0,$e=Oe.length;Be<$e;Be++)pe=Oe[Be],Ie?qe&&i.texSubImage2D(o.TEXTURE_2D,Be,0,0,Y,F,pe):i.texImage2D(o.TEXTURE_2D,Be,ue,Y,F,pe);N.generateMipmaps=!1}else if(Ie){if(Ue){const Be=dt(Se);i.texStorage2D(o.TEXTURE_2D,et,ue,Be.width,Be.height)}qe&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Y,F,Se)}else i.texImage2D(o.TEXTURE_2D,0,ue,Y,F,Se);P(N)&&N.mipmapsAutoUpdate===!0&&w(ze),Fe.__version=_e.version,N.onUpdate&&N.onUpdate(N)}G.__version=N.version}function ut(G,N,fe){if(N.image.length!==6)return;const ze=Qe(G,N),ce=N.source;i.bindTexture(o.TEXTURE_CUBE_MAP,G.__webglTexture,o.TEXTURE0+fe);const _e=s.get(ce);if(ce.version!==_e.__version||ze===!0){i.activeTexture(o.TEXTURE0+fe);const Fe=Bt.getPrimaries(Bt.workingColorSpace),ve=N.colorSpace===Ws?null:Bt.getPrimaries(N.colorSpace),Se=N.colorSpace===Ws||Fe===ve?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,N.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),i.pixelStorei(o.UNPACK_ALIGNMENT,N.unpackAlignment),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);const Y=N.isCompressedTexture||N.image[0].isCompressedTexture,F=N.image[0]&&N.image[0].isDataTexture,ue=[];for(let De=0;De<6;De++)!Y&&!F?ue[De]=A(N.image[De],!0,l.maxCubemapSize):ue[De]=F?N.image[De].image:N.image[De],ue[De]=Je(N,ue[De]);const pe=ue[0],Oe=u.convert(N.format,N.colorSpace),Ie=u.convert(N.type);let Ue=R(N.internalFormat,Oe,Ie,N.normalized,N.colorSpace);const qe=N.isVideoTexture!==!0,et=_e.__version===void 0||ze===!0,Be=ce.dataReady;let $e=C(N,pe);Le(o.TEXTURE_CUBE_MAP,N);let _t;if(N.isDepthTexture){if(Ue=y(N.format===Zs,N.type),et)if(qe)i.texStorage2D(o.TEXTURE_CUBE_MAP,1,Ue,pe.width,pe.height);else for(let De=0;De<6;De++)i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ue,pe.width,pe.height,0,Oe,Ie,null)}else if(Y){qe&&et&&i.texStorage2D(o.TEXTURE_CUBE_MAP,$e,Ue,pe.width,pe.height);for(let De=0;De<6;De++){_t=ue[De].mipmaps;for(let yt=0;yt<_t.length;yt++){const St=_t[yt];N.format!==Oa?Oe!==null?qe?Be&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+De,yt,0,0,St.width,St.height,Oe,St.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+De,yt,Ue,St.width,St.height,0,St.data):bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?Be&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+De,yt,0,0,St.width,St.height,Oe,Ie,St.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+De,yt,Ue,St.width,St.height,0,Oe,Ie,St.data)}}}else{if(_t=N.mipmaps,qe&&et){_t.length>0&&$e++;const De=dt(ue[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,$e,Ue,De.width,De.height)}for(let De=0;De<6;De++)if(F){qe?Be&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,ue[De].width,ue[De].height,Oe,Ie,ue[De].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ue,ue[De].width,ue[De].height,0,Oe,Ie,ue[De].data);for(let yt=0;yt<_t.length;yt++){const Wt=_t[yt].image[De].image;qe?Be&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+De,yt+1,0,0,Wt.width,Wt.height,Oe,Ie,Wt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+De,yt+1,Ue,Wt.width,Wt.height,0,Oe,Ie,Wt.data)}}else{qe?Be&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,Oe,Ie,ue[De]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ue,Oe,Ie,ue[De]);for(let yt=0;yt<_t.length;yt++){const St=_t[yt];qe?Be&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+De,yt+1,0,0,Oe,Ie,St.image[De]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+De,yt+1,Ue,Oe,Ie,St.image[De])}}}P(N)&&N.mipmapsAutoUpdate===!0&&w(o.TEXTURE_CUBE_MAP),_e.__version=ce.version,N.onUpdate&&N.onUpdate(N)}G.__version=N.version}function st(G,N,fe,ze,ce,_e){const Fe=u.convert(fe.format,fe.colorSpace),ve=u.convert(fe.type),Se=R(fe.internalFormat,Fe,ve,fe.normalized,fe.colorSpace),Y=s.get(N),F=s.get(fe);if(F.__renderTarget=N,!Y.__hasExternalTextures){const ue=Math.max(1,N.width>>_e),pe=Math.max(1,N.height>>_e);ce===o.TEXTURE_3D||ce===o.TEXTURE_2D_ARRAY?i.texImage3D(ce,_e,Se,ue,pe,N.depth,0,Fe,ve,null):i.texImage2D(ce,_e,Se,ue,pe,0,Fe,ve,null)}i.bindFramebuffer(o.FRAMEBUFFER,G),Ve(N)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,ze,ce,F.__webglTexture,0,vt(N)):(ce===o.TEXTURE_2D||ce>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,ze,ce,F.__webglTexture,_e),i.bindFramebuffer(o.FRAMEBUFFER,null)}function Ht(G,N,fe){if(o.bindRenderbuffer(o.RENDERBUFFER,G),N.depthBuffer){const ze=N.depthTexture,ce=ze&&ze.isDepthTexture?ze.type:null,_e=y(N.stencilBuffer,ce),Fe=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;Ve(N)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,vt(N),_e,N.width,N.height):fe?o.renderbufferStorageMultisample(o.RENDERBUFFER,vt(N),_e,N.width,N.height):o.renderbufferStorage(o.RENDERBUFFER,_e,N.width,N.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Fe,o.RENDERBUFFER,G)}else{const ze=N.textures;for(let ce=0;ce<ze.length;ce++){const _e=ze[ce],Fe=u.convert(_e.format,_e.colorSpace),ve=u.convert(_e.type),Se=R(_e.internalFormat,Fe,ve,_e.normalized,_e.colorSpace);Ve(N)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,vt(N),Se,N.width,N.height):fe?o.renderbufferStorageMultisample(o.RENDERBUFFER,vt(N),Se,N.width,N.height):o.renderbufferStorage(o.RENDERBUFFER,Se,N.width,N.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Kt(G,N,fe){const ze=N.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(o.FRAMEBUFFER,G),!(N.depthTexture&&N.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ce=s.get(N.depthTexture);ce.__renderTarget=N;const _e=ze?N.depthTexture.image[0]:N.depthTexture.image;(!ce.__webglTexture||_e.width!==N.width||_e.height!==N.height)&&(_e.width=N.width,_e.height=N.height,N.depthTexture.needsUpdate=!0),ze?Te(N.depthTexture,0):ie(N.depthTexture,0);const Fe=ce.__webglTexture,ve=vt(N),Se=ze?o.TEXTURE_CUBE_MAP_POSITIVE_X+fe:o.TEXTURE_2D,Y=N.depthTexture.format===Zs?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(N.depthTexture.format===Ks)Ve(N)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Y,Se,Fe,0,ve):o.framebufferTexture2D(o.FRAMEBUFFER,Y,Se,Fe,0);else if(N.depthTexture.format===Zs)Ve(N)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Y,Se,Fe,0,ve):o.framebufferTexture2D(o.FRAMEBUFFER,Y,Se,Fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Yt(G){const N=s.get(G),fe=G.isWebGLCubeRenderTarget===!0;if(N.__boundDepthTexture!==G.depthTexture){const ze=G.depthTexture;if(N.__depthDisposeCallback&&N.__depthDisposeCallback(),ze){const ce=()=>{delete N.__boundDepthTexture,delete N.__depthDisposeCallback,ze.removeEventListener("dispose",ce)};ze.addEventListener("dispose",ce),N.__depthDisposeCallback=ce}N.__boundDepthTexture=ze}if(G.depthTexture&&!N.__autoAllocateDepthBuffer)if(fe)for(let ze=0;ze<6;ze++)Kt(N.__webglFramebuffer[ze],G,ze);else G.texture.mipmaps.length>0?Kt(N.__webglFramebuffer[0],G,0):Kt(N.__webglFramebuffer,G,0);else if(fe){N.__webglDepthbuffer=[];for(let ze=0;ze<6;ze++)if(i.bindFramebuffer(o.FRAMEBUFFER,N.__webglFramebuffer[ze]),N.__webglDepthbuffer[ze]===void 0)N.__webglDepthbuffer[ze]=o.createRenderbuffer(),Ht(N.__webglDepthbuffer[ze],G,!1);else{const ce=G.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,_e=N.__webglDepthbuffer[ze];o.bindRenderbuffer(o.RENDERBUFFER,_e),o.framebufferRenderbuffer(o.FRAMEBUFFER,ce,o.RENDERBUFFER,_e)}}else if(G.texture.mipmaps.length>0?i.bindFramebuffer(o.FRAMEBUFFER,N.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,N.__webglFramebuffer),N.__webglDepthbuffer===void 0)N.__webglDepthbuffer=o.createRenderbuffer(),Ht(N.__webglDepthbuffer,G,!1);else{const ce=G.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,_e=N.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,_e),o.framebufferRenderbuffer(o.FRAMEBUFFER,ce,o.RENDERBUFFER,_e)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function jt(G,N,fe){const ze=s.get(G);N!==void 0&&st(ze.__webglFramebuffer,G,G.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),fe!==void 0&&Yt(G)}function un(G){const N=G.texture,fe=s.get(G),ze=s.get(N);G.addEventListener("dispose",H),B(G);const ce=G.textures,_e=G.isWebGLCubeRenderTarget===!0,Fe=ce.length>1;if(Fe||(ze.__webglTexture===void 0&&(ze.__webglTexture=o.createTexture()),ze.__version=N.version,d.memory.textures++),_e){fe.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(N.mipmaps.length>0){fe.__webglFramebuffer[ve]=[];for(let Se=0;Se<N.mipmaps.length;Se++)fe.__webglFramebuffer[ve][Se]=o.createFramebuffer()}else fe.__webglFramebuffer[ve]=o.createFramebuffer()}else{if(N.mipmaps.length>0){fe.__webglFramebuffer=[];for(let ve=0;ve<N.mipmaps.length;ve++)fe.__webglFramebuffer[ve]=o.createFramebuffer()}else fe.__webglFramebuffer=o.createFramebuffer();if(Fe)for(let ve=0,Se=ce.length;ve<Se;ve++){const Y=s.get(ce[ve]);Y.__webglTexture===void 0&&(Y.__webglTexture=o.createTexture(),d.memory.textures++)}if(G.samples>0&&Ve(G)===!1){fe.__webglMultisampledFramebuffer=o.createFramebuffer(),fe.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,fe.__webglMultisampledFramebuffer);for(let ve=0;ve<ce.length;ve++){const Se=ce[ve];fe.__webglColorRenderbuffer[ve]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,fe.__webglColorRenderbuffer[ve]);const Y=u.convert(Se.format,Se.colorSpace),F=u.convert(Se.type),ue=R(Se.internalFormat,Y,F,Se.normalized,Se.colorSpace,G.isXRRenderTarget===!0),pe=vt(G);o.renderbufferStorageMultisample(o.RENDERBUFFER,pe,ue,G.width,G.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ve,o.RENDERBUFFER,fe.__webglColorRenderbuffer[ve])}o.bindRenderbuffer(o.RENDERBUFFER,null),G.depthBuffer&&(fe.__webglDepthRenderbuffer=o.createRenderbuffer(),Ht(fe.__webglDepthRenderbuffer,G,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(_e){i.bindTexture(o.TEXTURE_CUBE_MAP,ze.__webglTexture),Le(o.TEXTURE_CUBE_MAP,N);for(let ve=0;ve<6;ve++)if(N.mipmaps.length>0)for(let Se=0;Se<N.mipmaps.length;Se++)st(fe.__webglFramebuffer[ve][Se],G,N,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Se);else st(fe.__webglFramebuffer[ve],G,N,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);P(N)?w(o.TEXTURE_CUBE_MAP):N.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,N.mipmaps.length-1),i.unbindTexture()}else if(Fe){for(let ve=0,Se=ce.length;ve<Se;ve++){const Y=ce[ve],F=s.get(Y);let ue=o.TEXTURE_2D;(G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(ue=G.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(ue,F.__webglTexture),Le(ue,Y),st(fe.__webglFramebuffer,G,Y,o.COLOR_ATTACHMENT0+ve,ue,0),P(Y)&&w(ue)}i.unbindTexture()}else{let ve=o.TEXTURE_2D;if((G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(ve=G.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(ve,ze.__webglTexture),Le(ve,N),N.mipmaps.length>0)for(let Se=0;Se<N.mipmaps.length;Se++)st(fe.__webglFramebuffer[Se],G,N,o.COLOR_ATTACHMENT0,ve,Se);else st(fe.__webglFramebuffer,G,N,o.COLOR_ATTACHMENT0,ve,0);P(N)?w(ve):N.mipmaps.length>0&&o.texParameteri(ve,o.TEXTURE_MAX_LEVEL,N.mipmaps.length-1),i.unbindTexture()}G.depthBuffer&&Yt(G)}function $(G){const N=G.textures;for(let fe=0,ze=N.length;fe<ze;fe++){const ce=N[fe];if(P(ce)&&ce.mipmapsAutoUpdate===!0){const _e=z(G),Fe=s.get(ce).__webglTexture;i.bindTexture(_e,Fe),w(_e),i.unbindTexture()}}}const An=[];function Ee(G){if(G.samples>0){if(Ve(G)===!1){const N=G.textures,fe=G.width,ze=G.height;let ce=o.COLOR_BUFFER_BIT;const _e=G.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Fe=s.get(G),ve=N.length>1;if(ve)for(let Y=0;Y<N.length;Y++)i.bindFramebuffer(o.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Y,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Fe.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Y,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),G.texture.mipmaps.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Y=0;Y<N.length;Y++){if(G.resolveDepthBuffer&&(G.depthBuffer&&(ce|=o.DEPTH_BUFFER_BIT),G.stencilBuffer&&G.resolveStencilBuffer&&(ce|=o.STENCIL_BUFFER_BIT)),ve){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Fe.__webglColorRenderbuffer[Y]);const F=s.get(N[Y]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,F,0)}o.blitFramebuffer(0,0,fe,ze,0,0,fe,ze,ce,o.NEAREST),p===!0&&(An.length=0,An.push(o.COLOR_ATTACHMENT0+Y),G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&An.push(_e),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,An))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),ve)for(let Y=0;Y<N.length;Y++){i.bindFramebuffer(o.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Y,o.RENDERBUFFER,Fe.__webglColorRenderbuffer[Y]);const F=s.get(N[Y]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Fe.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Y,o.TEXTURE_2D,F,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&p){const N=G.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[N])}}}function vt(G){return Math.min(l.maxSamples,G.samples)}function Ve(G){const N=s.get(G);return G.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&N.__useRenderToTexture!==!1}function Xt(G){const N=d.render.frame;_.get(G)!==N&&(_.set(G,N),G.update())}function Je(G,N){const fe=G.colorSpace,ze=G.format,ce=G.type;return G.isCompressedTexture===!0||G.isVideoTexture===!0||fe!==Sf&&fe!==Ws&&(Bt.getTransfer(fe)===$t?(ze!==Oa||ce!==Fi)&&bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",fe)),N}function dt(G){return typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement?(m.width=G.naturalWidth||G.width,m.height=G.naturalHeight||G.height):typeof VideoFrame<"u"&&G instanceof VideoFrame?(m.width=G.displayWidth,m.height=G.displayHeight):(m.width=G.width,m.height=G.height),m}this.allocateTextureUnit=lt,this.resetTextureUnits=le,this.getTextureUnits=be,this.setTextureUnits=Pe,this.setTexture2D=ie,this.setTexture2DArray=Ae,this.setTexture3D=Ne,this.setTextureCube=Te,this.rebindTextures=jt,this.setupRenderTarget=un,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=st,this.useMultisampledRTT=Ve,this.dispose=Q}function J3(o,e){function i(s,l=Ws){let u;const d=Bt.getTransfer(l);if(s===Fi)return o.UNSIGNED_BYTE;if(s===jm)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Xm)return o.UNSIGNED_SHORT_5_5_5_1;if(s===X1)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===W1)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===V1)return o.BYTE;if(s===j1)return o.SHORT;if(s===oc)return o.UNSIGNED_SHORT;if(s===Vm)return o.INT;if(s===za)return o.UNSIGNED_INT;if(s===va)return o.FLOAT;if(s===di)return o.HALF_FLOAT;if(s===q1)return o.ALPHA;if(s===Y1)return o.RGB;if(s===Oa)return o.RGBA;if(s===Ks)return o.DEPTH_COMPONENT;if(s===Zs)return o.DEPTH_STENCIL;if(s===Wm)return o.RED;if(s===qm)return o.RED_INTEGER;if(s===Cr)return o.RG;if(s===Ym)return o.RG_INTEGER;if(s===Zm)return o.RGBA_INTEGER;if(s===ff||s===df||s===hf||s===pf)if(d===$t)if(u=e.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(s===ff)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===df)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===hf)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===pf)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=e.get("WEBGL_compressed_texture_s3tc"),u!==null){if(s===ff)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===df)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===hf)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===pf)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===tm||s===nm||s===im||s===am)if(u=e.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(s===tm)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===nm)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===im)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===am)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===sm||s===rm||s===om||s===lm||s===cm||s===xf||s===um)if(u=e.get("WEBGL_compressed_texture_etc"),u!==null){if(s===sm||s===rm)return d===$t?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(s===om)return d===$t?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC;if(s===lm)return u.COMPRESSED_R11_EAC;if(s===cm)return u.COMPRESSED_SIGNED_R11_EAC;if(s===xf)return u.COMPRESSED_RG11_EAC;if(s===um)return u.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===fm||s===dm||s===hm||s===pm||s===mm||s===gm||s===vm||s===xm||s===_m||s===Sm||s===ym||s===Mm||s===bm||s===Em)if(u=e.get("WEBGL_compressed_texture_astc"),u!==null){if(s===fm)return d===$t?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===dm)return d===$t?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===hm)return d===$t?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===pm)return d===$t?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===mm)return d===$t?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===gm)return d===$t?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===vm)return d===$t?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===xm)return d===$t?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===_m)return d===$t?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Sm)return d===$t?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===ym)return d===$t?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Mm)return d===$t?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===bm)return d===$t?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Em)return d===$t?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Tm||s===Am||s===wm)if(u=e.get("EXT_texture_compression_bptc"),u!==null){if(s===Tm)return d===$t?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Am)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===wm)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Cm||s===Rm||s===_f||s===Nm)if(u=e.get("EXT_texture_compression_rgtc"),u!==null){if(s===Cm)return u.COMPRESSED_RED_RGTC1_EXT;if(s===Rm)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===_f)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Nm)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===ko?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const $3=`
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

}`;class tR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const s=new dS(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new ui({vertexShader:$3,fragmentShader:eR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Ge(new Ia(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class nR extends Rr{constructor(e,i){super();const s=this;let l=null,u=1,d=null,h="local-floor",p=1,m=null,_=null,v=null,x=null,E=null,T=null;const L=typeof XRWebGLBinding<"u",b=new tR,M={},A=i.getContextAttributes();let P=null,w=null;const z=[],R=[],y=new rt;let C=null,B=null;const I=new na;I.viewport=new pn;const V=new na;V.viewport=new pn;const H=[I,V],k=new dT;let j=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let ie=z[O];return ie===void 0&&(ie=new Mp,z[O]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(O){let ie=z[O];return ie===void 0&&(ie=new Mp,z[O]=ie),ie.getGripSpace()},this.getHand=function(O){let ie=z[O];return ie===void 0&&(ie=new Mp,z[O]=ie),ie.getHandSpace()};function W(O){const ie=R.indexOf(O.inputSource);if(ie===-1)return;const Ae=z[ie];Ae!==void 0&&(Ae.update(O.inputSource,O.frame,m||d),Ae.dispatchEvent({type:O.type,data:O.inputSource}))}function q(){l.removeEventListener("select",W),l.removeEventListener("selectstart",W),l.removeEventListener("selectend",W),l.removeEventListener("squeeze",W),l.removeEventListener("squeezestart",W),l.removeEventListener("squeezeend",W),l.removeEventListener("end",q),l.removeEventListener("inputsourceschange",ne);for(let O=0;O<z.length;O++){const ie=R[O];ie!==null&&(R[O]=null,z[O].disconnect(ie))}j=null,Q=null,b.reset();for(const O in M)delete M[O];if(e.setRenderTarget(P),E=null,x=null,v=null,l=null,w=null,lt.stop(),s.isPresenting=!1,e.setPixelRatio(C),e.setSize(y.width,y.height,!1),B!==null){const O=B.camera;O.fov=B.fov,O.zoom=B.zoom,O.updateProjectionMatrix(),B=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){u=O,s.isPresenting===!0&&bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){h=O,s.isPresenting===!0&&bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||d},this.setReferenceSpace=function(O){m=O},this.getBaseLayer=function(){return x!==null?x:E},this.getBinding=function(){return v===null&&L&&(v=new XRWebGLBinding(l,i)),v},this.getFrame=function(){return T},this.getSession=function(){return l},this.setSession=async function(O){if(l=O,l!==null){if(P=e.getRenderTarget(),l.addEventListener("select",W),l.addEventListener("selectstart",W),l.addEventListener("selectend",W),l.addEventListener("squeeze",W),l.addEventListener("squeezestart",W),l.addEventListener("squeezeend",W),l.addEventListener("end",q),l.addEventListener("inputsourceschange",ne),A.xrCompatible!==!0&&await i.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(y),L&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,Ne=null,Te=null;A.depth&&(Te=A.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Ae=A.stencil?Zs:Ks,Ne=A.stencil?ko:za);const ke={colorFormat:i.RGBA8,depthFormat:Te,scaleFactor:u};v=this.getBinding(),x=v.createProjectionLayer(ke),l.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),w=new hi(x.textureWidth,x.textureHeight,{format:Oa,type:Fi,depthTexture:new Vo(x.textureWidth,x.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}else{const Ae={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:u};E=new XRWebGLLayer(l,i,Ae),l.updateRenderState({baseLayer:E}),e.setPixelRatio(1),e.setSize(E.framebufferWidth,E.framebufferHeight,!1),w=new hi(E.framebufferWidth,E.framebufferHeight,{format:Oa,type:Fi,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(p),m=null,d=await l.requestReferenceSpace(h),lt.setContext(l),lt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function ne(O){for(let ie=0;ie<O.removed.length;ie++){const Ae=O.removed[ie],Ne=R.indexOf(Ae);Ne>=0&&(R[Ne]=null,z[Ne].disconnect(Ae))}for(let ie=0;ie<O.added.length;ie++){const Ae=O.added[ie];let Ne=R.indexOf(Ae);if(Ne===-1){for(let ke=0;ke<z.length;ke++)if(ke>=R.length){R.push(Ae),Ne=ke;break}else if(R[ke]===null){R[ke]=Ae,Ne=ke;break}if(Ne===-1)break}const Te=z[Ne];Te&&Te.connect(Ae)}}function Z(O,ie){ie===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(ie.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(l===null)return;let ie=O.near,Ae=O.far;b.texture!==null&&(b.depthNear>0&&(ie=b.depthNear),b.depthFar>0&&(Ae=b.depthFar)),k.near=V.near=I.near=ie,k.far=V.far=I.far=Ae,(j!==k.near||Q!==k.far)&&(l.updateRenderState({depthNear:k.near,depthFar:k.far}),j=k.near,Q=k.far),k.layers.mask=O.layers.mask|6,I.layers.mask=k.layers.mask&-5,V.layers.mask=k.layers.mask&-3;const Ne=O.parent,Te=k.cameras;Z(k,Ne);for(let ke=0;ke<Te.length;ke++)Z(Te[ke],Ne);k.projectionMatrix.copy(I.projectionMatrix),k.projectionMatrixInverse.copy(I.projectionMatrixInverse),B===null&&O.isPerspectiveCamera&&(B={camera:O,fov:O.fov,zoom:O.zoom}),le(O,k,Ne)};function le(O,ie,Ae){Ae===null?O.matrix.copy(ie.matrixWorld):(O.matrix.copy(Ae.matrixWorld),O.matrix.invert(),O.matrix.multiply(ie.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(ie.projectionMatrix),O.projectionMatrixInverse.copy(ie.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Lm*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(x===null&&E===null))return p},this.setFoveation=function(O){p=O,x!==null&&(x.fixedFoveation=O),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=O)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(k)},this.getCameraTexture=function(O){return M[O]};let be=null;function Pe(O,ie){if(_=ie.getViewerPose(m||d),T=ie,_!==null){const Ae=_.views;E!==null&&(e.setRenderTargetFramebuffer(w,E.framebuffer),e.setRenderTarget(w));let Ne=!1;Ae.length!==k.cameras.length&&(k.cameras.length=0,Ne=!0);for(let ae=0;ae<Ae.length;ae++){const Le=Ae[ae];let Qe=null;if(E!==null)Qe=E.getViewport(Le);else{const He=v.getViewSubImage(x,Le);Qe=He.viewport,ae===0&&(e.setRenderTargetTextures(w,He.colorTexture,He.depthStencilTexture),e.setRenderTarget(w))}let ye=H[ae];ye===void 0&&(ye=new na,ye.layers.enable(ae),ye.viewport=new pn,H[ae]=ye),ye.matrix.fromArray(Le.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(Le.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),ae===0&&(k.matrix.copy(ye.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Ne===!0&&k.cameras.push(ye)}const Te=l.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&L){v=s.getBinding();const ae=v.getDepthInformation(Ae[0]);ae&&ae.isValid&&ae.texture&&b.init(ae,l.renderState)}if(Te&&Te.includes("camera-access")&&L){e.state.unbindTexture(),v=s.getBinding();for(let ae=0;ae<Ae.length;ae++){const Le=Ae[ae].camera;if(Le){let Qe=M[Le];Qe||(Qe=new dS,M[Le]=Qe);const ye=v.getCameraImage(Le);Qe.sourceTexture=ye}}}}for(let Ae=0;Ae<z.length;Ae++){const Ne=R[Ae],Te=z[Ae];Ne!==null&&Te!==void 0&&Te.update(Ne,ie,m||d)}be&&be(O,ie),ie.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:ie}),T=null}const lt=new vS;lt.setAnimationLoop(Pe),this.setAnimationLoop=function(O){be=O},this.dispose=function(){}}}const iR=new rn,wS=new Tt;wS.set(-1,0,0,0,1,0,0,0,1);function aR(o,e){function i(b,M){b.matrixAutoUpdate===!0&&b.updateMatrix(),M.value.copy(b.matrix)}function s(b,M){M.color.getRGB(b.fogColor.value,hS(o)),M.isFog?(b.fogNear.value=M.near,b.fogFar.value=M.far):M.isFogExp2&&(b.fogDensity.value=M.density)}function l(b,M,A,P,w){M.isNodeMaterial?M.uniformsNeedUpdate=!1:M.isMeshBasicMaterial?u(b,M):M.isMeshLambertMaterial?(u(b,M),M.envMap&&(b.envMapIntensity.value=M.envMapIntensity)):M.isMeshToonMaterial?(u(b,M),v(b,M)):M.isMeshPhongMaterial?(u(b,M),_(b,M),M.envMap&&(b.envMapIntensity.value=M.envMapIntensity)):M.isMeshStandardMaterial?(u(b,M),x(b,M),M.isMeshPhysicalMaterial&&E(b,M,w)):M.isMeshMatcapMaterial?(u(b,M),T(b,M)):M.isMeshDepthMaterial?u(b,M):M.isMeshDistanceMaterial?(u(b,M),L(b,M)):M.isMeshNormalMaterial?u(b,M):M.isLineBasicMaterial?(d(b,M),M.isLineDashedMaterial&&h(b,M)):M.isPointsMaterial?p(b,M,A,P):M.isSpriteMaterial?m(b,M):M.isShadowMaterial?(b.color.value.copy(M.color),b.opacity.value=M.opacity):M.isShaderMaterial&&(M.uniformsNeedUpdate=!1)}function u(b,M){b.opacity.value=M.opacity,M.color&&b.diffuse.value.copy(M.color),M.emissive&&b.emissive.value.copy(M.emissive).multiplyScalar(M.emissiveIntensity),M.map&&(b.map.value=M.map,i(M.map,b.mapTransform)),M.alphaMap&&(b.alphaMap.value=M.alphaMap,i(M.alphaMap,b.alphaMapTransform)),M.bumpMap&&(b.bumpMap.value=M.bumpMap,i(M.bumpMap,b.bumpMapTransform),b.bumpScale.value=M.bumpScale,M.side===fi&&(b.bumpScale.value*=-1)),M.normalMap&&(b.normalMap.value=M.normalMap,i(M.normalMap,b.normalMapTransform),b.normalScale.value.copy(M.normalScale),M.side===fi&&b.normalScale.value.negate()),M.displacementMap&&(b.displacementMap.value=M.displacementMap,i(M.displacementMap,b.displacementMapTransform),b.displacementScale.value=M.displacementScale,b.displacementBias.value=M.displacementBias),M.emissiveMap&&(b.emissiveMap.value=M.emissiveMap,i(M.emissiveMap,b.emissiveMapTransform)),M.specularMap&&(b.specularMap.value=M.specularMap,i(M.specularMap,b.specularMapTransform)),M.alphaTest>0&&(b.alphaTest.value=M.alphaTest);const A=e.get(M),P=A.envMap,w=A.envMapRotation;P&&(b.envMap.value=P,b.envMapRotation.value.setFromMatrix4(iR.makeRotationFromEuler(w)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&b.envMapRotation.value.premultiply(wS),b.reflectivity.value=M.reflectivity,b.ior.value=M.ior,b.refractionRatio.value=M.refractionRatio),M.lightMap&&(b.lightMap.value=M.lightMap,b.lightMapIntensity.value=M.lightMapIntensity,i(M.lightMap,b.lightMapTransform)),M.aoMap&&(b.aoMap.value=M.aoMap,b.aoMapIntensity.value=M.aoMapIntensity,i(M.aoMap,b.aoMapTransform))}function d(b,M){b.diffuse.value.copy(M.color),b.opacity.value=M.opacity,M.map&&(b.map.value=M.map,i(M.map,b.mapTransform))}function h(b,M){b.dashSize.value=M.dashSize,b.totalSize.value=M.dashSize+M.gapSize,b.scale.value=M.scale}function p(b,M,A,P){b.diffuse.value.copy(M.color),b.opacity.value=M.opacity,b.size.value=M.size*A,b.scale.value=P*.5,M.map&&(b.map.value=M.map,i(M.map,b.uvTransform)),M.alphaMap&&(b.alphaMap.value=M.alphaMap,i(M.alphaMap,b.alphaMapTransform)),M.alphaTest>0&&(b.alphaTest.value=M.alphaTest)}function m(b,M){b.diffuse.value.copy(M.color),b.opacity.value=M.opacity,b.rotation.value=M.rotation,M.map&&(b.map.value=M.map,i(M.map,b.mapTransform)),M.alphaMap&&(b.alphaMap.value=M.alphaMap,i(M.alphaMap,b.alphaMapTransform)),M.alphaTest>0&&(b.alphaTest.value=M.alphaTest)}function _(b,M){b.specular.value.copy(M.specular),b.shininess.value=Math.max(M.shininess,1e-4)}function v(b,M){M.gradientMap&&(b.gradientMap.value=M.gradientMap)}function x(b,M){b.metalness.value=M.metalness,M.metalnessMap&&(b.metalnessMap.value=M.metalnessMap,i(M.metalnessMap,b.metalnessMapTransform)),b.roughness.value=M.roughness,M.roughnessMap&&(b.roughnessMap.value=M.roughnessMap,i(M.roughnessMap,b.roughnessMapTransform)),M.envMap&&(b.envMapIntensity.value=M.envMapIntensity)}function E(b,M,A){b.ior.value=M.ior,M.diffuseRoughness>0&&(b.diffuseRoughness.value=M.diffuseRoughness,M.diffuseRoughnessMap&&(b.diffuseRoughnessMap.value=M.diffuseRoughnessMap,i(M.diffuseRoughnessMap,b.diffuseRoughnessMapTransform))),M.sheen>0&&(b.sheenColor.value.copy(M.sheenColor).multiplyScalar(M.sheen),b.sheenRoughness.value=M.sheenRoughness,M.sheenColorMap&&(b.sheenColorMap.value=M.sheenColorMap,i(M.sheenColorMap,b.sheenColorMapTransform)),M.sheenRoughnessMap&&(b.sheenRoughnessMap.value=M.sheenRoughnessMap,i(M.sheenRoughnessMap,b.sheenRoughnessMapTransform))),M.clearcoat>0&&(b.clearcoat.value=M.clearcoat,b.clearcoatRoughness.value=M.clearcoatRoughness,M.clearcoatMap&&(b.clearcoatMap.value=M.clearcoatMap,i(M.clearcoatMap,b.clearcoatMapTransform)),M.clearcoatRoughnessMap&&(b.clearcoatRoughnessMap.value=M.clearcoatRoughnessMap,i(M.clearcoatRoughnessMap,b.clearcoatRoughnessMapTransform)),M.clearcoatNormalMap&&(b.clearcoatNormalMap.value=M.clearcoatNormalMap,i(M.clearcoatNormalMap,b.clearcoatNormalMapTransform),b.clearcoatNormalScale.value.copy(M.clearcoatNormalScale),M.side===fi&&b.clearcoatNormalScale.value.negate())),M.dispersion>0&&(b.dispersion.value=M.dispersion),M.retroreflectivity>0&&(b.retroreflectivity.value=M.retroreflectivity),M.iridescence>0&&(b.iridescence.value=M.iridescence,b.iridescenceIOR.value=M.iridescenceIOR,b.iridescenceThicknessMinimum.value=M.iridescenceThicknessMinimum,b.iridescenceThicknessMaximum.value=M.iridescenceThicknessMaximum,M.iridescenceMap&&(b.iridescenceMap.value=M.iridescenceMap,i(M.iridescenceMap,b.iridescenceMapTransform)),M.iridescenceThicknessMap&&(b.iridescenceThicknessMap.value=M.iridescenceThicknessMap,i(M.iridescenceThicknessMap,b.iridescenceThicknessMapTransform))),M.transmission>0&&(b.transmission.value=M.transmission,b.transmissionSamplerMap.value=A.texture,b.transmissionSamplerSize.value.set(A.width,A.height),M.transmissionMap&&(b.transmissionMap.value=M.transmissionMap,i(M.transmissionMap,b.transmissionMapTransform)),b.thickness.value=M.thickness,M.thicknessMap&&(b.thicknessMap.value=M.thicknessMap,i(M.thicknessMap,b.thicknessMapTransform)),b.attenuationDistance.value=M.attenuationDistance,b.attenuationColor.value.copy(M.attenuationColor)),M.anisotropy>0&&(b.anisotropyVector.value.set(M.anisotropy*Math.cos(M.anisotropyRotation),M.anisotropy*Math.sin(M.anisotropyRotation)),M.anisotropyMap&&(b.anisotropyMap.value=M.anisotropyMap,i(M.anisotropyMap,b.anisotropyMapTransform))),b.specularIntensity.value=M.specularIntensity,b.specularColor.value.copy(M.specularColor),M.specularColorMap&&(b.specularColorMap.value=M.specularColorMap,i(M.specularColorMap,b.specularColorMapTransform)),M.specularIntensityMap&&(b.specularIntensityMap.value=M.specularIntensityMap,i(M.specularIntensityMap,b.specularIntensityMapTransform))}function T(b,M){M.matcap&&(b.matcap.value=M.matcap)}function L(b,M){const A=e.get(M).light;b.referencePosition.value.setFromMatrixPosition(A.matrixWorld),b.nearDistance.value=A.shadow.camera.near,b.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function sR(o,e,i,s){let l={},u={};function d(A,P){const w=P.program;s.uniformBlockBinding(A,w,l[A.id])}function h(A,P){let w=l[A.id];w===void 0&&(T(A),w=p(A),l[A.id]=w,A.addEventListener("dispose",b));const z=P.program;s.updateUBOMapping(A,z);const R=e.render.frame;u[A.id]!==R&&(m(A),u[A.id]=R)}function p(A){const P=o.createBuffer(),w=A.__size,z=A.usage;return o.bindBuffer(o.UNIFORM_BUFFER,P),o.bufferData(o.UNIFORM_BUFFER,w,z),o.bindBuffer(o.UNIFORM_BUFFER,null),P}function m(A){const P=l[A.id],w=A.uniforms,z=A.__cache;o.bindBuffer(o.UNIFORM_BUFFER,P);for(let R=0,y=w.length;R<y;R++){const C=w[R];if(Array.isArray(C))for(let B=0,I=C.length;B<I;B++)_(C[B],R,B,z);else _(C,R,0,z)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function _(A,P,w,z){if(x(A,P,w,z)===!0){const R=A.__offset,y=A.value;if(Array.isArray(y)){let C=0;for(let B=0;B<y.length;B++){const I=y[B],V=L(I,!0);v(I,A.__data,C),C+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else v(y,A.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,R,A.__data)}}function v(A,P,w){typeof A=="number"||typeof A=="boolean"?P[w]=A:A.isMatrix3?(P[w]=A.elements[0],P[w+1]=A.elements[1],P[w+2]=A.elements[2],P[w+3]=0,P[w+4]=A.elements[3],P[w+5]=A.elements[4],P[w+6]=A.elements[5],P[w+7]=0,P[w+8]=A.elements[6],P[w+9]=A.elements[7],P[w+10]=A.elements[8],P[w+11]=0):ArrayBuffer.isView(A)?P.set(A.subarray(0,P.length-w),w):A.toArray(P,w)}function x(A,P,w,z){const R=A.value,y=P+"_"+w;if(Array.isArray(R)){z[y]===void 0&&(z[y]=[]);const C=z[y];let B=!1;for(let I=0;I<R.length;I++)E(R[I],C,I)===!0&&(B=!0);return B}return E(R,z,y)}function E(A,P,w){if(P[w]===void 0)return typeof A=="number"||typeof A=="boolean"?P[w]=A:ArrayBuffer.isView(A)?P[w]=A.slice():P[w]=A.clone(),!0;{const z=P[w];if(typeof A=="number"||typeof A=="boolean"){if(z!==A)return P[w]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(z.equals(A)===!1)return z.copy(A),!0}}return!1}function T(A){const P=A.uniforms;let w=0;const z=16;for(let y=0,C=P.length;y<C;y++){const B=Array.isArray(P[y])?P[y]:[P[y]];for(let I=0,V=B.length;I<V;I++){const H=B[I],k=Array.isArray(H.value)?H.value:[H.value],j=Array.isArray(P[y])||Array.isArray(H.value);let Q=w;for(let q=0,ne=k.length;q<ne;q++){const Z=k[q],le=L(Z,j),be=w%z,Pe=be%le.boundary,lt=be+Pe;w+=Pe,lt!==0&&z-lt<le.storage&&(w+=z-lt),q===0&&(Q=w),w+=le.storage}const W=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new W((w-Q)/Float32Array.BYTES_PER_ELEMENT),H.__offset=Q}}const R=w%z;return R>0&&(w+=z-R),A.__size=w,A.__cache={},this}function L(A,P){const w={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(w.boundary=4,w.storage=4):A.isVector2?(w.boundary=8,w.storage=8):A.isVector3||A.isColor?(w.boundary=16,w.storage=12):A.isVector4?(w.boundary=16,w.storage=16):A.isMatrix3?(w.boundary=16,w.storage=48):A.isMatrix4?(w.boundary=16,w.storage=64):A.isTexture?bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(w.boundary=16,w.storage=A.byteLength):bt("WebGLRenderer: Unsupported uniform value type.",A),P===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function b(A){const P=A.target;P.removeEventListener("dispose",b),o.deleteBuffer(l[P.id]),delete l[P.id],delete u[P.id]}function M(){for(const A in l)o.deleteBuffer(l[A]);l={},u={}}return{bind:d,update:h,dispose:M}}const rR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let La=null;function oR(){return La===null&&(La=new cS(rR,16,16,Cr,di),La.name="DFG_LUT",La.minFilter=Ei,La.magFilter=Ei,La.wrapS=ci,La.wrapT=ci,La.generateMipmaps=!1,La.needsUpdate=!0),La}class lR{constructor(e={}){const{canvas:i=TE(),context:s=null,depth:l=!0,stencil:u=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:x=!1,outputBufferType:E=Fi}=e;this.isWebGLRenderer=!0;let T;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");T=s.getContextAttributes().alpha}else T=d;const L=E,b=new Set([Zm,Ym,qm]),M=new Set([Fi,za,oc,ko,jm,Xm]),A=new Uint32Array(4),P=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]};let z=null,R=null;const y=[],C=[];let B=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ls,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const I=this;let V=!1,H=null,k=null,j=null,Q=null;this._outputColorSpace=bi;let W=0,q=0,ne=null,Z=-1,le=null;const be=new pn,Pe=new pn;let lt=null;const O=new Et(0);let ie=0,Ae=i.width,Ne=i.height,Te=1,ke=null,ee=null;const ae=new pn(0,0,Ae,Ne),Le=new pn(0,0,Ae,Ne);let Qe=!1;const ye=new cc,He=new Jm;let tt=!1,ut=!1;const st=new rn,Ht=new se,Kt=new pn,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let jt=!1;function un(){return ne===null?Te:1}let $=s;function An(U,K){return i.getContext(U,K)}let Ee,vt,Ve,Xt,Je,dt,G,N,fe,ze,ce,_e,Fe,ve,Se,Y,F,ue,pe,Oe,Ie,Ue,qe;try{const U={alpha:!0,depth:l,stencil:u,antialias:h,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:_,failIfMajorPerformanceCaveat:v};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${zm}`),i.addEventListener("webglcontextlost",$e,!1),i.addEventListener("webglcontextrestored",_t,!1),i.addEventListener("webglcontextcreationerror",De,!1),$===null){const K="webgl2";if($=An(K,U),$===null)throw An(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(U){throw i.removeEventListener("webglcontextlost",$e,!1),i.removeEventListener("webglcontextrestored",_t,!1),i.removeEventListener("webglcontextcreationerror",De,!1),qt("WebGLRenderer: "+U.message),U}function et(){Ee=new fC($),Ee.init(),Ie=new J3($,Ee),vt=new eC($,Ee,e,Ie),Ve=new Q3($,Ee),vt.reversedDepthBuffer&&x&&Ve.buffers.depth.setReversed(!0),k=$.createFramebuffer(),j=$.createFramebuffer(),Q=$.createFramebuffer(),Xt=new pC($),Je=new z3,dt=new K3($,Ee,Ve,Je,vt,Ie,Xt),G=new uC(I),N=new gT($),Ue=new Jw($,N),fe=new dC($,N,Xt,Ue),ze=new gC($,fe,N,Ue,Xt),ue=new mC($,vt,dt),Se=new tC(Je),ce=new P3(I,G,Ee,vt,Ue,Se),_e=new aR(I,Je),Fe=new B3,ve=new j3(Ee),F=new Kw(I,G,Ve,ze,T,p),Y=new Z3(I,ze,vt),qe=new sR($,Xt,vt,Ve),pe=new $w($,Ee,Xt),Oe=new hC($,Ee,Xt),Xt.programs=ce.programs,I.capabilities=vt,I.extensions=Ee,I.properties=Je,I.renderLists=Fe,I.shadowMap=Y,I.state=Ve,I.info=Xt}L!==Fi&&(B=new xC(L,i.width,i.height,h,l,u));const Be=new nR(I,$);this.xr=Be,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){const U=Ee.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){const U=Ee.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return Te},this.setPixelRatio=function(U){U!==void 0&&(Te=U,this.setSize(Ae,Ne,!1))},this.getSize=function(U){return U.set(Ae,Ne)},this.setSize=function(U,K,Me=!0){if(Be.isPresenting){bt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=U,Ne=K,i.width=Math.floor(U*Te),i.height=Math.floor(K*Te),Me===!0&&(i.style.width=U+"px",i.style.height=K+"px"),B!==null&&B.setSize(i.width,i.height),this.setViewport(0,0,U,K)},this.getDrawingBufferSize=function(U){return U.set(Ae*Te,Ne*Te).floor()},this.setDrawingBufferSize=function(U,K,Me){Ae=U,Ne=K,Te=Me,i.width=Math.floor(U*Me),i.height=Math.floor(K*Me),this.setViewport(0,0,U,K)},this.setEffects=function(U){if(L===Fi){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(U){for(let K=0;K<U.length;K++)if(U[K].isOutputPass===!0){bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(U||[])},this.getCurrentViewport=function(U){return U.copy(be)},this.getViewport=function(U){return U.copy(ae)},this.setViewport=function(U,K,Me,he){U.isVector4?ae.set(U.x,U.y,U.z,U.w):ae.set(U,K,Me,he),Ve.viewport(be.copy(ae).multiplyScalar(un()).round())},this.getScissor=function(U){return U.copy(Le)},this.setScissor=function(U,K,Me,he){U.isVector4?Le.set(U.x,U.y,U.z,U.w):Le.set(U,K,Me,he),Ve.scissor(Pe.copy(Le).multiplyScalar(un()).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(U){Ve.setScissorTest(Qe=U)},this.setOpaqueSort=function(U){ke=U},this.setTransparentSort=function(U){ee=U},this.getClearColor=function(U){return U.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(U=!0,K=!0,Me=!0){let he=0;if(U){let me=!1;if(ne!==null){const je=ne.texture.format;me=b.has(je)}if(me){const je=ne.texture.type,nt=M.has(je),Xe=F.getClearColor(),Ye=F.getClearAlpha(),at=Xe.r,mt=Xe.g,At=Xe.b;nt?(A[0]=at,A[1]=mt,A[2]=At,A[3]=Ye,$.clearBufferuiv($.COLOR,0,A)):(P[0]=at,P[1]=mt,P[2]=At,P[3]=Ye,$.clearBufferiv($.COLOR,0,P))}else he|=$.COLOR_BUFFER_BIT}K&&(he|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Me&&(he|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),he!==0&&$.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(U){U.setRenderer(this),H=U},this.dispose=function(){i.removeEventListener("webglcontextlost",$e,!1),i.removeEventListener("webglcontextrestored",_t,!1),i.removeEventListener("webglcontextcreationerror",De,!1),F.dispose(),Fe.dispose(),ve.dispose(),dt.dispose(),Je.dispose(),G.dispose(),ze.dispose(),fe.dispose(),Ue.dispose(),qe.dispose(),ce.dispose(),Be.dispose(),Be.removeEventListener("sessionstart",Ai),Be.removeEventListener("sessionend",ds),Gi.stop()};function $e(U){U.preventDefault(),bf("WebGLRenderer: Context Lost."),V=!0}function _t(){bf("WebGLRenderer: Context Restored."),V=!1;const U=Xt.autoReset,K=Y.enabled,Me=Y.autoUpdate,he=Y.needsUpdate,me=Y.type;et(),Xt.autoReset=U,Y.enabled=K,Y.autoUpdate=Me,Y.needsUpdate=he,Y.type=me}function De(U){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function yt(U){const K=U.target;K.removeEventListener("dispose",yt),St(K)}function St(U){Wt(U),Je.remove(U)}function Wt(U){const K=Je.get(U).programs;K!==void 0&&(K.forEach(function(Me){ce.releaseProgram(Me)}),U.isShaderMaterial&&ce.releaseShaderCache(U))}this.renderBufferDirect=function(U,K,Me,he,me,je){K===null&&(K=Yt);const nt=me.isMesh&&me.matrixWorld.determinantAffine()<0,Xe=hs(U,K,Me,he,me);Ve.setMaterial(he,nt);let Ye=Me.index,at=1;if(he.wireframe===!0){if(Ye=fe.getWireframeAttribute(Me),Ye===void 0)return;at=2}const mt=Me.drawRange,At=Me.attributes.position;let We=mt.start*at,Dt=(mt.start+mt.count)*at;je!==null&&(We=Math.max(We,je.start*at),Dt=Math.min(Dt,(je.start+je.count)*at)),Ye!==null?(We=Math.max(We,0),Dt=Math.min(Dt,Ye.count)):At!=null&&(We=Math.max(We,0),Dt=Math.min(Dt,At.count));const vn=Dt-We;if(vn<0||vn===1/0)return;Ue.setup(me,he,Xe,Me,Ye);let en,Gt=pe;if(Ye!==null&&(en=N.get(Ye),Gt=Oe,Gt.setIndex(en)),me.isMesh)he.wireframe===!0?(Ve.setLineWidth(he.wireframeLinewidth*un()),Gt.setMode($.LINES)):Gt.setMode($.TRIANGLES);else if(me.isLine){let xn=he.linewidth;xn===void 0&&(xn=1),Ve.setLineWidth(xn*un()),me.isLineSegments?Gt.setMode($.LINES):me.isLineLoop?Gt.setMode($.LINE_LOOP):Gt.setMode($.LINE_STRIP)}else me.isPoints?Gt.setMode($.POINTS):me.isSprite&&Gt.setMode($.TRIANGLES);if(me.isBatchedMesh)if(Ee.get("WEBGL_multi_draw"))Gt.renderMultiDraw(me._multiDrawStarts,me._multiDrawCounts,me._multiDrawCount);else{const xn=me._multiDrawStarts,ot=me._multiDrawCounts,Bn=me._multiDrawCount,kt=Ye?N.get(Ye).bytesPerElement:1,Ha=Je.get(he).currentProgram.getUniforms();for(let xt=0;xt<Bn;xt++)Ha.setValue($,"_gl_DrawID",xt),Gt.render(xn[xt]/kt,ot[xt])}else if(me.isInstancedMesh)Gt.renderInstances(We,vn,me.count);else if(Me.isInstancedBufferGeometry){const xn=Me._maxInstanceCount!==void 0?Me._maxInstanceCount:1/0,ot=Math.min(Me.instanceCount,xn);Gt.renderInstances(We,vn,ot)}else Gt.render(We,vn)};function Hi(U,K,Me,he){H!==null&&U.isNodeMaterial&&H.setObject(he,U),tt===!0&&Se.setState(U,Me,!1),U.transparent===!0&&U.side===ia&&U.forceSinglePass===!1?(U.side=fi,U.needsUpdate=!0,gi(U,K,he),U.side=wr,U.needsUpdate=!0,gi(U,K,he),U.side=ia):gi(U,K,he)}this.compile=function(U,K,Me=null){Me===null&&(Me=U),H!==null&&H.renderStart(U,K,Me),R=ve.get(Me),R.init(K),C.push(R),Me.traverseVisible(function(me){me.isLight&&me.layers.test(K.layers)&&(R.pushLight(me),me.castShadow&&R.pushShadow(me))}),U!==Me&&U.traverseVisible(function(me){me.isLight&&me.layers.test(K.layers)&&(R.pushLight(me),me.castShadow&&R.pushShadow(me))}),R.setupLights(),H!==null&&H.updateLights(R.state.lightsArray),ut=this.localClippingEnabled,tt=Se.init(this.clippingPlanes,ut),tt===!0&&Se.setGlobalState(this.clippingPlanes,K),H!==null&&Y.render(R.state.shadowsArray,Me,K);const he=new Set;return U.traverse(function(me){if(!(me.isMesh||me.isPoints||me.isLine||me.isSprite))return;const je=me.material;if(je)if(Array.isArray(je))for(let nt=0;nt<je.length;nt++){const Xe=je[nt];Hi(Xe,Me,K,me),he.add(Xe)}else Hi(je,Me,K,me),he.add(je)}),R=C.pop(),H!==null&&H.renderEnd(),he},this.compileAsync=function(U,K,Me=null){const he=this.compile(U,K,Me);return new Promise(me=>{function je(){if(he.forEach(function(nt){const Ye=Je.get(nt).currentProgram;(Ye===void 0||Ye.isReady())&&he.delete(nt)}),he.size===0){me(U);return}setTimeout(je,10)}Ee.get("KHR_parallel_shader_compile")!==null?je():setTimeout(je,10)})};let wn=null;function fs(U){wn&&wn(U)}function Ai(){Gi.stop()}function ds(){Gi.start()}const Gi=new vS;Gi.setAnimationLoop(fs),typeof self<"u"&&Gi.setContext(self),this.setAnimationLoop=function(U){wn=U,Be.setAnimationLoop(U),U===null?Gi.stop():Gi.start()},Be.addEventListener("sessionstart",Ai),Be.addEventListener("sessionend",ds),this.render=function(U,K){if(K!==void 0&&K.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;H!==null&&H.renderStart(U,K);const Me=Be.enabled===!0&&Be.isPresenting===!0,he=B!==null&&(ne===null||Me)&&B.begin(I,ne);if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Be.enabled===!0&&Be.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(Be.cameraAutoUpdate===!0&&Be.updateCamera(K),K=Be.getCamera()),U.isScene===!0&&U.onBeforeRender(I,U,K,ne),R=ve.get(U,C.length),R.init(K),R.state.textureUnits=dt.getTextureUnits(),C.push(R),st.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?He.setFromArrayCamera(K):ye.setFromProjectionMatrix(st,xa,K.reversedDepth),ut=this.localClippingEnabled,tt=Se.init(this.clippingPlanes,ut),z=Fe.get(U,y.length),z.init(),y.push(z),this.info.render.frame++,Be.enabled===!0&&Be.isPresenting===!0){const nt=I.xr.getDepthSensingMesh();nt!==null&&Ba(nt,K,-1/0,I.sortObjects)}Ba(U,K,0,I.sortObjects),z.finish(),H!==null&&H.updateLights(R.state.lightsArray),I.sortObjects===!0&&z.sort(ke,ee),jt=Be.enabled===!1||Be.isPresenting===!1||Be.hasDepthSensing()===!1,jt&&F.addToRenderList(z,U),this.info.autoReset===!0&&this.info.reset(),tt===!0&&Se.beginShadows();const me=R.state.shadowsArray;if(Y.render(me,U,K),tt===!0&&Se.endShadows(),(he&&B.hasRenderPass())===!1){const nt=z.opaque,Xe=z.transmissive;if(R.setupLights(),K.isArrayCamera){const Ye=K.cameras;if(Xe.length>0)for(let at=0,mt=Ye.length;at<mt;at++){const At=Ye[at];sa(nt,Xe,U,At)}jt&&F.render(U);for(let at=0,mt=Ye.length;at<mt;at++){const At=Ye[at];Fa(z,U,At,At.viewport)}}else Xe.length>0&&sa(nt,Xe,U,K),jt&&F.render(U),Fa(z,U,K)}ne!==null&&q===0&&(dt.updateMultisampleRenderTarget(ne),dt.updateRenderTargetMipmap(ne)),he&&B.end(I),U.isScene===!0&&U.onAfterRender(I,U,K),Ue.resetDefaultState(),Z=-1,le=null,C.pop(),C.length>0?(R=C[C.length-1],dt.setTextureUnits(R.state.textureUnits),tt===!0&&Se.setGlobalState(I.clippingPlanes,R.state.camera)):R=null,y.pop(),y.length>0?z=y[y.length-1]:z=null,H!==null&&H.renderEnd()};function Ba(U,K,Me,he){if(U.visible===!1)return;if(U.layers.test(K.layers)){if(U.isGroup)Me=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(K);else if(U.isLight)R.pushLight(U),U.castShadow&&R.pushShadow(U);else if(U.isSprite){const nt=K.isArrayCamera?He:ye;if(!U.frustumCulled||U.intersectsFrustum(nt)){he&&Kt.setFromMatrixPosition(U.matrixWorld).applyMatrix4(st);const Xe=ze.update(U),Ye=U.material;Ye.visible&&z.push(U,Xe,Ye,Me,Kt.z,null,K)}}else if(U.isMesh||U.isLine||U.isPoints){const nt=K.isArrayCamera?He:ye;if(!U.frustumCulled||U.intersectsFrustum(nt)){const Xe=ze.update(U),Ye=U.material;if(he&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),Kt.copy(U.boundingSphere.center)):(Xe.boundingSphere===null&&Xe.computeBoundingSphere(),Kt.copy(Xe.boundingSphere.center)),Kt.applyMatrix4(U.matrixWorld).applyMatrix4(st)),Array.isArray(Ye)){const at=Xe.groups;for(let mt=0,At=at.length;mt<At;mt++){const We=at[mt],Dt=Ye[We.materialIndex];Dt&&Dt.visible&&z.push(U,Xe,Dt,Me,Kt.z,We,K)}}else Ye.visible&&z.push(U,Xe,Ye,Me,Kt.z,null,K)}}}const je=U.children;for(let nt=0,Xe=je.length;nt<Xe;nt++)Ba(je[nt],K,Me,he)}function Fa(U,K,Me,he){const{opaque:me,transmissive:je,transparent:nt}=U;R.setupLightsView(Me),tt===!0&&Se.setGlobalState(I.clippingPlanes,Me),he&&Ve.viewport(be.copy(he)),me.length>0&&Jn(me,K,Me),je.length>0&&Jn(je,K,Me),nt.length>0&&Jn(nt,K,Me),Ve.buffers.depth.setTest(!0),Ve.buffers.depth.setMask(!0),Ve.buffers.color.setMask(!0),Ve.setPolygonOffset(!1)}function sa(U,K,Me,he){if((Me.isScene===!0?Me.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[he.id]===void 0){const We=Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[he.id]=new hi(1,1,{generateMipmaps:!0,type:We?di:Fi,minFilter:Ys,samples:Math.max(4,vt.samples),stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Bt.workingColorSpace})}const je=R.state.transmissionRenderTarget[he.id],nt=he.viewport||be;je.setSize(nt.z*I.transmissionResolutionScale,nt.w*I.transmissionResolutionScale);const Xe=I.getRenderTarget(),Ye=I.getActiveCubeFace(),at=I.getActiveMipmapLevel();I.setRenderTarget(je),I.getClearColor(O),ie=I.getClearAlpha(),ie<1&&I.setClearColor(16777215,.5),I.clear(),jt&&F.render(Me);const mt=I.toneMapping;I.toneMapping=ls;const At=he.viewport;if(he.viewport!==void 0&&(he.viewport=void 0),R.setupLightsView(he),tt===!0&&Se.setGlobalState(I.clippingPlanes,he),Jn(U,Me,he),dt.updateMultisampleRenderTarget(je),dt.updateRenderTargetMipmap(je),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let Dt=0,vn=K.length;Dt<vn;Dt++){const en=K[Dt],{object:Gt,geometry:xn,material:ot,group:Bn}=en;if(ot.side===ia&&Gt.layers.test(he.layers)){const kt=ot.side;ot.side=fi,ot.needsUpdate=!0,wi(Gt,Me,he,xn,ot,Bn),ot.side=kt,ot.needsUpdate=!0,We=!0}}We===!0&&(dt.updateMultisampleRenderTarget(je),dt.updateRenderTargetMipmap(je))}I.setRenderTarget(Xe,Ye,at),I.setClearColor(O,ie),At!==void 0&&(he.viewport=At),I.toneMapping=mt}function Jn(U,K,Me){const he=K.isScene===!0?K.overrideMaterial:null;for(let me=0,je=U.length;me<je;me++){const nt=U[me],{object:Xe,geometry:Ye,group:at}=nt;let mt=nt.material;mt.allowOverride===!0&&he!==null&&(mt=he),Xe.layers.test(Me.layers)&&wi(Xe,K,Me,Ye,mt,at)}}function wi(U,K,Me,he,me,je){H!==null&&me.isNodeMaterial&&H.setObject(U,me),U.onBeforeRender(I,K,Me,he,me,je),U.modelViewMatrix.multiplyMatrices(Me.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),me.onBeforeRender(I,K,Me,he,U,je),me.transparent===!0&&me.side===ia&&me.forceSinglePass===!1?(me.side=fi,me.needsUpdate=!0,I.renderBufferDirect(Me,K,he,me,U,je),me.side=wr,me.needsUpdate=!0,I.renderBufferDirect(Me,K,he,me,U,je),me.side=ia):I.renderBufferDirect(Me,K,he,me,U,je),U.onAfterRender(I,K,Me,he,me,je)}function mi(U){let K=0;for(const Me of U)Me.texture!==null&&K++;return K}function gi(U,K,Me){K.isScene!==!0&&(K=Yt);const he=Je.get(U),me=R.state.lights,je=R.state.shadowsArray,nt=me.state.version,Xe=ce.getParameters(U,me.state,je,K,Me,R.state.lightProbeGridArray),Ye=ce.getProgramCacheKey(Xe);let at=he.programs;he.environment=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?K.environment:null,he.fog=K.fog;const mt=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap;he.envMap=G.get(U.envMap||he.environment,mt),he.envMapRotation=he.environment!==null&&U.envMap===null?K.environmentRotation:U.envMapRotation,at===void 0&&(U.addEventListener("dispose",yt),at=new Map,he.programs=at,he.programVariants=new Map);let At=at.get(Ye);if(At!==void 0){if(he.currentProgram===At&&he.lightsStateVersion===nt)return oa(U,Xe),At}else Xe.uniforms=ce.getUniforms(U),H!==null&&U.isNodeMaterial&&H.build(U,Me,Xe),U.onBeforeCompile(Xe,I),At=ce.acquireProgram(Xe,Ye),at.set(Ye,At),he.uniforms=Xe.uniforms;const We=he.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(We.clippingPlanes=Se.uniform),oa(U,Xe),he.needsLights=yn(U),he.lightsStateVersion=nt,he.needsLights&&(We.ambientLightColor.value=me.state.ambient,We.lightProbe.value=me.state.probe,We.sunLights.value=me.state.sun,We.sunLightShadows.value=me.state.sunShadow,We.directionalLights.value=me.state.directional,We.directionalLightShadows.value=me.state.directionalShadow,We.spotLights.value=me.state.spot,We.spotLightShadows.value=me.state.spotShadow,We.rectAreaLights.value=me.state.rectArea,We.ltc_1.value=me.state.rectAreaLTC1,We.ltc_2.value=me.state.rectAreaLTC2,We.pointLights.value=me.state.point,We.pointLightShadows.value=me.state.pointShadow,We.hemisphereLights.value=me.state.hemi,We.sunShadowMatrix.value=me.state.sunShadowMatrix,We.sunShadowCascade.value=me.state.sunShadowCascade,We.directionalShadowMatrix.value=me.state.directionalShadowMatrix,We.spotLightMatrix.value=me.state.spotLightMatrix,We.spotLightMap.value=me.state.spotLightMap,We.pointShadowMatrix.value=me.state.pointShadowMatrix),he.numLightProbeGrids=mi(R.state.lightProbeGridArray),he.currentProgram=At,he.uniformsList=null,At}function ra(U,K,Me,he,me){const je=Je.get(U),nt=je.currentProgram.id+","+he+","+me;let Xe=je.programVariants.get(nt);return Xe===void 0?(Xe=gi(U,K,Me),je.programVariants.set(nt,Xe)):(je.currentProgram=Xe,je.uniformsList=null,je.outputColorSpace=he,je.toneMapping=me),Xe}function ki(U){if(U.uniformsList===null){const K=U.currentProgram.getUniforms();U.uniformsList=gf.seqWithValue(K.seq,U.uniforms)}return U.uniformsList}function oa(U,K){const Me=Je.get(U);Me.outputColorSpace=K.outputColorSpace,Me.batching=K.batching,Me.batchingColor=K.batchingColor,Me.instancing=K.instancing,Me.instancingColor=K.instancingColor,Me.instancingMorph=K.instancingMorph,Me.skinning=K.skinning,Me.morphTargets=K.morphTargets,Me.morphNormals=K.morphNormals,Me.morphColors=K.morphColors,Me.morphTargetsCount=K.morphTargetsCount,Me.numClippingPlanes=K.numClippingPlanes,Me.numIntersection=K.numClipIntersection,Me.vertexAlphas=K.vertexAlphas,Me.vertexTangents=K.vertexTangents,Me.toneMapping=K.toneMapping}function hs(U,K,Me,he,me){K.isScene!==!0&&(K=Yt),dt.resetTextureUnits();const je=K.fog,nt=he.isMeshStandardMaterial||he.isMeshLambertMaterial||he.isMeshPhongMaterial?K.environment:null,Xe=ne===null?I.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Bt.workingColorSpace,Ye=he.isMeshStandardMaterial||he.isMeshLambertMaterial&&!he.envMap||he.isMeshPhongMaterial&&!he.envMap,at=G.get(he.envMap||nt,Ye),mt=he.vertexColors===!0&&!!Me.attributes.color&&Me.attributes.color.itemSize===4,At=!!Me.attributes.tangent&&(!!he.normalMap||he.anisotropy>0),We=!!Me.morphAttributes.position,Dt=!!Me.morphAttributes.normal,vn=!!Me.morphAttributes.color;let en=ls;he.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(en=I.toneMapping);const Gt=Me.morphAttributes.position||Me.morphAttributes.normal||Me.morphAttributes.color,xn=Gt!==void 0?Gt.length:0,ot=Je.get(he),Bn=R.state.lights;if(tt===!0&&(ut===!0||U!==le)){const hn=U===le&&he.id===Z;Se.setState(he,U,hn)}let kt=!1,Ha=!1;he.version===ot.__version?ot.needsLights&&ot.lightsStateVersion!==Bn.state.version||me.isBatchedMesh&&ot.batching===!1||!me.isBatchedMesh&&ot.batching===!0||me.isBatchedMesh&&ot.batchingColor===!0&&me._colorsTexture===null||me.isBatchedMesh&&ot.batchingColor===!1&&me._colorsTexture!==null||me.isInstancedMesh&&ot.instancing===!1||!me.isInstancedMesh&&ot.instancing===!0||me.isSkinnedMesh&&ot.skinning===!1||!me.isSkinnedMesh&&ot.skinning===!0||me.isInstancedMesh&&ot.instancingColor===!0&&me.instanceColor===null||me.isInstancedMesh&&ot.instancingColor===!1&&me.instanceColor!==null||me.isInstancedMesh&&ot.instancingMorph===!0&&me.morphTexture===null||me.isInstancedMesh&&ot.instancingMorph===!1&&me.morphTexture!==null||ot.envMap!==at||he.fog===!0&&ot.fog!==je||ot.numClippingPlanes!==void 0&&(ot.numClippingPlanes!==Se.numPlanes||ot.numIntersection!==Se.numIntersection)||ot.vertexAlphas!==mt||ot.vertexTangents!==At||ot.morphTargets!==We||ot.morphNormals!==Dt||ot.morphColors!==vn||ot.morphTargetsCount!==xn||ot.numLightProbeGrids!==mi(R.state.lightProbeGridArray)?kt=!0:(ot.outputColorSpace!==Xe||ot.toneMapping!==en)&&(Ha=!0):(kt=!0,ot.__version=he.version);let xt=ot.currentProgram;(kt===!0||Ha===!0)&&(xt=Ha===!0?ra(he,K,me,Xe,en):gi(he,K,me),H&&he.isNodeMaterial&&H.onUpdateProgram(he,xt,ot));let $s=!1,Ci=!1,ji=!1;const wt=xt.getUniforms(),Zt=ot.uniforms;if(Ve.useProgram(xt.program)&&($s=!0,Ci=!0,ji=!0),he.id!==Z&&(Z=he.id,Ci=!0),$s||le!==U){Ve.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),wt.setValue($,"projectionMatrix",U.projectionMatrix),wt.setValue($,"viewMatrix",U.matrixWorldInverse);const Mn=wt.map.cameraPosition;Mn!==void 0&&Mn.setValue($,Ht.setFromMatrixPosition(U.matrixWorld)),vt.logarithmicDepthBuffer&&wt.setValue($,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(he.isMeshPhongMaterial||he.isMeshToonMaterial||he.isMeshLambertMaterial||he.isMeshBasicMaterial||he.isMeshStandardMaterial||he.isShaderMaterial)&&wt.setValue($,"isOrthographic",U.isOrthographicCamera===!0),le!==U&&(le=U,Ci=!0,ji=!0)}if(ot.needsLights&&(Bn.state.sunShadowMap.length>0&&wt.setValue($,"sunShadowMap",Bn.state.sunShadowMap,dt),Bn.state.directionalShadowMap.length>0&&wt.setValue($,"directionalShadowMap",Bn.state.directionalShadowMap,dt),Bn.state.spotShadowMap.length>0&&wt.setValue($,"spotShadowMap",Bn.state.spotShadowMap,dt),Bn.state.pointShadowMap.length>0&&wt.setValue($,"pointShadowMap",Bn.state.pointShadowMap,dt)),me.isSkinnedMesh){wt.setOptional($,me,"bindMatrix"),wt.setOptional($,me,"bindMatrixInverse");const hn=me.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),wt.setValue($,"boneTexture",hn.boneTexture,dt))}me.isBatchedMesh&&(wt.setOptional($,me,"batchingTexture"),wt.setValue($,"batchingTexture",me._matricesTexture,dt),wt.setOptional($,me,"batchingIdTexture"),wt.setValue($,"batchingIdTexture",me._indirectTexture,dt),wt.setOptional($,me,"batchingColorTexture"),me._colorsTexture!==null&&wt.setValue($,"batchingColorTexture",me._colorsTexture,dt));const vi=Me.morphAttributes;if((vi.position!==void 0||vi.normal!==void 0||vi.color!==void 0)&&ue.update(me,Me,xt),(Ci||ot.receiveShadow!==me.receiveShadow)&&(ot.receiveShadow=me.receiveShadow,wt.setValue($,"receiveShadow",me.receiveShadow)),(he.isMeshStandardMaterial||he.isMeshLambertMaterial||he.isMeshPhongMaterial)&&he.envMap===null&&K.environment!==null&&(Zt.envMapIntensity.value=K.environmentIntensity),Zt.dfgLUT!==void 0&&(Zt.dfgLUT.value=oR()),Ci){if(wt.setValue($,"toneMappingExposure",I.toneMappingExposure),ot.needsLights&&Vi(Zt,ji),je&&he.fog===!0&&_e.refreshFogUniforms(Zt,je),_e.refreshMaterialUniforms(Zt,he,Te,Ne,R.state.transmissionRenderTarget[U.id]),ot.needsLights&&ot.numLightProbeGrids>0){const hn=w;let Mn=0;for(const Xi of R.state.lightProbeGridArray)Xi.texture!==null&&(hn.textures[Mn]=Xi.texture,hn.min[Mn]=Xi.boundingBox.min,hn.max[Mn]=Xi.boundingBox.max,hn.resolution[Mn]=Xi.resolution,Mn++);for(const Xi in hn)hn[Xi].length=Mn;Zt.probesSH.value=hn.textures,Zt.probesMin.value=hn.min,Zt.probesMax.value=hn.max,Zt.probesResolution.value=hn.resolution}gf.upload($,ki(ot),Zt,dt)}if(he.isShaderMaterial&&he.uniformsNeedUpdate===!0&&(gf.upload($,ki(ot),Zt,dt),he.uniformsNeedUpdate=!1),he.isSpriteMaterial&&wt.setValue($,"center",me.center),wt.setValue($,"modelViewMatrix",me.modelViewMatrix),wt.setValue($,"normalMatrix",me.normalMatrix),wt.setValue($,"modelMatrix",me.matrixWorld),he.uniformsGroups!==void 0){const hn=he.uniformsGroups;for(let Mn=0,Xi=hn.length;Mn<Xi;Mn++){const pc=hn[Mn];qe.update(pc,xt),qe.bind(pc,xt)}}return xt}function Vi(U,K){U.ambientLightColor.needsUpdate=K,U.lightProbe.needsUpdate=K,U.sunLights.needsUpdate=K,U.sunLightShadows.needsUpdate=K,U.directionalLights.needsUpdate=K,U.directionalLightShadows.needsUpdate=K,U.pointLights.needsUpdate=K,U.pointLightShadows.needsUpdate=K,U.spotLights.needsUpdate=K,U.spotLightShadows.needsUpdate=K,U.rectAreaLights.needsUpdate=K,U.hemisphereLights.needsUpdate=K}function yn(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(U,K,Me){const he=Je.get(U);he.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,he.__autoAllocateDepthBuffer===!1&&(he.__useRenderToTexture=!1),Je.get(U.texture).__webglTexture=K,Je.get(U.depthTexture).__webglTexture=he.__autoAllocateDepthBuffer?void 0:Me,he.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,K){const Me=Je.get(U);Me.__webglFramebuffer=K,Me.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(U,K=0,Me=0){ne=U,W=K,q=Me;let he=null,me=!1,je=!1;if(U){const Xe=Je.get(U);if(Xe.__useDefaultFramebuffer!==void 0){Ve.bindFramebuffer($.FRAMEBUFFER,Xe.__webglFramebuffer),be.copy(U.viewport),Pe.copy(U.scissor),lt=U.scissorTest,Ve.viewport(be),Ve.scissor(Pe),Ve.setScissorTest(lt),Z=-1;return}else if(Xe.__webglFramebuffer===void 0)dt.setupRenderTarget(U);else if(Xe.__hasExternalTextures)dt.rebindTextures(U,Je.get(U.texture).__webglTexture,Je.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){const mt=U.depthTexture;if(Xe.__boundDepthTexture!==mt){if(mt!==null&&Je.has(mt)&&(U.width!==mt.image.width||U.height!==mt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");dt.setupDepthRenderbuffer(U)}}const Ye=U.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(je=!0);const at=Je.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(at[K])?he=at[K][Me]:he=at[K],me=!0):U.samples>0&&dt.useMultisampledRTT(U)===!1?he=Je.get(U).__webglMultisampledFramebuffer:Array.isArray(at)?he=at[Me]:he=at,be.copy(U.viewport),Pe.copy(U.scissor),lt=U.scissorTest}else be.copy(ae).multiplyScalar(Te).floor(),Pe.copy(Le).multiplyScalar(Te).floor(),lt=Qe;if(Me!==0&&(he=k),Ve.bindFramebuffer($.FRAMEBUFFER,he)&&Ve.drawBuffers(U,he),Ve.viewport(be),Ve.scissor(Pe),Ve.setScissorTest(lt),me){const Xe=Je.get(U.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+K,Xe.__webglTexture,Me)}else if(je){const Xe=K;for(let Ye=0;Ye<U.textures.length;Ye++){const at=Je.get(U.textures[Ye]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+Ye,at.__webglTexture,Me,Xe)}}else if(U!==null&&Me!==0){const Xe=Je.get(U.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Xe.__webglTexture,Me)}Z=-1};function jn(U){const K=Je.get(U);return(K.__readFormat!==U.format||K.__readType!==U.type)&&(K.__readFormat=U.format,K.__readType=U.type,K.__formatReadable=vt.textureFormatReadable(U.format),K.__typeReadable=vt.textureTypeReadable(U.type)),K}this.readRenderTargetPixels=function(U,K,Me,he,me,je,nt,Xe=0){if(!(U&&U.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=Je.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&nt!==void 0&&(Ye=Ye[nt],Array.isArray(Ye)&&(Ye=Ye[0])),Ye){Ve.bindFramebuffer($.FRAMEBUFFER,Ye);try{const at=U.textures[Xe],mt=at.format,At=at.type;U.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Xe);const We=jn(at);if(We.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(We.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=U.width-he&&Me>=0&&Me<=U.height-me&&$.readPixels(K,Me,he,me,Ie.convert(mt),Ie.convert(At),je)}finally{const at=ne!==null?Je.get(ne).__webglFramebuffer:null;Ve.bindFramebuffer($.FRAMEBUFFER,at)}}},this.readRenderTargetPixelsAsync=async function(U,K,Me,he,me,je,nt,Xe=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=Je.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&nt!==void 0&&(Ye=Ye[nt],Array.isArray(Ye)&&(Ye=Ye[0])),Ye)if(K>=0&&K<=U.width-he&&Me>=0&&Me<=U.height-me){Ve.bindFramebuffer($.FRAMEBUFFER,Ye);const at=U.textures[Xe],mt=at.format,At=at.type;U.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Xe);const We=jn(at);if(We.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(We.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Dt=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,Dt),$.bufferData($.PIXEL_PACK_BUFFER,je.byteLength,$.STREAM_READ),$.readPixels(K,Me,he,me,Ie.convert(mt),Ie.convert(At),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null);const vn=ne!==null?Je.get(ne).__webglFramebuffer:null;Ve.bindFramebuffer($.FRAMEBUFFER,vn);const en=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await AE($,en,4),$.bindBuffer($.PIXEL_PACK_BUFFER,Dt),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,je),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(Dt),$.deleteSync(en),je}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,K=null,Me=0){const he=Math.pow(2,-Me),me=Math.floor(U.image.width*he),je=Math.floor(U.image.height*he),nt=K!==null?K.x:0,Xe=K!==null?K.y:0;dt.setTexture2D(U,0),$.copyTexSubImage2D($.TEXTURE_2D,Me,0,0,nt,Xe,me,je),Ve.unbindTexture()},this.copyTextureToTexture=function(U,K,Me=null,he=null,me=0,je=0){let nt,Xe,Ye,at,mt,At,We,Dt,vn;const en=U.isCompressedTexture?U.mipmaps[je]:U.image;if(Me!==null)nt=Me.max.x-Me.min.x,Xe=Me.max.y-Me.min.y,Ye=Me.isBox3?Me.max.z-Me.min.z:1,at=Me.min.x,mt=Me.min.y,At=Me.isBox3?Me.min.z:0;else{const wt=Math.pow(2,-me);nt=Math.floor(en.width*wt),Xe=Math.floor(en.height*wt),U.isDataArrayTexture?Ye=en.depth:U.isData3DTexture?Ye=Math.floor(en.depth*wt):Ye=1,at=0,mt=0,At=0}he!==null?(We=he.x,Dt=he.y,vn=he.z):(We=0,Dt=0,vn=0);const Gt=Ie.convert(K.format),xn=Ie.convert(K.type);let ot;K.isData3DTexture?(dt.setTexture3D(K,0),ot=$.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(dt.setTexture2DArray(K,0),ot=$.TEXTURE_2D_ARRAY):(dt.setTexture2D(K,0),ot=$.TEXTURE_2D),Ve.activeTexture($.TEXTURE0),Ve.pixelStorei($.UNPACK_FLIP_Y_WEBGL,K.flipY),Ve.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),Ve.pixelStorei($.UNPACK_ALIGNMENT,K.unpackAlignment);const Bn=Ve.getParameter($.UNPACK_ROW_LENGTH),kt=Ve.getParameter($.UNPACK_IMAGE_HEIGHT),Ha=Ve.getParameter($.UNPACK_SKIP_PIXELS),xt=Ve.getParameter($.UNPACK_SKIP_ROWS),$s=Ve.getParameter($.UNPACK_SKIP_IMAGES);Ve.pixelStorei($.UNPACK_ROW_LENGTH,en.width),Ve.pixelStorei($.UNPACK_IMAGE_HEIGHT,en.height),Ve.pixelStorei($.UNPACK_SKIP_PIXELS,at),Ve.pixelStorei($.UNPACK_SKIP_ROWS,mt),Ve.pixelStorei($.UNPACK_SKIP_IMAGES,At);const Ci=U.isDataArrayTexture||U.isData3DTexture,ji=K.isDataArrayTexture||K.isData3DTexture;if(U.isDepthTexture){const wt=Je.get(U),Zt=Je.get(K),vi=Je.get(wt.__renderTarget),hn=Je.get(Zt.__renderTarget);Ve.bindFramebuffer($.READ_FRAMEBUFFER,vi.__webglFramebuffer),Ve.bindFramebuffer($.DRAW_FRAMEBUFFER,hn.__webglFramebuffer);for(let Mn=0;Mn<Ye;Mn++)Ci&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Je.get(U).__webglTexture,me,At+Mn),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Je.get(K).__webglTexture,je,vn+Mn)),$.blitFramebuffer(at,mt,at+nt,mt+Xe,We,Dt,We+nt,Dt+Xe,$.DEPTH_BUFFER_BIT,$.NEAREST);Ve.bindFramebuffer($.READ_FRAMEBUFFER,null),Ve.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(me!==0||U.isRenderTargetTexture||Je.has(U)){const wt=Je.get(U),Zt=Je.get(K);Ve.bindFramebuffer($.READ_FRAMEBUFFER,j),Ve.bindFramebuffer($.DRAW_FRAMEBUFFER,Q);for(let vi=0;vi<Ye;vi++)Ci?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,wt.__webglTexture,me,At+vi):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,wt.__webglTexture,me),ji?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Zt.__webglTexture,je,vn+vi):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Zt.__webglTexture,je),me!==0?$.blitFramebuffer(at,mt,at+nt,mt+Xe,We,Dt,We+nt,Dt+Xe,$.COLOR_BUFFER_BIT,$.NEAREST):ji?$.copyTexSubImage3D(ot,je,We,Dt,vn+vi,at,mt,nt,Xe):$.copyTexSubImage2D(ot,je,We,Dt,at,mt,nt,Xe);Ve.bindFramebuffer($.READ_FRAMEBUFFER,null),Ve.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else ji?U.isDataTexture||U.isData3DTexture?$.texSubImage3D(ot,je,We,Dt,vn,nt,Xe,Ye,Gt,xn,en.data):K.isCompressedArrayTexture?$.compressedTexSubImage3D(ot,je,We,Dt,vn,nt,Xe,Ye,Gt,en.data):$.texSubImage3D(ot,je,We,Dt,vn,nt,Xe,Ye,Gt,xn,en):U.isDataTexture?$.texSubImage2D($.TEXTURE_2D,je,We,Dt,nt,Xe,Gt,xn,en.data):U.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,je,We,Dt,en.width,en.height,Gt,en.data):$.texSubImage2D($.TEXTURE_2D,je,We,Dt,nt,Xe,Gt,xn,en);Ve.pixelStorei($.UNPACK_ROW_LENGTH,Bn),Ve.pixelStorei($.UNPACK_IMAGE_HEIGHT,kt),Ve.pixelStorei($.UNPACK_SKIP_PIXELS,Ha),Ve.pixelStorei($.UNPACK_SKIP_ROWS,xt),Ve.pixelStorei($.UNPACK_SKIP_IMAGES,$s),je===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&$.generateMipmap(ot),Ve.unbindTexture()},this.initRenderTarget=function(U){Je.get(U).__webglFramebuffer===void 0&&dt.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?dt.setTextureCube(U,0):U.isData3DTexture?dt.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?dt.setTexture2DArray(U,0):dt.setTexture2D(U,0),Ve.unbindTexture()},this.resetState=function(){W=0,q=0,ne=null,Ve.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Bt._getDrawingBufferColorSpace(e),i.unpackColorSpace=Bt._getUnpackColorSpace()}}const vf={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Jo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const cR=new a0(-1,1,1,-1,0,1);class uR extends pi{constructor(){super(),this.setAttribute("position",new on([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new on([0,2,0,0,2,0],2))}}const fR=new uR;class r0{constructor(e){this._mesh=new Ge(fR,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,cR)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class dR extends Jo{constructor(e,i="tDiffuse"){super(),this.textureID=i,this.uniforms=null,this.material=null,e instanceof ui?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Xo.clone(e.uniforms),this.material=new ui({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new r0(this.material)}render(e,i,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class A1 extends Jo{constructor(e,i){super(),this.scene=e,this.camera=i,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,i,s){const l=e.getContext(),u=e.state;u.buffers.color.setMask(!1),u.buffers.depth.setMask(!1),u.buffers.color.setLocked(!0),u.buffers.depth.setLocked(!0);let d,h;this.inverse?(d=0,h=1):(d=1,h=0),u.buffers.stencil.setTest(!0),u.buffers.stencil.setOp(l.REPLACE,l.REPLACE,l.REPLACE),u.buffers.stencil.setFunc(l.ALWAYS,d,4294967295),u.buffers.stencil.setClear(h),u.buffers.stencil.setLocked(!0),e.setRenderTarget(s),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),u.buffers.color.setLocked(!1),u.buffers.depth.setLocked(!1),u.buffers.color.setMask(!0),u.buffers.depth.setMask(!0),u.buffers.stencil.setLocked(!1),u.buffers.stencil.setFunc(l.EQUAL,1,4294967295),u.buffers.stencil.setOp(l.KEEP,l.KEEP,l.KEEP),u.buffers.stencil.setLocked(!0)}}class hR extends Jo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class pR{constructor(e,i){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),i===void 0){const s=e.getSize(new rt);this._width=s.width,this._height=s.height,i=new hi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:di}),i.texture.name="EffectComposer.rt1"}else this._width=i.width,this._height=i.height;this.renderTarget1=i,this.renderTarget2=i.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new dR(vf),this.copyPass.material.blending=Ar,this.timer=new hT}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,i){this.passes.splice(i,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const i=this.passes.indexOf(e);i!==-1&&this.passes.splice(i,1)}isLastEnabledPass(e){for(let i=e+1;i<this.passes.length;i++)if(this.passes[i].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const i=this.renderer.getRenderTarget();let s=!1;for(let l=0,u=this.passes.length;l<u;l++){const d=this.passes[l];if(d.enabled!==!1){if(d.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(l),d.render(this.renderer,this.writeBuffer,this.readBuffer,e,s),d.needsSwap){if(s){const h=this.renderer.getContext(),p=this.renderer.state.buffers.stencil;p.setFunc(h.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),p.setFunc(h.EQUAL,1,4294967295)}this.swapBuffers()}A1!==void 0&&(d instanceof A1?s=!0:d instanceof hR&&(s=!1))}}this.renderer.setRenderTarget(i)}reset(e){if(e===void 0){const i=this.renderer.getSize(new rt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=i.width,this._height=i.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,i){this._width=e,this._height=i;const s=this._width*this._pixelRatio,l=this._height*this._pixelRatio;this.renderTarget1.setSize(s,l),this.renderTarget2.setSize(s,l);for(let u=0;u<this.passes.length;u++)this.passes[u].setSize(s,l)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const rf={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class mR extends Jo{constructor(){super(),this.isOutputPass=!0,this.uniforms=Xo.clone(rf.uniforms),this.material=new pS({name:rf.name,uniforms:this.uniforms,vertexShader:rf.vertexShader,fragmentShader:rf.fragmentShader}),this._fsQuad=new r0(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,i,s){this.uniforms.tDiffuse.value=s.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Bt.getTransfer(this._outputColorSpace)===$t&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Im?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Bm?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Fm?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===wf?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Gm?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===km?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Hm&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class gR extends Jo{constructor(e,i,s=null,l=null,u=null){super(),this.scene=e,this.camera=i,this.overrideMaterial=s,this.clearColor=l,this.clearAlpha=u,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Et}render(e,i,s){const l=e.autoClear;e.autoClear=!1;let u,d;this.overrideMaterial!==null&&(d=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(u=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(u),this.overrideMaterial!==null&&(this.scene.overrideMaterial=d),e.autoClear=l}}const vR={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Et(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Wo extends Jo{constructor(e,i=1,s,l){super(),this.strength=i,this.radius=s,this.threshold=l,this.resolution=e!==void 0?new rt(e.x,e.y):new rt(256,256),this.clearColor=new Et(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let u=Math.round(this.resolution.x/2),d=Math.round(this.resolution.y/2);this.renderTargetBright=new hi(u,d,{type:di,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let _=0;_<this.nMips;_++){const v=new hi(u,d,{type:di,depthBuffer:!1});v.texture.name="UnrealBloomPass.h"+_,v.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(v);const x=new hi(u,d,{type:di,depthBuffer:!1});x.texture.name="UnrealBloomPass.v"+_,x.texture.generateMipmaps=!1,this.renderTargetsVertical.push(x),u=Math.round(u/2),d=Math.round(d/2)}const h=vR;this.highPassUniforms=Xo.clone(h.uniforms),this.highPassUniforms.luminosityThreshold.value=l,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ui({uniforms:this.highPassUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader}),this.separableBlurMaterials=[];const p=[6,10,14,18,22];u=Math.round(this.resolution.x/2),d=Math.round(this.resolution.y/2);for(let _=0;_<this.nMips;_++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(p[_])),this.separableBlurMaterials[_].uniforms.invSize.value=new rt(1/u,1/d),u=Math.round(u/2),d=Math.round(d/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=i,this.compositeMaterial.uniforms.bloomRadius.value=.1;const m=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=m,this.bloomTintColors=[new se(1,1,1),new se(1,1,1),new se(1,1,1),new se(1,1,1),new se(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Xo.clone(vf.uniforms),this.blendMaterial=new ui({uniforms:this.copyUniforms,vertexShader:vf.vertexShader,fragmentShader:vf.fragmentShader,premultipliedAlpha:!0,blending:Pa,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Et,this._oldClearAlpha=1,this._basic=new _a,this._fsQuad=new r0(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,i){let s=Math.round(e/2),l=Math.round(i/2);this.renderTargetBright.setSize(s,l);for(let u=0;u<this.nMips;u++)this.renderTargetsHorizontal[u].setSize(s,l),this.renderTargetsVertical[u].setSize(s,l),this.separableBlurMaterials[u].uniforms.invSize.value=new rt(1/s,1/l),s=Math.round(s/2),l=Math.round(l/2)}render(e,i,s,l,u){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const d=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),u&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=s.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let h=this.renderTargetBright;for(let p=0;p<this.nMips;p++)this._fsQuad.material=this.separableBlurMaterials[p],this.separableBlurMaterials[p].uniforms.colorTexture.value=h.texture,this.separableBlurMaterials[p].uniforms.direction.value=Wo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[p]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[p].uniforms.colorTexture.value=this.renderTargetsHorizontal[p].texture,this.separableBlurMaterials[p].uniforms.direction.value=Wo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[p]),e.clear(),this._fsQuad.render(e),h=this.renderTargetsVertical[p];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,u&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(s),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=d}_getSeparableBlurMaterial(e){const i=[],s=e/3;for(let d=0;d<e;d++)i.push(.39894*Math.exp(-.5*d*d/(s*s))/s);const l=[],u=[];for(let d=1;d<e;d+=2){const h=i[d],p=d+1<e?i[d+1]:0,m=h+p;l.push((d*h+(d+1)*p)/m),u.push(m)}return new ui({defines:{KERNEL_PAIRS:l.length},uniforms:{colorTexture:{value:null},invSize:{value:new rt(.5,.5)},direction:{value:new rt(.5,.5)},centerWeight:{value:i[0]},gaussianOffsets:{value:l},gaussianWeights:{value:u}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new ui({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Wo.BlurDirectionX=new rt(1,0);Wo.BlurDirectionY=new rt(0,1);class Uf extends Ge{constructor(e,i={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;const s=this,l=i.color!==void 0?new Et(i.color):new Et(8355711),u=i.textureWidth||512,d=i.textureHeight||512,h=i.clipBias||0,p=i.shader||Uf.ReflectorShader,m=i.multisample!==void 0?i.multisample:4,_=new os,v=new se,x=new se,E=new se,T=new rn,L=new se(0,0,-1),b=new pn,M=new se,A=new se,P=new pn,w=new rn,z=new hi(u,d,{samples:m,type:di}),R=new ui({name:p.name!==void 0?p.name:"unspecified",uniforms:Xo.clone(p.uniforms),fragmentShader:p.fragmentShader,vertexShader:p.vertexShader});R.uniforms.tDiffuse.value=z.texture,R.uniforms.color.value=l,R.uniforms.textureMatrix.value=w,this.material=R,this.onBeforeRender=function(y,C,B){const I=this.getReflectionCamera(B);if(x.setFromMatrixPosition(s.matrixWorld),E.setFromMatrixPosition(B.matrixWorld),T.extractRotation(s.matrixWorld),v.set(0,0,1),v.applyMatrix4(T),M.subVectors(x,E),M.dot(v)>0===!0&&this.forceUpdate===!1)return;M.reflect(v).negate(),M.add(x),T.extractRotation(B.matrixWorld),L.set(0,0,-1),L.applyMatrix4(T),L.add(E),A.subVectors(x,L),A.reflect(v).negate(),A.add(x),I.position.copy(M),I.up.set(0,1,0),I.up.applyMatrix4(T),I.up.reflect(v),I.lookAt(A),I.far=B.far,I.updateMatrixWorld(),I.projectionMatrix.copy(B.projectionMatrix),I.projectionMatrix.elements[8]*=-1,I.projectionMatrix.elements[12]*=-1,w.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),w.multiply(I.projectionMatrix),w.multiply(I.matrixWorldInverse),w.multiply(s.matrixWorld),_.setFromNormalAndCoplanarPoint(v,x),_.applyMatrix4(I.matrixWorldInverse),b.set(_.normal.x,_.normal.y,_.normal.z,_.constant);const H=I.projectionMatrix;I.isOrthographicCamera?(P.x=(Math.sign(b.x)+H.elements[8])/H.elements[0],P.y=(Math.sign(b.y)+H.elements[9])/H.elements[5],P.z=-B.far,P.w=1):(P.x=(Math.sign(b.x)+H.elements[8])/H.elements[0],P.y=(Math.sign(b.y)+H.elements[9])/H.elements[5],P.z=-1,P.w=(1+H.elements[10])/H.elements[14]),b.multiplyScalar(2/b.dot(P)),H.elements[2]=b.x,H.elements[6]=b.y,I.isOrthographicCamera?(H.elements[10]=b.z-h,H.elements[14]=b.w-1):(H.elements[10]=b.z+1-h,H.elements[14]=b.w),s.visible=!1;const k=y.getRenderTarget(),j=y.xr.enabled,Q=y.shadowMap.autoUpdate;y.xr.enabled=!1,y.shadowMap.autoUpdate=!1,y.setRenderTarget(z),y.state.buffers.depth.setMask(!0),y.autoClear===!1&&y.clear(),y.render(C,I),y.xr.enabled=j,y.shadowMap.autoUpdate=Q,y.setRenderTarget(k);const W=B.viewport;W!==void 0&&y.state.viewport(W),s.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return z},this.dispose=function(){z.dispose(),s.material.dispose()},this.getReflectionCamera=function(y){let C=this._reflectionCameras.get(y);return C===void 0&&(C=y.clone(),this._reflectionCameras.set(y,C)),C}}}Uf.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function CS(o){const e=o.getAttribute("uv");return e&&!o.getAttribute("uv1")&&o.setAttribute("uv1",e),o}function qo(o,{bg:e="rgba(255,255,255,0.92)",border:i="#0f172a",fg:s="#0f172a",fontSize:l=26,scaleX:u=36,scaleY:d=8}={}){const h=document.createElement("canvas");h.width=512,h.height=112;const p=h.getContext("2d");p&&(p.fillStyle=e,p.strokeStyle=i,p.lineWidth=8,p.beginPath(),p.roundRect(10,10,492,92,24),p.fill(),p.stroke(),p.fillStyle=s,p.font=`800 ${l}px sans-serif`,p.textAlign="center",p.textBaseline="middle",p.fillText(o,256,56,460));const m=new $m(h);m.colorSpace=bi,m.needsUpdate=!0;const _=new oS({map:m,transparent:!0,depthTest:!0,toneMapped:!1}),v=new KE(_);return v.scale.set(u,d,1),v}function of(o,e,i,s=13358561){const l=new sn(o,o,e,18);l.rotateZ(Math.PI/2);const u=new pt({map:i.tireMap,bumpMap:i.tireBump,bumpScale:.08,roughness:.78,metalness:.08}),d=new Ge(l,u);d.castShadow=!0;const h=new sn(o*.56,o*.56,e+.04,12);h.rotateZ(Math.PI/2);const p=new pt({color:s,roughness:.25,metalness:.75}),m=new Ge(h,p);return d.add(m),d}function xR(o,e){const i=Tr.find(A=>A.id===o)||Tr[0],s=new Ti,l=[],u=[],d=new pt({color:i.primaryColor,roughness:.28,metalness:.35}),h=new pt({color:i.accentColor,roughness:.42,metalness:.25}),p=new pt({color:9741240,roughness:.24,metalness:.8}),m=new pt({color:988970,roughness:.65,metalness:.15}),_=new pt({color:8246268,roughness:.08,metalness:.45,transparent:!0,opacity:.82}),v=new pt({color:16777215,emissive:16707722,emissiveIntensity:1.8,toneMapped:!1}),x=new pt({color:15680580,emissive:16719390,emissiveIntensity:1.35,toneMapped:!1}),E=new _a({color:3718648,transparent:!0,opacity:.88,toneMapped:!1}),T=new _a({color:o==="buggy"?1357990:o==="bike"?959977:16436245,transparent:!0,opacity:.22,blending:Pa,depthWrite:!1});if(o==="bike"){const A=new Ge(new ht(.46,.5,2.15),h);A.position.set(0,.78,.05),A.castShadow=!0,s.add(A);const P=new Ge(new ht(.62,.46,.68),p);P.position.set(0,.7,.12),s.add(P);const w=[new rt(.05,-.58),new rt(.36,-.3),new rt(.42,.12),new rt(.28,.52),new rt(.06,.62)],z=new t0(w,14);z.rotateX(Math.PI/2),z.scale(1.1,.72,1);const R=new Ge(z,d);R.position.set(0,1.24,.34),R.castShadow=!0,s.add(R);const y=new Ge(new ht(.58,.18,.95),m);y.position.set(0,1.12,-.45),s.add(y);const C=new Ge(new ht(.42,.24,.65),d);C.position.set(0,1.22,-.95),C.rotation.x=.2,s.add(C);for(const W of[-.22,.22]){const q=new Ge(new sn(.06,.055,1.25,10),p);q.position.set(W,1.08,1.04),q.rotation.x=-.34,s.add(q)}const B=new Ge(new sn(.045,.045,1.38,10),m);B.rotation.z=Math.PI/2,B.position.set(0,1.62,.84),s.add(B);const I=new Ge(new ht(.32,.16,.12),new pt({color:988970,emissive:2282478,emissiveIntensity:1.4,toneMapped:!1}));I.position.set(0,1.66,.98),I.rotation.x=-.5,s.add(I);const V=new Ge(new ht(.46,.34,.14),_);V.position.set(0,1.56,1.22),V.rotation.x=-.55,s.add(V);const H=new Ge(new ht(.4,.22,.14),v);H.position.set(0,1.28,1.32),s.add(H);const k=new Ge(new ht(.34,.14,.12),x);k.position.set(0,1.2,-1.28),s.add(k);const j=new Ge(new sn(.09,.11,.85,10),p);j.rotation.x=Math.PI/2-.18,j.position.set(.34,.65,-.78),s.add(j);const Q=new Ge(new Qs(.14,.85,8),E);Q.rotation.x=-Math.PI/2,Q.position.set(.34,.72,-1.55),Q.visible=!1,u.push(Q),s.add(Q);for(const[W,q,ne]of[[0,.48,1.22],[0,.48,-1.04]]){const Z=of(.48,.3,e,3718648);Z.position.set(W,q,ne),l.push(Z),s.add(Z)}}else if(o==="auto"){const A=new Ge(new ht(2.1,.72,2.85),h);A.position.set(0,.76,-.2),A.castShadow=!0,s.add(A);const P=new Ge(new sn(.55,.78,1.35,14,1,!1,-Math.PI/2,Math.PI),d);P.position.set(0,1.02,1.22),P.castShadow=!0,s.add(P);const w=new Ge(new sn(.54,.54,.42,12,1,!1,0,Math.PI),h);w.rotation.z=Math.PI/2,w.position.set(0,.58,1.44),s.add(w);const z=new Ge(new ht(1.48,.85,.12),_);z.position.set(0,1.82,1.02),z.rotation.x=-.18,s.add(z);const R=new Ge(new ht(1.98,.95,2.35),d);R.position.set(0,1.58,-.32),R.castShadow=!0,s.add(R);const y=new Ge(new sn(1.02,1.02,2.48,14,1,!1,-Math.PI/2,Math.PI),new pt({color:16638023,roughness:.85}));y.rotation.x=Math.PI/2,y.rotation.z=Math.PI/2,y.scale.set(.55,1,1),y.position.set(0,2.06,-.32),y.castShadow=!0,s.add(y);const C=new Ge(new sn(.18,.18,.16,12),v);C.rotation.x=Math.PI/2,C.position.set(0,1.08,1.82),s.add(C);for(const I of[-.72,.72]){const V=new Ge(new ht(.32,.16,.12),x);V.position.set(I,.82,-1.65),s.add(V)}const B=new Ge(new Qs(.22,1,8),E);B.rotation.x=-Math.PI/2,B.position.set(-.45,.45,-2.05),B.visible=!1,u.push(B),s.add(B);for(const[I,V,H]of[[0,.46,1.44],[-1.02,.46,-1.2],[1.02,.46,-1.2]]){const k=of(.46,.34,e,16436245);k.position.set(I,V,H),l.push(k),s.add(k)}}else if(o==="buggy"){const A=new Ge(new ht(2.35,.44,4.3),h);A.position.y=.58,A.castShadow=!0,s.add(A);const P=new Ge(new ht(2.22,.65,1.38),d);P.position.set(0,1.05,1.42),P.castShadow=!0,s.add(P);const w=new Ge(new ht(1.75,.14,.14),new pt({color:16777215,emissive:2282478,emissiveIntensity:1.9,toneMapped:!1}));w.position.set(0,1.04,2.13),s.add(w);const z=new Ge(new ht(1.96,.42,.85),m);z.position.set(0,1.02,.25);const R=z.clone();R.position.set(0,1.02,-1.05),s.add(z,R);for(const[I,V]of[[-1,.88],[1,.88],[-1,-1.75],[1,-1.75]]){const H=new Ge(new sn(.06,.06,1.5,8),p);H.position.set(I,1.8,V),s.add(H)}const y=new Ge(new ht(2.38,.14,3.1),new pt({map:e.solarMap,emissiveMap:e.solarEmissive,emissive:3718648,emissiveIntensity:.9,roughness:.2,metalness:.65}));y.position.set(0,2.58,-.45),y.castShadow=!0,s.add(y);const C=new Ge(new ht(1.95,.86,.1),_);C.position.set(0,1.82,.9),C.rotation.x=-.14,s.add(C);const B=new Ge(new ht(1.85,.16,.12),x);B.position.set(0,.82,-2.16),s.add(B);for(const I of[-.6,.6]){const V=new Ge(new Qs(.18,.9,8),E);V.rotation.x=-Math.PI/2,V.position.set(I,.52,-2.55),V.visible=!1,u.push(V),s.add(V)}for(const[I,V,H]of[[-1.16,.48,1.44],[1.16,.48,1.44],[-1.16,.48,-1.44],[1.16,.48,-1.44]]){const k=of(.48,.36,e,1357990);k.position.set(I,V,H),l.push(k),s.add(k)}}else{const A=new Ge(new ht(3.38,.45,10.6),m);A.position.set(0,.65,0),s.add(A);const P=new Ge(new ht(3.32,2.55,10.45),d);P.position.set(0,2.1,0),P.castShadow=!0,s.add(P);const w=new Ge(new ht(3.38,.28,10.48),h);w.position.set(0,1.5,0),s.add(w);const z=new Ge(new ht(2.1,.62,.16),p);z.position.set(0,1.15,5.26),s.add(z);const R=new Ge(new ht(3.36,1.02,9.15),_);R.position.set(0,2.56,.15),s.add(R);const y=new Ge(new ht(2.92,1.24,.16),_);y.position.set(0,2.52,5.25),s.add(y);const C=new Ge(new ht(2.2,.38,.14),new pt({map:e.busLedMap,emissiveMap:e.busLedMap,emissive:16498468,emissiveIntensity:1.7,toneMapped:!1}));C.position.set(0,3.24,5.26),s.add(C);for(const I of[1.8,-2.1]){const V=new Ge(new ht(1.75,.32,2.15),p);V.position.set(0,3.52,I),V.castShadow=!0,s.add(V)}for(const I of[-1.88,1.88]){const V=new Ge(new ht(.4,.08,.1),m);V.position.set(I*.94,2.5,4.9);const H=new Ge(new ht(.14,.45,.22),m);H.position.set(I,2.4,4.95),s.add(V,H)}for(const I of[-1.22,1.22]){const V=new Ge(new ht(.5,.26,.16),v);V.position.set(I,1.08,5.28);const H=new Ge(new ht(.52,.28,.16),x);H.position.set(I,1.16,-5.26),s.add(V,H)}const B=new Ge(new Qs(.32,1.4,10),E);B.rotation.x=-Math.PI/2,B.position.set(-.95,.62,-5.85),B.visible=!1,u.push(B),s.add(B);for(const[I,V,H]of[[-1.58,.72,3.3],[1.58,.72,3.3],[-1.58,.72,-2.5],[1.58,.72,-2.5],[-1.58,.72,-3.95],[1.58,.72,-3.95]]){const k=of(.72,.46,e,16498468);k.position.set(I,V,H),l.push(k),s.add(k)}}const L=o==="bike"?1.4:o==="bus"?4.2:2.8,b=o==="bike"?3.2:o==="bus"?11.2:4.6,M=new Ge(new Ia(L,b),T);return M.rotation.x=-Math.PI/2,M.position.y=.09,s.add(M),{group:s,wheels:l,boostFlames:u,headlightMat:v,taillightMat:x,underglowMat:T}}function _R(o,e,i){const s=new Ti;s.position.set(o.x,0,o.z);const l=e.getFacadeTextures(o.color,o.roofColor,o.id),u=e.getRoofTexture(o.roofColor),d=["cse","aids","acic","ece","library","eee","convention","mca"].includes(o.id),h=new pt({map:l.map,emissiveMap:l.emissiveMap,emissive:new Et(d?14742270:16708551),emissiveIntensity:.22,lightMap:e.buildingLightmap,lightMapIntensity:.72,aoMap:e.buildingAoMap,aoMapIntensity:.85,roughnessMap:l.roughnessMap,roughness:.78,metalness:.06});i.facadeMaterials.push({mat:h,baseDay:.22,nightBoost:1.15}),i.bakedLightMaterials.push(h);const p=new pt({map:u,roughness:.58,metalness:.14}),m=new pt({color:6583435,roughness:.9}),_=new pt({color:o.roofColor,roughness:.5});function v(T,L,b,M,A,P=0){const w=new Ti;w.position.set(T,0,L),w.rotation.y=P;const z=new Ge(new ht(b+1.4,.9,M+1.4),m);z.position.y=.45,z.receiveShadow=!0,w.add(z);const R=new Ge(CS(new ht(b,A,M)),h);R.position.y=A/2+.45,R.castShadow=!0,R.receiveShadow=!0,w.add(R);const y=new Ge(new ht(b+.9,1.1,M+.9),p);y.position.y=A+.95,y.castShadow=!0,w.add(y);const C=new Ge(new ht(b+1.2,.65,M+1.2),_);C.position.y=A+.55,w.add(C),s.add(w)}if(o.shape==="courtyard"){const T=Math.max(9,Math.min(o.w,o.d)*.24),L=[[0,-o.d/2+T/2,o.w,T],[0,o.d/2-T/2,o.w,T],[-o.w/2+T/2,0,T,o.d-T*2],[o.w/2-T/2,0,T,o.d-T*2]];for(const[b,M,A,P]of L)v(b,M,A,P,o.h)}else if(o.shape==="star")for(let T=0;T<3;T+=1)v(0,0,o.w,13,o.h,T*Math.PI/3);else if(o.shape==="y")for(let T=0;T<3;T+=1){const L=T*Math.PI*2/3;v(Math.sin(L)*15,Math.cos(L)*15,o.w*.56,13,o.h,L)}else if(o.shape==="h"){const L=[[-o.w/2+6.5,0,13,o.d],[o.w/2-6.5,0,13,o.d],[0,0,o.w-26,13]];for(const[b,M,A,P]of L)v(b,M,A,P,o.h)}else v(0,0,o.w,o.d,o.h);if(o.id==="convention"||o.id==="stadium"){const T=new Ge(new sn(o.d*.44,o.d*.44,o.w*.86,16,1,!1,0,Math.PI),p);T.rotation.z=Math.PI/2,T.scale.set(.45,1,1),T.position.y=o.h+1.3,T.castShadow=!0,s.add(T)}else if(o.id==="admin"){const T=new Ge(new ht(14,7.5,14),_);T.position.set(0,o.h+4.8,0),s.add(T);const L=new Ge(new sn(2.6,2.6,.5,18),new pt({color:16777215,emissive:16707722,emissiveIntensity:1.35,toneMapped:!1}));L.rotation.x=Math.PI/2,L.position.set(0,o.h+5.2,-7.2),s.add(L)}else if(o.id==="canteen"||o.id==="amenities2"){const T=new Ge(new ht(o.w*.65,.6,5.5),new pt({color:16347926,emissive:15357964,emissiveIntensity:.7}));T.position.set(0,4.6,-o.d/2-2.6),s.add(T)}else if(d&&o.shape!=="courtyard"){const T=new Ge(new ht(o.w*.55,.4,o.d*.45),new pt({map:e.solarMap,emissiveMap:e.solarEmissive,emissive:959977,emissiveIntensity:.65,roughness:.25,metalness:.7}));T.position.set(0,o.h+1.8,0),s.add(T)}if(o.h>=15){const T=new Ge(new sn(.18,.25,4.5,6),new pt({color:9741240,metalness:.7}));T.position.set(o.w*.22,o.h+3.4,o.d*.15),s.add(T);const L=new pt({color:15680580,emissive:16720418,emissiveIntensity:1.5,toneMapped:!1}),b=new Ge(new Qo(.45,8,8),L);b.position.set(o.w*.22,o.h+5.7,o.d*.15),s.add(b),i.beaconLights.push({mat:L,phase:Math.abs(o.x+o.z)%10*.6,baseColor:16720418})}const x=o.id==="canteen",E=qo(o.shortName,{bg:x?"rgba(255, 237, 213, 0.96)":"rgba(255, 255, 255, 0.92)",border:x?"#ea580c":"#334155",fg:x?"#9a3412":"#0f172a",fontSize:28,scaleX:Math.max(32,Math.min(54,o.w*.65)),scaleY:7.5});return E.position.set(0,o.h+10.5,0),s.add(E),s}function SR(o,e){const i=new Ti,s=new On,l=[];for(let k=-290;k<=300;k+=36)l.push({x:448+k%13,z:k,s:1.45}),l.push({x:485-k%11,z:k+18,s:1.25});const u=new sn(.32,.65,11,8),d=new Qs(1.1,5.4,4),h=new pt({map:o.barkMap,roughness:.92}),p=new pt({map:o.leafMap,roughness:.72,side:ia}),m=new rs(u,h,l.length);m.castShadow=!0;const _=new rs(d,p,l.length*6);_.castShadow=!0;let v=0;l.forEach((k,j)=>{s.position.set(k.x,5.5*k.s,k.z),s.rotation.set(0,0,(k.x%5-2)*.03),s.scale.set(k.s,k.s,k.s),s.updateMatrix(),m.setMatrixAt(j,s.matrix);const Q=11*k.s*.96+.3;for(let W=0;W<6;W+=1){const q=W*Math.PI*2/6+k.x%3*.2;s.position.set(k.x+Math.sin(q)*2.2*k.s,Q,k.z+Math.cos(q)*2.2*k.s),s.rotation.set(1.15,q,0),s.scale.set(1.2*k.s,k.s,.25*k.s),s.updateMatrix(),_.setMatrixAt(v++,s.matrix)}}),m.instanceMatrix.needsUpdate=!0,_.instanceMatrix.needsUpdate=!0,i.add(m,_);const x=[];for(let k=-400;k<=380;k+=58)x.push({x:k,z:-366,s:1.3}),x.push({x:k+22,z:372,s:1.3});for(let k=-300;k<=320;k+=75)x.push({x:-468,z:k,s:1.2}),x.push({x:100,z:k-20,s:1.05});const E=new sn(.55,.95,5.8,8),T=new Nf(3.2,1),L=new rs(E,h,x.length);L.castShadow=!0;const b=new rs(T,p,x.length*3);b.castShadow=!0;let M=0;x.forEach((k,j)=>{s.position.set(k.x,2.9*k.s,k.z),s.rotation.set(0,j*1.1%Math.PI,0),s.scale.set(k.s,k.s,k.s),s.updateMatrix(),L.setMatrixAt(j,s.matrix);const Q=[[0,7.6,0,1.12],[-1.8,6.2,1.1,.8],[2,6.4,-1,.84]];for(const[W,q,ne,Z]of Q)s.position.set(k.x+W*k.s,q*k.s,k.z+ne*k.s),s.rotation.set(0,(j+Z)%Math.PI,0),s.scale.setScalar(k.s*Z),s.updateMatrix(),b.setMatrixAt(M++,s.matrix)}),L.instanceMatrix.needsUpdate=!0,b.instanceMatrix.needsUpdate=!0,i.add(L,b);const A=[];for(let k=-370;k<=370;k+=95)A.push({x:k,z:-231,rotY:0});for(const k of[-150,-10,145])A.push({x:-90,z:k,rotY:Math.PI/2}),A.push({x:106,z:k,rotY:-Math.PI/2}),A.push({x:-414,z:k,rotY:-Math.PI/2});const P=new pt({color:4674921,metalness:.72,roughness:.35}),w=new pt({color:16777215,emissive:16639626,emissiveIntensity:.9,toneMapped:!1}),z=new _a({color:16707722,transparent:!0,opacity:.08,blending:Pa,depthWrite:!1});e.streetLampBulbs.push(w),e.streetLampPools.push(z);const R=new rs(new sn(.18,.3,10.5,8),P,A.length);R.castShadow=!0;const y=new rs(new ht(.18,.18,3.2),P,A.length),C=new rs(new ht(.65,.25,1.15),w,A.length),B=new rs(new e0(7.5,16),z,A.length);A.forEach((k,j)=>{const Q=Math.sin(k.rotY),W=Math.cos(k.rotY);s.position.set(k.x,5.25,k.z),s.rotation.set(0,k.rotY,0),s.scale.set(1,1,1),s.updateMatrix(),R.setMatrixAt(j,s.matrix),s.position.set(k.x+Q*1.4,10.3,k.z+W*1.4),s.rotation.set(0,k.rotY,0),s.updateMatrix(),y.setMatrixAt(j,s.matrix),s.position.set(k.x+Q*2.8,10.18,k.z+W*2.8),s.rotation.set(0,k.rotY,0),s.updateMatrix(),C.setMatrixAt(j,s.matrix),s.position.set(k.x+Q*2.8,.19,k.z+W*2.8),s.rotation.set(-Math.PI/2,0,0),s.updateMatrix(),B.setMatrixAt(j,s.matrix)}),R.instanceMatrix.needsUpdate=!0,y.instanceMatrix.needsUpdate=!0,C.instanceMatrix.needsUpdate=!0,B.instanceMatrix.needsUpdate=!0,i.add(R,y,C,B);const I=[];for(let k=-400;k<=400;k+=22)I.push([k,-212.5]),I.push([k,-227.5]);for(let k=-200;k<=275;k+=25)I.push([-84,k]),I.push([124,k]);const V=new pt({color:16707722,emissive:16096779,emissiveIntensity:1.25,toneMapped:!1});e.roadStudMaterials.push(V);const H=new rs(new ht(.45,.14,.45),V,I.length);return I.forEach(([k,j],Q)=>{s.position.set(k,.18,j),s.rotation.set(0,0,0),s.scale.set(1,1,1),s.updateMatrix(),H.setMatrixAt(Q,s.matrix)}),H.instanceMatrix.needsUpdate=!0,i.add(H),i}function yR(o,e){const i=new Ti;i.position.set(o.x,0,o.z);const l={jigarthanda:1357990,chickenpuffs:16347926,munch:14251782,dairymilk:9133302}[o.kind],u=new Ge(new Ia(7.2,7.2),new _a({map:e.energyDiscMap,color:l,transparent:!0,opacity:.78,blending:Pa,depthWrite:!1,toneMapped:!1}));u.rotation.x=-Math.PI/2,u.position.y=.2,i.add(u);const d=new Ti;if(d.position.y=2.8,o.kind==="jigarthanda"){const m=new Ge(new sn(1.1,.75,2.4,14),new pt({color:16708551,emissive:1357990,emissiveIntensity:.45,roughness:.2})),_=new Ge(new Qo(.95,12,12),new pt({color:16498468,emissive:16096779,emissiveIntensity:.35}));_.position.y=1.3;const v=new Ge(new sn(.11,.11,2.1,8),new pt({color:15485081,emissive:15485081,emissiveIntensity:.5}));v.position.set(.4,1.8,0),v.rotation.z=-.25,d.add(m,_,v)}else if(o.kind==="chickenpuffs"){const m=new Ge(new ht(2.6,1,2),new pt({color:16498468,emissive:16347926,emissiveIntensity:.5,roughness:.55}));m.rotation.set(.25,.4,.15);const _=new Ge(new ht(2.4,.35,1.8),new pt({color:14251782,roughness:.4}));_.position.y=.52,m.add(_),d.add(m)}else{const m=o.kind==="dairymilk"?8141549:14251782,_=new Ge(new ht(2.6,.45,1.35),new pt({color:4528643,roughness:.38})),v=new Ge(new ht(1.75,.5,1.42),new pt({color:m,emissive:m,emissiveIntensity:.7,roughness:.25}));v.position.x=-.35,_.add(v),_.rotation.set(.35,.4,.25),d.add(_)}const h=new Ge(new uc(2.1,.1,8,24),new pt({color:16777215,emissive:l,emissiveIntensity:1.5,toneMapped:!1}));h.rotation.x=Math.PI/3,d.add(h),i.add(d);const p=qo(`${o.emoji} ${o.label}`,{bg:"#ffffff",border:"#f97316",fg:"#0f172a",fontSize:24,scaleX:22,scaleY:4.8});return p.position.set(0,6.2,0),i.add(p),{group:i,spinMesh:d}}function MR(o,e,i){const s=new Ti;s.position.set(o.x,0,o.z);const l=new pt({color:3359061,metalness:.6});for(const p of[-2.4,2.4]){const m=new Ge(new sn(.26,.32,7.6,8),l);m.position.set(p,3.8,0),m.castShadow=!0,s.add(m)}const u=new Ge(new ht(6.8,2.2,.45),new pt({map:e.hazardMap,emissiveMap:e.hazardEmissive,emissive:16436245,emissiveIntensity:.65,roughness:.35}));u.position.set(0,6.4,0),u.castShadow=!0,s.add(u);for(const[p,m]of[-2.2,2.2].entries()){const _=new pt({color:p===0?15680580:16096779,emissive:p===0?16720418:16096779,emissiveIntensity:1.6,toneMapped:!1}),v=new Ge(new Qo(.45,10,10),_);v.position.set(m,7.75,0),s.add(v),i.beaconLights.push({mat:_,phase:p*Math.PI,baseColor:p===0?16720418:16096779})}const d=qo("⚠️ STAFF AHEAD!",{bg:"#fef08a",border:"#dc2626",fg:"#991b1b",fontSize:34,scaleX:20,scaleY:5.2});d.position.set(0,10.6,0),s.add(d);const h=new Ge(new Ia(13.5,13.5),new _a({map:e.energyDiscMap,color:15680580,transparent:!0,opacity:.65,blending:Pa,depthWrite:!1,toneMapped:!1}));return h.rotation.x=-Math.PI/2,h.position.y=.18,s.add(h),s}function bR(o,e){const i=new Ti;i.position.set(o.x,0,o.z);const s=o.id==="cat3",l=s?16096779:9133302,u=new Ge(new sn(4.2,4.9,.9,6),new pt({color:1976635,roughness:.4,metalness:.5}));u.position.y=.45,i.add(u);const d=new Ti;d.position.y=4.2;const h=new Ge(new n0(2.2,0),new pt({color:l,emissive:l,emissiveIntensity:1.4,roughness:.15,metalness:.3,toneMapped:!1})),p=new Ge(new Nf(3.2,0),new _a({color:l,wireframe:!0,transparent:!0,opacity:.7,toneMapped:!1}));d.add(h,p),i.add(d);const m=new Ge(new Ia(14,14),new _a({map:e.energyDiscMap,color:l,transparent:!0,opacity:.8,blending:Pa,depthWrite:!1,toneMapped:!1}));m.rotation.x=-Math.PI/2,m.position.y=.22,i.add(m);const _=new Ge(new sn(.9,1.5,58,12,1,!0),new _a({color:l,transparent:!0,opacity:.22,blending:Pa,side:ia,depthWrite:!1}));_.position.y=29,i.add(_);const v=qo(s?"🌟 CAT 3 BONUS":`📝 ${o.title}`,{bg:s?"#fef3c7":"#f3e8ff",border:s?"#d97706":"#7c3aed",fg:s?"#92400e":"#4c1d95",fontSize:30,scaleX:26,scaleY:6.2});return v.position.set(0,11.8,0),i.add(v),{group:i,spinCore:d}}function Vn(o,e,i=1337){let s=Math.imul(o,374761393)+Math.imul(e,668265263)+Math.imul(i,1442695041);return s=(s^s>>>13)>>>0,s=Math.imul(s,1274126177)>>>0,((s^s>>>16)>>>0)/4294967295}function gn(o,e){const i=document.createElement("canvas");i.width=o,i.height=e;const s=i.getContext("2d");return[i,s]}function Sn(o,{repeatX:e=1,repeatY:i=1,srgb:s=!0}={}){const l=new $m(o);return l.wrapS=rc,l.wrapT=rc,l.repeat.set(e,i),l.anisotropy=8,s&&(l.colorSpace=bi),l.needsUpdate=!0,l}function Gp(o){return[o>>16&255,o>>8&255,o&255]}function Po(o,e,i,s=1){return`rgba(${Math.max(0,Math.min(255,Math.round(o)))}, ${Math.max(0,Math.min(255,Math.round(e)))}, ${Math.max(0,Math.min(255,Math.round(i)))}, ${s})`}function ER(){const o=[],e=Y=>(o.push(Y),Y),[i,s]=gn(256,256),[l,u]=gn(256,256),d=s.createImageData(256,256),h=u.createImageData(256,256);for(let Y=0;Y<256;Y+=1)for(let F=0;F<256;F+=1){const ue=(Y*256+F)*4,pe=Vn(F,Y,11),Oe=Vn(F>>2,Y>>2,29),Ie=F<14||F>241?-14:0,Ue=Math.abs(F-76)<16||Math.abs(F-180)<16?-7:0,qe=48+pe*20+Oe*10+Ie+Ue;d.data[ue]=qe,d.data[ue+1]=qe+4,d.data[ue+2]=qe+12,d.data[ue+3]=255;const et=Math.max(120,Math.min(250,210+(pe-.5)*45+(Ue<0?-35:0)));h.data[ue]=et,h.data[ue+1]=et,h.data[ue+2]=et,h.data[ue+3]=255}s.putImageData(d,0,0),s.fillStyle="rgba(203, 213, 225, 0.55)",s.fillRect(0,0,6,256),s.fillRect(250,0,6,256),s.fillStyle="rgba(250, 204, 21, 0.9)",s.fillRect(125,18,6,86),s.fillRect(125,146,6,86),u.putImageData(h,0,0);const p=e(Sn(i,{repeatX:1,repeatY:16})),m=e(Sn(l,{repeatX:1,repeatY:16,srgb:!1})),[_,v]=gn(512,512),[x,E]=gn(512,512);v.fillStyle="#dde5dc",v.fillRect(0,0,512,512);for(let Y=0;Y<512;Y+=8)for(let F=0;F<512;F+=8){const ue=Vn(F,Y,71);Vn(F>>5,Y>>5,99)>.58?v.fillStyle=Po(182+ue*24,214+ue*24,174+ue*20):v.fillStyle=Po(214+ue*18,220+ue*16,216+ue*16),v.fillRect(F,Y,8,8)}v.strokeStyle="rgba(148, 163, 184, 0.16)",v.lineWidth=1;for(let Y=0;Y<512;Y+=32)v.beginPath(),v.moveTo(Y,0),v.lineTo(Y,512),v.stroke(),v.beginPath(),v.moveTo(0,Y),v.lineTo(512,Y),v.stroke();E.fillStyle="#dcdcdc",E.fillRect(0,0,512,512);const T=e(Sn(_,{repeatX:28,repeatY:22})),L=e(Sn(x,{repeatX:28,repeatY:22,srgb:!1})),[b,M]=gn(256,256);for(let Y=0;Y<256;Y+=32)M.fillStyle=Y/32%2===0?"#4ade80":"#22c55e",M.fillRect(0,Y,256,32);for(let Y=0;Y<2400;Y+=1){const F=Math.floor(Vn(Y,3,211)*256),ue=Math.floor(Vn(Y,7,223)*256);M.fillStyle=Vn(F,ue,5)>.5?"rgba(255,255,255,0.08)":"rgba(20,83,45,0.12)",M.fillRect(F,ue,2,3)}M.strokeStyle="rgba(255, 255, 255, 0.78)",M.lineWidth=4,M.strokeRect(18,18,220,220),M.beginPath(),M.moveTo(18,128),M.lineTo(238,128),M.stroke(),M.beginPath(),M.arc(128,128,26,0,Math.PI*2),M.stroke();const A=e(Sn(b,{repeatX:1,repeatY:1})),[P,w]=gn(256,256);w.fillStyle="#ea580c",w.fillRect(0,0,256,256);for(let Y=0;Y<256;Y+=2)for(let F=0;F<256;F+=2){const ue=Vn(F,Y,307);w.fillStyle=ue>.6?"rgba(251,146,60,0.35)":"rgba(154,52,18,0.22)",w.fillRect(F,Y,2,2)}w.strokeStyle="rgba(255,255,255,0.85)",w.lineWidth=2;for(let Y=92;Y<=124;Y+=8)w.beginPath(),w.arc(128,128,Y,0,Math.PI*2),w.stroke();const z=e(Sn(P,{repeatX:1,repeatY:1})),[R,y]=gn(256,256);y.fillStyle="#65a30d",y.fillRect(0,0,256,256);for(let Y=0;Y<3200;Y+=1){const F=Math.floor(Vn(Y,11,401)*256),ue=Math.floor(Vn(Y,19,409)*256);y.fillStyle=Vn(F,ue,17)>.5?"#84cc16":"#4d7c0f",y.fillRect(F,ue,4,4)}const C=e(Sn(R,{repeatX:4,repeatY:16})),[B,I]=gn(128,128),[V,H]=gn(128,128);I.fillStyle="#18181b",I.fillRect(0,0,128,128),H.fillStyle="#505050",H.fillRect(0,0,128,128),I.strokeStyle="#09090b",I.lineWidth=5,H.strokeStyle="#ffffff",H.lineWidth=5;for(let Y=0;Y<128;Y+=16)I.beginPath(),I.moveTo(10,Y),I.lineTo(64,Y+8),I.lineTo(118,Y),I.stroke(),H.beginPath(),H.moveTo(10,Y),H.lineTo(64,Y+8),H.lineTo(118,Y),H.stroke();const k=e(Sn(B,{repeatX:1,repeatY:4})),j=e(Sn(V,{repeatX:1,repeatY:4,srgb:!1})),[Q,W]=gn(128,128),[q,ne]=gn(128,128);W.fillStyle="#0f172a",W.fillRect(0,0,128,128),ne.fillStyle="#000000",ne.fillRect(0,0,128,128);for(let Y=4;Y<124;Y+=24)for(let F=4;F<124;F+=24)W.fillStyle="#1e3a8a",W.fillRect(F,Y,20,20),W.strokeStyle="#38bdf8",W.lineWidth=1,W.strokeRect(F,Y,20,20),ne.strokeStyle="#0ea5e9",ne.lineWidth=1.5,ne.strokeRect(F,Y,20,20);const Z=e(Sn(Q,{repeatX:1,repeatY:1})),le=e(Sn(q,{repeatX:1,repeatY:1})),[be,Pe]=gn(256,128),[lt,O]=gn(256,128);Pe.fillStyle="#facc15",Pe.fillRect(0,0,256,128),O.fillStyle="#78350f",O.fillRect(0,0,256,128),Pe.fillStyle="#111827",O.fillStyle="#000000";for(let Y=-128;Y<384;Y+=36)Pe.beginPath(),Pe.moveTo(Y,0),Pe.lineTo(Y+18,0),Pe.lineTo(Y+82,128),Pe.lineTo(Y+64,128),Pe.closePath(),Pe.fill(),O.beginPath(),O.moveTo(Y,0),O.lineTo(Y+18,0),O.lineTo(Y+82,128),O.lineTo(Y+64,128),O.closePath(),O.fill();Pe.strokeStyle="#dc2626",Pe.lineWidth=10,Pe.strokeRect(5,5,246,118),O.strokeStyle="#ef4444",O.lineWidth=8,O.strokeRect(4,4,248,120);const ie=e(Sn(be)),Ae=e(Sn(lt)),[Ne,Te]=gn(128,128);Te.fillStyle="#78350f",Te.fillRect(0,0,128,128);for(let Y=0;Y<128;Y+=6){const F=Vn(Y,1,503);Te.fillStyle=F>.5?"#5c280a":"#92400e",Te.fillRect(Y,0,4,128)}for(let Y=0;Y<128;Y+=16)Te.fillStyle="rgba(0,0,0,0.2)",Te.fillRect(0,Y,128,2);const ke=e(Sn(Ne,{repeatX:1,repeatY:3})),[ee,ae]=gn(128,128);ae.fillStyle="#16a34a",ae.fillRect(0,0,128,128);for(let Y=0;Y<650;Y+=1){const F=Vn(Y,2,613)*128,ue=Vn(Y,9,617)*128,pe=4+Vn(Y,15,619)*7;ae.fillStyle=Vn(Y,21,631)>.5?"#22c55e":"#15803d",ae.beginPath(),ae.arc(F,ue,pe,0,Math.PI*2),ae.fill()}const Le=e(Sn(ee,{repeatX:2,repeatY:2})),[Qe,ye]=gn(256,64);ye.fillStyle="#09090b",ye.fillRect(0,0,256,64),ye.fillStyle="#fbbf24",ye.font="900 26px monospace",ye.textAlign="center",ye.textBaseline="middle",ye.fillText("MEPCO EXPRESS",128,34);const He=e(Sn(Qe)),[tt,ut]=gn(256,256);ut.clearRect(0,0,256,256);const st=ut.createRadialGradient(128,128,36,128,128,126);st.addColorStop(0,"rgba(255,255,255,0)"),st.addColorStop(.55,"rgba(255,255,255,0.2)"),st.addColorStop(.82,"rgba(255,255,255,0.95)"),st.addColorStop(.95,"rgba(255,255,255,0.45)"),st.addColorStop(1,"rgba(255,255,255,0)"),ut.fillStyle=st,ut.beginPath(),ut.arc(128,128,124,0,Math.PI*2),ut.fill();const Ht=e(Sn(tt)),[Kt,Yt]=gn(128,128),jt=Yt.createLinearGradient(0,0,0,128);jt.addColorStop(0,"#969696"),jt.addColorStop(.12,"#ffffff"),jt.addColorStop(.84,"#f2f2f2"),jt.addColorStop(1,"#787878"),Yt.fillStyle=jt,Yt.fillRect(0,0,128,128);const un=Yt.createLinearGradient(0,0,128,0);un.addColorStop(0,"rgba(130,130,130,0.45)"),un.addColorStop(.08,"rgba(255,255,255,0)"),un.addColorStop(.92,"rgba(255,255,255,0)"),un.addColorStop(1,"rgba(130,130,130,0.45)"),Yt.fillStyle=un,Yt.fillRect(0,0,128,128);const $=e(new $m(Kt));$.wrapS=ci,$.wrapT=ci,$.needsUpdate=!0;const[An,Ee]=gn(128,128),vt=Ee.createLinearGradient(0,0,0,128);vt.addColorStop(0,"#fff7ed"),vt.addColorStop(.55,"#e2e8f0"),vt.addColorStop(1,"#94a3b8"),Ee.fillStyle=vt,Ee.fillRect(0,0,128,128);const Ve=e(Sn(An));Ve.wrapS=ci,Ve.wrapT=ci;const[Xt,Je]=gn(1024,1024);Je.fillStyle="#d4dde8",Je.fillRect(0,0,1024,1024);const dt=Y=>(Y+630)/1260*1024,G=Y=>(Y+490)/980*1024,N=Y=>Y/1260*1024,fe=Y=>Y/980*1024;for(const Y of nc){const F=dt(Y.x),ue=G(Y.z),pe=N(Y.w),Oe=fe(Y.d),Ie=-N(Y.h*.85),Ue=-fe(Y.h*.62);Je.fillStyle="rgba(72, 86, 108, 0.36)",Je.filter="blur(5px)",Je.fillRect(F-pe/2+Ie,ue-Oe/2+Ue,pe+4,Oe+4),Je.filter="blur(2px)",Je.fillStyle="rgba(55, 65, 81, 0.45)",Je.fillRect(F-pe/2-2,ue-Oe/2-2,pe+4,Oe+4)}Je.filter="none";const ze=(Y,F,ue,pe)=>{const Oe=dt(Y),Ie=G(F),Ue=N(ue),qe=Je.createRadialGradient(Oe,Ie,0,Oe,Ie,Ue);qe.addColorStop(0,pe),qe.addColorStop(1,"rgba(0,0,0,0)"),Je.fillStyle=qe,Je.beginPath(),Je.arc(Oe,Ie,Ue,0,Math.PI*2),Je.fill()};for(let Y=-370;Y<=370;Y+=95)ze(Y,-220,26,"rgba(254, 240, 138, 0.34)");for(const Y of[-150,-10,145])ze(-78,Y,22,"rgba(254, 240, 138, 0.28)"),ze(118,Y,22,"rgba(254, 240, 138, 0.28)");ze(-124,-56,36,"rgba(251, 146, 60, 0.38)"),ze(22,195,95,"rgba(224, 242, 254, 0.34)");const ce=e(Sn(Xt));ce.wrapS=ci,ce.wrapT=ci;const _e=new Map,Fe=new Map;function ve(Y,F,ue){const pe=["cse","aids","acic","ece","library","eee","convention","mca"].includes(ue),Oe=["narmada","brahmaputra","kavery","krishna","godavari","yamuna","ganga","sindhu","mahanathi","thamirabharani","canteen","amenities2"].includes(ue),Ie=pe?"tech":Oe?"warm":"acad",Ue=`${Y}_${F}_${Ie}`,qe=_e.get(Ue);if(qe)return qe;const[et,Be,$e]=Gp(Y),[_t,De,yt]=Gp(F),[St,Wt]=gn(256,256),[Hi,wn]=gn(256,256),[fs,Ai]=gn(256,256);Wt.fillStyle=Po(et,Be,$e),Wt.fillRect(0,0,256,256),Ai.fillStyle="#d4d4d4",Ai.fillRect(0,0,256,256),wn.fillStyle="#000000",wn.fillRect(0,0,256,256);for(let Jn=0;Jn<256;Jn+=8)for(let wi=0;wi<256;wi+=8){const mi=(Vn(wi,Jn,Y&255)-.5)*14;Wt.fillStyle=Po(et+mi,Be+mi,$e+mi),Wt.fillRect(wi,Jn,8,8)}const ds=3,Gi=6,Ba=256/ds,Fa=256/Gi;for(let Jn=0;Jn<ds;Jn+=1){const wi=Jn*Ba;Wt.fillStyle=Po(_t*.4+et*.6,De*.4+Be*.6,yt*.4+$e*.6),Wt.fillRect(0,wi,256,8);for(let mi=0;mi<Gi;mi+=1){const gi=mi*Fa+7,ra=wi+16,ki=Fa-14,oa=Ba-30;Wt.fillStyle="#1e293b",Wt.fillRect(gi-2,ra-2,ki+4,oa+4);const hs=Vn(mi+Jn*7,Y&4095,Ie==="tech"?91:47);if(hs>.34){const yn=Ie==="tech"?hs>.72?"#7dd3fc":"#e0f2fe":Ie==="warm"?hs>.7?"#fde047":"#fed7aa":"#fef08a";Wt.fillStyle=yn,Wt.fillRect(gi,ra,ki,oa),wn.fillStyle=yn,wn.fillRect(gi+1,ra+1,ki-2,oa-2)}else Wt.fillStyle="#334155",Wt.fillRect(gi,ra,ki,oa);Ai.fillStyle="#242424",Ai.fillRect(gi,ra,ki,oa)}}const sa={map:e(Sn(St,{repeatX:2,repeatY:1})),emissiveMap:e(Sn(Hi,{repeatX:2,repeatY:1})),roughnessMap:e(Sn(fs,{repeatX:2,repeatY:1,srgb:!1}))};return _e.set(Ue,sa),sa}function Se(Y){const F=Fe.get(Y);if(F)return F;const[ue,pe,Oe]=Gp(Y),[Ie,Ue]=gn(128,128);Ue.fillStyle=Po(ue,pe,Oe),Ue.fillRect(0,0,128,128),Ue.strokeStyle="rgba(255,255,255,0.18)",Ue.lineWidth=2;for(let et=0;et<128;et+=16)Ue.beginPath(),Ue.moveTo(et,0),Ue.lineTo(et,128),Ue.stroke(),Ue.beginPath(),Ue.moveTo(0,et),Ue.lineTo(128,et),Ue.stroke();const qe=e(Sn(Ie,{repeatX:3,repeatY:3}));return Fe.set(Y,qe),qe}return{asphaltMap:p,asphaltRoughness:m,groundMap:T,groundRoughness:L,pitchMap:A,trackMap:z,groveMap:C,tireMap:k,tireBump:j,solarMap:Z,solarEmissive:le,hazardMap:ie,hazardEmissive:Ae,barkMap:ke,leafMap:Le,busLedMap:He,energyDiscMap:Ht,buildingAoMap:$,buildingLightmap:Ve,campusGroundLightmap:ce,getFacadeTextures:ve,getRoofTexture:Se,dispose(){for(const Y of o)Y.dispose();_e.clear(),Fe.clear()}}}const TR={name:"WetRoadReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uReflectivity:{value:.28},uFogColor:{value:new Et(16628340)},uFogDensity:{value:.00145}},vertexShader:`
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
  `};function w1(o,e){if(e==="night"){o.skyUniforms.topColor.value.setHex(329750),o.skyUniforms.horizonColor.value.setHex(1973067),o.fog.color.setHex(988970),o.fog.density=.00185,o.hemi.color.setHex(6514417),o.hemi.groundColor.setHex(988970),o.hemi.intensity=.45,o.sun.color.setHex(8490232),o.sun.intensity=.5,o.headlightBeam.intensity=48,o.renderer.toneMappingExposure=1.15,o.bloomPass.strength=.42,o.bloomPass.threshold=.88,o.underglowMat.opacity=.58,o.groundMat.lightMapIntensity=.55,o.reflectorMat.uniforms.uReflectivity.value=.36,o.reflectorMat.uniforms.uFogColor.value.setHex(988970),o.reflectorMat.uniforms.uFogDensity.value=.00185;for(const i of o.registry.facadeMaterials)i.mat.emissiveIntensity=i.nightBoost;for(const i of o.registry.bakedLightMaterials)i.lightMapIntensity=.42;for(const i of o.registry.streetLampBulbs)i.emissiveIntensity=2;for(const i of o.registry.streetLampPools)i.opacity=.28;for(const i of o.registry.roadStudMaterials)i.emissiveIntensity=1.9}else if(e==="sunset"){o.skyUniforms.topColor.value.setHex(3900150),o.skyUniforms.horizonColor.value.setHex(16486972),o.fog.color.setHex(16628340),o.fog.density=.00142,o.hemi.color.setHex(16772565),o.hemi.groundColor.setHex(4674921),o.hemi.intensity=.74,o.sun.color.setHex(16486972),o.sun.intensity=1.08,o.headlightBeam.intensity=24,o.renderer.toneMappingExposure=1.05,o.bloomPass.strength=.32,o.bloomPass.threshold=.92,o.underglowMat.opacity=.36,o.groundMat.lightMapIntensity=.85,o.reflectorMat.uniforms.uReflectivity.value=.27,o.reflectorMat.uniforms.uFogColor.value.setHex(16628340),o.reflectorMat.uniforms.uFogDensity.value=.00142;for(const i of o.registry.facadeMaterials)i.mat.emissiveIntensity=.75;for(const i of o.registry.bakedLightMaterials)i.lightMapIntensity=.72;for(const i of o.registry.streetLampBulbs)i.emissiveIntensity=1.5;for(const i of o.registry.streetLampPools)i.opacity=.16;for(const i of o.registry.roadStudMaterials)i.emissiveIntensity=1.45}else{o.skyUniforms.topColor.value.setHex(6333946),o.skyUniforms.horizonColor.value.setHex(14742270),o.fog.color.setHex(14412542),o.fog.density=.00105,o.hemi.color.setHex(16777215),o.hemi.groundColor.setHex(8843180),o.hemi.intensity=.92,o.sun.color.setHex(16776171),o.sun.intensity=1.22,o.headlightBeam.intensity=8,o.renderer.toneMappingExposure=1,o.bloomPass.strength=.22,o.bloomPass.threshold=.98,o.underglowMat.opacity=.22,o.groundMat.lightMapIntensity=.95,o.reflectorMat.uniforms.uReflectivity.value=.16,o.reflectorMat.uniforms.uFogColor.value.setHex(14412542),o.reflectorMat.uniforms.uFogDensity.value=.00105;for(const i of o.registry.facadeMaterials)i.mat.emissiveIntensity=i.baseDay;for(const i of o.registry.bakedLightMaterials)i.lightMapIntensity=.85;for(const i of o.registry.streetLampBulbs)i.emissiveIntensity=.9;for(const i of o.registry.streetLampPools)i.opacity=.06;for(const i of o.registry.roadStudMaterials)i.emissiveIntensity=.9}}function AR({vehicleId:o,mode:e,cameraStyle:i,lightingVibe:s,paused:l,resetSignal:u,touchInputRef:d,onHudUpdate:h,onPickup:p,onDangerHit:m,onFindCatTreasure:_,onCheckpoint:v,onFinishTimeTrial:x}){const E=we.useRef(null),T=we.useRef(i);T.current=i;const L=we.useRef(s);L.current=s;const b=we.useRef(l);b.current=l;const M=we.useRef(null),A=we.useRef({onHudUpdate:h,onPickup:p,onDangerHit:m,onFindCatTreasure:_,onCheckpoint:v,onFinishTimeTrial:x});return A.current={onHudUpdate:h,onPickup:p,onDangerHit:m,onFindCatTreasure:_,onCheckpoint:v,onFinishTimeTrial:x},we.useEffect(()=>{M.current&&w1(M.current,s)},[s]),we.useEffect(()=>{const P=E.current;if(!P)return;const w=ER(),z={facadeMaterials:[],bakedLightMaterials:[],beaconLights:[],streetLampBulbs:[],streetLampPools:[],roadStudMaterials:[]},R=new VE,y=new Km(14412542,.00142);R.fog=y;const C={topColor:{value:new Et(6333946)},horizonColor:{value:new Et(14742270)}},B=new Qo(980,24,16),I=new ui({uniforms:C,side:fi,depthWrite:!1,vertexShader:`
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
      `}),V=new Ge(B,I);R.add(V);const H=P.clientWidth||800,k=Math.max(1,P.clientHeight||500),j=new na(56,H/k,.5,1450),Q=new lR({antialias:!0,powerPreference:"high-performance"});Q.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),Q.setSize(H,k),Q.shadowMap.enabled=!0,Q.shadowMap.type=B1,Q.toneMapping=wf,Q.toneMappingExposure=1,P.innerHTML="",P.appendChild(Q.domElement);const W=new pR(Q);W.addPass(new gR(R,j));const q=new Wo(new rt(H,k),.25,.38,.94);W.addPass(q),W.addPass(new mR);const ne=new oT(16777215,8843180,.95);R.add(ne);const Z=new fT(16776171,1.25);Z.position.set(240,360,180),Z.castShadow=!0,Z.shadow.mapSize.set(1024,1024),Z.shadow.camera.near=30,Z.shadow.camera.far=1e3;const le=520;Z.shadow.camera.left=-le,Z.shadow.camera.right=le,Z.shadow.camera.top=le,Z.shadow.camera.bottom=-le,R.add(Z);const be=CS(new Ia(1260,980)),Pe=new pt({map:w.groundMap,roughnessMap:w.groundRoughness,lightMap:w.campusGroundLightmap,lightMapIntensity:.85,roughness:.92}),lt=new Ge(be,Pe);lt.rotation.x=-Math.PI/2,lt.receiveShadow=!0,R.add(lt);const O=new Ge(new ht(110,.25,640),new pt({map:w.groveMap,roughness:.88}));O.position.set(465,.1,0),O.receiveShadow=!0,R.add(O);const ie=qo("🌴 Teak & Coconut Grove",{bg:"#dcfce7",border:"#16a34a",fg:"#166534",scaleX:46,scaleY:9});ie.position.set(455,22,-16),R.add(ie);const Ae=new Ge(new sn(64,64,.22,40),new pt({map:w.trackMap,roughness:.82}));Ae.scale.set(.84,1,1.38),Ae.position.set(22,.1,195),Ae.receiveShadow=!0,R.add(Ae);const Ne=new Ge(new sn(50,50,.3,40),new pt({map:w.pitchMap,roughness:.86}));Ne.scale.set(.84,1,1.38),Ne.position.set(22,.14,195),Ne.receiveShadow=!0,R.add(Ne);const Te=new pt({color:3359061,metalness:.7}),ke=new pt({color:16777215,emissive:14742270,emissiveIntensity:1.4,toneMapped:!1});for(const[ce,_e]of[[-28,120],[72,120],[-28,270],[72,270]]){const Fe=new Ge(new sn(.4,.65,22,8),Te);Fe.position.set(ce,11,_e);const ve=new Ge(new ht(5.5,2.2,.9),ke);ve.position.set(ce,22,_e),ve.lookAt(22,2,195),R.add(Fe,ve)}const ee=qo("⚽ Mepco Play Ground",{bg:"#dcfce7",border:"#15803d",fg:"#14532d",scaleX:46,scaleY:9});ee.position.set(22,14,195),R.add(ee);for(const ce of I1){const _e=ce.w>ce.d,Fe=_e?ce.w:ce.d,ve=_e?ce.d:ce.w,Se=w.asphaltMap.clone();Se.needsUpdate=!0,Se.repeat.set(1,Math.max(2,Math.round(Fe/24)));const Y=w.asphaltRoughness.clone();Y.needsUpdate=!0,Y.repeat.set(1,Math.max(2,Math.round(Fe/24)));const F=new Ge(new ht(ve,.16,Fe),new pt({map:Se,roughnessMap:Y,roughness:.85,metalness:.05}));F.position.set(ce.x,.08,ce.z),_e&&(F.rotation.y=Math.PI/2),F.receiveShadow=!0,R.add(F)}const ae=new Ge(new sn(18,19,.45,32),new pt({map:w.groveMap,roughness:.8}));ae.position.set(-425,.22,-220),R.add(ae);const Le=new Ge(new uc(14,.35,8,32),new pt({color:16777215,emissive:3718648,emissiveIntensity:1.35,toneMapped:!1}));Le.rotation.x=Math.PI/2,Le.position.set(-425,.65,-220),R.add(Le);const Qe=new Uf(new Ia(880,17.5),{clipBias:.003,textureWidth:Math.min(1024,H),textureHeight:Math.min(1024,k),color:12113141,shader:TR,multisample:0}),ye=Qe.material;ye.transparent=!0,ye.depthWrite=!1,ye.polygonOffset=!0,ye.polygonOffsetFactor=-1,Qe.rotation.x=-Math.PI/2,Qe.position.set(0,.2,-220),R.add(Qe),R.add(SR(w,z));for(const ce of nc)R.add(_R(ce,w,z));const He=W2.map(ce=>{const{group:_e,spinMesh:Fe}=yR(ce,w);return R.add(_e),{spec:ce,group:_e,spinMesh:Fe,respawnAt:0}});for(const ce of Wp)R.add(MR(ce,w,z));const tt=cf.map(ce=>{const{group:_e,spinCore:Fe}=bR(ce,w);return _e.visible=e==="treasure",R.add(_e),{cat:ce,group:_e,spinCore:Fe,collected:!1}}),ut=new Ge(new uc(9,.72,12,32),new pt({color:10741301,emissive:8702998,emissiveIntensity:1.5,toneMapped:!1}));ut.rotation.x=Math.PI/2,ut.visible=e==="timetrial",R.add(ut);const st=new Ge(new sn(1,1.6,58,12,1,!0),new _a({color:10741301,transparent:!0,opacity:.25,blending:Pa,side:ia,depthWrite:!1}));st.visible=e==="timetrial",R.add(st);const Ht=xR(o,w);R.add(Ht.group);const Kt=new cT(16707722,8,55,1.5);Kt.position.set(0,2.2,8.5),Ht.group.add(Kt);const Yt=new Ge(new Qs(1.1,2.8,6),new pt({color:10741301,emissive:8702998,emissiveIntensity:1.3,toneMapped:!1}));Yt.rotation.x=Math.PI/2;const jt=new Ti;jt.add(Yt),jt.position.set(0,o==="bus"?5.2:4.2,0),jt.visible=e==="timetrial"||e==="treasure",Ht.group.add(jt);const un={skyUniforms:C,fog:y,hemi:ne,sun:Z,headlightBeam:Kt,renderer:Q,bloomPass:q,registry:z,groundMat:Pe,reflectorMat:ye,underglowMat:Ht.underglowMat};M.current=un,w1(un,L.current);const $=Tr.find(ce=>ce.id===o)||Tr[0],An=o==="bus"?.72:.48,Ee={x:up.x,z:up.z,heading:up.heading,speed:0,boostLeft:2,checkpointIdx:0,elapsedMs:0,score:0,collectedCount:0,dangerCooldownUntil:0,finished:!1},vt={forward:!1,backward:!1,left:!1,right:!1,boost:!1};function Ve(ce){const _e=ce.key.toLowerCase();(_e==="w"||_e==="arrowup")&&(vt.forward=!0),(_e==="s"||_e==="arrowdown")&&(vt.backward=!0),(_e==="a"||_e==="arrowleft")&&(vt.left=!0),(_e==="d"||_e==="arrowright")&&(vt.right=!0),(_e==="shift"||_e===" ")&&(vt.boost=!0)}function Xt(ce){const _e=ce.key.toLowerCase();(_e==="w"||_e==="arrowup")&&(vt.forward=!1),(_e==="s"||_e==="arrowdown")&&(vt.backward=!1),(_e==="a"||_e==="arrowleft")&&(vt.left=!1),(_e==="d"||_e==="arrowright")&&(vt.right=!1),(_e==="shift"||_e===" ")&&(vt.boost=!1)}window.addEventListener("keydown",Ve),window.addEventListener("keyup",Xt);function Je(){if(!P)return;const ce=P.clientWidth||800,_e=Math.max(1,P.clientHeight||500);j.aspect=ce/_e,j.updateProjectionMatrix(),Q.setSize(ce,_e),W.setSize(ce,_e),q.resolution.set(ce,_e)}window.addEventListener("resize",Je),j.position.set(Ee.x-28,16,Ee.z),j.lookAt(Ee.x,1.5,Ee.z);let dt=performance.now(),G=0,N=0;function fe(){const ce=o==="bus"?4.2:2.3;for(const _e of nc){const Fe=_e.w/2+ce,ve=_e.d/2+ce,Se=Ee.x-_e.x,Y=Ee.z-_e.z;if(Math.abs(Se)<Fe&&Math.abs(Y)<ve){const F=Fe-Math.abs(Se),ue=ve-Math.abs(Y);F<ue?Ee.x+=Se>=0?F:-F:Ee.z+=Y>=0?ue:-ue,Ee.speed*=-.35}}Ee.x<Hs.minX?(Ee.x=Hs.minX,Ee.speed*=-.3):Ee.x>Hs.maxX&&(Ee.x=Hs.maxX,Ee.speed*=-.3),Ee.z<Hs.minZ?(Ee.z=Hs.minZ,Ee.speed*=-.3):Ee.z>Hs.maxZ&&(Ee.z=Hs.maxZ,Ee.speed*=-.3)}function ze(ce){N=requestAnimationFrame(ze);const _e=Math.min(.05,Math.max(.001,(ce-dt)/1e3));dt=ce;for(const Se of z.beaconLights){const Y=.5+.5*Math.sin(ce*.007+Se.phase);Se.mat.emissiveIntensity=.35+Y*1.9}if(!b.current&&!Ee.finished){Ee.elapsedMs+=_e*1e3;const Se=d.current,Y=vt.forward||Se.forward,F=vt.backward||Se.backward,ue=vt.left||Se.left,pe=vt.right||Se.right,Oe=(vt.boost||Se.boost)&&Ee.boostLeft>0;Oe&&(Ee.boostLeft=Math.max(0,Ee.boostLeft-_e));const Ie=Oe?$.maxSpeed*1.45:$.maxSpeed,Ue=Oe?$.accel*1.6:$.accel;Y?Ee.speed=Math.min(Ie,Ee.speed+Ue*_e):F?Ee.speed=Math.max(-$.maxSpeed*.45,Ee.speed-$.accel*1.2*_e):(Ee.speed*=Math.pow(.18,_e),Math.abs(Ee.speed)<.2&&(Ee.speed=0));const qe=Math.min(1,Math.abs(Ee.speed)/10),et=Ee.speed>=-.5?1:-1;ue&&(Ee.heading+=$.turnSpeed*qe*et*_e),pe&&(Ee.heading-=$.turnSpeed*qe*et*_e),Ee.x+=Math.sin(Ee.heading)*Ee.speed*_e,Ee.z+=Math.cos(Ee.heading)*Ee.speed*_e,fe();const Be=Ee.speed/An*_e;for(const De of Ht.wheels)De.rotation.x+=Be;Ht.taillightMat.emissiveIntensity=F?2.6:1.2;for(const De of Ht.boostFlames)if(De.visible=Oe&&Ee.speed>4,De.visible){const yt=.8+Math.random()*.55;De.scale.set(1,yt,1)}const _t=-((ue?1:0)-(pe?1:0))*qe*(o==="bike"?.18:.045);Ht.group.rotation.z+=(_t-Ht.group.rotation.z)*Math.min(1,_e*10);for(const De of He){if(De.respawnAt>0){ce>=De.respawnAt&&(De.respawnAt=0,De.group.visible=!0);continue}De.spinMesh.rotation.y+=_e*2.2,De.spinMesh.position.y=2.8+Math.sin(ce*.004)*.55;const yt=Ee.x-De.spec.x,St=Ee.z-De.spec.z;yt*yt+St*St<28&&(De.group.visible=!1,De.respawnAt=ce+15e3,Ee.score+=De.spec.points,Ee.collectedCount+=1,Ee.boostLeft=Math.min(5,Ee.boostLeft+De.spec.boost),A.current.onPickup(De.spec))}if(ce>=Ee.dangerCooldownUntil)for(const De of Wp){const yt=Ee.x-De.x,St=Ee.z-De.z;if(yt*yt+St*St<42&&Math.abs(Ee.speed)>15){Ee.dangerCooldownUntil=ce+2600,Ee.speed*=.35,A.current.onDangerHit(De);break}}if(e==="treasure"){let De=null,yt=Number.POSITIVE_INFINITY;for(const St of tt){if(St.collected)continue;St.spinCore.rotation.y+=_e*1.9,St.spinCore.position.y=4.2+Math.sin(ce*.004)*.65;const Wt=Ee.x-St.cat.x,Hi=Ee.z-St.cat.z,wn=Wt*Wt+Hi*Hi;if(wn<yt&&(yt=wn,De=St),wn<64){St.collected=!0,St.group.visible=!1,Ee.speed=0,Ee.score+=St.cat.bonusPoints,A.current.onFindCatTreasure(St.cat);break}}if(De){const St=Math.atan2(De.cat.x-Ee.x,De.cat.z-Ee.z);jt.rotation.y=St-Ee.heading,jt.visible=!0}else jt.visible=!1}if(e==="timetrial"){const De=qs[Ee.checkpointIdx];if(De){ut.position.set(De.x,3+Math.sin(ce*.005)*.5,De.z),ut.rotation.z+=_e*1.8,st.position.set(De.x,29,De.z);const yt=Math.atan2(De.x-Ee.x,De.z-Ee.z);jt.rotation.y=yt-Ee.heading;const St=Ee.x-De.x,Wt=Ee.z-De.z;St*St+Wt*Wt<120&&(A.current.onCheckpoint(Ee.checkpointIdx+1,De.label),Ee.checkpointIdx+=1,Ee.checkpointIdx>=qs.length&&(Ee.finished=!0,ut.visible=!1,st.visible=!1,jt.visible=!1,A.current.onFinishTimeTrial(Math.round(Ee.elapsedMs),Ee.score,Ee.collectedCount)))}}}Ht.group.position.set(Ee.x,0,Ee.z),Ht.group.rotation.y=Ee.heading,V.position.set(Ee.x,0,Ee.z);const Fe=new se,ve=new se(Ee.x,1.8,Ee.z);if(T.current==="chase"){const Se=o==="bus"?32:24,Y=o==="bus"?16:13;Fe.set(Ee.x-Math.sin(Ee.heading)*Se,Y,Ee.z-Math.cos(Ee.heading)*Se),ve.set(Ee.x+Math.sin(Ee.heading)*10,1.8,Ee.z+Math.cos(Ee.heading)*10)}else Fe.set(Ee.x,95,Ee.z+60);if(j.position.lerp(Fe,Math.min(1,_e*6.5)),j.lookAt(ve),W.render(),G+=_e,G>=.065){G=0;let Se="College Main Ln",Y=12100;for(const pe of nc){const Oe=(Ee.x-pe.x)**2+(Ee.z-pe.z)**2;Oe<Y&&(Y=Oe,Se=pe.shortName)}(Ee.x-22)**2+(Ee.z-195)**2<98**2?Se="Mepco Play Ground":Ee.x>410&&(Se="Teak & Coconut Grove");const F=qs[Ee.checkpointIdx],ue=tt.filter(pe=>pe.collected).map(pe=>pe.cat.id);A.current.onHudUpdate({speedKmh:Math.round(Math.abs(Ee.speed)*1.3),elapsedMs:Math.round(Ee.elapsedMs),boostLeft:Number(Ee.boostLeft.toFixed(1)),checkpointIndex:Ee.checkpointIdx,totalCheckpoints:qs.length,nextLabel:F?F.label:"Finished!",nearbyLandmark:Se,score:Ee.score,collectedCount:Ee.collectedCount,foundCats:ue,x:Ee.x,z:Ee.z,heading:Ee.heading})}}return N=requestAnimationFrame(ze),()=>{cancelAnimationFrame(N),M.current=null,window.removeEventListener("keydown",Ve),window.removeEventListener("keyup",Xt),window.removeEventListener("resize",Je),w.dispose(),Qe.dispose(),W.dispose(),Q.dispose()}},[o,e,u,d]),g.jsx("div",{ref:E,className:"campus-run-viewport"})}function kp(o){return`${(o/1e3).toFixed(1)}s`}function wR({player:o,avatars:e,soundEnabled:i,onExit:s}){const[l,u]=we.useState("lobby"),[d,h]=we.useState("bike"),[p,m]=we.useState("treasure"),[_,v]=we.useState("chase"),[x,E]=we.useState("sunset"),[T,L]=we.useState(!1),[b,M]=we.useState(!1),[A,P]=we.useState(0),[w,z]=we.useState({speedKmh:0,elapsedMs:0,boostLeft:2,checkpointIndex:0,totalCheckpoints:qs.length,nextLabel:qs[0].label,nearbyLandmark:"#1 Admin Block",score:0,collectedCount:0,foundCats:[],x:-310,z:-220,heading:Math.PI/2}),[R,y]=we.useState(null),[C,B]=we.useState([]),[I,V]=we.useState(0),[H,k]=we.useState(null),[j,Q]=we.useState(null),[W,q]=we.useState(null),[ne,Z]=we.useState([]),le=we.useRef({forward:!1,backward:!1,left:!1,right:!1,boost:!1}),be=we.useCallback(async()=>{try{const ye=await k2("campus-loop");Z(ye.entries)}catch{}},[]);we.useEffect(()=>{be()},[be]),we.useEffect(()=>{if(l!=="driving")return;function ye(He){if(R)return;const tt=He.key.toLowerCase();tt==="p"||tt==="escape"?b?M(!1):L(ut=>!ut):tt==="m"?M(ut=>!ut):tt==="r"&&P(ut=>ut+1)}return window.addEventListener("keydown",ye),()=>window.removeEventListener("keydown",ye)},[l,R,b]);function Pe(ye){Q(ye),window.setTimeout(()=>{Q(He=>He===ye?null:He)},2200)}const lt=we.useCallback(ye=>{Bi(i,"correct"),Pe(`${ye.emoji} ${ye.label} (+${ye.points} XP)`)},[i]),O=we.useCallback(ye=>{Bi(i,"miss"),Pe(`⚠️ ${ye.label}! Slow down & act busy!`)},[i]),ie=we.useCallback(ye=>{Bi(i,"correct"),k(null),y(ye)},[i]),Ae=we.useCallback((ye,He)=>{Bi(i,"tap"),Pe(`🚩 CP ${ye}/${qs.length}: ${He}`)},[i]),Ne=we.useCallback(async(ye,He,tt)=>{Bi(i,"finish"),q({title:"Campus Loop Complete!",elapsedMs:ye,score:He,collectedCount:tt,clearedExamCount:0}),u("finished");try{await V2({playerId:o.id,vehicleId:d,routeId:"campus-loop",elapsedMs:ye,score:He,collectedCount:tt}),await be()}catch{}},[be,o.id,i,d]);function Te(ye){if(!R||H)return;const He=ye===R.question.correctIndex,tt=R.bonusPoints+(He?100:25),ut=I+tt,st=Array.from(new Set([...C,R.id]));V(ut),B(st),k(He?`✓ Spot on! ${R.title} cleared (+${tt} XP)!`:`Cleared ${R.title} (+${tt} XP)!`),Bi(i,He?"correct":"tap"),window.setTimeout(()=>{y(null),k(null),st.length>=cf.length&&(Bi(i,"finish"),q({title:"All Exams Cleared! (CAT 1 + CAT 2 + CAT 3 Bonus)",elapsedMs:w.elapsedMs,score:w.score+ut,collectedCount:w.collectedCount,clearedExamCount:st.length}),u("finished"))},900)}function ke(ye){Bi(i,"tap"),m(ye),L(!1),M(!1),y(null),B([]),V(0),q(null),P(He=>He+1),u("driving")}function ee(ye,He){le.current[ye]=He}const ae=qs[w.checkpointIndex],Le=T||b||!!R;function Qe(ye){return g.jsxs("svg",{className:ye?"full-campus-map":"run-minimap",viewBox:"-515 -390 1030 790","aria-label":"Marked Mepco Campus Map",children:[g.jsx("rect",{x:"-515",y:"-390",width:"1030",height:"790",rx:"22",fill:"#f8fafc"}),g.jsx("rect",{x:"410",y:"-330",width:"100",height:"660",fill:"#bbf7d0",rx:"10"}),ye&&g.jsx("text",{x:"460",y:"-20",fontSize:"15",fontWeight:"800",fill:"#166534",textAnchor:"middle",children:"Teak &"}),ye&&g.jsx("text",{x:"460",y:"0",fontSize:"15",fontWeight:"800",fill:"#166534",textAnchor:"middle",children:"Coconut Grove"}),I1.map((He,tt)=>g.jsx("rect",{x:He.x-He.w/2,y:He.z-He.d/2,width:He.w,height:He.d,fill:"#cbd5e1"},tt)),ye&&g.jsx("text",{x:"0",y:"-216",fontSize:"14",fontWeight:"800",fill:"#334155",textAnchor:"middle",children:"COLLEGE MAIN LN"}),g.jsx("ellipse",{cx:"22",cy:"195",rx:"54",ry:"88",fill:"#86efac",stroke:"#fb923c",strokeWidth:"8"}),ye&&g.jsx("text",{x:"22",y:"195",fontSize:"15",fontWeight:"800",fill:"#14532d",textAnchor:"middle",children:"Play Ground"}),nc.map(He=>g.jsxs("g",{children:[g.jsx("rect",{x:He.x-He.w/2,y:He.z-He.d/2,width:He.w,height:He.d,rx:"5",fill:He.id==="canteen"?"#fed7aa":"#e2e8f0",stroke:He.id==="canteen"?"#ea580c":"#64748b",strokeWidth:"2.5"}),ye&&g.jsx("text",{x:He.x,y:He.z+4,fontSize:"11.5",fontWeight:"800",fill:"#0f172a",textAnchor:"middle",children:He.shortName})]},He.id)),g.jsx("circle",{cx:"-116",cy:"-58",r:ye?12:14,fill:"#f97316",stroke:"#ffffff",strokeWidth:"2.5"}),ye&&g.jsx("text",{x:"-116",y:"-54",fontSize:"13",textAnchor:"middle",children:"🥤"}),Wp.map(He=>g.jsx("g",{children:g.jsx("polygon",{points:`${He.x},${He.z-12} ${He.x-12},${He.z+10} ${He.x+12},${He.z+10}`,fill:"#fef08a",stroke:"#dc2626",strokeWidth:"2.5"})},He.id)),p==="treasure"&&cf.filter(He=>!C.includes(He.id)).map(He=>g.jsxs("g",{children:[g.jsx("circle",{cx:He.x,cy:He.z,r:ye?18:22,fill:He.id==="cat3"?"#f59e0b":"#8b5cf6",stroke:"#ffffff",strokeWidth:"3"}),ye&&g.jsx("text",{x:He.x,y:He.z+5,fontSize:"12",fontWeight:"800",fill:"#ffffff",textAnchor:"middle",children:He.id.toUpperCase()})]},He.id)),p==="timetrial"&&ae&&g.jsx("circle",{cx:ae.x,cy:ae.z,r:ye?18:22,fill:"#84cc16",stroke:"#1a2e05",strokeWidth:"3.5"}),g.jsx("circle",{cx:w.x,cy:w.z,r:ye?15:18,fill:"#ef4444",stroke:"#ffffff",strokeWidth:"4"}),ye&&g.jsxs("g",{transform:"translate(330, 355)",children:[g.jsx("rect",{x:"-12",y:"-22",width:"124",height:"36",rx:"8",fill:"rgba(255,255,255,0.92)",stroke:"#cbd5e1",strokeWidth:"2"}),g.jsx("line",{x1:"0",y1:"0",x2:"100",y2:"0",stroke:"#0f172a",strokeWidth:"4"}),g.jsx("line",{x1:"0",y1:"-6",x2:"0",y2:"6",stroke:"#0f172a",strokeWidth:"3"}),g.jsx("line",{x1:"100",y1:"-6",x2:"100",y2:"6",stroke:"#0f172a",strokeWidth:"3"}),g.jsx("text",{x:"50",y:"-7",fontSize:"12",fontWeight:"800",fill:"#0f172a",textAnchor:"middle",children:"100 m"})]})]})}if(l==="lobby")return g.jsxs("div",{style:{maxWidth:800,margin:"0 auto",display:"grid",gap:16},children:[g.jsxs("div",{className:"card",children:[g.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10,marginBottom:12},children:[g.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:s,children:[g.jsx(b_,{size:16})," Back to Hub"]}),g.jsx("span",{className:"tag-pill tag-pill-live",children:"● Full-Scale 3D Campus (36 Landmarks)"})]}),g.jsx("h1",{style:{margin:"0 0 6px",fontSize:"clamp(1.6rem, 4vw, 2.1rem)"},children:"🚗 Mepco Campus Run (3D)"}),g.jsxs("p",{style:{margin:"0 0 14px",color:"var(--text-muted)",fontSize:"0.94rem"},children:["Full-scale map with all 36 labeled buildings! Grab ",g.jsx("strong",{children:"Jigarthanda, Chicken Puffs, Munch & Dairy Milk tokens"})," near ",g.jsx("strong",{children:"#14 Canteen"}),", watch for ",g.jsx("strong",{children:"⚠️ Staff Ahead"})," danger boards, and hunt ",g.jsx("strong",{children:"CAT 1, CAT 2 & CAT 3 (Special Test Bonus)"})," to clear exams!"]}),g.jsxs("div",{className:"field",children:[g.jsx("span",{className:"field-label",children:"1. Pick Your Ride"}),g.jsx("div",{className:"ride-grid",children:Tr.map(ye=>g.jsxs("button",{type:"button",className:`ride-card ${d===ye.id?"active":""}`,onClick:()=>h(ye.id),children:[g.jsx("span",{style:{fontSize:"2rem"},children:ye.emoji}),g.jsx("div",{style:{fontWeight:800},children:ye.name}),g.jsx("div",{style:{fontSize:"0.78rem",color:"var(--text-muted)"},children:ye.tagline})]},ye.id))})]}),g.jsxs("div",{className:"field",children:[g.jsx("span",{className:"field-label",children:"2. Campus Vibe & Lighting"}),g.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:8},children:[{id:"day",label:"☀️ Bright Day"},{id:"sunset",label:"🌅 Golden Sunset"},{id:"night",label:"🌙 Neon Night"}].map(ye=>g.jsx("button",{type:"button",className:`btn btn-sm ${x===ye.id?"btn-purple":"btn-secondary"}`,onClick:()=>E(ye.id),children:ye.label},ye.id))})]}),g.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:10,marginTop:14},children:[g.jsxs("button",{type:"button",className:"btn btn-lime",onClick:()=>ke("treasure"),children:[g.jsx(Wb,{size:18}),"CAT Treasure Hunt (Clear Exams!)"]}),g.jsxs("button",{type:"button",className:"btn btn-orange",onClick:()=>ke("timetrial"),children:[g.jsx(U1,{size:18}),"Time-Trial Loop (6 CPs)"]}),g.jsxs("button",{type:"button",className:"btn btn-primary",onClick:()=>ke("freeroam"),children:[g.jsx(Io,{size:18}),"Free Roam Campus"]})]})]}),g.jsxs("div",{className:"card",children:[g.jsxs("h2",{style:{margin:"0 0 10px",fontSize:"1.2rem",display:"flex",alignItems:"center",gap:8},children:[g.jsx(Fo,{size:20,color:"#d97706"}),"Fastest Campus Loop Times"]}),ne.length===0?g.jsx("p",{style:{color:"var(--text-muted)",margin:0,fontSize:"0.92rem"},children:"No lap records yet — finish the Time-Trial Loop to set the first Campus Run record!"}):g.jsx("div",{className:"lb-list",children:ne.slice(0,8).map(ye=>{const He=e.find(ut=>ut.id===ye.avatarId),tt=Tr.find(ut=>ut.id===ye.vehicleId);return g.jsxs("div",{className:`lb-row ${ye.rank===1?"rank-1":""}`,children:[g.jsxs("div",{className:"lb-left",children:[g.jsxs("span",{className:"rank-badge",children:["#",ye.rank]}),g.jsx("span",{style:{fontSize:"1.35rem"},children:(He==null?void 0:He.emoji)||"🦫"}),g.jsxs("div",{children:[g.jsx("div",{style:{fontWeight:800},children:ye.nickname}),g.jsxs("div",{style:{fontSize:"0.78rem",color:"var(--text-muted)"},children:[tt==null?void 0:tt.emoji," ",tt==null?void 0:tt.name," • ",ye.collectedCount," canteen tokens"]})]})]}),g.jsx("span",{className:"tag-pill",style:{background:"#dcfce7",borderColor:"#86efac",color:"#166534"},children:kp(ye.elapsedMs)})]},ye.recordId)})})]})]});if(l==="finished"&&W){const ye=Tr.find(tt=>tt.id===d),He=ne.find(tt=>tt.playerId===o.id);return g.jsxs("div",{className:"card",style:{maxWidth:580,margin:"0 auto"},children:[g.jsx("div",{className:"tag-pill tag-pill-live",style:{marginBottom:10},children:W.clearedExamCount>0?"🎓 Exams Cleared!":"🏁 Campus Loop Complete!"}),g.jsxs("h2",{style:{margin:"0 0 6px",fontSize:"1.65rem"},children:[ye==null?void 0:ye.emoji," ",W.title]}),g.jsxs("p",{style:{color:"var(--text-muted)",marginTop:0},children:["Great run across Mepco, ",g.jsx("strong",{children:o.nickname}),"!"]}),g.jsxs("div",{className:"score-breakdown-grid",children:[g.jsxs("div",{className:"stat-tile",children:[g.jsx("div",{className:"stat-label",children:"Time"}),g.jsx("div",{className:"stat-val",style:{color:"#0d9488"},children:kp(W.elapsedMs)})]}),g.jsxs("div",{className:"stat-tile",children:[g.jsx("div",{className:"stat-label",children:"Canteen Tokens"}),g.jsx("div",{className:"stat-val",style:{color:"#d97706"},children:W.collectedCount})]}),g.jsxs("div",{className:"stat-tile",children:[g.jsx("div",{className:"stat-label",children:"Total XP"}),g.jsxs("div",{className:"stat-val",style:{color:"#8b5cf6"},children:["+",W.score]})]}),p==="timetrial"&&He&&g.jsxs("div",{className:"stat-tile",children:[g.jsx("div",{className:"stat-label",children:"Loop Rank"}),g.jsxs("div",{className:"stat-val",style:{color:"#16a34a"},children:["#",He.rank]})]})]}),g.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:10,marginTop:14},children:[g.jsxs("button",{type:"button",className:"btn btn-lime",onClick:()=>ke(p),children:[g.jsx(Bo,{size:17})," Play Again"]}),g.jsx("button",{type:"button",className:"btn btn-secondary",onClick:()=>u("lobby"),children:"Change Mode / Ride"})]})]})}return g.jsxs("div",{className:"campus-run-stage",children:[g.jsx(AR,{vehicleId:d,mode:p,cameraStyle:_,lightingVibe:x,paused:Le,resetSignal:A,touchInputRef:le,onHudUpdate:z,onPickup:lt,onDangerHit:O,onFindCatTreasure:ie,onCheckpoint:Ae,onFinishTimeTrial:(ye,He,tt)=>void Ne(ye,He,tt)}),g.jsxs("div",{className:"run-hud-top",children:[g.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[g.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>u("lobby"),children:[g.jsx(b_,{size:15})," Exit"]}),g.jsx("button",{type:"button",className:"icon-btn",onClick:()=>L(ye=>!ye),title:"Pause (P)","aria-label":T?"Resume":"Pause",children:T?g.jsx(Io,{size:16}):g.jsx(i2,{size:16})}),g.jsx("button",{type:"button",className:"icon-btn",onClick:()=>P(ye=>ye+1),title:"Reset (R)","aria-label":"Reset car",children:g.jsx(Bo,{size:16})}),g.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>v(ye=>ye==="chase"?"isometric":"chase"),title:"Switch Camera",children:[g.jsx(Ab,{size:15}),_==="chase"?"3D":"Top"]}),g.jsx("button",{type:"button",className:"btn btn-purple btn-sm",onClick:()=>E(ye=>ye==="day"?"sunset":ye==="sunset"?"night":"day"),title:"Cycle Sky & Emissive Lighting",children:x==="day"?"☀️ Day":x==="sunset"?"🌅 Sunset":"🌙 Neon"}),g.jsxs("button",{type:"button",className:"btn btn-primary btn-sm",onClick:()=>M(!0),title:"Marked Campus Map (M)",children:[g.jsx(Jb,{size:15})," Map"]})]}),g.jsx("div",{className:"run-status-pill",children:p==="treasure"?g.jsxs(g.Fragment,{children:[g.jsx("strong",{children:"📝 Exams:"})," ",C.length,"/",cf.length," Cleared •"," ",g.jsx("strong",{children:"📍"})," ",w.nearbyLandmark," • ",g.jsxs("strong",{children:["⭐ ",w.score+I," XP"]})]}):p==="timetrial"?g.jsxs(g.Fragment,{children:[g.jsxs("strong",{children:["🚩 CP ",Math.min(w.checkpointIndex+1,w.totalCheckpoints),"/",w.totalCheckpoints,":"]})," ",w.nextLabel," • ",g.jsx("strong",{children:kp(w.elapsedMs)})]}):g.jsxs(g.Fragment,{children:[g.jsx("strong",{children:"📍"})," ",w.nearbyLandmark," • ",g.jsxs("strong",{children:["⭐ ",w.score," XP"]})]})}),g.jsx("button",{type:"button",onClick:()=>M(!0),style:{background:"none",border:"none",padding:0,cursor:"pointer"},title:"Open Full Marked Campus Map (M)",children:Qe(!1)})]}),j&&g.jsx("div",{className:"run-toast",children:j}),R&&g.jsx("div",{className:"run-pause-overlay",children:g.jsxs("div",{className:"card",style:{maxWidth:420,width:"100%"},children:[g.jsx("div",{className:"tag-pill tag-pill-fun",style:{marginBottom:8},children:R.id==="cat3"?"🌟 Special Test Bonus":"📝 CAT Treasure Found!"}),g.jsx("h2",{style:{margin:"0 0 6px"},children:R.title}),g.jsx("p",{style:{margin:"0 0 14px",fontWeight:700,fontSize:"0.96rem"},children:R.question.prompt}),H?g.jsx("div",{className:"success-box",children:H}):g.jsx("div",{style:{display:"grid",gap:8},children:R.question.options.map((ye,He)=>g.jsx("button",{type:"button",className:"option-btn",onClick:()=>Te(He),children:g.jsx("span",{children:ye})},ye))})]})}),b&&g.jsx("div",{className:"run-pause-overlay",children:g.jsxs("div",{className:"card",style:{maxWidth:740,width:"100%",padding:16},children:[g.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10},children:[g.jsx("h2",{style:{margin:0,fontSize:"1.2rem"},children:"🗺️ Marked Mepco Campus Map (1–36)"}),g.jsx("button",{type:"button",className:"icon-btn",onClick:()=>M(!1),"aria-label":"Close map",children:g.jsx(fc,{size:18})})]}),Qe(!0),g.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:10,marginTop:10,fontSize:"0.78rem",fontWeight:700},children:[g.jsx("span",{children:"🔴 Your Ride"}),g.jsx("span",{children:"🥤 Canteen Tokens (#14)"}),g.jsx("span",{children:"⚠️ Staff Ahead Boards"}),p==="treasure"&&g.jsx("span",{children:"🟣/🟡 CAT 1, CAT 2 & CAT 3 Bonus"})]})]})}),T&&!b&&!R&&g.jsx("div",{className:"run-pause-overlay",children:g.jsxs("div",{className:"card",style:{textAlign:"center",maxWidth:320},children:[g.jsx("h2",{style:{marginTop:0},children:"Game Paused"}),g.jsxs("p",{style:{color:"var(--text-muted)",fontSize:"0.9rem"},children:["Near: ",w.nearbyLandmark]}),g.jsxs("div",{style:{display:"grid",gap:10},children:[g.jsxs("button",{type:"button",className:"btn btn-lime",onClick:()=>L(!1),children:[g.jsx(Io,{size:16})," Resume Driving"]}),g.jsxs("button",{type:"button",className:"btn btn-secondary",onClick:()=>{P(ye=>ye+1),L(!1)},children:[g.jsx(Bo,{size:16})," Restart Run"]}),g.jsx("button",{type:"button",className:"btn btn-secondary",onClick:()=>u("lobby"),children:"Back to Lobby"})]})]})}),g.jsxs("div",{className:"run-controls-bar",children:[g.jsxs("div",{className:"touch-pad",children:[g.jsx("button",{type:"button",className:"touch-btn","aria-label":"Steer Left",onPointerDown:()=>ee("left",!0),onPointerUp:()=>ee("left",!1),onPointerLeave:()=>ee("left",!1),onPointerCancel:()=>ee("left",!1),children:"◀"}),g.jsx("button",{type:"button",className:"touch-btn","aria-label":"Steer Right",onPointerDown:()=>ee("right",!0),onPointerUp:()=>ee("right",!1),onPointerLeave:()=>ee("right",!1),onPointerCancel:()=>ee("right",!1),children:"▶"})]}),g.jsxs("div",{className:"run-speedo",children:[g.jsxs("div",{style:{fontFamily:"var(--font-display)",fontSize:"1.1rem",fontWeight:700},children:[w.speedKmh," km/h"]}),g.jsxs("div",{style:{fontSize:"0.72rem",color:"var(--text-muted)",fontWeight:700},children:["WASD / Arrows • Space Nitro (",w.boostLeft,"s) • M Map"]})]}),g.jsxs("div",{className:"touch-pad",children:[g.jsx("button",{type:"button",className:"touch-btn touch-boost","aria-label":"Nitro Boost",onPointerDown:()=>ee("boost",!0),onPointerUp:()=>ee("boost",!1),onPointerLeave:()=>ee("boost",!1),onPointerCancel:()=>ee("boost",!1),children:g.jsx(T2,{size:18})}),g.jsx("button",{type:"button",className:"touch-btn","aria-label":"Brake or Reverse",onPointerDown:()=>ee("backward",!0),onPointerUp:()=>ee("backward",!1),onPointerLeave:()=>ee("backward",!1),onPointerCancel:()=>ee("backward",!1),children:"▼"}),g.jsx("button",{type:"button",className:"touch-btn touch-gas","aria-label":"Accelerate",onPointerDown:()=>ee("forward",!0),onPointerUp:()=>ee("forward",!1),onPointerLeave:()=>ee("forward",!1),onPointerCancel:()=>ee("forward",!1),children:"▲"})]})]})]})}const C1=["Canteen & Store","Girls Hostel Vibes","Exam & CAT Survival","Fests (Fiesta / Legacy / Gyan Mitra)","Last Wednesday Feast"];function CR({defaultNickname:o,onClose:e}){const[i,s]=we.useState("question"),[l,u]=we.useState(C1[0]),[d,h]=we.useState(""),[p,m]=we.useState(""),[_,v]=we.useState(""),[x,E]=we.useState(""),[T,L]=we.useState(""),[b,M]=we.useState("Content / Tone Check"),[A,P]=we.useState(""),[w,z]=we.useState(!1),[R,y]=we.useState(null),[C,B]=we.useState(null);async function I(H){H.preventDefault(),B(null),y(null),z(!0);try{const k=[p,_,x,T].map(Q=>Q.trim()).filter(Boolean),j=await z1({category:l,prompt:d,options:k,suggestedByNickname:o});y(j.message),h(""),m(""),v(""),E(""),L("")}catch(k){B(k instanceof Error?k.message:"Could not store brainrot question.")}finally{z(!1)}}async function V(H){H.preventDefault(),B(null),y(null),z(!0);try{const k=await O2({topic:b,message:A});y(k.message),P("")}catch(k){B(k instanceof Error?k.message:"Could not send note.")}finally{z(!1)}}return g.jsx("div",{className:"modal-backdrop",role:"dialog","aria-modal":"true","aria-labelledby":"feedback-modal-title",children:g.jsxs("div",{className:"modal-card",children:[g.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10},children:[g.jsxs("h2",{id:"feedback-modal-title",style:{margin:0,display:"flex",alignItems:"center",gap:8},children:[g.jsx(Vp,{size:22,color:"#0d9488"}),"Drop Your Brainrot Question"]}),g.jsx("button",{type:"button",className:"icon-btn",onClick:e,"aria-label":"Close feedback dialog",children:g.jsx(fc,{size:18})})]}),g.jsxs("div",{className:"tabs-row",style:{marginBottom:12},children:[g.jsx("button",{type:"button",className:`tab-btn ${i==="question"?"active":""}`,onClick:()=>{s("question"),B(null),y(null)},children:"Add Brainrot Q"}),g.jsx("button",{type:"button",className:`tab-btn ${i==="note"?"active":""}`,onClick:()=>{s("note"),B(null),y(null)},children:"General Feedback"})]}),R&&g.jsx("div",{className:"success-box",children:R}),C&&g.jsx("div",{className:"error-box",children:C}),i==="question"?g.jsxs("form",{onSubmit:I,children:[g.jsxs("div",{className:"field",children:[g.jsx("label",{htmlFor:"fb-q-cat",className:"field-label",children:"Category"}),g.jsx("select",{id:"fb-q-cat",className:"select",value:l,onChange:H=>u(H.target.value),children:C1.map(H=>g.jsx("option",{value:H,children:H},H))})]}),g.jsxs("div",{className:"field",children:[g.jsx("label",{htmlFor:"fb-q-prompt",className:"field-label",children:"Your Brainrot Question (10–260 chars)"}),g.jsx("textarea",{id:"fb-q-prompt",className:"textarea",rows:3,value:d,onChange:H=>h(H.target.value),placeholder:"Write a funny Mepco question...",maxLength:260,required:!0})]}),g.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8},children:[g.jsxs("div",{className:"field",children:[g.jsx("label",{htmlFor:"fb-opt-a",className:"field-label",children:"Option A"}),g.jsx("input",{id:"fb-opt-a",className:"input",value:p,onChange:H=>m(H.target.value),maxLength:100})]}),g.jsxs("div",{className:"field",children:[g.jsx("label",{htmlFor:"fb-opt-b",className:"field-label",children:"Option B"}),g.jsx("input",{id:"fb-opt-b",className:"input",value:_,onChange:H=>v(H.target.value),maxLength:100})]}),g.jsxs("div",{className:"field",children:[g.jsx("label",{htmlFor:"fb-opt-c",className:"field-label",children:"Option C"}),g.jsx("input",{id:"fb-opt-c",className:"input",value:x,onChange:H=>E(H.target.value),maxLength:100})]}),g.jsxs("div",{className:"field",children:[g.jsx("label",{htmlFor:"fb-opt-d",className:"field-label",children:"Option D"}),g.jsx("input",{id:"fb-opt-d",className:"input",value:T,onChange:H=>L(H.target.value),maxLength:100})]})]}),g.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:10},children:[g.jsx("button",{type:"button",className:"btn btn-secondary",onClick:e,children:"Close"}),g.jsxs("button",{type:"submit",className:"btn btn-lime",disabled:w,children:[g.jsx(jp,{size:16}),w?"Saving...":"Save Question"]})]})]}):g.jsxs("form",{onSubmit:V,children:[g.jsxs("div",{className:"field",children:[g.jsx("label",{htmlFor:"fb-topic",className:"field-label",children:"Topic"}),g.jsxs("select",{id:"fb-topic",className:"select",value:b,onChange:H=>M(H.target.value),children:[g.jsx("option",{value:"Content / Tone Check",children:"Content / Tone Check"}),g.jsx("option",{value:"Factual Correction",children:"Factual Correction"}),g.jsx("option",{value:"Nickname Report",children:"Nickname Report"}),g.jsx("option",{value:"Bug / Mobile Layout",children:"Bug / Mobile Layout"})]})]}),g.jsxs("div",{className:"field",children:[g.jsx("label",{htmlFor:"fb-msg",className:"field-label",children:"Details (5–400 chars)"}),g.jsx("textarea",{id:"fb-msg",className:"textarea",rows:4,value:A,onChange:H=>P(H.target.value),placeholder:"Tell us what needs updating...",maxLength:400,required:!0})]}),g.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:10},children:[g.jsx("button",{type:"button",className:"btn btn-secondary",onClick:e,children:"Close"}),g.jsxs("button",{type:"submit",className:"btn btn-orange",disabled:w,children:[g.jsx(jp,{size:16}),w?"Sending...":"Send Note"]})]})]})]})})}function RR({packs:o,avatars:e,currentPlayerId:i}){const[s,l]=we.useState("weekly"),[u,d]=we.useState("all"),[h,p]=we.useState([]),[m,_]=we.useState(""),[v,x]=we.useState(!0),[E,T]=we.useState(null),[L,b]=we.useState(null),M=o.filter(B=>B.scored),A=we.useCallback(async()=>{x(!0),b(null);try{const B=await Xp(s,u);p(B.entries),_(B.resetLabel)}catch(B){b(B instanceof Error?B.message:"Could not load leaderboard.")}finally{x(!1)}},[s,u]);we.useEffect(()=>{A()},[A]);async function P(B){T(null);try{const I=await U2(B.playerId,`Reported from leaderboard (${B.nickname})`);T(I.message),await A()}catch(I){b(I instanceof Error?I.message:"Could not submit report.")}}const w=h[0],z=h[1],R=h[2],y=h.slice(3),C=(B,I)=>{if(!B)return g.jsx("div",{});const V=e.find(H=>H.id===B.avatarId);return g.jsxs("div",{className:`podium-col p${I}`,children:[g.jsx("div",{className:"podium-avatar",children:(V==null?void 0:V.emoji)||"🦊"}),g.jsx("div",{className:"podium-name",children:B.nickname}),g.jsxs("div",{className:"podium-xp",children:[B.score," XP"]}),g.jsx("div",{className:`podium-block b${I}`,children:I})]})};return g.jsxs("div",{className:"card",children:[g.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10},children:[g.jsxs("div",{className:"lb-header-ribbon",style:{marginBottom:0},children:[g.jsx("span",{children:"👑"}),g.jsx("span",{children:"Leaderboard"}),g.jsx("span",{children:"🏆"})]}),g.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>void A(),disabled:v,children:[g.jsx(r2,{size:15}),"Refresh"]})]}),g.jsx("p",{style:{margin:"10px 0 14px",color:"var(--text-muted)",fontSize:"0.88rem"},children:m||"Server-verified scored modes only — Vibe Check is unranked."}),g.jsx("div",{className:"tabs-row",children:["daily","weekly","all-time"].map(B=>g.jsx("button",{type:"button",className:`tab-btn ${s===B?"active":""}`,onClick:()=>l(B),children:B==="daily"?"Daily":B==="weekly"?"Weekly":"All-Time"},B))}),g.jsxs("div",{className:"field",style:{maxWidth:320},children:[g.jsx("label",{htmlFor:"lb-pack-filter",className:"field-label",children:"Quiz Pack"}),g.jsxs("select",{id:"lb-pack-filter",className:"select",value:u,onChange:B=>d(B.target.value),children:[g.jsx("option",{value:"all",children:"All Scored Packs"}),M.map(B=>g.jsx("option",{value:B.id,children:B.title},B.id))]})]}),E&&g.jsx("div",{className:"success-box",children:E}),L&&g.jsx("div",{className:"error-box",children:L}),v?g.jsx("p",{style:{color:"var(--text-muted)"},children:"Loading rankings..."}):h.length===0?g.jsx("div",{style:{padding:24,borderRadius:16,border:"2px dashed var(--border-strong)",textAlign:"center",color:"var(--text-muted)"},children:"No verified scores yet in this window. Play Mepco Lore or 60-Second Brainrot to take #1!"}):g.jsxs(g.Fragment,{children:[g.jsxs("div",{className:"podium-stage",children:[C(z,2),C(w,1),C(R,3)]}),g.jsx("div",{className:"lb-list",children:(y.length>0?y:h).map(B=>{const I=e.find(H=>H.id===B.avatarId),V=i&&B.playerId===i;return g.jsxs("div",{className:`lb-row ${B.rank===1?"rank-1":""}`,children:[g.jsxs("div",{className:"lb-left",children:[g.jsxs("span",{className:"rank-badge",children:["#",B.rank]}),g.jsx("span",{style:{fontSize:"1.45rem"},children:(I==null?void 0:I.emoji)||"🦫"}),g.jsxs("div",{style:{minWidth:0},children:[g.jsxs("div",{style:{fontWeight:800,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:[B.nickname," ",V?g.jsx("span",{style:{color:"var(--teal)"},children:"(You)"}):null]}),g.jsx("div",{style:{fontSize:"0.78rem",color:"var(--text-muted)"},children:B.packTitle})]})]}),g.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexShrink:0},children:[g.jsxs("span",{className:"tag-pill",style:{background:"#fef3c7",borderColor:"#fcd34d",color:"#92400e"},children:[B.score," XP"]}),g.jsx("button",{type:"button",className:"icon-btn",title:"Report inappropriate nickname","aria-label":`Report nickname ${B.nickname}`,onClick:()=>void P(B),children:g.jsx(U1,{size:14})})]})]},B.entryId)})})]})]})}const lf=["Campus Trails ’27 presents...","A locked shutter. A missing weekend note. A midnight corridor rumour.","Every break hides a campus mystery only true Mepco minds can decode.","Welcome to CT Brainrot Arcade — Mepco life in mini-games."];function NR({onEnter:o}){const[e,i]=we.useState(1);we.useEffect(()=>{const l=[];for(let u=2;u<=lf.length;u+=1){const d=window.setTimeout(()=>{i(u)},(u-1)*900);l.push(d)}return()=>l.forEach(u=>window.clearTimeout(u))},[]);const s=e>=lf.length;return g.jsx("div",{className:"opening-screen",children:g.jsxs("div",{className:"opening-inner",children:[g.jsx("div",{className:"opening-lines",children:lf.slice(0,e).map((l,u)=>g.jsx("p",{className:`opening-line ${u===lf.length-1?"opening-line-hero":""}`,children:l},l))}),g.jsx("div",{className:"opening-actions",children:g.jsxs("button",{type:"button",className:"btn btn-lime",onClick:o,children:[s?"Enter Arcade":"Skip & Enter",g.jsx(Mb,{size:18})]})})]})})}function DR({avatars:o,player:e,required:i=!1,onSave:s,onClose:l}){const[u,d]=we.useState((e==null?void 0:e.nickname)||""),[h,p]=we.useState((e==null?void 0:e.avatarId)||""),[m,_]=we.useState(e?e.publicDisplayOptIn:!0),[v,x]=we.useState(!1),[E,T]=we.useState(null),L=u.trim().length>=2&&!!h&&!v;async function b(M){if(M.preventDefault(),!h){T("Pick your funny character avatar first!");return}T(null),x(!0);try{const A=await R2({id:e==null?void 0:e.id,playerToken:e==null?void 0:e.playerToken,nickname:u,avatarId:h,publicDisplayOptIn:m});s(A.player,A.completedPackIds||[]),l()}catch(A){T(A instanceof Error?A.message:"Could not save player profile.")}finally{x(!1)}}return g.jsx("div",{className:"modal-backdrop",role:"dialog","aria-modal":"true","aria-labelledby":"profile-modal-title",children:g.jsxs("div",{className:"modal-card",children:[g.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8},children:[g.jsx("h2",{id:"profile-modal-title",style:{margin:0},children:i?"Pick Name & Character":"Edit Player Pass"}),!i&&g.jsx("button",{type:"button",className:"icon-btn",onClick:l,"aria-label":"Close profile dialog",children:g.jsx(fc,{size:18})})]}),g.jsx("p",{style:{color:"var(--text-muted)",fontSize:"0.9rem",marginTop:0},children:"Both a nickname and a funny character avatar are required to start playing. No roll number or email needed!"}),E&&g.jsx("div",{className:"error-box",children:E}),g.jsxs("form",{onSubmit:b,children:[g.jsxs("div",{className:"field",children:[g.jsx("label",{htmlFor:"guest-nickname",className:"field-label",children:"1. Your Nickname *"}),g.jsx("input",{id:"guest-nickname",className:"input",value:u,onChange:M=>d(M.target.value),placeholder:"e.g. CapybaraKing, LastBenchPro",maxLength:20,required:!0,autoFocus:!0})]}),g.jsxs("div",{className:"field",children:[g.jsx("span",{className:"field-label",children:"2. Pick Your Funny Avatar *"}),g.jsx("div",{className:"avatar-grid",children:o.map(M=>g.jsxs("button",{type:"button",className:`avatar-choice ${h===M.id?"active":""}`,onClick:()=>p(M.id),children:[g.jsx("span",{style:{fontSize:"1.65rem"},children:M.emoji}),g.jsx("span",{children:M.label})]},M.id))})]}),g.jsxs("label",{style:{display:"flex",alignItems:"flex-start",gap:10,padding:"10px 12px",borderRadius:12,background:"#f0fdfa",border:"2px solid #99f6e4",marginBottom:16,cursor:"pointer",fontSize:"0.86rem"},children:[g.jsx("input",{type:"checkbox",checked:m,onChange:M=>_(M.target.checked),style:{marginTop:3}}),g.jsxs("span",{children:[g.jsx("strong",{children:"Show my nickname on the scored leaderboard"}),g.jsx("br",{}),g.jsx("span",{style:{color:"var(--text-muted)"},children:"Unranked Vibe Check scores never show on the leaderboard."})]})]}),g.jsxs("div",{style:{display:"flex",gap:10,justifyContent:"flex-end"},children:[!i&&g.jsx("button",{type:"button",className:"btn btn-secondary",onClick:l,children:"Cancel"}),g.jsxs("button",{type:"submit",className:"btn btn-lime",disabled:!L,children:[g.jsx(d2,{size:18}),v?"Saving...":i?"Lock In & Play!":"Save Character"]})]})]})]})})}const LR=Array.from({length:10});function UR({attemptId:o,attemptToken:e,pack:i,soundEnabled:s,onComplete:l,onExit:u}){const[d,h]=we.useState(0),[p,m]=we.useState([]),[_,v]=we.useState(null),[x,E]=we.useState(0),[T,L]=we.useState(0),[b,M]=we.useState(0),[A,P]=we.useState(!1),[w,z]=we.useState(!1),[R,y]=we.useState(null),[C,B]=we.useState(i.durationSeconds??0),I=we.useRef(!1),V=we.useRef(p);V.current=p;const H=i.questions[d],k=d>=i.questions.length-1,j=Math.round((d+(_?1:0))/i.questions.length*100),Q=we.useCallback(async()=>{if(!I.current){I.current=!0,z(!0),y(null);try{const ne=await L2(o,{attemptToken:e,submittedAnswers:V.current});Bi(s,"finish"),l(ne.result,ne.completedPackIds||[])}catch(ne){I.current=!1,z(!1),y(ne instanceof Error?ne.message:"Could not finish quiz round.")}}},[o,e,l,s]);we.useEffect(()=>{if(!i.timed||!i.durationSeconds)return;const ne=window.setInterval(()=>{B(Z=>Z<=1?(window.clearInterval(ne),Q(),0):Z-1)},1e3);return()=>window.clearInterval(ne)},[i.timed,i.durationSeconds,Q]);const W=we.useCallback(async ne=>{if(!(!H||_||A||w)){P(!0),y(null);try{const Z=await D2(o,{attemptToken:e,questionId:H.id,optionId:ne});if(m(le=>[...le,{questionId:H.id,optionId:ne}]),v(Z),i.scored){if(Z.isCorrect){const le=100+(Z.speedBonus||0);E(be=>be+le),L(le),M(be=>be+1)}Bi(s,Z.isCorrect?"correct":"miss")}else Bi(s,"tap")}catch(Z){y(Z instanceof Error?Z.message:"Could not record answer.")}finally{P(!1)}}},[o,e,_,w,i.scored,H,s,A]),q=we.useCallback(()=>{!_||w||(k?Q():(h(ne=>ne+1),v(null)))},[_,Q,w,k]);return we.useEffect(()=>{function ne(Z){if(!H)return;const le=Z.key.toLowerCase();if(_)le==="enter"&&(Z.preventDefault(),q());else{const be={1:0,2:1,3:2,4:3,a:0,b:1,c:2,d:3};if(le in be){const Pe=H.options[be[le]];Pe&&(Z.preventDefault(),W(Pe.id))}}}return window.addEventListener("keydown",ne),()=>window.removeEventListener("keydown",ne)},[_,q,W,H]),H?g.jsxs("div",{className:"quiz-shell",children:[g.jsxs("div",{className:"quiz-top-hud",children:[g.jsx("button",{type:"button",className:"icon-btn",onClick:u,"aria-label":"Exit quiz",children:g.jsx(fc,{size:18})}),g.jsx("div",{className:"progress-track",role:"progressbar","aria-valuenow":j,"aria-valuemin":0,"aria-valuemax":100,children:g.jsx("div",{className:"progress-fill",style:{width:`${j}%`}})}),i.scored&&g.jsxs("span",{className:"live-score-pill",children:["⭐ ",x,b>0&&T>0&&g.jsxs("span",{className:"score-pop",children:["+",T,"!"]},b)]}),i.timed&&g.jsxs("span",{className:`timer-pill ${C<=10?"urgent":""}`,"aria-live":"polite",children:[g.jsx(Bb,{size:15}),C,"s"]})]}),g.jsxs("div",{className:"level-banner",children:[g.jsxs("div",{children:[g.jsx("span",{className:"tag-pill",style:{background:"#dcfce7",borderColor:"#86efac",color:"#166534",marginBottom:4},children:i.scored?"Scored • Speed Bonus On":"Chill Vibe Check"}),g.jsx("div",{className:"font-display",style:{fontSize:"1.2rem",fontWeight:700},children:i.title})]}),g.jsx("div",{className:"level-badge-tile",style:{background:`${i.accent}22`},children:i.icon})]}),R&&g.jsx("div",{className:"error-box",children:R}),g.jsxs("div",{className:"notebook-card",children:[g.jsx("div",{className:"binder-holes","aria-hidden":"true",children:LR.map((ne,Z)=>g.jsx("span",{className:"binder-dot"},Z))}),g.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6},children:[g.jsxs("span",{style:{fontSize:"0.78rem",fontWeight:800,color:"var(--purple)",letterSpacing:"0.05em",textTransform:"uppercase"},children:["QUESTION ",String(d+1).padStart(2,"0")," OF ",String(i.questions.length).padStart(2,"0")]}),g.jsx("span",{className:"tag-pill",children:H.tag})]}),g.jsx("h2",{style:{margin:"0 0 6px",fontSize:"clamp(1.22rem, 3.2vw, 1.5rem)",lineHeight:1.3},children:H.prompt}),g.jsx("div",{className:"option-list",children:H.options.map(ne=>{const Z=(_==null?void 0:_.selectedOptionId)===ne.id,le=!!(_&&i.scored&&_.correctOptionId===ne.id),be=!!(_&&i.scored&&Z&&_.isCorrect===!1);let Pe="option-btn";return le?Pe+=" correct":be?Pe+=" incorrect":Z&&(Pe+=" selected"),g.jsxs("button",{type:"button",className:Pe,disabled:!!_||A||w,onClick:()=>W(ne.id),children:[g.jsx("span",{children:ne.label}),le&&g.jsx(Ob,{size:20,color:"#059669"}),be&&g.jsx(zb,{size:20,color:"#dc2626"})]},ne.id)})}),_&&g.jsxs("div",{className:`feedback-banner ${i.scored?_.isCorrect?"is-correct":"is-miss":""}`,"aria-live":"polite",children:[g.jsx(P1,{size:18,style:{flexShrink:0}}),g.jsxs("span",{children:[_.feedback,i.scored&&_.isCorrect&&g.jsxs("strong",{children:[" ","(+100",_.speedBonus?` +${_.speedBonus} speed ⚡`:"",")"]})]})]})]},H.id),_&&g.jsx("div",{style:{marginTop:14},children:g.jsx("button",{type:"button",className:"btn btn-lime",style:{width:"100%",minHeight:52,fontSize:"1.05rem"},onClick:q,disabled:w,children:w?"Finishing...":k?"See Result":"Continue"})})]}):null}function Er(o,e,i,s,l,u){o.beginPath(),o.moveTo(e+u,i),o.arcTo(e+s,i,e+s,i+l,u),o.arcTo(e+s,i+l,e,i+l,u),o.arcTo(e,i+l,e,i,u),o.arcTo(e,i,e+s,i,u),o.closePath()}function OR(o,e,i,s,l,u){const d=e.split(" ");let h="",p=s;for(const m of d){const _=h?`${h} ${m}`:m;o.measureText(_).width>l&&h?(o.fillText(h,i,p),h=m,p+=u):h=_}h&&o.fillText(h,i,p)}function PR(o,e,i){const s=document.createElement("canvas");s.width=960,s.height=540;const l=s.getContext("2d");if(!l)return"";l.fillStyle="#f3f6fc",l.fillRect(0,0,960,540),l.fillStyle="#cbd5e1",Er(l,32,38,896,474,28),l.fill(),l.fillStyle="#ffffff",Er(l,32,30,896,474,28),l.fill(),l.strokeStyle="#cbd5e1",l.lineWidth=3,Er(l,32,30,896,474,28),l.stroke(),l.fillStyle="#1e293b";for(let u=0;u<12;u+=1)l.beginPath(),l.arc(82+u*72,62,6,0,Math.PI*2),l.fill();return l.fillStyle="#fef3c7",Er(l,64,92,390,38,12),l.fill(),l.fillStyle="#92400e",l.font="800 17px sans-serif",l.fillText("CAMPUS TRAILS '27 • CT BRAINROT ARCADE",82,117),l.fillStyle="#0d9488",l.font="700 22px sans-serif",l.fillText(`CATastrophe • ${o.packTitle}`,64,162),l.font="700 54px sans-serif",l.fillText(o.archetype.badge,64,232),l.fillStyle="#0f172a",l.font="800 38px sans-serif",l.fillText(o.archetype.title,140,226),l.fillStyle="#475569",l.font="600 22px sans-serif",OR(l,o.archetype.description,64,280,550,30),l.fillStyle="#f8fafc",Er(l,646,152,248,210,22),l.fill(),l.strokeStyle=o.archetype.accent||"#f97316",l.lineWidth=3,Er(l,646,152,248,210,22),l.stroke(),o.scored&&o.scoreBreakdown?(l.fillStyle="#64748b",l.font="800 16px sans-serif",l.fillText("VERIFIED SCORE",678,194),l.fillStyle="#d97706",l.font="800 54px sans-serif",l.fillText(String(o.scoreBreakdown.totalScore),678,258),l.fillStyle="#0d9488",l.font="700 20px sans-serif",l.fillText(`${o.correctCount??0}/${o.totalQuestions} spot-on`,678,302),o.leaderboardRank&&(l.fillStyle="#ea580c",l.font="800 18px sans-serif",l.fillText(`Rank #${o.leaderboardRank}`,678,336))):(l.fillStyle="#7c3aed",l.font="800 16px sans-serif",l.fillText("CHILL VIBE CHECK",678,198),l.fillStyle="#0f172a",l.font="800 32px sans-serif",l.fillText("100% Pure",678,256),l.fillText("Campus Aura",678,296),l.fillStyle="#64748b",l.font="600 16px sans-serif",l.fillText("Unranked warmup mode",678,336)),l.fillStyle="#f1f5f9",Er(l,64,404,830,68,16),l.fill(),l.font="600 30px sans-serif",l.fillText((e==null?void 0:e.emoji)||"🦫",86,448),l.fillStyle="#0f172a",l.font="800 24px sans-serif",l.fillText(i,138,446),l.fillStyle="#64748b",l.font="600 17px sans-serif",l.fillText("Unofficial Student Arcade • Scan & Play CATastrophe",440,445),s.toDataURL("image/png")}function zR({result:o,avatars:e,onReplay:i,onGoArena:s,onGoLeaderboard:l}){var T,L;const[u,d]=we.useState(!1),[h,p]=we.useState(!1),m=e.find(b=>{var M;return b.id===((M=o.player)==null?void 0:M.avatarId)})||e[0],_=(T=o.player)!=null&&T.publicDisplayOptIn?o.player.nickname:"Guest Explorer",v=o.scored&&o.scoreBreakdown?`${o.archetype.badge} I got "${o.archetype.title}" on CATastrophe (${o.packTitle}) with ${o.scoreBreakdown.totalScore} XP! Played as ${_} on CT Brainrot Arcade.`:`${o.archetype.badge} My Mepco Vibe Check is "${o.archetype.title}" on CATastrophe! Played as ${_} on CT Brainrot Arcade.`;async function x(){try{await navigator.clipboard.writeText(v),d(!0),window.setTimeout(()=>d(!1),2200)}catch{}}function E(){const b=PR(o,m,_);if(!b)return;const M=document.createElement("a");M.href=b,M.download=`ct-brainrot-${o.packId}.png`,M.click()}return g.jsx("div",{className:"quiz-shell",children:g.jsxs("div",{className:"card",children:[g.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:8,marginBottom:10},children:[g.jsxs("span",{className:"tag-pill",style:{background:"#f0fdfa",borderColor:"#5eead4",color:"#0f766e"},children:[g.jsx(Eb,{size:14})," Round Complete"]}),g.jsx("span",{className:o.scored?"tag-pill tag-pill-live":"tag-pill tag-pill-fun",children:o.scored?"Verified Server Score":"Unranked Warmup"}),o.leaderboardRank&&g.jsxs("span",{className:"tag-pill",style:{background:"#fef3c7",borderColor:"#fcd34d",color:"#92400e"},children:[g.jsx(Fo,{size:14})," Rank #",o.leaderboardRank]})]}),g.jsxs("div",{className:"share-card-preview",children:[g.jsx("div",{style:{fontSize:"0.75rem",fontWeight:800,color:"var(--teal)",letterSpacing:"0.05em"},children:"CAMPUS TRAILS '27 • RESULT CARD"}),g.jsxs("div",{style:{display:"flex",alignItems:"center",gap:14,marginTop:12,flexWrap:"wrap"},children:[g.jsx("div",{style:{width:66,height:66,borderRadius:18,background:"#ffffff",border:`3px solid ${o.archetype.accent}`,display:"grid",placeItems:"center",fontSize:"2.1rem"},children:o.archetype.badge}),g.jsxs("div",{style:{flex:1,minWidth:200},children:[g.jsx("div",{style:{fontSize:"0.84rem",color:"var(--text-muted)",fontWeight:700},children:o.packTitle}),g.jsx("h2",{style:{margin:"2px 0 4px",fontSize:"clamp(1.4rem, 4vw, 1.9rem)"},children:o.archetype.title}),g.jsx("p",{style:{margin:0,color:"var(--text-muted)",fontSize:"0.94rem"},children:o.archetype.description})]})]}),o.scored&&o.scoreBreakdown?g.jsxs("div",{className:"score-breakdown-grid",children:[g.jsxs("div",{className:"stat-tile",children:[g.jsx("div",{className:"stat-label",children:"Total XP"}),g.jsx("div",{className:"stat-val",style:{color:"#d97706"},children:o.scoreBreakdown.totalScore})]}),g.jsxs("div",{className:"stat-tile",children:[g.jsxs("div",{className:"stat-label",children:["Correct (",o.correctCount,"/",o.totalQuestions,")"]}),g.jsxs("div",{className:"stat-val",style:{color:"var(--teal)"},children:["+",o.scoreBreakdown.answerPoints]})]}),g.jsxs("div",{className:"stat-tile",children:[g.jsx("div",{className:"stat-label",children:"Completion"}),g.jsxs("div",{className:"stat-val",style:{color:"#16a34a"},children:["+",o.scoreBreakdown.completionPoints]})]}),g.jsxs("div",{className:"stat-tile",children:[g.jsx("div",{className:"stat-label",children:"Speed Bonus"}),g.jsxs("div",{className:"stat-val",style:{color:"var(--orange)"},children:["+",o.scoreBreakdown.speedBonus]})]})]}):g.jsxs("div",{style:{marginTop:14,padding:"11px 13px",borderRadius:12,background:"#f3e8ff",border:"2px solid #d8b4fe",color:"#581c87",fontSize:"0.88rem",fontWeight:600},children:[g.jsx("strong",{children:"Just for laughs:"})," Vibe Check keeps things chill and unranked — try Mepco Lore or 60s Brainrot for leaderboard XP!"]}),g.jsxs("div",{style:{marginTop:14,paddingTop:12,borderTop:"2px dashed #cbd5e1",display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:10,fontSize:"0.88rem"},children:[g.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,fontWeight:800},children:[g.jsx("span",{style:{fontSize:"1.3rem"},children:(m==null?void 0:m.emoji)||"🦫"}),g.jsx("span",{children:_})]}),g.jsx("span",{style:{color:"var(--text-muted)",fontSize:"0.8rem",fontWeight:600},children:(L=o.player)!=null&&L.publicDisplayOptIn?"Shown on leaderboard (opt-in)":"Privacy mode: hidden"})]})]}),g.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:10,marginBottom:14},children:[g.jsxs("button",{type:"button",className:"btn btn-lime",onClick:E,children:[g.jsx(kb,{size:18}),"Download Card"]}),g.jsxs("button",{type:"button",className:"btn btn-secondary",onClick:x,children:[u?g.jsx(L1,{size:18}):g.jsx(Hb,{size:18}),u?"Copied!":"Copy Text"]}),g.jsxs("button",{type:"button",className:"btn btn-orange",onClick:()=>i(o.packId),children:[g.jsx(Bo,{size:18}),"Play Again"]}),o.scored&&g.jsxs("button",{type:"button",className:"btn btn-purple",onClick:l,children:[g.jsx(Fo,{size:18}),"Leaderboard"]}),g.jsx("button",{type:"button",className:"btn btn-secondary",onClick:s,children:"All Packs"})]}),g.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>p(b=>!b),children:[h?g.jsx(Lb,{size:16}):g.jsx(Nb,{size:16}),h?"Hide Breakdown":`Review ${o.questionReviews.length} Questions`]}),h&&g.jsx("div",{style:{display:"grid",gap:8,marginTop:12},children:o.questionReviews.map((b,M)=>g.jsxs("div",{style:{padding:"10px 13px",borderRadius:12,background:"#f8fafc",border:"2px solid var(--border-card)",fontSize:"0.9rem"},children:[g.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:3},children:[g.jsxs("strong",{children:["Question #",M+1]}),o.scored&&g.jsx("span",{style:{fontWeight:800,color:b.isCorrect?"#16a34a":"#dc2626"},children:b.isCorrect?`✓ Spot on (+100${b.speedBonus?` +${b.speedBonus}⚡`:""})`:"✗ Missed (0)"})]}),g.jsx("div",{style:{color:"var(--text-muted)",fontWeight:600},children:b.feedback})]},b.questionId))})]})})}const R1=["Canteen & Store Chronicles","Operation: Weekend Escape","Office Quest — Forms & OD","Fest & Event Mode","Hostel Chronicles","CAT & Study-Holiday Survival","Last Wednesday Feast"];function IR({defaultNickname:o}){const[e,i]=we.useState(R1[0]),[s,l]=we.useState(""),[u,d]=we.useState(""),[h,p]=we.useState(""),[m,_]=we.useState(""),[v,x]=we.useState(""),[E,T]=we.useState(o||""),[L,b]=we.useState(!1),[M,A]=we.useState(null),[P,w]=we.useState(null);async function z(R){R.preventDefault(),w(null),A(null),b(!0);try{const y=[u,h,m,v].map(B=>B.trim()).filter(Boolean),C=await z1({category:e,prompt:s,options:y,suggestedByNickname:E.trim()||void 0});A(C.message),l(""),d(""),p(""),_(""),x("")}catch(y){w(y instanceof Error?y.message:"Could not submit question idea.")}finally{b(!1)}}return g.jsxs("div",{className:"card",style:{maxWidth:700,margin:"0 auto"},children:[g.jsx("h2",{style:{marginTop:0},children:"Suggest a Campus Question"}),g.jsxs("div",{style:{display:"flex",alignItems:"flex-start",gap:10,padding:"12px 14px",borderRadius:14,background:"#f3e8ff",border:"2px solid #d8b4fe",color:"#4c1d95",marginBottom:16,fontSize:"0.88rem"},children:[g.jsx(O1,{size:18,style:{marginTop:2,flexShrink:0,color:"#7c3aed"}}),g.jsxs("div",{children:[g.jsx("strong",{children:"Moderated Queue:"})," Submissions stay private until reviewed by Campus Trails student editors. Keep jokes focused on shared situations — never name real staff or students, and never include roll numbers or private details."]})]}),M&&g.jsx("div",{className:"success-box",children:M}),P&&g.jsx("div",{className:"error-box",children:P}),g.jsxs("form",{onSubmit:z,children:[g.jsxs("div",{className:"field",children:[g.jsx("label",{htmlFor:"sub-cat",className:"field-label",children:"Campus World / Category"}),g.jsx("select",{id:"sub-cat",className:"select",value:e,onChange:R=>i(R.target.value),children:R1.map(R=>g.jsx("option",{value:R,children:R},R))})]}),g.jsxs("div",{className:"field",children:[g.jsx("label",{htmlFor:"sub-prompt",className:"field-label",children:"Question Prompt (10–260 chars)"}),g.jsx("textarea",{id:"sub-prompt",className:"textarea",rows:3,value:s,onChange:R=>l(R.target.value),placeholder:"e.g. You spot the last ₹15 bun cake in the store rack. What is your move?",maxLength:260,required:!0})]}),g.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(220px, 1fr))",gap:10},children:[g.jsxs("div",{className:"field",children:[g.jsx("label",{htmlFor:"sub-a",className:"field-label",children:"Option A (optional)"}),g.jsx("input",{id:"sub-a",className:"input",value:u,onChange:R=>d(R.target.value),maxLength:100})]}),g.jsxs("div",{className:"field",children:[g.jsx("label",{htmlFor:"sub-b",className:"field-label",children:"Option B (optional)"}),g.jsx("input",{id:"sub-b",className:"input",value:h,onChange:R=>p(R.target.value),maxLength:100})]}),g.jsxs("div",{className:"field",children:[g.jsx("label",{htmlFor:"sub-c",className:"field-label",children:"Option C (optional)"}),g.jsx("input",{id:"sub-c",className:"input",value:m,onChange:R=>_(R.target.value),maxLength:100})]}),g.jsxs("div",{className:"field",children:[g.jsx("label",{htmlFor:"sub-d",className:"field-label",children:"Option D (optional)"}),g.jsx("input",{id:"sub-d",className:"input",value:v,onChange:R=>x(R.target.value),maxLength:100})]})]}),g.jsxs("div",{className:"field",children:[g.jsx("label",{htmlFor:"sub-nick",className:"field-label",children:"Credit Nickname (optional, never required)"}),g.jsx("input",{id:"sub-nick",className:"input",value:E,onChange:R=>T(R.target.value),placeholder:"Anonymous Student",maxLength:20})]}),g.jsxs("button",{type:"submit",className:"btn btn-primary",disabled:L,children:[g.jsx(jp,{size:18}),L?"Submitting...":"Send to Review Queue"]})]})]})}const N1="ct_brainrot_guest_player_v2";function BR(){const[o,e]=we.useState(!0),[i,s]=we.useState("hub"),[l,u]=we.useState([]),[d,h]=we.useState([]),[p,m]=we.useState(""),[_,v]=we.useState([]),[x,E]=we.useState(()=>{try{const ee=localStorage.getItem(N1);if(!ee)return null;const ae=JSON.parse(ee);return ae!=null&&ae.nickname&&(ae!=null&&ae.avatarId)?ae:null}catch{return null}}),[T,L]=we.useState(!1),[b,M]=we.useState(!1),[A,P]=we.useState(!1),[w,z]=we.useState(null),[R,y]=we.useState(!1),[C,B]=we.useState(!1),[I,V]=we.useState(!1),[H,k]=we.useState(null),[j,Q]=we.useState(null),[W,q]=we.useState(null),[ne,Z]=we.useState(null),le=we.useCallback(async()=>{try{const ee=await Xp("weekly","all");v(ee.entries.slice(0,3))}catch{}},[]),be=we.useCallback(async()=>{try{const ee=await A_();u(ee.packs)}catch{}},[]);we.useEffect(()=>{async function ee(){try{const[ae,Le,Qe]=await Promise.all([C2(),A_(),Xp("weekly","all")]);h(ae.avatars),m(ae.disclaimer),u(Le.packs),v(Qe.entries.slice(0,3))}catch(ae){Z(ae instanceof Error?ae.message:"Failed to load arcade data.")}}ee()},[]);const Pe=!!(x!=null&&x.id&&x.nickname&&d.length>0&&d.some(ee=>ee.id===x.avatarId));function lt(ee){E(ee);try{localStorage.setItem(N1,JSON.stringify(ee))}catch{}if(w){const ae=w;z(null),O(ae,ee.id)}else R&&(y(!1),s("campusrun"),window.scrollTo({top:0,behavior:"smooth"}))}async function O(ee,ae){Z(null),q(ee);try{Bi(T,"tap");const Le=await N2({playerId:ae,packId:ee});k({attemptId:Le.attemptId,attemptToken:Le.attemptToken,pack:Le.pack}),Q(null),s("play"),window.scrollTo({top:0,behavior:"smooth"})}catch(Le){Z(Le instanceof Error?Le.message:"Could not launch quiz pack.")}finally{q(null)}}function ie(ee){if(!Pe||!x){z(ee),y(!1),P(!0),M(!0);return}O(ee,x.id)}function Ae(){if(!Pe||!x){y(!0),z(null),P(!0),M(!0);return}Te("campusrun")}async function Ne(ee){Q(ee),k(null),s("result"),window.scrollTo({top:0,behavior:"smooth"}),await le()}function Te(ee){Bi(T,"tap"),Z(null),s(ee),window.scrollTo({top:0,behavior:"smooth"})}const ke=d.find(ee=>ee.id===(x==null?void 0:x.avatarId));return o?g.jsx(NR,{onEnter:()=>{e(!1),window.scrollTo({top:0})}}):g.jsxs("div",{className:"app-shell",children:[g.jsx("header",{className:"topbar",children:g.jsxs("div",{className:"container topbar-inner",children:[g.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[g.jsx("button",{type:"button",className:"brand-logo",onClick:()=>V(!0),"aria-label":"Arcade Icon",style:{cursor:"pointer"},children:"🕹️"}),g.jsx("button",{type:"button",className:"brand-btn",onClick:()=>Te("hub"),children:g.jsxs("span",{children:[g.jsx("div",{className:"brand-title",children:"CT Brainrot Arcade"}),g.jsx("div",{className:"brand-sub",children:"Campus Trails '27"})]})})]}),g.jsxs("nav",{className:"nav-links","aria-label":"Primary Navigation",children:[g.jsxs("button",{type:"button",className:`nav-pill ${i==="hub"?"active":""}`,onClick:()=>Te("hub"),children:[g.jsx(T_,{size:15})," Home"]}),g.jsxs("button",{type:"button",className:`nav-pill ${i==="arena"||i==="play"||i==="result"?"active":""}`,onClick:()=>Te("arena"),children:[g.jsx(E_,{size:15})," Quizzes"]}),g.jsxs("button",{type:"button",className:`nav-pill ${i==="campusrun"?"active":""}`,onClick:Ae,children:[g.jsx(cp,{size:15})," Campus Run"]}),g.jsxs("button",{type:"button",className:`nav-pill ${i==="leaderboard"?"active":""}`,onClick:()=>Te("leaderboard"),children:[g.jsx(Fo,{size:15})," Ranks"]}),g.jsxs("button",{type:"button",className:`nav-pill ${i==="submit"?"active":""}`,onClick:()=>Te("submit"),children:[g.jsx(Vp,{size:15})," Suggest"]})]}),g.jsxs("div",{className:"topbar-actions",children:[g.jsx("button",{type:"button",className:"icon-btn",onClick:()=>L(ee=>!ee),"aria-label":T?"Mute arcade sounds":"Enable arcade sounds",title:T?"Sound On":"Sound Muted",children:T?g.jsx(S2,{size:17,color:"#0d9488"}):g.jsx(M2,{size:17})}),g.jsxs("button",{type:"button",className:"profile-chip",onClick:()=>{P(!1),z(null),M(!0)},title:"Set name & character avatar",children:[g.jsx("span",{children:(ke==null?void 0:ke.emoji)||"🎭"}),g.jsx("span",{className:"profile-chip-name",children:Pe?x==null?void 0:x.nickname:"Pick Avatar"})]})]})]})}),g.jsx("main",{className:"main-content",children:g.jsxs("div",{className:"container",children:[ne&&g.jsx("div",{className:"error-box",children:ne}),i==="hub"&&g.jsxs(g.Fragment,{children:[g.jsxs("section",{className:"hero-card",children:[g.jsxs("div",{className:"hero-badge",children:[g.jsx(P1,{size:13})," Campus Trails '27 Sidequest"]}),g.jsx("h1",{className:"hero-title",children:"Mepco Life, Mini-Game Style."}),g.jsx("p",{className:"hero-sub",children:"Pick your funny character, play shuffled campus quizzes, and earn speed bonus XP!"}),g.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:10},children:[g.jsxs("button",{type:"button",className:"btn btn-lime",onClick:()=>Te("arena"),children:[g.jsx(Io,{size:18}),"Play CATastrophe"]}),g.jsxs("button",{type:"button",className:"btn btn-secondary",onClick:()=>{P(!1),z(null),M(!0)},children:[g.jsx(x2,{size:17}),Pe?`${(ke==null?void 0:ke.emoji)||""} ${x==null?void 0:x.nickname}`:"Pick Name & Avatar"]})]})]}),g.jsxs("section",{className:"tile-strip","aria-label":"Quick Modes",children:[l.map(ee=>g.jsxs("button",{type:"button",className:"mode-tile",onClick:()=>ie(ee.id),disabled:W!==null,children:[g.jsx("span",{className:"mode-tile-icon",style:{background:`${ee.accent}22`},children:ee.icon}),g.jsx("span",{children:ee.title})]},ee.id)),g.jsxs("button",{type:"button",className:"mode-tile",onClick:Ae,children:[g.jsx("span",{className:"mode-tile-icon",style:{background:"#ffedd5"},children:"🚗"}),g.jsx("span",{children:"Campus Run 3D"})]})]}),g.jsxs("section",{className:"game-grid","aria-label":"Arcade Games",children:[g.jsxs("div",{className:"card game-card game-card-cat",children:[g.jsxs("div",{children:[g.jsx("span",{className:"tag-pill tag-pill-live",style:{marginBottom:8},children:"● Live Now"}),g.jsx("h2",{style:{margin:"0 0 6px",fontSize:"1.45rem"},children:"📝 CATastrophe"}),g.jsxs("p",{style:{margin:0,color:"var(--text-muted)",fontSize:"0.94rem"},children:["3 unique quiz packs: ",g.jsx("strong",{children:"Mepco Vibe Check"}),", ",g.jsx("strong",{children:"Mepco Lore"}),", and ",g.jsx("strong",{children:"60-Second Brainrot"}),"."]})]}),g.jsx("button",{type:"button",className:"btn btn-primary",onClick:()=>Te("arena"),children:"Choose Quiz Pack"})]}),g.jsxs("div",{className:"card game-card game-card-run",children:[g.jsxs("div",{children:[g.jsx("span",{className:"tag-pill tag-pill-live",style:{marginBottom:8},children:"● Live 3D Game"}),g.jsxs("h2",{style:{margin:"0 0 6px",fontSize:"1.45rem"},children:[g.jsx(cp,{size:20,style:{verticalAlign:"text-bottom",marginRight:6}}),"Campus Run 3D"]}),g.jsx("p",{style:{margin:0,color:"var(--text-muted)",fontSize:"0.92rem"},children:"Drive across the 3D Mepco campus map! Free roam landmarks or beat the 6-checkpoint time trial."})]}),g.jsxs("button",{type:"button",className:"btn btn-orange",onClick:Ae,children:[g.jsx(Io,{size:17}),"Drive Campus Run 3D"]})]})]}),g.jsxs("section",{className:"card",children:[g.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,marginBottom:12},children:[g.jsxs("h2",{style:{margin:0,fontSize:"1.2rem",display:"flex",alignItems:"center",gap:8},children:[g.jsx(Fo,{size:20,color:"#d97706"}),"Weekly Top 3"]}),g.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>Te("leaderboard"),children:"Full Podium"})]}),_.length===0?g.jsx("p",{style:{color:"var(--text-muted)",margin:0,fontSize:"0.92rem"},children:"No scores yet this week — play Mepco Lore or 60-Second Brainrot to take #1!"}):g.jsx("div",{className:"lb-list",children:_.map(ee=>{const ae=d.find(Le=>Le.id===ee.avatarId);return g.jsxs("div",{className:`lb-row ${ee.rank===1?"rank-1":""}`,children:[g.jsxs("div",{className:"lb-left",children:[g.jsxs("span",{className:"rank-badge",children:["#",ee.rank]}),g.jsx("span",{style:{fontSize:"1.35rem"},children:(ae==null?void 0:ae.emoji)||"🦫"}),g.jsxs("div",{children:[g.jsx("div",{style:{fontWeight:800},children:ee.nickname}),g.jsx("div",{style:{fontSize:"0.78rem",color:"var(--text-muted)"},children:ee.packTitle})]})]}),g.jsxs("span",{className:"tag-pill",style:{background:"#fef3c7",borderColor:"#fcd34d",color:"#92400e"},children:[ee.score," XP"]})]},ee.entryId)})})]})]}),i==="arena"&&g.jsxs("section",{children:[g.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10,marginBottom:16},children:[g.jsxs("div",{children:[g.jsx("h1",{style:{margin:"0 0 4px",fontSize:"clamp(1.5rem, 4vw, 2rem)"},children:"Pick a Quiz Pack"}),g.jsx("p",{style:{margin:0,color:"var(--text-muted)",fontSize:"0.94rem"},children:"Questions shuffle every run — pick your character and jump in!"})]}),g.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>{P(!1),z(null),M(!0)},children:[(ke==null?void 0:ke.emoji)||"🎭"," ",Pe?x==null?void 0:x.nickname:"Pick Name & Avatar"]})]}),g.jsx("div",{className:"pack-grid",children:l.map(ee=>g.jsxs("article",{className:"card pack-card",onClick:()=>{W===null&&ie(ee.id)},children:[g.jsxs("div",{children:[g.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:12},children:[g.jsx("div",{className:"pack-icon",style:{background:`${ee.accent}20`},children:ee.icon}),g.jsx("span",{className:ee.scored?"tag-pill tag-pill-live":"tag-pill tag-pill-fun",children:ee.scored?"Scored":"Warmup"})]}),g.jsx("h2",{style:{margin:"0 0 4px",fontSize:"1.25rem"},children:ee.title}),g.jsx("div",{style:{color:"var(--teal)",fontWeight:700,fontSize:"0.84rem",marginBottom:8},children:ee.subtitle}),g.jsx("p",{style:{color:"var(--text-muted)",fontSize:"0.9rem",margin:0},children:ee.description})]}),g.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,marginTop:8},children:[g.jsxs("span",{className:"tag-pill",children:[ee.questionCount," Qs • ",ee.estimatedTime]}),g.jsxs("button",{type:"button",className:"btn btn-lime btn-sm",onClick:ae=>{ae.stopPropagation(),ie(ee.id)},disabled:W!==null,children:[g.jsx(Io,{size:15}),W===ee.id?"Loading...":"Play"]})]})]},ee.id))})]}),i==="play"&&H&&g.jsx(UR,{attemptId:H.attemptId,attemptToken:H.attemptToken,pack:H.pack,soundEnabled:T,onComplete:ee=>void Ne(ee),onExit:()=>Te("arena")}),i==="result"&&j&&g.jsx(zR,{result:j,avatars:d,onReplay:ee=>ie(ee),onGoArena:()=>Te("arena"),onGoLeaderboard:()=>Te("leaderboard")}),i==="campusrun"&&x&&g.jsx(wR,{player:x,avatars:d,soundEnabled:T,onExit:()=>Te("hub")}),i==="leaderboard"&&g.jsx(RR,{packs:l,avatars:d,currentPlayerId:x==null?void 0:x.id}),i==="submit"&&g.jsx(IR,{defaultNickname:x==null?void 0:x.nickname})]})}),g.jsx("footer",{className:"footer",children:g.jsxs("div",{className:"container",style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12},children:[g.jsx("div",{style:{maxWidth:640},children:p||"CT Brainrot Arcade is an unofficial Campus Trails student entertainment mini-arcade. All scenarios are light-hearted & fictionalised."}),g.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>B(!0),children:[g.jsx(t2,{size:15}),"Feedback / Add Q"]})]})}),g.jsxs("nav",{className:"mobile-nav","aria-label":"Mobile Navigation",children:[g.jsxs("button",{type:"button",className:`mobile-nav-btn ${i==="hub"?"active":""}`,onClick:()=>Te("hub"),children:[g.jsx(T_,{size:18}),g.jsx("span",{children:"Home"})]}),g.jsxs("button",{type:"button",className:`mobile-nav-btn ${i==="arena"||i==="play"||i==="result"?"active":""}`,onClick:()=>Te("arena"),children:[g.jsx(E_,{size:18}),g.jsx("span",{children:"Quizzes"})]}),g.jsxs("button",{type:"button",className:`mobile-nav-btn ${i==="campusrun"?"active":""}`,onClick:Ae,children:[g.jsx(cp,{size:18}),g.jsx("span",{children:"3D Run"})]}),g.jsxs("button",{type:"button",className:`mobile-nav-btn ${i==="leaderboard"?"active":""}`,onClick:()=>Te("leaderboard"),children:[g.jsx(Fo,{size:18}),g.jsx("span",{children:"Ranks"})]}),g.jsxs("button",{type:"button",className:`mobile-nav-btn ${i==="submit"?"active":""}`,onClick:()=>Te("submit"),children:[g.jsx(Vp,{size:18}),g.jsx("span",{children:"Suggest"})]})]}),b&&g.jsx(DR,{avatars:d,player:Pe?x:null,required:A,onSave:lt,onClose:()=>{M(!1),P(!1),z(null),y(!1)}}),C&&g.jsx(CR,{defaultNickname:x==null?void 0:x.nickname,onClose:()=>B(!1)}),I&&g.jsx(j2,{packs:l,onLeaderboardReset:()=>void le(),onPacksUpdated:()=>void be(),onClose:()=>V(!1)})]})}gb.createRoot(document.getElementById("root")).render(g.jsx(we.StrictMode,{children:g.jsx(BR,{})}));
