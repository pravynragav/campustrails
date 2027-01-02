(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const d of c.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();var Kh={exports:{}},Il={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ax;function Xy(){if(ax)return Il;ax=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(s,l,c){var d=null;if(c!==void 0&&(d=""+c),l.key!==void 0&&(d=""+l.key),"key"in l){c={};for(var h in l)h!=="key"&&(c[h]=l[h])}else c=l;return l=c.ref,{$$typeof:o,type:s,key:d,ref:l!==void 0?l:null,props:c}}return Il.Fragment=t,Il.jsx=i,Il.jsxs=i,Il}var sx;function Wy(){return sx||(sx=1,Kh.exports=Xy()),Kh.exports}var Z=Wy(),Qh={exports:{}},xe={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var rx;function Yy(){if(rx)return xe;rx=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),S=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),_=Symbol.for("react.view_transition"),b=Symbol.iterator;function E(O){return O===null||typeof O!="object"?null:(O=b&&O[b]||O["@@iterator"],typeof O=="function"?O:null)}var L={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,M={};function w(O,at,St){this.props=O,this.context=at,this.refs=M,this.updater=St||L}w.prototype.isReactComponent={},w.prototype.setState=function(O,at){if(typeof O!="object"&&typeof O!="function"&&O!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,O,at,"setState")},w.prototype.forceUpdate=function(O){this.updater.enqueueForceUpdate(this,O,"forceUpdate")};function P(){}P.prototype=w.prototype;function C(O,at,St){this.props=O,this.context=at,this.refs=M,this.updater=St||L}var B=C.prototype=new P;B.constructor=C,y(B,w.prototype),B.isPureReactComponent=!0;var U=Array.isArray;function x(){}var T={H:null,A:null,T:null,S:null},H=Object.prototype.hasOwnProperty;function I(O,at,St){var Dt=St.ref;return{$$typeof:o,type:O,key:at,ref:Dt!==void 0?Dt:null,props:St}}function G(O,at){return I(O.type,at,O.props)}function W(O){return typeof O=="object"&&O!==null&&O.$$typeof===o}function st(O){var at={"=":"=0",":":"=2"};return"$"+O.replace(/[=:]/g,function(St){return at[St]})}var z=/\/+/g;function q(O,at){return typeof O=="object"&&O!==null&&O.key!=null?st(""+O.key):at.toString(36)}function k(O){switch(O.status){case"fulfilled":return O.value;case"rejected":throw O.reason;default:switch(typeof O.status=="string"?O.then(x,x):(O.status="pending",O.then(function(at){O.status==="pending"&&(O.status="fulfilled",O.value=at)},function(at){O.status==="pending"&&(O.status="rejected",O.reason=at)})),O.status){case"fulfilled":return O.value;case"rejected":throw O.reason}}throw O}function X(O,at,St,Dt,At){var kt=typeof O;(kt==="undefined"||kt==="boolean")&&(O=null);var oe=!1;if(O===null)oe=!0;else switch(kt){case"bigint":case"string":case"number":oe=!0;break;case"object":switch(O.$$typeof){case o:case t:oe=!0;break;case S:return oe=O._init,X(oe(O._payload),at,St,Dt,At)}}if(oe)return At=At(O),oe=Dt===""?"."+q(O,0):Dt,U(At)?(St="",oe!=null&&(St=oe.replace(z,"$&/")+"/"),X(At,at,St,"",function(Me){return Me})):At!=null&&(W(At)&&(At=G(At,St+(At.key==null||O&&O.key===At.key?"":(""+At.key).replace(z,"$&/")+"/")+oe)),at.push(At)),1;oe=0;var Ct=Dt===""?".":Dt+":";if(U(O))for(var Xt=0;Xt<O.length;Xt++)Dt=O[Xt],kt=Ct+q(Dt,Xt),oe+=X(Dt,at,St,kt,At);else if(Xt=E(O),typeof Xt=="function")for(O=Xt.call(O),Xt=0;!(Dt=O.next()).done;)Dt=Dt.value,kt=Ct+q(Dt,Xt++),oe+=X(Dt,at,St,kt,At);else if(kt==="object"){if(typeof O.then=="function")return X(k(O),at,St,Dt,At);throw at=String(O),Error("Objects are not valid as a React child (found: "+(at==="[object Object]"?"object with keys {"+Object.keys(O).join(", ")+"}":at)+"). If you meant to render a collection of children, use an array instead.")}return oe}function rt(O,at,St){if(O==null)return O;var Dt=[],At=0;return X(O,Dt,"","",function(kt){return at.call(St,kt,At++)}),Dt}function tt(O){if(O._status===-1){var at=O._result,St=at();St.then(function(Dt){(O._status===0||O._status===-1)&&(O._status=1,O._result=Dt,St.status===void 0&&(St.status="fulfilled",St.value=Dt))},function(Dt){(O._status===0||O._status===-1)&&(O._status=2,O._result=Dt,St.status===void 0&&(St.status="rejected",St.reason=Dt))}),O._status===-1&&(O._status=0,O._result=St)}if(O._status===1)return O._result.default;throw O._result}var pt=typeof reportError=="function"?reportError:function(O){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var at=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof O=="object"&&O!==null&&typeof O.message=="string"?String(O.message):String(O),error:O});if(!window.dispatchEvent(at))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",O);return}console.error(O)};function bt(O){var at=T.T,St={};St.types=at!==null?at.types:null,T.T=St;try{var Dt=O(),At=T.S;At!==null&&At(St,Dt),typeof Dt=="object"&&Dt!==null&&typeof Dt.then=="function"&&Dt.then(x,pt)}catch(kt){pt(kt)}finally{at!==null&&St.types!==null&&(at.types=St.types),T.T=at}}function Ft(O){var at=T.T;if(at!==null){var St=at.types;St===null?at.types=[O]:St.indexOf(O)===-1&&St.push(O)}else bt(Ft.bind(null,O))}var re={map:rt,forEach:function(O,at,St){rt(O,function(){at.apply(this,arguments)},St)},count:function(O){var at=0;return rt(O,function(){at++}),at},toArray:function(O){return rt(O,function(at){return at})||[]},only:function(O){if(!W(O))throw Error("React.Children.only expected to receive a single React element child.");return O}};return xe.Activity=g,xe.Children=re,xe.Component=w,xe.Fragment=i,xe.Profiler=l,xe.PureComponent=C,xe.StrictMode=s,xe.Suspense=p,xe.ViewTransition=_,xe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=T,xe.__COMPILER_RUNTIME={__proto__:null,c:function(O){return T.H.useMemoCache(O)}},xe.addTransitionType=Ft,xe.cache=function(O){return function(){return O.apply(null,arguments)}},xe.cacheSignal=function(){return null},xe.cloneElement=function(O,at,St){if(O==null)throw Error("The argument must be a React element, but you passed "+O+".");var Dt=y({},O.props),At=O.key;if(at!=null)for(kt in at.key!==void 0&&(At=""+at.key),at)!H.call(at,kt)||kt==="key"||kt==="__self"||kt==="__source"||kt==="ref"&&at.ref===void 0||(Dt[kt]=at[kt]);var kt=arguments.length-2;if(kt===1)Dt.children=St;else if(1<kt){for(var oe=Array(kt),Ct=0;Ct<kt;Ct++)oe[Ct]=arguments[Ct+2];Dt.children=oe}return I(O.type,At,Dt)},xe.createContext=function(O){return O={$$typeof:d,_currentValue:O,_currentValue2:O,_threadCount:0,Provider:null,Consumer:null},O.Provider=O,O.Consumer={$$typeof:c,_context:O},O},xe.createElement=function(O,at,St){var Dt,At={},kt=null;if(at!=null)for(Dt in at.key!==void 0&&(kt=""+at.key),at)H.call(at,Dt)&&Dt!=="key"&&Dt!=="__self"&&Dt!=="__source"&&(At[Dt]=at[Dt]);var oe=arguments.length-2;if(oe===1)At.children=St;else if(1<oe){for(var Ct=Array(oe),Xt=0;Xt<oe;Xt++)Ct[Xt]=arguments[Xt+2];At.children=Ct}if(O&&O.defaultProps)for(Dt in oe=O.defaultProps,oe)At[Dt]===void 0&&(At[Dt]=oe[Dt]);return I(O,kt,At)},xe.createRef=function(){return{current:null}},xe.forwardRef=function(O){return{$$typeof:h,render:O}},xe.isValidElement=W,xe.lazy=function(O){return{$$typeof:S,_payload:{_status:-1,_result:O},_init:tt}},xe.memo=function(O,at){return{$$typeof:m,type:O,compare:at===void 0?null:at}},xe.startTransition=bt,xe.unstable_useCacheRefresh=function(){return T.H.useCacheRefresh()},xe.use=function(O){return T.H.use(O)},xe.useActionState=function(O,at,St){return T.H.useActionState(O,at,St)},xe.useCallback=function(O,at){return T.H.useCallback(O,at)},xe.useContext=function(O){return T.H.useContext(O)},xe.useDebugValue=function(){},xe.useDeferredValue=function(O,at){return T.H.useDeferredValue(O,at)},xe.useEffect=function(O,at){return T.H.useEffect(O,at)},xe.useEffectEvent=function(O){return T.H.useEffectEvent(O)},xe.useId=function(){return T.H.useId()},xe.useImperativeHandle=function(O,at,St){return T.H.useImperativeHandle(O,at,St)},xe.useInsertionEffect=function(O,at){return T.H.useInsertionEffect(O,at)},xe.useLayoutEffect=function(O,at){return T.H.useLayoutEffect(O,at)},xe.useMemo=function(O,at){return T.H.useMemo(O,at)},xe.useOptimistic=function(O,at){return T.H.useOptimistic(O,at)},xe.useReducer=function(O,at,St){return T.H.useReducer(O,at,St)},xe.useRef=function(O){return T.H.useRef(O)},xe.useState=function(O){return T.H.useState(O)},xe.useSyncExternalStore=function(O,at,St){return T.H.useSyncExternalStore(O,at,St)},xe.useTransition=function(){return T.H.useTransition()},xe.version="19.3.1",xe}var ox;function Em(){return ox||(ox=1,Qh.exports=Yy()),Qh.exports}var he=Em(),Jh={exports:{}},Bl={},$h={exports:{}},tp={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var lx;function qy(){return lx||(lx=1,(function(o){function t(k,X){var rt=k.length;k.push(X);t:for(;0<rt;){var tt=rt-1>>>1,pt=k[tt];if(0<l(pt,X))k[tt]=X,k[rt]=pt,rt=tt;else break t}}function i(k){return k.length===0?null:k[0]}function s(k){if(k.length===0)return null;var X=k[0],rt=k.pop();if(rt!==X){k[0]=rt;t:for(var tt=0,pt=k.length,bt=pt>>>1;tt<bt;){var Ft=2*(tt+1)-1,re=k[Ft],O=Ft+1,at=k[O];if(0>l(re,rt))O<pt&&0>l(at,re)?(k[tt]=at,k[O]=rt,tt=O):(k[tt]=re,k[Ft]=rt,tt=Ft);else if(O<pt&&0>l(at,rt))k[tt]=at,k[O]=rt,tt=O;else break t}}return X}function l(k,X){var rt=k.sortIndex-X.sortIndex;return rt!==0?rt:k.id-X.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var p=[],m=[],S=1,g=null,_=3,b=!1,E=!1,L=!1,y=!1,M=typeof setTimeout=="function"?setTimeout:null,w=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;function C(k){for(var X=i(m);X!==null;){if(X.callback===null)s(m);else if(X.startTime<=k)s(m),X.sortIndex=X.expirationTime,t(p,X);else break;X=i(m)}}function B(k){if(L=!1,C(k),!E)if(i(p)!==null)E=!0,U||(U=!0,W());else{var X=i(m);X!==null&&q(B,X.startTime-k)}}var U=!1,x=-1,T=5,H=-1;function I(){return y?!0:!(o.unstable_now()-H<T)}function G(){if(y=!1,U){var k=o.unstable_now();H=k;var X=!0;try{t:{E=!1,L&&(L=!1,w(x),x=-1),b=!0;var rt=_;try{e:{for(C(k),g=i(p);g!==null&&!(g.expirationTime>k&&I());){var tt=g.callback;if(typeof tt=="function"){g.callback=null,_=g.priorityLevel;var pt=tt(g.expirationTime<=k);if(k=o.unstable_now(),typeof pt=="function"){g.callback=pt,C(k),X=!0;break e}g===i(p)&&s(p),C(k)}else s(p);g=i(p)}if(g!==null)X=!0;else{var bt=i(m);bt!==null&&q(B,bt.startTime-k),X=!1}}break t}finally{g=null,_=rt,b=!1}X=void 0}}finally{X?W():U=!1}}}var W;if(typeof P=="function")W=function(){P(G)};else if(typeof MessageChannel<"u"){var st=new MessageChannel,z=st.port2;st.port1.onmessage=G,W=function(){z.postMessage(null)}}else W=function(){M(G,0)};function q(k,X){x=M(function(){k(o.unstable_now())},X)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(k){k.callback=null},o.unstable_forceFrameRate=function(k){0>k||125<k?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):T=0<k?Math.floor(1e3/k):5},o.unstable_getCurrentPriorityLevel=function(){return _},o.unstable_next=function(k){switch(_){case 1:case 2:case 3:var X=3;break;default:X=_}var rt=_;_=X;try{return k()}finally{_=rt}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(k,X){switch(k){case 1:case 2:case 3:case 4:case 5:break;default:k=3}var rt=_;_=k;try{return X()}finally{_=rt}},o.unstable_scheduleCallback=function(k,X,rt){var tt=o.unstable_now();switch(typeof rt=="object"&&rt!==null?(rt=rt.delay,rt=typeof rt=="number"&&0<rt?tt+rt:tt):rt=tt,k){case 1:var pt=-1;break;case 2:pt=250;break;case 5:pt=1073741823;break;case 4:pt=1e4;break;default:pt=5e3}return pt=rt+pt,k={id:S++,callback:X,priorityLevel:k,startTime:rt,expirationTime:pt,sortIndex:-1},rt>tt?(k.sortIndex=rt,t(m,k),i(p)===null&&k===i(m)&&(L?(w(x),x=-1):L=!0,q(B,rt-tt))):(k.sortIndex=pt,t(p,k),E||b||(E=!0,U||(U=!0,W()))),k},o.unstable_shouldYield=I,o.unstable_wrapCallback=function(k){var X=_;return function(){var rt=_;_=X;try{return k.apply(this,arguments)}finally{_=rt}}}})(tp)),tp}var ux;function Zy(){return ux||(ux=1,$h.exports=qy()),$h.exports}var ep={exports:{}},ei={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cx;function jy(){if(cx)return ei;cx=1;var o=Em();function t(S){var g="https://react.dev/errors/"+S;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var _=2;_<arguments.length;_++)g+="&args[]="+encodeURIComponent(arguments[_])}return"Minified React error #"+S+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),c=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(S,g,_){var b=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:b==null?null:b===d?d:""+b,children:S,containerInfo:g,implementation:_}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(S,g){if(S==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return ei.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,ei.browser=function(S){return{$$typeof:c,_reason:S}},ei.createPortal=function(S,g){var _=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(t(299));return h(S,g,null,_)},ei.flushSync=function(S){var g=p.T,_=s.p;try{if(p.T=null,s.p=2,S)return S()}finally{p.T=g,s.p=_,s.d.f()}},ei.preconnect=function(S,g){typeof S=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,s.d.C(S,g))},ei.prefetchDNS=function(S){typeof S=="string"&&s.d.D(S)},ei.preinit=function(S,g){if(typeof S=="string"&&g&&typeof g.as=="string"){var _=g.as,b=m(_,g.crossOrigin),E=typeof g.integrity=="string"?g.integrity:void 0,L=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;_==="style"?s.d.S(S,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:b,integrity:E,fetchPriority:L}):_==="script"&&s.d.X(S,{crossOrigin:b,integrity:E,fetchPriority:L,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},ei.preinitModule=function(S,g){if(typeof S=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var _=m(g.as,g.crossOrigin);s.d.M(S,{crossOrigin:_,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&s.d.M(S)},ei.preload=function(S,g){if(typeof S=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var _=g.as,b=m(_,g.crossOrigin);s.d.L(S,_,{crossOrigin:b,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},ei.preloadModule=function(S,g){if(typeof S=="string")if(g){var _=m(g.as,g.crossOrigin);s.d.m(S,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:_,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else s.d.m(S)},ei.requestFormReset=function(S){s.d.r(S)},ei.unstable_batchedUpdates=function(S,g){return S(g)},ei.useFormState=function(S,g,_){return p.H.useFormState(S,g,_)},ei.useFormStatus=function(){return p.H.useHostTransitionStatus()},ei.version="19.3.1",ei}var fx;function Ky(){if(fx)return ep.exports;fx=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),ep.exports=jy(),ep.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var dx;function Qy(){if(dx)return Bl;dx=1;var o=Zy(),t=Em(),i=Ky();function s(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function c(e){for(var n=e,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(e=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function d(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function h(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function p(e){if(c(e)!==e)throw Error(s(188))}function m(e){var n=e.alternate;if(!n){if(n=c(e),n===null)throw Error(s(188));return n!==e?null:e}for(var a=e,r=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(r=u.return,r!==null){a=r;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return p(u),e;if(f===r)return p(u),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=u,r=f;else{for(var v=!1,N=u.child;N;){if(N===a){v=!0,a=u,r=f;break}if(N===r){v=!0,r=u,a=f;break}N=N.sibling}if(!v){for(N=f.child;N;){if(N===a){v=!0,a=f,r=u;break}if(N===r){v=!0,r=f,a=u;break}N=N.sibling}if(!v)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?e:n}function S(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=S(e),n!==null)return n;e=e.sibling}return null}function g(e,n,a,r,u,f){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,r,u,f)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&g(e.child,n,a,r,u,f))return!0;e=e.sibling}return!1}function _(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function b(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function E(e){var n=[null,null],a=_(e);return a===null||L(n,e,a.child,{foundSelf:!1}),n}function L(e,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&L(e,n,a.child,r))return!0;a=a.sibling}return!1}function y(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(s(559))}}var M=null,w=null;function P(e,n,a){return e===a?!0:e===n?(M=e,!0):!1}function C(e,n,a){return e===a?(w=e,!1):e===n?(w!==null&&(M=e),!0):!1}function B(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function U(e,n,a){for(var r=0,u=e;u;u=a(u))r++;u=0;for(var f=n;f;f=a(f))u++;for(;0<r-u;)e=a(e),r--;for(;0<u-r;)n=a(n),u--;for(;r--;){if(e===n||n!==null&&e===n.alternate)return e;e=a(e),n=a(n)}return null}var x=Object.assign,T=Symbol.for("react.element"),H=Symbol.for("react.transitional.element"),I=Symbol.for("react.portal"),G=Symbol.for("react.fragment"),W=Symbol.for("react.strict_mode"),st=Symbol.for("react.profiler"),z=Symbol.for("react.consumer"),q=Symbol.for("react.context"),k=Symbol.for("react.forward_ref"),X=Symbol.for("react.suspense"),rt=Symbol.for("react.suspense_list"),tt=Symbol.for("react.memo"),pt=Symbol.for("react.lazy"),bt=Symbol.for("react.activity"),Ft=Symbol.for("react.legacy_hidden"),re=Symbol.for("react.memo_cache_sentinel"),O=Symbol.for("react.view_transition"),at=Symbol.for("react.recoverable"),St=Symbol.iterator;function Dt(e){return e===null||typeof e!="object"?null:(e=St&&e[St]||e["@@iterator"],typeof e=="function"?e:null)}var At=Symbol.for("react.client.reference");function kt(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===At?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case G:return"Fragment";case st:return"Profiler";case W:return"StrictMode";case X:return"Suspense";case rt:return"SuspenseList";case bt:return"Activity";case O:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case I:return"Portal";case q:return e.displayName||"Context";case z:return(e._context.displayName||"Context")+".Consumer";case k:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case tt:return n=e.displayName||null,n!==null?n:kt(e.type)||"Memo";case pt:n=e._payload,e=e._init;try{return kt(e(n))}catch{}}return null}var oe=Array.isArray,Ct=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Xt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Me={pending:!1,data:null,method:null,action:null},Qt=[],Ue=-1;function Re(e){return{current:e}}function be(e){0>Ue||(e.current=Qt[Ue],Qt[Ue]=null,Ue--)}function $t(e,n){Ue++,Qt[Ue]=e.current,e.current=n}var Qe=Re(null),ze=Re(null),Ut=Re(null),gt=Re(null);function ae(e,n){switch($t(Ut,n),$t(ze,e),$t(Qe,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?h_(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=h_(n),e=p_(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}be(Qe),$t(Qe,e)}function Y(){be(Qe),be(ze),be(Ut)}function Xe(e){var n=e.memoizedState;n!==null&&(ho._currentValue=n.memoizedState,$t(gt,e)),n=Qe.current;var a=p_(n,e.type);n!==a&&($t(ze,e),$t(Qe,a))}function Le(e){ze.current===e&&(be(Qe),be(ze)),gt.current===e&&(be(gt),ho._currentValue=Me)}var Ie,Pt;function qe(e){if(Ie===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Ie=n&&n[1]||"",Pt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Ie+e+Pt}var Zt=!1;function ce(e,n){if(!e||Zt)return"";Zt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var Et=function(){throw Error()};if(Object.defineProperty(Et.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Et,[])}catch(jt){var $=jt}Reflect.construct(e,[],Et)}else{try{Et.call()}catch(jt){$=jt}Et=!1;try{var ht=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),Et=!0,new e}finally{Et&&(ht!==void 0?Object.defineProperty(e.prototype,"props",ht):delete e.prototype.props)}}}else{try{throw Error()}catch(jt){$=jt}(Et=e())&&typeof Et.catch=="function"&&Et.catch(function(){})}}catch(jt){if(jt&&$&&typeof jt.stack=="string")return[jt.stack,$.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),v=f[0],N=f[1];if(v&&N){var V=v.split(`
`),it=N.split(`
`);for(u=r=0;r<V.length&&!V[r].includes("DetermineComponentFrameRoot");)r++;for(;u<it.length&&!it[u].includes("DetermineComponentFrameRoot");)u++;if(r===V.length||u===it.length)for(r=V.length-1,u=it.length-1;1<=r&&0<=u&&V[r]!==it[u];)u--;for(;1<=r&&0<=u;r--,u--)if(V[r]!==it[u]){if(r!==1||u!==1)do if(r--,u--,0>u||V[r]!==it[u]){var mt=`
`+V[r].replace(" at new "," at ");return e.displayName&&mt.includes("<anonymous>")&&(mt=mt.replace("<anonymous>",e.displayName)),mt}while(1<=r&&0<=u);break}}}finally{Zt=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?qe(a):""}function A(e,n){switch(e.tag){case 26:case 27:case 5:return qe(e.type);case 16:return qe("Lazy");case 13:return e.child!==n&&n!==null?qe("Suspense Fallback"):qe("Suspense");case 19:return qe("SuspenseList");case 0:case 15:return ce(e.type,!1);case 11:return ce(e.type.render,!1);case 1:return ce(e.type,!0);case 31:return qe("Activity");case 30:return qe("ViewTransition");default:return""}}function R(e){try{var n="",a=null;do n+=A(e,a),a=e,e=e.return;while(e);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var ot=Object.prototype.hasOwnProperty,wt=o.unstable_scheduleCallback,Mt=o.unstable_cancelCallback,Ot=o.unstable_shouldYield,It=o.unstable_requestPaint,_t=o.unstable_now,xt=o.unstable_getCurrentPriorityLevel,j=o.unstable_ImmediatePriority,F=o.unstable_UserBlockingPriority,ut=o.unstable_NormalPriority,J=o.unstable_LowPriority,ft=o.unstable_IdlePriority,Rt=o.log,Tt=o.unstable_setDisableYieldValue,Lt=null,Vt=null;function Nt(e){if(typeof Rt=="function"&&Tt(e),Vt&&typeof Vt.setStrictMode=="function")try{Vt.setStrictMode(Lt,e)}catch{}}var Yt=Math.clz32?Math.clz32:Ve,de=Math.log,Bt=Math.LN2;function Ve(e){return e>>>=0,e===0?32:31-(de(e)/Bt|0)|0}var cn=256,Je=262144,ki=4194304;function Vn(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function za(e,n,a){var r=e.pendingLanes;if(r===0)return 0;var u=0,f=e.suspendedLanes,v=e.pingedLanes;e=e.warmLanes;var N=r&134217727;return N!==0?(r=N&~f,r!==0?u=Vn(r):(v&=N,v!==0?u=Vn(v):a||(a=N&~e,a!==0&&(u=Vn(a))))):(N=r&~f,N!==0?u=Vn(N):v!==0?u=Vn(v):a||(a=r&~e,a!==0&&(u=Vn(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function oi(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function Ni(e,n){(n&8)!==0&&(n|=n&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=n;0<a;){var r=31-Yt(a),u=1<<r;n|=e[r],a&=~u}return n}function Mi(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function le(){var e=ki;return ki<<=1,(ki&62914560)===0&&(ki=4194304),e}function pn(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function $e(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function mn(e,n,a,r,u,f){var v=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var N=e.entanglements,V=e.expirationTimes,it=e.hiddenUpdates;for(a=v&~a;0<a;){var mt=31-Yt(a),Et=1<<mt;N[mt]=0,V[mt]=-1;var $=it[mt];if($!==null)for(it[mt]=null,mt=0;mt<$.length;mt++){var ht=$[mt];ht!==null&&(ht.lane&=-536870913)}a&=~Et}r!==0&&xn(e,r,0),f!==0&&u===0&&e.tag!==0&&(e.suspendedLanes|=f&~(v&~n))}function xn(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var r=31-Yt(n);e.entangledLanes|=n,e.entanglements[r]=e.entanglements[r]|1073741824|a&261930}function Sn(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var r=31-Yt(a),u=1<<r;u&n|e[r]&n&&(e[r]|=n),a&=~u}}function wn(e,n){var a=n&-n;return a=(a&42)!==0?1:Di(a),(a&(e.suspendedLanes|n))!==0?0:a}function Di(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Xi(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function oa(){var e=Xt.p;return e!==0?e:(e=window.event,e===void 0?32:Q_(e.type))}function ls(e,n){var a=Xt.p;try{return Xt.p=e,n()}finally{Xt.p=a}}var Wi=Math.random().toString(36).slice(2),Rn="__reactFiber$"+Wi,jn="__reactProps$"+Wi,D="__reactContainer$"+Wi,K="__reactEvents$"+Wi,vt="__reactListeners$"+Wi,ct="__reactHandles$"+Wi,dt="__reactResources$"+Wi,Ht="__reactMarker$"+Wi,Jt="__reactLoad$"+Wi;function Gt(e){delete e[Rn],delete e[jn],delete e[vt],delete e[ct]}function qt(e){var n;if(n=e[Rn])return n;for(var a=e.parentNode;a;){if(n=a[D]||a[Rn]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=D_(e);e!==null;){if(a=e[Rn])return a;e=D_(e)}return n}e=a,a=e.parentNode}return null}function ee(e){if(e=e[Rn]||e[D]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function pe(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(s(33))}function Ee(e){var n=e[dt];return n||(n=e[dt]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Wt(e){e[Ht]=!0}function Ne(e){e[Jt]=void 0}var bn=new Set,nn={};function ke(e,n){En(e,n),En(e+"Capture",n)}function En(e,n){for(nn[e]=n,e=0;e<n.length;e++)bn.add(n[e])}var ie=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),kn={},We={};function Ia(e){return ot.call(We,e)?!0:ot.call(kn,e)?!1:ie.test(e)?We[e]=!0:(kn[e]=!0,!1)}var ge=!1;function js(){var e=ge;return ge=!1,e}function Ui(e,n,a){if(Ia(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,a)}}function Yi(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,a)}}function Te(e,n,a,r){if(r===null)e.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,r)}}function je(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function yi(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function gn(e,n,a){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var u=r.get,f=r.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return u.call(this)},set:function(v){a=""+v,f.call(this,v)}}),Object.defineProperty(e,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(v){a=""+v},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Cn(e){if(!e._valueTracker){var n=yi(e)?"checked":"value";e._valueTracker=gn(e,n,""+e[n])}}function qi(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return e&&(r=yi(e)?e.checked?"true":"false":e.value),e=r,e!==a?(n.setValue(e),!0):!1}var uu=/[\n"\\]/g;function Zi(e){return e.replace(uu,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function wf(e,n,a,r,u,f,v,N){e.name="",v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"?e.type=v:e.removeAttribute("type"),n!=null?v==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+je(n)):e.value!==""+je(n)&&(e.value=""+je(n)):v!=="submit"&&v!=="reset"||e.removeAttribute("value"),n!=null?v==="number"&&e.value==n?Rf(e,je(e.value)):Rf(e,je(n)):a!=null?Rf(e,je(a)):r!=null&&e.removeAttribute("value"),u==null&&f!=null&&(e.defaultChecked=!!f),u!=null&&(e.checked=u&&typeof u!="function"&&typeof u!="symbol"),N!=null&&typeof N!="function"&&typeof N!="symbol"&&typeof N!="boolean"?e.name=""+je(N):e.removeAttribute("name")}function n0(e,n,a,r,u,f,v,N){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(e.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){Cn(e);return}a=a!=null?""+je(a):"",n=n!=null?""+je(n):a,N||n===e.value||(e.value=n),e.defaultValue=n}r=r??u,r=typeof r!="function"&&typeof r!="symbol"&&!!r,e.checked=N?e.checked:!!r,e.defaultChecked=!!r,v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"&&(e.name=v),Cn(e)}function Rf(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function Nr(e,n,a,r){if(e=e.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<e.length;a++)u=n.hasOwnProperty("$"+e[a].value),e[a].selected!==u&&(e[a].selected=u),u&&r&&(e[a].defaultSelected=!0)}else{for(a=""+je(a),n=null,u=0;u<e.length;u++){if(e[u].value===a){e[u].selected=!0,r&&(e[u].defaultSelected=!0);return}n!==null||e[u].disabled||(n=e[u])}n!==null&&(n.selected=!0)}}function i0(e,n,a){if(n!=null&&(n=""+je(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+je(a):""}function a0(e,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(oe(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=je(n),e.defaultValue=a,r=e.textContent,r===a&&r!==""&&r!==null&&(e.value=r),Cn(e)}function Dr(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var dM=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function s0(e,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":r?e.setProperty(n,a):typeof a!="number"||a===0||dM.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function r0(e,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(e=e.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?e.setProperty(r,""):r==="float"?e.cssFloat="":e[r]="",ge=!0);for(var u in n)r=n[u],n.hasOwnProperty(u)&&a[u]!==r&&(s0(e,u,r),ge=!0)}else for(var f in n)n.hasOwnProperty(f)&&s0(e,f,n[f])}function Cf(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var hM=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),pM=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function cu(e){return pM.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Sa(){}var Nf=null;function Df(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ur=null,Lr=null;function o0(e){var n=ee(e);if(n&&(e=n.stateNode)){var a=e[jn]||null;t:switch(e=n.stateNode,n.type){case"input":if(wf(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Zi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==e&&r.form===e.form){var u=r[jn]||null;if(!u)throw Error(s(90));wf(r,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===e.form&&qi(r)}break t;case"textarea":i0(e,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&Nr(e,!!a.multiple,n,!1)}}}var Uf=!1;function l0(e,n,a){if(Uf)return e(n,a);Uf=!0;try{var r=e(n);return r}finally{if(Uf=!1,(Ur!==null||Lr!==null)&&(cc(),Ur&&(n=Ur,e=Lr,Lr=Ur=null,o0(n),e)))for(n=0;n<e.length;n++)o0(e[n])}}function jo(e,n){var a=e.stateNode;if(a===null)return null;var r=a[jn]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break t;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var Ba=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Lf=!1;if(Ba)try{var Ko={};Object.defineProperty(Ko,"passive",{get:function(){Lf=!0}}),window.addEventListener("test",Ko,Ko),window.removeEventListener("test",Ko,Ko)}catch{Lf=!1}var us=null,Of=null,fu=null;function u0(){if(fu)return fu;var e,n=Of,a=n.length,r,u="value"in us?us.value:us.textContent,f=u.length;for(e=0;e<a&&n[e]===u[e];e++);var v=a-e;for(r=1;r<=v&&n[a-r]===u[f-r];r++);return fu=u.slice(e,1<r?1-r:void 0)}function du(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function hu(){return!0}function c0(){return!1}function li(e){function n(a,r,u,f,v){this._reactName=a,this._targetInst=u,this.type=r,this.nativeEvent=f,this.target=v,this.currentTarget=null;for(var N in e)e.hasOwnProperty(N)&&(a=e[N],this[N]=a?a(f):f[N]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?hu:c0,this.isPropagationStopped=c0,this}return x(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=hu)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=hu)},persist:function(){},isPersistent:hu}),n}var cs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},pu=li(cs),Qo=x({},cs,{view:0,detail:0}),mM=li(Qo),Pf,zf,Jo,mu=x({},Qo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Bf,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Jo&&(Jo&&e.type==="mousemove"?(Pf=e.screenX-Jo.screenX,zf=e.screenY-Jo.screenY):zf=Pf=0,Jo=e),Pf)},movementY:function(e){return"movementY"in e?e.movementY:zf}}),f0=li(mu),gM=x({},mu,{dataTransfer:0}),vM=li(gM),_M=x({},Qo,{relatedTarget:0}),If=li(_M),xM=x({},cs,{animationName:0,elapsedTime:0,pseudoElement:0}),SM=li(xM),MM=x({},cs,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),yM=li(MM),bM=x({},cs,{data:0}),d0=li(bM),EM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},TM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},AM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function wM(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=AM[e])?!!n[e]:!1}function Bf(){return wM}var RM=x({},Qo,{key:function(e){if(e.key){var n=EM[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=du(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?TM[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Bf,charCode:function(e){return e.type==="keypress"?du(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?du(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),CM=li(RM),NM=x({},mu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),h0=li(NM),DM=x({},cs,{submitter:0}),UM=li(DM),LM=x({},Qo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Bf}),OM=li(LM),PM=x({},cs,{propertyName:0,elapsedTime:0,pseudoElement:0}),zM=li(PM),IM=x({},mu,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),BM=li(IM),FM=x({},cs,{newState:0,oldState:0,source:0}),HM=li(FM),GM=[9,13,27,32],Ff=Ba&&"CompositionEvent"in window,$o=null;Ba&&"documentMode"in document&&($o=document.documentMode);var VM=Ba&&"TextEvent"in window&&!$o,p0=Ba&&(!Ff||$o&&8<$o&&11>=$o),m0=" ",g0=!1;function v0(e,n){switch(e){case"keyup":return GM.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function _0(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Or=!1;function kM(e,n){switch(e){case"compositionend":return _0(n);case"keypress":return n.which!==32?null:(g0=!0,m0);case"textInput":return e=n.data,e===m0&&g0?null:e;default:return null}}function XM(e,n){if(Or)return e==="compositionend"||!Ff&&v0(e,n)?(e=u0(),fu=Of=us=null,Or=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return p0&&n.locale!=="ko"?null:n.data;default:return null}}var WM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function x0(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!WM[e.type]:n==="textarea"}function S0(e,n,a,r){Ur?Lr?Lr.push(r):Lr=[r]:Ur=r,n=gc(n,"onChange"),0<n.length&&(a=new pu("onChange","change",null,a,r),e.push({event:a,listeners:n}))}var tl=null,el=null;function YM(e){o_(e,0)}function gu(e){var n=pe(e);if(qi(n))return e}function M0(e,n){if(e==="change")return n}var y0=!1;if(Ba){var Hf;if(Ba){var Gf="oninput"in document;if(!Gf){var b0=document.createElement("div");b0.setAttribute("oninput","return;"),Gf=typeof b0.oninput=="function"}Hf=Gf}else Hf=!1;y0=Hf&&(!document.documentMode||9<document.documentMode)}function E0(){tl&&(tl.detachEvent("onpropertychange",T0),el=tl=null)}function T0(e){if(e.propertyName==="value"&&gu(el)){var n=[];S0(n,el,e,Df(e)),l0(YM,n)}}function qM(e,n,a){e==="focusin"?(E0(),tl=n,el=a,tl.attachEvent("onpropertychange",T0)):e==="focusout"&&E0()}function ZM(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return gu(el)}function jM(e,n){if(e==="click")return gu(n)}function KM(e,n){if(e==="input"||e==="change")return gu(n)}function QM(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Li=typeof Object.is=="function"?Object.is:QM;function nl(e,n){if(Li(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var u=a[r];if(!ot.call(n,u)||!Li(e[u],n[u]))return!1}return!0}function Vf(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function A0(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function w0(e,n){var a=A0(e);e=0;for(var r;a;){if(a.nodeType===3){if(r=e+a.textContent.length,e<=n&&r>=n)return{node:a,offset:n-e};e=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=A0(a)}}function R0(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?R0(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function C0(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Vf(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=Vf(e.document)}return n}function kf(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var JM=Ba&&"documentMode"in document&&11>=document.documentMode,Pr=null,Xf=null,il=null,Wf=!1;function N0(e,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Wf||Pr==null||Pr!==Vf(r)||(r=Pr,"selectionStart"in r&&kf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),il&&nl(il,r)||(il=r,r=gc(Xf,"onSelect"),0<r.length&&(n=new pu("onSelect","select",null,n,a),e.push({event:n,listeners:r}),n.target=Pr)))}function Ks(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var zr={animationend:Ks("Animation","AnimationEnd"),animationiteration:Ks("Animation","AnimationIteration"),animationstart:Ks("Animation","AnimationStart"),transitionrun:Ks("Transition","TransitionRun"),transitionstart:Ks("Transition","TransitionStart"),transitioncancel:Ks("Transition","TransitionCancel"),transitionend:Ks("Transition","TransitionEnd")},Yf={},D0={};Ba&&(D0=document.createElement("div").style,"AnimationEvent"in window||(delete zr.animationend.animation,delete zr.animationiteration.animation,delete zr.animationstart.animation),"TransitionEvent"in window||delete zr.transitionend.transition);function Qs(e){if(Yf[e])return Yf[e];if(!zr[e])return e;var n=zr[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in D0)return Yf[e]=n[a];return e}var U0=Qs("animationend"),L0=Qs("animationiteration"),O0=Qs("animationstart"),$M=Qs("transitionrun"),t1=Qs("transitionstart"),e1=Qs("transitioncancel"),P0=Qs("transitionend"),z0=new Map,qf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");qf.push("scrollEnd");function la(e,n){z0.set(e,n),ke(n,[e])}var n1=0;function Fa(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=da.identifierPrefix;var a=n1++;return e="_"+e+"t_"+a.toString(32)+"_",n.autoName=e}function I0(e){if(e==null||typeof e=="string")return e;var n=null,a=no;if(a!==null)for(var r=0;r<a.length;r++){var u=e[a[r]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??e.default}function Ha(e,n){return e=I0(e),n=I0(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var vu=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},ji=[],Ir=0,Zf=0;function _u(){for(var e=Ir,n=Zf=Ir=0;n<e;){var a=ji[n];ji[n++]=null;var r=ji[n];ji[n++]=null;var u=ji[n];ji[n++]=null;var f=ji[n];if(ji[n++]=null,r!==null&&u!==null){var v=r.pending;v===null?u.next=u:(u.next=v.next,v.next=u),r.pending=u}f!==0&&B0(a,u,f)}}function xu(e,n,a,r){ji[Ir++]=e,ji[Ir++]=n,ji[Ir++]=a,ji[Ir++]=r,Zf|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function jf(e,n,a,r){return xu(e,n,a,r),Su(e)}function Js(e,n){return xu(e,null,null,n),Su(e)}function B0(e,n,a){e.lanes|=a;var r=e.alternate;r!==null&&(r.lanes|=a);for(var u=!1,f=e.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(e=f.stateNode,e===null||e._visibility&1||(u=!0)),e=f,f=f.return;return e.tag===3?(f=e.stateNode,u&&n!==null&&(u=31-Yt(a),e=f.hiddenUpdates,r=e[u],r===null?e[u]=[n]:r.push(n),n.lane=a|536870912),f):null}function Su(e){if(50<Tl)throw Tl=0,uc=null,Error(s(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var Br={};function i1(e,n,a,r){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function bi(e,n,a,r){return new i1(e,n,a,r)}function Kf(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ga(e,n){var a=e.alternate;return a===null?(a=bi(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function F0(e,n){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function Mu(e,n,a,r,u,f){var v=0;if(r=e,typeof r=="function")Kf(r)&&(v=1);else if(typeof r=="string")v=Dy(e,a,Qe.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(r){case bt:return e=bi(31,a,n,u),e.elementType=bt,e.lanes=f,e;case G:return $s(a.children,u,f,n);case W:v=8,u|=24;break;case st:return e=bi(12,a,n,u|2),e.elementType=st,e.lanes=f,e;case X:return e=bi(13,a,n,u),e.elementType=X,e.lanes=f,e;case rt:return e=bi(19,a,n,u),e.elementType=rt,e.lanes=f,e;case Ft:case O:return e=u|32,e=bi(30,a,n,e),e.elementType=O,e.lanes=f,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case q:v=10;break t;case z:v=9;break t;case k:v=11;break t;case tt:v=14;break t;case pt:v=16,r=null;break t}v=29,a=Error(s(130,e===null?"null":typeof e,"")),r=null}return n=bi(v,a,n,u),n.elementType=e,n.type=r,n.lanes=f,n}function $s(e,n,a,r){return e=bi(7,e,r,n),e.lanes=a,e}function Qf(e,n,a){return e=bi(6,e,null,n),e.lanes=a,e}function H0(e){var n=bi(18,null,null,0);return n.stateNode=e,n}function Jf(e,n,a){return n=bi(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var G0=new WeakMap;function Ki(e,n){if(typeof e=="object"&&e!==null){var a=G0.get(e);return a!==void 0?a:(n={value:e,source:n,stack:R(n)},G0.set(e,n),n)}return{value:e,source:n,stack:R(n)}}var Fr=[],Hr=0,yu=null,al=0,Qi=[],Ji=0,fs=null,Ma=1,ya="";function Va(e,n){Fr[Hr++]=al,Fr[Hr++]=yu,yu=e,al=n}function V0(e,n,a){Qi[Ji++]=Ma,Qi[Ji++]=ya,Qi[Ji++]=fs,fs=e;var r=Ma;e=ya;var u=32-Yt(r)-1;r&=~(1<<u),a+=1;var f=32-Yt(n)+u;if(30<f){var v=u-u%5;f=(r&(1<<v)-1).toString(32),r>>=v,u-=v,Ma=1<<32-Yt(n)+u|a<<u|r,ya=f+e}else Ma=1<<f|a<<u|r,ya=e}function bu(e){e.return!==null&&(Va(e,1),V0(e,1,0))}function $f(e){for(;e===yu;)yu=Fr[--Hr],Fr[Hr]=null,al=Fr[--Hr],Fr[Hr]=null;for(;e===fs;)fs=Qi[--Ji],Qi[Ji]=null,ya=Qi[--Ji],Qi[Ji]=null,Ma=Qi[--Ji],Qi[Ji]=null}function k0(e,n){Qi[Ji++]=Ma,Qi[Ji++]=ya,Qi[Ji++]=fs,Ma=n.id,ya=n.overflow,fs=e}var Xn=null,dn=null,De=!1,ds=null,$i=!1,td=Error(s(519));function hs(e){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw sl(Ki(n,e)),td}function X0(e){var n=e.stateNode,a=e.type,r=e.memoizedProps;switch(n[Rn]=e,n[jn]=r,a){case"dialog":Pe("cancel",n),Pe("close",n);break;case"iframe":case"object":case"embed":Pe("load",n);break;case"video":case"audio":for(a=0;a<wl.length;a++)Pe(wl[a],n);break;case"source":Pe("error",n);break;case"img":case"image":case"link":Pe("error",n),Pe("load",n);break;case"details":Pe("toggle",n);break;case"input":Pe("invalid",n),n0(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Pe("invalid",n);break;case"textarea":Pe("invalid",n),a0(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||f_(n.textContent,a)?(r.popover!=null&&(Pe("beforetoggle",n),Pe("toggle",n)),r.onScroll!=null&&Pe("scroll",n),r.onScrollEnd!=null&&Pe("scrollend",n),r.onClick!=null&&(n.onclick=Sa),n=!0):n=!1,n||hs(e,!0)}function Eu(e){for(Xn=e.return;Xn;)switch(Xn.tag){case 5:case 31:case 13:$i=!1;return;case 27:case 3:$i=!0;return;default:Xn=Xn.return}}function Gr(e){if(e!==Xn)return!1;if(!De)return Eu(e),De=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Nh(e.type,e.memoizedProps)),a=!a),a&&dn&&hs(e),Eu(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));dn=N_(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));dn=N_(e)}else n===27?(n=dn,Cs(e.type)?(e=Fh,Fh=null,dn=e):dn=n):dn=Xn?ea(e.stateNode.nextSibling):null;return!0}function tr(){dn=Xn=null,De=!1}function ed(){var e=ds;return e!==null&&(Ai===null?Ai=e:Ai.push.apply(Ai,e),ds=null),e}function sl(e){ds===null?ds=[e]:ds.push(e)}var nd=Re(null),er=null,ka=null;function ps(e,n,a){$t(nd,n._currentValue),n._currentValue=a}function Xa(e){e._currentValue=nd.current,be(nd)}function Tu(e,n,a){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===a)break;e=e.return}}function id(e,n,a,r){var u=e.child;for(u!==null&&(u.return=e);u!==null;){var f=u.dependencies;if(f!==null){var v=u.child;f=f.firstContext;t:for(;f!==null;){var N=f;f=u;for(var V=0;V<n.length;V++)if(N.context===n[V]){f.lanes|=a,N=f.alternate,N!==null&&(N.lanes|=a),Tu(f.return,a,e),r||(v=null);break t}f=N.next}}else if(u.tag===18){if(v=u.return,v===null)throw Error(s(341));v.lanes|=a,f=v.alternate,f!==null&&(f.lanes|=a),Tu(v,a,e),v=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,v=u.alternate,v!==null&&(v.lanes|=a),Tu(u.return,a,e),v=u.child,v=v!==null?v.sibling:null):v=u.child;if(v!==null)v.return=u;else for(v=u;v!==null;){if(v===e){v=null;break}if(u=v.sibling,u!==null){u.return=v.return,v=u;break}v=v.return}u=v}}function nr(e,n,a,r){e=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var v=u.alternate;if(v===null)throw Error(s(387));if(v=v.memoizedProps,v!==null){var N=u.type;Li(u.pendingProps.value,v.value)||(e!==null?e.push(N):e=[N])}}else if(u===gt.current){if(v=u.alternate,v===null)throw Error(s(387));v.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(e!==null?e.push(ho):e=[ho])}u=u.return}return e!==null&&id(n,e,a,r),n.flags|=262144,e!==null}function Au(e){for(e=e.firstContext;e!==null;){if(!Li(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ir(e){er=e,ka=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Kn(e){return W0(er,e)}function wu(e,n){return er===null&&ir(e),W0(e,n)}function W0(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ka===null){if(e===null)throw Error(s(308));ka=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else ka=ka.next=n;return a}var a1=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,r){e.push(r)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},s1=o.unstable_scheduleCallback,r1=o.unstable_NormalPriority,Ln={$$typeof:q,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ad(){return{controller:new a1,data:new Map,refCount:0}}function rl(e){e.refCount--,e.refCount===0&&s1(r1,function(){e.controller.abort()})}function Y0(e,n){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<n.length;e++){var r=n[e];a.indexOf(r)===-1&&a.push(r)}}}var ol=null;function o1(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var ll=null,sd=0,ar=0,Vr=null;function l1(e,n){if(ll===null){var a=ll=[];sd=0,ar=Mh(),Vr={status:"pending",value:void 0,then:function(r){a.push(r)}}}return sd++,n.then(q0,q0),n}function q0(){if(--sd===0&&(ol=null,ll!==null)){Vr!==null&&(Vr.status="fulfilled");var e=ll;ll=null,ar=0,Vr=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function u1(e,n){var a=[],r={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return e.then(function(){r.status="fulfilled",r.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(r.status="rejected",r.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),r}var Z0=Ct.S;Ct.S=function(e,n){if(Hv=_t(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&l1(e,n),ol!==null)for(var a=ro;a!==null;)Y0(a,ol),a=a.next;if(a=e.types,a!==null){for(var r=ro;r!==null;)Y0(r,a),r=r.next;if(ar!==0){r=ol,r===null&&(r=ol=[]);for(var u=0;u<a.length;u++){var f=a[u];r.indexOf(f)===-1&&r.push(f)}}}Z0!==null&&Z0(e,n)};var sr=Re(null);function rd(){var e=sr.current;return e!==null?e:fn.pooledCache}function Ru(e,n){n===null?$t(sr,sr.current):$t(sr,n.pool)}function j0(){var e=rd();return e===null?null:{parent:Ln._currentValue,pool:e}}var kr=Error(s(460)),od=Error(s(474)),Cu=Error(s(542)),Nu={then:function(){}};function K0(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Q0(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(Sa,Sa),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,$0(e),e===void 0&&!("reason"in n)?Error(s(600)):e;default:if(typeof n.status=="string")n.then(Sa,Sa);else{if(e=fn,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=n,e.status="pending",e.then(function(r){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=r}},function(r){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,$0(e),e}throw or=n,kr}}function rr(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(or=a,kr):a}}var or=null;function J0(){if(or===null)throw Error(s(459));var e=or;return or=null,e}function $0(e){if(e===kr||e===Cu)throw Error(s(483))}var Xr=null,ul=0;function Du(e){var n=ul;return ul+=1,Xr===null&&(Xr=[]),Q0(Xr,e,n)}function ms(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function Uu(e,n){throw n.$$typeof===T?Error(s(525)):(e=Object.prototype.toString.call(n),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function tg(e){function n(nt,Q){if(e){var lt=nt.deletions;lt===null?(nt.deletions=[Q],nt.flags|=16):lt.push(Q)}}function a(nt,Q){if(!e)return null;for(;Q!==null;)n(nt,Q),Q=Q.sibling;return null}function r(nt){for(var Q=new Map;nt!==null;)nt.key===null?Q.set(nt.index,nt):Q.set(nt.key,nt),nt=nt.sibling;return Q}function u(nt,Q){return nt=Ga(nt,Q),nt.index=0,nt.sibling=null,nt}function f(nt,Q,lt){return nt.index=lt,e?(lt=nt.alternate,lt!==null?(lt=lt.index,lt<Q?(nt.flags|=2,Q):lt):(nt.flags|=134217730,Q)):(nt.flags|=1048576,Q)}function v(nt){return e&&nt.alternate===null&&(nt.flags|=134217730),nt}function N(nt,Q,lt,yt){return Q===null||Q.tag!==6?(Q=Qf(lt,nt.mode,yt),Q.return=nt,Q):(Q=u(Q,lt),Q.return=nt,Q)}function V(nt,Q,lt,yt){var te=lt.type;return te===G?(nt=mt(nt,Q,lt.props.children,yt,lt.key),ms(nt,lt),nt):Q!==null&&(Q.elementType===te||typeof te=="object"&&te!==null&&te.$$typeof===pt&&rr(te)===Q.type)?(Q=u(Q,lt.props),ms(Q,lt),Q.return=nt,Q):(Q=Mu(lt.type,lt.key,lt.props,null,nt.mode,yt),ms(Q,lt),Q.return=nt,Q)}function it(nt,Q,lt,yt){return Q===null||Q.tag!==4||Q.stateNode.containerInfo!==lt.containerInfo||Q.stateNode.implementation!==lt.implementation?(Q=Jf(lt,nt.mode,yt),Q.return=nt,Q):(Q=u(Q,lt.children||[]),Q.return=nt,Q)}function mt(nt,Q,lt,yt,te){return Q===null||Q.tag!==7?(Q=$s(lt,nt.mode,yt,te),Q.return=nt,Q):(Q=u(Q,lt),Q.return=nt,Q)}function Et(nt,Q,lt){if(typeof Q=="string"&&Q!==""||typeof Q=="number"||typeof Q=="bigint")return Q=Qf(""+Q,nt.mode,lt),Q.return=nt,Q;if(typeof Q=="object"&&Q!==null){switch(Q.$$typeof){case H:return lt=Mu(Q.type,Q.key,Q.props,null,nt.mode,lt),ms(lt,Q),lt.return=nt,lt;case I:return Q=Jf(Q,nt.mode,lt),Q.return=nt,Q;case pt:return Q=rr(Q),Et(nt,Q,lt)}if(oe(Q)||Dt(Q))return Q=$s(Q,nt.mode,lt,null),Q.return=nt,Q;if(typeof Q.then=="function")return Et(nt,Du(Q),lt);if(Q.$$typeof===q)return Et(nt,wu(nt,Q),lt);Uu(nt,Q)}return null}function $(nt,Q,lt,yt){var te=Q!==null?Q.key:null;if(typeof lt=="string"&&lt!==""||typeof lt=="number"||typeof lt=="bigint")return te!==null?null:N(nt,Q,""+lt,yt);if(typeof lt=="object"&&lt!==null){switch(lt.$$typeof){case H:return lt.key===te?V(nt,Q,lt,yt):null;case I:return lt.key===te?it(nt,Q,lt,yt):null;case pt:return lt=rr(lt),$(nt,Q,lt,yt)}if(oe(lt)||Dt(lt))return te!==null?null:mt(nt,Q,lt,yt,null);if(typeof lt.then=="function")return $(nt,Q,Du(lt),yt);if(lt.$$typeof===q)return $(nt,Q,wu(nt,lt),yt);Uu(nt,lt)}return null}function ht(nt,Q,lt,yt,te){if(typeof yt=="string"&&yt!==""||typeof yt=="number"||typeof yt=="bigint")return nt=nt.get(lt)||null,N(Q,nt,""+yt,te);if(typeof yt=="object"&&yt!==null){switch(yt.$$typeof){case H:return nt=nt.get(yt.key===null?lt:yt.key)||null,V(Q,nt,yt,te);case I:return nt=nt.get(yt.key===null?lt:yt.key)||null,it(Q,nt,yt,te);case pt:return yt=rr(yt),ht(nt,Q,lt,yt,te)}if(oe(yt)||Dt(yt))return nt=nt.get(lt)||null,mt(Q,nt,yt,te,null);if(typeof yt.then=="function")return ht(nt,Q,lt,Du(yt),te);if(yt.$$typeof===q)return ht(nt,Q,lt,wu(Q,yt),te);Uu(Q,yt)}return null}function jt(nt,Q,lt,yt){for(var te=null,Fe=null,ue=Q,me=Q=0,zn=null;ue!==null&&me<lt.length;me++){ue.index>me?(zn=ue,ue=null):zn=ue.sibling;var Ye=$(nt,ue,lt[me],yt);if(Ye===null){ue===null&&(ue=zn);break}e&&ue&&Ye.alternate===null&&n(nt,ue),Q=f(Ye,Q,me),Fe===null?te=Ye:Fe.sibling=Ye,Fe=Ye,ue=zn}if(me===lt.length)return a(nt,ue),De&&Va(nt,me),te;if(ue===null){for(;me<lt.length;me++)ue=Et(nt,lt[me],yt),ue!==null&&(Q=f(ue,Q,me),Fe===null?te=ue:Fe.sibling=ue,Fe=ue);return De&&Va(nt,me),te}for(ue=r(ue);me<lt.length;me++)zn=ht(ue,nt,me,lt[me],yt),zn!==null&&(e&&(Ye=zn.alternate,Ye!==null&&ue.delete(Ye.key===null?me:Ye.key)),Q=f(zn,Q,me),Fe===null?te=zn:Fe.sibling=zn,Fe=zn);return e&&ue.forEach(function(Os){return n(nt,Os)}),De&&Va(nt,me),te}function se(nt,Q,lt,yt){if(lt==null)throw Error(s(151));for(var te=null,Fe=null,ue=Q,me=Q=0,zn=null,Ye=lt.next();ue!==null&&!Ye.done;me++,Ye=lt.next()){ue.index>me?(zn=ue,ue=null):zn=ue.sibling;var Os=$(nt,ue,Ye.value,yt);if(Os===null){ue===null&&(ue=zn);break}e&&ue&&Os.alternate===null&&n(nt,ue),Q=f(Os,Q,me),Fe===null?te=Os:Fe.sibling=Os,Fe=Os,ue=zn}if(Ye.done)return a(nt,ue),De&&Va(nt,me),te;if(ue===null){for(;!Ye.done;me++,Ye=lt.next())Ye=Et(nt,Ye.value,yt),Ye!==null&&(Q=f(Ye,Q,me),Fe===null?te=Ye:Fe.sibling=Ye,Fe=Ye);return De&&Va(nt,me),te}for(ue=r(ue);!Ye.done;me++,Ye=lt.next())Ye=ht(ue,nt,me,Ye.value,yt),Ye!==null&&(e&&(zn=Ye.alternate,zn!==null&&ue.delete(zn.key===null?me:zn.key)),Q=f(Ye,Q,me),Fe===null?te=Ye:Fe.sibling=Ye,Fe=Ye);return e&&ue.forEach(function(ky){return n(nt,ky)}),De&&Va(nt,me),te}function we(nt,Q,lt,yt){if(typeof lt=="object"&&lt!==null&&lt.type===G&&lt.key===null&&lt.props.ref===void 0&&(lt=lt.props.children),typeof lt=="object"&&lt!==null){switch(lt.$$typeof){case H:t:{for(var te=lt.key;Q!==null;){if(Q.key===te){if(te=lt.type,te===G){if(Q.tag===7){a(nt,Q.sibling),yt=u(Q,lt.props.children),ms(yt,lt),yt.return=nt,nt=yt;break t}}else if(Q.elementType===te||typeof te=="object"&&te!==null&&te.$$typeof===pt&&rr(te)===Q.type){a(nt,Q.sibling),yt=u(Q,lt.props),ms(yt,lt),yt.return=nt,nt=yt;break t}a(nt,Q);break}else n(nt,Q);Q=Q.sibling}lt.type===G?(yt=$s(lt.props.children,nt.mode,yt,lt.key),ms(yt,lt),yt.return=nt,nt=yt):(yt=Mu(lt.type,lt.key,lt.props,null,nt.mode,yt),ms(yt,lt),yt.return=nt,nt=yt)}return v(nt);case I:t:{for(te=lt.key;Q!==null;){if(Q.key===te)if(Q.tag===4&&Q.stateNode.containerInfo===lt.containerInfo&&Q.stateNode.implementation===lt.implementation){a(nt,Q.sibling),yt=u(Q,lt.children||[]),yt.return=nt,nt=yt;break t}else{a(nt,Q);break}else n(nt,Q);Q=Q.sibling}yt=Jf(lt,nt.mode,yt),yt.return=nt,nt=yt}return v(nt);case pt:return lt=rr(lt),we(nt,Q,lt,yt)}if(oe(lt))return jt(nt,Q,lt,yt);if(Dt(lt)){if(te=Dt(lt),typeof te!="function")throw Error(s(150));return lt=te.call(lt),se(nt,Q,lt,yt)}if(typeof lt.then=="function")return we(nt,Q,Du(lt),yt);if(lt.$$typeof===q)return we(nt,Q,wu(nt,lt),yt);Uu(nt,lt)}return typeof lt=="string"&&lt!==""||typeof lt=="number"||typeof lt=="bigint"?(lt=""+lt,Q!==null&&Q.tag===6?(a(nt,Q.sibling),yt=u(Q,lt),yt.return=nt,nt=yt):(a(nt,Q),yt=Qf(lt,nt.mode,yt),yt.return=nt,nt=yt),v(nt)):a(nt,Q)}return function(nt,Q,lt,yt){try{ul=0;var te=we(nt,Q,lt,yt);return Xr=null,te}catch(ue){if(ue===kr||ue===Cu)throw ue;var Fe=bi(29,ue,null,nt.mode);return Fe.lanes=yt,Fe.return=nt,Fe}finally{}}}var lr=tg(!0),eg=tg(!1),gs=!1;function ld(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ud(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function vs(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function _s(e,n,a){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(Ke&2)!==0){var u=r.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),r.pending=n,n=Su(e),B0(e,null,a),n}return xu(e,r,n,a),Su(e)}function cl(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,Sn(e,a)}}function cd(e,n){var a=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var v={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=v:f=f.next=v,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:r.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var fd=!1;function fl(){if(fd){var e=Vr;if(e!==null)throw e}}function dl(e,n,a,r){fd=!1;var u=e.updateQueue;gs=!1;var f=u.firstBaseUpdate,v=u.lastBaseUpdate,N=u.shared.pending;if(N!==null){u.shared.pending=null;var V=N,it=V.next;V.next=null,v===null?f=it:v.next=it,v=V;var mt=e.alternate;mt!==null&&(mt=mt.updateQueue,N=mt.lastBaseUpdate,N!==v&&(N===null?mt.firstBaseUpdate=it:N.next=it,mt.lastBaseUpdate=V))}if(f!==null){var Et=u.baseState;v=0,mt=it=V=null,N=f;do{var $=N.lane&-536870913,ht=$!==N.lane;if(ht?(Be&$)===$:(r&$)===$){$!==0&&$===ar&&(fd=!0),mt!==null&&(mt=mt.next={lane:0,tag:N.tag,payload:N.payload,callback:null,next:null});t:{var jt=e,se=N;$=n;var we=a;switch(se.tag){case 1:if(jt=se.payload,typeof jt=="function"){Et=jt.call(we,Et,$);break t}Et=jt;break t;case 3:jt.flags=jt.flags&-65537|128;case 0:if(jt=se.payload,$=typeof jt=="function"?jt.call(we,Et,$):jt,$==null)break t;Et=x({},Et,$);break t;case 2:gs=!0}}$=N.callback,$!==null&&(e.flags|=64,ht&&(e.flags|=8192),ht=u.callbacks,ht===null?u.callbacks=[$]:ht.push($))}else ht={lane:$,tag:N.tag,payload:N.payload,callback:N.callback,next:null},mt===null?(it=mt=ht,V=Et):mt=mt.next=ht,v|=$;if(N=N.next,N===null){if(N=u.shared.pending,N===null)break;ht=N,N=ht.next,ht.next=null,u.lastBaseUpdate=ht,u.shared.pending=null}}while(!0);mt===null&&(V=Et),u.baseState=V,u.firstBaseUpdate=it,u.lastBaseUpdate=mt,f===null&&(u.shared.lanes=0),Ts|=v,e.lanes=v,e.memoizedState=Et}}function ng(e,n){if(typeof e!="function")throw Error(s(191,e));e.call(n)}function ig(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)ng(a[e],n)}var xs=Re(null),Lu=Re(0);function ag(e,n){e=ja,$t(Lu,e),$t(xs,n),ja=e|n.baseLanes}function dd(){$t(Lu,ja),$t(xs,xs.current)}function hd(){ja=Lu.current,be(xs),be(Lu)}var Qn=Re(null),ii=null;function Ss(e){var n=e.alternate;$t(Jn,Jn.current&1),$t(Qn,e),ii===null&&(n===null||xs.current!==null||n.memoizedState!==null)&&(ii=e)}function pd(e){$t(Jn,Jn.current),$t(Qn,e),ii===null&&(ii=e)}function sg(e){e.tag===22?($t(Jn,Jn.current),$t(Qn,e),ii===null&&(ii=e)):Ms()}function Ms(){$t(Jn,Jn.current),$t(Qn,Qn.current)}function Oi(e){be(Qn),ii===e&&(ii=null),be(Jn)}var Jn=Re(0);function hl(e,n){$t(Qn,Qn.current),$t(Jn,n)}function md(e){be(Jn),be(Qn),ii===e&&(ii=null)}function Ou(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Ih(a)||Bh(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Wa=0,Ae=null,un=null,On=null,Pu=!1,Wr=!1,ur=!1,zu=0,pl=0,Yr=null,c1=0;function Nn(){throw Error(s(321))}function gd(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!Li(e[a],n[a]))return!1;return!0}function vd(e,n,a,r,u,f){return Wa=f,Ae=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Ct.H=e===null||e.memoizedState===null?Vg:kg,ur=!1,f=a(r,u),ur=!1,Wr&&(f=og(n,a,r,u)),rg(e),f}function rg(e){Ct.H=ku;var n=un!==null&&un.next!==null;if(Wa=0,On=un=Ae=null,Pu=!1,pl=0,Yr=null,n)throw Error(s(300));e===null||Pn||(e=e.dependencies,e!==null&&Au(e)&&(Pn=!0))}function og(e,n,a,r){Ae=e;var u=0;do{if(Wr&&(Yr=null),pl=0,Wr=!1,25<=u)throw Error(s(301));if(u+=1,On=un=null,e.updateQueue!=null){var f=e.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}Ct.H=_1,f=n(a,r)}while(Wr);return f}function f1(){var e=Ct.H,n=e.useState()[0];return n=typeof n.then=="function"?ml(n):n,e=e.useState()[0],(un!==null?un.memoizedState:null)!==e&&(Ae.flags|=1024),n}function _d(){var e=zu!==0;return zu=0,e}function xd(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function Sd(e){if(Pu){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}Pu=!1}Wa=0,On=un=Ae=null,Wr=!1,pl=zu=0,Yr=null}function ui(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return On===null?Ae.memoizedState=On=e:On=On.next=e,On}function Un(){if(un===null){var e=Ae.alternate;e=e!==null?e.memoizedState:null}else e=un.next;var n=On===null?Ae.memoizedState:On.next;if(n!==null)On=n,un=e;else{if(e===null)throw Ae.alternate===null?Error(s(467)):Error(s(310));un=e,e={memoizedState:un.memoizedState,baseState:un.baseState,baseQueue:un.baseQueue,queue:un.queue,next:null},On===null?Ae.memoizedState=On=e:On=On.next=e}return On}function Iu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ml(e){var n=pl;return pl+=1,Yr===null&&(Yr=[]),e=Q0(Yr,e,n),n=Ae,(On===null?n.memoizedState:On.next)===null&&(n=n.alternate,Ct.H=n===null||n.memoizedState===null?Vg:kg),e}function Bu(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return ml(e);if(e.$$typeof===at)return;if(e.$$typeof===q)return Kn(e)}throw Error(s(438,String(e)))}function Md(e){var n=null,a=Ae.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=Ae.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Iu(),Ae.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),r=0;r<e;r++)a[r]=re;return n.index++,a}function Ya(e,n){return typeof n=="function"?n(e):n}function Fu(e){var n=Un();return yd(n,un,e)}function yd(e,n,a){var r=e.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var u=e.baseQueue,f=r.pending;if(f!==null){if(u!==null){var v=u.next;u.next=f.next,f.next=v}n.baseQueue=u=f,r.pending=null}if(f=e.baseState,u===null)e.memoizedState=f;else{n=u.next;var N=v=null,V=null,it=n,mt=!1;do{var Et=it.lane&-536870913;if(Et!==it.lane?(Be&Et)===Et:(Wa&Et)===Et){var $=it.revertLane;if($===0)V!==null&&(V=V.next={lane:0,revertLane:0,gesture:null,action:it.action,hasEagerState:it.hasEagerState,eagerState:it.eagerState,next:null}),Et===ar&&(mt=!0);else if((Wa&$)===$){it=it.next,$===ar&&(mt=!0);continue}else Et={lane:0,revertLane:it.revertLane,gesture:null,action:it.action,hasEagerState:it.hasEagerState,eagerState:it.eagerState,next:null},V===null?(N=V=Et,v=f):V=V.next=Et,Ae.lanes|=$,Ts|=$;Et=it.action,ur&&a(f,Et),f=it.hasEagerState?it.eagerState:a(f,Et)}else $={lane:Et,revertLane:it.revertLane,gesture:it.gesture,action:it.action,hasEagerState:it.hasEagerState,eagerState:it.eagerState,next:null},V===null?(N=V=$,v=f):V=V.next=$,Ae.lanes|=Et,Ts|=Et;it=it.next}while(it!==null&&it!==n);if(V===null?v=f:V.next=N,!Li(f,e.memoizedState)&&(Pn=!0,mt&&(a=Vr,a!==null)))throw a;e.memoizedState=f,e.baseState=v,e.baseQueue=V,r.lastRenderedState=f}return u===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function bd(e){var n=Un(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=e;var r=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var v=u=u.next;do f=e(f,v.action),v=v.next;while(v!==u);Li(f,n.memoizedState)||(Pn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function lg(e,n,a){var r=Ae,u=Un(),f=De;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var v=!Li((un||u).memoizedState,a);if(v&&(u.memoizedState=a,Pn=!0),u=u.queue,Ad(fg.bind(null,r,u,e),[e]),e=u.getSnapshot!==n||v||On!==null&&(On.memoizedState.tag&1)!==0,qr(e?9:8,{destroy:void 0},cg.bind(null,r,u,a,n),null),e){if(r.flags|=2048,fn===null)throw Error(s(349));f||(Wa&127)!==0||ug(r,n,a)}return a}function ug(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=Ae.updateQueue,n===null?(n=Iu(),Ae.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function cg(e,n,a,r){n.value=a,n.getSnapshot=r,dg(n)&&hg(e)}function fg(e,n,a){return a(function(){dg(n)&&hg(e)})}function dg(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!Li(e,a)}catch{return!0}}function hg(e){var n=Js(e,2);n!==null&&wi(n,e,2)}function Ed(e){var n=ui();if(typeof e=="function"){var a=e;if(e=a(),ur){Nt(!0);try{a()}finally{Nt(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ya,lastRenderedState:e},n}function pg(e,n,a,r){return e.baseState=a,yd(e,un,typeof r=="function"?r:Ya)}function d1(e,n,a,r,u){if(Vu(e))throw Error(s(485));if(e=n.action,e!==null){var f={payload:u,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(v){f.listeners.push(v)}};Ct.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,mg(n,f)):(f.next=a.next,n.pending=a.next=f)}}function mg(e,n){var a=n.action,r=n.payload,u=e.state;if(n.isTransition){var f=Ct.T,v={};v.types=f!==null?f.types:null,Ct.T=v;try{var N=a(u,r),V=Ct.S;V!==null&&V(v,N),gg(e,n,N)}catch(it){Td(e,n,it)}finally{f!==null&&v.types!==null&&(f.types=v.types),Ct.T=f}}else try{f=a(u,r),gg(e,n,f)}catch(it){Td(e,n,it)}}function gg(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){vg(e,n,r)},function(r){return Td(e,n,r)}):vg(e,n,a)}function vg(e,n,a){n.status="fulfilled",n.value=a,_g(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,mg(e,a)))}function Td(e,n,a){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,_g(n),n=n.next;while(n!==r)}e.action=null}function _g(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function xg(e,n){return n}function Sg(e,n){if(De){var a=fn.formState;if(a!==null){t:{var r=Ae;if(De){if(dn){e:{for(var u=dn,f=$i;u.nodeType!==8;){if(!f){u=null;break e}if(u=ea(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){dn=ea(u.nextSibling),r=u.data==="F!";break t}}hs(r)}r=!1}r&&(n=a[0])}}return a=ui(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:xg,lastRenderedState:n},a.queue=r,a=Fg.bind(null,Ae,r),r.dispatch=a,r=Ed(!1),f=Dd.bind(null,Ae,!1,r.queue),r=ui(),u={state:n,dispatch:null,action:e,pending:null},r.queue=u,a=d1.bind(null,Ae,u,f,a),u.dispatch=a,r.memoizedState=e,[n,a,!1]}function Mg(e){var n=Un();return yg(n,un,e)}function yg(e,n,a){if(n=yd(e,n,xg)[0],e=Fu(Ya)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=ml(n)}catch(v){throw v===kr?Cu:v}else r=n;n=Un();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(Ae.flags|=2048,qr(9,{destroy:void 0},h1.bind(null,u,a),null)),[r,f,e]}function h1(e,n){e.action=n}function bg(e){var n=Un(),a=un;if(a!==null)return yg(n,a,e);Un(),n=n.memoizedState,a=Un();var r=a.queue.dispatch;return a.memoizedState=e,[n,r,!1]}function qr(e,n,a,r){return e={tag:e,create:a,deps:r,inst:n,next:null},n=Ae.updateQueue,n===null&&(n=Iu(),Ae.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(r=a.next,a.next=e,e.next=r,n.lastEffect=e),e}function Eg(){return Un().memoizedState}function Hu(e,n,a,r){var u=ui();Ae.flags|=e,u.memoizedState=qr(1|n,{destroy:void 0},a,r===void 0?null:r)}function Gu(e,n,a,r){var u=Un();r=r===void 0?null:r;var f=u.memoizedState.inst;un!==null&&r!==null&&gd(r,un.memoizedState.deps)?u.memoizedState=qr(n,f,a,r):(Ae.flags|=e,u.memoizedState=qr(1|n,f,a,r))}function Tg(e,n){Hu(8390656,8,e,n)}function Ad(e,n){Gu(2048,8,e,n)}function p1(e){Ae.flags|=4;var n=Ae.updateQueue;if(n===null)n=Iu(),Ae.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function Ag(e){var n=Un().memoizedState;return p1({ref:n,nextImpl:e}),function(){if((Ke&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function wg(e,n){return Gu(4,2,e,n)}function Rg(e,n){return Gu(4,4,e,n)}function Cg(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Ng(e,n,a){a=a!=null?a.concat([e]):null,Gu(4,4,Cg.bind(null,n,e),a)}function wd(){}function Dg(e,n){var a=Un();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&gd(n,r[1])?r[0]:(a.memoizedState=[e,n],e)}function Ug(e,n){var a=Un();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&gd(n,r[1]))return r[0];if(r=e(),ur){Nt(!0);try{e()}finally{Nt(!1)}}return a.memoizedState=[r,n],r}function Rd(e,n,a){return a===void 0||(Wa&1073741824)!==0&&(Be&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=Vv(),Ae.lanes|=e,Ts|=e,a)}function Lg(e,n,a,r){return Li(a,n)?a:xs.current!==null?(e=Rd(e,a,r),Li(e,n)||(Pn=!0),e):(Wa&106)===0||(Wa&1073741824)!==0&&(Be&261930)===0?(Pn=!0,e.memoizedState=a):(e=Vv(),Ae.lanes|=e,Ts|=e,n)}function Og(e,n,a,r,u){var f=Xt.p;Xt.p=f!==0&&8>f?f:8;var v=Ct.T,N={};N.types=v!==null?v.types:null,Ct.T=N,Dd(e,!1,n,a);try{var V=u(),it=Ct.S;if(it!==null&&it(N,V),V!==null&&typeof V=="object"&&typeof V.then=="function"){var mt=u1(V,r);gl(e,n,mt,Bi(e))}else gl(e,n,r,Bi(e))}catch(Et){gl(e,n,{then:function(){},status:"rejected",reason:Et},Bi())}finally{Xt.p=f,v!==null&&N.types!==null&&(v.types=N.types),Ct.T=v}}function m1(){}function Cd(e,n,a,r){if(e.tag!==5)throw Error(s(476));var u=Pg(e).queue;Og(e,u,n,Me,a===null?m1:function(){return zg(e),a(r)})}function Pg(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:Me,baseState:Me,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ya,lastRenderedState:Me},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ya,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function zg(e){var n=Pg(e);n.next===null&&(n=e.alternate.memoizedState),gl(e,n.next.queue,{},Bi())}function Nd(){return Kn(ho)}function Ig(){return Un().memoizedState}function Bg(){return Un().memoizedState}function g1(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=Bi();e=vs(a);var r=_s(n,e,a);r!==null&&(wi(r,n,a),cl(r,n,a)),n={cache:ad()},e.payload=n;return}n=n.return}}function v1(e,n,a){var r=Bi();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Vu(e)?Hg(n,a):(a=jf(e,n,a,r),a!==null&&(wi(a,e,r),Gg(a,n,r)))}function Fg(e,n,a){var r=Bi();gl(e,n,a,r)}function gl(e,n,a,r){var u={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Vu(e))Hg(n,u);else{var f=e.alternate;if(e.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var v=n.lastRenderedState,N=f(v,a);if(u.hasEagerState=!0,u.eagerState=N,Li(N,v))return xu(e,n,u,0),fn===null&&_u(),!1}catch{}finally{}if(a=jf(e,n,u,r),a!==null)return wi(a,e,r),Gg(a,n,r),!0}return!1}function Dd(e,n,a,r){if(r={lane:2,revertLane:Mh(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Vu(e)){if(n)throw Error(s(479))}else n=jf(e,a,r,2),n!==null&&wi(n,e,2)}function Vu(e){var n=e.alternate;return e===Ae||n!==null&&n===Ae}function Hg(e,n){Wr=Pu=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function Gg(e,n,a){if((a&4194048)!==0){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,Sn(e,a)}}var ku={readContext:Kn,use:Bu,useCallback:Nn,useContext:Nn,useEffect:Nn,useImperativeHandle:Nn,useLayoutEffect:Nn,useInsertionEffect:Nn,useMemo:Nn,useReducer:Nn,useRef:Nn,useState:Nn,useDebugValue:Nn,useDeferredValue:Nn,useTransition:Nn,useSyncExternalStore:Nn,useId:Nn,useHostTransitionStatus:Nn,useFormState:Nn,useActionState:Nn,useOptimistic:Nn,useMemoCache:Nn,useCacheRefresh:Nn,useEffectEvent:Nn},Vg={readContext:Kn,use:Bu,useCallback:function(e,n){return ui().memoizedState=[e,n===void 0?null:n],e},useContext:Kn,useEffect:Tg,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,Hu(4194308,4,Cg.bind(null,n,e),a)},useLayoutEffect:function(e,n){return Hu(4194308,4,e,n)},useInsertionEffect:function(e,n){Hu(4,2,e,n)},useMemo:function(e,n){var a=ui();n=n===void 0?null:n;var r=e();if(ur){Nt(!0);try{e()}finally{Nt(!1)}}return a.memoizedState=[r,n],r},useReducer:function(e,n,a){var r=ui();if(a!==void 0){var u=a(n);if(ur){Nt(!0);try{a(n)}finally{Nt(!1)}}}else u=n;return r.memoizedState=r.baseState=u,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:u},r.queue=e,e=e.dispatch=v1.bind(null,Ae,e),[r.memoizedState,e]},useRef:function(e){var n=ui();return e={current:e},n.memoizedState=e},useState:function(e){e=Ed(e);var n=e.queue,a=Fg.bind(null,Ae,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:wd,useDeferredValue:function(e,n){var a=ui();return Rd(a,e,n)},useTransition:function(){var e=Ed(!1);return e=Og.bind(null,Ae,e.queue,!0,!1),ui().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var r=Ae,u=ui();if(De){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),fn===null)throw Error(s(349));(Be&127)!==0||ug(r,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,Tg(fg.bind(null,r,f,e),[e]),r.flags|=2048,qr(9,{destroy:void 0},cg.bind(null,r,f,a,n),null),a},useId:function(){var e=ui(),n=fn.identifierPrefix;if(De){var a=ya,r=Ma;a=(r&~(1<<32-Yt(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=zu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=c1++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:Nd,useFormState:Sg,useActionState:Sg,useOptimistic:function(e){var n=ui();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Dd.bind(null,Ae,!0,a),a.dispatch=n,[e,n]},useMemoCache:Md,useCacheRefresh:function(){return ui().memoizedState=g1.bind(null,Ae)},useEffectEvent:function(e){var n=ui(),a={impl:e};return n.memoizedState=a,function(){if((Ke&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},kg={readContext:Kn,use:Bu,useCallback:Dg,useContext:Kn,useEffect:Ad,useImperativeHandle:Ng,useInsertionEffect:wg,useLayoutEffect:Rg,useMemo:Ug,useReducer:Fu,useRef:Eg,useState:function(){return Fu(Ya)},useDebugValue:wd,useDeferredValue:function(e,n){var a=Un();return Lg(a,un.memoizedState,e,n)},useTransition:function(){var e=Fu(Ya)[0],n=Un().memoizedState;return[typeof e=="boolean"?e:ml(e),n]},useSyncExternalStore:lg,useId:Ig,useHostTransitionStatus:Nd,useFormState:Mg,useActionState:Mg,useOptimistic:function(e,n){var a=Un();return pg(a,un,e,n)},useMemoCache:Md,useCacheRefresh:Bg,useEffectEvent:Ag},_1={readContext:Kn,use:Bu,useCallback:Dg,useContext:Kn,useEffect:Ad,useImperativeHandle:Ng,useInsertionEffect:wg,useLayoutEffect:Rg,useMemo:Ug,useReducer:bd,useRef:Eg,useState:function(){return bd(Ya)},useDebugValue:wd,useDeferredValue:function(e,n){var a=Un();return un===null?Rd(a,e,n):Lg(a,un.memoizedState,e,n)},useTransition:function(){var e=bd(Ya)[0],n=Un().memoizedState;return[typeof e=="boolean"?e:ml(e),n]},useSyncExternalStore:lg,useId:Ig,useHostTransitionStatus:Nd,useFormState:bg,useActionState:bg,useOptimistic:function(e,n){var a=Un();return un!==null?pg(a,un,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Md,useCacheRefresh:Bg,useEffectEvent:Ag};function Ud(e,n,a,r){n=e.memoizedState,a=a(r,n),a=a==null?n:x({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Ld={enqueueSetState:function(e,n,a){e=e._reactInternals;var r=Bi(),u=vs(r);u.payload=n,a!=null&&(u.callback=a),n=_s(e,u,r),n!==null&&(wi(n,e,r),cl(n,e,r))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var r=Bi(),u=vs(r);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=_s(e,u,r),n!==null&&(wi(n,e,r),cl(n,e,r))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=Bi(),r=vs(a);r.tag=2,n!=null&&(r.callback=n),n=_s(e,r,a),n!==null&&(wi(n,e,a),cl(n,e,a))}};function Xg(e,n,a,r,u,f,v){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,f,v):n.prototype&&n.prototype.isPureReactComponent?!nl(a,r)||!nl(u,f):!0}function Wg(e,n,a,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==e&&Ld.enqueueReplaceState(n,n.state,null)}function cr(e,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(e=e.defaultProps){a===n&&(a=x({},a));for(var u in e)a[u]===void 0&&(a[u]=e[u])}return a}function Yg(e){vu(e)}function qg(e){console.error(e)}function Zg(e){vu(e)}function Xu(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function jg(e,n,a){try{var r=e.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function Od(e,n,a){return a=vs(a),a.tag=3,a.payload={element:null},a.callback=function(){Xu(e,n)},a}function Kg(e){return e=vs(e),e.tag=3,e}function Qg(e,n,a,r){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=r.value;e.payload=function(){return u(f)},e.callback=function(){jg(n,a,r)}}var v=a.stateNode;v!==null&&typeof v.componentDidCatch=="function"&&(e.callback=function(){jg(n,a,r),typeof u!="function"&&(As===null?As=new Set([this]):As.add(this));var N=r.stack;this.componentDidCatch(r.value,{componentStack:N!==null?N:""})})}function x1(e,n,a,r,u){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&nr(n,a,u,!0),a=Qn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return ii===null?fc():a.alternate===null&&Dn===0&&(Dn=3),a.flags&=-257,a.flags|=65536,a.lanes=u,r===Nu?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),_h(e,r,u)),!1;case 22:return a.flags|=65536,r===Nu?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),_h(e,r,u)),!1}throw Error(s(435,a.tag))}return _h(e,r,u),fc(),!1}if(De)return n=Qn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,r!==td&&(e=Error(s(422),{cause:r}),sl(Ki(e,a)))):(r!==td&&(n=Error(s(423),{cause:r}),sl(Ki(n,a))),e=e.current.alternate,e.flags|=65536,u&=-u,e.lanes|=u,r=Ki(r,a),u=Od(e.stateNode,r,u),cd(e,u),Dn!==4&&(Dn=2)),!1;var f=Error(s(520),{cause:r});if(f=Ki(f,a),El===null?El=[f]:El.push(f),Dn!==4&&(Dn=2),n===null)return!0;r=Ki(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=u&-u,a.lanes|=e,e=Od(a.stateNode,r,e),cd(a,e),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(As===null||!As.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=Kg(u),Qg(u,e,a,r),cd(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Pd=Error(s(461)),Pn=!1;function Bn(e,n,a,r){n.child=e===null?eg(n,null,a,r):lr(n,e.child,a,r)}function Jg(e,n,a,r,u){a=a.render;var f=n.ref;if("ref"in r){var v={};for(var N in r)N!=="ref"&&(v[N]=r[N])}else v=r;return ir(n),r=vd(e,n,a,v,f,u),N=_d(),e!==null&&!Pn?(xd(e,n,u),qa(e,n,u)):(De&&N&&bu(n),n.flags|=1,Bn(e,n,r,u),n.child)}function $g(e,n,a,r,u){if(e===null){var f=a.type;return typeof f=="function"&&!Kf(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,tv(e,n,f,r,u)):(e=Mu(a.type,null,r,n,n.mode,u),e.ref=n.ref,e.return=n,n.child=e)}if(f=e.child,!kd(e,u)){var v=f.memoizedProps;if(a=a.compare,a=a!==null?a:nl,a(v,r)&&e.ref===n.ref)return qa(e,n,u)}return n.flags|=1,e=Ga(f,r),e.ref=n.ref,e.return=n,n.child=e}function tv(e,n,a,r,u){if(e!==null){var f=e.memoizedProps;if(nl(f,r)&&e.ref===n.ref)if(Pn=!1,n.pendingProps=r=f,kd(e,u))(e.flags&131072)!==0&&(Pn=!0);else return n.lanes=e.lanes,qa(e,n,u)}return zd(e,n,a,r,u)}function ev(e,n,a,r){var u=r.children,f=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,e!==null){for(r=n.child=e.child,u=0;r!==null;)u=u|r.lanes|r.childLanes,r=r.sibling;r=u&~f}else r=0,n.child=null;return nv(e,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ru(n,f!==null?f.cachePool:null),f!==null?ag(n,f):dd(),sg(n);else return r=n.lanes=536870912,nv(e,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(Ru(n,f.cachePool),ag(n,f),Ms(),n.memoizedState=null):(e!==null&&Ru(n,null),dd(),Ms());return Bn(e,n,u,a),n.child}function vl(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function nv(e,n,a,r,u){var f=rd();return f=f===null?null:{parent:Ln._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},e!==null&&Ru(n,null),dd(),sg(n),e!==null&&nr(e,n,r,!0),n.childLanes=u,null}function Wu(e,n){return n=Yu({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function iv(e,n,a){return lr(n,e.child,null,a),e=Wu(n,n.pendingProps),e.flags|=2,Oi(n),n.memoizedState=null,e}function S1(e,n,a){var r=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(De){if(r.mode==="hidden")return e=Wu(n,r),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},vl(null,e);if(pd(n),(e=dn)?(e=C_(e,$i),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:fs!==null?{id:Ma,overflow:ya}:null,retryLane:536870912,hydrationErrors:null},a=H0(e),a.return=n,n.child=a,Xn=n,dn=null)):e=null,e===null)throw hs(n);return n.lanes=536870912,null}return Wu(n,r)}var f=e.memoizedState;if(f!==null){var v=f.dehydrated;if(pd(n),u)if(n.flags&256)n.flags&=-257,n=iv(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(s(558));else if(Pn||nr(e,n,a,!1),u=(a&e.childLanes)!==0,Pn||u){if(xs.current===null){if(r=fn,r!==null&&(v=wn(r,a),v!==0&&v!==f.retryLane))throw f.retryLane=v,Js(e,v),wi(r,e,v),Pd;fc()}n=iv(e,n,a)}else e=f.treeContext,dn=ea(v.nextSibling),Xn=n,De=!0,ds=null,$i=!1,e!==null&&k0(n,e),n=Wu(n,r),n.flags|=134221824;return n}return e=Ga(e.child,{mode:r.mode,children:r.children}),e.ref=n.ref,n.child=e,e.return=n,e}function Zr(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function zd(e,n,a,r,u){return ir(n),a=vd(e,n,a,r,void 0,u),r=_d(),e!==null&&!Pn?(xd(e,n,u),qa(e,n,u)):(De&&r&&bu(n),n.flags|=1,Bn(e,n,a,u),n.child)}function av(e,n,a,r,u,f){return ir(n),n.updateQueue=null,a=og(n,r,a,u),rg(e),r=_d(),e!==null&&!Pn?(xd(e,n,f),qa(e,n,f)):(De&&r&&bu(n),n.flags|=1,Bn(e,n,a,f),n.child)}function sv(e,n,a,r,u){if(ir(n),n.stateNode===null){var f=Br,v=a.contextType;typeof v=="object"&&v!==null&&(f=Kn(v)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=Ld,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},ld(n),v=a.contextType,f.context=typeof v=="object"&&v!==null?Kn(v):Br,f.state=n.memoizedState,v=a.getDerivedStateFromProps,typeof v=="function"&&(Ud(n,a,v,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(v=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),v!==f.state&&Ld.enqueueReplaceState(f,f.state,null),dl(n,r,f,u),fl(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(e===null){f=n.stateNode;var N=n.memoizedProps,V=cr(a,N);f.props=V;var it=f.context,mt=a.contextType;v=Br,typeof mt=="object"&&mt!==null&&(v=Kn(mt));var Et=a.getDerivedStateFromProps;mt=typeof Et=="function"||typeof f.getSnapshotBeforeUpdate=="function",N=n.pendingProps!==N,mt||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(N||it!==v)&&Wg(n,f,r,v),gs=!1;var $=n.memoizedState;f.state=$,dl(n,r,f,u),fl(),it=n.memoizedState,N||$!==it||gs?(typeof Et=="function"&&(Ud(n,a,Et,r),it=n.memoizedState),(V=gs||Xg(n,a,V,r,$,it,v))?(mt||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=it),f.props=r,f.state=it,f.context=v,r=V):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,ud(e,n),v=n.memoizedProps,mt=cr(a,v),f.props=mt,Et=n.pendingProps,$=f.context,it=a.contextType,V=Br,typeof it=="object"&&it!==null&&(V=Kn(it)),N=a.getDerivedStateFromProps,(it=typeof N=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(v!==Et||$!==V)&&Wg(n,f,r,V),gs=!1,$=n.memoizedState,f.state=$,dl(n,r,f,u),fl();var ht=n.memoizedState;v!==Et||$!==ht||gs||e!==null&&e.dependencies!==null&&Au(e.dependencies)?(typeof N=="function"&&(Ud(n,a,N,r),ht=n.memoizedState),(mt=gs||Xg(n,a,mt,r,$,ht,V)||e!==null&&e.dependencies!==null&&Au(e.dependencies))?(it||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,ht,V),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,ht,V)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||v===e.memoizedProps&&$===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||v===e.memoizedProps&&$===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=ht),f.props=r,f.state=ht,f.context=V,r=mt):(typeof f.componentDidUpdate!="function"||v===e.memoizedProps&&$===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||v===e.memoizedProps&&$===e.memoizedState||(n.flags|=1024),r=!1)}return f=r,Zr(e,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,e!==null&&r?(n.child=lr(n,e.child,null,u),n.child=lr(n,null,a,u)):Bn(e,n,a,u),n.memoizedState=f.state,e=n.child):e=qa(e,n,u),e}function rv(e,n,a,r){return tr(),n.flags|=256,Bn(e,n,a,r),n.child}var Id={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Bd(e){return{baseLanes:e,cachePool:j0()}}function Fd(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=Ii),e}function ov(e,n,a){var r=n.pendingProps,u=!1,f=(n.flags&128)!==0,v;if((v=f)||(v=e!==null&&e.memoizedState===null?!1:(Jn.current&2)!==0),v&&(u=!0,n.flags&=-129),v=(n.flags&32)!==0,n.flags&=-33,e===null){if(De){if(u?Ss(n):Ms(),(e=dn)?(e=C_(e,$i),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:fs!==null?{id:Ma,overflow:ya}:null,retryLane:536870912,hydrationErrors:null},a=H0(e),a.return=n,n.child=a,Xn=n,dn=null)):e=null,e===null)throw hs(n);return Bh(e)?n.lanes=32:n.lanes=536870912,null}return f=r.children,r=r.fallback,u?(Ms(),u=n.mode,f=Yu({mode:"hidden",children:f},u),r=$s(r,u,a,null),f.return=n,r.return=n,f.sibling=r,n.child=f,r=n.child,r.memoizedState=Bd(a),r.childLanes=Fd(e,v,a),n.memoizedState=Id,vl(null,r)):(Ss(n),Hd(n,f))}var N=e.memoizedState;if(N!==null){var V=N.dehydrated;if(V!==null)return M1(e,n,f,v,r,V,N,a)}return u?(Ms(),u=r.fallback,f=n.mode,N=e.child,V=N.sibling,r=Ga(N,{mode:"hidden",children:r.children}),r.subtreeFlags=N.subtreeFlags&1206910976,V!==null?u=Ga(V,u):(u=$s(u,f,a,null),u.flags|=2),u.return=n,r.return=n,r.sibling=u,n.child=r,vl(null,r),r=n.child,u=e.child.memoizedState,u===null?u=Bd(a):(f=u.cachePool,f!==null?(N=Ln._currentValue,f=f.parent!==N?{parent:N,pool:N}:f):f=j0(),u={baseLanes:u.baseLanes|a,cachePool:f}),r.memoizedState=u,r.childLanes=Fd(e,v,a),n.memoizedState=Id,vl(e.child,r)):(Ss(n),a=e.child,e=a.sibling,a=Ga(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,e!==null&&(v=n.deletions,v===null?(n.deletions=[e],n.flags|=16):v.push(e)),n.child=a,n.memoizedState=null,a)}function Hd(e,n){return n=Yu({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function Yu(e,n){return e=bi(22,e,null,n),e.lanes=0,e}function qu(e,n,a){return lr(n,e.child,null,a),e=Hd(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function M1(e,n,a,r,u,f,v,N){if(a)return n.flags&256?(Ss(n),n.flags&=-257,qu(e,n,N)):n.memoizedState!==null?(Ms(),n.child=e.child,n.flags|=128,null):(Ms(),f=u.fallback,v=n.mode,u=Yu({mode:"visible",children:u.children},v),f=$s(f,v,N,null),f.flags|=2,u.return=n,f.return=n,u.sibling=f,n.child=u,lr(n,e.child,null,N),u=n.child,u.memoizedState=Bd(N),u.childLanes=Fd(e,r,N),n.memoizedState=Id,vl(null,u));if(Ss(n),Bh(f)){if(r=f.nextSibling&&f.nextSibling.dataset,r)var V=r.dgst;return r=V,r!==""&&(u=Error(s(419)),u.stack="",u.digest=r,sl({value:u,source:null,stack:null})),qu(e,n,N)}if(Pn||nr(e,n,N,!1),r=(N&e.childLanes)!==0,Pn||r){if(xs.current!==null)return qu(e,n,N);if(r=fn,r!==null&&(u=wn(r,N),u!==0&&u!==v.retryLane))throw v.retryLane=u,Js(e,u),wi(r,e,u),Pd;return Ih(f)||fc(),qu(e,n,N)}return Ih(f)?(n.flags|=192,n.child=e.child,null):(e=v.treeContext,dn=ea(f.nextSibling),Xn=n,De=!0,ds=null,$i=!1,e!==null&&k0(n,e),n=Hd(n,u.children),n.flags|=134221824,n)}function lv(e,n,a){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),Tu(e.return,n,a)}function uv(e){for(var n=null;e!==null;){var a=e.alternate;a!==null&&Ou(a)===null&&(n=e),e=e.sibling}return n}function Zu(e,n,a,r,u,f){var v=e.memoizedState;v===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:u,treeForkCount:f}:(v.isBackwards=n,v.rendering=null,v.renderingStartTime=0,v.last=r,v.tail=a,v.tailMode=u,v.treeForkCount=f)}function Gd(e){var n=e.child;for(e.child=null;n!==null;){var a=n.sibling;n.sibling=e.child,e.child=n,n=a}}function Vd(e,n,a){var r=n.pendingProps,u=r.revealOrder,f=r.tail;r=r.children;var v=Jn.current;if(n.flags&128)return hl(n,v),null;var N=(v&2)!==0;if(N?(v=v&1|2,n.flags|=128):v&=1,hl(n,v),u==="backwards"&&e!==null?(Gd(e),Bn(e,n,r,a),Gd(e)):Bn(e,n,r,a),r=De?al:0,!N&&e!==null&&(e.flags&128)!==0)t:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&lv(e,a,n);else if(e.tag===19)lv(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break t;for(;e.sibling===null;){if(e.return===null||e.return===n)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(u){case"backwards":a=uv(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,Gd(n)),Zu(n,!0,u,null,f,r);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(e=u.alternate,e!==null&&Ou(e)===null){n.child=u;break}e=u.sibling,u.sibling=a,a=u,u=e}Zu(n,!0,a,null,f,r);break;case"together":Zu(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=uv(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),Zu(n,!1,u,a,f,r)}return n.child}function cv(e,n,a){var r=n.pendingProps;return ps(n,n.type,r.value),Bn(e,n,r.children,a),n.child}function qa(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),Ts|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(nr(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(s(153));if(n.child!==null){for(e=n.child,a=Ga(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=Ga(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function kd(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&Au(e)))}function y1(e,n,a){switch(n.tag){case 3:ae(n,n.stateNode.containerInfo),ps(n,Ln,e.memoizedState.cache),tr();break;case 27:case 5:Xe(n);break;case 4:ae(n,n.stateNode.containerInfo);break;case 10:ps(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,pd(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return Ss(n),n.flags|=128,null;r=nr(e,n,a,!1);var u=n.child.childLanes;return r||(a&u)!==0?ov(e,n,a):(Ss(n),e=qa(e,n,a),e!==null?e.sibling:null)}Ss(n);break;case 19:if(n.flags&128)return Vd(e,n,a);if(u=(e.flags&128)!==0,r=(a&n.childLanes)!==0,r||(nr(e,n,a,!1),r=(a&n.childLanes)!==0),u){if(r)return Vd(e,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),hl(n,Jn.current),r)break;return null;case 22:return n.lanes=0,ev(e,n,a,n.pendingProps);case 24:ps(n,Ln,e.memoizedState.cache)}return qa(e,n,a)}function fv(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)Pn=!0;else{if(!kd(e,a)&&(n.flags&128)===0)return Pn=!1,y1(e,n,a);Pn=(e.flags&131072)!==0}else Pn=!1,De&&(n.flags&1048576)!==0&&V0(n,al,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(e=rr(n.elementType),n.type=e,typeof e=="function")Kf(e)?(r=cr(e,r),n.tag=1,n=sv(null,n,e,r,a)):(n.tag=0,n=zd(null,n,e,r,a));else{if(e!=null){var u=e.$$typeof;if(u===k){n.tag=11,n=Jg(null,n,e,r,a);break t}else if(u===tt){n.tag=14,n=$g(null,n,e,r,a);break t}else if(u===q){n.tag=10,n.type=e,n=cv(null,n,a);break t}}throw n=kt(e)||e,Error(s(306,n,""))}}return n;case 0:return zd(e,n,n.type,n.pendingProps,a);case 1:return r=n.type,u=cr(r,n.pendingProps),sv(e,n,r,u,a);case 3:t:{if(ae(n,n.stateNode.containerInfo),e===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;u=f.element,ud(e,n),dl(n,r,null,a);var v=n.memoizedState;if(r=v.cache,ps(n,Ln,r),r!==f.cache&&id(n,[Ln],a,!0),fl(),r=v.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:v.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=rv(e,n,r,a);break t}else if(r!==u){u=Ki(Error(s(424)),n),sl(u),n=rv(e,n,r,a);break t}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(dn=ea(e.firstChild),Xn=n,De=!0,ds=null,$i=!0,a=eg(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(tr(),r===u){n=qa(e,n,a);break t}Bn(e,n,r,a)}n=n.child}return n;case 26:return Zr(e,n),e===null?(a=z_(n.type,null,n.pendingProps,null))?n.memoizedState=a:De||(n.stateNode=m_(n.type,n.pendingProps,Ut.current,n)):n.memoizedState=z_(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return Xe(n),e===null&&De&&(r=n.stateNode=U_(n.type,n.pendingProps,Ut.current),Xn=n,$i=!0,u=dn,Cs(n.type)?(Fh=u,dn=ea(r.firstChild)):dn=u),Bn(e,n,n.pendingProps.children,a),Zr(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&De&&((u=r=dn)&&(r=gy(r,n.type,n.pendingProps,$i),r!==null?(n.stateNode=r,Xn=n,dn=ea(r.firstChild),$i=!1,u=!0):u=!1),u||hs(n)),Xe(n),u=n.type,f=n.pendingProps,v=e!==null?e.memoizedProps:null,r=f.children,Nh(u,f)?r=null:v!==null&&Nh(u,v)&&(n.flags|=32),n.memoizedState!==null&&(u=vd(e,n,f1,null,null,a),ho._currentValue=u),Zr(e,n),Bn(e,n,r,a),n.child;case 6:return e===null&&De&&((e=a=dn)&&(a=vy(a,n.pendingProps,$i),a!==null?(n.stateNode=a,Xn=n,dn=null,e=!0):e=!1),e||hs(n)),null;case 13:return ov(e,n,a);case 4:return ae(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=lr(n,null,r,a):Bn(e,n,r,a),n.child;case 11:return Jg(e,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,Zr(e,n),Bn(e,n,r,a),n.child;case 8:return Bn(e,n,n.pendingProps.children,a),n.child;case 12:return Bn(e,n,n.pendingProps.children,a),n.child;case 10:return cv(e,n,a);case 9:return u=n.type._context,r=n.pendingProps.children,ir(n),u=Kn(u),r=r(u),n.flags|=1,Bn(e,n,r,a),n.child;case 14:return $g(e,n,n.type,n.pendingProps,a);case 15:return tv(e,n,n.type,n.pendingProps,a);case 19:return Vd(e,n,a);case 31:return S1(e,n,a);case 22:return ev(e,n,a,n.pendingProps);case 24:return ir(n),r=Kn(Ln),e===null?(u=rd(),u===null&&(u=fn,f=ad(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:r,cache:u},ld(n),ps(n,Ln,u)):((e.lanes&a)!==0&&(ud(e,n),dl(n,null,null,a),fl()),u=e.memoizedState,f=n.memoizedState,u.parent!==r?(u={parent:r,cache:r},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),ps(n,Ln,r)):(r=f.cache,ps(n,Ln,r),r!==u.cache&&id(n,[Ln],a,!0))),Bn(e,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=e===null?18882560:18874368:De&&bu(n),e!==null&&e.memoizedProps.name!==r.name?n.flags|=4194816:Zr(e,n),Bn(e,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Za(e){e.flags|=4}function Xd(e,n,a,r,u){var f;if((f=(e.mode&32)!==0)&&(f=a===null?H_(n,r):H_(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),f){if(e.flags|=16777216,(u&335544128)===u)if(e.stateNode.complete)e.flags|=8192;else if(Yv())e.flags|=8192;else throw or=Nu,od}else e.flags&=-16777217}function dv(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!G_(n))if(Yv())e.flags|=8192;else throw or=Nu,od}function ju(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?le():536870912,e.lanes|=n,$r|=n)}function _l(e,n){if(!De)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null}}function hn(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,r=0;if(n)for(var u=e.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags&1206910976,r|=u.flags&1206910976,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags,r|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=r,e.childLanes=a,n}function b1(e,n,a){var r=n.pendingProps;switch($f(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return hn(n),null;case 1:return hn(n),null;case 3:return a=n.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),Xa(Ln),Y(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(Gr(n)?Za(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,ed())),hn(n),null;case 26:var u=n.type,f=n.memoizedState;return e===null?(Za(n),f!==null?(hn(n),dv(n,f)):(hn(n),Xd(n,u,null,r,a))):f?f!==e.memoizedState?(Za(n),hn(n),dv(n,f)):(hn(n),n.flags&=-16777217):(e=e.memoizedProps,e!==r&&Za(n),hn(n),Xd(n,u,e,r,a)),null;case 27:if(Le(n),a=Ut.current,u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&Za(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return hn(n),n.subtreeFlags&=-33554433,null}e=Qe.current,Gr(n)?X0(n):(e=U_(u,r,a),n.stateNode=e,Za(n))}return hn(n),n.subtreeFlags&=-33554433,null;case 5:if(Le(n),u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&Za(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return hn(n),n.subtreeFlags&=-33554433,null}if(f=Qe.current,Gr(n))X0(n);else{var v=Cl(Ut.current);switch(f){case 1:f=v.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=v.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=v.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=v.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=v.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?v.createElement("select",{is:r.is}):v.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?v.createElement(u,{is:r.is}):v.createElement(u)}}f[Rn]=n,f[jn]=r;t:for(v=n.child;v!==null;){if(v.tag===5||v.tag===6)f.appendChild(v.stateNode);else if(v.tag!==4&&v.tag!==27&&v.child!==null){v.child.return=v,v=v.child;continue}if(v===n)break t;for(;v.sibling===null;){if(v.return===null||v.return===n)break t;v=v.return}v.sibling.return=v.return,v=v.sibling}n.stateNode=f;t:switch(ti(f,u,r),u){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&Za(n)}}return hn(n),n.subtreeFlags&=-33554433,Xd(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==r&&Za(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(e=Ut.current,Gr(n)){if(e=n.stateNode,a=n.memoizedProps,r=null,u=Xn,u!==null)switch(u.tag){case 27:case 5:r=u.memoizedProps}e[Rn]=n,e=!!(e.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||f_(e.nodeValue,a)),e||hs(n,!0)}else e=Cl(e).createTextNode(r),e[Rn]=n,n.stateNode=e}return hn(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(r=Gr(n),a!==null){if(e===null){if(!r)throw Error(s(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(557));e[Rn]=n}else tr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;hn(n),e=!1}else a=ed(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(Oi(n),n):(Oi(n),null);if((n.flags&128)!==0)throw Error(s(558))}return hn(n),null;case 13:if(r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(u=Gr(n),r!==null&&r.dehydrated!==null){if(e===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[Rn]=n}else tr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;hn(n),u=!1}else u=ed(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(Oi(n),n):(Oi(n),null)}return Oi(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,e=e!==null&&e.memoizedState!==null,a&&(r=n.child,u=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(u=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==u&&(r.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),ju(n,n.updateQueue),hn(n),null);case 4:return Y(),e===null&&Th(n.stateNode.containerInfo),n.flags|=67108864,hn(n),null;case 10:return Xa(n.type),hn(n),null;case 19:if(md(n),r=n.memoizedState,r===null)return hn(n),null;if(u=(n.flags&128)!==0,f=r.rendering,f===null)if(u)_l(r,!1);else{if(Dn!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(f=Ou(e),f!==null){for(n.flags|=128,_l(r,!1),e=f.updateQueue,n.updateQueue=e,ju(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)F0(a,e),a=a.sibling;return hl(n,Jn.current&1|2),De&&Va(n,r.treeForkCount),n.child}e=e.sibling}r.tail!==null&&_t()>oc&&(n.flags|=128,u=!0,_l(r,!1),n.lanes=4194304)}else{if(!u)if(e=Ou(f),e!==null){if(n.flags|=128,u=!0,e=e.updateQueue,n.updateQueue=e,ju(n,e),_l(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!f.alternate&&!De)return hn(n),null}else 2*_t()-r.renderingStartTime>oc&&a!==536870912&&(n.flags|=128,u=!0,_l(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(e=r.last,e!==null?e.sibling=f:n.child=f,r.last=f)}if(r.tail!==null){e=r.tail;t:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=_t(),e.sibling=null,f=Jn.current,f=u?f&1|2:f&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||De?hl(n,f):(a=f,$t(Qn,n),$t(Jn,a),ii===null&&(ii=n)),De&&Va(n,r.treeForkCount),e}return hn(n),null;case 22:case 23:return Oi(n),hd(),r=n.memoizedState!==null,e!==null?e.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(hn(n),n.subtreeFlags&6&&(n.flags|=8192)):hn(n),a=n.updateQueue,a!==null&&ju(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),e!==null&&be(sr),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Xa(Ln),hn(n),null;case 25:return null;case 30:return n.flags|=33554432,hn(n),null}throw Error(s(156,n.tag))}function E1(e,n){switch($f(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Xa(Ln),Y(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return Le(n),null;case 31:if(n.memoizedState!==null){if(Oi(n),n.alternate===null)throw Error(s(340));tr()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(Oi(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(s(340));tr()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return md(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return Y(),null;case 10:return Xa(n.type),null;case 22:case 23:return Oi(n),hd(),e!==null&&be(sr),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Xa(Ln),null;case 25:return null;default:return null}}function hv(e,n){switch($f(n),n.tag){case 3:Xa(Ln),Y();break;case 26:case 27:case 5:Le(n);break;case 4:Y();break;case 31:n.memoizedState!==null&&Oi(n);break;case 13:Oi(n);break;case 19:md(n);break;case 10:Xa(n.type);break;case 22:case 23:Oi(n),hd(),e!==null&&be(sr);break;case 24:Xa(Ln)}}function xl(e,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var u=r.next;a=u;do{if((a.tag&e)===e){r=void 0;var f=a.create,v=a.inst;r=f(),v.destroy=r}a=a.next}while(a!==u)}}catch(N){sn(n,n.return,N)}}function ys(e,n,a){try{var r=n.updateQueue,u=r!==null?r.lastEffect:null;if(u!==null){var f=u.next;r=f;do{if((r.tag&e)===e){var v=r.inst,N=v.destroy;if(N!==void 0){v.destroy=void 0,u=n;var V=a,it=N;try{it()}catch(mt){sn(u,V,mt)}}}r=r.next}while(r!==f)}}catch(mt){sn(n,n.return,mt)}}function pv(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{ig(n,a)}catch(r){sn(e,e.return,r)}}}function mv(e,n,a){a.props=cr(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(r){sn(e,n,r)}}function ba(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var u=e.stateNode,f=Fa(e.memoizedProps,u);(u.ref===null||u.ref.name!==f)&&(u.ref=y_(f)),r=u.ref;break;case 7:if(e.stateNode===null){var v=new Fi(e);g(e.child,!1,py,v,void 0,void 0),e.stateNode=v}r=e.stateNode;break;default:r=e.stateNode}typeof a=="function"?e.refCleanup=a(r):a.current=r}}catch(N){sn(e,n,N)}}function $n(e,n){var a=e.ref,r=e.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(u){sn(e,n,u)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){sn(e,n,u)}else a.current=null}function Ku(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var a=0;a<n.length;a++)R_(e.stateNode,n[a])}function gv(e){for(var n=e.return;n!==null&&(Yd(n)&&R_(e.stateNode,n.stateNode),!Wd(n));)n=n.return}function Sl(e){for(var n=e.return;n!==null&&(Yd(n)&&my(e.stateNode,n.stateNode),!Wd(n));)n=n.return}function Wd(e){return e.tag===5||e.tag===3||e.tag===27}function Yd(e){return e&&e.tag===7&&e.stateNode!==null}function qd(e){var n=e.type,a=e.memoizedProps,r=e.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(u){sn(e,e.return,u)}}function Zd(e,n,a){try{var r=e.stateNode;K1(r,e.type,a,n),r[jn]=n}catch(u){sn(e,e.return,u)}}function vv(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Cs(e.type)||e.tag===4}function jd(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||vv(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Cs(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Kd(e,n,a,r){var u=e.tag;if(u===5||u===6)u=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Sa)),Ku(e,r),ge=!0;else if(u!==4&&(u===27&&(Ku(e,r),r=null,Cs(e.type)&&(a=e.stateNode,n=null)),e=e.child,e!==null))for(Kd(e,n,a,r),e=e.sibling;e!==null;)Kd(e,n,a,r),e=e.sibling}function Qu(e,n,a,r){var u=e.tag;if(u===5||u===6)u=e.stateNode,n?a.insertBefore(u,n):a.appendChild(u),Ku(e,r),ge=!0;else if(u!==4&&(u===27&&(Ku(e,r),r=null,Cs(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(Qu(e,n,a,r),e=e.sibling;e!==null;)Qu(e,n,a,r),e=e.sibling}function _v(e){var n=e.stateNode,a=e.memoizedProps;try{for(var r=e.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);ti(n,r,a),n[Rn]=e,n[jn]=a}catch(f){sn(e,e.return,f)}}var Ju=!1,Pi=null;function xv(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Ju=!0)}var Ea=null;function Sv(){var e=Ea;return Ea=null,e}var Ei=0;function jr(e,n,a,r,u){return Ei=0,Mv(e.child,n,a,r,u)}function Mv(e,n,a,r,u){for(var f=!1;e!==null;){if(e.tag===5){var v=e.stateNode;if(r!==null){var N=Lh(v);r.push(N),N.view&&(f=!0)}else f||Lh(v).view&&(f=!0);Ju=!0,S_(v,Ei===0?n:n+"_"+Ei,a),Ei++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&u||Mv(e.child,n,a,r,u)&&(f=!0));e=e.sibling}return f}function Ta(e,n){for(;e!==null;)e.tag===5?M_(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||Ta(e.child,n)),e=e.sibling}function $u(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&($u(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=Ha(n.default,n.share),n!=="none"&&(jr(e,a,n,null,!1)||Ta(e.child,!1))}e=e.sibling}}function Qd(e,n){if(e.tag===30){var a=e.stateNode,r=e.memoizedProps,u=Fa(r,a),f=Ha(r.default,a.paired?r.share:r.enter);f!=="none"?jr(e,u,f,null,!1)?($u(e),a.paired||n||io(e,r.onEnter)):Ta(e.child,!1):$u(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Qd(e,n),e=e.sibling;else $u(e)}function Jd(e){if(Pi!==null&&Pi.size!==0){var n=Pi;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var u=n.get(r);if(u!==void 0){var f=Ha(a.default,a.share);if(f!=="none"&&(jr(e,r,f,null,!1)?(f=e.stateNode,u.paired=f,f.paired=u,io(e,a.onShare)):Ta(e.child,!1)),n.delete(r),n.size===0)break}}}Jd(e)}e=e.sibling}}}function $d(e){if(e.tag===30){var n=e.memoizedProps,a=Fa(n,e.stateNode),r=Pi!==null?Pi.get(a):void 0,u=Ha(n.default,r!==void 0?n.share:n.exit);u!=="none"&&(jr(e,a,u,null,!1)?r!==void 0?(u=e.stateNode,r.paired=u,u.paired=r,Pi.delete(a),io(e,n.onShare)):io(e,n.onExit):Ta(e.child,!1)),Pi!==null&&Jd(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)$d(e),e=e.sibling;else Pi!==null&&Jd(e)}function yv(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=Fa(n,e.stateNode);n=Ha(n.default,n.update),e.flags&=-5,n!=="none"&&jr(e,a,n,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&yv(e);e=e.sibling}}function th(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.stateNode;n.paired!==null&&(n.paired=null,Ta(e.child,!1))}th(e)}e=e.sibling}}function tc(e){if(e.tag===30)e.stateNode.paired=null,Ta(e.child,!1),th(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)tc(e),e=e.sibling;else th(e)}function bv(e){for(e=e.child;e!==null;)e.tag===30?Ta(e.child,!1):(e.subtreeFlags&33554432)!==0&&bv(e),e=e.sibling}function eh(e,n,a,r,u,f,v){for(var N=!1;n!==null;){if(n.tag===5){var V=n.stateNode;if(f!==null&&Ei<f.length){var it=f[Ei],mt=Lh(V);(it.view||mt.view)&&(N=!0);var Et;if(Et=(e.flags&4)===0)if(mt.clip)Et=!0;else{Et=it.rect;var $=mt.rect;Et=Et.y!==$.y||Et.x!==$.x||Et.height!==$.height||Et.width!==$.width}Et&&(e.flags|=4),mt.abs?mt=!it.abs:(it=it.rect,mt=mt.rect,mt=it.height!==mt.height||it.width!==mt.width),mt&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&S_(V,Ei===0?a:a+"_"+Ei,u),N&&(e.flags&4)!==0||(Ea===null&&(Ea=[]),Ea.push(V,Ei===0?r:r+"_"+Ei,n.memoizedProps)),Ei++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&v?e.flags|=n.flags&32:eh(e,n.child,a,r,u,f,v)&&(N=!0));n=n.sibling}return N}function Ev(e,n){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,r=e.stateNode,u=Fa(a,r),f=Ha(a.default,a.update),v;v=e.memoizedState,e.memoizedState=null,r=e;var N=e.child;Ei=0,u=eh(r,N,u,u,f,v,!1),(e.flags&4)!==0&&u&&io(e,a.onUpdate)}else(e.subtreeFlags&33554432)!==0&&Ev(e);e=e.sibling}}var Wn=!1,tn=!1,Aa=!1,nh=!1,Tv=typeof WeakSet=="function"?WeakSet:Set,Yn=null,wa=!1,Ml=!1,ec=!1,ih=!1;function T1(e,n,a){if(e=e.containerInfo,Rh=po,e=C0(e),kf(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else t:{r=(r=e.ownerDocument)&&r.defaultView||window;var u=r.getSelection&&r.getSelection();if(u&&u.rangeCount!==0){r=u.anchorNode;var f=u.anchorOffset,v=u.focusNode;u=u.focusOffset;try{r.nodeType,v.nodeType}catch{r=null;break t}var N=0,V=-1,it=-1,mt=0,Et=0,$=e,ht=null;e:for(;;){for(var jt;$!==r||f!==0&&$.nodeType!==3||(V=N+f),$!==v||u!==0&&$.nodeType!==3||(it=N+u),$.nodeType===3&&(N+=$.nodeValue.length),(jt=$.firstChild)!==null;)ht=$,$=jt;for(;;){if($===e)break e;if(ht===r&&++mt===f&&(V=N),ht===v&&++Et===u&&(it=N),(jt=$.nextSibling)!==null)break;$=ht,ht=$.parentNode}$=jt}r=V===-1||it===-1?null:{start:V,end:it}}else r=null}r=r||{start:0,end:0}}else r=null;for(Ch={focusedElem:e,selectionRange:r},po=!1,a=(a&335544064)===a,Yn=n,n=a?9270:1024;Yn!==null;){if(e=Yn,a&&(r=e.deletions,r!==null))for(f=0;f<r.length;f++)a&&$d(r[f]);if(e.alternate===null&&(e.flags&2)!==0)a&&xv(e),nc(a);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&$d(r),nc(a);continue}else if(r!==null&&r.memoizedState!==null){a&&xv(e),nc(a);continue}}r=e.child,(e.subtreeFlags&n)!==0&&r!==null?(r.return=e,Yn=r):(a&&yv(e),nc(a))}}Pi=null}function nc(e){for(;Yn!==null;){var n=Yn,a=e,r=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&r!==null){a=void 0,u=r.memoizedProps,r=r.memoizedState;var f=n.stateNode;try{var v=cr(n.type,u);a=f.getSnapshotBeforeUpdate(v,r),f.__reactInternalSnapshotBeforeUpdate=a}catch(N){sn(n,n.return,N)}}break;case 3:if((u&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)zh(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":zh(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=Fa(r.memoizedProps,r.stateNode),u=n.memoizedProps,u=Ha(u.default,u.update),u!=="none"&&jr(r,a,u,r.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,Yn=r;break}Yn=n.return}}function Av(e,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:Ra(e,a),r&4&&xl(5,a);break;case 1:if(Ra(e,a),r&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(v){sn(a,a.return,v)}else{var u=cr(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(u,n,e.__reactInternalSnapshotBeforeUpdate)}catch(v){sn(a,a.return,v)}}r&64&&pv(a),r&512&&ba(a,a.return);break;case 3:if(Ra(e,a),r&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{ig(e,n)}catch(v){sn(a,a.return,v)}}break;case 27:n===null&&r&4&&_v(a);case 26:case 5:Ra(e,a),n===null&&r&4&&qd(a),r&512&&ba(a,a.return);break;case 12:Ra(e,a);break;case 31:Ra(e,a),r&4&&Nv(e,a);break;case 13:Ra(e,a),r&4&&Dv(e,a),r&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=I1.bind(null,a),_y(e,a))));break;case 22:if(r=a.memoizedState!==null||Wn,!r){var f=n!==null&&n.memoizedState!==null||tn;n=Wn,u=tn,Wn=r,(tn=f)&&!u?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),fa(e,a,r)):Ra(e,a),Wn=n,tn=u}break;case 30:Ra(e,a),r&512&&ba(a,a.return);break;case 7:r&512&&ba(a,a.return);default:Ra(e,a)}}function ah(e,n){for(e=e.child;e!==null;)wv(e,n),e=e.sibling}function wv(e,n){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var u=e.stateNode,f=e.memoizedProps.style,v=f!=null&&f.hasOwnProperty("display")?f.display:null;u.style.display=v==null||typeof v=="boolean"?"":(""+v).trim()}}catch(V){sn(e,e.return,V)}sh(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,ge=!0}catch(V){sn(e,e.return,V)}break;case 18:try{var N=e.stateNode;n?x_(N,!0):x_(e.stateNode,!1)}catch(V){sn(e,e.return,V)}break;case 22:case 23:e.memoizedState===null&&ah(e,n);break;default:ah(e,n)}}function sh(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var a=e,r=n;switch(a.tag){case 4:wv(a,r);break t;case 22:a.memoizedState===null&&sh(a,r);break t;default:sh(a,r)}}e=e.sibling}}function Rv(e){var n=e.alternate;n!==null&&(e.alternate=null,Rv(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&Gt(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Mn=null,Ti=!1;function ua(e,n,a){for(a=a.child;a!==null;)Cv(e,n,a),a=a.sibling}function Cv(e,n,a){if(Vt&&typeof Vt.onCommitFiberUnmount=="function")try{Vt.onCommitFiberUnmount(Lt,a)}catch{}switch(a.tag){case 26:tn||$n(a,n),ua(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!tn&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:tn||$n(a,n),Sl(a);var r=Mn,u=Ti;Cs(a.type)&&(Mn=a.stateNode,Ti=!1),ua(e,n,a),L_(a.stateNode,a.type,a.memoizedProps),Mn=r,Ti=u;break;case 5:tn||$n(a,n),Sl(a);case 6:if(a.tag===6&&Sl(a),r=Mn,u=Ti,Mn=null,ua(e,n,a),Mn=r,Ti=u,Mn!==null)if(Ti)try{(Mn.nodeType===9?Mn.body:Mn.nodeName==="HTML"?Mn.ownerDocument.body:Mn).removeChild(a.stateNode),ge=!0}catch(f){sn(a,n,f)}else try{Mn.removeChild(a.stateNode),ge=!0}catch(f){sn(a,n,f)}break;case 18:Mn!==null&&(Ti?(e=Mn,__(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),mo(e)):__(Mn,a.stateNode));break;case 4:r=Mn,u=Ti,Mn=a.stateNode.containerInfo,Ti=!0,ua(e,n,a),Mn=r,Ti=u;break;case 0:case 11:case 14:case 15:ys(2,a,n),tn||ys(4,a,n),ua(e,n,a);break;case 1:tn||($n(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&mv(a,n,r)),ua(e,n,a);break;case 21:ua(e,n,a);break;case 22:tn=(r=tn)||a.memoizedState!==null,ua(e,n,a),tn=r;break;case 30:$n(a,n),ua(e,n,a);break;case 7:tn||$n(a,n),ua(e,n,a);break;default:ua(e,n,a)}}function Nv(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{mo(e)}catch(a){sn(n,n.return,a)}}}function Dv(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{mo(e)}catch(a){sn(n,n.return,a)}}function A1(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new Tv),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new Tv),n;default:throw Error(s(435,e.tag))}}function ic(e,n){var a=A1(e);n.forEach(function(r){if(!a.has(r)){a.add(r);var u=B1.bind(null,e,r);r.then(u,u)}})}function ci(e,n,a){var r=n.deletions;if(r!==null)for(var u=0;u<r.length;u++){var f=r[u],v=e,N=n,V=N;t:for(;V!==null;){switch(V.tag){case 27:if(Cs(V.type)){Mn=V.stateNode,Ti=!1;break t}break;case 5:Mn=V.stateNode,Ti=!1;break t;case 3:case 4:Mn=V.stateNode.containerInfo,Ti=!0;break t}V=V.return}if(Mn===null)throw Error(s(160));Cv(v,N,f),Mn=null,Ti=!1,v=f.alternate,v!==null&&(v.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Uv(n,e,a),n=n.sibling}var ca=null;function Uv(e,n,a){var r=e.alternate,u=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(u&4&&(r=e.updateQueue,r=r!==null?r.events:null,r!==null))for(var f=0;f<r.length;f++){var v=r[f];v.ref.impl=v.nextImpl}ci(n,e,a),fi(e),u&4&&(ys(3,e,e.return),xl(3,e),ys(5,e,e.return));break;case 1:ci(n,e,a),fi(e),u&512&&(tn||r===null||$n(r,r.return)),u&64&&Wn&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=ca,ci(n,e,a),fi(e),u&512&&(tn||r===null||$n(r,r.return)),u&4)if(u=r!==null?r.memoizedState:null,a=e.memoizedState,r===null)if(a===null)if(e.stateNode===null)if(Wn)e.stateNode=m_(e.type,e.memoizedProps,n.containerInfo,e);else{t:{n=e.type,a=e.memoizedProps,u=f.ownerDocument||f;e:switch(n){case"title":r=u.getElementsByTagName("title")[0],(!r||r[Ht]||r[Rn]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=u.createElement(n),u.head.insertBefore(r,u.querySelector("head > title"))),ti(r,n,a),r[Rn]=e,Wt(r),n=r;break t;case"link":if(f=F_("link","href",u).get(n+(a.href||""))){for(v=0;v<f.length;v++)if(r=f[v],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(v,1);break e}}r=u.createElement(n),ti(r,n,a),u.head.appendChild(r);break;case"meta":if(f=F_("meta","content",u).get(n+(a.content||""))){for(v=0;v<f.length;v++)if(r=f[v],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(v,1);break e}}r=u.createElement(n),ti(r,n,a),u.head.appendChild(r);break;default:throw Error(s(468,n))}r[Rn]=e,Wt(r),n=r}e.stateNode=n}else Wn||kh(f,e.type,e.stateNode);else e.stateNode=B_(f,a,e.memoizedProps);else u!==a?(u===null?(n=r.stateNode,n===null||tn||n.parentNode.removeChild(n)):u.count--,a===null?Wn||kh(f,e.type,e.stateNode):B_(f,a,e.memoizedProps)):a===null&&e.stateNode!==null&&Zd(e,e.memoizedProps,r.memoizedProps);break;case 27:ci(n,e,a),fi(e),u&512&&(tn||r===null||$n(r,r.return)),r!==null&&u&4&&Zd(e,e.memoizedProps,r.memoizedProps);break;case 5:if(f=Aa,Aa=!1,ci(n,e,a),Aa=f,fi(e),u&512&&(tn||r===null||$n(r,r.return)),e.flags&32){n=e.stateNode;try{Dr(n,""),ge=!0}catch(mt){sn(e,e.return,mt)}}u&4&&e.stateNode!=null&&(n=e.memoizedProps,Zd(e,n,r!==null?r.memoizedProps:n)),u&1024&&(nh=!0);break;case 6:if(ci(n,e,a),fi(e),u&4){if(e.stateNode===null)throw Error(s(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n,ge=!0}catch(mt){sn(e,e.return,mt)}}break;case 3:if(ge=!1,_c=null,f=ca,ca=Nl(n.containerInfo),ci(n,e,a),ca=f,fi(e),u&4&&r!==null&&r.memoizedState.isDehydrated)try{mo(n.containerInfo)}catch(mt){sn(e,e.return,mt)}nh&&(nh=!1,Lv(e)),ge=!1;break;case 4:u=Aa,Aa=Wn,r=js(),f=ca,ca=Nl(e.stateNode.containerInfo),ci(n,e,a),fi(e),ca=f,ge&&Ml&&(ec=!0),ge=r,Aa=u;break;case 12:ci(n,e,a),fi(e);break;case 31:ci(n,e,a),fi(e),u&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,ic(e,n)));break;case 13:ci(n,e,a),fi(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(rc=_t()),u&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,ic(e,n)));break;case 22:f=e.memoizedState!==null,v=r!==null&&r.memoizedState!==null;var N=Wn,V=tn,it=Aa;Wn=N||f,Aa=it||f,tn=V||v,ci(n,e,a),tn=V,Aa=it,Wn=N,fi(e),u&8192&&(n=e.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||r===null||v||Wn||tn||(n=v||tn,a=Wn,r=tn,Wn=f||Wn,tn=n,bs(e,2),Wn=a,tn=r),!f&&Aa||ah(e,f)),u&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,ic(e,a))));break;case 19:ci(n,e,a),fi(e),u&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,ic(e,n)));break;case 30:u&512&&(tn||r===null||$n(r,r.return)),u=js(),f=Ml,v=(a&335544064)===a,N=e.memoizedProps,Ml=v&&Ha(N.default,N.update)!=="none",ci(n,e,a),fi(e),v&&r!==null&&ge&&(e.flags|=4),Ml=f,ge=u;break;case 21:break;case 7:u&512&&(tn||r===null||$n(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:ci(n,e,a),fi(e)}}function fi(e){var n=e.flags;if(n&2){try{for(var a,r=e.return;r!==null;){if(vv(r)){a=r;break}r=r.return}r=null;for(var u=e.return;u!==null;){if(Yd(u)){var f=u.stateNode;r===null?r=[f]:r.push(f)}if(Wd(u))break;u=u.return}var v=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var N=a.stateNode,V=jd(e);Qu(e,V,N,v);break;case 5:var it=a.stateNode;a.flags&32&&(Dr(it,""),a.flags&=-33);var mt=jd(e);Qu(e,mt,it,v);break;case 3:case 4:var Et=a.stateNode.containerInfo,$=jd(e);Kd(e,$,Et,v);break;default:throw Error(s(161))}}catch(ht){sn(e,e.return,ht)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Lv(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;Lv(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,po=!0,n.reset(),po=!1),e=e.sibling}}function Kr(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Ov(n,e),n=n.sibling;else Ev(n)}function Ov(e,n){var a=e.alternate;if(a===null)Qd(e,!1);else switch(e.tag){case 3:if(ih=wa=!1,Sv(),Kr(n,e),!wa&&!ec){if(e=Ea,e!==null)for(var r=0;r<e.length;r+=3){a=e[r];var u=e[r+1];M_(a,e[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),ih=!0}Ea=null;break;case 5:Kr(n,e);break;case 4:r=wa,wa=!1,Kr(n,e),wa&&(ec=!0),wa=r;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?Qd(e,!1):Kr(n,e));break;case 30:r=wa,u=Sv(),wa=!1,Kr(n,e),wa&&(e.flags|=4);var f=e.memoizedProps,v=e.stateNode;n=Fa(f,v),v=Fa(a.memoizedProps,v);var N=Ha(f.default,f.update);N==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=e.child,Ei=0,n=eh(e,a,n,v,N,f,!0),Ei!==(f===null?0:f.length)&&(e.flags|=32)),(e.flags&4)!==0&&n?(io(e,e.memoizedProps.onUpdate),Ea=u):u!==null&&(u.push.apply(u,Ea),Ea=u),wa=(e.flags&32)!==0?!0:r;break;default:Kr(n,e)}}function Ra(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Av(e,n.alternate,n),n=n.sibling}function bs(e,n){for(e=e.child;e!==null;){var a=e,r=n;switch(a.tag){case 0:case 11:case 14:case 15:ys(4,a,a.return),bs(a,r);break;case 1:$n(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&mv(a,a.return,u),bs(a,r);break;case 27:(r&2)!==0&&L_(a.stateNode,a.type,a.memoizedProps);case 5:$n(a,a.return),a.tag!==5&&a.tag!==27||Sl(a),bs(a,r);break;case 6:Sl(a);break;case 26:$n(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||tn||u.parentNode.removeChild(u),bs(a,r);break;case 22:a.memoizedState===null&&bs(a,r);break;case 30:$n(a,a.return),bs(a,r);break;case 7:$n(a,a.return);default:bs(a,r)}e=e.sibling}}function fa(e,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,u=e,f=n,v=f.flags,N=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:fa(u,f,a),xl(4,f);break;case 1:if(fa(u,f,a),r=f,u=r.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(mt){sn(r,r.return,mt)}if(r=f,u=r.updateQueue,u!==null){var V=r.stateNode;try{var it=u.shared.hiddenCallbacks;if(it!==null)for(u.shared.hiddenCallbacks=null,u=0;u<it.length;u++)ng(it[u],V)}catch(mt){sn(r,r.return,mt)}}N&&v&64&&pv(f),ba(f,f.return);break;case 27:(a&2)!==0&&_v(f);case 5:f.tag!==5&&f.tag!==27||gv(f),fa(u,f,a),N&&r===null&&v&4&&qd(f),ba(f,f.return);break;case 6:gv(f);break;case 26:V=f.stateNode,f.memoizedState!==null||V===null||Wn||kh(Nl(V.ownerDocument),f.type,V),fa(u,f,a),N&&r===null&&v&4&&qd(f),ba(f,f.return);break;case 12:fa(u,f,a);break;case 31:fa(u,f,a),N&&v&4&&Nv(u,f);break;case 13:fa(u,f,a),N&&v&4&&Dv(u,f);break;case 22:f.memoizedState===null&&fa(u,f,a),ba(f,f.return);break;case 30:fa(u,f,a),ba(f,f.return);break;case 7:ba(f,f.return);default:fa(u,f,a)}n=n.sibling}}function rh(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&rl(a))}function oh(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&rl(e))}function ta(e,n,a,r){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)Pv(e,n,a,r),n=n.sibling;else u&&bv(n)}function Pv(e,n,a,r){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&tc(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:ta(e,n,a,r),f&2048&&xl(9,n);break;case 1:ta(e,n,a,r);break;case 3:ta(e,n,a,r),u&&ih&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&rl(f)));break;case 12:if(f&2048){ta(e,n,a,r),f=n.stateNode;try{var v=n.memoizedProps,N=v.id,V=v.onPostCommit;typeof V=="function"&&V(N,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(it){sn(n,n.return,it)}}else ta(e,n,a,r);break;case 31:ta(e,n,a,r);break;case 13:ta(e,n,a,r);break;case 23:break;case 22:v=n.stateNode,N=n.alternate,n.memoizedState!==null?(u&&N!==null&&N.memoizedState===null&&tc(N),v._visibility&2?ta(e,n,a,r):yl(e,n)):(u&&N!==null&&N.memoizedState!==null&&tc(n),v._visibility&2?ta(e,n,a,r):(v._visibility|=2,Qr(e,n,a,r,(n.subtreeFlags&10256)!==0||!1))),f&2048&&rh(N,n);break;case 24:ta(e,n,a,r),f&2048&&oh(n.alternate,n);break;case 30:u&&(f=n.alternate,f!==null&&(Ta(f.child,!0),Ta(n.child,!0))),ta(e,n,a,r);break;default:ta(e,n,a,r)}}function Qr(e,n,a,r,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=e,v=n,N=a,V=r,it=v.flags;switch(v.tag){case 0:case 11:case 15:Qr(f,v,N,V,u),xl(8,v);break;case 23:break;case 22:var mt=v.stateNode;v.memoizedState!==null?mt._visibility&2?Qr(f,v,N,V,u):yl(f,v):(mt._visibility|=2,Qr(f,v,N,V,u)),u&&it&2048&&rh(v.alternate,v);break;case 24:Qr(f,v,N,V,u),u&&it&2048&&oh(v.alternate,v);break;default:Qr(f,v,N,V,u)}n=n.sibling}}function yl(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,r=n,u=r.flags;switch(r.tag){case 22:yl(a,r),u&2048&&rh(r.alternate,r);break;case 24:yl(a,r),u&2048&&oh(r.alternate,r);break;default:yl(a,r)}n=n.sibling}}var fr=8192;function dr(e,n,a){if(e.subtreeFlags&fr)for(e=e.child;e!==null;)zv(e,n,a),e=e.sibling}function zv(e,n,a){switch(e.tag){case 26:dr(e,n,a),e.flags&fr&&(e.memoizedState!==null?Uy(a,ca,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&k_(a,e)));break;case 5:dr(e,n,a),e.flags&fr&&(e=e.stateNode,(n&335544128)===n&&k_(a,e));break;case 3:case 4:var r=ca;ca=Nl(e.stateNode.containerInfo),dr(e,n,a),ca=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=fr,fr=16777216,dr(e,n,a),fr=r):dr(e,n,a));break;case 30:if((e.flags&fr)!==0&&(r=e.memoizedProps.name,r!=null&&r!=="auto")){var u=e.stateNode;u.paired=null,Pi===null&&(Pi=new Map),Pi.set(r,u)}dr(e,n,a);break;default:dr(e,n,a)}}function Iv(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function bl(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Yn=r,Fv(r,e)}Iv(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Bv(e),e=e.sibling}function Bv(e){switch(e.tag){case 0:case 11:case 15:bl(e),e.flags&2048&&ys(9,e,e.return);break;case 3:bl(e);break;case 12:bl(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,ac(e)):bl(e);break;default:bl(e)}}function ac(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Yn=r,Fv(r,e)}Iv(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:ys(8,n,n.return),ac(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,ac(n));break;default:ac(n)}e=e.sibling}}function Fv(e,n){for(;Yn!==null;){var a=Yn;switch(a.tag){case 0:case 11:case 15:ys(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:rl(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,Yn=r;else t:for(a=e;Yn!==null;){r=Yn;var u=r.sibling,f=r.return;if(Rv(r),r===a){Yn=null;break t}if(u!==null){u.return=f,Yn=u;break t}Yn=f}}}var w1={getCacheForType:function(e){var n=Kn(Ln),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return Kn(Ln).controller.signal}},R1=typeof WeakMap=="function"?WeakMap:Map,Ke=0,fn=null,Oe=null,Be=0,an=0,zi=null,Es=!1,Jr=!1,lh=!1,ja=0,Dn=0,Ts=0,hr=0,sc=0,Ii=0,$r=0,El=null,Ai=null,uh=!1,rc=0,Hv=0,oc=1/0,lc=null,As=null,Tn=0,da=null,pr=null,Ca=0,ch=0,fh=null,Gv=null,to=null,eo=null,no=null,Tl=0,uc=null;function Bi(){return(Ke&2)!==0&&Be!==0?Be&-Be:Ct.T!==null?Mh():oa()}function Vv(){if(Ii===0)if((Be&536870912)===0||De){var e=Je;Je<<=1,(Je&3932160)===0&&(Je=262144),Ii=e}else Ii=536870912;return e=Qn.current,e!==null&&(e.flags|=32),Ii}function io(e,n){if(n!=null){var a=e.stateNode,r=a.ref;r===null&&(r=a.ref=y_(Fa(e.memoizedProps,a))),eo===null&&(eo=[]),eo.push(n.bind(null,r))}}function wi(e,n,a){(e===fn&&(an===2||an===9)||e.cancelPendingCommit!==null)&&(ao(e,0),ws(e,Be,Ii,!1)),$e(e,a),((Ke&2)===0||e!==fn)&&(e===fn&&((Ke&2)===0&&(hr|=a),Dn===4&&ws(e,Be,Ii,!1)),Na(e))}function kv(e,n,a){if((Ke&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&e.expiredLanes)===0||oi(e,n),u=r?D1(e,n):hh(e,n,!0),f=r;do{if(u===0){Jr&&!r&&ws(e,n,0,!1);break}else{if(a=e.current.alternate,f&&!C1(a)){u=hh(e,n,!1),f=!1;continue}if(u===2){if(f=n,e.errorRecoveryDisabledLanes&f)var v=0;else v=e.pendingLanes&-536870913,v=v!==0?v:v&536870912?536870912:0;if(v!==0){n=v;t:{var N=e;u=El;var V=N.current.memoizedState.isDehydrated;if(V&&(ao(N,v).flags|=256),v=hh(N,v,!1),v!==2&&v!==6){if(lh&&!V){N.errorRecoveryDisabledLanes|=f,hr|=f,u=4;break t}f=Ai,Ai=u,f!==null&&(Ai===null?Ai=f:Ai.push.apply(Ai,f))}u=v}if(f=!1,u!==2)continue}}if(u===1){ao(e,0),ws(e,n,0,!0);break}t:{switch(r=e,f=u,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:ws(r,n,Ii,!Es);break t;case 2:Ai=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=rc+300-_t(),10<u)){if(ws(r,n,Ii,!Es),za(r,0,!0)!==0)break t;Ca=n,r.timeoutHandle=Uh(Xv.bind(null,r,a,Ai,lc,uh,n,Ii,hr,$r,Es,f,"Throttled",-0,0),u);break t}Xv(r,a,Ai,lc,uh,n,Ii,hr,$r,Es,f,null,-0,0)}}break}while(!0);Na(e)}function Xv(e,n,a,r,u,f,v,N,V,it,mt,Et,$,ht){e.timeoutHandle=-1;var jt=n.subtreeFlags,se=(f&335544064)===f;if(Et=null,(se||jt&8192||(jt&16785408)===16785408)&&(Et={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Sa},Pi=null,zv(n,f,Et),se&&(jt=Et,se=e.containerInfo,se=(se.nodeType===9?se:se.ownerDocument).__reactViewTransition,se!=null&&(jt.count++,jt.waitingForViewTransition=!0,jt=Ll.bind(jt),se.finished.then(jt,jt))),jt=(f&62914560)===f?rc-_t():(f&4194048)===f?Hv-_t():0,jt=Ly(Et,jt),jt!==null)){Ca=f,e.cancelPendingCommit=jt(Jv.bind(null,e,n,f,a,r,u,v,N,V,it,mt,Et,null,$,ht)),ws(e,f,v,!it);return}Jv(e,n,f,a,r,u,v,N,V,it,mt,Et)}function C1(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var u=a[r],f=u.getSnapshot;u=u.value;try{if(!Li(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ws(e,n,a,r){n=Ni(e,n),n&=~sc,n&=~hr,e.suspendedLanes|=n,e.pingedLanes&=~n,r&&(e.warmLanes|=n),r=e.expirationTimes;for(var u=n;0<u;){var f=31-Yt(u),v=1<<f;r[f]=-1,u&=~v}a!==0&&xn(e,a,n)}function cc(){return(Ke&6)===0?(Al(0),!1):!0}function dh(){if(Oe!==null){if(an===0)var e=Oe.return;else e=Oe,ka=er=null,Sd(e),Xr=null,ul=0,e=Oe;for(;e!==null;)hv(e.alternate,e),e=e.return;Oe=null}}function ao(e,n){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,$1(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),Ca=0,dh(),fn=e,Oe=a=Ga(e.current,null),Be=n,an=0,zi=null,Es=!1,Jr=oi(e,n),lh=!1,$r=Ii=sc=hr=Ts=Dn=0,Ai=El=null,uh=!1,ja=Ni(e,n),_u(),a}function Wv(e,n){Ae=null,Ct.H=ku,n===kr||n===Cu?(n=J0(),an=3):n===od?(n=J0(),an=4):an=n===Pd?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,zi=n,Oe===null&&(Dn=1,Xu(e,Ki(n,e.current)))}function Yv(){var e=Qn.current;return e===null?!0:(Be&4194048)===Be?ii===null:(Be&62914560)===Be||(Be&536870912)!==0?e===ii:!1}function qv(){var e=Ct.H;return Ct.H=ku,e===null?ku:e}function Zv(){var e=Ct.A;return Ct.A=w1,e}function fc(){Dn=4,Es||(Be&4194048)!==Be&&Qn.current!==null||(Jr=!0),(Ts&134217727)===0&&(hr&134217727)===0||fn===null||ws(fn,Be,Ii,!1)}function hh(e,n,a){var r=Ke;Ke|=2;var u=qv(),f=Zv();(fn!==e||Be!==n)&&(lc=null,ao(e,n)),n=!1;var v=Dn;t:do try{if(an!==0&&Oe!==null){var N=Oe,V=zi;switch(an){case 8:dh(),v=6;break t;case 3:case 2:case 9:case 6:Qn.current===null&&(n=!0);var it=an;if(an=0,zi=null,so(e,N,V,it),a&&Jr){v=0;break t}break;default:it=an,an=0,zi=null,so(e,N,V,it)}}N1(),v=Dn;break}catch(mt){Wv(e,mt)}while(!0);return n&&e.shellSuspendCounter++,ka=er=null,Ke=r,Ct.H=u,Ct.A=f,Oe===null&&(fn=null,Be=0,_u()),v}function N1(){for(;Oe!==null;)jv(Oe)}function D1(e,n){var a=Ke;Ke|=2;var r=qv(),u=Zv();fn!==e||Be!==n?(lc=null,oc=_t()+500,ao(e,n)):Jr=oi(e,n);t:do try{if(an!==0&&Oe!==null){n=Oe;var f=zi;e:switch(an){case 1:an=0,zi=null,so(e,n,f,1);break;case 2:case 9:if(K0(f)){an=0,zi=null,Kv(n);break}n=function(){an!==2&&an!==9||fn!==e||(an=7),Na(e)},f.then(n,n);break t;case 3:an=7;break t;case 4:an=5;break t;case 7:K0(f)?(an=0,zi=null,Kv(n)):(an=0,zi=null,so(e,n,f,7));break;case 5:var v=null;switch(Oe.tag){case 26:v=Oe.memoizedState;case 5:case 27:var N=Oe;if(v?G_(v):N.stateNode.complete){an=0,zi=null;var V=N.sibling;if(V!==null)Oe=V;else{var it=N.return;it!==null?(Oe=it,dc(it)):Oe=null}break e}}an=0,zi=null,so(e,n,f,5);break;case 6:an=0,zi=null,so(e,n,f,6);break;case 8:dh(),Dn=6;break t;default:throw Error(s(462))}}U1();break}catch(mt){Wv(e,mt)}while(!0);return ka=er=null,Ct.H=r,Ct.A=u,Ke=a,Oe!==null?0:(fn=null,Be=0,_u(),Dn)}function U1(){for(;Oe!==null&&!Ot();)jv(Oe)}function jv(e){var n=fv(e.alternate,e,ja);e.memoizedProps=e.pendingProps,n===null?dc(e):Oe=n}function Kv(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=av(a,n,n.pendingProps,n.type,void 0,Be);break;case 11:n=av(a,n,n.pendingProps,n.type.render,n.ref,Be);break;case 5:Sd(n);var r=n;r===Xn&&(De?(Eu(r),r.tag===5&&r.stateNode!=null&&(dn=r.stateNode)):(Eu(r),De=!0));default:hv(a,n),n=Oe=F0(n,ja),n=fv(a,n,ja)}e.memoizedProps=e.pendingProps,n===null?dc(e):Oe=n}function so(e,n,a,r){ka=er=null,Sd(n),Xr=null,ul=0;var u=n.return;try{if(x1(e,u,n,a,Be)){Dn=1,Xu(e,Ki(a,e.current)),Oe=null;return}}catch(f){if(u!==null)throw Oe=u,f;Dn=1,Xu(e,Ki(a,e.current)),Oe=null;return}n.flags&32768?(De||r===1?e=!0:Jr||(Be&536870912)!==0?e=!1:(Es=e=!0,(r===2||r===9||r===3||r===6)&&(r=Qn.current,r!==null&&r.tag===13&&(r.flags|=16384))),Qv(n,e)):dc(n)}function dc(e){var n=e;do{if((n.flags&32768)!==0){Qv(n,Es);return}e=n.return;var a=b1(n.alternate,n,ja);if(a!==null){Oe=a;return}if(n=n.sibling,n!==null){Oe=n;return}Oe=n=e}while(n!==null);Dn===0&&(Dn=5)}function Qv(e,n){do{var a=E1(e.alternate,e);if(a!==null){a.flags&=32767,Oe=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){Oe=e;return}Oe=e=a}while(e!==null);Dn=6,Oe=null}function Jv(e,n,a,r,u,f,v,N,V,it,mt,Et){e.cancelPendingCommit=null;do hc();while(Tn!==0);if((Ke&6)!==0)throw Error(s(327));if(n!==null){if(n===e.current)throw Error(s(177));e===fn&&(Oe=fn=null,Be=0),pr=n,da=e,Ca=a,fh=u,Gv=r,L1(e,n,a,v,N,V,Et)}}function L1(e,n,a,r,u,f,v){var N=n.lanes|n.childLanes;if(ch=N,N|=Zf,mn(e,a,N,r,u,f),eo=null,(a&335544064)===a?(no=o1(e),r=10262):(no=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,F1(ut,function(){return vh(),null})):(e.callbackNode=null,e.callbackPriority=0),Ju=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=Ct.T,Ct.T=null,u=Xt.p,Xt.p=2,f=Ke,Ke|=4;try{T1(e,n,a)}finally{Ke=f,Xt.p=u,Ct.T=r}}Tn=1,Ju?to=sy(v,e.containerInfo,no,ph,mh,P1,gh,vh,O1):(ph(),mh(),gh())}function O1(e){if(Tn!==0){var n=da.onRecoverableError;n(e,{componentStack:null})}}function P1(){Tn===3&&(Tn=0,Ov(pr,da),Tn=4)}function ph(){if(Tn===1){Tn=0;var e=da,n=pr,a=Ca,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=Ct.T,Ct.T=null;var u=Xt.p;Xt.p=2;var f=Ke;Ke|=4;try{Ml=ec=!1,Uv(n,e,a),a=Ch;var v=C0(e.containerInfo),N=a.focusedElem,V=a.selectionRange;if(v!==N&&N&&N.ownerDocument&&R0(N.ownerDocument.documentElement,N)){if(V!==null&&kf(N)){var it=V.start,mt=V.end;if(mt===void 0&&(mt=it),"selectionStart"in N)N.selectionStart=it,N.selectionEnd=Math.min(mt,N.value.length);else{var Et=N.ownerDocument||document,$=Et&&Et.defaultView||window;if($.getSelection){var ht=$.getSelection(),jt=N.textContent.length,se=Math.min(V.start,jt),we=V.end===void 0?se:Math.min(V.end,jt);!ht.extend&&se>we&&(v=we,we=se,se=v);var nt=w0(N,se),Q=w0(N,we);if(nt&&Q&&(ht.rangeCount!==1||ht.anchorNode!==nt.node||ht.anchorOffset!==nt.offset||ht.focusNode!==Q.node||ht.focusOffset!==Q.offset)){var lt=Et.createRange();lt.setStart(nt.node,nt.offset),ht.removeAllRanges(),se>we?(ht.addRange(lt),ht.extend(Q.node,Q.offset)):(lt.setEnd(Q.node,Q.offset),ht.addRange(lt))}}}}for(Et=[],ht=N;ht=ht.parentNode;)ht.nodeType===1&&Et.push({element:ht,left:ht.scrollLeft,top:ht.scrollTop});for(typeof N.focus=="function"&&N.focus(),N=0;N<Et.length;N++){var yt=Et[N];yt.element.scrollLeft=yt.left,yt.element.scrollTop=yt.top}}po=!!Rh,Ch=Rh=null}finally{Ke=f,Xt.p=u,Ct.T=r}}e.current=n,Tn=2}}function mh(){if(Tn===2){Tn=0;var e=da,n=pr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Ct.T,Ct.T=null;var r=Xt.p;Xt.p=2;var u=Ke;Ke|=4;try{Av(e,n.alternate,n)}finally{Ke=u,Xt.p=r,Ct.T=a}}Tn=3}}function gh(){if(Tn===4||Tn===3){Tn=0;var e=to;to=null,It();var n=da,a=pr,r=Ca,u=Gv,f=(r&335544064)===r?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?Tn=5:(Tn=0,pr=da=null,$v(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(As=null),Xi(r),a=a.stateNode,Vt&&typeof Vt.onCommitFiberRoot=="function")try{Vt.onCommitFiberRoot(Lt,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=Ct.T,f=Xt.p,Xt.p=2,Ct.T=null;try{for(var v=n.onRecoverableError,N=0;N<u.length;N++){var V=u[N];v(V.value,{componentStack:V.stack})}}finally{Ct.T=a,Xt.p=f}}if(u=eo,v=no,no=null,u!==null&&(eo=null,v===null&&(v=[]),e!==null))for(V=0;V<u.length;V++)a=(0,u[V])(v),a!==void 0&&e.finished.finally(a);(Ca&3)!==0&&hc(),Na(n),f=n.pendingLanes,(r&261930)!==0&&(f&42)!==0?n===uc?Tl++:(Tl=0,uc=n):(Tl=0,uc=null),Al(0)}}function $v(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,rl(n)))}function hc(){return to!==null&&(to.skipTransition(),to=null),ph(),mh(),gh(),vh()}function vh(){if(Tn!==5)return!1;var e=da,n=ch;ch=0;var a=Xi(Ca),r=Ct.T,u=Xt.p;try{Xt.p=32>a?32:a,Ct.T=null,a=fh,fh=null;var f=da,v=Ca;if(Tn=0,pr=da=null,Ca=0,(Ke&6)!==0)throw Error(s(331));var N=Ke;if(Ke|=4,Bv(f.current),Pv(f,f.current,v,a),Ke=N,Al(0,!1),Vt&&typeof Vt.onPostCommitFiberRoot=="function")try{Vt.onPostCommitFiberRoot(Lt,f)}catch{}return!0}finally{Xt.p=u,Ct.T=r,$v(e,n)}}function t_(e,n,a){n=Ki(a,n),n=Od(e.stateNode,n,2),e=_s(e,n,2),e!==null&&($e(e,2),Na(e))}function sn(e,n,a){if(e.tag===3)t_(e,e,a);else for(;n!==null;){if(n.tag===3){t_(n,e,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(As===null||!As.has(r))){e=Ki(a,e),a=Kg(2),r=_s(n,a,2),r!==null&&(Qg(a,r,n,e),$e(r,2),Na(r));break}}n=n.return}}function _h(e,n,a){var r=e.pingCache;if(r===null){r=e.pingCache=new R1;var u=new Set;r.set(n,u)}else u=r.get(n),u===void 0&&(u=new Set,r.set(n,u));u.has(a)||(lh=!0,u.add(a),e=z1.bind(null,e,n,a),n.then(e,e))}function z1(e,n,a){var r=e.pingCache;r!==null&&r.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,fn===e&&(Be&a)===a&&((Dn===4||Dn===3&&(Be&62914560)===Be&&300>_t()-rc)&&(Ke&2)===0?ao(e,0):sc|=a,$r===Be&&($r=0)),Na(e)}function e_(e,n){n===0&&(n=le()),e=Js(e,n),e!==null&&($e(e,n),Na(e))}function I1(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),e_(e,a)}function B1(e,n){var a=0;switch(e.tag){case 31:case 13:var r=e.stateNode,u=e.memoizedState;u!==null&&(a=u.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),e_(e,a)}function F1(e,n){return wt(e,n)}var ro=null,oo=null,xh=!1,pc=!1,Sh=!1,Rs=0;function Na(e){e!==oo&&e.next===null&&(oo===null?ro=oo=e:oo=oo.next=e),pc=!0,xh||(xh=!0,G1())}function Al(e,n){if(!Sh&&pc){Sh=!0;do for(var a=!1,r=ro;r!==null;){if(e!==0){var u=r.pendingLanes;if(u===0)var f=0;else{var v=r.suspendedLanes,N=r.pingedLanes;f=(1<<31-Yt(42|e)+1)-1,f&=u&~(v&~N),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,s_(r,f))}else f=Be,f=za(r,r===fn?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||oi(r,f)||(a=!0,s_(r,f));r=r.next}while(a);Sh=!1}}function H1(){n_()}function n_(){pc=xh=!1;var e=0;Rs!==0&&J1()&&(e=Rs);for(var n=_t(),a=null,r=ro;r!==null;){var u=r.next,f=i_(r,n);f===0?(r.next=null,a===null?ro=u:a.next=u,u===null&&(oo=a)):(a=r,(e!==0||(f&3)!==0)&&(pc=!0)),r=u}Tn!==0&&Tn!==5||Al(e),Rs!==0&&(Rs=0)}function i_(e,n){for(var a=e.suspendedLanes,r=e.pingedLanes,u=e.expirationTimes,f=e.pendingLanes&-62914561;0<f;){var v=31-Yt(f),N=1<<v,V=u[v];V===-1?((N&a)===0||(N&r)!==0)&&(u[v]=Mi(N,n)):V<=n&&(e.expiredLanes|=N),f&=~N}if(n=fn,a=Be,a=za(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,a===0||e===n&&(an===2||an===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Mt(r),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||oi(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(r!==null&&Mt(r),Xi(a)){case 2:case 8:a=F;break;case 32:a=ut;break;case 268435456:a=ft;break;default:a=ut}return r=a_.bind(null,e),a=wt(a,r),e.callbackPriority=n,e.callbackNode=a,n}return r!==null&&r!==null&&Mt(r),e.callbackPriority=2,e.callbackNode=null,2}function a_(e,n){if(Tn!==0&&Tn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(hc()&&e.callbackNode!==a)return null;var r=Be;return r=za(e,e===fn?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(kv(e,r,n),i_(e,_t()),e.callbackNode!=null&&e.callbackNode===a?a_.bind(null,e):null)}function s_(e,n){if(hc())return null;kv(e,n,!0)}function G1(){ty(function(){(Ke&6)!==0?wt(j,H1):n_()})}function Mh(){if(Rs===0){var e=ar;e===0&&(e=cn,cn<<=1,(cn&261888)===0&&(cn=256)),Rs=e}return Rs}function r_(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:cu(e)}function V1(e,n,a,r,u){if(n==="submit"&&a&&a.stateNode===u){var f=r_((u[jn]||null).action),v=r.submitter;v&&(n=(n=v[jn]||null)?r_(n.formAction):v.getAttribute("formAction"),n!==null&&(f=n,v=null));var N=new pu("action","action",null,r,u);e.push({event:N,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Rs!==0){var V=new FormData(u,v);Cd(a,{pending:!0,data:V,method:u.method,action:f},null,V)}}else typeof f=="function"&&(N.preventDefault(),V=new FormData(u,v),Cd(a,{pending:!0,data:V,method:u.method,action:f},f,V))},currentTarget:u}]})}}for(var yh=0;yh<qf.length;yh++){var bh=qf[yh],k1=bh.toLowerCase(),X1=bh[0].toUpperCase()+bh.slice(1);la(k1,"on"+X1)}la(U0,"onAnimationEnd"),la(L0,"onAnimationIteration"),la(O0,"onAnimationStart"),la("dblclick","onDoubleClick"),la("focusin","onFocus"),la("focusout","onBlur"),la($M,"onTransitionRun"),la(t1,"onTransitionStart"),la(e1,"onTransitionCancel"),la(P0,"onTransitionEnd"),En("onMouseEnter",["mouseout","mouseover"]),En("onMouseLeave",["mouseout","mouseover"]),En("onPointerEnter",["pointerout","pointerover"]),En("onPointerLeave",["pointerout","pointerover"]),ke("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ke("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ke("onBeforeInput",["compositionend","keypress","textInput","paste"]),ke("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ke("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ke("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var wl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),W1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(wl));function o_(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var r=e[a],u=r.event;r=r.listeners;t:{var f=void 0;if(n)for(var v=r.length-1;0<=v;v--){var N=r[v],V=N.instance,it=N.currentTarget;if(N=N.listener,V!==f&&u.isPropagationStopped())break t;f=N,u.currentTarget=it;try{f(u)}catch(mt){vu(mt)}u.currentTarget=null,f=V}else for(v=0;v<r.length;v++){if(N=r[v],V=N.instance,it=N.currentTarget,N=N.listener,V!==f&&u.isPropagationStopped())break t;f=N,u.currentTarget=it;try{f(u)}catch(mt){vu(mt)}u.currentTarget=null,f=V}}}}function Pe(e,n){var a=n[K];a===void 0&&(a=n[K]=new Set);var r=e+"__bubble";a.has(r)||(l_(n,e,2,!1),a.add(r))}function Eh(e,n,a){var r=0;n&&(r|=4),l_(a,e,r,n)}var mc="_reactListening"+Math.random().toString(36).slice(2);function Th(e){if(!e[mc]){e[mc]=!0,bn.forEach(function(a){a!=="selectionchange"&&(W1.has(a)||Eh(a,!1,e),Eh(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[mc]||(n[mc]=!0,Eh("selectionchange",!1,n))}}function l_(e,n,a,r){switch(Q_(n)){case 2:var u=Iy;break;case 8:u=By;break;default:u=Wh}a=u.bind(null,n,a,e),u=void 0,!Lf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),r?u!==void 0?e.addEventListener(n,a,{capture:!0,passive:u}):e.addEventListener(n,a,!0):u!==void 0?e.addEventListener(n,a,{passive:u}):e.addEventListener(n,a,!1)}function Ah(e,n,a,r,u){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var v=r.tag;if(v===3||v===4){var N=r.stateNode.containerInfo;if(N===u)break;if(v===4)for(v=r.return;v!==null;){var V=v.tag;if((V===3||V===4)&&v.stateNode.containerInfo===u)return;v=v.return}for(;N!==null;){if(v=qt(N),v===null)return;if(V=v.tag,V===5||V===6||V===26||V===27){r=f=v;continue t}N=N.parentNode}}r=r.return}l0(function(){var it=f,mt=Df(a),Et=[];t:{var $=z0.get(e);if($!==void 0){var ht=pu,jt=e;switch(e){case"keypress":if(du(a)===0)break t;case"keydown":case"keyup":ht=CM;break;case"focusin":jt="focus",ht=If;break;case"focusout":jt="blur",ht=If;break;case"beforeblur":case"afterblur":ht=If;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ht=f0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ht=vM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ht=OM;break;case U0:case L0:case O0:ht=SM;break;case P0:ht=zM;break;case"scroll":case"scrollend":ht=mM;break;case"wheel":ht=BM;break;case"copy":case"cut":case"paste":ht=yM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ht=h0;break;case"submit":ht=UM;break;case"toggle":case"beforetoggle":ht=HM}var se=(n&4)!==0,we=!se&&(e==="scroll"||e==="scrollend"),nt=se?$!==null?$+"Capture":null:$;se=[];for(var Q=it,lt;Q!==null;){var yt=Q;if(lt=yt.stateNode,yt=yt.tag,yt!==5&&yt!==26&&yt!==27||lt===null||nt===null||(yt=jo(Q,nt),yt!=null&&se.push(Rl(Q,yt,lt))),we)break;Q=Q.return}0<se.length&&($=new ht($,jt,null,a,mt),Et.push({event:$,listeners:se}))}}if((n&7)===0){t:{if(ht=e==="mouseover"||e==="pointerover",$=e==="mouseout"||e==="pointerout",ht&&a!==Nf&&(jt=a.relatedTarget||a.fromElement)&&(qt(jt)||jt[D]))break t;($||ht)&&(jt=mt.window===mt?mt:(ht=mt.ownerDocument)?ht.defaultView||ht.parentWindow:window,$?(ht=a.relatedTarget||a.toElement,$=it,ht=ht?qt(ht):null,ht!==null&&(we=c(ht),se=ht.tag,ht!==we||se!==5&&se!==27&&se!==6)&&(ht=null)):($=null,ht=it),$!==ht&&(se=f0,yt="onMouseLeave",nt="onMouseEnter",Q="mouse",(e==="pointerout"||e==="pointerover")&&(se=h0,yt="onPointerLeave",nt="onPointerEnter",Q="pointer"),we=$==null?jt:pe($),lt=ht==null?jt:pe(ht),jt=new se(yt,Q+"leave",$,a,mt),jt.target=we,jt.relatedTarget=lt,yt=null,qt(mt)===it&&(se=new se(nt,Q+"enter",ht,a,mt),se.target=lt,se.relatedTarget=we,yt=se),we=yt,se=$&&ht?U($,ht,Y1):null,$!==null&&u_(Et,jt,$,se,!1),ht!==null&&we!==null&&u_(Et,we,ht,se,!0)))}t:{if($=it?pe(it):window,ht=$.nodeName&&$.nodeName.toLowerCase(),ht==="select"||ht==="input"&&$.type==="file")var te=M0;else if(x0($))if(y0)te=KM;else{te=ZM;var Fe=qM}else ht=$.nodeName,!ht||ht.toLowerCase()!=="input"||$.type!=="checkbox"&&$.type!=="radio"?it&&Cf(it.elementType)&&(te=M0):te=jM;if(te&&(te=te(e,it))){S0(Et,te,a,mt);break t}Fe&&Fe(e,$,it)}switch(Fe=it?pe(it):window,e){case"focusin":(x0(Fe)||Fe.contentEditable==="true")&&(Pr=Fe,Xf=it,il=null);break;case"focusout":il=Xf=Pr=null;break;case"mousedown":Wf=!0;break;case"contextmenu":case"mouseup":case"dragend":Wf=!1,N0(Et,a,mt);break;case"selectionchange":if(JM)break;case"keydown":case"keyup":N0(Et,a,mt)}var ue;if(Ff)t:{switch(e){case"compositionstart":var me="onCompositionStart";break t;case"compositionend":me="onCompositionEnd";break t;case"compositionupdate":me="onCompositionUpdate";break t}me=void 0}else Or?v0(e,a)&&(me="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(me="onCompositionStart");me&&(p0&&a.locale!=="ko"&&(Or||me!=="onCompositionStart"?me==="onCompositionEnd"&&Or&&(ue=u0()):(us=mt,Of="value"in us?us.value:us.textContent,Or=!0)),Fe=gc(it,me),0<Fe.length&&(me=new d0(me,e,null,a,mt),Et.push({event:me,listeners:Fe}),ue?me.data=ue:(ue=_0(a),ue!==null&&(me.data=ue)))),(ue=VM?kM(e,a):XM(e,a))&&(me=gc(it,"onBeforeInput"),0<me.length&&(Fe=new d0("onBeforeInput","beforeinput",null,a,mt),Et.push({event:Fe,listeners:me}),Fe.data=ue)),V1(Et,e,it,a,mt)}o_(Et,n)})}function Rl(e,n,a){return{instance:e,listener:n,currentTarget:a}}function gc(e,n){for(var a=n+"Capture",r=[];e!==null;){var u=e,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=jo(e,a),u!=null&&r.unshift(Rl(e,u,f)),u=jo(e,n),u!=null&&r.push(Rl(e,u,f))),e.tag===3)return r;e=e.return}return[]}function Y1(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function u_(e,n,a,r,u){for(var f=n._reactName,v=[];a!==null&&a!==r;){var N=a,V=N.alternate,it=N.stateNode;if(N=N.tag,V!==null&&V===r)break;N!==5&&N!==26&&N!==27||it===null||(V=it,u?(it=jo(a,f),it!=null&&v.unshift(Rl(a,it,V))):u||(it=jo(a,f),it!=null&&v.push(Rl(a,it,V)))),a=a.return}v.length!==0&&e.push({event:n,listeners:v})}var q1=/\r\n?/g,Z1=/\u0000|\uFFFD/g;function c_(e){return(typeof e=="string"?e:""+e).replace(q1,`
`).replace(Z1,"")}function f_(e,n){return n=c_(n),c_(e)===n}function rn(e,n,a,r,u,f){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||Dr(e,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&Dr(e,""+r);else return;break;case"className":Yi(e,"class",r);break;case"tabIndex":Yi(e,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Yi(e,a,r);break;case"style":r0(e,r,f);return;case"data":if(n!=="object"){Yi(e,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=cu(r),e.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&rn(e,n,"name",u.name,u,null),rn(e,n,"formEncType",u.formEncType,u,null),rn(e,n,"formMethod",u.formMethod,u,null),rn(e,n,"formTarget",u.formTarget,u,null)):(rn(e,n,"encType",u.encType,u,null),rn(e,n,"method",u.method,u,null),rn(e,n,"target",u.target,u,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=cu(r),e.setAttribute(a,r);break;case"onClick":r!=null&&(e.onclick=Sa);return;case"onScroll":r!=null&&Pe("scroll",e);return;case"onScrollEnd":r!=null&&Pe("scrollend",e);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":e.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){e.removeAttribute("xlink:href");break}a=cu(r),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,r):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":r===!0?e.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,r):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?e.setAttribute(a,r):e.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?e.removeAttribute(a):e.setAttribute(a,r);break;case"popover":Pe("beforetoggle",e),Pe("toggle",e),Ui(e,"popover",r);break;case"xlinkActuate":Te(e,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":Te(e,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":Te(e,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":Te(e,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":Te(e,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":Te(e,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":Te(e,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":Te(e,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":Te(e,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Ui(e,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=hM.get(a)||a,Ui(e,a,r);else return}ge=!0}function wh(e,n,a,r,u,f){switch(a){case"style":r0(e,r,f);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"children":if(typeof r=="string")Dr(e,r);else if(typeof r=="number"||typeof r=="bigint")Dr(e,""+r);else return;break;case"onScroll":r!=null&&Pe("scroll",e);return;case"onScrollEnd":r!=null&&Pe("scrollend",e);return;case"onClick":r!=null&&(e.onclick=Sa);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!nn.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),f=a.slice(2,u?a.length-7:void 0),n=e[jn]||null,n=n!=null?n[a]:null,typeof n=="function"&&e.removeEventListener(f,n,u),typeof r=="function")){typeof n!="function"&&n!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(f,r,u);break t}ge=!0,a in e?e[a]=r:r===!0?e.setAttribute(a,""):Ui(e,a,r)}return}ge=!0}function ti(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Pe("error",e),Pe("load",e);var r=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var v=a[f];if(v!=null)switch(f){case"src":r=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:rn(e,n,f,v,a,null)}}u&&rn(e,n,"srcSet",a.srcSet,a,null),r&&rn(e,n,"src",a.src,a,null);return;case"input":Pe("invalid",e);var N=f=v=u=null,V=null,it=null;for(r in a)if(a.hasOwnProperty(r)){var mt=a[r];if(mt!=null)switch(r){case"name":u=mt;break;case"type":v=mt;break;case"checked":V=mt;break;case"defaultChecked":it=mt;break;case"value":f=mt;break;case"defaultValue":N=mt;break;case"children":case"dangerouslySetInnerHTML":if(mt!=null)throw Error(s(137,n));break;default:rn(e,n,r,mt,a,null)}}n0(e,f,N,V,it,v,u,!1);return;case"select":Pe("invalid",e),r=v=f=null;for(u in a)if(a.hasOwnProperty(u)&&(N=a[u],N!=null))switch(u){case"value":f=N;break;case"defaultValue":v=N;break;case"multiple":r=N;default:rn(e,n,u,N,a,null)}n=f,a=v,e.multiple=!!r,n!=null?Nr(e,!!r,n,!1):a!=null&&Nr(e,!!r,a,!0);return;case"textarea":Pe("invalid",e),f=u=r=null;for(v in a)if(a.hasOwnProperty(v)&&(N=a[v],N!=null))switch(v){case"value":r=N;break;case"defaultValue":u=N;break;case"children":f=N;break;case"dangerouslySetInnerHTML":if(N!=null)throw Error(s(91));break;default:rn(e,n,v,N,a,null)}a0(e,r,u,f);return;case"option":for(V in a)if(a.hasOwnProperty(V)&&(r=a[V],r!=null))switch(V){case"selected":e.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:rn(e,n,V,r,a,null)}return;case"dialog":Pe("beforetoggle",e),Pe("toggle",e),Pe("cancel",e),Pe("close",e);break;case"iframe":case"object":Pe("load",e);break;case"video":case"audio":for(r=0;r<wl.length;r++)Pe(wl[r],e);break;case"image":Pe("error",e),Pe("load",e);break;case"details":Pe("toggle",e);break;case"embed":case"source":case"link":Pe("error",e),Pe("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(it in a)if(a.hasOwnProperty(it)&&(r=a[it],r!=null))switch(it){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:rn(e,n,it,r,a,null)}return;default:if(Cf(n)){for(mt in a)a.hasOwnProperty(mt)&&(r=a[mt],r!==void 0&&wh(e,n,mt,r,a,void 0));return}}for(N in a)a.hasOwnProperty(N)&&(r=a[N],r!=null&&rn(e,n,N,r,a,null))}var j1={};function K1(e,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,v=null,N=null,V=null,it=null,mt=null;for(ht in a){var Et=a[ht];if(a.hasOwnProperty(ht)&&Et!=null)switch(ht){case"checked":break;case"value":break;case"defaultValue":V=Et;default:r.hasOwnProperty(ht)||rn(e,n,ht,null,r,Et)}}for(var $ in r){var ht=r[$];if(Et=a[$],r.hasOwnProperty($)&&(ht!=null||Et!=null))switch($){case"type":ht!==Et&&(ge=!0),f=ht;break;case"name":ht!==Et&&(ge=!0),u=ht;break;case"checked":ht!==Et&&(ge=!0),it=ht;break;case"defaultChecked":ht!==Et&&(ge=!0),mt=ht;break;case"value":ht!==Et&&(ge=!0),v=ht;break;case"defaultValue":ht!==Et&&(ge=!0),N=ht;break;case"children":case"dangerouslySetInnerHTML":if(ht!=null)throw Error(s(137,n));break;default:ht!==Et&&rn(e,n,$,ht,r,Et)}}wf(e,v,N,V,it,mt,f,u);return;case"select":ht=v=N=$=null;for(f in a)if(V=a[f],a.hasOwnProperty(f)&&V!=null)switch(f){case"value":break;case"multiple":ht=V;default:r.hasOwnProperty(f)||rn(e,n,f,null,r,V)}for(u in r)if(f=r[u],V=a[u],r.hasOwnProperty(u)&&(f!=null||V!=null))switch(u){case"value":f!==V&&(ge=!0),$=f;break;case"defaultValue":f!==V&&(ge=!0),N=f;break;case"multiple":f!==V&&(ge=!0),v=f;default:f!==V&&rn(e,n,u,f,r,V)}n=N,a=v,r=ht,$!=null?Nr(e,!!a,$,!1):!!r!=!!a&&(n!=null?Nr(e,!!a,n,!0):Nr(e,!!a,a?[]:"",!1));return;case"textarea":ht=$=null;for(N in a)if(u=a[N],a.hasOwnProperty(N)&&u!=null&&!r.hasOwnProperty(N))switch(N){case"value":break;case"children":break;default:rn(e,n,N,null,r,u)}for(v in r)if(u=r[v],f=a[v],r.hasOwnProperty(v)&&(u!=null||f!=null))switch(v){case"value":u!==f&&(ge=!0),$=u;break;case"defaultValue":u!==f&&(ge=!0),ht=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==f&&rn(e,n,v,u,r,f)}i0(e,$,ht);return;case"option":for(var jt in a)if($=a[jt],a.hasOwnProperty(jt)&&$!=null&&!r.hasOwnProperty(jt))switch(jt){case"selected":e.selected=!1;break;default:rn(e,n,jt,null,r,$)}for(V in r)if($=r[V],ht=a[V],r.hasOwnProperty(V)&&$!==ht&&($!=null||ht!=null))switch(V){case"selected":$!==ht&&(ge=!0),e.selected=$&&typeof $!="function"&&typeof $!="symbol";break;default:rn(e,n,V,$,r,ht)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var se in a)$=a[se],a.hasOwnProperty(se)&&$!=null&&!r.hasOwnProperty(se)&&rn(e,n,se,null,r,$);for(it in r)if($=r[it],ht=a[it],r.hasOwnProperty(it)&&$!==ht&&($!=null||ht!=null))switch(it){case"children":case"dangerouslySetInnerHTML":if($!=null)throw Error(s(137,n));break;default:rn(e,n,it,$,r,ht)}return;default:if(Cf(n)){for(var we in a)$=a[we],a.hasOwnProperty(we)&&$!==void 0&&!r.hasOwnProperty(we)&&wh(e,n,we,void 0,r,$);for(mt in r)$=r[mt],ht=a[mt],!r.hasOwnProperty(mt)||$===ht||$===void 0&&ht===void 0||wh(e,n,mt,$,r,ht);return}}for(var nt in a)$=a[nt],a.hasOwnProperty(nt)&&$!=null&&!r.hasOwnProperty(nt)&&rn(e,n,nt,null,r,$);for(Et in r)$=r[Et],ht=a[Et],!r.hasOwnProperty(Et)||$===ht||$==null&&ht==null||rn(e,n,Et,$,r,ht)}function d_(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Q1(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var u=a[r],f=u.transferSize,v=u.initiatorType,N=u.duration;if(f&&N&&d_(v)){for(v=0,N=u.responseEnd,r+=1;r<a.length;r++){var V=a[r],it=V.startTime;if(it>N)break;var mt=V.transferSize,Et=V.initiatorType;mt&&d_(Et)&&(V=V.responseEnd,v+=mt*(V<N?1:(N-it)/(V-it)))}if(--r,n+=8*(f+v)/(u.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Rh=null,Ch=null;function Cl(e){return e.nodeType===9?e:e.ownerDocument}function h_(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function p_(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function m_(e,n,a,r){return a=Cl(a).createElement(e),a[Rn]=r,a[jn]=n,ti(a,e,n),Wt(a),a}function Nh(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Dh=null;function J1(){var e=window.event;return e&&e.type==="popstate"?e===Dh?!1:(Dh=e,!0):(Dh=null,!1)}var Uh=typeof setTimeout=="function"?setTimeout:void 0,$1=typeof clearTimeout=="function"?clearTimeout:void 0,g_=typeof Promise=="function"?Promise:void 0,v_=typeof requestAnimationFrame=="function"?requestAnimationFrame:Uh,ty=typeof queueMicrotask=="function"?queueMicrotask:typeof g_<"u"?function(e){return g_.resolve(null).then(e).catch(ey)}:Uh;function ey(e){setTimeout(function(){throw e})}function Cs(e){return e==="head"}function __(e,n){var a=n,r=0;do{var u=a.nextSibling;if(e.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(r===0){e.removeChild(u),mo(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")Hh(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,Hh(a);for(var f=a.firstChild;f;){var v=f.nextSibling,N=f.nodeName;f[Ht]||N==="SCRIPT"||N==="STYLE"||N==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=v}}else a==="body"&&Hh(e.ownerDocument.body);a=u}while(a);mo(n)}function x_(e,n){var a=e;e=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=r}while(a)}function S_(e,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(n=e.getClientRects(),n.length===1)var r=1;else for(var u=r=0;u<n.length;u++){var f=n[u];0<f.width&&0<f.height&&r++}r===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function M_(e,n){e=e.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(a=n.display,e.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?e.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function ny(e,n,a){return a=a.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function Lh(e){var n=e.getBoundingClientRect(),a=getComputedStyle(e);return ny(n,a,e)}function iy(e){return e.documentElement.clientHeight}function ay(e){this.addEventListener("load",e),this.addEventListener("error",e)}function sy(e,n,a,r,u,f,v,N,V){var it=n.nodeType===9?n:n.ownerDocument;try{var mt=it.startViewTransition({update:function(){var $=it.defaultView,ht=$.navigation&&$.navigation.transition,jt=it.fonts.status;r();var se=[];if(jt==="loaded"&&(iy(it),it.fonts.status==="loading"&&se.push(it.fonts.ready)),jt=se.length,e!==null)for(var we=e.suspenseyImages,nt=0,Q=0;Q<we.length;Q++){var lt=we[Q];if(!lt.complete){var yt=lt.getBoundingClientRect();if(0<yt.bottom&&0<yt.right&&yt.top<$.innerHeight&&yt.left<$.innerWidth){if(nt+=V_(lt),nt>xc){se.length=jt;break}lt=new Promise(ay.bind(lt)),se.push(lt)}}}if(0<se.length)return $=Promise.race([Promise.all(se),new Promise(function(te){return setTimeout(te,500)})]).then(u,u),(ht?Promise.allSettled([ht.finished,$]):$).then(f,f);if(u(),ht)return ht.finished.then(f,f);f()},types:a});it.__reactViewTransition=mt;var Et=[];return mt.ready.then(function(){for(var $=it.documentElement.getAnimations({subtree:!0}),ht=0;ht<$.length;ht++){var jt=$[ht],se=jt.effect,we=se.pseudoElement;if(we!=null&&we.startsWith("::view-transition")){Et.push(jt),jt=se.getKeyframes();for(var nt=we=void 0,Q=!0,lt=0;lt<jt.length;lt++){var yt=jt[lt],te=yt.width;if(we===void 0)we=te;else if(we!==te){Q=!1;break}if(te=yt.height,nt===void 0)nt=te;else if(nt!==te){Q=!1;break}delete yt.width,delete yt.height,yt.transform==="none"&&delete yt.transform}Q&&we!==void 0&&nt!==void 0&&(se.setKeyframes(jt),Q=getComputedStyle(se.target,se.pseudoElement),Q.width!==we||Q.height!==nt)&&(Q=jt[0],Q.width=we,Q.height=nt,Q=jt[jt.length-1],Q.width=we,Q.height=nt,se.setKeyframes(jt))}}v()},function($){it.__reactViewTransition===mt&&(it.__reactViewTransition=null);try{if(typeof $=="object"&&$!==null)switch($.name){case"InvalidStateError":($.message==="View transition was skipped because document visibility state is hidden."||$.message==="Skipping view transition because document visibility state has become hidden."||$.message==="Skipping view transition because viewport size changed."||$.message==="Transition was aborted because of invalid state")&&($=null)}$!==null&&V($)}finally{r(),u(),v()}}),mt.finished.finally(function(){for(var $=0;$<Et.length;$++)Et[$].cancel();it.__reactViewTransition===mt&&(it.__reactViewTransition=null),N()}),mt}catch{return r(),u(),v(),null}}function mr(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}mr.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:x({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)},mr.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,a=e.getAnimations({subtree:!0}),r=[],u=0;u<a.length;u++){var f=a[u].effect;f!==null&&f.target===e&&f.pseudoElement===n&&r.push(a[u])}return r},mr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function y_(e){return{name:e,group:new mr("group",e),imagePair:new mr("image-pair",e),old:new mr("old",e),new:new mr("new",e)}}function Fi(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Fi.prototype.addEventListener=function(e,n,a){var r=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(E_(f,e,n,a)===-1){var v=this,N=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(N=function(V){v.removeEventListener(e,n,a),typeof n=="function"?n.call(this,V):n.handleEvent(V)}),r!==null&&(u=v.removeEventListener.bind(v,e,n,a),r.addEventListener("abort",u,{once:!0}),u=r.removeEventListener.bind(r,"abort",u)),r=lo(a),f.push({type:e,listener:n,optionsOrUseCapture:a,attachedListener:N,cleanup:u}),g(this._fragmentFiber.child,!1,ry,e,N,r)}this._eventListeners=f}};function ry(e,n,a,r){return y(e).addEventListener(n,a,r),!1}Fi.prototype.removeEventListener=function(e,n,a){var r=this._eventListeners;if(r!==null&&(n=E_(r,e,n,a),n!==-1)){var u=r[n];a=u.attachedListener;var f=u.cleanup;u=lo(u.optionsOrUseCapture),g(this._fragmentFiber.child,!1,oy,e,a,u),r.splice(n,1),f!==null&&f()}};function oy(e,n,a,r){return y(e).removeEventListener(n,a,r),!1}function lo(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function b_(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function E_(e,n,a,r){if(e.length===0)return-1;r=b_(r);for(var u=0;u<e.length;u++){var f=e[u];if(f.type===n&&f.listener===a&&b_(f.optionsOrUseCapture)===r)return u}return-1}Fi.prototype.dispatchEvent=function(e){var n=_(this._fragmentFiber);if(n===null)return!0;n=y(n);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var f=a[u];r.addEventListener(f.type,f.attachedListener,lo(f.optionsOrUseCapture))}if(n.appendChild(r),e=r.dispatchEvent(e),a)for(u=0;u<a.length;u++)f=a[u],r.removeEventListener(f.type,f.attachedListener,lo(f.optionsOrUseCapture));return n.removeChild(r),e}return n.dispatchEvent(e)},Fi.prototype.focus=function(e){g(this._fragmentFiber.child,!0,T_,e,void 0,void 0)};function T_(e,n){return e.tag===6?!1:(e=y(e),xy(e,n))}Fi.prototype.focusLast=function(e){var n=[];g(this._fragmentFiber.child,!0,Oh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!T_(n[a],e);a--);};function Oh(e,n){return n.push(e),!1}Fi.prototype.blur=function(){var e=_(this._fragmentFiber);e!==null&&(e=y(e),e=Cl(e).activeElement,e!==null&&g(this._fragmentFiber.child,!1,ly,e,void 0,void 0))};function ly(e,n){return e.tag===6?!1:(e=y(e),e===n||e.contains(n)?(n.blur(),!0):!1)}Fi.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),g(this._fragmentFiber.child,!1,uy,e,void 0,void 0)};function uy(e,n){return e.tag===6||(e=y(e),n.observe(e)),!1}Fi.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),g(this._fragmentFiber.child,!1,cy,e,void 0,void 0);for(var a=n=0;a<ha.length;a++){var r=ha[a];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):ha[n++]=r}ha.length=n}};function cy(e,n){return e.tag===6||(e=y(e),n.unobserve(e)),!1}var ha=[],Ph=!1;function fy(e,n,a){ha.push({fragmentInstance:e,observer:n,instance:a}),Ph||(Ph=!0,Sy(function(){Ph=!1;var r=ha;ha=[];for(var u=0;u<r.length;u++){var f=r[u];f.observer.unobserve(f.instance)}}))}Fi.prototype.getClientRects=function(){var e=[];return g(this._fragmentFiber.child,!1,dy,e,void 0,void 0),e};function dy(e,n){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),n.push.apply(n,a.getClientRects())}else e=y(e),n.push.apply(n,e.getClientRects());return!1}Fi.prototype.getRootNode=function(e){var n=_(this._fragmentFiber);return n===null?this:y(n).getRootNode(e)},Fi.prototype.compareDocumentPosition=function(e){var n=_(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];g(this._fragmentFiber.child,!1,Oh,a,void 0,void 0);var r=y(n);if(a.length===0){if(a=r,b(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=r=a.compareDocumentPosition(e);return a===e?u=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=E(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(e=y(a).compareDocumentPosition(e),u=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=y(a[0]),u=y(a[a.length-1]);var f=b(this._fragmentFiber)?n.parentElement:r;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var v=n.compareDocumentPosition(e),N=u.compareDocumentPosition(e),V=v&Node.DOCUMENT_POSITION_CONTAINED_BY||N&Node.DOCUMENT_POSITION_CONTAINED_BY;return N=r&&f&&v&Node.DOCUMENT_POSITION_FOLLOWING&&N&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===e||f&&u===e||V||N?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===e||!f&&u===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:v,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||hy(n,this._fragmentFiber,a[0],a[a.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function hy(e,n,a,r,u){var f=qt(u);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=u.ownerDocument,u===f||u===f.documentElement||u===f.body;t:{for(f=n,n=_(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=U(a,f,B),n===null?n=!1:(g(n,!0,P,f,a),f=M,M=null,n=f!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===r)&&(n=U(r,f,B),n===null?n=!1:(g(n,!0,C,f,r),f=M,w=M=null,n=f!==null)),n):!1}function A_(e,n){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Fi.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(s(566));var n=[];g(this._fragmentFiber.child,!1,Oh,n,void 0,void 0);var a=e!==!1;if(n.length===0){var r=E(this._fragmentFiber);if(r=a?r[1]||r[0]||_(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=y(r),A_(e,a);return}if(r=y(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var u=n[r];u.tag===6?(u=y(u),A_(u,a)):y(u).scrollIntoView(e),r+=a?-1:1}};function py(e,n){return e=y(e),w_(e,n),!1}function w_(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function R_(e,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];e.addEventListener(u.type,u.attachedListener,lo(u.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var v=0,N=0;N<ha.length;N++){var V=ha[N];(V.fragmentInstance!==n||V.observer!==f||V.instance!==e)&&(ha[v++]=V)}ha.length=v,f.observe(e)}),w_(e,n))}function my(e,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];e.removeEventListener(u.type,u.attachedListener,lo(u.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?fy(n,f,e):f.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function zh(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":zh(a),Gt(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function gy(e,n,a,r){for(;e.nodeType===1;){var u=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(r){if(!e[Ht])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(f=e.getAttribute("rel"),f==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(f!==u.rel||e.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||e.getAttribute("title")!==(u.title==null?null:u.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(f=e.getAttribute("src"),(f!==(u.src==null?null:u.src)||e.getAttribute("type")!==(u.type==null?null:u.type)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&e.getAttribute("name")===f)return e}else return e;if(e=ea(e.nextSibling),e===null)break}return null}function vy(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=ea(e.nextSibling),e===null))return null;return e}function C_(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=ea(e.nextSibling),e===null))return null;return e}function Ih(e){return e.data==="$?"||e.data==="$~"}function Bh(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function _y(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),e._reactRetry=r}}function ea(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var Fh=null;function N_(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return ea(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function D_(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function xy(e,n){function a(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return r}function Sy(e){v_(function(){v_(function(n){return e(n)})})}function U_(e,n,a){switch(n=Cl(a),e){case"html":if(e=n.documentElement,!e)throw Error(s(452));return e;case"head":if(e=n.head,!e)throw Error(s(453));return e;case"body":if(e=n.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function L_(e,n,a){for(var r in a){var u=a[r];a.hasOwnProperty(r)&&u!=null&&rn(e,n,r,null,j1,u)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Sa&&(e.onclick=null),Gt(e)}function Hh(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);Gt(e)}var na=new Map,O_=new Set;function Nl(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var Ka=Xt.d;Xt.d={f:My,r:yy,D:by,C:Ey,L:Ty,m:Ay,X:Ry,S:wy,M:Cy};function My(){var e=Ka.f(),n=cc();return e||n}function yy(e){var n=ee(e);n!==null&&n.tag===5&&n.type==="form"?zg(n):Ka.r(e)}var uo=typeof document>"u"?null:document;function P_(e,n,a){var r=uo;if(r&&typeof n=="string"&&n){var u=Zi(n);u='link[rel="'+e+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),O_.has(u)||(O_.add(u),e={rel:e,crossOrigin:a,href:n},r.querySelector(u)===null&&(n=r.createElement("link"),ti(n,"link",e),Wt(n),r.head.appendChild(n)))}}function by(e){Ka.D(e),P_("dns-prefetch",e,null)}function Ey(e,n){Ka.C(e,n),P_("preconnect",e,n)}function Ty(e,n,a){Ka.L(e,n,a);var r=uo;if(r&&e&&n){var u='link[rel="preload"][as="'+Zi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+Zi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+Zi(a.imageSizes)+'"]')):u+='[href="'+Zi(e)+'"]';var f=u;switch(n){case"style":f=co(e);break;case"script":f=fo(e)}if(!(na.has(f)||(e=x({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),na.set(f,e),r.querySelector(u)!==null||n==="style"&&r.querySelector(Dl(f))||n==="script"&&r.querySelector(Ul(f))))){var v=r.createElement("link");ti(v,"link",e),n==="style"&&(v[Jt]=!0,v.onload=v.onerror=function(){Ne(v)}),Wt(v),r.head.appendChild(v)}}}function Ay(e,n){Ka.m(e,n);var a=uo;if(a&&e){var r=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+Zi(r)+'"][href="'+Zi(e)+'"]',f=u;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=fo(e)}if(!na.has(f)&&(e=x({rel:"modulepreload",href:e},n),na.set(f,e),a.querySelector(u)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Ul(f)))return}r=a.createElement("link"),ti(r,"link",e),Wt(r),a.head.appendChild(r)}}}function wy(e,n,a){Ka.S(e,n,a);var r=uo;if(r&&e){var u=Ee(r).hoistableStyles,f=co(e);n=n||"default";var v=u.get(f);if(!v){var N={loading:0,preload:null};if(v=r.querySelector(Dl(f)))N.loading=5;else{e=x({rel:"stylesheet",href:e,"data-precedence":n},a),(a=na.get(f))&&Gh(e,a);var V=v=r.createElement("link");Wt(V),ti(V,"link",e),V._p=new Promise(function(it,mt){V.onload=it,V.onerror=mt}),V.addEventListener("load",function(){N.loading|=1}),V.addEventListener("error",function(){N.loading|=2}),N.loading|=4,vc(v,n,r)}v={type:"stylesheet",instance:v,count:1,state:N},u.set(f,v)}}}function Ry(e,n){Ka.X(e,n);var a=uo;if(a&&e){var r=Ee(a).hoistableScripts,u=fo(e),f=r.get(u);f||(f=a.querySelector(Ul(u)),f||(e=x({src:e,async:!0},n),(n=na.get(u))&&Vh(e,n),f=a.createElement("script"),Wt(f),ti(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function Cy(e,n){Ka.M(e,n);var a=uo;if(a&&e){var r=Ee(a).hoistableScripts,u=fo(e),f=r.get(u);f||(f=a.querySelector(Ul(u)),f||(e=x({src:e,async:!0,type:"module"},n),(n=na.get(u))&&Vh(e,n),f=a.createElement("script"),Wt(f),ti(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function z_(e,n,a,r){var u=(u=Ut.current)?Nl(u):null;if(!u)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=co(a.href),n=Ee(u).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=co(a.href);var f=Ee(u).hoistableStyles,v=f.get(e);if(v||(u=u.ownerDocument||u,v={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(e,v),(f=u.querySelector(Dl(e)))?f._p||(v.instance=f,v.state.loading=5):(f=na.get(e),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},na.set(e,f)),Ny(u,e,f,v.state))),n&&r===null)throw Error(s(528,""));return v}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=fo(a),n=Ee(u).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function co(e){return'href="'+Zi(e)+'"'}function Dl(e){return'link[rel="stylesheet"]['+e+"]"}function I_(e){return x({},e,{"data-precedence":e.precedence,precedence:null})}function Ny(e,n,a,r){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Jt]!==!0){r.loading=1;return}}else n=e.createElement("link"),n[Jt]=!0,n.onload=n.onerror=Ne.bind(null,n),ti(n,"link",a),Wt(n),e.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function fo(e){return'[src="'+Zi(e)+'"]'}function Ul(e){return"script[async]"+e}function B_(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=e.querySelector('style[data-href~="'+Zi(a.href)+'"]');if(r)return n.instance=r,Wt(r),r;var u=x({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement("style"),Wt(r),ti(r,"style",u),vc(r,a.precedence,e),n.instance=r;case"stylesheet":u=co(a.href);var f=e.querySelector(Dl(u));if(f)return n.state.loading|=4,n.instance=f,Wt(f),f;r=I_(a),(u=na.get(u))&&Gh(r,u),f=(e.ownerDocument||e).createElement("link"),Wt(f);var v=f;return v._p=new Promise(function(N,V){v.onload=N,v.onerror=V}),ti(f,"link",r),n.state.loading|=4,vc(f,a.precedence,e),n.instance=f;case"script":return f=fo(a.src),(u=e.querySelector(Ul(f)))?(n.instance=u,Wt(u),u):(r=a,(u=na.get(f))&&(r=x({},a),Vh(r,u)),e=e.ownerDocument||e,u=e.createElement("script"),Wt(u),ti(u,"link",r),e.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,vc(r,a.precedence,e));return n.instance}function vc(e,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=r.length?r[r.length-1]:null,f=u,v=0;v<r.length;v++){var N=r[v];if(N.dataset.precedence===n)f=N;else if(f!==u)break}f?f.parentNode.insertBefore(e,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function Gh(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function Vh(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var _c=null;function F_(e,n,a){if(_c===null){var r=new Map,u=_c=new Map;u.set(a,r)}else u=_c,r=u.get(a),r||(r=new Map,u.set(a,r));if(r.has(e))return r;for(r.set(e,null),a=a.getElementsByTagName(e),u=0;u<a.length;u++){var f=a[u];if(!(f[Ht]||f[Rn]||e==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var v=f.getAttribute(n)||"";v=e+v;var N=r.get(v);N?N.push(f):r.set(v,[f])}}return r}function kh(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function Dy(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function H_(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function G_(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function V_(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function k_(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=V_(n),e.suspenseyImages.push(n)),e=Oy.bind(e),n.decode().then(e,e))}function Uy(e,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=co(r.href),f=n.querySelector(Dl(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=Ll.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=f,Wt(f);return}f=n.ownerDocument||n,r=I_(r),(u=na.get(u))&&Gh(r,u),f=f.createElement("link"),Wt(f);var v=f;v._p=new Promise(function(N,V){v.onload=N,v.onerror=V}),ti(f,"link",r),a.instance=f}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=Ll.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var xc=0;function Ly(e,n){return e.stylesheets&&e.count===0&&Mc(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var r=setTimeout(function(){if(e.stylesheets&&Mc(e,e.stylesheets),e.unsuspend){var f=e.unsuspend;e.unsuspend=null,f()}},6e4+n);0<e.imgBytes&&xc===0&&(xc=62500*Q1());var u=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Mc(e,e.stylesheets),e.unsuspend)){var f=e.unsuspend;e.unsuspend=null,f()}},(e.imgBytes>xc?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(u)}}:null}function X_(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Mc(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function Ll(){this.count--,X_(this)}function Oy(){this.imgCount--,X_(this)}var Sc=null;function Mc(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Sc=new Map,n.forEach(Py,e),Sc=null,Ll.call(e))}function Py(e,n){if(!(n.state.loading&4)){var a=Sc.get(e);if(a)var r=a.get(null);else{a=new Map,Sc.set(e,a);for(var u=e.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var v=u[f];(v.nodeName==="LINK"||v.getAttribute("media")!=="not all")&&(a.set(v.dataset.precedence,v),r=v)}r&&a.set(null,r)}u=n.instance,v=u.getAttribute("data-precedence"),f=a.get(v)||r,f===r&&a.set(null,u),a.set(v,u),this.count++,r=Ll.bind(this),u.addEventListener("load",r),u.addEventListener("error",r),f?f.parentNode.insertBefore(u,f.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(u,e.firstChild)),n.state.loading|=4}}var ho={$$typeof:q,Provider:null,Consumer:null,_currentValue:Me,_currentValue2:Me,_threadCount:0};function zy(e,n,a,r,u,f,v,N,V){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=pn(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=pn(0),this.hiddenUpdates=pn(null),this.identifierPrefix=r,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=v,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=V,this.transitionTypes=null,this.incompleteTransitions=new Map}function W_(e,n,a,r,u,f,v,N,V,it,mt,Et){return e=new zy(e,n,a,v,V,it,mt,Et,N),n=1,f===!0&&(n|=24),f=bi(3,null,null,n),e.current=f,f.stateNode=e,n=ad(),n.refCount++,e.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},ld(f),e}function Y_(e){return e?(e=Br,e):Br}function q_(e,n,a,r,u,f){u=Y_(u),r.context===null?r.context=u:r.pendingContext=u,r=vs(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=_s(e,r,n),a!==null&&(wi(a,e,n),cl(a,e,n))}function Z_(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function Xh(e,n){Z_(e,n),(e=e.alternate)&&Z_(e,n)}function j_(e){if(e.tag===13||e.tag===31){var n=Js(e,67108864);n!==null&&wi(n,e,67108864),Xh(e,67108864)}}function K_(e){if(e.tag===13||e.tag===31){var n=Bi();n=Di(n);var a=Js(e,n);a!==null&&wi(a,e,n),Xh(e,n)}}var po=!0;function Iy(e,n,a,r){var u=Ct.T;Ct.T=null;var f=Xt.p;try{Xt.p=2,Wh(e,n,a,r)}finally{Xt.p=f,Ct.T=u}}function By(e,n,a,r){var u=Ct.T;Ct.T=null;var f=Xt.p;try{Xt.p=8,Wh(e,n,a,r)}finally{Xt.p=f,Ct.T=u}}function Wh(e,n,a,r){if(po){var u=Yh(r);if(u===null)Ah(e,n,r,yc,a),J_(e,r);else if(Hy(u,e,n,a,r))r.stopPropagation();else if(J_(e,r),n&4&&-1<Fy.indexOf(e)){for(;u!==null;){var f=ee(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var v=Vn(f.pendingLanes);if(v!==0){var N=f;for(N.pendingLanes|=2,N.entangledLanes|=2;v;){var V=1<<31-Yt(v);N.entanglements[1]|=V,v&=~V}Na(f),(Ke&6)===0&&(oc=_t()+500,Al(0))}}break;case 31:case 13:N=Js(f,2),N!==null&&wi(N,f,2),cc(),Xh(f,2)}if(f=Yh(r),f===null&&Ah(e,n,r,yc,a),f===u)break;u=f}u!==null&&r.stopPropagation()}else Ah(e,n,r,null,a)}}function Yh(e){return e=Df(e),qh(e)}var yc=null;function qh(e){if(yc=null,e=qt(e),e!==null){var n=c(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=d(n),e!==null)return e;e=null}else if(a===31){if(e=h(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return yc=e,null}function Q_(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(xt()){case j:return 2;case F:return 8;case ut:case J:return 32;case ft:return 268435456;default:return 32}default:return 32}}var Zh=!1,Ns=null,Ds=null,Us=null,Ol=new Map,Pl=new Map,Ls=[],Fy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function J_(e,n){switch(e){case"focusin":case"focusout":Ns=null;break;case"dragenter":case"dragleave":Ds=null;break;case"mouseover":case"mouseout":Us=null;break;case"pointerover":case"pointerout":Ol.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Pl.delete(n.pointerId)}}function zl(e,n,a,r,u,f){return e===null||e.nativeEvent!==f?(e={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[u]},n!==null&&(n=ee(n),n!==null&&j_(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),e)}function Hy(e,n,a,r,u){switch(n){case"focusin":return Ns=zl(Ns,e,n,a,r,u),!0;case"dragenter":return Ds=zl(Ds,e,n,a,r,u),!0;case"mouseover":return Us=zl(Us,e,n,a,r,u),!0;case"pointerover":var f=u.pointerId;return Ol.set(f,zl(Ol.get(f)||null,e,n,a,r,u)),!0;case"gotpointercapture":return f=u.pointerId,Pl.set(f,zl(Pl.get(f)||null,e,n,a,r,u)),!0}return!1}function $_(e){var n=qt(e.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){e.blockedOn=n,ls(e.priority,function(){K_(a)});return}}else if(n===31){if(n=h(a),n!==null){e.blockedOn=n,ls(e.priority,function(){K_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function bc(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=Yh(e.nativeEvent);if(a===null){a=e.nativeEvent;var r=new a.constructor(a.type,a);Nf=r,a.target.dispatchEvent(r),Nf=null}else return n=ee(a),n!==null&&j_(n),e.blockedOn=a,!1;n.shift()}return!0}function tx(e,n,a){bc(e)&&a.delete(n)}function Gy(){Zh=!1,Ns!==null&&bc(Ns)&&(Ns=null),Ds!==null&&bc(Ds)&&(Ds=null),Us!==null&&bc(Us)&&(Us=null),Ol.forEach(tx),Pl.forEach(tx)}function Ec(e,n){e.blockedOn===n&&(e.blockedOn=null,Zh||(Zh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,Gy)))}var Tc=null;function ex(e){Tc!==e&&(Tc=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Tc===e&&(Tc=null);for(var n=0;n<e.length;n+=3){var a=e[n],r=e[n+1],u=e[n+2];if(typeof r!="function"){if(qh(r||a)===null)continue;break}var f=ee(a);f!==null&&(e.splice(n,3),n-=3,Cd(f,{pending:!0,data:u,method:a.method,action:r},r,u))}}))}function mo(e){function n(V){return Ec(V,e)}Ns!==null&&Ec(Ns,e),Ds!==null&&Ec(Ds,e),Us!==null&&Ec(Us,e),Ol.forEach(n),Pl.forEach(n);for(var a=0;a<Ls.length;a++){var r=Ls[a];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ls.length&&(a=Ls[0],a.blockedOn===null);)$_(a),a.blockedOn===null&&Ls.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var u=a[r],f=a[r+1],v=u[jn]||null;if(typeof f=="function")v||ex(a);else if(v){var N=null;if(f&&f.hasAttribute("formAction")){if(u=f,v=f[jn]||null)N=v.formAction;else if(qh(u)!==null)continue}else N=v.action;typeof N=="function"?a[r+1]=N:(a.splice(r,3),r-=3),ex(a)}}}function nx(){function e(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(v){return u=v})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,u=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function jh(e){this._internalRoot=e}Ac.prototype.render=jh.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=Bi();q_(a,r,e,n,null,null)},Ac.prototype.unmount=jh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;q_(e.current,2,null,e,null,null),cc(),n[D]=null}};function Ac(e){this._internalRoot=e}Ac.prototype.unstable_scheduleHydration=function(e){if(e){var n=oa();e={blockedOn:null,target:e,priority:n};for(var a=0;a<Ls.length&&n!==0&&n<Ls[a].priority;a++);Ls.splice(a,0,e),a===0&&$_(e)}};var ix=t.version;if(ix!=="19.3.1")throw Error(s(527,ix,"19.3.1"));Xt.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=m(n),e=e!==null?S(e):null,e=e===null?null:e.stateNode,e};var Vy={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Ct,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var wc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!wc.isDisabled&&wc.supportsFiber)try{Lt=wc.inject(Vy),Vt=wc}catch{}}return Bl.createRoot=function(e,n){if(!l(e))throw Error(s(299));var a=!1,r="",u=Yg,f=qg,v=Zg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(v=n.onRecoverableError)),n=W_(e,1,!1,null,null,a,r,null,u,f,v,nx),e[D]=n.current,Th(e),new jh(n)},Bl.hydrateRoot=function(e,n,a){if(!l(e))throw Error(s(299));var r=!1,u="",f=Yg,v=qg,N=Zg,V=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(v=a.onCaughtError),a.onRecoverableError!==void 0&&(N=a.onRecoverableError),a.formState!==void 0&&(V=a.formState)),n=W_(e,1,!0,n,a??null,r,u,V,f,v,N,nx),n.context=Y_(null),a=n.current,r=Bi(),r=Di(r),u=vs(r),u.callback=null,_s(a,u,r),a=r,n.current.lanes=a,$e(n,a),Na(n),e[D]=n.current,Th(e),new Ac(n)},Bl.version="19.3.1",Bl}var hx;function Jy(){if(hx)return Jh.exports;hx=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),Jh.exports=Qy(),Jh.exports}var $y=Jy();/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tb=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),_S=(...o)=>o.filter((t,i,s)=>!!t&&t.trim()!==""&&s.indexOf(t)===i).join(" ").trim();/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var eb={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nb=he.forwardRef(({color:o="currentColor",size:t=24,strokeWidth:i=2,absoluteStrokeWidth:s,className:l="",children:c,iconNode:d,...h},p)=>he.createElement("svg",{ref:p,...eb,width:t,height:t,stroke:o,strokeWidth:s?Number(i)*24/Number(t):i,className:_S("lucide",l),...h},[...d.map(([m,S])=>he.createElement(m,S)),...Array.isArray(c)?c:[c]]));/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xi=(o,t)=>{const i=he.forwardRef(({className:s,...l},c)=>he.createElement(nb,{ref:c,iconNode:t,className:_S(`lucide-${tb(o)}`,s),...l}));return i.displayName=`${o}`,i};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ib=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],px=xi("ArrowLeft",ib);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ab=[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]],sb=xi("Award",ab);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rb=[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]],ob=xi("Camera",rb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lb=[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]],ub=xi("Flame",lb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cb=[["path",{d:"M9 10h.01",key:"qbtxuw"}],["path",{d:"M15 10h.01",key:"1qmjsl"}],["path",{d:"M12 2a8 8 0 0 0-8 8v12l3-3 2.5 2.5L12 19l2.5 2.5L17 19l3 3V10a8 8 0 0 0-8-8z",key:"uwwb07"}]],mx=xi("Ghost",cb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fb=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z",key:"169xi5"}],["path",{d:"M15 5.764v15",key:"1pn4in"}],["path",{d:"M9 3.236v15",key:"1uimfh"}]],db=xi("Map",fb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hb=[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]],pb=xi("Pause",hb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mb=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],np=xi("Play",mb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gb=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],ip=xi("RotateCcw",gb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vb=[["line",{x1:"10",x2:"14",y1:"2",y2:"2",key:"14vaq8"}],["line",{x1:"12",x2:"15",y1:"14",y2:"11",key:"17fdiu"}],["circle",{cx:"12",cy:"14",r:"8",key:"1e1u0o"}]],_b=xi("Timer",vb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xb=[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6",key:"17hqa7"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18",key:"lmptdp"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22",key:"1nw9bq"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22",key:"1np0yb"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z",key:"u46fv3"}]],Sb=xi("Trophy",xb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mb=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],yb=xi("Volume2",Mb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bb=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],Eb=xi("VolumeX",bb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tb=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Ab=xi("X",Tb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wb=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],Rb=xi("Zap",wb),Cb="/campusrun/".replace(/\/$/,""),Nb=`${Cb}/api`;async function su(o,t){const i=await fetch(`${Nb}${o}`,{headers:{"Content-Type":"application/json",...(t==null?void 0:t.headers)||{}},...t}),s=await i.json().catch(()=>({}));if(!i.ok)throw new Error(s.error||`Request failed (${i.status})`);return s}function Db(){return su("/meta")}function Ub(o){return su("/players/guest",{method:"POST",body:JSON.stringify(o)})}function Lb(o="attendance-gate-cse",t="all"){return su(`/campus-run/leaderboard?routeId=${encodeURIComponent(o)}&branch=${encodeURIComponent(t)}`)}function Ob(o){return su(`/campus-run/ghost/${encodeURIComponent(o)}`)}function Pb(o){return su("/campus-run/records",{method:"POST",body:JSON.stringify(o)})}let Fl=null;function zb(){if(typeof window>"u")return null;const o=window.AudioContext||window.webkitAudioContext;return o?(Fl||(Fl=new o),Fl.state==="suspended"&&Fl.resume().catch(()=>{}),Fl):null}function Qa(o,t,i="triangle",s=.08,l=0){const c=zb();if(!c)return;const d=c.createOscillator(),h=c.createGain();d.type=i,d.frequency.setValueAtTime(o,c.currentTime+l),h.gain.setValueAtTime(s,c.currentTime+l),h.gain.exponentialRampToValueAtTime(.001,c.currentTime+l+t),d.connect(h),h.connect(c.destination),d.start(c.currentTime+l),d.stop(c.currentTime+l+t)}function go(o,t){if(o)try{t==="tap"?Qa(520,.07,"sine",.06):t==="correct"?(Qa(587.33,.1,"triangle",.09,0),Qa(880,.14,"triangle",.09,.08)):t==="miss"?(Qa(320,.11,"sawtooth",.05,0),Qa(240,.14,"sawtooth",.05,.09)):t==="finish"&&(Qa(523.25,.12,"triangle",.08,0),Qa(659.25,.12,"triangle",.08,.1),Qa(783.99,.14,"triangle",.08,.2),Qa(1046.5,.24,"triangle",.09,.3))}catch{}}const Mr=[{id:"bike",name:"Bike",emoji:"🏍️",tagline:"Fast & nimble • Quick turns",maxSpeed:64,accel:58,turnSpeed:2.9,primaryColor:959977,accentColor:988970},{id:"auto",name:"Auto",emoji:"🛺",tagline:"Classic 3-wheeler • Agile drift",maxSpeed:54,accel:48,turnSpeed:2.65,primaryColor:16436245,accentColor:1483594},{id:"buggy",name:"E-Buggy",emoji:"⚡",tagline:"Electric campus EV • Smooth torque",maxSpeed:50,accel:52,turnSpeed:2.55,primaryColor:16317180,accentColor:1357990},{id:"bus",name:"College Yellow Big Bus",emoji:"🚌",tagline:"Heavy highway boss • Unstoppable",maxSpeed:46,accel:34,turnSpeed:1.95,primaryColor:16498468,accentColor:1976635}],Tm=[{x:0,z:-220,w:880,d:18,name:"College Main Ln"},{x:10,z:-80,w:830,d:14},{x:10,z:62,w:830,d:14},{x:-30,z:235,w:740,d:14},{x:-425,z:30,w:16,d:560,name:"Mathiyasena Rd"},{x:-270,z:24,w:14,d:525},{x:-78,z:24,w:14,d:525},{x:118,z:24,w:14,d:525},{x:318,z:24,w:14,d:525}],Io=[{id:"aids",num:"36",name:"AI&DS Block",shortName:"#36 AI&DS",x:-135,z:-345,w:46,d:26,h:14,color:14739455,roofColor:5195493},{id:"acic",num:"★",name:"ACIC Mepco Innovative Foundation",shortName:"ACIC Foundation",x:16,z:-348,w:54,d:30,h:13,color:15857145,roofColor:959977},{id:"convention",num:"18",name:"Mepco Convention Centre",shortName:"#18 Convention Centre",x:-355,z:-290,w:86,d:54,h:20,color:16317180,roofColor:2450411},{id:"library",num:"3",name:"Library Block",shortName:"#3 Library",x:-218,z:-282,w:52,d:38,h:16,color:16708551,roofColor:889992},{id:"cse",num:"6",name:"Computer Engg. Block",shortName:"#6 CSE Block",x:-45,z:-290,w:84,d:64,h:18,color:14870768,roofColor:6514417,shape:"courtyard"},{id:"mech",num:"7",name:"Mechanical Engg. Block",shortName:"#7 Mech Block",x:112,z:-282,w:72,d:46,h:15,color:15857145,roofColor:16347926},{id:"guesthouse",num:"33",name:"Guest House",shortName:"#33 Guest House",x:264,z:-272,w:42,d:24,h:10,color:16776171,roofColor:8702998},{id:"narmada",num:"22",name:"Narmada Hostel",shortName:"#22 Narmada Hostel",x:405,z:-285,w:84,d:84,h:16,color:16708338,roofColor:15485081,shape:"star"},{id:"admin",num:"1",name:"Ayya Nadar Janaki Ammal Administrative Block",shortName:"#1 Admin Block",x:-350,z:-148,w:102,d:36,h:20,color:16777215,roofColor:15680580},{id:"civil",num:"2",name:"Civil Engineering Block",shortName:"#2 Civil Block",x:-214,z:-150,w:48,d:44,h:15,color:15857145,roofColor:959977,shape:"courtyard"},{id:"eee",num:"4",name:"EEE Block",shortName:"#4 EEE Block",x:-144,z:-150,w:48,d:38,h:15,color:16710083,roofColor:15381256,shape:"courtyard"},{id:"tmb",num:"17",name:"TMB Bank with ATM",shortName:"#17 TMB ATM",x:-102,z:-178,w:18,d:16,h:8,color:16777215,roofColor:1483594},{id:"ece",num:"5",name:"ECE Block",shortName:"#5 ECE Block",x:20,z:-150,w:84,d:34,h:16,color:15793658,roofColor:1357990},{id:"safety",num:"8",name:"Safety Engineering Block",shortName:"#8 Safety Block",x:162,z:-150,w:34,d:30,h:13,color:16317180,roofColor:16096779},{id:"brahmaputra",num:"24",name:"Brahmaputra Hostel",shortName:"#24 Brahmaputra",x:256,z:-150,w:74,d:42,h:16,color:15726335,roofColor:3900150},{id:"kavery",num:"23",name:"Kavery Hostel",shortName:"#23 Kavery Hostel",x:396,z:-150,w:72,d:42,h:16,color:16643327,roofColor:11032055,shape:"h"},{id:"sh",num:"13",name:"Science & Humanities Block",shortName:"#13 S&H Block",x:-210,z:-12,w:64,d:48,h:16,color:16317180,roofColor:1096065,shape:"courtyard"},{id:"canteen",num:"14",name:"Students' Amenities Centre - I (Canteen)",shortName:"#14 Canteen (Amenities I)",x:-124,z:-42,w:36,d:28,h:11,color:16772565,roofColor:16347926},{id:"principal",num:"30",name:"Principal's Quarters",shortName:"#30 Principal Qtrs",x:-136,z:24,w:30,d:22,h:9,color:16776171,roofColor:13273604},{id:"workshop",num:"9",name:"Central Workshop & Dispensary",shortName:"#9 Workshop & Dispensary",x:-14,z:-16,w:56,d:44,h:14,color:16777215,roofColor:16007006},{id:"krishna",num:"20",name:"Krishna Hostel",shortName:"#20 Krishna Hostel",x:218,z:-10,w:72,d:52,h:16,color:15793652,roofColor:2278750,shape:"y"},{id:"godavari",num:"21",name:"Godavari Hostel",shortName:"#21 Godavari Hostel",x:396,z:-10,w:72,d:52,h:16,color:15531775,roofColor:440020,shape:"h"},{id:"staffb",num:"32",name:"Staff Quarters - B-S Blocks",shortName:"#32 Staff Qtrs B-S",x:-460,z:76,w:36,d:148,h:10,color:16317180,roofColor:6583435},{id:"yamuna",num:"25",name:"Yamuna Hostel",shortName:"#25 Yamuna Hostel",x:-350,z:128,w:72,d:38,h:15,color:16642808,roofColor:15485081},{id:"ganga",num:"26",name:"Ganga Hostel",shortName:"#26 Ganga Hostel",x:-212,z:128,w:54,d:38,h:15,color:16118783,roofColor:9133302},{id:"stadium",num:"15",name:"Indoor Stadium & Gymnasium",shortName:"#15 Indoor Stadium",x:26,z:92,w:54,d:26,h:12,color:15857145,roofColor:959977},{id:"yoga",num:"19",name:"Yoga & Rifle Shooting Range",shortName:"#19 Yoga & Range",x:86,z:88,w:26,d:22,h:9,color:16710083,roofColor:8702998},{id:"pavilion",num:"16",name:"Sports Pavilion & Gallery",shortName:"#16 Sports Pavilion",x:-46,z:174,w:22,d:48,h:10,color:16317180,roofColor:16347926},{id:"waterplant",num:"34",name:"Mineral Water Plant",shortName:"#34 Water Plant",x:86,z:126,w:20,d:18,h:8,color:14742270,roofColor:165063},{id:"arch",num:"11",name:"Architecture Block",shortName:"#11 Architecture",x:216,z:144,w:68,d:56,h:16,color:16776171,roofColor:14251782,shape:"courtyard"},{id:"biotech",num:"10",name:"Biotechnology Block",shortName:"#10 Biotech Block",x:392,z:142,w:60,d:44,h:15,color:15531509,roofColor:366185},{id:"staffa",num:"31",name:"Staff Quarters - A Block",shortName:"#31 Staff Qtrs A",x:-234,z:196,w:26,d:20,h:9,color:16317180,roofColor:6583435},{id:"sindhu",num:"27",name:"Sindhu Hostel",shortName:"#27 Sindhu Hostel",x:-350,z:288,w:74,d:44,h:16,color:16317180,roofColor:6514417},{id:"mahanathi",num:"28",name:"Mahanathi Hostel",shortName:"#28 Mahanathi",x:-212,z:288,w:72,d:44,h:16,color:15793658,roofColor:1357990},{id:"thamirabharani",num:"29",name:"Thamirabharani Hostel",shortName:"#29 Thamirabharani",x:-160,z:348,w:78,d:44,h:16,color:16708338,roofColor:15680580},{id:"mca",num:"12",name:"Management Studies & MCA Block",shortName:"#12 MCA / Mgmt",x:222,z:298,w:76,d:68,h:17,color:16317180,roofColor:16347926,shape:"courtyard"},{id:"amenities2",num:"35",name:"Students' Amenities Centre - II",shortName:"#35 Amenities II",x:374,z:306,w:34,d:26,h:10,color:16772565,roofColor:16096779}],Ib=[{id:"tk1",kind:"jigarthanda",label:"Jigarthanda Token",emoji:"🥤",points:50,boost:2.2,x:-108,z:-80},{id:"tk2",kind:"chickenpuffs",label:"Chicken Puffs Token",emoji:"🥟",points:50,boost:1.5,x:-78,z:-50},{id:"tk3",kind:"munch",label:"Munch Token",emoji:"🍫",points:50,boost:1,x:-140,z:-80},{id:"tk4",kind:"dairymilk",label:"Dairy Milk Token",emoji:"💜",points:60,boost:1.4,x:-78,z:-18},{id:"tk5",kind:"jigarthanda",label:"Jigarthanda Token",emoji:"🥤",points:50,boost:2.2,x:-162,z:-80},{id:"tk6",kind:"chickenpuffs",label:"Chicken Puffs Token",emoji:"🥟",points:50,boost:1.5,x:-78,z:-72}],Pp=[{id:"sb1",label:"Library Speed Bump",x:-215,z:-220,axis:"ew"},{id:"sb2",label:"ECE Dept Speed Bump",x:18,z:-220,axis:"ew"},{id:"sb3",label:"Brahmaputra Gate Bump",x:245,z:-220,axis:"ew"},{id:"sb4",label:"Canteen Road Bump",x:-165,z:-80,axis:"ew"},{id:"sb5",label:"Workshop Speed Bump",x:20,z:-80,axis:"ew"},{id:"sb6",label:"Krishna Hostel Bump",x:195,z:-80,axis:"ew"},{id:"sb7",label:"EEE Ave Speed Bump",x:-78,z:-145,axis:"ns"},{id:"sb8",label:"Hostel Spine Bump",x:118,z:-145,axis:"ns"}],gr=[{id:"attendance-gate-cse",mode:"attendance",title:"8:59 AM Sprint: Main Gate → CSE",shortLabel:"Gate → #6 CSE",description:"Beat the 8:59 AM bell! Race from #1 Admin Gate down College Main Ln before the CSE professor locks the door.",badge:"🏃 8:59 AM Sprint",accent:"#ef4444",deadlineSec:42,startX:-375,startZ:-220,startHeading:Math.PI/2,steps:[{id:"gate-1",label:"ECE Junction Shortcut",toastText:"⏱️ Halfway there! Keep pushing toward CSE!",x:-145,z:-220,radius:13,color:3718648},{id:"gate-2",label:"#6 CSE Dept Door",toastText:"🎓 Made it just before the door locked! Present!",x:-45,z:-242,radius:15,color:2278750}]},{id:"attendance-hostel-main",mode:"attendance",title:"8:59 AM Sprint: Hostel → Main Block",shortLabel:"Hostels → #1 Admin",description:"Woke up at 8:54 AM! Sprint from Narmada/Brahmaputra Hostel Road straight to #1 Admin Block before roll call ends.",badge:"🏃 Popular Route",accent:"#f97316",deadlineSec:46,startX:318,startZ:-220,startHeading:-Math.PI/2,steps:[{id:"hm-1",label:"ECE Main Gate Check",toastText:"⚡ Passing ECE! Professor already has the pen ready!",x:20,z:-220,radius:13,color:3718648},{id:"hm-2",label:"#1 Admin Main Block",toastText:"🎓 Marked Present at #1 Admin Block!",x:-350,z:-195,radius:16,color:2278750}]},{id:"attendance-hostel-mech",mode:"attendance",title:"8:59 AM Sprint: Krishna Hostel → Mech",shortLabel:"Krishna → #7 Mech",description:"Dash north from #20 Krishna Hostel straight up the avenue to #7 Mechanical Block before workshop attendance closes.",badge:"🏃 Morning Dash",accent:"#eab308",deadlineSec:34,startX:118,startZ:-15,startHeading:Math.PI,steps:[{id:"km-1",label:"College Main Ln Turn",toastText:"🔥 Almost at Mech Block — watch the corner!",x:118,z:-220,radius:13,color:3718648},{id:"km-2",label:"#7 Mechanical Block",toastText:"🛠️ Slipped into Mechanical Block before lock!",x:112,z:-242,radius:15,color:2278750}]},{id:"delivery-canteen-squad",mode:"delivery",title:"Canteen Delivery: Samosas, Chai & Meals",shortLabel:"Canteen → Hostel & CSE",description:"Deliver steaming hot samosas & chai from #14 Canteen to Krishna Hostel & CSE Block. Brake (<38 km/h) over yellow speed bumps or your parcel spills!",badge:"🥟 Hot Delivery",accent:"#f59e0b",deadlineSec:65,startX:-124,startZ:-80,startHeading:Math.PI/2,steps:[{id:"del-1",label:"Drop 1: #20 Krishna Hostel (Chai)",toastText:"☕ Chai delivered hot to Krishna Hostel! Next: CSE Squad!",x:215,z:-80,radius:14,color:16096779},{id:"del-2",label:"Drop 2: #6 CSE Block (Samosas & Meals)",toastText:"🥟 Hot samosas & meals delivered intact!",x:-45,z:-220,radius:15,color:2278750}]},{id:"assignment-xerox-lab",mode:"assignment",title:"Assignment Rush: Xerox → Lab Deadline",shortLabel:"Xerox → #5 ECE Lab",description:"Stage 1: Grab your printed record book at Library/TMB Xerox. Stage 2: Sprint to #5 ECE Lab before the deadline timer hits 00.0!",badge:"📚 Record Rush",accent:"#8b5cf6",deadlineSec:54,startX:-350,startZ:62,startHeading:Math.PI/2,steps:[{id:"asg-1",label:"Pick Up Printed Record @ Xerox (#17/#3)",toastText:"🖨️ Printed record book grabbed! Floor it to #5 ECE Lab!",x:-115,z:-220,radius:14,color:11032055},{id:"asg-2",label:"Submit @ #5 ECE Lab Desk",toastText:"📚 Record book stamped & submitted before deadline!",x:20,z:-205,radius:15,color:2278750}]},{id:"freeroam-campus",mode:"freeroam",title:"Free Roam Campus & Practice",shortLabel:"Free Roam Mepco",description:"Cruise all 36 Mepco buildings, collect Canteen food boards for Nitro Boost, and practice routes in Day, Sunset, or Neon Night!",badge:"🌴 Free Drive",accent:"#14b8a6",deadlineSec:0,startX:-310,startZ:-220,startHeading:Math.PI/2,steps:[]}],Ps={minX:-485,maxX:485,minZ:-375,maxZ:380};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Am="187",Bb=0,gx=1,Fb=2,nf=1,xS=2,Kl=3,br=0,gi=1,va=2,yr=0,Jl=1,Er=2,vx=3,_x=4,Hb=5,zo=100,Gb=101,Vb=102,kb=103,Xb=104,Wb=200,Yb=201,qb=202,Zb=203,SS=204,MS=205,jb=206,Kb=207,Qb=208,Jb=209,$b=210,tE=211,eE=212,nE=213,iE=214,zp=0,Ip=1,Bp=2,$l=3,Fp=4,Hp=5,Gp=6,Vp=7,yS=0,aE=1,sE=2,ss=0,wm=1,Rm=2,Cm=3,Mf=4,Nm=5,Dm=6,Um=7,bS=300,Fo=301,tu=302,ap=303,sp=304,eu=1e3,pi=1001,kp=1002,ni=1003,rE=1004,Rc=1005,Ci=1006,rp=1007,Vs=1008,Vi=1009,ES=1010,TS=1011,nu=1012,Lm=1013,Pa=1014,_a=1015,vi=1016,Om=1017,Pm=1018,Ho=1020,AS=35902,wS=35899,RS=1021,CS=1022,Oa=1023,Ys=1026,ks=1027,zm=1028,Im=1029,Tr=1030,Bm=1031,Fm=1033,af=33776,sf=33777,rf=33778,of=33779,Xp=35840,Wp=35841,Yp=35842,qp=35843,Zp=36196,jp=37492,Kp=37496,Qp=37488,Jp=37489,ff=37490,$p=37491,tm=37808,em=37809,nm=37810,im=37811,am=37812,sm=37813,rm=37814,om=37815,lm=37816,um=37817,cm=37818,fm=37819,dm=37820,hm=37821,pm=36492,mm=36494,gm=36495,vm=36283,_m=36284,df=36285,xm=36286,oE=3200,Sm=0,lE=1,Gs="",Ri="srgb",hf="srgb-linear",pf="linear",en="srgb",op=7680,uE=519,cE=512,fE=513,dE=514,NS=515,hE=516,pE=517,DS=518,US=519,LS=35044,xx="300 es",xa=2e3,iu=2001;function mE(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function mf(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function gE(){const o=mf("canvas");return o.style.display="block",o}const Sx={};function gf(...o){const t="THREE."+o.shift();console.log(t,...o)}function OS(o){const t=o[0];if(typeof t=="string"&&t.startsWith("TSL:")){const i=o[1];i&&i.isStackTrace?o[0]+=" "+i.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function Se(...o){o=OS(o);const t="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...o)}}function Ze(...o){o=OS(o);const t="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...o)}}function lf(...o){const t=o.join(" ");t in Sx||(Sx[t]=!0,Se(...o))}function vE(o,t,i){return new Promise(function(s,l){function c(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:s()}}setTimeout(c,i)})}const _E={[zp]:zp,[Bp]:Gp,[Fp]:Fp,[$l]:Hp,[Ip]:Ip,[Gp]:Bp,[Vp]:Vp,[Hp]:$l};class wr{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(i)===-1&&s[t].push(i)}hasEventListener(t,i){const s=this._listeners;return s===void 0?!1:s[t]!==void 0&&s[t].indexOf(i)!==-1}removeEventListener(t,i){const s=this._listeners;if(s===void 0)return;const l=s[t];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(t){const i=this._listeners;if(i===void 0)return;const s=i[t.type];if(s!==void 0){t.target=this;const l=s.slice(0);for(let c=0,d=l.length;c<d;c++)l[c].call(this,t);t.target=null}}}const ai=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lp=Math.PI/180,Mm=180/Math.PI;function Rr(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(ai[o&255]+ai[o>>8&255]+ai[o>>16&255]+ai[o>>24&255]+"-"+ai[t&255]+ai[t>>8&255]+"-"+ai[t>>16&15|64]+ai[t>>24&255]+"-"+ai[i&63|128]+ai[i>>8&255]+"-"+ai[i>>16&255]+ai[i>>24&255]+ai[s&255]+ai[s>>8&255]+ai[s>>16&255]+ai[s>>24&255]).toLowerCase()}function Ge(o,t,i){return Math.max(t,Math.min(i,o))}function xE(o,t){return(o%t+t)%t}function up(o,t,i){return(1-i)*o+i*t}function SE(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function yf(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function PS(o,t){if(t.constructor===Float32Array)return o;const i=yf(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/i,-1)}function zS(o,t){if(t.constructor===Float32Array)return o;const i=yf(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*i)}const Jm=class Jm{constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,s=this.y,l=t.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Ge(this.x,t.x,i.x),this.y=Ge(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=Ge(this.x,t,i),this.y=Ge(this.y,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ge(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Ge(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y;return i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-t.x,d=this.y-t.y;return this.x=c*s-d*l+t.x,this.y=c*l+d*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Jm.prototype.isVector2=!0;let ne=Jm;class Wo{constructor(t=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=s,this._w=l}static slerpFlat(t,i,s,l,c,d,h){let p=s[l+0],m=s[l+1],S=s[l+2],g=s[l+3],_=c[d+0],b=c[d+1],E=c[d+2],L=c[d+3];if(g!==L||p!==_||m!==b||S!==E){let y=p*_+m*b+S*E+g*L;y<0&&(_=-_,b=-b,E=-E,L=-L,y=-y);let M=1-h;if(y<.9995){const w=Math.acos(y),P=Math.sin(w);M=Math.sin(M*w)/P,h=Math.sin(h*w)/P,p=p*M+_*h,m=m*M+b*h,S=S*M+E*h,g=g*M+L*h}else{p=p*M+_*h,m=m*M+b*h,S=S*M+E*h,g=g*M+L*h;const w=1/Math.sqrt(p*p+m*m+S*S+g*g);p*=w,m*=w,S*=w,g*=w}}t[i]=p,t[i+1]=m,t[i+2]=S,t[i+3]=g}static multiplyQuaternionsFlat(t,i,s,l,c,d){const h=s[l],p=s[l+1],m=s[l+2],S=s[l+3],g=c[d],_=c[d+1],b=c[d+2],E=c[d+3];return t[i]=h*E+S*g+p*b-m*_,t[i+1]=p*E+S*_+m*g-h*b,t[i+2]=m*E+S*b+h*_-p*g,t[i+3]=S*E-h*g-p*_-m*b,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,s,l){return this._x=t,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const s=t._x,l=t._y,c=t._z,d=t._order,h=Math.cos,p=Math.sin,m=h(s/2),S=h(l/2),g=h(c/2),_=p(s/2),b=p(l/2),E=p(c/2);switch(d){case"XYZ":this._x=_*S*g+m*b*E,this._y=m*b*g-_*S*E,this._z=m*S*E+_*b*g,this._w=m*S*g-_*b*E;break;case"YXZ":this._x=_*S*g+m*b*E,this._y=m*b*g-_*S*E,this._z=m*S*E-_*b*g,this._w=m*S*g+_*b*E;break;case"ZXY":this._x=_*S*g-m*b*E,this._y=m*b*g+_*S*E,this._z=m*S*E+_*b*g,this._w=m*S*g-_*b*E;break;case"ZYX":this._x=_*S*g-m*b*E,this._y=m*b*g+_*S*E,this._z=m*S*E-_*b*g,this._w=m*S*g+_*b*E;break;case"YZX":this._x=_*S*g+m*b*E,this._y=m*b*g+_*S*E,this._z=m*S*E-_*b*g,this._w=m*S*g-_*b*E;break;case"XZY":this._x=_*S*g-m*b*E,this._y=m*b*g-_*S*E,this._z=m*S*E+_*b*g,this._w=m*S*g+_*b*E;break;default:Se("Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const s=i/2,l=Math.sin(s);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,s=i[0],l=i[4],c=i[8],d=i[1],h=i[5],p=i[9],m=i[2],S=i[6],g=i[10],_=s+h+g;if(_>0){const b=.5/Math.sqrt(_+1);this._w=.25/b,this._x=(S-p)*b,this._y=(c-m)*b,this._z=(d-l)*b}else if(s>h&&s>g){const b=2*Math.sqrt(1+s-h-g);this._w=(S-p)/b,this._x=.25*b,this._y=(l+d)/b,this._z=(c+m)/b}else if(h>g){const b=2*Math.sqrt(1+h-s-g);this._w=(c-m)/b,this._x=(l+d)/b,this._y=.25*b,this._z=(p+S)/b}else{const b=2*Math.sqrt(1+g-s-h);this._w=(d-l)/b,this._x=(c+m)/b,this._y=(p+S)/b,this._z=.25*b}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let s=t.dot(i)+1;return s<1e-8?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ge(this.dot(t),-1,1)))}rotateTowards(t,i){const s=this.angleTo(t);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const s=t._x,l=t._y,c=t._z,d=t._w,h=i._x,p=i._y,m=i._z,S=i._w;return this._x=s*S+d*h+l*m-c*p,this._y=l*S+d*p+c*h-s*m,this._z=c*S+d*m+s*p-l*h,this._w=d*S-s*h-l*p-c*m,this._onChangeCallback(),this}slerp(t,i){let s=t._x,l=t._y,c=t._z,d=t._w,h=this.dot(t);h<0&&(s=-s,l=-l,c=-c,d=-d,h=-h);let p=1-i;if(h<.9995){const m=Math.acos(h),S=Math.sin(m);p=Math.sin(p*m)/S,i=Math.sin(i*m)/S,this._x=this._x*p+s*i,this._y=this._y*p+l*i,this._z=this._z*p+c*i,this._w=this._w*p+d*i,this._onChangeCallback()}else this._x=this._x*p+s*i,this._y=this._y*p+l*i,this._z=this._z*p+c*i,this._w=this._w*p+d*i,this.normalize();return this}slerpQuaternions(t,i,s){return this.copy(t).slerp(i,s)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(t),l*Math.cos(t),c*Math.sin(i),c*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const $m=class $m{constructor(t=0,i=0,s=0){this.x=t,this.y=i,this.z=s}set(t,i,s){return s===void 0&&(s=this.z),this.x=t,this.y=i,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(Mx.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(Mx.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,s=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,c=t.elements,d=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*d,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*d,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*d,this}applyQuaternion(t){const i=this.x,s=this.y,l=this.z,c=t.x,d=t.y,h=t.z,p=t.w,m=2*(d*l-h*s),S=2*(h*i-c*l),g=2*(c*s-d*i);return this.x=i+p*m+d*g-h*S,this.y=s+p*S+h*m-c*g,this.z=l+p*g+c*S-d*m,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,s=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Ge(this.x,t.x,i.x),this.y=Ge(this.y,t.y,i.y),this.z=Ge(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=Ge(this.x,t,i),this.y=Ge(this.y,t,i),this.z=Ge(this.z,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ge(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const s=t.x,l=t.y,c=t.z,d=i.x,h=i.y,p=i.z;return this.x=l*p-c*h,this.y=c*d-s*p,this.z=s*h-l*d,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const s=t.dot(this)/i;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return cp.copy(this).projectOnVector(t),this.sub(cp)}reflect(t){return this.sub(cp.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Ge(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y,l=this.z-t.z;return i*i+s*s+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,s){const l=Math.sin(i)*t;return this.x=l*Math.sin(s),this.y=Math.cos(i)*t,this.z=l*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,s){return this.x=t*Math.sin(i),this.y=s,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(t),this.y=i,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};$m.prototype.isVector3=!0;let et=$m;const cp=new et,Mx=new Wo,t0=class t0{constructor(t,i,s,l,c,d,h,p,m){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,s,l,c,d,h,p,m)}set(t,i,s,l,c,d,h,p,m){const S=this.elements;return S[0]=t,S[1]=l,S[2]=h,S[3]=i,S[4]=c,S[5]=p,S[6]=s,S[7]=d,S[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(t,i,s){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,c=this.elements,d=s[0],h=s[3],p=s[6],m=s[1],S=s[4],g=s[7],_=s[2],b=s[5],E=s[8],L=l[0],y=l[3],M=l[6],w=l[1],P=l[4],C=l[7],B=l[2],U=l[5],x=l[8];return c[0]=d*L+h*w+p*B,c[3]=d*y+h*P+p*U,c[6]=d*M+h*C+p*x,c[1]=m*L+S*w+g*B,c[4]=m*y+S*P+g*U,c[7]=m*M+S*C+g*x,c[2]=_*L+b*w+E*B,c[5]=_*y+b*P+E*U,c[8]=_*M+b*C+E*x,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],d=t[4],h=t[5],p=t[6],m=t[7],S=t[8];return i*d*S-i*h*m-s*c*S+s*h*p+l*c*m-l*d*p}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],d=t[4],h=t[5],p=t[6],m=t[7],S=t[8],g=S*d-h*m,_=h*p-S*c,b=m*c-d*p,E=i*g+s*_+l*b;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const L=1/E;return t[0]=g*L,t[1]=(l*m-S*s)*L,t[2]=(h*s-l*d)*L,t[3]=_*L,t[4]=(S*i-l*p)*L,t[5]=(l*c-h*i)*L,t[6]=b*L,t[7]=(s*p-m*i)*L,t[8]=(d*i-s*c)*L,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,s,l,c,d,h){const p=Math.cos(c),m=Math.sin(c);return this.set(s*p,s*m,-s*(p*d+m*h)+d+t,-l*m,l*p,-l*(-m*d+p*h)+h+i,0,0,1),this}scale(t,i){return lf("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fp.makeScale(t,i)),this}rotate(t){return lf("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fp.makeRotation(-t)),this}translate(t,i){return lf("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fp.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<9;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}};t0.prototype.isMatrix3=!0;let ye=t0;const fp=new ye,yx=new ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bx=new ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ME(){const o={enabled:!0,workingColorSpace:hf,spaces:{},convert:function(l,c,d){return this.enabled===!1||c===d||!c||!d||(this.spaces[c].transfer===en&&(l.r=rs(l.r),l.g=rs(l.g),l.b=rs(l.b)),this.spaces[c].primaries!==this.spaces[d].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===en&&(l.r=Bo(l.r),l.g=Bo(l.g),l.b=Bo(l.b))),l},workingToColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},colorSpaceToWorking:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===Gs?pf:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,d){return l.copy(this.spaces[d].fromXYZ).multiply(this.spaces[c].toXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[hf]:{primaries:t,whitePoint:s,transfer:pf,toXYZ:yx,fromXYZ:bx,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Ri},outputColorSpaceConfig:{drawingBufferColorSpace:Ri}},[Ri]:{primaries:t,whitePoint:s,transfer:en,toXYZ:yx,fromXYZ:bx,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Ri}}}),o}const He=ME();function rs(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Bo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let vo;class yE{static getDataURL(t,i="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let s;if(t instanceof HTMLCanvasElement)s=t;else{vo===void 0&&(vo=mf("canvas")),vo.width=t.width,vo.height=t.height;const l=vo.getContext("2d");t instanceof ImageData?l.putImageData(t,0,0):l.drawImage(t,0,0,t.width,t.height),s=vo}return s.toDataURL(i)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=mf("canvas");i.width=t.width,i.height=t.height;const s=i.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const l=s.getImageData(0,0,t.width,t.height),c=l.data;for(let d=0;d<c.length;d++)c[d]=rs(c[d]/255)*255;return s.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(rs(i[s]/255)*255):i[s]=rs(i[s]);return{data:i,width:t.width,height:t.height}}else return Se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let bE=0;class Hm{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bE++}),this.uuid=Rr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?t.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?t.set(i.displayWidth,i.displayHeight,0):i!==null?t.set(i.width||0,i.height||0,i.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?c.push(dp(l[d].image)):c.push(dp(l[d]))}else c=dp(l);s.url=c}return i||(t.images[this.uuid]=s),s}}function dp(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?yE.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(Se("Texture: Unable to serialize Texture."),{})}let EE=0;const hp=new et;class ri extends wr{constructor(t=ri.DEFAULT_IMAGE,i=ri.DEFAULT_MAPPING,s=pi,l=pi,c=Ci,d=Vs,h=Oa,p=Vi,m=ri.DEFAULT_ANISOTROPY,S=Gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:EE++}),this.uuid=Rr(),this.name="",this.source=new Hm(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=d,this.anisotropy=m,this.format=h,this.internalFormat=null,this.type=p,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=S,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hp).x}get height(){return this.source.getSize(hp).y}get depth(){return this.source.getSize(hp).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const i in t){const s=t[i];if(s===void 0){Se(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){Se(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bS)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case eu:t.x=t.x-Math.floor(t.x);break;case pi:t.x=t.x<0?0:1;break;case kp:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case eu:t.y=t.y-Math.floor(t.y);break;case pi:t.y=t.y<0?0:1;break;case kp:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ri.DEFAULT_IMAGE=null;ri.DEFAULT_MAPPING=bS;ri.DEFAULT_ANISOTROPY=1;const e0=class e0{constructor(t=0,i=0,s=0,l=1){this.x=t,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,s,l){return this.x=t,this.y=i,this.z=s,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,c=this.w,d=t.elements;return this.x=d[0]*i+d[4]*s+d[8]*l+d[12]*c,this.y=d[1]*i+d[5]*s+d[9]*l+d[13]*c,this.z=d[2]*i+d[6]*s+d[10]*l+d[14]*c,this.w=d[3]*i+d[7]*s+d[11]*l+d[15]*c,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,s,l,c;const p=t.elements,m=p[0],S=p[4],g=p[8],_=p[1],b=p[5],E=p[9],L=p[2],y=p[6],M=p[10];if(Math.abs(S-_)<.01&&Math.abs(g-L)<.01&&Math.abs(E-y)<.01){if(Math.abs(S+_)<.1&&Math.abs(g+L)<.1&&Math.abs(E+y)<.1&&Math.abs(m+b+M-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const P=(m+1)/2,C=(b+1)/2,B=(M+1)/2,U=(S+_)/4,x=(g+L)/4,T=(E+y)/4;return P>C&&P>B?P<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(P),l=U/s,c=x/s):C>B?C<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(C),s=U/l,c=T/l):B<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(B),s=x/c,l=T/c),this.set(s,l,c,i),this}let w=Math.sqrt((y-E)*(y-E)+(g-L)*(g-L)+(_-S)*(_-S));return Math.abs(w)<.001&&(w=1),this.x=(y-E)/w,this.y=(g-L)/w,this.z=(_-S)/w,this.w=Math.acos((m+b+M-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Ge(this.x,t.x,i.x),this.y=Ge(this.y,t.y,i.y),this.z=Ge(this.z,t.z,i.z),this.w=Ge(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=Ge(this.x,t,i),this.y=Ge(this.y,t,i),this.z=Ge(this.z,t,i),this.w=Ge(this.w,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ge(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this.w=t.w+(i.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};e0.prototype.isVector4=!0;let _n=e0;class TE extends wr{constructor(t=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ci,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=s.depth,this.scissor=new _n(0,0,t,i),this.scissorTest=!1,this.viewport=new _n(0,0,t,i),this.textures=[];const l=s.count;for(let c=0;c<l;c++)this.textures[c]=new ri({width:t,height:i,depth:s.depth}),this.textures[c].isRenderTargetTexture=!0,this.textures[c].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(t={}){const i={minFilter:Ci,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(i.mapping=t.mapping),t.wrapS!==void 0&&(i.wrapS=t.wrapS),t.wrapT!==void 0&&(i.wrapT=t.wrapT),t.wrapR!==void 0&&(i.wrapR=t.wrapR),t.magFilter!==void 0&&(i.magFilter=t.magFilter),t.minFilter!==void 0&&(i.minFilter=t.minFilter),t.format!==void 0&&(i.format=t.format),t.type!==void 0&&(i.type=t.type),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(i.colorSpace=t.colorSpace),t.flipY!==void 0&&(i.flipY=t.flipY),t.generateMipmaps!==void 0&&(i.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(i.internalFormat=t.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,i,s=1){if(this.width!==t||this.height!==i||this.depth!==s){this.width=t,this.height=i,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=t,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++){this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},t.textures[i].image);this.textures[i].source=new Hm(l)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const i=t.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _i extends TE{constructor(t=1,i=1,s={}){super(t,i,s),this.isWebGLRenderTarget=!0}}class IS extends ri{constructor(t=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=ni,this.minFilter=ni,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class AE extends ri{constructor(t=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=ni,this.minFilter=ni,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Sf=class Sf{constructor(t,i,s,l,c,d,h,p,m,S,g,_,b,E,L,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,s,l,c,d,h,p,m,S,g,_,b,E,L,y)}set(t,i,s,l,c,d,h,p,m,S,g,_,b,E,L,y){const M=this.elements;return M[0]=t,M[4]=i,M[8]=s,M[12]=l,M[1]=c,M[5]=d,M[9]=h,M[13]=p,M[2]=m,M[6]=S,M[10]=g,M[14]=_,M[3]=b,M[7]=E,M[11]=L,M[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Sf().fromArray(this.elements)}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(t){const i=this.elements,s=t.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,s){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),s.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(t,i,s){return this.set(t.x,i.x,s.x,0,t.y,i.y,s.y,0,t.z,i.z,s.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const i=this.elements,s=t.elements,l=1/_o.setFromMatrixColumn(t,0).length(),c=1/_o.setFromMatrixColumn(t,1).length(),d=1/_o.setFromMatrixColumn(t,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*d,i[9]=s[9]*d,i[10]=s[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,s=t.x,l=t.y,c=t.z,d=Math.cos(s),h=Math.sin(s),p=Math.cos(l),m=Math.sin(l),S=Math.cos(c),g=Math.sin(c);if(t.order==="XYZ"){const _=d*S,b=d*g,E=h*S,L=h*g;i[0]=p*S,i[4]=-p*g,i[8]=m,i[1]=b+E*m,i[5]=_-L*m,i[9]=-h*p,i[2]=L-_*m,i[6]=E+b*m,i[10]=d*p}else if(t.order==="YXZ"){const _=p*S,b=p*g,E=m*S,L=m*g;i[0]=_+L*h,i[4]=E*h-b,i[8]=d*m,i[1]=d*g,i[5]=d*S,i[9]=-h,i[2]=b*h-E,i[6]=L+_*h,i[10]=d*p}else if(t.order==="ZXY"){const _=p*S,b=p*g,E=m*S,L=m*g;i[0]=_-L*h,i[4]=-d*g,i[8]=E+b*h,i[1]=b+E*h,i[5]=d*S,i[9]=L-_*h,i[2]=-d*m,i[6]=h,i[10]=d*p}else if(t.order==="ZYX"){const _=d*S,b=d*g,E=h*S,L=h*g;i[0]=p*S,i[4]=E*m-b,i[8]=_*m+L,i[1]=p*g,i[5]=L*m+_,i[9]=b*m-E,i[2]=-m,i[6]=h*p,i[10]=d*p}else if(t.order==="YZX"){const _=d*p,b=d*m,E=h*p,L=h*m;i[0]=p*S,i[4]=L-_*g,i[8]=E*g+b,i[1]=g,i[5]=d*S,i[9]=-h*S,i[2]=-m*S,i[6]=b*g+E,i[10]=_-L*g}else if(t.order==="XZY"){const _=d*p,b=d*m,E=h*p,L=h*m;i[0]=p*S,i[4]=-g,i[8]=m*S,i[1]=_*g+L,i[5]=d*S,i[9]=b*g-E,i[2]=E*g-b,i[6]=h*S,i[10]=L*g+_}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wE,t,RE)}lookAt(t,i,s){const l=this.elements;return Hi.subVectors(t,i),Hi.lengthSq()===0&&(Hi.z=1),Hi.normalize(),zs.crossVectors(s,Hi),zs.lengthSq()===0&&(Math.abs(s.z)===1?Hi.x+=1e-4:Hi.z+=1e-4,Hi.normalize(),zs.crossVectors(s,Hi)),zs.normalize(),Cc.crossVectors(Hi,zs),l[0]=zs.x,l[4]=Cc.x,l[8]=Hi.x,l[1]=zs.y,l[5]=Cc.y,l[9]=Hi.y,l[2]=zs.z,l[6]=Cc.z,l[10]=Hi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,c=this.elements,d=s[0],h=s[4],p=s[8],m=s[12],S=s[1],g=s[5],_=s[9],b=s[13],E=s[2],L=s[6],y=s[10],M=s[14],w=s[3],P=s[7],C=s[11],B=s[15],U=l[0],x=l[4],T=l[8],H=l[12],I=l[1],G=l[5],W=l[9],st=l[13],z=l[2],q=l[6],k=l[10],X=l[14],rt=l[3],tt=l[7],pt=l[11],bt=l[15];return c[0]=d*U+h*I+p*z+m*rt,c[4]=d*x+h*G+p*q+m*tt,c[8]=d*T+h*W+p*k+m*pt,c[12]=d*H+h*st+p*X+m*bt,c[1]=S*U+g*I+_*z+b*rt,c[5]=S*x+g*G+_*q+b*tt,c[9]=S*T+g*W+_*k+b*pt,c[13]=S*H+g*st+_*X+b*bt,c[2]=E*U+L*I+y*z+M*rt,c[6]=E*x+L*G+y*q+M*tt,c[10]=E*T+L*W+y*k+M*pt,c[14]=E*H+L*st+y*X+M*bt,c[3]=w*U+P*I+C*z+B*rt,c[7]=w*x+P*G+C*q+B*tt,c[11]=w*T+P*W+C*k+B*pt,c[15]=w*H+P*st+C*X+B*bt,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[4],l=t[8],c=t[12],d=t[1],h=t[5],p=t[9],m=t[13],S=t[2],g=t[6],_=t[10],b=t[14],E=t[3],L=t[7],y=t[11],M=t[15],w=p*b-m*_,P=h*b-m*g,C=h*_-p*g,B=d*b-m*S,U=d*_-p*S,x=d*g-h*S;return i*(L*w-y*P+M*C)-s*(E*w-y*B+M*U)+l*(E*P-L*B+M*x)-c*(E*C-L*U+y*x)}determinantAffine(){const t=this.elements,i=t[0],s=t[4],l=t[8],c=t[1],d=t[5],h=t[9],p=t[2],m=t[6],S=t[10];return i*(d*S-h*m)-s*(c*S-h*p)+l*(c*m-d*p)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,s){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=s),this}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],d=t[4],h=t[5],p=t[6],m=t[7],S=t[8],g=t[9],_=t[10],b=t[11],E=t[12],L=t[13],y=t[14],M=t[15],w=i*h-s*d,P=i*p-l*d,C=i*m-c*d,B=s*p-l*h,U=s*m-c*h,x=l*m-c*p,T=S*L-g*E,H=S*y-_*E,I=S*M-b*E,G=g*y-_*L,W=g*M-b*L,st=_*M-b*y,z=w*st-P*W+C*G+B*I-U*H+x*T;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const q=1/z;return t[0]=(h*st-p*W+m*G)*q,t[1]=(l*W-s*st-c*G)*q,t[2]=(L*x-y*U+M*B)*q,t[3]=(_*U-g*x-b*B)*q,t[4]=(p*I-d*st-m*H)*q,t[5]=(i*st-l*I+c*H)*q,t[6]=(y*C-E*x-M*P)*q,t[7]=(S*x-_*C+b*P)*q,t[8]=(d*W-h*I+m*T)*q,t[9]=(s*I-i*W-c*T)*q,t[10]=(E*U-L*C+M*w)*q,t[11]=(g*C-S*U-b*w)*q,t[12]=(h*H-d*G-p*T)*q,t[13]=(i*G-s*H+l*T)*q,t[14]=(L*P-E*B-y*w)*q,t[15]=(S*B-g*P+_*w)*q,this}scale(t){const i=this.elements,s=t.x,l=t.y,c=t.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(t,i,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,d=t.x,h=t.y,p=t.z,m=c*d,S=c*h;return this.set(m*d+s,m*h-l*p,m*p+l*h,0,m*h+l*p,S*h+s,S*p-l*d,0,m*p-l*h,S*p+l*d,c*p*p+s,0,0,0,0,1),this}makeScale(t,i,s){return this.set(t,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,i,s,l,c,d){return this.set(1,s,c,0,t,1,d,0,i,l,1,0,0,0,0,1),this}compose(t,i,s){const l=this.elements,c=i._x,d=i._y,h=i._z,p=i._w,m=c+c,S=d+d,g=h+h,_=c*m,b=c*S,E=c*g,L=d*S,y=d*g,M=h*g,w=p*m,P=p*S,C=p*g,B=s.x,U=s.y,x=s.z;return l[0]=(1-(L+M))*B,l[1]=(b+C)*B,l[2]=(E-P)*B,l[3]=0,l[4]=(b-C)*U,l[5]=(1-(_+M))*U,l[6]=(y+w)*U,l[7]=0,l[8]=(E+P)*x,l[9]=(y-w)*x,l[10]=(1-(_+L))*x,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,s){const l=this.elements;t.x=l[12],t.y=l[13],t.z=l[14];const c=this.determinantAffine();if(c===0)return s.set(1,1,1),i.identity(),this;let d=_o.set(l[0],l[1],l[2]).length();const h=_o.set(l[4],l[5],l[6]).length(),p=_o.set(l[8],l[9],l[10]).length();c<0&&(d=-d),pa.copy(this);const m=1/d,S=1/h,g=1/p;return pa.elements[0]*=m,pa.elements[1]*=m,pa.elements[2]*=m,pa.elements[4]*=S,pa.elements[5]*=S,pa.elements[6]*=S,pa.elements[8]*=g,pa.elements[9]*=g,pa.elements[10]*=g,i.setFromRotationMatrix(pa),s.x=d,s.y=h,s.z=p,this}makePerspective(t,i,s,l,c,d,h=xa,p=!1){const m=this.elements,S=2*c/(i-t),g=2*c/(s-l),_=(i+t)/(i-t),b=(s+l)/(s-l);let E,L;if(p)E=c/(d-c),L=d*c/(d-c);else if(h===xa)E=-(d+c)/(d-c),L=-2*d*c/(d-c);else if(h===iu)E=-d/(d-c),L=-d*c/(d-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return m[0]=S,m[4]=0,m[8]=_,m[12]=0,m[1]=0,m[5]=g,m[9]=b,m[13]=0,m[2]=0,m[6]=0,m[10]=E,m[14]=L,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(t,i,s,l,c,d,h=xa,p=!1){const m=this.elements,S=2/(i-t),g=2/(s-l),_=-(i+t)/(i-t),b=-(s+l)/(s-l);let E,L;if(p)E=1/(d-c),L=d/(d-c);else if(h===xa)E=-2/(d-c),L=-(d+c)/(d-c);else if(h===iu)E=-1/(d-c),L=-c/(d-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return m[0]=S,m[4]=0,m[8]=0,m[12]=_,m[1]=0,m[5]=g,m[9]=0,m[13]=b,m[2]=0,m[6]=0,m[10]=E,m[14]=L,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<16;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t[i+9]=s[9],t[i+10]=s[10],t[i+11]=s[11],t[i+12]=s[12],t[i+13]=s[13],t[i+14]=s[14],t[i+15]=s[15],t}};Sf.prototype.isMatrix4=!0;let on=Sf;const _o=new et,pa=new on,wE=new et(0,0,0),RE=new et(1,1,1),zs=new et,Cc=new et,Hi=new et,Ex=new on,Tx=new Wo;class qs{constructor(t=0,i=0,s=0,l=qs.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,s,l=this._order){return this._x=t,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,s=!0){const l=t.elements,c=l[0],d=l[4],h=l[8],p=l[1],m=l[5],S=l[9],g=l[2],_=l[6],b=l[10];switch(i){case"XYZ":this._y=Math.asin(Ge(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-S,b),this._z=Math.atan2(-d,c)):(this._x=Math.atan2(_,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(h,b),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-g,c),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-g,b),this._z=Math.atan2(-d,m)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-Ge(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(_,b),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-d,m));break;case"YZX":this._z=Math.asin(Ge(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-S,m),this._y=Math.atan2(-g,c)):(this._x=0,this._y=Math.atan2(h,b));break;case"XZY":this._z=Math.asin(-Ge(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(_,m),this._y=Math.atan2(h,c)):(this._x=Math.atan2(-S,b),this._y=0);break;default:Se("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,s){return Ex.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ex,i,s)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Tx.setFromEuler(this),this.setFromQuaternion(Tx,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qs.DEFAULT_ORDER="XYZ";class BS{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let CE=0;const Ax=new et,xo=new Wo,Ja=new on,Nc=new et,Hl=new et,NE=new et,DE=new Wo,wx=new et(1,0,0),Rx=new et(0,1,0),Cx=new et(0,0,1),Nx={type:"added"},UE={type:"removed"},So={type:"childadded",child:null},pp={type:"childremoved",child:null};class Fn extends wr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:CE++}),this.uuid=Rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Fn.DEFAULT_UP.clone();const t=new et,i=new qs,s=new Wo,l=new et(1,1,1);function c(){s.setFromEuler(i,!1)}function d(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new on},normalMatrix:{value:new ye}}),this.matrix=new on,this.matrixWorld=new on,this.matrixAutoUpdate=Fn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new BS,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return xo.setFromAxisAngle(t,i),this.quaternion.multiply(xo),this}rotateOnWorldAxis(t,i){return xo.setFromAxisAngle(t,i),this.quaternion.premultiply(xo),this}rotateX(t){return this.rotateOnAxis(wx,t)}rotateY(t){return this.rotateOnAxis(Rx,t)}rotateZ(t){return this.rotateOnAxis(Cx,t)}translateOnAxis(t,i){return Ax.copy(t).applyQuaternion(this.quaternion),this.position.add(Ax.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(wx,t)}translateY(t){return this.translateOnAxis(Rx,t)}translateZ(t){return this.translateOnAxis(Cx,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ja.copy(this.matrixWorld).invert())}lookAt(t,i,s){t.isVector3?Nc.copy(t):Nc.set(t,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),Hl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ja.lookAt(Hl,Nc,this.up):Ja.lookAt(Nc,Hl,this.up),this.quaternion.setFromRotationMatrix(Ja),l&&(Ja.extractRotation(l.matrixWorld),xo.setFromRotationMatrix(Ja),this.quaternion.premultiply(xo.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Ze("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nx),So.child=t,this.dispatchEvent(So),So.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(UE),pp.child=t,this.dispatchEvent(pp),pp.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ja.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ja.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ja),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nx),So.child=t,this.dispatchEvent(So),So.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const d=this.children[s].getObjectByProperty(t,i);if(d!==void 0)return d}}getObjectsByProperty(t,i,s=[]){this[t]===i&&s.push(this);const l=this.children;for(let c=0,d=l.length;c<d;c++)l[c].getObjectsByProperty(t,i,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hl,t,NE),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hl,DE,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const i=t.x,s=t.y,l=t.z,c=this.matrix.elements;c[12]+=i-c[0]*i-c[4]*s-c[8]*l,c[13]+=s-c[1]*i-c[5]*s-c[9]*l,c[14]+=l-c[2]*i-c[6]*s-c[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(t)}updateWorldMatrix(t,i,s=!1){const l=this.parent;if(t===!0&&l!==null&&l.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),i===!0){const c=this.children;for(let d=0,h=c.length;d<h;d++)c[d].updateWorldMatrix(!1,!0,s)}}toJSON(t){const i=t===void 0||typeof t=="string",s={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,l.name=this.name,l.castShadow=this.castShadow,l.receiveShadow=this.receiveShadow,l.visible=this.visible,l.frustumCulled=this.frustumCulled,l.renderOrder=this.renderOrder,l.static=this.static,l.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(h=>({...h})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(t),l.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function c(h,p){return h[p.uuid]===void 0&&(h[p.uuid]=p.toJSON(t)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(t.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const p=h.shapes;if(Array.isArray(p))for(let m=0,S=p.length;m<S;m++){const g=p[m];c(t.shapes,g)}else c(t.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let p=0,m=this.material.length;p<m;p++)h.push(c(t.materials,this.material[p]));l.material=h}else l.material=c(t.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const p=this.animations[h];l.animations.push(c(t.animations,p))}}if(i){const h=d(t.geometries),p=d(t.materials),m=d(t.textures),S=d(t.images),g=d(t.shapes),_=d(t.skeletons),b=d(t.animations),E=d(t.nodes);h.length>0&&(s.geometries=h),p.length>0&&(s.materials=p),m.length>0&&(s.textures=m),S.length>0&&(s.images=S),g.length>0&&(s.shapes=g),_.length>0&&(s.skeletons=_),b.length>0&&(s.animations=b),E.length>0&&(s.nodes=E)}return s.object=l,s;function d(h){const p=[];for(const m in h){const S=h[m];delete S.metadata,p.push(S)}return p}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let s=0;s<t.children.length;s++){const l=t.children[s];this.add(l.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Fn.DEFAULT_UP=new et(0,1,0);Fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ra extends Fn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const LE={type:"move"};class mp{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ra,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ra,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new et,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new et),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ra,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new et,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new et,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const s of t.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,s){let l=null,c=null,d=null;const h=this._targetRay,p=this._grip,m=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(m&&t.hand){d=!0;for(const L of t.hand.values()){const y=i.getJointPose(L,s),M=this._getHandJoint(m,L);y!==null&&(M.matrix.fromArray(y.transform.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale),M.matrixWorldNeedsUpdate=!0,M.jointRadius=y.radius),M.visible=y!==null}const S=m.joints["index-finger-tip"],g=m.joints["thumb-tip"],_=S.position.distanceTo(g.position),b=.02,E=.005;m.inputState.pinching&&_>b+E?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!m.inputState.pinching&&_<=b-E&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else p!==null&&t.gripSpace&&(c=i.getPose(t.gripSpace,s),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1,p.eventsEnabled&&p.dispatchEvent({type:"gripUpdated",data:t,target:this})));h!==null&&(l=i.getPose(t.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(LE)))}return h!==null&&(h.visible=l!==null),p!==null&&(p.visible=c!==null),m!==null&&(m.visible=d!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const s=new ra;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[i.jointName]=s,t.add(s)}return t.joints[i.jointName]}}const FS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Is={h:0,s:0,l:0},Dc={h:0,s:0,l:0};function gp(o,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(t-o)*6*i:i<1/2?t:i<2/3?o+(t-o)*6*(2/3-i):o}class ve{constructor(t,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,s)}set(t,i,s){if(i===void 0&&s===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=Ri){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,He.colorSpaceToWorking(this,i),this}setRGB(t,i,s,l=He.workingColorSpace){return this.r=t,this.g=i,this.b=s,He.colorSpaceToWorking(this,l),this}setHSL(t,i,s,l=He.workingColorSpace){if(t=xE(t,1),i=Ge(i,0,1),s=Ge(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,d=2*s-c;this.r=gp(d,c,t+1/3),this.g=gp(d,c,t),this.b=gp(d,c,t-1/3)}return He.colorSpaceToWorking(this,l),this}setStyle(t,i=Ri){function s(c){c!==void 0&&parseFloat(c)<1&&Se("Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let c;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(c[4]),this.setRGB(Math.min(100,parseFloat(c[1]))/100,Math.min(100,parseFloat(c[2]))/100,Math.min(100,parseFloat(c[3]))/100,i);break;case"hsl":case"hsla":if(c=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:Se("Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const c=l[1],d=c.length;if(d===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(c,16),i);Se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=Ri){const s=FS[t.toLowerCase()];return s!==void 0?this.setHex(s,i):Se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=rs(t.r),this.g=rs(t.g),this.b=rs(t.b),this}copyLinearToSRGB(t){return this.r=Bo(t.r),this.g=Bo(t.g),this.b=Bo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ri){return He.workingToColorSpace(si.copy(this),t),Math.round(Ge(si.r*255,0,255))*65536+Math.round(Ge(si.g*255,0,255))*256+Math.round(Ge(si.b*255,0,255))}getHexString(t=Ri){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=He.workingColorSpace){He.workingToColorSpace(si.copy(this),i);const s=si.r,l=si.g,c=si.b,d=Math.max(s,l,c),h=Math.min(s,l,c);let p,m;const S=(h+d)/2;if(h===d)p=0,m=0;else{const g=d-h;switch(m=S<=.5?g/(d+h):g/(2-d-h),d){case s:p=(l-c)/g+(l<c?6:0);break;case l:p=(c-s)/g+2;break;case c:p=(s-l)/g+4;break}p/=6}return t.h=p,t.s=m,t.l=S,t}getRGB(t,i=He.workingColorSpace){return He.workingToColorSpace(si.copy(this),i),t.r=si.r,t.g=si.g,t.b=si.b,t}getStyle(t=Ri){He.workingToColorSpace(si.copy(this),t);const i=si.r,s=si.g,l=si.b;return t!==Ri?`color(${t} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(t,i,s){return this.getHSL(Is),this.setHSL(Is.h+t,Is.s+i,Is.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,s){return this.r=t.r+(i.r-t.r)*s,this.g=t.g+(i.g-t.g)*s,this.b=t.b+(i.b-t.b)*s,this}lerpHSL(t,i){this.getHSL(Is),t.getHSL(Dc);const s=up(Is.h,Dc.h,i),l=up(Is.s,Dc.s,i),c=up(Is.l,Dc.l,i);return this.setHSL(s,l,c),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,s=this.g,l=this.b,c=t.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const si=new ve;ve.NAMES=FS;class Gm{constructor(t,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new ve(t),this.density=i}clone(){return new Gm(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class OE extends Fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qs,this.environmentIntensity=1,this.environmentRotation=new qs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}}const ma=new et,$a=new et,vp=new et,ts=new et,Mo=new et,yo=new et,Dx=new et,_p=new et,xp=new et,Sp=new et,Mp=new _n,yp=new _n,bp=new _n;class sa{constructor(t=new et,i=new et,s=new et){this.a=t,this.b=i,this.c=s}static getNormal(t,i,s,l){l.subVectors(s,i),ma.subVectors(t,i),l.cross(ma);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(t,i,s,l,c){ma.subVectors(l,i),$a.subVectors(s,i),vp.subVectors(t,i);const d=ma.dot(ma),h=ma.dot($a),p=ma.dot(vp),m=$a.dot($a),S=$a.dot(vp),g=d*m-h*h;if(g===0)return c.set(0,0,0),null;const _=1/g,b=(m*p-h*S)*_,E=(d*S-h*p)*_;return c.set(1-b-E,E,b)}static containsPoint(t,i,s,l){return this.getBarycoord(t,i,s,l,ts)===null?!1:ts.x>=0&&ts.y>=0&&ts.x+ts.y<=1}static getInterpolation(t,i,s,l,c,d,h,p){return this.getBarycoord(t,i,s,l,ts)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,ts.x),p.addScaledVector(d,ts.y),p.addScaledVector(h,ts.z),p)}static getInterpolatedAttribute(t,i,s,l,c,d){return Mp.setScalar(0),yp.setScalar(0),bp.setScalar(0),Mp.fromBufferAttribute(t,i),yp.fromBufferAttribute(t,s),bp.fromBufferAttribute(t,l),d.setScalar(0),d.addScaledVector(Mp,c.x),d.addScaledVector(yp,c.y),d.addScaledVector(bp,c.z),d}static isFrontFacing(t,i,s,l){return ma.subVectors(s,i),$a.subVectors(t,i),ma.cross($a).dot(l)<0}set(t,i,s){return this.a.copy(t),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(t,i,s,l){return this.a.copy(t[i]),this.b.copy(t[s]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,s,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ma.subVectors(this.c,this.b),$a.subVectors(this.a,this.b),ma.cross($a).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return sa.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return sa.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,s,l,c){return sa.getInterpolation(t,this.a,this.b,this.c,i,s,l,c)}containsPoint(t){return sa.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return sa.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const s=this.a,l=this.b,c=this.c;let d,h;Mo.subVectors(l,s),yo.subVectors(c,s),_p.subVectors(t,s);const p=Mo.dot(_p),m=yo.dot(_p);if(p<=0&&m<=0)return i.copy(s);xp.subVectors(t,l);const S=Mo.dot(xp),g=yo.dot(xp);if(S>=0&&g<=S)return i.copy(l);const _=p*g-S*m;if(_<=0&&p>=0&&S<=0&&p-S>0)return d=p/(p-S),i.copy(s).addScaledVector(Mo,d);Sp.subVectors(t,c);const b=Mo.dot(Sp),E=yo.dot(Sp);if(E>=0&&b<=E)return i.copy(c);const L=b*m-p*E;if(L<=0&&m>=0&&E<=0)return h=m/(m-E),i.copy(s).addScaledVector(yo,h);const y=S*E-b*g;if(y<=0&&g-S>=0&&b-E>=0)return Dx.subVectors(c,l),h=(g-S)/(g-S+(b-E)),i.copy(l).addScaledVector(Dx,h);const M=1/(y+L+_);return d=L*M,h=_*M,i.copy(s).addScaledVector(Mo,d).addScaledVector(yo,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Cr{constructor(t=new et(1/0,1/0,1/0),i=new et(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i+=3)this.expandByPoint(ga.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,s=t.count;i<s;i++)this.expandByPoint(ga.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const s=ga.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let d=0,h=c.count;d<h;d++)t.isMesh===!0?t.getVertexPosition(d,ga):ga.fromBufferAttribute(c,d),ga.applyMatrix4(t.matrixWorld),this.expandByPoint(ga);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Uc.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Uc.copy(s.boundingBox)),Uc.applyMatrix4(t.matrixWorld),this.union(Uc)}const l=t.children;for(let c=0,d=l.length;c<d;c++)this.expandByObject(l[c],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ga),ga.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,s;return t.normal.x>0?(i=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),i<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Gl),Lc.subVectors(this.max,Gl),bo.subVectors(t.a,Gl),Eo.subVectors(t.b,Gl),To.subVectors(t.c,Gl),Bs.subVectors(Eo,bo),Fs.subVectors(To,Eo),vr.subVectors(bo,To);let i=[0,-Bs.z,Bs.y,0,-Fs.z,Fs.y,0,-vr.z,vr.y,Bs.z,0,-Bs.x,Fs.z,0,-Fs.x,vr.z,0,-vr.x,-Bs.y,Bs.x,0,-Fs.y,Fs.x,0,-vr.y,vr.x,0];return!Ep(i,bo,Eo,To,Lc)||(i=[1,0,0,0,1,0,0,0,1],!Ep(i,bo,Eo,To,Lc))?!1:(Oc.crossVectors(Bs,Fs),i=[Oc.x,Oc.y,Oc.z],Ep(i,bo,Eo,To,Lc))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ga).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ga).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(es),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const es=[new et,new et,new et,new et,new et,new et,new et,new et],ga=new et,Uc=new Cr,bo=new et,Eo=new et,To=new et,Bs=new et,Fs=new et,vr=new et,Gl=new et,Lc=new et,Oc=new et,_r=new et;function Ep(o,t,i,s,l){for(let c=0,d=o.length-3;c<=d;c+=3){_r.fromArray(o,c);const h=l.x*Math.abs(_r.x)+l.y*Math.abs(_r.y)+l.z*Math.abs(_r.z),p=t.dot(_r),m=i.dot(_r),S=s.dot(_r);if(Math.max(-Math.max(p,m,S),Math.min(p,m,S))>h)return!1}return!0}const In=new et,Pc=new ne;let PE=0;class os extends wr{constructor(t,i,s=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:PE++}),this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=s,this.usage=LS,this.updateRanges=[],this.gpuType=_a,this.version=0,this._normalizationScale=t!==void 0?yf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,i,s){t*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[t+l]=i.array[s+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)Pc.fromBufferAttribute(this,i),Pc.applyMatrix3(t),this.setXY(i,Pc.x,Pc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)In.fromBufferAttribute(this,i),In.applyMatrix3(t),this.setXYZ(i,In.x,In.y,In.z);return this}applyMatrix4(t){for(let i=0,s=this.count;i<s;i++)In.fromBufferAttribute(this,i),In.applyMatrix4(t),this.setXYZ(i,In.x,In.y,In.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)In.fromBufferAttribute(this,i),In.applyNormalMatrix(t),this.setXYZ(i,In.x,In.y,In.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)In.fromBufferAttribute(this,i),In.transformDirection(t),this.setXYZ(i,In.x,In.y,In.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let s=this.array[t*this.itemSize+i];return this.normalized&&(s=this._denormalize(s)),s}setComponent(t,i,s){return this.normalized&&(s=this._normalize(s)),this.array[t*this.itemSize+i]=s,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,s){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=i,this.array[t+1]=s,this}setXYZ(t,i,s,l){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this}setXYZW(t,i,s,l,c){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l),c=this._normalize(c)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this.array[t+3]=c,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const i=this._normalizationScale;return i!==void 0?Math.max(t/i,-1):PS(t,this.array)}_normalize(t){const i=this._normalizationScale;return i!==void 0?Math.round(t*i):zS(t,this.array)}}class HS extends os{constructor(t,i,s){super(new Uint16Array(t),i,s)}}class GS extends os{constructor(t,i,s){super(new Uint32Array(t),i,s)}}class ln extends os{constructor(t,i,s){super(new Float32Array(t),i,s)}}const zE=new Cr,Vl=new et,Tp=new et;class ru{constructor(t=new et,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const s=this.center;i!==void 0?s.copy(i):zE.setFromPoints(t).getCenter(s);let l=0;for(let c=0,d=t.length;c<d;c++)l=Math.max(l,s.distanceToSquared(t[c]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const s=this.center.distanceToSquared(t);return i.copy(t),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vl.subVectors(t,this.center);const i=Vl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Vl,l/s),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Tp.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vl.copy(t.center).add(Tp)),this.expandByPoint(Vl.copy(t.center).sub(Tp))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let IE=0;const ia=new on,Ap=new Fn,Ao=new et,Gi=new Cr,kl=new Cr,qn=new et;class Si extends wr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:IE++}),this.uuid=Rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(mE(t)?GS:HS)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,s=0){this.groups.push({start:t,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new ye().getNormalMatrix(t);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ia.makeRotationFromQuaternion(t),this.applyMatrix4(ia),this}rotateX(t){return ia.makeRotationX(t),this.applyMatrix4(ia),this}rotateY(t){return ia.makeRotationY(t),this.applyMatrix4(ia),this}rotateZ(t){return ia.makeRotationZ(t),this.applyMatrix4(ia),this}translate(t,i,s){return ia.makeTranslation(t,i,s),this.applyMatrix4(ia),this}scale(t,i,s){return ia.makeScale(t,i,s),this.applyMatrix4(ia),this}lookAt(t){return Ap.lookAt(t),Ap.updateMatrix(),this.applyMatrix4(Ap.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ao).negate(),this.translate(Ao.x,Ao.y,Ao.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,c=t.length;l<c;l++){const d=t[l];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new ln(s,3))}else{const s=Math.min(t.length,i.count);for(let l=0;l<s;l++){const c=t[l];i.setXYZ(l,c.x,c.y,c.z||0)}t.length>i.count&&Se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cr);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new et(-1/0,-1/0,-1/0),new et(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];Gi.setFromBufferAttribute(c),this.morphTargetsRelative?(qn.addVectors(this.boundingBox.min,Gi.min),this.boundingBox.expandByPoint(qn),qn.addVectors(this.boundingBox.max,Gi.max),this.boundingBox.expandByPoint(qn)):(this.boundingBox.expandByPoint(Gi.min),this.boundingBox.expandByPoint(Gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ru);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new et,1/0);return}if(t){const s=this.boundingSphere.center;if(Gi.setFromBufferAttribute(t),i)for(let c=0,d=i.length;c<d;c++){const h=i[c];kl.setFromBufferAttribute(h),this.morphTargetsRelative?(qn.addVectors(Gi.min,kl.min),Gi.expandByPoint(qn),qn.addVectors(Gi.max,kl.max),Gi.expandByPoint(qn)):(Gi.expandByPoint(kl.min),Gi.expandByPoint(kl.max))}Gi.getCenter(s);let l=0;for(let c=0,d=t.count;c<d;c++)qn.fromBufferAttribute(t,c),l=Math.max(l,s.distanceToSquared(qn));if(i)for(let c=0,d=i.length;c<d;c++){const h=i[c],p=this.morphTargetsRelative;for(let m=0,S=h.count;m<S;m++)qn.fromBufferAttribute(h,m),p&&(Ao.fromBufferAttribute(t,m),qn.add(Ao)),l=Math.max(l,s.distanceToSquared(qn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,c=i.uv;let d=this.getAttribute("tangent");(d===void 0||d.count!==s.count)&&(d=new os(new Float32Array(4*s.count),4),this.setAttribute("tangent",d));const h=[],p=[],m=new Uint8Array(s.count);for(let H=0;H<s.count;H++)h[H]=new et,p[H]=new et;const S=new et,g=new et,_=new et,b=new ne,E=new ne,L=new ne,y=new et,M=new et;function w(H,I,G){m[H]=m[I]=m[G]=1,S.fromBufferAttribute(s,H),g.fromBufferAttribute(s,I),_.fromBufferAttribute(s,G),b.fromBufferAttribute(c,H),E.fromBufferAttribute(c,I),L.fromBufferAttribute(c,G),g.sub(S),_.sub(S),E.sub(b),L.sub(b);const W=1/(E.x*L.y-L.x*E.y);isFinite(W)&&(y.copy(g).multiplyScalar(L.y).addScaledVector(_,-E.y).multiplyScalar(W),M.copy(_).multiplyScalar(E.x).addScaledVector(g,-L.x).multiplyScalar(W),h[H].add(y),h[I].add(y),h[G].add(y),p[H].add(M),p[I].add(M),p[G].add(M))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let H=0,I=P.length;H<I;++H){const G=P[H],W=G.start,st=G.count;for(let z=W,q=W+st;z<q;z+=3)w(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const C=new et,B=new et,U=new et,x=new et;function T(H){U.fromBufferAttribute(l,H),x.copy(U);const I=h[H];C.copy(I),C.sub(U.multiplyScalar(U.dot(I))).normalize(),B.crossVectors(x,I);const W=B.dot(p[H])<0?-1:1;d.setXYZW(H,C.x,C.y,C.z,W)}for(let H=0,I=s.count;H<I;++H)m[H]&&T(H);this._transformed=!0}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==i.count)s=new os(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let _=0,b=s.count;_<b;_++)s.setXYZ(_,0,0,0);const l=new et,c=new et,d=new et,h=new et,p=new et,m=new et,S=new et,g=new et;if(t)for(let _=0,b=t.count;_<b;_+=3){const E=t.getX(_+0),L=t.getX(_+1),y=t.getX(_+2);l.fromBufferAttribute(i,E),c.fromBufferAttribute(i,L),d.fromBufferAttribute(i,y),S.subVectors(d,c),g.subVectors(l,c),S.cross(g),h.fromBufferAttribute(s,E),p.fromBufferAttribute(s,L),m.fromBufferAttribute(s,y),h.add(S),p.add(S),m.add(S),s.setXYZ(E,h.x,h.y,h.z),s.setXYZ(L,p.x,p.y,p.z),s.setXYZ(y,m.x,m.y,m.z)}else for(let _=0,b=i.count;_<b;_+=3)l.fromBufferAttribute(i,_+0),c.fromBufferAttribute(i,_+1),d.fromBufferAttribute(i,_+2),S.subVectors(d,c),g.subVectors(l,c),S.cross(g),s.setXYZ(_+0,S.x,S.y,S.z),s.setXYZ(_+1,S.x,S.y,S.z),s.setXYZ(_+2,S.x,S.y,S.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,s=t.count;i<s;i++)qn.fromBufferAttribute(t,i),qn.normalize(),t.setXYZ(i,qn.x,qn.y,qn.z)}toNonIndexed(){function t(h,p){const m=h.array,S=h.itemSize,g=h.normalized,_=new m.constructor(p.length*S);let b=0,E=0;for(let L=0,y=p.length;L<y;L++){h.isInterleavedBufferAttribute?b=p[L]*h.data.stride+h.offset:b=p[L]*S;for(let M=0;M<S;M++)_[E++]=m[b++]}return new os(_,S,g)}if(this.index===null)return Se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Si,s=this.index.array,l=this.attributes;for(const h in l){const p=l[h],m=t(p,s);i.setAttribute(h,m)}const c=this.morphAttributes;for(const h in c){const p=[],m=c[h];for(let S=0,g=m.length;S<g;S++){const _=m[S],b=t(_,s);p.push(b)}i.morphAttributes[h]=p}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,p=d.length;h<p;h++){const m=d[h];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(t[m]=p[m]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const m=s[p];t.data.attributes[p]=m.toJSON(t.data)}const l={};let c=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],S=[];for(let g=0,_=m.length;g<_;g++){const b=m[g];S.push(b.toJSON(t.data))}S.length>0&&(l[p]=S,c=!0)}c&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(t.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(t.data.boundingSphere=h.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone());const l=t.attributes;for(const m in l){const S=l[m];this.setAttribute(m,S.clone(i))}const c=t.morphAttributes;for(const m in c){const S=[],g=c[m];for(let _=0,b=g.length;_<b;_++)S.push(g[_].clone(i));this.morphAttributes[m]=S}this.morphTargetsRelative=t.morphTargetsRelative;const d=t.groups;for(let m=0,S=d.length;m<S;m++){const g=d[m];this.addGroup(g.start,g.count,g.materialIndex)}const h=t.boundingBox;h!==null&&(this.boundingBox=h.clone());const p=t.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class BE{constructor(t,i){this.isInterleavedBuffer=!0,this.array=t,this.stride=i,this.count=t!==void 0?t.length/i:0,this.usage=LS,this.updateRanges=[],this.version=0,this.uuid=Rr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,i,s){t*=this.stride,s*=i.stride;for(let l=0,c=this.stride;l<c;l++)this.array[t+l]=i.array[s+l];return this}set(t,i=0){return this.array.set(t,i),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const i=Ux(this.array);t.arrayBuffers[i]===void 0&&(t.arrayBuffers[i]=this.array.slice(0).buffer);const s=new this.array.constructor(t.arrayBuffers[i]),l=new this.constructor(s,this.stride);return l.setUsage(this.usage),l}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const i=Ux(this.array);t.arrayBuffers[i]===void 0&&(t.arrayBuffers[i]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const s={uuid:this.uuid,buffer:i,type:this.array.constructor.name,stride:this.stride};return s.usage=this.usage,s}}function Ux(o){return o.buffer._uuid===void 0&&(o.buffer._uuid=Rr()),o.byteOffset===0&&o.byteLength===o.buffer.byteLength?o.buffer._uuid:o.buffer._uuid+":"+o.byteOffset+":"+o.byteLength}const di=new et;class vf{constructor(t,i,s,l=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=s,this.normalized=l,this._normalizationScale=t!==void 0?yf(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,s=this.data.count;i<s;i++)di.fromBufferAttribute(this,i),di.applyMatrix4(t),this.setXYZ(i,di.x,di.y,di.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)di.fromBufferAttribute(this,i),di.applyNormalMatrix(t),this.setXYZ(i,di.x,di.y,di.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)di.fromBufferAttribute(this,i),di.transformDirection(t),this.setXYZ(i,di.x,di.y,di.z);return this}getComponent(t,i){let s=this.array[t*this.data.stride+this.offset+i];return this.normalized&&(s=this._denormalize(s)),s}setComponent(t,i,s){return this.normalized&&(s=this._normalize(s)),this.data.array[t*this.data.stride+this.offset+i]=s,this}setX(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=this._denormalize(i)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=this._denormalize(i)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=this._denormalize(i)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=this._denormalize(i)),i}setXY(t,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=i,this.data.array[t+1]=s,this}setXYZ(t,i,s,l){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l)),this.data.array[t+0]=i,this.data.array[t+1]=s,this.data.array[t+2]=l,this}setXYZW(t,i,s,l,c){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l),c=this._normalize(c)),this.data.array[t+0]=i,this.data.array[t+1]=s,this.data.array[t+2]=l,this.data.array[t+3]=c,this}clone(t){if(t===void 0){gf("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)i.push(this.data.array[l+c])}return new os(new this.array.constructor(i),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new vf(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){gf("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)i.push(this.data.array[l+c])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const i=this._normalizationScale;return i!==void 0?Math.max(t/i,-1):PS(t,this.data.array)}_normalize(t){const i=this._normalizationScale;return i!==void 0?Math.round(t*i):zS(t,this.data.array)}}const wp=new et,FE=new et,HE=new ye;class as{constructor(t=new et(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,s,l){return this.normal.set(t,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,s){const l=wp.subVectors(s,i).cross(FE.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i,s=!0){const l=t.delta(wp),c=this.normal.dot(l);if(c===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const d=-(t.start.dot(this.normal)+this.constant)/c;return s===!0&&(d<0||d>1)?null:i.copy(t.start).addScaledVector(l,d)}intersectsLine(t){const i=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return i<0&&s>0||s<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const s=i||HE.getNormalMatrix(t),l=this.coplanarPoint(wp).applyMatrix4(t),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let GE=0;class Yo extends wr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:GE++}),this.uuid=Rr(),this.name="",this.type="Material",this.blending=Jl,this.side=br,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=SS,this.blendDst=MS,this.blendEquation=zo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ve(0,0,0),this.blendAlpha=0,this.depthFunc=$l,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uE,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=op,this.stencilZFail=op,this.stencilZPass=op,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const s=t[i];if(s===void 0){Se(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){Se(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector2&&s&&s.isVector2||l&&l.isEuler&&s&&s.isEuler||l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(c=>c.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const d=[];for(const h in c){const p=c[h];delete p.metadata,d.push(p)}return d}if(i){const c=l(t.textures),d=l(t.images);c.length>0&&(s.textures=c),d.length>0&&(s.images=d)}return s}fromJSON(t,i){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ve().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(s=>new as().fromJSON(s))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=i[t.map]||null),t.matcap!==void 0&&(this.matcap=i[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=i[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=i[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=i[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let s=t.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new ne().fromArray(s)}return t.displacementMap!==void 0&&(this.displacementMap=i[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=i[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=i[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=i[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=i[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=i[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=i[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=i[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=i[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=i[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=i[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ne().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=i[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=i[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=i[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=i[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=i[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class VS extends Yo{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let wo;const Xl=new et,Ro=new et,Co=new et,No=new ne,Wl=new ne,kS=new on,zc=new et,Yl=new et,Ic=new et,Lx=new ne,Rp=new ne,Ox=new ne;class VE extends Fn{constructor(t=new VS){if(super(),this.isSprite=!0,this.type="Sprite",wo===void 0){wo=new Si;const i=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),s=new BE(i,5);wo.setIndex([0,1,2,0,2,3]),wo.setAttribute("position",new vf(s,3,0,!1)),wo.setAttribute("uv",new vf(s,2,3,!1))}this.geometry=wo,this.material=t,this.center=new ne(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,i){t.camera===null&&Ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ro.setFromMatrixScale(this.matrixWorld),kS.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Co.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ro.multiplyScalar(-Co.z);const s=this.material.rotation;let l,c;s!==0&&(c=Math.cos(s),l=Math.sin(s));const d=this.center;Bc(zc.set(-.5,-.5,0),Co,d,Ro,l,c),Bc(Yl.set(.5,-.5,0),Co,d,Ro,l,c),Bc(Ic.set(.5,.5,0),Co,d,Ro,l,c),Lx.set(0,0),Rp.set(1,0),Ox.set(1,1);let h=t.ray.intersectTriangle(zc,Yl,Ic,!1,Xl);if(h===null&&(Bc(Yl.set(-.5,.5,0),Co,d,Ro,l,c),Rp.set(0,1),h=t.ray.intersectTriangle(zc,Ic,Yl,!1,Xl),h===null))return;const p=t.ray.origin.distanceTo(Xl);p<t.near||p>t.far||i.push({distance:p,point:Xl.clone(),uv:sa.getInterpolation(Xl,zc,Yl,Ic,Lx,Rp,Ox,new ne),face:null,object:this})}copy(t,i){return super.copy(t,i),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const i=super.toJSON(t);return i.object.center=this.center.toArray(),i}}function Bc(o,t,i,s,l,c){No.subVectors(o,i).addScalar(.5).multiply(s),l!==void 0?(Wl.x=c*No.x-l*No.y,Wl.y=l*No.x+c*No.y):Wl.copy(No),o.copy(t),o.x+=Wl.x,o.y+=Wl.y,o.applyMatrix4(kS)}const ns=new et,Cp=new et,Fc=new et,Hc=new et;class kE{constructor(t=new et,i=new et(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ns)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=ns.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(ns.copy(this.origin).addScaledVector(this.direction,i),ns.distanceToSquared(t))}distanceSqToSegment(t,i,s,l){Cp.copy(t).add(i).multiplyScalar(.5),Fc.copy(i).sub(t).normalize(),Hc.copy(this.origin).sub(Cp);const c=t.distanceTo(i)*.5,d=-this.direction.dot(Fc),h=Hc.dot(this.direction),p=-Hc.dot(Fc),m=Hc.lengthSq(),S=Math.abs(1-d*d);let g,_,b,E;if(S>0)if(g=d*p-h,_=d*h-p,E=c*S,g>=0)if(_>=-E)if(_<=E){const L=1/S;g*=L,_*=L,b=g*(g+d*_+2*h)+_*(d*g+_+2*p)+m}else _=c,g=Math.max(0,-(d*_+h)),b=-g*g+_*(_+2*p)+m;else _=-c,g=Math.max(0,-(d*_+h)),b=-g*g+_*(_+2*p)+m;else _<=-E?(g=Math.max(0,-(-d*c+h)),_=g>0?-c:Math.min(Math.max(-c,-p),c),b=-g*g+_*(_+2*p)+m):_<=E?(g=0,_=Math.min(Math.max(-c,-p),c),b=_*(_+2*p)+m):(g=Math.max(0,-(d*c+h)),_=g>0?c:Math.min(Math.max(-c,-p),c),b=-g*g+_*(_+2*p)+m);else _=d>0?-c:c,g=Math.max(0,-(d*_+h)),b=-g*g+_*(_+2*p)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,g),l&&l.copy(Cp).addScaledVector(Fc,_),b}intersectSphere(t,i){if(t.radius<0)return null;ns.subVectors(t.center,this.origin);const s=ns.dot(this.direction),l=ns.dot(ns)-s*s,c=t.radius*t.radius;if(l>c)return null;const d=Math.sqrt(c-l),h=s-d,p=s+d;return p<0?null:h<0?this.at(p,i):this.at(h,i)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/i;return s>=0?s:null}intersectPlane(t,i){const s=this.distanceToPlane(t);return s===null?null:this.at(s,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let s,l,c,d,h,p;const m=1/this.direction.x,S=1/this.direction.y,g=1/this.direction.z,_=this.origin;return m>=0?(s=(t.min.x-_.x)*m,l=(t.max.x-_.x)*m):(s=(t.max.x-_.x)*m,l=(t.min.x-_.x)*m),S>=0?(c=(t.min.y-_.y)*S,d=(t.max.y-_.y)*S):(c=(t.max.y-_.y)*S,d=(t.min.y-_.y)*S),s>d||c>l||((c>s||isNaN(s))&&(s=c),(d<l||isNaN(l))&&(l=d),g>=0?(h=(t.min.z-_.z)*g,p=(t.max.z-_.z)*g):(h=(t.max.z-_.z)*g,p=(t.min.z-_.z)*g),s>p||h>l)||((h>s||s!==s)&&(s=h),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(t){return this.intersectBox(t,ns)!==null}intersectTriangle(t,i,s,l,c){const d=this.origin,h=this.direction,p=h.x,m=h.y,S=h.z,g=t.x-d.x,_=t.y-d.y,b=t.z-d.z,E=i.x-d.x,L=i.y-d.y,y=i.z-d.z,M=s.x-d.x,w=s.y-d.y,P=s.z-d.z,C=Math.abs(p),B=Math.abs(m),U=Math.abs(S);let x,T,H,I,G,W,st,z,q,k,X,rt;if(C>=B&&C>=U?(H=p,W=g,q=E,rt=M,p>=0?(x=m,T=S,I=_,G=b,st=L,z=y,k=w,X=P):(x=S,T=m,I=b,G=_,st=y,z=L,k=P,X=w)):B>=U?(H=m,W=_,q=L,rt=w,m>=0?(x=S,T=p,I=b,G=g,st=y,z=E,k=P,X=M):(x=p,T=S,I=g,G=b,st=E,z=y,k=M,X=P)):(H=S,W=b,q=y,rt=P,S>=0?(x=p,T=m,I=g,G=_,st=E,z=L,k=M,X=w):(x=m,T=p,I=_,G=g,st=L,z=E,k=w,X=M)),H===0)return null;const tt=x/H,pt=T/H,bt=1/H,Ft=I-tt*W,re=G-pt*W,O=st-tt*q,at=z-pt*q,St=k-tt*rt,Dt=X-pt*rt,At=St*at-Dt*O,kt=Ft*Dt-re*St,oe=O*re-at*Ft;if(l){if(At<0||kt<0||oe<0)return null}else if((At<0||kt<0||oe<0)&&(At>0||kt>0||oe>0))return null;const Ct=At+kt+oe;if(Ct===0)return null;const Xt=bt*(At*W+kt*q+oe*rt);return(Ct>0?Xt<0:Xt>0)?null:this.at(Xt/Ct,c)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ar extends Yo{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qs,this.combine=yS,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Px=new on,xr=new kE,Gc=new ru,zx=new et,Vc=new et,kc=new et,Xc=new et,Np=new et,Wc=new et,Ix=new et,Yc=new et;class zt extends Fn{constructor(t=new Si,i=new Ar){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=l.length;c<d;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}getVertexPosition(t,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,d=s.morphTargetsRelative;i.fromBufferAttribute(l,t);const h=this.morphTargetInfluences;if(c&&h){Wc.set(0,0,0);for(let p=0,m=c.length;p<m;p++){const S=h[p],g=c[p];S!==0&&(Np.fromBufferAttribute(g,t),d?Wc.addScaledVector(Np,S):Wc.addScaledVector(Np.sub(i),S))}i.add(Wc)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Gc.copy(s.boundingSphere),Gc.applyMatrix4(c),xr.copy(t.ray).recast(t.near),!(Gc.containsPoint(xr.origin)===!1&&(xr.intersectSphere(Gc,zx)===null||xr.origin.distanceToSquared(zx)>(t.far-t.near)**2))&&(Px.copy(c).invert(),xr.copy(t.ray).applyMatrix4(Px),!(s.boundingBox!==null&&xr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,i,xr)))}_computeIntersections(t,i,s){let l;const c=this.geometry,d=this.material,h=c.index,p=c.attributes.position,m=c.attributes.uv,S=c.attributes.uv1,g=c.attributes.normal,_=c.groups,b=c.drawRange;if(h!==null)if(Array.isArray(d))for(let E=0,L=_.length;E<L;E++){const y=_[E],M=d[y.materialIndex],w=Math.max(y.start,b.start),P=Math.min(h.count,Math.min(y.start+y.count,b.start+b.count));for(let C=w,B=P;C<B;C+=3){const U=h.getX(C),x=h.getX(C+1),T=h.getX(C+2);l=qc(this,M,t,s,m,S,g,U,x,T),l&&(l.faceIndex=Math.floor(C/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const E=Math.max(0,b.start),L=Math.min(h.count,b.start+b.count);for(let y=E,M=L;y<M;y+=3){const w=h.getX(y),P=h.getX(y+1),C=h.getX(y+2);l=qc(this,d,t,s,m,S,g,w,P,C),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(d))for(let E=0,L=_.length;E<L;E++){const y=_[E],M=d[y.materialIndex],w=Math.max(y.start,b.start),P=Math.min(p.count,Math.min(y.start+y.count,b.start+b.count));for(let C=w,B=P;C<B;C+=3){const U=C,x=C+1,T=C+2;l=qc(this,M,t,s,m,S,g,U,x,T),l&&(l.faceIndex=Math.floor(C/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const E=Math.max(0,b.start),L=Math.min(p.count,b.start+b.count);for(let y=E,M=L;y<M;y+=3){const w=y,P=y+1,C=y+2;l=qc(this,d,t,s,m,S,g,w,P,C),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}}}function XE(o,t,i,s,l,c,d,h){let p;if(t.side===gi?p=s.intersectTriangle(d,c,l,!0,h):p=s.intersectTriangle(l,c,d,t.side===br,h),p===null)return null;Yc.copy(h),Yc.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(Yc);return m<i.near||m>i.far?null:{distance:m,point:Yc.clone(),object:o}}function qc(o,t,i,s,l,c,d,h,p,m){o.getVertexPosition(h,Vc),o.getVertexPosition(p,kc),o.getVertexPosition(m,Xc);const S=XE(o,t,i,s,Vc,kc,Xc,Ix);if(S){const g=new et;sa.getBarycoord(Ix,Vc,kc,Xc,g),l&&(S.uv=sa.getInterpolatedAttribute(l,h,p,m,g,new ne)),c&&(S.uv1=sa.getInterpolatedAttribute(c,h,p,m,g,new ne)),d&&(S.normal=sa.getInterpolatedAttribute(d,h,p,m,g,new et),S.normal.dot(s.direction)>0&&S.normal.multiplyScalar(-1));const _={a:h,b:p,c:m,normal:new et,materialIndex:0};sa.getNormal(Vc,kc,Xc,_.normal),S.face=_,S.barycoord=g}return S}class XS extends ri{constructor(t=null,i=1,s=1,l,c,d,h,p,m=ni,S=ni,g,_){super(null,d,h,p,m,S,l,c,g,_),this.isDataTexture=!0,this.image={data:t,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bx extends os{constructor(t,i,s,l=1){super(t,i,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=l}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Do=new on,Fx=new on,Zc=[],Hx=new Cr,WE=new on,ql=new zt,Zl=new ru;class is extends zt{constructor(t,i,s){super(t,i),this.isInstancedMesh=!0,this.instanceMatrix=new Bx(new Float32Array(s*16),16),this.instanceColor=null,this.morphTexture=null,this.count=s,this.boundingBox=null,this.boundingSphere=null;for(let l=0;l<s;l++)this.setMatrixAt(l,WE)}computeBoundingBox(){const t=this.geometry,i=this.count;this.boundingBox===null&&(this.boundingBox=new Cr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,Do),Hx.copy(t.boundingBox).applyMatrix4(Do),this.boundingBox.union(Hx)}computeBoundingSphere(){const t=this.geometry,i=this.count;this.boundingSphere===null&&(this.boundingSphere=new ru),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,Do),Zl.copy(t.boundingSphere).applyMatrix4(Do),this.boundingSphere.union(Zl)}copy(t,i){return super.copy(t,i),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,i){return this.instanceColor===null?i.setRGB(1,1,1):i.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,i){return i.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,i){const s=i.morphTargetInfluences,l=this.morphTexture.source.data.data,c=s.length+1,d=t*c+1;for(let h=0;h<s.length;h++)s[h]=l[d+h]}raycast(t,i){const s=this.matrixWorld,l=this.count;if(ql.geometry=this.geometry,ql.material=this.material,ql.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zl.copy(this.boundingSphere),Zl.applyMatrix4(s),t.ray.intersectsSphere(Zl)!==!1))for(let c=0;c<l;c++){this.getMatrixAt(c,Do),Fx.multiplyMatrices(s,Do),ql.matrixWorld=Fx,ql.raycast(t,Zc);for(let d=0,h=Zc.length;d<h;d++){const p=Zc[d];p.instanceId=c,p.object=this,i.push(p)}Zc.length=0}}setColorAt(t,i){return this.instanceColor===null&&(this.instanceColor=new Bx(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),i.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,i){return i.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,i){const s=i.morphTargetInfluences,l=s.length+1;this.morphTexture===null&&(this.morphTexture=new XS(new Float32Array(l*this.count),l,this.count,zm,_a));const c=this.morphTexture.source.data.data;let d=0;for(let m=0;m<s.length;m++)d+=s[m];const h=this.geometry.morphTargetsRelative?1:1-d,p=l*t;return c[p]=h,c.set(s,p+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Sr=new ru,YE=new ne(.5,.5),jc=new et;class au{constructor(t=new as,i=new as,s=new as,l=new as,c=new as,d=new as){this.planes=[t,i,s,l,c,d]}set(t,i,s,l,c,d){const h=this.planes;return h[0].copy(t),h[1].copy(i),h[2].copy(s),h[3].copy(l),h[4].copy(c),h[5].copy(d),this}copy(t){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,i=xa,s=!1){const l=this.planes,c=t.elements,d=c[0],h=c[1],p=c[2],m=c[3],S=c[4],g=c[5],_=c[6],b=c[7],E=c[8],L=c[9],y=c[10],M=c[11],w=c[12],P=c[13],C=c[14],B=c[15];if(l[0].setComponents(m-d,b-S,M-E,B-w).normalize(),l[1].setComponents(m+d,b+S,M+E,B+w).normalize(),l[2].setComponents(m+h,b+g,M+L,B+P).normalize(),l[3].setComponents(m-h,b-g,M-L,B-P).normalize(),s)l[4].setComponents(p,_,y,C).normalize(),l[5].setComponents(m-p,b-_,M-y,B-C).normalize();else if(l[4].setComponents(m-p,b-_,M-y,B-C).normalize(),i===xa)l[5].setComponents(m+p,b+_,M+y,B+C).normalize();else if(i===iu)l[5].setComponents(p,_,y,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Sr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Sr.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Sr)}intersectsSprite(t){Sr.center.set(0,0,0);const i=YE.distanceTo(t.center);return Sr.radius=.7071067811865476+i,Sr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Sr)}intersectsSphere(t){const i=this.planes,s=t.center,l=-t.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(jc.x=l.normal.x>0?t.max.x:t.min.x,jc.y=l.normal.y>0?t.max.y:t.min.y,jc.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(jc)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Gx=new on;class Vm{constructor(){this.coordinateSystem=xa,this._frustums=[],this._count=0}setFromArrayCamera(t){const i=t.cameras,s=this._frustums;for(let l=0;l<i.length;l++){const c=i[l];Gx.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),s[l]===void 0&&(s[l]=new au),s[l].setFromProjectionMatrix(Gx,c.coordinateSystem,c.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsObject(t))return!0;return!1}intersectsSprite(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSphere(t))return!0;return!1}intersectsBox(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsBox(t))return!0;return!1}containsPoint(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const i=this._frustums,s=t._frustums;for(let l=0;l<t._count;l++)i[l]===void 0&&(i[l]=new au),i[l].copy(s[l]);return this._count=t._count,this}clone(){return new Vm().copy(this)}}class WS extends ri{constructor(t=[],i=Fo,s,l,c,d,h,p,m,S){super(t,i,s,l,c,d,h,p,m,S),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class km extends ri{constructor(t,i,s,l,c,d,h,p,m){super(t,i,s,l,c,d,h,p,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Go extends ri{constructor(t,i,s=Pa,l,c,d,h=ni,p=ni,m,S=Ys,g=1){if(S!==Ys&&S!==ks)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const _={width:t,height:i,depth:g};super(_,l,c,d,h,p,S,s,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Hm(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return i.compareFunction=this.compareFunction,i}}class YS extends Go{constructor(t,i=Pa,s=Fo,l,c,d=ni,h=ni,p,m=Ys){const S={width:t,height:t,depth:1},g=[S,S,S,S,S,S];super(t,t,i,s,l,c,d,h,p,m),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class qS extends ri{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class fe extends Si{constructor(t=1,i=1,s=1,l=1,c=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:d};const h=this;l=Math.floor(l),c=Math.floor(c),d=Math.floor(d);const p=[],m=[],S=[],g=[];let _=0,b=0;E("z","y","x",-1,-1,s,i,t,d,c,0),E("z","y","x",1,-1,s,i,-t,d,c,1),E("x","z","y",1,1,t,s,i,l,d,2),E("x","z","y",1,-1,t,s,-i,l,d,3),E("x","y","z",1,-1,t,i,s,l,c,4),E("x","y","z",-1,-1,t,i,-s,l,c,5),this.setIndex(p),this.setAttribute("position",new ln(m,3)),this.setAttribute("normal",new ln(S,3)),this.setAttribute("uv",new ln(g,2));function E(L,y,M,w,P,C,B,U,x,T,H){const I=C/x,G=B/T,W=C/2,st=B/2,z=U/2,q=x+1,k=T+1;let X=0,rt=0;const tt=new et;for(let pt=0;pt<k;pt++){const bt=pt*G-st;for(let Ft=0;Ft<q;Ft++){const re=Ft*I-W;tt[L]=re*w,tt[y]=bt*P,tt[M]=z,m.push(tt.x,tt.y,tt.z),tt[L]=0,tt[y]=0,tt[M]=U>0?1:-1,S.push(tt.x,tt.y,tt.z),g.push(Ft/x),g.push(1-pt/T),X+=1}}for(let pt=0;pt<T;pt++)for(let bt=0;bt<x;bt++){const Ft=_+bt+q*pt,re=_+bt+q*(pt+1),O=_+(bt+1)+q*(pt+1),at=_+(bt+1)+q*pt;p.push(Ft,re,at),p.push(re,O,at),rt+=6}h.addGroup(b,rt,H),b+=rt,_+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Xm extends Si{constructor(t=1,i=32,s=0,l=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:s,thetaLength:l},i=Math.max(3,i);const c=[],d=[],h=[],p=[],m=new et,S=new ne;d.push(0,0,0),h.push(0,0,1),p.push(.5,.5);for(let g=0,_=3;g<=i;g++,_+=3){const b=s+g/i*l;m.x=t*Math.cos(b),m.y=t*Math.sin(b),d.push(m.x,m.y,m.z),h.push(0,0,1),S.x=(d[_]/t+1)/2,S.y=(d[_+1]/t+1)/2,p.push(S.x,S.y)}for(let g=1;g<=i;g++)c.push(g,g+1,0);this.setIndex(c),this.setAttribute("position",new ln(d,3)),this.setAttribute("normal",new ln(h,3)),this.setAttribute("uv",new ln(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xm(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class vn extends Si{constructor(t=1,i=1,s=1,l=32,c=1,d=!1,h=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:s,radialSegments:l,heightSegments:c,openEnded:d,thetaStart:h,thetaLength:p};const m=this;l=Math.floor(l),c=Math.floor(c);const S=[],g=[],_=[],b=[];let E=0;const L=[],y=s/2;let M=0;w(),d===!1&&(t>0&&P(!0),i>0&&P(!1)),this.setIndex(S),this.setAttribute("position",new ln(g,3)),this.setAttribute("normal",new ln(_,3)),this.setAttribute("uv",new ln(b,2));function w(){const C=new et,B=new et;let U=0;const x=(i-t)/s;for(let T=0;T<=c;T++){const H=[],I=T/c,G=I*(i-t)+t;for(let W=0;W<=l;W++){const st=W/l,z=st*p+h,q=Math.sin(z),k=Math.cos(z);B.x=G*q,B.y=-I*s+y,B.z=G*k,g.push(B.x,B.y,B.z),C.set(q,x,k).normalize(),_.push(C.x,C.y,C.z),b.push(st,1-I),H.push(E++)}L.push(H)}for(let T=0;T<l;T++)for(let H=0;H<c;H++){const I=L[H][T],G=L[H+1][T],W=L[H+1][T+1],st=L[H][T+1];(t>0||H!==0)&&(S.push(I,G,st),U+=3),(i>0||H!==c-1)&&(S.push(G,W,st),U+=3)}m.addGroup(M,U,0),M+=U}function P(C){const B=E,U=new ne,x=new et;let T=0;const H=C===!0?t:i,I=C===!0?1:-1;for(let W=1;W<=l;W++)g.push(0,y*I,0),_.push(0,I,0),b.push(.5,.5),E++;const G=E;for(let W=0;W<=l;W++){const z=W/l*p+h,q=Math.cos(z),k=Math.sin(z);x.x=H*k,x.y=y*I,x.z=H*q,g.push(x.x,x.y,x.z),_.push(0,I,0),U.x=q*.5+.5,U.y=k*.5*I+.5,b.push(U.x,U.y),E++}for(let W=0;W<l;W++){const st=B+W,z=G+W;C===!0?S.push(z,z+1,st):S.push(z+1,z,st),T+=3}m.addGroup(M,T,C===!0?1:2),M+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Xs extends vn{constructor(t=1,i=1,s=32,l=1,c=!1,d=0,h=Math.PI*2){super(0,t,i,s,l,c,d,h),this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:s,heightSegments:l,openEnded:c,thetaStart:d,thetaLength:h}}static fromJSON(t){return new Xs(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class bf extends Si{constructor(t=[],i=[],s=1,l=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:s,detail:l};const c=[],d=[];h(l),m(s),S(),this.setAttribute("position",new ln(c,3)),this.setAttribute("normal",new ln(c.slice(),3)),this.setAttribute("uv",new ln(d,2)),l===0?this.computeVertexNormals():this.normalizeNormals();function h(w){const P=new et,C=new et,B=new et;for(let U=0;U<i.length;U+=3)b(i[U+0],P),b(i[U+1],C),b(i[U+2],B),p(P,C,B,w)}function p(w,P,C,B){const U=B+1,x=[];for(let T=0;T<=U;T++){x[T]=[];const H=w.clone().lerp(C,T/U),I=P.clone().lerp(C,T/U),G=U-T;for(let W=0;W<=G;W++)W===0&&T===U?x[T][W]=H:x[T][W]=H.clone().lerp(I,W/G)}for(let T=0;T<U;T++)for(let H=0;H<2*(U-T)-1;H++){const I=Math.floor(H/2);H%2===0?(_(x[T][I+1]),_(x[T+1][I]),_(x[T][I])):(_(x[T][I+1]),_(x[T+1][I+1]),_(x[T+1][I]))}}function m(w){const P=new et;for(let C=0;C<c.length;C+=3)P.x=c[C+0],P.y=c[C+1],P.z=c[C+2],P.normalize().multiplyScalar(w),c[C+0]=P.x,c[C+1]=P.y,c[C+2]=P.z}function S(){const w=new et;for(let P=0;P<c.length;P+=3){w.x=c[P+0],w.y=c[P+1],w.z=c[P+2];const C=y(w)/2/Math.PI+.5,B=M(w)/Math.PI+.5;d.push(C,1-B)}E(),g()}function g(){for(let w=0;w<d.length;w+=6){const P=d[w+0],C=d[w+2],B=d[w+4],U=Math.max(P,C,B),x=Math.min(P,C,B);U>.9&&x<.1&&(P<.2&&(d[w+0]+=1),C<.2&&(d[w+2]+=1),B<.2&&(d[w+4]+=1))}}function _(w){c.push(w.x,w.y,w.z)}function b(w,P){const C=w*3;P.x=t[C+0],P.y=t[C+1],P.z=t[C+2]}function E(){const w=new et,P=new et,C=new et,B=new et,U=new ne,x=new ne,T=new ne;for(let H=0,I=0;H<c.length;H+=9,I+=6){w.set(c[H+0],c[H+1],c[H+2]),P.set(c[H+3],c[H+4],c[H+5]),C.set(c[H+6],c[H+7],c[H+8]),U.set(d[I+0],d[I+1]),x.set(d[I+2],d[I+3]),T.set(d[I+4],d[I+5]),B.copy(w).add(P).add(C).divideScalar(3);const G=y(B);L(U,I+0,w,G),L(x,I+2,P,G),L(T,I+4,C,G)}}function L(w,P,C,B){B<0&&w.x===1&&(d[P]=w.x-1),C.x===0&&C.z===0&&(d[P]=B/2/Math.PI+.5)}function y(w){return Math.atan2(w.z,-w.x)}function M(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bf(t.vertices,t.indices,t.radius,t.detail)}}class Wm extends bf{constructor(t=1,i=0){const s=(1+Math.sqrt(5))/2,l=[-1,s,0,1,s,0,-1,-s,0,1,-s,0,0,-1,s,0,1,s,0,-1,-s,0,1,-s,s,0,-1,s,0,1,-s,0,-1,-s,0,1],c=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(l,c,t,i),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Wm(t.radius,t.detail)}}class Ym extends Si{constructor(t=[new ne(0,-.5),new ne(.5,0),new ne(0,.5)],i=12,s=0,l=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:i,phiStart:s,phiLength:l},i=Math.floor(i),l=Ge(l,0,Math.PI*2);const c=[],d=[],h=[],p=[],m=[],S=1/i,g=new et,_=new ne,b=new et,E=new et,L=new et;let y=0,M=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:y=t[w+1].x-t[w].x,M=t[w+1].y-t[w].y,b.x=M*1,b.y=-y,b.z=M*0,L.copy(b),b.normalize(),p.push(b.x,b.y,b.z);break;case t.length-1:L.normalize(),p.push(L.x,L.y,L.z);break;default:y=t[w+1].x-t[w].x,M=t[w+1].y-t[w].y,b.x=M*1,b.y=-y,b.z=M*0,E.copy(b),b.x+=L.x,b.y+=L.y,b.z+=L.z,b.normalize(),p.push(b.x,b.y,b.z),L.copy(E)}for(let w=0;w<=i;w++){const P=s+w*S*l,C=Math.sin(P),B=Math.cos(P);for(let U=0;U<=t.length-1;U++){g.x=t[U].x*C,g.y=t[U].y,g.z=t[U].x*B,d.push(g.x,g.y,g.z),_.x=w/i,_.y=U/(t.length-1),h.push(_.x,_.y);const x=p[3*U+0]*C,T=p[3*U+1],H=p[3*U+0]*B;m.push(x,T,H)}}for(let w=0;w<i;w++)for(let P=0;P<t.length-1;P++){const C=P+w*t.length,B=C,U=C+t.length,x=C+t.length+1,T=C+1;c.push(B,U,T),c.push(x,T,U)}this.setIndex(c),this.setAttribute("position",new ln(d,3)),this.setAttribute("uv",new ln(h,2)),this.setAttribute("normal",new ln(m,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ym(t.points,t.segments,t.phiStart,t.phiLength)}}class qm extends bf{constructor(t=1,i=0){const s=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],l=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(s,l,t,i),this.type="OctahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new qm(t.radius,t.detail)}}class Zs extends Si{constructor(t=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:s,heightSegments:l};const c=t/2,d=i/2,h=Math.floor(s),p=Math.floor(l),m=h+1,S=p+1,g=t/h,_=i/p,b=[],E=[],L=[],y=[];for(let M=0;M<S;M++){const w=M*_-d;for(let P=0;P<m;P++){const C=P*g-c;E.push(C,-w,0),L.push(0,0,1),y.push(P/h),y.push(1-M/p)}}for(let M=0;M<p;M++)for(let w=0;w<h;w++){const P=w+m*M,C=w+m*(M+1),B=w+1+m*(M+1),U=w+1+m*M;b.push(P,C,U),b.push(C,B,U)}this.setIndex(b),this.setAttribute("position",new ln(E,3)),this.setAttribute("normal",new ln(L,3)),this.setAttribute("uv",new ln(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zs(t.width,t.height,t.widthSegments,t.heightSegments)}}class ou extends Si{constructor(t=1,i=32,s=16,l=0,c=Math.PI*2,d=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:s,phiStart:l,phiLength:c,thetaStart:d,thetaLength:h},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const p=Math.min(d+h,Math.PI);let m=0;const S=[],g=new et,_=new et,b=[],E=[],L=[],y=[];for(let M=0;M<=s;M++){const w=[],P=M/s,C=d+P*h,B=t*Math.cos(C),U=Math.sqrt(t*t-B*B);let x=0;M===0&&d===0?x=.5/i:M===s&&p===Math.PI&&(x=-.5/i);for(let T=0;T<=i;T++){const H=T/i,I=l+H*c;g.x=-U*Math.cos(I),g.y=B,g.z=U*Math.sin(I),E.push(g.x,g.y,g.z),_.copy(g).normalize(),L.push(_.x,_.y,_.z),y.push(H+x,1-P),w.push(m++)}S.push(w)}for(let M=0;M<s;M++)for(let w=0;w<i;w++){const P=S[M][w+1],C=S[M][w],B=S[M+1][w],U=S[M+1][w+1];(M!==0||d>0)&&b.push(P,C,U),(M!==s-1||p<Math.PI)&&b.push(C,B,U)}this.setIndex(b),this.setAttribute("position",new ln(E,3)),this.setAttribute("normal",new ln(L,3)),this.setAttribute("uv",new ln(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ou(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class _f extends Si{constructor(t=1,i=.4,s=12,l=48,c=Math.PI*2,d=0,h=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:s,tubularSegments:l,arc:c,thetaStart:d,thetaLength:h},s=Math.floor(s),l=Math.floor(l);const p=[],m=[],S=[],g=[],_=new et,b=new et,E=new et;for(let L=0;L<=s;L++){const y=d+L/s*h;for(let M=0;M<=l;M++){const w=M/l*c;b.x=(t+i*Math.cos(y))*Math.cos(w),b.y=(t+i*Math.cos(y))*Math.sin(w),b.z=i*Math.sin(y),m.push(b.x,b.y,b.z),_.x=t*Math.cos(w),_.y=t*Math.sin(w),E.subVectors(b,_).normalize(),S.push(E.x,E.y,E.z),g.push(M/l),g.push(L/s)}}for(let L=1;L<=s;L++)for(let y=1;y<=l;y++){const M=(l+1)*L+y-1,w=(l+1)*(L-1)+y-1,P=(l+1)*(L-1)+y,C=(l+1)*L+y;p.push(M,w,C),p.push(w,P,C)}this.setIndex(p),this.setAttribute("position",new ln(m,3)),this.setAttribute("normal",new ln(S,3)),this.setAttribute("uv",new ln(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _f(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function Vo(o){const t={};for(const i in o){t[i]={};for(const s in o[i]){const l=o[i][s];if(Vx(l))l.isRenderTargetTexture?(Se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][s]=null):t[i][s]=l.clone();else if(Array.isArray(l))if(Vx(l[0])){const c=[];for(let d=0,h=l.length;d<h;d++)c[d]=l[d].clone();t[i][s]=c}else t[i][s]=l.slice();else t[i][s]=l}}return t}function hi(o){const t={};for(let i=0;i<o.length;i++){const s=Vo(o[i]);for(const l in s)t[l]=s[l]}return t}function Vx(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function qE(o){const t=[];for(let i=0;i<o.length;i++)t.push(o[i].clone());return t}function ZS(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:He.workingColorSpace}const ko={clone:Vo,merge:hi};var ZE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class mi extends Yo{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ZE,this.fragmentShader=jE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vo(t.uniforms),this.uniformsGroups=qE(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(t).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}fromJSON(t,i){if(super.fromJSON(t,i),t.uniforms!==void 0)for(const s in t.uniforms){const l=t.uniforms[s];switch(this.uniforms[s]={},l.type){case"t":this.uniforms[s].value=i[l.value]||null;break;case"c":this.uniforms[s].value=new ve().setHex(l.value);break;case"v2":this.uniforms[s].value=new ne().fromArray(l.value);break;case"v3":this.uniforms[s].value=new et().fromArray(l.value);break;case"v4":this.uniforms[s].value=new _n().fromArray(l.value);break;case"m3":this.uniforms[s].value=new ye().fromArray(l.value);break;case"m4":this.uniforms[s].value=new on().fromArray(l.value);break;default:this.uniforms[s].value=l.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const s in t.extensions)this.extensions[s]=t.extensions[s];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class jS extends mi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class _e extends Yo{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sm,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class KE extends Yo{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=oE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class QE extends Yo{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Zm extends Fn{static registerNode(t){this.prototype._lightNode=t}constructor(t,i=1){super(),this.isLight=!0,this.type="Light",this.color=new ve(t),this.intensity=i}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const i=super.toJSON(t);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,i}}class JE extends Zm{constructor(t,i,s){super(t,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ve(i)}copy(t,i){return super.copy(t,i),this.groundColor.copy(t.groundColor),this}toJSON(t){const i=super.toJSON(t);return i.object.groundColor=this.groundColor.getHex(),i}}const Dp=new on,kx=new et,Xx=new et;class KS{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.mapType=Vi,this.map=null,this.mapPass=null,this.matrix=new on,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new au,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new _n(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const i=this.camera;kx.setFromMatrixPosition(t.matrixWorld),i.position.copy(kx),Xx.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(Xx),i.updateMatrixWorld(),this._updateMatrix(i,this.matrix,this._frustum)}_updateMatrix(t,i,s,l){Dp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),s.setFromProjectionMatrix(Dp,t.coordinateSystem,t.reversedDepth);const c=this._frameExtents,d=l?l.z/c.x:1,h=l?l.w/c.y:1,p=l?l.x/c.x:0,m=l?l.y/c.y:0;t.coordinateSystem===iu||t.reversedDepth?i.set(.5*d,0,0,.5*d+p,0,.5*h,0,.5*h+m,0,0,1,0,0,0,0,1):i.set(.5*d,0,0,.5*d+p,0,.5*h,0,.5*h+m,0,0,.5,.5,0,0,0,1),i.multiply(Dp)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Kc=new et,Qc=new Wo,Da=new et;class QS extends Fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new on,this.projectionMatrix=new on,this.projectionMatrixInverse=new on,this.coordinateSystem=xa,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Kc,Qc,Da),Da.x===1&&Da.y===1&&Da.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kc,Qc,Da.set(1,1,1)).invert()}updateWorldMatrix(t,i,s=!1){super.updateWorldMatrix(t,i,s),this.matrixWorld.decompose(Kc,Qc,Da),Da.x===1&&Da.y===1&&Da.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kc,Qc,Da.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Hs=new et,Wx=new ne,Yx=new ne;class aa extends QS{constructor(t=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=Mm*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(lp*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Mm*2*Math.atan(Math.tan(lp*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,s){Hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hs.x,Hs.y).multiplyScalar(-t/Hs.z),Hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Hs.x,Hs.y).multiplyScalar(-t/Hs.z)}getViewSize(t,i){return this.getViewBounds(t,Wx,Yx),i.subVectors(Yx,Wx)}setViewOffset(t,i,s,l,c,d){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(lp*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const p=d.fullWidth,m=d.fullHeight;c+=d.offsetX*l/p,i-=d.offsetY*s/m,l*=d.width/p,s*=d.height/m}const h=this.filmOffset;h!==0&&(c+=t*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class $E extends KS{constructor(){super(new aa(90,1,.5,500)),this.isPointLightShadow=!0}}class tT extends Zm{constructor(t,i,s=0,l=2){super(t,i),this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=l,this.shadow=new $E}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,i){return super.copy(t,i),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const i=super.toJSON(t);return i.object.distance=this.distance,i.object.decay=this.decay,i.object.shadow=this.shadow.toJSON(),i}}class jm extends QS{constructor(t=-1,i=1,s=1,l=-1,c=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=d,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,s,l,c,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-t,d=s+t,h=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,S=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=m*this.view.offsetX,d=c+m*this.view.width,h-=S*this.view.offsetY,p=h-S*this.view.height}this.projectionMatrix.makeOrthographic(c,d,h,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class eT extends KS{constructor(){super(new jm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class nT extends Zm{constructor(t,i){super(t,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fn.DEFAULT_UP),this.updateMatrix(),this.target=new Fn,this.shadow=new eT}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const i=super.toJSON(t);return i.object.shadow=this.shadow.toJSON(),i.object.target=this.target.uuid,i}}const Uo=-90,Lo=1;class ym extends Fn{constructor(t,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new aa(Uo,Lo,t,i);l.layers=this.layers,this.add(l);const c=new aa(Uo,Lo,t,i);c.layers=this.layers,this.add(c);const d=new aa(Uo,Lo,t,i);d.layers=this.layers,this.add(d);const h=new aa(Uo,Lo,t,i);h.layers=this.layers,this.add(h);const p=new aa(Uo,Lo,t,i);p.layers=this.layers,this.add(p);const m=new aa(Uo,Lo,t,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[s,l,c,d,h,p]=i;for(const m of i)this.remove(m);if(t===xa)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(t===iu)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const m of i)this.add(m),m.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[c,d,h,p,m,S]=this.children,g=t.getRenderTarget(),_=t.getActiveCubeFace(),b=t.getActiveMipmapLevel(),E=t.xr.enabled;t.xr.enabled=!1;const L=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let y=!1;t.isWebGLRenderer===!0?y=t.state.buffers.depth.getReversed():y=t.reversedDepthBuffer,t.setRenderTarget(s,0,l),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,c),t.setRenderTarget(s,1,l),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,d),t.setRenderTarget(s,2,l),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,h),t.setRenderTarget(s,3,l),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,p),t.setRenderTarget(s,4,l),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,m),s.texture.mipmapsAutoUpdate=L,t.setRenderTarget(s,5,l),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,S),t.setRenderTarget(g,_,b),t.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class iT extends aa{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class aT{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=sT.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function sT(){this._document.hidden===!1&&this.reset()}function qx(o,t,i,s){const l=rT(s);switch(i){case RS:return o*t;case zm:return o*t/l.components*l.byteLength;case Im:return o*t/l.components*l.byteLength;case Tr:return o*t*2/l.components*l.byteLength;case Bm:return o*t*2/l.components*l.byteLength;case CS:return o*t*3/l.components*l.byteLength;case Oa:return o*t*4/l.components*l.byteLength;case Fm:return o*t*4/l.components*l.byteLength;case af:case sf:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case rf:case of:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Wp:case qp:return Math.max(o,16)*Math.max(t,8)/4;case Xp:case Yp:return Math.max(o,8)*Math.max(t,8)/2;case Zp:case jp:case Qp:case Jp:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Kp:case ff:case $p:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case tm:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case em:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case nm:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case im:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case am:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case sm:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case rm:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case om:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case lm:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case um:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case cm:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case fm:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case dm:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case hm:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case pm:case mm:case gm:return Math.ceil(o/4)*Math.ceil(t/4)*16;case vm:case _m:return Math.ceil(o/4)*Math.ceil(t/4)*8;case df:case xm:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function rT(o){switch(o){case Vi:case ES:return{byteLength:1,components:1};case nu:case TS:case vi:return{byteLength:2,components:1};case Om:case Pm:return{byteLength:2,components:4};case Pa:case Lm:case _a:return{byteLength:4,components:1};case AS:case wS:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Am}}));typeof window<"u"&&(window.__THREE__?Se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Am);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function JS(){let o=null,t=!1,i=null,s=null;function l(c,d){s=o.requestAnimationFrame(l),i(c,d)}return{start:function(){t!==!0&&i!==null&&o!==null&&(s=o.requestAnimationFrame(l),t=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(c){i=c},setContext:function(c){o=c}}}function oT(o){const t=new WeakMap;function i(h,p){const m=h.array,S=h.usage,g=m.byteLength,_=o.createBuffer();o.bindBuffer(p,_),o.bufferData(p,m,S),h.onUploadCallback();let b;if(m instanceof Float32Array)b=o.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)b=o.HALF_FLOAT;else if(m instanceof Uint16Array)h.isFloat16BufferAttribute?b=o.HALF_FLOAT:b=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)b=o.SHORT;else if(m instanceof Uint32Array)b=o.UNSIGNED_INT;else if(m instanceof Int32Array)b=o.INT;else if(m instanceof Int8Array)b=o.BYTE;else if(m instanceof Uint8Array)b=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)b=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:_,type:b,bytesPerElement:m.BYTES_PER_ELEMENT,version:h.version,size:g}}function s(h,p,m){const S=p.array,g=p.updateRanges;if(o.bindBuffer(m,h),g.length===0)o.bufferSubData(m,0,S);else{g.sort((b,E)=>b.start-E.start);let _=0;for(let b=1;b<g.length;b++){const E=g[_],L=g[b];L.start<=E.start+E.count+1?E.count=Math.max(E.count,L.start+L.count-E.start):(++_,g[_]=L)}g.length=_+1;for(let b=0,E=g.length;b<E;b++){const L=g[b];o.bufferSubData(m,L.start*S.BYTES_PER_ELEMENT,S,L.start,L.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function c(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=t.get(h);p&&(o.deleteBuffer(p.buffer),t.delete(h))}function d(h,p){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const S=t.get(h);(!S||S.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const m=t.get(h);if(m===void 0)t.set(h,i(h,p));else if(m.version<h.version){if(m.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,h,p),m.version=h.version}}return{get:l,remove:c,update:d}}var lT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,uT=`#ifdef USE_ALPHAHASH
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
#endif`,cT=`#ifdef USE_ALPHAMAP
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
} // validated`,MT=`#ifdef USE_IRIDESCENCE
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
#endif`,yT=`#ifdef USE_BUMPMAP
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
#endif`,wT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,RT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,CT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
} // validated`,UT=`vec3 transformedNormal = objectNormal;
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
#endif`,LT=`#ifdef USE_DISPLACEMENTMAP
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
#endif`,VT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kT=`#ifdef USE_ENVMAP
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
#endif`,XT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,WT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,YT=`#ifdef USE_FOG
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
#endif`,ZT=`#ifdef USE_GRADIENTMAP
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
}`,jT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,KT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,QT=`varying vec3 vViewPosition;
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
#endif`,t2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,e2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,n2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,i2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,a2=`PhysicalMaterial material;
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
#endif`,s2=`uniform sampler2D dfgLUT;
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
}`,r2=`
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
#endif`,o2=`#if defined( RE_IndirectDiffuse )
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
#endif`,l2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,u2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,c2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,f2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,p2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,m2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,g2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,v2=`#if defined( USE_POINTS_UV )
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
#endif`,_2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,x2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,S2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,M2=`#if defined( USE_MORPHCOLORS )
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
#endif`,y2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b2=`#ifdef USE_MORPHTARGETS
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
#endif`,E2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,A2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,w2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,N2=`#ifdef USE_NORMALMAP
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
#endif`,D2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,L2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,I2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,F2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,H2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,G2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,V2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,k2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Y2=`float getShadowMask() {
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
}`,q2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Z2=`#ifdef USE_SKINNING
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
#endif`,j2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,K2=`#ifdef USE_SKINNING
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
#endif`,Q2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,J2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,eA=`#ifdef USE_TRANSMISSION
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
#endif`,nA=`#ifdef USE_TRANSMISSION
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
#endif`,iA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,aA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const oA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lA=`uniform sampler2D t2D;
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
}`,uA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cA=`uniform float backgroundBlurriness;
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
}`,fA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hA=`#include <common>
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
}`,pA=`#if DEPTH_PACKING == 3200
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
}`,mA=`#define DISTANCE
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
}`,gA=`#define DISTANCE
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
}`,vA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_A=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xA=`uniform float scale;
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
}`,SA=`uniform vec3 diffuse;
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
}`,MA=`#include <common>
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
}`,yA=`uniform vec3 diffuse;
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
}`,bA=`#define LAMBERT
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
}`,EA=`#define LAMBERT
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
}`,TA=`#define MATCAP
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
}`,AA=`#define MATCAP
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
}`,wA=`#define NORMAL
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
}`,RA=`#define NORMAL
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
}`,CA=`#define PHONG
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
}`,NA=`#define PHONG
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
}`,DA=`#define STANDARD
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
}`,UA=`#define STANDARD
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
}`,LA=`#define TOON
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
}`,OA=`#define TOON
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
}`,PA=`uniform float size;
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
}`,zA=`uniform vec3 diffuse;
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
}`,IA=`#include <common>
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
}`,BA=`uniform vec3 color;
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
}`,FA=`uniform float rotation;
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
}`,HA=`uniform vec3 diffuse;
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
}`,Ce={alphahash_fragment:lT,alphahash_pars_fragment:uT,alphamap_fragment:cT,alphamap_pars_fragment:fT,alphatest_fragment:dT,alphatest_pars_fragment:hT,aomap_fragment:pT,aomap_pars_fragment:mT,batching_pars_vertex:gT,batching_vertex:vT,begin_vertex:_T,beginnormal_vertex:xT,bsdfs:ST,iridescence_fragment:MT,bumpmap_pars_fragment:yT,clipping_planes_fragment:bT,clipping_planes_pars_fragment:ET,clipping_planes_pars_vertex:TT,clipping_planes_vertex:AT,color_fragment:wT,color_pars_fragment:RT,color_pars_vertex:CT,color_vertex:NT,common:DT,defaultnormal_vertex:UT,displacementmap_pars_vertex:LT,displacementmap_vertex:OT,emissivemap_fragment:PT,emissivemap_pars_fragment:zT,colorspace_fragment:IT,colorspace_pars_fragment:BT,envmap_fragment:FT,envmap_common_pars_fragment:HT,envmap_pars_fragment:GT,envmap_pars_vertex:VT,envmap_physical_pars_fragment:$T,envmap_vertex:kT,fog_vertex:XT,fog_pars_vertex:WT,fog_fragment:YT,fog_pars_fragment:qT,gradientmap_pars_fragment:ZT,lightmap_pars_fragment:jT,lights_lambert_fragment:KT,lights_lambert_pars_fragment:QT,lights_pars_begin:JT,lights_toon_fragment:t2,lights_toon_pars_fragment:e2,lights_phong_fragment:n2,lights_phong_pars_fragment:i2,lights_physical_fragment:a2,lights_physical_pars_fragment:s2,lights_fragment_begin:r2,lights_fragment_maps:o2,lights_fragment_end:l2,lightprobes_pars_fragment:u2,logdepthbuf_fragment:c2,logdepthbuf_pars_fragment:f2,logdepthbuf_pars_vertex:d2,logdepthbuf_vertex:h2,map_fragment:p2,map_pars_fragment:m2,map_particle_fragment:g2,map_particle_pars_fragment:v2,metalnessmap_fragment:_2,metalnessmap_pars_fragment:x2,morphinstance_vertex:S2,morphcolor_vertex:M2,morphnormal_vertex:y2,morphtarget_pars_vertex:b2,morphtarget_vertex:E2,normal_fragment_begin:T2,normal_fragment_maps:A2,normal_pars_fragment:w2,normal_pars_vertex:R2,normal_vertex:C2,normalmap_pars_fragment:N2,clearcoat_normal_fragment_begin:D2,clearcoat_normal_fragment_maps:U2,clearcoat_pars_fragment:L2,iridescence_pars_fragment:O2,opaque_fragment:P2,packing:z2,premultiplied_alpha_fragment:I2,project_vertex:B2,dithering_fragment:F2,dithering_pars_fragment:H2,roughnessmap_fragment:G2,roughnessmap_pars_fragment:V2,shadowmap_pars_fragment:k2,shadowmap_pars_vertex:X2,shadowmap_vertex:W2,shadowmask_pars_fragment:Y2,skinbase_vertex:q2,skinning_pars_vertex:Z2,skinning_vertex:j2,skinnormal_vertex:K2,specularmap_fragment:Q2,specularmap_pars_fragment:J2,tonemapping_fragment:$2,tonemapping_pars_fragment:tA,transmission_fragment:eA,transmission_pars_fragment:nA,uv_pars_fragment:iA,uv_pars_vertex:aA,uv_vertex:sA,worldpos_vertex:rA,background_vert:oA,background_frag:lA,backgroundCube_vert:uA,backgroundCube_frag:cA,cube_vert:fA,cube_frag:dA,depth_vert:hA,depth_frag:pA,distance_vert:mA,distance_frag:gA,equirect_vert:vA,equirect_frag:_A,linedashed_vert:xA,linedashed_frag:SA,meshbasic_vert:MA,meshbasic_frag:yA,meshlambert_vert:bA,meshlambert_frag:EA,meshmatcap_vert:TA,meshmatcap_frag:AA,meshnormal_vert:wA,meshnormal_frag:RA,meshphong_vert:CA,meshphong_frag:NA,meshphysical_vert:DA,meshphysical_frag:UA,meshtoon_vert:LA,meshtoon_frag:OA,points_vert:PA,points_frag:zA,shadow_vert:IA,shadow_frag:BA,sprite_vert:FA,sprite_frag:HA},Kt={common:{diffuse:{value:new ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ye}},envmap:{envMap:{value:null},envMapRotation:{value:new ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ye},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0},uvTransform:{value:new ye}},sprite:{diffuse:{value:new ve(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}}},La={basic:{uniforms:hi([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.fog]),vertexShader:Ce.meshbasic_vert,fragmentShader:Ce.meshbasic_frag},lambert:{uniforms:hi([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,Kt.lights,{emissive:{value:new ve(0)},envMapIntensity:{value:1}}]),vertexShader:Ce.meshlambert_vert,fragmentShader:Ce.meshlambert_frag},phong:{uniforms:hi([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,Kt.lights,{emissive:{value:new ve(0)},specular:{value:new ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ce.meshphong_vert,fragmentShader:Ce.meshphong_frag},standard:{uniforms:hi([Kt.common,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.roughnessmap,Kt.metalnessmap,Kt.fog,Kt.lights,{emissive:{value:new ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag},toon:{uniforms:hi([Kt.common,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.gradientmap,Kt.fog,Kt.lights,{emissive:{value:new ve(0)}}]),vertexShader:Ce.meshtoon_vert,fragmentShader:Ce.meshtoon_frag},matcap:{uniforms:hi([Kt.common,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,{matcap:{value:null}}]),vertexShader:Ce.meshmatcap_vert,fragmentShader:Ce.meshmatcap_frag},points:{uniforms:hi([Kt.points,Kt.fog]),vertexShader:Ce.points_vert,fragmentShader:Ce.points_frag},dashed:{uniforms:hi([Kt.common,Kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ce.linedashed_vert,fragmentShader:Ce.linedashed_frag},depth:{uniforms:hi([Kt.common,Kt.displacementmap]),vertexShader:Ce.depth_vert,fragmentShader:Ce.depth_frag},normal:{uniforms:hi([Kt.common,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,{opacity:{value:1}}]),vertexShader:Ce.meshnormal_vert,fragmentShader:Ce.meshnormal_frag},sprite:{uniforms:hi([Kt.sprite,Kt.fog]),vertexShader:Ce.sprite_vert,fragmentShader:Ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ce.background_vert,fragmentShader:Ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ye}},vertexShader:Ce.backgroundCube_vert,fragmentShader:Ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ce.cube_vert,fragmentShader:Ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ce.equirect_vert,fragmentShader:Ce.equirect_frag},distance:{uniforms:hi([Kt.common,Kt.displacementmap,{referencePosition:{value:new et},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ce.distance_vert,fragmentShader:Ce.distance_frag},shadow:{uniforms:hi([Kt.lights,Kt.fog,{color:{value:new ve(0)},opacity:{value:1}}]),vertexShader:Ce.shadow_vert,fragmentShader:Ce.shadow_frag}};La.physical={uniforms:hi([La.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ye},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ye},sheen:{value:0},sheenColor:{value:new ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ye},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ye},attenuationDistance:{value:0},attenuationColor:{value:new ve(0)},specularColor:{value:new ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ye},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ye}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag};const Jc={r:0,b:0,g:0},GA=new on,$S=new ye;$S.set(-1,0,0,0,1,0,0,0,1);function VA(o,t,i,s,l,c){const d=new ve(0);let h=l===!0?0:1,p,m,S=null,g=0,_=null;function b(w){let P=w.isScene===!0?w.background:null;if(P&&P.isTexture){const C=w.backgroundBlurriness>0;P=t.get(P,C)}return P}function E(w){let P=!1;const C=b(w);C===null?y(d,h):C&&C.isColor&&(y(C,1),P=!0);const B=o.xr.getEnvironmentBlendMode();B==="additive"?i.buffers.color.setClear(0,0,0,1,c):B==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,c),(o.autoClear||P)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function L(w,P){const C=b(P);C&&C.isCubeTexture?(m===void 0&&(m=new zt(new fe(1,1,1),new mi({name:"BackgroundCubeMaterial",uniforms:Vo(La.backgroundCube.uniforms),vertexShader:La.backgroundCube.vertexShader,fragmentShader:La.backgroundCube.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(B,U,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(m)),m.material.uniforms.envMap.value=C,m.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(GA.makeRotationFromEuler(P.backgroundRotation)).transpose(),C.isRenderTargetTexture===!1&&m.material.uniforms.backgroundRotation.value.premultiply($S),m.material.toneMapped=He.getTransfer(C.colorSpace)!==en,(S!==C||g!==C.version||_!==o.toneMapping)&&(m.material.needsUpdate=!0,S=C,g=C.version,_=o.toneMapping),m.layers.enableAll(),w.unshift(m,m.geometry,m.material,0,0,null)):C&&C.isTexture&&(p===void 0&&(p=new zt(new Zs(2,2),new mi({name:"BackgroundMaterial",uniforms:Vo(La.background.uniforms),vertexShader:La.background.vertexShader,fragmentShader:La.background.fragmentShader,side:br,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(p)),p.material.uniforms.t2D.value=C,p.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,p.material.toneMapped=He.getTransfer(C.colorSpace)!==en,C.matrixAutoUpdate===!0&&C.updateMatrix(),p.material.uniforms.uvTransform.value.copy(C.matrix),(S!==C||g!==C.version||_!==o.toneMapping)&&(p.material.needsUpdate=!0,S=C,g=C.version,_=o.toneMapping),p.layers.enableAll(),w.unshift(p,p.geometry,p.material,0,0,null))}function y(w,P){w.getRGB(Jc,ZS(o)),i.buffers.color.setClear(Jc.r,Jc.g,Jc.b,P,c)}function M(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return d},setClearColor:function(w,P=1){d.set(w),h=P,y(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(w){h=w,y(d,h)},render:E,addToRenderList:L,dispose:M}}function kA(o,t){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=_(null);let c=l,d=!1;function h(G,W,st,z,q){let k=!1;const X=g(G,z,st,W);c!==X&&(c=X,m(c.object)),k=b(G,z,st,q),k&&E(G,z,st,q),q!==null&&t.update(q,o.ELEMENT_ARRAY_BUFFER),(k||d)&&(d=!1,C(G,W,st,z),q!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function p(){return o.createVertexArray()}function m(G){return o.bindVertexArray(G)}function S(G){return o.deleteVertexArray(G)}function g(G,W,st,z){const q=z.wireframe===!0;let k=s[W.id];k===void 0&&(k={},s[W.id]=k);const X=G.isInstancedMesh===!0?G.id:0;let rt=k[X];rt===void 0&&(rt={},k[X]=rt);let tt=rt[st.id];tt===void 0&&(tt={},rt[st.id]=tt);let pt=tt[q];return pt===void 0&&(pt=_(p()),tt[q]=pt),pt}function _(G){const W=[],st=[],z=[];for(let q=0;q<i;q++)W[q]=0,st[q]=0,z[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:st,attributeDivisors:z,object:G,attributes:{},index:null}}function b(G,W,st,z){const q=c.attributes,k=W.attributes;let X=0;const rt=st.getAttributes();for(const tt in rt)if(rt[tt].location>=0){const bt=q[tt];let Ft=k[tt];if(Ft===void 0&&(tt==="instanceMatrix"&&G.instanceMatrix&&(Ft=G.instanceMatrix),tt==="instanceColor"&&G.instanceColor&&(Ft=G.instanceColor)),bt===void 0||bt.attribute!==Ft||Ft&&bt.data!==Ft.data)return!0;X++}return c.attributesNum!==X||c.index!==z}function E(G,W,st,z){const q={},k=W.attributes;let X=0;const rt=st.getAttributes();for(const tt in rt)if(rt[tt].location>=0){let bt=k[tt];bt===void 0&&(tt==="instanceMatrix"&&G.instanceMatrix&&(bt=G.instanceMatrix),tt==="instanceColor"&&G.instanceColor&&(bt=G.instanceColor));const Ft={};Ft.attribute=bt,bt&&bt.data&&(Ft.data=bt.data),q[tt]=Ft,X++}c.attributes=q,c.attributesNum=X,c.index=z}function L(){const G=c.newAttributes;for(let W=0,st=G.length;W<st;W++)G[W]=0}function y(G){M(G,0)}function M(G,W){const st=c.newAttributes,z=c.enabledAttributes,q=c.attributeDivisors;st[G]=1,z[G]===0&&(o.enableVertexAttribArray(G),z[G]=1),q[G]!==W&&(o.vertexAttribDivisor(G,W),q[G]=W)}function w(){const G=c.newAttributes,W=c.enabledAttributes;for(let st=0,z=W.length;st<z;st++)W[st]!==G[st]&&(o.disableVertexAttribArray(st),W[st]=0)}function P(G,W,st,z,q,k,X){X===!0?o.vertexAttribIPointer(G,W,st,q,k):o.vertexAttribPointer(G,W,st,z,q,k)}function C(G,W,st,z){L();const q=z.attributes,k=st.getAttributes(),X=W.defaultAttributeValues;for(const rt in k){const tt=k[rt];if(tt.location>=0){let pt=q[rt];if(pt===void 0&&(rt==="instanceMatrix"&&G.instanceMatrix&&(pt=G.instanceMatrix),rt==="instanceColor"&&G.instanceColor&&(pt=G.instanceColor)),pt!==void 0){const bt=pt.normalized,Ft=pt.itemSize,re=t.get(pt);if(re===void 0)continue;const O=re.buffer,at=re.type,St=re.bytesPerElement,Dt=at===o.INT||at===o.UNSIGNED_INT||pt.gpuType===Lm;if(pt.isInterleavedBufferAttribute){const At=pt.data,kt=At.isInterleavedBuffer===!0?At.stride:At.itemSize,oe=pt.offset;if(At.isInstancedInterleavedBuffer||At.isInstancedBufferAttribute){for(let Ct=0;Ct<tt.locationSize;Ct++)M(tt.location+Ct,At.meshPerAttribute);G.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=At.meshPerAttribute*At.count)}else for(let Ct=0;Ct<tt.locationSize;Ct++)y(tt.location+Ct);o.bindBuffer(o.ARRAY_BUFFER,O);for(let Ct=0;Ct<tt.locationSize;Ct++)P(tt.location+Ct,Ft/tt.locationSize,at,bt,kt*St,(oe+Ft/tt.locationSize*Ct)*St,Dt)}else{if(pt.isInstancedBufferAttribute){for(let At=0;At<tt.locationSize;At++)M(tt.location+At,pt.meshPerAttribute);G.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let At=0;At<tt.locationSize;At++)y(tt.location+At);o.bindBuffer(o.ARRAY_BUFFER,O);for(let At=0;At<tt.locationSize;At++)P(tt.location+At,Ft/tt.locationSize,at,bt,Ft*St,Ft/tt.locationSize*At*St,Dt)}}else if(X!==void 0){const bt=X[rt];if(bt!==void 0)switch(bt.length){case 2:o.vertexAttrib2fv(tt.location,bt);break;case 3:o.vertexAttrib3fv(tt.location,bt);break;case 4:o.vertexAttrib4fv(tt.location,bt);break;default:o.vertexAttrib1fv(tt.location,bt)}}}}w()}function B(){H();for(const G in s){const W=s[G];for(const st in W){const z=W[st];for(const q in z){const k=z[q];for(const X in k)S(k[X].object),delete k[X];delete z[q]}}delete s[G]}}function U(G){if(s[G.id]===void 0)return;const W=s[G.id];for(const st in W){const z=W[st];for(const q in z){const k=z[q];for(const X in k)S(k[X].object),delete k[X];delete z[q]}}delete s[G.id]}function x(G){for(const W in s){const st=s[W];for(const z in st){const q=st[z];if(q[G.id]===void 0)continue;const k=q[G.id];for(const X in k)S(k[X].object),delete k[X];delete q[G.id]}}}function T(G){for(const W in s){const st=s[W],z=G.isInstancedMesh===!0?G.id:0,q=st[z];if(q!==void 0){for(const k in q){const X=q[k];for(const rt in X)S(X[rt].object),delete X[rt];delete q[k]}delete st[z],Object.keys(st).length===0&&delete s[W]}}}function H(){I(),d=!0,c!==l&&(c=l,m(c.object))}function I(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:H,resetDefaultState:I,dispose:B,releaseStatesOfGeometry:U,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:L,enableAttribute:y,disableUnusedAttributes:w}}function XA(o,t,i){let s;function l(p){s=p}function c(p,m){o.drawArrays(s,p,m),i.update(m,s,1)}function d(p,m,S){S!==0&&(o.drawArraysInstanced(s,p,m,S),i.update(m,s,S))}function h(p,m,S){if(S===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,p,0,m,0,S);let _=0;for(let b=0;b<S;b++)_+=m[b];i.update(_,s,1)}this.setMode=l,this.render=c,this.renderInstances=d,this.renderMultiDraw=h}function WA(o,t,i,s){let l;function c(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const x=t.get("EXT_texture_filter_anisotropic");l=o.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(x){return!(x!==Oa&&s.convert(x)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(x){const T=x===vi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Vi&&x!==_a&&!T&&s.convert(x)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function p(x){if(x==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const S=p(m);S!==m&&(Se("WebGLRenderer:",m,"not supported, using",S,"instead."),m=S);const g=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),_=i.logarithmicDepthBuffer===!0&&g===!1;i.reversedDepthBuffer===!0&&g===!1&&Se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&g===!0&&Se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const b=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),L=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),M=o.getParameter(o.MAX_VERTEX_ATTRIBS),w=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),P=o.getParameter(o.MAX_VARYING_VECTORS),C=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),B=o.getParameter(o.MAX_SAMPLES),U=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:d,textureTypeReadable:h,precision:m,logarithmicDepthBuffer:_,reversedDepthBuffer:g,maxTextures:b,maxVertexTextures:E,maxTextureSize:L,maxCubemapSize:y,maxAttributes:M,maxVertexUniforms:w,maxVaryings:P,maxFragmentUniforms:C,maxSamples:B,samples:U}}function YA(o){const t=this;let i=null,s=0,l=!1,c=!1;const d=new as,h=new ye,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(g,_){const b=g.length!==0||_||s!==0||l;return l=_,s=g.length,b},this.beginShadows=function(){c=!0,S(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(g,_){i=S(g,_,0)},this.setState=function(g,_,b){const E=g.clippingPlanes,L=g.clipIntersection,y=g.clipShadows,M=o.get(g);if(!l||E===null||E.length===0||c&&!y)c?S(null):m();else{const w=c?0:s,P=w*4;let C=M.clippingState||null;p.value=C,C=S(E,_,P,b);for(let B=0;B!==P;++B)C[B]=i[B];M.clippingState=C,this.numIntersection=L?this.numPlanes:0,this.numPlanes+=w}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function S(g,_,b,E){const L=g!==null?g.length:0;let y=null;if(L!==0){if(y=p.value,E!==!0||y===null){const M=b+L*4,w=_.matrixWorldInverse;h.getNormalMatrix(w),(y===null||y.length<M)&&(y=new Float32Array(M));for(let P=0,C=b;P!==L;++P,C+=4)d.copy(g[P]).applyMatrix4(w,h),d.normal.toArray(y,C),y[C+3]=d.constant}p.value=y,p.needsUpdate=!0}return t.numPlanes=L,t.numIntersection=0,y}}class Km extends _i{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const s={width:t,height:t,depth:1},l=[s,s,s,s,s,s];this.texture=new WS(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new fe(5,5,5),c=new mi({name:"CubemapFromEquirect",uniforms:Vo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:gi,blending:yr});c.uniforms.tEquirect.value=i;const d=new zt(l,c),h=i.minFilter;return i.minFilter===Vs&&(i.minFilter=Ci),new ym(1,10,this).update(t,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(t,i=!0,s=!0,l=!0){const c=t.getRenderTarget();for(let d=0;d<6;d++)t.setRenderTarget(this,d),t.clear(i,s,l);t.setRenderTarget(c)}}const Zx=256,qA=3,ZA=20,tM=256,eM=16,jA=3,KA=new et,QA=new ve;class xf{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ym(1,10,null),this._boxMesh=new zt(new fe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,s=.1,l=100,c={}){const{size:d=256,position:h=KA}=c,p=this._renderer;this._setSize(d);const m=this._allocateTarget(),S=this._getSourceTarget(!0);i>0&&(S.texture.mipmapsAutoUpdate=!1);const g=p.autoClear,_=p.autoClearColor,b=p.autoClearDepth,E=p.autoClearStencil,L=t.background;p.autoClear=!0,p.autoClearColor=!0,p.autoClearDepth=!0,p.autoClearStencil=!0,L===null&&(t.background=p.getClearColor(QA));const y=new ym(s,l,S);return y.position.copy(h),y.update(p,t),p.autoClear=g,p.autoClearColor=_,p.autoClearDepth=b,p.autoClearStencil=E,t.background=L,i>0&&(S.texture.mipmapsAutoUpdate=!0,this._blur(m,i)),this._applyPMREM(m),m}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(Zx,SE(t))}_fromTexture(t,i){t.mapping===Fo||t.mapping===tu?this._setSize(t.image.length===0?Zx:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const s=i||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(s),s}_allocateTarget(){const t=this._cubeSize,i=jx(t,!1,!1),s=Math.log2(t)-qA;for(let l=0;l<=s;l++)i.texture.mipmaps.push({width:t>>l,height:t>>l});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){const i=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==i||t&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=jx(i,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,i,s){const l=this._boxMesh,c=this._cubeCamera;l.material=s,c.renderTarget=t,c.activeMipmapLevel=i;const d=t.width>>i;t.viewport.set(0,0,d,d),c.update(this._renderer,l),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let i;t.mapping===Fo||t.mapping===tu?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qx()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Kx()),i=this._equirectMaterial),i.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=JA(),this._integrationMaterial=$A());const i=this._cubeSize,s=t.texture.mipmaps.length-1,l=this._ggxMaterial.uniforms;l.envMap.value=this._sourceTarget.texture;const c=this._integrationMaterial.uniforms;c.envMap.value=this._sourceTarget.texture,c.sourceLod.value=Math.log2(i/eM);for(let d=0;d<=s;d++){const h=xf.lodToRoughness(d,s);if(d>s-jA)c.roughness.value=h,this._renderCube(t,d,this._integrationMaterial);else{const p=h>0?Math.log2(i)+.5*Math.log2(6/(tM*Math.pow(h,4)))+.5:0;l.roughness.value=h,l.lodBias.value=p,this._renderCube(t,d,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=tw());const s=this._blurMaterial,l=s.uniforms,c=this._sourceTarget;l.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,l.envMap.value=c.texture,this._renderCube(t,0,s),l.envMap.value=t.texture,this._renderCube(c,0,s)}}function jx(o,t,i){return new Km(o,{minFilter:Vs,generateMipmaps:t,type:vi,colorSpace:hf,depthBuffer:i})}function lu(o,t,i){return new mi({name:o,uniforms:t,vertexShader:Ce.cube_vert,fragmentShader:i,side:gi,blending:yr,depthTest:!1,depthWrite:!1})}function JA(){return lu("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tM}u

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
	`)}function $A(){return lu("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:eM}},`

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
	`)}function tw(){return lu("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ZA}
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
	`)}function Kx(){return lu("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Qx(){return lu("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ew(o){let t=new WeakMap,i=new WeakMap,s=null;function l(_,b=!1){return _==null?null:b?d(_):c(_)}function c(_){if(_&&_.isTexture){const b=_.mapping;if(b===ap||b===sp)if(t.has(_)){const E=t.get(_).texture;return h(E,_.mapping)}else{const E=_.image;if(E&&E.height>0){const L=new Km(E.height);return L.fromEquirectangularTexture(o,_),t.set(_,L),_.addEventListener("dispose",m),h(L.texture,_.mapping)}else return null}}return _}function d(_){if(_&&_.isTexture&&_.isPMREMTexture!==!0){const b=_.mapping,E=b===ap||b===sp,L=b===Fo||b===tu;if(E||L){let y=i.get(_);const M=y!==void 0?y.texture.pmremVersion:0;if(_.isRenderTargetTexture&&_.pmremVersion!==M)return s===null&&(s=new xf(o)),y=E?s.fromEquirectangular(_,y):s.fromCubemap(_,y),y.texture.pmremVersion=_.pmremVersion,i.set(_,y),y.texture;if(y!==void 0)return y.texture;{const w=_.image;return E&&w&&w.height>0||L&&w&&p(w)?(s===null&&(s=new xf(o)),y=E?s.fromEquirectangular(_):s.fromCubemap(_),y.texture.pmremVersion=_.pmremVersion,i.set(_,y),_.addEventListener("dispose",S),y.texture):null}}}return _}function h(_,b){return b===ap?_.mapping=Fo:b===sp&&(_.mapping=tu),_}function p(_){let b=0;const E=6;for(let L=0;L<E;L++)_[L]!==void 0&&b++;return b===E}function m(_){const b=_.target;b.removeEventListener("dispose",m);const E=t.get(b);E!==void 0&&(t.delete(b),E.dispose())}function S(_){const b=_.target;b.removeEventListener("dispose",S);const E=i.get(b);E!==void 0&&(i.delete(b),E.dispose())}function g(){t=new WeakMap,i=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:l,dispose:g}}function nw(o){const t={};function i(s){if(t[s]!==void 0)return t[s];const l=o.getExtension(s);return t[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&lf("WebGLRenderer: "+s+" extension not supported."),l}}}function iw(o,t,i,s){const l={},c=new WeakMap,d=new FinalizationRegistry(E=>delete l[E]);function h(E){p(E.target)}function p(E){E.index!==null&&t.remove(E.index);for(const y in E.attributes)t.remove(E.attributes[y]);E.removeEventListener("dispose",h),delete l[E.id],d.unregister(E);const L=c.get(E);L&&(t.remove(L),c.delete(E)),s.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0&&delete E._maxInstanceCount,i.memory.geometries--}function m(E,L){return l[L.id]!==void 0||(L.addEventListener("dispose",h),l[L.id]=new WeakRef(L),d.register(L,L.id,L),i.memory.geometries++),L}function S(E){const L=E.attributes;for(const y in L)t.update(L[y],o.ARRAY_BUFFER)}function g(E){const L=E.index,y=E.attributes.position;let M=0;if(y===void 0)return;const w=L!==null?L.array.length:y.array.length/3-1,P=y.count>=65535?GS:HS,C=new P(Math.ceil(w/3)*6,1),B=C.array;if(L!==null){const x=L.array;M=L.version;for(let T=0,H=0;T<w;T+=3){const I=x[T+0],G=x[T+1],W=x[T+2];B[H++]=I,B[H++]=G,B[H++]=G,B[H++]=W,B[H++]=W,B[H++]=I}}else{M=y.version;for(let x=0,T=0;x<w;x+=3){const H=x+0,I=x+1,G=x+2;B[T++]=H,B[T++]=I,B[T++]=I,B[T++]=G,B[T++]=G,B[T++]=H}}C.version=M;const U=c.get(E);U&&t.remove(U),c.set(E,C)}function _(E){const L=c.get(E);if(L){const y=E.index;y!==null&&L.version<y.version&&g(E)}else g(E);return c.get(E)}function b(){for(const E in l){const L=l[E].deref();L!==void 0&&p(L)}}return{get:m,update:S,getWireframeAttribute:_,dispose:b}}function aw(o,t,i){let s;function l(g){s=g}let c,d;function h(g){c=g.type,d=g.bytesPerElement}function p(g,_){o.drawElements(s,_,c,g*d),i.update(_,s,1)}function m(g,_,b){b!==0&&(o.drawElementsInstanced(s,_,c,g*d,b),i.update(_,s,b))}function S(g,_,b){if(b===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,_,0,c,g,0,b);let L=0;for(let y=0;y<b;y++)L+=_[y];i.update(L,s,1)}this.setMode=l,this.setIndex=h,this.render=p,this.renderInstances=m,this.renderMultiDraw=S}function sw(o){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,d,h){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=h*(c/3);break;case o.LINES:i.lines+=h*(c/2);break;case o.LINE_STRIP:i.lines+=h*(c-1);break;case o.LINE_LOOP:i.lines+=h*c;break;case o.POINTS:i.points+=h*c;break;default:Ze("WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:s}}function rw(o,t,i){const s=new WeakMap,l=new _n;function c(d,h,p){const m=d.morphTargetInfluences,S=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=S!==void 0?S.length:0;let _=s.get(h);if(_===void 0||_.count!==g){let I=function(){T.dispose(),s.delete(h),h.removeEventListener("dispose",I)};var b=I;_!==void 0&&_.texture.dispose();const E=h.morphAttributes.position!==void 0,L=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,M=h.morphAttributes.position||[],w=h.morphAttributes.normal||[],P=h.morphAttributes.color||[];let C=0;E===!0&&(C=1),L===!0&&(C=2),y===!0&&(C=3);let B=h.attributes.position.count*C,U=1;B>t.maxTextureSize&&(U=Math.ceil(B/t.maxTextureSize),B=t.maxTextureSize);const x=new Float32Array(B*U*4*g),T=new IS(x,B,U,g);T.type=_a,T.needsUpdate=!0;const H=C*4;for(let G=0;G<g;G++){const W=M[G],st=w[G],z=P[G],q=B*U*4*G;for(let k=0;k<W.count;k++){const X=k*H;E===!0&&(l.fromBufferAttribute(W,k),x[q+X+0]=l.x,x[q+X+1]=l.y,x[q+X+2]=l.z,x[q+X+3]=0),L===!0&&(l.fromBufferAttribute(st,k),x[q+X+4]=l.x,x[q+X+5]=l.y,x[q+X+6]=l.z,x[q+X+7]=0),y===!0&&(l.fromBufferAttribute(z,k),x[q+X+8]=l.x,x[q+X+9]=l.y,x[q+X+10]=l.z,x[q+X+11]=z.itemSize===4?l.w:1)}}_={count:g,texture:T,size:new ne(B,U)},s.set(h,_),h.addEventListener("dispose",I)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let E=0;for(let y=0;y<m.length;y++)E+=m[y];const L=h.morphTargetsRelative?1:1-E;p.getUniforms().setValue(o,"morphTargetBaseInfluence",L),p.getUniforms().setValue(o,"morphTargetInfluences",m)}p.getUniforms().setValue(o,"morphTargetsTexture",_.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",_.size)}return{update:c}}function ow(o,t,i,s,l){let c=new WeakMap;function d(m){const S=l.render.frame,g=m.geometry,_=t.get(m,g);if(c.get(_)!==S&&(t.update(_),c.set(_,S)),m.isInstancedMesh&&(m.hasEventListener("dispose",p)===!1&&m.addEventListener("dispose",p),c.get(m)!==S&&(i.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,o.ARRAY_BUFFER),c.set(m,S))),m.isSkinnedMesh){const b=m.skeleton;c.get(b)!==S&&(b.update(),c.set(b,S))}return _}function h(){c=new WeakMap}function p(m){const S=m.target;S.removeEventListener("dispose",p),s.releaseStatesOfObject(S),i.remove(S.instanceMatrix),S.instanceColor!==null&&i.remove(S.instanceColor)}return{update:d,dispose:h}}const lw={[wm]:"LINEAR_TONE_MAPPING",[Rm]:"REINHARD_TONE_MAPPING",[Cm]:"CINEON_TONE_MAPPING",[Mf]:"ACES_FILMIC_TONE_MAPPING",[Dm]:"AGX_TONE_MAPPING",[Um]:"NEUTRAL_TONE_MAPPING",[Nm]:"CUSTOM_TONE_MAPPING"};function uw(o,t,i,s,l,c){const d=new _i(t,i,{type:o,depthBuffer:l,stencilBuffer:c,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let h=null,p=null,m=null;const S=new Si;S.setAttribute("position",new ln([-1,3,0,-1,-1,0,3,-1,0],3)),S.setAttribute("uv",new ln([0,2,0,0,2,0],2));const g=new jS({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),_=new zt(S,g),b=new jm(-1,1,1,-1,0,1);let E=null,L=null,y=!1,M,w=null,P=[],C=!1;this.setSize=function(B,U){d.setSize(B,U),h!==null&&h.setSize(B,U),p!==null&&p.setSize(B,U);for(let x=0;x<P.length;x++){const T=P[x];T.setSize&&T.setSize(B,U)}},this.setEffects=function(B){P=B,C=P.length>0&&P[0].isRenderPass===!0;const U=d.width,x=d.height;P.length>0&&h===null&&(h=new _i(U,x,{type:vi,depthBuffer:!1,stencilBuffer:!1}),p=new _i(U,x,{type:vi,depthBuffer:!1,stencilBuffer:!1}));const T=l===!0&&P.some(H=>H.needsDepthTexture===!0);T!==(d.depthTexture!==null)&&(T===!0&&m===null&&(m=new Go(U,x),c===!0&&(m.format=ks,m.type=Ho)),d.dispose(),d.depthTexture=T?m:null,d.resolveDepthBuffer=T,d.storeMultisampledDepthBuffer=T);for(let H=0;H<P.length;H++){const I=P[H];I.setSize&&I.setSize(U,x),T&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(m)}},this.begin=function(B,U){if(y||B.toneMapping===ss&&P.length===0)return!1;if(w=U,U!==null){const x=U.width,T=U.height;(d.width!==x||d.height!==T)&&this.setSize(x,T)}return C===!1&&B.setRenderTarget(d),M=B.toneMapping,B.toneMapping=ss,!0},this.hasRenderPass=function(){return C},this.end=function(B,U){B.toneMapping=M,y=!0;let x=d,T=h;for(let H=0;H<P.length;H++){const I=P[H];I.enabled!==!1&&(I.render(B,T,x,U),I.needsSwap!==!1&&(x=T,T=T===h?p:h))}if(E!==B.outputColorSpace||L!==B.toneMapping){E=B.outputColorSpace,L=B.toneMapping,g.defines={},He.getTransfer(E)===en&&(g.defines.SRGB_TRANSFER="");const H=lw[L];H&&(g.defines[H]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=x.texture,B.setRenderTarget(w),B.render(_,b),w=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){d.dispose(),h!==null&&h.dispose(),p!==null&&p.dispose(),S.dispose(),g.dispose()}}const nM=new ri,iM=new Go(1,1),aM=new YS(1),sM=new IS,rM=new AE,oM=new WS,Jx=[],$x=[],tS=new Float32Array(16),eS=new Float32Array(9),nS=new Float32Array(4);function qo(o,t,i){const s=o[0];if(s<=0||s>0)return o;const l=t*i;let c=Jx[l];if(c===void 0&&(c=new Float32Array(l),Jx[l]=c),t!==0){s.toArray(c,0);for(let d=1,h=0;d!==t;++d)h+=i,o[d].toArray(c,h)}return c}function Hn(o,t){if(o.length!==t.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==t[i])return!1;return!0}function Gn(o,t){for(let i=0,s=t.length;i<s;i++)o[i]=t[i]}function Ef(o,t){let i=$x[t];i===void 0&&(i=new Int32Array(t),$x[t]=i);for(let s=0;s!==t;++s)i[s]=o.allocateTextureUnit();return i}function cw(o,t){const i=this.cache;i[0]!==t&&(o.uniform1f(this.addr,t),i[0]=t)}function fw(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Hn(i,t))return;o.uniform2fv(this.addr,t),Gn(i,t)}}function dw(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Hn(i,t))return;o.uniform3fv(this.addr,t),Gn(i,t)}}function hw(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Hn(i,t))return;o.uniform4fv(this.addr,t),Gn(i,t)}}function pw(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(Hn(i,t))return;o.uniformMatrix2fv(this.addr,!1,t),Gn(i,t)}else{if(Hn(i,s))return;nS.set(s),o.uniformMatrix2fv(this.addr,!1,nS),Gn(i,s)}}function mw(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(Hn(i,t))return;o.uniformMatrix3fv(this.addr,!1,t),Gn(i,t)}else{if(Hn(i,s))return;eS.set(s),o.uniformMatrix3fv(this.addr,!1,eS),Gn(i,s)}}function gw(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(Hn(i,t))return;o.uniformMatrix4fv(this.addr,!1,t),Gn(i,t)}else{if(Hn(i,s))return;tS.set(s),o.uniformMatrix4fv(this.addr,!1,tS),Gn(i,s)}}function vw(o,t){const i=this.cache;i[0]!==t&&(o.uniform1i(this.addr,t),i[0]=t)}function _w(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Hn(i,t))return;o.uniform2iv(this.addr,t),Gn(i,t)}}function xw(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Hn(i,t))return;o.uniform3iv(this.addr,t),Gn(i,t)}}function Sw(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Hn(i,t))return;o.uniform4iv(this.addr,t),Gn(i,t)}}function Mw(o,t){const i=this.cache;i[0]!==t&&(o.uniform1ui(this.addr,t),i[0]=t)}function yw(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Hn(i,t))return;o.uniform2uiv(this.addr,t),Gn(i,t)}}function bw(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Hn(i,t))return;o.uniform3uiv(this.addr,t),Gn(i,t)}}function Ew(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Hn(i,t))return;o.uniform4uiv(this.addr,t),Gn(i,t)}}function Tf(o){return o.version===0&&(o.compareFunction=US,o.needsUpdate=!0),o}function Tw(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let c;this.type===o.SAMPLER_2D_SHADOW?c=Tf(iM):c=nM,i.setTexture2D(t||c,l)}function Aw(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(t||rM,l)}function ww(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let c;this.type===o.SAMPLER_CUBE_SHADOW?c=Tf(aM):c=oM,i.setTextureCube(t||c,l)}function Rw(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(t||sM,l)}function Cw(o){switch(o){case 5126:return cw;case 35664:return fw;case 35665:return dw;case 35666:return hw;case 35674:return pw;case 35675:return mw;case 35676:return gw;case 5124:case 35670:return vw;case 35667:case 35671:return _w;case 35668:case 35672:return xw;case 35669:case 35673:return Sw;case 5125:return Mw;case 36294:return yw;case 36295:return bw;case 36296:return Ew;case 35678:case 36198:case 36298:case 36306:case 35682:return Tw;case 35679:case 36299:case 36307:return Aw;case 35680:case 36300:case 36308:case 36293:return ww;case 36289:case 36303:case 36311:case 36292:return Rw}}function Nw(o,t){o.uniform1fv(this.addr,t)}function Dw(o,t){const i=qo(t,this.size,2);o.uniform2fv(this.addr,i)}function Uw(o,t){const i=qo(t,this.size,3);o.uniform3fv(this.addr,i)}function Lw(o,t){const i=qo(t,this.size,4);o.uniform4fv(this.addr,i)}function Ow(o,t){const i=qo(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function Pw(o,t){const i=qo(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function zw(o,t){const i=qo(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function Iw(o,t){o.uniform1iv(this.addr,t)}function Bw(o,t){o.uniform2iv(this.addr,t)}function Fw(o,t){o.uniform3iv(this.addr,t)}function Hw(o,t){o.uniform4iv(this.addr,t)}function Gw(o,t){o.uniform1uiv(this.addr,t)}function Vw(o,t){o.uniform2uiv(this.addr,t)}function kw(o,t){o.uniform3uiv(this.addr,t)}function Xw(o,t){o.uniform4uiv(this.addr,t)}function Ww(o,t,i){const s=this.cache,l=t.length,c=Ef(i,l);Hn(s,c)||(o.uniform1iv(this.addr,c),Gn(s,c));let d;this.type===o.SAMPLER_2D_SHADOW?d=Tf(iM):d=nM;for(let h=0;h!==l;++h)i.setTexture2D(t[h]||d,c[h])}function Yw(o,t,i){const s=this.cache,l=t.length,c=Ef(i,l);Hn(s,c)||(o.uniform1iv(this.addr,c),Gn(s,c));for(let d=0;d!==l;++d)i.setTexture3D(t[d]||rM,c[d])}function qw(o,t,i){const s=this.cache,l=t.length,c=Ef(i,l);Hn(s,c)||(o.uniform1iv(this.addr,c),Gn(s,c));let d;this.type===o.SAMPLER_CUBE_SHADOW?d=Tf(aM):d=oM;for(let h=0;h!==l;++h)i.setTextureCube(t[h]||d,c[h])}function Zw(o,t,i){const s=this.cache,l=t.length,c=Ef(i,l);Hn(s,c)||(o.uniform1iv(this.addr,c),Gn(s,c));for(let d=0;d!==l;++d)i.setTexture2DArray(t[d]||sM,c[d])}function jw(o){switch(o){case 5126:return Nw;case 35664:return Dw;case 35665:return Uw;case 35666:return Lw;case 35674:return Ow;case 35675:return Pw;case 35676:return zw;case 5124:case 35670:return Iw;case 35667:case 35671:return Bw;case 35668:case 35672:return Fw;case 35669:case 35673:return Hw;case 5125:return Gw;case 36294:return Vw;case 36295:return kw;case 36296:return Xw;case 35678:case 36198:case 36298:case 36306:case 35682:return Ww;case 35679:case 36299:case 36307:return Yw;case 35680:case 36300:case 36308:case 36293:return qw;case 36289:case 36303:case 36311:case 36292:return Zw}}class Kw{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.setValue=Cw(i.type)}}class Qw{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=jw(i.type)}}class Jw{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,s){const l=this.seq;for(let c=0,d=l.length;c!==d;++c){const h=l[c];h.setValue(t,i[h.id],s)}}}const Up=/(\w+)(\])?(\[|\.)?/g;function iS(o,t){o.seq.push(t),o.map[t.id]=t}function $w(o,t,i){const s=o.name,l=s.length;for(Up.lastIndex=0;;){const c=Up.exec(s),d=Up.lastIndex;let h=c[1];const p=c[2]==="]",m=c[3];if(p&&(h=h|0),m===void 0||m==="["&&d+2===l){iS(i,m===void 0?new Kw(h,o,t):new Qw(h,o,t));break}else{let g=i.map[h];g===void 0&&(g=new Jw(h),iS(i,g)),i=g}}}class uf{constructor(t,i){this.seq=[],this.map={};const s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let d=0;d<s;++d){const h=t.getActiveUniform(i,d),p=t.getUniformLocation(i,h.name);$w(h,p,this)}const l=[],c=[];for(const d of this.seq)d.type===t.SAMPLER_2D_SHADOW||d.type===t.SAMPLER_CUBE_SHADOW||d.type===t.SAMPLER_2D_ARRAY_SHADOW?l.push(d):c.push(d);l.length>0&&(this.seq=l.concat(c))}setValue(t,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(t,s,l)}setOptional(t,i,s){const l=i[s];l!==void 0&&this.setValue(t,s,l)}static upload(t,i,s,l){for(let c=0,d=i.length;c!==d;++c){const h=i[c],p=s[h.id];p.needsUpdate!==!1&&h.setValue(t,p.value,l)}}static seqWithValue(t,i){const s=[];for(let l=0,c=t.length;l!==c;++l){const d=t[l];d.id in i&&s.push(d)}return s}}function aS(o,t,i){const s=o.createShader(t);return o.shaderSource(s,i),o.compileShader(s),s}const t3=37297;let e3=0;function n3(o,t){const i=o.split(`
`),s=[],l=Math.max(t-6,0),c=Math.min(t+6,i.length);for(let d=l;d<c;d++){const h=d+1;s.push(`${h===t?">":" "} ${h}: ${i[d]}`)}return s.join(`
`)}const sS=new ye;function i3(o){He._getMatrix(sS,He.workingColorSpace,o);const t=`mat3( ${sS.elements.map(i=>i.toFixed(4))} )`;switch(He.getTransfer(o)){case pf:return[t,"LinearTransferOETF"];case en:return[t,"sRGBTransferOETF"];default:return Se("WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function rS(o,t,i){const s=o.getShaderParameter(t,o.COMPILE_STATUS),c=(o.getShaderInfoLog(t)||"").trim();if(s&&c==="")return"";const d=/ERROR: 0:(\d+)/.exec(c);if(d){const h=parseInt(d[1]);return i.toUpperCase()+`

`+c+`

`+n3(o.getShaderSource(t),h)}else return c}function a3(o,t){const i=i3(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const s3={[wm]:"Linear",[Rm]:"Reinhard",[Cm]:"Cineon",[Mf]:"ACESFilmic",[Dm]:"AgX",[Um]:"Neutral",[Nm]:"Custom"};function r3(o,t){const i=s3[t];return i===void 0?(Se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const $c=new et;function o3(){He.getLuminanceCoefficients($c);const o=$c.x.toFixed(4),t=$c.y.toFixed(4),i=$c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l3(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ql).join(`
`)}function u3(o){const t=[];for(const i in o){const s=o[i];s!==!1&&t.push("#define "+i+" "+s)}return t.join(`
`)}function c3(o,t){const i={},s=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=o.getActiveAttrib(t,l),d=c.name;let h=1;c.type===o.FLOAT_MAT2&&(h=2),c.type===o.FLOAT_MAT3&&(h=3),c.type===o.FLOAT_MAT4&&(h=4),i[d]={type:c.type,location:o.getAttribLocation(t,d),locationSize:h}}return i}function Ql(o){return o!==""}function oS(o,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function lS(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const f3=/^[ \t]*#include +<([\w\d./]+)>/gm;function bm(o){return o.replace(f3,d3)}function d3(o,t){const i=Ce[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return bm(i)}const h3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uS(o){return o.replace(h3,p3)}function p3(o,t,i,s){let l="";for(let c=parseInt(t);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function cS(o){let t=`precision ${o.precision} float;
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
	`;return o.precision==="highp"?t+=`
#define HIGH_PRECISION`:o.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const m3={[nf]:"SHADOWMAP_TYPE_PCF",[Kl]:"SHADOWMAP_TYPE_VSM"};function g3(o){return m3[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const v3={[tu]:"ENVMAP_MODE_REFRACTION"};function _3(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":v3[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const x3={[yS]:"ENVMAP_BLENDING_MULTIPLY",[aE]:"ENVMAP_BLENDING_MIX",[sE]:"ENVMAP_BLENDING_ADD"};function S3(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":x3[o.combine]||"ENVMAP_BLENDING_NONE"}function M3(o,t,i,s){const l=o.getContext(),c=i.defines;let d=i.vertexShader,h=i.fragmentShader;const p=g3(i),m=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",S=_3(i),g=S3(i),_=l3(i),b=u3(c),E=l.createProgram();let L,y,M=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(L=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(Ql).join(`
`),L.length>0&&(L+=`
`),y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(Ql).join(`
`),y.length>0&&(y+=`
`)):(L=[cS(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+S:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ql).join(`
`),y=[cS(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+S:"",i.envMap?"#define "+g:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==ss?"#define TONE_MAPPING":"",i.toneMapping!==ss?Ce.tonemapping_pars_fragment:"",i.toneMapping!==ss?r3("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Ce.colorspace_pars_fragment,a3("linearToOutputTexel",i.outputColorSpace),o3(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Ql).join(`
`)),d=bm(d),d=oS(d,i),d=lS(d,i),h=bm(h),h=oS(h,i),h=lS(h,i),d=uS(d),h=uS(h),i.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,L=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+L,y=["#define varying in",i.glslVersion===xx?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===xx?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const w=M+L+d,P=M+y+h,C=aS(l,l.VERTEX_SHADER,w),B=aS(l,l.FRAGMENT_SHADER,P);l.attachShader(E,C),l.attachShader(E,B),i.index0AttributeName!==void 0?l.bindAttribLocation(E,0,i.index0AttributeName):i.hasPositionAttribute===!0&&l.bindAttribLocation(E,0,"position"),l.linkProgram(E);function U(I){if(o.debug.checkShaderErrors){const G=l.getProgramInfoLog(E)||"",W=l.getShaderInfoLog(C)||"",st=l.getShaderInfoLog(B)||"",z=G.trim(),q=W.trim(),k=st.trim();let X=!0,rt=!0;if(l.getProgramParameter(E,l.LINK_STATUS)===!1)if(X=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,E,C,B);else{const tt=rS(l,C,"vertex"),pt=rS(l,B,"fragment");Ze("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(E,l.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+z+`
`+tt+`
`+pt)}else z!==""?Se("WebGLProgram: Program Info Log:",z):(q===""||k==="")&&(rt=!1);rt&&(I.diagnostics={runnable:X,programLog:z,vertexShader:{log:q,prefix:L},fragmentShader:{log:k,prefix:y}})}l.deleteShader(C),l.deleteShader(B),x=new uf(l,E),T=c3(l,E)}let x;this.getUniforms=function(){return x===void 0&&U(this),x};let T;this.getAttributes=function(){return T===void 0&&U(this),T};let H=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=l.getProgramParameter(E,t3)),H},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(E),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=e3++,this.cacheKey=t,this.usedTimes=1,this.program=E,this.vertexShader=C,this.fragmentShader=B,this}let y3=0;class b3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,i,s){const l=this._getShaderCacheForMaterial(t);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(s)===!1&&(l.add(s),s.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let s=i.get(t);return s===void 0&&(s=new Set,i.set(t,s)),s}_getShaderStage(t){const i=this.shaderCache;let s=i.get(t);return s===void 0&&(s=new E3(t),i.set(t,s)),s}}class E3{constructor(t){this.id=y3++,this.code=t,this.usedTimes=0}}function T3(o){return o===Tr||o===ff||o===df}function A3(o,t,i,s,l,c){const d=new BS,h=new b3,p=new Set,m=[],S=new Map,g=s.logarithmicDepthBuffer,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(x){return p.add(x),x===0?"uv":`uv${x}`}function E(x,T,H,I,G,W){const st=I.fog,z=G.geometry,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,X=t.get(x.envMap||q,k),rt=_[x.type];let tt=s.precision;x.precision!==null&&(tt=s.getMaxPrecision(x.precision),tt!==x.precision&&Se("WebGLProgram.getParameters:",x.precision,"not supported, using",tt,"instead."));const pt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,bt=pt!==void 0?pt.length:0;let Ft=0;z.morphAttributes.position!==void 0&&(Ft=1),z.morphAttributes.normal!==void 0&&(Ft=2),z.morphAttributes.color!==void 0&&(Ft=3);let re,O,at,St;if(rt){const Bt=La[rt];re=Bt.vertexShader,O=Bt.fragmentShader}else{re=x.vertexShader,O=x.fragmentShader;const Bt=h.getVertexShaderStage(x),Ve=h.getFragmentShaderStage(x);h.update(x,Bt,Ve),at=Bt.id,St=Ve.id}const Dt=o.getRenderTarget(),At=o.state.buffers.depth.getReversed(),kt=G.isInstancedMesh===!0,oe=G.isBatchedMesh===!0,Ct=!!x.map,Xt=!!x.matcap,Me=!!X,Qt=Me&&X.isPMREMTexture===!0,Ue=!!x.aoMap,Re=!!x.lightMap,be=!!x.bumpMap&&x.wireframe===!1,$t=!!x.normalMap,Qe=!!x.displacementMap,ze=!!x.emissiveMap,Ut=!!x.metalnessMap,gt=!!x.roughnessMap,ae=x.anisotropy>0,Y=x.clearcoat>0,Xe=x.diffuseRoughness>0,Le=x.dispersion>0,Ie=x.retroreflectivity>0,Pt=x.iridescence>0,qe=x.sheen>0,Zt=x.transmission>0,ce=ae&&!!x.anisotropyMap,A=Y&&!!x.clearcoatMap,R=Y&&!!x.clearcoatNormalMap,ot=Y&&!!x.clearcoatRoughnessMap,wt=Xe&&!!x.diffuseRoughnessMap,Mt=Pt&&!!x.iridescenceMap,Ot=Pt&&!!x.iridescenceThicknessMap,It=qe&&!!x.sheenColorMap,_t=qe&&!!x.sheenRoughnessMap,xt=!!x.specularMap,j=!!x.specularColorMap,F=!!x.specularIntensityMap,ut=Zt&&!!x.transmissionMap,J=Zt&&!!x.thicknessMap,ft=!!x.gradientMap,Rt=!!x.alphaMap,Tt=x.alphaTest>0,Lt=!!x.alphaHash,Vt=!!x.extensions;let Nt=ss;x.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(Nt=o.toneMapping);const Yt=Qt?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,de={shaderID:rt,shaderType:x.type,shaderName:x.name,vertexShader:re,fragmentShader:O,defines:x.defines,customVertexShaderID:at,customFragmentShaderID:St,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:tt,batching:oe,batchingColor:oe&&G._colorsTexture!==null,instancing:kt,instancingColor:kt&&G.instanceColor!==null,instancingMorph:kt&&G.morphTexture!==null,outputColorSpace:Dt===null?o.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:He.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ct,matcap:Xt,envMap:Me,envMapMode:Me&&X.mapping,envMapPMREM:Qt,envMapMaxLod:Qt?Yt.length-1:null,envMapSize:Qt?Yt[0].width:null,aoMap:Ue,lightMap:Re,bumpMap:be,normalMap:$t,displacementMap:Qe,emissiveMap:ze,normalMapObjectSpace:$t&&x.normalMapType===lE,normalMapTangentSpace:$t&&x.normalMapType===Sm,packedNormalMap:$t&&x.normalMapType===Sm&&T3(x.normalMap.format),metalnessMap:Ut,roughnessMap:gt,anisotropy:ae,anisotropyMap:ce,clearcoat:Y,clearcoatMap:A,clearcoatNormalMap:R,clearcoatRoughnessMap:ot,diffuseRoughness:Xe,diffuseRoughnessMap:wt,dispersion:Le,retroreflection:Ie,iridescence:Pt,iridescenceMap:Mt,iridescenceThicknessMap:Ot,sheen:qe,sheenColorMap:It,sheenRoughnessMap:_t,specularMap:xt,specularColorMap:j,specularIntensityMap:F,transmission:Zt,transmissionMap:ut,thicknessMap:J,gradientMap:ft,opaque:x.transparent===!1&&x.blending===Jl&&x.alphaToCoverage===!1,alphaMap:Rt,alphaTest:Tt,alphaHash:Lt,combine:x.combine,mapUv:Ct&&b(x.map.channel),aoMapUv:Ue&&b(x.aoMap.channel),lightMapUv:Re&&b(x.lightMap.channel),bumpMapUv:be&&b(x.bumpMap.channel),normalMapUv:$t&&b(x.normalMap.channel),displacementMapUv:Qe&&b(x.displacementMap.channel),emissiveMapUv:ze&&b(x.emissiveMap.channel),metalnessMapUv:Ut&&b(x.metalnessMap.channel),roughnessMapUv:gt&&b(x.roughnessMap.channel),anisotropyMapUv:ce&&b(x.anisotropyMap.channel),clearcoatMapUv:A&&b(x.clearcoatMap.channel),clearcoatNormalMapUv:R&&b(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&b(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:wt&&b(x.diffuseRoughnessMap.channel),iridescenceMapUv:Mt&&b(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ot&&b(x.iridescenceThicknessMap.channel),sheenColorMapUv:It&&b(x.sheenColorMap.channel),sheenRoughnessMapUv:_t&&b(x.sheenRoughnessMap.channel),specularMapUv:xt&&b(x.specularMap.channel),specularColorMapUv:j&&b(x.specularColorMap.channel),specularIntensityMapUv:F&&b(x.specularIntensityMap.channel),transmissionMapUv:ut&&b(x.transmissionMap.channel),thicknessMapUv:J&&b(x.thicknessMap.channel),alphaMapUv:Rt&&b(x.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&($t||ae),vertexNormals:!!z.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!z.attributes.uv&&(Ct||Rt),fog:!!st,useFog:x.fog===!0,fogExp2:!!st&&st.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||z.attributes.normal===void 0&&$t===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:At,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:Ft,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:W.filter(Bt=>Bt.texture!==null).length,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:x.dithering,shadowMapEnabled:o.shadowMap.enabled&&H.length>0,shadowMapType:o.shadowMap.type,toneMapping:Nt,decodeVideoTexture:Ct&&x.map.isVideoTexture===!0&&He.getTransfer(x.map.colorSpace)===en,decodeVideoTextureEmissive:ze&&x.emissiveMap.isVideoTexture===!0&&He.getTransfer(x.emissiveMap.colorSpace)===en,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===va,flipSided:x.side===gi,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Vt&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&x.extensions.multiDraw===!0||oe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return de.vertexUv1s=p.has(1),de.vertexUv2s=p.has(2),de.vertexUv3s=p.has(3),p.clear(),de}function L(x){const T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(const H in x.defines)T.push(H),T.push(x.defines[H]);return x.isRawShaderMaterial===!1&&(y(T,x),M(T,x),T.push(o.outputColorSpace)),T.push(x.customProgramCacheKey),T.join()}function y(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbes),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function M(x,T){d.disableAll(),T.instancing&&d.enable(0),T.instancingColor&&d.enable(1),T.instancingMorph&&d.enable(2),T.matcap&&d.enable(3),T.envMap&&d.enable(4),T.normalMapObjectSpace&&d.enable(5),T.normalMapTangentSpace&&d.enable(6),T.clearcoat&&d.enable(7),T.iridescence&&d.enable(8),T.alphaTest&&d.enable(9),T.vertexColors&&d.enable(10),T.vertexAlphas&&d.enable(11),T.vertexUv1s&&d.enable(12),T.vertexUv2s&&d.enable(13),T.vertexUv3s&&d.enable(14),T.vertexTangents&&d.enable(15),T.anisotropy&&d.enable(16),T.alphaHash&&d.enable(17),T.batching&&d.enable(18),T.dispersion&&d.enable(19),T.retroreflection&&d.enable(24),T.diffuseRoughness&&d.enable(25),T.batchingColor&&d.enable(20),T.gradientMap&&d.enable(21),T.packedNormalMap&&d.enable(22),T.vertexNormals&&d.enable(23),x.push(d.mask),d.disableAll(),T.fog&&d.enable(0),T.useFog&&d.enable(1),T.flatShading&&d.enable(2),T.logarithmicDepthBuffer&&d.enable(3),T.reversedDepthBuffer&&d.enable(4),T.skinning&&d.enable(5),T.morphTargets&&d.enable(6),T.morphNormals&&d.enable(7),T.morphColors&&d.enable(8),T.premultipliedAlpha&&d.enable(9),T.shadowMapEnabled&&d.enable(10),T.doubleSided&&d.enable(11),T.flipSided&&d.enable(12),T.useDepthPacking&&d.enable(13),T.dithering&&d.enable(14),T.transmission&&d.enable(15),T.sheen&&d.enable(16),T.opaque&&d.enable(17),T.pointsUvs&&d.enable(18),T.decodeVideoTexture&&d.enable(19),T.decodeVideoTextureEmissive&&d.enable(20),T.alphaToCoverage&&d.enable(21),T.numLightProbeGrids>0&&d.enable(22),T.hasPositionAttribute&&d.enable(23),x.push(d.mask)}function w(x){const T=_[x.type];let H;if(T){const I=La[T];H=ko.clone(I.uniforms)}else H=x.uniforms;return H}function P(x,T){let H=S.get(T);return H!==void 0?++H.usedTimes:(H=new M3(o,T,x,l),m.push(H),S.set(T,H)),H}function C(x){if(--x.usedTimes===0){const T=m.indexOf(x);m[T]=m[m.length-1],m.pop(),S.delete(x.cacheKey),x.destroy()}}function B(x){h.remove(x)}function U(){h.dispose()}return{getParameters:E,getProgramCacheKey:L,getUniforms:w,acquireProgram:P,releaseProgram:C,releaseShaderCache:B,programs:m,dispose:U}}function w3(){let o=new WeakMap;function t(d){return o.has(d)}function i(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function s(d){o.delete(d)}function l(d,h,p){o.get(d)[h]=p}function c(){o=new WeakMap}return{has:t,get:i,remove:s,update:l,dispose:c}}function R3(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.materialVariant!==t.materialVariant?o.materialVariant-t.materialVariant:o.z!==t.z?o.z-t.z:o.id-t.id}function fS(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function dS(){const o=[];let t=0;const i=[],s=[],l=[];function c(){t=0,i.length=0,s.length=0,l.length=0}function d(_){let b=0;return _.isInstancedMesh&&(b+=2),_.isSkinnedMesh&&(b+=1),b}function h(_,b,E,L,y,M){let w=o[t];return w===void 0?(w={id:_.id,object:_,geometry:b,material:E,materialVariant:d(_),groupOrder:L,renderOrder:_.renderOrder,z:y,group:M},o[t]=w):(w.id=_.id,w.object=_,w.geometry=b,w.material=E,w.materialVariant=d(_),w.groupOrder=L,w.renderOrder=_.renderOrder,w.z=y,w.group=M),t++,w}function p(_,b,E,L,y,M,w){w.reversedDepth===!0&&(y=-y);const P=h(_,b,E,L,y,M);E.transmission>0?s.push(P):E.transparent===!0?l.push(P):i.push(P)}function m(_,b,E,L,y,M){const w=h(_,b,E,L,y,M);E.transmission>0?s.unshift(w):E.transparent===!0?l.unshift(w):i.unshift(w)}function S(_,b){i.length>1&&i.sort(_||R3),s.length>1&&s.sort(b||fS),l.length>1&&l.sort(b||fS)}function g(){for(let _=t,b=o.length;_<b;_++){const E=o[_];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:p,unshift:m,finish:g,sort:S}}function C3(){let o=new WeakMap;function t(s,l){const c=o.get(s);let d;return c===void 0?(d=new dS,o.set(s,[d])):l>=c.length?(d=new dS,c.push(d)):d=c[l],d}function i(){o=new WeakMap}return{get:t,dispose:i}}function N3(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new et,color:new ve};break;case"SpotLight":i={position:new et,direction:new et,color:new ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new et,color:new ve,distance:0,decay:0};break;case"HemisphereLight":i={direction:new et,skyColor:new ve,groundColor:new ve};break;case"RectAreaLight":i={color:new ve,position:new et,halfWidth:new et,halfHeight:new et};break}return o[t.id]=i,i}}}function D3(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=i,i}}}let U3=0;function L3(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function O3(o){const t=new N3,i=D3(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new et);const l=new et,c=new on,d=new on;function h(m){let S=0,g=0,_=0;for(let W=0;W<9;W++)s.probe[W].set(0,0,0);let b=0,E=0,L=0,y=0,M=0,w=0,P=0,C=0,B=0,U=0,x=0,T=0,H=0,I=0;m.sort(L3);for(let W=0,st=m.length;W<st;W++){const z=m[W],q=z.color,k=z.intensity,X=z.distance;let rt=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===Tr?rt=z.shadow.map.texture:rt=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)S+=q.r*k,g+=q.g*k,_+=q.b*k;else if(z.isLightProbe){for(let tt=0;tt<9;tt++)s.probe[tt].addScaledVector(z.sh.coefficients[tt],k);I++}else if(z.isSunLight){const tt=t.get(z);if(tt.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const pt=z.shadow,bt=i.get(z);bt.shadowIntensity=pt.intensity,bt.shadowBias=pt.bias,bt.shadowNormalBias=pt.normalBias,bt.shadowRadius=pt.radius,bt.shadowMapSize.copy(pt.mapSize).multiply(pt.getFrameExtents()),s.sunShadow[E]=bt,s.sunShadowMap[E]=rt;const Ft=pt.getViewportCount();for(let re=0;re<Ft;re++)s.sunShadowMatrix[L+re]=pt.getMatrix(re),s.sunShadowCascade[L+re]=pt._cascadeData[re];L+=Ft,E++}s.sun[b]=tt,b++}else if(z.isDirectionalLight){const tt=t.get(z);if(tt.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const pt=z.shadow,bt=i.get(z);bt.shadowIntensity=pt.intensity,bt.shadowBias=pt.bias,bt.shadowNormalBias=pt.normalBias,bt.shadowRadius=pt.radius,bt.shadowMapSize=pt.mapSize,s.directionalShadow[y]=bt,s.directionalShadowMap[y]=rt,s.directionalShadowMatrix[y]=z.shadow.matrix,B++}s.directional[y]=tt,y++}else if(z.isSpotLight){const tt=t.get(z);tt.position.setFromMatrixPosition(z.matrixWorld),tt.color.copy(q).multiplyScalar(k),tt.distance=X,tt.coneCos=Math.cos(z.angle),tt.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),tt.decay=z.decay,s.spot[w]=tt;const pt=z.shadow;if(z.map&&(s.spotLightMap[T]=z.map,T++,pt.updateMatrices(z),z.castShadow&&H++),s.spotLightMatrix[w]=pt.matrix,z.castShadow){const bt=i.get(z);bt.shadowIntensity=pt.intensity,bt.shadowBias=pt.bias,bt.shadowNormalBias=pt.normalBias,bt.shadowRadius=pt.radius,bt.shadowMapSize=pt.mapSize,s.spotShadow[w]=bt,s.spotShadowMap[w]=rt,x++}w++}else if(z.isRectAreaLight){const tt=t.get(z);tt.color.copy(q).multiplyScalar(k),tt.halfWidth.set(z.width*.5,0,0),tt.halfHeight.set(0,z.height*.5,0),s.rectArea[P]=tt,P++}else if(z.isPointLight){const tt=t.get(z);if(tt.color.copy(z.color).multiplyScalar(z.intensity),tt.distance=z.distance,tt.decay=z.decay,z.castShadow){const pt=z.shadow,bt=i.get(z);bt.shadowIntensity=pt.intensity,bt.shadowBias=pt.bias,bt.shadowNormalBias=pt.normalBias,bt.shadowRadius=pt.radius,bt.shadowMapSize=pt.mapSize,bt.shadowCameraNear=pt.camera.near,bt.shadowCameraFar=pt.camera.far,s.pointShadow[M]=bt,s.pointShadowMap[M]=rt,s.pointShadowMatrix[M]=z.shadow.matrix,U++}s.point[M]=tt,M++}else if(z.isHemisphereLight){const tt=t.get(z);tt.skyColor.copy(z.color).multiplyScalar(k),tt.groundColor.copy(z.groundColor).multiplyScalar(k),s.hemi[C]=tt,C++}}P>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Kt.LTC_FLOAT_1,s.rectAreaLTC2=Kt.LTC_FLOAT_2):(s.rectAreaLTC1=Kt.LTC_HALF_1,s.rectAreaLTC2=Kt.LTC_HALF_2)),s.ambient[0]=S,s.ambient[1]=g,s.ambient[2]=_;const G=s.hash;(G.sunLength!==b||G.directionalLength!==y||G.pointLength!==M||G.spotLength!==w||G.rectAreaLength!==P||G.hemiLength!==C||G.numSunShadows!==E||G.numDirectionalShadows!==B||G.numPointShadows!==U||G.numSpotShadows!==x||G.numSpotMaps!==T||G.numLightProbes!==I)&&(s.sun.length=b,s.directional.length=y,s.spot.length=w,s.rectArea.length=P,s.point.length=M,s.hemi.length=C,s.sunShadow.length=E,s.sunShadowMap.length=E,s.sunShadowMatrix.length=L,s.sunShadowCascade.length=L,s.directionalShadow.length=B,s.directionalShadowMap.length=B,s.directionalShadowMatrix.length=B,s.pointShadow.length=U,s.pointShadowMap.length=U,s.pointShadowMatrix.length=U,s.spotShadow.length=x,s.spotShadowMap.length=x,s.spotLightMatrix.length=x+T-H,s.spotLightMap.length=T,s.numSpotLightShadowsWithMaps=H,s.numLightProbes=I,G.sunLength=b,G.directionalLength=y,G.pointLength=M,G.spotLength=w,G.rectAreaLength=P,G.hemiLength=C,G.numSunShadows=E,G.numDirectionalShadows=B,G.numPointShadows=U,G.numSpotShadows=x,G.numSpotMaps=T,G.numLightProbes=I,s.version=U3++)}function p(m,S){let g=0,_=0,b=0,E=0,L=0,y=0;const M=S.matrixWorldInverse;for(let w=0,P=m.length;w<P;w++){const C=m[w];if(C.isSunLight){const B=s.sun[g];B.direction.setFromMatrixPosition(C.matrixWorld),B.direction.transformDirection(M),g++}else if(C.isDirectionalLight){const B=s.directional[_];B.direction.setFromMatrixPosition(C.matrixWorld),l.setFromMatrixPosition(C.target.matrixWorld),B.direction.sub(l),B.direction.transformDirection(M),_++}else if(C.isSpotLight){const B=s.spot[E];B.position.setFromMatrixPosition(C.matrixWorld),B.position.applyMatrix4(M),B.direction.setFromMatrixPosition(C.matrixWorld),l.setFromMatrixPosition(C.target.matrixWorld),B.direction.sub(l),B.direction.transformDirection(M),E++}else if(C.isRectAreaLight){const B=s.rectArea[L];B.position.setFromMatrixPosition(C.matrixWorld),B.position.applyMatrix4(M),d.identity(),c.copy(C.matrixWorld),c.premultiply(M),d.extractRotation(c),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),B.halfWidth.applyMatrix4(d),B.halfHeight.applyMatrix4(d),L++}else if(C.isPointLight){const B=s.point[b];B.position.setFromMatrixPosition(C.matrixWorld),B.position.applyMatrix4(M),b++}else if(C.isHemisphereLight){const B=s.hemi[y];B.direction.setFromMatrixPosition(C.matrixWorld),B.direction.transformDirection(M),y++}}}return{setup:h,setupView:p,state:s}}function hS(o){const t=new O3(o),i=[],s=[],l=[];function c(g){S.camera=g,i.length=0,s.length=0,l.length=0}function d(g){g.isLightProbeGrid?l.push(g):i.push(g)}function h(g){s.push(g)}function p(){t.setup(i),l.sort((g,_)=>g.priority-_.priority||g.id-_.id)}function m(g){t.setupView(i,g)}const S={lightsArray:i,shadowsArray:s,lightProbeGridArray:l,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:c,state:S,setupLights:p,setupLightsView:m,pushLight:d,pushShadow:h}}function P3(o){let t=new WeakMap;function i(l,c=0){const d=t.get(l);let h;return d===void 0?(h=new hS(o),t.set(l,[h])):c>=d.length?(h=new hS(o),d.push(h)):h=d[c],h}function s(){t=new WeakMap}return{get:i,dispose:s}}const z3=`void main() {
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
}`,B3=[new et(1,0,0),new et(-1,0,0),new et(0,1,0),new et(0,-1,0),new et(0,0,1),new et(0,0,-1)],F3=[new et(0,-1,0),new et(0,-1,0),new et(0,0,1),new et(0,0,-1),new et(0,-1,0),new et(0,-1,0)],pS=new on,jl=new et,Lp=new et;function H3(o,t,i){let s=new au;const l=new ne,c=new ne,d=new _n,h=new KE,p=new QE,m={},S=i.maxTextureSize,g={[br]:gi,[gi]:br,[va]:va},_=new mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:z3,fragmentShader:I3}),b=_.clone();b.defines.HORIZONTAL_PASS=1;const E=new Si;E.setAttribute("position",new os(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const L=new zt(E,_),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nf;let M=this.type;this.render=function(U,x,T){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||U.length===0)return;this.type===xS&&(Se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=nf);const H=o.getRenderTarget(),I=o.getActiveCubeFace(),G=o.getActiveMipmapLevel(),W=o.state;W.setBlending(yr),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const st=M!==this.type;st&&x.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(q=>q.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,q=U.length;z<q;z++){const k=U[z],X=k.shadow;if(X===void 0){Se("WebGLShadowMap:",k,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;l.copy(X.mapSize);const rt=X.getFrameExtents();l.multiply(rt),c.copy(X.mapSize),(l.x>S||l.y>S)&&(l.x>S&&(c.x=Math.floor(S/rt.x),l.x=c.x*rt.x,X.mapSize.x=c.x),l.y>S&&(c.y=Math.floor(S/rt.y),l.y=c.y*rt.y,X.mapSize.y=c.y));const tt=o.state.buffers.depth.getReversed();if(X.camera._reversedDepth=tt,X.map===null||st===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Kl){if(k.isPointLight){Se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new _i(l.x,l.y,{format:Tr,type:vi,minFilter:Ci,magFilter:Ci,generateMipmaps:!1}),X.map.texture.name=k.name+".shadowMap",X.map.depthTexture=new Go(l.x,l.y,_a),X.map.depthTexture.name=k.name+".shadowMapDepth",X.map.depthTexture.format=Ys,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=ni,X.map.depthTexture.magFilter=ni}else k.isPointLight?(X.map=new Km(l.x),X.map.depthTexture=new YS(l.x,Pa)):(X.map=new _i(l.x,l.y),X.map.depthTexture=new Go(l.x,l.y,Pa)),X.map.depthTexture.name=k.name+".shadowMap",X.map.depthTexture.format=Ys,this.type===nf?(X.map.depthTexture.compareFunction=tt?DS:NS,X.map.depthTexture.minFilter=Ci,X.map.depthTexture.magFilter=Ci):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=ni,X.map.depthTexture.magFilter=ni);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==l.x||X.map.height!==l.y)&&X.map.setSize(l.x,l.y);const pt=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();k.isPointLight!==!0&&X.updateMatrices(k,T);const bt=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:T.layers;for(let Ft=0;Ft<pt;Ft++){const re=X.getCamera(Ft);if(k.isPointLight){const O=X.camera,at=X.matrix,St=k.distance||O.far;St!==O.far&&(O.far=St,O.updateProjectionMatrix()),jl.setFromMatrixPosition(k.matrixWorld),O.position.copy(jl),Lp.copy(O.position),Lp.add(B3[Ft]),O.up.copy(F3[Ft]),O.lookAt(Lp),O.updateMatrixWorld(),at.makeTranslation(-jl.x,-jl.y,-jl.z),pS.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),X._frustum.setFromProjectionMatrix(pS,O.coordinateSystem,O.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)o.setRenderTarget(X.map,Ft),o.clear();else{Ft===0&&(o.setRenderTarget(X.map),o.clear());const O=X.getViewport(Ft);d.set(c.x*O.x,c.y*O.y,c.x*O.z,c.y*O.w),W.viewport(d)}s=X.getFrustum(Ft),C(x,T,re,k,bt,this.type)}X.isPointLightShadow!==!0&&this.type===Kl&&w(X,T),X.needsUpdate=!1}M=this.type,y.needsUpdate=!1,o.setRenderTarget(H,I,G)};function w(U,x){const T=t.update(L);_.defines.VSM_SAMPLES!==U.blurSamples&&(_.defines.VSM_SAMPLES=U.blurSamples,b.defines.VSM_SAMPLES=U.blurSamples,_.needsUpdate=!0,b.needsUpdate=!0),U.mapPass===null?U.mapPass=new _i(l.x,l.y,{format:Tr,type:vi}):(U.mapPass.width!==U.map.width||U.mapPass.height!==U.map.height)&&U.mapPass.setSize(U.map.width,U.map.height),_.uniforms.shadow_pass.value=U.map.depthTexture,_.uniforms.resolution.value.set(U.map.width,U.map.height),_.uniforms.radius.value=U.radius,o.setRenderTarget(U.mapPass),o.clear(),o.renderBufferDirect(x,null,T,_,L,null),b.uniforms.shadow_pass.value=U.mapPass.texture,b.uniforms.resolution.value.set(U.map.width,U.map.height),b.uniforms.radius.value=U.radius,o.setRenderTarget(U.map),o.clear(),o.renderBufferDirect(x,null,T,b,L,null)}function P(U,x,T,H){let I=null;const G=T.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(G!==void 0)I=G;else if(I=T.isPointLight===!0?p:h,o.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const W=I.uuid,st=x.uuid;let z=m[W];z===void 0&&(z={},m[W]=z);let q=z[st];q===void 0&&(q=I.clone(),z[st]=q,x.addEventListener("dispose",B)),I=q}if(I.visible=x.visible,I.wireframe=x.wireframe,H===Kl?I.side=x.shadowSide!==null?x.shadowSide:x.side:I.side=x.shadowSide!==null?x.shadowSide:g[x.side],I.alphaMap=x.alphaMap,I.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,I.map=x.map,I.clipShadows=x.clipShadows,I.clippingPlanes=x.clippingPlanes,I.clipIntersection=x.clipIntersection,I.displacementMap=x.displacementMap,I.displacementScale=x.displacementScale,I.displacementBias=x.displacementBias,I.wireframeLinewidth=x.wireframeLinewidth,I.linewidth=x.linewidth,T.isPointLight===!0&&I.isMeshDistanceMaterial===!0){const W=o.properties.get(I);W.light=T}return I}function C(U,x,T,H,I,G){if(U.visible===!1)return;if(U.layers.test(I)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&G===Kl)&&(!U.frustumCulled||U.intersectsFrustum(s))){U.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,U.matrixWorld);const z=t.update(U),q=U.material;if(Array.isArray(q)){const k=z.groups;for(let X=0,rt=k.length;X<rt;X++){const tt=k[X],pt=q[tt.materialIndex];if(pt&&pt.visible){const bt=P(U,pt,H,G);U.onBeforeShadow(o,U,x,T,z,bt,tt),o.renderBufferDirect(T,null,z,bt,U,tt),U.onAfterShadow(o,U,x,T,z,bt,tt)}}}else if(q.visible){const k=P(U,q,H,G);U.onBeforeShadow(o,U,x,T,z,k,null),o.renderBufferDirect(T,null,z,k,U,null),U.onAfterShadow(o,U,x,T,z,k,null)}}const st=U.children;for(let z=0,q=st.length;z<q;z++)C(st[z],x,T,H,I,G)}function B(U){U.target.removeEventListener("dispose",B);for(const T in m){const H=m[T],I=U.target.uuid;I in H&&(H[I].dispose(),delete H[I])}}}function G3(o,t){function i(){let F=!1;const ut=new _n;let J=null;const ft=new _n(0,0,0,0);return{setMask:function(Rt){J!==Rt&&!F&&(o.colorMask(Rt,Rt,Rt,Rt),J=Rt)},setLocked:function(Rt){F=Rt},setClear:function(Rt,Tt,Lt,Vt,Nt){Nt===!0&&(Rt*=Vt,Tt*=Vt,Lt*=Vt),ut.set(Rt,Tt,Lt,Vt),ft.equals(ut)===!1&&(o.clearColor(Rt,Tt,Lt,Vt),ft.copy(ut))},reset:function(){F=!1,J=null,ft.set(-1,0,0,0)}}}function s(){let F=!1,ut=!1,J=null,ft=null,Rt=null;return{setReversed:function(Tt){if(ut!==Tt){const Lt=t.get("EXT_clip_control");Tt?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),ut=Tt;const Vt=Rt;Rt=null,this.setClear(Vt)}},getReversed:function(){return ut},setTest:function(Tt){Tt?At(o.DEPTH_TEST):kt(o.DEPTH_TEST)},setMask:function(Tt){J!==Tt&&!F&&(o.depthMask(Tt),J=Tt)},setFunc:function(Tt){if(ut&&(Tt=_E[Tt]),ft!==Tt){switch(Tt){case zp:o.depthFunc(o.NEVER);break;case Ip:o.depthFunc(o.ALWAYS);break;case Bp:o.depthFunc(o.LESS);break;case $l:o.depthFunc(o.LEQUAL);break;case Fp:o.depthFunc(o.EQUAL);break;case Hp:o.depthFunc(o.GEQUAL);break;case Gp:o.depthFunc(o.GREATER);break;case Vp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}ft=Tt}},setLocked:function(Tt){F=Tt},setClear:function(Tt){Rt!==Tt&&(Rt=Tt,ut&&(Tt=1-Tt),o.clearDepth(Tt))},reset:function(){F=!1,J=null,ft=null,Rt=null,ut=!1}}}function l(){let F=!1,ut=null,J=null,ft=null,Rt=null,Tt=null,Lt=null,Vt=null,Nt=null;return{setTest:function(Yt){F||(Yt?At(o.STENCIL_TEST):kt(o.STENCIL_TEST))},setMask:function(Yt){ut!==Yt&&!F&&(o.stencilMask(Yt),ut=Yt)},setFunc:function(Yt,de,Bt){(J!==Yt||ft!==de||Rt!==Bt)&&(o.stencilFunc(Yt,de,Bt),J=Yt,ft=de,Rt=Bt)},setOp:function(Yt,de,Bt){(Tt!==Yt||Lt!==de||Vt!==Bt)&&(o.stencilOp(Yt,de,Bt),Tt=Yt,Lt=de,Vt=Bt)},setLocked:function(Yt){F=Yt},setClear:function(Yt){Nt!==Yt&&(o.clearStencil(Yt),Nt=Yt)},reset:function(){F=!1,ut=null,J=null,ft=null,Rt=null,Tt=null,Lt=null,Vt=null,Nt=null}}}const c=new i,d=new s,h=new l;let p={};const m=new WeakMap;let S={},g={},_={},b=new WeakMap,E=[],L=null,y=!1,M=null,w=null,P=null,C=null,B=null,U=null,x=null,T=new ve(0,0,0),H=0,I=!1,G=null,W=null,st=null,z=null,q=null;const k=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,rt=0;const tt=o.getParameter(o.VERSION);tt.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(tt)[1]),X=rt>=1):tt.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),X=rt>=2);let pt=null,bt={};const Ft=o.getParameter(o.SCISSOR_BOX),re=o.getParameter(o.VIEWPORT),O=new _n().fromArray(Ft),at=new _n().fromArray(re);function St(F,ut,J,ft){const Rt=new Uint8Array(4),Tt=o.createTexture();o.bindTexture(F,Tt),o.texParameteri(F,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(F,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Lt=0;Lt<J;Lt++)F===o.TEXTURE_3D||F===o.TEXTURE_2D_ARRAY?o.texImage3D(ut,0,o.RGBA,1,1,ft,0,o.RGBA,o.UNSIGNED_BYTE,Rt):o.texImage2D(ut+Lt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Rt);return Tt}const Dt={};Dt[o.TEXTURE_2D]=St(o.TEXTURE_2D,o.TEXTURE_2D,1),Dt[o.TEXTURE_CUBE_MAP]=St(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[o.TEXTURE_2D_ARRAY]=St(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Dt[o.TEXTURE_3D]=St(o.TEXTURE_3D,o.TEXTURE_3D,1,1),c.setClear(0,0,0,1),d.setClear(1),h.setClear(0),At(o.DEPTH_TEST),d.setFunc($l),be(!1),$t(gx),At(o.CULL_FACE),Ue(yr);function At(F){S[F]!==!0&&(o.enable(F),S[F]=!0)}function kt(F){S[F]!==!1&&(o.disable(F),S[F]=!1)}function oe(F,ut){return _[F]!==ut?(o.bindFramebuffer(F,ut),_[F]=ut,F===o.DRAW_FRAMEBUFFER&&(_[o.FRAMEBUFFER]=ut),F===o.FRAMEBUFFER&&(_[o.DRAW_FRAMEBUFFER]=ut),!0):!1}function Ct(F,ut){let J=E,ft=!1;if(F){J=b.get(ut),J===void 0&&(J=[],b.set(ut,J));const Rt=F.textures;if(J.length!==Rt.length||J[0]!==o.COLOR_ATTACHMENT0){for(let Tt=0,Lt=Rt.length;Tt<Lt;Tt++)J[Tt]=o.COLOR_ATTACHMENT0+Tt;J.length=Rt.length,ft=!0}}else J[0]!==o.BACK&&(J[0]=o.BACK,ft=!0);ft&&o.drawBuffers(J)}function Xt(F){return L!==F?(o.useProgram(F),L=F,!0):!1}const Me={[zo]:o.FUNC_ADD,[Gb]:o.FUNC_SUBTRACT,[Vb]:o.FUNC_REVERSE_SUBTRACT};Me[kb]=o.MIN,Me[Xb]=o.MAX;const Qt={[Wb]:o.ZERO,[Yb]:o.ONE,[qb]:o.SRC_COLOR,[SS]:o.SRC_ALPHA,[$b]:o.SRC_ALPHA_SATURATE,[Qb]:o.DST_COLOR,[jb]:o.DST_ALPHA,[Zb]:o.ONE_MINUS_SRC_COLOR,[MS]:o.ONE_MINUS_SRC_ALPHA,[Jb]:o.ONE_MINUS_DST_COLOR,[Kb]:o.ONE_MINUS_DST_ALPHA,[tE]:o.CONSTANT_COLOR,[eE]:o.ONE_MINUS_CONSTANT_COLOR,[nE]:o.CONSTANT_ALPHA,[iE]:o.ONE_MINUS_CONSTANT_ALPHA};function Ue(F,ut,J,ft,Rt,Tt,Lt,Vt,Nt,Yt){if(F===yr){y===!0&&(kt(o.BLEND),y=!1);return}if(y===!1&&(At(o.BLEND),y=!0),F!==Hb){if(F!==M||Yt!==I){if((w!==zo||B!==zo)&&(o.blendEquation(o.FUNC_ADD),w=zo,B=zo),Yt)switch(F){case Jl:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Er:o.blendFunc(o.ONE,o.ONE);break;case vx:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case _x:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:Ze("WebGLState: Invalid blending: ",F);break}else switch(F){case Jl:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Er:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case vx:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _x:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",F);break}P=null,C=null,U=null,x=null,T.set(0,0,0),H=0,M=F,I=Yt}return}Rt=Rt||ut,Tt=Tt||J,Lt=Lt||ft,(ut!==w||Rt!==B)&&(o.blendEquationSeparate(Me[ut],Me[Rt]),w=ut,B=Rt),(J!==P||ft!==C||Tt!==U||Lt!==x)&&(o.blendFuncSeparate(Qt[J],Qt[ft],Qt[Tt],Qt[Lt]),P=J,C=ft,U=Tt,x=Lt),(Vt.equals(T)===!1||Nt!==H)&&(o.blendColor(Vt.r,Vt.g,Vt.b,Nt),T.copy(Vt),H=Nt),M=F,I=!1}function Re(F,ut){F.side===va?kt(o.CULL_FACE):At(o.CULL_FACE);let J=F.side===gi;ut&&(J=!J),be(J),F.blending===Jl&&F.transparent===!1?Ue(yr):Ue(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),d.setFunc(F.depthFunc),d.setTest(F.depthTest),d.setMask(F.depthWrite),c.setMask(F.colorWrite);const ft=F.stencilWrite;h.setTest(ft),ft&&(h.setMask(F.stencilWriteMask),h.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),h.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ze(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?At(o.SAMPLE_ALPHA_TO_COVERAGE):kt(o.SAMPLE_ALPHA_TO_COVERAGE)}function be(F){G!==F&&(F?o.frontFace(o.CW):o.frontFace(o.CCW),G=F)}function $t(F){F!==Bb?(At(o.CULL_FACE),F!==W&&(F===gx?o.cullFace(o.BACK):F===Fb?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):kt(o.CULL_FACE),W=F}function Qe(F){F!==st&&(X&&o.lineWidth(F),st=F)}function ze(F,ut,J){F?(At(o.POLYGON_OFFSET_FILL),(z!==ut||q!==J)&&(z=ut,q=J,d.getReversed()&&(ut=-ut,J=-J),o.polygonOffset(ut,J))):kt(o.POLYGON_OFFSET_FILL)}function Ut(F){F?At(o.SCISSOR_TEST):kt(o.SCISSOR_TEST)}function gt(F){F===void 0&&(F=o.TEXTURE0+k-1),pt!==F&&(o.activeTexture(F),pt=F)}function ae(F,ut,J){J===void 0&&(pt===null?J=o.TEXTURE0+k-1:J=pt);let ft=bt[J];ft===void 0&&(ft={type:void 0,texture:void 0},bt[J]=ft),(ft.type!==F||ft.texture!==ut)&&(pt!==J&&(o.activeTexture(J),pt=J),o.bindTexture(F,ut||Dt[F]),ft.type=F,ft.texture=ut)}function Y(){const F=bt[pt];F!==void 0&&F.type!==void 0&&(o.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Xe(){try{o.compressedTexImage2D(...arguments)}catch(F){Ze("WebGLState:",F)}}function Le(){try{o.compressedTexImage3D(...arguments)}catch(F){Ze("WebGLState:",F)}}function Ie(){try{o.texSubImage2D(...arguments)}catch(F){Ze("WebGLState:",F)}}function Pt(){try{o.texSubImage3D(...arguments)}catch(F){Ze("WebGLState:",F)}}function qe(){try{o.compressedTexSubImage2D(...arguments)}catch(F){Ze("WebGLState:",F)}}function Zt(){try{o.compressedTexSubImage3D(...arguments)}catch(F){Ze("WebGLState:",F)}}function ce(){try{o.texStorage2D(...arguments)}catch(F){Ze("WebGLState:",F)}}function A(){try{o.texStorage3D(...arguments)}catch(F){Ze("WebGLState:",F)}}function R(){try{o.texImage2D(...arguments)}catch(F){Ze("WebGLState:",F)}}function ot(){try{o.texImage3D(...arguments)}catch(F){Ze("WebGLState:",F)}}function wt(F){return g[F]!==void 0?g[F]:o.getParameter(F)}function Mt(F,ut){g[F]!==ut&&(o.pixelStorei(F,ut),g[F]=ut)}function Ot(F){O.equals(F)===!1&&(o.scissor(F.x,F.y,F.z,F.w),O.copy(F))}function It(F){at.equals(F)===!1&&(o.viewport(F.x,F.y,F.z,F.w),at.copy(F))}function _t(F,ut){let J=m.get(ut);J===void 0&&(J=new WeakMap,m.set(ut,J));let ft=J.get(F);ft===void 0&&(ft=o.getUniformBlockIndex(ut,F.name),o.uniformBlockBinding(ut,ft,ft),J.set(F,ft))}function xt(F,ut,J){const Rt=m.get(ut).get(F);p[Rt]!==J&&(o.bindBufferBase(o.UNIFORM_BUFFER,Rt,J),p[Rt]=J)}function j(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),S={},g={},pt=null,bt={},_={},p={},b=new WeakMap,E=[],L=null,y=!1,M=null,w=null,P=null,C=null,B=null,U=null,x=null,T=new ve(0,0,0),H=0,I=!1,G=null,W=null,st=null,z=null,q=null,O.set(0,0,o.canvas.width,o.canvas.height),at.set(0,0,o.canvas.width,o.canvas.height),c.reset(),d.reset(),h.reset()}return{buffers:{color:c,depth:d,stencil:h},enable:At,disable:kt,bindFramebuffer:oe,drawBuffers:Ct,useProgram:Xt,setBlending:Ue,setMaterial:Re,setFlipSided:be,setCullFace:$t,setLineWidth:Qe,setPolygonOffset:ze,setScissorTest:Ut,activeTexture:gt,bindTexture:ae,unbindTexture:Y,compressedTexImage2D:Xe,compressedTexImage3D:Le,texImage2D:R,texImage3D:ot,pixelStorei:Mt,getParameter:wt,updateUBOMapping:_t,uniformBlockBinding:xt,texStorage2D:ce,texStorage3D:A,texSubImage2D:Ie,texSubImage3D:Pt,compressedTexSubImage2D:qe,compressedTexSubImage3D:Zt,scissor:Ot,viewport:It,reset:j}}function V3(o,t,i,s,l,c,d){const h=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new ne,S=new WeakMap,g=new Set;let _;const b=new WeakMap,E=new Set,L=new FinalizationRegistry(A=>E.delete(A));let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(A,R){return y?new OffscreenCanvas(A,R):mf("canvas")}function w(A,R,ot){let wt=1;const Mt=ce(A);if((Mt.width>ot||Mt.height>ot)&&(wt=ot/Math.max(Mt.width,Mt.height)),wt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const Ot=Math.floor(wt*Mt.width),It=Math.floor(wt*Mt.height);_===void 0&&(_=M(Ot,It));const _t=R?M(Ot,It):_;return _t.width=Ot,_t.height=It,_t.getContext("2d").drawImage(A,0,0,Ot,It),Se("WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+Ot+"x"+It+")."),_t}else return"data"in A&&Se("WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),A;return A}function P(A){return A.generateMipmaps}function C(A){o.generateMipmap(A)}function B(A){return A.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?o.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function U(A,R,ot,wt,Mt,Ot=!1){if(A!==null){if(o[A]!==void 0)return o[A];Se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let It;wt&&(It=t.get("EXT_texture_norm16"),It||Se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let _t=R;if(R===o.RED&&(ot===o.FLOAT&&(_t=o.R32F),ot===o.HALF_FLOAT&&(_t=o.R16F),ot===o.UNSIGNED_BYTE&&(_t=o.R8),ot===o.UNSIGNED_SHORT&&It&&(_t=It.R16_EXT),ot===o.SHORT&&It&&(_t=It.R16_SNORM_EXT)),R===o.RED_INTEGER&&(ot===o.UNSIGNED_BYTE&&(_t=o.R8UI),ot===o.UNSIGNED_SHORT&&(_t=o.R16UI),ot===o.UNSIGNED_INT&&(_t=o.R32UI),ot===o.BYTE&&(_t=o.R8I),ot===o.SHORT&&(_t=o.R16I),ot===o.INT&&(_t=o.R32I)),R===o.RG&&(ot===o.FLOAT&&(_t=o.RG32F),ot===o.HALF_FLOAT&&(_t=o.RG16F),ot===o.UNSIGNED_BYTE&&(_t=o.RG8),ot===o.UNSIGNED_SHORT&&It&&(_t=It.RG16_EXT),ot===o.SHORT&&It&&(_t=It.RG16_SNORM_EXT)),R===o.RG_INTEGER&&(ot===o.UNSIGNED_BYTE&&(_t=o.RG8UI),ot===o.UNSIGNED_SHORT&&(_t=o.RG16UI),ot===o.UNSIGNED_INT&&(_t=o.RG32UI),ot===o.BYTE&&(_t=o.RG8I),ot===o.SHORT&&(_t=o.RG16I),ot===o.INT&&(_t=o.RG32I)),R===o.RGB_INTEGER&&(ot===o.UNSIGNED_BYTE&&(_t=o.RGB8UI),ot===o.UNSIGNED_SHORT&&(_t=o.RGB16UI),ot===o.UNSIGNED_INT&&(_t=o.RGB32UI),ot===o.BYTE&&(_t=o.RGB8I),ot===o.SHORT&&(_t=o.RGB16I),ot===o.INT&&(_t=o.RGB32I)),R===o.RGBA_INTEGER&&(ot===o.UNSIGNED_BYTE&&(_t=o.RGBA8UI),ot===o.UNSIGNED_SHORT&&(_t=o.RGBA16UI),ot===o.UNSIGNED_INT&&(_t=o.RGBA32UI),ot===o.BYTE&&(_t=o.RGBA8I),ot===o.SHORT&&(_t=o.RGBA16I),ot===o.INT&&(_t=o.RGBA32I)),R===o.RGB&&(ot===o.UNSIGNED_SHORT&&It&&(_t=It.RGB16_EXT),ot===o.SHORT&&It&&(_t=It.RGB16_SNORM_EXT),ot===o.UNSIGNED_INT_5_9_9_9_REV&&(_t=o.RGB9_E5),ot===o.UNSIGNED_INT_10F_11F_11F_REV&&(_t=o.R11F_G11F_B10F)),R===o.RGBA){const xt=Ot?pf:He.getTransfer(Mt);ot===o.FLOAT&&(_t=o.RGBA32F),ot===o.HALF_FLOAT&&(_t=o.RGBA16F),ot===o.UNSIGNED_BYTE&&(_t=xt===en?o.SRGB8_ALPHA8:o.RGBA8),ot===o.UNSIGNED_SHORT&&It&&(_t=It.RGBA16_EXT),ot===o.SHORT&&It&&(_t=It.RGBA16_SNORM_EXT),ot===o.UNSIGNED_SHORT_4_4_4_4&&(_t=o.RGBA4),ot===o.UNSIGNED_SHORT_5_5_5_1&&(_t=o.RGB5_A1)}return(_t===o.R16F||_t===o.R32F||_t===o.RG16F||_t===o.RG32F||_t===o.RGBA16F||_t===o.RGBA32F)&&t.get("EXT_color_buffer_float"),_t}function x(A,R){let ot;return A?R===null||R===Pa||R===Ho?ot=o.DEPTH24_STENCIL8:R===_a?ot=o.DEPTH32F_STENCIL8:R===nu&&(ot=o.DEPTH24_STENCIL8,Se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Pa||R===Ho?ot=o.DEPTH_COMPONENT24:R===_a?ot=o.DEPTH_COMPONENT32F:R===nu&&(ot=o.DEPTH_COMPONENT16),ot}function T(A,R){return P(A)===!0||A.isFramebufferTexture&&A.minFilter!==ni&&A.minFilter!==Ci?Math.log2(Math.max(R.width,R.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?R.mipmaps.length:1}function H(A){const R=new WeakRef(A);s.get(A).__ref=R,E.add(R),L.register(A,R,R)}function I(A){const R=s.get(A).__ref;R!==void 0&&(E.delete(R),L.unregister(R))}function G(A){st(A.target)}function W(A){z(A.target)}function st(A){A.removeEventListener("dispose",G),I(A),k(A),A.isVideoTexture&&S.delete(A),A.isHTMLTexture&&g.delete(A)}function z(A){A.removeEventListener("dispose",W),I(A),rt(A)}function q(){for(const A of E){const R=A.deref();R!==void 0&&(R.isRenderTarget===!0?z(R):st(R))}E.clear(),g.clear()}function k(A){const R=s.get(A);if(R.__webglInit===void 0)return;const ot=A.source,wt=b.get(ot);if(wt){const Mt=wt[R.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&X(A),Object.keys(wt).length===0&&b.delete(ot)}s.remove(A)}function X(A){const R=s.get(A);o.deleteTexture(R.__webglTexture);const ot=A.source,wt=b.get(ot);delete wt[R.__cacheKey],d.memory.textures--}function rt(A){const R=s.get(A);R.__depthDisposeCallback&&R.__depthDisposeCallback();const ot=A.depthTexture;if(ot&&ot.renderTarget===A&&st(ot),A.isWebGLCubeRenderTarget)for(let Mt=0;Mt<6;Mt++){if(Array.isArray(R.__webglFramebuffer[Mt]))for(let Ot=0;Ot<R.__webglFramebuffer[Mt].length;Ot++)o.deleteFramebuffer(R.__webglFramebuffer[Mt][Ot]);else o.deleteFramebuffer(R.__webglFramebuffer[Mt]);R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer[Mt])}else{if(Array.isArray(R.__webglFramebuffer))for(let Mt=0;Mt<R.__webglFramebuffer.length;Mt++)o.deleteFramebuffer(R.__webglFramebuffer[Mt]);else o.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&o.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let Mt=0;Mt<R.__webglColorRenderbuffer.length;Mt++)R.__webglColorRenderbuffer[Mt]&&o.deleteRenderbuffer(R.__webglColorRenderbuffer[Mt]);R.__webglDepthRenderbuffer&&o.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const wt=A.textures;for(let Mt=0,Ot=wt.length;Mt<Ot;Mt++){const It=s.get(wt[Mt]);It.__webglTexture&&(o.deleteTexture(It.__webglTexture),d.memory.textures--),s.remove(wt[Mt])}s.remove(A)}let tt=0;function pt(){tt=0}function bt(){return tt}function Ft(A){tt=A}function re(){const A=tt;return A>=l.maxTextures&&Se("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+l.maxTextures),tt+=1,A}function O(A){const R=[];return R.push(A.wrapS),R.push(A.wrapT),R.push(A.wrapR||0),R.push(A.magFilter),R.push(A.minFilter),R.push(A.anisotropy),R.push(A.internalFormat),R.push(A.format),R.push(A.type),R.push(A.generateMipmaps),R.push(A.mipmapsAutoUpdate),R.push(A.premultiplyAlpha),R.push(A.flipY),R.push(A.unpackAlignment),R.push(A.colorSpace),R.join()}function at(A,R){const ot=s.get(A);if(A.isVideoTexture&&qe(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&ot.__version!==A.version){const wt=A.image;if(wt===null)Se("WebGLRenderer: Texture marked for update but no image data found.");else if(wt.complete===!1)Se("WebGLRenderer: Texture marked for update but image is incomplete");else{Re(ot,A,R);return}}else A.isExternalTexture&&(ot.__webglTexture=A.sourceTexture?A.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,ot.__webglTexture,o.TEXTURE0+R)}function St(A,R){const ot=s.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&ot.__version!==A.version){Re(ot,A,R);return}else A.isExternalTexture&&(ot.__webglTexture=A.sourceTexture?A.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,ot.__webglTexture,o.TEXTURE0+R)}function Dt(A,R){const ot=s.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&ot.__version!==A.version){Re(ot,A,R);return}i.bindTexture(o.TEXTURE_3D,ot.__webglTexture,o.TEXTURE0+R)}function At(A,R){const ot=s.get(A);if(A.version>0&&ot.__version!==A.version){be(ot,A,R);return}i.bindTexture(o.TEXTURE_CUBE_MAP,ot.__webglTexture,o.TEXTURE0+R)}const kt={[eu]:o.REPEAT,[pi]:o.CLAMP_TO_EDGE,[kp]:o.MIRRORED_REPEAT},oe={[ni]:o.NEAREST,[rE]:o.NEAREST_MIPMAP_NEAREST,[Rc]:o.NEAREST_MIPMAP_LINEAR,[Ci]:o.LINEAR,[rp]:o.LINEAR_MIPMAP_NEAREST,[Vs]:o.LINEAR_MIPMAP_LINEAR},Ct={[cE]:o.NEVER,[US]:o.ALWAYS,[fE]:o.LESS,[NS]:o.LEQUAL,[dE]:o.EQUAL,[DS]:o.GEQUAL,[hE]:o.GREATER,[pE]:o.NOTEQUAL};function Xt(A,R){if(R.type===_a&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===Ci||R.magFilter===rp||R.magFilter===Rc||R.magFilter===Vs||R.minFilter===Ci||R.minFilter===rp||R.minFilter===Rc||R.minFilter===Vs)&&Se("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(A,o.TEXTURE_WRAP_S,kt[R.wrapS]),o.texParameteri(A,o.TEXTURE_WRAP_T,kt[R.wrapT]),(A===o.TEXTURE_3D||A===o.TEXTURE_2D_ARRAY)&&o.texParameteri(A,o.TEXTURE_WRAP_R,kt[R.wrapR]),o.texParameteri(A,o.TEXTURE_MAG_FILTER,oe[R.magFilter]),o.texParameteri(A,o.TEXTURE_MIN_FILTER,oe[R.minFilter]),R.compareFunction&&(o.texParameteri(A,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(A,o.TEXTURE_COMPARE_FUNC,Ct[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===ni||R.minFilter!==Rc&&R.minFilter!==Vs||R.type===_a&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||s.get(R).__currentAnisotropy){const ot=t.get("EXT_texture_filter_anisotropic");o.texParameterf(A,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,l.getMaxAnisotropy())),s.get(R).__currentAnisotropy=R.anisotropy}}}function Me(A,R){let ot=!1;A.__webglInit===void 0&&(A.__webglInit=!0,R.addEventListener("dispose",G),H(R));const wt=R.source;let Mt=b.get(wt);Mt===void 0&&(Mt={},b.set(wt,Mt));const Ot=O(R);if(Ot!==A.__cacheKey){Mt[Ot]===void 0&&(Mt[Ot]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,ot=!0),Mt[Ot].usedTimes++;const It=Mt[A.__cacheKey];It!==void 0&&(Mt[A.__cacheKey].usedTimes--,It.usedTimes===0&&X(R)),A.__cacheKey=Ot,A.__webglTexture=Mt[Ot].texture}return ot}function Qt(A,R,ot){return Math.floor(Math.floor(A/ot)/R)}function Ue(A,R,ot,wt){const Ot=A.updateRanges;if(Ot.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,R.width,R.height,ot,wt,R.data);else{Ot.sort((F,ut)=>F.start-ut.start);let It=0;for(let F=1;F<Ot.length;F++){const ut=Ot[It],J=Ot[F],ft=ut.start+ut.count,Rt=Qt(J.start,R.width,4),Tt=Qt(ut.start,R.width,4);J.start<=ft+1&&Rt===Tt&&Qt(J.start+J.count-1,R.width,4)===Rt?ut.count=Math.max(ut.count,J.start+J.count-ut.start):(++It,Ot[It]=J)}Ot.length=It+1;const _t=i.getParameter(o.UNPACK_ROW_LENGTH),xt=i.getParameter(o.UNPACK_SKIP_PIXELS),j=i.getParameter(o.UNPACK_SKIP_ROWS);i.pixelStorei(o.UNPACK_ROW_LENGTH,R.width);for(let F=0,ut=Ot.length;F<ut;F++){const J=Ot[F],ft=Math.floor(J.start/4),Rt=Math.ceil(J.count/4),Tt=ft%R.width,Lt=Math.floor(ft/R.width),Vt=Rt,Nt=1;i.pixelStorei(o.UNPACK_SKIP_PIXELS,Tt),i.pixelStorei(o.UNPACK_SKIP_ROWS,Lt),i.texSubImage2D(o.TEXTURE_2D,0,Tt,Lt,Vt,Nt,ot,wt,R.data)}A.clearUpdateRanges(),i.pixelStorei(o.UNPACK_ROW_LENGTH,_t),i.pixelStorei(o.UNPACK_SKIP_PIXELS,xt),i.pixelStorei(o.UNPACK_SKIP_ROWS,j)}}function Re(A,R,ot){let wt=o.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(wt=o.TEXTURE_2D_ARRAY),R.isData3DTexture&&(wt=o.TEXTURE_3D);const Mt=Me(A,R),Ot=R.source;i.bindTexture(wt,A.__webglTexture,o.TEXTURE0+ot);const It=s.get(Ot);if(Ot.version!==It.__version||Mt===!0){if(i.activeTexture(o.TEXTURE0+ot),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){const Nt=He.getPrimaries(He.workingColorSpace),Yt=R.colorSpace===Gs?null:He.getPrimaries(R.colorSpace),de=R.colorSpace===Gs||Nt===Yt?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,de)}i.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment);let xt=w(R.image,!1,l.maxTextureSize);xt=Zt(R,xt);const j=c.convert(R.format,R.colorSpace),F=c.convert(R.type);let ut=U(R.internalFormat,j,F,R.normalized,R.colorSpace,R.isVideoTexture);Xt(wt,R);let J;const ft=R.mipmaps,Rt=R.isVideoTexture!==!0,Tt=It.__version===void 0||Mt===!0,Lt=Ot.dataReady,Vt=T(R,xt);if(R.isDepthTexture)ut=x(R.format===ks,R.type),Tt&&(Rt?i.texStorage2D(o.TEXTURE_2D,1,ut,xt.width,xt.height):i.texImage2D(o.TEXTURE_2D,0,ut,xt.width,xt.height,0,j,F,null));else if(R.isDataTexture)if(ft.length>0){Rt&&Tt&&i.texStorage2D(o.TEXTURE_2D,Vt,ut,ft[0].width,ft[0].height);for(let Nt=0,Yt=ft.length;Nt<Yt;Nt++)J=ft[Nt],Rt?Lt&&i.texSubImage2D(o.TEXTURE_2D,Nt,0,0,J.width,J.height,j,F,J.data):i.texImage2D(o.TEXTURE_2D,Nt,ut,J.width,J.height,0,j,F,J.data);R.generateMipmaps=!1}else Rt?(Tt&&i.texStorage2D(o.TEXTURE_2D,Vt,ut,xt.width,xt.height),Lt&&Ue(R,xt,j,F)):i.texImage2D(o.TEXTURE_2D,0,ut,xt.width,xt.height,0,j,F,xt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Rt&&Tt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Vt,ut,ft[0].width,ft[0].height,xt.depth);for(let Nt=0,Yt=ft.length;Nt<Yt;Nt++)if(J=ft[Nt],R.format!==Oa)if(j!==null)if(Rt){if(Lt)if(R.layerUpdates.size>0){const de=qx(J.width,J.height,R.format,R.type);for(const Bt of R.layerUpdates){const Ve=J.data.subarray(Bt*de/J.data.BYTES_PER_ELEMENT,(Bt+1)*de/J.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Nt,0,0,Bt,J.width,J.height,1,j,Ve)}}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Nt,0,0,0,J.width,J.height,xt.depth,j,J.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Nt,ut,J.width,J.height,xt.depth,0,J.data,0,0);else Se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Rt?Lt&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Nt,0,0,0,J.width,J.height,xt.depth,j,F,J.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Nt,ut,J.width,J.height,xt.depth,0,j,F,J.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Rt&&Tt&&i.texStorage2D(o.TEXTURE_2D,Vt,ut,ft[0].width,ft[0].height);for(let Nt=0,Yt=ft.length;Nt<Yt;Nt++)J=ft[Nt],R.format!==Oa?j!==null?Rt?Lt&&i.compressedTexSubImage2D(o.TEXTURE_2D,Nt,0,0,J.width,J.height,j,J.data):i.compressedTexImage2D(o.TEXTURE_2D,Nt,ut,J.width,J.height,0,J.data):Se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Rt?Lt&&i.texSubImage2D(o.TEXTURE_2D,Nt,0,0,J.width,J.height,j,F,J.data):i.texImage2D(o.TEXTURE_2D,Nt,ut,J.width,J.height,0,j,F,J.data)}else if(R.isDataArrayTexture)if(Rt){if(Tt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Vt,ut,xt.width,xt.height,xt.depth),Lt)if(R.layerUpdates.size>0){const Nt=qx(xt.width,xt.height,R.format,R.type);for(const Yt of R.layerUpdates){const de=xt.data.subarray(Yt*Nt/xt.data.BYTES_PER_ELEMENT,(Yt+1)*Nt/xt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Yt,xt.width,xt.height,1,j,F,de)}R.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,j,F,xt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,ut,xt.width,xt.height,xt.depth,0,j,F,xt.data);else if(R.isData3DTexture)Rt?(Tt&&i.texStorage3D(o.TEXTURE_3D,Vt,ut,xt.width,xt.height,xt.depth),Lt&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,j,F,xt.data)):i.texImage3D(o.TEXTURE_3D,0,ut,xt.width,xt.height,xt.depth,0,j,F,xt.data);else if(R.isFramebufferTexture){if(Tt)if(Rt)i.texStorage2D(o.TEXTURE_2D,Vt,ut,xt.width,xt.height);else{let Nt=xt.width,Yt=xt.height;for(let de=0;de<Vt;de++)i.texImage2D(o.TEXTURE_2D,de,ut,Nt,Yt,0,j,F,null),Nt>>=1,Yt>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in o){const Nt=o.canvas;if(Nt.hasAttribute("layoutsubtree")||Nt.setAttribute("layoutsubtree","true"),xt.parentNode!==Nt){Nt.appendChild(xt),g.add(R),Nt.onpaint=Yt=>{const de=Yt.changedElements;for(const Bt of g)de.includes(Bt.image)&&(Bt.needsUpdate=!0)},Nt.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,xt);else{const de=o.RGBA,Bt=o.RGBA,Ve=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,0,de,Bt,Ve,xt)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(ft.length>0){if(Rt&&Tt){const Nt=ce(ft[0]);i.texStorage2D(o.TEXTURE_2D,Vt,ut,Nt.width,Nt.height)}for(let Nt=0,Yt=ft.length;Nt<Yt;Nt++)J=ft[Nt],Rt?Lt&&i.texSubImage2D(o.TEXTURE_2D,Nt,0,0,j,F,J):i.texImage2D(o.TEXTURE_2D,Nt,ut,j,F,J);R.generateMipmaps=!1}else if(Rt){if(Tt){const Nt=ce(xt);i.texStorage2D(o.TEXTURE_2D,Vt,ut,Nt.width,Nt.height)}Lt&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,j,F,xt)}else i.texImage2D(o.TEXTURE_2D,0,ut,j,F,xt);P(R)&&R.mipmapsAutoUpdate===!0&&C(wt),It.__version=Ot.version,R.onUpdate&&R.onUpdate(R)}A.__version=R.version}function be(A,R,ot){if(R.image.length!==6)return;const wt=Me(A,R),Mt=R.source;i.bindTexture(o.TEXTURE_CUBE_MAP,A.__webglTexture,o.TEXTURE0+ot);const Ot=s.get(Mt);if(Mt.version!==Ot.__version||wt===!0){i.activeTexture(o.TEXTURE0+ot);const It=He.getPrimaries(He.workingColorSpace),_t=R.colorSpace===Gs?null:He.getPrimaries(R.colorSpace),xt=R.colorSpace===Gs||It===_t?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);const j=R.isCompressedTexture||R.image[0].isCompressedTexture,F=R.image[0]&&R.image[0].isDataTexture,ut=[];for(let Bt=0;Bt<6;Bt++)!j&&!F?ut[Bt]=w(R.image[Bt],!0,l.maxCubemapSize):ut[Bt]=F?R.image[Bt].image:R.image[Bt],ut[Bt]=Zt(R,ut[Bt]);const J=ut[0],ft=c.convert(R.format,R.colorSpace),Rt=c.convert(R.type);let Tt=U(R.internalFormat,ft,Rt,R.normalized,R.colorSpace);const Lt=R.isVideoTexture!==!0,Vt=Ot.__version===void 0||wt===!0,Nt=Mt.dataReady;let Yt=T(R,J);Xt(o.TEXTURE_CUBE_MAP,R);let de;if(R.isDepthTexture){if(Tt=x(R.format===ks,R.type),Vt)if(Lt)i.texStorage2D(o.TEXTURE_CUBE_MAP,1,Tt,J.width,J.height);else for(let Bt=0;Bt<6;Bt++)i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Tt,J.width,J.height,0,ft,Rt,null)}else if(j){Lt&&Vt&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Yt,Tt,J.width,J.height);for(let Bt=0;Bt<6;Bt++){de=ut[Bt].mipmaps;for(let Ve=0;Ve<de.length;Ve++){const cn=de[Ve];R.format!==Oa?ft!==null?Lt?Nt&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ve,0,0,cn.width,cn.height,ft,cn.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ve,Tt,cn.width,cn.height,0,cn.data):Se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?Nt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ve,0,0,cn.width,cn.height,ft,Rt,cn.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ve,Tt,cn.width,cn.height,0,ft,Rt,cn.data)}}}else{if(de=R.mipmaps,Lt&&Vt){de.length>0&&Yt++;const Bt=ce(ut[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Yt,Tt,Bt.width,Bt.height)}for(let Bt=0;Bt<6;Bt++)if(F){Lt?Nt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,ut[Bt].width,ut[Bt].height,ft,Rt,ut[Bt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Tt,ut[Bt].width,ut[Bt].height,0,ft,Rt,ut[Bt].data);for(let Ve=0;Ve<de.length;Ve++){const Je=de[Ve].image[Bt].image;Lt?Nt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ve+1,0,0,Je.width,Je.height,ft,Rt,Je.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ve+1,Tt,Je.width,Je.height,0,ft,Rt,Je.data)}}else{Lt?Nt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,ft,Rt,ut[Bt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Tt,ft,Rt,ut[Bt]);for(let Ve=0;Ve<de.length;Ve++){const cn=de[Ve];Lt?Nt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ve+1,0,0,ft,Rt,cn.image[Bt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ve+1,Tt,ft,Rt,cn.image[Bt])}}}P(R)&&R.mipmapsAutoUpdate===!0&&C(o.TEXTURE_CUBE_MAP),Ot.__version=Mt.version,R.onUpdate&&R.onUpdate(R)}A.__version=R.version}function $t(A,R,ot,wt,Mt,Ot){const It=c.convert(ot.format,ot.colorSpace),_t=c.convert(ot.type),xt=U(ot.internalFormat,It,_t,ot.normalized,ot.colorSpace),j=s.get(R),F=s.get(ot);if(F.__renderTarget=R,!j.__hasExternalTextures){const ut=Math.max(1,R.width>>Ot),J=Math.max(1,R.height>>Ot);Mt===o.TEXTURE_3D||Mt===o.TEXTURE_2D_ARRAY?i.texImage3D(Mt,Ot,xt,ut,J,R.depth,0,It,_t,null):i.texImage2D(Mt,Ot,xt,ut,J,0,It,_t,null)}i.bindFramebuffer(o.FRAMEBUFFER,A),Pt(R)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,wt,Mt,F.__webglTexture,0,Ie(R)):(Mt===o.TEXTURE_2D||Mt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,wt,Mt,F.__webglTexture,Ot),i.bindFramebuffer(o.FRAMEBUFFER,null)}function Qe(A,R,ot){if(o.bindRenderbuffer(o.RENDERBUFFER,A),R.depthBuffer){const wt=R.depthTexture,Mt=wt&&wt.isDepthTexture?wt.type:null,Ot=x(R.stencilBuffer,Mt),It=R.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;Pt(R)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ie(R),Ot,R.width,R.height):ot?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ie(R),Ot,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,Ot,R.width,R.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,It,o.RENDERBUFFER,A)}else{const wt=R.textures;for(let Mt=0;Mt<wt.length;Mt++){const Ot=wt[Mt],It=c.convert(Ot.format,Ot.colorSpace),_t=c.convert(Ot.type),xt=U(Ot.internalFormat,It,_t,Ot.normalized,Ot.colorSpace);Pt(R)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ie(R),xt,R.width,R.height):ot?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ie(R),xt,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,xt,R.width,R.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function ze(A,R,ot){const wt=R.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(o.FRAMEBUFFER,A),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Mt=s.get(R.depthTexture);Mt.__renderTarget=R;const Ot=wt?R.depthTexture.image[0]:R.depthTexture.image;(!Mt.__webglTexture||Ot.width!==R.width||Ot.height!==R.height)&&(Ot.width=R.width,Ot.height=R.height,R.depthTexture.needsUpdate=!0),wt?At(R.depthTexture,0):at(R.depthTexture,0);const It=Mt.__webglTexture,_t=Ie(R),xt=wt?o.TEXTURE_CUBE_MAP_POSITIVE_X+ot:o.TEXTURE_2D,j=R.depthTexture.format===ks?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(R.depthTexture.format===Ys)Pt(R)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,j,xt,It,0,_t):o.framebufferTexture2D(o.FRAMEBUFFER,j,xt,It,0);else if(R.depthTexture.format===ks)Pt(R)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,j,xt,It,0,_t):o.framebufferTexture2D(o.FRAMEBUFFER,j,xt,It,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ut(A){const R=s.get(A),ot=A.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==A.depthTexture){const wt=A.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),wt){const Mt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,wt.removeEventListener("dispose",Mt)};wt.addEventListener("dispose",Mt),R.__depthDisposeCallback=Mt}R.__boundDepthTexture=wt}if(A.depthTexture&&!R.__autoAllocateDepthBuffer)if(ot)for(let wt=0;wt<6;wt++)ze(R.__webglFramebuffer[wt],A,wt);else A.texture.mipmaps.length>0?ze(R.__webglFramebuffer[0],A,0):ze(R.__webglFramebuffer,A,0);else if(ot){R.__webglDepthbuffer=[];for(let wt=0;wt<6;wt++)if(i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer[wt]),R.__webglDepthbuffer[wt]===void 0)R.__webglDepthbuffer[wt]=o.createRenderbuffer(),Qe(R.__webglDepthbuffer[wt],A,!1);else{const Mt=A.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ot=R.__webglDepthbuffer[wt];o.bindRenderbuffer(o.RENDERBUFFER,Ot),o.framebufferRenderbuffer(o.FRAMEBUFFER,Mt,o.RENDERBUFFER,Ot)}}else if(A.texture.mipmaps.length>0?i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=o.createRenderbuffer(),Qe(R.__webglDepthbuffer,A,!1);else{const Mt=A.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ot=R.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Ot),o.framebufferRenderbuffer(o.FRAMEBUFFER,Mt,o.RENDERBUFFER,Ot)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function gt(A,R,ot){const wt=s.get(A);R!==void 0&&$t(wt.__webglFramebuffer,A,A.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),ot!==void 0&&Ut(A)}function ae(A){const R=A.texture,ot=s.get(A),wt=s.get(R);A.addEventListener("dispose",W),H(A);const Mt=A.textures,Ot=A.isWebGLCubeRenderTarget===!0,It=Mt.length>1;if(It||(wt.__webglTexture===void 0&&(wt.__webglTexture=o.createTexture()),wt.__version=R.version,d.memory.textures++),Ot){ot.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(R.mipmaps.length>0){ot.__webglFramebuffer[_t]=[];for(let xt=0;xt<R.mipmaps.length;xt++)ot.__webglFramebuffer[_t][xt]=o.createFramebuffer()}else ot.__webglFramebuffer[_t]=o.createFramebuffer()}else{if(R.mipmaps.length>0){ot.__webglFramebuffer=[];for(let _t=0;_t<R.mipmaps.length;_t++)ot.__webglFramebuffer[_t]=o.createFramebuffer()}else ot.__webglFramebuffer=o.createFramebuffer();if(It)for(let _t=0,xt=Mt.length;_t<xt;_t++){const j=s.get(Mt[_t]);j.__webglTexture===void 0&&(j.__webglTexture=o.createTexture(),d.memory.textures++)}if(A.samples>0&&Pt(A)===!1){ot.__webglMultisampledFramebuffer=o.createFramebuffer(),ot.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,ot.__webglMultisampledFramebuffer);for(let _t=0;_t<Mt.length;_t++){const xt=Mt[_t];ot.__webglColorRenderbuffer[_t]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,ot.__webglColorRenderbuffer[_t]);const j=c.convert(xt.format,xt.colorSpace),F=c.convert(xt.type),ut=U(xt.internalFormat,j,F,xt.normalized,xt.colorSpace,A.isXRRenderTarget===!0),J=Ie(A);o.renderbufferStorageMultisample(o.RENDERBUFFER,J,ut,A.width,A.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+_t,o.RENDERBUFFER,ot.__webglColorRenderbuffer[_t])}o.bindRenderbuffer(o.RENDERBUFFER,null),A.depthBuffer&&(ot.__webglDepthRenderbuffer=o.createRenderbuffer(),Qe(ot.__webglDepthRenderbuffer,A,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(Ot){i.bindTexture(o.TEXTURE_CUBE_MAP,wt.__webglTexture),Xt(o.TEXTURE_CUBE_MAP,R);for(let _t=0;_t<6;_t++)if(R.mipmaps.length>0)for(let xt=0;xt<R.mipmaps.length;xt++)$t(ot.__webglFramebuffer[_t][xt],A,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,xt);else $t(ot.__webglFramebuffer[_t],A,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);P(R)?C(o.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),i.unbindTexture()}else if(It){for(let _t=0,xt=Mt.length;_t<xt;_t++){const j=Mt[_t],F=s.get(j);let ut=o.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ut=A.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(ut,F.__webglTexture),Xt(ut,j),$t(ot.__webglFramebuffer,A,j,o.COLOR_ATTACHMENT0+_t,ut,0),P(j)&&C(ut)}i.unbindTexture()}else{let _t=o.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(_t=A.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(_t,wt.__webglTexture),Xt(_t,R),R.mipmaps.length>0)for(let xt=0;xt<R.mipmaps.length;xt++)$t(ot.__webglFramebuffer[xt],A,R,o.COLOR_ATTACHMENT0,_t,xt);else $t(ot.__webglFramebuffer,A,R,o.COLOR_ATTACHMENT0,_t,0);P(R)?C(_t):R.mipmaps.length>0&&o.texParameteri(_t,o.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),i.unbindTexture()}A.depthBuffer&&Ut(A)}function Y(A){const R=A.textures;for(let ot=0,wt=R.length;ot<wt;ot++){const Mt=R[ot];if(P(Mt)&&Mt.mipmapsAutoUpdate===!0){const Ot=B(A),It=s.get(Mt).__webglTexture;i.bindTexture(Ot,It),C(Ot),i.unbindTexture()}}}const Xe=[];function Le(A){if(A.samples>0){if(Pt(A)===!1){const R=A.textures,ot=A.width,wt=A.height;let Mt=o.COLOR_BUFFER_BIT;const Ot=A.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,It=s.get(A),_t=R.length>1;if(_t)for(let j=0;j<R.length;j++)i.bindFramebuffer(o.FRAMEBUFFER,It.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+j,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,It.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+j,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let j=0;j<R.length;j++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Mt|=o.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Mt|=o.STENCIL_BUFFER_BIT)),_t){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,It.__webglColorRenderbuffer[j]);const F=s.get(R[j]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,F,0)}o.blitFramebuffer(0,0,ot,wt,0,0,ot,wt,Mt,o.NEAREST),p===!0&&(Xe.length=0,Xe.push(o.COLOR_ATTACHMENT0+j),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Xe.push(Ot),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Xe))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),_t)for(let j=0;j<R.length;j++){i.bindFramebuffer(o.FRAMEBUFFER,It.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+j,o.RENDERBUFFER,It.__webglColorRenderbuffer[j]);const F=s.get(R[j]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,It.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+j,o.TEXTURE_2D,F,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&p){const R=A.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[R])}}}function Ie(A){return Math.min(l.maxSamples,A.samples)}function Pt(A){const R=s.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function qe(A){const R=d.render.frame;S.get(A)!==R&&(S.set(A,R),A.update())}function Zt(A,R){const ot=A.colorSpace,wt=A.format,Mt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||ot!==hf&&ot!==Gs&&(He.getTransfer(ot)===en?(wt!==Oa||Mt!==Vi)&&Se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",ot)),R}function ce(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(m.width=A.naturalWidth||A.width,m.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(m.width=A.displayWidth,m.height=A.displayHeight):(m.width=A.width,m.height=A.height),m}this.allocateTextureUnit=re,this.resetTextureUnits=pt,this.getTextureUnits=bt,this.setTextureUnits=Ft,this.setTexture2D=at,this.setTexture2DArray=St,this.setTexture3D=Dt,this.setTextureCube=At,this.rebindTextures=gt,this.setupRenderTarget=ae,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=$t,this.useMultisampledRTT=Pt,this.dispose=q}function k3(o,t){function i(s,l=Gs){let c;const d=He.getTransfer(l);if(s===Vi)return o.UNSIGNED_BYTE;if(s===Om)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Pm)return o.UNSIGNED_SHORT_5_5_5_1;if(s===AS)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===wS)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===ES)return o.BYTE;if(s===TS)return o.SHORT;if(s===nu)return o.UNSIGNED_SHORT;if(s===Lm)return o.INT;if(s===Pa)return o.UNSIGNED_INT;if(s===_a)return o.FLOAT;if(s===vi)return o.HALF_FLOAT;if(s===RS)return o.ALPHA;if(s===CS)return o.RGB;if(s===Oa)return o.RGBA;if(s===Ys)return o.DEPTH_COMPONENT;if(s===ks)return o.DEPTH_STENCIL;if(s===zm)return o.RED;if(s===Im)return o.RED_INTEGER;if(s===Tr)return o.RG;if(s===Bm)return o.RG_INTEGER;if(s===Fm)return o.RGBA_INTEGER;if(s===af||s===sf||s===rf||s===of)if(d===en)if(c=t.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===af)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===sf)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===rf)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===of)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=t.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===af)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===sf)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===rf)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===of)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Xp||s===Wp||s===Yp||s===qp)if(c=t.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===Xp)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Wp)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Yp)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===qp)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Zp||s===jp||s===Kp||s===Qp||s===Jp||s===ff||s===$p)if(c=t.get("WEBGL_compressed_texture_etc"),c!==null){if(s===Zp||s===jp)return d===en?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===Kp)return d===en?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC;if(s===Qp)return c.COMPRESSED_R11_EAC;if(s===Jp)return c.COMPRESSED_SIGNED_R11_EAC;if(s===ff)return c.COMPRESSED_RG11_EAC;if(s===$p)return c.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===tm||s===em||s===nm||s===im||s===am||s===sm||s===rm||s===om||s===lm||s===um||s===cm||s===fm||s===dm||s===hm)if(c=t.get("WEBGL_compressed_texture_astc"),c!==null){if(s===tm)return d===en?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===em)return d===en?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===nm)return d===en?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===im)return d===en?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===am)return d===en?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===sm)return d===en?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===rm)return d===en?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===om)return d===en?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===lm)return d===en?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===um)return d===en?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===cm)return d===en?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===fm)return d===en?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===dm)return d===en?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===hm)return d===en?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===pm||s===mm||s===gm)if(c=t.get("EXT_texture_compression_bptc"),c!==null){if(s===pm)return d===en?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===mm)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===gm)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===vm||s===_m||s===df||s===xm)if(c=t.get("EXT_texture_compression_rgtc"),c!==null){if(s===vm)return c.COMPRESSED_RED_RGTC1_EXT;if(s===_m)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===df)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===xm)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Ho?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const X3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,W3=`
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

}`;class Y3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i){if(this.texture===null){const s=new qS(t.texture);(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,s=new mi({vertexShader:X3,fragmentShader:W3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new zt(new Zs(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class q3 extends wr{constructor(t,i){super();const s=this;let l=null,c=1,d=null,h="local-floor",p=1,m=null,S=null,g=null,_=null,b=null,E=null;const L=typeof XRWebGLBinding<"u",y=new Y3,M={},w=i.getContextAttributes();let P=null,C=null;const B=[],U=[],x=new ne;let T=null,H=null;const I=new aa;I.viewport=new _n;const G=new aa;G.viewport=new _n;const W=[I,G],st=new iT;let z=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let at=B[O];return at===void 0&&(at=new mp,B[O]=at),at.getTargetRaySpace()},this.getControllerGrip=function(O){let at=B[O];return at===void 0&&(at=new mp,B[O]=at),at.getGripSpace()},this.getHand=function(O){let at=B[O];return at===void 0&&(at=new mp,B[O]=at),at.getHandSpace()};function k(O){const at=U.indexOf(O.inputSource);if(at===-1)return;const St=B[at];St!==void 0&&(St.update(O.inputSource,O.frame,m||d),St.dispatchEvent({type:O.type,data:O.inputSource}))}function X(){l.removeEventListener("select",k),l.removeEventListener("selectstart",k),l.removeEventListener("selectend",k),l.removeEventListener("squeeze",k),l.removeEventListener("squeezestart",k),l.removeEventListener("squeezeend",k),l.removeEventListener("end",X),l.removeEventListener("inputsourceschange",rt);for(let O=0;O<B.length;O++){const at=U[O];at!==null&&(U[O]=null,B[O].disconnect(at))}z=null,q=null,y.reset();for(const O in M)delete M[O];if(t.setRenderTarget(P),b=null,_=null,g=null,l=null,C=null,re.stop(),s.isPresenting=!1,t.setPixelRatio(T),t.setSize(x.width,x.height,!1),H!==null){const O=H.camera;O.fov=H.fov,O.zoom=H.zoom,O.updateProjectionMatrix(),H=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){c=O,s.isPresenting===!0&&Se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){h=O,s.isPresenting===!0&&Se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||d},this.setReferenceSpace=function(O){m=O},this.getBaseLayer=function(){return _!==null?_:b},this.getBinding=function(){return g===null&&L&&(g=new XRWebGLBinding(l,i)),g},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(O){if(l=O,l!==null){if(P=t.getRenderTarget(),l.addEventListener("select",k),l.addEventListener("selectstart",k),l.addEventListener("selectend",k),l.addEventListener("squeeze",k),l.addEventListener("squeezestart",k),l.addEventListener("squeezeend",k),l.addEventListener("end",X),l.addEventListener("inputsourceschange",rt),w.xrCompatible!==!0&&await i.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(x),L&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Dt=null,At=null;w.depth&&(At=w.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,St=w.stencil?ks:Ys,Dt=w.stencil?Ho:Pa);const kt={colorFormat:i.RGBA8,depthFormat:At,scaleFactor:c};g=this.getBinding(),_=g.createProjectionLayer(kt),l.updateRenderState({layers:[_]}),t.setPixelRatio(1),t.setSize(_.textureWidth,_.textureHeight,!1),C=new _i(_.textureWidth,_.textureHeight,{format:Oa,type:Vi,depthTexture:new Go(_.textureWidth,_.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}else{const St={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:c};b=new XRWebGLLayer(l,i,St),l.updateRenderState({baseLayer:b}),t.setPixelRatio(1),t.setSize(b.framebufferWidth,b.framebufferHeight,!1),C=new _i(b.framebufferWidth,b.framebufferHeight,{format:Oa,type:Vi,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:b.ignoreDepthValues===!1,resolveStencilBuffer:b.ignoreDepthValues===!1,storeMultisampledDepthBuffer:b.ignoreDepthValues===!1,storeMultisampledStencilBuffer:b.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(p),m=null,d=await l.requestReferenceSpace(h),re.setContext(l),re.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function rt(O){for(let at=0;at<O.removed.length;at++){const St=O.removed[at],Dt=U.indexOf(St);Dt>=0&&(U[Dt]=null,B[Dt].disconnect(St))}for(let at=0;at<O.added.length;at++){const St=O.added[at];let Dt=U.indexOf(St);if(Dt===-1){for(let kt=0;kt<B.length;kt++)if(kt>=U.length){U.push(St),Dt=kt;break}else if(U[kt]===null){U[kt]=St,Dt=kt;break}if(Dt===-1)break}const At=B[Dt];At&&At.connect(St)}}function tt(O,at){at===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(at.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(l===null)return;let at=O.near,St=O.far;y.texture!==null&&(y.depthNear>0&&(at=y.depthNear),y.depthFar>0&&(St=y.depthFar)),st.near=G.near=I.near=at,st.far=G.far=I.far=St,(z!==st.near||q!==st.far)&&(l.updateRenderState({depthNear:st.near,depthFar:st.far}),z=st.near,q=st.far),st.layers.mask=O.layers.mask|6,I.layers.mask=st.layers.mask&-5,G.layers.mask=st.layers.mask&-3;const Dt=O.parent,At=st.cameras;tt(st,Dt);for(let kt=0;kt<At.length;kt++)tt(At[kt],Dt);st.projectionMatrix.copy(I.projectionMatrix),st.projectionMatrixInverse.copy(I.projectionMatrixInverse),H===null&&O.isPerspectiveCamera&&(H={camera:O,fov:O.fov,zoom:O.zoom}),pt(O,st,Dt)};function pt(O,at,St){St===null?O.matrix.copy(at.matrixWorld):(O.matrix.copy(St.matrixWorld),O.matrix.invert(),O.matrix.multiply(at.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(at.projectionMatrix),O.projectionMatrixInverse.copy(at.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Mm*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return st},this.getFoveation=function(){if(!(_===null&&b===null))return p},this.setFoveation=function(O){p=O,_!==null&&(_.fixedFoveation=O),b!==null&&b.fixedFoveation!==void 0&&(b.fixedFoveation=O)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(st)},this.getCameraTexture=function(O){return M[O]};let bt=null;function Ft(O,at){if(S=at.getViewerPose(m||d),E=at,S!==null){const St=S.views;b!==null&&(t.setRenderTargetFramebuffer(C,b.framebuffer),t.setRenderTarget(C));let Dt=!1;St.length!==st.cameras.length&&(st.cameras.length=0,Dt=!0);for(let Ct=0;Ct<St.length;Ct++){const Xt=St[Ct];let Me=null;if(b!==null)Me=b.getViewport(Xt);else{const Ue=g.getViewSubImage(_,Xt);Me=Ue.viewport,Ct===0&&(t.setRenderTargetTextures(C,Ue.colorTexture,Ue.depthStencilTexture),t.setRenderTarget(C))}let Qt=W[Ct];Qt===void 0&&(Qt=new aa,Qt.layers.enable(Ct),Qt.viewport=new _n,W[Ct]=Qt),Qt.matrix.fromArray(Xt.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(Xt.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(Me.x,Me.y,Me.width,Me.height),Ct===0&&(st.matrix.copy(Qt.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale)),Dt===!0&&st.cameras.push(Qt)}const At=l.enabledFeatures;if(At&&At.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&L){g=s.getBinding();const Ct=g.getDepthInformation(St[0]);Ct&&Ct.isValid&&Ct.texture&&y.init(Ct,l.renderState)}if(At&&At.includes("camera-access")&&L){t.state.unbindTexture(),g=s.getBinding();for(let Ct=0;Ct<St.length;Ct++){const Xt=St[Ct].camera;if(Xt){let Me=M[Xt];Me||(Me=new qS,M[Xt]=Me);const Qt=g.getCameraImage(Xt);Me.sourceTexture=Qt}}}}for(let St=0;St<B.length;St++){const Dt=U[St],At=B[St];Dt!==null&&At!==void 0&&At.update(Dt,at,m||d)}bt&&bt(O,at),at.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:at}),E=null}const re=new JS;re.setAnimationLoop(Ft),this.setAnimationLoop=function(O){bt=O},this.dispose=function(){}}}const Z3=new on,lM=new ye;lM.set(-1,0,0,0,1,0,0,0,1);function j3(o,t){function i(y,M){y.matrixAutoUpdate===!0&&y.updateMatrix(),M.value.copy(y.matrix)}function s(y,M){M.color.getRGB(y.fogColor.value,ZS(o)),M.isFog?(y.fogNear.value=M.near,y.fogFar.value=M.far):M.isFogExp2&&(y.fogDensity.value=M.density)}function l(y,M,w,P,C){M.isNodeMaterial?M.uniformsNeedUpdate=!1:M.isMeshBasicMaterial?c(y,M):M.isMeshLambertMaterial?(c(y,M),M.envMap&&(y.envMapIntensity.value=M.envMapIntensity)):M.isMeshToonMaterial?(c(y,M),g(y,M)):M.isMeshPhongMaterial?(c(y,M),S(y,M),M.envMap&&(y.envMapIntensity.value=M.envMapIntensity)):M.isMeshStandardMaterial?(c(y,M),_(y,M),M.isMeshPhysicalMaterial&&b(y,M,C)):M.isMeshMatcapMaterial?(c(y,M),E(y,M)):M.isMeshDepthMaterial?c(y,M):M.isMeshDistanceMaterial?(c(y,M),L(y,M)):M.isMeshNormalMaterial?c(y,M):M.isLineBasicMaterial?(d(y,M),M.isLineDashedMaterial&&h(y,M)):M.isPointsMaterial?p(y,M,w,P):M.isSpriteMaterial?m(y,M):M.isShadowMaterial?(y.color.value.copy(M.color),y.opacity.value=M.opacity):M.isShaderMaterial&&(M.uniformsNeedUpdate=!1)}function c(y,M){y.opacity.value=M.opacity,M.color&&y.diffuse.value.copy(M.color),M.emissive&&y.emissive.value.copy(M.emissive).multiplyScalar(M.emissiveIntensity),M.map&&(y.map.value=M.map,i(M.map,y.mapTransform)),M.alphaMap&&(y.alphaMap.value=M.alphaMap,i(M.alphaMap,y.alphaMapTransform)),M.bumpMap&&(y.bumpMap.value=M.bumpMap,i(M.bumpMap,y.bumpMapTransform),y.bumpScale.value=M.bumpScale,M.side===gi&&(y.bumpScale.value*=-1)),M.normalMap&&(y.normalMap.value=M.normalMap,i(M.normalMap,y.normalMapTransform),y.normalScale.value.copy(M.normalScale),M.side===gi&&y.normalScale.value.negate()),M.displacementMap&&(y.displacementMap.value=M.displacementMap,i(M.displacementMap,y.displacementMapTransform),y.displacementScale.value=M.displacementScale,y.displacementBias.value=M.displacementBias),M.emissiveMap&&(y.emissiveMap.value=M.emissiveMap,i(M.emissiveMap,y.emissiveMapTransform)),M.specularMap&&(y.specularMap.value=M.specularMap,i(M.specularMap,y.specularMapTransform)),M.alphaTest>0&&(y.alphaTest.value=M.alphaTest);const w=t.get(M),P=w.envMap,C=w.envMapRotation;P&&(y.envMap.value=P,y.envMapRotation.value.setFromMatrix4(Z3.makeRotationFromEuler(C)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(lM),y.reflectivity.value=M.reflectivity,y.ior.value=M.ior,y.refractionRatio.value=M.refractionRatio),M.lightMap&&(y.lightMap.value=M.lightMap,y.lightMapIntensity.value=M.lightMapIntensity,i(M.lightMap,y.lightMapTransform)),M.aoMap&&(y.aoMap.value=M.aoMap,y.aoMapIntensity.value=M.aoMapIntensity,i(M.aoMap,y.aoMapTransform))}function d(y,M){y.diffuse.value.copy(M.color),y.opacity.value=M.opacity,M.map&&(y.map.value=M.map,i(M.map,y.mapTransform))}function h(y,M){y.dashSize.value=M.dashSize,y.totalSize.value=M.dashSize+M.gapSize,y.scale.value=M.scale}function p(y,M,w,P){y.diffuse.value.copy(M.color),y.opacity.value=M.opacity,y.size.value=M.size*w,y.scale.value=P*.5,M.map&&(y.map.value=M.map,i(M.map,y.uvTransform)),M.alphaMap&&(y.alphaMap.value=M.alphaMap,i(M.alphaMap,y.alphaMapTransform)),M.alphaTest>0&&(y.alphaTest.value=M.alphaTest)}function m(y,M){y.diffuse.value.copy(M.color),y.opacity.value=M.opacity,y.rotation.value=M.rotation,M.map&&(y.map.value=M.map,i(M.map,y.mapTransform)),M.alphaMap&&(y.alphaMap.value=M.alphaMap,i(M.alphaMap,y.alphaMapTransform)),M.alphaTest>0&&(y.alphaTest.value=M.alphaTest)}function S(y,M){y.specular.value.copy(M.specular),y.shininess.value=Math.max(M.shininess,1e-4)}function g(y,M){M.gradientMap&&(y.gradientMap.value=M.gradientMap)}function _(y,M){y.metalness.value=M.metalness,M.metalnessMap&&(y.metalnessMap.value=M.metalnessMap,i(M.metalnessMap,y.metalnessMapTransform)),y.roughness.value=M.roughness,M.roughnessMap&&(y.roughnessMap.value=M.roughnessMap,i(M.roughnessMap,y.roughnessMapTransform)),M.envMap&&(y.envMapIntensity.value=M.envMapIntensity)}function b(y,M,w){y.ior.value=M.ior,M.diffuseRoughness>0&&(y.diffuseRoughness.value=M.diffuseRoughness,M.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=M.diffuseRoughnessMap,i(M.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),M.sheen>0&&(y.sheenColor.value.copy(M.sheenColor).multiplyScalar(M.sheen),y.sheenRoughness.value=M.sheenRoughness,M.sheenColorMap&&(y.sheenColorMap.value=M.sheenColorMap,i(M.sheenColorMap,y.sheenColorMapTransform)),M.sheenRoughnessMap&&(y.sheenRoughnessMap.value=M.sheenRoughnessMap,i(M.sheenRoughnessMap,y.sheenRoughnessMapTransform))),M.clearcoat>0&&(y.clearcoat.value=M.clearcoat,y.clearcoatRoughness.value=M.clearcoatRoughness,M.clearcoatMap&&(y.clearcoatMap.value=M.clearcoatMap,i(M.clearcoatMap,y.clearcoatMapTransform)),M.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=M.clearcoatRoughnessMap,i(M.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),M.clearcoatNormalMap&&(y.clearcoatNormalMap.value=M.clearcoatNormalMap,i(M.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(M.clearcoatNormalScale),M.side===gi&&y.clearcoatNormalScale.value.negate())),M.dispersion>0&&(y.dispersion.value=M.dispersion),M.retroreflectivity>0&&(y.retroreflectivity.value=M.retroreflectivity),M.iridescence>0&&(y.iridescence.value=M.iridescence,y.iridescenceIOR.value=M.iridescenceIOR,y.iridescenceThicknessMinimum.value=M.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=M.iridescenceThicknessMaximum,M.iridescenceMap&&(y.iridescenceMap.value=M.iridescenceMap,i(M.iridescenceMap,y.iridescenceMapTransform)),M.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=M.iridescenceThicknessMap,i(M.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),M.transmission>0&&(y.transmission.value=M.transmission,y.transmissionSamplerMap.value=w.texture,y.transmissionSamplerSize.value.set(w.width,w.height),M.transmissionMap&&(y.transmissionMap.value=M.transmissionMap,i(M.transmissionMap,y.transmissionMapTransform)),y.thickness.value=M.thickness,M.thicknessMap&&(y.thicknessMap.value=M.thicknessMap,i(M.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=M.attenuationDistance,y.attenuationColor.value.copy(M.attenuationColor)),M.anisotropy>0&&(y.anisotropyVector.value.set(M.anisotropy*Math.cos(M.anisotropyRotation),M.anisotropy*Math.sin(M.anisotropyRotation)),M.anisotropyMap&&(y.anisotropyMap.value=M.anisotropyMap,i(M.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=M.specularIntensity,y.specularColor.value.copy(M.specularColor),M.specularColorMap&&(y.specularColorMap.value=M.specularColorMap,i(M.specularColorMap,y.specularColorMapTransform)),M.specularIntensityMap&&(y.specularIntensityMap.value=M.specularIntensityMap,i(M.specularIntensityMap,y.specularIntensityMapTransform))}function E(y,M){M.matcap&&(y.matcap.value=M.matcap)}function L(y,M){const w=t.get(M).light;y.referencePosition.value.setFromMatrixPosition(w.matrixWorld),y.nearDistance.value=w.shadow.camera.near,y.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function K3(o,t,i,s){let l={},c={};function d(w,P){const C=P.program;s.uniformBlockBinding(w,C,l[w.id])}function h(w,P){let C=l[w.id];C===void 0&&(E(w),C=p(w),l[w.id]=C,w.addEventListener("dispose",y));const B=P.program;s.updateUBOMapping(w,B);const U=t.render.frame;c[w.id]!==U&&(m(w),c[w.id]=U)}function p(w){const P=o.createBuffer(),C=w.__size,B=w.usage;return o.bindBuffer(o.UNIFORM_BUFFER,P),o.bufferData(o.UNIFORM_BUFFER,C,B),o.bindBuffer(o.UNIFORM_BUFFER,null),P}function m(w){const P=l[w.id],C=w.uniforms,B=w.__cache;o.bindBuffer(o.UNIFORM_BUFFER,P);for(let U=0,x=C.length;U<x;U++){const T=C[U];if(Array.isArray(T))for(let H=0,I=T.length;H<I;H++)S(T[H],U,H,B);else S(T,U,0,B)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function S(w,P,C,B){if(_(w,P,C,B)===!0){const U=w.__offset,x=w.value;if(Array.isArray(x)){let T=0;for(let H=0;H<x.length;H++){const I=x[H],G=L(I,!0);g(I,w.__data,T),T+=G.storage/Float32Array.BYTES_PER_ELEMENT}}else g(x,w.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,U,w.__data)}}function g(w,P,C){typeof w=="number"||typeof w=="boolean"?P[C]=w:w.isMatrix3?(P[C]=w.elements[0],P[C+1]=w.elements[1],P[C+2]=w.elements[2],P[C+3]=0,P[C+4]=w.elements[3],P[C+5]=w.elements[4],P[C+6]=w.elements[5],P[C+7]=0,P[C+8]=w.elements[6],P[C+9]=w.elements[7],P[C+10]=w.elements[8],P[C+11]=0):ArrayBuffer.isView(w)?P.set(w.subarray(0,P.length-C),C):w.toArray(P,C)}function _(w,P,C,B){const U=w.value,x=P+"_"+C;if(Array.isArray(U)){B[x]===void 0&&(B[x]=[]);const T=B[x];let H=!1;for(let I=0;I<U.length;I++)b(U[I],T,I)===!0&&(H=!0);return H}return b(U,B,x)}function b(w,P,C){if(P[C]===void 0)return typeof w=="number"||typeof w=="boolean"?P[C]=w:ArrayBuffer.isView(w)?P[C]=w.slice():P[C]=w.clone(),!0;{const B=P[C];if(typeof w=="number"||typeof w=="boolean"){if(B!==w)return P[C]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(B.equals(w)===!1)return B.copy(w),!0}}return!1}function E(w){const P=w.uniforms;let C=0;const B=16;for(let x=0,T=P.length;x<T;x++){const H=Array.isArray(P[x])?P[x]:[P[x]];for(let I=0,G=H.length;I<G;I++){const W=H[I],st=Array.isArray(W.value)?W.value:[W.value],z=Array.isArray(P[x])||Array.isArray(W.value);let q=C;for(let X=0,rt=st.length;X<rt;X++){const tt=st[X],pt=L(tt,z),bt=C%B,Ft=bt%pt.boundary,re=bt+Ft;C+=Ft,re!==0&&B-re<pt.storage&&(C+=B-re),X===0&&(q=C),C+=pt.storage}const k=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new k((C-q)/Float32Array.BYTES_PER_ELEMENT),W.__offset=q}}const U=C%B;return U>0&&(C+=B-U),w.__size=C,w.__cache={},this}function L(w,P){const C={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(C.boundary=4,C.storage=4):w.isVector2?(C.boundary=8,C.storage=8):w.isVector3||w.isColor?(C.boundary=16,C.storage=12):w.isVector4?(C.boundary=16,C.storage=16):w.isMatrix3?(C.boundary=16,C.storage=48):w.isMatrix4?(C.boundary=16,C.storage=64):w.isTexture?Se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(C.boundary=16,C.storage=w.byteLength):Se("WebGLRenderer: Unsupported uniform value type.",w),P===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function y(w){const P=w.target;P.removeEventListener("dispose",y),o.deleteBuffer(l[P.id]),delete l[P.id],delete c[P.id]}function M(){for(const w in l)o.deleteBuffer(l[w]);l={},c={}}return{bind:d,update:h,dispose:M}}const Q3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ua=null;function J3(){return Ua===null&&(Ua=new XS(Q3,16,16,Tr,vi),Ua.name="DFG_LUT",Ua.minFilter=Ci,Ua.magFilter=Ci,Ua.wrapS=pi,Ua.wrapT=pi,Ua.generateMipmaps=!1,Ua.needsUpdate=!0),Ua}class $3{constructor(t={}){const{canvas:i=gE(),context:s=null,depth:l=!0,stencil:c=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:S="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:_=!1,outputBufferType:b=Vi}=t;this.isWebGLRenderer=!0;let E;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=s.getContextAttributes().alpha}else E=d;const L=b,y=new Set([Fm,Bm,Im]),M=new Set([Vi,Pa,nu,Ho,Om,Pm]),w=new Uint32Array(4),P=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[]};let B=null,U=null;const x=[],T=[];let H=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ss,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const I=this;let G=!1,W=null,st=null,z=null,q=null;this._outputColorSpace=Ri;let k=0,X=0,rt=null,tt=-1,pt=null;const bt=new _n,Ft=new _n;let re=null;const O=new ve(0);let at=0,St=i.width,Dt=i.height,At=1,kt=null,oe=null;const Ct=new _n(0,0,St,Dt),Xt=new _n(0,0,St,Dt);let Me=!1;const Qt=new au,Ue=new Vm;let Re=!1,be=!1;const $t=new on,Qe=new et,ze=new _n,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let gt=!1;function ae(){return rt===null?At:1}let Y=s;function Xe(D,K){return i.getContext(D,K)}let Le,Ie,Pt,qe,Zt,ce,A,R,ot,wt,Mt,Ot,It,_t,xt,j,F,ut,J,ft,Rt,Tt,Lt;try{const D={alpha:!0,depth:l,stencil:c,antialias:h,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:S,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Am}`),i.addEventListener("webglcontextlost",Yt,!1),i.addEventListener("webglcontextrestored",de,!1),i.addEventListener("webglcontextcreationerror",Bt,!1),Y===null){const K="webgl2";if(Y=Xe(K,D),Y===null)throw Xe(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(D){throw i.removeEventListener("webglcontextlost",Yt,!1),i.removeEventListener("webglcontextrestored",de,!1),i.removeEventListener("webglcontextcreationerror",Bt,!1),Ze("WebGLRenderer: "+D.message),D}function Vt(){Le=new nw(Y),Le.init(),Rt=new k3(Y,Le),Ie=new WA(Y,Le,t,Rt),Pt=new G3(Y,Le),Ie.reversedDepthBuffer&&_&&Pt.buffers.depth.setReversed(!0),st=Y.createFramebuffer(),z=Y.createFramebuffer(),q=Y.createFramebuffer(),qe=new sw(Y),Zt=new w3,ce=new V3(Y,Le,Pt,Zt,Ie,Rt,qe),A=new ew(I),R=new oT(Y),Tt=new kA(Y,R),ot=new iw(Y,R,qe,Tt),wt=new ow(Y,ot,R,Tt,qe),ut=new rw(Y,Ie,ce),xt=new YA(Zt),Mt=new A3(I,A,Le,Ie,Tt,xt),Ot=new j3(I,Zt),It=new C3,_t=new P3(Le),F=new VA(I,A,Pt,wt,E,p),j=new H3(I,wt,Ie),Lt=new K3(Y,qe,Ie,Pt),J=new XA(Y,Le,qe),ft=new aw(Y,Le,qe),qe.programs=Mt.programs,I.capabilities=Ie,I.extensions=Le,I.properties=Zt,I.renderLists=It,I.shadowMap=j,I.state=Pt,I.info=qe}L!==Vi&&(H=new uw(L,i.width,i.height,h,l,c));const Nt=new q3(I,Y);this.xr=Nt,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){const D=Le.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=Le.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return At},this.setPixelRatio=function(D){D!==void 0&&(At=D,this.setSize(St,Dt,!1))},this.getSize=function(D){return D.set(St,Dt)},this.setSize=function(D,K,vt=!0){if(Nt.isPresenting){Se("WebGLRenderer: Can't change size while VR device is presenting.");return}St=D,Dt=K,i.width=Math.floor(D*At),i.height=Math.floor(K*At),vt===!0&&(i.style.width=D+"px",i.style.height=K+"px"),H!==null&&H.setSize(i.width,i.height),this.setViewport(0,0,D,K)},this.getDrawingBufferSize=function(D){return D.set(St*At,Dt*At).floor()},this.setDrawingBufferSize=function(D,K,vt){St=D,Dt=K,At=vt,i.width=Math.floor(D*vt),i.height=Math.floor(K*vt),this.setViewport(0,0,D,K)},this.setEffects=function(D){if(L===Vi){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let K=0;K<D.length;K++)if(D[K].isOutputPass===!0){Se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}H.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(bt)},this.getViewport=function(D){return D.copy(Ct)},this.setViewport=function(D,K,vt,ct){D.isVector4?Ct.set(D.x,D.y,D.z,D.w):Ct.set(D,K,vt,ct),Pt.viewport(bt.copy(Ct).multiplyScalar(ae()).round())},this.getScissor=function(D){return D.copy(Xt)},this.setScissor=function(D,K,vt,ct){D.isVector4?Xt.set(D.x,D.y,D.z,D.w):Xt.set(D,K,vt,ct),Pt.scissor(Ft.copy(Xt).multiplyScalar(ae()).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(D){Pt.setScissorTest(Me=D)},this.setOpaqueSort=function(D){kt=D},this.setTransparentSort=function(D){oe=D},this.getClearColor=function(D){return D.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(D=!0,K=!0,vt=!0){let ct=0;if(D){let dt=!1;if(rt!==null){const Ht=rt.texture.format;dt=y.has(Ht)}if(dt){const Ht=rt.texture.type,Jt=M.has(Ht),Gt=F.getClearColor(),qt=F.getClearAlpha(),ee=Gt.r,pe=Gt.g,Ee=Gt.b;Jt?(w[0]=ee,w[1]=pe,w[2]=Ee,w[3]=qt,Y.clearBufferuiv(Y.COLOR,0,w)):(P[0]=ee,P[1]=pe,P[2]=Ee,P[3]=qt,Y.clearBufferiv(Y.COLOR,0,P))}else ct|=Y.COLOR_BUFFER_BIT}K&&(ct|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),vt&&(ct|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ct!==0&&Y.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),W=D},this.dispose=function(){i.removeEventListener("webglcontextlost",Yt,!1),i.removeEventListener("webglcontextrestored",de,!1),i.removeEventListener("webglcontextcreationerror",Bt,!1),F.dispose(),It.dispose(),_t.dispose(),ce.dispose(),Zt.dispose(),A.dispose(),wt.dispose(),ot.dispose(),Tt.dispose(),Lt.dispose(),Mt.dispose(),Nt.dispose(),Nt.removeEventListener("sessionstart",oi),Nt.removeEventListener("sessionend",Ni),Mi.stop()};function Yt(D){D.preventDefault(),gf("WebGLRenderer: Context Lost."),G=!0}function de(){gf("WebGLRenderer: Context Restored."),G=!1;const D=qe.autoReset,K=j.enabled,vt=j.autoUpdate,ct=j.needsUpdate,dt=j.type;Vt(),qe.autoReset=D,j.enabled=K,j.autoUpdate=vt,j.needsUpdate=ct,j.type=dt}function Bt(D){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Ve(D){const K=D.target;K.removeEventListener("dispose",Ve),cn(K)}function cn(D){Je(D),Zt.remove(D)}function Je(D){const K=Zt.get(D).programs;K!==void 0&&(K.forEach(function(vt){Mt.releaseProgram(vt)}),D.isShaderMaterial&&Mt.releaseShaderCache(D))}this.renderBufferDirect=function(D,K,vt,ct,dt,Ht){K===null&&(K=Ut);const Jt=dt.isMesh&&dt.matrixWorld.determinantAffine()<0,Gt=ls(D,K,vt,ct,dt);Pt.setMaterial(ct,Jt);let qt=vt.index,ee=1;if(ct.wireframe===!0){if(qt=ot.getWireframeAttribute(vt),qt===void 0)return;ee=2}const pe=vt.drawRange,Ee=vt.attributes.position;let Wt=pe.start*ee,Ne=(pe.start+pe.count)*ee;Ht!==null&&(Wt=Math.max(Wt,Ht.start*ee),Ne=Math.min(Ne,(Ht.start+Ht.count)*ee)),qt!==null?(Wt=Math.max(Wt,0),Ne=Math.min(Ne,qt.count)):Ee!=null&&(Wt=Math.max(Wt,0),Ne=Math.min(Ne,Ee.count));const bn=Ne-Wt;if(bn<0||bn===1/0)return;Tt.setup(dt,ct,Gt,vt,qt);let nn,ke=J;if(qt!==null&&(nn=R.get(qt),ke=ft,ke.setIndex(nn)),dt.isMesh)ct.wireframe===!0?(Pt.setLineWidth(ct.wireframeLinewidth*ae()),ke.setMode(Y.LINES)):ke.setMode(Y.TRIANGLES);else if(dt.isLine){let En=ct.linewidth;En===void 0&&(En=1),Pt.setLineWidth(En*ae()),dt.isLineSegments?ke.setMode(Y.LINES):dt.isLineLoop?ke.setMode(Y.LINE_LOOP):ke.setMode(Y.LINE_STRIP)}else dt.isPoints?ke.setMode(Y.POINTS):dt.isSprite&&ke.setMode(Y.TRIANGLES);if(dt.isBatchedMesh)if(Le.get("WEBGL_multi_draw"))ke.renderMultiDraw(dt._multiDrawStarts,dt._multiDrawCounts,dt._multiDrawCount);else{const En=dt._multiDrawStarts,ie=dt._multiDrawCounts,kn=dt._multiDrawCount,We=qt?R.get(qt).bytesPerElement:1,Ia=Zt.get(ct).currentProgram.getUniforms();for(let ge=0;ge<kn;ge++)Ia.setValue(Y,"_gl_DrawID",ge),ke.render(En[ge]/We,ie[ge])}else if(dt.isInstancedMesh)ke.renderInstances(Wt,bn,dt.count);else if(vt.isInstancedBufferGeometry){const En=vt._maxInstanceCount!==void 0?vt._maxInstanceCount:1/0,ie=Math.min(vt.instanceCount,En);ke.renderInstances(Wt,bn,ie)}else ke.render(Wt,bn)};function ki(D,K,vt,ct){W!==null&&D.isNodeMaterial&&W.setObject(ct,D),Re===!0&&xt.setState(D,vt,!1),D.transparent===!0&&D.side===va&&D.forceSinglePass===!1?(D.side=gi,D.needsUpdate=!0,wn(D,K,ct),D.side=br,D.needsUpdate=!0,wn(D,K,ct),D.side=va):wn(D,K,ct)}this.compile=function(D,K,vt=null){vt===null&&(vt=D),W!==null&&W.renderStart(D,K,vt),U=_t.get(vt),U.init(K),T.push(U),vt.traverseVisible(function(dt){dt.isLight&&dt.layers.test(K.layers)&&(U.pushLight(dt),dt.castShadow&&U.pushShadow(dt))}),D!==vt&&D.traverseVisible(function(dt){dt.isLight&&dt.layers.test(K.layers)&&(U.pushLight(dt),dt.castShadow&&U.pushShadow(dt))}),U.setupLights(),W!==null&&W.updateLights(U.state.lightsArray),be=this.localClippingEnabled,Re=xt.init(this.clippingPlanes,be),Re===!0&&xt.setGlobalState(this.clippingPlanes,K),W!==null&&j.render(U.state.shadowsArray,vt,K);const ct=new Set;return D.traverse(function(dt){if(!(dt.isMesh||dt.isPoints||dt.isLine||dt.isSprite))return;const Ht=dt.material;if(Ht)if(Array.isArray(Ht))for(let Jt=0;Jt<Ht.length;Jt++){const Gt=Ht[Jt];ki(Gt,vt,K,dt),ct.add(Gt)}else ki(Ht,vt,K,dt),ct.add(Ht)}),U=T.pop(),W!==null&&W.renderEnd(),ct},this.compileAsync=function(D,K,vt=null){const ct=this.compile(D,K,vt);return new Promise(dt=>{function Ht(){if(ct.forEach(function(Jt){const qt=Zt.get(Jt).currentProgram;(qt===void 0||qt.isReady())&&ct.delete(Jt)}),ct.size===0){dt(D);return}setTimeout(Ht,10)}Le.get("KHR_parallel_shader_compile")!==null?Ht():setTimeout(Ht,10)})};let Vn=null;function za(D){Vn&&Vn(D)}function oi(){Mi.stop()}function Ni(){Mi.start()}const Mi=new JS;Mi.setAnimationLoop(za),typeof self<"u"&&Mi.setContext(self),this.setAnimationLoop=function(D){Vn=D,Nt.setAnimationLoop(D),D===null?Mi.stop():Mi.start()},Nt.addEventListener("sessionstart",oi),Nt.addEventListener("sessionend",Ni),this.render=function(D,K){if(K!==void 0&&K.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;W!==null&&W.renderStart(D,K);const vt=Nt.enabled===!0&&Nt.isPresenting===!0,ct=H!==null&&(rt===null||vt)&&H.begin(I,rt);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Nt.enabled===!0&&Nt.isPresenting===!0&&(H===null||H.isCompositing()===!1)&&(Nt.cameraAutoUpdate===!0&&Nt.updateCamera(K),K=Nt.getCamera()),D.isScene===!0&&D.onBeforeRender(I,D,K,rt),U=_t.get(D,T.length),U.init(K),U.state.textureUnits=ce.getTextureUnits(),T.push(U),$t.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?Ue.setFromArrayCamera(K):Qt.setFromProjectionMatrix($t,xa,K.reversedDepth),be=this.localClippingEnabled,Re=xt.init(this.clippingPlanes,be),B=It.get(D,x.length),B.init(),x.push(B),this.info.render.frame++,Nt.enabled===!0&&Nt.isPresenting===!0){const Jt=I.xr.getDepthSensingMesh();Jt!==null&&le(Jt,K,-1/0,I.sortObjects)}le(D,K,0,I.sortObjects),B.finish(),W!==null&&W.updateLights(U.state.lightsArray),I.sortObjects===!0&&B.sort(kt,oe),gt=Nt.enabled===!1||Nt.isPresenting===!1||Nt.hasDepthSensing()===!1,gt&&F.addToRenderList(B,D),this.info.autoReset===!0&&this.info.reset(),Re===!0&&xt.beginShadows();const dt=U.state.shadowsArray;if(j.render(dt,D,K),Re===!0&&xt.endShadows(),(ct&&H.hasRenderPass())===!1){const Jt=B.opaque,Gt=B.transmissive;if(U.setupLights(),K.isArrayCamera){const qt=K.cameras;if(Gt.length>0)for(let ee=0,pe=qt.length;ee<pe;ee++){const Ee=qt[ee];$e(Jt,Gt,D,Ee)}gt&&F.render(D);for(let ee=0,pe=qt.length;ee<pe;ee++){const Ee=qt[ee];pn(B,D,Ee,Ee.viewport)}}else Gt.length>0&&$e(Jt,Gt,D,K),gt&&F.render(D),pn(B,D,K)}rt!==null&&X===0&&(ce.updateMultisampleRenderTarget(rt),ce.updateRenderTargetMipmap(rt)),ct&&H.end(I),D.isScene===!0&&D.onAfterRender(I,D,K),Tt.resetDefaultState(),tt=-1,pt=null,T.pop(),T.length>0?(U=T[T.length-1],ce.setTextureUnits(U.state.textureUnits),Re===!0&&xt.setGlobalState(I.clippingPlanes,U.state.camera)):U=null,x.pop(),x.length>0?B=x[x.length-1]:B=null,W!==null&&W.renderEnd()};function le(D,K,vt,ct){if(D.visible===!1)return;if(D.layers.test(K.layers)){if(D.isGroup)vt=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(K);else if(D.isLight)U.pushLight(D),D.castShadow&&U.pushShadow(D);else if(D.isSprite){const Jt=K.isArrayCamera?Ue:Qt;if(!D.frustumCulled||D.intersectsFrustum(Jt)){ct&&ze.setFromMatrixPosition(D.matrixWorld).applyMatrix4($t);const Gt=wt.update(D),qt=D.material;qt.visible&&B.push(D,Gt,qt,vt,ze.z,null,K)}}else if(D.isMesh||D.isLine||D.isPoints){const Jt=K.isArrayCamera?Ue:Qt;if(!D.frustumCulled||D.intersectsFrustum(Jt)){const Gt=wt.update(D),qt=D.material;if(ct&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),ze.copy(D.boundingSphere.center)):(Gt.boundingSphere===null&&Gt.computeBoundingSphere(),ze.copy(Gt.boundingSphere.center)),ze.applyMatrix4(D.matrixWorld).applyMatrix4($t)),Array.isArray(qt)){const ee=Gt.groups;for(let pe=0,Ee=ee.length;pe<Ee;pe++){const Wt=ee[pe],Ne=qt[Wt.materialIndex];Ne&&Ne.visible&&B.push(D,Gt,Ne,vt,ze.z,Wt,K)}}else qt.visible&&B.push(D,Gt,qt,vt,ze.z,null,K)}}}const Ht=D.children;for(let Jt=0,Gt=Ht.length;Jt<Gt;Jt++)le(Ht[Jt],K,vt,ct)}function pn(D,K,vt,ct){const{opaque:dt,transmissive:Ht,transparent:Jt}=D;U.setupLightsView(vt),Re===!0&&xt.setGlobalState(I.clippingPlanes,vt),ct&&Pt.viewport(bt.copy(ct)),dt.length>0&&mn(dt,K,vt),Ht.length>0&&mn(Ht,K,vt),Jt.length>0&&mn(Jt,K,vt),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function $e(D,K,vt,ct){if((vt.isScene===!0?vt.overrideMaterial:null)!==null)return;if(U.state.transmissionRenderTarget[ct.id]===void 0){const Wt=Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float");U.state.transmissionRenderTarget[ct.id]=new _i(1,1,{generateMipmaps:!0,type:Wt?vi:Vi,minFilter:Vs,samples:Math.max(4,Ie.samples),stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:He.workingColorSpace})}const Ht=U.state.transmissionRenderTarget[ct.id],Jt=ct.viewport||bt;Ht.setSize(Jt.z*I.transmissionResolutionScale,Jt.w*I.transmissionResolutionScale);const Gt=I.getRenderTarget(),qt=I.getActiveCubeFace(),ee=I.getActiveMipmapLevel();I.setRenderTarget(Ht),I.getClearColor(O),at=I.getClearAlpha(),at<1&&I.setClearColor(16777215,.5),I.clear(),gt&&F.render(vt);const pe=I.toneMapping;I.toneMapping=ss;const Ee=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),U.setupLightsView(ct),Re===!0&&xt.setGlobalState(I.clippingPlanes,ct),mn(D,vt,ct),ce.updateMultisampleRenderTarget(Ht),ce.updateRenderTargetMipmap(Ht),Le.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Ne=0,bn=K.length;Ne<bn;Ne++){const nn=K[Ne],{object:ke,geometry:En,material:ie,group:kn}=nn;if(ie.side===va&&ke.layers.test(ct.layers)){const We=ie.side;ie.side=gi,ie.needsUpdate=!0,xn(ke,vt,ct,En,ie,kn),ie.side=We,ie.needsUpdate=!0,Wt=!0}}Wt===!0&&(ce.updateMultisampleRenderTarget(Ht),ce.updateRenderTargetMipmap(Ht))}I.setRenderTarget(Gt,qt,ee),I.setClearColor(O,at),Ee!==void 0&&(ct.viewport=Ee),I.toneMapping=pe}function mn(D,K,vt){const ct=K.isScene===!0?K.overrideMaterial:null;for(let dt=0,Ht=D.length;dt<Ht;dt++){const Jt=D[dt],{object:Gt,geometry:qt,group:ee}=Jt;let pe=Jt.material;pe.allowOverride===!0&&ct!==null&&(pe=ct),Gt.layers.test(vt.layers)&&xn(Gt,K,vt,qt,pe,ee)}}function xn(D,K,vt,ct,dt,Ht){W!==null&&dt.isNodeMaterial&&W.setObject(D,dt),D.onBeforeRender(I,K,vt,ct,dt,Ht),D.modelViewMatrix.multiplyMatrices(vt.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),dt.onBeforeRender(I,K,vt,ct,D,Ht),dt.transparent===!0&&dt.side===va&&dt.forceSinglePass===!1?(dt.side=gi,dt.needsUpdate=!0,I.renderBufferDirect(vt,K,ct,dt,D,Ht),dt.side=br,dt.needsUpdate=!0,I.renderBufferDirect(vt,K,ct,dt,D,Ht),dt.side=va):I.renderBufferDirect(vt,K,ct,dt,D,Ht),D.onAfterRender(I,K,vt,ct,dt,Ht)}function Sn(D){let K=0;for(const vt of D)vt.texture!==null&&K++;return K}function wn(D,K,vt){K.isScene!==!0&&(K=Ut);const ct=Zt.get(D),dt=U.state.lights,Ht=U.state.shadowsArray,Jt=dt.state.version,Gt=Mt.getParameters(D,dt.state,Ht,K,vt,U.state.lightProbeGridArray),qt=Mt.getProgramCacheKey(Gt);let ee=ct.programs;ct.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?K.environment:null,ct.fog=K.fog;const pe=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;ct.envMap=A.get(D.envMap||ct.environment,pe),ct.envMapRotation=ct.environment!==null&&D.envMap===null?K.environmentRotation:D.envMapRotation,ee===void 0&&(D.addEventListener("dispose",Ve),ee=new Map,ct.programs=ee,ct.programVariants=new Map);let Ee=ee.get(qt);if(Ee!==void 0){if(ct.currentProgram===Ee&&ct.lightsStateVersion===Jt)return oa(D,Gt),Ee}else Gt.uniforms=Mt.getUniforms(D),W!==null&&D.isNodeMaterial&&W.build(D,vt,Gt),D.onBeforeCompile(Gt,I),Ee=Mt.acquireProgram(Gt,qt),ee.set(qt,Ee),ct.uniforms=Gt.uniforms;const Wt=ct.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Wt.clippingPlanes=xt.uniform),oa(D,Gt),ct.needsLights=Rn(D),ct.lightsStateVersion=Jt,ct.needsLights&&(Wt.ambientLightColor.value=dt.state.ambient,Wt.lightProbe.value=dt.state.probe,Wt.sunLights.value=dt.state.sun,Wt.sunLightShadows.value=dt.state.sunShadow,Wt.directionalLights.value=dt.state.directional,Wt.directionalLightShadows.value=dt.state.directionalShadow,Wt.spotLights.value=dt.state.spot,Wt.spotLightShadows.value=dt.state.spotShadow,Wt.rectAreaLights.value=dt.state.rectArea,Wt.ltc_1.value=dt.state.rectAreaLTC1,Wt.ltc_2.value=dt.state.rectAreaLTC2,Wt.pointLights.value=dt.state.point,Wt.pointLightShadows.value=dt.state.pointShadow,Wt.hemisphereLights.value=dt.state.hemi,Wt.sunShadowMatrix.value=dt.state.sunShadowMatrix,Wt.sunShadowCascade.value=dt.state.sunShadowCascade,Wt.directionalShadowMatrix.value=dt.state.directionalShadowMatrix,Wt.spotLightMatrix.value=dt.state.spotLightMatrix,Wt.spotLightMap.value=dt.state.spotLightMap,Wt.pointShadowMatrix.value=dt.state.pointShadowMatrix),ct.numLightProbeGrids=Sn(U.state.lightProbeGridArray),ct.currentProgram=Ee,ct.uniformsList=null,Ee}function Di(D,K,vt,ct,dt){const Ht=Zt.get(D),Jt=Ht.currentProgram.id+","+ct+","+dt;let Gt=Ht.programVariants.get(Jt);return Gt===void 0?(Gt=wn(D,K,vt),Ht.programVariants.set(Jt,Gt)):(Ht.currentProgram=Gt,Ht.uniformsList=null,Ht.outputColorSpace=ct,Ht.toneMapping=dt),Gt}function Xi(D){if(D.uniformsList===null){const K=D.currentProgram.getUniforms();D.uniformsList=uf.seqWithValue(K.seq,D.uniforms)}return D.uniformsList}function oa(D,K){const vt=Zt.get(D);vt.outputColorSpace=K.outputColorSpace,vt.batching=K.batching,vt.batchingColor=K.batchingColor,vt.instancing=K.instancing,vt.instancingColor=K.instancingColor,vt.instancingMorph=K.instancingMorph,vt.skinning=K.skinning,vt.morphTargets=K.morphTargets,vt.morphNormals=K.morphNormals,vt.morphColors=K.morphColors,vt.morphTargetsCount=K.morphTargetsCount,vt.numClippingPlanes=K.numClippingPlanes,vt.numIntersection=K.numClipIntersection,vt.vertexAlphas=K.vertexAlphas,vt.vertexTangents=K.vertexTangents,vt.toneMapping=K.toneMapping}function ls(D,K,vt,ct,dt){K.isScene!==!0&&(K=Ut),ce.resetTextureUnits();const Ht=K.fog,Jt=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial?K.environment:null,Gt=rt===null?I.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:He.workingColorSpace,qt=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial&&!ct.envMap||ct.isMeshPhongMaterial&&!ct.envMap,ee=A.get(ct.envMap||Jt,qt),pe=ct.vertexColors===!0&&!!vt.attributes.color&&vt.attributes.color.itemSize===4,Ee=!!vt.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),Wt=!!vt.morphAttributes.position,Ne=!!vt.morphAttributes.normal,bn=!!vt.morphAttributes.color;let nn=ss;ct.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(nn=I.toneMapping);const ke=vt.morphAttributes.position||vt.morphAttributes.normal||vt.morphAttributes.color,En=ke!==void 0?ke.length:0,ie=Zt.get(ct),kn=U.state.lights;if(Re===!0&&(be===!0||D!==pt)){const gn=D===pt&&ct.id===tt;xt.setState(ct,D,gn)}let We=!1,Ia=!1;ct.version===ie.__version?ie.needsLights&&ie.lightsStateVersion!==kn.state.version||dt.isBatchedMesh&&ie.batching===!1||!dt.isBatchedMesh&&ie.batching===!0||dt.isBatchedMesh&&ie.batchingColor===!0&&dt._colorsTexture===null||dt.isBatchedMesh&&ie.batchingColor===!1&&dt._colorsTexture!==null||dt.isInstancedMesh&&ie.instancing===!1||!dt.isInstancedMesh&&ie.instancing===!0||dt.isSkinnedMesh&&ie.skinning===!1||!dt.isSkinnedMesh&&ie.skinning===!0||dt.isInstancedMesh&&ie.instancingColor===!0&&dt.instanceColor===null||dt.isInstancedMesh&&ie.instancingColor===!1&&dt.instanceColor!==null||dt.isInstancedMesh&&ie.instancingMorph===!0&&dt.morphTexture===null||dt.isInstancedMesh&&ie.instancingMorph===!1&&dt.morphTexture!==null||ie.envMap!==ee||ct.fog===!0&&ie.fog!==Ht||ie.numClippingPlanes!==void 0&&(ie.numClippingPlanes!==xt.numPlanes||ie.numIntersection!==xt.numIntersection)||ie.vertexAlphas!==pe||ie.vertexTangents!==Ee||ie.morphTargets!==Wt||ie.morphNormals!==Ne||ie.morphColors!==bn||ie.morphTargetsCount!==En||ie.numLightProbeGrids!==Sn(U.state.lightProbeGridArray)?We=!0:(ie.outputColorSpace!==Gt||ie.toneMapping!==nn)&&(Ia=!0):(We=!0,ie.__version=ct.version);let ge=ie.currentProgram;(We===!0||Ia===!0)&&(ge=Ia===!0?Di(ct,K,dt,Gt,nn):wn(ct,K,dt),W&&ct.isNodeMaterial&&W.onUpdateProgram(ct,ge,ie));let js=!1,Ui=!1,Yi=!1;const Te=ge.getUniforms(),je=ie.uniforms;if(Pt.useProgram(ge.program)&&(js=!0,Ui=!0,Yi=!0),ct.id!==tt&&(tt=ct.id,Ui=!0),js||pt!==D){Pt.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Te.setValue(Y,"projectionMatrix",D.projectionMatrix),Te.setValue(Y,"viewMatrix",D.matrixWorldInverse);const Cn=Te.map.cameraPosition;Cn!==void 0&&Cn.setValue(Y,Qe.setFromMatrixPosition(D.matrixWorld)),Ie.logarithmicDepthBuffer&&Te.setValue(Y,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&Te.setValue(Y,"isOrthographic",D.isOrthographicCamera===!0),pt!==D&&(pt=D,Ui=!0,Yi=!0)}if(ie.needsLights&&(kn.state.sunShadowMap.length>0&&Te.setValue(Y,"sunShadowMap",kn.state.sunShadowMap,ce),kn.state.directionalShadowMap.length>0&&Te.setValue(Y,"directionalShadowMap",kn.state.directionalShadowMap,ce),kn.state.spotShadowMap.length>0&&Te.setValue(Y,"spotShadowMap",kn.state.spotShadowMap,ce),kn.state.pointShadowMap.length>0&&Te.setValue(Y,"pointShadowMap",kn.state.pointShadowMap,ce)),dt.isSkinnedMesh){Te.setOptional(Y,dt,"bindMatrix"),Te.setOptional(Y,dt,"bindMatrixInverse");const gn=dt.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),Te.setValue(Y,"boneTexture",gn.boneTexture,ce))}dt.isBatchedMesh&&(Te.setOptional(Y,dt,"batchingTexture"),Te.setValue(Y,"batchingTexture",dt._matricesTexture,ce),Te.setOptional(Y,dt,"batchingIdTexture"),Te.setValue(Y,"batchingIdTexture",dt._indirectTexture,ce),Te.setOptional(Y,dt,"batchingColorTexture"),dt._colorsTexture!==null&&Te.setValue(Y,"batchingColorTexture",dt._colorsTexture,ce));const yi=vt.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&ut.update(dt,vt,ge),(Ui||ie.receiveShadow!==dt.receiveShadow)&&(ie.receiveShadow=dt.receiveShadow,Te.setValue(Y,"receiveShadow",dt.receiveShadow)),(ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial)&&ct.envMap===null&&K.environment!==null&&(je.envMapIntensity.value=K.environmentIntensity),je.dfgLUT!==void 0&&(je.dfgLUT.value=J3()),Ui){if(Te.setValue(Y,"toneMappingExposure",I.toneMappingExposure),ie.needsLights&&Wi(je,Yi),Ht&&ct.fog===!0&&Ot.refreshFogUniforms(je,Ht),Ot.refreshMaterialUniforms(je,ct,At,Dt,U.state.transmissionRenderTarget[D.id]),ie.needsLights&&ie.numLightProbeGrids>0){const gn=C;let Cn=0;for(const qi of U.state.lightProbeGridArray)qi.texture!==null&&(gn.textures[Cn]=qi.texture,gn.min[Cn]=qi.boundingBox.min,gn.max[Cn]=qi.boundingBox.max,gn.resolution[Cn]=qi.resolution,Cn++);for(const qi in gn)gn[qi].length=Cn;je.probesSH.value=gn.textures,je.probesMin.value=gn.min,je.probesMax.value=gn.max,je.probesResolution.value=gn.resolution}uf.upload(Y,Xi(ie),je,ce)}if(ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(uf.upload(Y,Xi(ie),je,ce),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&Te.setValue(Y,"center",dt.center),Te.setValue(Y,"modelViewMatrix",dt.modelViewMatrix),Te.setValue(Y,"normalMatrix",dt.normalMatrix),Te.setValue(Y,"modelMatrix",dt.matrixWorld),ct.uniformsGroups!==void 0){const gn=ct.uniformsGroups;for(let Cn=0,qi=gn.length;Cn<qi;Cn++){const uu=gn[Cn];Lt.update(uu,ge),Lt.bind(uu,ge)}}return ge}function Wi(D,K){D.ambientLightColor.needsUpdate=K,D.lightProbe.needsUpdate=K,D.sunLights.needsUpdate=K,D.sunLightShadows.needsUpdate=K,D.directionalLights.needsUpdate=K,D.directionalLightShadows.needsUpdate=K,D.pointLights.needsUpdate=K,D.pointLightShadows.needsUpdate=K,D.spotLights.needsUpdate=K,D.spotLightShadows.needsUpdate=K,D.rectAreaLights.needsUpdate=K,D.hemisphereLights.needsUpdate=K}function Rn(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return rt},this.setRenderTargetTextures=function(D,K,vt){const ct=Zt.get(D);ct.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,ct.__autoAllocateDepthBuffer===!1&&(ct.__useRenderToTexture=!1),Zt.get(D.texture).__webglTexture=K,Zt.get(D.depthTexture).__webglTexture=ct.__autoAllocateDepthBuffer?void 0:vt,ct.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,K){const vt=Zt.get(D);vt.__webglFramebuffer=K,vt.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(D,K=0,vt=0){rt=D,k=K,X=vt;let ct=null,dt=!1,Ht=!1;if(D){const Gt=Zt.get(D);if(Gt.__useDefaultFramebuffer!==void 0){Pt.bindFramebuffer(Y.FRAMEBUFFER,Gt.__webglFramebuffer),bt.copy(D.viewport),Ft.copy(D.scissor),re=D.scissorTest,Pt.viewport(bt),Pt.scissor(Ft),Pt.setScissorTest(re),tt=-1;return}else if(Gt.__webglFramebuffer===void 0)ce.setupRenderTarget(D);else if(Gt.__hasExternalTextures)ce.rebindTextures(D,Zt.get(D.texture).__webglTexture,Zt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const pe=D.depthTexture;if(Gt.__boundDepthTexture!==pe){if(pe!==null&&Zt.has(pe)&&(D.width!==pe.image.width||D.height!==pe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(D)}}const qt=D.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Ht=!0);const ee=Zt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(ee[K])?ct=ee[K][vt]:ct=ee[K],dt=!0):D.samples>0&&ce.useMultisampledRTT(D)===!1?ct=Zt.get(D).__webglMultisampledFramebuffer:Array.isArray(ee)?ct=ee[vt]:ct=ee,bt.copy(D.viewport),Ft.copy(D.scissor),re=D.scissorTest}else bt.copy(Ct).multiplyScalar(At).floor(),Ft.copy(Xt).multiplyScalar(At).floor(),re=Me;if(vt!==0&&(ct=st),Pt.bindFramebuffer(Y.FRAMEBUFFER,ct)&&Pt.drawBuffers(D,ct),Pt.viewport(bt),Pt.scissor(Ft),Pt.setScissorTest(re),dt){const Gt=Zt.get(D.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+K,Gt.__webglTexture,vt)}else if(Ht){const Gt=K;for(let qt=0;qt<D.textures.length;qt++){const ee=Zt.get(D.textures[qt]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+qt,ee.__webglTexture,vt,Gt)}}else if(D!==null&&vt!==0){const Gt=Zt.get(D.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Gt.__webglTexture,vt)}tt=-1};function jn(D){const K=Zt.get(D);return(K.__readFormat!==D.format||K.__readType!==D.type)&&(K.__readFormat=D.format,K.__readType=D.type,K.__formatReadable=Ie.textureFormatReadable(D.format),K.__typeReadable=Ie.textureTypeReadable(D.type)),K}this.readRenderTargetPixels=function(D,K,vt,ct,dt,Ht,Jt,Gt=0){if(!(D&&D.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=Zt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Jt!==void 0&&(qt=qt[Jt],Array.isArray(qt)&&(qt=qt[0])),qt){Pt.bindFramebuffer(Y.FRAMEBUFFER,qt);try{const ee=D.textures[Gt],pe=ee.format,Ee=ee.type;D.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Gt);const Wt=jn(ee);if(Wt.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Wt.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=D.width-ct&&vt>=0&&vt<=D.height-dt&&Y.readPixels(K,vt,ct,dt,Rt.convert(pe),Rt.convert(Ee),Ht)}finally{const ee=rt!==null?Zt.get(rt).__webglFramebuffer:null;Pt.bindFramebuffer(Y.FRAMEBUFFER,ee)}}},this.readRenderTargetPixelsAsync=async function(D,K,vt,ct,dt,Ht,Jt,Gt=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=Zt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Jt!==void 0&&(qt=qt[Jt],Array.isArray(qt)&&(qt=qt[0])),qt)if(K>=0&&K<=D.width-ct&&vt>=0&&vt<=D.height-dt){Pt.bindFramebuffer(Y.FRAMEBUFFER,qt);const ee=D.textures[Gt],pe=ee.format,Ee=ee.type;D.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Gt);const Wt=jn(ee);if(Wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ne=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Ne),Y.bufferData(Y.PIXEL_PACK_BUFFER,Ht.byteLength,Y.STREAM_READ),Y.readPixels(K,vt,ct,dt,Rt.convert(pe),Rt.convert(Ee),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null);const bn=rt!==null?Zt.get(rt).__webglFramebuffer:null;Pt.bindFramebuffer(Y.FRAMEBUFFER,bn);const nn=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await vE(Y,nn,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Ne),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Ht),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(Ne),Y.deleteSync(nn),Ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,K=null,vt=0){const ct=Math.pow(2,-vt),dt=Math.floor(D.image.width*ct),Ht=Math.floor(D.image.height*ct),Jt=K!==null?K.x:0,Gt=K!==null?K.y:0;ce.setTexture2D(D,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,vt,0,0,Jt,Gt,dt,Ht),Pt.unbindTexture()},this.copyTextureToTexture=function(D,K,vt=null,ct=null,dt=0,Ht=0){let Jt,Gt,qt,ee,pe,Ee,Wt,Ne,bn;const nn=D.isCompressedTexture?D.mipmaps[Ht]:D.image;if(vt!==null)Jt=vt.max.x-vt.min.x,Gt=vt.max.y-vt.min.y,qt=vt.isBox3?vt.max.z-vt.min.z:1,ee=vt.min.x,pe=vt.min.y,Ee=vt.isBox3?vt.min.z:0;else{const Te=Math.pow(2,-dt);Jt=Math.floor(nn.width*Te),Gt=Math.floor(nn.height*Te),D.isDataArrayTexture?qt=nn.depth:D.isData3DTexture?qt=Math.floor(nn.depth*Te):qt=1,ee=0,pe=0,Ee=0}ct!==null?(Wt=ct.x,Ne=ct.y,bn=ct.z):(Wt=0,Ne=0,bn=0);const ke=Rt.convert(K.format),En=Rt.convert(K.type);let ie;K.isData3DTexture?(ce.setTexture3D(K,0),ie=Y.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(ce.setTexture2DArray(K,0),ie=Y.TEXTURE_2D_ARRAY):(ce.setTexture2D(K,0),ie=Y.TEXTURE_2D),Pt.activeTexture(Y.TEXTURE0),Pt.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,K.flipY),Pt.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),Pt.pixelStorei(Y.UNPACK_ALIGNMENT,K.unpackAlignment);const kn=Pt.getParameter(Y.UNPACK_ROW_LENGTH),We=Pt.getParameter(Y.UNPACK_IMAGE_HEIGHT),Ia=Pt.getParameter(Y.UNPACK_SKIP_PIXELS),ge=Pt.getParameter(Y.UNPACK_SKIP_ROWS),js=Pt.getParameter(Y.UNPACK_SKIP_IMAGES);Pt.pixelStorei(Y.UNPACK_ROW_LENGTH,nn.width),Pt.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,nn.height),Pt.pixelStorei(Y.UNPACK_SKIP_PIXELS,ee),Pt.pixelStorei(Y.UNPACK_SKIP_ROWS,pe),Pt.pixelStorei(Y.UNPACK_SKIP_IMAGES,Ee);const Ui=D.isDataArrayTexture||D.isData3DTexture,Yi=K.isDataArrayTexture||K.isData3DTexture;if(D.isDepthTexture){const Te=Zt.get(D),je=Zt.get(K),yi=Zt.get(Te.__renderTarget),gn=Zt.get(je.__renderTarget);Pt.bindFramebuffer(Y.READ_FRAMEBUFFER,yi.__webglFramebuffer),Pt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,gn.__webglFramebuffer);for(let Cn=0;Cn<qt;Cn++)Ui&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Zt.get(D).__webglTexture,dt,Ee+Cn),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Zt.get(K).__webglTexture,Ht,bn+Cn)),Y.blitFramebuffer(ee,pe,ee+Jt,pe+Gt,Wt,Ne,Wt+Jt,Ne+Gt,Y.DEPTH_BUFFER_BIT,Y.NEAREST);Pt.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(dt!==0||D.isRenderTargetTexture||Zt.has(D)){const Te=Zt.get(D),je=Zt.get(K);Pt.bindFramebuffer(Y.READ_FRAMEBUFFER,z),Pt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,q);for(let yi=0;yi<qt;yi++)Ui?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Te.__webglTexture,dt,Ee+yi):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Te.__webglTexture,dt),Yi?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,je.__webglTexture,Ht,bn+yi):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,je.__webglTexture,Ht),dt!==0?Y.blitFramebuffer(ee,pe,ee+Jt,pe+Gt,Wt,Ne,Wt+Jt,Ne+Gt,Y.COLOR_BUFFER_BIT,Y.NEAREST):Yi?Y.copyTexSubImage3D(ie,Ht,Wt,Ne,bn+yi,ee,pe,Jt,Gt):Y.copyTexSubImage2D(ie,Ht,Wt,Ne,ee,pe,Jt,Gt);Pt.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else Yi?D.isDataTexture||D.isData3DTexture?Y.texSubImage3D(ie,Ht,Wt,Ne,bn,Jt,Gt,qt,ke,En,nn.data):K.isCompressedArrayTexture?Y.compressedTexSubImage3D(ie,Ht,Wt,Ne,bn,Jt,Gt,qt,ke,nn.data):Y.texSubImage3D(ie,Ht,Wt,Ne,bn,Jt,Gt,qt,ke,En,nn):D.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,Ht,Wt,Ne,Jt,Gt,ke,En,nn.data):D.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,Ht,Wt,Ne,nn.width,nn.height,ke,nn.data):Y.texSubImage2D(Y.TEXTURE_2D,Ht,Wt,Ne,Jt,Gt,ke,En,nn);Pt.pixelStorei(Y.UNPACK_ROW_LENGTH,kn),Pt.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,We),Pt.pixelStorei(Y.UNPACK_SKIP_PIXELS,Ia),Pt.pixelStorei(Y.UNPACK_SKIP_ROWS,ge),Pt.pixelStorei(Y.UNPACK_SKIP_IMAGES,js),Ht===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&Y.generateMipmap(ie),Pt.unbindTexture()},this.initRenderTarget=function(D){Zt.get(D).__webglFramebuffer===void 0&&ce.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?ce.setTextureCube(D,0):D.isData3DTexture?ce.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?ce.setTexture2DArray(D,0):ce.setTexture2D(D,0),Pt.unbindTexture()},this.resetState=function(){k=0,X=0,rt=null,Pt.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorSpace=He._getDrawingBufferColorSpace(t),i.unpackColorSpace=He._getUnpackColorSpace()}}const cf={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Zo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const tR=new jm(-1,1,1,-1,0,1);class eR extends Si{constructor(){super(),this.setAttribute("position",new ln([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ln([0,2,0,0,2,0],2))}}const nR=new eR;class Qm{constructor(t){this._mesh=new zt(nR,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,tR)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class uM extends Zo{constructor(t,i="tDiffuse"){super(),this.textureID=i,this.uniforms=null,this.material=null,t instanceof mi?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ko.clone(t.uniforms),this.material=new mi({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Qm(this.material)}render(t,i,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class mS extends Zo{constructor(t,i){super(),this.scene=t,this.camera=i,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,i,s){const l=t.getContext(),c=t.state;c.buffers.color.setMask(!1),c.buffers.depth.setMask(!1),c.buffers.color.setLocked(!0),c.buffers.depth.setLocked(!0);let d,h;this.inverse?(d=0,h=1):(d=1,h=0),c.buffers.stencil.setTest(!0),c.buffers.stencil.setOp(l.REPLACE,l.REPLACE,l.REPLACE),c.buffers.stencil.setFunc(l.ALWAYS,d,4294967295),c.buffers.stencil.setClear(h),c.buffers.stencil.setLocked(!0),t.setRenderTarget(s),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),c.buffers.color.setLocked(!1),c.buffers.depth.setLocked(!1),c.buffers.color.setMask(!0),c.buffers.depth.setMask(!0),c.buffers.stencil.setLocked(!1),c.buffers.stencil.setFunc(l.EQUAL,1,4294967295),c.buffers.stencil.setOp(l.KEEP,l.KEEP,l.KEEP),c.buffers.stencil.setLocked(!0)}}class iR extends Zo{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class aR{constructor(t,i){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),i===void 0){const s=t.getSize(new ne);this._width=s.width,this._height=s.height,i=new _i(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:vi}),i.texture.name="EffectComposer.rt1"}else this._width=i.width,this._height=i.height;this.renderTarget1=i,this.renderTarget2=i.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new uM(cf),this.copyPass.material.blending=yr,this.timer=new aT}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,i){this.passes.splice(i,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const i=this.passes.indexOf(t);i!==-1&&this.passes.splice(i,1)}isLastEnabledPass(t){for(let i=t+1;i<this.passes.length;i++)if(this.passes[i].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const i=this.renderer.getRenderTarget();let s=!1;for(let l=0,c=this.passes.length;l<c;l++){const d=this.passes[l];if(d.enabled!==!1){if(d.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(l),d.render(this.renderer,this.writeBuffer,this.readBuffer,t,s),d.needsSwap){if(s){const h=this.renderer.getContext(),p=this.renderer.state.buffers.stencil;p.setFunc(h.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),p.setFunc(h.EQUAL,1,4294967295)}this.swapBuffers()}mS!==void 0&&(d instanceof mS?s=!0:d instanceof iR&&(s=!1))}}this.renderer.setRenderTarget(i)}reset(t){if(t===void 0){const i=this.renderer.getSize(new ne);this._pixelRatio=this.renderer.getPixelRatio(),this._width=i.width,this._height=i.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,i){this._width=t,this._height=i;const s=this._width*this._pixelRatio,l=this._height*this._pixelRatio;this.renderTarget1.setSize(s,l),this.renderTarget2.setSize(s,l);for(let c=0;c<this.passes.length;c++)this.passes[c].setSize(s,l)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const tf={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class sR extends Zo{constructor(){super(),this.isOutputPass=!0,this.uniforms=ko.clone(tf.uniforms),this.material=new jS({name:tf.name,uniforms:this.uniforms,vertexShader:tf.vertexShader,fragmentShader:tf.fragmentShader}),this._fsQuad=new Qm(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,i,s){this.uniforms.tDiffuse.value=s.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},He.getTransfer(this._outputColorSpace)===en&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===wm?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Rm?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Cm?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Mf?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Dm?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Um?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Nm&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class rR extends Zo{constructor(t,i,s=null,l=null,c=null){super(),this.scene=t,this.camera=i,this.overrideMaterial=s,this.clearColor=l,this.clearAlpha=c,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ve}render(t,i,s){const l=t.autoClear;t.autoClear=!1;let c,d;this.overrideMaterial!==null&&(d=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(c=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(c),this.overrideMaterial!==null&&(this.scene.overrideMaterial=d),t.autoClear=l}}const oR={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ve(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Xo extends Zo{constructor(t,i=1,s,l){super(),this.strength=i,this.radius=s,this.threshold=l,this.resolution=t!==void 0?new ne(t.x,t.y):new ne(256,256),this.clearColor=new ve(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let c=Math.round(this.resolution.x/2),d=Math.round(this.resolution.y/2);this.renderTargetBright=new _i(c,d,{type:vi,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let S=0;S<this.nMips;S++){const g=new _i(c,d,{type:vi,depthBuffer:!1});g.texture.name="UnrealBloomPass.h"+S,g.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(g);const _=new _i(c,d,{type:vi,depthBuffer:!1});_.texture.name="UnrealBloomPass.v"+S,_.texture.generateMipmaps=!1,this.renderTargetsVertical.push(_),c=Math.round(c/2),d=Math.round(d/2)}const h=oR;this.highPassUniforms=ko.clone(h.uniforms),this.highPassUniforms.luminosityThreshold.value=l,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new mi({uniforms:this.highPassUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader}),this.separableBlurMaterials=[];const p=[6,10,14,18,22];c=Math.round(this.resolution.x/2),d=Math.round(this.resolution.y/2);for(let S=0;S<this.nMips;S++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(p[S])),this.separableBlurMaterials[S].uniforms.invSize.value=new ne(1/c,1/d),c=Math.round(c/2),d=Math.round(d/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=i,this.compositeMaterial.uniforms.bloomRadius.value=.1;const m=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=m,this.bloomTintColors=[new et(1,1,1),new et(1,1,1),new et(1,1,1),new et(1,1,1),new et(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ko.clone(cf.uniforms),this.blendMaterial=new mi({uniforms:this.copyUniforms,vertexShader:cf.vertexShader,fragmentShader:cf.fragmentShader,premultipliedAlpha:!0,blending:Er,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ve,this._oldClearAlpha=1,this._basic=new Ar,this._fsQuad=new Qm(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,i){let s=Math.round(t/2),l=Math.round(i/2);this.renderTargetBright.setSize(s,l);for(let c=0;c<this.nMips;c++)this.renderTargetsHorizontal[c].setSize(s,l),this.renderTargetsVertical[c].setSize(s,l),this.separableBlurMaterials[c].uniforms.invSize.value=new ne(1/s,1/l),s=Math.round(s/2),l=Math.round(l/2)}render(t,i,s,l,c){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const d=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),c&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=s.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let h=this.renderTargetBright;for(let p=0;p<this.nMips;p++)this._fsQuad.material=this.separableBlurMaterials[p],this.separableBlurMaterials[p].uniforms.colorTexture.value=h.texture,this.separableBlurMaterials[p].uniforms.direction.value=Xo.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[p]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[p].uniforms.colorTexture.value=this.renderTargetsHorizontal[p].texture,this.separableBlurMaterials[p].uniforms.direction.value=Xo.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[p]),t.clear(),this._fsQuad.render(t),h=this.renderTargetsVertical[p];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,c&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(s),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=d}_getSeparableBlurMaterial(t){const i=[],s=t/3;for(let d=0;d<t;d++)i.push(.39894*Math.exp(-.5*d*d/(s*s))/s);const l=[],c=[];for(let d=1;d<t;d+=2){const h=i[d],p=d+1<t?i[d+1]:0,m=h+p;l.push((d*h+(d+1)*p)/m),c.push(m)}return new mi({defines:{KERNEL_PAIRS:l.length},uniforms:{colorTexture:{value:null},invSize:{value:new ne(.5,.5)},direction:{value:new ne(.5,.5)},centerWeight:{value:i[0]},gaussianOffsets:{value:l},gaussianWeights:{value:c}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new mi({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Xo.BlurDirectionX=new ne(1,0);Xo.BlurDirectionY=new ne(0,1);class Af extends zt{constructor(t,i={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;const s=this,l=i.color!==void 0?new ve(i.color):new ve(8355711),c=i.textureWidth||512,d=i.textureHeight||512,h=i.clipBias||0,p=i.shader||Af.ReflectorShader,m=i.multisample!==void 0?i.multisample:4,S=new as,g=new et,_=new et,b=new et,E=new on,L=new et(0,0,-1),y=new _n,M=new et,w=new et,P=new _n,C=new on,B=new _i(c,d,{samples:m,type:vi}),U=new mi({name:p.name!==void 0?p.name:"unspecified",uniforms:ko.clone(p.uniforms),fragmentShader:p.fragmentShader,vertexShader:p.vertexShader});U.uniforms.tDiffuse.value=B.texture,U.uniforms.color.value=l,U.uniforms.textureMatrix.value=C,this.material=U,this.onBeforeRender=function(x,T,H){const I=this.getReflectionCamera(H);if(_.setFromMatrixPosition(s.matrixWorld),b.setFromMatrixPosition(H.matrixWorld),E.extractRotation(s.matrixWorld),g.set(0,0,1),g.applyMatrix4(E),M.subVectors(_,b),M.dot(g)>0===!0&&this.forceUpdate===!1)return;M.reflect(g).negate(),M.add(_),E.extractRotation(H.matrixWorld),L.set(0,0,-1),L.applyMatrix4(E),L.add(b),w.subVectors(_,L),w.reflect(g).negate(),w.add(_),I.position.copy(M),I.up.set(0,1,0),I.up.applyMatrix4(E),I.up.reflect(g),I.lookAt(w),I.far=H.far,I.updateMatrixWorld(),I.projectionMatrix.copy(H.projectionMatrix),I.projectionMatrix.elements[8]*=-1,I.projectionMatrix.elements[12]*=-1,C.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),C.multiply(I.projectionMatrix),C.multiply(I.matrixWorldInverse),C.multiply(s.matrixWorld),S.setFromNormalAndCoplanarPoint(g,_),S.applyMatrix4(I.matrixWorldInverse),y.set(S.normal.x,S.normal.y,S.normal.z,S.constant);const W=I.projectionMatrix;I.isOrthographicCamera?(P.x=(Math.sign(y.x)+W.elements[8])/W.elements[0],P.y=(Math.sign(y.y)+W.elements[9])/W.elements[5],P.z=-H.far,P.w=1):(P.x=(Math.sign(y.x)+W.elements[8])/W.elements[0],P.y=(Math.sign(y.y)+W.elements[9])/W.elements[5],P.z=-1,P.w=(1+W.elements[10])/W.elements[14]),y.multiplyScalar(2/y.dot(P)),W.elements[2]=y.x,W.elements[6]=y.y,I.isOrthographicCamera?(W.elements[10]=y.z-h,W.elements[14]=y.w-1):(W.elements[10]=y.z+1-h,W.elements[14]=y.w),s.visible=!1;const st=x.getRenderTarget(),z=x.xr.enabled,q=x.shadowMap.autoUpdate;x.xr.enabled=!1,x.shadowMap.autoUpdate=!1,x.setRenderTarget(B),x.state.buffers.depth.setMask(!0),x.autoClear===!1&&x.clear(),x.render(T,I),x.xr.enabled=z,x.shadowMap.autoUpdate=q,x.setRenderTarget(st);const k=H.viewport;k!==void 0&&x.state.viewport(k),s.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return B},this.dispose=function(){B.dispose(),s.material.dispose()},this.getReflectionCamera=function(x){let T=this._reflectionCameras.get(x);return T===void 0&&(T=x.clone(),this._reflectionCameras.set(x,T)),T}}}Af.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function cM(o){const t=o.getAttribute("uv");return t&&!o.getAttribute("uv1")&&o.setAttribute("uv1",t),o}function Ws(o,{bg:t="rgba(255,255,255,0.92)",border:i="#0f172a",fg:s="#0f172a",fontSize:l=26,scaleX:c=36,scaleY:d=8}={}){const h=document.createElement("canvas");h.width=512,h.height=112;const p=h.getContext("2d");p&&(p.fillStyle=t,p.strokeStyle=i,p.lineWidth=8,p.beginPath(),p.roundRect(10,10,492,92,24),p.fill(),p.stroke(),p.fillStyle=s,p.font=`800 ${l}px sans-serif`,p.textAlign="center",p.textBaseline="middle",p.fillText(o,256,56,460));const m=new km(h);m.colorSpace=Ri,m.needsUpdate=!0;const S=new VS({map:m,transparent:!0,depthTest:!0}),g=new VE(S);return g.scale.set(c,d,1),g}function ef(o,t,i,s=13358561){const l=new vn(o,o,t,18);l.rotateZ(Math.PI/2);const c=new _e({map:i.tireMap,bumpMap:i.tireBump,bumpScale:.08,roughness:.78,metalness:.08}),d=new zt(l,c);d.castShadow=!0;const h=new vn(o*.56,o*.56,t+.04,12);h.rotateZ(Math.PI/2);const p=new _e({color:s,roughness:.25,metalness:.75}),m=new zt(h,p);return d.add(m),d}function fM(o,t){const i=Mr.find(w=>w.id===o)||Mr[0],s=new ra,l=[],c=[],d=new _e({color:i.primaryColor,roughness:.28,metalness:.35}),h=new _e({color:i.accentColor,roughness:.42,metalness:.25}),p=new _e({color:9741240,roughness:.24,metalness:.8}),m=new _e({color:988970,roughness:.65,metalness:.15}),S=new _e({color:8246268,roughness:.08,metalness:.45,transparent:!0,opacity:.82}),g=new _e({color:16777215,emissive:16707722,emissiveIntensity:1.8,toneMapped:!1}),_=new _e({color:15680580,emissive:16719390,emissiveIntensity:1.35,toneMapped:!1}),b=new Ar({color:3718648,transparent:!0,opacity:.88,toneMapped:!1}),E=new Ar({color:o==="buggy"?1357990:o==="bike"?959977:16436245,transparent:!0,opacity:.22,blending:Er,depthWrite:!1});if(o==="bike"){const w=new zt(new fe(.46,.5,2.15),h);w.position.set(0,.78,.05),w.castShadow=!0,s.add(w);const P=new zt(new fe(.62,.46,.68),p);P.position.set(0,.7,.12),s.add(P);const C=[new ne(.05,-.58),new ne(.36,-.3),new ne(.42,.12),new ne(.28,.52),new ne(.06,.62)],B=new Ym(C,14);B.rotateX(Math.PI/2),B.scale(1.1,.72,1);const U=new zt(B,d);U.position.set(0,1.24,.34),U.castShadow=!0,s.add(U);const x=new zt(new fe(.58,.18,.95),m);x.position.set(0,1.12,-.45),s.add(x);const T=new zt(new fe(.42,.24,.65),d);T.position.set(0,1.22,-.95),T.rotation.x=.2,s.add(T);for(const k of[-.22,.22]){const X=new zt(new vn(.06,.055,1.25,10),p);X.position.set(k,1.08,1.04),X.rotation.x=-.34,s.add(X)}const H=new zt(new vn(.045,.045,1.38,10),m);H.rotation.z=Math.PI/2,H.position.set(0,1.62,.84),s.add(H);const I=new zt(new fe(.32,.16,.12),new _e({color:988970,emissive:2282478,emissiveIntensity:1.4,toneMapped:!1}));I.position.set(0,1.66,.98),I.rotation.x=-.5,s.add(I);const G=new zt(new fe(.46,.34,.14),S);G.position.set(0,1.56,1.22),G.rotation.x=-.55,s.add(G);const W=new zt(new fe(.4,.22,.14),g);W.position.set(0,1.28,1.32),s.add(W);const st=new zt(new fe(.34,.14,.12),_);st.position.set(0,1.2,-1.28),s.add(st);const z=new zt(new vn(.09,.11,.85,10),p);z.rotation.x=Math.PI/2-.18,z.position.set(.34,.65,-.78),s.add(z);const q=new zt(new Xs(.14,.85,8),b);q.rotation.x=-Math.PI/2,q.position.set(.34,.72,-1.55),q.visible=!1,c.push(q),s.add(q);for(const[k,X,rt]of[[0,.48,1.22],[0,.48,-1.04]]){const tt=ef(.48,.3,t,3718648);tt.position.set(k,X,rt),l.push(tt),s.add(tt)}}else if(o==="auto"){const w=new zt(new fe(2.1,.72,2.85),h);w.position.set(0,.76,-.2),w.castShadow=!0,s.add(w);const P=new zt(new vn(.55,.78,1.35,14,1,!1,-Math.PI/2,Math.PI),d);P.position.set(0,1.02,1.22),P.castShadow=!0,s.add(P);const C=new zt(new vn(.54,.54,.42,12,1,!1,0,Math.PI),h);C.rotation.z=Math.PI/2,C.position.set(0,.58,1.44),s.add(C);const B=new zt(new fe(1.48,.85,.12),S);B.position.set(0,1.82,1.02),B.rotation.x=-.18,s.add(B);const U=new zt(new fe(1.98,.95,2.35),d);U.position.set(0,1.58,-.32),U.castShadow=!0,s.add(U);const x=new zt(new vn(1.02,1.02,2.48,14,1,!1,-Math.PI/2,Math.PI),new _e({color:16638023,roughness:.85}));x.rotation.x=Math.PI/2,x.rotation.z=Math.PI/2,x.scale.set(.55,1,1),x.position.set(0,2.06,-.32),x.castShadow=!0,s.add(x);const T=new zt(new vn(.18,.18,.16,12),g);T.rotation.x=Math.PI/2,T.position.set(0,1.08,1.82),s.add(T);for(const I of[-.72,.72]){const G=new zt(new fe(.32,.16,.12),_);G.position.set(I,.82,-1.65),s.add(G)}const H=new zt(new Xs(.22,1,8),b);H.rotation.x=-Math.PI/2,H.position.set(-.45,.45,-2.05),H.visible=!1,c.push(H),s.add(H);for(const[I,G,W]of[[0,.46,1.44],[-1.02,.46,-1.2],[1.02,.46,-1.2]]){const st=ef(.46,.34,t,16436245);st.position.set(I,G,W),l.push(st),s.add(st)}}else if(o==="buggy"){const w=new zt(new fe(2.35,.44,4.3),h);w.position.y=.58,w.castShadow=!0,s.add(w);const P=new zt(new fe(2.22,.65,1.38),d);P.position.set(0,1.05,1.42),P.castShadow=!0,s.add(P);const C=new zt(new fe(1.75,.14,.14),new _e({color:16777215,emissive:2282478,emissiveIntensity:1.9,toneMapped:!1}));C.position.set(0,1.04,2.13),s.add(C);const B=new zt(new fe(1.96,.42,.85),m);B.position.set(0,1.02,.25);const U=B.clone();U.position.set(0,1.02,-1.05),s.add(B,U);for(const[I,G]of[[-1,.88],[1,.88],[-1,-1.75],[1,-1.75]]){const W=new zt(new vn(.06,.06,1.5,8),p);W.position.set(I,1.8,G),s.add(W)}const x=new zt(new fe(2.38,.14,3.1),new _e({map:t.solarMap,emissiveMap:t.solarEmissive,emissive:3718648,emissiveIntensity:.9,roughness:.2,metalness:.65}));x.position.set(0,2.58,-.45),x.castShadow=!0,s.add(x);const T=new zt(new fe(1.95,.86,.1),S);T.position.set(0,1.82,.9),T.rotation.x=-.14,s.add(T);const H=new zt(new fe(1.85,.16,.12),_);H.position.set(0,.82,-2.16),s.add(H);for(const I of[-.6,.6]){const G=new zt(new Xs(.18,.9,8),b);G.rotation.x=-Math.PI/2,G.position.set(I,.52,-2.55),G.visible=!1,c.push(G),s.add(G)}for(const[I,G,W]of[[-1.16,.48,1.44],[1.16,.48,1.44],[-1.16,.48,-1.44],[1.16,.48,-1.44]]){const st=ef(.48,.36,t,1357990);st.position.set(I,G,W),l.push(st),s.add(st)}}else{const w=new zt(new fe(3.38,.45,10.6),m);w.position.set(0,.65,0),s.add(w);const P=new zt(new fe(3.32,2.55,10.45),d);P.position.set(0,2.1,0),P.castShadow=!0,s.add(P);const C=new zt(new fe(3.38,.28,10.48),h);C.position.set(0,1.5,0),s.add(C);const B=new zt(new fe(2.1,.62,.16),p);B.position.set(0,1.15,5.26),s.add(B);const U=new zt(new fe(3.36,1.02,9.15),S);U.position.set(0,2.56,.15),s.add(U);const x=new zt(new fe(2.92,1.24,.16),S);x.position.set(0,2.52,5.25),s.add(x);const T=new zt(new fe(2.2,.38,.14),new _e({map:t.busLedMap,emissiveMap:t.busLedMap,emissive:16498468,emissiveIntensity:1.7,toneMapped:!1}));T.position.set(0,3.24,5.26),s.add(T);for(const I of[1.8,-2.1]){const G=new zt(new fe(1.75,.32,2.15),p);G.position.set(0,3.52,I),G.castShadow=!0,s.add(G)}for(const I of[-1.88,1.88]){const G=new zt(new fe(.4,.08,.1),m);G.position.set(I*.94,2.5,4.9);const W=new zt(new fe(.14,.45,.22),m);W.position.set(I,2.4,4.95),s.add(G,W)}for(const I of[-1.22,1.22]){const G=new zt(new fe(.5,.26,.16),g);G.position.set(I,1.08,5.28);const W=new zt(new fe(.52,.28,.16),_);W.position.set(I,1.16,-5.26),s.add(G,W)}const H=new zt(new Xs(.32,1.4,10),b);H.rotation.x=-Math.PI/2,H.position.set(-.95,.62,-5.85),H.visible=!1,c.push(H),s.add(H);for(const[I,G,W]of[[-1.58,.72,3.3],[1.58,.72,3.3],[-1.58,.72,-2.5],[1.58,.72,-2.5],[-1.58,.72,-3.95],[1.58,.72,-3.95]]){const st=ef(.72,.46,t,16498468);st.position.set(I,G,W),l.push(st),s.add(st)}}const L=o==="bike"?1.4:o==="bus"?4.2:2.8,y=o==="bike"?3.2:o==="bus"?11.2:4.6,M=new zt(new Zs(L,y),E);return M.rotation.x=-Math.PI/2,M.position.y=.09,s.add(M),{group:s,wheels:l,boostFlames:c,headlightMat:g,taillightMat:_,underglowMat:E}}function lR(o,t,i){const s=new ra;s.position.set(o.x,0,o.z);const l=t.getFacadeTextures(o.color,o.roofColor,o.id),c=t.getRoofTexture(o.roofColor),d=["cse","aids","acic","ece","library","eee","convention","mca"].includes(o.id),h=new _e({map:l.map,emissiveMap:l.emissiveMap,emissive:new ve(d?14742270:16708551),emissiveIntensity:.22,lightMap:t.buildingLightmap,lightMapIntensity:.72,aoMap:t.buildingAoMap,aoMapIntensity:.85,roughnessMap:l.roughnessMap,roughness:.78,metalness:.06});i.facadeMaterials.push({mat:h,baseDay:.22,nightBoost:1.15}),i.bakedLightMaterials.push(h);const p=new _e({map:c,roughness:.58,metalness:.14}),m=new _e({color:6583435,roughness:.9}),S=new _e({color:o.roofColor,roughness:.5});function g(E,L,y,M,w,P=0){const C=new ra;C.position.set(E,0,L),C.rotation.y=P;const B=new zt(new fe(y+1.4,.9,M+1.4),m);B.position.y=.45,B.receiveShadow=!0,C.add(B);const U=new zt(cM(new fe(y,w,M)),h);U.position.y=w/2+.45,U.castShadow=!0,U.receiveShadow=!0,C.add(U);const x=new zt(new fe(y+.9,1.1,M+.9),p);x.position.y=w+.95,x.castShadow=!0,C.add(x);const T=new zt(new fe(y+1.2,.65,M+1.2),S);T.position.y=w+.55,C.add(T),s.add(C)}if(o.shape==="courtyard"){const E=Math.max(9,Math.min(o.w,o.d)*.24),L=[[0,-o.d/2+E/2,o.w,E],[0,o.d/2-E/2,o.w,E],[-o.w/2+E/2,0,E,o.d-E*2],[o.w/2-E/2,0,E,o.d-E*2]];for(const[y,M,w,P]of L)g(y,M,w,P,o.h)}else if(o.shape==="star")for(let E=0;E<3;E+=1)g(0,0,o.w,13,o.h,E*Math.PI/3);else if(o.shape==="y")for(let E=0;E<3;E+=1){const L=E*Math.PI*2/3;g(Math.sin(L)*15,Math.cos(L)*15,o.w*.56,13,o.h,L)}else if(o.shape==="h"){const L=[[-o.w/2+6.5,0,13,o.d],[o.w/2-6.5,0,13,o.d],[0,0,o.w-26,13]];for(const[y,M,w,P]of L)g(y,M,w,P,o.h)}else g(0,0,o.w,o.d,o.h);if(o.id==="convention"||o.id==="stadium"){const E=new zt(new vn(o.d*.44,o.d*.44,o.w*.86,16,1,!1,0,Math.PI),p);E.rotation.z=Math.PI/2,E.scale.set(.45,1,1),E.position.y=o.h+1.3,E.castShadow=!0,s.add(E)}else if(o.id==="admin"){const E=new zt(new fe(14,7.5,14),S);E.position.set(0,o.h+4.8,0),s.add(E);const L=new zt(new vn(2.6,2.6,.5,18),new _e({color:16777215,emissive:16707722,emissiveIntensity:1.35,toneMapped:!1}));L.rotation.x=Math.PI/2,L.position.set(0,o.h+5.2,-7.2),s.add(L)}else if(o.id==="canteen"||o.id==="amenities2"){const E=new zt(new fe(o.w*.65,.6,5.5),new _e({color:16347926,emissive:15357964,emissiveIntensity:.7}));E.position.set(0,4.6,-o.d/2-2.6),s.add(E)}else if(d&&o.shape!=="courtyard"){const E=new zt(new fe(o.w*.55,.4,o.d*.45),new _e({map:t.solarMap,emissiveMap:t.solarEmissive,emissive:959977,emissiveIntensity:.65,roughness:.25,metalness:.7}));E.position.set(0,o.h+1.8,0),s.add(E)}if(o.h>=15){const E=new zt(new vn(.18,.25,4.5,6),new _e({color:9741240,metalness:.7}));E.position.set(o.w*.22,o.h+3.4,o.d*.15),s.add(E);const L=new _e({color:15680580,emissive:16720418,emissiveIntensity:1.5,toneMapped:!1}),y=new zt(new ou(.45,8,8),L);y.position.set(o.w*.22,o.h+5.7,o.d*.15),s.add(y),i.beaconLights.push({mat:L,phase:Math.abs(o.x+o.z)%10*.6,baseColor:16720418})}const _=o.id==="canteen",b=Ws(o.shortName,{bg:_?"rgba(255, 237, 213, 0.96)":"rgba(255, 255, 255, 0.92)",border:_?"#ea580c":"#334155",fg:_?"#9a3412":"#0f172a",fontSize:28,scaleX:Math.max(32,Math.min(54,o.w*.65)),scaleY:7.5});return b.position.set(0,o.h+10.5,0),s.add(b),s}function uR(o,t){const i=new ra,s=new Fn,l=(z,q,k=6)=>{for(const tt of Tm)if(Math.abs(z-tt.x)<tt.w/2+k&&Math.abs(q-tt.z)<tt.d/2+k)return!1;for(const tt of Io)if(Math.abs(z-tt.x)<tt.w/2+k&&Math.abs(q-tt.z)<tt.d/2+k)return!1;const X=(z-22)/56,rt=(q-195)/92;return!(X*X+rt*rt<1)},c=[];for(let z=-290;z<=300;z+=36)c.push({x:448+z%13,z,s:1.45}),c.push({x:485-z%11,z:z+18,s:1.25});for(let z=256;z<=366;z+=24)for(let q=-56;q<=98;q+=38){const k=q+((q*13+z*7)%15-7),X=z+((q*5+z*11)%13-6);l(k,X,5)&&c.push({x:k,z:X,s:1.15+Math.abs(k+X)%5*.1})}const d=new vn(.32,.65,11,8),h=new Xs(1.1,5.4,4),p=new _e({map:o.barkMap,roughness:.92}),m=new _e({map:o.leafMap,roughness:.72,side:va}),S=new is(d,p,c.length);S.castShadow=!0;const g=new is(h,m,c.length*6);g.castShadow=!0;let _=0;c.forEach((z,q)=>{s.position.set(z.x,5.5*z.s,z.z),s.rotation.set(0,0,(z.x%5-2)*.03),s.scale.set(z.s,z.s,z.s),s.updateMatrix(),S.setMatrixAt(q,s.matrix);const k=11*z.s*.96+.3;for(let X=0;X<6;X+=1){const rt=X*Math.PI*2/6+z.x%3*.2;s.position.set(z.x+Math.sin(rt)*2.2*z.s,k,z.z+Math.cos(rt)*2.2*z.s),s.rotation.set(1.15,rt,0),s.scale.set(1.2*z.s,z.s,.25*z.s),s.updateMatrix(),g.setMatrixAt(_++,s.matrix)}}),S.instanceMatrix.needsUpdate=!0,g.instanceMatrix.needsUpdate=!0,i.add(S,g);const b=[];for(let z=-400;z<=380;z+=58)b.push({x:z,z:-366,s:1.3}),b.push({x:z+22,z:372,s:1.3});for(let z=-300;z<=320;z+=75)b.push({x:-468,z,s:1.2}),b.push({x:100,z:z-20,s:1.05});for(let z=112;z<=368;z+=17)for(let q=-96;q<=146;q+=18){const k=q+((q*17+z*23)%13-6),X=z+((q*19+z*13)%13-6);if(l(k,X,5.5)){const rt=.9+Math.abs(k*3+X*7)%8*.1;b.push({x:k,z:X,s:rt})}}const E=new vn(.55,.95,5.8,8),L=new Wm(3.2,1),y=new is(E,p,b.length);y.castShadow=!0;const M=new is(L,m,b.length*3);M.castShadow=!0;let w=0;b.forEach((z,q)=>{s.position.set(z.x,2.9*z.s,z.z),s.rotation.set(0,q*1.1%Math.PI,0),s.scale.set(z.s,z.s,z.s),s.updateMatrix(),y.setMatrixAt(q,s.matrix);const k=[[0,7.6,0,1.12],[-1.8,6.2,1.1,.8],[2,6.4,-1,.84]];for(const[X,rt,tt,pt]of k)s.position.set(z.x+X*z.s,rt*z.s,z.z+tt*z.s),s.rotation.set(0,(q+pt)%Math.PI,0),s.scale.setScalar(z.s*pt),s.updateMatrix(),M.setMatrixAt(w++,s.matrix)}),y.instanceMatrix.needsUpdate=!0,M.instanceMatrix.needsUpdate=!0,i.add(y,M);const P=[];for(let z=-370;z<=370;z+=95)P.push({x:z,z:-231,rotY:0});for(const z of[-150,-10,145])P.push({x:-90,z,rotY:Math.PI/2}),P.push({x:106,z,rotY:-Math.PI/2}),P.push({x:-414,z,rotY:-Math.PI/2});const C=new _e({color:4674921,metalness:.72,roughness:.35}),B=new _e({color:16777215,emissive:16639626,emissiveIntensity:.9,toneMapped:!1}),U=new Ar({color:16707722,transparent:!0,opacity:.08,blending:Er,depthWrite:!1});t.streetLampBulbs.push(B),t.streetLampPools.push(U);const x=new is(new vn(.18,.3,10.5,8),C,P.length);x.castShadow=!0;const T=new is(new fe(.18,.18,3.2),C,P.length),H=new is(new fe(.65,.25,1.15),B,P.length),I=new is(new Xm(7.5,16),U,P.length);P.forEach((z,q)=>{const k=Math.sin(z.rotY),X=Math.cos(z.rotY);s.position.set(z.x,5.25,z.z),s.rotation.set(0,z.rotY,0),s.scale.set(1,1,1),s.updateMatrix(),x.setMatrixAt(q,s.matrix),s.position.set(z.x+k*1.4,10.3,z.z+X*1.4),s.rotation.set(0,z.rotY,0),s.updateMatrix(),T.setMatrixAt(q,s.matrix),s.position.set(z.x+k*2.8,10.18,z.z+X*2.8),s.rotation.set(0,z.rotY,0),s.updateMatrix(),H.setMatrixAt(q,s.matrix),s.position.set(z.x+k*2.8,.19,z.z+X*2.8),s.rotation.set(-Math.PI/2,0,0),s.updateMatrix(),I.setMatrixAt(q,s.matrix)}),x.instanceMatrix.needsUpdate=!0,T.instanceMatrix.needsUpdate=!0,H.instanceMatrix.needsUpdate=!0,I.instanceMatrix.needsUpdate=!0,i.add(x,T,H,I);const G=[];for(let z=-400;z<=400;z+=22)G.push([z,-212.5]),G.push([z,-227.5]);for(let z=-200;z<=275;z+=25)G.push([-84,z]),G.push([124,z]);const W=new _e({color:16707722,emissive:16096779,emissiveIntensity:1.25,toneMapped:!1});t.roadStudMaterials.push(W);const st=new is(new fe(.45,.14,.45),W,G.length);return G.forEach(([z,q],k)=>{s.position.set(z,.18,q),s.rotation.set(0,0,0),s.scale.set(1,1,1),s.updateMatrix(),st.setMatrixAt(k,s.matrix)}),st.instanceMatrix.needsUpdate=!0,i.add(st),i}function cR(o,t,i){const s=new ra;s.position.set(o.x,0,o.z);const c={jigarthanda:{color:1357990,bg:"#ccfbf1",border:"#0f766e",fg:"#134e4a"},chickenpuffs:{color:16347926,bg:"#ffedd5",border:"#c2410c",fg:"#7c2d12"},munch:{color:14251782,bg:"#fef3c7",border:"#b45309",fg:"#78350f"},dairymilk:{color:9133302,bg:"#ede9fe",border:"#6d28d9",fg:"#4c1d95"}}[o.kind],d=new _e({color:3359061,metalness:.6,roughness:.4});for(const b of[-2.4,2.4]){const E=new zt(new vn(.24,.3,7.6,8),d);E.position.set(b,3.8,0),E.castShadow=!0,s.add(E)}const h=new zt(new fe(6.8,2.2,.42),new _e({color:c.color,roughness:.45,metalness:.15}));h.position.set(0,6.4,0),h.castShadow=!0,s.add(h);const p=new zt(new fe(6.2,1.6,.46),new _e({color:16317180,roughness:.6}));p.position.set(0,6.4,0),s.add(p);for(const[b,E]of[-2.2,2.2].entries()){const L=new _e({color:c.color,emissive:c.color,emissiveIntensity:.8}),y=new zt(new ou(.4,10,10),L);y.position.set(E,7.72,0),s.add(y),i.beaconLights.push({mat:L,phase:b*Math.PI+Math.abs(o.x)*.1,baseColor:c.color})}const m=Ws(`${o.emoji} ${o.label}`,{bg:c.bg,border:c.border,fg:c.fg,fontSize:28,scaleX:22,scaleY:5.2});m.position.set(0,10.4,0),s.add(m);const S=new zt(new Zs(11.5,11.5),new Ar({map:t.energyDiscMap,color:c.color,transparent:!0,opacity:.42,blending:Er,depthWrite:!1}));S.rotation.x=-Math.PI/2,S.position.y=.2,s.add(S);const g=new ra;g.position.set(0,3.2,0);const _=new zt(new qm(.9,0),new _e({color:c.color,roughness:.35,metalness:.2}));return g.add(_),s.add(g),{group:s,spinMesh:g}}function fR(o,t){const i=new ra;i.position.set(o.x,0,o.z),o.axis==="ns"&&(i.rotation.y=Math.PI/2);const s=new _e({map:t.hazardMap,emissiveMap:t.hazardEmissive,emissive:16436245,emissiveIntensity:.35,roughness:.55}),l=new zt(new fe(2.2,.42,13.4),s);l.position.y=.24,l.receiveShadow=!0,i.add(l);const c=Ws("⚠️ SPEED BUMP",{bg:"#fef08a",border:"#d97706",fg:"#78350f",fontSize:24,scaleX:16,scaleY:4});return c.position.set(0,5.2,0),i.add(c),i}function dR(o,t,i){const s=fM(o,i),l=new _e({color:3718648,emissive:2282478,emissiveIntensity:.9,transparent:!0,opacity:.46,roughness:.2,depthWrite:!1});s.group.traverse(d=>{d instanceof zt&&(d.material=l,d.castShadow=!1)});const c=Ws(`👻 ${t}`,{bg:"rgba(15, 23, 42, 0.85)",border:"#38bdf8",fg:"#bae6fd",fontSize:26,scaleX:20,scaleY:4.8});return c.position.set(0,o==="bus"?6.2:4.8,0),s.group.add(c),s.group}function Zn(o,t,i=1337){let s=Math.imul(o,374761393)+Math.imul(t,668265263)+Math.imul(i,1442695041);return s=(s^s>>>13)>>>0,s=Math.imul(s,1274126177)>>>0,((s^s>>>16)>>>0)/4294967295}function yn(o,t){const i=document.createElement("canvas");i.width=o,i.height=t;const s=i.getContext("2d");return[i,s]}function An(o,{repeatX:t=1,repeatY:i=1,srgb:s=!0}={}){const l=new km(o);return l.wrapS=eu,l.wrapT=eu,l.repeat.set(t,i),l.anisotropy=8,s&&(l.colorSpace=Ri),l.needsUpdate=!0,l}function Op(o){return[o>>16&255,o>>8&255,o&255]}function Oo(o,t,i,s=1){return`rgba(${Math.max(0,Math.min(255,Math.round(o)))}, ${Math.max(0,Math.min(255,Math.round(t)))}, ${Math.max(0,Math.min(255,Math.round(i)))}, ${s})`}function hR(){const o=[],t=j=>(o.push(j),j),[i,s]=yn(256,256),[l,c]=yn(256,256),d=s.createImageData(256,256),h=c.createImageData(256,256);for(let j=0;j<256;j+=1)for(let F=0;F<256;F+=1){const ut=(j*256+F)*4,J=Zn(F,j,11),ft=Zn(F>>2,j>>2,29),Rt=F<14||F>241?-14:0,Tt=Math.abs(F-76)<16||Math.abs(F-180)<16?-7:0,Lt=48+J*20+ft*10+Rt+Tt;d.data[ut]=Lt,d.data[ut+1]=Lt+4,d.data[ut+2]=Lt+12,d.data[ut+3]=255;const Vt=Math.max(120,Math.min(250,210+(J-.5)*45+(Tt<0?-35:0)));h.data[ut]=Vt,h.data[ut+1]=Vt,h.data[ut+2]=Vt,h.data[ut+3]=255}s.putImageData(d,0,0),s.fillStyle="rgba(203, 213, 225, 0.55)",s.fillRect(0,0,6,256),s.fillRect(250,0,6,256),s.fillStyle="rgba(250, 204, 21, 0.9)",s.fillRect(125,18,6,86),s.fillRect(125,146,6,86),c.putImageData(h,0,0);const p=t(An(i,{repeatX:1,repeatY:16})),m=t(An(l,{repeatX:1,repeatY:16,srgb:!1})),[S,g]=yn(512,512),[_,b]=yn(512,512);g.fillStyle="#dde5dc",g.fillRect(0,0,512,512);for(let j=0;j<512;j+=8)for(let F=0;F<512;F+=8){const ut=Zn(F,j,71);Zn(F>>5,j>>5,99)>.58?g.fillStyle=Oo(182+ut*24,214+ut*24,174+ut*20):g.fillStyle=Oo(214+ut*18,220+ut*16,216+ut*16),g.fillRect(F,j,8,8)}g.strokeStyle="rgba(148, 163, 184, 0.16)",g.lineWidth=1;for(let j=0;j<512;j+=32)g.beginPath(),g.moveTo(j,0),g.lineTo(j,512),g.stroke(),g.beginPath(),g.moveTo(0,j),g.lineTo(512,j),g.stroke();b.fillStyle="#dcdcdc",b.fillRect(0,0,512,512);const E=t(An(S,{repeatX:28,repeatY:22})),L=t(An(_,{repeatX:28,repeatY:22,srgb:!1})),[y,M]=yn(256,256);for(let j=0;j<256;j+=32)M.fillStyle=j/32%2===0?"#4ade80":"#22c55e",M.fillRect(0,j,256,32);for(let j=0;j<2400;j+=1){const F=Math.floor(Zn(j,3,211)*256),ut=Math.floor(Zn(j,7,223)*256);M.fillStyle=Zn(F,ut,5)>.5?"rgba(255,255,255,0.08)":"rgba(20,83,45,0.12)",M.fillRect(F,ut,2,3)}M.strokeStyle="rgba(255, 255, 255, 0.78)",M.lineWidth=4,M.strokeRect(18,18,220,220),M.beginPath(),M.moveTo(18,128),M.lineTo(238,128),M.stroke(),M.beginPath(),M.arc(128,128,26,0,Math.PI*2),M.stroke();const w=t(An(y,{repeatX:1,repeatY:1})),[P,C]=yn(256,256);C.fillStyle="#ea580c",C.fillRect(0,0,256,256);for(let j=0;j<256;j+=2)for(let F=0;F<256;F+=2){const ut=Zn(F,j,307);C.fillStyle=ut>.6?"rgba(251,146,60,0.35)":"rgba(154,52,18,0.22)",C.fillRect(F,j,2,2)}C.strokeStyle="rgba(255,255,255,0.85)",C.lineWidth=2;for(let j=92;j<=124;j+=8)C.beginPath(),C.arc(128,128,j,0,Math.PI*2),C.stroke();const B=t(An(P,{repeatX:1,repeatY:1})),[U,x]=yn(256,256);x.fillStyle="#65a30d",x.fillRect(0,0,256,256);for(let j=0;j<3200;j+=1){const F=Math.floor(Zn(j,11,401)*256),ut=Math.floor(Zn(j,19,409)*256);x.fillStyle=Zn(F,ut,17)>.5?"#84cc16":"#4d7c0f",x.fillRect(F,ut,4,4)}const T=t(An(U,{repeatX:4,repeatY:16})),[H,I]=yn(128,128),[G,W]=yn(128,128);I.fillStyle="#18181b",I.fillRect(0,0,128,128),W.fillStyle="#505050",W.fillRect(0,0,128,128),I.strokeStyle="#09090b",I.lineWidth=5,W.strokeStyle="#ffffff",W.lineWidth=5;for(let j=0;j<128;j+=16)I.beginPath(),I.moveTo(10,j),I.lineTo(64,j+8),I.lineTo(118,j),I.stroke(),W.beginPath(),W.moveTo(10,j),W.lineTo(64,j+8),W.lineTo(118,j),W.stroke();const st=t(An(H,{repeatX:1,repeatY:4})),z=t(An(G,{repeatX:1,repeatY:4,srgb:!1})),[q,k]=yn(128,128),[X,rt]=yn(128,128);k.fillStyle="#0f172a",k.fillRect(0,0,128,128),rt.fillStyle="#000000",rt.fillRect(0,0,128,128);for(let j=4;j<124;j+=24)for(let F=4;F<124;F+=24)k.fillStyle="#1e3a8a",k.fillRect(F,j,20,20),k.strokeStyle="#38bdf8",k.lineWidth=1,k.strokeRect(F,j,20,20),rt.strokeStyle="#0ea5e9",rt.lineWidth=1.5,rt.strokeRect(F,j,20,20);const tt=t(An(q,{repeatX:1,repeatY:1})),pt=t(An(X,{repeatX:1,repeatY:1})),[bt,Ft]=yn(256,128),[re,O]=yn(256,128);Ft.fillStyle="#facc15",Ft.fillRect(0,0,256,128),O.fillStyle="#78350f",O.fillRect(0,0,256,128),Ft.fillStyle="#111827",O.fillStyle="#000000";for(let j=-128;j<384;j+=36)Ft.beginPath(),Ft.moveTo(j,0),Ft.lineTo(j+18,0),Ft.lineTo(j+82,128),Ft.lineTo(j+64,128),Ft.closePath(),Ft.fill(),O.beginPath(),O.moveTo(j,0),O.lineTo(j+18,0),O.lineTo(j+82,128),O.lineTo(j+64,128),O.closePath(),O.fill();Ft.strokeStyle="#dc2626",Ft.lineWidth=10,Ft.strokeRect(5,5,246,118),O.strokeStyle="#ef4444",O.lineWidth=8,O.strokeRect(4,4,248,120);const at=t(An(bt)),St=t(An(re)),[Dt,At]=yn(128,128);At.fillStyle="#78350f",At.fillRect(0,0,128,128);for(let j=0;j<128;j+=6){const F=Zn(j,1,503);At.fillStyle=F>.5?"#5c280a":"#92400e",At.fillRect(j,0,4,128)}for(let j=0;j<128;j+=16)At.fillStyle="rgba(0,0,0,0.2)",At.fillRect(0,j,128,2);const kt=t(An(Dt,{repeatX:1,repeatY:3})),[oe,Ct]=yn(128,128);Ct.fillStyle="#16a34a",Ct.fillRect(0,0,128,128);for(let j=0;j<650;j+=1){const F=Zn(j,2,613)*128,ut=Zn(j,9,617)*128,J=4+Zn(j,15,619)*7;Ct.fillStyle=Zn(j,21,631)>.5?"#22c55e":"#15803d",Ct.beginPath(),Ct.arc(F,ut,J,0,Math.PI*2),Ct.fill()}const Xt=t(An(oe,{repeatX:2,repeatY:2})),[Me,Qt]=yn(256,64);Qt.fillStyle="#09090b",Qt.fillRect(0,0,256,64),Qt.fillStyle="#fbbf24",Qt.font="900 26px monospace",Qt.textAlign="center",Qt.textBaseline="middle",Qt.fillText("MEPCO EXPRESS",128,34);const Ue=t(An(Me)),[Re,be]=yn(256,256);be.clearRect(0,0,256,256);const $t=be.createRadialGradient(128,128,36,128,128,126);$t.addColorStop(0,"rgba(255,255,255,0)"),$t.addColorStop(.55,"rgba(255,255,255,0.2)"),$t.addColorStop(.82,"rgba(255,255,255,0.95)"),$t.addColorStop(.95,"rgba(255,255,255,0.45)"),$t.addColorStop(1,"rgba(255,255,255,0)"),be.fillStyle=$t,be.beginPath(),be.arc(128,128,124,0,Math.PI*2),be.fill();const Qe=t(An(Re)),[ze,Ut]=yn(128,128),gt=Ut.createLinearGradient(0,0,0,128);gt.addColorStop(0,"#969696"),gt.addColorStop(.12,"#ffffff"),gt.addColorStop(.84,"#f2f2f2"),gt.addColorStop(1,"#787878"),Ut.fillStyle=gt,Ut.fillRect(0,0,128,128);const ae=Ut.createLinearGradient(0,0,128,0);ae.addColorStop(0,"rgba(130,130,130,0.45)"),ae.addColorStop(.08,"rgba(255,255,255,0)"),ae.addColorStop(.92,"rgba(255,255,255,0)"),ae.addColorStop(1,"rgba(130,130,130,0.45)"),Ut.fillStyle=ae,Ut.fillRect(0,0,128,128);const Y=t(new km(ze));Y.wrapS=pi,Y.wrapT=pi,Y.needsUpdate=!0;const[Xe,Le]=yn(128,128),Ie=Le.createLinearGradient(0,0,0,128);Ie.addColorStop(0,"#fff7ed"),Ie.addColorStop(.55,"#e2e8f0"),Ie.addColorStop(1,"#94a3b8"),Le.fillStyle=Ie,Le.fillRect(0,0,128,128);const Pt=t(An(Xe));Pt.wrapS=pi,Pt.wrapT=pi;const[qe,Zt]=yn(1024,1024);Zt.fillStyle="#d4dde8",Zt.fillRect(0,0,1024,1024);const ce=j=>(j+630)/1260*1024,A=j=>(j+490)/980*1024,R=j=>j/1260*1024,ot=j=>j/980*1024;for(const j of Io){const F=ce(j.x),ut=A(j.z),J=R(j.w),ft=ot(j.d),Rt=-R(j.h*.85),Tt=-ot(j.h*.62);Zt.fillStyle="rgba(72, 86, 108, 0.36)",Zt.filter="blur(5px)",Zt.fillRect(F-J/2+Rt,ut-ft/2+Tt,J+4,ft+4),Zt.filter="blur(2px)",Zt.fillStyle="rgba(55, 65, 81, 0.45)",Zt.fillRect(F-J/2-2,ut-ft/2-2,J+4,ft+4)}Zt.filter="none";const wt=(j,F,ut,J)=>{const ft=ce(j),Rt=A(F),Tt=R(ut),Lt=Zt.createRadialGradient(ft,Rt,0,ft,Rt,Tt);Lt.addColorStop(0,J),Lt.addColorStop(1,"rgba(0,0,0,0)"),Zt.fillStyle=Lt,Zt.beginPath(),Zt.arc(ft,Rt,Tt,0,Math.PI*2),Zt.fill()};for(let j=-370;j<=370;j+=95)wt(j,-220,26,"rgba(254, 240, 138, 0.34)");for(const j of[-150,-10,145])wt(-78,j,22,"rgba(254, 240, 138, 0.28)"),wt(118,j,22,"rgba(254, 240, 138, 0.28)");wt(-124,-56,36,"rgba(251, 146, 60, 0.38)"),wt(22,195,95,"rgba(224, 242, 254, 0.34)");const Mt=t(An(qe));Mt.wrapS=pi,Mt.wrapT=pi;const Ot=new Map,It=new Map;function _t(j,F,ut){const J=["cse","aids","acic","ece","library","eee","convention","mca"].includes(ut),ft=["narmada","brahmaputra","kavery","krishna","godavari","yamuna","ganga","sindhu","mahanathi","thamirabharani","canteen","amenities2"].includes(ut),Rt=J?"tech":ft?"warm":"acad",Tt=`${j}_${F}_${Rt}`,Lt=Ot.get(Tt);if(Lt)return Lt;const[Vt,Nt,Yt]=Op(j),[de,Bt,Ve]=Op(F),[cn,Je]=yn(256,256),[ki,Vn]=yn(256,256),[za,oi]=yn(256,256);Je.fillStyle=Oo(Vt,Nt,Yt),Je.fillRect(0,0,256,256),oi.fillStyle="#d4d4d4",oi.fillRect(0,0,256,256),Vn.fillStyle="#000000",Vn.fillRect(0,0,256,256);for(let mn=0;mn<256;mn+=8)for(let xn=0;xn<256;xn+=8){const Sn=(Zn(xn,mn,j&255)-.5)*14;Je.fillStyle=Oo(Vt+Sn,Nt+Sn,Yt+Sn),Je.fillRect(xn,mn,8,8)}const Ni=3,Mi=6,le=256/Ni,pn=256/Mi;for(let mn=0;mn<Ni;mn+=1){const xn=mn*le;Je.fillStyle=Oo(de*.4+Vt*.6,Bt*.4+Nt*.6,Ve*.4+Yt*.6),Je.fillRect(0,xn,256,8);for(let Sn=0;Sn<Mi;Sn+=1){const wn=Sn*pn+7,Di=xn+16,Xi=pn-14,oa=le-30;Je.fillStyle="#1e293b",Je.fillRect(wn-2,Di-2,Xi+4,oa+4);const ls=Zn(Sn+mn*7,j&4095,Rt==="tech"?91:47);if(ls>.34){const Rn=Rt==="tech"?ls>.72?"#7dd3fc":"#e0f2fe":Rt==="warm"?ls>.7?"#fde047":"#fed7aa":"#fef08a";Je.fillStyle=Rn,Je.fillRect(wn,Di,Xi,oa),Vn.fillStyle=Rn,Vn.fillRect(wn+1,Di+1,Xi-2,oa-2)}else Je.fillStyle="#334155",Je.fillRect(wn,Di,Xi,oa);oi.fillStyle="#242424",oi.fillRect(wn,Di,Xi,oa)}}const $e={map:t(An(cn,{repeatX:2,repeatY:1})),emissiveMap:t(An(ki,{repeatX:2,repeatY:1})),roughnessMap:t(An(za,{repeatX:2,repeatY:1,srgb:!1}))};return Ot.set(Tt,$e),$e}function xt(j){const F=It.get(j);if(F)return F;const[ut,J,ft]=Op(j),[Rt,Tt]=yn(128,128);Tt.fillStyle=Oo(ut,J,ft),Tt.fillRect(0,0,128,128),Tt.strokeStyle="rgba(255,255,255,0.18)",Tt.lineWidth=2;for(let Vt=0;Vt<128;Vt+=16)Tt.beginPath(),Tt.moveTo(Vt,0),Tt.lineTo(Vt,128),Tt.stroke(),Tt.beginPath(),Tt.moveTo(0,Vt),Tt.lineTo(128,Vt),Tt.stroke();const Lt=t(An(Rt,{repeatX:3,repeatY:3}));return It.set(j,Lt),Lt}return{asphaltMap:p,asphaltRoughness:m,groundMap:E,groundRoughness:L,pitchMap:w,trackMap:B,groveMap:T,tireMap:st,tireBump:z,solarMap:tt,solarEmissive:pt,hazardMap:at,hazardEmissive:St,barkMap:kt,leafMap:Xt,busLedMap:Ue,energyDiscMap:Qe,buildingAoMap:Y,buildingLightmap:Pt,campusGroundLightmap:Mt,getFacadeTextures:_t,getRoofTexture:xt,dispose(){for(const j of o)j.dispose();Ot.clear(),It.clear()}}}const pR={name:"CinematicGradeAndMotionShader",uniforms:{tDiffuse:{value:null},uBlurStrength:{value:0},uChromatic:{value:.0012},uContrast:{value:1.08},uSaturation:{value:1.14},uShadowTint:{value:new ve(988970)},uHighlightTint:{value:new ve(16775149)},uVignette:{value:.24}},vertexShader:`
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
  `},mR={name:"WetRoadReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uReflectivity:{value:.28},uFogColor:{value:new ve(16628340)},uFogDensity:{value:.00145}},vertexShader:`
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
  `};function gS(o,t){if(t==="night"){o.skyUniforms.topColor.value.setHex(329750),o.skyUniforms.horizonColor.value.setHex(1973067),o.fog.color.setHex(988970),o.fog.density=.00185,o.hemi.color.setHex(6514417),o.hemi.groundColor.setHex(988970),o.hemi.intensity=.45,o.sun.color.setHex(8490232),o.sun.intensity=.5,o.headlightBeam.intensity=48,o.renderer.toneMappingExposure=1.15,o.bloomPass.strength=.45,o.bloomPass.radius=.52,o.bloomPass.threshold=.88,o.gradePass.uniforms.uContrast.value=1.14,o.gradePass.uniforms.uSaturation.value=1.24,o.gradePass.uniforms.uShadowTint.value.setHex(1973067),o.gradePass.uniforms.uHighlightTint.value.setHex(14742270),o.gradePass.uniforms.uVignette.value=.34,o.underglowMat.opacity=.58,o.groundMat.lightMapIntensity=.55,o.reflectorMat.uniforms.uReflectivity.value=.36,o.reflectorMat.uniforms.uFogColor.value.setHex(988970),o.reflectorMat.uniforms.uFogDensity.value=.00185;for(const i of o.registry.facadeMaterials)i.mat.emissiveIntensity=i.nightBoost;for(const i of o.registry.bakedLightMaterials)i.lightMapIntensity=.42;for(const i of o.registry.streetLampBulbs)i.emissiveIntensity=2;for(const i of o.registry.streetLampPools)i.opacity=.28;for(const i of o.registry.roadStudMaterials)i.emissiveIntensity=1.9}else if(t==="sunset"){o.skyUniforms.topColor.value.setHex(3900150),o.skyUniforms.horizonColor.value.setHex(16486972),o.fog.color.setHex(16628340),o.fog.density=.00142,o.hemi.color.setHex(16772565),o.hemi.groundColor.setHex(4674921),o.hemi.intensity=.74,o.sun.color.setHex(16486972),o.sun.intensity=1.08,o.headlightBeam.intensity=24,o.renderer.toneMappingExposure=1.05,o.bloomPass.strength=.36,o.bloomPass.radius=.48,o.bloomPass.threshold=.92,o.gradePass.uniforms.uContrast.value=1.1,o.gradePass.uniforms.uSaturation.value=1.18,o.gradePass.uniforms.uShadowTint.value.setHex(3223169),o.gradePass.uniforms.uHighlightTint.value.setHex(16772565),o.gradePass.uniforms.uVignette.value=.25,o.underglowMat.opacity=.36,o.groundMat.lightMapIntensity=.85,o.reflectorMat.uniforms.uReflectivity.value=.27,o.reflectorMat.uniforms.uFogColor.value.setHex(16628340),o.reflectorMat.uniforms.uFogDensity.value=.00142;for(const i of o.registry.facadeMaterials)i.mat.emissiveIntensity=.75;for(const i of o.registry.bakedLightMaterials)i.lightMapIntensity=.72;for(const i of o.registry.streetLampBulbs)i.emissiveIntensity=1.5;for(const i of o.registry.streetLampPools)i.opacity=.16;for(const i of o.registry.roadStudMaterials)i.emissiveIntensity=1.45}else{o.skyUniforms.topColor.value.setHex(6333946),o.skyUniforms.horizonColor.value.setHex(14742270),o.fog.color.setHex(14412542),o.fog.density=.00105,o.hemi.color.setHex(16777215),o.hemi.groundColor.setHex(8843180),o.hemi.intensity=.92,o.sun.color.setHex(16776171),o.sun.intensity=1.22,o.headlightBeam.intensity=8,o.renderer.toneMappingExposure=1,o.bloomPass.strength=.28,o.bloomPass.radius=.42,o.bloomPass.threshold=.96,o.gradePass.uniforms.uContrast.value=1.07,o.gradePass.uniforms.uSaturation.value=1.14,o.gradePass.uniforms.uShadowTint.value.setHex(1013358),o.gradePass.uniforms.uHighlightTint.value.setHex(16776171),o.gradePass.uniforms.uVignette.value=.16,o.underglowMat.opacity=.22,o.groundMat.lightMapIntensity=.95,o.reflectorMat.uniforms.uReflectivity.value=.16,o.reflectorMat.uniforms.uFogColor.value.setHex(14412542),o.reflectorMat.uniforms.uFogDensity.value=.00105;for(const i of o.registry.facadeMaterials)i.mat.emissiveIntensity=i.baseDay;for(const i of o.registry.bakedLightMaterials)i.lightMapIntensity=.85;for(const i of o.registry.streetLampBulbs)i.emissiveIntensity=.9;for(const i of o.registry.streetLampPools)i.opacity=.06;for(const i of o.registry.roadStudMaterials)i.emissiveIntensity=.9}}function gR({vehicleId:o,route:t,ghostRun:i,cameraStyle:s,lightingVibe:l,paused:c,resetSignal:d,touchInputRef:h,onHudUpdate:p,onPickup:m,onSpeedBump:S,onStepReached:g,onFinishErrand:_}){const b=he.useRef(null),E=he.useRef(s);E.current=s;const L=he.useRef(l);L.current=l;const y=he.useRef(c);y.current=c;const M=he.useRef(null),w=he.useRef({onHudUpdate:p,onPickup:m,onSpeedBump:S,onStepReached:g,onFinishErrand:_});return w.current={onHudUpdate:p,onPickup:m,onSpeedBump:S,onStepReached:g,onFinishErrand:_},he.useEffect(()=>{M.current&&gS(M.current,l)},[l]),he.useEffect(()=>{const P=b.current;if(!P)return;const C=hR(),B={facadeMaterials:[],bakedLightMaterials:[],beaconLights:[],streetLampBulbs:[],streetLampPools:[],roadStudMaterials:[]},U=new OE,x=new Gm(14412542,.00142);U.fog=x;const T={topColor:{value:new ve(6333946)},horizonColor:{value:new ve(14742270)}},H=new ou(980,24,16),I=new mi({uniforms:T,side:gi,depthWrite:!1,vertexShader:`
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
      `}),G=new zt(H,I);U.add(G);const W=P.clientWidth||800,st=Math.max(1,P.clientHeight||500),z=new aa(56,W/st,.5,1450),q=new $3({antialias:!0,powerPreference:"high-performance"});q.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),q.setSize(W,st),q.shadowMap.enabled=!0,q.shadowMap.type=xS,q.toneMapping=Mf,q.toneMappingExposure=1,P.innerHTML="",P.appendChild(q.domElement);const k=new aR(q);k.addPass(new rR(U,z));const X=new Xo(new ne(W,st),.46,.52,.88);k.addPass(X);const rt=new uM(pR);k.addPass(rt),k.addPass(new sR);const tt=new JE(16777215,8843180,.95);U.add(tt);const pt=new nT(16776171,1.25);pt.position.set(240,360,180),pt.castShadow=!0,pt.shadow.mapSize.set(1024,1024),pt.shadow.camera.near=30,pt.shadow.camera.far=1e3;const bt=520;pt.shadow.camera.left=-bt,pt.shadow.camera.right=bt,pt.shadow.camera.top=bt,pt.shadow.camera.bottom=-bt,U.add(pt);const Ft=cM(new Zs(1260,980)),re=new _e({map:C.groundMap,roughnessMap:C.groundRoughness,lightMap:C.campusGroundLightmap,lightMapIntensity:.85,roughness:.92}),O=new zt(Ft,re);O.rotation.x=-Math.PI/2,O.receiveShadow=!0,U.add(O);const at=new zt(new fe(110,.25,640),new _e({map:C.groveMap,roughness:.88}));at.position.set(465,.1,0),at.receiveShadow=!0,U.add(at);const St=new zt(new fe(196,.22,124),new _e({map:C.groveMap,roughness:.9}));St.position.set(22,.08,312),St.receiveShadow=!0,U.add(St);const Dt=Ws("🌴 Teak & Coconut Grove",{bg:"#dcfce7",border:"#16a34a",fg:"#166534",scaleX:46,scaleY:9});Dt.position.set(455,22,-16),U.add(Dt);const At=new zt(new vn(64,64,.22,40),new _e({map:C.trackMap,roughness:.82}));At.scale.set(.84,1,1.38),At.position.set(22,.1,195),At.receiveShadow=!0,U.add(At);const kt=new zt(new vn(50,50,.3,40),new _e({map:C.pitchMap,roughness:.86}));kt.scale.set(.84,1,1.38),kt.position.set(22,.14,195),kt.receiveShadow=!0,U.add(kt);const oe=new _e({color:3359061,metalness:.7}),Ct=new _e({color:16777215,emissive:14742270,emissiveIntensity:1.4,toneMapped:!1});for(const[J,ft]of[[-28,120],[72,120],[-28,270],[72,270]]){const Rt=new zt(new vn(.4,.65,22,8),oe);Rt.position.set(J,11,ft);const Tt=new zt(new fe(5.5,2.2,.9),Ct);Tt.position.set(J,22,ft),Tt.lookAt(22,2,195),U.add(Rt,Tt)}const Xt=Ws("⚽ Mepco Play Ground",{bg:"#dcfce7",border:"#15803d",fg:"#14532d",scaleX:46,scaleY:9});Xt.position.set(22,14,195),U.add(Xt);for(const J of Tm){const ft=J.w>J.d,Rt=ft?J.w:J.d,Tt=ft?J.d:J.w,Lt=C.asphaltMap.clone();Lt.needsUpdate=!0,Lt.repeat.set(1,Math.max(2,Math.round(Rt/24)));const Vt=C.asphaltRoughness.clone();Vt.needsUpdate=!0,Vt.repeat.set(1,Math.max(2,Math.round(Rt/24)));const Nt=new zt(new fe(Tt,.16,Rt),new _e({map:Lt,roughnessMap:Vt,roughness:.85,metalness:.05}));Nt.position.set(J.x,.08,J.z),ft&&(Nt.rotation.y=Math.PI/2),Nt.receiveShadow=!0,U.add(Nt)}const Me=new zt(new vn(18,19,.45,32),new _e({map:C.groveMap,roughness:.8}));Me.position.set(-425,.22,-220),U.add(Me);const Qt=new zt(new _f(14,.35,8,32),new _e({color:16777215,emissive:3718648,emissiveIntensity:1.35,toneMapped:!1}));Qt.rotation.x=Math.PI/2,Qt.position.set(-425,.65,-220),U.add(Qt);const Ue=new Af(new Zs(880,17.5),{clipBias:.003,textureWidth:Math.min(1024,W),textureHeight:Math.min(1024,st),color:12113141,shader:mR,multisample:0}),Re=Ue.material;Re.transparent=!0,Re.depthWrite=!1,Re.polygonOffset=!0,Re.polygonOffsetFactor=-1,Ue.rotation.x=-Math.PI/2,Ue.position.set(0,.2,-220),U.add(Ue),U.add(uR(C,B));for(const J of Io)U.add(lR(J,C,B));const be=Ib.map(J=>{const{group:ft,spinMesh:Rt}=cR(J,C,B);return U.add(ft),{spec:J,group:ft,spinMesh:Rt,respawnAt:0}});for(const J of Pp)U.add(fR(J,C));const $t=t.steps.length>0,Qe=new _e({color:10741301,emissive:8702998,emissiveIntensity:1.4,toneMapped:!1}),ze=new zt(new _f(9,.72,12,32),Qe);ze.rotation.x=Math.PI/2,ze.visible=$t,U.add(ze);const Ut=new Ar({color:10741301,transparent:!0,opacity:.25,blending:Er,side:va,depthWrite:!1}),gt=new zt(new vn(1,1.8,58,12,1,!0),Ut);gt.visible=$t,U.add(gt);let ae=null;$t&&(ae=Ws(`🎯 ${t.steps[0].label}`,{bg:"#ecfccb",border:"#65a30d",fg:"#1a2e05",fontSize:26,scaleX:28,scaleY:6.2}),ae.position.set(t.steps[0].x,12.5,t.steps[0].z),U.add(ae));let Y=null;if(i&&i.ghostFrames.length>=2&&$t){Y=dR(i.vehicleId,i.nickname,C);const J=i.ghostFrames[0];Y.position.set(J.x,0,J.z),Y.rotation.y=J.h,U.add(Y)}const Xe=fM(o,C);U.add(Xe.group);const Le=new tT(16707722,8,55,1.5);Le.position.set(0,2.2,8.5),Xe.group.add(Le);const Ie=new zt(new Xs(1.1,2.8,6),new _e({color:10741301,emissive:8702998,emissiveIntensity:1.3,toneMapped:!1}));Ie.rotation.x=Math.PI/2;const Pt=new ra;Pt.add(Ie),Pt.position.set(0,o==="bus"?5.2:4.2,0),Pt.visible=$t,Xe.group.add(Pt);const qe={skyUniforms:T,fog:x,hemi:tt,sun:pt,headlightBeam:Le,renderer:q,bloomPass:X,gradePass:rt,registry:B,groundMat:re,reflectorMat:Re,underglowMat:Xe.underglowMat};M.current=qe,gS(qe,L.current);const Zt=Mr.find(J=>J.id===o)||Mr[0],ce=o==="bus"?.72:.48,A={x:t.startX,z:t.startZ,heading:t.startHeading,speed:0,boostLeft:2.2,stepIdx:0,elapsedMs:0,parcelHeat:100,spills:0,score:0,collectedCount:0,bumpCooldownUntil:0,bumpHop:0,finished:!1},R=[];let ot=.2;const wt={forward:!1,backward:!1,left:!1,right:!1,boost:!1};function Mt(J){const ft=J.key.toLowerCase();(ft==="w"||ft==="arrowup")&&(wt.forward=!0),(ft==="s"||ft==="arrowdown")&&(wt.backward=!0),(ft==="a"||ft==="arrowleft")&&(wt.left=!0),(ft==="d"||ft==="arrowright")&&(wt.right=!0),(ft==="shift"||ft===" ")&&(wt.boost=!0)}function Ot(J){const ft=J.key.toLowerCase();(ft==="w"||ft==="arrowup")&&(wt.forward=!1),(ft==="s"||ft==="arrowdown")&&(wt.backward=!1),(ft==="a"||ft==="arrowleft")&&(wt.left=!1),(ft==="d"||ft==="arrowright")&&(wt.right=!1),(ft==="shift"||ft===" ")&&(wt.boost=!1)}window.addEventListener("keydown",Mt),window.addEventListener("keyup",Ot);function It(){if(!P)return;const J=P.clientWidth||800,ft=Math.max(1,P.clientHeight||500);z.aspect=J/ft,z.updateProjectionMatrix(),q.setSize(J,ft),k.setSize(J,ft),X.resolution.set(J,ft)}window.addEventListener("resize",It),z.position.set(A.x-28,16,A.z),z.lookAt(A.x,1.5,A.z);let _t=performance.now(),xt=0,j=0;function F(){const J=o==="bus"?4.2:2.3;for(const ft of Io){const Rt=ft.w/2+J,Tt=ft.d/2+J,Lt=A.x-ft.x,Vt=A.z-ft.z;if(Math.abs(Lt)<Rt&&Math.abs(Vt)<Tt){const Nt=Rt-Math.abs(Lt),Yt=Tt-Math.abs(Vt);Nt<Yt?A.x+=Lt>=0?Nt:-Nt:A.z+=Vt>=0?Yt:-Yt,A.speed*=-.35}}A.x<Ps.minX?(A.x=Ps.minX,A.speed*=-.3):A.x>Ps.maxX&&(A.x=Ps.maxX,A.speed*=-.3),A.z<Ps.minZ?(A.z=Ps.minZ,A.speed*=-.3):A.z>Ps.maxZ&&(A.z=Ps.maxZ,A.speed*=-.3)}function ut(J){j=requestAnimationFrame(ut);const ft=Math.min(.05,Math.max(.001,(J-_t)/1e3));_t=J;for(const Lt of B.beaconLights){const Vt=.5+.5*Math.sin(J*.007+Lt.phase);Lt.mat.emissiveIntensity=.35+Vt*1.9}if(!y.current&&!A.finished){A.elapsedMs+=ft*1e3;const Lt=h.current,Vt=wt.forward||Lt.forward,Nt=wt.backward||Lt.backward,Yt=wt.left||Lt.left,de=wt.right||Lt.right,Bt=(wt.boost||Lt.boost)&&A.boostLeft>0;Bt&&(A.boostLeft=Math.max(0,A.boostLeft-ft));const Ve=Bt?Zt.maxSpeed*1.45:Zt.maxSpeed,cn=Bt?Zt.accel*1.6:Zt.accel;Vt?A.speed=Math.min(Ve,A.speed+cn*ft):Nt?A.speed=Math.max(-Zt.maxSpeed*.45,A.speed-Zt.accel*1.2*ft):(A.speed*=Math.pow(.18,ft),Math.abs(A.speed)<.2&&(A.speed=0));const Je=Math.min(1,Math.abs(A.speed)/10),ki=A.speed>=-.5?1:-1;Yt&&(A.heading+=Zt.turnSpeed*Je*ki*ft),de&&(A.heading-=Zt.turnSpeed*Je*ki*ft),A.x+=Math.sin(A.heading)*A.speed*ft,A.z+=Math.cos(A.heading)*A.speed*ft,F();const Vn=A.speed/ce*ft;for(const le of Xe.wheels)le.rotation.x+=Vn;Xe.taillightMat.emissiveIntensity=Nt?2.6:1.2;for(const le of Xe.boostFlames)if(le.visible=Bt&&A.speed>4,le.visible){const pn=.8+Math.random()*.55;le.scale.set(1,pn,1)}const oi=-((Yt?1:0)-(de?1:0))*Je*(o==="bike"?.18:.045);Xe.group.rotation.z+=(oi-Xe.group.rotation.z)*Math.min(1,ft*10);const Ni=Math.min(1.45,Math.abs(A.speed)/Zt.maxSpeed),Mi=Math.max(0,(Ni-.35)*.42+(Bt&&Ni>.3?.24:0));rt.uniforms.uBlurStrength.value+=(Mi-rt.uniforms.uBlurStrength.value)*Math.min(1,ft*8),rt.uniforms.uChromatic.value=Bt&&Ni>.3?.0055:.001+Ni*.0015;for(const le of be){if(le.respawnAt>0){J>=le.respawnAt&&(le.respawnAt=0,le.group.visible=!0);continue}le.spinMesh.rotation.y+=ft*2.2,le.spinMesh.position.y=3.2+Math.sin(J*.004)*.35;const pn=A.x-le.spec.x,$e=A.z-le.spec.z;pn*pn+$e*$e<36&&(le.group.visible=!1,le.respawnAt=J+15e3,A.score+=le.spec.points,A.collectedCount+=1,A.boostLeft=Math.min(5,A.boostLeft+le.spec.boost),w.current.onPickup(le.spec))}if(A.bumpHop=Math.max(0,A.bumpHop-ft*2.8),J>=A.bumpCooldownUntil)for(const le of Pp){const pn=Math.abs(A.x-le.x),$e=Math.abs(A.z-le.z);if((le.axis==="ew"?pn<2.2&&$e<7.2:$e<2.2&&pn<7.2)&&Math.abs(A.speed)>8){A.bumpCooldownUntil=J+950;const Sn=Math.abs(A.speed)*1.3>38;A.bumpHop=Sn?.8:.25,Sn?(A.speed*=.72,t.mode==="delivery"&&(A.spills+=1,A.parcelHeat=Math.max(0,A.parcelHeat-16))):t.mode==="delivery"&&(A.score+=25),w.current.onSpeedBump(le,Sn);break}}if(t.mode==="delivery"&&(A.parcelHeat=Math.max(0,A.parcelHeat-ft*1.35)),$t&&(ot+=ft,ot>=.18&&R.length<440&&(ot=0,R.push({t:Math.round(A.elapsedMs),x:Math.round(A.x*10)/10,z:Math.round(A.z*10)/10,h:Math.round(A.heading*100)/100}))),Y&&i&&i.ghostFrames.length>=2){const le=i.ghostFrames;let pn=0;for(;pn<le.length-2&&le[pn+1].t<A.elapsedMs;)pn+=1;const $e=le[pn],mn=le[pn+1]||$e,xn=Math.max(1,mn.t-$e.t),Sn=Math.max(0,Math.min(1,(A.elapsedMs-$e.t)/xn));Y.position.set($e.x+(mn.x-$e.x)*Sn,.05,$e.z+(mn.z-$e.z)*Sn);let wn=mn.h-$e.h;for(;wn>Math.PI;)wn-=Math.PI*2;for(;wn<-Math.PI;)wn+=Math.PI*2;Y.rotation.y=$e.h+wn*Sn}if($t){const le=t.steps[A.stepIdx];if(le){Qe.color.setHex(le.color),Qe.emissive.setHex(le.color),Ut.color.setHex(le.color),ze.position.set(le.x,3+Math.sin(J*.005)*.5,le.z),ze.rotation.z+=ft*1.9,gt.position.set(le.x,29,le.z),ae&&ae.position.set(le.x,12.5+Math.sin(J*.004)*.4,le.z);const pn=Math.atan2(le.x-A.x,le.z-A.z);Pt.rotation.y=pn-A.heading;const $e=A.x-le.x,mn=A.z-le.z;if($e*$e+mn*mn<le.radius*le.radius)if(w.current.onStepReached(A.stepIdx,le),A.stepIdx+=1,A.stepIdx<t.steps.length){const xn=t.steps[A.stepIdx];ae&&(U.remove(ae),ae=Ws(`🎯 ${xn.label}`,{bg:"#ecfccb",border:"#65a30d",fg:"#1a2e05",fontSize:26,scaleX:28,scaleY:6.2}),ae.position.set(xn.x,12.5,xn.z),U.add(ae))}else{A.finished=!0,ze.visible=!1,gt.visible=!1,Pt.visible=!1,ae&&(ae.visible=!1),R.push({t:Math.round(A.elapsedMs),x:Math.round(A.x*10)/10,z:Math.round(A.z*10)/10,h:Math.round(A.heading*100)/100});const xn=t.deadlineSec===0||A.elapsedMs<=t.deadlineSec*1e3,Sn=xn?Math.max(0,Math.round((t.deadlineSec-A.elapsedMs/1e3)*18)):0,wn=t.mode==="delivery"?Math.round(A.parcelHeat*2):0,Di=A.score+(xn?200:50)+Sn+wn;w.current.onFinishErrand({routeId:t.id,errandMode:t.mode,elapsedMs:Math.round(A.elapsedMs),score:Di,collectedCount:A.collectedCount,parcelHeat:Math.round(A.parcelHeat),spills:A.spills,onTime:xn,ghostFrames:R})}}}}else rt.uniforms.uBlurStrength.value=0,rt.uniforms.uChromatic.value=.001;Xe.group.position.set(A.x,A.bumpHop,A.z),Xe.group.rotation.y=A.heading,G.position.set(A.x,0,A.z);const Rt=new et,Tt=new et(A.x,1.8,A.z);if(E.current==="chase"){const Lt=o==="bus"?32:24,Vt=o==="bus"?16:13;Rt.set(A.x-Math.sin(A.heading)*Lt,Vt,A.z-Math.cos(A.heading)*Lt),Tt.set(A.x+Math.sin(A.heading)*10,1.8,A.z+Math.cos(A.heading)*10)}else Rt.set(A.x,95,A.z+60);if(z.position.lerp(Rt,Math.min(1,ft*6.5)),z.lookAt(Tt),k.render(),xt+=ft,xt>=.065){xt=0;let Lt="College Main Ln",Vt=12100;for(const de of Io){const Bt=(A.x-de.x)**2+(A.z-de.z)**2;Bt<Vt&&(Vt=Bt,Lt=de.shortName)}(A.x-22)**2+(A.z-195)**2<98**2?Lt="Mepco Play Ground":A.x>410&&(Lt="Teak & Coconut Grove");const Nt=t.steps[A.stepIdx],Yt=t.deadlineSec>0?Math.max(0,t.deadlineSec-A.elapsedMs/1e3):0;w.current.onHudUpdate({speedKmh:Math.round(Math.abs(A.speed)*1.3),elapsedMs:Math.round(A.elapsedMs),timeLeftSec:Number(Yt.toFixed(1)),boostLeft:Number(A.boostLeft.toFixed(1)),parcelHeat:Math.round(A.parcelHeat),spills:A.spills,stepIndex:A.stepIdx,totalSteps:t.steps.length,nextLabel:Nt?Nt.label:t.mode==="freeroam"?"Free Roam":"Finished!",nearbyLandmark:Lt,score:A.score,collectedCount:A.collectedCount,ghostDeltaMs:i?Math.round(A.elapsedMs-i.elapsedMs):null,x:A.x,z:A.z,heading:A.heading})}}return j=requestAnimationFrame(ut),()=>{cancelAnimationFrame(j),M.current=null,window.removeEventListener("keydown",Mt),window.removeEventListener("keyup",Ot),window.removeEventListener("resize",It),C.dispose(),Ue.dispose(),k.dispose(),q.dispose()}},[o,t,i,d,h]),Z.jsx("div",{ref:b,className:"campus-run-viewport"})}function Po(o){return`${(o/1e3).toFixed(1)}s`}function vR({player:o,avatars:t,branches:i,soundEnabled:s,onRequestProfile:l,onBackHome:c}){var Qe,ze;const[d,h]=he.useState("lobby"),[p,m]=he.useState("bike"),[S,g]=he.useState(gr[0].id),[_,b]=he.useState("chase"),[E,L]=he.useState("sunset"),[y,M]=he.useState(!1),[w,P]=he.useState(!1),[C,B]=he.useState(0),[U,x]=he.useState(null),[T,H]=he.useState(null),I=he.useMemo(()=>gr.find(Ut=>Ut.id===S)||gr[0],[S]),[G,W]=he.useState({speedKmh:0,elapsedMs:0,timeLeftSec:I.deadlineSec,boostLeft:2.2,parcelHeat:100,spills:0,stepIndex:0,totalSteps:I.steps.length,nextLabel:((Qe=I.steps[0])==null?void 0:Qe.label)||"Free Roam",nearbyLandmark:"#1 Admin Block",score:0,collectedCount:0,ghostDeltaMs:null,x:I.startX,z:I.startZ,heading:I.startHeading}),[st,z]=he.useState(null),[q,k]=he.useState(null),[X,rt]=he.useState(gr[0].id),[tt,pt]=he.useState("all"),[bt,Ft]=he.useState([]),[re,O]=he.useState([]),at=he.useRef({forward:!1,backward:!1,left:!1,right:!1,boost:!1}),St=he.useCallback(async(Ut,gt="all")=>{try{const ae=await Lb(Ut,gt);Ft(ae.entries),O(ae.branchStandings||[])}catch{}},[]);he.useEffect(()=>{St(X,tt)},[X,tt,St]),he.useEffect(()=>{if(d!=="driving")return;function Ut(gt){const ae=gt.key.toLowerCase();ae==="p"||ae==="escape"?w?P(!1):M(Y=>!Y):ae==="m"?P(Y=>!Y):ae==="r"&&B(Y=>Y+1)}return window.addEventListener("keydown",Ut),()=>window.removeEventListener("keydown",Ut)},[d,w]);function Dt(Ut){z(Ut),window.setTimeout(()=>{z(gt=>gt===Ut?null:gt)},2400)}const At=he.useCallback(Ut=>{go(s,"correct"),Dt(`${Ut.emoji} ${Ut.label} (+${Ut.points} XP & Nitro!)`)},[s]),kt=he.useCallback((Ut,gt)=>{gt?(go(s,"miss"),Dt(I.mode==="delivery"?`💥 Spilled over ${Ut.label}! Slow below 38 km/h! (-16% Heat)`:`💥 Hit ${Ut.label} fast! Ease off over humps!`)):I.mode==="delivery"&&(go(s,"correct"),Dt(`✨ Smooth over ${Ut.label}! Zero spill (+25 XP)`))},[s,I.mode]),oe=he.useCallback((Ut,gt)=>{go(s,"correct"),Dt(gt.toastText)},[s]),Ct=he.useCallback(async Ut=>{if(go(s,Ut.onTime?"finish":"miss"),k(Ut),h("finished"),!(o!=null&&o.id))return;const gt=Ut.errandMode==="delivery"?`${Ut.parcelHeat}% Hot • ${Ut.spills} spills`:Ut.errandMode==="attendance"?Ut.onTime?"Present":"Late Entry":Ut.onTime?"On-Time Submit":"Late Submit";try{await Pb({playerId:o.id,vehicleId:p,routeId:Ut.routeId,branch:o.branch||"CSE",errandMode:Ut.errandMode,metricLabel:gt,elapsedMs:Ut.elapsedMs,score:Ut.score,collectedCount:Ut.collectedCount,ghostFrames:Ut.ghostFrames}),rt(Ut.routeId),await St(Ut.routeId,tt)}catch{}},[tt,St,o,s,p]);function Xt(Ut,gt=null){const ae=()=>{go(s,"tap"),g(Ut),x(gt),M(!1),P(!1),k(null),B(Y=>Y+1),h("driving")};if(!(o!=null&&o.id)){l(ae);return}ae()}async function Me(Ut){H(Ut.recordId);try{const gt=await Ob(Ut.recordId);Xt(gt.routeId,{recordId:gt.recordId,nickname:gt.nickname,branch:gt.branch,vehicleId:gt.vehicleId,elapsedMs:gt.elapsedMs,ghostFrames:gt.ghostFrames})}catch(gt){Dt(gt instanceof Error?gt.message:"Ghost data unavailable.")}finally{H(null)}}function Qt(Ut,gt){at.current[Ut]=gt}const Ue=I.steps[G.stepIndex],Re=y||w,be=gr.filter(Ut=>Ut.deadlineSec>0);function $t(Ut){return Z.jsxs("svg",{className:Ut?"full-campus-map":"run-minimap",viewBox:"-515 -390 1030 790","aria-label":"Marked Mepco Campus Map",children:[Z.jsx("rect",{x:"-515",y:"-390",width:"1030",height:"790",rx:"22",fill:"#f8fafc"}),Z.jsx("rect",{x:"410",y:"-330",width:"100",height:"660",fill:"#bbf7d0",rx:"10"}),Ut&&Z.jsx("text",{x:"460",y:"-10",fontSize:"14",fontWeight:"800",fill:"#166534",textAnchor:"middle",children:"Teak Grove"}),Tm.map((gt,ae)=>Z.jsx("rect",{x:gt.x-gt.w/2,y:gt.z-gt.d/2,width:gt.w,height:gt.d,fill:"#cbd5e1"},ae)),Z.jsx("ellipse",{cx:"22",cy:"195",rx:"54",ry:"88",fill:"#86efac",stroke:"#fb923c",strokeWidth:"8"}),Ut&&Z.jsx("text",{x:"22",y:"195",fontSize:"15",fontWeight:"800",fill:"#14532d",textAnchor:"middle",children:"Play Ground"}),Io.map(gt=>Z.jsxs("g",{children:[Z.jsx("rect",{x:gt.x-gt.w/2,y:gt.z-gt.d/2,width:gt.w,height:gt.d,rx:"5",fill:gt.id==="canteen"?"#fed7aa":"#e2e8f0",stroke:gt.id==="canteen"?"#ea580c":"#64748b",strokeWidth:"2.5"}),Ut&&Z.jsx("text",{x:gt.x,y:gt.z+4,fontSize:"11",fontWeight:"800",fill:"#0f172a",textAnchor:"middle",children:gt.num})]},gt.id)),Pp.map(gt=>Z.jsx("rect",{x:gt.x-(gt.axis==="ew"?3:8),y:gt.z-(gt.axis==="ew"?8:3),width:gt.axis==="ew"?6:16,height:gt.axis==="ew"?16:6,fill:"#f59e0b",stroke:"#78350f",strokeWidth:"1.5"},gt.id)),Ue&&Z.jsx("circle",{cx:Ue.x,cy:Ue.z,r:Ut?19:24,fill:"#22c55e",stroke:"#ffffff",strokeWidth:"4"}),Z.jsx("circle",{cx:G.x,cy:G.z,r:Ut?15:19,fill:"#ef4444",stroke:"#ffffff",strokeWidth:"4"}),Ut&&Z.jsxs("g",{transform:"translate(330, 355)",children:[Z.jsx("rect",{x:"-12",y:"-22",width:"124",height:"36",rx:"8",fill:"rgba(255,255,255,0.92)",stroke:"#cbd5e1",strokeWidth:"2"}),Z.jsx("line",{x1:"0",y1:"0",x2:"100",y2:"0",stroke:"#0f172a",strokeWidth:"4"}),Z.jsx("text",{x:"50",y:"-7",fontSize:"12",fontWeight:"800",fill:"#0f172a",textAnchor:"middle",children:"100 m"})]})]})}if(d==="lobby"){const Ut=bt.find(gt=>!!gt.hasGhost);return Z.jsxs("div",{style:{maxWidth:940,margin:"0 auto",display:"grid",gap:18},children:[Z.jsxs("div",{className:"card",children:[Z.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10,marginBottom:12},children:[c?Z.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:c,children:[Z.jsx(px,{size:16})," Back"]}):Z.jsx("span",{className:"tag-pill tag-pill-live",children:"● Student Errands 3D"}),Z.jsxs("span",{className:"tag-pill",style:{background:"#ede9fe",borderColor:"#c4b5fd",color:"#5b21b6"},children:["🏛️ Branch: ",(o==null?void 0:o.branch)||"CSE"," • Procedural 3D Campus"]})]}),Z.jsx("h1",{style:{margin:"0 0 6px",fontSize:"clamp(1.65rem, 4vw, 2.2rem)"},children:"🚗 Mepco Campus Run: Errands Rush"}),Z.jsxs("p",{style:{margin:"0 0 16px",color:"var(--text-muted)",fontSize:"0.94rem"},children:["Beat the ",Z.jsx("strong",{children:"8:59 AM professor door-lock"}),", deliver ",Z.jsx("strong",{children:"hot samosas & chai"})," over speed bumps without spilling, grab ",Z.jsx("strong",{children:"Xerox record books"})," before lab deadlines, and race your friends' ",Z.jsx("strong",{children:"3D Ghosts"})," for your branch!"]}),Z.jsxs("div",{className:"field",children:[Z.jsx("span",{className:"field-label",children:"1. Choose Student Errand"}),Z.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(250px, 1fr))",gap:10},children:gr.map(gt=>{const ae=gt.id===S;return Z.jsxs("button",{type:"button",className:`ride-card ${ae?"active":""}`,style:{textAlign:"left",alignItems:"flex-start",borderColor:ae?gt.accent:void 0},onClick:()=>{g(gt.id),gt.deadlineSec>0&&rt(gt.id)},children:[Z.jsxs("div",{style:{display:"flex",justifyContent:"space-between",width:"100%",gap:6,flexWrap:"wrap"},children:[Z.jsx("span",{className:"tag-pill",style:{fontSize:"0.72rem"},children:gt.badge}),gt.deadlineSec>0&&Z.jsxs("span",{className:"tag-pill tag-pill-fun",style:{fontSize:"0.72rem"},children:["⏱️ ",gt.deadlineSec,"s limit"]})]}),Z.jsx("div",{style:{fontWeight:800,fontSize:"0.98rem",marginTop:4},children:gt.title}),Z.jsx("div",{style:{fontSize:"0.79rem",color:"var(--text-muted)",lineHeight:1.35},children:gt.description})]},gt.id)})})]}),Z.jsxs("div",{className:"field",children:[Z.jsx("span",{className:"field-label",children:"2. Pick Your Ride"}),Z.jsx("div",{className:"ride-grid",children:Mr.map(gt=>Z.jsxs("button",{type:"button",className:`ride-card ${p===gt.id?"active":""}`,onClick:()=>m(gt.id),children:[Z.jsx("span",{style:{fontSize:"2rem"},children:gt.emoji}),Z.jsx("div",{style:{fontWeight:800},children:gt.name}),Z.jsx("div",{style:{fontSize:"0.78rem",color:"var(--text-muted)"},children:gt.tagline})]},gt.id))})]}),Z.jsxs("div",{className:"field",children:[Z.jsx("span",{className:"field-label",children:"3. Campus Atmosphere"}),Z.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:8},children:[{id:"day",label:"☀️ Bright Day"},{id:"sunset",label:"🌅 Golden Sunset"},{id:"night",label:"🌙 Neon Night"}].map(gt=>Z.jsx("button",{type:"button",className:`btn btn-sm ${E===gt.id?"btn-purple":"btn-secondary"}`,onClick:()=>L(gt.id),children:gt.label},gt.id))})]}),Z.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:10,marginTop:14},children:[Z.jsxs("button",{type:"button",className:"btn btn-lime",onClick:()=>Xt(I.id,null),children:[Z.jsx(np,{size:18}),"Start ",I.shortLabel]}),I.deadlineSec>0&&X===I.id&&Ut&&Z.jsxs("button",{type:"button",className:"btn btn-purple",disabled:T!==null,onClick:()=>void Me(Ut),children:[Z.jsx(mx,{size:17}),T?"Loading Ghost...":`Race #1 Ghost (${Ut.nickname} • ${Po(Ut.elapsedMs)})`]})]})]}),Z.jsxs("div",{className:"card",children:[Z.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10,marginBottom:12},children:[Z.jsxs("h2",{style:{margin:0,fontSize:"1.25rem",display:"flex",alignItems:"center",gap:8},children:[Z.jsx(Sb,{size:20,color:"#d97706"}),"Department Leaderboards & Ghost Races"]}),Z.jsxs("select",{"aria-label":"Filter by Branch",className:"select",style:{width:"auto",minWidth:160},value:tt,onChange:gt=>pt(gt.target.value),children:[Z.jsx("option",{value:"all",children:"All Branches"}),i.map(gt=>Z.jsxs("option",{value:gt.id,children:[gt.label," Only"]},gt.id))]})]}),Z.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:6,marginBottom:14},children:be.map(gt=>Z.jsx("button",{type:"button",className:`btn btn-sm ${X===gt.id?"btn-primary":"btn-secondary"}`,onClick:()=>rt(gt.id),children:gt.shortLabel},gt.id))}),re.length>0&&Z.jsxs("div",{style:{marginBottom:16},children:[Z.jsxs("div",{style:{fontSize:"0.82rem",fontWeight:800,color:"var(--text-muted)",marginBottom:8},children:["🏛️ Fastest Branch Standings (",(ze=gr.find(gt=>gt.id===X))==null?void 0:ze.shortLabel,")"]}),Z.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(150px, 1fr))",gap:8},children:re.slice(0,4).map(gt=>{const ae=i.find(Y=>Y.id===gt.branch);return Z.jsxs("div",{style:{padding:"10px 12px",borderRadius:12,background:gt.rank===1?"#fef9c3":"#f8fafc",border:`2px solid ${gt.rank===1?"#facc15":"var(--border-card)"}`},children:[Z.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontWeight:800},children:[Z.jsxs("span",{children:["#",gt.rank," ",(ae==null?void 0:ae.label)||gt.branch]}),Z.jsx("span",{style:{color:"#0d9488"},children:Po(gt.bestElapsedMs)})]}),Z.jsxs("div",{style:{fontSize:"0.74rem",color:"var(--text-muted)",marginTop:2},children:[gt.runnersCount," runner",gt.runnersCount===1?"":"s"," • Avg Top 3: ",Po(gt.avgTop3Ms)]})]},gt.branch)})})]}),bt.length===0?Z.jsx("p",{style:{color:"var(--text-muted)",margin:0,fontSize:"0.92rem"},children:"No recorded runs on this route yet — be the first to set a time for your branch and record a 3D Ghost!"}):Z.jsx("div",{className:"lb-list",children:bt.slice(0,12).map(gt=>{const ae=t.find(Xe=>Xe.id===gt.avatarId),Y=Mr.find(Xe=>Xe.id===gt.vehicleId);return Z.jsxs("div",{className:`lb-row ${gt.rank===1?"rank-1":""}`,children:[Z.jsxs("div",{className:"lb-left",children:[Z.jsxs("span",{className:"rank-badge",children:["#",gt.rank]}),Z.jsx("span",{style:{fontSize:"1.35rem"},children:(ae==null?void 0:ae.emoji)||"🦫"}),Z.jsxs("div",{children:[Z.jsxs("div",{style:{fontWeight:800,display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[Z.jsx("span",{children:gt.nickname}),Z.jsx("span",{className:"tag-pill",style:{fontSize:"0.68rem",padding:"1px 7px"},children:gt.branch})]}),Z.jsxs("div",{style:{fontSize:"0.78rem",color:"var(--text-muted)"},children:[Y==null?void 0:Y.emoji," ",Y==null?void 0:Y.name,gt.metricLabel?` • ${gt.metricLabel}`:""]})]})]}),Z.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[Z.jsx("span",{className:"tag-pill",style:{background:"#dcfce7",borderColor:"#86efac",color:"#166534"},children:Po(gt.elapsedMs)}),gt.hasGhost&&Z.jsxs("button",{type:"button",className:"btn btn-purple btn-sm",disabled:T!==null,onClick:()=>void Me(gt),title:"Race against this player's recorded 3D ghost",children:[Z.jsx(mx,{size:14}),T===gt.recordId?"...":"Ghost"]})]})]},gt.recordId)})})]})]})}if(d==="finished"&&q){const Ut=Mr.find(ae=>ae.id===p),gt=bt.find(ae=>ae.playerId===(o==null?void 0:o.id));return Z.jsxs("div",{className:"card",style:{maxWidth:600,margin:"0 auto"},children:[Z.jsx("div",{className:`tag-pill ${q.onTime?"tag-pill-live":"tag-pill-soon"}`,style:{marginBottom:10},children:q.onTime?"✅ Errand Completed In Time!":"⚠️ Arrived After Bell — Still Recorded!"}),Z.jsxs("h2",{style:{margin:"0 0 6px",fontSize:"1.65rem"},children:[Ut==null?void 0:Ut.emoji," ",I.title]}),Z.jsxs("p",{style:{color:"var(--text-muted)",marginTop:0},children:["Representing ",Z.jsx("strong",{children:(o==null?void 0:o.branch)||"CSE"})," • Driver ",Z.jsx("strong",{children:(o==null?void 0:o.nickname)||"Guest"})]}),Z.jsxs("div",{className:"score-breakdown-grid",children:[Z.jsxs("div",{className:"stat-tile",children:[Z.jsx("div",{className:"stat-label",children:"Run Time"}),Z.jsx("div",{className:"stat-val",style:{color:"#0d9488"},children:Po(q.elapsedMs)})]}),q.errandMode==="delivery"&&Z.jsxs("div",{className:"stat-tile",children:[Z.jsx("div",{className:"stat-label",children:"Parcel Heat"}),Z.jsxs("div",{className:"stat-val",style:{color:"#f97316"},children:[q.parcelHeat,"% (",q.spills," spills)"]})]}),Z.jsxs("div",{className:"stat-tile",children:[Z.jsx("div",{className:"stat-label",children:"Errand XP"}),Z.jsxs("div",{className:"stat-val",style:{color:"#8b5cf6"},children:["+",q.score]})]}),gt&&Z.jsxs("div",{className:"stat-tile",children:[Z.jsx("div",{className:"stat-label",children:"Route Rank"}),Z.jsxs("div",{className:"stat-val",style:{color:"#16a34a"},children:["#",gt.rank]})]})]}),Z.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:10,marginTop:14},children:[Z.jsxs("button",{type:"button",className:"btn btn-lime",onClick:()=>Xt(I.id,U),children:[Z.jsx(ip,{size:17})," ",U?"Rematch Ghost":"Race Again"]}),Z.jsx("button",{type:"button",className:"btn btn-secondary",onClick:()=>h("lobby"),children:"Errand Hub & Ranks"})]})]})}return Z.jsxs("div",{className:"campus-run-stage",children:[Z.jsx(gR,{vehicleId:p,route:I,ghostRun:U,cameraStyle:_,lightingVibe:E,paused:Re,resetSignal:C,touchInputRef:at,onHudUpdate:W,onPickup:At,onSpeedBump:kt,onStepReached:oe,onFinishErrand:Ut=>void Ct(Ut)}),Z.jsxs("div",{className:"run-hud-top",children:[Z.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[Z.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>h("lobby"),children:[Z.jsx(px,{size:15})," Exit"]}),Z.jsx("button",{type:"button",className:"icon-btn",onClick:()=>M(Ut=>!Ut),title:"Pause (P)","aria-label":y?"Resume":"Pause",children:y?Z.jsx(np,{size:16}):Z.jsx(pb,{size:16})}),Z.jsx("button",{type:"button",className:"icon-btn",onClick:()=>B(Ut=>Ut+1),title:"Restart (R)","aria-label":"Restart route",children:Z.jsx(ip,{size:16})}),Z.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>b(Ut=>Ut==="chase"?"isometric":"chase"),title:"Switch Camera",children:[Z.jsx(ob,{size:15}),_==="chase"?"3D":"Top"]}),Z.jsx("button",{type:"button",className:"btn btn-purple btn-sm",onClick:()=>L(Ut=>Ut==="day"?"sunset":Ut==="sunset"?"night":"day"),title:"Cycle Sky & Emissive Lighting",children:E==="day"?"☀️ Day":E==="sunset"?"🌅 Sunset":"🌙 Neon"}),Z.jsxs("button",{type:"button",className:"btn btn-primary btn-sm",onClick:()=>P(!0),title:"Marked Campus Map (M)",children:[Z.jsx(db,{size:15})," Map"]})]}),Z.jsx("div",{className:"run-status-pill",style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"},children:I.deadlineSec>0?Z.jsxs(Z.Fragment,{children:[Z.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:4,color:G.timeLeftSec<=10?"#dc2626":"#0f172a",fontWeight:900},children:[Z.jsx(_b,{size:15}),G.timeLeftSec>0?`${G.timeLeftSec.toFixed(1)}s left`:"LATE!"]}),I.mode==="delivery"&&Z.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:4,color:G.parcelHeat<40?"#dc2626":"#ea580c",fontWeight:800},children:[Z.jsx(ub,{size:15})," ",G.parcelHeat,"% Hot"]}),Z.jsxs("span",{children:["🎯 ",G.nextLabel]}),U&&Z.jsxs("span",{style:{color:"#6d28d9",fontWeight:800},children:["👻 vs ",U.nickname," (",Po(U.elapsedMs),")"]})]}):Z.jsxs(Z.Fragment,{children:[Z.jsxs("span",{children:["📍 ",G.nearbyLandmark]}),Z.jsxs("span",{children:["⭐ ",G.score," XP"]})]})}),Z.jsx("button",{type:"button",onClick:()=>P(!0),style:{background:"none",border:"none",padding:0,cursor:"pointer"},title:"Open Full Marked Campus Map (M)",children:$t(!1)})]}),st&&Z.jsx("div",{className:"run-toast",children:st}),w&&Z.jsx("div",{className:"run-pause-overlay",children:Z.jsxs("div",{className:"card",style:{maxWidth:740,width:"100%",padding:16},children:[Z.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10},children:[Z.jsx("h2",{style:{margin:0,fontSize:"1.2rem"},children:"🗺️ Marked Mepco Campus Map (1–36)"}),Z.jsx("button",{type:"button",className:"icon-btn",onClick:()=>P(!1),"aria-label":"Close map",children:Z.jsx(Ab,{size:18})})]}),$t(!0),Z.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:12,marginTop:10,fontSize:"0.78rem",fontWeight:700},children:[Z.jsx("span",{children:"🔴 Your Ride"}),Ue&&Z.jsxs("span",{children:["🟢 Active Target (",Ue.label,")"]}),Z.jsx("span",{children:"🟨 Yellow Speed Bumps"}),Z.jsx("span",{children:"🥤 Canteen Nitro Tokens (#14)"})]})]})}),y&&!w&&Z.jsx("div",{className:"run-pause-overlay",children:Z.jsxs("div",{className:"card",style:{textAlign:"center",maxWidth:340},children:[Z.jsxs("h2",{style:{marginTop:0},children:[Z.jsx(sb,{size:20,style:{verticalAlign:"text-bottom",marginRight:6}}),"Paused"]}),Z.jsxs("p",{style:{color:"var(--text-muted)",fontSize:"0.9rem"},children:["Near: ",G.nearbyLandmark]}),Z.jsxs("div",{style:{display:"grid",gap:10},children:[Z.jsxs("button",{type:"button",className:"btn btn-lime",onClick:()=>M(!1),children:[Z.jsx(np,{size:16})," Resume Errand"]}),Z.jsxs("button",{type:"button",className:"btn btn-secondary",onClick:()=>{B(Ut=>Ut+1),M(!1)},children:[Z.jsx(ip,{size:16})," Restart Run"]}),Z.jsx("button",{type:"button",className:"btn btn-secondary",onClick:()=>h("lobby"),children:"Back to Errands"})]})]})}),Z.jsxs("div",{className:"run-controls-bar",children:[Z.jsxs("div",{className:"touch-pad",children:[Z.jsx("button",{type:"button",className:"touch-btn","aria-label":"Steer Left",onPointerDown:()=>Qt("left",!0),onPointerUp:()=>Qt("left",!1),onPointerLeave:()=>Qt("left",!1),onPointerCancel:()=>Qt("left",!1),children:"◀"}),Z.jsx("button",{type:"button",className:"touch-btn","aria-label":"Steer Right",onPointerDown:()=>Qt("right",!0),onPointerUp:()=>Qt("right",!1),onPointerLeave:()=>Qt("right",!1),onPointerCancel:()=>Qt("right",!1),children:"▶"})]}),Z.jsxs("div",{className:"run-speedo",children:[Z.jsxs("div",{style:{fontFamily:"var(--font-display)",fontSize:"1.1rem",fontWeight:700},children:[G.speedKmh," km/h"]}),Z.jsxs("div",{style:{fontSize:"0.72rem",color:"var(--text-muted)",fontWeight:700},children:["WASD / Arrows • Space Nitro (",G.boostLeft,"s) • Brake <38 over bumps!"]})]}),Z.jsxs("div",{className:"touch-pad",children:[Z.jsx("button",{type:"button",className:"touch-btn touch-boost","aria-label":"Nitro Boost",onPointerDown:()=>Qt("boost",!0),onPointerUp:()=>Qt("boost",!1),onPointerLeave:()=>Qt("boost",!1),onPointerCancel:()=>Qt("boost",!1),children:Z.jsx(Rb,{size:18})}),Z.jsx("button",{type:"button",className:"touch-btn","aria-label":"Brake or Reverse",onPointerDown:()=>Qt("backward",!0),onPointerUp:()=>Qt("backward",!1),onPointerLeave:()=>Qt("backward",!1),onPointerCancel:()=>Qt("backward",!1),children:"▼"}),Z.jsx("button",{type:"button",className:"touch-btn touch-gas","aria-label":"Accelerate",onPointerDown:()=>Qt("forward",!0),onPointerUp:()=>Qt("forward",!1),onPointerLeave:()=>Qt("forward",!1),onPointerCancel:()=>Qt("forward",!1),children:"▲"})]})]})]})}const vS="ct_brainrot_guest_player_v2";function _R(){const[o,t]=he.useState([]),[i,s]=he.useState([{id:"CSE",label:"CSE",color:"#6366f1"},{id:"IT",label:"IT",color:"#0ea5e9"},{id:"AIDS",label:"AI&DS",color:"#8b5cf6"},{id:"ECE",label:"ECE",color:"#14b8a6"},{id:"EEE",label:"EEE",color:"#eab308"},{id:"MECH",label:"Mechanical",color:"#f97316"},{id:"CIVIL",label:"Civil",color:"#0284c7"},{id:"BIOTECH",label:"Biotech",color:"#10b981"},{id:"MCA",label:"MCA / Mgmt",color:"#ec4899"}]),[l,c]=he.useState(()=>{try{const T=localStorage.getItem(vS);if(!T)return null;const H=JSON.parse(T);return H!=null&&H.id&&(H!=null&&H.nickname)&&(H!=null&&H.avatarId)?H:null}catch{return null}}),[d,h]=he.useState(!0),[p,m]=he.useState(!1),[S,g]=he.useState(null),[_,b]=he.useState((l==null?void 0:l.nickname)||""),[E,L]=he.useState((l==null?void 0:l.avatarId)||"chill-capybara"),[y,M]=he.useState((l==null?void 0:l.branch)||"CSE"),[w,P]=he.useState(!1),[C,B]=he.useState(null);he.useEffect(()=>{async function T(){try{const H=await Db();t(H.avatars),Array.isArray(H.branches)&&H.branches.length>0&&s(H.branches)}catch{}}T()},[]);async function U(T){T.preventDefault(),P(!0),B(null);try{const H=await Ub({id:l==null?void 0:l.id,playerToken:l==null?void 0:l.playerToken,nickname:_.trim(),avatarId:E,branch:y,publicDisplayOptIn:!0});c(H.player);try{localStorage.setItem(vS,JSON.stringify(H.player))}catch{}if(m(!1),S){const I=S;g(null),I()}}catch(H){B(H instanceof Error?H.message:"Could not save runner profile.")}finally{P(!1)}}const x=o.find(T=>T.id===(l==null?void 0:l.avatarId));return Z.jsxs("div",{className:"app-shell",children:[Z.jsx("header",{className:"topbar",children:Z.jsxs("div",{className:"container topbar-inner",children:[Z.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[Z.jsx("div",{className:"brand-logo",children:"🏎️"}),Z.jsxs("div",{children:[Z.jsx("div",{className:"brand-title",children:"Mepco Campus Run 3D"}),Z.jsx("div",{className:"brand-sub",children:"Campus Trails '27"})]})]}),Z.jsxs("div",{className:"topbar-actions",children:[Z.jsx("a",{href:"/arcade/",className:"nav-pill",style:{textDecoration:"none"},children:"🕹️ Quiz Arcade"}),Z.jsx("button",{type:"button",className:"icon-btn",onClick:()=>h(T=>!T),"aria-label":d?"Mute sounds":"Enable sounds",children:d?Z.jsx(yb,{size:17,color:"#0d9488"}):Z.jsx(Eb,{size:17})}),Z.jsxs("button",{type:"button",className:"profile-chip",onClick:()=>{var T;b((l==null?void 0:l.nickname)||""),L((l==null?void 0:l.avatarId)||((T=o[0])==null?void 0:T.id)||"chill-capybara"),M((l==null?void 0:l.branch)||"CSE"),g(null),m(!0)},children:[Z.jsx("span",{children:(x==null?void 0:x.emoji)||"🎭"}),Z.jsx("span",{className:"profile-chip-name",children:l?`${l.nickname} (${l.branch||"CSE"})`:"Pick Rider & Branch"})]})]})]})}),Z.jsx("main",{className:"main-content",children:Z.jsx("div",{className:"container",children:Z.jsx(vR,{player:l,avatars:o,branches:i,soundEnabled:d,onRequestProfile:T=>{var H;b((l==null?void 0:l.nickname)||""),L((l==null?void 0:l.avatarId)||((H=o[0])==null?void 0:H.id)||"chill-capybara"),M((l==null?void 0:l.branch)||"CSE"),g(()=>T||null),m(!0)}})})}),p&&Z.jsx("div",{className:"modal-backdrop",role:"dialog","aria-modal":"true",children:Z.jsxs("div",{className:"modal-card",style:{maxWidth:480},children:[Z.jsx("h2",{style:{marginTop:0,marginBottom:6},children:"Choose Rider & Department"}),Z.jsx("p",{style:{marginTop:0,color:"var(--text-muted)",fontSize:"0.88rem"},children:"Represent your branch on Department Leaderboards & Ghost Races!"}),C&&Z.jsx("div",{className:"error-box",children:C}),Z.jsxs("form",{onSubmit:U,children:[Z.jsxs("div",{className:"field",children:[Z.jsx("label",{htmlFor:"runner-name",className:"field-label",children:"Nickname"}),Z.jsx("input",{id:"runner-name",className:"input",value:_,onChange:T=>b(T.target.value),placeholder:"e.g. TurboSiva",maxLength:18,required:!0,autoFocus:!0})]}),Z.jsxs("div",{className:"field",children:[Z.jsx("label",{htmlFor:"runner-branch",className:"field-label",children:"Department / Branch"}),Z.jsx("select",{id:"runner-branch",className:"select",value:y,onChange:T=>M(T.target.value),children:i.map(T=>Z.jsx("option",{value:T.id,children:T.label},T.id))})]}),Z.jsxs("div",{className:"field",children:[Z.jsx("span",{className:"field-label",children:"Character Avatar"}),Z.jsx("div",{className:"avatar-grid",children:o.map(T=>Z.jsxs("button",{type:"button",className:`avatar-tile ${E===T.id?"selected":""}`,onClick:()=>L(T.id),children:[Z.jsx("span",{className:"avatar-emoji",children:T.emoji}),Z.jsx("span",{className:"avatar-name",children:T.label})]},T.id))})]}),Z.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:10},children:[Z.jsx("button",{type:"button",className:"btn btn-secondary",onClick:()=>{m(!1),g(null)},children:"Cancel"}),Z.jsx("button",{type:"submit",className:"btn btn-lime",disabled:w,children:w?"Saving...":"Save & Drive!"})]})]})]})})]})}$y.createRoot(document.getElementById("root")).render(Z.jsx(he.StrictMode,{children:Z.jsx(_R,{})}));
