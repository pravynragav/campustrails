(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const f of l)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const f={};return l.integrity&&(f.integrity=l.integrity),l.referrerPolicy&&(f.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?f.credentials="include":l.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(l){if(l.ep)return;l.ep=!0;const f=i(l);fetch(l.href,f)}})();var Oh={exports:{}},Al={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var O_;function NM(){if(O_)return Al;O_=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(s,l,f){var d=null;if(f!==void 0&&(d=""+f),l.key!==void 0&&(d=""+l.key),"key"in l){f={};for(var h in l)h!=="key"&&(f[h]=l[h])}else f=l;return l=f.ref,{$$typeof:o,type:s,key:d,ref:l!==void 0?l:null,props:f}}return Al.Fragment=t,Al.jsx=i,Al.jsxs=i,Al}var P_;function DM(){return P_||(P_=1,Oh.exports=NM()),Oh.exports}var p=DM(),Ph={exports:{}},gt={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var z_;function LM(){if(z_)return gt;z_=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),S=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),v=Symbol.for("react.view_transition"),E=Symbol.iterator;function T(U){return U===null||typeof U!="object"?null:(U=E&&U[E]||U["@@iterator"],typeof U=="function"?U:null)}var L={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,y={};function A(U,P,ve){this.props=U,this.context=P,this.refs=y,this.updater=ve||L}A.prototype.isReactComponent={},A.prototype.setState=function(U,P){if(typeof U!="object"&&typeof U!="function"&&U!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,U,P,"setState")},A.prototype.forceUpdate=function(U){this.updater.enqueueForceUpdate(this,U,"forceUpdate")};function z(){}z.prototype=A.prototype;function D(U,P,ve){this.props=U,this.context=P,this.refs=y,this.updater=ve||L}var I=D.prototype=new z;I.constructor=D,M(I,A.prototype),I.isPureReactComponent=!0;var O=Array.isArray;function b(){}var w={H:null,A:null,T:null,S:null},H=Object.prototype.hasOwnProperty;function F(U,P,ve){var Re=ve.ref;return{$$typeof:o,type:U,key:P,ref:Re!==void 0?Re:null,props:ve}}function X(U,P){return F(U.type,P,U.props)}function k(U){return typeof U=="object"&&U!==null&&U.$$typeof===o}function oe(U){var P={"=":"=0",":":"=2"};return"$"+U.replace(/[=:]/g,function(ve){return P[ve]})}var V=/\/+/g;function ee(U,P){return typeof U=="object"&&U!==null&&U.key!=null?oe(""+U.key):P.toString(36)}function q(U){switch(U.status){case"fulfilled":return U.value;case"rejected":throw U.reason;default:switch(typeof U.status=="string"?U.then(b,b):(U.status="pending",U.then(function(P){U.status==="pending"&&(U.status="fulfilled",U.value=P)},function(P){U.status==="pending"&&(U.status="rejected",U.reason=P)})),U.status){case"fulfilled":return U.value;case"rejected":throw U.reason}}throw U}function W(U,P,ve,Re,me){var Ue=typeof U;(Ue==="undefined"||Ue==="boolean")&&(U=null);var te=!1;if(U===null)te=!0;else switch(Ue){case"bigint":case"string":case"number":te=!0;break;case"object":switch(U.$$typeof){case o:case t:te=!0;break;case S:return te=U._init,W(te(U._payload),P,ve,Re,me)}}if(te)return me=me(U),te=Re===""?"."+ee(U,0):Re,O(me)?(ve="",te!=null&&(ve=te.replace(V,"$&/")+"/"),W(me,P,ve,"",function(ye){return ye})):me!=null&&(k(me)&&(me=X(me,ve+(me.key==null||U&&U.key===me.key?"":(""+me.key).replace(V,"$&/")+"/")+te)),P.push(me)),1;te=0;var ae=Re===""?".":Re+":";if(O(U))for(var $=0;$<U.length;$++)Re=U[$],Ue=ae+ee(Re,$),te+=W(Re,P,ve,Ue,me);else if($=T(U),typeof $=="function")for(U=$.call(U),$=0;!(Re=U.next()).done;)Re=Re.value,Ue=ae+ee(Re,$++),te+=W(Re,P,ve,Ue,me);else if(Ue==="object"){if(typeof U.then=="function")return W(q(U),P,ve,Re,me);throw P=String(U),Error("Objects are not valid as a React child (found: "+(P==="[object Object]"?"object with keys {"+Object.keys(U).join(", ")+"}":P)+"). If you meant to render a collection of children, use an array instead.")}return te}function se(U,P,ve){if(U==null)return U;var Re=[],me=0;return W(U,Re,"","",function(Ue){return P.call(ve,Ue,me++)}),Re}function K(U){if(U._status===-1){var P=U._result,ve=P();ve.then(function(Re){(U._status===0||U._status===-1)&&(U._status=1,U._result=Re,ve.status===void 0&&(ve.status="fulfilled",ve.value=Re))},function(Re){(U._status===0||U._status===-1)&&(U._status=2,U._result=Re,ve.status===void 0&&(ve.status="rejected",ve.reason=Re))}),U._status===-1&&(U._status=0,U._result=ve)}if(U._status===1)return U._result.default;throw U._result}var re=typeof reportError=="function"?reportError:function(U){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var P=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof U=="object"&&U!==null&&typeof U.message=="string"?String(U.message):String(U),error:U});if(!window.dispatchEvent(P))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",U);return}console.error(U)};function _e(U){var P=w.T,ve={};ve.types=P!==null?P.types:null,w.T=ve;try{var Re=U(),me=w.S;me!==null&&me(ve,Re),typeof Re=="object"&&Re!==null&&typeof Re.then=="function"&&Re.then(b,re)}catch(Ue){re(Ue)}finally{P!==null&&ve.types!==null&&(P.types=ve.types),w.T=P}}function Oe(U){var P=w.T;if(P!==null){var ve=P.types;ve===null?P.types=[U]:ve.indexOf(U)===-1&&ve.push(U)}else _e(Oe.bind(null,U))}var Je={map:se,forEach:function(U,P,ve){se(U,function(){P.apply(this,arguments)},ve)},count:function(U){var P=0;return se(U,function(){P++}),P},toArray:function(U){return se(U,function(P){return P})||[]},only:function(U){if(!k(U))throw Error("React.Children.only expected to receive a single React element child.");return U}};return gt.Activity=_,gt.Children=Je,gt.Component=A,gt.Fragment=i,gt.Profiler=l,gt.PureComponent=D,gt.StrictMode=s,gt.Suspense=m,gt.ViewTransition=v,gt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=w,gt.__COMPILER_RUNTIME={__proto__:null,c:function(U){return w.H.useMemoCache(U)}},gt.addTransitionType=Oe,gt.cache=function(U){return function(){return U.apply(null,arguments)}},gt.cacheSignal=function(){return null},gt.cloneElement=function(U,P,ve){if(U==null)throw Error("The argument must be a React element, but you passed "+U+".");var Re=M({},U.props),me=U.key;if(P!=null)for(Ue in P.key!==void 0&&(me=""+P.key),P)!H.call(P,Ue)||Ue==="key"||Ue==="__self"||Ue==="__source"||Ue==="ref"&&P.ref===void 0||(Re[Ue]=P[Ue]);var Ue=arguments.length-2;if(Ue===1)Re.children=ve;else if(1<Ue){for(var te=Array(Ue),ae=0;ae<Ue;ae++)te[ae]=arguments[ae+2];Re.children=te}return F(U.type,me,Re)},gt.createContext=function(U){return U={$$typeof:d,_currentValue:U,_currentValue2:U,_threadCount:0,Provider:null,Consumer:null},U.Provider=U,U.Consumer={$$typeof:f,_context:U},U},gt.createElement=function(U,P,ve){var Re,me={},Ue=null;if(P!=null)for(Re in P.key!==void 0&&(Ue=""+P.key),P)H.call(P,Re)&&Re!=="key"&&Re!=="__self"&&Re!=="__source"&&(me[Re]=P[Re]);var te=arguments.length-2;if(te===1)me.children=ve;else if(1<te){for(var ae=Array(te),$=0;$<te;$++)ae[$]=arguments[$+2];me.children=ae}if(U&&U.defaultProps)for(Re in te=U.defaultProps,te)me[Re]===void 0&&(me[Re]=te[Re]);return F(U,Ue,me)},gt.createRef=function(){return{current:null}},gt.forwardRef=function(U){return{$$typeof:h,render:U}},gt.isValidElement=k,gt.lazy=function(U){return{$$typeof:S,_payload:{_status:-1,_result:U},_init:K}},gt.memo=function(U,P){return{$$typeof:g,type:U,compare:P===void 0?null:P}},gt.startTransition=_e,gt.unstable_useCacheRefresh=function(){return w.H.useCacheRefresh()},gt.use=function(U){return w.H.use(U)},gt.useActionState=function(U,P,ve){return w.H.useActionState(U,P,ve)},gt.useCallback=function(U,P){return w.H.useCallback(U,P)},gt.useContext=function(U){return w.H.useContext(U)},gt.useDebugValue=function(){},gt.useDeferredValue=function(U,P){return w.H.useDeferredValue(U,P)},gt.useEffect=function(U,P){return w.H.useEffect(U,P)},gt.useEffectEvent=function(U){return w.H.useEffectEvent(U)},gt.useId=function(){return w.H.useId()},gt.useImperativeHandle=function(U,P,ve){return w.H.useImperativeHandle(U,P,ve)},gt.useInsertionEffect=function(U,P){return w.H.useInsertionEffect(U,P)},gt.useLayoutEffect=function(U,P){return w.H.useLayoutEffect(U,P)},gt.useMemo=function(U,P){return w.H.useMemo(U,P)},gt.useOptimistic=function(U,P){return w.H.useOptimistic(U,P)},gt.useReducer=function(U,P,ve){return w.H.useReducer(U,P,ve)},gt.useRef=function(U){return w.H.useRef(U)},gt.useState=function(U){return w.H.useState(U)},gt.useSyncExternalStore=function(U,P,ve){return w.H.useSyncExternalStore(U,P,ve)},gt.useTransition=function(){return w.H.useTransition()},gt.version="19.3.1",gt}var I_;function dm(){return I_||(I_=1,Ph.exports=LM()),Ph.exports}var Me=dm(),zh={exports:{}},Cl={},Ih={exports:{}},Bh={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var B_;function UM(){return B_||(B_=1,(function(o){function t(q,W){var se=q.length;q.push(W);e:for(;0<se;){var K=se-1>>>1,re=q[K];if(0<l(re,W))q[K]=W,q[se]=re,se=K;else break e}}function i(q){return q.length===0?null:q[0]}function s(q){if(q.length===0)return null;var W=q[0],se=q.pop();if(se!==W){q[0]=se;e:for(var K=0,re=q.length,_e=re>>>1;K<_e;){var Oe=2*(K+1)-1,Je=q[Oe],U=Oe+1,P=q[U];if(0>l(Je,se))U<re&&0>l(P,Je)?(q[K]=P,q[U]=se,K=U):(q[K]=Je,q[Oe]=se,K=Oe);else if(U<re&&0>l(P,se))q[K]=P,q[U]=se,K=U;else break e}}return W}function l(q,W){var se=q.sortIndex-W.sortIndex;return se!==0?se:q.id-W.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var m=[],g=[],S=1,_=null,v=3,E=!1,T=!1,L=!1,M=!1,y=typeof setTimeout=="function"?setTimeout:null,A=typeof clearTimeout=="function"?clearTimeout:null,z=typeof setImmediate<"u"?setImmediate:null;function D(q){for(var W=i(g);W!==null;){if(W.callback===null)s(g);else if(W.startTime<=q)s(g),W.sortIndex=W.expirationTime,t(m,W);else break;W=i(g)}}function I(q){if(L=!1,D(q),!T)if(i(m)!==null)T=!0,O||(O=!0,k());else{var W=i(g);W!==null&&ee(I,W.startTime-q)}}var O=!1,b=-1,w=5,H=-1;function F(){return M?!0:!(o.unstable_now()-H<w)}function X(){if(M=!1,O){var q=o.unstable_now();H=q;var W=!0;try{e:{T=!1,L&&(L=!1,A(b),b=-1),E=!0;var se=v;try{t:{for(D(q),_=i(m);_!==null&&!(_.expirationTime>q&&F());){var K=_.callback;if(typeof K=="function"){_.callback=null,v=_.priorityLevel;var re=K(_.expirationTime<=q);if(q=o.unstable_now(),typeof re=="function"){_.callback=re,D(q),W=!0;break t}_===i(m)&&s(m),D(q)}else s(m);_=i(m)}if(_!==null)W=!0;else{var _e=i(g);_e!==null&&ee(I,_e.startTime-q),W=!1}}break e}finally{_=null,v=se,E=!1}W=void 0}}finally{W?k():O=!1}}}var k;if(typeof z=="function")k=function(){z(X)};else if(typeof MessageChannel<"u"){var oe=new MessageChannel,V=oe.port2;oe.port1.onmessage=X,k=function(){V.postMessage(null)}}else k=function(){y(X,0)};function ee(q,W){b=y(function(){q(o.unstable_now())},W)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(q){q.callback=null},o.unstable_forceFrameRate=function(q){0>q||125<q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):w=0<q?Math.floor(1e3/q):5},o.unstable_getCurrentPriorityLevel=function(){return v},o.unstable_next=function(q){switch(v){case 1:case 2:case 3:var W=3;break;default:W=v}var se=v;v=W;try{return q()}finally{v=se}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(q,W){switch(q){case 1:case 2:case 3:case 4:case 5:break;default:q=3}var se=v;v=q;try{return W()}finally{v=se}},o.unstable_scheduleCallback=function(q,W,se){var K=o.unstable_now();switch(typeof se=="object"&&se!==null?(se=se.delay,se=typeof se=="number"&&0<se?K+se:K):se=K,q){case 1:var re=-1;break;case 2:re=250;break;case 5:re=1073741823;break;case 4:re=1e4;break;default:re=5e3}return re=se+re,q={id:S++,callback:W,priorityLevel:q,startTime:se,expirationTime:re,sortIndex:-1},se>K?(q.sortIndex=se,t(g,q),i(m)===null&&q===i(g)&&(L?(A(b),b=-1):L=!0,ee(I,se-K))):(q.sortIndex=re,t(m,q),T||E||(T=!0,O||(O=!0,k()))),q},o.unstable_shouldYield=F,o.unstable_wrapCallback=function(q){var W=v;return function(){var se=v;v=W;try{return q.apply(this,arguments)}finally{v=se}}}})(Bh)),Bh}var F_;function OM(){return F_||(F_=1,Ih.exports=UM()),Ih.exports}var Fh={exports:{}},jn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var H_;function PM(){if(H_)return jn;H_=1;var o=dm();function t(S){var _="https://react.dev/errors/"+S;if(1<arguments.length){_+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)_+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+S+"; visit "+_+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(S,_,v){var E=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:E==null?null:E===d?d:""+E,children:S,containerInfo:_,implementation:v}}var m=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(S,_){if(S==="font")return"";if(typeof _=="string")return _==="use-credentials"?_:""}return jn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,jn.browser=function(S){return{$$typeof:f,_reason:S}},jn.createPortal=function(S,_){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!_||_.nodeType!==1&&_.nodeType!==9&&_.nodeType!==11)throw Error(t(299));return h(S,_,null,v)},jn.flushSync=function(S){var _=m.T,v=s.p;try{if(m.T=null,s.p=2,S)return S()}finally{m.T=_,s.p=v,s.d.f()}},jn.preconnect=function(S,_){typeof S=="string"&&(_?(_=_.crossOrigin,_=typeof _=="string"?_==="use-credentials"?_:"":void 0):_=null,s.d.C(S,_))},jn.prefetchDNS=function(S){typeof S=="string"&&s.d.D(S)},jn.preinit=function(S,_){if(typeof S=="string"&&_&&typeof _.as=="string"){var v=_.as,E=g(v,_.crossOrigin),T=typeof _.integrity=="string"?_.integrity:void 0,L=typeof _.fetchPriority=="string"?_.fetchPriority:void 0;v==="style"?s.d.S(S,typeof _.precedence=="string"?_.precedence:void 0,{crossOrigin:E,integrity:T,fetchPriority:L}):v==="script"&&s.d.X(S,{crossOrigin:E,integrity:T,fetchPriority:L,nonce:typeof _.nonce=="string"?_.nonce:void 0})}},jn.preinitModule=function(S,_){if(typeof S=="string")if(typeof _=="object"&&_!==null){if(_.as==null||_.as==="script"){var v=g(_.as,_.crossOrigin);s.d.M(S,{crossOrigin:v,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}}else _==null&&s.d.M(S)},jn.preload=function(S,_){if(typeof S=="string"&&typeof _=="object"&&_!==null&&typeof _.as=="string"){var v=_.as,E=g(v,_.crossOrigin);s.d.L(S,v,{crossOrigin:E,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,type:typeof _.type=="string"?_.type:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0,referrerPolicy:typeof _.referrerPolicy=="string"?_.referrerPolicy:void 0,imageSrcSet:typeof _.imageSrcSet=="string"?_.imageSrcSet:void 0,imageSizes:typeof _.imageSizes=="string"?_.imageSizes:void 0,media:typeof _.media=="string"?_.media:void 0})}},jn.preloadModule=function(S,_){if(typeof S=="string")if(_){var v=g(_.as,_.crossOrigin);s.d.m(S,{as:typeof _.as=="string"&&_.as!=="script"?_.as:void 0,crossOrigin:v,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}else s.d.m(S)},jn.requestFormReset=function(S){s.d.r(S)},jn.unstable_batchedUpdates=function(S,_){return S(_)},jn.useFormState=function(S,_,v){return m.H.useFormState(S,_,v)},jn.useFormStatus=function(){return m.H.useHostTransitionStatus()},jn.version="19.3.1",jn}var G_;function zM(){if(G_)return Fh.exports;G_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),Fh.exports=PM(),Fh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var k_;function IM(){if(k_)return Cl;k_=1;var o=OM(),t=dm(),i=zM();function s(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function f(e){for(var n=e,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(e=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function d(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function h(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function m(e){if(f(e)!==e)throw Error(s(188))}function g(e){var n=e.alternate;if(!n){if(n=f(e),n===null)throw Error(s(188));return n!==e?null:e}for(var a=e,r=n;;){var c=a.return;if(c===null)break;var u=c.alternate;if(u===null){if(r=c.return,r!==null){a=r;continue}break}if(c.child===u.child){for(u=c.child;u;){if(u===a)return m(c),e;if(u===r)return m(c),n;u=u.sibling}throw Error(s(188))}if(a.return!==r.return)a=c,r=u;else{for(var x=!1,R=c.child;R;){if(R===a){x=!0,a=c,r=u;break}if(R===r){x=!0,r=c,a=u;break}R=R.sibling}if(!x){for(R=u.child;R;){if(R===a){x=!0,a=u,r=c;break}if(R===r){x=!0,r=u,a=c;break}R=R.sibling}if(!x)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?e:n}function S(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=S(e),n!==null)return n;e=e.sibling}return null}function _(e,n,a,r,c,u){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,r,c,u)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&_(e.child,n,a,r,c,u))return!0;e=e.sibling}return!1}function v(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function E(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function T(e){var n=[null,null],a=v(e);return a===null||L(n,e,a.child,{foundSelf:!1}),n}function L(e,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&L(e,n,a.child,r))return!0;a=a.sibling}return!1}function M(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(s(559))}}var y=null,A=null;function z(e,n,a){return e===a?!0:e===n?(y=e,!0):!1}function D(e,n,a){return e===a?(A=e,!1):e===n?(A!==null&&(y=e),!0):!1}function I(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function O(e,n,a){for(var r=0,c=e;c;c=a(c))r++;c=0;for(var u=n;u;u=a(u))c++;for(;0<r-c;)e=a(e),r--;for(;0<c-r;)n=a(n),c--;for(;r--;){if(e===n||n!==null&&e===n.alternate)return e;e=a(e),n=a(n)}return null}var b=Object.assign,w=Symbol.for("react.element"),H=Symbol.for("react.transitional.element"),F=Symbol.for("react.portal"),X=Symbol.for("react.fragment"),k=Symbol.for("react.strict_mode"),oe=Symbol.for("react.profiler"),V=Symbol.for("react.consumer"),ee=Symbol.for("react.context"),q=Symbol.for("react.forward_ref"),W=Symbol.for("react.suspense"),se=Symbol.for("react.suspense_list"),K=Symbol.for("react.memo"),re=Symbol.for("react.lazy"),_e=Symbol.for("react.activity"),Oe=Symbol.for("react.legacy_hidden"),Je=Symbol.for("react.memo_cache_sentinel"),U=Symbol.for("react.view_transition"),P=Symbol.for("react.recoverable"),ve=Symbol.iterator;function Re(e){return e===null||typeof e!="object"?null:(e=ve&&e[ve]||e["@@iterator"],typeof e=="function"?e:null)}var me=Symbol.for("react.client.reference");function Ue(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===me?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case X:return"Fragment";case oe:return"Profiler";case k:return"StrictMode";case W:return"Suspense";case se:return"SuspenseList";case _e:return"Activity";case U:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case F:return"Portal";case ee:return e.displayName||"Context";case V:return(e._context.displayName||"Context")+".Consumer";case q:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case K:return n=e.displayName||null,n!==null?n:Ue(e.type)||"Memo";case re:n=e._payload,e=e._init;try{return Ue(e(n))}catch{}}return null}var te=Array.isArray,ae=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,$=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ye={pending:!1,data:null,method:null,action:null},ke=[],we=-1;function Ne(e){return{current:e}}function lt(e){0>we||(e.current=ke[we],ke[we]=null,we--)}function it(e,n){we++,ke[we]=e.current,e.current=n}var mt=Ne(null),St=Ne(null),Ot=Ne(null),rn=Ne(null);function tn(e,n){switch(it(Ot,n),it(St,e),it(mt,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?Vv(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=Vv(n),e=jv(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}lt(mt),it(mt,e)}function Q(){lt(mt),lt(St),lt(Ot)}function Nn(e){var n=e.memoizedState;n!==null&&(Jr._currentValue=n.memoizedState,it(rn,e)),n=mt.current;var a=jv(n,e.type);n!==a&&(it(St,e),it(mt,a))}function Vt(e){St.current===e&&(lt(mt),lt(St)),rn.current===e&&(lt(rn),Jr._currentValue=ye)}var jt,Ve;function ot(e){if(jt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);jt=n&&n[1]||"",Ve=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+jt+e+Ve}var nt=!1;function Ke(e,n){if(!e||nt)return"";nt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var Ae=function(){throw Error()};if(Object.defineProperty(Ae.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Ae,[])}catch(qe){var J=qe}Reflect.construct(e,[],Ae)}else{try{Ae.call()}catch(qe){J=qe}Ae=!1;try{var he=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),Ae=!0,new e}finally{Ae&&(he!==void 0?Object.defineProperty(e.prototype,"props",he):delete e.prototype.props)}}}else{try{throw Error()}catch(qe){J=qe}(Ae=e())&&typeof Ae.catch=="function"&&Ae.catch(function(){})}}catch(qe){if(qe&&J&&typeof qe.stack=="string")return[qe.stack,J.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=r.DetermineComponentFrameRoot(),x=u[0],R=u[1];if(x&&R){var G=x.split(`
`),ie=R.split(`
`);for(c=r=0;r<G.length&&!G[r].includes("DetermineComponentFrameRoot");)r++;for(;c<ie.length&&!ie[c].includes("DetermineComponentFrameRoot");)c++;if(r===G.length||c===ie.length)for(r=G.length-1,c=ie.length-1;1<=r&&0<=c&&G[r]!==ie[c];)c--;for(;1<=r&&0<=c;r--,c--)if(G[r]!==ie[c]){if(r!==1||c!==1)do if(r--,c--,0>c||G[r]!==ie[c]){var pe=`
`+G[r].replace(" at new "," at ");return e.displayName&&pe.includes("<anonymous>")&&(pe=pe.replace("<anonymous>",e.displayName)),pe}while(1<=r&&0<=c);break}}}finally{nt=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?ot(a):""}function B(e,n){switch(e.tag){case 26:case 27:case 5:return ot(e.type);case 16:return ot("Lazy");case 13:return e.child!==n&&n!==null?ot("Suspense Fallback"):ot("Suspense");case 19:return ot("SuspenseList");case 0:case 15:return Ke(e.type,!1);case 11:return Ke(e.type.render,!1);case 1:return Ke(e.type,!0);case 31:return ot("Activity");case 30:return ot("ViewTransition");default:return""}}function C(e){try{var n="",a=null;do n+=B(e,a),a=e,e=e.return;while(e);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var le=Object.prototype.hasOwnProperty,Le=o.unstable_scheduleCallback,Ce=o.unstable_cancelCallback,Be=o.unstable_shouldYield,je=o.unstable_requestPaint,xe=o.unstable_now,Ee=o.unstable_getCurrentPriorityLevel,Fe=o.unstable_ImmediatePriority,j=o.unstable_UserBlockingPriority,be=o.unstable_NormalPriority,Se=o.unstable_LowPriority,He=o.unstable_IdlePriority,Pe=o.log,Ge=o.unstable_setDisableYieldValue,rt=null,ft=null;function De(e){if(typeof Pe=="function"&&Ge(e),ft&&typeof ft.setStrictMode=="function")try{ft.setStrictMode(rt,e)}catch{}}var $e=Math.clz32?Math.clz32:Xt,yt=Math.log,Ye=Math.LN2;function Xt(e){return e>>>=0,e===0?32:31-(yt(e)/Ye|0)|0}var un=256,ui=262144,Ls=4194304;function Bi(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function fr(e,n,a){var r=e.pendingLanes;if(r===0)return 0;var c=0,u=e.suspendedLanes,x=e.pingedLanes;e=e.warmLanes;var R=r&134217727;return R!==0?(r=R&~u,r!==0?c=Bi(r):(x&=R,x!==0?c=Bi(x):a||(a=R&~e,a!==0&&(c=Bi(a))))):(R=r&~u,R!==0?c=Bi(R):x!==0?c=Bi(x):a||(a=r&~e,a!==0&&(c=Bi(a)))),c===0?0:n!==0&&n!==c&&(n&u)===0&&(u=c&-c,a=n&-n,u>=a||u===32&&(a&4194048)!==0)?n:c}function Va(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function Uo(e,n){(n&8)!==0&&(n|=n&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=n;0<a;){var r=31-$e(a),c=1<<r;n|=e[r],a&=~c}return n}function _a(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function dr(){var e=Ls;return Ls<<=1,(Ls&62914560)===0&&(Ls=4194304),e}function hr(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function ja(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function pr(e,n,a,r,c,u){var x=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var R=e.entanglements,G=e.expirationTimes,ie=e.hiddenUpdates;for(a=x&~a;0<a;){var pe=31-$e(a),Ae=1<<pe;R[pe]=0,G[pe]=-1;var J=ie[pe];if(J!==null)for(ie[pe]=null,pe=0;pe<J.length;pe++){var he=J[pe];he!==null&&(he.lane&=-536870913)}a&=~Ae}r!==0&&Oo(e,r,0),u!==0&&c===0&&e.tag!==0&&(e.suspendedLanes|=u&~(x&~n))}function Oo(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var r=31-$e(n);e.entangledLanes|=n,e.entanglements[r]=e.entanglements[r]|1073741824|a&261930}function Po(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var r=31-$e(a),c=1<<r;c&n|e[r]&n&&(e[r]|=n),a&=~c}}function Xa(e,n){var a=n&-n;return a=(a&42)!==0?1:zo(a),(a&(e.suspendedLanes|n))!==0?0:a}function zo(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function mr(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Io(){var e=$.p;return e!==0?e:(e=window.event,e===void 0?32:C_(e.type))}function Zl(e,n){var a=$.p;try{return $.p=e,n()}finally{$.p=a}}var Fi=Math.random().toString(36).slice(2),En="__reactFiber$"+Fi,Bn="__reactProps$"+Fi,N="__reactContainer$"+Fi,Y="__reactEvents$"+Fi,ge="__reactListeners$"+Fi,fe="__reactHandles$"+Fi,de="__reactResources$"+Fi,ze="__reactMarker$"+Fi,Qe="__reactLoad$"+Fi;function Ie(e){delete e[En],delete e[Bn],delete e[ge],delete e[fe]}function We(e){var n;if(n=e[En])return n;for(var a=e.parentNode;a;){if(n=a[N]||a[En]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=o_(e);e!==null;){if(a=e[En])return a;e=o_(e)}return n}e=a,a=e.parentNode}return null}function tt(e){if(e=e[En]||e[N]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function dt(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(s(33))}function Mt(e){var n=e[de];return n||(n=e[de]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Xe(e){e[ze]=!0}function Ct(e){e[Qe]=void 0}var fn=new Set,Zt={};function It(e,n){dn(e,n),dn(e+"Capture",n)}function dn(e,n){for(Zt[e]=n,e=0;e<n.length;e++)fn.add(n[e])}var at=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Dn={},Ht={};function xa(e){return le.call(Ht,e)?!0:le.call(Dn,e)?!1:at.test(e)?Ht[e]=!0:(Dn[e]=!0,!1)}var pt=!1;function Us(){var e=pt;return pt=!1,e}function fi(e,n,a){if(xa(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,a)}}function bi(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,a)}}function bt(e,n,a,r){if(r===null)e.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,r)}}function Wt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ni(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function on(e,n,a){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var c=r.get,u=r.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return c.call(this)},set:function(x){a=""+x,u.call(this,x)}}),Object.defineProperty(e,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(x){a=""+x},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function mn(e){if(!e._valueTracker){var n=ni(e)?"checked":"value";e._valueTracker=on(e,n,""+e[n])}}function Ei(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return e&&(r=ni(e)?e.checked?"true":"false":e.value),e=r,e!==a?(n.setValue(e),!0):!1}var Kl=/[\n"\\]/g;function Ti(e){return e.replace(Kl,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function ff(e,n,a,r,c,u,x,R){e.name="",x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?e.type=x:e.removeAttribute("type"),n!=null?x==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+Wt(n)):e.value!==""+Wt(n)&&(e.value=""+Wt(n)):x!=="submit"&&x!=="reset"||e.removeAttribute("value"),n!=null?x==="number"&&e.value==n?df(e,Wt(e.value)):df(e,Wt(n)):a!=null?df(e,Wt(a)):r!=null&&e.removeAttribute("value"),c==null&&u!=null&&(e.defaultChecked=!!u),c!=null&&(e.checked=c&&typeof c!="function"&&typeof c!="symbol"),R!=null&&typeof R!="function"&&typeof R!="symbol"&&typeof R!="boolean"?e.name=""+Wt(R):e.removeAttribute("name")}function Lm(e,n,a,r,c,u,x,R){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(e.type=u),n!=null||a!=null){if(!(u!=="submit"&&u!=="reset"||n!=null)){mn(e);return}a=a!=null?""+Wt(a):"",n=n!=null?""+Wt(n):a,R||n===e.value||(e.value=n),e.defaultValue=n}r=r??c,r=typeof r!="function"&&typeof r!="symbol"&&!!r,e.checked=R?e.checked:!!r,e.defaultChecked=!!r,x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"&&(e.name=x),mn(e)}function df(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function gr(e,n,a,r){if(e=e.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<e.length;a++)c=n.hasOwnProperty("$"+e[a].value),e[a].selected!==c&&(e[a].selected=c),c&&r&&(e[a].defaultSelected=!0)}else{for(a=""+Wt(a),n=null,c=0;c<e.length;c++){if(e[c].value===a){e[c].selected=!0,r&&(e[c].defaultSelected=!0);return}n!==null||e[c].disabled||(n=e[c])}n!==null&&(n.selected=!0)}}function Um(e,n,a){if(n!=null&&(n=""+Wt(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+Wt(a):""}function Om(e,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(te(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=Wt(n),e.defaultValue=a,r=e.textContent,r===a&&r!==""&&r!==null&&(e.value=r),mn(e)}function vr(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var JS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Pm(e,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":r?e.setProperty(n,a):typeof a!="number"||a===0||JS.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function zm(e,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(e=e.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?e.setProperty(r,""):r==="float"?e.cssFloat="":e[r]="",pt=!0);for(var c in n)r=n[c],n.hasOwnProperty(c)&&a[c]!==r&&(Pm(e,c,r),pt=!0)}else for(var u in n)n.hasOwnProperty(u)&&Pm(e,u,n[u])}function hf(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var $S=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),ey=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ql(e){return ey.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function $i(){}var pf=null;function mf(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var _r=null,xr=null;function Im(e){var n=tt(e);if(n&&(e=n.stateNode)){var a=e[Bn]||null;e:switch(e=n.stateNode,n.type){case"input":if(ff(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Ti(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==e&&r.form===e.form){var c=r[Bn]||null;if(!c)throw Error(s(90));ff(r,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===e.form&&Ei(r)}break e;case"textarea":Um(e,a.value,a.defaultValue);break e;case"select":n=a.value,n!=null&&gr(e,!!a.multiple,n,!1)}}}var gf=!1;function Bm(e,n,a){if(gf)return e(n,a);gf=!0;try{var r=e(n);return r}finally{if(gf=!1,(_r!==null||xr!==null)&&(Qc(),_r&&(n=_r,e=xr,xr=_r=null,Im(n),e)))for(n=0;n<e.length;n++)Im(e[n])}}function Bo(e,n){var a=e.stateNode;if(a===null)return null;var r=a[Bn]||null;if(r===null)return null;a=r[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var Sa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),vf=!1;if(Sa)try{var Fo={};Object.defineProperty(Fo,"passive",{get:function(){vf=!0}}),window.addEventListener("test",Fo,Fo),window.removeEventListener("test",Fo,Fo)}catch{vf=!1}var Wa=null,_f=null,Jl=null;function Fm(){if(Jl)return Jl;var e,n=_f,a=n.length,r,c="value"in Wa?Wa.value:Wa.textContent,u=c.length;for(e=0;e<a&&n[e]===c[e];e++);var x=a-e;for(r=1;r<=x&&n[a-r]===c[u-r];r++);return Jl=c.slice(e,1<r?1-r:void 0)}function $l(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function ec(){return!0}function Hm(){return!1}function Kn(e){function n(a,r,c,u,x){this._reactName=a,this._targetInst=c,this.type=r,this.nativeEvent=u,this.target=x,this.currentTarget=null;for(var R in e)e.hasOwnProperty(R)&&(a=e[R],this[R]=a?a(u):u[R]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?ec:Hm,this.isPropagationStopped=Hm,this}return b(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=ec)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=ec)},persist:function(){},isPersistent:ec}),n}var qa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},tc=Kn(qa),Ho=b({},qa,{view:0,detail:0}),ty=Kn(Ho),xf,Sf,Go,nc=b({},Ho,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Mf,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Go&&(Go&&e.type==="mousemove"?(xf=e.screenX-Go.screenX,Sf=e.screenY-Go.screenY):Sf=xf=0,Go=e),xf)},movementY:function(e){return"movementY"in e?e.movementY:Sf}}),Gm=Kn(nc),ny=b({},nc,{dataTransfer:0}),iy=Kn(ny),ay=b({},Ho,{relatedTarget:0}),yf=Kn(ay),sy=b({},qa,{animationName:0,elapsedTime:0,pseudoElement:0}),ry=Kn(sy),oy=b({},qa,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),ly=Kn(oy),cy=b({},qa,{data:0}),km=Kn(cy),uy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},fy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},dy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function hy(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=dy[e])?!!n[e]:!1}function Mf(){return hy}var py=b({},Ho,{key:function(e){if(e.key){var n=uy[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=$l(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?fy[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Mf,charCode:function(e){return e.type==="keypress"?$l(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?$l(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),my=Kn(py),gy=b({},nc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Vm=Kn(gy),vy=b({},qa,{submitter:0}),_y=Kn(vy),xy=b({},Ho,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Mf}),Sy=Kn(xy),yy=b({},qa,{propertyName:0,elapsedTime:0,pseudoElement:0}),My=Kn(yy),by=b({},nc,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Ey=Kn(by),Ty=b({},qa,{newState:0,oldState:0,source:0}),Ay=Kn(Ty),Cy=[9,13,27,32],bf=Sa&&"CompositionEvent"in window,ko=null;Sa&&"documentMode"in document&&(ko=document.documentMode);var Ry=Sa&&"TextEvent"in window&&!ko,jm=Sa&&(!bf||ko&&8<ko&&11>=ko),Xm=" ",Wm=!1;function qm(e,n){switch(e){case"keyup":return Cy.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ym(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Sr=!1;function wy(e,n){switch(e){case"compositionend":return Ym(n);case"keypress":return n.which!==32?null:(Wm=!0,Xm);case"textInput":return e=n.data,e===Xm&&Wm?null:e;default:return null}}function Ny(e,n){if(Sr)return e==="compositionend"||!bf&&qm(e,n)?(e=Fm(),Jl=_f=Wa=null,Sr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return jm&&n.locale!=="ko"?null:n.data;default:return null}}var Dy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Zm(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!Dy[e.type]:n==="textarea"}function Km(e,n,a,r){_r?xr?xr.push(r):xr=[r]:_r=r,n=iu(n,"onChange"),0<n.length&&(a=new tc("onChange","change",null,a,r),e.push({event:a,listeners:n}))}var Vo=null,jo=null;function Ly(e){Iv(e,0)}function ic(e){var n=dt(e);if(Ei(n))return e}function Qm(e,n){if(e==="change")return n}var Jm=!1;if(Sa){var Ef;if(Sa){var Tf="oninput"in document;if(!Tf){var $m=document.createElement("div");$m.setAttribute("oninput","return;"),Tf=typeof $m.oninput=="function"}Ef=Tf}else Ef=!1;Jm=Ef&&(!document.documentMode||9<document.documentMode)}function e0(){Vo&&(Vo.detachEvent("onpropertychange",t0),jo=Vo=null)}function t0(e){if(e.propertyName==="value"&&ic(jo)){var n=[];Km(n,jo,e,mf(e)),Bm(Ly,n)}}function Uy(e,n,a){e==="focusin"?(e0(),Vo=n,jo=a,Vo.attachEvent("onpropertychange",t0)):e==="focusout"&&e0()}function Oy(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ic(jo)}function Py(e,n){if(e==="click")return ic(n)}function zy(e,n){if(e==="input"||e==="change")return ic(n)}function Iy(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var di=typeof Object.is=="function"?Object.is:Iy;function Xo(e,n){if(di(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var c=a[r];if(!le.call(n,c)||!di(e[c],n[c]))return!1}return!0}function Af(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function n0(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function i0(e,n){var a=n0(e);e=0;for(var r;a;){if(a.nodeType===3){if(r=e+a.textContent.length,e<=n&&r>=n)return{node:a,offset:n-e};e=r}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=n0(a)}}function a0(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?a0(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function s0(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Af(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=Af(e.document)}return n}function Cf(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var By=Sa&&"documentMode"in document&&11>=document.documentMode,yr=null,Rf=null,Wo=null,wf=!1;function r0(e,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;wf||yr==null||yr!==Af(r)||(r=yr,"selectionStart"in r&&Cf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Wo&&Xo(Wo,r)||(Wo=r,r=iu(Rf,"onSelect"),0<r.length&&(n=new tc("onSelect","select",null,n,a),e.push({event:n,listeners:r}),n.target=yr)))}function Os(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var Mr={animationend:Os("Animation","AnimationEnd"),animationiteration:Os("Animation","AnimationIteration"),animationstart:Os("Animation","AnimationStart"),transitionrun:Os("Transition","TransitionRun"),transitionstart:Os("Transition","TransitionStart"),transitioncancel:Os("Transition","TransitionCancel"),transitionend:Os("Transition","TransitionEnd")},Nf={},o0={};Sa&&(o0=document.createElement("div").style,"AnimationEvent"in window||(delete Mr.animationend.animation,delete Mr.animationiteration.animation,delete Mr.animationstart.animation),"TransitionEvent"in window||delete Mr.transitionend.transition);function Ps(e){if(Nf[e])return Nf[e];if(!Mr[e])return e;var n=Mr[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in o0)return Nf[e]=n[a];return e}var l0=Ps("animationend"),c0=Ps("animationiteration"),u0=Ps("animationstart"),Fy=Ps("transitionrun"),Hy=Ps("transitionstart"),Gy=Ps("transitioncancel"),f0=Ps("transitionend"),d0=new Map,Df="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Df.push("scrollEnd");function Hi(e,n){d0.set(e,n),It(n,[e])}var ky=0;function ya(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=ji.identifierPrefix;var a=ky++;return e="_"+e+"t_"+a.toString(32)+"_",n.autoName=e}function h0(e){if(e==null||typeof e=="string")return e;var n=null,a=kr;if(a!==null)for(var r=0;r<a.length;r++){var c=e[a[r]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??e.default}function Ma(e,n){return e=h0(e),n=h0(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var ac=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Ai=[],br=0,Lf=0;function sc(){for(var e=br,n=Lf=br=0;n<e;){var a=Ai[n];Ai[n++]=null;var r=Ai[n];Ai[n++]=null;var c=Ai[n];Ai[n++]=null;var u=Ai[n];if(Ai[n++]=null,r!==null&&c!==null){var x=r.pending;x===null?c.next=c:(c.next=x.next,x.next=c),r.pending=c}u!==0&&p0(a,c,u)}}function rc(e,n,a,r){Ai[br++]=e,Ai[br++]=n,Ai[br++]=a,Ai[br++]=r,Lf|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Uf(e,n,a,r){return rc(e,n,a,r),oc(e)}function zs(e,n){return rc(e,null,null,n),oc(e)}function p0(e,n,a){e.lanes|=a;var r=e.alternate;r!==null&&(r.lanes|=a);for(var c=!1,u=e.return;u!==null;)u.childLanes|=a,r=u.alternate,r!==null&&(r.childLanes|=a),u.tag===22&&(e=u.stateNode,e===null||e._visibility&1||(c=!0)),e=u,u=u.return;return e.tag===3?(u=e.stateNode,c&&n!==null&&(c=31-$e(a),e=u.hiddenUpdates,r=e[c],r===null?e[c]=[n]:r.push(n),n.lane=a|536870912),u):null}function oc(e){if(50<pl)throw pl=0,Kc=null,Error(s(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var Er={};function Vy(e,n,a,r){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ii(e,n,a,r){return new Vy(e,n,a,r)}function Of(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ba(e,n){var a=e.alternate;return a===null?(a=ii(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function m0(e,n){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function lc(e,n,a,r,c,u){var x=0;if(r=e,typeof r=="function")Of(r)&&(x=1);else if(typeof r=="string")x=vM(e,a,mt.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(r){case _e:return e=ii(31,a,n,c),e.elementType=_e,e.lanes=u,e;case X:return Is(a.children,c,u,n);case k:x=8,c|=24;break;case oe:return e=ii(12,a,n,c|2),e.elementType=oe,e.lanes=u,e;case W:return e=ii(13,a,n,c),e.elementType=W,e.lanes=u,e;case se:return e=ii(19,a,n,c),e.elementType=se,e.lanes=u,e;case Oe:case U:return e=c|32,e=ii(30,a,n,e),e.elementType=U,e.lanes=u,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case ee:x=10;break e;case V:x=9;break e;case q:x=11;break e;case K:x=14;break e;case re:x=16,r=null;break e}x=29,a=Error(s(130,e===null?"null":typeof e,"")),r=null}return n=ii(x,a,n,c),n.elementType=e,n.type=r,n.lanes=u,n}function Is(e,n,a,r){return e=ii(7,e,r,n),e.lanes=a,e}function Pf(e,n,a){return e=ii(6,e,null,n),e.lanes=a,e}function g0(e){var n=ii(18,null,null,0);return n.stateNode=e,n}function zf(e,n,a){return n=ii(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var v0=new WeakMap;function Ci(e,n){if(typeof e=="object"&&e!==null){var a=v0.get(e);return a!==void 0?a:(n={value:e,source:n,stack:C(n)},v0.set(e,n),n)}return{value:e,source:n,stack:C(n)}}var Tr=[],Ar=0,cc=null,qo=0,Ri=[],wi=0,Ya=null,ea=1,ta="";function Ea(e,n){Tr[Ar++]=qo,Tr[Ar++]=cc,cc=e,qo=n}function _0(e,n,a){Ri[wi++]=ea,Ri[wi++]=ta,Ri[wi++]=Ya,Ya=e;var r=ea;e=ta;var c=32-$e(r)-1;r&=~(1<<c),a+=1;var u=32-$e(n)+c;if(30<u){var x=c-c%5;u=(r&(1<<x)-1).toString(32),r>>=x,c-=x,ea=1<<32-$e(n)+c|a<<c|r,ta=u+e}else ea=1<<u|a<<c|r,ta=e}function uc(e){e.return!==null&&(Ea(e,1),_0(e,1,0))}function If(e){for(;e===cc;)cc=Tr[--Ar],Tr[Ar]=null,qo=Tr[--Ar],Tr[Ar]=null;for(;e===Ya;)Ya=Ri[--wi],Ri[wi]=null,ta=Ri[--wi],Ri[wi]=null,ea=Ri[--wi],Ri[wi]=null}function x0(e,n){Ri[wi++]=ea,Ri[wi++]=ta,Ri[wi++]=Ya,ea=n.id,ta=n.overflow,Ya=e}var Ln=null,an=null,Rt=!1,Za=null,Ni=!1,Bf=Error(s(519));function Ka(e){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Yo(Ci(n,e)),Bf}function S0(e){var n=e.stateNode,a=e.type,r=e.memoizedProps;switch(n[En]=e,n[Bn]=r,a){case"dialog":Dt("cancel",n),Dt("close",n);break;case"iframe":case"object":case"embed":Dt("load",n);break;case"video":case"audio":for(a=0;a<gl.length;a++)Dt(gl[a],n);break;case"source":Dt("error",n);break;case"img":case"image":case"link":Dt("error",n),Dt("load",n);break;case"details":Dt("toggle",n);break;case"input":Dt("invalid",n),Lm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Dt("invalid",n);break;case"textarea":Dt("invalid",n),Om(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||Gv(n.textContent,a)?(r.popover!=null&&(Dt("beforetoggle",n),Dt("toggle",n)),r.onScroll!=null&&Dt("scroll",n),r.onScrollEnd!=null&&Dt("scrollend",n),r.onClick!=null&&(n.onclick=$i),n=!0):n=!1,n||Ka(e,!0)}function fc(e){for(Ln=e.return;Ln;)switch(Ln.tag){case 5:case 31:case 13:Ni=!1;return;case 27:case 3:Ni=!0;return;default:Ln=Ln.return}}function Cr(e){if(e!==Ln)return!1;if(!Rt)return fc(e),Rt=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||ph(e.type,e.memoizedProps)),a=!a),a&&an&&Ka(e),fc(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));an=r_(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));an=r_(e)}else n===27?(n=an,ds(e.type)?(e=bh,bh=null,an=e):an=n):an=Ln?Li(e.stateNode.nextSibling):null;return!0}function Bs(){an=Ln=null,Rt=!1}function Ff(){var e=Za;return e!==null&&(ri===null?ri=e:ri.push.apply(ri,e),Za=null),e}function Yo(e){Za===null?Za=[e]:Za.push(e)}var Hf=Ne(null),Fs=null,Ta=null;function Qa(e,n,a){it(Hf,n._currentValue),n._currentValue=a}function Aa(e){e._currentValue=Hf.current,lt(Hf)}function dc(e,n,a){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===a)break;e=e.return}}function Gf(e,n,a,r){var c=e.child;for(c!==null&&(c.return=e);c!==null;){var u=c.dependencies;if(u!==null){var x=c.child;u=u.firstContext;e:for(;u!==null;){var R=u;u=c;for(var G=0;G<n.length;G++)if(R.context===n[G]){u.lanes|=a,R=u.alternate,R!==null&&(R.lanes|=a),dc(u.return,a,e),r||(x=null);break e}u=R.next}}else if(c.tag===18){if(x=c.return,x===null)throw Error(s(341));x.lanes|=a,u=x.alternate,u!==null&&(u.lanes|=a),dc(x,a,e),x=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,x=c.alternate,x!==null&&(x.lanes|=a),dc(c.return,a,e),x=c.child,x=x!==null?x.sibling:null):x=c.child;if(x!==null)x.return=c;else for(x=c;x!==null;){if(x===e){x=null;break}if(c=x.sibling,c!==null){c.return=x.return,x=c;break}x=x.return}c=x}}function Hs(e,n,a,r){e=null;for(var c=n,u=!1;c!==null;){if(!u){if((c.flags&524288)!==0)u=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var x=c.alternate;if(x===null)throw Error(s(387));if(x=x.memoizedProps,x!==null){var R=c.type;di(c.pendingProps.value,x.value)||(e!==null?e.push(R):e=[R])}}else if(c===rn.current){if(x=c.alternate,x===null)throw Error(s(387));x.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(e!==null?e.push(Jr):e=[Jr])}c=c.return}return e!==null&&Gf(n,e,a,r),n.flags|=262144,e!==null}function hc(e){for(e=e.firstContext;e!==null;){if(!di(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Gs(e){Fs=e,Ta=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Fn(e){return y0(Fs,e)}function pc(e,n){return Fs===null&&Gs(e),y0(e,n)}function y0(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Ta===null){if(e===null)throw Error(s(308));Ta=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Ta=Ta.next=n;return a}var jy=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,r){e.push(r)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},Xy=o.unstable_scheduleCallback,Wy=o.unstable_NormalPriority,xn={$$typeof:ee,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function kf(){return{controller:new jy,data:new Map,refCount:0}}function Zo(e){e.refCount--,e.refCount===0&&Xy(Wy,function(){e.controller.abort()})}function M0(e,n){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<n.length;e++){var r=n[e];a.indexOf(r)===-1&&a.push(r)}}}var Ko=null;function qy(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var Qo=null,Vf=0,ks=0,Rr=null;function Yy(e,n){if(Qo===null){var a=Qo=[];Vf=0,ks=sh(),Rr={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Vf++,n.then(b0,b0),n}function b0(){if(--Vf===0&&(Ko=null,Qo!==null)){Rr!==null&&(Rr.status="fulfilled");var e=Qo;Qo=null,ks=0,Rr=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function Zy(e,n){var a=[],r={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return e.then(function(){r.status="fulfilled",r.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(r.status="rejected",r.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),r}var E0=ae.S;ae.S=function(e,n){if(gv=xe(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&Yy(e,n),Ko!==null)for(var a=Wr;a!==null;)M0(a,Ko),a=a.next;if(a=e.types,a!==null){for(var r=Wr;r!==null;)M0(r,a),r=r.next;if(ks!==0){r=Ko,r===null&&(r=Ko=[]);for(var c=0;c<a.length;c++){var u=a[c];r.indexOf(u)===-1&&r.push(u)}}}E0!==null&&E0(e,n)};var Vs=Ne(null);function jf(){var e=Vs.current;return e!==null?e:nn.pooledCache}function mc(e,n){n===null?it(Vs,Vs.current):it(Vs,n.pool)}function T0(){var e=jf();return e===null?null:{parent:xn._currentValue,pool:e}}var wr=Error(s(460)),Xf=Error(s(474)),gc=Error(s(542)),vc={then:function(){}};function A0(e){return e=e.status,e==="fulfilled"||e==="rejected"}function C0(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then($i,$i),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,w0(e),e===void 0&&!("reason"in n)?Error(s(600)):e;default:if(typeof n.status=="string")n.then($i,$i);else{if(e=nn,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=n,e.status="pending",e.then(function(r){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=r}},function(r){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,w0(e),e}throw Xs=n,wr}}function js(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Xs=a,wr):a}}var Xs=null;function R0(){if(Xs===null)throw Error(s(459));var e=Xs;return Xs=null,e}function w0(e){if(e===wr||e===gc)throw Error(s(483))}var Nr=null,Jo=0;function _c(e){var n=Jo;return Jo+=1,Nr===null&&(Nr=[]),C0(Nr,e,n)}function Ja(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function xc(e,n){throw n.$$typeof===w?Error(s(525)):(e=Object.prototype.toString.call(n),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function N0(e){function n(ne,Z){if(e){var ce=ne.deletions;ce===null?(ne.deletions=[Z],ne.flags|=16):ce.push(Z)}}function a(ne,Z){if(!e)return null;for(;Z!==null;)n(ne,Z),Z=Z.sibling;return null}function r(ne){for(var Z=new Map;ne!==null;)ne.key===null?Z.set(ne.index,ne):Z.set(ne.key,ne),ne=ne.sibling;return Z}function c(ne,Z){return ne=ba(ne,Z),ne.index=0,ne.sibling=null,ne}function u(ne,Z,ce){return ne.index=ce,e?(ce=ne.alternate,ce!==null?(ce=ce.index,ce<Z?(ne.flags|=2,Z):ce):(ne.flags|=134217730,Z)):(ne.flags|=1048576,Z)}function x(ne){return e&&ne.alternate===null&&(ne.flags|=134217730),ne}function R(ne,Z,ce,Te){return Z===null||Z.tag!==6?(Z=Pf(ce,ne.mode,Te),Z.return=ne,Z):(Z=c(Z,ce),Z.return=ne,Z)}function G(ne,Z,ce,Te){var et=ce.type;return et===X?(ne=pe(ne,Z,ce.props.children,Te,ce.key),Ja(ne,ce),ne):Z!==null&&(Z.elementType===et||typeof et=="object"&&et!==null&&et.$$typeof===re&&js(et)===Z.type)?(Z=c(Z,ce.props),Ja(Z,ce),Z.return=ne,Z):(Z=lc(ce.type,ce.key,ce.props,null,ne.mode,Te),Ja(Z,ce),Z.return=ne,Z)}function ie(ne,Z,ce,Te){return Z===null||Z.tag!==4||Z.stateNode.containerInfo!==ce.containerInfo||Z.stateNode.implementation!==ce.implementation?(Z=zf(ce,ne.mode,Te),Z.return=ne,Z):(Z=c(Z,ce.children||[]),Z.return=ne,Z)}function pe(ne,Z,ce,Te,et){return Z===null||Z.tag!==7?(Z=Is(ce,ne.mode,Te,et),Z.return=ne,Z):(Z=c(Z,ce),Z.return=ne,Z)}function Ae(ne,Z,ce){if(typeof Z=="string"&&Z!==""||typeof Z=="number"||typeof Z=="bigint")return Z=Pf(""+Z,ne.mode,ce),Z.return=ne,Z;if(typeof Z=="object"&&Z!==null){switch(Z.$$typeof){case H:return ce=lc(Z.type,Z.key,Z.props,null,ne.mode,ce),Ja(ce,Z),ce.return=ne,ce;case F:return Z=zf(Z,ne.mode,ce),Z.return=ne,Z;case re:return Z=js(Z),Ae(ne,Z,ce)}if(te(Z)||Re(Z))return Z=Is(Z,ne.mode,ce,null),Z.return=ne,Z;if(typeof Z.then=="function")return Ae(ne,_c(Z),ce);if(Z.$$typeof===ee)return Ae(ne,pc(ne,Z),ce);xc(ne,Z)}return null}function J(ne,Z,ce,Te){var et=Z!==null?Z.key:null;if(typeof ce=="string"&&ce!==""||typeof ce=="number"||typeof ce=="bigint")return et!==null?null:R(ne,Z,""+ce,Te);if(typeof ce=="object"&&ce!==null){switch(ce.$$typeof){case H:return ce.key===et?G(ne,Z,ce,Te):null;case F:return ce.key===et?ie(ne,Z,ce,Te):null;case re:return ce=js(ce),J(ne,Z,ce,Te)}if(te(ce)||Re(ce))return et!==null?null:pe(ne,Z,ce,Te,null);if(typeof ce.then=="function")return J(ne,Z,_c(ce),Te);if(ce.$$typeof===ee)return J(ne,Z,pc(ne,ce),Te);xc(ne,ce)}return null}function he(ne,Z,ce,Te,et){if(typeof Te=="string"&&Te!==""||typeof Te=="number"||typeof Te=="bigint")return ne=ne.get(ce)||null,R(Z,ne,""+Te,et);if(typeof Te=="object"&&Te!==null){switch(Te.$$typeof){case H:return ne=ne.get(Te.key===null?ce:Te.key)||null,G(Z,ne,Te,et);case F:return ne=ne.get(Te.key===null?ce:Te.key)||null,ie(Z,ne,Te,et);case re:return Te=js(Te),he(ne,Z,ce,Te,et)}if(te(Te)||Re(Te))return ne=ne.get(ce)||null,pe(Z,ne,Te,et,null);if(typeof Te.then=="function")return he(ne,Z,ce,_c(Te),et);if(Te.$$typeof===ee)return he(ne,Z,ce,pc(Z,Te),et);xc(Z,Te)}return null}function qe(ne,Z,ce,Te){for(var et=null,zt=null,ct=Z,ht=Z=0,Mn=null;ct!==null&&ht<ce.length;ht++){ct.index>ht?(Mn=ct,ct=null):Mn=ct.sibling;var Gt=J(ne,ct,ce[ht],Te);if(Gt===null){ct===null&&(ct=Mn);break}e&&ct&&Gt.alternate===null&&n(ne,ct),Z=u(Gt,Z,ht),zt===null?et=Gt:zt.sibling=Gt,zt=Gt,ct=Mn}if(ht===ce.length)return a(ne,ct),Rt&&Ea(ne,ht),et;if(ct===null){for(;ht<ce.length;ht++)ct=Ae(ne,ce[ht],Te),ct!==null&&(Z=u(ct,Z,ht),zt===null?et=ct:zt.sibling=ct,zt=ct);return Rt&&Ea(ne,ht),et}for(ct=r(ct);ht<ce.length;ht++)Mn=he(ct,ne,ht,ce[ht],Te),Mn!==null&&(e&&(Gt=Mn.alternate,Gt!==null&&ct.delete(Gt.key===null?ht:Gt.key)),Z=u(Mn,Z,ht),zt===null?et=Mn:zt.sibling=Mn,zt=Mn);return e&&ct.forEach(function(vs){return n(ne,vs)}),Rt&&Ea(ne,ht),et}function st(ne,Z,ce,Te){if(ce==null)throw Error(s(151));for(var et=null,zt=null,ct=Z,ht=Z=0,Mn=null,Gt=ce.next();ct!==null&&!Gt.done;ht++,Gt=ce.next()){ct.index>ht?(Mn=ct,ct=null):Mn=ct.sibling;var vs=J(ne,ct,Gt.value,Te);if(vs===null){ct===null&&(ct=Mn);break}e&&ct&&vs.alternate===null&&n(ne,ct),Z=u(vs,Z,ht),zt===null?et=vs:zt.sibling=vs,zt=vs,ct=Mn}if(Gt.done)return a(ne,ct),Rt&&Ea(ne,ht),et;if(ct===null){for(;!Gt.done;ht++,Gt=ce.next())Gt=Ae(ne,Gt.value,Te),Gt!==null&&(Z=u(Gt,Z,ht),zt===null?et=Gt:zt.sibling=Gt,zt=Gt);return Rt&&Ea(ne,ht),et}for(ct=r(ct);!Gt.done;ht++,Gt=ce.next())Gt=he(ct,ne,ht,Gt.value,Te),Gt!==null&&(e&&(Mn=Gt.alternate,Mn!==null&&ct.delete(Mn.key===null?ht:Mn.key)),Z=u(Gt,Z,ht),zt===null?et=Gt:zt.sibling=Gt,zt=Gt);return e&&ct.forEach(function(wM){return n(ne,wM)}),Rt&&Ea(ne,ht),et}function Tt(ne,Z,ce,Te){if(typeof ce=="object"&&ce!==null&&ce.type===X&&ce.key===null&&ce.props.ref===void 0&&(ce=ce.props.children),typeof ce=="object"&&ce!==null){switch(ce.$$typeof){case H:e:{for(var et=ce.key;Z!==null;){if(Z.key===et){if(et=ce.type,et===X){if(Z.tag===7){a(ne,Z.sibling),Te=c(Z,ce.props.children),Ja(Te,ce),Te.return=ne,ne=Te;break e}}else if(Z.elementType===et||typeof et=="object"&&et!==null&&et.$$typeof===re&&js(et)===Z.type){a(ne,Z.sibling),Te=c(Z,ce.props),Ja(Te,ce),Te.return=ne,ne=Te;break e}a(ne,Z);break}else n(ne,Z);Z=Z.sibling}ce.type===X?(Te=Is(ce.props.children,ne.mode,Te,ce.key),Ja(Te,ce),Te.return=ne,ne=Te):(Te=lc(ce.type,ce.key,ce.props,null,ne.mode,Te),Ja(Te,ce),Te.return=ne,ne=Te)}return x(ne);case F:e:{for(et=ce.key;Z!==null;){if(Z.key===et)if(Z.tag===4&&Z.stateNode.containerInfo===ce.containerInfo&&Z.stateNode.implementation===ce.implementation){a(ne,Z.sibling),Te=c(Z,ce.children||[]),Te.return=ne,ne=Te;break e}else{a(ne,Z);break}else n(ne,Z);Z=Z.sibling}Te=zf(ce,ne.mode,Te),Te.return=ne,ne=Te}return x(ne);case re:return ce=js(ce),Tt(ne,Z,ce,Te)}if(te(ce))return qe(ne,Z,ce,Te);if(Re(ce)){if(et=Re(ce),typeof et!="function")throw Error(s(150));return ce=et.call(ce),st(ne,Z,ce,Te)}if(typeof ce.then=="function")return Tt(ne,Z,_c(ce),Te);if(ce.$$typeof===ee)return Tt(ne,Z,pc(ne,ce),Te);xc(ne,ce)}return typeof ce=="string"&&ce!==""||typeof ce=="number"||typeof ce=="bigint"?(ce=""+ce,Z!==null&&Z.tag===6?(a(ne,Z.sibling),Te=c(Z,ce),Te.return=ne,ne=Te):(a(ne,Z),Te=Pf(ce,ne.mode,Te),Te.return=ne,ne=Te),x(ne)):a(ne,Z)}return function(ne,Z,ce,Te){try{Jo=0;var et=Tt(ne,Z,ce,Te);return Nr=null,et}catch(ct){if(ct===wr||ct===gc)throw ct;var zt=ii(29,ct,null,ne.mode);return zt.lanes=Te,zt.return=ne,zt}finally{}}}var Ws=N0(!0),D0=N0(!1),$a=!1;function Wf(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function qf(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function es(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ts(e,n,a){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(qt&2)!==0){var c=r.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),r.pending=n,n=oc(e),p0(e,null,a),n}return rc(e,r,n,a),oc(e)}function $o(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,Po(e,a)}}function Yf(e,n){var a=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var c=null,u=null;if(a=a.firstBaseUpdate,a!==null){do{var x={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};u===null?c=u=x:u=u.next=x,a=a.next}while(a!==null);u===null?c=u=n:u=u.next=n}else c=u=n;a={baseState:r.baseState,firstBaseUpdate:c,lastBaseUpdate:u,shared:r.shared,callbacks:r.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var Zf=!1;function el(){if(Zf){var e=Rr;if(e!==null)throw e}}function tl(e,n,a,r){Zf=!1;var c=e.updateQueue;$a=!1;var u=c.firstBaseUpdate,x=c.lastBaseUpdate,R=c.shared.pending;if(R!==null){c.shared.pending=null;var G=R,ie=G.next;G.next=null,x===null?u=ie:x.next=ie,x=G;var pe=e.alternate;pe!==null&&(pe=pe.updateQueue,R=pe.lastBaseUpdate,R!==x&&(R===null?pe.firstBaseUpdate=ie:R.next=ie,pe.lastBaseUpdate=G))}if(u!==null){var Ae=c.baseState;x=0,pe=ie=G=null,R=u;do{var J=R.lane&-536870913,he=J!==R.lane;if(he?(Pt&J)===J:(r&J)===J){J!==0&&J===ks&&(Zf=!0),pe!==null&&(pe=pe.next={lane:0,tag:R.tag,payload:R.payload,callback:null,next:null});e:{var qe=e,st=R;J=n;var Tt=a;switch(st.tag){case 1:if(qe=st.payload,typeof qe=="function"){Ae=qe.call(Tt,Ae,J);break e}Ae=qe;break e;case 3:qe.flags=qe.flags&-65537|128;case 0:if(qe=st.payload,J=typeof qe=="function"?qe.call(Tt,Ae,J):qe,J==null)break e;Ae=b({},Ae,J);break e;case 2:$a=!0}}J=R.callback,J!==null&&(e.flags|=64,he&&(e.flags|=8192),he=c.callbacks,he===null?c.callbacks=[J]:he.push(J))}else he={lane:J,tag:R.tag,payload:R.payload,callback:R.callback,next:null},pe===null?(ie=pe=he,G=Ae):pe=pe.next=he,x|=J;if(R=R.next,R===null){if(R=c.shared.pending,R===null)break;he=R,R=he.next,he.next=null,c.lastBaseUpdate=he,c.shared.pending=null}}while(!0);pe===null&&(G=Ae),c.baseState=G,c.firstBaseUpdate=ie,c.lastBaseUpdate=pe,u===null&&(c.shared.lanes=0),ls|=x,e.lanes=x,e.memoizedState=Ae}}function L0(e,n){if(typeof e!="function")throw Error(s(191,e));e.call(n)}function U0(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)L0(a[e],n)}var ns=Ne(null),Sc=Ne(0);function O0(e,n){e=Da,it(Sc,e),it(ns,n),Da=e|n.baseLanes}function Kf(){it(Sc,Da),it(ns,ns.current)}function Qf(){Da=Sc.current,lt(ns),lt(Sc)}var Hn=Ne(null),Wn=null;function is(e){var n=e.alternate;it(Gn,Gn.current&1),it(Hn,e),Wn===null&&(n===null||ns.current!==null||n.memoizedState!==null)&&(Wn=e)}function Jf(e){it(Gn,Gn.current),it(Hn,e),Wn===null&&(Wn=e)}function P0(e){e.tag===22?(it(Gn,Gn.current),it(Hn,e),Wn===null&&(Wn=e)):as()}function as(){it(Gn,Gn.current),it(Hn,Hn.current)}function hi(e){lt(Hn),Wn===e&&(Wn=null),lt(Gn)}var Gn=Ne(0);function nl(e,n){it(Hn,Hn.current),it(Gn,n)}function $f(e){lt(Gn),lt(Hn),Wn===e&&(Wn=null)}function yc(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||yh(a)||Mh(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Ca=0,Et=null,en=null,Sn=null,Mc=!1,Dr=!1,qs=!1,bc=0,il=0,Lr=null,Ky=0;function gn(){throw Error(s(321))}function ed(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!di(e[a],n[a]))return!1;return!0}function td(e,n,a,r,c,u){return Ca=u,Et=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,ae.H=e===null||e.memoizedState===null?_g:xg,qs=!1,u=a(r,c),qs=!1,Dr&&(u=I0(n,a,r,c)),z0(e),u}function z0(e){ae.H=Nc;var n=en!==null&&en.next!==null;if(Ca=0,Sn=en=Et=null,Mc=!1,il=0,Lr=null,n)throw Error(s(300));e===null||yn||(e=e.dependencies,e!==null&&hc(e)&&(yn=!0))}function I0(e,n,a,r){Et=e;var c=0;do{if(Dr&&(Lr=null),il=0,Dr=!1,25<=c)throw Error(s(301));if(c+=1,Sn=en=null,e.updateQueue!=null){var u=e.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}ae.H=a1,u=n(a,r)}while(Dr);return u}function Qy(){var e=ae.H,n=e.useState()[0];return n=typeof n.then=="function"?al(n):n,e=e.useState()[0],(en!==null?en.memoizedState:null)!==e&&(Et.flags|=1024),n}function nd(){var e=bc!==0;return bc=0,e}function id(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function ad(e){if(Mc){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}Mc=!1}Ca=0,Sn=en=Et=null,Dr=!1,il=bc=0,Lr=null}function Qn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Sn===null?Et.memoizedState=Sn=e:Sn=Sn.next=e,Sn}function _n(){if(en===null){var e=Et.alternate;e=e!==null?e.memoizedState:null}else e=en.next;var n=Sn===null?Et.memoizedState:Sn.next;if(n!==null)Sn=n,en=e;else{if(e===null)throw Et.alternate===null?Error(s(467)):Error(s(310));en=e,e={memoizedState:en.memoizedState,baseState:en.baseState,baseQueue:en.baseQueue,queue:en.queue,next:null},Sn===null?Et.memoizedState=Sn=e:Sn=Sn.next=e}return Sn}function Ec(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function al(e){var n=il;return il+=1,Lr===null&&(Lr=[]),e=C0(Lr,e,n),n=Et,(Sn===null?n.memoizedState:Sn.next)===null&&(n=n.alternate,ae.H=n===null||n.memoizedState===null?_g:xg),e}function Tc(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return al(e);if(e.$$typeof===P)return;if(e.$$typeof===ee)return Fn(e)}throw Error(s(438,String(e)))}function sd(e){var n=null,a=Et.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=Et.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Ec(),Et.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),r=0;r<e;r++)a[r]=Je;return n.index++,a}function Ra(e,n){return typeof n=="function"?n(e):n}function Ac(e){var n=_n();return rd(n,en,e)}function rd(e,n,a){var r=e.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var c=e.baseQueue,u=r.pending;if(u!==null){if(c!==null){var x=c.next;c.next=u.next,u.next=x}n.baseQueue=c=u,r.pending=null}if(u=e.baseState,c===null)e.memoizedState=u;else{n=c.next;var R=x=null,G=null,ie=n,pe=!1;do{var Ae=ie.lane&-536870913;if(Ae!==ie.lane?(Pt&Ae)===Ae:(Ca&Ae)===Ae){var J=ie.revertLane;if(J===0)G!==null&&(G=G.next={lane:0,revertLane:0,gesture:null,action:ie.action,hasEagerState:ie.hasEagerState,eagerState:ie.eagerState,next:null}),Ae===ks&&(pe=!0);else if((Ca&J)===J){ie=ie.next,J===ks&&(pe=!0);continue}else Ae={lane:0,revertLane:ie.revertLane,gesture:null,action:ie.action,hasEagerState:ie.hasEagerState,eagerState:ie.eagerState,next:null},G===null?(R=G=Ae,x=u):G=G.next=Ae,Et.lanes|=J,ls|=J;Ae=ie.action,qs&&a(u,Ae),u=ie.hasEagerState?ie.eagerState:a(u,Ae)}else J={lane:Ae,revertLane:ie.revertLane,gesture:ie.gesture,action:ie.action,hasEagerState:ie.hasEagerState,eagerState:ie.eagerState,next:null},G===null?(R=G=J,x=u):G=G.next=J,Et.lanes|=Ae,ls|=Ae;ie=ie.next}while(ie!==null&&ie!==n);if(G===null?x=u:G.next=R,!di(u,e.memoizedState)&&(yn=!0,pe&&(a=Rr,a!==null)))throw a;e.memoizedState=u,e.baseState=x,e.baseQueue=G,r.lastRenderedState=u}return c===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function od(e){var n=_n(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=e;var r=a.dispatch,c=a.pending,u=n.memoizedState;if(c!==null){a.pending=null;var x=c=c.next;do u=e(u,x.action),x=x.next;while(x!==c);di(u,n.memoizedState)||(yn=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),a.lastRenderedState=u}return[u,r]}function B0(e,n,a){var r=Et,c=_n(),u=Rt;if(u){if(a===void 0)throw Error(s(407));a=a()}else a=n();var x=!di((en||c).memoizedState,a);if(x&&(c.memoizedState=a,yn=!0),c=c.queue,ud(G0.bind(null,r,c,e),[e]),e=c.getSnapshot!==n||x||Sn!==null&&(Sn.memoizedState.tag&1)!==0,Ur(e?9:8,{destroy:void 0},H0.bind(null,r,c,a,n),null),e){if(r.flags|=2048,nn===null)throw Error(s(349));u||(Ca&127)!==0||F0(r,n,a)}return a}function F0(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=Et.updateQueue,n===null?(n=Ec(),Et.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function H0(e,n,a,r){n.value=a,n.getSnapshot=r,k0(n)&&V0(e)}function G0(e,n,a){return a(function(){k0(n)&&V0(e)})}function k0(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!di(e,a)}catch{return!0}}function V0(e){var n=zs(e,2);n!==null&&oi(n,e,2)}function ld(e){var n=Qn();if(typeof e=="function"){var a=e;if(e=a(),qs){De(!0);try{a()}finally{De(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ra,lastRenderedState:e},n}function j0(e,n,a,r){return e.baseState=a,rd(e,en,typeof r=="function"?r:Ra)}function Jy(e,n,a,r,c){if(wc(e))throw Error(s(485));if(e=n.action,e!==null){var u={payload:c,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(x){u.listeners.push(x)}};ae.T!==null?a(!0):u.isTransition=!1,r(u),a=n.pending,a===null?(u.next=n.pending=u,X0(n,u)):(u.next=a.next,n.pending=a.next=u)}}function X0(e,n){var a=n.action,r=n.payload,c=e.state;if(n.isTransition){var u=ae.T,x={};x.types=u!==null?u.types:null,ae.T=x;try{var R=a(c,r),G=ae.S;G!==null&&G(x,R),W0(e,n,R)}catch(ie){cd(e,n,ie)}finally{u!==null&&x.types!==null&&(u.types=x.types),ae.T=u}}else try{u=a(c,r),W0(e,n,u)}catch(ie){cd(e,n,ie)}}function W0(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){q0(e,n,r)},function(r){return cd(e,n,r)}):q0(e,n,a)}function q0(e,n,a){n.status="fulfilled",n.value=a,Y0(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,X0(e,a)))}function cd(e,n,a){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,Y0(n),n=n.next;while(n!==r)}e.action=null}function Y0(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function Z0(e,n){return n}function K0(e,n){if(Rt){var a=nn.formState;if(a!==null){e:{var r=Et;if(Rt){if(an){t:{for(var c=an,u=Ni;c.nodeType!==8;){if(!u){c=null;break t}if(c=Li(c.nextSibling),c===null){c=null;break t}}u=c.data,c=u==="F!"||u==="F"?c:null}if(c){an=Li(c.nextSibling),r=c.data==="F!";break e}}Ka(r)}r=!1}r&&(n=a[0])}}return a=Qn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Z0,lastRenderedState:n},a.queue=r,a=mg.bind(null,Et,r),r.dispatch=a,r=ld(!1),u=md.bind(null,Et,!1,r.queue),r=Qn(),c={state:n,dispatch:null,action:e,pending:null},r.queue=c,a=Jy.bind(null,Et,c,u,a),c.dispatch=a,r.memoizedState=e,[n,a,!1]}function Q0(e){var n=_n();return J0(n,en,e)}function J0(e,n,a){if(n=rd(e,n,Z0)[0],e=Ac(Ra)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=al(n)}catch(x){throw x===wr?gc:x}else r=n;n=_n();var c=n.queue,u=c.dispatch;return a!==n.memoizedState&&(Et.flags|=2048,Ur(9,{destroy:void 0},$y.bind(null,c,a),null)),[r,u,e]}function $y(e,n){e.action=n}function $0(e){var n=_n(),a=en;if(a!==null)return J0(n,a,e);_n(),n=n.memoizedState,a=_n();var r=a.queue.dispatch;return a.memoizedState=e,[n,r,!1]}function Ur(e,n,a,r){return e={tag:e,create:a,deps:r,inst:n,next:null},n=Et.updateQueue,n===null&&(n=Ec(),Et.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(r=a.next,a.next=e,e.next=r,n.lastEffect=e),e}function eg(){return _n().memoizedState}function Cc(e,n,a,r){var c=Qn();Et.flags|=e,c.memoizedState=Ur(1|n,{destroy:void 0},a,r===void 0?null:r)}function Rc(e,n,a,r){var c=_n();r=r===void 0?null:r;var u=c.memoizedState.inst;en!==null&&r!==null&&ed(r,en.memoizedState.deps)?c.memoizedState=Ur(n,u,a,r):(Et.flags|=e,c.memoizedState=Ur(1|n,u,a,r))}function tg(e,n){Cc(8390656,8,e,n)}function ud(e,n){Rc(2048,8,e,n)}function e1(e){Et.flags|=4;var n=Et.updateQueue;if(n===null)n=Ec(),Et.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function ng(e){var n=_n().memoizedState;return e1({ref:n,nextImpl:e}),function(){if((qt&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function ig(e,n){return Rc(4,2,e,n)}function ag(e,n){return Rc(4,4,e,n)}function sg(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function rg(e,n,a){a=a!=null?a.concat([e]):null,Rc(4,4,sg.bind(null,n,e),a)}function fd(){}function og(e,n){var a=_n();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&ed(n,r[1])?r[0]:(a.memoizedState=[e,n],e)}function lg(e,n){var a=_n();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&ed(n,r[1]))return r[0];if(r=e(),qs){De(!0);try{e()}finally{De(!1)}}return a.memoizedState=[r,n],r}function dd(e,n,a){return a===void 0||(Ca&1073741824)!==0&&(Pt&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=_v(),Et.lanes|=e,ls|=e,a)}function cg(e,n,a,r){return di(a,n)?a:ns.current!==null?(e=dd(e,a,r),di(e,n)||(yn=!0),e):(Ca&106)===0||(Ca&1073741824)!==0&&(Pt&261930)===0?(yn=!0,e.memoizedState=a):(e=_v(),Et.lanes|=e,ls|=e,n)}function ug(e,n,a,r,c){var u=$.p;$.p=u!==0&&8>u?u:8;var x=ae.T,R={};R.types=x!==null?x.types:null,ae.T=R,md(e,!1,n,a);try{var G=c(),ie=ae.S;if(ie!==null&&ie(R,G),G!==null&&typeof G=="object"&&typeof G.then=="function"){var pe=Zy(G,r);sl(e,n,pe,vi(e))}else sl(e,n,r,vi(e))}catch(Ae){sl(e,n,{then:function(){},status:"rejected",reason:Ae},vi())}finally{$.p=u,x!==null&&R.types!==null&&(x.types=R.types),ae.T=x}}function t1(){}function hd(e,n,a,r){if(e.tag!==5)throw Error(s(476));var c=fg(e).queue;ug(e,c,n,ye,a===null?t1:function(){return dg(e),a(r)})}function fg(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:ye,baseState:ye,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ra,lastRenderedState:ye},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ra,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function dg(e){var n=fg(e);n.next===null&&(n=e.alternate.memoizedState),sl(e,n.next.queue,{},vi())}function pd(){return Fn(Jr)}function hg(){return _n().memoizedState}function pg(){return _n().memoizedState}function n1(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=vi();e=es(a);var r=ts(n,e,a);r!==null&&(oi(r,n,a),$o(r,n,a)),n={cache:kf()},e.payload=n;return}n=n.return}}function i1(e,n,a){var r=vi();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},wc(e)?gg(n,a):(a=Uf(e,n,a,r),a!==null&&(oi(a,e,r),vg(a,n,r)))}function mg(e,n,a){var r=vi();sl(e,n,a,r)}function sl(e,n,a,r){var c={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(wc(e))gg(n,c);else{var u=e.alternate;if(e.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var x=n.lastRenderedState,R=u(x,a);if(c.hasEagerState=!0,c.eagerState=R,di(R,x))return rc(e,n,c,0),nn===null&&sc(),!1}catch{}finally{}if(a=Uf(e,n,c,r),a!==null)return oi(a,e,r),vg(a,n,r),!0}return!1}function md(e,n,a,r){if(r={lane:2,revertLane:sh(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},wc(e)){if(n)throw Error(s(479))}else n=Uf(e,a,r,2),n!==null&&oi(n,e,2)}function wc(e){var n=e.alternate;return e===Et||n!==null&&n===Et}function gg(e,n){Dr=Mc=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function vg(e,n,a){if((a&4194048)!==0){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,Po(e,a)}}var Nc={readContext:Fn,use:Tc,useCallback:gn,useContext:gn,useEffect:gn,useImperativeHandle:gn,useLayoutEffect:gn,useInsertionEffect:gn,useMemo:gn,useReducer:gn,useRef:gn,useState:gn,useDebugValue:gn,useDeferredValue:gn,useTransition:gn,useSyncExternalStore:gn,useId:gn,useHostTransitionStatus:gn,useFormState:gn,useActionState:gn,useOptimistic:gn,useMemoCache:gn,useCacheRefresh:gn,useEffectEvent:gn},_g={readContext:Fn,use:Tc,useCallback:function(e,n){return Qn().memoizedState=[e,n===void 0?null:n],e},useContext:Fn,useEffect:tg,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,Cc(4194308,4,sg.bind(null,n,e),a)},useLayoutEffect:function(e,n){return Cc(4194308,4,e,n)},useInsertionEffect:function(e,n){Cc(4,2,e,n)},useMemo:function(e,n){var a=Qn();n=n===void 0?null:n;var r=e();if(qs){De(!0);try{e()}finally{De(!1)}}return a.memoizedState=[r,n],r},useReducer:function(e,n,a){var r=Qn();if(a!==void 0){var c=a(n);if(qs){De(!0);try{a(n)}finally{De(!1)}}}else c=n;return r.memoizedState=r.baseState=c,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:c},r.queue=e,e=e.dispatch=i1.bind(null,Et,e),[r.memoizedState,e]},useRef:function(e){var n=Qn();return e={current:e},n.memoizedState=e},useState:function(e){e=ld(e);var n=e.queue,a=mg.bind(null,Et,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:fd,useDeferredValue:function(e,n){var a=Qn();return dd(a,e,n)},useTransition:function(){var e=ld(!1);return e=ug.bind(null,Et,e.queue,!0,!1),Qn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var r=Et,c=Qn();if(Rt){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),nn===null)throw Error(s(349));(Pt&127)!==0||F0(r,n,a)}c.memoizedState=a;var u={value:a,getSnapshot:n};return c.queue=u,tg(G0.bind(null,r,u,e),[e]),r.flags|=2048,Ur(9,{destroy:void 0},H0.bind(null,r,u,a,n),null),a},useId:function(){var e=Qn(),n=nn.identifierPrefix;if(Rt){var a=ta,r=ea;a=(r&~(1<<32-$e(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=bc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=Ky++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:pd,useFormState:K0,useActionState:K0,useOptimistic:function(e){var n=Qn();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=md.bind(null,Et,!0,a),a.dispatch=n,[e,n]},useMemoCache:sd,useCacheRefresh:function(){return Qn().memoizedState=n1.bind(null,Et)},useEffectEvent:function(e){var n=Qn(),a={impl:e};return n.memoizedState=a,function(){if((qt&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},xg={readContext:Fn,use:Tc,useCallback:og,useContext:Fn,useEffect:ud,useImperativeHandle:rg,useInsertionEffect:ig,useLayoutEffect:ag,useMemo:lg,useReducer:Ac,useRef:eg,useState:function(){return Ac(Ra)},useDebugValue:fd,useDeferredValue:function(e,n){var a=_n();return cg(a,en.memoizedState,e,n)},useTransition:function(){var e=Ac(Ra)[0],n=_n().memoizedState;return[typeof e=="boolean"?e:al(e),n]},useSyncExternalStore:B0,useId:hg,useHostTransitionStatus:pd,useFormState:Q0,useActionState:Q0,useOptimistic:function(e,n){var a=_n();return j0(a,en,e,n)},useMemoCache:sd,useCacheRefresh:pg,useEffectEvent:ng},a1={readContext:Fn,use:Tc,useCallback:og,useContext:Fn,useEffect:ud,useImperativeHandle:rg,useInsertionEffect:ig,useLayoutEffect:ag,useMemo:lg,useReducer:od,useRef:eg,useState:function(){return od(Ra)},useDebugValue:fd,useDeferredValue:function(e,n){var a=_n();return en===null?dd(a,e,n):cg(a,en.memoizedState,e,n)},useTransition:function(){var e=od(Ra)[0],n=_n().memoizedState;return[typeof e=="boolean"?e:al(e),n]},useSyncExternalStore:B0,useId:hg,useHostTransitionStatus:pd,useFormState:$0,useActionState:$0,useOptimistic:function(e,n){var a=_n();return en!==null?j0(a,en,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:sd,useCacheRefresh:pg,useEffectEvent:ng};function gd(e,n,a,r){n=e.memoizedState,a=a(r,n),a=a==null?n:b({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var vd={enqueueSetState:function(e,n,a){e=e._reactInternals;var r=vi(),c=es(r);c.payload=n,a!=null&&(c.callback=a),n=ts(e,c,r),n!==null&&(oi(n,e,r),$o(n,e,r))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var r=vi(),c=es(r);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=ts(e,c,r),n!==null&&(oi(n,e,r),$o(n,e,r))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=vi(),r=es(a);r.tag=2,n!=null&&(r.callback=n),n=ts(e,r,a),n!==null&&(oi(n,e,a),$o(n,e,a))}};function Sg(e,n,a,r,c,u,x){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,u,x):n.prototype&&n.prototype.isPureReactComponent?!Xo(a,r)||!Xo(c,u):!0}function yg(e,n,a,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==e&&vd.enqueueReplaceState(n,n.state,null)}function Ys(e,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(e=e.defaultProps){a===n&&(a=b({},a));for(var c in e)a[c]===void 0&&(a[c]=e[c])}return a}function Mg(e){ac(e)}function bg(e){console.error(e)}function Eg(e){ac(e)}function Dc(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function Tg(e,n,a){try{var r=e.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function _d(e,n,a){return a=es(a),a.tag=3,a.payload={element:null},a.callback=function(){Dc(e,n)},a}function Ag(e){return e=es(e),e.tag=3,e}function Cg(e,n,a,r){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var u=r.value;e.payload=function(){return c(u)},e.callback=function(){Tg(n,a,r)}}var x=a.stateNode;x!==null&&typeof x.componentDidCatch=="function"&&(e.callback=function(){Tg(n,a,r),typeof c!="function"&&(cs===null?cs=new Set([this]):cs.add(this));var R=r.stack;this.componentDidCatch(r.value,{componentStack:R!==null?R:""})})}function s1(e,n,a,r,c){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Hs(n,a,c,!0),a=Hn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Wn===null?Jc():a.alternate===null&&vn===0&&(vn=3),a.flags&=-257,a.flags|=65536,a.lanes=c,r===vc?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),nh(e,r,c)),!1;case 22:return a.flags|=65536,r===vc?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),nh(e,r,c)),!1}throw Error(s(435,a.tag))}return nh(e,r,c),Jc(),!1}if(Rt)return n=Hn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,r!==Bf&&(e=Error(s(422),{cause:r}),Yo(Ci(e,a)))):(r!==Bf&&(n=Error(s(423),{cause:r}),Yo(Ci(n,a))),e=e.current.alternate,e.flags|=65536,c&=-c,e.lanes|=c,r=Ci(r,a),c=_d(e.stateNode,r,c),Yf(e,c),vn!==4&&(vn=2)),!1;var u=Error(s(520),{cause:r});if(u=Ci(u,a),hl===null?hl=[u]:hl.push(u),vn!==4&&(vn=2),n===null)return!0;r=Ci(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=c&-c,a.lanes|=e,e=_d(a.stateNode,r,e),Yf(a,e),!1;case 1:if(n=a.type,u=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(cs===null||!cs.has(u))))return a.flags|=65536,c&=-c,a.lanes|=c,c=Ag(c),Cg(c,e,a,r),Yf(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var xd=Error(s(461)),yn=!1;function Tn(e,n,a,r){n.child=e===null?D0(n,null,a,r):Ws(n,e.child,a,r)}function Rg(e,n,a,r,c){a=a.render;var u=n.ref;if("ref"in r){var x={};for(var R in r)R!=="ref"&&(x[R]=r[R])}else x=r;return Gs(n),r=td(e,n,a,x,u,c),R=nd(),e!==null&&!yn?(id(e,n,c),wa(e,n,c)):(Rt&&R&&uc(n),n.flags|=1,Tn(e,n,r,c),n.child)}function wg(e,n,a,r,c){if(e===null){var u=a.type;return typeof u=="function"&&!Of(u)&&u.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=u,Ng(e,n,u,r,c)):(e=lc(a.type,null,r,n,n.mode,c),e.ref=n.ref,e.return=n,n.child=e)}if(u=e.child,!Cd(e,c)){var x=u.memoizedProps;if(a=a.compare,a=a!==null?a:Xo,a(x,r)&&e.ref===n.ref)return wa(e,n,c)}return n.flags|=1,e=ba(u,r),e.ref=n.ref,e.return=n,n.child=e}function Ng(e,n,a,r,c){if(e!==null){var u=e.memoizedProps;if(Xo(u,r)&&e.ref===n.ref)if(yn=!1,n.pendingProps=r=u,Cd(e,c))(e.flags&131072)!==0&&(yn=!0);else return n.lanes=e.lanes,wa(e,n,c)}return Sd(e,n,a,r,c)}function Dg(e,n,a,r){var c=r.children,u=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(u=u!==null?u.baseLanes|a:a,e!==null){for(r=n.child=e.child,c=0;r!==null;)c=c|r.lanes|r.childLanes,r=r.sibling;r=c&~u}else r=0,n.child=null;return Lg(e,n,u,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&mc(n,u!==null?u.cachePool:null),u!==null?O0(n,u):Kf(),P0(n);else return r=n.lanes=536870912,Lg(e,n,u!==null?u.baseLanes|a:a,a,r)}else u!==null?(mc(n,u.cachePool),O0(n,u),as(),n.memoizedState=null):(e!==null&&mc(n,null),Kf(),as());return Tn(e,n,c,a),n.child}function rl(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Lg(e,n,a,r,c){var u=jf();return u=u===null?null:{parent:xn._currentValue,pool:u},n.memoizedState={baseLanes:a,cachePool:u},e!==null&&mc(n,null),Kf(),P0(n),e!==null&&Hs(e,n,r,!0),n.childLanes=c,null}function Lc(e,n){return n=Uc({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function Ug(e,n,a){return Ws(n,e.child,null,a),e=Lc(n,n.pendingProps),e.flags|=2,hi(n),n.memoizedState=null,e}function r1(e,n,a){var r=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(Rt){if(r.mode==="hidden")return e=Lc(n,r),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},rl(null,e);if(Jf(n),(e=an)?(e=s_(e,Ni),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Ya!==null?{id:ea,overflow:ta}:null,retryLane:536870912,hydrationErrors:null},a=g0(e),a.return=n,n.child=a,Ln=n,an=null)):e=null,e===null)throw Ka(n);return n.lanes=536870912,null}return Lc(n,r)}var u=e.memoizedState;if(u!==null){var x=u.dehydrated;if(Jf(n),c)if(n.flags&256)n.flags&=-257,n=Ug(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(s(558));else if(yn||Hs(e,n,a,!1),c=(a&e.childLanes)!==0,yn||c){if(ns.current===null){if(r=nn,r!==null&&(x=Xa(r,a),x!==0&&x!==u.retryLane))throw u.retryLane=x,zs(e,x),oi(r,e,x),xd;Jc()}n=Ug(e,n,a)}else e=u.treeContext,an=Li(x.nextSibling),Ln=n,Rt=!0,Za=null,Ni=!1,e!==null&&x0(n,e),n=Lc(n,r),n.flags|=134221824;return n}return e=ba(e.child,{mode:r.mode,children:r.children}),e.ref=n.ref,n.child=e,e.return=n,e}function Or(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function Sd(e,n,a,r,c){return Gs(n),a=td(e,n,a,r,void 0,c),r=nd(),e!==null&&!yn?(id(e,n,c),wa(e,n,c)):(Rt&&r&&uc(n),n.flags|=1,Tn(e,n,a,c),n.child)}function Og(e,n,a,r,c,u){return Gs(n),n.updateQueue=null,a=I0(n,r,a,c),z0(e),r=nd(),e!==null&&!yn?(id(e,n,u),wa(e,n,u)):(Rt&&r&&uc(n),n.flags|=1,Tn(e,n,a,u),n.child)}function Pg(e,n,a,r,c){if(Gs(n),n.stateNode===null){var u=Er,x=a.contextType;typeof x=="object"&&x!==null&&(u=Fn(x)),u=new a(r,u),n.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=vd,n.stateNode=u,u._reactInternals=n,u=n.stateNode,u.props=r,u.state=n.memoizedState,u.refs={},Wf(n),x=a.contextType,u.context=typeof x=="object"&&x!==null?Fn(x):Er,u.state=n.memoizedState,x=a.getDerivedStateFromProps,typeof x=="function"&&(gd(n,a,x,r),u.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(x=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),x!==u.state&&vd.enqueueReplaceState(u,u.state,null),tl(n,r,u,c),el(),u.state=n.memoizedState),typeof u.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(e===null){u=n.stateNode;var R=n.memoizedProps,G=Ys(a,R);u.props=G;var ie=u.context,pe=a.contextType;x=Er,typeof pe=="object"&&pe!==null&&(x=Fn(pe));var Ae=a.getDerivedStateFromProps;pe=typeof Ae=="function"||typeof u.getSnapshotBeforeUpdate=="function",R=n.pendingProps!==R,pe||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(R||ie!==x)&&yg(n,u,r,x),$a=!1;var J=n.memoizedState;u.state=J,tl(n,r,u,c),el(),ie=n.memoizedState,R||J!==ie||$a?(typeof Ae=="function"&&(gd(n,a,Ae,r),ie=n.memoizedState),(G=$a||Sg(n,a,G,r,J,ie,x))?(pe||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(n.flags|=4194308)):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=ie),u.props=r,u.state=ie,u.context=x,r=G):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{u=n.stateNode,qf(e,n),x=n.memoizedProps,pe=Ys(a,x),u.props=pe,Ae=n.pendingProps,J=u.context,ie=a.contextType,G=Er,typeof ie=="object"&&ie!==null&&(G=Fn(ie)),R=a.getDerivedStateFromProps,(ie=typeof R=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(x!==Ae||J!==G)&&yg(n,u,r,G),$a=!1,J=n.memoizedState,u.state=J,tl(n,r,u,c),el();var he=n.memoizedState;x!==Ae||J!==he||$a||e!==null&&e.dependencies!==null&&hc(e.dependencies)?(typeof R=="function"&&(gd(n,a,R,r),he=n.memoizedState),(pe=$a||Sg(n,a,pe,r,J,he,G)||e!==null&&e.dependencies!==null&&hc(e.dependencies))?(ie||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(r,he,G),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(r,he,G)),typeof u.componentDidUpdate=="function"&&(n.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof u.componentDidUpdate!="function"||x===e.memoizedProps&&J===e.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||x===e.memoizedProps&&J===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=he),u.props=r,u.state=he,u.context=G,r=pe):(typeof u.componentDidUpdate!="function"||x===e.memoizedProps&&J===e.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||x===e.memoizedProps&&J===e.memoizedState||(n.flags|=1024),r=!1)}return u=r,Or(e,n),r=(n.flags&128)!==0,u||r?(u=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:u.render(),n.flags|=1,e!==null&&r?(n.child=Ws(n,e.child,null,c),n.child=Ws(n,null,a,c)):Tn(e,n,a,c),n.memoizedState=u.state,e=n.child):e=wa(e,n,c),e}function zg(e,n,a,r){return Bs(),n.flags|=256,Tn(e,n,a,r),n.child}var yd={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Md(e){return{baseLanes:e,cachePool:T0()}}function bd(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=gi),e}function Ig(e,n,a){var r=n.pendingProps,c=!1,u=(n.flags&128)!==0,x;if((x=u)||(x=e!==null&&e.memoizedState===null?!1:(Gn.current&2)!==0),x&&(c=!0,n.flags&=-129),x=(n.flags&32)!==0,n.flags&=-33,e===null){if(Rt){if(c?is(n):as(),(e=an)?(e=s_(e,Ni),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Ya!==null?{id:ea,overflow:ta}:null,retryLane:536870912,hydrationErrors:null},a=g0(e),a.return=n,n.child=a,Ln=n,an=null)):e=null,e===null)throw Ka(n);return Mh(e)?n.lanes=32:n.lanes=536870912,null}return u=r.children,r=r.fallback,c?(as(),c=n.mode,u=Uc({mode:"hidden",children:u},c),r=Is(r,c,a,null),u.return=n,r.return=n,u.sibling=r,n.child=u,r=n.child,r.memoizedState=Md(a),r.childLanes=bd(e,x,a),n.memoizedState=yd,rl(null,r)):(is(n),Ed(n,u))}var R=e.memoizedState;if(R!==null){var G=R.dehydrated;if(G!==null)return o1(e,n,u,x,r,G,R,a)}return c?(as(),c=r.fallback,u=n.mode,R=e.child,G=R.sibling,r=ba(R,{mode:"hidden",children:r.children}),r.subtreeFlags=R.subtreeFlags&1206910976,G!==null?c=ba(G,c):(c=Is(c,u,a,null),c.flags|=2),c.return=n,r.return=n,r.sibling=c,n.child=r,rl(null,r),r=n.child,c=e.child.memoizedState,c===null?c=Md(a):(u=c.cachePool,u!==null?(R=xn._currentValue,u=u.parent!==R?{parent:R,pool:R}:u):u=T0(),c={baseLanes:c.baseLanes|a,cachePool:u}),r.memoizedState=c,r.childLanes=bd(e,x,a),n.memoizedState=yd,rl(e.child,r)):(is(n),a=e.child,e=a.sibling,a=ba(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,e!==null&&(x=n.deletions,x===null?(n.deletions=[e],n.flags|=16):x.push(e)),n.child=a,n.memoizedState=null,a)}function Ed(e,n){return n=Uc({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function Uc(e,n){return e=ii(22,e,null,n),e.lanes=0,e}function Oc(e,n,a){return Ws(n,e.child,null,a),e=Ed(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function o1(e,n,a,r,c,u,x,R){if(a)return n.flags&256?(is(n),n.flags&=-257,Oc(e,n,R)):n.memoizedState!==null?(as(),n.child=e.child,n.flags|=128,null):(as(),u=c.fallback,x=n.mode,c=Uc({mode:"visible",children:c.children},x),u=Is(u,x,R,null),u.flags|=2,c.return=n,u.return=n,c.sibling=u,n.child=c,Ws(n,e.child,null,R),c=n.child,c.memoizedState=Md(R),c.childLanes=bd(e,r,R),n.memoizedState=yd,rl(null,c));if(is(n),Mh(u)){if(r=u.nextSibling&&u.nextSibling.dataset,r)var G=r.dgst;return r=G,r!==""&&(c=Error(s(419)),c.stack="",c.digest=r,Yo({value:c,source:null,stack:null})),Oc(e,n,R)}if(yn||Hs(e,n,R,!1),r=(R&e.childLanes)!==0,yn||r){if(ns.current!==null)return Oc(e,n,R);if(r=nn,r!==null&&(c=Xa(r,R),c!==0&&c!==x.retryLane))throw x.retryLane=c,zs(e,c),oi(r,e,c),xd;return yh(u)||Jc(),Oc(e,n,R)}return yh(u)?(n.flags|=192,n.child=e.child,null):(e=x.treeContext,an=Li(u.nextSibling),Ln=n,Rt=!0,Za=null,Ni=!1,e!==null&&x0(n,e),n=Ed(n,c.children),n.flags|=134221824,n)}function Bg(e,n,a){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),dc(e.return,n,a)}function Fg(e){for(var n=null;e!==null;){var a=e.alternate;a!==null&&yc(a)===null&&(n=e),e=e.sibling}return n}function Pc(e,n,a,r,c,u){var x=e.memoizedState;x===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:c,treeForkCount:u}:(x.isBackwards=n,x.rendering=null,x.renderingStartTime=0,x.last=r,x.tail=a,x.tailMode=c,x.treeForkCount=u)}function Td(e){var n=e.child;for(e.child=null;n!==null;){var a=n.sibling;n.sibling=e.child,e.child=n,n=a}}function Ad(e,n,a){var r=n.pendingProps,c=r.revealOrder,u=r.tail;r=r.children;var x=Gn.current;if(n.flags&128)return nl(n,x),null;var R=(x&2)!==0;if(R?(x=x&1|2,n.flags|=128):x&=1,nl(n,x),c==="backwards"&&e!==null?(Td(e),Tn(e,n,r,a),Td(e)):Tn(e,n,r,a),r=Rt?qo:0,!R&&e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Bg(e,a,n);else if(e.tag===19)Bg(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(c){case"backwards":a=Fg(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,Td(n)),Pc(n,!0,c,null,u,r);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(e=c.alternate,e!==null&&yc(e)===null){n.child=c;break}e=c.sibling,c.sibling=a,a=c,c=e}Pc(n,!0,a,null,u,r);break;case"together":Pc(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=Fg(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),Pc(n,!1,c,a,u,r)}return n.child}function Hg(e,n,a){var r=n.pendingProps;return Qa(n,n.type,r.value),Tn(e,n,r.children,a),n.child}function wa(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),ls|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(Hs(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(s(153));if(n.child!==null){for(e=n.child,a=ba(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=ba(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function Cd(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&hc(e)))}function l1(e,n,a){switch(n.tag){case 3:tn(n,n.stateNode.containerInfo),Qa(n,xn,e.memoizedState.cache),Bs();break;case 27:case 5:Nn(n);break;case 4:tn(n,n.stateNode.containerInfo);break;case 10:Qa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Jf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return is(n),n.flags|=128,null;r=Hs(e,n,a,!1);var c=n.child.childLanes;return r||(a&c)!==0?Ig(e,n,a):(is(n),e=wa(e,n,a),e!==null?e.sibling:null)}is(n);break;case 19:if(n.flags&128)return Ad(e,n,a);if(c=(e.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Hs(e,n,a,!1),r=(a&n.childLanes)!==0),c){if(r)return Ad(e,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),nl(n,Gn.current),r)break;return null;case 22:return n.lanes=0,Dg(e,n,a,n.pendingProps);case 24:Qa(n,xn,e.memoizedState.cache)}return wa(e,n,a)}function Gg(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)yn=!0;else{if(!Cd(e,a)&&(n.flags&128)===0)return yn=!1,l1(e,n,a);yn=(e.flags&131072)!==0}else yn=!1,Rt&&(n.flags&1048576)!==0&&_0(n,qo,n.index);switch(n.lanes=0,n.tag){case 16:e:{var r=n.pendingProps;if(e=js(n.elementType),n.type=e,typeof e=="function")Of(e)?(r=Ys(e,r),n.tag=1,n=Pg(null,n,e,r,a)):(n.tag=0,n=Sd(null,n,e,r,a));else{if(e!=null){var c=e.$$typeof;if(c===q){n.tag=11,n=Rg(null,n,e,r,a);break e}else if(c===K){n.tag=14,n=wg(null,n,e,r,a);break e}else if(c===ee){n.tag=10,n.type=e,n=Hg(null,n,a);break e}}throw n=Ue(e)||e,Error(s(306,n,""))}}return n;case 0:return Sd(e,n,n.type,n.pendingProps,a);case 1:return r=n.type,c=Ys(r,n.pendingProps),Pg(e,n,r,c,a);case 3:e:{if(tn(n,n.stateNode.containerInfo),e===null)throw Error(s(387));r=n.pendingProps;var u=n.memoizedState;c=u.element,qf(e,n),tl(n,r,null,a);var x=n.memoizedState;if(r=x.cache,Qa(n,xn,r),r!==u.cache&&Gf(n,[xn],a,!0),el(),r=x.element,u.isDehydrated)if(u={element:r,isDehydrated:!1,cache:x.cache},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){n=zg(e,n,r,a);break e}else if(r!==c){c=Ci(Error(s(424)),n),Yo(c),n=zg(e,n,r,a);break e}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(an=Li(e.firstChild),Ln=n,Rt=!0,Za=null,Ni=!0,a=D0(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Bs(),r===c){n=wa(e,n,a);break e}Tn(e,n,r,a)}n=n.child}return n;case 26:return Or(e,n),e===null?(a=d_(n.type,null,n.pendingProps,null))?n.memoizedState=a:Rt||(n.stateNode=Xv(n.type,n.pendingProps,Ot.current,n)):n.memoizedState=d_(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return Nn(n),e===null&&Rt&&(r=n.stateNode=l_(n.type,n.pendingProps,Ot.current),Ln=n,Ni=!0,c=an,ds(n.type)?(bh=c,an=Li(r.firstChild)):an=c),Tn(e,n,n.pendingProps.children,a),Or(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&Rt&&((c=r=an)&&(r=nM(r,n.type,n.pendingProps,Ni),r!==null?(n.stateNode=r,Ln=n,an=Li(r.firstChild),Ni=!1,c=!0):c=!1),c||Ka(n)),Nn(n),c=n.type,u=n.pendingProps,x=e!==null?e.memoizedProps:null,r=u.children,ph(c,u)?r=null:x!==null&&ph(c,x)&&(n.flags|=32),n.memoizedState!==null&&(c=td(e,n,Qy,null,null,a),Jr._currentValue=c),Or(e,n),Tn(e,n,r,a),n.child;case 6:return e===null&&Rt&&((e=a=an)&&(a=iM(a,n.pendingProps,Ni),a!==null?(n.stateNode=a,Ln=n,an=null,e=!0):e=!1),e||Ka(n)),null;case 13:return Ig(e,n,a);case 4:return tn(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=Ws(n,null,r,a):Tn(e,n,r,a),n.child;case 11:return Rg(e,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,Or(e,n),Tn(e,n,r,a),n.child;case 8:return Tn(e,n,n.pendingProps.children,a),n.child;case 12:return Tn(e,n,n.pendingProps.children,a),n.child;case 10:return Hg(e,n,a);case 9:return c=n.type._context,r=n.pendingProps.children,Gs(n),c=Fn(c),r=r(c),n.flags|=1,Tn(e,n,r,a),n.child;case 14:return wg(e,n,n.type,n.pendingProps,a);case 15:return Ng(e,n,n.type,n.pendingProps,a);case 19:return Ad(e,n,a);case 31:return r1(e,n,a);case 22:return Dg(e,n,a,n.pendingProps);case 24:return Gs(n),r=Fn(xn),e===null?(c=jf(),c===null&&(c=nn,u=kf(),c.pooledCache=u,u.refCount++,u!==null&&(c.pooledCacheLanes|=a),c=u),n.memoizedState={parent:r,cache:c},Wf(n),Qa(n,xn,c)):((e.lanes&a)!==0&&(qf(e,n),tl(n,null,null,a),el()),c=e.memoizedState,u=n.memoizedState,c.parent!==r?(c={parent:r,cache:r},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),Qa(n,xn,r)):(r=u.cache,Qa(n,xn,r),r!==c.cache&&Gf(n,[xn],a,!0))),Tn(e,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=e===null?18882560:18874368:Rt&&uc(n),e!==null&&e.memoizedProps.name!==r.name?n.flags|=4194816:Or(e,n),Tn(e,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Na(e){e.flags|=4}function Rd(e,n,a,r,c){var u;if((u=(e.mode&32)!==0)&&(u=a===null?g_(n,r):g_(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),u){if(e.flags|=16777216,(c&335544128)===c)if(e.stateNode.complete)e.flags|=8192;else if(Mv())e.flags|=8192;else throw Xs=vc,Xf}else e.flags&=-16777217}function kg(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!v_(n))if(Mv())e.flags|=8192;else throw Xs=vc,Xf}function zc(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?dr():536870912,e.lanes|=n,Fr|=n)}function ol(e,n){if(!Rt)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null}}function sn(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,r=0;if(n)for(var c=e.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags&1206910976,r|=c.flags&1206910976,c.return=e,c=c.sibling;else for(c=e.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags,r|=c.flags,c.return=e,c=c.sibling;return e.subtreeFlags|=r,e.childLanes=a,n}function c1(e,n,a){var r=n.pendingProps;switch(If(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return sn(n),null;case 1:return sn(n),null;case 3:return a=n.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),Aa(xn),Q(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(Cr(n)?Na(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Ff())),sn(n),null;case 26:var c=n.type,u=n.memoizedState;return e===null?(Na(n),u!==null?(sn(n),kg(n,u)):(sn(n),Rd(n,c,null,r,a))):u?u!==e.memoizedState?(Na(n),sn(n),kg(n,u)):(sn(n),n.flags&=-16777217):(e=e.memoizedProps,e!==r&&Na(n),sn(n),Rd(n,c,e,r,a)),null;case 27:if(Vt(n),a=Ot.current,c=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&Na(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return sn(n),n.subtreeFlags&=-33554433,null}e=mt.current,Cr(n)?S0(n):(e=l_(c,r,a),n.stateNode=e,Na(n))}return sn(n),n.subtreeFlags&=-33554433,null;case 5:if(Vt(n),c=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&Na(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return sn(n),n.subtreeFlags&=-33554433,null}if(u=mt.current,Cr(n))S0(n);else{var x=_l(Ot.current);switch(u){case 1:u=x.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:u=x.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":u=x.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":u=x.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":u=x.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof r.is=="string"?x.createElement("select",{is:r.is}):x.createElement("select"),r.multiple?u.multiple=!0:r.size&&(u.size=r.size);break;default:u=typeof r.is=="string"?x.createElement(c,{is:r.is}):x.createElement(c)}}u[En]=n,u[Bn]=r;e:for(x=n.child;x!==null;){if(x.tag===5||x.tag===6)u.appendChild(x.stateNode);else if(x.tag!==4&&x.tag!==27&&x.child!==null){x.child.return=x,x=x.child;continue}if(x===n)break e;for(;x.sibling===null;){if(x.return===null||x.return===n)break e;x=x.return}x.sibling.return=x.return,x=x.sibling}n.stateNode=u;e:switch(Vn(u,c,r),c){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}r&&Na(n)}}return sn(n),n.subtreeFlags&=-33554433,Rd(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==r&&Na(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(e=Ot.current,Cr(n)){if(e=n.stateNode,a=n.memoizedProps,r=null,c=Ln,c!==null)switch(c.tag){case 27:case 5:r=c.memoizedProps}e[En]=n,e=!!(e.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||Gv(e.nodeValue,a)),e||Ka(n,!0)}else e=_l(e).createTextNode(r),e[En]=n,n.stateNode=e}return sn(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(r=Cr(n),a!==null){if(e===null){if(!r)throw Error(s(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(557));e[En]=n}else Bs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;sn(n),e=!1}else a=Ff(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(hi(n),n):(hi(n),null);if((n.flags&128)!==0)throw Error(s(558))}return sn(n),null;case 13:if(r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(c=Cr(n),r!==null&&r.dehydrated!==null){if(e===null){if(!c)throw Error(s(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(s(317));c[En]=n}else Bs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;sn(n),c=!1}else c=Ff(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(hi(n),n):(hi(n),null)}return hi(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,e=e!==null&&e.memoizedState!==null,a&&(r=n.child,c=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(c=r.alternate.memoizedState.cachePool.pool),u=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(u=r.memoizedState.cachePool.pool),u!==c&&(r.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),zc(n,n.updateQueue),sn(n),null);case 4:return Q(),e===null&&ch(n.stateNode.containerInfo),n.flags|=67108864,sn(n),null;case 10:return Aa(n.type),sn(n),null;case 19:if($f(n),r=n.memoizedState,r===null)return sn(n),null;if(c=(n.flags&128)!==0,u=r.rendering,u===null)if(c)ol(r,!1);else{if(vn!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(u=yc(e),u!==null){for(n.flags|=128,ol(r,!1),e=u.updateQueue,n.updateQueue=e,zc(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)m0(a,e),a=a.sibling;return nl(n,Gn.current&1|2),Rt&&Ea(n,r.treeForkCount),n.child}e=e.sibling}r.tail!==null&&xe()>Yc&&(n.flags|=128,c=!0,ol(r,!1),n.lanes=4194304)}else{if(!c)if(e=yc(u),e!==null){if(n.flags|=128,c=!0,e=e.updateQueue,n.updateQueue=e,zc(n,e),ol(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!u.alternate&&!Rt)return sn(n),null}else 2*xe()-r.renderingStartTime>Yc&&a!==536870912&&(n.flags|=128,c=!0,ol(r,!1),n.lanes=4194304);r.isBackwards?(u.sibling=n.child,n.child=u):(e=r.last,e!==null?e.sibling=u:n.child=u,r.last=u)}if(r.tail!==null){e=r.tail;e:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=xe(),e.sibling=null,u=Gn.current,u=c?u&1|2:u&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||Rt?nl(n,u):(a=u,it(Hn,n),it(Gn,a),Wn===null&&(Wn=n)),Rt&&Ea(n,r.treeForkCount),e}return sn(n),null;case 22:case 23:return hi(n),Qf(),r=n.memoizedState!==null,e!==null?e.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(sn(n),n.subtreeFlags&6&&(n.flags|=8192)):sn(n),a=n.updateQueue,a!==null&&zc(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),e!==null&&lt(Vs),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Aa(xn),sn(n),null;case 25:return null;case 30:return n.flags|=33554432,sn(n),null}throw Error(s(156,n.tag))}function u1(e,n){switch(If(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Aa(xn),Q(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return Vt(n),null;case 31:if(n.memoizedState!==null){if(hi(n),n.alternate===null)throw Error(s(340));Bs()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(hi(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Bs()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return $f(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return Q(),null;case 10:return Aa(n.type),null;case 22:case 23:return hi(n),Qf(),e!==null&&lt(Vs),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Aa(xn),null;case 25:return null;default:return null}}function Vg(e,n){switch(If(n),n.tag){case 3:Aa(xn),Q();break;case 26:case 27:case 5:Vt(n);break;case 4:Q();break;case 31:n.memoizedState!==null&&hi(n);break;case 13:hi(n);break;case 19:$f(n);break;case 10:Aa(n.type);break;case 22:case 23:hi(n),Qf(),e!==null&&lt(Vs);break;case 24:Aa(xn)}}function ll(e,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var c=r.next;a=c;do{if((a.tag&e)===e){r=void 0;var u=a.create,x=a.inst;r=u(),x.destroy=r}a=a.next}while(a!==c)}}catch(R){Qt(n,n.return,R)}}function ss(e,n,a){try{var r=n.updateQueue,c=r!==null?r.lastEffect:null;if(c!==null){var u=c.next;r=u;do{if((r.tag&e)===e){var x=r.inst,R=x.destroy;if(R!==void 0){x.destroy=void 0,c=n;var G=a,ie=R;try{ie()}catch(pe){Qt(c,G,pe)}}}r=r.next}while(r!==u)}}catch(pe){Qt(n,n.return,pe)}}function jg(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{U0(n,a)}catch(r){Qt(e,e.return,r)}}}function Xg(e,n,a){a.props=Ys(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(r){Qt(e,n,r)}}function na(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var c=e.stateNode,u=ya(e.memoizedProps,c);(c.ref===null||c.ref.name!==u)&&(c.ref=Jv(u)),r=c.ref;break;case 7:if(e.stateNode===null){var x=new _i(e);_(e.child,!1,eM,x,void 0,void 0),e.stateNode=x}r=e.stateNode;break;default:r=e.stateNode}typeof a=="function"?e.refCleanup=a(r):a.current=r}}catch(R){Qt(e,n,R)}}function kn(e,n){var a=e.ref,r=e.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(c){Qt(e,n,c)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){Qt(e,n,c)}else a.current=null}function Ic(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var a=0;a<n.length;a++)a_(e.stateNode,n[a])}function Wg(e){for(var n=e.return;n!==null&&(Nd(n)&&a_(e.stateNode,n.stateNode),!wd(n));)n=n.return}function cl(e){for(var n=e.return;n!==null&&(Nd(n)&&tM(e.stateNode,n.stateNode),!wd(n));)n=n.return}function wd(e){return e.tag===5||e.tag===3||e.tag===27}function Nd(e){return e&&e.tag===7&&e.stateNode!==null}function Dd(e){var n=e.type,a=e.memoizedProps,r=e.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break e;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(c){Qt(e,e.return,c)}}function Ld(e,n,a){try{var r=e.stateNode;z1(r,e.type,a,n),r[Bn]=n}catch(c){Qt(e,e.return,c)}}function qg(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&ds(e.type)||e.tag===4}function Ud(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||qg(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&ds(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Od(e,n,a,r){var c=e.tag;if(c===5||c===6)c=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=$i)),Ic(e,r),pt=!0;else if(c!==4&&(c===27&&(Ic(e,r),r=null,ds(e.type)&&(a=e.stateNode,n=null)),e=e.child,e!==null))for(Od(e,n,a,r),e=e.sibling;e!==null;)Od(e,n,a,r),e=e.sibling}function Bc(e,n,a,r){var c=e.tag;if(c===5||c===6)c=e.stateNode,n?a.insertBefore(c,n):a.appendChild(c),Ic(e,r),pt=!0;else if(c!==4&&(c===27&&(Ic(e,r),r=null,ds(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(Bc(e,n,a,r),e=e.sibling;e!==null;)Bc(e,n,a,r),e=e.sibling}function Yg(e){var n=e.stateNode,a=e.memoizedProps;try{for(var r=e.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Vn(n,r,a),n[En]=e,n[Bn]=a}catch(u){Qt(e,e.return,u)}}var Fc=!1,pi=null;function Zg(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Fc=!0)}var ia=null;function Kg(){var e=ia;return ia=null,e}var ai=0;function Pr(e,n,a,r,c){return ai=0,Qg(e.child,n,a,r,c)}function Qg(e,n,a,r,c){for(var u=!1;e!==null;){if(e.tag===5){var x=e.stateNode;if(r!==null){var R=vh(x);r.push(R),R.view&&(u=!0)}else u||vh(x).view&&(u=!0);Fc=!0,Kv(x,ai===0?n:n+"_"+ai,a),ai++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&c||Qg(e.child,n,a,r,c)&&(u=!0));e=e.sibling}return u}function aa(e,n){for(;e!==null;)e.tag===5?Qv(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||aa(e.child,n)),e=e.sibling}function Hc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Hc(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=Ma(n.default,n.share),n!=="none"&&(Pr(e,a,n,null,!1)||aa(e.child,!1))}e=e.sibling}}function Pd(e,n){if(e.tag===30){var a=e.stateNode,r=e.memoizedProps,c=ya(r,a),u=Ma(r.default,a.paired?r.share:r.enter);u!=="none"?Pr(e,c,u,null,!1)?(Hc(e),a.paired||n||Vr(e,r.onEnter)):aa(e.child,!1):Hc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Pd(e,n),e=e.sibling;else Hc(e)}function zd(e){if(pi!==null&&pi.size!==0){var n=pi;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var c=n.get(r);if(c!==void 0){var u=Ma(a.default,a.share);if(u!=="none"&&(Pr(e,r,u,null,!1)?(u=e.stateNode,c.paired=u,u.paired=c,Vr(e,a.onShare)):aa(e.child,!1)),n.delete(r),n.size===0)break}}}zd(e)}e=e.sibling}}}function Id(e){if(e.tag===30){var n=e.memoizedProps,a=ya(n,e.stateNode),r=pi!==null?pi.get(a):void 0,c=Ma(n.default,r!==void 0?n.share:n.exit);c!=="none"&&(Pr(e,a,c,null,!1)?r!==void 0?(c=e.stateNode,r.paired=c,c.paired=r,pi.delete(a),Vr(e,n.onShare)):Vr(e,n.onExit):aa(e.child,!1)),pi!==null&&zd(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Id(e),e=e.sibling;else pi!==null&&zd(e)}function Jg(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=ya(n,e.stateNode);n=Ma(n.default,n.update),e.flags&=-5,n!=="none"&&Pr(e,a,n,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Jg(e);e=e.sibling}}function Bd(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.stateNode;n.paired!==null&&(n.paired=null,aa(e.child,!1))}Bd(e)}e=e.sibling}}function Gc(e){if(e.tag===30)e.stateNode.paired=null,aa(e.child,!1),Bd(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Gc(e),e=e.sibling;else Bd(e)}function $g(e){for(e=e.child;e!==null;)e.tag===30?aa(e.child,!1):(e.subtreeFlags&33554432)!==0&&$g(e),e=e.sibling}function Fd(e,n,a,r,c,u,x){for(var R=!1;n!==null;){if(n.tag===5){var G=n.stateNode;if(u!==null&&ai<u.length){var ie=u[ai],pe=vh(G);(ie.view||pe.view)&&(R=!0);var Ae;if(Ae=(e.flags&4)===0)if(pe.clip)Ae=!0;else{Ae=ie.rect;var J=pe.rect;Ae=Ae.y!==J.y||Ae.x!==J.x||Ae.height!==J.height||Ae.width!==J.width}Ae&&(e.flags|=4),pe.abs?pe=!ie.abs:(ie=ie.rect,pe=pe.rect,pe=ie.height!==pe.height||ie.width!==pe.width),pe&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Kv(G,ai===0?a:a+"_"+ai,c),R&&(e.flags&4)!==0||(ia===null&&(ia=[]),ia.push(G,ai===0?r:r+"_"+ai,n.memoizedProps)),ai++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&x?e.flags|=n.flags&32:Fd(e,n.child,a,r,c,u,x)&&(R=!0));n=n.sibling}return R}function ev(e,n){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,r=e.stateNode,c=ya(a,r),u=Ma(a.default,a.update),x;x=e.memoizedState,e.memoizedState=null,r=e;var R=e.child;ai=0,c=Fd(r,R,c,c,u,x,!1),(e.flags&4)!==0&&c&&Vr(e,a.onUpdate)}else(e.subtreeFlags&33554432)!==0&&ev(e);e=e.sibling}}var Un=!1,Yt=!1,sa=!1,Hd=!1,tv=typeof WeakSet=="function"?WeakSet:Set,On=null,ra=!1,ul=!1,kc=!1,Gd=!1;function f1(e,n,a){if(e=e.containerInfo,dh=$r,e=s0(e),Cf(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var c=r.getSelection&&r.getSelection();if(c&&c.rangeCount!==0){r=c.anchorNode;var u=c.anchorOffset,x=c.focusNode;c=c.focusOffset;try{r.nodeType,x.nodeType}catch{r=null;break e}var R=0,G=-1,ie=-1,pe=0,Ae=0,J=e,he=null;t:for(;;){for(var qe;J!==r||u!==0&&J.nodeType!==3||(G=R+u),J!==x||c!==0&&J.nodeType!==3||(ie=R+c),J.nodeType===3&&(R+=J.nodeValue.length),(qe=J.firstChild)!==null;)he=J,J=qe;for(;;){if(J===e)break t;if(he===r&&++pe===u&&(G=R),he===x&&++Ae===c&&(ie=R),(qe=J.nextSibling)!==null)break;J=he,he=J.parentNode}J=qe}r=G===-1||ie===-1?null:{start:G,end:ie}}else r=null}r=r||{start:0,end:0}}else r=null;for(hh={focusedElem:e,selectionRange:r},$r=!1,a=(a&335544064)===a,On=n,n=a?9270:1024;On!==null;){if(e=On,a&&(r=e.deletions,r!==null))for(u=0;u<r.length;u++)a&&Id(r[u]);if(e.alternate===null&&(e.flags&2)!==0)a&&Zg(e),Vc(a);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&Id(r),Vc(a);continue}else if(r!==null&&r.memoizedState!==null){a&&Zg(e),Vc(a);continue}}r=e.child,(e.subtreeFlags&n)!==0&&r!==null?(r.return=e,On=r):(a&&Jg(e),Vc(a))}}pi=null}function Vc(e){for(;On!==null;){var n=On,a=e,r=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&r!==null){a=void 0,c=r.memoizedProps,r=r.memoizedState;var u=n.stateNode;try{var x=Ys(n.type,c);a=u.getSnapshotBeforeUpdate(x,r),u.__reactInternalSnapshotBeforeUpdate=a}catch(R){Qt(n,n.return,R)}}break;case 3:if((c&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)Sh(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":Sh(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=ya(r.memoizedProps,r.stateNode),c=n.memoizedProps,c=Ma(c.default,c.update),c!=="none"&&Pr(r,a,c,r.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,On=r;break}On=n.return}}function nv(e,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:oa(e,a),r&4&&ll(5,a);break;case 1:if(oa(e,a),r&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(x){Qt(a,a.return,x)}else{var c=Ys(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(c,n,e.__reactInternalSnapshotBeforeUpdate)}catch(x){Qt(a,a.return,x)}}r&64&&jg(a),r&512&&na(a,a.return);break;case 3:if(oa(e,a),r&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{U0(e,n)}catch(x){Qt(a,a.return,x)}}break;case 27:n===null&&r&4&&Yg(a);case 26:case 5:oa(e,a),n===null&&r&4&&Dd(a),r&512&&na(a,a.return);break;case 12:oa(e,a);break;case 31:oa(e,a),r&4&&rv(e,a);break;case 13:oa(e,a),r&4&&ov(e,a),r&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=b1.bind(null,a),aM(e,a))));break;case 22:if(r=a.memoizedState!==null||Un,!r){var u=n!==null&&n.memoizedState!==null||Yt;n=Un,c=Yt,Un=r,(Yt=u)&&!c?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Vi(e,a,r)):oa(e,a),Un=n,Yt=c}break;case 30:oa(e,a),r&512&&na(a,a.return);break;case 7:r&512&&na(a,a.return);default:oa(e,a)}}function kd(e,n){for(e=e.child;e!==null;)iv(e,n),e=e.sibling}function iv(e,n){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var c=e.stateNode,u=e.memoizedProps.style,x=u!=null&&u.hasOwnProperty("display")?u.display:null;c.style.display=x==null||typeof x=="boolean"?"":(""+x).trim()}}catch(G){Qt(e,e.return,G)}Vd(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,pt=!0}catch(G){Qt(e,e.return,G)}break;case 18:try{var R=e.stateNode;n?Zv(R,!0):Zv(e.stateNode,!1)}catch(G){Qt(e,e.return,G)}break;case 22:case 23:e.memoizedState===null&&kd(e,n);break;default:kd(e,n)}}function Vd(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var a=e,r=n;switch(a.tag){case 4:iv(a,r);break e;case 22:a.memoizedState===null&&Vd(a,r);break e;default:Vd(a,r)}}e=e.sibling}}function av(e){var n=e.alternate;n!==null&&(e.alternate=null,av(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&Ie(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var ln=null,si=!1;function Gi(e,n,a){for(a=a.child;a!==null;)sv(e,n,a),a=a.sibling}function sv(e,n,a){if(ft&&typeof ft.onCommitFiberUnmount=="function")try{ft.onCommitFiberUnmount(rt,a)}catch{}switch(a.tag){case 26:Yt||kn(a,n),Gi(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Yt&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Yt||kn(a,n),cl(a);var r=ln,c=si;ds(a.type)&&(ln=a.stateNode,si=!1),Gi(e,n,a),c_(a.stateNode,a.type,a.memoizedProps),ln=r,si=c;break;case 5:Yt||kn(a,n),cl(a);case 6:if(a.tag===6&&cl(a),r=ln,c=si,ln=null,Gi(e,n,a),ln=r,si=c,ln!==null)if(si)try{(ln.nodeType===9?ln.body:ln.nodeName==="HTML"?ln.ownerDocument.body:ln).removeChild(a.stateNode),pt=!0}catch(u){Qt(a,n,u)}else try{ln.removeChild(a.stateNode),pt=!0}catch(u){Qt(a,n,u)}break;case 18:ln!==null&&(si?(e=ln,Yv(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),eo(e)):Yv(ln,a.stateNode));break;case 4:r=ln,c=si,ln=a.stateNode.containerInfo,si=!0,Gi(e,n,a),ln=r,si=c;break;case 0:case 11:case 14:case 15:ss(2,a,n),Yt||ss(4,a,n),Gi(e,n,a);break;case 1:Yt||(kn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&Xg(a,n,r)),Gi(e,n,a);break;case 21:Gi(e,n,a);break;case 22:Yt=(r=Yt)||a.memoizedState!==null,Gi(e,n,a),Yt=r;break;case 30:kn(a,n),Gi(e,n,a);break;case 7:Yt||kn(a,n),Gi(e,n,a);break;default:Gi(e,n,a)}}function rv(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{eo(e)}catch(a){Qt(n,n.return,a)}}}function ov(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{eo(e)}catch(a){Qt(n,n.return,a)}}function d1(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new tv),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new tv),n;default:throw Error(s(435,e.tag))}}function jc(e,n){var a=d1(e);n.forEach(function(r){if(!a.has(r)){a.add(r);var c=E1.bind(null,e,r);r.then(c,c)}})}function Jn(e,n,a){var r=n.deletions;if(r!==null)for(var c=0;c<r.length;c++){var u=r[c],x=e,R=n,G=R;e:for(;G!==null;){switch(G.tag){case 27:if(ds(G.type)){ln=G.stateNode,si=!1;break e}break;case 5:ln=G.stateNode,si=!1;break e;case 3:case 4:ln=G.stateNode.containerInfo,si=!0;break e}G=G.return}if(ln===null)throw Error(s(160));sv(x,R,u),ln=null,si=!1,x=u.alternate,x!==null&&(x.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)lv(n,e,a),n=n.sibling}var ki=null;function lv(e,n,a){var r=e.alternate,c=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(c&4&&(r=e.updateQueue,r=r!==null?r.events:null,r!==null))for(var u=0;u<r.length;u++){var x=r[u];x.ref.impl=x.nextImpl}Jn(n,e,a),$n(e),c&4&&(ss(3,e,e.return),ll(3,e),ss(5,e,e.return));break;case 1:Jn(n,e,a),$n(e),c&512&&(Yt||r===null||kn(r,r.return)),c&64&&Un&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(u=ki,Jn(n,e,a),$n(e),c&512&&(Yt||r===null||kn(r,r.return)),c&4)if(c=r!==null?r.memoizedState:null,a=e.memoizedState,r===null)if(a===null)if(e.stateNode===null)if(Un)e.stateNode=Xv(e.type,e.memoizedProps,n.containerInfo,e);else{e:{n=e.type,a=e.memoizedProps,c=u.ownerDocument||u;t:switch(n){case"title":r=c.getElementsByTagName("title")[0],(!r||r[ze]||r[En]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=c.createElement(n),c.head.insertBefore(r,c.querySelector("head > title"))),Vn(r,n,a),r[En]=e,Xe(r),n=r;break e;case"link":if(u=m_("link","href",c).get(n+(a.href||""))){for(x=0;x<u.length;x++)if(r=u[x],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){u.splice(x,1);break t}}r=c.createElement(n),Vn(r,n,a),c.head.appendChild(r);break;case"meta":if(u=m_("meta","content",c).get(n+(a.content||""))){for(x=0;x<u.length;x++)if(r=u[x],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){u.splice(x,1);break t}}r=c.createElement(n),Vn(r,n,a),c.head.appendChild(r);break;default:throw Error(s(468,n))}r[En]=e,Xe(r),n=r}e.stateNode=n}else Un||Ch(u,e.type,e.stateNode);else e.stateNode=p_(u,a,e.memoizedProps);else c!==a?(c===null?(n=r.stateNode,n===null||Yt||n.parentNode.removeChild(n)):c.count--,a===null?Un||Ch(u,e.type,e.stateNode):p_(u,a,e.memoizedProps)):a===null&&e.stateNode!==null&&Ld(e,e.memoizedProps,r.memoizedProps);break;case 27:Jn(n,e,a),$n(e),c&512&&(Yt||r===null||kn(r,r.return)),r!==null&&c&4&&Ld(e,e.memoizedProps,r.memoizedProps);break;case 5:if(u=sa,sa=!1,Jn(n,e,a),sa=u,$n(e),c&512&&(Yt||r===null||kn(r,r.return)),e.flags&32){n=e.stateNode;try{vr(n,""),pt=!0}catch(pe){Qt(e,e.return,pe)}}c&4&&e.stateNode!=null&&(n=e.memoizedProps,Ld(e,n,r!==null?r.memoizedProps:n)),c&1024&&(Hd=!0);break;case 6:if(Jn(n,e,a),$n(e),c&4){if(e.stateNode===null)throw Error(s(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n,pt=!0}catch(pe){Qt(e,e.return,pe)}}break;case 3:if(pt=!1,su=null,u=ki,ki=xl(n.containerInfo),Jn(n,e,a),ki=u,$n(e),c&4&&r!==null&&r.memoizedState.isDehydrated)try{eo(n.containerInfo)}catch(pe){Qt(e,e.return,pe)}Hd&&(Hd=!1,cv(e)),pt=!1;break;case 4:c=sa,sa=Un,r=Us(),u=ki,ki=xl(e.stateNode.containerInfo),Jn(n,e,a),$n(e),ki=u,pt&&ul&&(kc=!0),pt=r,sa=c;break;case 12:Jn(n,e,a),$n(e);break;case 31:Jn(n,e,a),$n(e),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,jc(e,n)));break;case 13:Jn(n,e,a),$n(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(qc=xe()),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,jc(e,n)));break;case 22:u=e.memoizedState!==null,x=r!==null&&r.memoizedState!==null;var R=Un,G=Yt,ie=sa;Un=R||u,sa=ie||u,Yt=G||x,Jn(n,e,a),Yt=G,sa=ie,Un=R,$n(e),c&8192&&(n=e.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,!u||r===null||x||Un||Yt||(n=x||Yt,a=Un,r=Yt,Un=u||Un,Yt=n,rs(e,2),Un=a,Yt=r),!u&&sa||kd(e,u)),c&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,jc(e,a))));break;case 19:Jn(n,e,a),$n(e),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,jc(e,n)));break;case 30:c&512&&(Yt||r===null||kn(r,r.return)),c=Us(),u=ul,x=(a&335544064)===a,R=e.memoizedProps,ul=x&&Ma(R.default,R.update)!=="none",Jn(n,e,a),$n(e),x&&r!==null&&pt&&(e.flags|=4),ul=u,pt=c;break;case 21:break;case 7:c&512&&(Yt||r===null||kn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Jn(n,e,a),$n(e)}}function $n(e){var n=e.flags;if(n&2){try{for(var a,r=e.return;r!==null;){if(qg(r)){a=r;break}r=r.return}r=null;for(var c=e.return;c!==null;){if(Nd(c)){var u=c.stateNode;r===null?r=[u]:r.push(u)}if(wd(c))break;c=c.return}var x=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var R=a.stateNode,G=Ud(e);Bc(e,G,R,x);break;case 5:var ie=a.stateNode;a.flags&32&&(vr(ie,""),a.flags&=-33);var pe=Ud(e);Bc(e,pe,ie,x);break;case 3:case 4:var Ae=a.stateNode.containerInfo,J=Ud(e);Od(e,J,Ae,x);break;default:throw Error(s(161))}}catch(he){Qt(e,e.return,he)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function cv(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;cv(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,$r=!0,n.reset(),$r=!1),e=e.sibling}}function zr(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)uv(n,e),n=n.sibling;else ev(n)}function uv(e,n){var a=e.alternate;if(a===null)Pd(e,!1);else switch(e.tag){case 3:if(Gd=ra=!1,Kg(),zr(n,e),!ra&&!kc){if(e=ia,e!==null)for(var r=0;r<e.length;r+=3){a=e[r];var c=e[r+1];Qv(a,e[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Gd=!0}ia=null;break;case 5:zr(n,e);break;case 4:r=ra,ra=!1,zr(n,e),ra&&(kc=!0),ra=r;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?Pd(e,!1):zr(n,e));break;case 30:r=ra,c=Kg(),ra=!1,zr(n,e),ra&&(e.flags|=4);var u=e.memoizedProps,x=e.stateNode;n=ya(u,x),x=ya(a.memoizedProps,x);var R=Ma(u.default,u.update);R==="none"?n=!1:(u=a.memoizedState,a.memoizedState=null,a=e.child,ai=0,n=Fd(e,a,n,x,R,u,!0),ai!==(u===null?0:u.length)&&(e.flags|=32)),(e.flags&4)!==0&&n?(Vr(e,e.memoizedProps.onUpdate),ia=c):c!==null&&(c.push.apply(c,ia),ia=c),ra=(e.flags&32)!==0?!0:r;break;default:zr(n,e)}}function oa(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)nv(e,n.alternate,n),n=n.sibling}function rs(e,n){for(e=e.child;e!==null;){var a=e,r=n;switch(a.tag){case 0:case 11:case 14:case 15:ss(4,a,a.return),rs(a,r);break;case 1:kn(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&Xg(a,a.return,c),rs(a,r);break;case 27:(r&2)!==0&&c_(a.stateNode,a.type,a.memoizedProps);case 5:kn(a,a.return),a.tag!==5&&a.tag!==27||cl(a),rs(a,r);break;case 6:cl(a);break;case 26:kn(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||Yt||c.parentNode.removeChild(c),rs(a,r);break;case 22:a.memoizedState===null&&rs(a,r);break;case 30:kn(a,a.return),rs(a,r);break;case 7:kn(a,a.return);default:rs(a,r)}e=e.sibling}}function Vi(e,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,c=e,u=n,x=u.flags,R=(a&1)!==0;switch(u.tag){case 0:case 11:case 15:Vi(c,u,a),ll(4,u);break;case 1:if(Vi(c,u,a),r=u,c=r.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(pe){Qt(r,r.return,pe)}if(r=u,c=r.updateQueue,c!==null){var G=r.stateNode;try{var ie=c.shared.hiddenCallbacks;if(ie!==null)for(c.shared.hiddenCallbacks=null,c=0;c<ie.length;c++)L0(ie[c],G)}catch(pe){Qt(r,r.return,pe)}}R&&x&64&&jg(u),na(u,u.return);break;case 27:(a&2)!==0&&Yg(u);case 5:u.tag!==5&&u.tag!==27||Wg(u),Vi(c,u,a),R&&r===null&&x&4&&Dd(u),na(u,u.return);break;case 6:Wg(u);break;case 26:G=u.stateNode,u.memoizedState!==null||G===null||Un||Ch(xl(G.ownerDocument),u.type,G),Vi(c,u,a),R&&r===null&&x&4&&Dd(u),na(u,u.return);break;case 12:Vi(c,u,a);break;case 31:Vi(c,u,a),R&&x&4&&rv(c,u);break;case 13:Vi(c,u,a),R&&x&4&&ov(c,u);break;case 22:u.memoizedState===null&&Vi(c,u,a),na(u,u.return);break;case 30:Vi(c,u,a),na(u,u.return);break;case 7:na(u,u.return);default:Vi(c,u,a)}n=n.sibling}}function jd(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Zo(a))}function Xd(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Zo(e))}function Di(e,n,a,r){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)fv(e,n,a,r),n=n.sibling;else c&&$g(n)}function fv(e,n,a,r){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Gc(n);var u=n.flags;switch(n.tag){case 0:case 11:case 15:Di(e,n,a,r),u&2048&&ll(9,n);break;case 1:Di(e,n,a,r);break;case 3:Di(e,n,a,r),c&&Gd&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),u&2048&&(u=null,n.alternate!==null&&(u=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==u&&(n.refCount++,u!=null&&Zo(u)));break;case 12:if(u&2048){Di(e,n,a,r),u=n.stateNode;try{var x=n.memoizedProps,R=x.id,G=x.onPostCommit;typeof G=="function"&&G(R,n.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(ie){Qt(n,n.return,ie)}}else Di(e,n,a,r);break;case 31:Di(e,n,a,r);break;case 13:Di(e,n,a,r);break;case 23:break;case 22:x=n.stateNode,R=n.alternate,n.memoizedState!==null?(c&&R!==null&&R.memoizedState===null&&Gc(R),x._visibility&2?Di(e,n,a,r):fl(e,n)):(c&&R!==null&&R.memoizedState!==null&&Gc(n),x._visibility&2?Di(e,n,a,r):(x._visibility|=2,Ir(e,n,a,r,(n.subtreeFlags&10256)!==0||!1))),u&2048&&jd(R,n);break;case 24:Di(e,n,a,r),u&2048&&Xd(n.alternate,n);break;case 30:c&&(u=n.alternate,u!==null&&(aa(u.child,!0),aa(n.child,!0))),Di(e,n,a,r);break;default:Di(e,n,a,r)}}function Ir(e,n,a,r,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var u=e,x=n,R=a,G=r,ie=x.flags;switch(x.tag){case 0:case 11:case 15:Ir(u,x,R,G,c),ll(8,x);break;case 23:break;case 22:var pe=x.stateNode;x.memoizedState!==null?pe._visibility&2?Ir(u,x,R,G,c):fl(u,x):(pe._visibility|=2,Ir(u,x,R,G,c)),c&&ie&2048&&jd(x.alternate,x);break;case 24:Ir(u,x,R,G,c),c&&ie&2048&&Xd(x.alternate,x);break;default:Ir(u,x,R,G,c)}n=n.sibling}}function fl(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,r=n,c=r.flags;switch(r.tag){case 22:fl(a,r),c&2048&&jd(r.alternate,r);break;case 24:fl(a,r),c&2048&&Xd(r.alternate,r);break;default:fl(a,r)}n=n.sibling}}var Zs=8192;function Ks(e,n,a){if(e.subtreeFlags&Zs)for(e=e.child;e!==null;)dv(e,n,a),e=e.sibling}function dv(e,n,a){switch(e.tag){case 26:Ks(e,n,a),e.flags&Zs&&(e.memoizedState!==null?_M(a,ki,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&x_(a,e)));break;case 5:Ks(e,n,a),e.flags&Zs&&(e=e.stateNode,(n&335544128)===n&&x_(a,e));break;case 3:case 4:var r=ki;ki=xl(e.stateNode.containerInfo),Ks(e,n,a),ki=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Zs,Zs=16777216,Ks(e,n,a),Zs=r):Ks(e,n,a));break;case 30:if((e.flags&Zs)!==0&&(r=e.memoizedProps.name,r!=null&&r!=="auto")){var c=e.stateNode;c.paired=null,pi===null&&(pi=new Map),pi.set(r,c)}Ks(e,n,a);break;default:Ks(e,n,a)}}function hv(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function dl(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];On=r,mv(r,e)}hv(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)pv(e),e=e.sibling}function pv(e){switch(e.tag){case 0:case 11:case 15:dl(e),e.flags&2048&&ss(9,e,e.return);break;case 3:dl(e);break;case 12:dl(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Xc(e)):dl(e);break;default:dl(e)}}function Xc(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];On=r,mv(r,e)}hv(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:ss(8,n,n.return),Xc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Xc(n));break;default:Xc(n)}e=e.sibling}}function mv(e,n){for(;On!==null;){var a=On;switch(a.tag){case 0:case 11:case 15:ss(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Zo(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,On=r;else e:for(a=e;On!==null;){r=On;var c=r.sibling,u=r.return;if(av(r),r===a){On=null;break e}if(c!==null){c.return=u,On=c;break e}On=u}}}var h1={getCacheForType:function(e){var n=Fn(xn),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return Fn(xn).controller.signal}},p1=typeof WeakMap=="function"?WeakMap:Map,qt=0,nn=null,Nt=null,Pt=0,Kt=0,mi=null,os=!1,Br=!1,Wd=!1,Da=0,vn=0,ls=0,Qs=0,Wc=0,gi=0,Fr=0,hl=null,ri=null,qd=!1,qc=0,gv=0,Yc=1/0,Zc=null,cs=null,hn=0,ji=null,Js=null,la=0,Yd=0,Zd=null,vv=null,Hr=null,Gr=null,kr=null,pl=0,Kc=null;function vi(){return(qt&2)!==0&&Pt!==0?Pt&-Pt:ae.T!==null?sh():Io()}function _v(){if(gi===0)if((Pt&536870912)===0||Rt){var e=ui;ui<<=1,(ui&3932160)===0&&(ui=262144),gi=e}else gi=536870912;return e=Hn.current,e!==null&&(e.flags|=32),gi}function Vr(e,n){if(n!=null){var a=e.stateNode,r=a.ref;r===null&&(r=a.ref=Jv(ya(e.memoizedProps,a))),Gr===null&&(Gr=[]),Gr.push(n.bind(null,r))}}function oi(e,n,a){(e===nn&&(Kt===2||Kt===9)||e.cancelPendingCommit!==null)&&(jr(e,0),us(e,Pt,gi,!1)),ja(e,a),((qt&2)===0||e!==nn)&&(e===nn&&((qt&2)===0&&(Qs|=a),vn===4&&us(e,Pt,gi,!1)),ca(e))}function xv(e,n,a){if((qt&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&e.expiredLanes)===0||Va(e,n),c=r?v1(e,n):Qd(e,n,!0),u=r;do{if(c===0){Br&&!r&&us(e,n,0,!1);break}else{if(a=e.current.alternate,u&&!m1(a)){c=Qd(e,n,!1),u=!1;continue}if(c===2){if(u=n,e.errorRecoveryDisabledLanes&u)var x=0;else x=e.pendingLanes&-536870913,x=x!==0?x:x&536870912?536870912:0;if(x!==0){n=x;e:{var R=e;c=hl;var G=R.current.memoizedState.isDehydrated;if(G&&(jr(R,x).flags|=256),x=Qd(R,x,!1),x!==2&&x!==6){if(Wd&&!G){R.errorRecoveryDisabledLanes|=u,Qs|=u,c=4;break e}u=ri,ri=c,u!==null&&(ri===null?ri=u:ri.push.apply(ri,u))}c=x}if(u=!1,c!==2)continue}}if(c===1){jr(e,0),us(e,n,0,!0);break}e:{switch(r=e,u=c,u){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:us(r,n,gi,!os);break e;case 2:ri=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(c=qc+300-xe(),10<c)){if(us(r,n,gi,!os),fr(r,0,!0)!==0)break e;la=n,r.timeoutHandle=gh(Sv.bind(null,r,a,ri,Zc,qd,n,gi,Qs,Fr,os,u,"Throttled",-0,0),c);break e}Sv(r,a,ri,Zc,qd,n,gi,Qs,Fr,os,u,null,-0,0)}}break}while(!0);ca(e)}function Sv(e,n,a,r,c,u,x,R,G,ie,pe,Ae,J,he){e.timeoutHandle=-1;var qe=n.subtreeFlags,st=(u&335544064)===u;if(Ae=null,(st||qe&8192||(qe&16785408)===16785408)&&(Ae={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:$i},pi=null,dv(n,u,Ae),st&&(qe=Ae,st=e.containerInfo,st=(st.nodeType===9?st:st.ownerDocument).__reactViewTransition,st!=null&&(qe.count++,qe.waitingForViewTransition=!0,qe=Ml.bind(qe),st.finished.then(qe,qe))),qe=(u&62914560)===u?qc-xe():(u&4194048)===u?gv-xe():0,qe=xM(Ae,qe),qe!==null)){la=u,e.cancelPendingCommit=qe(Rv.bind(null,e,n,u,a,r,c,x,R,G,ie,pe,Ae,null,J,he)),us(e,u,x,!ie);return}Rv(e,n,u,a,r,c,x,R,G,ie,pe,Ae)}function m1(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var c=a[r],u=c.getSnapshot;c=c.value;try{if(!di(u(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function us(e,n,a,r){n=Uo(e,n),n&=~Wc,n&=~Qs,e.suspendedLanes|=n,e.pingedLanes&=~n,r&&(e.warmLanes|=n),r=e.expirationTimes;for(var c=n;0<c;){var u=31-$e(c),x=1<<u;r[u]=-1,c&=~x}a!==0&&Oo(e,a,n)}function Qc(){return(qt&6)===0?(ml(0),!1):!0}function Kd(){if(Nt!==null){if(Kt===0)var e=Nt.return;else e=Nt,Ta=Fs=null,ad(e),Nr=null,Jo=0,e=Nt;for(;e!==null;)Vg(e.alternate,e),e=e.return;Nt=null}}function jr(e,n){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,F1(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),la=0,Kd(),nn=e,Nt=a=ba(e.current,null),Pt=n,Kt=0,mi=null,os=!1,Br=Va(e,n),Wd=!1,Fr=gi=Wc=Qs=ls=vn=0,ri=hl=null,qd=!1,Da=Uo(e,n),sc(),a}function yv(e,n){Et=null,ae.H=Nc,n===wr||n===gc?(n=R0(),Kt=3):n===Xf?(n=R0(),Kt=4):Kt=n===xd?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,mi=n,Nt===null&&(vn=1,Dc(e,Ci(n,e.current)))}function Mv(){var e=Hn.current;return e===null?!0:(Pt&4194048)===Pt?Wn===null:(Pt&62914560)===Pt||(Pt&536870912)!==0?e===Wn:!1}function bv(){var e=ae.H;return ae.H=Nc,e===null?Nc:e}function Ev(){var e=ae.A;return ae.A=h1,e}function Jc(){vn=4,os||(Pt&4194048)!==Pt&&Hn.current!==null||(Br=!0),(ls&134217727)===0&&(Qs&134217727)===0||nn===null||us(nn,Pt,gi,!1)}function Qd(e,n,a){var r=qt;qt|=2;var c=bv(),u=Ev();(nn!==e||Pt!==n)&&(Zc=null,jr(e,n)),n=!1;var x=vn;e:do try{if(Kt!==0&&Nt!==null){var R=Nt,G=mi;switch(Kt){case 8:Kd(),x=6;break e;case 3:case 2:case 9:case 6:Hn.current===null&&(n=!0);var ie=Kt;if(Kt=0,mi=null,Xr(e,R,G,ie),a&&Br){x=0;break e}break;default:ie=Kt,Kt=0,mi=null,Xr(e,R,G,ie)}}g1(),x=vn;break}catch(pe){yv(e,pe)}while(!0);return n&&e.shellSuspendCounter++,Ta=Fs=null,qt=r,ae.H=c,ae.A=u,Nt===null&&(nn=null,Pt=0,sc()),x}function g1(){for(;Nt!==null;)Tv(Nt)}function v1(e,n){var a=qt;qt|=2;var r=bv(),c=Ev();nn!==e||Pt!==n?(Zc=null,Yc=xe()+500,jr(e,n)):Br=Va(e,n);e:do try{if(Kt!==0&&Nt!==null){n=Nt;var u=mi;t:switch(Kt){case 1:Kt=0,mi=null,Xr(e,n,u,1);break;case 2:case 9:if(A0(u)){Kt=0,mi=null,Av(n);break}n=function(){Kt!==2&&Kt!==9||nn!==e||(Kt=7),ca(e)},u.then(n,n);break e;case 3:Kt=7;break e;case 4:Kt=5;break e;case 7:A0(u)?(Kt=0,mi=null,Av(n)):(Kt=0,mi=null,Xr(e,n,u,7));break;case 5:var x=null;switch(Nt.tag){case 26:x=Nt.memoizedState;case 5:case 27:var R=Nt;if(x?v_(x):R.stateNode.complete){Kt=0,mi=null;var G=R.sibling;if(G!==null)Nt=G;else{var ie=R.return;ie!==null?(Nt=ie,$c(ie)):Nt=null}break t}}Kt=0,mi=null,Xr(e,n,u,5);break;case 6:Kt=0,mi=null,Xr(e,n,u,6);break;case 8:Kd(),vn=6;break e;default:throw Error(s(462))}}_1();break}catch(pe){yv(e,pe)}while(!0);return Ta=Fs=null,ae.H=r,ae.A=c,qt=a,Nt!==null?0:(nn=null,Pt=0,sc(),vn)}function _1(){for(;Nt!==null&&!Be();)Tv(Nt)}function Tv(e){var n=Gg(e.alternate,e,Da);e.memoizedProps=e.pendingProps,n===null?$c(e):Nt=n}function Av(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=Og(a,n,n.pendingProps,n.type,void 0,Pt);break;case 11:n=Og(a,n,n.pendingProps,n.type.render,n.ref,Pt);break;case 5:ad(n);var r=n;r===Ln&&(Rt?(fc(r),r.tag===5&&r.stateNode!=null&&(an=r.stateNode)):(fc(r),Rt=!0));default:Vg(a,n),n=Nt=m0(n,Da),n=Gg(a,n,Da)}e.memoizedProps=e.pendingProps,n===null?$c(e):Nt=n}function Xr(e,n,a,r){Ta=Fs=null,ad(n),Nr=null,Jo=0;var c=n.return;try{if(s1(e,c,n,a,Pt)){vn=1,Dc(e,Ci(a,e.current)),Nt=null;return}}catch(u){if(c!==null)throw Nt=c,u;vn=1,Dc(e,Ci(a,e.current)),Nt=null;return}n.flags&32768?(Rt||r===1?e=!0:Br||(Pt&536870912)!==0?e=!1:(os=e=!0,(r===2||r===9||r===3||r===6)&&(r=Hn.current,r!==null&&r.tag===13&&(r.flags|=16384))),Cv(n,e)):$c(n)}function $c(e){var n=e;do{if((n.flags&32768)!==0){Cv(n,os);return}e=n.return;var a=c1(n.alternate,n,Da);if(a!==null){Nt=a;return}if(n=n.sibling,n!==null){Nt=n;return}Nt=n=e}while(n!==null);vn===0&&(vn=5)}function Cv(e,n){do{var a=u1(e.alternate,e);if(a!==null){a.flags&=32767,Nt=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){Nt=e;return}Nt=e=a}while(e!==null);vn=6,Nt=null}function Rv(e,n,a,r,c,u,x,R,G,ie,pe,Ae){e.cancelPendingCommit=null;do eu();while(hn!==0);if((qt&6)!==0)throw Error(s(327));if(n!==null){if(n===e.current)throw Error(s(177));e===nn&&(Nt=nn=null,Pt=0),Js=n,ji=e,la=a,Zd=c,vv=r,x1(e,n,a,x,R,G,Ae)}}function x1(e,n,a,r,c,u,x){var R=n.lanes|n.childLanes;if(Yd=R,R|=Lf,pr(e,a,R,r,c,u),Gr=null,(a&335544064)===a?(kr=qy(e),r=10262):(kr=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,T1(be,function(){return th(),null})):(e.callbackNode=null,e.callbackPriority=0),Fc=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=ae.T,ae.T=null,c=$.p,$.p=2,u=qt,qt|=4;try{f1(e,n,a)}finally{qt=u,$.p=c,ae.T=r}}hn=1,Fc?Hr=X1(x,e.containerInfo,kr,Jd,$d,y1,eh,th,S1):(Jd(),$d(),eh())}function S1(e){if(hn!==0){var n=ji.onRecoverableError;n(e,{componentStack:null})}}function y1(){hn===3&&(hn=0,uv(Js,ji),hn=4)}function Jd(){if(hn===1){hn=0;var e=ji,n=Js,a=la,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=ae.T,ae.T=null;var c=$.p;$.p=2;var u=qt;qt|=4;try{ul=kc=!1,lv(n,e,a),a=hh;var x=s0(e.containerInfo),R=a.focusedElem,G=a.selectionRange;if(x!==R&&R&&R.ownerDocument&&a0(R.ownerDocument.documentElement,R)){if(G!==null&&Cf(R)){var ie=G.start,pe=G.end;if(pe===void 0&&(pe=ie),"selectionStart"in R)R.selectionStart=ie,R.selectionEnd=Math.min(pe,R.value.length);else{var Ae=R.ownerDocument||document,J=Ae&&Ae.defaultView||window;if(J.getSelection){var he=J.getSelection(),qe=R.textContent.length,st=Math.min(G.start,qe),Tt=G.end===void 0?st:Math.min(G.end,qe);!he.extend&&st>Tt&&(x=Tt,Tt=st,st=x);var ne=i0(R,st),Z=i0(R,Tt);if(ne&&Z&&(he.rangeCount!==1||he.anchorNode!==ne.node||he.anchorOffset!==ne.offset||he.focusNode!==Z.node||he.focusOffset!==Z.offset)){var ce=Ae.createRange();ce.setStart(ne.node,ne.offset),he.removeAllRanges(),st>Tt?(he.addRange(ce),he.extend(Z.node,Z.offset)):(ce.setEnd(Z.node,Z.offset),he.addRange(ce))}}}}for(Ae=[],he=R;he=he.parentNode;)he.nodeType===1&&Ae.push({element:he,left:he.scrollLeft,top:he.scrollTop});for(typeof R.focus=="function"&&R.focus(),R=0;R<Ae.length;R++){var Te=Ae[R];Te.element.scrollLeft=Te.left,Te.element.scrollTop=Te.top}}$r=!!dh,hh=dh=null}finally{qt=u,$.p=c,ae.T=r}}e.current=n,hn=2}}function $d(){if(hn===2){hn=0;var e=ji,n=Js,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=ae.T,ae.T=null;var r=$.p;$.p=2;var c=qt;qt|=4;try{nv(e,n.alternate,n)}finally{qt=c,$.p=r,ae.T=a}}hn=3}}function eh(){if(hn===4||hn===3){hn=0;var e=Hr;Hr=null,je();var n=ji,a=Js,r=la,c=vv,u=(r&335544064)===r?10262:10256;if((a.subtreeFlags&u)!==0||(a.flags&u)!==0?hn=5:(hn=0,Js=ji=null,wv(n,n.pendingLanes)),u=n.pendingLanes,u===0&&(cs=null),mr(r),a=a.stateNode,ft&&typeof ft.onCommitFiberRoot=="function")try{ft.onCommitFiberRoot(rt,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=ae.T,u=$.p,$.p=2,ae.T=null;try{for(var x=n.onRecoverableError,R=0;R<c.length;R++){var G=c[R];x(G.value,{componentStack:G.stack})}}finally{ae.T=a,$.p=u}}if(c=Gr,x=kr,kr=null,c!==null&&(Gr=null,x===null&&(x=[]),e!==null))for(G=0;G<c.length;G++)a=(0,c[G])(x),a!==void 0&&e.finished.finally(a);(la&3)!==0&&eu(),ca(n),u=n.pendingLanes,(r&261930)!==0&&(u&42)!==0?n===Kc?pl++:(pl=0,Kc=n):(pl=0,Kc=null),ml(0)}}function wv(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,Zo(n)))}function eu(){return Hr!==null&&(Hr.skipTransition(),Hr=null),Jd(),$d(),eh(),th()}function th(){if(hn!==5)return!1;var e=ji,n=Yd;Yd=0;var a=mr(la),r=ae.T,c=$.p;try{$.p=32>a?32:a,ae.T=null,a=Zd,Zd=null;var u=ji,x=la;if(hn=0,Js=ji=null,la=0,(qt&6)!==0)throw Error(s(331));var R=qt;if(qt|=4,pv(u.current),fv(u,u.current,x,a),qt=R,ml(0,!1),ft&&typeof ft.onPostCommitFiberRoot=="function")try{ft.onPostCommitFiberRoot(rt,u)}catch{}return!0}finally{$.p=c,ae.T=r,wv(e,n)}}function Nv(e,n,a){n=Ci(a,n),n=_d(e.stateNode,n,2),e=ts(e,n,2),e!==null&&(ja(e,2),ca(e))}function Qt(e,n,a){if(e.tag===3)Nv(e,e,a);else for(;n!==null;){if(n.tag===3){Nv(n,e,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(cs===null||!cs.has(r))){e=Ci(a,e),a=Ag(2),r=ts(n,a,2),r!==null&&(Cg(a,r,n,e),ja(r,2),ca(r));break}}n=n.return}}function nh(e,n,a){var r=e.pingCache;if(r===null){r=e.pingCache=new p1;var c=new Set;r.set(n,c)}else c=r.get(n),c===void 0&&(c=new Set,r.set(n,c));c.has(a)||(Wd=!0,c.add(a),e=M1.bind(null,e,n,a),n.then(e,e))}function M1(e,n,a){var r=e.pingCache;r!==null&&r.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,nn===e&&(Pt&a)===a&&((vn===4||vn===3&&(Pt&62914560)===Pt&&300>xe()-qc)&&(qt&2)===0?jr(e,0):Wc|=a,Fr===Pt&&(Fr=0)),ca(e)}function Dv(e,n){n===0&&(n=dr()),e=zs(e,n),e!==null&&(ja(e,n),ca(e))}function b1(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),Dv(e,a)}function E1(e,n){var a=0;switch(e.tag){case 31:case 13:var r=e.stateNode,c=e.memoizedState;c!==null&&(a=c.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),Dv(e,a)}function T1(e,n){return Le(e,n)}var Wr=null,qr=null,ih=!1,tu=!1,ah=!1,fs=0;function ca(e){e!==qr&&e.next===null&&(qr===null?Wr=qr=e:qr=qr.next=e),tu=!0,ih||(ih=!0,C1())}function ml(e,n){if(!ah&&tu){ah=!0;do for(var a=!1,r=Wr;r!==null;){if(e!==0){var c=r.pendingLanes;if(c===0)var u=0;else{var x=r.suspendedLanes,R=r.pingedLanes;u=(1<<31-$e(42|e)+1)-1,u&=c&~(x&~R),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(a=!0,Pv(r,u))}else u=Pt,u=fr(r,r===nn?u:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(u&3)===0||Va(r,u)||(a=!0,Pv(r,u));r=r.next}while(a);ah=!1}}function A1(){Lv()}function Lv(){tu=ih=!1;var e=0;fs!==0&&B1()&&(e=fs);for(var n=xe(),a=null,r=Wr;r!==null;){var c=r.next,u=Uv(r,n);u===0?(r.next=null,a===null?Wr=c:a.next=c,c===null&&(qr=a)):(a=r,(e!==0||(u&3)!==0)&&(tu=!0)),r=c}hn!==0&&hn!==5||ml(e),fs!==0&&(fs=0)}function Uv(e,n){for(var a=e.suspendedLanes,r=e.pingedLanes,c=e.expirationTimes,u=e.pendingLanes&-62914561;0<u;){var x=31-$e(u),R=1<<x,G=c[x];G===-1?((R&a)===0||(R&r)!==0)&&(c[x]=_a(R,n)):G<=n&&(e.expiredLanes|=R),u&=~R}if(n=nn,a=Pt,a=fr(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,a===0||e===n&&(Kt===2||Kt===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Ce(r),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Va(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(r!==null&&Ce(r),mr(a)){case 2:case 8:a=j;break;case 32:a=be;break;case 268435456:a=He;break;default:a=be}return r=Ov.bind(null,e),a=Le(a,r),e.callbackPriority=n,e.callbackNode=a,n}return r!==null&&r!==null&&Ce(r),e.callbackPriority=2,e.callbackNode=null,2}function Ov(e,n){if(hn!==0&&hn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(eu()&&e.callbackNode!==a)return null;var r=Pt;return r=fr(e,e===nn?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(xv(e,r,n),Uv(e,xe()),e.callbackNode!=null&&e.callbackNode===a?Ov.bind(null,e):null)}function Pv(e,n){if(eu())return null;xv(e,n,!0)}function C1(){H1(function(){(qt&6)!==0?Le(Fe,A1):Lv()})}function sh(){if(fs===0){var e=ks;e===0&&(e=un,un<<=1,(un&261888)===0&&(un=256)),fs=e}return fs}function zv(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Ql(e)}function R1(e,n,a,r,c){if(n==="submit"&&a&&a.stateNode===c){var u=zv((c[Bn]||null).action),x=r.submitter;x&&(n=(n=x[Bn]||null)?zv(n.formAction):x.getAttribute("formAction"),n!==null&&(u=n,x=null));var R=new tc("action","action",null,r,c);e.push({event:R,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(fs!==0){var G=new FormData(c,x);hd(a,{pending:!0,data:G,method:c.method,action:u},null,G)}}else typeof u=="function"&&(R.preventDefault(),G=new FormData(c,x),hd(a,{pending:!0,data:G,method:c.method,action:u},u,G))},currentTarget:c}]})}}for(var rh=0;rh<Df.length;rh++){var oh=Df[rh],w1=oh.toLowerCase(),N1=oh[0].toUpperCase()+oh.slice(1);Hi(w1,"on"+N1)}Hi(l0,"onAnimationEnd"),Hi(c0,"onAnimationIteration"),Hi(u0,"onAnimationStart"),Hi("dblclick","onDoubleClick"),Hi("focusin","onFocus"),Hi("focusout","onBlur"),Hi(Fy,"onTransitionRun"),Hi(Hy,"onTransitionStart"),Hi(Gy,"onTransitionCancel"),Hi(f0,"onTransitionEnd"),dn("onMouseEnter",["mouseout","mouseover"]),dn("onMouseLeave",["mouseout","mouseover"]),dn("onPointerEnter",["pointerout","pointerover"]),dn("onPointerLeave",["pointerout","pointerover"]),It("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),It("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),It("onBeforeInput",["compositionend","keypress","textInput","paste"]),It("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),It("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),It("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var gl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),D1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(gl));function Iv(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var r=e[a],c=r.event;r=r.listeners;e:{var u=void 0;if(n)for(var x=r.length-1;0<=x;x--){var R=r[x],G=R.instance,ie=R.currentTarget;if(R=R.listener,G!==u&&c.isPropagationStopped())break e;u=R,c.currentTarget=ie;try{u(c)}catch(pe){ac(pe)}c.currentTarget=null,u=G}else for(x=0;x<r.length;x++){if(R=r[x],G=R.instance,ie=R.currentTarget,R=R.listener,G!==u&&c.isPropagationStopped())break e;u=R,c.currentTarget=ie;try{u(c)}catch(pe){ac(pe)}c.currentTarget=null,u=G}}}}function Dt(e,n){var a=n[Y];a===void 0&&(a=n[Y]=new Set);var r=e+"__bubble";a.has(r)||(Bv(n,e,2,!1),a.add(r))}function lh(e,n,a){var r=0;n&&(r|=4),Bv(a,e,r,n)}var nu="_reactListening"+Math.random().toString(36).slice(2);function ch(e){if(!e[nu]){e[nu]=!0,fn.forEach(function(a){a!=="selectionchange"&&(D1.has(a)||lh(a,!1,e),lh(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[nu]||(n[nu]=!0,lh("selectionchange",!1,n))}}function Bv(e,n,a,r){switch(C_(n)){case 2:var c=bM;break;case 8:c=EM;break;default:c=wh}a=c.bind(null,n,a,e),c=void 0,!vf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),r?c!==void 0?e.addEventListener(n,a,{capture:!0,passive:c}):e.addEventListener(n,a,!0):c!==void 0?e.addEventListener(n,a,{passive:c}):e.addEventListener(n,a,!1)}function uh(e,n,a,r,c){var u=r;if((n&1)===0&&(n&2)===0&&r!==null)e:for(;;){if(r===null)return;var x=r.tag;if(x===3||x===4){var R=r.stateNode.containerInfo;if(R===c)break;if(x===4)for(x=r.return;x!==null;){var G=x.tag;if((G===3||G===4)&&x.stateNode.containerInfo===c)return;x=x.return}for(;R!==null;){if(x=We(R),x===null)return;if(G=x.tag,G===5||G===6||G===26||G===27){r=u=x;continue e}R=R.parentNode}}r=r.return}Bm(function(){var ie=u,pe=mf(a),Ae=[];e:{var J=d0.get(e);if(J!==void 0){var he=tc,qe=e;switch(e){case"keypress":if($l(a)===0)break e;case"keydown":case"keyup":he=my;break;case"focusin":qe="focus",he=yf;break;case"focusout":qe="blur",he=yf;break;case"beforeblur":case"afterblur":he=yf;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":he=Gm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":he=iy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":he=Sy;break;case l0:case c0:case u0:he=ry;break;case f0:he=My;break;case"scroll":case"scrollend":he=ty;break;case"wheel":he=Ey;break;case"copy":case"cut":case"paste":he=ly;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":he=Vm;break;case"submit":he=_y;break;case"toggle":case"beforetoggle":he=Ay}var st=(n&4)!==0,Tt=!st&&(e==="scroll"||e==="scrollend"),ne=st?J!==null?J+"Capture":null:J;st=[];for(var Z=ie,ce;Z!==null;){var Te=Z;if(ce=Te.stateNode,Te=Te.tag,Te!==5&&Te!==26&&Te!==27||ce===null||ne===null||(Te=Bo(Z,ne),Te!=null&&st.push(vl(Z,Te,ce))),Tt)break;Z=Z.return}0<st.length&&(J=new he(J,qe,null,a,pe),Ae.push({event:J,listeners:st}))}}if((n&7)===0){e:{if(he=e==="mouseover"||e==="pointerover",J=e==="mouseout"||e==="pointerout",he&&a!==pf&&(qe=a.relatedTarget||a.fromElement)&&(We(qe)||qe[N]))break e;(J||he)&&(qe=pe.window===pe?pe:(he=pe.ownerDocument)?he.defaultView||he.parentWindow:window,J?(he=a.relatedTarget||a.toElement,J=ie,he=he?We(he):null,he!==null&&(Tt=f(he),st=he.tag,he!==Tt||st!==5&&st!==27&&st!==6)&&(he=null)):(J=null,he=ie),J!==he&&(st=Gm,Te="onMouseLeave",ne="onMouseEnter",Z="mouse",(e==="pointerout"||e==="pointerover")&&(st=Vm,Te="onPointerLeave",ne="onPointerEnter",Z="pointer"),Tt=J==null?qe:dt(J),ce=he==null?qe:dt(he),qe=new st(Te,Z+"leave",J,a,pe),qe.target=Tt,qe.relatedTarget=ce,Te=null,We(pe)===ie&&(st=new st(ne,Z+"enter",he,a,pe),st.target=ce,st.relatedTarget=Tt,Te=st),Tt=Te,st=J&&he?O(J,he,L1):null,J!==null&&Fv(Ae,qe,J,st,!1),he!==null&&Tt!==null&&Fv(Ae,Tt,he,st,!0)))}e:{if(J=ie?dt(ie):window,he=J.nodeName&&J.nodeName.toLowerCase(),he==="select"||he==="input"&&J.type==="file")var et=Qm;else if(Zm(J))if(Jm)et=zy;else{et=Oy;var zt=Uy}else he=J.nodeName,!he||he.toLowerCase()!=="input"||J.type!=="checkbox"&&J.type!=="radio"?ie&&hf(ie.elementType)&&(et=Qm):et=Py;if(et&&(et=et(e,ie))){Km(Ae,et,a,pe);break e}zt&&zt(e,J,ie)}switch(zt=ie?dt(ie):window,e){case"focusin":(Zm(zt)||zt.contentEditable==="true")&&(yr=zt,Rf=ie,Wo=null);break;case"focusout":Wo=Rf=yr=null;break;case"mousedown":wf=!0;break;case"contextmenu":case"mouseup":case"dragend":wf=!1,r0(Ae,a,pe);break;case"selectionchange":if(By)break;case"keydown":case"keyup":r0(Ae,a,pe)}var ct;if(bf)e:{switch(e){case"compositionstart":var ht="onCompositionStart";break e;case"compositionend":ht="onCompositionEnd";break e;case"compositionupdate":ht="onCompositionUpdate";break e}ht=void 0}else Sr?qm(e,a)&&(ht="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(ht="onCompositionStart");ht&&(jm&&a.locale!=="ko"&&(Sr||ht!=="onCompositionStart"?ht==="onCompositionEnd"&&Sr&&(ct=Fm()):(Wa=pe,_f="value"in Wa?Wa.value:Wa.textContent,Sr=!0)),zt=iu(ie,ht),0<zt.length&&(ht=new km(ht,e,null,a,pe),Ae.push({event:ht,listeners:zt}),ct?ht.data=ct:(ct=Ym(a),ct!==null&&(ht.data=ct)))),(ct=Ry?wy(e,a):Ny(e,a))&&(ht=iu(ie,"onBeforeInput"),0<ht.length&&(zt=new km("onBeforeInput","beforeinput",null,a,pe),Ae.push({event:zt,listeners:ht}),zt.data=ct)),R1(Ae,e,ie,a,pe)}Iv(Ae,n)})}function vl(e,n,a){return{instance:e,listener:n,currentTarget:a}}function iu(e,n){for(var a=n+"Capture",r=[];e!==null;){var c=e,u=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||u===null||(c=Bo(e,a),c!=null&&r.unshift(vl(e,c,u)),c=Bo(e,n),c!=null&&r.push(vl(e,c,u))),e.tag===3)return r;e=e.return}return[]}function L1(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Fv(e,n,a,r,c){for(var u=n._reactName,x=[];a!==null&&a!==r;){var R=a,G=R.alternate,ie=R.stateNode;if(R=R.tag,G!==null&&G===r)break;R!==5&&R!==26&&R!==27||ie===null||(G=ie,c?(ie=Bo(a,u),ie!=null&&x.unshift(vl(a,ie,G))):c||(ie=Bo(a,u),ie!=null&&x.push(vl(a,ie,G)))),a=a.return}x.length!==0&&e.push({event:n,listeners:x})}var U1=/\r\n?/g,O1=/\u0000|\uFFFD/g;function Hv(e){return(typeof e=="string"?e:""+e).replace(U1,`
`).replace(O1,"")}function Gv(e,n){return n=Hv(n),Hv(e)===n}function Jt(e,n,a,r,c,u){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||vr(e,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&vr(e,""+r);else return;break;case"className":bi(e,"class",r);break;case"tabIndex":bi(e,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":bi(e,a,r);break;case"style":zm(e,r,u);return;case"data":if(n!=="object"){bi(e,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=Ql(r),e.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(a==="formAction"?(n!=="input"&&Jt(e,n,"name",c.name,c,null),Jt(e,n,"formEncType",c.formEncType,c,null),Jt(e,n,"formMethod",c.formMethod,c,null),Jt(e,n,"formTarget",c.formTarget,c,null)):(Jt(e,n,"encType",c.encType,c,null),Jt(e,n,"method",c.method,c,null),Jt(e,n,"target",c.target,c,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=Ql(r),e.setAttribute(a,r);break;case"onClick":r!=null&&(e.onclick=$i);return;case"onScroll":r!=null&&Dt("scroll",e);return;case"onScrollEnd":r!=null&&Dt("scrollend",e);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(u!=null?u.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":e.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){e.removeAttribute("xlink:href");break}a=Ql(r),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,r):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":r===!0?e.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,r):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?e.setAttribute(a,r):e.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?e.removeAttribute(a):e.setAttribute(a,r);break;case"popover":Dt("beforetoggle",e),Dt("toggle",e),fi(e,"popover",r);break;case"xlinkActuate":bt(e,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":bt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":bt(e,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":bt(e,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":bt(e,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":bt(e,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":bt(e,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":bt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":bt(e,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":fi(e,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=$S.get(a)||a,fi(e,a,r);else return}pt=!0}function fh(e,n,a,r,c,u){switch(a){case"style":zm(e,r,u);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(u!=null?u.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"children":if(typeof r=="string")vr(e,r);else if(typeof r=="number"||typeof r=="bigint")vr(e,""+r);else return;break;case"onScroll":r!=null&&Dt("scroll",e);return;case"onScrollEnd":r!=null&&Dt("scrollend",e);return;case"onClick":r!=null&&(e.onclick=$i);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Zt.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),u=a.slice(2,c?a.length-7:void 0),n=e[Bn]||null,n=n!=null?n[a]:null,typeof n=="function"&&e.removeEventListener(u,n,c),typeof r=="function")){typeof n!="function"&&n!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(u,r,c);break e}pt=!0,a in e?e[a]=r:r===!0?e.setAttribute(a,""):fi(e,a,r)}return}pt=!0}function Vn(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Dt("error",e),Dt("load",e);var r=!1,c=!1,u;for(u in a)if(a.hasOwnProperty(u)){var x=a[u];if(x!=null)switch(u){case"src":r=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Jt(e,n,u,x,a,null)}}c&&Jt(e,n,"srcSet",a.srcSet,a,null),r&&Jt(e,n,"src",a.src,a,null);return;case"input":Dt("invalid",e);var R=u=x=c=null,G=null,ie=null;for(r in a)if(a.hasOwnProperty(r)){var pe=a[r];if(pe!=null)switch(r){case"name":c=pe;break;case"type":x=pe;break;case"checked":G=pe;break;case"defaultChecked":ie=pe;break;case"value":u=pe;break;case"defaultValue":R=pe;break;case"children":case"dangerouslySetInnerHTML":if(pe!=null)throw Error(s(137,n));break;default:Jt(e,n,r,pe,a,null)}}Lm(e,u,R,G,ie,x,c,!1);return;case"select":Dt("invalid",e),r=x=u=null;for(c in a)if(a.hasOwnProperty(c)&&(R=a[c],R!=null))switch(c){case"value":u=R;break;case"defaultValue":x=R;break;case"multiple":r=R;default:Jt(e,n,c,R,a,null)}n=u,a=x,e.multiple=!!r,n!=null?gr(e,!!r,n,!1):a!=null&&gr(e,!!r,a,!0);return;case"textarea":Dt("invalid",e),u=c=r=null;for(x in a)if(a.hasOwnProperty(x)&&(R=a[x],R!=null))switch(x){case"value":r=R;break;case"defaultValue":c=R;break;case"children":u=R;break;case"dangerouslySetInnerHTML":if(R!=null)throw Error(s(91));break;default:Jt(e,n,x,R,a,null)}Om(e,r,c,u);return;case"option":for(G in a)if(a.hasOwnProperty(G)&&(r=a[G],r!=null))switch(G){case"selected":e.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Jt(e,n,G,r,a,null)}return;case"dialog":Dt("beforetoggle",e),Dt("toggle",e),Dt("cancel",e),Dt("close",e);break;case"iframe":case"object":Dt("load",e);break;case"video":case"audio":for(r=0;r<gl.length;r++)Dt(gl[r],e);break;case"image":Dt("error",e),Dt("load",e);break;case"details":Dt("toggle",e);break;case"embed":case"source":case"link":Dt("error",e),Dt("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(ie in a)if(a.hasOwnProperty(ie)&&(r=a[ie],r!=null))switch(ie){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Jt(e,n,ie,r,a,null)}return;default:if(hf(n)){for(pe in a)a.hasOwnProperty(pe)&&(r=a[pe],r!==void 0&&fh(e,n,pe,r,a,void 0));return}}for(R in a)a.hasOwnProperty(R)&&(r=a[R],r!=null&&Jt(e,n,R,r,a,null))}var P1={};function z1(e,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,u=null,x=null,R=null,G=null,ie=null,pe=null;for(he in a){var Ae=a[he];if(a.hasOwnProperty(he)&&Ae!=null)switch(he){case"checked":break;case"value":break;case"defaultValue":G=Ae;default:r.hasOwnProperty(he)||Jt(e,n,he,null,r,Ae)}}for(var J in r){var he=r[J];if(Ae=a[J],r.hasOwnProperty(J)&&(he!=null||Ae!=null))switch(J){case"type":he!==Ae&&(pt=!0),u=he;break;case"name":he!==Ae&&(pt=!0),c=he;break;case"checked":he!==Ae&&(pt=!0),ie=he;break;case"defaultChecked":he!==Ae&&(pt=!0),pe=he;break;case"value":he!==Ae&&(pt=!0),x=he;break;case"defaultValue":he!==Ae&&(pt=!0),R=he;break;case"children":case"dangerouslySetInnerHTML":if(he!=null)throw Error(s(137,n));break;default:he!==Ae&&Jt(e,n,J,he,r,Ae)}}ff(e,x,R,G,ie,pe,u,c);return;case"select":he=x=R=J=null;for(u in a)if(G=a[u],a.hasOwnProperty(u)&&G!=null)switch(u){case"value":break;case"multiple":he=G;default:r.hasOwnProperty(u)||Jt(e,n,u,null,r,G)}for(c in r)if(u=r[c],G=a[c],r.hasOwnProperty(c)&&(u!=null||G!=null))switch(c){case"value":u!==G&&(pt=!0),J=u;break;case"defaultValue":u!==G&&(pt=!0),R=u;break;case"multiple":u!==G&&(pt=!0),x=u;default:u!==G&&Jt(e,n,c,u,r,G)}n=R,a=x,r=he,J!=null?gr(e,!!a,J,!1):!!r!=!!a&&(n!=null?gr(e,!!a,n,!0):gr(e,!!a,a?[]:"",!1));return;case"textarea":he=J=null;for(R in a)if(c=a[R],a.hasOwnProperty(R)&&c!=null&&!r.hasOwnProperty(R))switch(R){case"value":break;case"children":break;default:Jt(e,n,R,null,r,c)}for(x in r)if(c=r[x],u=a[x],r.hasOwnProperty(x)&&(c!=null||u!=null))switch(x){case"value":c!==u&&(pt=!0),J=c;break;case"defaultValue":c!==u&&(pt=!0),he=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:c!==u&&Jt(e,n,x,c,r,u)}Um(e,J,he);return;case"option":for(var qe in a)if(J=a[qe],a.hasOwnProperty(qe)&&J!=null&&!r.hasOwnProperty(qe))switch(qe){case"selected":e.selected=!1;break;default:Jt(e,n,qe,null,r,J)}for(G in r)if(J=r[G],he=a[G],r.hasOwnProperty(G)&&J!==he&&(J!=null||he!=null))switch(G){case"selected":J!==he&&(pt=!0),e.selected=J&&typeof J!="function"&&typeof J!="symbol";break;default:Jt(e,n,G,J,r,he)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var st in a)J=a[st],a.hasOwnProperty(st)&&J!=null&&!r.hasOwnProperty(st)&&Jt(e,n,st,null,r,J);for(ie in r)if(J=r[ie],he=a[ie],r.hasOwnProperty(ie)&&J!==he&&(J!=null||he!=null))switch(ie){case"children":case"dangerouslySetInnerHTML":if(J!=null)throw Error(s(137,n));break;default:Jt(e,n,ie,J,r,he)}return;default:if(hf(n)){for(var Tt in a)J=a[Tt],a.hasOwnProperty(Tt)&&J!==void 0&&!r.hasOwnProperty(Tt)&&fh(e,n,Tt,void 0,r,J);for(pe in r)J=r[pe],he=a[pe],!r.hasOwnProperty(pe)||J===he||J===void 0&&he===void 0||fh(e,n,pe,J,r,he);return}}for(var ne in a)J=a[ne],a.hasOwnProperty(ne)&&J!=null&&!r.hasOwnProperty(ne)&&Jt(e,n,ne,null,r,J);for(Ae in r)J=r[Ae],he=a[Ae],!r.hasOwnProperty(Ae)||J===he||J==null&&he==null||Jt(e,n,Ae,J,r,he)}function kv(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function I1(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var c=a[r],u=c.transferSize,x=c.initiatorType,R=c.duration;if(u&&R&&kv(x)){for(x=0,R=c.responseEnd,r+=1;r<a.length;r++){var G=a[r],ie=G.startTime;if(ie>R)break;var pe=G.transferSize,Ae=G.initiatorType;pe&&kv(Ae)&&(G=G.responseEnd,x+=pe*(G<R?1:(R-ie)/(G-ie)))}if(--r,n+=8*(u+x)/(c.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var dh=null,hh=null;function _l(e){return e.nodeType===9?e:e.ownerDocument}function Vv(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function jv(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function Xv(e,n,a,r){return a=_l(a).createElement(e),a[En]=r,a[Bn]=n,Vn(a,e,n),Xe(a),a}function ph(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var mh=null;function B1(){var e=window.event;return e&&e.type==="popstate"?e===mh?!1:(mh=e,!0):(mh=null,!1)}var gh=typeof setTimeout=="function"?setTimeout:void 0,F1=typeof clearTimeout=="function"?clearTimeout:void 0,Wv=typeof Promise=="function"?Promise:void 0,qv=typeof requestAnimationFrame=="function"?requestAnimationFrame:gh,H1=typeof queueMicrotask=="function"?queueMicrotask:typeof Wv<"u"?function(e){return Wv.resolve(null).then(e).catch(G1)}:gh;function G1(e){setTimeout(function(){throw e})}function ds(e){return e==="head"}function Yv(e,n){var a=n,r=0;do{var c=a.nextSibling;if(e.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(r===0){e.removeChild(c),eo(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")Eh(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,Eh(a);for(var u=a.firstChild;u;){var x=u.nextSibling,R=u.nodeName;u[ze]||R==="SCRIPT"||R==="STYLE"||R==="LINK"&&u.rel.toLowerCase()==="stylesheet"||a.removeChild(u),u=x}}else a==="body"&&Eh(e.ownerDocument.body);a=c}while(a);eo(n)}function Zv(e,n){var a=e;e=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=r}while(a)}function Kv(e,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(n=e.getClientRects(),n.length===1)var r=1;else for(var c=r=0;c<n.length;c++){var u=n[c];0<u.width&&0<u.height&&r++}r===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function Qv(e,n){e=e.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(a=n.display,e.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?e.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function k1(e,n,a){return a=a.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function vh(e){var n=e.getBoundingClientRect(),a=getComputedStyle(e);return k1(n,a,e)}function V1(e){return e.documentElement.clientHeight}function j1(e){this.addEventListener("load",e),this.addEventListener("error",e)}function X1(e,n,a,r,c,u,x,R,G){var ie=n.nodeType===9?n:n.ownerDocument;try{var pe=ie.startViewTransition({update:function(){var J=ie.defaultView,he=J.navigation&&J.navigation.transition,qe=ie.fonts.status;r();var st=[];if(qe==="loaded"&&(V1(ie),ie.fonts.status==="loading"&&st.push(ie.fonts.ready)),qe=st.length,e!==null)for(var Tt=e.suspenseyImages,ne=0,Z=0;Z<Tt.length;Z++){var ce=Tt[Z];if(!ce.complete){var Te=ce.getBoundingClientRect();if(0<Te.bottom&&0<Te.right&&Te.top<J.innerHeight&&Te.left<J.innerWidth){if(ne+=__(ce),ne>ru){st.length=qe;break}ce=new Promise(j1.bind(ce)),st.push(ce)}}}if(0<st.length)return J=Promise.race([Promise.all(st),new Promise(function(et){return setTimeout(et,500)})]).then(c,c),(he?Promise.allSettled([he.finished,J]):J).then(u,u);if(c(),he)return he.finished.then(u,u);u()},types:a});ie.__reactViewTransition=pe;var Ae=[];return pe.ready.then(function(){for(var J=ie.documentElement.getAnimations({subtree:!0}),he=0;he<J.length;he++){var qe=J[he],st=qe.effect,Tt=st.pseudoElement;if(Tt!=null&&Tt.startsWith("::view-transition")){Ae.push(qe),qe=st.getKeyframes();for(var ne=Tt=void 0,Z=!0,ce=0;ce<qe.length;ce++){var Te=qe[ce],et=Te.width;if(Tt===void 0)Tt=et;else if(Tt!==et){Z=!1;break}if(et=Te.height,ne===void 0)ne=et;else if(ne!==et){Z=!1;break}delete Te.width,delete Te.height,Te.transform==="none"&&delete Te.transform}Z&&Tt!==void 0&&ne!==void 0&&(st.setKeyframes(qe),Z=getComputedStyle(st.target,st.pseudoElement),Z.width!==Tt||Z.height!==ne)&&(Z=qe[0],Z.width=Tt,Z.height=ne,Z=qe[qe.length-1],Z.width=Tt,Z.height=ne,st.setKeyframes(qe))}}x()},function(J){ie.__reactViewTransition===pe&&(ie.__reactViewTransition=null);try{if(typeof J=="object"&&J!==null)switch(J.name){case"InvalidStateError":(J.message==="View transition was skipped because document visibility state is hidden."||J.message==="Skipping view transition because document visibility state has become hidden."||J.message==="Skipping view transition because viewport size changed."||J.message==="Transition was aborted because of invalid state")&&(J=null)}J!==null&&G(J)}finally{r(),c(),x()}}),pe.finished.finally(function(){for(var J=0;J<Ae.length;J++)Ae[J].cancel();ie.__reactViewTransition===pe&&(ie.__reactViewTransition=null),R()}),pe}catch{return r(),c(),x(),null}}function $s(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}$s.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:b({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)},$s.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,a=e.getAnimations({subtree:!0}),r=[],c=0;c<a.length;c++){var u=a[c].effect;u!==null&&u.target===e&&u.pseudoElement===n&&r.push(a[c])}return r},$s.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Jv(e){return{name:e,group:new $s("group",e),imagePair:new $s("image-pair",e),old:new $s("old",e),new:new $s("new",e)}}function _i(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}_i.prototype.addEventListener=function(e,n,a){var r=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(e_(u,e,n,a)===-1){var x=this,R=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(R=function(G){x.removeEventListener(e,n,a),typeof n=="function"?n.call(this,G):n.handleEvent(G)}),r!==null&&(c=x.removeEventListener.bind(x,e,n,a),r.addEventListener("abort",c,{once:!0}),c=r.removeEventListener.bind(r,"abort",c)),r=Yr(a),u.push({type:e,listener:n,optionsOrUseCapture:a,attachedListener:R,cleanup:c}),_(this._fragmentFiber.child,!1,W1,e,R,r)}this._eventListeners=u}};function W1(e,n,a,r){return M(e).addEventListener(n,a,r),!1}_i.prototype.removeEventListener=function(e,n,a){var r=this._eventListeners;if(r!==null&&(n=e_(r,e,n,a),n!==-1)){var c=r[n];a=c.attachedListener;var u=c.cleanup;c=Yr(c.optionsOrUseCapture),_(this._fragmentFiber.child,!1,q1,e,a,c),r.splice(n,1),u!==null&&u()}};function q1(e,n,a,r){return M(e).removeEventListener(n,a,r),!1}function Yr(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function $v(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function e_(e,n,a,r){if(e.length===0)return-1;r=$v(r);for(var c=0;c<e.length;c++){var u=e[c];if(u.type===n&&u.listener===a&&$v(u.optionsOrUseCapture)===r)return c}return-1}_i.prototype.dispatchEvent=function(e){var n=v(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var u=a[c];r.addEventListener(u.type,u.attachedListener,Yr(u.optionsOrUseCapture))}if(n.appendChild(r),e=r.dispatchEvent(e),a)for(c=0;c<a.length;c++)u=a[c],r.removeEventListener(u.type,u.attachedListener,Yr(u.optionsOrUseCapture));return n.removeChild(r),e}return n.dispatchEvent(e)},_i.prototype.focus=function(e){_(this._fragmentFiber.child,!0,t_,e,void 0,void 0)};function t_(e,n){return e.tag===6?!1:(e=M(e),sM(e,n))}_i.prototype.focusLast=function(e){var n=[];_(this._fragmentFiber.child,!0,_h,n,void 0,void 0);for(var a=n.length-1;0<=a&&!t_(n[a],e);a--);};function _h(e,n){return n.push(e),!1}_i.prototype.blur=function(){var e=v(this._fragmentFiber);e!==null&&(e=M(e),e=_l(e).activeElement,e!==null&&_(this._fragmentFiber.child,!1,Y1,e,void 0,void 0))};function Y1(e,n){return e.tag===6?!1:(e=M(e),e===n||e.contains(n)?(n.blur(),!0):!1)}_i.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),_(this._fragmentFiber.child,!1,Z1,e,void 0,void 0)};function Z1(e,n){return e.tag===6||(e=M(e),n.observe(e)),!1}_i.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),_(this._fragmentFiber.child,!1,K1,e,void 0,void 0);for(var a=n=0;a<Xi.length;a++){var r=Xi[a];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Xi[n++]=r}Xi.length=n}};function K1(e,n){return e.tag===6||(e=M(e),n.unobserve(e)),!1}var Xi=[],xh=!1;function Q1(e,n,a){Xi.push({fragmentInstance:e,observer:n,instance:a}),xh||(xh=!0,rM(function(){xh=!1;var r=Xi;Xi=[];for(var c=0;c<r.length;c++){var u=r[c];u.observer.unobserve(u.instance)}}))}_i.prototype.getClientRects=function(){var e=[];return _(this._fragmentFiber.child,!1,J1,e,void 0,void 0),e};function J1(e,n){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),n.push.apply(n,a.getClientRects())}else e=M(e),n.push.apply(n,e.getClientRects());return!1}_i.prototype.getRootNode=function(e){var n=v(this._fragmentFiber);return n===null?this:M(n).getRootNode(e)},_i.prototype.compareDocumentPosition=function(e){var n=v(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];_(this._fragmentFiber.child,!1,_h,a,void 0,void 0);var r=M(n);if(a.length===0){if(a=r,E(this._fragmentFiber)){e:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break e}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=r=a.compareDocumentPosition(e);return a===e?c=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=T(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(e=M(a).compareDocumentPosition(e),c=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),c=M(a[a.length-1]);var u=E(this._fragmentFiber)?n.parentElement:r;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=u.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var x=n.compareDocumentPosition(e),R=c.compareDocumentPosition(e),G=x&Node.DOCUMENT_POSITION_CONTAINED_BY||R&Node.DOCUMENT_POSITION_CONTAINED_BY;return R=r&&u&&x&Node.DOCUMENT_POSITION_FOLLOWING&&R&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===e||u&&c===e||G||R?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===e||!u&&c===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:x,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||$1(n,this._fragmentFiber,a[0],a[a.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function $1(e,n,a,r,c){var u=We(c);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!u)e:{for(;u!==null;){if(u.tag===7&&(u===n||u.alternate===n)){a=!0;break e}u=u.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=c.ownerDocument,c===u||c===u.documentElement||c===u.body;e:{for(u=n,n=v(n);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==n&&u.alternate!==n)){u=!0;break e}u=u.return}u=!1}return u}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!u)&&!(n=u===a)&&(n=O(a,u,I),n===null?n=!1:(_(n,!0,z,u,a),u=y,y=null,n=u!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!u)&&!(n=u===r)&&(n=O(r,u,I),n===null?n=!1:(_(n,!0,D,u,r),u=y,A=y=null,n=u!==null)),n):!1}function n_(e,n){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}_i.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(s(566));var n=[];_(this._fragmentFiber.child,!1,_h,n,void 0,void 0);var a=e!==!1;if(n.length===0){var r=T(this._fragmentFiber);if(r=a?r[1]||r[0]||v(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=M(r),n_(e,a);return}if(r=M(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var c=n[r];c.tag===6?(c=M(c),n_(c,a)):M(c).scrollIntoView(e),r+=a?-1:1}};function eM(e,n){return e=M(e),i_(e,n),!1}function i_(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function a_(e,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];e.addEventListener(c.type,c.attachedListener,Yr(c.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){for(var x=0,R=0;R<Xi.length;R++){var G=Xi[R];(G.fragmentInstance!==n||G.observer!==u||G.instance!==e)&&(Xi[x++]=G)}Xi.length=x,u.observe(e)}),i_(e,n))}function tM(e,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];e.removeEventListener(c.type,c.attachedListener,Yr(c.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){typeof u.rootMargin=="string"?Q1(n,u,e):u.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function Sh(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Sh(a),Ie(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function nM(e,n,a,r){for(;e.nodeType===1;){var c=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(r){if(!e[ze])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(u=e.getAttribute("rel"),u==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(u!==c.rel||e.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||e.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||e.getAttribute("title")!==(c.title==null?null:c.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(u=e.getAttribute("src"),(u!==(c.src==null?null:c.src)||e.getAttribute("type")!==(c.type==null?null:c.type)||e.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&u&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var u=c.name==null?null:""+c.name;if(c.type==="hidden"&&e.getAttribute("name")===u)return e}else return e;if(e=Li(e.nextSibling),e===null)break}return null}function iM(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Li(e.nextSibling),e===null))return null;return e}function s_(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Li(e.nextSibling),e===null))return null;return e}function yh(e){return e.data==="$?"||e.data==="$~"}function Mh(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function aM(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),e._reactRetry=r}}function Li(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var bh=null;function r_(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return Li(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function o_(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function sM(e,n){function a(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return r}function rM(e){qv(function(){qv(function(n){return e(n)})})}function l_(e,n,a){switch(n=_l(a),e){case"html":if(e=n.documentElement,!e)throw Error(s(452));return e;case"head":if(e=n.head,!e)throw Error(s(453));return e;case"body":if(e=n.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function c_(e,n,a){for(var r in a){var c=a[r];a.hasOwnProperty(r)&&c!=null&&Jt(e,n,r,null,P1,c)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===$i&&(e.onclick=null),Ie(e)}function Eh(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);Ie(e)}var Ui=new Map,u_=new Set;function xl(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var La=$.d;$.d={f:oM,r:lM,D:cM,C:uM,L:fM,m:dM,X:pM,S:hM,M:mM};function oM(){var e=La.f(),n=Qc();return e||n}function lM(e){var n=tt(e);n!==null&&n.tag===5&&n.type==="form"?dg(n):La.r(e)}var Zr=typeof document>"u"?null:document;function f_(e,n,a){var r=Zr;if(r&&typeof n=="string"&&n){var c=Ti(n);c='link[rel="'+e+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),u_.has(c)||(u_.add(c),e={rel:e,crossOrigin:a,href:n},r.querySelector(c)===null&&(n=r.createElement("link"),Vn(n,"link",e),Xe(n),r.head.appendChild(n)))}}function cM(e){La.D(e),f_("dns-prefetch",e,null)}function uM(e,n){La.C(e,n),f_("preconnect",e,n)}function fM(e,n,a){La.L(e,n,a);var r=Zr;if(r&&e&&n){var c='link[rel="preload"][as="'+Ti(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+Ti(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+Ti(a.imageSizes)+'"]')):c+='[href="'+Ti(e)+'"]';var u=c;switch(n){case"style":u=Kr(e);break;case"script":u=Qr(e)}if(!(Ui.has(u)||(e=b({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),Ui.set(u,e),r.querySelector(c)!==null||n==="style"&&r.querySelector(Sl(u))||n==="script"&&r.querySelector(yl(u))))){var x=r.createElement("link");Vn(x,"link",e),n==="style"&&(x[Qe]=!0,x.onload=x.onerror=function(){Ct(x)}),Xe(x),r.head.appendChild(x)}}}function dM(e,n){La.m(e,n);var a=Zr;if(a&&e){var r=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+Ti(r)+'"][href="'+Ti(e)+'"]',u=c;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=Qr(e)}if(!Ui.has(u)&&(e=b({rel:"modulepreload",href:e},n),Ui.set(u,e),a.querySelector(c)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(yl(u)))return}r=a.createElement("link"),Vn(r,"link",e),Xe(r),a.head.appendChild(r)}}}function hM(e,n,a){La.S(e,n,a);var r=Zr;if(r&&e){var c=Mt(r).hoistableStyles,u=Kr(e);n=n||"default";var x=c.get(u);if(!x){var R={loading:0,preload:null};if(x=r.querySelector(Sl(u)))R.loading=5;else{e=b({rel:"stylesheet",href:e,"data-precedence":n},a),(a=Ui.get(u))&&Th(e,a);var G=x=r.createElement("link");Xe(G),Vn(G,"link",e),G._p=new Promise(function(ie,pe){G.onload=ie,G.onerror=pe}),G.addEventListener("load",function(){R.loading|=1}),G.addEventListener("error",function(){R.loading|=2}),R.loading|=4,au(x,n,r)}x={type:"stylesheet",instance:x,count:1,state:R},c.set(u,x)}}}function pM(e,n){La.X(e,n);var a=Zr;if(a&&e){var r=Mt(a).hoistableScripts,c=Qr(e),u=r.get(c);u||(u=a.querySelector(yl(c)),u||(e=b({src:e,async:!0},n),(n=Ui.get(c))&&Ah(e,n),u=a.createElement("script"),Xe(u),Vn(u,"link",e),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},r.set(c,u))}}function mM(e,n){La.M(e,n);var a=Zr;if(a&&e){var r=Mt(a).hoistableScripts,c=Qr(e),u=r.get(c);u||(u=a.querySelector(yl(c)),u||(e=b({src:e,async:!0,type:"module"},n),(n=Ui.get(c))&&Ah(e,n),u=a.createElement("script"),Xe(u),Vn(u,"link",e),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},r.set(c,u))}}function d_(e,n,a,r){var c=(c=Ot.current)?xl(c):null;if(!c)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Kr(a.href),n=Mt(c).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Kr(a.href);var u=Mt(c).hoistableStyles,x=u.get(e);if(x||(c=c.ownerDocument||c,x={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(e,x),(u=c.querySelector(Sl(e)))?u._p||(x.instance=u,x.state.loading=5):(u=Ui.get(e),u||(u={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ui.set(e,u)),gM(c,e,u,x.state))),n&&r===null)throw Error(s(528,""));return x}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Qr(a),n=Mt(c).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function Kr(e){return'href="'+Ti(e)+'"'}function Sl(e){return'link[rel="stylesheet"]['+e+"]"}function h_(e){return b({},e,{"data-precedence":e.precedence,precedence:null})}function gM(e,n,a,r){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Qe]!==!0){r.loading=1;return}}else n=e.createElement("link"),n[Qe]=!0,n.onload=n.onerror=Ct.bind(null,n),Vn(n,"link",a),Xe(n),e.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Qr(e){return'[src="'+Ti(e)+'"]'}function yl(e){return"script[async]"+e}function p_(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=e.querySelector('style[data-href~="'+Ti(a.href)+'"]');if(r)return n.instance=r,Xe(r),r;var c=b({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement("style"),Xe(r),Vn(r,"style",c),au(r,a.precedence,e),n.instance=r;case"stylesheet":c=Kr(a.href);var u=e.querySelector(Sl(c));if(u)return n.state.loading|=4,n.instance=u,Xe(u),u;r=h_(a),(c=Ui.get(c))&&Th(r,c),u=(e.ownerDocument||e).createElement("link"),Xe(u);var x=u;return x._p=new Promise(function(R,G){x.onload=R,x.onerror=G}),Vn(u,"link",r),n.state.loading|=4,au(u,a.precedence,e),n.instance=u;case"script":return u=Qr(a.src),(c=e.querySelector(yl(u)))?(n.instance=c,Xe(c),c):(r=a,(c=Ui.get(u))&&(r=b({},a),Ah(r,c)),e=e.ownerDocument||e,c=e.createElement("script"),Xe(c),Vn(c,"link",r),e.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,au(r,a.precedence,e));return n.instance}function au(e,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=r.length?r[r.length-1]:null,u=c,x=0;x<r.length;x++){var R=r[x];if(R.dataset.precedence===n)u=R;else if(u!==c)break}u?u.parentNode.insertBefore(e,u.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function Th(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function Ah(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var su=null;function m_(e,n,a){if(su===null){var r=new Map,c=su=new Map;c.set(a,r)}else c=su,r=c.get(a),r||(r=new Map,c.set(a,r));if(r.has(e))return r;for(r.set(e,null),a=a.getElementsByTagName(e),c=0;c<a.length;c++){var u=a[c];if(!(u[ze]||u[En]||e==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var x=u.getAttribute(n)||"";x=e+x;var R=r.get(x);R?R.push(u):r.set(x,[u])}}return r}function Ch(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function vM(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function g_(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function v_(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function __(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function x_(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=__(n),e.suspenseyImages.push(n)),e=SM.bind(e),n.decode().then(e,e))}function _M(e,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=Kr(r.href),u=n.querySelector(Sl(c));if(u){n=u._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=Ml.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=u,Xe(u);return}u=n.ownerDocument||n,r=h_(r),(c=Ui.get(c))&&Th(r,c),u=u.createElement("link"),Xe(u);var x=u;x._p=new Promise(function(R,G){x.onload=R,x.onerror=G}),Vn(u,"link",r),a.instance=u}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=Ml.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var ru=0;function xM(e,n){return e.stylesheets&&e.count===0&&lu(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var r=setTimeout(function(){if(e.stylesheets&&lu(e,e.stylesheets),e.unsuspend){var u=e.unsuspend;e.unsuspend=null,u()}},6e4+n);0<e.imgBytes&&ru===0&&(ru=62500*I1());var c=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&lu(e,e.stylesheets),e.unsuspend)){var u=e.unsuspend;e.unsuspend=null,u()}},(e.imgBytes>ru?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(c)}}:null}function S_(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)lu(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function Ml(){this.count--,S_(this)}function SM(){this.imgCount--,S_(this)}var ou=null;function lu(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ou=new Map,n.forEach(yM,e),ou=null,Ml.call(e))}function yM(e,n){if(!(n.state.loading&4)){var a=ou.get(e);if(a)var r=a.get(null);else{a=new Map,ou.set(e,a);for(var c=e.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<c.length;u++){var x=c[u];(x.nodeName==="LINK"||x.getAttribute("media")!=="not all")&&(a.set(x.dataset.precedence,x),r=x)}r&&a.set(null,r)}c=n.instance,x=c.getAttribute("data-precedence"),u=a.get(x)||r,u===r&&a.set(null,c),a.set(x,c),this.count++,r=Ml.bind(this),c.addEventListener("load",r),c.addEventListener("error",r),u?u.parentNode.insertBefore(c,u.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(c,e.firstChild)),n.state.loading|=4}}var Jr={$$typeof:ee,Provider:null,Consumer:null,_currentValue:ye,_currentValue2:ye,_threadCount:0};function MM(e,n,a,r,c,u,x,R,G){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=hr(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=hr(0),this.hiddenUpdates=hr(null),this.identifierPrefix=r,this.onUncaughtError=c,this.onCaughtError=u,this.onRecoverableError=x,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=G,this.transitionTypes=null,this.incompleteTransitions=new Map}function y_(e,n,a,r,c,u,x,R,G,ie,pe,Ae){return e=new MM(e,n,a,x,G,ie,pe,Ae,R),n=1,u===!0&&(n|=24),u=ii(3,null,null,n),e.current=u,u.stateNode=e,n=kf(),n.refCount++,e.pooledCache=n,n.refCount++,u.memoizedState={element:r,isDehydrated:a,cache:n},Wf(u),e}function M_(e){return e?(e=Er,e):Er}function b_(e,n,a,r,c,u){c=M_(c),r.context===null?r.context=c:r.pendingContext=c,r=es(n),r.payload={element:a},u=u===void 0?null:u,u!==null&&(r.callback=u),a=ts(e,r,n),a!==null&&(oi(a,e,n),$o(a,e,n))}function E_(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function Rh(e,n){E_(e,n),(e=e.alternate)&&E_(e,n)}function T_(e){if(e.tag===13||e.tag===31){var n=zs(e,67108864);n!==null&&oi(n,e,67108864),Rh(e,67108864)}}function A_(e){if(e.tag===13||e.tag===31){var n=vi();n=zo(n);var a=zs(e,n);a!==null&&oi(a,e,n),Rh(e,n)}}var $r=!0;function bM(e,n,a,r){var c=ae.T;ae.T=null;var u=$.p;try{$.p=2,wh(e,n,a,r)}finally{$.p=u,ae.T=c}}function EM(e,n,a,r){var c=ae.T;ae.T=null;var u=$.p;try{$.p=8,wh(e,n,a,r)}finally{$.p=u,ae.T=c}}function wh(e,n,a,r){if($r){var c=Nh(r);if(c===null)uh(e,n,r,cu,a),R_(e,r);else if(AM(c,e,n,a,r))r.stopPropagation();else if(R_(e,r),n&4&&-1<TM.indexOf(e)){for(;c!==null;){var u=tt(c);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var x=Bi(u.pendingLanes);if(x!==0){var R=u;for(R.pendingLanes|=2,R.entangledLanes|=2;x;){var G=1<<31-$e(x);R.entanglements[1]|=G,x&=~G}ca(u),(qt&6)===0&&(Yc=xe()+500,ml(0))}}break;case 31:case 13:R=zs(u,2),R!==null&&oi(R,u,2),Qc(),Rh(u,2)}if(u=Nh(r),u===null&&uh(e,n,r,cu,a),u===c)break;c=u}c!==null&&r.stopPropagation()}else uh(e,n,r,null,a)}}function Nh(e){return e=mf(e),Dh(e)}var cu=null;function Dh(e){if(cu=null,e=We(e),e!==null){var n=f(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=d(n),e!==null)return e;e=null}else if(a===31){if(e=h(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return cu=e,null}function C_(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ee()){case Fe:return 2;case j:return 8;case be:case Se:return 32;case He:return 268435456;default:return 32}default:return 32}}var Lh=!1,hs=null,ps=null,ms=null,bl=new Map,El=new Map,gs=[],TM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function R_(e,n){switch(e){case"focusin":case"focusout":hs=null;break;case"dragenter":case"dragleave":ps=null;break;case"mouseover":case"mouseout":ms=null;break;case"pointerover":case"pointerout":bl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":El.delete(n.pointerId)}}function Tl(e,n,a,r,c,u){return e===null||e.nativeEvent!==u?(e={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:u,targetContainers:[c]},n!==null&&(n=tt(n),n!==null&&T_(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),e)}function AM(e,n,a,r,c){switch(n){case"focusin":return hs=Tl(hs,e,n,a,r,c),!0;case"dragenter":return ps=Tl(ps,e,n,a,r,c),!0;case"mouseover":return ms=Tl(ms,e,n,a,r,c),!0;case"pointerover":var u=c.pointerId;return bl.set(u,Tl(bl.get(u)||null,e,n,a,r,c)),!0;case"gotpointercapture":return u=c.pointerId,El.set(u,Tl(El.get(u)||null,e,n,a,r,c)),!0}return!1}function w_(e){var n=We(e.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){e.blockedOn=n,Zl(e.priority,function(){A_(a)});return}}else if(n===31){if(n=h(a),n!==null){e.blockedOn=n,Zl(e.priority,function(){A_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function uu(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=Nh(e.nativeEvent);if(a===null){a=e.nativeEvent;var r=new a.constructor(a.type,a);pf=r,a.target.dispatchEvent(r),pf=null}else return n=tt(a),n!==null&&T_(n),e.blockedOn=a,!1;n.shift()}return!0}function N_(e,n,a){uu(e)&&a.delete(n)}function CM(){Lh=!1,hs!==null&&uu(hs)&&(hs=null),ps!==null&&uu(ps)&&(ps=null),ms!==null&&uu(ms)&&(ms=null),bl.forEach(N_),El.forEach(N_)}function fu(e,n){e.blockedOn===n&&(e.blockedOn=null,Lh||(Lh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,CM)))}var du=null;function D_(e){du!==e&&(du=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){du===e&&(du=null);for(var n=0;n<e.length;n+=3){var a=e[n],r=e[n+1],c=e[n+2];if(typeof r!="function"){if(Dh(r||a)===null)continue;break}var u=tt(a);u!==null&&(e.splice(n,3),n-=3,hd(u,{pending:!0,data:c,method:a.method,action:r},r,c))}}))}function eo(e){function n(G){return fu(G,e)}hs!==null&&fu(hs,e),ps!==null&&fu(ps,e),ms!==null&&fu(ms,e),bl.forEach(n),El.forEach(n);for(var a=0;a<gs.length;a++){var r=gs[a];r.blockedOn===e&&(r.blockedOn=null)}for(;0<gs.length&&(a=gs[0],a.blockedOn===null);)w_(a),a.blockedOn===null&&gs.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var c=a[r],u=a[r+1],x=c[Bn]||null;if(typeof u=="function")x||D_(a);else if(x){var R=null;if(u&&u.hasAttribute("formAction")){if(c=u,x=u[Bn]||null)R=x.formAction;else if(Dh(c)!==null)continue}else R=x.action;typeof R=="function"?a[r+1]=R:(a.splice(r,3),r-=3),D_(a)}}}function L_(){function e(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(x){return c=x})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,c=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function Uh(e){this._internalRoot=e}hu.prototype.render=Uh.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=vi();b_(a,r,e,n,null,null)},hu.prototype.unmount=Uh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;b_(e.current,2,null,e,null,null),Qc(),n[N]=null}};function hu(e){this._internalRoot=e}hu.prototype.unstable_scheduleHydration=function(e){if(e){var n=Io();e={blockedOn:null,target:e,priority:n};for(var a=0;a<gs.length&&n!==0&&n<gs[a].priority;a++);gs.splice(a,0,e),a===0&&w_(e)}};var U_=t.version;if(U_!=="19.3.1")throw Error(s(527,U_,"19.3.1"));$.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=g(n),e=e!==null?S(e):null,e=e===null?null:e.stateNode,e};var RM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:ae,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var pu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!pu.isDisabled&&pu.supportsFiber)try{rt=pu.inject(RM),ft=pu}catch{}}return Cl.createRoot=function(e,n){if(!l(e))throw Error(s(299));var a=!1,r="",c=Mg,u=bg,x=Eg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(u=n.onCaughtError),n.onRecoverableError!==void 0&&(x=n.onRecoverableError)),n=y_(e,1,!1,null,null,a,r,null,c,u,x,L_),e[N]=n.current,ch(e),new Uh(n)},Cl.hydrateRoot=function(e,n,a){if(!l(e))throw Error(s(299));var r=!1,c="",u=Mg,x=bg,R=Eg,G=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(u=a.onUncaughtError),a.onCaughtError!==void 0&&(x=a.onCaughtError),a.onRecoverableError!==void 0&&(R=a.onRecoverableError),a.formState!==void 0&&(G=a.formState)),n=y_(e,1,!0,n,a??null,r,c,G,u,x,R,L_),n.context=M_(null),a=n.current,r=vi(),r=zo(r),c=es(r),c.callback=null,ts(a,c,r),a=r,n.current.lanes=a,ja(n,a),ca(n),e[N]=n.current,ch(e),new hu(n)},Cl.version="19.3.1",Cl}var V_;function BM(){if(V_)return zh.exports;V_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),zh.exports=IM(),zh.exports}var FM=BM();/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HM=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Yx=(...o)=>o.filter((t,i,s)=>!!t&&t.trim()!==""&&s.indexOf(t)===i).join(" ").trim();/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var GM={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kM=Me.forwardRef(({color:o="currentColor",size:t=24,strokeWidth:i=2,absoluteStrokeWidth:s,className:l="",children:f,iconNode:d,...h},m)=>Me.createElement("svg",{ref:m,...GM,width:t,height:t,stroke:o,strokeWidth:s?Number(i)*24/Number(t):i,className:Yx("lucide",l),...h},[...d.map(([g,S])=>Me.createElement(g,S)),...Array.isArray(f)?f:[f]]));/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ut=(o,t)=>{const i=Me.forwardRef(({className:s,...l},f)=>Me.createElement(kM,{ref:f,iconNode:t,className:Yx(`lucide-${HM(o)}`,s),...l}));return i.displayName=`${o}`,i};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VM=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],j_=Ut("ArrowLeft",VM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jM=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],XM=Ut("ArrowRight",jM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WM=[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]],qM=Ut("Award",WM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YM=[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]],ZM=Ut("Camera",YM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KM=[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2",key:"5owen"}],["circle",{cx:"7",cy:"17",r:"2",key:"u2ysq9"}],["path",{d:"M9 17h6",key:"r8uit2"}],["circle",{cx:"17",cy:"17",r:"2",key:"axvx0g"}]],Hh=Ut("Car",KM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QM=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Zx=Ut("Check",QM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JM=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],$M=Ut("ChevronDown",JM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eb=[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]],tb=Ut("ChevronUp",eb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nb=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],ib=Ut("CircleCheck",nb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ab=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]],sb=Ut("CircleX",ab);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rb=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]],ob=Ut("Clock",rb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lb=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],cb=Ut("Copy",lb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ub=[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]],fb=Ut("Download",ub);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const db=[["path",{d:"M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z",key:"i9b6wo"}],["line",{x1:"4",x2:"4",y1:"22",y2:"15",key:"1cm3nv"}]],Kx=Ut("Flag",db);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hb=[["line",{x1:"6",x2:"10",y1:"11",y2:"11",key:"1gktln"}],["line",{x1:"8",x2:"8",y1:"9",y2:"13",key:"qnk9ow"}],["line",{x1:"15",x2:"15.01",y1:"12",y2:"12",key:"krot7o"}],["line",{x1:"18",x2:"18.01",y1:"10",y2:"10",key:"1lcuu1"}],["path",{d:"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z",key:"mfqc10"}]],X_=Ut("Gamepad2",hb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pb=[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]],mb=Ut("GraduationCap",pb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gb=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]],W_=Ut("House",gb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vb=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],_b=Ut("Layers",vb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xb=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]],Qx=Ut("Lock",xb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sb=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z",key:"169xi5"}],["path",{d:"M15 5.764v15",key:"1pn4in"}],["path",{d:"M9 3.236v15",key:"1uimfh"}]],yb=Ut("Map",Sb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mb=[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}],["path",{d:"M12 7v6",key:"lw1j43"}],["path",{d:"M9 10h6",key:"9gxzsh"}]],xp=Ut("MessageSquarePlus",Mb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bb=[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}],["path",{d:"M12 7v2",key:"stiyo7"}],["path",{d:"M12 13h.01",key:"y0uutt"}]],Eb=Ut("MessageSquareWarning",bb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tb=[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]],Ab=Ut("Pause",Tb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cb=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],So=Ut("Play",Cb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rb=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],wb=Ut("RefreshCw",Rb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nb=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],yo=Ut("RotateCcw",Nb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Db=[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]],Lb=Ut("Save",Db);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ub=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]],Sp=Ut("Send",Ub);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ob=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Pb=Ut("ShieldCheck",Ob);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zb=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],Jx=Ut("Sparkles",zb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ib=[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]],Bb=Ut("Trash2",Ib);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fb=[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6",key:"17hqa7"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18",key:"lmptdp"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22",key:"1nw9bq"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22",key:"1np0yb"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z",key:"u46fv3"}]],Mo=Ut("Trophy",Fb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hb=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["polyline",{points:"16 11 18 13 22 9",key:"1pwet4"}]],Gb=Ut("UserCheck",Hb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kb=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],Vb=Ut("Volume2",kb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jb=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],Xb=Ut("VolumeX",jb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wb=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Xl=Ut("X",Wb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qb=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],Yb=Ut("Zap",qb),Zb="/arcade/".replace(/\/$/,""),Kb=`${Zb}/api`;async function wn(o,t){const i=await fetch(`${Kb}${o}`,{headers:{"Content-Type":"application/json",...(t==null?void 0:t.headers)||{}},...t}),s=await i.json().catch(()=>({}));if(!i.ok)throw new Error(s.error||`Request failed (${i.status})`);return s}function Qb(){return wn("/meta")}function q_(o){return wn("/quiz-packs")}function Jb(o){return wn("/players/guest",{method:"POST",body:JSON.stringify(o)})}function $b(o){return wn("/attempts",{method:"POST",body:JSON.stringify(o)})}function eE(o,t){return wn(`/attempts/${encodeURIComponent(o)}/answer`,{method:"POST",body:JSON.stringify(t)})}function tE(o,t){return wn(`/attempts/${encodeURIComponent(o)}/submit`,{method:"POST",body:JSON.stringify(t)})}function yp(o,t){const i=new URLSearchParams({period:o,packId:t});return wn(`/leaderboard?${i.toString()}`)}function nE(o,t){return wn("/leaderboard/report",{method:"POST",body:JSON.stringify({playerId:o,reason:t})})}function $x(o){return wn("/submissions",{method:"POST",body:JSON.stringify(o)})}function iE(o){return wn("/feedback",{method:"POST",body:JSON.stringify(o)})}function aE(o){return wn("/admin/login",{method:"POST",body:JSON.stringify({password:o})})}function sE(o){return wn("/admin/submissions",{headers:{"x-admin-token":o}})}function rE(o,t,i){return wn(`/admin/submissions/${encodeURIComponent(t)}`,{method:"PATCH",headers:{"x-admin-token":o},body:JSON.stringify({moderationStatus:i})})}function oE(o,t){return wn(`/admin/submissions/${encodeURIComponent(t)}`,{method:"DELETE",headers:{"x-admin-token":o}})}function lE(o,t="all"){return wn("/admin/leaderboard/reset",{method:"POST",headers:{"x-admin-token":o},body:JSON.stringify({packId:t})})}function cE(o){return wn("/admin/questions",{headers:{"x-admin-token":o}})}function uE(o,t,i){return wn(`/admin/packs/${encodeURIComponent(t)}/questions`,{method:"PUT",headers:{"x-admin-token":o},body:JSON.stringify({questionIds:i})})}function fE(o="campus-loop"){return wn(`/campus-run/leaderboard?routeId=${encodeURIComponent(o)}`)}function dE(o){return wn("/campus-run/records",{method:"POST",body:JSON.stringify(o)})}function hE({packs:o,onLeaderboardReset:t,onPacksUpdated:i,onClose:s}){const[l,f]=Me.useState(""),[d,h]=Me.useState(null),[m,g]=Me.useState("questions"),[S,_]=Me.useState([]),[v,E]=Me.useState([]),[T,L]=Me.useState([]),[M,y]=Me.useState([]),[A,z]=Me.useState([]),[D,I]=Me.useState(""),[O,b]=Me.useState([]),[w,H]=Me.useState(!1),[F,X]=Me.useState("all"),[k,oe]=Me.useState(!1),[V,ee]=Me.useState(null),[q,W]=Me.useState(!1),[se,K]=Me.useState(null),re=Me.useCallback(async te=>{W(!0),K(null);try{const[ae,$]=await Promise.all([sE(te),cE(te)]);_(ae.submissions),E(ae.feedback),L($.groups),y($.questions),z($.packs),$.packs.length>0&&I(ye=>{const ke=ye&&$.packs.some(Ne=>Ne.id===ye)?ye:$.packs[0].id,we=$.packs.find(Ne=>Ne.id===ke);return we&&b(we.selectedQuestionIds),ke})}catch(ae){K(ae instanceof Error?ae.message:"Failed to load admin data.")}finally{W(!1)}},[]);Me.useEffect(()=>{d&&re(d)},[d,re]);const _e=A.find(te=>te.id===D)||null;function Oe(te){I(te);const ae=A.find($=>$.id===te);b(ae?ae.selectedQuestionIds:[]),ee(null),K(null)}function Je(te){b(ae=>ae.includes(te)?ae.filter($=>$!==te):[...ae,te])}function U(te,ae){const $=!!(_e!=null&&_e.scored),ye=M.filter(ke=>ke.group===te&&(!$||ke.scoredCapable)).map(ke=>ke.id);b(ke=>{if(ae){const Ne=new Set(ke);for(const lt of ye)Ne.add(lt);return Array.from(Ne)}const we=new Set(ye);return ke.filter(Ne=>!we.has(Ne))})}async function P(te=!1){if(!(!d||!_e)){H(!0),K(null),ee(null);try{const ae=await uE(d,_e.id,te?null:O);z($=>$.map(ye=>ye.id===_e.id?{...ye,selectedQuestionIds:ae.selectedQuestionIds}:ye)),b(ae.selectedQuestionIds),ee(te?`Reset "${_e.title}" back to default (${ae.selectedQuestionIds.length} questions).`:`Saved "${_e.title}" with ${ae.selectedQuestionIds.length} questions!`),i()}catch(ae){K(ae instanceof Error?ae.message:"Could not save pack questions.")}finally{H(!1)}}}async function ve(te){te.preventDefault(),K(null),W(!0);try{const ae=await aE(l);h(ae.adminToken),f("")}catch(ae){K(ae instanceof Error?ae.message:"Invalid password.")}finally{W(!1)}}async function Re(te,ae){if(d)try{await rE(d,te,ae),await re(d)}catch($){K($ instanceof Error?$.message:"Could not update status.")}}async function me(te){if(d)try{await oE(d,te),await re(d)}catch(ae){K(ae instanceof Error?ae.message:"Could not delete item.")}}async function Ue(){if(d){if(!k){oe(!0);return}K(null),ee(null);try{const te=await lE(d,F);ee(`Leaderboard reset! Cleared ${te.clearedCount} score entry(s).`),oe(!1),t()}catch(te){K(te instanceof Error?te.message:"Could not reset leaderboard.")}}}return p.jsx("div",{className:"modal-backdrop",role:"dialog","aria-modal":"true","aria-labelledby":"admin-modal-title",children:p.jsxs("div",{className:"modal-card",style:{maxWidth:680},children:[p.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12},children:[p.jsxs("h2",{id:"admin-modal-title",style:{margin:0,display:"flex",alignItems:"center",gap:8},children:[p.jsx(Qx,{size:20,color:"#8b5cf6"}),"Admin Vault"]}),p.jsx("button",{type:"button",className:"icon-btn",onClick:s,"aria-label":"Close admin modal",children:p.jsx(Xl,{size:18})})]}),V&&p.jsx("div",{className:"success-box",children:V}),se&&p.jsx("div",{className:"error-box",children:se}),d?p.jsxs("div",{children:[p.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:8,marginBottom:14},children:[p.jsxs("button",{type:"button",className:`btn btn-sm ${m==="questions"?"btn-purple":"btn-secondary"}`,onClick:()=>g("questions"),children:[p.jsx(_b,{size:14})," Section Questions (",M.length,")"]}),p.jsxs("button",{type:"button",className:`btn btn-sm ${m==="submissions"?"btn-purple":"btn-secondary"}`,onClick:()=>g("submissions"),children:["Submissions (",S.length,")"]}),p.jsx("button",{type:"button",className:`btn btn-sm ${m==="leaderboard"?"btn-purple":"btn-secondary"}`,onClick:()=>g("leaderboard"),children:"Leaderboard Reset"})]}),m==="questions"&&p.jsxs("div",{children:[p.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:8,marginBottom:12},children:A.map(te=>{const ae=te.id===D;return p.jsxs("button",{type:"button",className:`btn btn-sm ${ae?"btn-lime":"btn-secondary"}`,onClick:()=>Oe(te.id),children:[te.title," (",ae?O.length:te.selectedQuestionIds.length,")"]},te.id)})}),_e&&p.jsxs(p.Fragment,{children:[p.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:8,padding:10,borderRadius:12,background:"#f8fafc",border:"2px solid var(--border-card)",marginBottom:12},children:[p.jsx("div",{style:{fontSize:"0.84rem",fontWeight:700,color:"var(--text-muted)"},children:_e.scored?"Scored section: choose questions with official answers.":"Unscored fun section: any question from any group works."}),p.jsxs("div",{style:{display:"flex",gap:8},children:[p.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",disabled:w,onClick:()=>void P(!0),children:[p.jsx(yo,{size:13})," Reset Default"]}),p.jsxs("button",{type:"button",className:"btn btn-purple btn-sm",disabled:w||O.length===0,onClick:()=>void P(!1),children:[p.jsx(Lb,{size:13})," Save (",O.length,")"]})]})]}),p.jsx("div",{style:{display:"grid",gap:12,maxHeight:390,overflowY:"auto",paddingRight:4},children:T.map(te=>{const ae=M.filter(ye=>ye.group===te.id),$=ae.filter(ye=>O.includes(ye.id)).length;return p.jsxs("div",{style:{padding:12,borderRadius:14,background:"#ffffff",border:"2px solid var(--border-card)"},children:[p.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:8,marginBottom:8,flexWrap:"wrap"},children:[p.jsxs("strong",{style:{fontSize:"0.92rem"},children:[te.label," (",$,"/",ae.length,")"]}),p.jsxs("div",{style:{display:"flex",gap:6},children:[p.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>U(te.id,!0),children:"Select All"}),p.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>U(te.id,!1),children:"Clear"})]})]}),p.jsx("div",{style:{display:"grid",gap:6},children:ae.map(ye=>{const ke=_e.scored&&!ye.scoredCapable,we=O.includes(ye.id);return p.jsxs("label",{style:{display:"flex",alignItems:"flex-start",gap:8,padding:"6px 8px",borderRadius:10,background:we?"#f5f3ff":"#f8fafc",opacity:ke?.52:1,cursor:ke?"not-allowed":"pointer",fontSize:"0.84rem"},children:[p.jsx("input",{type:"checkbox",checked:we,disabled:ke,onChange:()=>Je(ye.id),style:{marginTop:3}}),p.jsxs("div",{style:{flex:1},children:[p.jsxs("div",{style:{fontWeight:700,lineHeight:1.3},children:[p.jsx("span",{className:"tag-pill",style:{marginRight:6,fontSize:"0.72rem"},children:ye.id}),ye.prompt]}),p.jsxs("div",{style:{fontSize:"0.75rem",color:"var(--text-muted)",marginTop:2},children:[ye.tag,ye.correctLabel?` • Ans: ${ye.correctLabel}`:" • Vibe-only (unscored)"]})]})]},ye.id)})})]},te.id)})})]})]}),m==="leaderboard"&&p.jsxs("div",{style:{padding:14,borderRadius:14,background:"#fff7ed",border:"2px solid #fdba74",marginBottom:16},children:[p.jsx("div",{style:{fontWeight:800,marginBottom:8,color:"#9a3412"},children:"Leaderboard Controls"}),p.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"},children:[p.jsxs("select",{"aria-label":"Select pack leaderboard to reset",className:"select",style:{flex:1,minWidth:180},value:F,onChange:te=>{X(te.target.value),oe(!1)},children:[p.jsx("option",{value:"all",children:"Reset Entire Leaderboard"}),p.jsx("option",{value:"campus-run",children:"Reset Campus Run Times"}),o.filter(te=>te.scored).map(te=>p.jsxs("option",{value:te.id,children:["Reset ",te.title," Only"]},te.id))]}),p.jsxs("button",{type:"button",className:"btn btn-orange btn-sm",onClick:()=>void Ue(),children:[p.jsx(yo,{size:14}),k?"Confirm Reset?":"Reset Leaderboard"]}),k&&p.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>oe(!1),children:"Cancel"})]})]}),m==="submissions"&&p.jsxs("div",{children:[p.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12},children:[p.jsxs("span",{className:"tag-pill tag-pill-live",children:[S.length," Brainrot Questions • ",v.length," Notes"]}),p.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>void re(d),children:"Refresh"})]}),q?p.jsx("p",{style:{color:"var(--text-muted)"},children:"Loading submissions..."}):S.length===0?p.jsx("p",{style:{color:"var(--text-muted)"},children:"No user-submitted brainrot questions yet."}):p.jsx("div",{style:{display:"grid",gap:10,marginBottom:18},children:S.map(te=>p.jsxs("div",{style:{padding:14,borderRadius:14,background:"#f8fafc",border:"2px solid var(--border-card)"},children:[p.jsxs("div",{style:{display:"flex",justifyContent:"space-between",gap:8,marginBottom:6,flexWrap:"wrap"},children:[p.jsx("span",{className:"tag-pill",children:te.category}),p.jsx("span",{className:te.moderationStatus==="approved"?"tag-pill tag-pill-live":te.moderationStatus==="rejected"?"tag-pill tag-pill-soon":"tag-pill tag-pill-fun",children:te.moderationStatus})]}),p.jsx("div",{style:{fontWeight:800,marginBottom:6},children:te.prompt}),te.options.length>0&&p.jsxs("div",{style:{fontSize:"0.85rem",color:"var(--text-muted)",marginBottom:8},children:["Options: ",te.options.join(" | ")]}),p.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:8},children:[p.jsxs("span",{style:{fontSize:"0.78rem",color:"var(--text-muted)",fontWeight:700},children:["By ",te.suggestedByNickname]}),p.jsxs("div",{style:{display:"flex",gap:6},children:[p.jsxs("button",{type:"button",className:"btn btn-lime btn-sm",onClick:()=>void Re(te.id,"approved"),children:[p.jsx(Zx,{size:14})," Approve"]}),p.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>void Re(te.id,"rejected"),children:"Reject"}),p.jsx("button",{type:"button",className:"icon-btn","aria-label":"Delete submission",onClick:()=>void me(te.id),children:p.jsx(Bb,{size:14,color:"#dc2626"})})]})]})]},te.id))}),v.length>0&&p.jsxs("div",{children:[p.jsx("h3",{style:{margin:"12px 0 8px",fontSize:"1rem"},children:"General Notes"}),p.jsx("div",{style:{display:"grid",gap:8},children:v.map(te=>p.jsxs("div",{style:{padding:10,borderRadius:12,background:"#f8fafc",border:"2px solid var(--border-card)",fontSize:"0.86rem"},children:[p.jsxs("strong",{children:[te.topic,":"]})," ",te.message]},te.id))})]})]})]}):p.jsxs("form",{onSubmit:ve,children:[p.jsxs("div",{className:"field",children:[p.jsx("label",{htmlFor:"admin-pass-input",className:"field-label",children:"Admin Password"}),p.jsx("input",{id:"admin-pass-input",type:"password",className:"input",value:l,onChange:te=>f(te.target.value),placeholder:"Enter admin password",required:!0,autoFocus:!0})]}),p.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:10},children:[p.jsx("button",{type:"button",className:"btn btn-secondary",onClick:s,children:"Cancel"}),p.jsx("button",{type:"submit",className:"btn btn-purple",disabled:q,children:q?"Checking...":"Unlock Vault"})]})]})]})})}let Rl=null;function pE(){if(typeof window>"u")return null;const o=window.AudioContext||window.webkitAudioContext;return o?(Rl||(Rl=new o),Rl.state==="suspended"&&Rl.resume().catch(()=>{}),Rl):null}function Ua(o,t,i="triangle",s=.08,l=0){const f=pE();if(!f)return;const d=f.createOscillator(),h=f.createGain();d.type=i,d.frequency.setValueAtTime(o,f.currentTime+l),h.gain.setValueAtTime(s,f.currentTime+l),h.gain.exponentialRampToValueAtTime(.001,f.currentTime+l+t),d.connect(h),h.connect(f.destination),d.start(f.currentTime+l),d.stop(f.currentTime+l+t)}function yi(o,t){if(o)try{t==="tap"?Ua(520,.07,"sine",.06):t==="correct"?(Ua(587.33,.1,"triangle",.09,0),Ua(880,.14,"triangle",.09,.08)):t==="miss"?(Ua(320,.11,"sawtooth",.05,0),Ua(240,.14,"sawtooth",.05,.09)):t==="finish"&&(Ua(523.25,.12,"triangle",.08,0),Ua(659.25,.12,"triangle",.08,.1),Ua(783.99,.14,"triangle",.08,.2),Ua(1046.5,.24,"triangle",.09,.3))}catch{}}const sr=[{id:"bike",name:"Bike",emoji:"🏍️",tagline:"Fast & nimble • Quick turns",maxSpeed:64,accel:58,turnSpeed:2.9,primaryColor:959977,accentColor:988970},{id:"auto",name:"Auto",emoji:"🛺",tagline:"Classic 3-wheeler • Agile drift",maxSpeed:54,accel:48,turnSpeed:2.65,primaryColor:16436245,accentColor:1483594},{id:"buggy",name:"E-Buggy",emoji:"⚡",tagline:"Electric campus EV • Smooth torque",maxSpeed:50,accel:52,turnSpeed:2.55,primaryColor:16317180,accentColor:1357990},{id:"bus",name:"College Yellow Big Bus",emoji:"🚌",tagline:"Heavy highway boss • Unstoppable",maxSpeed:46,accel:34,turnSpeed:1.95,primaryColor:16498468,accentColor:1976635}],eS=[{x:0,z:-220,w:880,d:18,name:"College Main Ln"},{x:10,z:-80,w:830,d:14},{x:10,z:62,w:830,d:14},{x:-30,z:235,w:740,d:14},{x:-425,z:30,w:16,d:560,name:"Mathiyasena Rd"},{x:-270,z:24,w:14,d:525},{x:-78,z:24,w:14,d:525},{x:118,z:24,w:14,d:525},{x:318,z:24,w:14,d:525}],ku=[{id:"aids",num:"36",name:"AI&DS Block",shortName:"#36 AI&DS",x:-135,z:-345,w:46,d:26,h:14,color:14739455,roofColor:5195493},{id:"acic",num:"★",name:"ACIC Mepco Innovative Foundation",shortName:"ACIC Foundation",x:16,z:-348,w:54,d:30,h:13,color:15857145,roofColor:959977},{id:"convention",num:"18",name:"Mepco Convention Centre",shortName:"#18 Convention Centre",x:-355,z:-290,w:86,d:54,h:20,color:16317180,roofColor:2450411},{id:"library",num:"3",name:"Library Block",shortName:"#3 Library",x:-218,z:-282,w:52,d:38,h:16,color:16708551,roofColor:889992},{id:"cse",num:"6",name:"Computer Engg. Block",shortName:"#6 CSE Block",x:-45,z:-290,w:84,d:64,h:18,color:14870768,roofColor:6514417,shape:"courtyard"},{id:"mech",num:"7",name:"Mechanical Engg. Block",shortName:"#7 Mech Block",x:112,z:-282,w:72,d:46,h:15,color:15857145,roofColor:16347926},{id:"guesthouse",num:"33",name:"Guest House",shortName:"#33 Guest House",x:264,z:-272,w:42,d:24,h:10,color:16776171,roofColor:8702998},{id:"narmada",num:"22",name:"Narmada Hostel",shortName:"#22 Narmada Hostel",x:405,z:-285,w:84,d:84,h:16,color:16708338,roofColor:15485081,shape:"star"},{id:"admin",num:"1",name:"Ayya Nadar Janaki Ammal Administrative Block",shortName:"#1 Admin Block",x:-350,z:-148,w:102,d:36,h:20,color:16777215,roofColor:15680580},{id:"civil",num:"2",name:"Civil Engineering Block",shortName:"#2 Civil Block",x:-214,z:-150,w:48,d:44,h:15,color:15857145,roofColor:959977,shape:"courtyard"},{id:"eee",num:"4",name:"EEE Block",shortName:"#4 EEE Block",x:-144,z:-150,w:48,d:38,h:15,color:16710083,roofColor:15381256,shape:"courtyard"},{id:"tmb",num:"17",name:"TMB Bank with ATM",shortName:"#17 TMB ATM",x:-102,z:-178,w:18,d:16,h:8,color:16777215,roofColor:1483594},{id:"ece",num:"5",name:"ECE Block",shortName:"#5 ECE Block",x:20,z:-150,w:84,d:34,h:16,color:15793658,roofColor:1357990},{id:"safety",num:"8",name:"Safety Engineering Block",shortName:"#8 Safety Block",x:162,z:-150,w:34,d:30,h:13,color:16317180,roofColor:16096779},{id:"brahmaputra",num:"24",name:"Brahmaputra Hostel",shortName:"#24 Brahmaputra",x:256,z:-150,w:74,d:42,h:16,color:15726335,roofColor:3900150},{id:"kavery",num:"23",name:"Kavery Hostel",shortName:"#23 Kavery Hostel",x:396,z:-150,w:72,d:42,h:16,color:16643327,roofColor:11032055,shape:"h"},{id:"sh",num:"13",name:"Science & Humanities Block",shortName:"#13 S&H Block",x:-210,z:-12,w:64,d:48,h:16,color:16317180,roofColor:1096065,shape:"courtyard"},{id:"canteen",num:"14",name:"Students' Amenities Centre - I (Canteen)",shortName:"#14 Canteen (Amenities I)",x:-124,z:-42,w:36,d:28,h:11,color:16772565,roofColor:16347926},{id:"principal",num:"30",name:"Principal's Quarters",shortName:"#30 Principal Qtrs",x:-136,z:24,w:30,d:22,h:9,color:16776171,roofColor:13273604},{id:"workshop",num:"9",name:"Central Workshop & Dispensary",shortName:"#9 Workshop & Dispensary",x:-14,z:-16,w:56,d:44,h:14,color:16777215,roofColor:16007006},{id:"krishna",num:"20",name:"Krishna Hostel",shortName:"#20 Krishna Hostel",x:218,z:-10,w:72,d:52,h:16,color:15793652,roofColor:2278750,shape:"y"},{id:"godavari",num:"21",name:"Godavari Hostel",shortName:"#21 Godavari Hostel",x:396,z:-10,w:72,d:52,h:16,color:15531775,roofColor:440020,shape:"h"},{id:"staffb",num:"32",name:"Staff Quarters - B-S Blocks",shortName:"#32 Staff Qtrs B-S",x:-460,z:76,w:36,d:148,h:10,color:16317180,roofColor:6583435},{id:"yamuna",num:"25",name:"Yamuna Hostel",shortName:"#25 Yamuna Hostel",x:-350,z:128,w:72,d:38,h:15,color:16642808,roofColor:15485081},{id:"ganga",num:"26",name:"Ganga Hostel",shortName:"#26 Ganga Hostel",x:-212,z:128,w:54,d:38,h:15,color:16118783,roofColor:9133302},{id:"stadium",num:"15",name:"Indoor Stadium & Gymnasium",shortName:"#15 Indoor Stadium",x:26,z:92,w:54,d:26,h:12,color:15857145,roofColor:959977},{id:"yoga",num:"19",name:"Yoga & Rifle Shooting Range",shortName:"#19 Yoga & Range",x:86,z:88,w:26,d:22,h:9,color:16710083,roofColor:8702998},{id:"pavilion",num:"16",name:"Sports Pavilion & Gallery",shortName:"#16 Sports Pavilion",x:-46,z:174,w:22,d:48,h:10,color:16317180,roofColor:16347926},{id:"waterplant",num:"34",name:"Mineral Water Plant",shortName:"#34 Water Plant",x:86,z:126,w:20,d:18,h:8,color:14742270,roofColor:165063},{id:"arch",num:"11",name:"Architecture Block",shortName:"#11 Architecture",x:216,z:144,w:68,d:56,h:16,color:16776171,roofColor:14251782,shape:"courtyard"},{id:"biotech",num:"10",name:"Biotechnology Block",shortName:"#10 Biotech Block",x:392,z:142,w:60,d:44,h:15,color:15531509,roofColor:366185},{id:"staffa",num:"31",name:"Staff Quarters - A Block",shortName:"#31 Staff Qtrs A",x:-234,z:196,w:26,d:20,h:9,color:16317180,roofColor:6583435},{id:"sindhu",num:"27",name:"Sindhu Hostel",shortName:"#27 Sindhu Hostel",x:-350,z:288,w:74,d:44,h:16,color:16317180,roofColor:6514417},{id:"mahanathi",num:"28",name:"Mahanathi Hostel",shortName:"#28 Mahanathi",x:-212,z:288,w:72,d:44,h:16,color:15793658,roofColor:1357990},{id:"thamirabharani",num:"29",name:"Thamirabharani Hostel",shortName:"#29 Thamirabharani",x:-160,z:348,w:78,d:44,h:16,color:16708338,roofColor:15680580},{id:"mca",num:"12",name:"Management Studies & MCA Block",shortName:"#12 MCA / Mgmt",x:222,z:298,w:76,d:68,h:17,color:16317180,roofColor:16347926,shape:"courtyard"},{id:"amenities2",num:"35",name:"Students' Amenities Centre - II",shortName:"#35 Amenities II",x:374,z:306,w:34,d:26,h:10,color:16772565,roofColor:16096779}],mE=[{id:"tk1",kind:"jigarthanda",label:"Jigarthanda Token",emoji:"🥤",points:50,boost:2.2,x:-108,z:-80},{id:"tk2",kind:"chickenpuffs",label:"Chicken Puffs Token",emoji:"🥟",points:50,boost:1.5,x:-78,z:-50},{id:"tk3",kind:"munch",label:"Munch Token",emoji:"🍫",points:50,boost:1,x:-140,z:-80},{id:"tk4",kind:"dairymilk",label:"Dairy Milk Token",emoji:"💜",points:60,boost:1.4,x:-78,z:-18},{id:"tk5",kind:"jigarthanda",label:"Jigarthanda Token",emoji:"🥤",points:50,boost:2.2,x:-162,z:-80},{id:"tk6",kind:"chickenpuffs",label:"Chicken Puffs Token",emoji:"🥟",points:50,boost:1.5,x:-78,z:-72}],Mp=[{id:"db1",label:"Staff Ahead near Admin Block",x:-305,z:-220},{id:"db2",label:"Staff Ahead near ECE Block",x:35,z:-220},{id:"db3",label:"Staff Ahead near Krishna Hostel",x:225,z:-80},{id:"db4",label:"Staff Ahead near Play Ground",x:118,z:165},{id:"db5",label:"Staff Ahead near S&H Road",x:-270,z:62},{id:"db6",label:"Staff Ahead near MCA Block",x:318,z:235}],Vu=[{id:"cat1",title:"CAT 1",subtitle:"Found near Library & CSE Zone",locationHint:"North Academic Wing (#3 Library / #6 CSE)",bonusPoints:100,x:-144,z:-220,question:{prompt:"CAT 1 Paper Unlocked! Quick check: What is the price of a Veg Puff at the canteen?",options:["₹12","₹20","₹30"],correctIndex:1}},{id:"cat2",title:"CAT 2",subtitle:"Found near Hostel Corridor",locationHint:"East Hostel Junction (#20 Krishna / #24 Brahmaputra)",bonusPoints:100,x:318,z:-80,question:{prompt:"CAT 2 Paper Unlocked! Quick check: Hostel social hour kicks off right after:",options:["6:00 AM","4:15 PM","10:30 PM study time"],correctIndex:2}},{id:"cat3",title:"CAT 3 (Special Test Bonus!)",subtitle:"Found in South Campus",locationHint:"South-East Zone (#11 Architecture / #12 MCA)",bonusPoints:200,x:118,z:235,question:{prompt:"SPECIAL TEST BONUS (CAT 3)! Finish the Last Wednesday Feast trio: Palkova, Beeda & ____?",options:["Jigarthanda","Noodles","Munch"],correctIndex:0}}],As=[{id:"cp1",label:"ECE & CSE Junction",x:30,z:-220},{id:"cp2",label:"Narmada & Guest House Corner",x:318,z:-220},{id:"cp3",label:"Krishna & Godavari Road",x:318,z:62},{id:"cp4",label:"Mepco Play Ground Track",x:118,z:185},{id:"cp5",label:"Amenities Centre (Canteen)",x:-78,z:-80},{id:"cp6",label:"Convention Centre Finish!",x:-385,z:-220}],_s={minX:-485,maxX:485,minZ:-375,maxZ:380},Gh={x:-310,z:-220,heading:Math.PI/2};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const hm="187",gE=0,Y_=1,vE=2,ju=1,tS=2,Il=3,rr=0,ci=1,Fa=2,bo=0,Fl=1,Z_=2,K_=3,Q_=4,_E=5,_o=100,xE=101,SE=102,yE=103,ME=104,bE=200,EE=201,TE=202,AE=203,nS=204,iS=205,CE=206,RE=207,wE=208,NE=209,DE=210,LE=211,UE=212,OE=213,PE=214,bp=0,Ep=1,Tp=2,Hl=3,Ap=4,Cp=5,Rp=6,wp=7,aS=0,zE=1,IE=2,Ga=0,sS=1,rS=2,oS=3,lS=4,cS=5,uS=6,fS=7,dS=300,Ao=301,Gl=302,kh=303,Vh=304,Np=1e3,Ha=1001,Dp=1002,Xn=1003,BE=1004,mu=1005,li=1006,jh=1007,Cs=1008,Mi=1009,hS=1010,pS=1011,kl=1012,pm=1013,ga=1014,ha=1015,va=1016,mm=1017,gm=1018,Co=1020,mS=35902,gS=35899,vS=1021,_S=1022,pa=1023,Ns=1026,Rs=1027,xS=1028,vm=1029,or=1030,_m=1031,xm=1033,Xu=33776,Wu=33777,qu=33778,Yu=33779,Lp=35840,Up=35841,Op=35842,Pp=35843,zp=36196,Ip=37492,Bp=37496,Fp=37488,Hp=37489,Qu=37490,Gp=37491,kp=37808,Vp=37809,jp=37810,Xp=37811,Wp=37812,qp=37813,Yp=37814,Zp=37815,Kp=37816,Qp=37817,Jp=37818,$p=37819,em=37820,tm=37821,nm=36492,im=36494,am=36495,sm=36283,rm=36284,Ju=36285,om=36286,FE=3200,lm=0,HE=1,Ts="",Pi="srgb",$u="srgb-linear",ef="linear",$t="srgb",Xh=7680,GE=519,kE=512,VE=513,jE=514,SS=515,XE=516,WE=517,yS=518,MS=519,bS=35044,J_="300 es",Ki=2e3,Vl=2001;function qE(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function tf(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function YE(){const o=tf("canvas");return o.style.display="block",o}const $_={};function nf(...o){const t="THREE."+o.shift();console.log(t,...o)}function ES(o){const t=o[0];if(typeof t=="string"&&t.startsWith("TSL:")){const i=o[1];i&&i.isStackTrace?o[0]+=" "+i.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function vt(...o){o=ES(o);const t="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...o)}}function kt(...o){o=ES(o);const t="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...o)}}function Zu(...o){const t=o.join(" ");t in $_||($_[t]=!0,vt(...o))}function ZE(o,t,i){return new Promise(function(s,l){function f(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:s()}}setTimeout(f,i)})}const KE={[bp]:bp,[Tp]:Rp,[Ap]:Ap,[Hl]:Cp,[Ep]:Ep,[Rp]:Tp,[wp]:wp,[Cp]:Hl};class cr{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(i)===-1&&s[t].push(i)}hasEventListener(t,i){const s=this._listeners;return s===void 0?!1:s[t]!==void 0&&s[t].indexOf(i)!==-1}removeEventListener(t,i){const s=this._listeners;if(s===void 0)return;const l=s[t];if(l!==void 0){const f=l.indexOf(i);f!==-1&&l.splice(f,1)}}dispatchEvent(t){const i=this._listeners;if(i===void 0)return;const s=i[t.type];if(s!==void 0){t.target=this;const l=s.slice(0);for(let f=0,d=l.length;f<d;f++)l[f].call(this,t);t.target=null}}}const qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wh=Math.PI/180,cm=180/Math.PI;function ur(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(qn[o&255]+qn[o>>8&255]+qn[o>>16&255]+qn[o>>24&255]+"-"+qn[t&255]+qn[t>>8&255]+"-"+qn[t>>16&15|64]+qn[t>>24&255]+"-"+qn[i&63|128]+qn[i>>8&255]+"-"+qn[i>>16&255]+qn[i>>24&255]+qn[s&255]+qn[s>>8&255]+qn[s>>16&255]+qn[s>>24&255]).toLowerCase()}function Ft(o,t,i){return Math.max(t,Math.min(i,o))}function QE(o,t){return(o%t+t)%t}function qh(o,t,i){return(1-i)*o+i*t}function JE(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function of(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function TS(o,t){if(t.constructor===Float32Array)return o;const i=of(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/i,-1)}function AS(o,t){if(t.constructor===Float32Array)return o;const i=of(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*i)}const Rm=class Rm{constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,s=this.y,l=t.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Ft(this.x,t.x,i.x),this.y=Ft(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=Ft(this.x,t,i),this.y=Ft(this.y,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ft(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Ft(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y;return i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const s=Math.cos(i),l=Math.sin(i),f=this.x-t.x,d=this.y-t.y;return this.x=f*s-d*l+t.x,this.y=f*l+d*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Rm.prototype.isVector2=!0;let xt=Rm;class No{constructor(t=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=s,this._w=l}static slerpFlat(t,i,s,l,f,d,h){let m=s[l+0],g=s[l+1],S=s[l+2],_=s[l+3],v=f[d+0],E=f[d+1],T=f[d+2],L=f[d+3];if(_!==L||m!==v||g!==E||S!==T){let M=m*v+g*E+S*T+_*L;M<0&&(v=-v,E=-E,T=-T,L=-L,M=-M);let y=1-h;if(M<.9995){const A=Math.acos(M),z=Math.sin(A);y=Math.sin(y*A)/z,h=Math.sin(h*A)/z,m=m*y+v*h,g=g*y+E*h,S=S*y+T*h,_=_*y+L*h}else{m=m*y+v*h,g=g*y+E*h,S=S*y+T*h,_=_*y+L*h;const A=1/Math.sqrt(m*m+g*g+S*S+_*_);m*=A,g*=A,S*=A,_*=A}}t[i]=m,t[i+1]=g,t[i+2]=S,t[i+3]=_}static multiplyQuaternionsFlat(t,i,s,l,f,d){const h=s[l],m=s[l+1],g=s[l+2],S=s[l+3],_=f[d],v=f[d+1],E=f[d+2],T=f[d+3];return t[i]=h*T+S*_+m*E-g*v,t[i+1]=m*T+S*v+g*_-h*E,t[i+2]=g*T+S*E+h*v-m*_,t[i+3]=S*T-h*_-m*v-g*E,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,s,l){return this._x=t,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const s=t._x,l=t._y,f=t._z,d=t._order,h=Math.cos,m=Math.sin,g=h(s/2),S=h(l/2),_=h(f/2),v=m(s/2),E=m(l/2),T=m(f/2);switch(d){case"XYZ":this._x=v*S*_+g*E*T,this._y=g*E*_-v*S*T,this._z=g*S*T+v*E*_,this._w=g*S*_-v*E*T;break;case"YXZ":this._x=v*S*_+g*E*T,this._y=g*E*_-v*S*T,this._z=g*S*T-v*E*_,this._w=g*S*_+v*E*T;break;case"ZXY":this._x=v*S*_-g*E*T,this._y=g*E*_+v*S*T,this._z=g*S*T+v*E*_,this._w=g*S*_-v*E*T;break;case"ZYX":this._x=v*S*_-g*E*T,this._y=g*E*_+v*S*T,this._z=g*S*T-v*E*_,this._w=g*S*_+v*E*T;break;case"YZX":this._x=v*S*_+g*E*T,this._y=g*E*_+v*S*T,this._z=g*S*T-v*E*_,this._w=g*S*_-v*E*T;break;case"XZY":this._x=v*S*_-g*E*T,this._y=g*E*_-v*S*T,this._z=g*S*T+v*E*_,this._w=g*S*_+v*E*T;break;default:vt("Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const s=i/2,l=Math.sin(s);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,s=i[0],l=i[4],f=i[8],d=i[1],h=i[5],m=i[9],g=i[2],S=i[6],_=i[10],v=s+h+_;if(v>0){const E=.5/Math.sqrt(v+1);this._w=.25/E,this._x=(S-m)*E,this._y=(f-g)*E,this._z=(d-l)*E}else if(s>h&&s>_){const E=2*Math.sqrt(1+s-h-_);this._w=(S-m)/E,this._x=.25*E,this._y=(l+d)/E,this._z=(f+g)/E}else if(h>_){const E=2*Math.sqrt(1+h-s-_);this._w=(f-g)/E,this._x=(l+d)/E,this._y=.25*E,this._z=(m+S)/E}else{const E=2*Math.sqrt(1+_-s-h);this._w=(d-l)/E,this._x=(f+g)/E,this._y=(m+S)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let s=t.dot(i)+1;return s<1e-8?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ft(this.dot(t),-1,1)))}rotateTowards(t,i){const s=this.angleTo(t);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const s=t._x,l=t._y,f=t._z,d=t._w,h=i._x,m=i._y,g=i._z,S=i._w;return this._x=s*S+d*h+l*g-f*m,this._y=l*S+d*m+f*h-s*g,this._z=f*S+d*g+s*m-l*h,this._w=d*S-s*h-l*m-f*g,this._onChangeCallback(),this}slerp(t,i){let s=t._x,l=t._y,f=t._z,d=t._w,h=this.dot(t);h<0&&(s=-s,l=-l,f=-f,d=-d,h=-h);let m=1-i;if(h<.9995){const g=Math.acos(h),S=Math.sin(g);m=Math.sin(m*g)/S,i=Math.sin(i*g)/S,this._x=this._x*m+s*i,this._y=this._y*m+l*i,this._z=this._z*m+f*i,this._w=this._w*m+d*i,this._onChangeCallback()}else this._x=this._x*m+s*i,this._y=this._y*m+l*i,this._z=this._z*m+f*i,this._w=this._w*m+d*i,this.normalize();return this}slerpQuaternions(t,i,s){return this.copy(t).slerp(i,s)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(l*Math.sin(t),l*Math.cos(t),f*Math.sin(i),f*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const wm=class wm{constructor(t=0,i=0,s=0){this.x=t,this.y=i,this.z=s}set(t,i,s){return s===void 0&&(s=this.z),this.x=t,this.y=i,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(ex.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(ex.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,s=this.y,l=this.z,f=t.elements;return this.x=f[0]*i+f[3]*s+f[6]*l,this.y=f[1]*i+f[4]*s+f[7]*l,this.z=f[2]*i+f[5]*s+f[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,f=t.elements,d=1/(f[3]*i+f[7]*s+f[11]*l+f[15]);return this.x=(f[0]*i+f[4]*s+f[8]*l+f[12])*d,this.y=(f[1]*i+f[5]*s+f[9]*l+f[13])*d,this.z=(f[2]*i+f[6]*s+f[10]*l+f[14])*d,this}applyQuaternion(t){const i=this.x,s=this.y,l=this.z,f=t.x,d=t.y,h=t.z,m=t.w,g=2*(d*l-h*s),S=2*(h*i-f*l),_=2*(f*s-d*i);return this.x=i+m*g+d*_-h*S,this.y=s+m*S+h*g-f*_,this.z=l+m*_+f*S-d*g,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,s=this.y,l=this.z,f=t.elements;return this.x=f[0]*i+f[4]*s+f[8]*l,this.y=f[1]*i+f[5]*s+f[9]*l,this.z=f[2]*i+f[6]*s+f[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Ft(this.x,t.x,i.x),this.y=Ft(this.y,t.y,i.y),this.z=Ft(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=Ft(this.x,t,i),this.y=Ft(this.y,t,i),this.z=Ft(this.z,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ft(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const s=t.x,l=t.y,f=t.z,d=i.x,h=i.y,m=i.z;return this.x=l*m-f*h,this.y=f*d-s*m,this.z=s*h-l*d,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const s=t.dot(this)/i;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return Yh.copy(this).projectOnVector(t),this.sub(Yh)}reflect(t){return this.sub(Yh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Ft(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y,l=this.z-t.z;return i*i+s*s+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,s){const l=Math.sin(i)*t;return this.x=l*Math.sin(s),this.y=Math.cos(i)*t,this.z=l*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,s){return this.x=t*Math.sin(i),this.y=s,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(t),this.y=i,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};wm.prototype.isVector3=!0;let ue=wm;const Yh=new ue,ex=new No,Nm=class Nm{constructor(t,i,s,l,f,d,h,m,g){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,s,l,f,d,h,m,g)}set(t,i,s,l,f,d,h,m,g){const S=this.elements;return S[0]=t,S[1]=l,S[2]=h,S[3]=i,S[4]=f,S[5]=m,S[6]=s,S[7]=d,S[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(t,i,s){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,f=this.elements,d=s[0],h=s[3],m=s[6],g=s[1],S=s[4],_=s[7],v=s[2],E=s[5],T=s[8],L=l[0],M=l[3],y=l[6],A=l[1],z=l[4],D=l[7],I=l[2],O=l[5],b=l[8];return f[0]=d*L+h*A+m*I,f[3]=d*M+h*z+m*O,f[6]=d*y+h*D+m*b,f[1]=g*L+S*A+_*I,f[4]=g*M+S*z+_*O,f[7]=g*y+S*D+_*b,f[2]=v*L+E*A+T*I,f[5]=v*M+E*z+T*O,f[8]=v*y+E*D+T*b,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[1],l=t[2],f=t[3],d=t[4],h=t[5],m=t[6],g=t[7],S=t[8];return i*d*S-i*h*g-s*f*S+s*h*m+l*f*g-l*d*m}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],f=t[3],d=t[4],h=t[5],m=t[6],g=t[7],S=t[8],_=S*d-h*g,v=h*m-S*f,E=g*f-d*m,T=i*_+s*v+l*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const L=1/T;return t[0]=_*L,t[1]=(l*g-S*s)*L,t[2]=(h*s-l*d)*L,t[3]=v*L,t[4]=(S*i-l*m)*L,t[5]=(l*f-h*i)*L,t[6]=E*L,t[7]=(s*m-g*i)*L,t[8]=(d*i-s*f)*L,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,s,l,f,d,h){const m=Math.cos(f),g=Math.sin(f);return this.set(s*m,s*g,-s*(m*d+g*h)+d+t,-l*g,l*m,-l*(-g*d+m*h)+h+i,0,0,1),this}scale(t,i){return Zu("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zh.makeScale(t,i)),this}rotate(t){return Zu("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zh.makeRotation(-t)),this}translate(t,i){return Zu("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zh.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<9;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Nm.prototype.isMatrix3=!0;let _t=Nm;const Zh=new _t,tx=new _t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nx=new _t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $E(){const o={enabled:!0,workingColorSpace:$u,spaces:{},convert:function(l,f,d){return this.enabled===!1||f===d||!f||!d||(this.spaces[f].transfer===$t&&(l.r=ka(l.r),l.g=ka(l.g),l.b=ka(l.b)),this.spaces[f].primaries!==this.spaces[d].primaries&&(l.applyMatrix3(this.spaces[f].toXYZ),l.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===$t&&(l.r=Eo(l.r),l.g=Eo(l.g),l.b=Eo(l.b))),l},workingToColorSpace:function(l,f){return this.convert(l,this.workingColorSpace,f)},colorSpaceToWorking:function(l,f){return this.convert(l,f,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===Ts?ef:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,f=this.workingColorSpace){return l.fromArray(this.spaces[f].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,f,d){return l.copy(this.spaces[d].fromXYZ).multiply(this.spaces[f].toXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[$u]:{primaries:t,whitePoint:s,transfer:ef,toXYZ:tx,fromXYZ:nx,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Pi},outputColorSpaceConfig:{drawingBufferColorSpace:Pi}},[Pi]:{primaries:t,whitePoint:s,transfer:$t,toXYZ:tx,fromXYZ:nx,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Pi}}}),o}const Bt=$E();function ka(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Eo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let to;class eT{static getDataURL(t,i="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let s;if(t instanceof HTMLCanvasElement)s=t;else{to===void 0&&(to=tf("canvas")),to.width=t.width,to.height=t.height;const l=to.getContext("2d");t instanceof ImageData?l.putImageData(t,0,0):l.drawImage(t,0,0,t.width,t.height),s=to}return s.toDataURL(i)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=tf("canvas");i.width=t.width,i.height=t.height;const s=i.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const l=s.getImageData(0,0,t.width,t.height),f=l.data;for(let d=0;d<f.length;d++)f[d]=ka(f[d]/255)*255;return s.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(ka(i[s]/255)*255):i[s]=ka(i[s]);return{data:i,width:t.width,height:t.height}}else return vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let tT=0;class Sm{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tT++}),this.uuid=ur(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?t.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?t.set(i.displayWidth,i.displayHeight,0):i!==null?t.set(i.width||0,i.height||0,i.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let f;if(Array.isArray(l)){f=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?f.push(Kh(l[d].image)):f.push(Kh(l[d]))}else f=Kh(l);s.url=f}return i||(t.images[this.uuid]=s),s}}function Kh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?eT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(vt("Texture: Unable to serialize Texture."),{})}let nT=0;const Qh=new ue;class Zn extends cr{constructor(t=Zn.DEFAULT_IMAGE,i=Zn.DEFAULT_MAPPING,s=Ha,l=Ha,f=li,d=Cs,h=pa,m=Mi,g=Zn.DEFAULT_ANISOTROPY,S=Ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nT++}),this.uuid=ur(),this.name="",this.source=new Sm(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=f,this.minFilter=d,this.anisotropy=g,this.format=h,this.internalFormat=null,this.type=m,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=S,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qh).x}get height(){return this.source.getSize(Qh).y}get depth(){return this.source.getSize(Qh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const i in t){const s=t[i];if(s===void 0){vt(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){vt(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==dS)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Np:t.x=t.x-Math.floor(t.x);break;case Ha:t.x=t.x<0?0:1;break;case Dp:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Np:t.y=t.y-Math.floor(t.y);break;case Ha:t.y=t.y<0?0:1;break;case Dp:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Zn.DEFAULT_IMAGE=null;Zn.DEFAULT_MAPPING=dS;Zn.DEFAULT_ANISOTROPY=1;const Dm=class Dm{constructor(t=0,i=0,s=0,l=1){this.x=t,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,s,l){return this.x=t,this.y=i,this.z=s,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,f=this.w,d=t.elements;return this.x=d[0]*i+d[4]*s+d[8]*l+d[12]*f,this.y=d[1]*i+d[5]*s+d[9]*l+d[13]*f,this.z=d[2]*i+d[6]*s+d[10]*l+d[14]*f,this.w=d[3]*i+d[7]*s+d[11]*l+d[15]*f,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,s,l,f;const m=t.elements,g=m[0],S=m[4],_=m[8],v=m[1],E=m[5],T=m[9],L=m[2],M=m[6],y=m[10];if(Math.abs(S-v)<.01&&Math.abs(_-L)<.01&&Math.abs(T-M)<.01){if(Math.abs(S+v)<.1&&Math.abs(_+L)<.1&&Math.abs(T+M)<.1&&Math.abs(g+E+y-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const z=(g+1)/2,D=(E+1)/2,I=(y+1)/2,O=(S+v)/4,b=(_+L)/4,w=(T+M)/4;return z>D&&z>I?z<.01?(s=0,l=.707106781,f=.707106781):(s=Math.sqrt(z),l=O/s,f=b/s):D>I?D<.01?(s=.707106781,l=0,f=.707106781):(l=Math.sqrt(D),s=O/l,f=w/l):I<.01?(s=.707106781,l=.707106781,f=0):(f=Math.sqrt(I),s=b/f,l=w/f),this.set(s,l,f,i),this}let A=Math.sqrt((M-T)*(M-T)+(_-L)*(_-L)+(v-S)*(v-S));return Math.abs(A)<.001&&(A=1),this.x=(M-T)/A,this.y=(_-L)/A,this.z=(v-S)/A,this.w=Math.acos((g+E+y-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Ft(this.x,t.x,i.x),this.y=Ft(this.y,t.y,i.y),this.z=Ft(this.z,t.z,i.z),this.w=Ft(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=Ft(this.x,t,i),this.y=Ft(this.y,t,i),this.z=Ft(this.z,t,i),this.w=Ft(this.w,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ft(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this.w=t.w+(i.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Dm.prototype.isVector4=!0;let pn=Dm;class iT extends cr{constructor(t=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:li,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=s.depth,this.scissor=new pn(0,0,t,i),this.scissorTest=!1,this.viewport=new pn(0,0,t,i),this.textures=[];const l=s.count;for(let f=0;f<l;f++)this.textures[f]=new Zn({width:t,height:i,depth:s.depth}),this.textures[f].isRenderTargetTexture=!0,this.textures[f].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(t={}){const i={minFilter:li,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(i.mapping=t.mapping),t.wrapS!==void 0&&(i.wrapS=t.wrapS),t.wrapT!==void 0&&(i.wrapT=t.wrapT),t.wrapR!==void 0&&(i.wrapR=t.wrapR),t.magFilter!==void 0&&(i.magFilter=t.magFilter),t.minFilter!==void 0&&(i.minFilter=t.minFilter),t.format!==void 0&&(i.format=t.format),t.type!==void 0&&(i.type=t.type),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(i.colorSpace=t.colorSpace),t.flipY!==void 0&&(i.flipY=t.flipY),t.generateMipmaps!==void 0&&(i.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(i.internalFormat=t.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,i,s=1){if(this.width!==t||this.height!==i||this.depth!==s){this.width=t,this.height=i,this.depth=s;for(let l=0,f=this.textures.length;l<f;l++)this.textures[l].image.width=t,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++){this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},t.textures[i].image);this.textures[i].source=new Sm(l)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const i=t.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ma extends iT{constructor(t=1,i=1,s={}){super(t,i,s),this.isWebGLRenderTarget=!0}}class CS extends Zn{constructor(t=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=Ha,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class aT extends Zn{constructor(t=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=Ha,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const rf=class rf{constructor(t,i,s,l,f,d,h,m,g,S,_,v,E,T,L,M){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,s,l,f,d,h,m,g,S,_,v,E,T,L,M)}set(t,i,s,l,f,d,h,m,g,S,_,v,E,T,L,M){const y=this.elements;return y[0]=t,y[4]=i,y[8]=s,y[12]=l,y[1]=f,y[5]=d,y[9]=h,y[13]=m,y[2]=g,y[6]=S,y[10]=_,y[14]=v,y[3]=E,y[7]=T,y[11]=L,y[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rf().fromArray(this.elements)}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(t){const i=this.elements,s=t.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,s){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),s.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(t,i,s){return this.set(t.x,i.x,s.x,0,t.y,i.y,s.y,0,t.z,i.z,s.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const i=this.elements,s=t.elements,l=1/no.setFromMatrixColumn(t,0).length(),f=1/no.setFromMatrixColumn(t,1).length(),d=1/no.setFromMatrixColumn(t,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*f,i[5]=s[5]*f,i[6]=s[6]*f,i[7]=0,i[8]=s[8]*d,i[9]=s[9]*d,i[10]=s[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,s=t.x,l=t.y,f=t.z,d=Math.cos(s),h=Math.sin(s),m=Math.cos(l),g=Math.sin(l),S=Math.cos(f),_=Math.sin(f);if(t.order==="XYZ"){const v=d*S,E=d*_,T=h*S,L=h*_;i[0]=m*S,i[4]=-m*_,i[8]=g,i[1]=E+T*g,i[5]=v-L*g,i[9]=-h*m,i[2]=L-v*g,i[6]=T+E*g,i[10]=d*m}else if(t.order==="YXZ"){const v=m*S,E=m*_,T=g*S,L=g*_;i[0]=v+L*h,i[4]=T*h-E,i[8]=d*g,i[1]=d*_,i[5]=d*S,i[9]=-h,i[2]=E*h-T,i[6]=L+v*h,i[10]=d*m}else if(t.order==="ZXY"){const v=m*S,E=m*_,T=g*S,L=g*_;i[0]=v-L*h,i[4]=-d*_,i[8]=T+E*h,i[1]=E+T*h,i[5]=d*S,i[9]=L-v*h,i[2]=-d*g,i[6]=h,i[10]=d*m}else if(t.order==="ZYX"){const v=d*S,E=d*_,T=h*S,L=h*_;i[0]=m*S,i[4]=T*g-E,i[8]=v*g+L,i[1]=m*_,i[5]=L*g+v,i[9]=E*g-T,i[2]=-g,i[6]=h*m,i[10]=d*m}else if(t.order==="YZX"){const v=d*m,E=d*g,T=h*m,L=h*g;i[0]=m*S,i[4]=L-v*_,i[8]=T*_+E,i[1]=_,i[5]=d*S,i[9]=-h*S,i[2]=-g*S,i[6]=E*_+T,i[10]=v-L*_}else if(t.order==="XZY"){const v=d*m,E=d*g,T=h*m,L=h*g;i[0]=m*S,i[4]=-_,i[8]=g*S,i[1]=v*_+L,i[5]=d*S,i[9]=E*_-T,i[2]=T*_-E,i[6]=h*S,i[10]=L*_+v}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sT,t,rT)}lookAt(t,i,s){const l=this.elements;return xi.subVectors(t,i),xi.lengthSq()===0&&(xi.z=1),xi.normalize(),xs.crossVectors(s,xi),xs.lengthSq()===0&&(Math.abs(s.z)===1?xi.x+=1e-4:xi.z+=1e-4,xi.normalize(),xs.crossVectors(s,xi)),xs.normalize(),gu.crossVectors(xi,xs),l[0]=xs.x,l[4]=gu.x,l[8]=xi.x,l[1]=xs.y,l[5]=gu.y,l[9]=xi.y,l[2]=xs.z,l[6]=gu.z,l[10]=xi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,f=this.elements,d=s[0],h=s[4],m=s[8],g=s[12],S=s[1],_=s[5],v=s[9],E=s[13],T=s[2],L=s[6],M=s[10],y=s[14],A=s[3],z=s[7],D=s[11],I=s[15],O=l[0],b=l[4],w=l[8],H=l[12],F=l[1],X=l[5],k=l[9],oe=l[13],V=l[2],ee=l[6],q=l[10],W=l[14],se=l[3],K=l[7],re=l[11],_e=l[15];return f[0]=d*O+h*F+m*V+g*se,f[4]=d*b+h*X+m*ee+g*K,f[8]=d*w+h*k+m*q+g*re,f[12]=d*H+h*oe+m*W+g*_e,f[1]=S*O+_*F+v*V+E*se,f[5]=S*b+_*X+v*ee+E*K,f[9]=S*w+_*k+v*q+E*re,f[13]=S*H+_*oe+v*W+E*_e,f[2]=T*O+L*F+M*V+y*se,f[6]=T*b+L*X+M*ee+y*K,f[10]=T*w+L*k+M*q+y*re,f[14]=T*H+L*oe+M*W+y*_e,f[3]=A*O+z*F+D*V+I*se,f[7]=A*b+z*X+D*ee+I*K,f[11]=A*w+z*k+D*q+I*re,f[15]=A*H+z*oe+D*W+I*_e,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[4],l=t[8],f=t[12],d=t[1],h=t[5],m=t[9],g=t[13],S=t[2],_=t[6],v=t[10],E=t[14],T=t[3],L=t[7],M=t[11],y=t[15],A=m*E-g*v,z=h*E-g*_,D=h*v-m*_,I=d*E-g*S,O=d*v-m*S,b=d*_-h*S;return i*(L*A-M*z+y*D)-s*(T*A-M*I+y*O)+l*(T*z-L*I+y*b)-f*(T*D-L*O+M*b)}determinantAffine(){const t=this.elements,i=t[0],s=t[4],l=t[8],f=t[1],d=t[5],h=t[9],m=t[2],g=t[6],S=t[10];return i*(d*S-h*g)-s*(f*S-h*m)+l*(f*g-d*m)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,s){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=s),this}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],f=t[3],d=t[4],h=t[5],m=t[6],g=t[7],S=t[8],_=t[9],v=t[10],E=t[11],T=t[12],L=t[13],M=t[14],y=t[15],A=i*h-s*d,z=i*m-l*d,D=i*g-f*d,I=s*m-l*h,O=s*g-f*h,b=l*g-f*m,w=S*L-_*T,H=S*M-v*T,F=S*y-E*T,X=_*M-v*L,k=_*y-E*L,oe=v*y-E*M,V=A*oe-z*k+D*X+I*F-O*H+b*w;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const ee=1/V;return t[0]=(h*oe-m*k+g*X)*ee,t[1]=(l*k-s*oe-f*X)*ee,t[2]=(L*b-M*O+y*I)*ee,t[3]=(v*O-_*b-E*I)*ee,t[4]=(m*F-d*oe-g*H)*ee,t[5]=(i*oe-l*F+f*H)*ee,t[6]=(M*D-T*b-y*z)*ee,t[7]=(S*b-v*D+E*z)*ee,t[8]=(d*k-h*F+g*w)*ee,t[9]=(s*F-i*k-f*w)*ee,t[10]=(T*O-L*D+y*A)*ee,t[11]=(_*D-S*O-E*A)*ee,t[12]=(h*H-d*X-m*w)*ee,t[13]=(i*X-s*H+l*w)*ee,t[14]=(L*z-T*I-M*A)*ee,t[15]=(S*I-_*z+v*A)*ee,this}scale(t){const i=this.elements,s=t.x,l=t.y,f=t.z;return i[0]*=s,i[4]*=l,i[8]*=f,i[1]*=s,i[5]*=l,i[9]*=f,i[2]*=s,i[6]*=l,i[10]*=f,i[3]*=s,i[7]*=l,i[11]*=f,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(t,i,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const s=Math.cos(i),l=Math.sin(i),f=1-s,d=t.x,h=t.y,m=t.z,g=f*d,S=f*h;return this.set(g*d+s,g*h-l*m,g*m+l*h,0,g*h+l*m,S*h+s,S*m-l*d,0,g*m-l*h,S*m+l*d,f*m*m+s,0,0,0,0,1),this}makeScale(t,i,s){return this.set(t,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,i,s,l,f,d){return this.set(1,s,f,0,t,1,d,0,i,l,1,0,0,0,0,1),this}compose(t,i,s){const l=this.elements,f=i._x,d=i._y,h=i._z,m=i._w,g=f+f,S=d+d,_=h+h,v=f*g,E=f*S,T=f*_,L=d*S,M=d*_,y=h*_,A=m*g,z=m*S,D=m*_,I=s.x,O=s.y,b=s.z;return l[0]=(1-(L+y))*I,l[1]=(E+D)*I,l[2]=(T-z)*I,l[3]=0,l[4]=(E-D)*O,l[5]=(1-(v+y))*O,l[6]=(M+A)*O,l[7]=0,l[8]=(T+z)*b,l[9]=(M-A)*b,l[10]=(1-(v+L))*b,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,s){const l=this.elements;t.x=l[12],t.y=l[13],t.z=l[14];const f=this.determinantAffine();if(f===0)return s.set(1,1,1),i.identity(),this;let d=no.set(l[0],l[1],l[2]).length();const h=no.set(l[4],l[5],l[6]).length(),m=no.set(l[8],l[9],l[10]).length();f<0&&(d=-d),Wi.copy(this);const g=1/d,S=1/h,_=1/m;return Wi.elements[0]*=g,Wi.elements[1]*=g,Wi.elements[2]*=g,Wi.elements[4]*=S,Wi.elements[5]*=S,Wi.elements[6]*=S,Wi.elements[8]*=_,Wi.elements[9]*=_,Wi.elements[10]*=_,i.setFromRotationMatrix(Wi),s.x=d,s.y=h,s.z=m,this}makePerspective(t,i,s,l,f,d,h=Ki,m=!1){const g=this.elements,S=2*f/(i-t),_=2*f/(s-l),v=(i+t)/(i-t),E=(s+l)/(s-l);let T,L;if(m)T=f/(d-f),L=d*f/(d-f);else if(h===Ki)T=-(d+f)/(d-f),L=-2*d*f/(d-f);else if(h===Vl)T=-d/(d-f),L=-d*f/(d-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return g[0]=S,g[4]=0,g[8]=v,g[12]=0,g[1]=0,g[5]=_,g[9]=E,g[13]=0,g[2]=0,g[6]=0,g[10]=T,g[14]=L,g[3]=0,g[7]=0,g[11]=-1,g[15]=0,this}makeOrthographic(t,i,s,l,f,d,h=Ki,m=!1){const g=this.elements,S=2/(i-t),_=2/(s-l),v=-(i+t)/(i-t),E=-(s+l)/(s-l);let T,L;if(m)T=1/(d-f),L=d/(d-f);else if(h===Ki)T=-2/(d-f),L=-(d+f)/(d-f);else if(h===Vl)T=-1/(d-f),L=-f/(d-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return g[0]=S,g[4]=0,g[8]=0,g[12]=v,g[1]=0,g[5]=_,g[9]=0,g[13]=E,g[2]=0,g[6]=0,g[10]=T,g[14]=L,g[3]=0,g[7]=0,g[11]=0,g[15]=1,this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<16;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t[i+9]=s[9],t[i+10]=s[10],t[i+11]=s[11],t[i+12]=s[12],t[i+13]=s[13],t[i+14]=s[14],t[i+15]=s[15],t}};rf.prototype.isMatrix4=!0;let cn=rf;const no=new ue,Wi=new cn,sT=new ue(0,0,0),rT=new ue(1,1,1),xs=new ue,gu=new ue,xi=new ue,ix=new cn,ax=new No;class Ds{constructor(t=0,i=0,s=0,l=Ds.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,s,l=this._order){return this._x=t,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,s=!0){const l=t.elements,f=l[0],d=l[4],h=l[8],m=l[1],g=l[5],S=l[9],_=l[2],v=l[6],E=l[10];switch(i){case"XYZ":this._y=Math.asin(Ft(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-S,E),this._z=Math.atan2(-d,f)):(this._x=Math.atan2(v,g),this._z=0);break;case"YXZ":this._x=Math.asin(-Ft(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(h,E),this._z=Math.atan2(m,g)):(this._y=Math.atan2(-_,f),this._z=0);break;case"ZXY":this._x=Math.asin(Ft(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-_,E),this._z=Math.atan2(-d,g)):(this._y=0,this._z=Math.atan2(m,f));break;case"ZYX":this._y=Math.asin(-Ft(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(v,E),this._z=Math.atan2(m,f)):(this._x=0,this._z=Math.atan2(-d,g));break;case"YZX":this._z=Math.asin(Ft(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-S,g),this._y=Math.atan2(-_,f)):(this._x=0,this._y=Math.atan2(h,E));break;case"XZY":this._z=Math.asin(-Ft(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(v,g),this._y=Math.atan2(h,f)):(this._x=Math.atan2(-S,E),this._y=0);break;default:vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,s){return ix.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ix,i,s)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return ax.setFromEuler(this),this.setFromQuaternion(ax,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ds.DEFAULT_ORDER="XYZ";class RS{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let oT=0;const sx=new ue,io=new No,Oa=new cn,vu=new ue,wl=new ue,lT=new ue,cT=new No,rx=new ue(1,0,0),ox=new ue(0,1,0),lx=new ue(0,0,1),cx={type:"added"},uT={type:"removed"},ao={type:"childadded",child:null},Jh={type:"childremoved",child:null};class zn extends cr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:oT++}),this.uuid=ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=zn.DEFAULT_UP.clone();const t=new ue,i=new Ds,s=new No,l=new ue(1,1,1);function f(){s.setFromEuler(i,!1)}function d(){i.setFromQuaternion(s,void 0,!1)}i._onChange(f),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new cn},normalMatrix:{value:new _t}}),this.matrix=new cn,this.matrixWorld=new cn,this.matrixAutoUpdate=zn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new RS,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return io.setFromAxisAngle(t,i),this.quaternion.multiply(io),this}rotateOnWorldAxis(t,i){return io.setFromAxisAngle(t,i),this.quaternion.premultiply(io),this}rotateX(t){return this.rotateOnAxis(rx,t)}rotateY(t){return this.rotateOnAxis(ox,t)}rotateZ(t){return this.rotateOnAxis(lx,t)}translateOnAxis(t,i){return sx.copy(t).applyQuaternion(this.quaternion),this.position.add(sx.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(rx,t)}translateY(t){return this.translateOnAxis(ox,t)}translateZ(t){return this.translateOnAxis(lx,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Oa.copy(this.matrixWorld).invert())}lookAt(t,i,s){t.isVector3?vu.copy(t):vu.set(t,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),wl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oa.lookAt(wl,vu,this.up):Oa.lookAt(vu,wl,this.up),this.quaternion.setFromRotationMatrix(Oa),l&&(Oa.extractRotation(l.matrixWorld),io.setFromRotationMatrix(Oa),this.quaternion.premultiply(io.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(cx),ao.child=t,this.dispatchEvent(ao),ao.child=null):kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(uT),Jh.child=t,this.dispatchEvent(Jh),Jh.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Oa.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Oa.multiply(t.parent.matrixWorld)),t.applyMatrix4(Oa),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(cx),ao.child=t,this.dispatchEvent(ao),ao.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const d=this.children[s].getObjectByProperty(t,i);if(d!==void 0)return d}}getObjectsByProperty(t,i,s=[]){this[t]===i&&s.push(this);const l=this.children;for(let f=0,d=l.length;f<d;f++)l[f].getObjectsByProperty(t,i,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wl,t,lT),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wl,cT,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const i=t.x,s=t.y,l=t.z,f=this.matrix.elements;f[12]+=i-f[0]*i-f[4]*s-f[8]*l,f[13]+=s-f[1]*i-f[5]*s-f[9]*l,f[14]+=l-f[2]*i-f[6]*s-f[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(t)}updateWorldMatrix(t,i,s=!1){const l=this.parent;if(t===!0&&l!==null&&l.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),i===!0){const f=this.children;for(let d=0,h=f.length;d<h;d++)f[d].updateWorldMatrix(!1,!0,s)}}toJSON(t){const i=t===void 0||typeof t=="string",s={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,l.name=this.name,l.castShadow=this.castShadow,l.receiveShadow=this.receiveShadow,l.visible=this.visible,l.frustumCulled=this.frustumCulled,l.renderOrder=this.renderOrder,l.static=this.static,l.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(h=>({...h})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(t),l.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function f(h,m){return h[m.uuid]===void 0&&(h[m.uuid]=m.toJSON(t)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=f(t.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const m=h.shapes;if(Array.isArray(m))for(let g=0,S=m.length;g<S;g++){const _=m[g];f(t.shapes,_)}else f(t.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let m=0,g=this.material.length;m<g;m++)h.push(f(t.materials,this.material[m]));l.material=h}else l.material=f(t.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const m=this.animations[h];l.animations.push(f(t.animations,m))}}if(i){const h=d(t.geometries),m=d(t.materials),g=d(t.textures),S=d(t.images),_=d(t.shapes),v=d(t.skeletons),E=d(t.animations),T=d(t.nodes);h.length>0&&(s.geometries=h),m.length>0&&(s.materials=m),g.length>0&&(s.textures=g),S.length>0&&(s.images=S),_.length>0&&(s.shapes=_),v.length>0&&(s.skeletons=v),E.length>0&&(s.animations=E),T.length>0&&(s.nodes=T)}return s.object=l,s;function d(h){const m=[];for(const g in h){const S=h[g];delete S.metadata,m.push(S)}return m}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let s=0;s<t.children.length;s++){const l=t.children[s];this.add(l.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}zn.DEFAULT_UP=new ue(0,1,0);zn.DEFAULT_MATRIX_AUTO_UPDATE=!0;zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Qi extends zn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const fT={type:"move"};class $h{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ue,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ue),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ue,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ue,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const s of t.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,s){let l=null,f=null,d=null;const h=this._targetRay,m=this._grip,g=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(g&&t.hand){d=!0;for(const L of t.hand.values()){const M=i.getJointPose(L,s),y=this._getHandJoint(g,L);M!==null&&(y.matrix.fromArray(M.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=M.radius),y.visible=M!==null}const S=g.joints["index-finger-tip"],_=g.joints["thumb-tip"],v=S.position.distanceTo(_.position),E=.02,T=.005;g.inputState.pinching&&v>E+T?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!g.inputState.pinching&&v<=E-T&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else m!==null&&t.gripSpace&&(f=i.getPose(t.gripSpace,s),f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,f.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(f.linearVelocity)):m.hasLinearVelocity=!1,f.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(f.angularVelocity)):m.hasAngularVelocity=!1,m.eventsEnabled&&m.dispatchEvent({type:"gripUpdated",data:t,target:this})));h!==null&&(l=i.getPose(t.targetRaySpace,s),l===null&&f!==null&&(l=f),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(fT)))}return h!==null&&(h.visible=l!==null),m!==null&&(m.visible=f!==null),g!==null&&(g.visible=d!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const s=new Qi;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[i.jointName]=s,t.add(s)}return t.joints[i.jointName]}}const wS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ss={h:0,s:0,l:0},_u={h:0,s:0,l:0};function ep(o,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(t-o)*6*i:i<1/2?t:i<2/3?o+(t-o)*6*(2/3-i):o}class Lt{constructor(t,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,s)}set(t,i,s){if(i===void 0&&s===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=Pi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Bt.colorSpaceToWorking(this,i),this}setRGB(t,i,s,l=Bt.workingColorSpace){return this.r=t,this.g=i,this.b=s,Bt.colorSpaceToWorking(this,l),this}setHSL(t,i,s,l=Bt.workingColorSpace){if(t=QE(t,1),i=Ft(i,0,1),s=Ft(s,0,1),i===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+i):s+i-s*i,d=2*s-f;this.r=ep(d,f,t+1/3),this.g=ep(d,f,t),this.b=ep(d,f,t-1/3)}return Bt.colorSpaceToWorking(this,l),this}setStyle(t,i=Pi){function s(f){f!==void 0&&parseFloat(f)<1&&vt("Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let f;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(100,parseFloat(f[1]))/100,Math.min(100,parseFloat(f[2]))/100,Math.min(100,parseFloat(f[3]))/100,i);break;case"hsl":case"hsla":if(f=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:vt("Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const f=l[1],d=f.length;if(d===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(f,16),i);vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=Pi){const s=wS[t.toLowerCase()];return s!==void 0?this.setHex(s,i):vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ka(t.r),this.g=ka(t.g),this.b=ka(t.b),this}copyLinearToSRGB(t){return this.r=Eo(t.r),this.g=Eo(t.g),this.b=Eo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pi){return Bt.workingToColorSpace(Yn.copy(this),t),Math.round(Ft(Yn.r*255,0,255))*65536+Math.round(Ft(Yn.g*255,0,255))*256+Math.round(Ft(Yn.b*255,0,255))}getHexString(t=Pi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Bt.workingColorSpace){Bt.workingToColorSpace(Yn.copy(this),i);const s=Yn.r,l=Yn.g,f=Yn.b,d=Math.max(s,l,f),h=Math.min(s,l,f);let m,g;const S=(h+d)/2;if(h===d)m=0,g=0;else{const _=d-h;switch(g=S<=.5?_/(d+h):_/(2-d-h),d){case s:m=(l-f)/_+(l<f?6:0);break;case l:m=(f-s)/_+2;break;case f:m=(s-l)/_+4;break}m/=6}return t.h=m,t.s=g,t.l=S,t}getRGB(t,i=Bt.workingColorSpace){return Bt.workingToColorSpace(Yn.copy(this),i),t.r=Yn.r,t.g=Yn.g,t.b=Yn.b,t}getStyle(t=Pi){Bt.workingToColorSpace(Yn.copy(this),t);const i=Yn.r,s=Yn.g,l=Yn.b;return t!==Pi?`color(${t} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(t,i,s){return this.getHSL(Ss),this.setHSL(Ss.h+t,Ss.s+i,Ss.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,s){return this.r=t.r+(i.r-t.r)*s,this.g=t.g+(i.g-t.g)*s,this.b=t.b+(i.b-t.b)*s,this}lerpHSL(t,i){this.getHSL(Ss),t.getHSL(_u);const s=qh(Ss.h,_u.h,i),l=qh(Ss.s,_u.s,i),f=qh(Ss.l,_u.l,i);return this.setHSL(s,l,f),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,s=this.g,l=this.b,f=t.elements;return this.r=f[0]*i+f[3]*s+f[6]*l,this.g=f[1]*i+f[4]*s+f[7]*l,this.b=f[2]*i+f[5]*s+f[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Yn=new Lt;Lt.NAMES=wS;class ym{constructor(t,i=1,s=1e3){this.isFog=!0,this.name="",this.color=new Lt(t),this.near=i,this.far=s}clone(){return new ym(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class dT extends zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ds,this.environmentIntensity=1,this.environmentRotation=new Ds,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}}const qi=new ue,Pa=new ue,tp=new ue,za=new ue,so=new ue,ro=new ue,ux=new ue,np=new ue,ip=new ue,ap=new ue,sp=new pn,rp=new pn,op=new pn;class zi{constructor(t=new ue,i=new ue,s=new ue){this.a=t,this.b=i,this.c=s}static getNormal(t,i,s,l){l.subVectors(s,i),qi.subVectors(t,i),l.cross(qi);const f=l.lengthSq();return f>0?l.multiplyScalar(1/Math.sqrt(f)):l.set(0,0,0)}static getBarycoord(t,i,s,l,f){qi.subVectors(l,i),Pa.subVectors(s,i),tp.subVectors(t,i);const d=qi.dot(qi),h=qi.dot(Pa),m=qi.dot(tp),g=Pa.dot(Pa),S=Pa.dot(tp),_=d*g-h*h;if(_===0)return f.set(0,0,0),null;const v=1/_,E=(g*m-h*S)*v,T=(d*S-h*m)*v;return f.set(1-E-T,T,E)}static containsPoint(t,i,s,l){return this.getBarycoord(t,i,s,l,za)===null?!1:za.x>=0&&za.y>=0&&za.x+za.y<=1}static getInterpolation(t,i,s,l,f,d,h,m){return this.getBarycoord(t,i,s,l,za)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(f,za.x),m.addScaledVector(d,za.y),m.addScaledVector(h,za.z),m)}static getInterpolatedAttribute(t,i,s,l,f,d){return sp.setScalar(0),rp.setScalar(0),op.setScalar(0),sp.fromBufferAttribute(t,i),rp.fromBufferAttribute(t,s),op.fromBufferAttribute(t,l),d.setScalar(0),d.addScaledVector(sp,f.x),d.addScaledVector(rp,f.y),d.addScaledVector(op,f.z),d}static isFrontFacing(t,i,s,l){return qi.subVectors(s,i),Pa.subVectors(t,i),qi.cross(Pa).dot(l)<0}set(t,i,s){return this.a.copy(t),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(t,i,s,l){return this.a.copy(t[i]),this.b.copy(t[s]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,s,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qi.subVectors(this.c,this.b),Pa.subVectors(this.a,this.b),qi.cross(Pa).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return zi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return zi.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,s,l,f){return zi.getInterpolation(t,this.a,this.b,this.c,i,s,l,f)}containsPoint(t){return zi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return zi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const s=this.a,l=this.b,f=this.c;let d,h;so.subVectors(l,s),ro.subVectors(f,s),np.subVectors(t,s);const m=so.dot(np),g=ro.dot(np);if(m<=0&&g<=0)return i.copy(s);ip.subVectors(t,l);const S=so.dot(ip),_=ro.dot(ip);if(S>=0&&_<=S)return i.copy(l);const v=m*_-S*g;if(v<=0&&m>=0&&S<=0&&m-S>0)return d=m/(m-S),i.copy(s).addScaledVector(so,d);ap.subVectors(t,f);const E=so.dot(ap),T=ro.dot(ap);if(T>=0&&E<=T)return i.copy(f);const L=E*g-m*T;if(L<=0&&g>=0&&T<=0)return h=g/(g-T),i.copy(s).addScaledVector(ro,h);const M=S*T-E*_;if(M<=0&&_-S>=0&&E-T>=0)return ux.subVectors(f,l),h=(_-S)/(_-S+(E-T)),i.copy(l).addScaledVector(ux,h);const y=1/(M+L+v);return d=L*y,h=v*y,i.copy(s).addScaledVector(so,d).addScaledVector(ro,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Wl{constructor(t=new ue(1/0,1/0,1/0),i=new ue(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i+=3)this.expandByPoint(Yi.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,s=t.count;i<s;i++)this.expandByPoint(Yi.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const s=Yi.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const f=s.getAttribute("position");if(i===!0&&f!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let d=0,h=f.count;d<h;d++)t.isMesh===!0?t.getVertexPosition(d,Yi):Yi.fromBufferAttribute(f,d),Yi.applyMatrix4(t.matrixWorld),this.expandByPoint(Yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xu.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),xu.copy(s.boundingBox)),xu.applyMatrix4(t.matrixWorld),this.union(xu)}const l=t.children;for(let f=0,d=l.length;f<d;f++)this.expandByObject(l[f],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Yi),Yi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,s;return t.normal.x>0?(i=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),i<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Nl),Su.subVectors(this.max,Nl),oo.subVectors(t.a,Nl),lo.subVectors(t.b,Nl),co.subVectors(t.c,Nl),ys.subVectors(lo,oo),Ms.subVectors(co,lo),er.subVectors(oo,co);let i=[0,-ys.z,ys.y,0,-Ms.z,Ms.y,0,-er.z,er.y,ys.z,0,-ys.x,Ms.z,0,-Ms.x,er.z,0,-er.x,-ys.y,ys.x,0,-Ms.y,Ms.x,0,-er.y,er.x,0];return!lp(i,oo,lo,co,Su)||(i=[1,0,0,0,1,0,0,0,1],!lp(i,oo,lo,co,Su))?!1:(yu.crossVectors(ys,Ms),i=[yu.x,yu.y,yu.z],lp(i,oo,lo,co,Su))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ia[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ia[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ia[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ia[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ia[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ia[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ia[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ia[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ia),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ia=[new ue,new ue,new ue,new ue,new ue,new ue,new ue,new ue],Yi=new ue,xu=new Wl,oo=new ue,lo=new ue,co=new ue,ys=new ue,Ms=new ue,er=new ue,Nl=new ue,Su=new ue,yu=new ue,tr=new ue;function lp(o,t,i,s,l){for(let f=0,d=o.length-3;f<=d;f+=3){tr.fromArray(o,f);const h=l.x*Math.abs(tr.x)+l.y*Math.abs(tr.y)+l.z*Math.abs(tr.z),m=t.dot(tr),g=i.dot(tr),S=s.dot(tr);if(Math.max(-Math.max(m,g,S),Math.min(m,g,S))>h)return!1}return!0}const bn=new ue,Mu=new xt;let hT=0;class ws extends cr{constructor(t,i,s=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hT++}),this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=s,this.usage=bS,this.updateRanges=[],this.gpuType=ha,this.version=0,this._normalizationScale=t!==void 0?of(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,i,s){t*=this.itemSize,s*=i.itemSize;for(let l=0,f=this.itemSize;l<f;l++)this.array[t+l]=i.array[s+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)Mu.fromBufferAttribute(this,i),Mu.applyMatrix3(t),this.setXY(i,Mu.x,Mu.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)bn.fromBufferAttribute(this,i),bn.applyMatrix3(t),this.setXYZ(i,bn.x,bn.y,bn.z);return this}applyMatrix4(t){for(let i=0,s=this.count;i<s;i++)bn.fromBufferAttribute(this,i),bn.applyMatrix4(t),this.setXYZ(i,bn.x,bn.y,bn.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)bn.fromBufferAttribute(this,i),bn.applyNormalMatrix(t),this.setXYZ(i,bn.x,bn.y,bn.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)bn.fromBufferAttribute(this,i),bn.transformDirection(t),this.setXYZ(i,bn.x,bn.y,bn.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let s=this.array[t*this.itemSize+i];return this.normalized&&(s=this._denormalize(s)),s}setComponent(t,i,s){return this.normalized&&(s=this._normalize(s)),this.array[t*this.itemSize+i]=s,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,s){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=i,this.array[t+1]=s,this}setXYZ(t,i,s,l){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this}setXYZW(t,i,s,l,f){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l),f=this._normalize(f)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this.array[t+3]=f,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const i=this._normalizationScale;return i!==void 0?Math.max(t/i,-1):TS(t,this.array)}_normalize(t){const i=this._normalizationScale;return i!==void 0?Math.round(t*i):AS(t,this.array)}}class NS extends ws{constructor(t,i,s){super(new Uint16Array(t),i,s)}}class DS extends ws{constructor(t,i,s){super(new Uint32Array(t),i,s)}}class In extends ws{constructor(t,i,s){super(new Float32Array(t),i,s)}}const pT=new Wl,Dl=new ue,cp=new ue;class Mm{constructor(t=new ue,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const s=this.center;i!==void 0?s.copy(i):pT.setFromPoints(t).getCenter(s);let l=0;for(let f=0,d=t.length;f<d;f++)l=Math.max(l,s.distanceToSquared(t[f]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const s=this.center.distanceToSquared(t);return i.copy(t),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Dl.subVectors(t,this.center);const i=Dl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Dl,l/s),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(cp.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Dl.copy(t.center).add(cp)),this.expandByPoint(Dl.copy(t.center).sub(cp))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let mT=0;const Oi=new cn,up=new zn,uo=new ue,Si=new Wl,Ll=new Wl,Pn=new ue;class Ji extends cr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mT++}),this.uuid=ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qE(t)?DS:NS)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,s=0){this.groups.push({start:t,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new _t().getNormalMatrix(t);s.applyNormalMatrix(f),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Oi.makeRotationFromQuaternion(t),this.applyMatrix4(Oi),this}rotateX(t){return Oi.makeRotationX(t),this.applyMatrix4(Oi),this}rotateY(t){return Oi.makeRotationY(t),this.applyMatrix4(Oi),this}rotateZ(t){return Oi.makeRotationZ(t),this.applyMatrix4(Oi),this}translate(t,i,s){return Oi.makeTranslation(t,i,s),this.applyMatrix4(Oi),this}scale(t,i,s){return Oi.makeScale(t,i,s),this.applyMatrix4(Oi),this}lookAt(t){return up.lookAt(t),up.updateMatrix(),this.applyMatrix4(up.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(uo).negate(),this.translate(uo.x,uo.y,uo.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,f=t.length;l<f;l++){const d=t[l];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new In(s,3))}else{const s=Math.min(t.length,i.count);for(let l=0;l<s;l++){const f=t[l];i.setXYZ(l,f.x,f.y,f.z||0)}t.length>i.count&&vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wl);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ue(-1/0,-1/0,-1/0),new ue(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let s=0,l=i.length;s<l;s++){const f=i[s];Si.setFromBufferAttribute(f),this.morphTargetsRelative?(Pn.addVectors(this.boundingBox.min,Si.min),this.boundingBox.expandByPoint(Pn),Pn.addVectors(this.boundingBox.max,Si.max),this.boundingBox.expandByPoint(Pn)):(this.boundingBox.expandByPoint(Si.min),this.boundingBox.expandByPoint(Si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mm);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ue,1/0);return}if(t){const s=this.boundingSphere.center;if(Si.setFromBufferAttribute(t),i)for(let f=0,d=i.length;f<d;f++){const h=i[f];Ll.setFromBufferAttribute(h),this.morphTargetsRelative?(Pn.addVectors(Si.min,Ll.min),Si.expandByPoint(Pn),Pn.addVectors(Si.max,Ll.max),Si.expandByPoint(Pn)):(Si.expandByPoint(Ll.min),Si.expandByPoint(Ll.max))}Si.getCenter(s);let l=0;for(let f=0,d=t.count;f<d;f++)Pn.fromBufferAttribute(t,f),l=Math.max(l,s.distanceToSquared(Pn));if(i)for(let f=0,d=i.length;f<d;f++){const h=i[f],m=this.morphTargetsRelative;for(let g=0,S=h.count;g<S;g++)Pn.fromBufferAttribute(h,g),m&&(uo.fromBufferAttribute(t,g),Pn.add(uo)),l=Math.max(l,s.distanceToSquared(Pn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,f=i.uv;let d=this.getAttribute("tangent");(d===void 0||d.count!==s.count)&&(d=new ws(new Float32Array(4*s.count),4),this.setAttribute("tangent",d));const h=[],m=[],g=new Uint8Array(s.count);for(let H=0;H<s.count;H++)h[H]=new ue,m[H]=new ue;const S=new ue,_=new ue,v=new ue,E=new xt,T=new xt,L=new xt,M=new ue,y=new ue;function A(H,F,X){g[H]=g[F]=g[X]=1,S.fromBufferAttribute(s,H),_.fromBufferAttribute(s,F),v.fromBufferAttribute(s,X),E.fromBufferAttribute(f,H),T.fromBufferAttribute(f,F),L.fromBufferAttribute(f,X),_.sub(S),v.sub(S),T.sub(E),L.sub(E);const k=1/(T.x*L.y-L.x*T.y);isFinite(k)&&(M.copy(_).multiplyScalar(L.y).addScaledVector(v,-T.y).multiplyScalar(k),y.copy(v).multiplyScalar(T.x).addScaledVector(_,-L.x).multiplyScalar(k),h[H].add(M),h[F].add(M),h[X].add(M),m[H].add(y),m[F].add(y),m[X].add(y))}let z=this.groups;z.length===0&&(z=[{start:0,count:t.count}]);for(let H=0,F=z.length;H<F;++H){const X=z[H],k=X.start,oe=X.count;for(let V=k,ee=k+oe;V<ee;V+=3)A(t.getX(V+0),t.getX(V+1),t.getX(V+2))}const D=new ue,I=new ue,O=new ue,b=new ue;function w(H){O.fromBufferAttribute(l,H),b.copy(O);const F=h[H];D.copy(F),D.sub(O.multiplyScalar(O.dot(F))).normalize(),I.crossVectors(b,F);const k=I.dot(m[H])<0?-1:1;d.setXYZW(H,D.x,D.y,D.z,k)}for(let H=0,F=s.count;H<F;++H)g[H]&&w(H);this._transformed=!0}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==i.count)s=new ws(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let v=0,E=s.count;v<E;v++)s.setXYZ(v,0,0,0);const l=new ue,f=new ue,d=new ue,h=new ue,m=new ue,g=new ue,S=new ue,_=new ue;if(t)for(let v=0,E=t.count;v<E;v+=3){const T=t.getX(v+0),L=t.getX(v+1),M=t.getX(v+2);l.fromBufferAttribute(i,T),f.fromBufferAttribute(i,L),d.fromBufferAttribute(i,M),S.subVectors(d,f),_.subVectors(l,f),S.cross(_),h.fromBufferAttribute(s,T),m.fromBufferAttribute(s,L),g.fromBufferAttribute(s,M),h.add(S),m.add(S),g.add(S),s.setXYZ(T,h.x,h.y,h.z),s.setXYZ(L,m.x,m.y,m.z),s.setXYZ(M,g.x,g.y,g.z)}else for(let v=0,E=i.count;v<E;v+=3)l.fromBufferAttribute(i,v+0),f.fromBufferAttribute(i,v+1),d.fromBufferAttribute(i,v+2),S.subVectors(d,f),_.subVectors(l,f),S.cross(_),s.setXYZ(v+0,S.x,S.y,S.z),s.setXYZ(v+1,S.x,S.y,S.z),s.setXYZ(v+2,S.x,S.y,S.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,s=t.count;i<s;i++)Pn.fromBufferAttribute(t,i),Pn.normalize(),t.setXYZ(i,Pn.x,Pn.y,Pn.z)}toNonIndexed(){function t(h,m){const g=h.array,S=h.itemSize,_=h.normalized,v=new g.constructor(m.length*S);let E=0,T=0;for(let L=0,M=m.length;L<M;L++){h.isInterleavedBufferAttribute?E=m[L]*h.data.stride+h.offset:E=m[L]*S;for(let y=0;y<S;y++)v[T++]=g[E++]}return new ws(v,S,_)}if(this.index===null)return vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Ji,s=this.index.array,l=this.attributes;for(const h in l){const m=l[h],g=t(m,s);i.setAttribute(h,g)}const f=this.morphAttributes;for(const h in f){const m=[],g=f[h];for(let S=0,_=g.length;S<_;S++){const v=g[S],E=t(v,s);m.push(E)}i.morphAttributes[h]=m}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,m=d.length;h<m;h++){const g=d[h];i.addGroup(g.start,g.count,g.materialIndex)}return i}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const m=this.parameters;for(const g in m)m[g]!==void 0&&(t[g]=m[g]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const m in s){const g=s[m];t.data.attributes[m]=g.toJSON(t.data)}const l={};let f=!1;for(const m in this.morphAttributes){const g=this.morphAttributes[m],S=[];for(let _=0,v=g.length;_<v;_++){const E=g[_];S.push(E.toJSON(t.data))}S.length>0&&(l[m]=S,f=!0)}f&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(t.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(t.data.boundingSphere=h.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone());const l=t.attributes;for(const g in l){const S=l[g];this.setAttribute(g,S.clone(i))}const f=t.morphAttributes;for(const g in f){const S=[],_=f[g];for(let v=0,E=_.length;v<E;v++)S.push(_[v].clone(i));this.morphAttributes[g]=S}this.morphTargetsRelative=t.morphTargetsRelative;const d=t.groups;for(let g=0,S=d.length;g<S;g++){const _=d[g];this.addGroup(_.start,_.count,_.materialIndex)}const h=t.boundingBox;h!==null&&(this.boundingBox=h.clone());const m=t.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class gT{constructor(t,i){this.isInterleavedBuffer=!0,this.array=t,this.stride=i,this.count=t!==void 0?t.length/i:0,this.usage=bS,this.updateRanges=[],this.version=0,this.uuid=ur()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,i,s){t*=this.stride,s*=i.stride;for(let l=0,f=this.stride;l<f;l++)this.array[t+l]=i.array[s+l];return this}set(t,i=0){return this.array.set(t,i),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const i=fx(this.array);t.arrayBuffers[i]===void 0&&(t.arrayBuffers[i]=this.array.slice(0).buffer);const s=new this.array.constructor(t.arrayBuffers[i]),l=new this.constructor(s,this.stride);return l.setUsage(this.usage),l}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const i=fx(this.array);t.arrayBuffers[i]===void 0&&(t.arrayBuffers[i]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const s={uuid:this.uuid,buffer:i,type:this.array.constructor.name,stride:this.stride};return s.usage=this.usage,s}}function fx(o){return o.buffer._uuid===void 0&&(o.buffer._uuid=ur()),o.byteOffset===0&&o.byteLength===o.buffer.byteLength?o.buffer._uuid:o.buffer._uuid+":"+o.byteOffset+":"+o.byteLength}const ei=new ue;class af{constructor(t,i,s,l=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=s,this.normalized=l,this._normalizationScale=t!==void 0?of(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,s=this.data.count;i<s;i++)ei.fromBufferAttribute(this,i),ei.applyMatrix4(t),this.setXYZ(i,ei.x,ei.y,ei.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)ei.fromBufferAttribute(this,i),ei.applyNormalMatrix(t),this.setXYZ(i,ei.x,ei.y,ei.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)ei.fromBufferAttribute(this,i),ei.transformDirection(t),this.setXYZ(i,ei.x,ei.y,ei.z);return this}getComponent(t,i){let s=this.array[t*this.data.stride+this.offset+i];return this.normalized&&(s=this._denormalize(s)),s}setComponent(t,i,s){return this.normalized&&(s=this._normalize(s)),this.data.array[t*this.data.stride+this.offset+i]=s,this}setX(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=this._denormalize(i)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=this._denormalize(i)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=this._denormalize(i)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=this._denormalize(i)),i}setXY(t,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=i,this.data.array[t+1]=s,this}setXYZ(t,i,s,l){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l)),this.data.array[t+0]=i,this.data.array[t+1]=s,this.data.array[t+2]=l,this}setXYZW(t,i,s,l,f){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l),f=this._normalize(f)),this.data.array[t+0]=i,this.data.array[t+1]=s,this.data.array[t+2]=l,this.data.array[t+3]=f,this}clone(t){if(t===void 0){nf("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let f=0;f<this.itemSize;f++)i.push(this.data.array[l+f])}return new ws(new this.array.constructor(i),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new af(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){nf("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let f=0;f<this.itemSize;f++)i.push(this.data.array[l+f])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const i=this._normalizationScale;return i!==void 0?Math.max(t/i,-1):TS(t,this.data.array)}_normalize(t){const i=this._normalizationScale;return i!==void 0?Math.round(t*i):AS(t,this.data.array)}}const fp=new ue,vT=new ue,_T=new _t;class Es{constructor(t=new ue(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,s,l){return this.normal.set(t,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,s){const l=fp.subVectors(s,i).cross(vT.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i,s=!0){const l=t.delta(fp),f=this.normal.dot(l);if(f===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const d=-(t.start.dot(this.normal)+this.constant)/f;return s===!0&&(d<0||d>1)?null:i.copy(t.start).addScaledVector(l,d)}intersectsLine(t){const i=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return i<0&&s>0||s<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const s=i||_T.getNormalMatrix(t),l=this.coplanarPoint(fp).applyMatrix4(t),f=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(f),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let xT=0;class Do extends cr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xT++}),this.uuid=ur(),this.name="",this.type="Material",this.blending=Fl,this.side=rr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nS,this.blendDst=iS,this.blendEquation=_o,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=Hl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=GE,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xh,this.stencilZFail=Xh,this.stencilZPass=Xh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const s=t[i];if(s===void 0){vt(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){vt(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector2&&s&&s.isVector2||l&&l.isEuler&&s&&s.isEuler||l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(f=>f.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(f){const d=[];for(const h in f){const m=f[h];delete m.metadata,d.push(m)}return d}if(i){const f=l(t.textures),d=l(t.images);f.length>0&&(s.textures=f),d.length>0&&(s.images=d)}return s}fromJSON(t,i){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Lt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(s=>new Es().fromJSON(s))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=i[t.map]||null),t.matcap!==void 0&&(this.matcap=i[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=i[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=i[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=i[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let s=t.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new xt().fromArray(s)}return t.displacementMap!==void 0&&(this.displacementMap=i[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=i[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=i[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=i[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=i[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=i[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=i[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=i[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=i[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=i[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=i[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=i[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=i[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=i[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=i[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=i[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let f=0;f!==l;++f)s[f]=i[f].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class LS extends Do{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let fo;const Ul=new ue,ho=new ue,po=new ue,mo=new xt,Ol=new xt,US=new cn,bu=new ue,Pl=new ue,Eu=new ue,dx=new xt,dp=new xt,hx=new xt;class ST extends zn{constructor(t=new LS){if(super(),this.isSprite=!0,this.type="Sprite",fo===void 0){fo=new Ji;const i=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),s=new gT(i,5);fo.setIndex([0,1,2,0,2,3]),fo.setAttribute("position",new af(s,3,0,!1)),fo.setAttribute("uv",new af(s,2,3,!1))}this.geometry=fo,this.material=t,this.center=new xt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,i){t.camera===null&&kt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ho.setFromMatrixScale(this.matrixWorld),US.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),po.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ho.multiplyScalar(-po.z);const s=this.material.rotation;let l,f;s!==0&&(f=Math.cos(s),l=Math.sin(s));const d=this.center;Tu(bu.set(-.5,-.5,0),po,d,ho,l,f),Tu(Pl.set(.5,-.5,0),po,d,ho,l,f),Tu(Eu.set(.5,.5,0),po,d,ho,l,f),dx.set(0,0),dp.set(1,0),hx.set(1,1);let h=t.ray.intersectTriangle(bu,Pl,Eu,!1,Ul);if(h===null&&(Tu(Pl.set(-.5,.5,0),po,d,ho,l,f),dp.set(0,1),h=t.ray.intersectTriangle(bu,Eu,Pl,!1,Ul),h===null))return;const m=t.ray.origin.distanceTo(Ul);m<t.near||m>t.far||i.push({distance:m,point:Ul.clone(),uv:zi.getInterpolation(Ul,bu,Pl,Eu,dx,dp,hx,new xt),face:null,object:this})}copy(t,i){return super.copy(t,i),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const i=super.toJSON(t);return i.object.center=this.center.toArray(),i}}function Tu(o,t,i,s,l,f){mo.subVectors(o,i).addScalar(.5).multiply(s),l!==void 0?(Ol.x=f*mo.x-l*mo.y,Ol.y=l*mo.x+f*mo.y):Ol.copy(mo),o.copy(t),o.x+=Ol.x,o.y+=Ol.y,o.applyMatrix4(US)}const Ba=new ue,hp=new ue,Au=new ue,Cu=new ue;class yT{constructor(t=new ue,i=new ue(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ba)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=Ba.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(Ba.copy(this.origin).addScaledVector(this.direction,i),Ba.distanceToSquared(t))}distanceSqToSegment(t,i,s,l){hp.copy(t).add(i).multiplyScalar(.5),Au.copy(i).sub(t).normalize(),Cu.copy(this.origin).sub(hp);const f=t.distanceTo(i)*.5,d=-this.direction.dot(Au),h=Cu.dot(this.direction),m=-Cu.dot(Au),g=Cu.lengthSq(),S=Math.abs(1-d*d);let _,v,E,T;if(S>0)if(_=d*m-h,v=d*h-m,T=f*S,_>=0)if(v>=-T)if(v<=T){const L=1/S;_*=L,v*=L,E=_*(_+d*v+2*h)+v*(d*_+v+2*m)+g}else v=f,_=Math.max(0,-(d*v+h)),E=-_*_+v*(v+2*m)+g;else v=-f,_=Math.max(0,-(d*v+h)),E=-_*_+v*(v+2*m)+g;else v<=-T?(_=Math.max(0,-(-d*f+h)),v=_>0?-f:Math.min(Math.max(-f,-m),f),E=-_*_+v*(v+2*m)+g):v<=T?(_=0,v=Math.min(Math.max(-f,-m),f),E=v*(v+2*m)+g):(_=Math.max(0,-(d*f+h)),v=_>0?f:Math.min(Math.max(-f,-m),f),E=-_*_+v*(v+2*m)+g);else v=d>0?-f:f,_=Math.max(0,-(d*v+h)),E=-_*_+v*(v+2*m)+g;return s&&s.copy(this.origin).addScaledVector(this.direction,_),l&&l.copy(hp).addScaledVector(Au,v),E}intersectSphere(t,i){if(t.radius<0)return null;Ba.subVectors(t.center,this.origin);const s=Ba.dot(this.direction),l=Ba.dot(Ba)-s*s,f=t.radius*t.radius;if(l>f)return null;const d=Math.sqrt(f-l),h=s-d,m=s+d;return m<0?null:h<0?this.at(m,i):this.at(h,i)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/i;return s>=0?s:null}intersectPlane(t,i){const s=this.distanceToPlane(t);return s===null?null:this.at(s,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let s,l,f,d,h,m;const g=1/this.direction.x,S=1/this.direction.y,_=1/this.direction.z,v=this.origin;return g>=0?(s=(t.min.x-v.x)*g,l=(t.max.x-v.x)*g):(s=(t.max.x-v.x)*g,l=(t.min.x-v.x)*g),S>=0?(f=(t.min.y-v.y)*S,d=(t.max.y-v.y)*S):(f=(t.max.y-v.y)*S,d=(t.min.y-v.y)*S),s>d||f>l||((f>s||isNaN(s))&&(s=f),(d<l||isNaN(l))&&(l=d),_>=0?(h=(t.min.z-v.z)*_,m=(t.max.z-v.z)*_):(h=(t.max.z-v.z)*_,m=(t.min.z-v.z)*_),s>m||h>l)||((h>s||s!==s)&&(s=h),(m<l||l!==l)&&(l=m),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(t){return this.intersectBox(t,Ba)!==null}intersectTriangle(t,i,s,l,f){const d=this.origin,h=this.direction,m=h.x,g=h.y,S=h.z,_=t.x-d.x,v=t.y-d.y,E=t.z-d.z,T=i.x-d.x,L=i.y-d.y,M=i.z-d.z,y=s.x-d.x,A=s.y-d.y,z=s.z-d.z,D=Math.abs(m),I=Math.abs(g),O=Math.abs(S);let b,w,H,F,X,k,oe,V,ee,q,W,se;if(D>=I&&D>=O?(H=m,k=_,ee=T,se=y,m>=0?(b=g,w=S,F=v,X=E,oe=L,V=M,q=A,W=z):(b=S,w=g,F=E,X=v,oe=M,V=L,q=z,W=A)):I>=O?(H=g,k=v,ee=L,se=A,g>=0?(b=S,w=m,F=E,X=_,oe=M,V=T,q=z,W=y):(b=m,w=S,F=_,X=E,oe=T,V=M,q=y,W=z)):(H=S,k=E,ee=M,se=z,S>=0?(b=m,w=g,F=_,X=v,oe=T,V=L,q=y,W=A):(b=g,w=m,F=v,X=_,oe=L,V=T,q=A,W=y)),H===0)return null;const K=b/H,re=w/H,_e=1/H,Oe=F-K*k,Je=X-re*k,U=oe-K*ee,P=V-re*ee,ve=q-K*se,Re=W-re*se,me=ve*P-Re*U,Ue=Oe*Re-Je*ve,te=U*Je-P*Oe;if(l){if(me<0||Ue<0||te<0)return null}else if((me<0||Ue<0||te<0)&&(me>0||Ue>0||te>0))return null;const ae=me+Ue+te;if(ae===0)return null;const $=_e*(me*k+Ue*ee+te*se);return(ae>0?$<0:$>0)?null:this.at($/ae,f)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class To extends Do{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ds,this.combine=aS,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const px=new cn,nr=new yT,Ru=new Mm,mx=new ue,wu=new ue,Nu=new ue,Du=new ue,pp=new ue,Lu=new ue,gx=new ue,Uu=new ue;class ut extends zn{constructor(t=new Ji,i=new To){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=l.length;f<d;f++){const h=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}getVertexPosition(t,i){const s=this.geometry,l=s.attributes.position,f=s.morphAttributes.position,d=s.morphTargetsRelative;i.fromBufferAttribute(l,t);const h=this.morphTargetInfluences;if(f&&h){Lu.set(0,0,0);for(let m=0,g=f.length;m<g;m++){const S=h[m],_=f[m];S!==0&&(pp.fromBufferAttribute(_,t),d?Lu.addScaledVector(pp,S):Lu.addScaledVector(pp.sub(i),S))}i.add(Lu)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,i){const s=this.geometry,l=this.material,f=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Ru.copy(s.boundingSphere),Ru.applyMatrix4(f),nr.copy(t.ray).recast(t.near),!(Ru.containsPoint(nr.origin)===!1&&(nr.intersectSphere(Ru,mx)===null||nr.origin.distanceToSquared(mx)>(t.far-t.near)**2))&&(px.copy(f).invert(),nr.copy(t.ray).applyMatrix4(px),!(s.boundingBox!==null&&nr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,i,nr)))}_computeIntersections(t,i,s){let l;const f=this.geometry,d=this.material,h=f.index,m=f.attributes.position,g=f.attributes.uv,S=f.attributes.uv1,_=f.attributes.normal,v=f.groups,E=f.drawRange;if(h!==null)if(Array.isArray(d))for(let T=0,L=v.length;T<L;T++){const M=v[T],y=d[M.materialIndex],A=Math.max(M.start,E.start),z=Math.min(h.count,Math.min(M.start+M.count,E.start+E.count));for(let D=A,I=z;D<I;D+=3){const O=h.getX(D),b=h.getX(D+1),w=h.getX(D+2);l=Ou(this,y,t,s,g,S,_,O,b,w),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const T=Math.max(0,E.start),L=Math.min(h.count,E.start+E.count);for(let M=T,y=L;M<y;M+=3){const A=h.getX(M),z=h.getX(M+1),D=h.getX(M+2);l=Ou(this,d,t,s,g,S,_,A,z,D),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(d))for(let T=0,L=v.length;T<L;T++){const M=v[T],y=d[M.materialIndex],A=Math.max(M.start,E.start),z=Math.min(m.count,Math.min(M.start+M.count,E.start+E.count));for(let D=A,I=z;D<I;D+=3){const O=D,b=D+1,w=D+2;l=Ou(this,y,t,s,g,S,_,O,b,w),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const T=Math.max(0,E.start),L=Math.min(m.count,E.start+E.count);for(let M=T,y=L;M<y;M+=3){const A=M,z=M+1,D=M+2;l=Ou(this,d,t,s,g,S,_,A,z,D),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function MT(o,t,i,s,l,f,d,h){let m;if(t.side===ci?m=s.intersectTriangle(d,f,l,!0,h):m=s.intersectTriangle(l,f,d,t.side===rr,h),m===null)return null;Uu.copy(h),Uu.applyMatrix4(o.matrixWorld);const g=i.ray.origin.distanceTo(Uu);return g<i.near||g>i.far?null:{distance:g,point:Uu.clone(),object:o}}function Ou(o,t,i,s,l,f,d,h,m,g){o.getVertexPosition(h,wu),o.getVertexPosition(m,Nu),o.getVertexPosition(g,Du);const S=MT(o,t,i,s,wu,Nu,Du,gx);if(S){const _=new ue;zi.getBarycoord(gx,wu,Nu,Du,_),l&&(S.uv=zi.getInterpolatedAttribute(l,h,m,g,_,new xt)),f&&(S.uv1=zi.getInterpolatedAttribute(f,h,m,g,_,new xt)),d&&(S.normal=zi.getInterpolatedAttribute(d,h,m,g,_,new ue),S.normal.dot(s.direction)>0&&S.normal.multiplyScalar(-1));const v={a:h,b:m,c:g,normal:new ue,materialIndex:0};zi.getNormal(wu,Nu,Du,v.normal),S.face=v,S.barycoord=_}return S}class bT extends Zn{constructor(t=null,i=1,s=1,l,f,d,h,m,g=Xn,S=Xn,_,v){super(null,d,h,m,g,S,l,f,_,v),this.isDataTexture=!0,this.image={data:t,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ir=new Mm,ET=new xt(.5,.5),Pu=new ue;class jl{constructor(t=new Es,i=new Es,s=new Es,l=new Es,f=new Es,d=new Es){this.planes=[t,i,s,l,f,d]}set(t,i,s,l,f,d){const h=this.planes;return h[0].copy(t),h[1].copy(i),h[2].copy(s),h[3].copy(l),h[4].copy(f),h[5].copy(d),this}copy(t){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,i=Ki,s=!1){const l=this.planes,f=t.elements,d=f[0],h=f[1],m=f[2],g=f[3],S=f[4],_=f[5],v=f[6],E=f[7],T=f[8],L=f[9],M=f[10],y=f[11],A=f[12],z=f[13],D=f[14],I=f[15];if(l[0].setComponents(g-d,E-S,y-T,I-A).normalize(),l[1].setComponents(g+d,E+S,y+T,I+A).normalize(),l[2].setComponents(g+h,E+_,y+L,I+z).normalize(),l[3].setComponents(g-h,E-_,y-L,I-z).normalize(),s)l[4].setComponents(m,v,M,D).normalize(),l[5].setComponents(g-m,E-v,y-M,I-D).normalize();else if(l[4].setComponents(g-m,E-v,y-M,I-D).normalize(),i===Ki)l[5].setComponents(g+m,E+v,y+M,I+D).normalize();else if(i===Vl)l[5].setComponents(m,v,M,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ir.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),ir.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(t){ir.center.set(0,0,0);const i=ET.distanceTo(t.center);return ir.radius=.7071067811865476+i,ir.applyMatrix4(t.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(t){const i=this.planes,s=t.center,l=-t.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(s)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(Pu.x=l.normal.x>0?t.max.x:t.min.x,Pu.y=l.normal.y>0?t.max.y:t.min.y,Pu.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(Pu)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const vx=new cn;class bm{constructor(){this.coordinateSystem=Ki,this._frustums=[],this._count=0}setFromArrayCamera(t){const i=t.cameras,s=this._frustums;for(let l=0;l<i.length;l++){const f=i[l];vx.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),s[l]===void 0&&(s[l]=new jl),s[l].setFromProjectionMatrix(vx,f.coordinateSystem,f.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsObject(t))return!0;return!1}intersectsSprite(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSphere(t))return!0;return!1}intersectsBox(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsBox(t))return!0;return!1}containsPoint(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const i=this._frustums,s=t._frustums;for(let l=0;l<t._count;l++)i[l]===void 0&&(i[l]=new jl),i[l].copy(s[l]);return this._count=t._count,this}clone(){return new bm().copy(this)}}class OS extends Zn{constructor(t=[],i=Ao,s,l,f,d,h,m,g,S){super(t,i,s,l,f,d,h,m,g,S),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class TT extends Zn{constructor(t,i,s,l,f,d,h,m,g){super(t,i,s,l,f,d,h,m,g),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ro extends Zn{constructor(t,i,s=ga,l,f,d,h=Xn,m=Xn,g,S=Ns,_=1){if(S!==Ns&&S!==Rs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const v={width:t,height:i,depth:_};super(v,l,f,d,h,m,S,s,g),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Sm(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return i.compareFunction=this.compareFunction,i}}class PS extends Ro{constructor(t,i=ga,s=Ao,l,f,d=Xn,h=Xn,m,g=Ns){const S={width:t,height:t,depth:1},_=[S,S,S,S,S,S];super(t,t,i,s,l,f,d,h,m,g),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class zS extends Zn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class wt extends Ji{constructor(t=1,i=1,s=1,l=1,f=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:s,widthSegments:l,heightSegments:f,depthSegments:d};const h=this;l=Math.floor(l),f=Math.floor(f),d=Math.floor(d);const m=[],g=[],S=[],_=[];let v=0,E=0;T("z","y","x",-1,-1,s,i,t,d,f,0),T("z","y","x",1,-1,s,i,-t,d,f,1),T("x","z","y",1,1,t,s,i,l,d,2),T("x","z","y",1,-1,t,s,-i,l,d,3),T("x","y","z",1,-1,t,i,s,l,f,4),T("x","y","z",-1,-1,t,i,-s,l,f,5),this.setIndex(m),this.setAttribute("position",new In(g,3)),this.setAttribute("normal",new In(S,3)),this.setAttribute("uv",new In(_,2));function T(L,M,y,A,z,D,I,O,b,w,H){const F=D/b,X=I/w,k=D/2,oe=I/2,V=O/2,ee=b+1,q=w+1;let W=0,se=0;const K=new ue;for(let re=0;re<q;re++){const _e=re*X-oe;for(let Oe=0;Oe<ee;Oe++){const Je=Oe*F-k;K[L]=Je*A,K[M]=_e*z,K[y]=V,g.push(K.x,K.y,K.z),K[L]=0,K[M]=0,K[y]=O>0?1:-1,S.push(K.x,K.y,K.z),_.push(Oe/b),_.push(1-re/w),W+=1}}for(let re=0;re<w;re++)for(let _e=0;_e<b;_e++){const Oe=v+_e+ee*re,Je=v+_e+ee*(re+1),U=v+(_e+1)+ee*(re+1),P=v+(_e+1)+ee*re;m.push(Oe,Je,P),m.push(Je,U,P),se+=6}h.addGroup(E,se,H),E+=se,v+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Ii extends Ji{constructor(t=1,i=1,s=1,l=32,f=1,d=!1,h=0,m=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:s,radialSegments:l,heightSegments:f,openEnded:d,thetaStart:h,thetaLength:m};const g=this;l=Math.floor(l),f=Math.floor(f);const S=[],_=[],v=[],E=[];let T=0;const L=[],M=s/2;let y=0;A(),d===!1&&(t>0&&z(!0),i>0&&z(!1)),this.setIndex(S),this.setAttribute("position",new In(_,3)),this.setAttribute("normal",new In(v,3)),this.setAttribute("uv",new In(E,2));function A(){const D=new ue,I=new ue;let O=0;const b=(i-t)/s;for(let w=0;w<=f;w++){const H=[],F=w/f,X=F*(i-t)+t;for(let k=0;k<=l;k++){const oe=k/l,V=oe*m+h,ee=Math.sin(V),q=Math.cos(V);I.x=X*ee,I.y=-F*s+M,I.z=X*q,_.push(I.x,I.y,I.z),D.set(ee,b,q).normalize(),v.push(D.x,D.y,D.z),E.push(oe,1-F),H.push(T++)}L.push(H)}for(let w=0;w<l;w++)for(let H=0;H<f;H++){const F=L[H][w],X=L[H+1][w],k=L[H+1][w+1],oe=L[H][w+1];(t>0||H!==0)&&(S.push(F,X,oe),O+=3),(i>0||H!==f-1)&&(S.push(X,k,oe),O+=3)}g.addGroup(y,O,0),y+=O}function z(D){const I=T,O=new xt,b=new ue;let w=0;const H=D===!0?t:i,F=D===!0?1:-1;for(let k=1;k<=l;k++)_.push(0,M*F,0),v.push(0,F,0),E.push(.5,.5),T++;const X=T;for(let k=0;k<=l;k++){const V=k/l*m+h,ee=Math.cos(V),q=Math.sin(V);b.x=H*q,b.y=M*F,b.z=H*ee,_.push(b.x,b.y,b.z),v.push(0,F,0),O.x=ee*.5+.5,O.y=q*.5*F+.5,E.push(O.x,O.y),T++}for(let k=0;k<l;k++){const oe=I+k,V=X+k;D===!0?S.push(V,V+1,oe):S.push(V+1,V,oe),w+=3}g.addGroup(y,w,D===!0?1:2),y+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ii(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class lf extends Ii{constructor(t=1,i=1,s=32,l=1,f=!1,d=0,h=Math.PI*2){super(0,t,i,s,l,f,d,h),this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:s,heightSegments:l,openEnded:f,thetaStart:d,thetaLength:h}}static fromJSON(t){return new lf(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Em extends Ji{constructor(t=[],i=[],s=1,l=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:s,detail:l};const f=[],d=[];h(l),g(s),S(),this.setAttribute("position",new In(f,3)),this.setAttribute("normal",new In(f.slice(),3)),this.setAttribute("uv",new In(d,2)),l===0?this.computeVertexNormals():this.normalizeNormals();function h(A){const z=new ue,D=new ue,I=new ue;for(let O=0;O<i.length;O+=3)E(i[O+0],z),E(i[O+1],D),E(i[O+2],I),m(z,D,I,A)}function m(A,z,D,I){const O=I+1,b=[];for(let w=0;w<=O;w++){b[w]=[];const H=A.clone().lerp(D,w/O),F=z.clone().lerp(D,w/O),X=O-w;for(let k=0;k<=X;k++)k===0&&w===O?b[w][k]=H:b[w][k]=H.clone().lerp(F,k/X)}for(let w=0;w<O;w++)for(let H=0;H<2*(O-w)-1;H++){const F=Math.floor(H/2);H%2===0?(v(b[w][F+1]),v(b[w+1][F]),v(b[w][F])):(v(b[w][F+1]),v(b[w+1][F+1]),v(b[w+1][F]))}}function g(A){const z=new ue;for(let D=0;D<f.length;D+=3)z.x=f[D+0],z.y=f[D+1],z.z=f[D+2],z.normalize().multiplyScalar(A),f[D+0]=z.x,f[D+1]=z.y,f[D+2]=z.z}function S(){const A=new ue;for(let z=0;z<f.length;z+=3){A.x=f[z+0],A.y=f[z+1],A.z=f[z+2];const D=M(A)/2/Math.PI+.5,I=y(A)/Math.PI+.5;d.push(D,1-I)}T(),_()}function _(){for(let A=0;A<d.length;A+=6){const z=d[A+0],D=d[A+2],I=d[A+4],O=Math.max(z,D,I),b=Math.min(z,D,I);O>.9&&b<.1&&(z<.2&&(d[A+0]+=1),D<.2&&(d[A+2]+=1),I<.2&&(d[A+4]+=1))}}function v(A){f.push(A.x,A.y,A.z)}function E(A,z){const D=A*3;z.x=t[D+0],z.y=t[D+1],z.z=t[D+2]}function T(){const A=new ue,z=new ue,D=new ue,I=new ue,O=new xt,b=new xt,w=new xt;for(let H=0,F=0;H<f.length;H+=9,F+=6){A.set(f[H+0],f[H+1],f[H+2]),z.set(f[H+3],f[H+4],f[H+5]),D.set(f[H+6],f[H+7],f[H+8]),O.set(d[F+0],d[F+1]),b.set(d[F+2],d[F+3]),w.set(d[F+4],d[F+5]),I.copy(A).add(z).add(D).divideScalar(3);const X=M(I);L(O,F+0,A,X),L(b,F+2,z,X),L(w,F+4,D,X)}}function L(A,z,D,I){I<0&&A.x===1&&(d[z]=A.x-1),D.x===0&&D.z===0&&(d[z]=I/2/Math.PI+.5)}function M(A){return Math.atan2(A.z,-A.x)}function y(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Em(t.vertices,t.indices,t.radius,t.detail)}}class Tm extends Em{constructor(t=1,i=0){const s=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],l=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(s,l,t,i),this.type="OctahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Tm(t.radius,t.detail)}}class ql extends Ji{constructor(t=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:s,heightSegments:l};const f=t/2,d=i/2,h=Math.floor(s),m=Math.floor(l),g=h+1,S=m+1,_=t/h,v=i/m,E=[],T=[],L=[],M=[];for(let y=0;y<S;y++){const A=y*v-d;for(let z=0;z<g;z++){const D=z*_-f;T.push(D,-A,0),L.push(0,0,1),M.push(z/h),M.push(1-y/m)}}for(let y=0;y<m;y++)for(let A=0;A<h;A++){const z=A+g*y,D=A+g*(y+1),I=A+1+g*(y+1),O=A+1+g*y;E.push(z,D,O),E.push(D,I,O)}this.setIndex(E),this.setAttribute("position",new In(T,3)),this.setAttribute("normal",new In(L,3)),this.setAttribute("uv",new In(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ql(t.width,t.height,t.widthSegments,t.heightSegments)}}class Am extends Ji{constructor(t=1,i=.4,s=12,l=48,f=Math.PI*2,d=0,h=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:s,tubularSegments:l,arc:f,thetaStart:d,thetaLength:h},s=Math.floor(s),l=Math.floor(l);const m=[],g=[],S=[],_=[],v=new ue,E=new ue,T=new ue;for(let L=0;L<=s;L++){const M=d+L/s*h;for(let y=0;y<=l;y++){const A=y/l*f;E.x=(t+i*Math.cos(M))*Math.cos(A),E.y=(t+i*Math.cos(M))*Math.sin(A),E.z=i*Math.sin(M),g.push(E.x,E.y,E.z),v.x=t*Math.cos(A),v.y=t*Math.sin(A),T.subVectors(E,v).normalize(),S.push(T.x,T.y,T.z),_.push(y/l),_.push(L/s)}}for(let L=1;L<=s;L++)for(let M=1;M<=l;M++){const y=(l+1)*L+M-1,A=(l+1)*(L-1)+M-1,z=(l+1)*(L-1)+M,D=(l+1)*L+M;m.push(y,A,D),m.push(A,z,D)}this.setIndex(m),this.setAttribute("position",new In(g,3)),this.setAttribute("normal",new In(S,3)),this.setAttribute("uv",new In(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Am(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function wo(o){const t={};for(const i in o){t[i]={};for(const s in o[i]){const l=o[i][s];if(_x(l))l.isRenderTargetTexture?(vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][s]=null):t[i][s]=l.clone();else if(Array.isArray(l))if(_x(l[0])){const f=[];for(let d=0,h=l.length;d<h;d++)f[d]=l[d].clone();t[i][s]=f}else t[i][s]=l.slice();else t[i][s]=l}}return t}function ti(o){const t={};for(let i=0;i<o.length;i++){const s=wo(o[i]);for(const l in s)t[l]=s[l]}return t}function _x(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function AT(o){const t=[];for(let i=0;i<o.length;i++)t.push(o[i].clone());return t}function IS(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Bt.workingColorSpace}const CT={clone:wo,merge:ti};var RT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class lr extends Do{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=RT,this.fragmentShader=wT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=wo(t.uniforms),this.uniformsGroups=AT(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(t).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}fromJSON(t,i){if(super.fromJSON(t,i),t.uniforms!==void 0)for(const s in t.uniforms){const l=t.uniforms[s];switch(this.uniforms[s]={},l.type){case"t":this.uniforms[s].value=i[l.value]||null;break;case"c":this.uniforms[s].value=new Lt().setHex(l.value);break;case"v2":this.uniforms[s].value=new xt().fromArray(l.value);break;case"v3":this.uniforms[s].value=new ue().fromArray(l.value);break;case"v4":this.uniforms[s].value=new pn().fromArray(l.value);break;case"m3":this.uniforms[s].value=new _t().fromArray(l.value);break;case"m4":this.uniforms[s].value=new cn().fromArray(l.value);break;default:this.uniforms[s].value=l.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const s in t.extensions)this.extensions[s]=t.extensions[s];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class NT extends lr{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class An extends Do{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lm,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ds,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class DT extends Do{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=FE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class LT extends Do{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class BS extends zn{static registerNode(t){this.prototype._lightNode=t}constructor(t,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=i}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const i=super.toJSON(t);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,i}}class UT extends BS{constructor(t,i,s){super(t,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(i)}copy(t,i){return super.copy(t,i),this.groundColor.copy(t.groundColor),this}toJSON(t){const i=super.toJSON(t);return i.object.groundColor=this.groundColor.getHex(),i}}const mp=new cn,xx=new ue,Sx=new ue;class OT{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=Mi,this.map=null,this.mapPass=null,this.matrix=new cn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jl,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new pn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const i=this.camera;xx.setFromMatrixPosition(t.matrixWorld),i.position.copy(xx),Sx.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(Sx),i.updateMatrixWorld(),this._updateMatrix(i,this.matrix,this._frustum)}_updateMatrix(t,i,s,l){mp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),s.setFromProjectionMatrix(mp,t.coordinateSystem,t.reversedDepth);const f=this._frameExtents,d=l?l.z/f.x:1,h=l?l.w/f.y:1,m=l?l.x/f.x:0,g=l?l.y/f.y:0;t.coordinateSystem===Vl||t.reversedDepth?i.set(.5*d,0,0,.5*d+m,0,.5*h,0,.5*h+g,0,0,1,0,0,0,0,1):i.set(.5*d,0,0,.5*d+m,0,.5*h,0,.5*h+g,0,0,.5,.5,0,0,0,1),i.multiply(mp)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const zu=new ue,Iu=new No,ua=new ue;class FS extends zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new cn,this.projectionMatrix=new cn,this.projectionMatrixInverse=new cn,this.coordinateSystem=Ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(zu,Iu,ua),ua.x===1&&ua.y===1&&ua.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zu,Iu,ua.set(1,1,1)).invert()}updateWorldMatrix(t,i,s=!1){super.updateWorldMatrix(t,i,s),this.matrixWorld.decompose(zu,Iu,ua),ua.x===1&&ua.y===1&&ua.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zu,Iu,ua.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const bs=new ue,yx=new xt,Mx=new xt;class Zi extends FS{constructor(t=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=cm*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Wh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return cm*2*Math.atan(Math.tan(Wh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,s){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(bs.x,bs.y).multiplyScalar(-t/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(bs.x,bs.y).multiplyScalar(-t/bs.z)}getViewSize(t,i){return this.getViewBounds(t,yx,Mx),i.subVectors(Mx,yx)}setViewOffset(t,i,s,l,f,d){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(Wh*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,f=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const m=d.fullWidth,g=d.fullHeight;f+=d.offsetX*l/m,i-=d.offsetY*s/g,l*=d.width/m,s*=d.height/g}const h=this.filmOffset;h!==0&&(f+=t*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+l,i,i-s,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class HS extends FS{constructor(t=-1,i=1,s=1,l=-1,f=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=s,this.bottom=l,this.near=f,this.far=d,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,s,l,f,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let f=s-t,d=s+t,h=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,S=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=g*this.view.offsetX,d=f+g*this.view.width,h-=S*this.view.offsetY,m=h-S*this.view.height}this.projectionMatrix.makeOrthographic(f,d,h,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class PT extends OT{constructor(){super(new HS(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class zT extends BS{constructor(t,i){super(t,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.target=new zn,this.shadow=new PT}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const i=super.toJSON(t);return i.object.shadow=this.shadow.toJSON(),i.object.target=this.target.uuid,i}}const go=-90,vo=1;class um extends zn{constructor(t,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Zi(go,vo,t,i);l.layers=this.layers,this.add(l);const f=new Zi(go,vo,t,i);f.layers=this.layers,this.add(f);const d=new Zi(go,vo,t,i);d.layers=this.layers,this.add(d);const h=new Zi(go,vo,t,i);h.layers=this.layers,this.add(h);const m=new Zi(go,vo,t,i);m.layers=this.layers,this.add(m);const g=new Zi(go,vo,t,i);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[s,l,f,d,h,m]=i;for(const g of i)this.remove(g);if(t===Ki)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(t===Vl)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const g of i)this.add(g),g.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[f,d,h,m,g,S]=this.children,_=t.getRenderTarget(),v=t.getActiveCubeFace(),E=t.getActiveMipmapLevel(),T=t.xr.enabled;t.xr.enabled=!1;const L=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let M=!1;t.isWebGLRenderer===!0?M=t.state.buffers.depth.getReversed():M=t.reversedDepthBuffer,t.setRenderTarget(s,0,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,f),t.setRenderTarget(s,1,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,d),t.setRenderTarget(s,2,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,h),t.setRenderTarget(s,3,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,m),t.setRenderTarget(s,4,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,g),s.texture.mipmapsAutoUpdate=L,t.setRenderTarget(s,5,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,S),t.setRenderTarget(_,v,E),t.xr.enabled=T,s.texture.needsPMREMUpdate=!0}}class IT extends Zi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function bx(o,t,i,s){const l=BT(s);switch(i){case vS:return o*t;case xS:return o*t/l.components*l.byteLength;case vm:return o*t/l.components*l.byteLength;case or:return o*t*2/l.components*l.byteLength;case _m:return o*t*2/l.components*l.byteLength;case _S:return o*t*3/l.components*l.byteLength;case pa:return o*t*4/l.components*l.byteLength;case xm:return o*t*4/l.components*l.byteLength;case Xu:case Wu:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case qu:case Yu:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Up:case Pp:return Math.max(o,16)*Math.max(t,8)/4;case Lp:case Op:return Math.max(o,8)*Math.max(t,8)/2;case zp:case Ip:case Fp:case Hp:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Bp:case Qu:case Gp:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case kp:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Vp:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case jp:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case Xp:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case Wp:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case qp:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case Yp:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case Zp:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case Kp:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case Qp:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case Jp:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case $p:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case em:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case tm:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case nm:case im:case am:return Math.ceil(o/4)*Math.ceil(t/4)*16;case sm:case rm:return Math.ceil(o/4)*Math.ceil(t/4)*8;case Ju:case om:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function BT(o){switch(o){case Mi:case hS:return{byteLength:1,components:1};case kl:case pS:case va:return{byteLength:2,components:1};case mm:case gm:return{byteLength:2,components:4};case ga:case pm:case ha:return{byteLength:4,components:1};case mS:case gS:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:hm}}));typeof window<"u"&&(window.__THREE__?vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=hm);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function GS(){let o=null,t=!1,i=null,s=null;function l(f,d){s=o.requestAnimationFrame(l),i(f,d)}return{start:function(){t!==!0&&i!==null&&o!==null&&(s=o.requestAnimationFrame(l),t=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function FT(o){const t=new WeakMap;function i(h,m){const g=h.array,S=h.usage,_=g.byteLength,v=o.createBuffer();o.bindBuffer(m,v),o.bufferData(m,g,S),h.onUploadCallback();let E;if(g instanceof Float32Array)E=o.FLOAT;else if(typeof Float16Array<"u"&&g instanceof Float16Array)E=o.HALF_FLOAT;else if(g instanceof Uint16Array)h.isFloat16BufferAttribute?E=o.HALF_FLOAT:E=o.UNSIGNED_SHORT;else if(g instanceof Int16Array)E=o.SHORT;else if(g instanceof Uint32Array)E=o.UNSIGNED_INT;else if(g instanceof Int32Array)E=o.INT;else if(g instanceof Int8Array)E=o.BYTE;else if(g instanceof Uint8Array)E=o.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)E=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:v,type:E,bytesPerElement:g.BYTES_PER_ELEMENT,version:h.version,size:_}}function s(h,m,g){const S=m.array,_=m.updateRanges;if(o.bindBuffer(g,h),_.length===0)o.bufferSubData(g,0,S);else{_.sort((E,T)=>E.start-T.start);let v=0;for(let E=1;E<_.length;E++){const T=_[v],L=_[E];L.start<=T.start+T.count+1?T.count=Math.max(T.count,L.start+L.count-T.start):(++v,_[v]=L)}_.length=v+1;for(let E=0,T=_.length;E<T;E++){const L=_[E];o.bufferSubData(g,L.start*S.BYTES_PER_ELEMENT,S,L.start,L.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function f(h){h.isInterleavedBufferAttribute&&(h=h.data);const m=t.get(h);m&&(o.deleteBuffer(m.buffer),t.delete(h))}function d(h,m){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const S=t.get(h);(!S||S.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const g=t.get(h);if(g===void 0)t.set(h,i(h,m));else if(g.version<h.version){if(g.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(g.buffer,h,m),g.version=h.version}}return{get:l,remove:f,update:d}}var HT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,GT=`#ifdef USE_ALPHAHASH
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
#endif`,kT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,VT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,XT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,WT=`#ifdef USE_AOMAP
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
#endif`,qT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,YT=`#ifdef USE_BATCHING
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
#endif`,ZT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,KT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,QT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,JT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$T=`#ifdef USE_IRIDESCENCE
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
#endif`,eA=`#ifdef USE_BUMPMAP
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
#endif`,tA=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,iA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,aA=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,oA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,cA=`#define PI 3.141592653589793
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
} // validated`,uA=`vec3 transformedNormal = objectNormal;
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
#endif`,fA=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dA=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hA=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pA=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mA="gl_FragColor = linearToOutputTexel( gl_FragColor );",gA=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vA=`#ifdef USE_ENVMAP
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
#endif`,_A=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xA=`#ifdef USE_ENVMAP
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
#endif`,SA=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yA=`#ifdef USE_ENVMAP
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
#endif`,MA=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,EA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,TA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,AA=`#ifdef USE_GRADIENTMAP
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
}`,CA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,RA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,NA=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,DA=`#ifdef USE_ENVMAP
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
#endif`,LA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,UA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,OA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,PA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zA=`PhysicalMaterial material;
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
#endif`,IA=`uniform sampler2D dfgLUT;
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
}`,BA=`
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
#endif`,FA=`#if defined( RE_IndirectDiffuse )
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
#endif`,HA=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,GA=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,kA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,VA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,XA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,WA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,YA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ZA=`#if defined( USE_POINTS_UV )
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
#endif`,KA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,QA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,JA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$A=`#if defined( USE_MORPHCOLORS )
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
#endif`,e2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t2=`#ifdef USE_MORPHTARGETS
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
#endif`,n2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,a2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,s2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,l2=`#ifdef USE_NORMALMAP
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
#endif`,c2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,f2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,d2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,h2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,p2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,m2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,g2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,v2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,x2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,S2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,y2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,E2=`float getShadowMask() {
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
}`,T2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A2=`#ifdef USE_SKINNING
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
#endif`,C2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,R2=`#ifdef USE_SKINNING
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
#endif`,w2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,N2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,D2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,L2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,U2=`#ifdef USE_TRANSMISSION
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
#endif`,O2=`#ifdef USE_TRANSMISSION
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
#endif`,P2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const F2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,H2=`uniform sampler2D t2D;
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
}`,G2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k2=`uniform float backgroundBlurriness;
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
}`,V2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X2=`#include <common>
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
}`,W2=`#if DEPTH_PACKING == 3200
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
}`,q2=`#define DISTANCE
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
}`,Y2=`#define DISTANCE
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
}`,Z2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,K2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q2=`uniform float scale;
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
}`,J2=`uniform vec3 diffuse;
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
}`,$2=`#include <common>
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
}`,eC=`uniform vec3 diffuse;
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
}`,tC=`#define LAMBERT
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
}`,nC=`#define LAMBERT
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
}`,iC=`#define MATCAP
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
}`,aC=`#define MATCAP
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
}`,sC=`#define NORMAL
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
}`,rC=`#define NORMAL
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
}`,oC=`#define PHONG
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
}`,lC=`#define PHONG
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
}`,cC=`#define STANDARD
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
}`,uC=`#define STANDARD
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
}`,fC=`#define TOON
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
}`,dC=`#define TOON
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
}`,hC=`uniform float size;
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
}`,pC=`uniform vec3 diffuse;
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
}`,mC=`#include <common>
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
}`,gC=`uniform vec3 color;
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
}`,vC=`uniform float rotation;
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
}`,_C=`uniform vec3 diffuse;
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
}`,At={alphahash_fragment:HT,alphahash_pars_fragment:GT,alphamap_fragment:kT,alphamap_pars_fragment:VT,alphatest_fragment:jT,alphatest_pars_fragment:XT,aomap_fragment:WT,aomap_pars_fragment:qT,batching_pars_vertex:YT,batching_vertex:ZT,begin_vertex:KT,beginnormal_vertex:QT,bsdfs:JT,iridescence_fragment:$T,bumpmap_pars_fragment:eA,clipping_planes_fragment:tA,clipping_planes_pars_fragment:nA,clipping_planes_pars_vertex:iA,clipping_planes_vertex:aA,color_fragment:sA,color_pars_fragment:rA,color_pars_vertex:oA,color_vertex:lA,common:cA,defaultnormal_vertex:uA,displacementmap_pars_vertex:fA,displacementmap_vertex:dA,emissivemap_fragment:hA,emissivemap_pars_fragment:pA,colorspace_fragment:mA,colorspace_pars_fragment:gA,envmap_fragment:vA,envmap_common_pars_fragment:_A,envmap_pars_fragment:xA,envmap_pars_vertex:SA,envmap_physical_pars_fragment:DA,envmap_vertex:yA,fog_vertex:MA,fog_pars_vertex:bA,fog_fragment:EA,fog_pars_fragment:TA,gradientmap_pars_fragment:AA,lightmap_pars_fragment:CA,lights_lambert_fragment:RA,lights_lambert_pars_fragment:wA,lights_pars_begin:NA,lights_toon_fragment:LA,lights_toon_pars_fragment:UA,lights_phong_fragment:OA,lights_phong_pars_fragment:PA,lights_physical_fragment:zA,lights_physical_pars_fragment:IA,lights_fragment_begin:BA,lights_fragment_maps:FA,lights_fragment_end:HA,lightprobes_pars_fragment:GA,logdepthbuf_fragment:kA,logdepthbuf_pars_fragment:VA,logdepthbuf_pars_vertex:jA,logdepthbuf_vertex:XA,map_fragment:WA,map_pars_fragment:qA,map_particle_fragment:YA,map_particle_pars_fragment:ZA,metalnessmap_fragment:KA,metalnessmap_pars_fragment:QA,morphinstance_vertex:JA,morphcolor_vertex:$A,morphnormal_vertex:e2,morphtarget_pars_vertex:t2,morphtarget_vertex:n2,normal_fragment_begin:i2,normal_fragment_maps:a2,normal_pars_fragment:s2,normal_pars_vertex:r2,normal_vertex:o2,normalmap_pars_fragment:l2,clearcoat_normal_fragment_begin:c2,clearcoat_normal_fragment_maps:u2,clearcoat_pars_fragment:f2,iridescence_pars_fragment:d2,opaque_fragment:h2,packing:p2,premultiplied_alpha_fragment:m2,project_vertex:g2,dithering_fragment:v2,dithering_pars_fragment:_2,roughnessmap_fragment:x2,roughnessmap_pars_fragment:S2,shadowmap_pars_fragment:y2,shadowmap_pars_vertex:M2,shadowmap_vertex:b2,shadowmask_pars_fragment:E2,skinbase_vertex:T2,skinning_pars_vertex:A2,skinning_vertex:C2,skinnormal_vertex:R2,specularmap_fragment:w2,specularmap_pars_fragment:N2,tonemapping_fragment:D2,tonemapping_pars_fragment:L2,transmission_fragment:U2,transmission_pars_fragment:O2,uv_pars_fragment:P2,uv_pars_vertex:z2,uv_vertex:I2,worldpos_vertex:B2,background_vert:F2,background_frag:H2,backgroundCube_vert:G2,backgroundCube_frag:k2,cube_vert:V2,cube_frag:j2,depth_vert:X2,depth_frag:W2,distance_vert:q2,distance_frag:Y2,equirect_vert:Z2,equirect_frag:K2,linedashed_vert:Q2,linedashed_frag:J2,meshbasic_vert:$2,meshbasic_frag:eC,meshlambert_vert:tC,meshlambert_frag:nC,meshmatcap_vert:iC,meshmatcap_frag:aC,meshnormal_vert:sC,meshnormal_frag:rC,meshphong_vert:oC,meshphong_frag:lC,meshphysical_vert:cC,meshphysical_frag:uC,meshtoon_vert:fC,meshtoon_frag:dC,points_vert:hC,points_frag:pC,shadow_vert:mC,shadow_frag:gC,sprite_vert:vC,sprite_frag:_C},Ze={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _t}},envmap:{envMap:{value:null},envMapRotation:{value:new _t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _t},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0},uvTransform:{value:new _t}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}}},da={basic:{uniforms:ti([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.fog]),vertexShader:At.meshbasic_vert,fragmentShader:At.meshbasic_frag},lambert:{uniforms:ti([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:At.meshlambert_vert,fragmentShader:At.meshlambert_frag},phong:{uniforms:ti([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:At.meshphong_vert,fragmentShader:At.meshphong_frag},standard:{uniforms:ti([Ze.common,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.roughnessmap,Ze.metalnessmap,Ze.fog,Ze.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag},toon:{uniforms:ti([Ze.common,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.gradientmap,Ze.fog,Ze.lights,{emissive:{value:new Lt(0)}}]),vertexShader:At.meshtoon_vert,fragmentShader:At.meshtoon_frag},matcap:{uniforms:ti([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,{matcap:{value:null}}]),vertexShader:At.meshmatcap_vert,fragmentShader:At.meshmatcap_frag},points:{uniforms:ti([Ze.points,Ze.fog]),vertexShader:At.points_vert,fragmentShader:At.points_frag},dashed:{uniforms:ti([Ze.common,Ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:At.linedashed_vert,fragmentShader:At.linedashed_frag},depth:{uniforms:ti([Ze.common,Ze.displacementmap]),vertexShader:At.depth_vert,fragmentShader:At.depth_frag},normal:{uniforms:ti([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,{opacity:{value:1}}]),vertexShader:At.meshnormal_vert,fragmentShader:At.meshnormal_frag},sprite:{uniforms:ti([Ze.sprite,Ze.fog]),vertexShader:At.sprite_vert,fragmentShader:At.sprite_frag},background:{uniforms:{uvTransform:{value:new _t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:At.background_vert,fragmentShader:At.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _t}},vertexShader:At.backgroundCube_vert,fragmentShader:At.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:At.cube_vert,fragmentShader:At.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:At.equirect_vert,fragmentShader:At.equirect_frag},distance:{uniforms:ti([Ze.common,Ze.displacementmap,{referencePosition:{value:new ue},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:At.distance_vert,fragmentShader:At.distance_frag},shadow:{uniforms:ti([Ze.lights,Ze.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:At.shadow_vert,fragmentShader:At.shadow_frag}};da.physical={uniforms:ti([da.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _t},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _t},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _t},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _t},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _t},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _t}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag};const Bu={r:0,b:0,g:0},xC=new cn,kS=new _t;kS.set(-1,0,0,0,1,0,0,0,1);function SC(o,t,i,s,l,f){const d=new Lt(0);let h=l===!0?0:1,m,g,S=null,_=0,v=null;function E(A){let z=A.isScene===!0?A.background:null;if(z&&z.isTexture){const D=A.backgroundBlurriness>0;z=t.get(z,D)}return z}function T(A){let z=!1;const D=E(A);D===null?M(d,h):D&&D.isColor&&(M(D,1),z=!0);const I=o.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,f):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,f),(o.autoClear||z)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function L(A,z){const D=E(z);D&&D.isCubeTexture?(g===void 0&&(g=new ut(new wt(1,1,1),new lr({name:"BackgroundCubeMaterial",uniforms:wo(da.backgroundCube.uniforms),vertexShader:da.backgroundCube.vertexShader,fragmentShader:da.backgroundCube.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(I,O,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(g)),g.material.uniforms.envMap.value=D,g.material.uniforms.backgroundBlurriness.value=z.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(xC.makeRotationFromEuler(z.backgroundRotation)).transpose(),D.isRenderTargetTexture===!1&&g.material.uniforms.backgroundRotation.value.premultiply(kS),g.material.toneMapped=Bt.getTransfer(D.colorSpace)!==$t,(S!==D||_!==D.version||v!==o.toneMapping)&&(g.material.needsUpdate=!0,S=D,_=D.version,v=o.toneMapping),g.layers.enableAll(),A.unshift(g,g.geometry,g.material,0,0,null)):D&&D.isTexture&&(m===void 0&&(m=new ut(new ql(2,2),new lr({name:"BackgroundMaterial",uniforms:wo(da.background.uniforms),vertexShader:da.background.vertexShader,fragmentShader:da.background.fragmentShader,side:rr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(m)),m.material.uniforms.t2D.value=D,m.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,m.material.toneMapped=Bt.getTransfer(D.colorSpace)!==$t,D.matrixAutoUpdate===!0&&D.updateMatrix(),m.material.uniforms.uvTransform.value.copy(D.matrix),(S!==D||_!==D.version||v!==o.toneMapping)&&(m.material.needsUpdate=!0,S=D,_=D.version,v=o.toneMapping),m.layers.enableAll(),A.unshift(m,m.geometry,m.material,0,0,null))}function M(A,z){A.getRGB(Bu,IS(o)),i.buffers.color.setClear(Bu.r,Bu.g,Bu.b,z,f)}function y(){g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return d},setClearColor:function(A,z=1){d.set(A),h=z,M(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(A){h=A,M(d,h)},render:T,addToRenderList:L,dispose:y}}function yC(o,t){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=v(null);let f=l,d=!1;function h(X,k,oe,V,ee){let q=!1;const W=_(X,V,oe,k);f!==W&&(f=W,g(f.object)),q=E(X,V,oe,ee),q&&T(X,V,oe,ee),ee!==null&&t.update(ee,o.ELEMENT_ARRAY_BUFFER),(q||d)&&(d=!1,D(X,k,oe,V),ee!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(ee).buffer))}function m(){return o.createVertexArray()}function g(X){return o.bindVertexArray(X)}function S(X){return o.deleteVertexArray(X)}function _(X,k,oe,V){const ee=V.wireframe===!0;let q=s[k.id];q===void 0&&(q={},s[k.id]=q);const W=X.isInstancedMesh===!0?X.id:0;let se=q[W];se===void 0&&(se={},q[W]=se);let K=se[oe.id];K===void 0&&(K={},se[oe.id]=K);let re=K[ee];return re===void 0&&(re=v(m()),K[ee]=re),re}function v(X){const k=[],oe=[],V=[];for(let ee=0;ee<i;ee++)k[ee]=0,oe[ee]=0,V[ee]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:oe,attributeDivisors:V,object:X,attributes:{},index:null}}function E(X,k,oe,V){const ee=f.attributes,q=k.attributes;let W=0;const se=oe.getAttributes();for(const K in se)if(se[K].location>=0){const _e=ee[K];let Oe=q[K];if(Oe===void 0&&(K==="instanceMatrix"&&X.instanceMatrix&&(Oe=X.instanceMatrix),K==="instanceColor"&&X.instanceColor&&(Oe=X.instanceColor)),_e===void 0||_e.attribute!==Oe||Oe&&_e.data!==Oe.data)return!0;W++}return f.attributesNum!==W||f.index!==V}function T(X,k,oe,V){const ee={},q=k.attributes;let W=0;const se=oe.getAttributes();for(const K in se)if(se[K].location>=0){let _e=q[K];_e===void 0&&(K==="instanceMatrix"&&X.instanceMatrix&&(_e=X.instanceMatrix),K==="instanceColor"&&X.instanceColor&&(_e=X.instanceColor));const Oe={};Oe.attribute=_e,_e&&_e.data&&(Oe.data=_e.data),ee[K]=Oe,W++}f.attributes=ee,f.attributesNum=W,f.index=V}function L(){const X=f.newAttributes;for(let k=0,oe=X.length;k<oe;k++)X[k]=0}function M(X){y(X,0)}function y(X,k){const oe=f.newAttributes,V=f.enabledAttributes,ee=f.attributeDivisors;oe[X]=1,V[X]===0&&(o.enableVertexAttribArray(X),V[X]=1),ee[X]!==k&&(o.vertexAttribDivisor(X,k),ee[X]=k)}function A(){const X=f.newAttributes,k=f.enabledAttributes;for(let oe=0,V=k.length;oe<V;oe++)k[oe]!==X[oe]&&(o.disableVertexAttribArray(oe),k[oe]=0)}function z(X,k,oe,V,ee,q,W){W===!0?o.vertexAttribIPointer(X,k,oe,ee,q):o.vertexAttribPointer(X,k,oe,V,ee,q)}function D(X,k,oe,V){L();const ee=V.attributes,q=oe.getAttributes(),W=k.defaultAttributeValues;for(const se in q){const K=q[se];if(K.location>=0){let re=ee[se];if(re===void 0&&(se==="instanceMatrix"&&X.instanceMatrix&&(re=X.instanceMatrix),se==="instanceColor"&&X.instanceColor&&(re=X.instanceColor)),re!==void 0){const _e=re.normalized,Oe=re.itemSize,Je=t.get(re);if(Je===void 0)continue;const U=Je.buffer,P=Je.type,ve=Je.bytesPerElement,Re=P===o.INT||P===o.UNSIGNED_INT||re.gpuType===pm;if(re.isInterleavedBufferAttribute){const me=re.data,Ue=me.isInterleavedBuffer===!0?me.stride:me.itemSize,te=re.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let ae=0;ae<K.locationSize;ae++)y(K.location+ae,me.meshPerAttribute);X.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let ae=0;ae<K.locationSize;ae++)M(K.location+ae);o.bindBuffer(o.ARRAY_BUFFER,U);for(let ae=0;ae<K.locationSize;ae++)z(K.location+ae,Oe/K.locationSize,P,_e,Ue*ve,(te+Oe/K.locationSize*ae)*ve,Re)}else{if(re.isInstancedBufferAttribute){for(let me=0;me<K.locationSize;me++)y(K.location+me,re.meshPerAttribute);X.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let me=0;me<K.locationSize;me++)M(K.location+me);o.bindBuffer(o.ARRAY_BUFFER,U);for(let me=0;me<K.locationSize;me++)z(K.location+me,Oe/K.locationSize,P,_e,Oe*ve,Oe/K.locationSize*me*ve,Re)}}else if(W!==void 0){const _e=W[se];if(_e!==void 0)switch(_e.length){case 2:o.vertexAttrib2fv(K.location,_e);break;case 3:o.vertexAttrib3fv(K.location,_e);break;case 4:o.vertexAttrib4fv(K.location,_e);break;default:o.vertexAttrib1fv(K.location,_e)}}}}A()}function I(){H();for(const X in s){const k=s[X];for(const oe in k){const V=k[oe];for(const ee in V){const q=V[ee];for(const W in q)S(q[W].object),delete q[W];delete V[ee]}}delete s[X]}}function O(X){if(s[X.id]===void 0)return;const k=s[X.id];for(const oe in k){const V=k[oe];for(const ee in V){const q=V[ee];for(const W in q)S(q[W].object),delete q[W];delete V[ee]}}delete s[X.id]}function b(X){for(const k in s){const oe=s[k];for(const V in oe){const ee=oe[V];if(ee[X.id]===void 0)continue;const q=ee[X.id];for(const W in q)S(q[W].object),delete q[W];delete ee[X.id]}}}function w(X){for(const k in s){const oe=s[k],V=X.isInstancedMesh===!0?X.id:0,ee=oe[V];if(ee!==void 0){for(const q in ee){const W=ee[q];for(const se in W)S(W[se].object),delete W[se];delete ee[q]}delete oe[V],Object.keys(oe).length===0&&delete s[k]}}}function H(){F(),d=!0,f!==l&&(f=l,g(f.object))}function F(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:H,resetDefaultState:F,dispose:I,releaseStatesOfGeometry:O,releaseStatesOfObject:w,releaseStatesOfProgram:b,initAttributes:L,enableAttribute:M,disableUnusedAttributes:A}}function MC(o,t,i){let s;function l(m){s=m}function f(m,g){o.drawArrays(s,m,g),i.update(g,s,1)}function d(m,g,S){S!==0&&(o.drawArraysInstanced(s,m,g,S),i.update(g,s,S))}function h(m,g,S){if(S===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,g,0,S);let v=0;for(let E=0;E<S;E++)v+=g[E];i.update(v,s,1)}this.setMode=l,this.render=f,this.renderInstances=d,this.renderMultiDraw=h}function bC(o,t,i,s){let l;function f(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");l=o.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(b){return!(b!==pa&&s.convert(b)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(b){const w=b===va&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Mi&&b!==ha&&!w&&s.convert(b)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function m(b){if(b==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=i.precision!==void 0?i.precision:"highp";const S=m(g);S!==g&&(vt("WebGLRenderer:",g,"not supported, using",S,"instead."),g=S);const _=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),v=i.logarithmicDepthBuffer===!0&&_===!1;i.reversedDepthBuffer===!0&&_===!1&&vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&_===!0&&vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const E=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),L=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),y=o.getParameter(o.MAX_VERTEX_ATTRIBS),A=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),z=o.getParameter(o.MAX_VARYING_VECTORS),D=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),I=o.getParameter(o.MAX_SAMPLES),O=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:m,textureFormatReadable:d,textureTypeReadable:h,precision:g,logarithmicDepthBuffer:v,reversedDepthBuffer:_,maxTextures:E,maxVertexTextures:T,maxTextureSize:L,maxCubemapSize:M,maxAttributes:y,maxVertexUniforms:A,maxVaryings:z,maxFragmentUniforms:D,maxSamples:I,samples:O}}function EC(o){const t=this;let i=null,s=0,l=!1,f=!1;const d=new Es,h=new _t,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(_,v){const E=_.length!==0||v||s!==0||l;return l=v,s=_.length,E},this.beginShadows=function(){f=!0,S(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(_,v){i=S(_,v,0)},this.setState=function(_,v,E){const T=_.clippingPlanes,L=_.clipIntersection,M=_.clipShadows,y=o.get(_);if(!l||T===null||T.length===0||f&&!M)f?S(null):g();else{const A=f?0:s,z=A*4;let D=y.clippingState||null;m.value=D,D=S(T,v,z,E);for(let I=0;I!==z;++I)D[I]=i[I];y.clippingState=D,this.numIntersection=L?this.numPlanes:0,this.numPlanes+=A}};function g(){m.value!==i&&(m.value=i,m.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function S(_,v,E,T){const L=_!==null?_.length:0;let M=null;if(L!==0){if(M=m.value,T!==!0||M===null){const y=E+L*4,A=v.matrixWorldInverse;h.getNormalMatrix(A),(M===null||M.length<y)&&(M=new Float32Array(y));for(let z=0,D=E;z!==L;++z,D+=4)d.copy(_[z]).applyMatrix4(A,h),d.normal.toArray(M,D),M[D+3]=d.constant}m.value=M,m.needsUpdate=!0}return t.numPlanes=L,t.numIntersection=0,M}}class Cm extends ma{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const s={width:t,height:t,depth:1},l=[s,s,s,s,s,s];this.texture=new OS(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new wt(5,5,5),f=new lr({name:"CubemapFromEquirect",uniforms:wo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ci,blending:bo});f.uniforms.tEquirect.value=i;const d=new ut(l,f),h=i.minFilter;return i.minFilter===Cs&&(i.minFilter=li),new um(1,10,this).update(t,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(t,i=!0,s=!0,l=!0){const f=t.getRenderTarget();for(let d=0;d<6;d++)t.setRenderTarget(this,d),t.clear(i,s,l);t.setRenderTarget(f)}}const Ex=256,TC=3,AC=20,VS=256,jS=16,CC=3,RC=new ue,wC=new Lt;class sf{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new um(1,10,null),this._boxMesh=new ut(new wt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,s=.1,l=100,f={}){const{size:d=256,position:h=RC}=f,m=this._renderer;this._setSize(d);const g=this._allocateTarget(),S=this._getSourceTarget(!0);i>0&&(S.texture.mipmapsAutoUpdate=!1);const _=m.autoClear,v=m.autoClearColor,E=m.autoClearDepth,T=m.autoClearStencil,L=t.background;m.autoClear=!0,m.autoClearColor=!0,m.autoClearDepth=!0,m.autoClearStencil=!0,L===null&&(t.background=m.getClearColor(wC));const M=new um(s,l,S);return M.position.copy(h),M.update(m,t),m.autoClear=_,m.autoClearColor=v,m.autoClearDepth=E,m.autoClearStencil=T,t.background=L,i>0&&(S.texture.mipmapsAutoUpdate=!0,this._blur(g,i)),this._applyPMREM(g),g}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ax(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(Ex,JE(t))}_fromTexture(t,i){t.mapping===Ao||t.mapping===Gl?this._setSize(t.image.length===0?Ex:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const s=i||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(s),s}_allocateTarget(){const t=this._cubeSize,i=Tx(t,!1,!1),s=Math.log2(t)-TC;for(let l=0;l<=s;l++)i.texture.mipmaps.push({width:t>>l,height:t>>l});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){const i=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==i||t&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=Tx(i,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,i,s){const l=this._boxMesh,f=this._cubeCamera;l.material=s,f.renderTarget=t,f.activeMipmapLevel=i;const d=t.width>>i;t.viewport.set(0,0,d,d),f.update(this._renderer,l),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let i;t.mapping===Ao||t.mapping===Gl?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cx()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ax()),i=this._equirectMaterial),i.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=NC(),this._integrationMaterial=DC());const i=this._cubeSize,s=t.texture.mipmaps.length-1,l=this._ggxMaterial.uniforms;l.envMap.value=this._sourceTarget.texture;const f=this._integrationMaterial.uniforms;f.envMap.value=this._sourceTarget.texture,f.sourceLod.value=Math.log2(i/jS);for(let d=0;d<=s;d++){const h=sf.lodToRoughness(d,s);if(d>s-CC)f.roughness.value=h,this._renderCube(t,d,this._integrationMaterial);else{const m=h>0?Math.log2(i)+.5*Math.log2(6/(VS*Math.pow(h,4)))+.5:0;l.roughness.value=h,l.lodBias.value=m,this._renderCube(t,d,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=LC());const s=this._blurMaterial,l=s.uniforms,f=this._sourceTarget;l.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,l.envMap.value=f.texture,this._renderCube(t,0,s),l.envMap.value=t.texture,this._renderCube(f,0,s)}}function Tx(o,t,i){return new Cm(o,{minFilter:Cs,generateMipmaps:t,type:va,colorSpace:$u,depthBuffer:i})}function Yl(o,t,i){return new lr({name:o,uniforms:t,vertexShader:At.cube_vert,fragmentShader:i,side:ci,blending:bo,depthTest:!1,depthWrite:!1})}function NC(){return Yl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${VS}u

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
	`)}function DC(){return Yl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jS}},`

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
	`)}function LC(){return Yl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${AC}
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
	`)}function Ax(){return Yl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Cx(){return Yl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function UC(o){let t=new WeakMap,i=new WeakMap,s=null;function l(v,E=!1){return v==null?null:E?d(v):f(v)}function f(v){if(v&&v.isTexture){const E=v.mapping;if(E===kh||E===Vh)if(t.has(v)){const T=t.get(v).texture;return h(T,v.mapping)}else{const T=v.image;if(T&&T.height>0){const L=new Cm(T.height);return L.fromEquirectangularTexture(o,v),t.set(v,L),v.addEventListener("dispose",g),h(L.texture,v.mapping)}else return null}}return v}function d(v){if(v&&v.isTexture&&v.isPMREMTexture!==!0){const E=v.mapping,T=E===kh||E===Vh,L=E===Ao||E===Gl;if(T||L){let M=i.get(v);const y=M!==void 0?M.texture.pmremVersion:0;if(v.isRenderTargetTexture&&v.pmremVersion!==y)return s===null&&(s=new sf(o)),M=T?s.fromEquirectangular(v,M):s.fromCubemap(v,M),M.texture.pmremVersion=v.pmremVersion,i.set(v,M),M.texture;if(M!==void 0)return M.texture;{const A=v.image;return T&&A&&A.height>0||L&&A&&m(A)?(s===null&&(s=new sf(o)),M=T?s.fromEquirectangular(v):s.fromCubemap(v),M.texture.pmremVersion=v.pmremVersion,i.set(v,M),v.addEventListener("dispose",S),M.texture):null}}}return v}function h(v,E){return E===kh?v.mapping=Ao:E===Vh&&(v.mapping=Gl),v}function m(v){let E=0;const T=6;for(let L=0;L<T;L++)v[L]!==void 0&&E++;return E===T}function g(v){const E=v.target;E.removeEventListener("dispose",g);const T=t.get(E);T!==void 0&&(t.delete(E),T.dispose())}function S(v){const E=v.target;E.removeEventListener("dispose",S);const T=i.get(E);T!==void 0&&(i.delete(E),T.dispose())}function _(){t=new WeakMap,i=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:l,dispose:_}}function OC(o){const t={};function i(s){if(t[s]!==void 0)return t[s];const l=o.getExtension(s);return t[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Zu("WebGLRenderer: "+s+" extension not supported."),l}}}function PC(o,t,i,s){const l={},f=new WeakMap,d=new FinalizationRegistry(T=>delete l[T]);function h(T){m(T.target)}function m(T){T.index!==null&&t.remove(T.index);for(const M in T.attributes)t.remove(T.attributes[M]);T.removeEventListener("dispose",h),delete l[T.id],d.unregister(T);const L=f.get(T);L&&(t.remove(L),f.delete(T)),s.releaseStatesOfGeometry(T),T.isInstancedBufferGeometry===!0&&delete T._maxInstanceCount,i.memory.geometries--}function g(T,L){return l[L.id]!==void 0||(L.addEventListener("dispose",h),l[L.id]=new WeakRef(L),d.register(L,L.id,L),i.memory.geometries++),L}function S(T){const L=T.attributes;for(const M in L)t.update(L[M],o.ARRAY_BUFFER)}function _(T){const L=T.index,M=T.attributes.position;let y=0;if(M===void 0)return;const A=L!==null?L.array.length:M.array.length/3-1,z=M.count>=65535?DS:NS,D=new z(Math.ceil(A/3)*6,1),I=D.array;if(L!==null){const b=L.array;y=L.version;for(let w=0,H=0;w<A;w+=3){const F=b[w+0],X=b[w+1],k=b[w+2];I[H++]=F,I[H++]=X,I[H++]=X,I[H++]=k,I[H++]=k,I[H++]=F}}else{y=M.version;for(let b=0,w=0;b<A;b+=3){const H=b+0,F=b+1,X=b+2;I[w++]=H,I[w++]=F,I[w++]=F,I[w++]=X,I[w++]=X,I[w++]=H}}D.version=y;const O=f.get(T);O&&t.remove(O),f.set(T,D)}function v(T){const L=f.get(T);if(L){const M=T.index;M!==null&&L.version<M.version&&_(T)}else _(T);return f.get(T)}function E(){for(const T in l){const L=l[T].deref();L!==void 0&&m(L)}}return{get:g,update:S,getWireframeAttribute:v,dispose:E}}function zC(o,t,i){let s;function l(_){s=_}let f,d;function h(_){f=_.type,d=_.bytesPerElement}function m(_,v){o.drawElements(s,v,f,_*d),i.update(v,s,1)}function g(_,v,E){E!==0&&(o.drawElementsInstanced(s,v,f,_*d,E),i.update(v,s,E))}function S(_,v,E){if(E===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,v,0,f,_,0,E);let L=0;for(let M=0;M<E;M++)L+=v[M];i.update(L,s,1)}this.setMode=l,this.setIndex=h,this.render=m,this.renderInstances=g,this.renderMultiDraw=S}function IC(o){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,d,h){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=h*(f/3);break;case o.LINES:i.lines+=h*(f/2);break;case o.LINE_STRIP:i.lines+=h*(f-1);break;case o.LINE_LOOP:i.lines+=h*f;break;case o.POINTS:i.points+=h*f;break;default:kt("WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:s}}function BC(o,t,i){const s=new WeakMap,l=new pn;function f(d,h,m){const g=d.morphTargetInfluences,S=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=S!==void 0?S.length:0;let v=s.get(h);if(v===void 0||v.count!==_){let F=function(){w.dispose(),s.delete(h),h.removeEventListener("dispose",F)};var E=F;v!==void 0&&v.texture.dispose();const T=h.morphAttributes.position!==void 0,L=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,y=h.morphAttributes.position||[],A=h.morphAttributes.normal||[],z=h.morphAttributes.color||[];let D=0;T===!0&&(D=1),L===!0&&(D=2),M===!0&&(D=3);let I=h.attributes.position.count*D,O=1;I>t.maxTextureSize&&(O=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);const b=new Float32Array(I*O*4*_),w=new CS(b,I,O,_);w.type=ha,w.needsUpdate=!0;const H=D*4;for(let X=0;X<_;X++){const k=y[X],oe=A[X],V=z[X],ee=I*O*4*X;for(let q=0;q<k.count;q++){const W=q*H;T===!0&&(l.fromBufferAttribute(k,q),b[ee+W+0]=l.x,b[ee+W+1]=l.y,b[ee+W+2]=l.z,b[ee+W+3]=0),L===!0&&(l.fromBufferAttribute(oe,q),b[ee+W+4]=l.x,b[ee+W+5]=l.y,b[ee+W+6]=l.z,b[ee+W+7]=0),M===!0&&(l.fromBufferAttribute(V,q),b[ee+W+8]=l.x,b[ee+W+9]=l.y,b[ee+W+10]=l.z,b[ee+W+11]=V.itemSize===4?l.w:1)}}v={count:_,texture:w,size:new xt(I,O)},s.set(h,v),h.addEventListener("dispose",F)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)m.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let T=0;for(let M=0;M<g.length;M++)T+=g[M];const L=h.morphTargetsRelative?1:1-T;m.getUniforms().setValue(o,"morphTargetBaseInfluence",L),m.getUniforms().setValue(o,"morphTargetInfluences",g)}m.getUniforms().setValue(o,"morphTargetsTexture",v.texture,i),m.getUniforms().setValue(o,"morphTargetsTextureSize",v.size)}return{update:f}}function FC(o,t,i,s,l){let f=new WeakMap;function d(g){const S=l.render.frame,_=g.geometry,v=t.get(g,_);if(f.get(v)!==S&&(t.update(v),f.set(v,S)),g.isInstancedMesh&&(g.hasEventListener("dispose",m)===!1&&g.addEventListener("dispose",m),f.get(g)!==S&&(i.update(g.instanceMatrix,o.ARRAY_BUFFER),g.instanceColor!==null&&i.update(g.instanceColor,o.ARRAY_BUFFER),f.set(g,S))),g.isSkinnedMesh){const E=g.skeleton;f.get(E)!==S&&(E.update(),f.set(E,S))}return v}function h(){f=new WeakMap}function m(g){const S=g.target;S.removeEventListener("dispose",m),s.releaseStatesOfObject(S),i.remove(S.instanceMatrix),S.instanceColor!==null&&i.remove(S.instanceColor)}return{update:d,dispose:h}}const HC={[sS]:"LINEAR_TONE_MAPPING",[rS]:"REINHARD_TONE_MAPPING",[oS]:"CINEON_TONE_MAPPING",[lS]:"ACES_FILMIC_TONE_MAPPING",[uS]:"AGX_TONE_MAPPING",[fS]:"NEUTRAL_TONE_MAPPING",[cS]:"CUSTOM_TONE_MAPPING"};function GC(o,t,i,s,l,f){const d=new ma(t,i,{type:o,depthBuffer:l,stencilBuffer:f,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let h=null,m=null,g=null;const S=new Ji;S.setAttribute("position",new In([-1,3,0,-1,-1,0,3,-1,0],3)),S.setAttribute("uv",new In([0,2,0,0,2,0],2));const _=new NT({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),v=new ut(S,_),E=new HS(-1,1,1,-1,0,1);let T=null,L=null,M=!1,y,A=null,z=[],D=!1;this.setSize=function(I,O){d.setSize(I,O),h!==null&&h.setSize(I,O),m!==null&&m.setSize(I,O);for(let b=0;b<z.length;b++){const w=z[b];w.setSize&&w.setSize(I,O)}},this.setEffects=function(I){z=I,D=z.length>0&&z[0].isRenderPass===!0;const O=d.width,b=d.height;z.length>0&&h===null&&(h=new ma(O,b,{type:va,depthBuffer:!1,stencilBuffer:!1}),m=new ma(O,b,{type:va,depthBuffer:!1,stencilBuffer:!1}));const w=l===!0&&z.some(H=>H.needsDepthTexture===!0);w!==(d.depthTexture!==null)&&(w===!0&&g===null&&(g=new Ro(O,b),f===!0&&(g.format=Rs,g.type=Co)),d.dispose(),d.depthTexture=w?g:null,d.resolveDepthBuffer=w,d.storeMultisampledDepthBuffer=w);for(let H=0;H<z.length;H++){const F=z[H];F.setSize&&F.setSize(O,b),w&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(g)}},this.begin=function(I,O){if(M||I.toneMapping===Ga&&z.length===0)return!1;if(A=O,O!==null){const b=O.width,w=O.height;(d.width!==b||d.height!==w)&&this.setSize(b,w)}return D===!1&&I.setRenderTarget(d),y=I.toneMapping,I.toneMapping=Ga,!0},this.hasRenderPass=function(){return D},this.end=function(I,O){I.toneMapping=y,M=!0;let b=d,w=h;for(let H=0;H<z.length;H++){const F=z[H];F.enabled!==!1&&(F.render(I,w,b,O),F.needsSwap!==!1&&(b=w,w=w===h?m:h))}if(T!==I.outputColorSpace||L!==I.toneMapping){T=I.outputColorSpace,L=I.toneMapping,_.defines={},Bt.getTransfer(T)===$t&&(_.defines.SRGB_TRANSFER="");const H=HC[L];H&&(_.defines[H]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=b.texture,I.setRenderTarget(A),I.render(v,E),A=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){d.dispose(),h!==null&&h.dispose(),m!==null&&m.dispose(),S.dispose(),_.dispose()}}const XS=new Zn,WS=new Ro(1,1),qS=new PS(1),YS=new CS,ZS=new aT,KS=new OS,Rx=[],wx=[],Nx=new Float32Array(16),Dx=new Float32Array(9),Lx=new Float32Array(4);function Lo(o,t,i){const s=o[0];if(s<=0||s>0)return o;const l=t*i;let f=Rx[l];if(f===void 0&&(f=new Float32Array(l),Rx[l]=f),t!==0){s.toArray(f,0);for(let d=1,h=0;d!==t;++d)h+=i,o[d].toArray(f,h)}return f}function Cn(o,t){if(o.length!==t.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==t[i])return!1;return!0}function Rn(o,t){for(let i=0,s=t.length;i<s;i++)o[i]=t[i]}function cf(o,t){let i=wx[t];i===void 0&&(i=new Int32Array(t),wx[t]=i);for(let s=0;s!==t;++s)i[s]=o.allocateTextureUnit();return i}function kC(o,t){const i=this.cache;i[0]!==t&&(o.uniform1f(this.addr,t),i[0]=t)}function VC(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Cn(i,t))return;o.uniform2fv(this.addr,t),Rn(i,t)}}function jC(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Cn(i,t))return;o.uniform3fv(this.addr,t),Rn(i,t)}}function XC(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Cn(i,t))return;o.uniform4fv(this.addr,t),Rn(i,t)}}function WC(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(Cn(i,t))return;o.uniformMatrix2fv(this.addr,!1,t),Rn(i,t)}else{if(Cn(i,s))return;Lx.set(s),o.uniformMatrix2fv(this.addr,!1,Lx),Rn(i,s)}}function qC(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(Cn(i,t))return;o.uniformMatrix3fv(this.addr,!1,t),Rn(i,t)}else{if(Cn(i,s))return;Dx.set(s),o.uniformMatrix3fv(this.addr,!1,Dx),Rn(i,s)}}function YC(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(Cn(i,t))return;o.uniformMatrix4fv(this.addr,!1,t),Rn(i,t)}else{if(Cn(i,s))return;Nx.set(s),o.uniformMatrix4fv(this.addr,!1,Nx),Rn(i,s)}}function ZC(o,t){const i=this.cache;i[0]!==t&&(o.uniform1i(this.addr,t),i[0]=t)}function KC(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Cn(i,t))return;o.uniform2iv(this.addr,t),Rn(i,t)}}function QC(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Cn(i,t))return;o.uniform3iv(this.addr,t),Rn(i,t)}}function JC(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Cn(i,t))return;o.uniform4iv(this.addr,t),Rn(i,t)}}function $C(o,t){const i=this.cache;i[0]!==t&&(o.uniform1ui(this.addr,t),i[0]=t)}function e3(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Cn(i,t))return;o.uniform2uiv(this.addr,t),Rn(i,t)}}function t3(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Cn(i,t))return;o.uniform3uiv(this.addr,t),Rn(i,t)}}function n3(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Cn(i,t))return;o.uniform4uiv(this.addr,t),Rn(i,t)}}function uf(o){return o.version===0&&(o.compareFunction=MS,o.needsUpdate=!0),o}function i3(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let f;this.type===o.SAMPLER_2D_SHADOW?f=uf(WS):f=XS,i.setTexture2D(t||f,l)}function a3(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(t||ZS,l)}function s3(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let f;this.type===o.SAMPLER_CUBE_SHADOW?f=uf(qS):f=KS,i.setTextureCube(t||f,l)}function r3(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(t||YS,l)}function o3(o){switch(o){case 5126:return kC;case 35664:return VC;case 35665:return jC;case 35666:return XC;case 35674:return WC;case 35675:return qC;case 35676:return YC;case 5124:case 35670:return ZC;case 35667:case 35671:return KC;case 35668:case 35672:return QC;case 35669:case 35673:return JC;case 5125:return $C;case 36294:return e3;case 36295:return t3;case 36296:return n3;case 35678:case 36198:case 36298:case 36306:case 35682:return i3;case 35679:case 36299:case 36307:return a3;case 35680:case 36300:case 36308:case 36293:return s3;case 36289:case 36303:case 36311:case 36292:return r3}}function l3(o,t){o.uniform1fv(this.addr,t)}function c3(o,t){const i=Lo(t,this.size,2);o.uniform2fv(this.addr,i)}function u3(o,t){const i=Lo(t,this.size,3);o.uniform3fv(this.addr,i)}function f3(o,t){const i=Lo(t,this.size,4);o.uniform4fv(this.addr,i)}function d3(o,t){const i=Lo(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function h3(o,t){const i=Lo(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function p3(o,t){const i=Lo(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function m3(o,t){o.uniform1iv(this.addr,t)}function g3(o,t){o.uniform2iv(this.addr,t)}function v3(o,t){o.uniform3iv(this.addr,t)}function _3(o,t){o.uniform4iv(this.addr,t)}function x3(o,t){o.uniform1uiv(this.addr,t)}function S3(o,t){o.uniform2uiv(this.addr,t)}function y3(o,t){o.uniform3uiv(this.addr,t)}function M3(o,t){o.uniform4uiv(this.addr,t)}function b3(o,t,i){const s=this.cache,l=t.length,f=cf(i,l);Cn(s,f)||(o.uniform1iv(this.addr,f),Rn(s,f));let d;this.type===o.SAMPLER_2D_SHADOW?d=uf(WS):d=XS;for(let h=0;h!==l;++h)i.setTexture2D(t[h]||d,f[h])}function E3(o,t,i){const s=this.cache,l=t.length,f=cf(i,l);Cn(s,f)||(o.uniform1iv(this.addr,f),Rn(s,f));for(let d=0;d!==l;++d)i.setTexture3D(t[d]||ZS,f[d])}function T3(o,t,i){const s=this.cache,l=t.length,f=cf(i,l);Cn(s,f)||(o.uniform1iv(this.addr,f),Rn(s,f));let d;this.type===o.SAMPLER_CUBE_SHADOW?d=uf(qS):d=KS;for(let h=0;h!==l;++h)i.setTextureCube(t[h]||d,f[h])}function A3(o,t,i){const s=this.cache,l=t.length,f=cf(i,l);Cn(s,f)||(o.uniform1iv(this.addr,f),Rn(s,f));for(let d=0;d!==l;++d)i.setTexture2DArray(t[d]||YS,f[d])}function C3(o){switch(o){case 5126:return l3;case 35664:return c3;case 35665:return u3;case 35666:return f3;case 35674:return d3;case 35675:return h3;case 35676:return p3;case 5124:case 35670:return m3;case 35667:case 35671:return g3;case 35668:case 35672:return v3;case 35669:case 35673:return _3;case 5125:return x3;case 36294:return S3;case 36295:return y3;case 36296:return M3;case 35678:case 36198:case 36298:case 36306:case 35682:return b3;case 35679:case 36299:case 36307:return E3;case 35680:case 36300:case 36308:case 36293:return T3;case 36289:case 36303:case 36311:case 36292:return A3}}class R3{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.setValue=o3(i.type)}}class w3{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=C3(i.type)}}class N3{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,s){const l=this.seq;for(let f=0,d=l.length;f!==d;++f){const h=l[f];h.setValue(t,i[h.id],s)}}}const gp=/(\w+)(\])?(\[|\.)?/g;function Ux(o,t){o.seq.push(t),o.map[t.id]=t}function D3(o,t,i){const s=o.name,l=s.length;for(gp.lastIndex=0;;){const f=gp.exec(s),d=gp.lastIndex;let h=f[1];const m=f[2]==="]",g=f[3];if(m&&(h=h|0),g===void 0||g==="["&&d+2===l){Ux(i,g===void 0?new R3(h,o,t):new w3(h,o,t));break}else{let _=i.map[h];_===void 0&&(_=new N3(h),Ux(i,_)),i=_}}}class Ku{constructor(t,i){this.seq=[],this.map={};const s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let d=0;d<s;++d){const h=t.getActiveUniform(i,d),m=t.getUniformLocation(i,h.name);D3(h,m,this)}const l=[],f=[];for(const d of this.seq)d.type===t.SAMPLER_2D_SHADOW||d.type===t.SAMPLER_CUBE_SHADOW||d.type===t.SAMPLER_2D_ARRAY_SHADOW?l.push(d):f.push(d);l.length>0&&(this.seq=l.concat(f))}setValue(t,i,s,l){const f=this.map[i];f!==void 0&&f.setValue(t,s,l)}setOptional(t,i,s){const l=i[s];l!==void 0&&this.setValue(t,s,l)}static upload(t,i,s,l){for(let f=0,d=i.length;f!==d;++f){const h=i[f],m=s[h.id];m.needsUpdate!==!1&&h.setValue(t,m.value,l)}}static seqWithValue(t,i){const s=[];for(let l=0,f=t.length;l!==f;++l){const d=t[l];d.id in i&&s.push(d)}return s}}function Ox(o,t,i){const s=o.createShader(t);return o.shaderSource(s,i),o.compileShader(s),s}const L3=37297;let U3=0;function O3(o,t){const i=o.split(`
`),s=[],l=Math.max(t-6,0),f=Math.min(t+6,i.length);for(let d=l;d<f;d++){const h=d+1;s.push(`${h===t?">":" "} ${h}: ${i[d]}`)}return s.join(`
`)}const Px=new _t;function P3(o){Bt._getMatrix(Px,Bt.workingColorSpace,o);const t=`mat3( ${Px.elements.map(i=>i.toFixed(4))} )`;switch(Bt.getTransfer(o)){case ef:return[t,"LinearTransferOETF"];case $t:return[t,"sRGBTransferOETF"];default:return vt("WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function zx(o,t,i){const s=o.getShaderParameter(t,o.COMPILE_STATUS),f=(o.getShaderInfoLog(t)||"").trim();if(s&&f==="")return"";const d=/ERROR: 0:(\d+)/.exec(f);if(d){const h=parseInt(d[1]);return i.toUpperCase()+`

`+f+`

`+O3(o.getShaderSource(t),h)}else return f}function z3(o,t){const i=P3(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const I3={[sS]:"Linear",[rS]:"Reinhard",[oS]:"Cineon",[lS]:"ACESFilmic",[uS]:"AgX",[fS]:"Neutral",[cS]:"Custom"};function B3(o,t){const i=I3[t];return i===void 0?(vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Fu=new ue;function F3(){Bt.getLuminanceCoefficients(Fu);const o=Fu.x.toFixed(4),t=Fu.y.toFixed(4),i=Fu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function H3(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bl).join(`
`)}function G3(o){const t=[];for(const i in o){const s=o[i];s!==!1&&t.push("#define "+i+" "+s)}return t.join(`
`)}function k3(o,t){const i={},s=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const f=o.getActiveAttrib(t,l),d=f.name;let h=1;f.type===o.FLOAT_MAT2&&(h=2),f.type===o.FLOAT_MAT3&&(h=3),f.type===o.FLOAT_MAT4&&(h=4),i[d]={type:f.type,location:o.getAttribLocation(t,d),locationSize:h}}return i}function Bl(o){return o!==""}function Ix(o,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Bx(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const V3=/^[ \t]*#include +<([\w\d./]+)>/gm;function fm(o){return o.replace(V3,j3)}function j3(o,t){const i=At[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return fm(i)}const X3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fx(o){return o.replace(X3,W3)}function W3(o,t,i,s){let l="";for(let f=parseInt(t);f<parseInt(i);f++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return l}function Hx(o){let t=`precision ${o.precision} float;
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
#define LOW_PRECISION`),t}const q3={[ju]:"SHADOWMAP_TYPE_PCF",[Il]:"SHADOWMAP_TYPE_VSM"};function Y3(o){return q3[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Z3={[Gl]:"ENVMAP_MODE_REFRACTION"};function K3(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":Z3[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Q3={[aS]:"ENVMAP_BLENDING_MULTIPLY",[zE]:"ENVMAP_BLENDING_MIX",[IE]:"ENVMAP_BLENDING_ADD"};function J3(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":Q3[o.combine]||"ENVMAP_BLENDING_NONE"}function $3(o,t,i,s){const l=o.getContext(),f=i.defines;let d=i.vertexShader,h=i.fragmentShader;const m=Y3(i),g=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",S=K3(i),_=J3(i),v=H3(i),E=G3(f),T=l.createProgram();let L,M,y=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(L=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Bl).join(`
`),L.length>0&&(L+=`
`),M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Bl).join(`
`),M.length>0&&(M+=`
`)):(L=[Hx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+S:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bl).join(`
`),M=[Hx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.envMap?"#define "+S:"",i.envMap?"#define "+_:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Ga?"#define TONE_MAPPING":"",i.toneMapping!==Ga?At.tonemapping_pars_fragment:"",i.toneMapping!==Ga?B3("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",At.colorspace_pars_fragment,z3("linearToOutputTexel",i.outputColorSpace),F3(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Bl).join(`
`)),d=fm(d),d=Ix(d,i),d=Bx(d,i),h=fm(h),h=Ix(h,i),h=Bx(h,i),d=Fx(d),h=Fx(h),i.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,L=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+L,M=["#define varying in",i.glslVersion===J_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===J_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);const A=y+L+d,z=y+M+h,D=Ox(l,l.VERTEX_SHADER,A),I=Ox(l,l.FRAGMENT_SHADER,z);l.attachShader(T,D),l.attachShader(T,I),i.index0AttributeName!==void 0?l.bindAttribLocation(T,0,i.index0AttributeName):i.hasPositionAttribute===!0&&l.bindAttribLocation(T,0,"position"),l.linkProgram(T);function O(F){if(o.debug.checkShaderErrors){const X=l.getProgramInfoLog(T)||"",k=l.getShaderInfoLog(D)||"",oe=l.getShaderInfoLog(I)||"",V=X.trim(),ee=k.trim(),q=oe.trim();let W=!0,se=!0;if(l.getProgramParameter(T,l.LINK_STATUS)===!1)if(W=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,T,D,I);else{const K=zx(l,D,"vertex"),re=zx(l,I,"fragment");kt("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(T,l.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+V+`
`+K+`
`+re)}else V!==""?vt("WebGLProgram: Program Info Log:",V):(ee===""||q==="")&&(se=!1);se&&(F.diagnostics={runnable:W,programLog:V,vertexShader:{log:ee,prefix:L},fragmentShader:{log:q,prefix:M}})}l.deleteShader(D),l.deleteShader(I),b=new Ku(l,T),w=k3(l,T)}let b;this.getUniforms=function(){return b===void 0&&O(this),b};let w;this.getAttributes=function(){return w===void 0&&O(this),w};let H=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=l.getProgramParameter(T,L3)),H},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(T),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=U3++,this.cacheKey=t,this.usedTimes=1,this.program=T,this.vertexShader=D,this.fragmentShader=I,this}let eR=0;class tR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,i,s){const l=this._getShaderCacheForMaterial(t);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(s)===!1&&(l.add(s),s.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let s=i.get(t);return s===void 0&&(s=new Set,i.set(t,s)),s}_getShaderStage(t){const i=this.shaderCache;let s=i.get(t);return s===void 0&&(s=new nR(t),i.set(t,s)),s}}class nR{constructor(t){this.id=eR++,this.code=t,this.usedTimes=0}}function iR(o){return o===or||o===Qu||o===Ju}function aR(o,t,i,s,l,f){const d=new RS,h=new tR,m=new Set,g=[],S=new Map,_=s.logarithmicDepthBuffer,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(b){return m.add(b),b===0?"uv":`uv${b}`}function T(b,w,H,F,X,k){const oe=F.fog,V=X.geometry,ee=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?F.environment:null,q=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,W=t.get(b.envMap||ee,q),se=v[b.type];let K=s.precision;b.precision!==null&&(K=s.getMaxPrecision(b.precision),K!==b.precision&&vt("WebGLProgram.getParameters:",b.precision,"not supported, using",K,"instead."));const re=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,_e=re!==void 0?re.length:0;let Oe=0;V.morphAttributes.position!==void 0&&(Oe=1),V.morphAttributes.normal!==void 0&&(Oe=2),V.morphAttributes.color!==void 0&&(Oe=3);let Je,U,P,ve;if(se){const Ye=da[se];Je=Ye.vertexShader,U=Ye.fragmentShader}else{Je=b.vertexShader,U=b.fragmentShader;const Ye=h.getVertexShaderStage(b),Xt=h.getFragmentShaderStage(b);h.update(b,Ye,Xt),P=Ye.id,ve=Xt.id}const Re=o.getRenderTarget(),me=o.state.buffers.depth.getReversed(),Ue=X.isInstancedMesh===!0,te=X.isBatchedMesh===!0,ae=!!b.map,$=!!b.matcap,ye=!!W,ke=ye&&W.isPMREMTexture===!0,we=!!b.aoMap,Ne=!!b.lightMap,lt=!!b.bumpMap&&b.wireframe===!1,it=!!b.normalMap,mt=!!b.displacementMap,St=!!b.emissiveMap,Ot=!!b.metalnessMap,rn=!!b.roughnessMap,tn=b.anisotropy>0,Q=b.clearcoat>0,Nn=b.diffuseRoughness>0,Vt=b.dispersion>0,jt=b.retroreflectivity>0,Ve=b.iridescence>0,ot=b.sheen>0,nt=b.transmission>0,Ke=tn&&!!b.anisotropyMap,B=Q&&!!b.clearcoatMap,C=Q&&!!b.clearcoatNormalMap,le=Q&&!!b.clearcoatRoughnessMap,Le=Nn&&!!b.diffuseRoughnessMap,Ce=Ve&&!!b.iridescenceMap,Be=Ve&&!!b.iridescenceThicknessMap,je=ot&&!!b.sheenColorMap,xe=ot&&!!b.sheenRoughnessMap,Ee=!!b.specularMap,Fe=!!b.specularColorMap,j=!!b.specularIntensityMap,be=nt&&!!b.transmissionMap,Se=nt&&!!b.thicknessMap,He=!!b.gradientMap,Pe=!!b.alphaMap,Ge=b.alphaTest>0,rt=!!b.alphaHash,ft=!!b.extensions;let De=Ga;b.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(De=o.toneMapping);const $e=ke?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,yt={shaderID:se,shaderType:b.type,shaderName:b.name,vertexShader:Je,fragmentShader:U,defines:b.defines,customVertexShaderID:P,customFragmentShaderID:ve,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:K,batching:te,batchingColor:te&&X._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&X.instanceColor!==null,instancingMorph:Ue&&X.morphTexture!==null,outputColorSpace:Re===null?o.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:Bt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:ae,matcap:$,envMap:ye,envMapMode:ye&&W.mapping,envMapPMREM:ke,envMapMaxLod:ke?$e.length-1:null,envMapSize:ke?$e[0].width:null,aoMap:we,lightMap:Ne,bumpMap:lt,normalMap:it,displacementMap:mt,emissiveMap:St,normalMapObjectSpace:it&&b.normalMapType===HE,normalMapTangentSpace:it&&b.normalMapType===lm,packedNormalMap:it&&b.normalMapType===lm&&iR(b.normalMap.format),metalnessMap:Ot,roughnessMap:rn,anisotropy:tn,anisotropyMap:Ke,clearcoat:Q,clearcoatMap:B,clearcoatNormalMap:C,clearcoatRoughnessMap:le,diffuseRoughness:Nn,diffuseRoughnessMap:Le,dispersion:Vt,retroreflection:jt,iridescence:Ve,iridescenceMap:Ce,iridescenceThicknessMap:Be,sheen:ot,sheenColorMap:je,sheenRoughnessMap:xe,specularMap:Ee,specularColorMap:Fe,specularIntensityMap:j,transmission:nt,transmissionMap:be,thicknessMap:Se,gradientMap:He,opaque:b.transparent===!1&&b.blending===Fl&&b.alphaToCoverage===!1,alphaMap:Pe,alphaTest:Ge,alphaHash:rt,combine:b.combine,mapUv:ae&&E(b.map.channel),aoMapUv:we&&E(b.aoMap.channel),lightMapUv:Ne&&E(b.lightMap.channel),bumpMapUv:lt&&E(b.bumpMap.channel),normalMapUv:it&&E(b.normalMap.channel),displacementMapUv:mt&&E(b.displacementMap.channel),emissiveMapUv:St&&E(b.emissiveMap.channel),metalnessMapUv:Ot&&E(b.metalnessMap.channel),roughnessMapUv:rn&&E(b.roughnessMap.channel),anisotropyMapUv:Ke&&E(b.anisotropyMap.channel),clearcoatMapUv:B&&E(b.clearcoatMap.channel),clearcoatNormalMapUv:C&&E(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&E(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Le&&E(b.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&E(b.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&E(b.iridescenceThicknessMap.channel),sheenColorMapUv:je&&E(b.sheenColorMap.channel),sheenRoughnessMapUv:xe&&E(b.sheenRoughnessMap.channel),specularMapUv:Ee&&E(b.specularMap.channel),specularColorMapUv:Fe&&E(b.specularColorMap.channel),specularIntensityMapUv:j&&E(b.specularIntensityMap.channel),transmissionMapUv:be&&E(b.transmissionMap.channel),thicknessMapUv:Se&&E(b.thicknessMap.channel),alphaMapUv:Pe&&E(b.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(it||tn),vertexNormals:!!V.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!V.attributes.uv&&(ae||Pe),fog:!!oe,useFog:b.fog===!0,fogExp2:!!oe&&oe.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||V.attributes.normal===void 0&&it===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:me,skinning:X.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:Oe,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:k.filter(Ye=>Ye.texture!==null).length,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:b.dithering,shadowMapEnabled:o.shadowMap.enabled&&H.length>0,shadowMapType:o.shadowMap.type,toneMapping:De,decodeVideoTexture:ae&&b.map.isVideoTexture===!0&&Bt.getTransfer(b.map.colorSpace)===$t,decodeVideoTextureEmissive:St&&b.emissiveMap.isVideoTexture===!0&&Bt.getTransfer(b.emissiveMap.colorSpace)===$t,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Fa,flipSided:b.side===ci,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ft&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ft&&b.extensions.multiDraw===!0||te)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return yt.vertexUv1s=m.has(1),yt.vertexUv2s=m.has(2),yt.vertexUv3s=m.has(3),m.clear(),yt}function L(b){const w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(const H in b.defines)w.push(H),w.push(b.defines[H]);return b.isRawShaderMaterial===!1&&(M(w,b),y(w,b),w.push(o.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function M(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapPMREM),b.push(w.envMapMaxLod),b.push(w.envMapSize),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.diffuseRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.numSunLights),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numSunLightShadows),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.numLightProbeGrids),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function y(b,w){d.disableAll(),w.instancing&&d.enable(0),w.instancingColor&&d.enable(1),w.instancingMorph&&d.enable(2),w.matcap&&d.enable(3),w.envMap&&d.enable(4),w.normalMapObjectSpace&&d.enable(5),w.normalMapTangentSpace&&d.enable(6),w.clearcoat&&d.enable(7),w.iridescence&&d.enable(8),w.alphaTest&&d.enable(9),w.vertexColors&&d.enable(10),w.vertexAlphas&&d.enable(11),w.vertexUv1s&&d.enable(12),w.vertexUv2s&&d.enable(13),w.vertexUv3s&&d.enable(14),w.vertexTangents&&d.enable(15),w.anisotropy&&d.enable(16),w.alphaHash&&d.enable(17),w.batching&&d.enable(18),w.dispersion&&d.enable(19),w.retroreflection&&d.enable(24),w.diffuseRoughness&&d.enable(25),w.batchingColor&&d.enable(20),w.gradientMap&&d.enable(21),w.packedNormalMap&&d.enable(22),w.vertexNormals&&d.enable(23),b.push(d.mask),d.disableAll(),w.fog&&d.enable(0),w.useFog&&d.enable(1),w.flatShading&&d.enable(2),w.logarithmicDepthBuffer&&d.enable(3),w.reversedDepthBuffer&&d.enable(4),w.skinning&&d.enable(5),w.morphTargets&&d.enable(6),w.morphNormals&&d.enable(7),w.morphColors&&d.enable(8),w.premultipliedAlpha&&d.enable(9),w.shadowMapEnabled&&d.enable(10),w.doubleSided&&d.enable(11),w.flipSided&&d.enable(12),w.useDepthPacking&&d.enable(13),w.dithering&&d.enable(14),w.transmission&&d.enable(15),w.sheen&&d.enable(16),w.opaque&&d.enable(17),w.pointsUvs&&d.enable(18),w.decodeVideoTexture&&d.enable(19),w.decodeVideoTextureEmissive&&d.enable(20),w.alphaToCoverage&&d.enable(21),w.numLightProbeGrids>0&&d.enable(22),w.hasPositionAttribute&&d.enable(23),b.push(d.mask)}function A(b){const w=v[b.type];let H;if(w){const F=da[w];H=CT.clone(F.uniforms)}else H=b.uniforms;return H}function z(b,w){let H=S.get(w);return H!==void 0?++H.usedTimes:(H=new $3(o,w,b,l),g.push(H),S.set(w,H)),H}function D(b){if(--b.usedTimes===0){const w=g.indexOf(b);g[w]=g[g.length-1],g.pop(),S.delete(b.cacheKey),b.destroy()}}function I(b){h.remove(b)}function O(){h.dispose()}return{getParameters:T,getProgramCacheKey:L,getUniforms:A,acquireProgram:z,releaseProgram:D,releaseShaderCache:I,programs:g,dispose:O}}function sR(){let o=new WeakMap;function t(d){return o.has(d)}function i(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function s(d){o.delete(d)}function l(d,h,m){o.get(d)[h]=m}function f(){o=new WeakMap}return{has:t,get:i,remove:s,update:l,dispose:f}}function rR(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.materialVariant!==t.materialVariant?o.materialVariant-t.materialVariant:o.z!==t.z?o.z-t.z:o.id-t.id}function Gx(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function kx(){const o=[];let t=0;const i=[],s=[],l=[];function f(){t=0,i.length=0,s.length=0,l.length=0}function d(v){let E=0;return v.isInstancedMesh&&(E+=2),v.isSkinnedMesh&&(E+=1),E}function h(v,E,T,L,M,y){let A=o[t];return A===void 0?(A={id:v.id,object:v,geometry:E,material:T,materialVariant:d(v),groupOrder:L,renderOrder:v.renderOrder,z:M,group:y},o[t]=A):(A.id=v.id,A.object=v,A.geometry=E,A.material=T,A.materialVariant=d(v),A.groupOrder=L,A.renderOrder=v.renderOrder,A.z=M,A.group=y),t++,A}function m(v,E,T,L,M,y,A){A.reversedDepth===!0&&(M=-M);const z=h(v,E,T,L,M,y);T.transmission>0?s.push(z):T.transparent===!0?l.push(z):i.push(z)}function g(v,E,T,L,M,y){const A=h(v,E,T,L,M,y);T.transmission>0?s.unshift(A):T.transparent===!0?l.unshift(A):i.unshift(A)}function S(v,E){i.length>1&&i.sort(v||rR),s.length>1&&s.sort(E||Gx),l.length>1&&l.sort(E||Gx)}function _(){for(let v=t,E=o.length;v<E;v++){const T=o[v];if(T.id===null)break;T.id=null,T.object=null,T.geometry=null,T.material=null,T.group=null}}return{opaque:i,transmissive:s,transparent:l,init:f,push:m,unshift:g,finish:_,sort:S}}function oR(){let o=new WeakMap;function t(s,l){const f=o.get(s);let d;return f===void 0?(d=new kx,o.set(s,[d])):l>=f.length?(d=new kx,f.push(d)):d=f[l],d}function i(){o=new WeakMap}return{get:t,dispose:i}}function lR(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new ue,color:new Lt};break;case"SpotLight":i={position:new ue,direction:new ue,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new ue,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":i={direction:new ue,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":i={color:new Lt,position:new ue,halfWidth:new ue,halfHeight:new ue};break}return o[t.id]=i,i}}}function cR(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=i,i}}}let uR=0;function fR(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function dR(o){const t=new lR,i=cR(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)s.probe.push(new ue);const l=new ue,f=new cn,d=new cn;function h(g){let S=0,_=0,v=0;for(let k=0;k<9;k++)s.probe[k].set(0,0,0);let E=0,T=0,L=0,M=0,y=0,A=0,z=0,D=0,I=0,O=0,b=0,w=0,H=0,F=0;g.sort(fR);for(let k=0,oe=g.length;k<oe;k++){const V=g[k],ee=V.color,q=V.intensity,W=V.distance;let se=null;if(V.shadow&&V.shadow.map&&(V.shadow.map.texture.format===or?se=V.shadow.map.texture:se=V.shadow.map.depthTexture||V.shadow.map.texture),V.isAmbientLight)S+=ee.r*q,_+=ee.g*q,v+=ee.b*q;else if(V.isLightProbe){for(let K=0;K<9;K++)s.probe[K].addScaledVector(V.sh.coefficients[K],q);F++}else if(V.isSunLight){const K=t.get(V);if(K.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const re=V.shadow,_e=i.get(V);_e.shadowIntensity=re.intensity,_e.shadowBias=re.bias,_e.shadowNormalBias=re.normalBias,_e.shadowRadius=re.radius,_e.shadowMapSize.copy(re.mapSize).multiply(re.getFrameExtents()),s.sunShadow[T]=_e,s.sunShadowMap[T]=se;const Oe=re.getViewportCount();for(let Je=0;Je<Oe;Je++)s.sunShadowMatrix[L+Je]=re.getMatrix(Je),s.sunShadowCascade[L+Je]=re._cascadeData[Je];L+=Oe,T++}s.sun[E]=K,E++}else if(V.isDirectionalLight){const K=t.get(V);if(K.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const re=V.shadow,_e=i.get(V);_e.shadowIntensity=re.intensity,_e.shadowBias=re.bias,_e.shadowNormalBias=re.normalBias,_e.shadowRadius=re.radius,_e.shadowMapSize=re.mapSize,s.directionalShadow[M]=_e,s.directionalShadowMap[M]=se,s.directionalShadowMatrix[M]=V.shadow.matrix,I++}s.directional[M]=K,M++}else if(V.isSpotLight){const K=t.get(V);K.position.setFromMatrixPosition(V.matrixWorld),K.color.copy(ee).multiplyScalar(q),K.distance=W,K.coneCos=Math.cos(V.angle),K.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),K.decay=V.decay,s.spot[A]=K;const re=V.shadow;if(V.map&&(s.spotLightMap[w]=V.map,w++,re.updateMatrices(V),V.castShadow&&H++),s.spotLightMatrix[A]=re.matrix,V.castShadow){const _e=i.get(V);_e.shadowIntensity=re.intensity,_e.shadowBias=re.bias,_e.shadowNormalBias=re.normalBias,_e.shadowRadius=re.radius,_e.shadowMapSize=re.mapSize,s.spotShadow[A]=_e,s.spotShadowMap[A]=se,b++}A++}else if(V.isRectAreaLight){const K=t.get(V);K.color.copy(ee).multiplyScalar(q),K.halfWidth.set(V.width*.5,0,0),K.halfHeight.set(0,V.height*.5,0),s.rectArea[z]=K,z++}else if(V.isPointLight){const K=t.get(V);if(K.color.copy(V.color).multiplyScalar(V.intensity),K.distance=V.distance,K.decay=V.decay,V.castShadow){const re=V.shadow,_e=i.get(V);_e.shadowIntensity=re.intensity,_e.shadowBias=re.bias,_e.shadowNormalBias=re.normalBias,_e.shadowRadius=re.radius,_e.shadowMapSize=re.mapSize,_e.shadowCameraNear=re.camera.near,_e.shadowCameraFar=re.camera.far,s.pointShadow[y]=_e,s.pointShadowMap[y]=se,s.pointShadowMatrix[y]=V.shadow.matrix,O++}s.point[y]=K,y++}else if(V.isHemisphereLight){const K=t.get(V);K.skyColor.copy(V.color).multiplyScalar(q),K.groundColor.copy(V.groundColor).multiplyScalar(q),s.hemi[D]=K,D++}}z>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ze.LTC_FLOAT_1,s.rectAreaLTC2=Ze.LTC_FLOAT_2):(s.rectAreaLTC1=Ze.LTC_HALF_1,s.rectAreaLTC2=Ze.LTC_HALF_2)),s.ambient[0]=S,s.ambient[1]=_,s.ambient[2]=v;const X=s.hash;(X.sunLength!==E||X.directionalLength!==M||X.pointLength!==y||X.spotLength!==A||X.rectAreaLength!==z||X.hemiLength!==D||X.numSunShadows!==T||X.numDirectionalShadows!==I||X.numPointShadows!==O||X.numSpotShadows!==b||X.numSpotMaps!==w||X.numLightProbes!==F)&&(s.sun.length=E,s.directional.length=M,s.spot.length=A,s.rectArea.length=z,s.point.length=y,s.hemi.length=D,s.sunShadow.length=T,s.sunShadowMap.length=T,s.sunShadowMatrix.length=L,s.sunShadowCascade.length=L,s.directionalShadow.length=I,s.directionalShadowMap.length=I,s.directionalShadowMatrix.length=I,s.pointShadow.length=O,s.pointShadowMap.length=O,s.pointShadowMatrix.length=O,s.spotShadow.length=b,s.spotShadowMap.length=b,s.spotLightMatrix.length=b+w-H,s.spotLightMap.length=w,s.numSpotLightShadowsWithMaps=H,s.numLightProbes=F,X.sunLength=E,X.directionalLength=M,X.pointLength=y,X.spotLength=A,X.rectAreaLength=z,X.hemiLength=D,X.numSunShadows=T,X.numDirectionalShadows=I,X.numPointShadows=O,X.numSpotShadows=b,X.numSpotMaps=w,X.numLightProbes=F,s.version=uR++)}function m(g,S){let _=0,v=0,E=0,T=0,L=0,M=0;const y=S.matrixWorldInverse;for(let A=0,z=g.length;A<z;A++){const D=g[A];if(D.isSunLight){const I=s.sun[_];I.direction.setFromMatrixPosition(D.matrixWorld),I.direction.transformDirection(y),_++}else if(D.isDirectionalLight){const I=s.directional[v];I.direction.setFromMatrixPosition(D.matrixWorld),l.setFromMatrixPosition(D.target.matrixWorld),I.direction.sub(l),I.direction.transformDirection(y),v++}else if(D.isSpotLight){const I=s.spot[T];I.position.setFromMatrixPosition(D.matrixWorld),I.position.applyMatrix4(y),I.direction.setFromMatrixPosition(D.matrixWorld),l.setFromMatrixPosition(D.target.matrixWorld),I.direction.sub(l),I.direction.transformDirection(y),T++}else if(D.isRectAreaLight){const I=s.rectArea[L];I.position.setFromMatrixPosition(D.matrixWorld),I.position.applyMatrix4(y),d.identity(),f.copy(D.matrixWorld),f.premultiply(y),d.extractRotation(f),I.halfWidth.set(D.width*.5,0,0),I.halfHeight.set(0,D.height*.5,0),I.halfWidth.applyMatrix4(d),I.halfHeight.applyMatrix4(d),L++}else if(D.isPointLight){const I=s.point[E];I.position.setFromMatrixPosition(D.matrixWorld),I.position.applyMatrix4(y),E++}else if(D.isHemisphereLight){const I=s.hemi[M];I.direction.setFromMatrixPosition(D.matrixWorld),I.direction.transformDirection(y),M++}}}return{setup:h,setupView:m,state:s}}function Vx(o){const t=new dR(o),i=[],s=[],l=[];function f(_){S.camera=_,i.length=0,s.length=0,l.length=0}function d(_){_.isLightProbeGrid?l.push(_):i.push(_)}function h(_){s.push(_)}function m(){t.setup(i),l.sort((_,v)=>_.priority-v.priority||_.id-v.id)}function g(_){t.setupView(i,_)}const S={lightsArray:i,shadowsArray:s,lightProbeGridArray:l,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:f,state:S,setupLights:m,setupLightsView:g,pushLight:d,pushShadow:h}}function hR(o){let t=new WeakMap;function i(l,f=0){const d=t.get(l);let h;return d===void 0?(h=new Vx(o),t.set(l,[h])):f>=d.length?(h=new Vx(o),d.push(h)):h=d[f],h}function s(){t=new WeakMap}return{get:i,dispose:s}}const pR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mR=`uniform sampler2D shadow_pass;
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
}`,gR=[new ue(1,0,0),new ue(-1,0,0),new ue(0,1,0),new ue(0,-1,0),new ue(0,0,1),new ue(0,0,-1)],vR=[new ue(0,-1,0),new ue(0,-1,0),new ue(0,0,1),new ue(0,0,-1),new ue(0,-1,0),new ue(0,-1,0)],jx=new cn,zl=new ue,vp=new ue;function _R(o,t,i){let s=new jl;const l=new xt,f=new xt,d=new pn,h=new DT,m=new LT,g={},S=i.maxTextureSize,_={[rr]:ci,[ci]:rr,[Fa]:Fa},v=new lr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:pR,fragmentShader:mR}),E=v.clone();E.defines.HORIZONTAL_PASS=1;const T=new Ji;T.setAttribute("position",new ws(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const L=new ut(T,v),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ju;let y=this.type;this.render=function(O,b,w){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||O.length===0)return;this.type===tS&&(vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ju);const H=o.getRenderTarget(),F=o.getActiveCubeFace(),X=o.getActiveMipmapLevel(),k=o.state;k.setBlending(bo),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const oe=y!==this.type;oe&&b.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(ee=>ee.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,ee=O.length;V<ee;V++){const q=O[V],W=q.shadow;if(W===void 0){vt("WebGLShadowMap:",q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;l.copy(W.mapSize);const se=W.getFrameExtents();l.multiply(se),f.copy(W.mapSize),(l.x>S||l.y>S)&&(l.x>S&&(f.x=Math.floor(S/se.x),l.x=f.x*se.x,W.mapSize.x=f.x),l.y>S&&(f.y=Math.floor(S/se.y),l.y=f.y*se.y,W.mapSize.y=f.y));const K=o.state.buffers.depth.getReversed();if(W.camera._reversedDepth=K,W.map===null||oe===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Il){if(q.isPointLight){vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new ma(l.x,l.y,{format:or,type:va,minFilter:li,magFilter:li,generateMipmaps:!1}),W.map.texture.name=q.name+".shadowMap",W.map.depthTexture=new Ro(l.x,l.y,ha),W.map.depthTexture.name=q.name+".shadowMapDepth",W.map.depthTexture.format=Ns,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Xn,W.map.depthTexture.magFilter=Xn}else q.isPointLight?(W.map=new Cm(l.x),W.map.depthTexture=new PS(l.x,ga)):(W.map=new ma(l.x,l.y),W.map.depthTexture=new Ro(l.x,l.y,ga)),W.map.depthTexture.name=q.name+".shadowMap",W.map.depthTexture.format=Ns,this.type===ju?(W.map.depthTexture.compareFunction=K?yS:SS,W.map.depthTexture.minFilter=li,W.map.depthTexture.magFilter=li):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Xn,W.map.depthTexture.magFilter=Xn);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==l.x||W.map.height!==l.y)&&W.map.setSize(l.x,l.y);const re=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();q.isPointLight!==!0&&W.updateMatrices(q,w);const _e=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:w.layers;for(let Oe=0;Oe<re;Oe++){const Je=W.getCamera(Oe);if(q.isPointLight){const U=W.camera,P=W.matrix,ve=q.distance||U.far;ve!==U.far&&(U.far=ve,U.updateProjectionMatrix()),zl.setFromMatrixPosition(q.matrixWorld),U.position.copy(zl),vp.copy(U.position),vp.add(gR[Oe]),U.up.copy(vR[Oe]),U.lookAt(vp),U.updateMatrixWorld(),P.makeTranslation(-zl.x,-zl.y,-zl.z),jx.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),W._frustum.setFromProjectionMatrix(jx,U.coordinateSystem,U.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)o.setRenderTarget(W.map,Oe),o.clear();else{Oe===0&&(o.setRenderTarget(W.map),o.clear());const U=W.getViewport(Oe);d.set(f.x*U.x,f.y*U.y,f.x*U.z,f.y*U.w),k.viewport(d)}s=W.getFrustum(Oe),D(b,w,Je,q,_e,this.type)}W.isPointLightShadow!==!0&&this.type===Il&&A(W,w),W.needsUpdate=!1}y=this.type,M.needsUpdate=!1,o.setRenderTarget(H,F,X)};function A(O,b){const w=t.update(L);v.defines.VSM_SAMPLES!==O.blurSamples&&(v.defines.VSM_SAMPLES=O.blurSamples,E.defines.VSM_SAMPLES=O.blurSamples,v.needsUpdate=!0,E.needsUpdate=!0),O.mapPass===null?O.mapPass=new ma(l.x,l.y,{format:or,type:va}):(O.mapPass.width!==O.map.width||O.mapPass.height!==O.map.height)&&O.mapPass.setSize(O.map.width,O.map.height),v.uniforms.shadow_pass.value=O.map.depthTexture,v.uniforms.resolution.value.set(O.map.width,O.map.height),v.uniforms.radius.value=O.radius,o.setRenderTarget(O.mapPass),o.clear(),o.renderBufferDirect(b,null,w,v,L,null),E.uniforms.shadow_pass.value=O.mapPass.texture,E.uniforms.resolution.value.set(O.map.width,O.map.height),E.uniforms.radius.value=O.radius,o.setRenderTarget(O.map),o.clear(),o.renderBufferDirect(b,null,w,E,L,null)}function z(O,b,w,H){let F=null;const X=w.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(X!==void 0)F=X;else if(F=w.isPointLight===!0?m:h,o.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){const k=F.uuid,oe=b.uuid;let V=g[k];V===void 0&&(V={},g[k]=V);let ee=V[oe];ee===void 0&&(ee=F.clone(),V[oe]=ee,b.addEventListener("dispose",I)),F=ee}if(F.visible=b.visible,F.wireframe=b.wireframe,H===Il?F.side=b.shadowSide!==null?b.shadowSide:b.side:F.side=b.shadowSide!==null?b.shadowSide:_[b.side],F.alphaMap=b.alphaMap,F.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,F.map=b.map,F.clipShadows=b.clipShadows,F.clippingPlanes=b.clippingPlanes,F.clipIntersection=b.clipIntersection,F.displacementMap=b.displacementMap,F.displacementScale=b.displacementScale,F.displacementBias=b.displacementBias,F.wireframeLinewidth=b.wireframeLinewidth,F.linewidth=b.linewidth,w.isPointLight===!0&&F.isMeshDistanceMaterial===!0){const k=o.properties.get(F);k.light=w}return F}function D(O,b,w,H,F,X){if(O.visible===!1)return;if(O.layers.test(F)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&X===Il)&&(!O.frustumCulled||O.intersectsFrustum(s))){O.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,O.matrixWorld);const V=t.update(O),ee=O.material;if(Array.isArray(ee)){const q=V.groups;for(let W=0,se=q.length;W<se;W++){const K=q[W],re=ee[K.materialIndex];if(re&&re.visible){const _e=z(O,re,H,X);O.onBeforeShadow(o,O,b,w,V,_e,K),o.renderBufferDirect(w,null,V,_e,O,K),O.onAfterShadow(o,O,b,w,V,_e,K)}}}else if(ee.visible){const q=z(O,ee,H,X);O.onBeforeShadow(o,O,b,w,V,q,null),o.renderBufferDirect(w,null,V,q,O,null),O.onAfterShadow(o,O,b,w,V,q,null)}}const oe=O.children;for(let V=0,ee=oe.length;V<ee;V++)D(oe[V],b,w,H,F,X)}function I(O){O.target.removeEventListener("dispose",I);for(const w in g){const H=g[w],F=O.target.uuid;F in H&&(H[F].dispose(),delete H[F])}}}function xR(o,t){function i(){let j=!1;const be=new pn;let Se=null;const He=new pn(0,0,0,0);return{setMask:function(Pe){Se!==Pe&&!j&&(o.colorMask(Pe,Pe,Pe,Pe),Se=Pe)},setLocked:function(Pe){j=Pe},setClear:function(Pe,Ge,rt,ft,De){De===!0&&(Pe*=ft,Ge*=ft,rt*=ft),be.set(Pe,Ge,rt,ft),He.equals(be)===!1&&(o.clearColor(Pe,Ge,rt,ft),He.copy(be))},reset:function(){j=!1,Se=null,He.set(-1,0,0,0)}}}function s(){let j=!1,be=!1,Se=null,He=null,Pe=null;return{setReversed:function(Ge){if(be!==Ge){const rt=t.get("EXT_clip_control");Ge?rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.ZERO_TO_ONE_EXT):rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.NEGATIVE_ONE_TO_ONE_EXT),be=Ge;const ft=Pe;Pe=null,this.setClear(ft)}},getReversed:function(){return be},setTest:function(Ge){Ge?me(o.DEPTH_TEST):Ue(o.DEPTH_TEST)},setMask:function(Ge){Se!==Ge&&!j&&(o.depthMask(Ge),Se=Ge)},setFunc:function(Ge){if(be&&(Ge=KE[Ge]),He!==Ge){switch(Ge){case bp:o.depthFunc(o.NEVER);break;case Ep:o.depthFunc(o.ALWAYS);break;case Tp:o.depthFunc(o.LESS);break;case Hl:o.depthFunc(o.LEQUAL);break;case Ap:o.depthFunc(o.EQUAL);break;case Cp:o.depthFunc(o.GEQUAL);break;case Rp:o.depthFunc(o.GREATER);break;case wp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}He=Ge}},setLocked:function(Ge){j=Ge},setClear:function(Ge){Pe!==Ge&&(Pe=Ge,be&&(Ge=1-Ge),o.clearDepth(Ge))},reset:function(){j=!1,Se=null,He=null,Pe=null,be=!1}}}function l(){let j=!1,be=null,Se=null,He=null,Pe=null,Ge=null,rt=null,ft=null,De=null;return{setTest:function($e){j||($e?me(o.STENCIL_TEST):Ue(o.STENCIL_TEST))},setMask:function($e){be!==$e&&!j&&(o.stencilMask($e),be=$e)},setFunc:function($e,yt,Ye){(Se!==$e||He!==yt||Pe!==Ye)&&(o.stencilFunc($e,yt,Ye),Se=$e,He=yt,Pe=Ye)},setOp:function($e,yt,Ye){(Ge!==$e||rt!==yt||ft!==Ye)&&(o.stencilOp($e,yt,Ye),Ge=$e,rt=yt,ft=Ye)},setLocked:function($e){j=$e},setClear:function($e){De!==$e&&(o.clearStencil($e),De=$e)},reset:function(){j=!1,be=null,Se=null,He=null,Pe=null,Ge=null,rt=null,ft=null,De=null}}}const f=new i,d=new s,h=new l;let m={};const g=new WeakMap;let S={},_={},v={},E=new WeakMap,T=[],L=null,M=!1,y=null,A=null,z=null,D=null,I=null,O=null,b=null,w=new Lt(0,0,0),H=0,F=!1,X=null,k=null,oe=null,V=null,ee=null;const q=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,se=0;const K=o.getParameter(o.VERSION);K.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(K)[1]),W=se>=1):K.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),W=se>=2);let re=null,_e={};const Oe=o.getParameter(o.SCISSOR_BOX),Je=o.getParameter(o.VIEWPORT),U=new pn().fromArray(Oe),P=new pn().fromArray(Je);function ve(j,be,Se,He){const Pe=new Uint8Array(4),Ge=o.createTexture();o.bindTexture(j,Ge),o.texParameteri(j,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(j,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let rt=0;rt<Se;rt++)j===o.TEXTURE_3D||j===o.TEXTURE_2D_ARRAY?o.texImage3D(be,0,o.RGBA,1,1,He,0,o.RGBA,o.UNSIGNED_BYTE,Pe):o.texImage2D(be+rt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Pe);return Ge}const Re={};Re[o.TEXTURE_2D]=ve(o.TEXTURE_2D,o.TEXTURE_2D,1),Re[o.TEXTURE_CUBE_MAP]=ve(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[o.TEXTURE_2D_ARRAY]=ve(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Re[o.TEXTURE_3D]=ve(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),d.setClear(1),h.setClear(0),me(o.DEPTH_TEST),d.setFunc(Hl),lt(!1),it(Y_),me(o.CULL_FACE),we(bo);function me(j){S[j]!==!0&&(o.enable(j),S[j]=!0)}function Ue(j){S[j]!==!1&&(o.disable(j),S[j]=!1)}function te(j,be){return v[j]!==be?(o.bindFramebuffer(j,be),v[j]=be,j===o.DRAW_FRAMEBUFFER&&(v[o.FRAMEBUFFER]=be),j===o.FRAMEBUFFER&&(v[o.DRAW_FRAMEBUFFER]=be),!0):!1}function ae(j,be){let Se=T,He=!1;if(j){Se=E.get(be),Se===void 0&&(Se=[],E.set(be,Se));const Pe=j.textures;if(Se.length!==Pe.length||Se[0]!==o.COLOR_ATTACHMENT0){for(let Ge=0,rt=Pe.length;Ge<rt;Ge++)Se[Ge]=o.COLOR_ATTACHMENT0+Ge;Se.length=Pe.length,He=!0}}else Se[0]!==o.BACK&&(Se[0]=o.BACK,He=!0);He&&o.drawBuffers(Se)}function $(j){return L!==j?(o.useProgram(j),L=j,!0):!1}const ye={[_o]:o.FUNC_ADD,[xE]:o.FUNC_SUBTRACT,[SE]:o.FUNC_REVERSE_SUBTRACT};ye[yE]=o.MIN,ye[ME]=o.MAX;const ke={[bE]:o.ZERO,[EE]:o.ONE,[TE]:o.SRC_COLOR,[nS]:o.SRC_ALPHA,[DE]:o.SRC_ALPHA_SATURATE,[wE]:o.DST_COLOR,[CE]:o.DST_ALPHA,[AE]:o.ONE_MINUS_SRC_COLOR,[iS]:o.ONE_MINUS_SRC_ALPHA,[NE]:o.ONE_MINUS_DST_COLOR,[RE]:o.ONE_MINUS_DST_ALPHA,[LE]:o.CONSTANT_COLOR,[UE]:o.ONE_MINUS_CONSTANT_COLOR,[OE]:o.CONSTANT_ALPHA,[PE]:o.ONE_MINUS_CONSTANT_ALPHA};function we(j,be,Se,He,Pe,Ge,rt,ft,De,$e){if(j===bo){M===!0&&(Ue(o.BLEND),M=!1);return}if(M===!1&&(me(o.BLEND),M=!0),j!==_E){if(j!==y||$e!==F){if((A!==_o||I!==_o)&&(o.blendEquation(o.FUNC_ADD),A=_o,I=_o),$e)switch(j){case Fl:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Z_:o.blendFunc(o.ONE,o.ONE);break;case K_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Q_:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:kt("WebGLState: Invalid blending: ",j);break}else switch(j){case Fl:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Z_:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case K_:kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Q_:kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:kt("WebGLState: Invalid blending: ",j);break}z=null,D=null,O=null,b=null,w.set(0,0,0),H=0,y=j,F=$e}return}Pe=Pe||be,Ge=Ge||Se,rt=rt||He,(be!==A||Pe!==I)&&(o.blendEquationSeparate(ye[be],ye[Pe]),A=be,I=Pe),(Se!==z||He!==D||Ge!==O||rt!==b)&&(o.blendFuncSeparate(ke[Se],ke[He],ke[Ge],ke[rt]),z=Se,D=He,O=Ge,b=rt),(ft.equals(w)===!1||De!==H)&&(o.blendColor(ft.r,ft.g,ft.b,De),w.copy(ft),H=De),y=j,F=!1}function Ne(j,be){j.side===Fa?Ue(o.CULL_FACE):me(o.CULL_FACE);let Se=j.side===ci;be&&(Se=!Se),lt(Se),j.blending===Fl&&j.transparent===!1?we(bo):we(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),d.setFunc(j.depthFunc),d.setTest(j.depthTest),d.setMask(j.depthWrite),f.setMask(j.colorWrite);const He=j.stencilWrite;h.setTest(He),He&&(h.setMask(j.stencilWriteMask),h.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),h.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),St(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?me(o.SAMPLE_ALPHA_TO_COVERAGE):Ue(o.SAMPLE_ALPHA_TO_COVERAGE)}function lt(j){X!==j&&(j?o.frontFace(o.CW):o.frontFace(o.CCW),X=j)}function it(j){j!==gE?(me(o.CULL_FACE),j!==k&&(j===Y_?o.cullFace(o.BACK):j===vE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Ue(o.CULL_FACE),k=j}function mt(j){j!==oe&&(W&&o.lineWidth(j),oe=j)}function St(j,be,Se){j?(me(o.POLYGON_OFFSET_FILL),(V!==be||ee!==Se)&&(V=be,ee=Se,d.getReversed()&&(be=-be,Se=-Se),o.polygonOffset(be,Se))):Ue(o.POLYGON_OFFSET_FILL)}function Ot(j){j?me(o.SCISSOR_TEST):Ue(o.SCISSOR_TEST)}function rn(j){j===void 0&&(j=o.TEXTURE0+q-1),re!==j&&(o.activeTexture(j),re=j)}function tn(j,be,Se){Se===void 0&&(re===null?Se=o.TEXTURE0+q-1:Se=re);let He=_e[Se];He===void 0&&(He={type:void 0,texture:void 0},_e[Se]=He),(He.type!==j||He.texture!==be)&&(re!==Se&&(o.activeTexture(Se),re=Se),o.bindTexture(j,be||Re[j]),He.type=j,He.texture=be)}function Q(){const j=_e[re];j!==void 0&&j.type!==void 0&&(o.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function Nn(){try{o.compressedTexImage2D(...arguments)}catch(j){kt("WebGLState:",j)}}function Vt(){try{o.compressedTexImage3D(...arguments)}catch(j){kt("WebGLState:",j)}}function jt(){try{o.texSubImage2D(...arguments)}catch(j){kt("WebGLState:",j)}}function Ve(){try{o.texSubImage3D(...arguments)}catch(j){kt("WebGLState:",j)}}function ot(){try{o.compressedTexSubImage2D(...arguments)}catch(j){kt("WebGLState:",j)}}function nt(){try{o.compressedTexSubImage3D(...arguments)}catch(j){kt("WebGLState:",j)}}function Ke(){try{o.texStorage2D(...arguments)}catch(j){kt("WebGLState:",j)}}function B(){try{o.texStorage3D(...arguments)}catch(j){kt("WebGLState:",j)}}function C(){try{o.texImage2D(...arguments)}catch(j){kt("WebGLState:",j)}}function le(){try{o.texImage3D(...arguments)}catch(j){kt("WebGLState:",j)}}function Le(j){return _[j]!==void 0?_[j]:o.getParameter(j)}function Ce(j,be){_[j]!==be&&(o.pixelStorei(j,be),_[j]=be)}function Be(j){U.equals(j)===!1&&(o.scissor(j.x,j.y,j.z,j.w),U.copy(j))}function je(j){P.equals(j)===!1&&(o.viewport(j.x,j.y,j.z,j.w),P.copy(j))}function xe(j,be){let Se=g.get(be);Se===void 0&&(Se=new WeakMap,g.set(be,Se));let He=Se.get(j);He===void 0&&(He=o.getUniformBlockIndex(be,j.name),o.uniformBlockBinding(be,He,He),Se.set(j,He))}function Ee(j,be,Se){const Pe=g.get(be).get(j);m[Pe]!==Se&&(o.bindBufferBase(o.UNIFORM_BUFFER,Pe,Se),m[Pe]=Se)}function Fe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),S={},_={},re=null,_e={},v={},m={},E=new WeakMap,T=[],L=null,M=!1,y=null,A=null,z=null,D=null,I=null,O=null,b=null,w=new Lt(0,0,0),H=0,F=!1,X=null,k=null,oe=null,V=null,ee=null,U.set(0,0,o.canvas.width,o.canvas.height),P.set(0,0,o.canvas.width,o.canvas.height),f.reset(),d.reset(),h.reset()}return{buffers:{color:f,depth:d,stencil:h},enable:me,disable:Ue,bindFramebuffer:te,drawBuffers:ae,useProgram:$,setBlending:we,setMaterial:Ne,setFlipSided:lt,setCullFace:it,setLineWidth:mt,setPolygonOffset:St,setScissorTest:Ot,activeTexture:rn,bindTexture:tn,unbindTexture:Q,compressedTexImage2D:Nn,compressedTexImage3D:Vt,texImage2D:C,texImage3D:le,pixelStorei:Ce,getParameter:Le,updateUBOMapping:xe,uniformBlockBinding:Ee,texStorage2D:Ke,texStorage3D:B,texSubImage2D:jt,texSubImage3D:Ve,compressedTexSubImage2D:ot,compressedTexSubImage3D:nt,scissor:Be,viewport:je,reset:Fe}}function SR(o,t,i,s,l,f,d){const h=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new xt,S=new WeakMap,_=new Set;let v;const E=new WeakMap,T=new Set,L=new FinalizationRegistry(B=>T.delete(B));let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(B,C){return M?new OffscreenCanvas(B,C):tf("canvas")}function A(B,C,le){let Le=1;const Ce=Ke(B);if((Ce.width>le||Ce.height>le)&&(Le=le/Math.max(Ce.width,Ce.height)),Le<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){const Be=Math.floor(Le*Ce.width),je=Math.floor(Le*Ce.height);v===void 0&&(v=y(Be,je));const xe=C?y(Be,je):v;return xe.width=Be,xe.height=je,xe.getContext("2d").drawImage(B,0,0,Be,je),vt("WebGLRenderer: Texture has been resized from ("+Ce.width+"x"+Ce.height+") to ("+Be+"x"+je+")."),xe}else return"data"in B&&vt("WebGLRenderer: Image in DataTexture is too big ("+Ce.width+"x"+Ce.height+")."),B;return B}function z(B){return B.generateMipmaps}function D(B){o.generateMipmap(B)}function I(B){return B.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?o.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function O(B,C,le,Le,Ce,Be=!1){if(B!==null){if(o[B]!==void 0)return o[B];vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let je;Le&&(je=t.get("EXT_texture_norm16"),je||vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let xe=C;if(C===o.RED&&(le===o.FLOAT&&(xe=o.R32F),le===o.HALF_FLOAT&&(xe=o.R16F),le===o.UNSIGNED_BYTE&&(xe=o.R8),le===o.UNSIGNED_SHORT&&je&&(xe=je.R16_EXT),le===o.SHORT&&je&&(xe=je.R16_SNORM_EXT)),C===o.RED_INTEGER&&(le===o.UNSIGNED_BYTE&&(xe=o.R8UI),le===o.UNSIGNED_SHORT&&(xe=o.R16UI),le===o.UNSIGNED_INT&&(xe=o.R32UI),le===o.BYTE&&(xe=o.R8I),le===o.SHORT&&(xe=o.R16I),le===o.INT&&(xe=o.R32I)),C===o.RG&&(le===o.FLOAT&&(xe=o.RG32F),le===o.HALF_FLOAT&&(xe=o.RG16F),le===o.UNSIGNED_BYTE&&(xe=o.RG8),le===o.UNSIGNED_SHORT&&je&&(xe=je.RG16_EXT),le===o.SHORT&&je&&(xe=je.RG16_SNORM_EXT)),C===o.RG_INTEGER&&(le===o.UNSIGNED_BYTE&&(xe=o.RG8UI),le===o.UNSIGNED_SHORT&&(xe=o.RG16UI),le===o.UNSIGNED_INT&&(xe=o.RG32UI),le===o.BYTE&&(xe=o.RG8I),le===o.SHORT&&(xe=o.RG16I),le===o.INT&&(xe=o.RG32I)),C===o.RGB_INTEGER&&(le===o.UNSIGNED_BYTE&&(xe=o.RGB8UI),le===o.UNSIGNED_SHORT&&(xe=o.RGB16UI),le===o.UNSIGNED_INT&&(xe=o.RGB32UI),le===o.BYTE&&(xe=o.RGB8I),le===o.SHORT&&(xe=o.RGB16I),le===o.INT&&(xe=o.RGB32I)),C===o.RGBA_INTEGER&&(le===o.UNSIGNED_BYTE&&(xe=o.RGBA8UI),le===o.UNSIGNED_SHORT&&(xe=o.RGBA16UI),le===o.UNSIGNED_INT&&(xe=o.RGBA32UI),le===o.BYTE&&(xe=o.RGBA8I),le===o.SHORT&&(xe=o.RGBA16I),le===o.INT&&(xe=o.RGBA32I)),C===o.RGB&&(le===o.UNSIGNED_SHORT&&je&&(xe=je.RGB16_EXT),le===o.SHORT&&je&&(xe=je.RGB16_SNORM_EXT),le===o.UNSIGNED_INT_5_9_9_9_REV&&(xe=o.RGB9_E5),le===o.UNSIGNED_INT_10F_11F_11F_REV&&(xe=o.R11F_G11F_B10F)),C===o.RGBA){const Ee=Be?ef:Bt.getTransfer(Ce);le===o.FLOAT&&(xe=o.RGBA32F),le===o.HALF_FLOAT&&(xe=o.RGBA16F),le===o.UNSIGNED_BYTE&&(xe=Ee===$t?o.SRGB8_ALPHA8:o.RGBA8),le===o.UNSIGNED_SHORT&&je&&(xe=je.RGBA16_EXT),le===o.SHORT&&je&&(xe=je.RGBA16_SNORM_EXT),le===o.UNSIGNED_SHORT_4_4_4_4&&(xe=o.RGBA4),le===o.UNSIGNED_SHORT_5_5_5_1&&(xe=o.RGB5_A1)}return(xe===o.R16F||xe===o.R32F||xe===o.RG16F||xe===o.RG32F||xe===o.RGBA16F||xe===o.RGBA32F)&&t.get("EXT_color_buffer_float"),xe}function b(B,C){let le;return B?C===null||C===ga||C===Co?le=o.DEPTH24_STENCIL8:C===ha?le=o.DEPTH32F_STENCIL8:C===kl&&(le=o.DEPTH24_STENCIL8,vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===ga||C===Co?le=o.DEPTH_COMPONENT24:C===ha?le=o.DEPTH_COMPONENT32F:C===kl&&(le=o.DEPTH_COMPONENT16),le}function w(B,C){return z(B)===!0||B.isFramebufferTexture&&B.minFilter!==Xn&&B.minFilter!==li?Math.log2(Math.max(C.width,C.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?C.mipmaps.length:1}function H(B){const C=new WeakRef(B);s.get(B).__ref=C,T.add(C),L.register(B,C,C)}function F(B){const C=s.get(B).__ref;C!==void 0&&(T.delete(C),L.unregister(C))}function X(B){oe(B.target)}function k(B){V(B.target)}function oe(B){B.removeEventListener("dispose",X),F(B),q(B),B.isVideoTexture&&S.delete(B),B.isHTMLTexture&&_.delete(B)}function V(B){B.removeEventListener("dispose",k),F(B),se(B)}function ee(){for(const B of T){const C=B.deref();C!==void 0&&(C.isRenderTarget===!0?V(C):oe(C))}T.clear(),_.clear()}function q(B){const C=s.get(B);if(C.__webglInit===void 0)return;const le=B.source,Le=E.get(le);if(Le){const Ce=Le[C.__cacheKey];Ce.usedTimes--,Ce.usedTimes===0&&W(B),Object.keys(Le).length===0&&E.delete(le)}s.remove(B)}function W(B){const C=s.get(B);o.deleteTexture(C.__webglTexture);const le=B.source,Le=E.get(le);delete Le[C.__cacheKey],d.memory.textures--}function se(B){const C=s.get(B);C.__depthDisposeCallback&&C.__depthDisposeCallback();const le=B.depthTexture;if(le&&le.renderTarget===B&&oe(le),B.isWebGLCubeRenderTarget)for(let Ce=0;Ce<6;Ce++){if(Array.isArray(C.__webglFramebuffer[Ce]))for(let Be=0;Be<C.__webglFramebuffer[Ce].length;Be++)o.deleteFramebuffer(C.__webglFramebuffer[Ce][Be]);else o.deleteFramebuffer(C.__webglFramebuffer[Ce]);C.__webglDepthbuffer&&o.deleteRenderbuffer(C.__webglDepthbuffer[Ce])}else{if(Array.isArray(C.__webglFramebuffer))for(let Ce=0;Ce<C.__webglFramebuffer.length;Ce++)o.deleteFramebuffer(C.__webglFramebuffer[Ce]);else o.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&o.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&o.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let Ce=0;Ce<C.__webglColorRenderbuffer.length;Ce++)C.__webglColorRenderbuffer[Ce]&&o.deleteRenderbuffer(C.__webglColorRenderbuffer[Ce]);C.__webglDepthRenderbuffer&&o.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const Le=B.textures;for(let Ce=0,Be=Le.length;Ce<Be;Ce++){const je=s.get(Le[Ce]);je.__webglTexture&&(o.deleteTexture(je.__webglTexture),d.memory.textures--),s.remove(Le[Ce])}s.remove(B)}let K=0;function re(){K=0}function _e(){return K}function Oe(B){K=B}function Je(){const B=K;return B>=l.maxTextures&&vt("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+l.maxTextures),K+=1,B}function U(B){const C=[];return C.push(B.wrapS),C.push(B.wrapT),C.push(B.wrapR||0),C.push(B.magFilter),C.push(B.minFilter),C.push(B.anisotropy),C.push(B.internalFormat),C.push(B.format),C.push(B.type),C.push(B.generateMipmaps),C.push(B.mipmapsAutoUpdate),C.push(B.premultiplyAlpha),C.push(B.flipY),C.push(B.unpackAlignment),C.push(B.colorSpace),C.join()}function P(B,C){const le=s.get(B);if(B.isVideoTexture&&ot(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&le.__version!==B.version){const Le=B.image;if(Le===null)vt("WebGLRenderer: Texture marked for update but no image data found.");else if(Le.complete===!1)vt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ne(le,B,C);return}}else B.isExternalTexture&&(le.__webglTexture=B.sourceTexture?B.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,le.__webglTexture,o.TEXTURE0+C)}function ve(B,C){const le=s.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&le.__version!==B.version){Ne(le,B,C);return}else B.isExternalTexture&&(le.__webglTexture=B.sourceTexture?B.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,le.__webglTexture,o.TEXTURE0+C)}function Re(B,C){const le=s.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&le.__version!==B.version){Ne(le,B,C);return}i.bindTexture(o.TEXTURE_3D,le.__webglTexture,o.TEXTURE0+C)}function me(B,C){const le=s.get(B);if(B.version>0&&le.__version!==B.version){lt(le,B,C);return}i.bindTexture(o.TEXTURE_CUBE_MAP,le.__webglTexture,o.TEXTURE0+C)}const Ue={[Np]:o.REPEAT,[Ha]:o.CLAMP_TO_EDGE,[Dp]:o.MIRRORED_REPEAT},te={[Xn]:o.NEAREST,[BE]:o.NEAREST_MIPMAP_NEAREST,[mu]:o.NEAREST_MIPMAP_LINEAR,[li]:o.LINEAR,[jh]:o.LINEAR_MIPMAP_NEAREST,[Cs]:o.LINEAR_MIPMAP_LINEAR},ae={[kE]:o.NEVER,[MS]:o.ALWAYS,[VE]:o.LESS,[SS]:o.LEQUAL,[jE]:o.EQUAL,[yS]:o.GEQUAL,[XE]:o.GREATER,[WE]:o.NOTEQUAL};function $(B,C){if(C.type===ha&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===li||C.magFilter===jh||C.magFilter===mu||C.magFilter===Cs||C.minFilter===li||C.minFilter===jh||C.minFilter===mu||C.minFilter===Cs)&&vt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(B,o.TEXTURE_WRAP_S,Ue[C.wrapS]),o.texParameteri(B,o.TEXTURE_WRAP_T,Ue[C.wrapT]),(B===o.TEXTURE_3D||B===o.TEXTURE_2D_ARRAY)&&o.texParameteri(B,o.TEXTURE_WRAP_R,Ue[C.wrapR]),o.texParameteri(B,o.TEXTURE_MAG_FILTER,te[C.magFilter]),o.texParameteri(B,o.TEXTURE_MIN_FILTER,te[C.minFilter]),C.compareFunction&&(o.texParameteri(B,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(B,o.TEXTURE_COMPARE_FUNC,ae[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Xn||C.minFilter!==mu&&C.minFilter!==Cs||C.type===ha&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||s.get(C).__currentAnisotropy){const le=t.get("EXT_texture_filter_anisotropic");o.texParameterf(B,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,l.getMaxAnisotropy())),s.get(C).__currentAnisotropy=C.anisotropy}}}function ye(B,C){let le=!1;B.__webglInit===void 0&&(B.__webglInit=!0,C.addEventListener("dispose",X),H(C));const Le=C.source;let Ce=E.get(Le);Ce===void 0&&(Ce={},E.set(Le,Ce));const Be=U(C);if(Be!==B.__cacheKey){Ce[Be]===void 0&&(Ce[Be]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,le=!0),Ce[Be].usedTimes++;const je=Ce[B.__cacheKey];je!==void 0&&(Ce[B.__cacheKey].usedTimes--,je.usedTimes===0&&W(C)),B.__cacheKey=Be,B.__webglTexture=Ce[Be].texture}return le}function ke(B,C,le){return Math.floor(Math.floor(B/le)/C)}function we(B,C,le,Le){const Be=B.updateRanges;if(Be.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,C.width,C.height,le,Le,C.data);else{Be.sort((j,be)=>j.start-be.start);let je=0;for(let j=1;j<Be.length;j++){const be=Be[je],Se=Be[j],He=be.start+be.count,Pe=ke(Se.start,C.width,4),Ge=ke(be.start,C.width,4);Se.start<=He+1&&Pe===Ge&&ke(Se.start+Se.count-1,C.width,4)===Pe?be.count=Math.max(be.count,Se.start+Se.count-be.start):(++je,Be[je]=Se)}Be.length=je+1;const xe=i.getParameter(o.UNPACK_ROW_LENGTH),Ee=i.getParameter(o.UNPACK_SKIP_PIXELS),Fe=i.getParameter(o.UNPACK_SKIP_ROWS);i.pixelStorei(o.UNPACK_ROW_LENGTH,C.width);for(let j=0,be=Be.length;j<be;j++){const Se=Be[j],He=Math.floor(Se.start/4),Pe=Math.ceil(Se.count/4),Ge=He%C.width,rt=Math.floor(He/C.width),ft=Pe,De=1;i.pixelStorei(o.UNPACK_SKIP_PIXELS,Ge),i.pixelStorei(o.UNPACK_SKIP_ROWS,rt),i.texSubImage2D(o.TEXTURE_2D,0,Ge,rt,ft,De,le,Le,C.data)}B.clearUpdateRanges(),i.pixelStorei(o.UNPACK_ROW_LENGTH,xe),i.pixelStorei(o.UNPACK_SKIP_PIXELS,Ee),i.pixelStorei(o.UNPACK_SKIP_ROWS,Fe)}}function Ne(B,C,le){let Le=o.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Le=o.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Le=o.TEXTURE_3D);const Ce=ye(B,C),Be=C.source;i.bindTexture(Le,B.__webglTexture,o.TEXTURE0+le);const je=s.get(Be);if(Be.version!==je.__version||Ce===!0){if(i.activeTexture(o.TEXTURE0+le),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){const De=Bt.getPrimaries(Bt.workingColorSpace),$e=C.colorSpace===Ts?null:Bt.getPrimaries(C.colorSpace),yt=C.colorSpace===Ts||De===$e?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt)}i.pixelStorei(o.UNPACK_ALIGNMENT,C.unpackAlignment);let Ee=A(C.image,!1,l.maxTextureSize);Ee=nt(C,Ee);const Fe=f.convert(C.format,C.colorSpace),j=f.convert(C.type);let be=O(C.internalFormat,Fe,j,C.normalized,C.colorSpace,C.isVideoTexture);$(Le,C);let Se;const He=C.mipmaps,Pe=C.isVideoTexture!==!0,Ge=je.__version===void 0||Ce===!0,rt=Be.dataReady,ft=w(C,Ee);if(C.isDepthTexture)be=b(C.format===Rs,C.type),Ge&&(Pe?i.texStorage2D(o.TEXTURE_2D,1,be,Ee.width,Ee.height):i.texImage2D(o.TEXTURE_2D,0,be,Ee.width,Ee.height,0,Fe,j,null));else if(C.isDataTexture)if(He.length>0){Pe&&Ge&&i.texStorage2D(o.TEXTURE_2D,ft,be,He[0].width,He[0].height);for(let De=0,$e=He.length;De<$e;De++)Se=He[De],Pe?rt&&i.texSubImage2D(o.TEXTURE_2D,De,0,0,Se.width,Se.height,Fe,j,Se.data):i.texImage2D(o.TEXTURE_2D,De,be,Se.width,Se.height,0,Fe,j,Se.data);C.generateMipmaps=!1}else Pe?(Ge&&i.texStorage2D(o.TEXTURE_2D,ft,be,Ee.width,Ee.height),rt&&we(C,Ee,Fe,j)):i.texImage2D(o.TEXTURE_2D,0,be,Ee.width,Ee.height,0,Fe,j,Ee.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Pe&&Ge&&i.texStorage3D(o.TEXTURE_2D_ARRAY,ft,be,He[0].width,He[0].height,Ee.depth);for(let De=0,$e=He.length;De<$e;De++)if(Se=He[De],C.format!==pa)if(Fe!==null)if(Pe){if(rt)if(C.layerUpdates.size>0){const yt=bx(Se.width,Se.height,C.format,C.type);for(const Ye of C.layerUpdates){const Xt=Se.data.subarray(Ye*yt/Se.data.BYTES_PER_ELEMENT,(Ye+1)*yt/Se.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,De,0,0,Ye,Se.width,Se.height,1,Fe,Xt)}}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,De,0,0,0,Se.width,Se.height,Ee.depth,Fe,Se.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,De,be,Se.width,Se.height,Ee.depth,0,Se.data,0,0);else vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pe?rt&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,De,0,0,0,Se.width,Se.height,Ee.depth,Fe,j,Se.data):i.texImage3D(o.TEXTURE_2D_ARRAY,De,be,Se.width,Se.height,Ee.depth,0,Fe,j,Se.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{Pe&&Ge&&i.texStorage2D(o.TEXTURE_2D,ft,be,He[0].width,He[0].height);for(let De=0,$e=He.length;De<$e;De++)Se=He[De],C.format!==pa?Fe!==null?Pe?rt&&i.compressedTexSubImage2D(o.TEXTURE_2D,De,0,0,Se.width,Se.height,Fe,Se.data):i.compressedTexImage2D(o.TEXTURE_2D,De,be,Se.width,Se.height,0,Se.data):vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pe?rt&&i.texSubImage2D(o.TEXTURE_2D,De,0,0,Se.width,Se.height,Fe,j,Se.data):i.texImage2D(o.TEXTURE_2D,De,be,Se.width,Se.height,0,Fe,j,Se.data)}else if(C.isDataArrayTexture)if(Pe){if(Ge&&i.texStorage3D(o.TEXTURE_2D_ARRAY,ft,be,Ee.width,Ee.height,Ee.depth),rt)if(C.layerUpdates.size>0){const De=bx(Ee.width,Ee.height,C.format,C.type);for(const $e of C.layerUpdates){const yt=Ee.data.subarray($e*De/Ee.data.BYTES_PER_ELEMENT,($e+1)*De/Ee.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,$e,Ee.width,Ee.height,1,Fe,j,yt)}C.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Ee.width,Ee.height,Ee.depth,Fe,j,Ee.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,be,Ee.width,Ee.height,Ee.depth,0,Fe,j,Ee.data);else if(C.isData3DTexture)Pe?(Ge&&i.texStorage3D(o.TEXTURE_3D,ft,be,Ee.width,Ee.height,Ee.depth),rt&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Ee.width,Ee.height,Ee.depth,Fe,j,Ee.data)):i.texImage3D(o.TEXTURE_3D,0,be,Ee.width,Ee.height,Ee.depth,0,Fe,j,Ee.data);else if(C.isFramebufferTexture){if(Ge)if(Pe)i.texStorage2D(o.TEXTURE_2D,ft,be,Ee.width,Ee.height);else{let De=Ee.width,$e=Ee.height;for(let yt=0;yt<ft;yt++)i.texImage2D(o.TEXTURE_2D,yt,be,De,$e,0,Fe,j,null),De>>=1,$e>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in o){const De=o.canvas;if(De.hasAttribute("layoutsubtree")||De.setAttribute("layoutsubtree","true"),Ee.parentNode!==De){De.appendChild(Ee),_.add(C),De.onpaint=$e=>{const yt=$e.changedElements;for(const Ye of _)yt.includes(Ye.image)&&(Ye.needsUpdate=!0)},De.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,Ee);else{const yt=o.RGBA,Ye=o.RGBA,Xt=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,0,yt,Ye,Xt,Ee)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(He.length>0){if(Pe&&Ge){const De=Ke(He[0]);i.texStorage2D(o.TEXTURE_2D,ft,be,De.width,De.height)}for(let De=0,$e=He.length;De<$e;De++)Se=He[De],Pe?rt&&i.texSubImage2D(o.TEXTURE_2D,De,0,0,Fe,j,Se):i.texImage2D(o.TEXTURE_2D,De,be,Fe,j,Se);C.generateMipmaps=!1}else if(Pe){if(Ge){const De=Ke(Ee);i.texStorage2D(o.TEXTURE_2D,ft,be,De.width,De.height)}rt&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Fe,j,Ee)}else i.texImage2D(o.TEXTURE_2D,0,be,Fe,j,Ee);z(C)&&C.mipmapsAutoUpdate===!0&&D(Le),je.__version=Be.version,C.onUpdate&&C.onUpdate(C)}B.__version=C.version}function lt(B,C,le){if(C.image.length!==6)return;const Le=ye(B,C),Ce=C.source;i.bindTexture(o.TEXTURE_CUBE_MAP,B.__webglTexture,o.TEXTURE0+le);const Be=s.get(Ce);if(Ce.version!==Be.__version||Le===!0){i.activeTexture(o.TEXTURE0+le);const je=Bt.getPrimaries(Bt.workingColorSpace),xe=C.colorSpace===Ts?null:Bt.getPrimaries(C.colorSpace),Ee=C.colorSpace===Ts||je===xe?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(o.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);const Fe=C.isCompressedTexture||C.image[0].isCompressedTexture,j=C.image[0]&&C.image[0].isDataTexture,be=[];for(let Ye=0;Ye<6;Ye++)!Fe&&!j?be[Ye]=A(C.image[Ye],!0,l.maxCubemapSize):be[Ye]=j?C.image[Ye].image:C.image[Ye],be[Ye]=nt(C,be[Ye]);const Se=be[0],He=f.convert(C.format,C.colorSpace),Pe=f.convert(C.type);let Ge=O(C.internalFormat,He,Pe,C.normalized,C.colorSpace);const rt=C.isVideoTexture!==!0,ft=Be.__version===void 0||Le===!0,De=Ce.dataReady;let $e=w(C,Se);$(o.TEXTURE_CUBE_MAP,C);let yt;if(C.isDepthTexture){if(Ge=b(C.format===Rs,C.type),ft)if(rt)i.texStorage2D(o.TEXTURE_CUBE_MAP,1,Ge,Se.width,Se.height);else for(let Ye=0;Ye<6;Ye++)i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,0,Ge,Se.width,Se.height,0,He,Pe,null)}else if(Fe){rt&&ft&&i.texStorage2D(o.TEXTURE_CUBE_MAP,$e,Ge,Se.width,Se.height);for(let Ye=0;Ye<6;Ye++){yt=be[Ye].mipmaps;for(let Xt=0;Xt<yt.length;Xt++){const un=yt[Xt];C.format!==pa?He!==null?rt?De&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,Xt,0,0,un.width,un.height,He,un.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,Xt,Ge,un.width,un.height,0,un.data):vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):rt?De&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,Xt,0,0,un.width,un.height,He,Pe,un.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,Xt,Ge,un.width,un.height,0,He,Pe,un.data)}}}else{if(yt=C.mipmaps,rt&&ft){yt.length>0&&$e++;const Ye=Ke(be[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,$e,Ge,Ye.width,Ye.height)}for(let Ye=0;Ye<6;Ye++)if(j){rt?De&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,0,0,0,be[Ye].width,be[Ye].height,He,Pe,be[Ye].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,0,Ge,be[Ye].width,be[Ye].height,0,He,Pe,be[Ye].data);for(let Xt=0;Xt<yt.length;Xt++){const ui=yt[Xt].image[Ye].image;rt?De&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,Xt+1,0,0,ui.width,ui.height,He,Pe,ui.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,Xt+1,Ge,ui.width,ui.height,0,He,Pe,ui.data)}}else{rt?De&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,0,0,0,He,Pe,be[Ye]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,0,Ge,He,Pe,be[Ye]);for(let Xt=0;Xt<yt.length;Xt++){const un=yt[Xt];rt?De&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,Xt+1,0,0,He,Pe,un.image[Ye]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,Xt+1,Ge,He,Pe,un.image[Ye])}}}z(C)&&C.mipmapsAutoUpdate===!0&&D(o.TEXTURE_CUBE_MAP),Be.__version=Ce.version,C.onUpdate&&C.onUpdate(C)}B.__version=C.version}function it(B,C,le,Le,Ce,Be){const je=f.convert(le.format,le.colorSpace),xe=f.convert(le.type),Ee=O(le.internalFormat,je,xe,le.normalized,le.colorSpace),Fe=s.get(C),j=s.get(le);if(j.__renderTarget=C,!Fe.__hasExternalTextures){const be=Math.max(1,C.width>>Be),Se=Math.max(1,C.height>>Be);Ce===o.TEXTURE_3D||Ce===o.TEXTURE_2D_ARRAY?i.texImage3D(Ce,Be,Ee,be,Se,C.depth,0,je,xe,null):i.texImage2D(Ce,Be,Ee,be,Se,0,je,xe,null)}i.bindFramebuffer(o.FRAMEBUFFER,B),Ve(C)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Le,Ce,j.__webglTexture,0,jt(C)):(Ce===o.TEXTURE_2D||Ce>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Ce<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,Le,Ce,j.__webglTexture,Be),i.bindFramebuffer(o.FRAMEBUFFER,null)}function mt(B,C,le){if(o.bindRenderbuffer(o.RENDERBUFFER,B),C.depthBuffer){const Le=C.depthTexture,Ce=Le&&Le.isDepthTexture?Le.type:null,Be=b(C.stencilBuffer,Ce),je=C.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;Ve(C)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,jt(C),Be,C.width,C.height):le?o.renderbufferStorageMultisample(o.RENDERBUFFER,jt(C),Be,C.width,C.height):o.renderbufferStorage(o.RENDERBUFFER,Be,C.width,C.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,je,o.RENDERBUFFER,B)}else{const Le=C.textures;for(let Ce=0;Ce<Le.length;Ce++){const Be=Le[Ce],je=f.convert(Be.format,Be.colorSpace),xe=f.convert(Be.type),Ee=O(Be.internalFormat,je,xe,Be.normalized,Be.colorSpace);Ve(C)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,jt(C),Ee,C.width,C.height):le?o.renderbufferStorageMultisample(o.RENDERBUFFER,jt(C),Ee,C.width,C.height):o.renderbufferStorage(o.RENDERBUFFER,Ee,C.width,C.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function St(B,C,le){const Le=C.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(o.FRAMEBUFFER,B),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Ce=s.get(C.depthTexture);Ce.__renderTarget=C;const Be=Le?C.depthTexture.image[0]:C.depthTexture.image;(!Ce.__webglTexture||Be.width!==C.width||Be.height!==C.height)&&(Be.width=C.width,Be.height=C.height,C.depthTexture.needsUpdate=!0),Le?me(C.depthTexture,0):P(C.depthTexture,0);const je=Ce.__webglTexture,xe=jt(C),Ee=Le?o.TEXTURE_CUBE_MAP_POSITIVE_X+le:o.TEXTURE_2D,Fe=C.depthTexture.format===Rs?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(C.depthTexture.format===Ns)Ve(C)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Fe,Ee,je,0,xe):o.framebufferTexture2D(o.FRAMEBUFFER,Fe,Ee,je,0);else if(C.depthTexture.format===Rs)Ve(C)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Fe,Ee,je,0,xe):o.framebufferTexture2D(o.FRAMEBUFFER,Fe,Ee,je,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ot(B){const C=s.get(B),le=B.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==B.depthTexture){const Le=B.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Le){const Ce=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Le.removeEventListener("dispose",Ce)};Le.addEventListener("dispose",Ce),C.__depthDisposeCallback=Ce}C.__boundDepthTexture=Le}if(B.depthTexture&&!C.__autoAllocateDepthBuffer)if(le)for(let Le=0;Le<6;Le++)St(C.__webglFramebuffer[Le],B,Le);else B.texture.mipmaps.length>0?St(C.__webglFramebuffer[0],B,0):St(C.__webglFramebuffer,B,0);else if(le){C.__webglDepthbuffer=[];for(let Le=0;Le<6;Le++)if(i.bindFramebuffer(o.FRAMEBUFFER,C.__webglFramebuffer[Le]),C.__webglDepthbuffer[Le]===void 0)C.__webglDepthbuffer[Le]=o.createRenderbuffer(),mt(C.__webglDepthbuffer[Le],B,!1);else{const Ce=B.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Be=C.__webglDepthbuffer[Le];o.bindRenderbuffer(o.RENDERBUFFER,Be),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ce,o.RENDERBUFFER,Be)}}else if(B.texture.mipmaps.length>0?i.bindFramebuffer(o.FRAMEBUFFER,C.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=o.createRenderbuffer(),mt(C.__webglDepthbuffer,B,!1);else{const Ce=B.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Be=C.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Be),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ce,o.RENDERBUFFER,Be)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function rn(B,C,le){const Le=s.get(B);C!==void 0&&it(Le.__webglFramebuffer,B,B.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),le!==void 0&&Ot(B)}function tn(B){const C=B.texture,le=s.get(B),Le=s.get(C);B.addEventListener("dispose",k),H(B);const Ce=B.textures,Be=B.isWebGLCubeRenderTarget===!0,je=Ce.length>1;if(je||(Le.__webglTexture===void 0&&(Le.__webglTexture=o.createTexture()),Le.__version=C.version,d.memory.textures++),Be){le.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(C.mipmaps.length>0){le.__webglFramebuffer[xe]=[];for(let Ee=0;Ee<C.mipmaps.length;Ee++)le.__webglFramebuffer[xe][Ee]=o.createFramebuffer()}else le.__webglFramebuffer[xe]=o.createFramebuffer()}else{if(C.mipmaps.length>0){le.__webglFramebuffer=[];for(let xe=0;xe<C.mipmaps.length;xe++)le.__webglFramebuffer[xe]=o.createFramebuffer()}else le.__webglFramebuffer=o.createFramebuffer();if(je)for(let xe=0,Ee=Ce.length;xe<Ee;xe++){const Fe=s.get(Ce[xe]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=o.createTexture(),d.memory.textures++)}if(B.samples>0&&Ve(B)===!1){le.__webglMultisampledFramebuffer=o.createFramebuffer(),le.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,le.__webglMultisampledFramebuffer);for(let xe=0;xe<Ce.length;xe++){const Ee=Ce[xe];le.__webglColorRenderbuffer[xe]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,le.__webglColorRenderbuffer[xe]);const Fe=f.convert(Ee.format,Ee.colorSpace),j=f.convert(Ee.type),be=O(Ee.internalFormat,Fe,j,Ee.normalized,Ee.colorSpace,B.isXRRenderTarget===!0),Se=jt(B);o.renderbufferStorageMultisample(o.RENDERBUFFER,Se,be,B.width,B.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+xe,o.RENDERBUFFER,le.__webglColorRenderbuffer[xe])}o.bindRenderbuffer(o.RENDERBUFFER,null),B.depthBuffer&&(le.__webglDepthRenderbuffer=o.createRenderbuffer(),mt(le.__webglDepthRenderbuffer,B,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(Be){i.bindTexture(o.TEXTURE_CUBE_MAP,Le.__webglTexture),$(o.TEXTURE_CUBE_MAP,C);for(let xe=0;xe<6;xe++)if(C.mipmaps.length>0)for(let Ee=0;Ee<C.mipmaps.length;Ee++)it(le.__webglFramebuffer[xe][Ee],B,C,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ee);else it(le.__webglFramebuffer[xe],B,C,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);z(C)?D(o.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),i.unbindTexture()}else if(je){for(let xe=0,Ee=Ce.length;xe<Ee;xe++){const Fe=Ce[xe],j=s.get(Fe);let be=o.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(be=B.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(be,j.__webglTexture),$(be,Fe),it(le.__webglFramebuffer,B,Fe,o.COLOR_ATTACHMENT0+xe,be,0),z(Fe)&&D(be)}i.unbindTexture()}else{let xe=o.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(xe=B.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(xe,Le.__webglTexture),$(xe,C),C.mipmaps.length>0)for(let Ee=0;Ee<C.mipmaps.length;Ee++)it(le.__webglFramebuffer[Ee],B,C,o.COLOR_ATTACHMENT0,xe,Ee);else it(le.__webglFramebuffer,B,C,o.COLOR_ATTACHMENT0,xe,0);z(C)?D(xe):C.mipmaps.length>0&&o.texParameteri(xe,o.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),i.unbindTexture()}B.depthBuffer&&Ot(B)}function Q(B){const C=B.textures;for(let le=0,Le=C.length;le<Le;le++){const Ce=C[le];if(z(Ce)&&Ce.mipmapsAutoUpdate===!0){const Be=I(B),je=s.get(Ce).__webglTexture;i.bindTexture(Be,je),D(Be),i.unbindTexture()}}}const Nn=[];function Vt(B){if(B.samples>0){if(Ve(B)===!1){const C=B.textures,le=B.width,Le=B.height;let Ce=o.COLOR_BUFFER_BIT;const Be=B.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,je=s.get(B),xe=C.length>1;if(xe)for(let Fe=0;Fe<C.length;Fe++)i.bindFramebuffer(o.FRAMEBUFFER,je.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Fe,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,je.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Fe,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,je.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,je.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let Fe=0;Fe<C.length;Fe++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(Ce|=o.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(Ce|=o.STENCIL_BUFFER_BIT)),xe){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,je.__webglColorRenderbuffer[Fe]);const j=s.get(C[Fe]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,j,0)}o.blitFramebuffer(0,0,le,Le,0,0,le,Le,Ce,o.NEAREST),m===!0&&(Nn.length=0,Nn.push(o.COLOR_ATTACHMENT0+Fe),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&Nn.push(Be),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Nn))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),xe)for(let Fe=0;Fe<C.length;Fe++){i.bindFramebuffer(o.FRAMEBUFFER,je.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Fe,o.RENDERBUFFER,je.__webglColorRenderbuffer[Fe]);const j=s.get(C[Fe]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,je.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Fe,o.TEXTURE_2D,j,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,je.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&m){const C=B.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[C])}}}function jt(B){return Math.min(l.maxSamples,B.samples)}function Ve(B){const C=s.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function ot(B){const C=d.render.frame;S.get(B)!==C&&(S.set(B,C),B.update())}function nt(B,C){const le=B.colorSpace,Le=B.format,Ce=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||le!==$u&&le!==Ts&&(Bt.getTransfer(le)===$t?(Le!==pa||Ce!==Mi)&&vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):kt("WebGLTextures: Unsupported texture color space:",le)),C}function Ke(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(g.width=B.naturalWidth||B.width,g.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(g.width=B.displayWidth,g.height=B.displayHeight):(g.width=B.width,g.height=B.height),g}this.allocateTextureUnit=Je,this.resetTextureUnits=re,this.getTextureUnits=_e,this.setTextureUnits=Oe,this.setTexture2D=P,this.setTexture2DArray=ve,this.setTexture3D=Re,this.setTextureCube=me,this.rebindTextures=rn,this.setupRenderTarget=tn,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=it,this.useMultisampledRTT=Ve,this.dispose=ee}function yR(o,t){function i(s,l=Ts){let f;const d=Bt.getTransfer(l);if(s===Mi)return o.UNSIGNED_BYTE;if(s===mm)return o.UNSIGNED_SHORT_4_4_4_4;if(s===gm)return o.UNSIGNED_SHORT_5_5_5_1;if(s===mS)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===gS)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===hS)return o.BYTE;if(s===pS)return o.SHORT;if(s===kl)return o.UNSIGNED_SHORT;if(s===pm)return o.INT;if(s===ga)return o.UNSIGNED_INT;if(s===ha)return o.FLOAT;if(s===va)return o.HALF_FLOAT;if(s===vS)return o.ALPHA;if(s===_S)return o.RGB;if(s===pa)return o.RGBA;if(s===Ns)return o.DEPTH_COMPONENT;if(s===Rs)return o.DEPTH_STENCIL;if(s===xS)return o.RED;if(s===vm)return o.RED_INTEGER;if(s===or)return o.RG;if(s===_m)return o.RG_INTEGER;if(s===xm)return o.RGBA_INTEGER;if(s===Xu||s===Wu||s===qu||s===Yu)if(d===$t)if(f=t.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===Xu)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Wu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===qu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Yu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=t.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===Xu)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Wu)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===qu)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Yu)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Lp||s===Up||s===Op||s===Pp)if(f=t.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===Lp)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Up)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Op)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Pp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===zp||s===Ip||s===Bp||s===Fp||s===Hp||s===Qu||s===Gp)if(f=t.get("WEBGL_compressed_texture_etc"),f!==null){if(s===zp||s===Ip)return d===$t?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===Bp)return d===$t?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC;if(s===Fp)return f.COMPRESSED_R11_EAC;if(s===Hp)return f.COMPRESSED_SIGNED_R11_EAC;if(s===Qu)return f.COMPRESSED_RG11_EAC;if(s===Gp)return f.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===kp||s===Vp||s===jp||s===Xp||s===Wp||s===qp||s===Yp||s===Zp||s===Kp||s===Qp||s===Jp||s===$p||s===em||s===tm)if(f=t.get("WEBGL_compressed_texture_astc"),f!==null){if(s===kp)return d===$t?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Vp)return d===$t?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===jp)return d===$t?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Xp)return d===$t?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Wp)return d===$t?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===qp)return d===$t?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Yp)return d===$t?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Zp)return d===$t?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Kp)return d===$t?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Qp)return d===$t?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Jp)return d===$t?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===$p)return d===$t?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===em)return d===$t?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===tm)return d===$t?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===nm||s===im||s===am)if(f=t.get("EXT_texture_compression_bptc"),f!==null){if(s===nm)return d===$t?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===im)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===am)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===sm||s===rm||s===Ju||s===om)if(f=t.get("EXT_texture_compression_rgtc"),f!==null){if(s===sm)return f.COMPRESSED_RED_RGTC1_EXT;if(s===rm)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Ju)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===om)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Co?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const MR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bR=`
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

}`;class ER{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i){if(this.texture===null){const s=new zS(t.texture);(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,s=new lr({vertexShader:MR,fragmentShader:bR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new ut(new ql(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class TR extends cr{constructor(t,i){super();const s=this;let l=null,f=1,d=null,h="local-floor",m=1,g=null,S=null,_=null,v=null,E=null,T=null;const L=typeof XRWebGLBinding<"u",M=new ER,y={},A=i.getContextAttributes();let z=null,D=null;const I=[],O=[],b=new xt;let w=null,H=null;const F=new Zi;F.viewport=new pn;const X=new Zi;X.viewport=new pn;const k=[F,X],oe=new IT;let V=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let P=I[U];return P===void 0&&(P=new $h,I[U]=P),P.getTargetRaySpace()},this.getControllerGrip=function(U){let P=I[U];return P===void 0&&(P=new $h,I[U]=P),P.getGripSpace()},this.getHand=function(U){let P=I[U];return P===void 0&&(P=new $h,I[U]=P),P.getHandSpace()};function q(U){const P=O.indexOf(U.inputSource);if(P===-1)return;const ve=I[P];ve!==void 0&&(ve.update(U.inputSource,U.frame,g||d),ve.dispatchEvent({type:U.type,data:U.inputSource}))}function W(){l.removeEventListener("select",q),l.removeEventListener("selectstart",q),l.removeEventListener("selectend",q),l.removeEventListener("squeeze",q),l.removeEventListener("squeezestart",q),l.removeEventListener("squeezeend",q),l.removeEventListener("end",W),l.removeEventListener("inputsourceschange",se);for(let U=0;U<I.length;U++){const P=O[U];P!==null&&(O[U]=null,I[U].disconnect(P))}V=null,ee=null,M.reset();for(const U in y)delete y[U];if(t.setRenderTarget(z),E=null,v=null,_=null,l=null,D=null,Je.stop(),s.isPresenting=!1,t.setPixelRatio(w),t.setSize(b.width,b.height,!1),H!==null){const U=H.camera;U.fov=H.fov,U.zoom=H.zoom,U.updateProjectionMatrix(),H=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){f=U,s.isPresenting===!0&&vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){h=U,s.isPresenting===!0&&vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||d},this.setReferenceSpace=function(U){g=U},this.getBaseLayer=function(){return v!==null?v:E},this.getBinding=function(){return _===null&&L&&(_=new XRWebGLBinding(l,i)),_},this.getFrame=function(){return T},this.getSession=function(){return l},this.setSession=async function(U){if(l=U,l!==null){if(z=t.getRenderTarget(),l.addEventListener("select",q),l.addEventListener("selectstart",q),l.addEventListener("selectend",q),l.addEventListener("squeeze",q),l.addEventListener("squeezestart",q),l.addEventListener("squeezeend",q),l.addEventListener("end",W),l.addEventListener("inputsourceschange",se),A.xrCompatible!==!0&&await i.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(b),L&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Re=null,me=null;A.depth&&(me=A.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,ve=A.stencil?Rs:Ns,Re=A.stencil?Co:ga);const Ue={colorFormat:i.RGBA8,depthFormat:me,scaleFactor:f};_=this.getBinding(),v=_.createProjectionLayer(Ue),l.updateRenderState({layers:[v]}),t.setPixelRatio(1),t.setSize(v.textureWidth,v.textureHeight,!1),D=new ma(v.textureWidth,v.textureHeight,{format:pa,type:Mi,depthTexture:new Ro(v.textureWidth,v.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:A.stencil,colorSpace:t.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}else{const ve={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:f};E=new XRWebGLLayer(l,i,ve),l.updateRenderState({baseLayer:E}),t.setPixelRatio(1),t.setSize(E.framebufferWidth,E.framebufferHeight,!1),D=new ma(E.framebufferWidth,E.framebufferHeight,{format:pa,type:Mi,colorSpace:t.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(m),g=null,d=await l.requestReferenceSpace(h),Je.setContext(l),Je.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function se(U){for(let P=0;P<U.removed.length;P++){const ve=U.removed[P],Re=O.indexOf(ve);Re>=0&&(O[Re]=null,I[Re].disconnect(ve))}for(let P=0;P<U.added.length;P++){const ve=U.added[P];let Re=O.indexOf(ve);if(Re===-1){for(let Ue=0;Ue<I.length;Ue++)if(Ue>=O.length){O.push(ve),Re=Ue;break}else if(O[Ue]===null){O[Ue]=ve,Re=Ue;break}if(Re===-1)break}const me=I[Re];me&&me.connect(ve)}}function K(U,P){P===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(P.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(l===null)return;let P=U.near,ve=U.far;M.texture!==null&&(M.depthNear>0&&(P=M.depthNear),M.depthFar>0&&(ve=M.depthFar)),oe.near=X.near=F.near=P,oe.far=X.far=F.far=ve,(V!==oe.near||ee!==oe.far)&&(l.updateRenderState({depthNear:oe.near,depthFar:oe.far}),V=oe.near,ee=oe.far),oe.layers.mask=U.layers.mask|6,F.layers.mask=oe.layers.mask&-5,X.layers.mask=oe.layers.mask&-3;const Re=U.parent,me=oe.cameras;K(oe,Re);for(let Ue=0;Ue<me.length;Ue++)K(me[Ue],Re);oe.projectionMatrix.copy(F.projectionMatrix),oe.projectionMatrixInverse.copy(F.projectionMatrixInverse),H===null&&U.isPerspectiveCamera&&(H={camera:U,fov:U.fov,zoom:U.zoom}),re(U,oe,Re)};function re(U,P,ve){ve===null?U.matrix.copy(P.matrixWorld):(U.matrix.copy(ve.matrixWorld),U.matrix.invert(),U.matrix.multiply(P.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(P.projectionMatrix),U.projectionMatrixInverse.copy(P.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=cm*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return oe},this.getFoveation=function(){if(!(v===null&&E===null))return m},this.setFoveation=function(U){m=U,v!==null&&(v.fixedFoveation=U),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=U)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(oe)},this.getCameraTexture=function(U){return y[U]};let _e=null;function Oe(U,P){if(S=P.getViewerPose(g||d),T=P,S!==null){const ve=S.views;E!==null&&(t.setRenderTargetFramebuffer(D,E.framebuffer),t.setRenderTarget(D));let Re=!1;ve.length!==oe.cameras.length&&(oe.cameras.length=0,Re=!0);for(let ae=0;ae<ve.length;ae++){const $=ve[ae];let ye=null;if(E!==null)ye=E.getViewport($);else{const we=_.getViewSubImage(v,$);ye=we.viewport,ae===0&&(t.setRenderTargetTextures(D,we.colorTexture,we.depthStencilTexture),t.setRenderTarget(D))}let ke=k[ae];ke===void 0&&(ke=new Zi,ke.layers.enable(ae),ke.viewport=new pn,k[ae]=ke),ke.matrix.fromArray($.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray($.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(ye.x,ye.y,ye.width,ye.height),ae===0&&(oe.matrix.copy(ke.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale)),Re===!0&&oe.cameras.push(ke)}const me=l.enabledFeatures;if(me&&me.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&L){_=s.getBinding();const ae=_.getDepthInformation(ve[0]);ae&&ae.isValid&&ae.texture&&M.init(ae,l.renderState)}if(me&&me.includes("camera-access")&&L){t.state.unbindTexture(),_=s.getBinding();for(let ae=0;ae<ve.length;ae++){const $=ve[ae].camera;if($){let ye=y[$];ye||(ye=new zS,y[$]=ye);const ke=_.getCameraImage($);ye.sourceTexture=ke}}}}for(let ve=0;ve<I.length;ve++){const Re=O[ve],me=I[ve];Re!==null&&me!==void 0&&me.update(Re,P,g||d)}_e&&_e(U,P),P.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:P}),T=null}const Je=new GS;Je.setAnimationLoop(Oe),this.setAnimationLoop=function(U){_e=U},this.dispose=function(){}}}const AR=new cn,QS=new _t;QS.set(-1,0,0,0,1,0,0,0,1);function CR(o,t){function i(M,y){M.matrixAutoUpdate===!0&&M.updateMatrix(),y.value.copy(M.matrix)}function s(M,y){y.color.getRGB(M.fogColor.value,IS(o)),y.isFog?(M.fogNear.value=y.near,M.fogFar.value=y.far):y.isFogExp2&&(M.fogDensity.value=y.density)}function l(M,y,A,z,D){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?f(M,y):y.isMeshLambertMaterial?(f(M,y),y.envMap&&(M.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(f(M,y),_(M,y)):y.isMeshPhongMaterial?(f(M,y),S(M,y),y.envMap&&(M.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(f(M,y),v(M,y),y.isMeshPhysicalMaterial&&E(M,y,D)):y.isMeshMatcapMaterial?(f(M,y),T(M,y)):y.isMeshDepthMaterial?f(M,y):y.isMeshDistanceMaterial?(f(M,y),L(M,y)):y.isMeshNormalMaterial?f(M,y):y.isLineBasicMaterial?(d(M,y),y.isLineDashedMaterial&&h(M,y)):y.isPointsMaterial?m(M,y,A,z):y.isSpriteMaterial?g(M,y):y.isShadowMaterial?(M.color.value.copy(y.color),M.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function f(M,y){M.opacity.value=y.opacity,y.color&&M.diffuse.value.copy(y.color),y.emissive&&M.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(M.map.value=y.map,i(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.bumpMap&&(M.bumpMap.value=y.bumpMap,i(y.bumpMap,M.bumpMapTransform),M.bumpScale.value=y.bumpScale,y.side===ci&&(M.bumpScale.value*=-1)),y.normalMap&&(M.normalMap.value=y.normalMap,i(y.normalMap,M.normalMapTransform),M.normalScale.value.copy(y.normalScale),y.side===ci&&M.normalScale.value.negate()),y.displacementMap&&(M.displacementMap.value=y.displacementMap,i(y.displacementMap,M.displacementMapTransform),M.displacementScale.value=y.displacementScale,M.displacementBias.value=y.displacementBias),y.emissiveMap&&(M.emissiveMap.value=y.emissiveMap,i(y.emissiveMap,M.emissiveMapTransform)),y.specularMap&&(M.specularMap.value=y.specularMap,i(y.specularMap,M.specularMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest);const A=t.get(y),z=A.envMap,D=A.envMapRotation;z&&(M.envMap.value=z,M.envMapRotation.value.setFromMatrix4(AR.makeRotationFromEuler(D)).transpose(),z.isCubeTexture&&z.isRenderTargetTexture===!1&&M.envMapRotation.value.premultiply(QS),M.reflectivity.value=y.reflectivity,M.ior.value=y.ior,M.refractionRatio.value=y.refractionRatio),y.lightMap&&(M.lightMap.value=y.lightMap,M.lightMapIntensity.value=y.lightMapIntensity,i(y.lightMap,M.lightMapTransform)),y.aoMap&&(M.aoMap.value=y.aoMap,M.aoMapIntensity.value=y.aoMapIntensity,i(y.aoMap,M.aoMapTransform))}function d(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,y.map&&(M.map.value=y.map,i(y.map,M.mapTransform))}function h(M,y){M.dashSize.value=y.dashSize,M.totalSize.value=y.dashSize+y.gapSize,M.scale.value=y.scale}function m(M,y,A,z){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.size.value=y.size*A,M.scale.value=z*.5,y.map&&(M.map.value=y.map,i(y.map,M.uvTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function g(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.rotation.value=y.rotation,y.map&&(M.map.value=y.map,i(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function S(M,y){M.specular.value.copy(y.specular),M.shininess.value=Math.max(y.shininess,1e-4)}function _(M,y){y.gradientMap&&(M.gradientMap.value=y.gradientMap)}function v(M,y){M.metalness.value=y.metalness,y.metalnessMap&&(M.metalnessMap.value=y.metalnessMap,i(y.metalnessMap,M.metalnessMapTransform)),M.roughness.value=y.roughness,y.roughnessMap&&(M.roughnessMap.value=y.roughnessMap,i(y.roughnessMap,M.roughnessMapTransform)),y.envMap&&(M.envMapIntensity.value=y.envMapIntensity)}function E(M,y,A){M.ior.value=y.ior,y.diffuseRoughness>0&&(M.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(M.diffuseRoughnessMap.value=y.diffuseRoughnessMap,i(y.diffuseRoughnessMap,M.diffuseRoughnessMapTransform))),y.sheen>0&&(M.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),M.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(M.sheenColorMap.value=y.sheenColorMap,i(y.sheenColorMap,M.sheenColorMapTransform)),y.sheenRoughnessMap&&(M.sheenRoughnessMap.value=y.sheenRoughnessMap,i(y.sheenRoughnessMap,M.sheenRoughnessMapTransform))),y.clearcoat>0&&(M.clearcoat.value=y.clearcoat,M.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(M.clearcoatMap.value=y.clearcoatMap,i(y.clearcoatMap,M.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,i(y.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(M.clearcoatNormalMap.value=y.clearcoatNormalMap,i(y.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===ci&&M.clearcoatNormalScale.value.negate())),y.dispersion>0&&(M.dispersion.value=y.dispersion),y.retroreflectivity>0&&(M.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(M.iridescence.value=y.iridescence,M.iridescenceIOR.value=y.iridescenceIOR,M.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,M.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(M.iridescenceMap.value=y.iridescenceMap,i(y.iridescenceMap,M.iridescenceMapTransform)),y.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=y.iridescenceThicknessMap,i(y.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),y.transmission>0&&(M.transmission.value=y.transmission,M.transmissionSamplerMap.value=A.texture,M.transmissionSamplerSize.value.set(A.width,A.height),y.transmissionMap&&(M.transmissionMap.value=y.transmissionMap,i(y.transmissionMap,M.transmissionMapTransform)),M.thickness.value=y.thickness,y.thicknessMap&&(M.thicknessMap.value=y.thicknessMap,i(y.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=y.attenuationDistance,M.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(M.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(M.anisotropyMap.value=y.anisotropyMap,i(y.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=y.specularIntensity,M.specularColor.value.copy(y.specularColor),y.specularColorMap&&(M.specularColorMap.value=y.specularColorMap,i(y.specularColorMap,M.specularColorMapTransform)),y.specularIntensityMap&&(M.specularIntensityMap.value=y.specularIntensityMap,i(y.specularIntensityMap,M.specularIntensityMapTransform))}function T(M,y){y.matcap&&(M.matcap.value=y.matcap)}function L(M,y){const A=t.get(y).light;M.referencePosition.value.setFromMatrixPosition(A.matrixWorld),M.nearDistance.value=A.shadow.camera.near,M.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function RR(o,t,i,s){let l={},f={};function d(A,z){const D=z.program;s.uniformBlockBinding(A,D,l[A.id])}function h(A,z){let D=l[A.id];D===void 0&&(T(A),D=m(A),l[A.id]=D,A.addEventListener("dispose",M));const I=z.program;s.updateUBOMapping(A,I);const O=t.render.frame;f[A.id]!==O&&(g(A),f[A.id]=O)}function m(A){const z=o.createBuffer(),D=A.__size,I=A.usage;return o.bindBuffer(o.UNIFORM_BUFFER,z),o.bufferData(o.UNIFORM_BUFFER,D,I),o.bindBuffer(o.UNIFORM_BUFFER,null),z}function g(A){const z=l[A.id],D=A.uniforms,I=A.__cache;o.bindBuffer(o.UNIFORM_BUFFER,z);for(let O=0,b=D.length;O<b;O++){const w=D[O];if(Array.isArray(w))for(let H=0,F=w.length;H<F;H++)S(w[H],O,H,I);else S(w,O,0,I)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function S(A,z,D,I){if(v(A,z,D,I)===!0){const O=A.__offset,b=A.value;if(Array.isArray(b)){let w=0;for(let H=0;H<b.length;H++){const F=b[H],X=L(F,!0);_(F,A.__data,w),w+=X.storage/Float32Array.BYTES_PER_ELEMENT}}else _(b,A.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,O,A.__data)}}function _(A,z,D){typeof A=="number"||typeof A=="boolean"?z[D]=A:A.isMatrix3?(z[D]=A.elements[0],z[D+1]=A.elements[1],z[D+2]=A.elements[2],z[D+3]=0,z[D+4]=A.elements[3],z[D+5]=A.elements[4],z[D+6]=A.elements[5],z[D+7]=0,z[D+8]=A.elements[6],z[D+9]=A.elements[7],z[D+10]=A.elements[8],z[D+11]=0):ArrayBuffer.isView(A)?z.set(A.subarray(0,z.length-D),D):A.toArray(z,D)}function v(A,z,D,I){const O=A.value,b=z+"_"+D;if(Array.isArray(O)){I[b]===void 0&&(I[b]=[]);const w=I[b];let H=!1;for(let F=0;F<O.length;F++)E(O[F],w,F)===!0&&(H=!0);return H}return E(O,I,b)}function E(A,z,D){if(z[D]===void 0)return typeof A=="number"||typeof A=="boolean"?z[D]=A:ArrayBuffer.isView(A)?z[D]=A.slice():z[D]=A.clone(),!0;{const I=z[D];if(typeof A=="number"||typeof A=="boolean"){if(I!==A)return z[D]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(I.equals(A)===!1)return I.copy(A),!0}}return!1}function T(A){const z=A.uniforms;let D=0;const I=16;for(let b=0,w=z.length;b<w;b++){const H=Array.isArray(z[b])?z[b]:[z[b]];for(let F=0,X=H.length;F<X;F++){const k=H[F],oe=Array.isArray(k.value)?k.value:[k.value],V=Array.isArray(z[b])||Array.isArray(k.value);let ee=D;for(let W=0,se=oe.length;W<se;W++){const K=oe[W],re=L(K,V),_e=D%I,Oe=_e%re.boundary,Je=_e+Oe;D+=Oe,Je!==0&&I-Je<re.storage&&(D+=I-Je),W===0&&(ee=D),D+=re.storage}const q=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new q((D-ee)/Float32Array.BYTES_PER_ELEMENT),k.__offset=ee}}const O=D%I;return O>0&&(D+=I-O),A.__size=D,A.__cache={},this}function L(A,z){const D={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(D.boundary=4,D.storage=4):A.isVector2?(D.boundary=8,D.storage=8):A.isVector3||A.isColor?(D.boundary=16,D.storage=12):A.isVector4?(D.boundary=16,D.storage=16):A.isMatrix3?(D.boundary=16,D.storage=48):A.isMatrix4?(D.boundary=16,D.storage=64):A.isTexture?vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(D.boundary=16,D.storage=A.byteLength):vt("WebGLRenderer: Unsupported uniform value type.",A),z===!0&&(D.boundary=16,D.storage=Math.ceil(D.storage/16)*16),D}function M(A){const z=A.target;z.removeEventListener("dispose",M),o.deleteBuffer(l[z.id]),delete l[z.id],delete f[z.id]}function y(){for(const A in l)o.deleteBuffer(l[A]);l={},f={}}return{bind:d,update:h,dispose:y}}const wR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let fa=null;function NR(){return fa===null&&(fa=new bT(wR,16,16,or,va),fa.name="DFG_LUT",fa.minFilter=li,fa.magFilter=li,fa.wrapS=Ha,fa.wrapT=Ha,fa.generateMipmaps=!1,fa.needsUpdate=!0),fa}class DR{constructor(t={}){const{canvas:i=YE(),context:s=null,depth:l=!0,stencil:f=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:g=!1,powerPreference:S="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:v=!1,outputBufferType:E=Mi}=t;this.isWebGLRenderer=!0;let T;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");T=s.getContextAttributes().alpha}else T=d;const L=E,M=new Set([xm,_m,vm]),y=new Set([Mi,ga,kl,Co,mm,gm]),A=new Uint32Array(4),z=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]};let I=null,O=null;const b=[],w=[];let H=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ga,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const F=this;let X=!1,k=null,oe=null,V=null,ee=null;this._outputColorSpace=Pi;let q=0,W=0,se=null,K=-1,re=null;const _e=new pn,Oe=new pn;let Je=null;const U=new Lt(0);let P=0,ve=i.width,Re=i.height,me=1,Ue=null,te=null;const ae=new pn(0,0,ve,Re),$=new pn(0,0,ve,Re);let ye=!1;const ke=new jl,we=new bm;let Ne=!1,lt=!1;const it=new cn,mt=new ue,St=new pn,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let rn=!1;function tn(){return se===null?me:1}let Q=s;function Nn(N,Y){return i.getContext(N,Y)}let Vt,jt,Ve,ot,nt,Ke,B,C,le,Le,Ce,Be,je,xe,Ee,Fe,j,be,Se,He,Pe,Ge,rt;try{const N={alpha:!0,depth:l,stencil:f,antialias:h,premultipliedAlpha:m,preserveDrawingBuffer:g,powerPreference:S,failIfMajorPerformanceCaveat:_};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${hm}`),i.addEventListener("webglcontextlost",$e,!1),i.addEventListener("webglcontextrestored",yt,!1),i.addEventListener("webglcontextcreationerror",Ye,!1),Q===null){const Y="webgl2";if(Q=Nn(Y,N),Q===null)throw Nn(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ft()}catch(N){throw i.removeEventListener("webglcontextlost",$e,!1),i.removeEventListener("webglcontextrestored",yt,!1),i.removeEventListener("webglcontextcreationerror",Ye,!1),kt("WebGLRenderer: "+N.message),N}function ft(){Vt=new OC(Q),Vt.init(),Pe=new yR(Q,Vt),jt=new bC(Q,Vt,t,Pe),Ve=new xR(Q,Vt),jt.reversedDepthBuffer&&v&&Ve.buffers.depth.setReversed(!0),oe=Q.createFramebuffer(),V=Q.createFramebuffer(),ee=Q.createFramebuffer(),ot=new IC(Q),nt=new sR,Ke=new SR(Q,Vt,Ve,nt,jt,Pe,ot),B=new UC(F),C=new FT(Q),Ge=new yC(Q,C),le=new PC(Q,C,ot,Ge),Le=new FC(Q,le,C,Ge,ot),be=new BC(Q,jt,Ke),Ee=new EC(nt),Ce=new aR(F,B,Vt,jt,Ge,Ee),Be=new CR(F,nt),je=new oR,xe=new hR(Vt),j=new SC(F,B,Ve,Le,T,m),Fe=new _R(F,Le,jt),rt=new RR(Q,ot,jt,Ve),Se=new MC(Q,Vt,ot),He=new zC(Q,Vt,ot),ot.programs=Ce.programs,F.capabilities=jt,F.extensions=Vt,F.properties=nt,F.renderLists=je,F.shadowMap=Fe,F.state=Ve,F.info=ot}L!==Mi&&(H=new GC(L,i.width,i.height,h,l,f));const De=new TR(F,Q);this.xr=De,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){const N=Vt.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){const N=Vt.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(N){N!==void 0&&(me=N,this.setSize(ve,Re,!1))},this.getSize=function(N){return N.set(ve,Re)},this.setSize=function(N,Y,ge=!0){if(De.isPresenting){vt("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=N,Re=Y,i.width=Math.floor(N*me),i.height=Math.floor(Y*me),ge===!0&&(i.style.width=N+"px",i.style.height=Y+"px"),H!==null&&H.setSize(i.width,i.height),this.setViewport(0,0,N,Y)},this.getDrawingBufferSize=function(N){return N.set(ve*me,Re*me).floor()},this.setDrawingBufferSize=function(N,Y,ge){ve=N,Re=Y,me=ge,i.width=Math.floor(N*ge),i.height=Math.floor(Y*ge),this.setViewport(0,0,N,Y)},this.setEffects=function(N){if(L===Mi){kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let Y=0;Y<N.length;Y++)if(N[Y].isOutputPass===!0){vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}H.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(_e)},this.getViewport=function(N){return N.copy(ae)},this.setViewport=function(N,Y,ge,fe){N.isVector4?ae.set(N.x,N.y,N.z,N.w):ae.set(N,Y,ge,fe),Ve.viewport(_e.copy(ae).multiplyScalar(tn()).round())},this.getScissor=function(N){return N.copy($)},this.setScissor=function(N,Y,ge,fe){N.isVector4?$.set(N.x,N.y,N.z,N.w):$.set(N,Y,ge,fe),Ve.scissor(Oe.copy($).multiplyScalar(tn()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(N){Ve.setScissorTest(ye=N)},this.setOpaqueSort=function(N){Ue=N},this.setTransparentSort=function(N){te=N},this.getClearColor=function(N){return N.copy(j.getClearColor())},this.setClearColor=function(){j.setClearColor(...arguments)},this.getClearAlpha=function(){return j.getClearAlpha()},this.setClearAlpha=function(){j.setClearAlpha(...arguments)},this.clear=function(N=!0,Y=!0,ge=!0){let fe=0;if(N){let de=!1;if(se!==null){const ze=se.texture.format;de=M.has(ze)}if(de){const ze=se.texture.type,Qe=y.has(ze),Ie=j.getClearColor(),We=j.getClearAlpha(),tt=Ie.r,dt=Ie.g,Mt=Ie.b;Qe?(A[0]=tt,A[1]=dt,A[2]=Mt,A[3]=We,Q.clearBufferuiv(Q.COLOR,0,A)):(z[0]=tt,z[1]=dt,z[2]=Mt,z[3]=We,Q.clearBufferiv(Q.COLOR,0,z))}else fe|=Q.COLOR_BUFFER_BIT}Y&&(fe|=Q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ge&&(fe|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),fe!==0&&Q.clear(fe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),k=N},this.dispose=function(){i.removeEventListener("webglcontextlost",$e,!1),i.removeEventListener("webglcontextrestored",yt,!1),i.removeEventListener("webglcontextcreationerror",Ye,!1),j.dispose(),je.dispose(),xe.dispose(),Ke.dispose(),nt.dispose(),B.dispose(),Le.dispose(),le.dispose(),Ge.dispose(),rt.dispose(),Ce.dispose(),De.dispose(),De.removeEventListener("sessionstart",Va),De.removeEventListener("sessionend",Uo),_a.stop()};function $e(N){N.preventDefault(),nf("WebGLRenderer: Context Lost."),X=!0}function yt(){nf("WebGLRenderer: Context Restored."),X=!1;const N=ot.autoReset,Y=Fe.enabled,ge=Fe.autoUpdate,fe=Fe.needsUpdate,de=Fe.type;ft(),ot.autoReset=N,Fe.enabled=Y,Fe.autoUpdate=ge,Fe.needsUpdate=fe,Fe.type=de}function Ye(N){kt("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function Xt(N){const Y=N.target;Y.removeEventListener("dispose",Xt),un(Y)}function un(N){ui(N),nt.remove(N)}function ui(N){const Y=nt.get(N).programs;Y!==void 0&&(Y.forEach(function(ge){Ce.releaseProgram(ge)}),N.isShaderMaterial&&Ce.releaseShaderCache(N))}this.renderBufferDirect=function(N,Y,ge,fe,de,ze){Y===null&&(Y=Ot);const Qe=de.isMesh&&de.matrixWorld.determinantAffine()<0,Ie=Zl(N,Y,ge,fe,de);Ve.setMaterial(fe,Qe);let We=ge.index,tt=1;if(fe.wireframe===!0){if(We=le.getWireframeAttribute(ge),We===void 0)return;tt=2}const dt=ge.drawRange,Mt=ge.attributes.position;let Xe=dt.start*tt,Ct=(dt.start+dt.count)*tt;ze!==null&&(Xe=Math.max(Xe,ze.start*tt),Ct=Math.min(Ct,(ze.start+ze.count)*tt)),We!==null?(Xe=Math.max(Xe,0),Ct=Math.min(Ct,We.count)):Mt!=null&&(Xe=Math.max(Xe,0),Ct=Math.min(Ct,Mt.count));const fn=Ct-Xe;if(fn<0||fn===1/0)return;Ge.setup(de,fe,Ie,ge,We);let Zt,It=Se;if(We!==null&&(Zt=C.get(We),It=He,It.setIndex(Zt)),de.isMesh)fe.wireframe===!0?(Ve.setLineWidth(fe.wireframeLinewidth*tn()),It.setMode(Q.LINES)):It.setMode(Q.TRIANGLES);else if(de.isLine){let dn=fe.linewidth;dn===void 0&&(dn=1),Ve.setLineWidth(dn*tn()),de.isLineSegments?It.setMode(Q.LINES):de.isLineLoop?It.setMode(Q.LINE_LOOP):It.setMode(Q.LINE_STRIP)}else de.isPoints?It.setMode(Q.POINTS):de.isSprite&&It.setMode(Q.TRIANGLES);if(de.isBatchedMesh)if(Vt.get("WEBGL_multi_draw"))It.renderMultiDraw(de._multiDrawStarts,de._multiDrawCounts,de._multiDrawCount);else{const dn=de._multiDrawStarts,at=de._multiDrawCounts,Dn=de._multiDrawCount,Ht=We?C.get(We).bytesPerElement:1,xa=nt.get(fe).currentProgram.getUniforms();for(let pt=0;pt<Dn;pt++)xa.setValue(Q,"_gl_DrawID",pt),It.render(dn[pt]/Ht,at[pt])}else if(de.isInstancedMesh)It.renderInstances(Xe,fn,de.count);else if(ge.isInstancedBufferGeometry){const dn=ge._maxInstanceCount!==void 0?ge._maxInstanceCount:1/0,at=Math.min(ge.instanceCount,dn);It.renderInstances(Xe,fn,at)}else It.render(Xe,fn)};function Ls(N,Y,ge,fe){k!==null&&N.isNodeMaterial&&k.setObject(fe,N),Ne===!0&&Ee.setState(N,ge,!1),N.transparent===!0&&N.side===Fa&&N.forceSinglePass===!1?(N.side=ci,N.needsUpdate=!0,Xa(N,Y,fe),N.side=rr,N.needsUpdate=!0,Xa(N,Y,fe),N.side=Fa):Xa(N,Y,fe)}this.compile=function(N,Y,ge=null){ge===null&&(ge=N),k!==null&&k.renderStart(N,Y,ge),O=xe.get(ge),O.init(Y),w.push(O),ge.traverseVisible(function(de){de.isLight&&de.layers.test(Y.layers)&&(O.pushLight(de),de.castShadow&&O.pushShadow(de))}),N!==ge&&N.traverseVisible(function(de){de.isLight&&de.layers.test(Y.layers)&&(O.pushLight(de),de.castShadow&&O.pushShadow(de))}),O.setupLights(),k!==null&&k.updateLights(O.state.lightsArray),lt=this.localClippingEnabled,Ne=Ee.init(this.clippingPlanes,lt),Ne===!0&&Ee.setGlobalState(this.clippingPlanes,Y),k!==null&&Fe.render(O.state.shadowsArray,ge,Y);const fe=new Set;return N.traverse(function(de){if(!(de.isMesh||de.isPoints||de.isLine||de.isSprite))return;const ze=de.material;if(ze)if(Array.isArray(ze))for(let Qe=0;Qe<ze.length;Qe++){const Ie=ze[Qe];Ls(Ie,ge,Y,de),fe.add(Ie)}else Ls(ze,ge,Y,de),fe.add(ze)}),O=w.pop(),k!==null&&k.renderEnd(),fe},this.compileAsync=function(N,Y,ge=null){const fe=this.compile(N,Y,ge);return new Promise(de=>{function ze(){if(fe.forEach(function(Qe){const We=nt.get(Qe).currentProgram;(We===void 0||We.isReady())&&fe.delete(Qe)}),fe.size===0){de(N);return}setTimeout(ze,10)}Vt.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let Bi=null;function fr(N){Bi&&Bi(N)}function Va(){_a.stop()}function Uo(){_a.start()}const _a=new GS;_a.setAnimationLoop(fr),typeof self<"u"&&_a.setContext(self),this.setAnimationLoop=function(N){Bi=N,De.setAnimationLoop(N),N===null?_a.stop():_a.start()},De.addEventListener("sessionstart",Va),De.addEventListener("sessionend",Uo),this.render=function(N,Y){if(Y!==void 0&&Y.isCamera!==!0){kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;k!==null&&k.renderStart(N,Y);const ge=De.enabled===!0&&De.isPresenting===!0,fe=H!==null&&(se===null||ge)&&H.begin(F,se);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),De.enabled===!0&&De.isPresenting===!0&&(H===null||H.isCompositing()===!1)&&(De.cameraAutoUpdate===!0&&De.updateCamera(Y),Y=De.getCamera()),N.isScene===!0&&N.onBeforeRender(F,N,Y,se),O=xe.get(N,w.length),O.init(Y),O.state.textureUnits=Ke.getTextureUnits(),w.push(O),it.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?we.setFromArrayCamera(Y):ke.setFromProjectionMatrix(it,Ki,Y.reversedDepth),lt=this.localClippingEnabled,Ne=Ee.init(this.clippingPlanes,lt),I=je.get(N,b.length),I.init(),b.push(I),this.info.render.frame++,De.enabled===!0&&De.isPresenting===!0){const Qe=F.xr.getDepthSensingMesh();Qe!==null&&dr(Qe,Y,-1/0,F.sortObjects)}dr(N,Y,0,F.sortObjects),I.finish(),k!==null&&k.updateLights(O.state.lightsArray),F.sortObjects===!0&&I.sort(Ue,te),rn=De.enabled===!1||De.isPresenting===!1||De.hasDepthSensing()===!1,rn&&j.addToRenderList(I,N),this.info.autoReset===!0&&this.info.reset(),Ne===!0&&Ee.beginShadows();const de=O.state.shadowsArray;if(Fe.render(de,N,Y),Ne===!0&&Ee.endShadows(),(fe&&H.hasRenderPass())===!1){const Qe=I.opaque,Ie=I.transmissive;if(O.setupLights(),Y.isArrayCamera){const We=Y.cameras;if(Ie.length>0)for(let tt=0,dt=We.length;tt<dt;tt++){const Mt=We[tt];ja(Qe,Ie,N,Mt)}rn&&j.render(N);for(let tt=0,dt=We.length;tt<dt;tt++){const Mt=We[tt];hr(I,N,Mt,Mt.viewport)}}else Ie.length>0&&ja(Qe,Ie,N,Y),rn&&j.render(N),hr(I,N,Y)}se!==null&&W===0&&(Ke.updateMultisampleRenderTarget(se),Ke.updateRenderTargetMipmap(se)),fe&&H.end(F),N.isScene===!0&&N.onAfterRender(F,N,Y),Ge.resetDefaultState(),K=-1,re=null,w.pop(),w.length>0?(O=w[w.length-1],Ke.setTextureUnits(O.state.textureUnits),Ne===!0&&Ee.setGlobalState(F.clippingPlanes,O.state.camera)):O=null,b.pop(),b.length>0?I=b[b.length-1]:I=null,k!==null&&k.renderEnd()};function dr(N,Y,ge,fe){if(N.visible===!1)return;if(N.layers.test(Y.layers)){if(N.isGroup)ge=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(Y);else if(N.isLight)O.pushLight(N),N.castShadow&&O.pushShadow(N);else if(N.isSprite){const Qe=Y.isArrayCamera?we:ke;if(!N.frustumCulled||N.intersectsFrustum(Qe)){fe&&St.setFromMatrixPosition(N.matrixWorld).applyMatrix4(it);const Ie=Le.update(N),We=N.material;We.visible&&I.push(N,Ie,We,ge,St.z,null,Y)}}else if(N.isMesh||N.isLine||N.isPoints){const Qe=Y.isArrayCamera?we:ke;if(!N.frustumCulled||N.intersectsFrustum(Qe)){const Ie=Le.update(N),We=N.material;if(fe&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),St.copy(N.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),St.copy(Ie.boundingSphere.center)),St.applyMatrix4(N.matrixWorld).applyMatrix4(it)),Array.isArray(We)){const tt=Ie.groups;for(let dt=0,Mt=tt.length;dt<Mt;dt++){const Xe=tt[dt],Ct=We[Xe.materialIndex];Ct&&Ct.visible&&I.push(N,Ie,Ct,ge,St.z,Xe,Y)}}else We.visible&&I.push(N,Ie,We,ge,St.z,null,Y)}}}const ze=N.children;for(let Qe=0,Ie=ze.length;Qe<Ie;Qe++)dr(ze[Qe],Y,ge,fe)}function hr(N,Y,ge,fe){const{opaque:de,transmissive:ze,transparent:Qe}=N;O.setupLightsView(ge),Ne===!0&&Ee.setGlobalState(F.clippingPlanes,ge),fe&&Ve.viewport(_e.copy(fe)),de.length>0&&pr(de,Y,ge),ze.length>0&&pr(ze,Y,ge),Qe.length>0&&pr(Qe,Y,ge),Ve.buffers.depth.setTest(!0),Ve.buffers.depth.setMask(!0),Ve.buffers.color.setMask(!0),Ve.setPolygonOffset(!1)}function ja(N,Y,ge,fe){if((ge.isScene===!0?ge.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[fe.id]===void 0){const Xe=Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float");O.state.transmissionRenderTarget[fe.id]=new ma(1,1,{generateMipmaps:!0,type:Xe?va:Mi,minFilter:Cs,samples:Math.max(4,jt.samples),stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Bt.workingColorSpace})}const ze=O.state.transmissionRenderTarget[fe.id],Qe=fe.viewport||_e;ze.setSize(Qe.z*F.transmissionResolutionScale,Qe.w*F.transmissionResolutionScale);const Ie=F.getRenderTarget(),We=F.getActiveCubeFace(),tt=F.getActiveMipmapLevel();F.setRenderTarget(ze),F.getClearColor(U),P=F.getClearAlpha(),P<1&&F.setClearColor(16777215,.5),F.clear(),rn&&j.render(ge);const dt=F.toneMapping;F.toneMapping=Ga;const Mt=fe.viewport;if(fe.viewport!==void 0&&(fe.viewport=void 0),O.setupLightsView(fe),Ne===!0&&Ee.setGlobalState(F.clippingPlanes,fe),pr(N,ge,fe),Ke.updateMultisampleRenderTarget(ze),Ke.updateRenderTargetMipmap(ze),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let Ct=0,fn=Y.length;Ct<fn;Ct++){const Zt=Y[Ct],{object:It,geometry:dn,material:at,group:Dn}=Zt;if(at.side===Fa&&It.layers.test(fe.layers)){const Ht=at.side;at.side=ci,at.needsUpdate=!0,Oo(It,ge,fe,dn,at,Dn),at.side=Ht,at.needsUpdate=!0,Xe=!0}}Xe===!0&&(Ke.updateMultisampleRenderTarget(ze),Ke.updateRenderTargetMipmap(ze))}F.setRenderTarget(Ie,We,tt),F.setClearColor(U,P),Mt!==void 0&&(fe.viewport=Mt),F.toneMapping=dt}function pr(N,Y,ge){const fe=Y.isScene===!0?Y.overrideMaterial:null;for(let de=0,ze=N.length;de<ze;de++){const Qe=N[de],{object:Ie,geometry:We,group:tt}=Qe;let dt=Qe.material;dt.allowOverride===!0&&fe!==null&&(dt=fe),Ie.layers.test(ge.layers)&&Oo(Ie,Y,ge,We,dt,tt)}}function Oo(N,Y,ge,fe,de,ze){k!==null&&de.isNodeMaterial&&k.setObject(N,de),N.onBeforeRender(F,Y,ge,fe,de,ze),N.modelViewMatrix.multiplyMatrices(ge.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),de.onBeforeRender(F,Y,ge,fe,N,ze),de.transparent===!0&&de.side===Fa&&de.forceSinglePass===!1?(de.side=ci,de.needsUpdate=!0,F.renderBufferDirect(ge,Y,fe,de,N,ze),de.side=rr,de.needsUpdate=!0,F.renderBufferDirect(ge,Y,fe,de,N,ze),de.side=Fa):F.renderBufferDirect(ge,Y,fe,de,N,ze),N.onAfterRender(F,Y,ge,fe,de,ze)}function Po(N){let Y=0;for(const ge of N)ge.texture!==null&&Y++;return Y}function Xa(N,Y,ge){Y.isScene!==!0&&(Y=Ot);const fe=nt.get(N),de=O.state.lights,ze=O.state.shadowsArray,Qe=de.state.version,Ie=Ce.getParameters(N,de.state,ze,Y,ge,O.state.lightProbeGridArray),We=Ce.getProgramCacheKey(Ie);let tt=fe.programs;fe.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?Y.environment:null,fe.fog=Y.fog;const dt=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;fe.envMap=B.get(N.envMap||fe.environment,dt),fe.envMapRotation=fe.environment!==null&&N.envMap===null?Y.environmentRotation:N.envMapRotation,tt===void 0&&(N.addEventListener("dispose",Xt),tt=new Map,fe.programs=tt,fe.programVariants=new Map);let Mt=tt.get(We);if(Mt!==void 0){if(fe.currentProgram===Mt&&fe.lightsStateVersion===Qe)return Io(N,Ie),Mt}else Ie.uniforms=Ce.getUniforms(N),k!==null&&N.isNodeMaterial&&k.build(N,ge,Ie),N.onBeforeCompile(Ie,F),Mt=Ce.acquireProgram(Ie,We),tt.set(We,Mt),fe.uniforms=Ie.uniforms;const Xe=fe.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Xe.clippingPlanes=Ee.uniform),Io(N,Ie),fe.needsLights=En(N),fe.lightsStateVersion=Qe,fe.needsLights&&(Xe.ambientLightColor.value=de.state.ambient,Xe.lightProbe.value=de.state.probe,Xe.sunLights.value=de.state.sun,Xe.sunLightShadows.value=de.state.sunShadow,Xe.directionalLights.value=de.state.directional,Xe.directionalLightShadows.value=de.state.directionalShadow,Xe.spotLights.value=de.state.spot,Xe.spotLightShadows.value=de.state.spotShadow,Xe.rectAreaLights.value=de.state.rectArea,Xe.ltc_1.value=de.state.rectAreaLTC1,Xe.ltc_2.value=de.state.rectAreaLTC2,Xe.pointLights.value=de.state.point,Xe.pointLightShadows.value=de.state.pointShadow,Xe.hemisphereLights.value=de.state.hemi,Xe.sunShadowMatrix.value=de.state.sunShadowMatrix,Xe.sunShadowCascade.value=de.state.sunShadowCascade,Xe.directionalShadowMatrix.value=de.state.directionalShadowMatrix,Xe.spotLightMatrix.value=de.state.spotLightMatrix,Xe.spotLightMap.value=de.state.spotLightMap,Xe.pointShadowMatrix.value=de.state.pointShadowMatrix),fe.numLightProbeGrids=Po(O.state.lightProbeGridArray),fe.currentProgram=Mt,fe.uniformsList=null,Mt}function zo(N,Y,ge,fe,de){const ze=nt.get(N),Qe=ze.currentProgram.id+","+fe+","+de;let Ie=ze.programVariants.get(Qe);return Ie===void 0?(Ie=Xa(N,Y,ge),ze.programVariants.set(Qe,Ie)):(ze.currentProgram=Ie,ze.uniformsList=null,ze.outputColorSpace=fe,ze.toneMapping=de),Ie}function mr(N){if(N.uniformsList===null){const Y=N.currentProgram.getUniforms();N.uniformsList=Ku.seqWithValue(Y.seq,N.uniforms)}return N.uniformsList}function Io(N,Y){const ge=nt.get(N);ge.outputColorSpace=Y.outputColorSpace,ge.batching=Y.batching,ge.batchingColor=Y.batchingColor,ge.instancing=Y.instancing,ge.instancingColor=Y.instancingColor,ge.instancingMorph=Y.instancingMorph,ge.skinning=Y.skinning,ge.morphTargets=Y.morphTargets,ge.morphNormals=Y.morphNormals,ge.morphColors=Y.morphColors,ge.morphTargetsCount=Y.morphTargetsCount,ge.numClippingPlanes=Y.numClippingPlanes,ge.numIntersection=Y.numClipIntersection,ge.vertexAlphas=Y.vertexAlphas,ge.vertexTangents=Y.vertexTangents,ge.toneMapping=Y.toneMapping}function Zl(N,Y,ge,fe,de){Y.isScene!==!0&&(Y=Ot),Ke.resetTextureUnits();const ze=Y.fog,Qe=fe.isMeshStandardMaterial||fe.isMeshLambertMaterial||fe.isMeshPhongMaterial?Y.environment:null,Ie=se===null?F.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Bt.workingColorSpace,We=fe.isMeshStandardMaterial||fe.isMeshLambertMaterial&&!fe.envMap||fe.isMeshPhongMaterial&&!fe.envMap,tt=B.get(fe.envMap||Qe,We),dt=fe.vertexColors===!0&&!!ge.attributes.color&&ge.attributes.color.itemSize===4,Mt=!!ge.attributes.tangent&&(!!fe.normalMap||fe.anisotropy>0),Xe=!!ge.morphAttributes.position,Ct=!!ge.morphAttributes.normal,fn=!!ge.morphAttributes.color;let Zt=Ga;fe.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Zt=F.toneMapping);const It=ge.morphAttributes.position||ge.morphAttributes.normal||ge.morphAttributes.color,dn=It!==void 0?It.length:0,at=nt.get(fe),Dn=O.state.lights;if(Ne===!0&&(lt===!0||N!==re)){const on=N===re&&fe.id===K;Ee.setState(fe,N,on)}let Ht=!1,xa=!1;fe.version===at.__version?at.needsLights&&at.lightsStateVersion!==Dn.state.version||de.isBatchedMesh&&at.batching===!1||!de.isBatchedMesh&&at.batching===!0||de.isBatchedMesh&&at.batchingColor===!0&&de._colorsTexture===null||de.isBatchedMesh&&at.batchingColor===!1&&de._colorsTexture!==null||de.isInstancedMesh&&at.instancing===!1||!de.isInstancedMesh&&at.instancing===!0||de.isSkinnedMesh&&at.skinning===!1||!de.isSkinnedMesh&&at.skinning===!0||de.isInstancedMesh&&at.instancingColor===!0&&de.instanceColor===null||de.isInstancedMesh&&at.instancingColor===!1&&de.instanceColor!==null||de.isInstancedMesh&&at.instancingMorph===!0&&de.morphTexture===null||de.isInstancedMesh&&at.instancingMorph===!1&&de.morphTexture!==null||at.envMap!==tt||fe.fog===!0&&at.fog!==ze||at.numClippingPlanes!==void 0&&(at.numClippingPlanes!==Ee.numPlanes||at.numIntersection!==Ee.numIntersection)||at.vertexAlphas!==dt||at.vertexTangents!==Mt||at.morphTargets!==Xe||at.morphNormals!==Ct||at.morphColors!==fn||at.morphTargetsCount!==dn||at.numLightProbeGrids!==Po(O.state.lightProbeGridArray)?Ht=!0:(at.outputColorSpace!==Ie||at.toneMapping!==Zt)&&(xa=!0):(Ht=!0,at.__version=fe.version);let pt=at.currentProgram;(Ht===!0||xa===!0)&&(pt=xa===!0?zo(fe,Y,de,Ie,Zt):Xa(fe,Y,de),k&&fe.isNodeMaterial&&k.onUpdateProgram(fe,pt,at));let Us=!1,fi=!1,bi=!1;const bt=pt.getUniforms(),Wt=at.uniforms;if(Ve.useProgram(pt.program)&&(Us=!0,fi=!0,bi=!0),fe.id!==K&&(K=fe.id,fi=!0),Us||re!==N){Ve.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),bt.setValue(Q,"projectionMatrix",N.projectionMatrix),bt.setValue(Q,"viewMatrix",N.matrixWorldInverse);const mn=bt.map.cameraPosition;mn!==void 0&&mn.setValue(Q,mt.setFromMatrixPosition(N.matrixWorld)),jt.logarithmicDepthBuffer&&bt.setValue(Q,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(fe.isMeshPhongMaterial||fe.isMeshToonMaterial||fe.isMeshLambertMaterial||fe.isMeshBasicMaterial||fe.isMeshStandardMaterial||fe.isShaderMaterial)&&bt.setValue(Q,"isOrthographic",N.isOrthographicCamera===!0),re!==N&&(re=N,fi=!0,bi=!0)}if(at.needsLights&&(Dn.state.sunShadowMap.length>0&&bt.setValue(Q,"sunShadowMap",Dn.state.sunShadowMap,Ke),Dn.state.directionalShadowMap.length>0&&bt.setValue(Q,"directionalShadowMap",Dn.state.directionalShadowMap,Ke),Dn.state.spotShadowMap.length>0&&bt.setValue(Q,"spotShadowMap",Dn.state.spotShadowMap,Ke),Dn.state.pointShadowMap.length>0&&bt.setValue(Q,"pointShadowMap",Dn.state.pointShadowMap,Ke)),de.isSkinnedMesh){bt.setOptional(Q,de,"bindMatrix"),bt.setOptional(Q,de,"bindMatrixInverse");const on=de.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),bt.setValue(Q,"boneTexture",on.boneTexture,Ke))}de.isBatchedMesh&&(bt.setOptional(Q,de,"batchingTexture"),bt.setValue(Q,"batchingTexture",de._matricesTexture,Ke),bt.setOptional(Q,de,"batchingIdTexture"),bt.setValue(Q,"batchingIdTexture",de._indirectTexture,Ke),bt.setOptional(Q,de,"batchingColorTexture"),de._colorsTexture!==null&&bt.setValue(Q,"batchingColorTexture",de._colorsTexture,Ke));const ni=ge.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&be.update(de,ge,pt),(fi||at.receiveShadow!==de.receiveShadow)&&(at.receiveShadow=de.receiveShadow,bt.setValue(Q,"receiveShadow",de.receiveShadow)),(fe.isMeshStandardMaterial||fe.isMeshLambertMaterial||fe.isMeshPhongMaterial)&&fe.envMap===null&&Y.environment!==null&&(Wt.envMapIntensity.value=Y.environmentIntensity),Wt.dfgLUT!==void 0&&(Wt.dfgLUT.value=NR()),fi){if(bt.setValue(Q,"toneMappingExposure",F.toneMappingExposure),at.needsLights&&Fi(Wt,bi),ze&&fe.fog===!0&&Be.refreshFogUniforms(Wt,ze),Be.refreshMaterialUniforms(Wt,fe,me,Re,O.state.transmissionRenderTarget[N.id]),at.needsLights&&at.numLightProbeGrids>0){const on=D;let mn=0;for(const Ei of O.state.lightProbeGridArray)Ei.texture!==null&&(on.textures[mn]=Ei.texture,on.min[mn]=Ei.boundingBox.min,on.max[mn]=Ei.boundingBox.max,on.resolution[mn]=Ei.resolution,mn++);for(const Ei in on)on[Ei].length=mn;Wt.probesSH.value=on.textures,Wt.probesMin.value=on.min,Wt.probesMax.value=on.max,Wt.probesResolution.value=on.resolution}Ku.upload(Q,mr(at),Wt,Ke)}if(fe.isShaderMaterial&&fe.uniformsNeedUpdate===!0&&(Ku.upload(Q,mr(at),Wt,Ke),fe.uniformsNeedUpdate=!1),fe.isSpriteMaterial&&bt.setValue(Q,"center",de.center),bt.setValue(Q,"modelViewMatrix",de.modelViewMatrix),bt.setValue(Q,"normalMatrix",de.normalMatrix),bt.setValue(Q,"modelMatrix",de.matrixWorld),fe.uniformsGroups!==void 0){const on=fe.uniformsGroups;for(let mn=0,Ei=on.length;mn<Ei;mn++){const Kl=on[mn];rt.update(Kl,pt),rt.bind(Kl,pt)}}return pt}function Fi(N,Y){N.ambientLightColor.needsUpdate=Y,N.lightProbe.needsUpdate=Y,N.sunLights.needsUpdate=Y,N.sunLightShadows.needsUpdate=Y,N.directionalLights.needsUpdate=Y,N.directionalLightShadows.needsUpdate=Y,N.pointLights.needsUpdate=Y,N.pointLightShadows.needsUpdate=Y,N.spotLights.needsUpdate=Y,N.spotLightShadows.needsUpdate=Y,N.rectAreaLights.needsUpdate=Y,N.hemisphereLights.needsUpdate=Y}function En(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(N,Y,ge){const fe=nt.get(N);fe.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,fe.__autoAllocateDepthBuffer===!1&&(fe.__useRenderToTexture=!1),nt.get(N.texture).__webglTexture=Y,nt.get(N.depthTexture).__webglTexture=fe.__autoAllocateDepthBuffer?void 0:ge,fe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,Y){const ge=nt.get(N);ge.__webglFramebuffer=Y,ge.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(N,Y=0,ge=0){se=N,q=Y,W=ge;let fe=null,de=!1,ze=!1;if(N){const Ie=nt.get(N);if(Ie.__useDefaultFramebuffer!==void 0){Ve.bindFramebuffer(Q.FRAMEBUFFER,Ie.__webglFramebuffer),_e.copy(N.viewport),Oe.copy(N.scissor),Je=N.scissorTest,Ve.viewport(_e),Ve.scissor(Oe),Ve.setScissorTest(Je),K=-1;return}else if(Ie.__webglFramebuffer===void 0)Ke.setupRenderTarget(N);else if(Ie.__hasExternalTextures)Ke.rebindTextures(N,nt.get(N.texture).__webglTexture,nt.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){const dt=N.depthTexture;if(Ie.__boundDepthTexture!==dt){if(dt!==null&&nt.has(dt)&&(N.width!==dt.image.width||N.height!==dt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(N)}}const We=N.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(ze=!0);const tt=nt.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(tt[Y])?fe=tt[Y][ge]:fe=tt[Y],de=!0):N.samples>0&&Ke.useMultisampledRTT(N)===!1?fe=nt.get(N).__webglMultisampledFramebuffer:Array.isArray(tt)?fe=tt[ge]:fe=tt,_e.copy(N.viewport),Oe.copy(N.scissor),Je=N.scissorTest}else _e.copy(ae).multiplyScalar(me).floor(),Oe.copy($).multiplyScalar(me).floor(),Je=ye;if(ge!==0&&(fe=oe),Ve.bindFramebuffer(Q.FRAMEBUFFER,fe)&&Ve.drawBuffers(N,fe),Ve.viewport(_e),Ve.scissor(Oe),Ve.setScissorTest(Je),de){const Ie=nt.get(N.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ie.__webglTexture,ge)}else if(ze){const Ie=Y;for(let We=0;We<N.textures.length;We++){const tt=nt.get(N.textures[We]);Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+We,tt.__webglTexture,ge,Ie)}}else if(N!==null&&ge!==0){const Ie=nt.get(N.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Ie.__webglTexture,ge)}K=-1};function Bn(N){const Y=nt.get(N);return(Y.__readFormat!==N.format||Y.__readType!==N.type)&&(Y.__readFormat=N.format,Y.__readType=N.type,Y.__formatReadable=jt.textureFormatReadable(N.format),Y.__typeReadable=jt.textureTypeReadable(N.type)),Y}this.readRenderTargetPixels=function(N,Y,ge,fe,de,ze,Qe,Ie=0){if(!(N&&N.isWebGLRenderTarget)){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=nt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Qe!==void 0&&(We=We[Qe],Array.isArray(We)&&(We=We[0])),We){Ve.bindFramebuffer(Q.FRAMEBUFFER,We);try{const tt=N.textures[Ie],dt=tt.format,Mt=tt.type;N.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Ie);const Xe=Bn(tt);if(Xe.__formatReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xe.__typeReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=N.width-fe&&ge>=0&&ge<=N.height-de&&Q.readPixels(Y,ge,fe,de,Pe.convert(dt),Pe.convert(Mt),ze)}finally{const tt=se!==null?nt.get(se).__webglFramebuffer:null;Ve.bindFramebuffer(Q.FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(N,Y,ge,fe,de,ze,Qe,Ie=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=nt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Qe!==void 0&&(We=We[Qe],Array.isArray(We)&&(We=We[0])),We)if(Y>=0&&Y<=N.width-fe&&ge>=0&&ge<=N.height-de){Ve.bindFramebuffer(Q.FRAMEBUFFER,We);const tt=N.textures[Ie],dt=tt.format,Mt=tt.type;N.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Ie);const Xe=Bn(tt);if(Xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ct=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Ct),Q.bufferData(Q.PIXEL_PACK_BUFFER,ze.byteLength,Q.STREAM_READ),Q.readPixels(Y,ge,fe,de,Pe.convert(dt),Pe.convert(Mt),0),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null);const fn=se!==null?nt.get(se).__webglFramebuffer:null;Ve.bindFramebuffer(Q.FRAMEBUFFER,fn);const Zt=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await ZE(Q,Zt,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Ct),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,ze),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Q.deleteBuffer(Ct),Q.deleteSync(Zt),ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,Y=null,ge=0){const fe=Math.pow(2,-ge),de=Math.floor(N.image.width*fe),ze=Math.floor(N.image.height*fe),Qe=Y!==null?Y.x:0,Ie=Y!==null?Y.y:0;Ke.setTexture2D(N,0),Q.copyTexSubImage2D(Q.TEXTURE_2D,ge,0,0,Qe,Ie,de,ze),Ve.unbindTexture()},this.copyTextureToTexture=function(N,Y,ge=null,fe=null,de=0,ze=0){let Qe,Ie,We,tt,dt,Mt,Xe,Ct,fn;const Zt=N.isCompressedTexture?N.mipmaps[ze]:N.image;if(ge!==null)Qe=ge.max.x-ge.min.x,Ie=ge.max.y-ge.min.y,We=ge.isBox3?ge.max.z-ge.min.z:1,tt=ge.min.x,dt=ge.min.y,Mt=ge.isBox3?ge.min.z:0;else{const bt=Math.pow(2,-de);Qe=Math.floor(Zt.width*bt),Ie=Math.floor(Zt.height*bt),N.isDataArrayTexture?We=Zt.depth:N.isData3DTexture?We=Math.floor(Zt.depth*bt):We=1,tt=0,dt=0,Mt=0}fe!==null?(Xe=fe.x,Ct=fe.y,fn=fe.z):(Xe=0,Ct=0,fn=0);const It=Pe.convert(Y.format),dn=Pe.convert(Y.type);let at;Y.isData3DTexture?(Ke.setTexture3D(Y,0),at=Q.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Ke.setTexture2DArray(Y,0),at=Q.TEXTURE_2D_ARRAY):(Ke.setTexture2D(Y,0),at=Q.TEXTURE_2D),Ve.activeTexture(Q.TEXTURE0),Ve.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,Y.flipY),Ve.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),Ve.pixelStorei(Q.UNPACK_ALIGNMENT,Y.unpackAlignment);const Dn=Ve.getParameter(Q.UNPACK_ROW_LENGTH),Ht=Ve.getParameter(Q.UNPACK_IMAGE_HEIGHT),xa=Ve.getParameter(Q.UNPACK_SKIP_PIXELS),pt=Ve.getParameter(Q.UNPACK_SKIP_ROWS),Us=Ve.getParameter(Q.UNPACK_SKIP_IMAGES);Ve.pixelStorei(Q.UNPACK_ROW_LENGTH,Zt.width),Ve.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Zt.height),Ve.pixelStorei(Q.UNPACK_SKIP_PIXELS,tt),Ve.pixelStorei(Q.UNPACK_SKIP_ROWS,dt),Ve.pixelStorei(Q.UNPACK_SKIP_IMAGES,Mt);const fi=N.isDataArrayTexture||N.isData3DTexture,bi=Y.isDataArrayTexture||Y.isData3DTexture;if(N.isDepthTexture){const bt=nt.get(N),Wt=nt.get(Y),ni=nt.get(bt.__renderTarget),on=nt.get(Wt.__renderTarget);Ve.bindFramebuffer(Q.READ_FRAMEBUFFER,ni.__webglFramebuffer),Ve.bindFramebuffer(Q.DRAW_FRAMEBUFFER,on.__webglFramebuffer);for(let mn=0;mn<We;mn++)fi&&(Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,nt.get(N).__webglTexture,de,Mt+mn),Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,nt.get(Y).__webglTexture,ze,fn+mn)),Q.blitFramebuffer(tt,dt,tt+Qe,dt+Ie,Xe,Ct,Xe+Qe,Ct+Ie,Q.DEPTH_BUFFER_BIT,Q.NEAREST);Ve.bindFramebuffer(Q.READ_FRAMEBUFFER,null),Ve.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else if(de!==0||N.isRenderTargetTexture||nt.has(N)){const bt=nt.get(N),Wt=nt.get(Y);Ve.bindFramebuffer(Q.READ_FRAMEBUFFER,V),Ve.bindFramebuffer(Q.DRAW_FRAMEBUFFER,ee);for(let ni=0;ni<We;ni++)fi?Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,bt.__webglTexture,de,Mt+ni):Q.framebufferTexture2D(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,bt.__webglTexture,de),bi?Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Wt.__webglTexture,ze,fn+ni):Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Wt.__webglTexture,ze),de!==0?Q.blitFramebuffer(tt,dt,tt+Qe,dt+Ie,Xe,Ct,Xe+Qe,Ct+Ie,Q.COLOR_BUFFER_BIT,Q.NEAREST):bi?Q.copyTexSubImage3D(at,ze,Xe,Ct,fn+ni,tt,dt,Qe,Ie):Q.copyTexSubImage2D(at,ze,Xe,Ct,tt,dt,Qe,Ie);Ve.bindFramebuffer(Q.READ_FRAMEBUFFER,null),Ve.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else bi?N.isDataTexture||N.isData3DTexture?Q.texSubImage3D(at,ze,Xe,Ct,fn,Qe,Ie,We,It,dn,Zt.data):Y.isCompressedArrayTexture?Q.compressedTexSubImage3D(at,ze,Xe,Ct,fn,Qe,Ie,We,It,Zt.data):Q.texSubImage3D(at,ze,Xe,Ct,fn,Qe,Ie,We,It,dn,Zt):N.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,ze,Xe,Ct,Qe,Ie,It,dn,Zt.data):N.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,ze,Xe,Ct,Zt.width,Zt.height,It,Zt.data):Q.texSubImage2D(Q.TEXTURE_2D,ze,Xe,Ct,Qe,Ie,It,dn,Zt);Ve.pixelStorei(Q.UNPACK_ROW_LENGTH,Dn),Ve.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Ht),Ve.pixelStorei(Q.UNPACK_SKIP_PIXELS,xa),Ve.pixelStorei(Q.UNPACK_SKIP_ROWS,pt),Ve.pixelStorei(Q.UNPACK_SKIP_IMAGES,Us),ze===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&Q.generateMipmap(at),Ve.unbindTexture()},this.initRenderTarget=function(N){nt.get(N).__webglFramebuffer===void 0&&Ke.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?Ke.setTextureCube(N,0):N.isData3DTexture?Ke.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?Ke.setTexture2DArray(N,0):Ke.setTexture2D(N,0),Ve.unbindTexture()},this.resetState=function(){q=0,W=0,se=null,Ve.reset(),Ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorSpace=Bt._getDrawingBufferColorSpace(t),i.unpackColorSpace=Bt._getUnpackColorSpace()}}function xo(o,{bg:t="rgba(255,255,255,0.92)",border:i="#0f172a",fg:s="#0f172a",fontSize:l=26,scaleX:f=36,scaleY:d=8}={}){const h=document.createElement("canvas");h.width=512,h.height=112;const m=h.getContext("2d");m&&(m.fillStyle=t,m.strokeStyle=i,m.lineWidth=8,m.beginPath(),m.roundRect(10,10,492,92,24),m.fill(),m.stroke(),m.fillStyle=s,m.font=`800 ${l}px sans-serif`,m.textAlign="center",m.textBaseline="middle",m.fillText(o,256,56,460));const g=new TT(h);g.needsUpdate=!0;const S=new LS({map:g,transparent:!0,depthTest:!0}),_=new ST(S);return _.scale.set(f,d,1),_}function LR(o){const t=sr.find(_=>_.id===o)||sr[0],i=new Qi,s=new An({color:t.primaryColor,roughness:.4,metalness:.1}),l=new An({color:t.accentColor,roughness:.45}),f=new An({color:1976635,roughness:.7}),d=new An({color:12248829,roughness:.15,metalness:.2});if(o==="bike"){const _=new ut(new wt(.7,.55,2.7),l);_.position.y=.8,_.castShadow=!0,i.add(_);const v=new ut(new wt(.85,.48,1.15),s);v.position.set(0,1.22,.35),v.castShadow=!0,i.add(v);const E=new ut(new wt(.4,1.25,.3),f);E.position.set(0,1.25,1.1),E.rotation.x=-.3,i.add(E);const T=new ut(new wt(1.45,.14,.16),f);T.position.set(0,1.75,.88),i.add(T);const L=new ut(new wt(.72,.25,1.1),f);L.position.set(0,1.1,-.55),i.add(L)}else if(o==="auto"){const _=new ut(new wt(2.2,.75,3.6),l);_.position.y=.8,_.castShadow=!0,i.add(_);const v=new ut(new wt(2.05,1.45,2.45),s);v.position.set(0,1.85,-.25),v.castShadow=!0,i.add(v);const E=new ut(new wt(1.65,.8,.16),d);E.position.set(0,1.8,1),i.add(E)}else if(o==="buggy"){const _=new ut(new wt(2.3,.55,4.2),l);_.position.y=.65,_.castShadow=!0,i.add(_);const v=new ut(new wt(2.2,.7,1.3),s);v.position.set(0,1.1,1.35),v.castShadow=!0,i.add(v);const E=new ut(new wt(2,.45,1.6),f);E.position.set(0,1.15,-.5),i.add(E);for(const[L,M]of[[-.95,.8],[.95,.8],[-.95,-1.6],[.95,-1.6]]){const y=new ut(new wt(.14,1.4,.14),f);y.position.set(L,1.85,M),i.add(y)}const T=new ut(new wt(2.3,.18,3),s);T.position.set(0,2.55,-.4),T.castShadow=!0,i.add(T)}else{const _=new ut(new wt(3.3,2.8,10.4),s);_.position.y=2.05,_.castShadow=!0,i.add(_);const v=new ut(new wt(3.36,.25,10.44),l);v.position.y=1.45,i.add(v);const E=new ut(new wt(3.34,1,9.2),d);E.position.set(0,2.55,.2),i.add(E);const T=new ut(new wt(2.9,1.25,.16),d);T.position.set(0,2.45,5.22),i.add(T);const L=new ut(new wt(1.6,.26,2.2),l);L.position.set(0,3.55,1.5);const M=L.clone();M.position.z=-2.2,i.add(L,M)}const h=o==="bus"?.72:.48,m=new Ii(h,h,.42,14);m.rotateZ(Math.PI/2);let g;o==="bike"?g=[[0,h,1.15],[0,h,-1.05]]:o==="auto"?g=[[0,h,1.35],[-1.05,h,-1.25],[1.05,h,-1.25]]:o==="bus"?g=[[-1.6,h,3.3],[1.6,h,3.3],[-1.6,h,-2.5],[1.6,h,-2.5],[-1.6,h,-3.9],[1.6,h,-3.9]]:g=[[-1.15,h,1.4],[1.15,h,1.4],[-1.15,h,-1.4],[1.15,h,-1.4]];for(const[_,v,E]of g){const T=new ut(m,f);T.position.set(_,v,E),T.castShadow=!0,i.add(T)}const S=new To({color:16707722});if(o==="bike"||o==="auto"){const _=new ut(new wt(.45,.25,.14),S);_.position.set(0,1.2,o==="bike"?1.38:1.82),i.add(_)}else{const _=o==="bus"?5.24:2.12,v=o==="bus"?1.15:.72,E=new ut(new wt(.45,.28,.14),S);E.position.set(-v,1,_);const T=E.clone();T.position.x=v,i.add(E,T)}return i}function UR(o){const t=new Qi;t.position.set(o.x,0,o.z);const i=new An({color:o.color,roughness:.75}),s=new An({color:o.roofColor,roughness:.55});if(o.shape==="courtyard"){const d=Math.max(9,Math.min(o.w,o.d)*.24),h=[[0,-o.d/2+d/2,o.w,d],[0,o.d/2-d/2,o.w,d],[-o.w/2+d/2,0,d,o.d-d*2],[o.w/2-d/2,0,d,o.d-d*2]];for(const[m,g,S,_]of h){const v=new ut(new wt(S,o.h,_),i);v.position.set(m,o.h/2,g),v.castShadow=!0,v.receiveShadow=!0,t.add(v);const E=new ut(new wt(S+.8,1.4,_+.8),s);E.position.set(m,o.h+.7,g),E.castShadow=!0,t.add(E)}}else if(o.shape==="star")for(let d=0;d<3;d+=1){const h=new ut(new wt(o.w,o.h,13),i);h.position.y=o.h/2,h.rotation.y=d*Math.PI/3,h.castShadow=!0,h.receiveShadow=!0,t.add(h);const m=new ut(new wt(o.w+1,1.4,14),s);m.position.y=o.h+.7,m.rotation.y=d*Math.PI/3,t.add(m)}else if(o.shape==="y")for(let d=0;d<3;d+=1){const h=new ut(new wt(o.w*.56,o.h,13),i),m=d*Math.PI*2/3;h.position.set(Math.sin(m)*15,o.h/2,Math.cos(m)*15),h.rotation.y=m,h.castShadow=!0,t.add(h);const g=new ut(new wt(o.w*.56+1,1.3,14),s);g.position.set(Math.sin(m)*15,o.h+.65,Math.cos(m)*15),g.rotation.y=m,t.add(g)}else if(o.shape==="h"){const h=[[-o.w/2+6.5,0,13,o.d],[o.w/2-6.5,0,13,o.d],[0,0,o.w-26,13]];for(const[m,g,S,_]of h){const v=new ut(new wt(S,o.h,_),i);v.position.set(m,o.h/2,g),v.castShadow=!0,t.add(v);const E=new ut(new wt(S+.8,1.3,_+.8),s);E.position.set(m,o.h+.65,g),t.add(E)}}else{const d=new ut(new wt(o.w,o.h,o.d),i);d.position.y=o.h/2,d.castShadow=!0,d.receiveShadow=!0,t.add(d);const h=new ut(new wt(o.w+1.2,1.5,o.d+1.2),s);h.position.y=o.h+.75,h.castShadow=!0,t.add(h)}const l=o.id==="canteen",f=xo(o.shortName,{bg:l?"rgba(255, 237, 213, 0.96)":"rgba(255, 255, 255, 0.92)",border:l?"#ea580c":"#334155",fg:l?"#9a3412":"#0f172a",fontSize:28,scaleX:Math.max(32,Math.min(54,o.w*.65)),scaleY:7.5});return f.position.set(0,o.h+9,0),t.add(f),t}function OR(o){const t=new Qi;t.position.set(o.x,0,o.z);const i=new ut(new Ii(.4,.5,8.5,8),new An({color:3359061}));i.position.y=4.25,i.castShadow=!0,t.add(i);const s=xo("⚠️ STAFF AHEAD!",{bg:"#fef08a",border:"#dc2626",fg:"#991b1b",fontSize:34,scaleX:20,scaleY:5.2});s.position.set(0,10.2,0),t.add(s);const l=new ut(new Ii(6.5,6.5,.16,18),new To({color:15680580,transparent:!0,opacity:.28}));return l.position.y=.08,t.add(l),t}function Hu(o,t,i=1){const s=new Qi;s.position.set(o,0,t);const l=new ut(new Ii(.65*i,1*i,7*i,7),new An({color:9584654,roughness:.9}));l.position.y=3.5*i,l.castShadow=!0,s.add(l);const f=new ut(new lf(4.4*i,9*i,7),new An({color:2278750,roughness:.8}));return f.position.y=10.2*i,f.castShadow=!0,s.add(f),s}function PR({vehicleId:o,mode:t,cameraStyle:i,paused:s,resetSignal:l,touchInputRef:f,onHudUpdate:d,onPickup:h,onDangerHit:m,onFindCatTreasure:g,onCheckpoint:S,onFinishTimeTrial:_}){const v=Me.useRef(null),E=Me.useRef(i);E.current=i;const T=Me.useRef(s);T.current=s;const L=Me.useRef({onHudUpdate:d,onPickup:h,onDangerHit:m,onFindCatTreasure:g,onCheckpoint:S,onFinishTimeTrial:_});return L.current={onHudUpdate:d,onPickup:h,onDangerHit:m,onFindCatTreasure:g,onCheckpoint:S,onFinishTimeTrial:_},Me.useEffect(()=>{const M=v.current;if(!M)return;const y=new dT;y.background=new Lt(14412542),y.fog=new ym(14412542,360,1050);const A=new Zi(56,M.clientWidth/Math.max(1,M.clientHeight),.5,1350),z=new DR({antialias:!0,powerPreference:"high-performance"});z.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),z.setSize(M.clientWidth,M.clientHeight),z.shadowMap.enabled=!0,z.shadowMap.type=tS,M.innerHTML="",M.appendChild(z.domElement);const D=new UT(16777215,8843180,.9);y.add(D);const I=new zT(16776171,1.15);I.position.set(240,360,180),I.castShadow=!0,I.shadow.mapSize.set(1024,1024),I.shadow.camera.near=30,I.shadow.camera.far=1e3;const O=520;I.shadow.camera.left=-O,I.shadow.camera.right=O,I.shadow.camera.top=O,I.shadow.camera.bottom=-O,y.add(I);const b=new ut(new ql(1250,980),new An({color:14870768,roughness:.95}));b.rotation.x=-Math.PI/2,b.receiveShadow=!0,y.add(b);const w=new ut(new wt(110,.25,640),new An({color:8843180,roughness:.9}));w.position.set(465,.1,0),w.receiveShadow=!0,y.add(w);const H=xo("🌴 Teak & Coconut Grove",{bg:"#dcfce7",border:"#16a34a",fg:"#166534",scaleX:46,scaleY:9});H.position.set(455,22,-16),y.add(H);const F=new ut(new Ii(64,64,.22,36),new An({color:16486972,roughness:.85}));F.scale.set(.84,1,1.38),F.position.set(22,.1,195),F.receiveShadow=!0,y.add(F);const X=new ut(new Ii(50,50,.3,36),new An({color:4906624,roughness:.9}));X.scale.set(.84,1,1.38),X.position.set(22,.14,195),X.receiveShadow=!0,y.add(X);const k=xo("⚽ Mepco Play Ground",{bg:"#dcfce7",border:"#15803d",fg:"#14532d",scaleX:46,scaleY:9});k.position.set(22,14,195),y.add(k);const oe=new An({color:3359061,roughness:.85}),V=new To({color:16317180});for(const we of eS){const Ne=new ut(new wt(we.w,.16,we.d),oe);Ne.position.set(we.x,.08,we.z),Ne.receiveShadow=!0,y.add(Ne);const lt=we.w>we.d,it=lt?we.w:we.d,mt=Math.floor(it/24);for(let St=-mt/2;St<=mt/2;St+=1){const Ot=new ut(new wt(lt?9:.7,.18,lt?.7:9),V);Ot.position.set(we.x+(lt?St*22:0),.1,we.z+(lt?0:St*22)),y.add(Ot)}}const ee=new ut(new Ii(18,18,.3,28),new An({color:2278750,roughness:.8}));ee.position.set(-425,.15,-220),y.add(ee);for(const we of ku)y.add(UR(we));for(let we=-290;we<=300;we+=36)y.add(Hu(448+we%13,we,1.5)),y.add(Hu(485-we%11,we+18,1.3));for(let we=-400;we<=380;we+=60)y.add(Hu(we,-365,1.3)),y.add(Hu(we+25,372,1.3));const q={jigarthanda:1357990,chickenpuffs:16347926,munch:14251782,dairymilk:8141549},W=mE.map(we=>{const Ne=new Qi;Ne.position.set(we.x,2.8,we.z);const lt=new ut(new Tm(2.6,0),new An({color:q[we.kind],emissive:q[we.kind],emissiveIntensity:.3,roughness:.25}));lt.castShadow=!0,Ne.add(lt);const it=xo(`${we.emoji} ${we.label}`,{bg:"#ffffff",border:"#f97316",fg:"#0f172a",fontSize:24,scaleX:22,scaleY:4.8});return it.position.set(0,4.6,0),Ne.add(it),y.add(Ne),{spec:we,group:Ne,gem:lt,respawnAt:0}});for(const we of Mp)y.add(OR(we));const se=Vu.map(we=>{const Ne=new Qi;Ne.position.set(we.x,0,we.z),Ne.visible=t==="treasure";const lt=we.id==="cat3",it=lt?16096779:9133302,mt=new ut(new wt(5.5,4.5,5.5),new An({color:it,emissive:it,emissiveIntensity:.35,roughness:.3}));mt.position.y=3.5,mt.castShadow=!0,Ne.add(mt);const St=new ut(new Ii(1,1,56,12),new To({color:it,transparent:!0,opacity:.32}));St.position.y=28,Ne.add(St);const Ot=xo(lt?"🌟 CAT 3 BONUS":`📝 ${we.title}`,{bg:lt?"#fef3c7":"#f3e8ff",border:lt?"#d97706":"#7c3aed",fg:lt?"#92400e":"#4c1d95",fontSize:30,scaleX:26,scaleY:6.2});return Ot.position.set(0,11.5,0),Ne.add(Ot),y.add(Ne),{cat:we,group:Ne,box:mt,collected:!1}}),K=new ut(new Am(9,.75,12,28),new An({color:8702998,emissive:6660877,emissiveIntensity:.5}));K.rotation.x=Math.PI/2,K.visible=t==="timetrial",y.add(K);const re=new ut(new Ii(1.1,1.1,56,12),new To({color:10741301,transparent:!0,opacity:.35}));re.visible=t==="timetrial",y.add(re);const _e=LR(o);y.add(_e);const Oe=new ut(new lf(1.1,2.8,6),new An({color:8702998,emissive:5078031,emissiveIntensity:.4}));Oe.rotation.x=Math.PI/2;const Je=new Qi;Je.add(Oe),Je.position.set(0,o==="bus"?5.2:4.2,0),Je.visible=t==="timetrial"||t==="treasure",_e.add(Je);const U=sr.find(we=>we.id===o)||sr[0],P={x:Gh.x,z:Gh.z,heading:Gh.heading,speed:0,boostLeft:2,checkpointIdx:0,elapsedMs:0,score:0,collectedCount:0,dangerCooldownUntil:0,finished:!1},ve={forward:!1,backward:!1,left:!1,right:!1,boost:!1};function Re(we){const Ne=we.key.toLowerCase();(Ne==="w"||Ne==="arrowup")&&(ve.forward=!0),(Ne==="s"||Ne==="arrowdown")&&(ve.backward=!0),(Ne==="a"||Ne==="arrowleft")&&(ve.left=!0),(Ne==="d"||Ne==="arrowright")&&(ve.right=!0),(Ne==="shift"||Ne===" ")&&(ve.boost=!0)}function me(we){const Ne=we.key.toLowerCase();(Ne==="w"||Ne==="arrowup")&&(ve.forward=!1),(Ne==="s"||Ne==="arrowdown")&&(ve.backward=!1),(Ne==="a"||Ne==="arrowleft")&&(ve.left=!1),(Ne==="d"||Ne==="arrowright")&&(ve.right=!1),(Ne==="shift"||Ne===" ")&&(ve.boost=!1)}window.addEventListener("keydown",Re),window.addEventListener("keyup",me);function Ue(){M&&(A.aspect=M.clientWidth/Math.max(1,M.clientHeight),A.updateProjectionMatrix(),z.setSize(M.clientWidth,M.clientHeight))}window.addEventListener("resize",Ue),A.position.set(P.x-28,16,P.z),A.lookAt(P.x,1.5,P.z);let te=performance.now(),ae=0,$=0;function ye(){const we=o==="bus"?4.2:2.3;for(const Ne of ku){const lt=Ne.w/2+we,it=Ne.d/2+we,mt=P.x-Ne.x,St=P.z-Ne.z;if(Math.abs(mt)<lt&&Math.abs(St)<it){const Ot=lt-Math.abs(mt),rn=it-Math.abs(St);Ot<rn?P.x+=mt>=0?Ot:-Ot:P.z+=St>=0?rn:-rn,P.speed*=-.35}}P.x<_s.minX?(P.x=_s.minX,P.speed*=-.3):P.x>_s.maxX&&(P.x=_s.maxX,P.speed*=-.3),P.z<_s.minZ?(P.z=_s.minZ,P.speed*=-.3):P.z>_s.maxZ&&(P.z=_s.maxZ,P.speed*=-.3)}function ke(we){$=requestAnimationFrame(ke);const Ne=Math.min(.05,Math.max(.001,(we-te)/1e3));if(te=we,!T.current&&!P.finished){P.elapsedMs+=Ne*1e3;const mt=f.current,St=ve.forward||mt.forward,Ot=ve.backward||mt.backward,rn=ve.left||mt.left,tn=ve.right||mt.right,Q=(ve.boost||mt.boost)&&P.boostLeft>0;Q&&(P.boostLeft=Math.max(0,P.boostLeft-Ne));const Nn=Q?U.maxSpeed*1.45:U.maxSpeed,Vt=Q?U.accel*1.6:U.accel;St?P.speed=Math.min(Nn,P.speed+Vt*Ne):Ot?P.speed=Math.max(-U.maxSpeed*.45,P.speed-U.accel*1.2*Ne):(P.speed*=Math.pow(.18,Ne),Math.abs(P.speed)<.2&&(P.speed=0));const jt=Math.min(1,Math.abs(P.speed)/10),Ve=P.speed>=-.5?1:-1;rn&&(P.heading+=U.turnSpeed*jt*Ve*Ne),tn&&(P.heading-=U.turnSpeed*jt*Ve*Ne),P.x+=Math.sin(P.heading)*P.speed*Ne,P.z+=Math.cos(P.heading)*P.speed*Ne,ye();for(const ot of W){if(ot.respawnAt>0){we>=ot.respawnAt&&(ot.respawnAt=0,ot.group.visible=!0);continue}ot.gem.rotation.y+=Ne*2.4,ot.group.position.y=2.8+Math.sin(we*.004)*.5;const nt=P.x-ot.spec.x,Ke=P.z-ot.spec.z;nt*nt+Ke*Ke<28&&(ot.group.visible=!1,ot.respawnAt=we+15e3,P.score+=ot.spec.points,P.collectedCount+=1,P.boostLeft=Math.min(5,P.boostLeft+ot.spec.boost),L.current.onPickup(ot.spec))}if(we>=P.dangerCooldownUntil)for(const ot of Mp){const nt=P.x-ot.x,Ke=P.z-ot.z;if(nt*nt+Ke*Ke<42&&Math.abs(P.speed)>15){P.dangerCooldownUntil=we+2600,P.speed*=.35,L.current.onDangerHit(ot);break}}if(t==="treasure"){let ot=null,nt=Number.POSITIVE_INFINITY;for(const Ke of se){if(Ke.collected)continue;Ke.box.rotation.y+=Ne*1.8,Ke.box.position.y=3.5+Math.sin(we*.004)*.5;const B=P.x-Ke.cat.x,C=P.z-Ke.cat.z,le=B*B+C*C;if(le<nt&&(nt=le,ot=Ke),le<64){Ke.collected=!0,Ke.group.visible=!1,P.speed=0,P.score+=Ke.cat.bonusPoints,L.current.onFindCatTreasure(Ke.cat);break}}if(ot){const Ke=Math.atan2(ot.cat.x-P.x,ot.cat.z-P.z);Je.rotation.y=Ke-P.heading,Je.visible=!0}else Je.visible=!1}if(t==="timetrial"){const ot=As[P.checkpointIdx];if(ot){K.position.set(ot.x,3+Math.sin(we*.005)*.5,ot.z),K.rotation.z+=Ne*1.8,re.position.set(ot.x,28,ot.z);const nt=Math.atan2(ot.x-P.x,ot.z-P.z);Je.rotation.y=nt-P.heading;const Ke=P.x-ot.x,B=P.z-ot.z;Ke*Ke+B*B<120&&(L.current.onCheckpoint(P.checkpointIdx+1,ot.label),P.checkpointIdx+=1,P.checkpointIdx>=As.length&&(P.finished=!0,K.visible=!1,re.visible=!1,Je.visible=!1,L.current.onFinishTimeTrial(Math.round(P.elapsedMs),P.score,P.collectedCount)))}}}_e.position.set(P.x,0,P.z),_e.rotation.y=P.heading;const lt=new ue,it=new ue(P.x,1.8,P.z);if(E.current==="chase"){const mt=o==="bus"?32:24,St=o==="bus"?16:13;lt.set(P.x-Math.sin(P.heading)*mt,St,P.z-Math.cos(P.heading)*mt),it.set(P.x+Math.sin(P.heading)*10,1.8,P.z+Math.cos(P.heading)*10)}else lt.set(P.x,95,P.z+60);if(A.position.lerp(lt,Math.min(1,Ne*6.5)),A.lookAt(it),z.render(y,A),ae+=Ne,ae>=.065){ae=0;let mt="College Main Ln",St=12100;for(const tn of ku){const Q=(P.x-tn.x)**2+(P.z-tn.z)**2;Q<St&&(St=Q,mt=tn.shortName)}(P.x-22)**2+(P.z-195)**2<98**2?mt="Mepco Play Ground":P.x>410&&(mt="Teak & Coconut Grove");const Ot=As[P.checkpointIdx],rn=se.filter(tn=>tn.collected).map(tn=>tn.cat.id);L.current.onHudUpdate({speedKmh:Math.round(Math.abs(P.speed)*1.3),elapsedMs:Math.round(P.elapsedMs),boostLeft:Number(P.boostLeft.toFixed(1)),checkpointIndex:P.checkpointIdx,totalCheckpoints:As.length,nextLabel:Ot?Ot.label:"Finished!",nearbyLandmark:mt,score:P.score,collectedCount:P.collectedCount,foundCats:rn,x:P.x,z:P.z,heading:P.heading})}}return $=requestAnimationFrame(ke),()=>{cancelAnimationFrame($),window.removeEventListener("keydown",Re),window.removeEventListener("keyup",me),window.removeEventListener("resize",Ue),z.dispose()}},[o,t,l,f]),p.jsx("div",{ref:v,className:"campus-run-viewport"})}function _p(o){return`${(o/1e3).toFixed(1)}s`}function zR({player:o,avatars:t,soundEnabled:i,onExit:s}){const[l,f]=Me.useState("lobby"),[d,h]=Me.useState("bike"),[m,g]=Me.useState("treasure"),[S,_]=Me.useState("chase"),[v,E]=Me.useState(!1),[T,L]=Me.useState(!1),[M,y]=Me.useState(0),[A,z]=Me.useState({speedKmh:0,elapsedMs:0,boostLeft:2,checkpointIndex:0,totalCheckpoints:As.length,nextLabel:As[0].label,nearbyLandmark:"#1 Admin Block",score:0,collectedCount:0,foundCats:[],x:-310,z:-220,heading:Math.PI/2}),[D,I]=Me.useState(null),[O,b]=Me.useState([]),[w,H]=Me.useState(0),[F,X]=Me.useState(null),[k,oe]=Me.useState(null),[V,ee]=Me.useState(null),[q,W]=Me.useState([]),se=Me.useRef({forward:!1,backward:!1,left:!1,right:!1,boost:!1}),K=Me.useCallback(async()=>{try{const $=await fE("campus-loop");W($.entries)}catch{}},[]);Me.useEffect(()=>{K()},[K]),Me.useEffect(()=>{if(l!=="driving")return;function $(ye){if(D)return;const ke=ye.key.toLowerCase();ke==="p"||ke==="escape"?T?L(!1):E(we=>!we):ke==="m"?L(we=>!we):ke==="r"&&y(we=>we+1)}return window.addEventListener("keydown",$),()=>window.removeEventListener("keydown",$)},[l,D,T]);function re($){oe($),window.setTimeout(()=>{oe(ye=>ye===$?null:ye)},2200)}const _e=Me.useCallback($=>{yi(i,"correct"),re(`${$.emoji} ${$.label} (+${$.points} XP)`)},[i]),Oe=Me.useCallback($=>{yi(i,"miss"),re(`⚠️ ${$.label}! Slow down & act busy!`)},[i]),Je=Me.useCallback($=>{yi(i,"correct"),X(null),I($)},[i]),U=Me.useCallback(($,ye)=>{yi(i,"tap"),re(`🚩 CP ${$}/${As.length}: ${ye}`)},[i]),P=Me.useCallback(async($,ye,ke)=>{yi(i,"finish"),ee({title:"Campus Loop Complete!",elapsedMs:$,score:ye,collectedCount:ke,clearedExamCount:0}),f("finished");try{await dE({playerId:o.id,vehicleId:d,routeId:"campus-loop",elapsedMs:$,score:ye,collectedCount:ke}),await K()}catch{}},[K,o.id,i,d]);function ve($){if(!D||F)return;const ye=$===D.question.correctIndex,ke=D.bonusPoints+(ye?100:25),we=w+ke,Ne=Array.from(new Set([...O,D.id]));H(we),b(Ne),X(ye?`✓ Spot on! ${D.title} cleared (+${ke} XP)!`:`Cleared ${D.title} (+${ke} XP)!`),yi(i,ye?"correct":"tap"),window.setTimeout(()=>{I(null),X(null),Ne.length>=Vu.length&&(yi(i,"finish"),ee({title:"All Exams Cleared! (CAT 1 + CAT 2 + CAT 3 Bonus)",elapsedMs:A.elapsedMs,score:A.score+we,collectedCount:A.collectedCount,clearedExamCount:Ne.length}),f("finished"))},900)}function Re($){yi(i,"tap"),g($),E(!1),L(!1),I(null),b([]),H(0),ee(null),y(ye=>ye+1),f("driving")}function me($,ye){se.current[$]=ye}const Ue=As[A.checkpointIndex],te=v||T||!!D;function ae($){return p.jsxs("svg",{className:$?"full-campus-map":"run-minimap",viewBox:"-515 -390 1030 790","aria-label":"Marked Mepco Campus Map",children:[p.jsx("rect",{x:"-515",y:"-390",width:"1030",height:"790",rx:"22",fill:"#f8fafc"}),p.jsx("rect",{x:"410",y:"-330",width:"100",height:"660",fill:"#bbf7d0",rx:"10"}),$&&p.jsx("text",{x:"460",y:"-20",fontSize:"15",fontWeight:"800",fill:"#166534",textAnchor:"middle",children:"Teak &"}),$&&p.jsx("text",{x:"460",y:"0",fontSize:"15",fontWeight:"800",fill:"#166534",textAnchor:"middle",children:"Coconut Grove"}),eS.map((ye,ke)=>p.jsx("rect",{x:ye.x-ye.w/2,y:ye.z-ye.d/2,width:ye.w,height:ye.d,fill:"#cbd5e1"},ke)),$&&p.jsx("text",{x:"0",y:"-216",fontSize:"14",fontWeight:"800",fill:"#334155",textAnchor:"middle",children:"COLLEGE MAIN LN"}),p.jsx("ellipse",{cx:"22",cy:"195",rx:"54",ry:"88",fill:"#86efac",stroke:"#fb923c",strokeWidth:"8"}),$&&p.jsx("text",{x:"22",y:"195",fontSize:"15",fontWeight:"800",fill:"#14532d",textAnchor:"middle",children:"Play Ground"}),ku.map(ye=>p.jsxs("g",{children:[p.jsx("rect",{x:ye.x-ye.w/2,y:ye.z-ye.d/2,width:ye.w,height:ye.d,rx:"5",fill:ye.id==="canteen"?"#fed7aa":"#e2e8f0",stroke:ye.id==="canteen"?"#ea580c":"#64748b",strokeWidth:"2.5"}),$&&p.jsx("text",{x:ye.x,y:ye.z+4,fontSize:"11.5",fontWeight:"800",fill:"#0f172a",textAnchor:"middle",children:ye.shortName})]},ye.id)),p.jsx("circle",{cx:"-116",cy:"-58",r:$?12:14,fill:"#f97316",stroke:"#ffffff",strokeWidth:"2.5"}),$&&p.jsx("text",{x:"-116",y:"-54",fontSize:"13",textAnchor:"middle",children:"🥤"}),Mp.map(ye=>p.jsx("g",{children:p.jsx("polygon",{points:`${ye.x},${ye.z-12} ${ye.x-12},${ye.z+10} ${ye.x+12},${ye.z+10}`,fill:"#fef08a",stroke:"#dc2626",strokeWidth:"2.5"})},ye.id)),m==="treasure"&&Vu.filter(ye=>!O.includes(ye.id)).map(ye=>p.jsxs("g",{children:[p.jsx("circle",{cx:ye.x,cy:ye.z,r:$?18:22,fill:ye.id==="cat3"?"#f59e0b":"#8b5cf6",stroke:"#ffffff",strokeWidth:"3"}),$&&p.jsx("text",{x:ye.x,y:ye.z+5,fontSize:"12",fontWeight:"800",fill:"#ffffff",textAnchor:"middle",children:ye.id.toUpperCase()})]},ye.id)),m==="timetrial"&&Ue&&p.jsx("circle",{cx:Ue.x,cy:Ue.z,r:$?18:22,fill:"#84cc16",stroke:"#1a2e05",strokeWidth:"3.5"}),p.jsx("circle",{cx:A.x,cy:A.z,r:$?15:18,fill:"#ef4444",stroke:"#ffffff",strokeWidth:"4"}),$&&p.jsxs("g",{transform:"translate(330, 355)",children:[p.jsx("rect",{x:"-12",y:"-22",width:"124",height:"36",rx:"8",fill:"rgba(255,255,255,0.92)",stroke:"#cbd5e1",strokeWidth:"2"}),p.jsx("line",{x1:"0",y1:"0",x2:"100",y2:"0",stroke:"#0f172a",strokeWidth:"4"}),p.jsx("line",{x1:"0",y1:"-6",x2:"0",y2:"6",stroke:"#0f172a",strokeWidth:"3"}),p.jsx("line",{x1:"100",y1:"-6",x2:"100",y2:"6",stroke:"#0f172a",strokeWidth:"3"}),p.jsx("text",{x:"50",y:"-7",fontSize:"12",fontWeight:"800",fill:"#0f172a",textAnchor:"middle",children:"100 m"})]})]})}if(l==="lobby")return p.jsxs("div",{style:{maxWidth:800,margin:"0 auto",display:"grid",gap:16},children:[p.jsxs("div",{className:"card",children:[p.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10,marginBottom:12},children:[p.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:s,children:[p.jsx(j_,{size:16})," Back to Hub"]}),p.jsx("span",{className:"tag-pill tag-pill-live",children:"● Full-Scale 3D Campus (36 Landmarks)"})]}),p.jsx("h1",{style:{margin:"0 0 6px",fontSize:"clamp(1.6rem, 4vw, 2.1rem)"},children:"🚗 Mepco Campus Run (3D)"}),p.jsxs("p",{style:{margin:"0 0 14px",color:"var(--text-muted)",fontSize:"0.94rem"},children:["Full-scale map with all 36 labeled buildings! Grab ",p.jsx("strong",{children:"Jigarthanda, Chicken Puffs, Munch & Dairy Milk tokens"})," near ",p.jsx("strong",{children:"#14 Canteen"}),", watch for ",p.jsx("strong",{children:"⚠️ Staff Ahead"})," danger boards, and hunt ",p.jsx("strong",{children:"CAT 1, CAT 2 & CAT 3 (Special Test Bonus)"})," to clear exams!"]}),p.jsxs("div",{className:"field",children:[p.jsx("span",{className:"field-label",children:"1. Pick Your Ride"}),p.jsx("div",{className:"ride-grid",children:sr.map($=>p.jsxs("button",{type:"button",className:`ride-card ${d===$.id?"active":""}`,onClick:()=>h($.id),children:[p.jsx("span",{style:{fontSize:"2rem"},children:$.emoji}),p.jsx("div",{style:{fontWeight:800},children:$.name}),p.jsx("div",{style:{fontSize:"0.78rem",color:"var(--text-muted)"},children:$.tagline})]},$.id))})]}),p.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:10,marginTop:14},children:[p.jsxs("button",{type:"button",className:"btn btn-lime",onClick:()=>Re("treasure"),children:[p.jsx(mb,{size:18}),"CAT Treasure Hunt (Clear Exams!)"]}),p.jsxs("button",{type:"button",className:"btn btn-orange",onClick:()=>Re("timetrial"),children:[p.jsx(Kx,{size:18}),"Time-Trial Loop (6 CPs)"]}),p.jsxs("button",{type:"button",className:"btn btn-primary",onClick:()=>Re("freeroam"),children:[p.jsx(So,{size:18}),"Free Roam Campus"]})]})]}),p.jsxs("div",{className:"card",children:[p.jsxs("h2",{style:{margin:"0 0 10px",fontSize:"1.2rem",display:"flex",alignItems:"center",gap:8},children:[p.jsx(Mo,{size:20,color:"#d97706"}),"Fastest Campus Loop Times"]}),q.length===0?p.jsx("p",{style:{color:"var(--text-muted)",margin:0,fontSize:"0.92rem"},children:"No lap records yet — finish the Time-Trial Loop to set the first Campus Run record!"}):p.jsx("div",{className:"lb-list",children:q.slice(0,8).map($=>{const ye=t.find(we=>we.id===$.avatarId),ke=sr.find(we=>we.id===$.vehicleId);return p.jsxs("div",{className:`lb-row ${$.rank===1?"rank-1":""}`,children:[p.jsxs("div",{className:"lb-left",children:[p.jsxs("span",{className:"rank-badge",children:["#",$.rank]}),p.jsx("span",{style:{fontSize:"1.35rem"},children:(ye==null?void 0:ye.emoji)||"🦫"}),p.jsxs("div",{children:[p.jsx("div",{style:{fontWeight:800},children:$.nickname}),p.jsxs("div",{style:{fontSize:"0.78rem",color:"var(--text-muted)"},children:[ke==null?void 0:ke.emoji," ",ke==null?void 0:ke.name," • ",$.collectedCount," canteen tokens"]})]})]}),p.jsx("span",{className:"tag-pill",style:{background:"#dcfce7",borderColor:"#86efac",color:"#166534"},children:_p($.elapsedMs)})]},$.recordId)})})]})]});if(l==="finished"&&V){const $=sr.find(ke=>ke.id===d),ye=q.find(ke=>ke.playerId===o.id);return p.jsxs("div",{className:"card",style:{maxWidth:580,margin:"0 auto"},children:[p.jsx("div",{className:"tag-pill tag-pill-live",style:{marginBottom:10},children:V.clearedExamCount>0?"🎓 Exams Cleared!":"🏁 Campus Loop Complete!"}),p.jsxs("h2",{style:{margin:"0 0 6px",fontSize:"1.65rem"},children:[$==null?void 0:$.emoji," ",V.title]}),p.jsxs("p",{style:{color:"var(--text-muted)",marginTop:0},children:["Great run across Mepco, ",p.jsx("strong",{children:o.nickname}),"!"]}),p.jsxs("div",{className:"score-breakdown-grid",children:[p.jsxs("div",{className:"stat-tile",children:[p.jsx("div",{className:"stat-label",children:"Time"}),p.jsx("div",{className:"stat-val",style:{color:"#0d9488"},children:_p(V.elapsedMs)})]}),p.jsxs("div",{className:"stat-tile",children:[p.jsx("div",{className:"stat-label",children:"Canteen Tokens"}),p.jsx("div",{className:"stat-val",style:{color:"#d97706"},children:V.collectedCount})]}),p.jsxs("div",{className:"stat-tile",children:[p.jsx("div",{className:"stat-label",children:"Total XP"}),p.jsxs("div",{className:"stat-val",style:{color:"#8b5cf6"},children:["+",V.score]})]}),m==="timetrial"&&ye&&p.jsxs("div",{className:"stat-tile",children:[p.jsx("div",{className:"stat-label",children:"Loop Rank"}),p.jsxs("div",{className:"stat-val",style:{color:"#16a34a"},children:["#",ye.rank]})]})]}),p.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:10,marginTop:14},children:[p.jsxs("button",{type:"button",className:"btn btn-lime",onClick:()=>Re(m),children:[p.jsx(yo,{size:17})," Play Again"]}),p.jsx("button",{type:"button",className:"btn btn-secondary",onClick:()=>f("lobby"),children:"Change Mode / Ride"})]})]})}return p.jsxs("div",{className:"campus-run-stage",children:[p.jsx(PR,{vehicleId:d,mode:m,cameraStyle:S,paused:te,resetSignal:M,touchInputRef:se,onHudUpdate:z,onPickup:_e,onDangerHit:Oe,onFindCatTreasure:Je,onCheckpoint:U,onFinishTimeTrial:($,ye,ke)=>void P($,ye,ke)}),p.jsxs("div",{className:"run-hud-top",children:[p.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[p.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>f("lobby"),children:[p.jsx(j_,{size:15})," Exit"]}),p.jsx("button",{type:"button",className:"icon-btn",onClick:()=>E($=>!$),title:"Pause (P)","aria-label":v?"Resume":"Pause",children:v?p.jsx(So,{size:16}):p.jsx(Ab,{size:16})}),p.jsx("button",{type:"button",className:"icon-btn",onClick:()=>y($=>$+1),title:"Reset (R)","aria-label":"Reset car",children:p.jsx(yo,{size:16})}),p.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>_($=>$==="chase"?"isometric":"chase"),title:"Switch Camera",children:[p.jsx(ZM,{size:15}),S==="chase"?"3D":"Top"]}),p.jsxs("button",{type:"button",className:"btn btn-primary btn-sm",onClick:()=>L(!0),title:"Marked Campus Map (M)",children:[p.jsx(yb,{size:15})," Map"]})]}),p.jsx("div",{className:"run-status-pill",children:m==="treasure"?p.jsxs(p.Fragment,{children:[p.jsx("strong",{children:"📝 Exams:"})," ",O.length,"/",Vu.length," Cleared •"," ",p.jsx("strong",{children:"📍"})," ",A.nearbyLandmark," • ",p.jsxs("strong",{children:["⭐ ",A.score+w," XP"]})]}):m==="timetrial"?p.jsxs(p.Fragment,{children:[p.jsxs("strong",{children:["🚩 CP ",Math.min(A.checkpointIndex+1,A.totalCheckpoints),"/",A.totalCheckpoints,":"]})," ",A.nextLabel," • ",p.jsx("strong",{children:_p(A.elapsedMs)})]}):p.jsxs(p.Fragment,{children:[p.jsx("strong",{children:"📍"})," ",A.nearbyLandmark," • ",p.jsxs("strong",{children:["⭐ ",A.score," XP"]})]})}),p.jsx("button",{type:"button",onClick:()=>L(!0),style:{background:"none",border:"none",padding:0,cursor:"pointer"},title:"Open Full Marked Campus Map (M)",children:ae(!1)})]}),k&&p.jsx("div",{className:"run-toast",children:k}),D&&p.jsx("div",{className:"run-pause-overlay",children:p.jsxs("div",{className:"card",style:{maxWidth:420,width:"100%"},children:[p.jsx("div",{className:"tag-pill tag-pill-fun",style:{marginBottom:8},children:D.id==="cat3"?"🌟 Special Test Bonus":"📝 CAT Treasure Found!"}),p.jsx("h2",{style:{margin:"0 0 6px"},children:D.title}),p.jsx("p",{style:{margin:"0 0 14px",fontWeight:700,fontSize:"0.96rem"},children:D.question.prompt}),F?p.jsx("div",{className:"success-box",children:F}):p.jsx("div",{style:{display:"grid",gap:8},children:D.question.options.map(($,ye)=>p.jsx("button",{type:"button",className:"option-btn",onClick:()=>ve(ye),children:p.jsx("span",{children:$})},$))})]})}),T&&p.jsx("div",{className:"run-pause-overlay",children:p.jsxs("div",{className:"card",style:{maxWidth:740,width:"100%",padding:16},children:[p.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10},children:[p.jsx("h2",{style:{margin:0,fontSize:"1.2rem"},children:"🗺️ Marked Mepco Campus Map (1–36)"}),p.jsx("button",{type:"button",className:"icon-btn",onClick:()=>L(!1),"aria-label":"Close map",children:p.jsx(Xl,{size:18})})]}),ae(!0),p.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:10,marginTop:10,fontSize:"0.78rem",fontWeight:700},children:[p.jsx("span",{children:"🔴 Your Ride"}),p.jsx("span",{children:"🥤 Canteen Tokens (#14)"}),p.jsx("span",{children:"⚠️ Staff Ahead Boards"}),m==="treasure"&&p.jsx("span",{children:"🟣/🟡 CAT 1, CAT 2 & CAT 3 Bonus"})]})]})}),v&&!T&&!D&&p.jsx("div",{className:"run-pause-overlay",children:p.jsxs("div",{className:"card",style:{textAlign:"center",maxWidth:320},children:[p.jsx("h2",{style:{marginTop:0},children:"Game Paused"}),p.jsxs("p",{style:{color:"var(--text-muted)",fontSize:"0.9rem"},children:["Near: ",A.nearbyLandmark]}),p.jsxs("div",{style:{display:"grid",gap:10},children:[p.jsxs("button",{type:"button",className:"btn btn-lime",onClick:()=>E(!1),children:[p.jsx(So,{size:16})," Resume Driving"]}),p.jsxs("button",{type:"button",className:"btn btn-secondary",onClick:()=>{y($=>$+1),E(!1)},children:[p.jsx(yo,{size:16})," Restart Run"]}),p.jsx("button",{type:"button",className:"btn btn-secondary",onClick:()=>f("lobby"),children:"Back to Lobby"})]})]})}),p.jsxs("div",{className:"run-controls-bar",children:[p.jsxs("div",{className:"touch-pad",children:[p.jsx("button",{type:"button",className:"touch-btn","aria-label":"Steer Left",onPointerDown:()=>me("left",!0),onPointerUp:()=>me("left",!1),onPointerLeave:()=>me("left",!1),onPointerCancel:()=>me("left",!1),children:"◀"}),p.jsx("button",{type:"button",className:"touch-btn","aria-label":"Steer Right",onPointerDown:()=>me("right",!0),onPointerUp:()=>me("right",!1),onPointerLeave:()=>me("right",!1),onPointerCancel:()=>me("right",!1),children:"▶"})]}),p.jsxs("div",{className:"run-speedo",children:[p.jsxs("div",{style:{fontFamily:"var(--font-display)",fontSize:"1.1rem",fontWeight:700},children:[A.speedKmh," km/h"]}),p.jsxs("div",{style:{fontSize:"0.72rem",color:"var(--text-muted)",fontWeight:700},children:["WASD / Arrows • Space Nitro (",A.boostLeft,"s) • M Map"]})]}),p.jsxs("div",{className:"touch-pad",children:[p.jsx("button",{type:"button",className:"touch-btn touch-boost","aria-label":"Nitro Boost",onPointerDown:()=>me("boost",!0),onPointerUp:()=>me("boost",!1),onPointerLeave:()=>me("boost",!1),onPointerCancel:()=>me("boost",!1),children:p.jsx(Yb,{size:18})}),p.jsx("button",{type:"button",className:"touch-btn","aria-label":"Brake or Reverse",onPointerDown:()=>me("backward",!0),onPointerUp:()=>me("backward",!1),onPointerLeave:()=>me("backward",!1),onPointerCancel:()=>me("backward",!1),children:"▼"}),p.jsx("button",{type:"button",className:"touch-btn touch-gas","aria-label":"Accelerate",onPointerDown:()=>me("forward",!0),onPointerUp:()=>me("forward",!1),onPointerLeave:()=>me("forward",!1),onPointerCancel:()=>me("forward",!1),children:"▲"})]})]})]})}const Xx=["Canteen & Store","Girls Hostel Vibes","Exam & CAT Survival","Fests (Fiesta / Legacy / Gyan Mitra)","Last Wednesday Feast"];function IR({defaultNickname:o,onClose:t}){const[i,s]=Me.useState("question"),[l,f]=Me.useState(Xx[0]),[d,h]=Me.useState(""),[m,g]=Me.useState(""),[S,_]=Me.useState(""),[v,E]=Me.useState(""),[T,L]=Me.useState(""),[M,y]=Me.useState("Content / Tone Check"),[A,z]=Me.useState(""),[D,I]=Me.useState(!1),[O,b]=Me.useState(null),[w,H]=Me.useState(null);async function F(k){k.preventDefault(),H(null),b(null),I(!0);try{const oe=[m,S,v,T].map(ee=>ee.trim()).filter(Boolean),V=await $x({category:l,prompt:d,options:oe,suggestedByNickname:o});b(V.message),h(""),g(""),_(""),E(""),L("")}catch(oe){H(oe instanceof Error?oe.message:"Could not store brainrot question.")}finally{I(!1)}}async function X(k){k.preventDefault(),H(null),b(null),I(!0);try{const oe=await iE({topic:M,message:A});b(oe.message),z("")}catch(oe){H(oe instanceof Error?oe.message:"Could not send note.")}finally{I(!1)}}return p.jsx("div",{className:"modal-backdrop",role:"dialog","aria-modal":"true","aria-labelledby":"feedback-modal-title",children:p.jsxs("div",{className:"modal-card",children:[p.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10},children:[p.jsxs("h2",{id:"feedback-modal-title",style:{margin:0,display:"flex",alignItems:"center",gap:8},children:[p.jsx(xp,{size:22,color:"#0d9488"}),"Drop Your Brainrot Question"]}),p.jsx("button",{type:"button",className:"icon-btn",onClick:t,"aria-label":"Close feedback dialog",children:p.jsx(Xl,{size:18})})]}),p.jsxs("div",{className:"tabs-row",style:{marginBottom:12},children:[p.jsx("button",{type:"button",className:`tab-btn ${i==="question"?"active":""}`,onClick:()=>{s("question"),H(null),b(null)},children:"Add Brainrot Q"}),p.jsx("button",{type:"button",className:`tab-btn ${i==="note"?"active":""}`,onClick:()=>{s("note"),H(null),b(null)},children:"General Feedback"})]}),O&&p.jsx("div",{className:"success-box",children:O}),w&&p.jsx("div",{className:"error-box",children:w}),i==="question"?p.jsxs("form",{onSubmit:F,children:[p.jsxs("div",{className:"field",children:[p.jsx("label",{htmlFor:"fb-q-cat",className:"field-label",children:"Category"}),p.jsx("select",{id:"fb-q-cat",className:"select",value:l,onChange:k=>f(k.target.value),children:Xx.map(k=>p.jsx("option",{value:k,children:k},k))})]}),p.jsxs("div",{className:"field",children:[p.jsx("label",{htmlFor:"fb-q-prompt",className:"field-label",children:"Your Brainrot Question (10–260 chars)"}),p.jsx("textarea",{id:"fb-q-prompt",className:"textarea",rows:3,value:d,onChange:k=>h(k.target.value),placeholder:"Write a funny Mepco question...",maxLength:260,required:!0})]}),p.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8},children:[p.jsxs("div",{className:"field",children:[p.jsx("label",{htmlFor:"fb-opt-a",className:"field-label",children:"Option A"}),p.jsx("input",{id:"fb-opt-a",className:"input",value:m,onChange:k=>g(k.target.value),maxLength:100})]}),p.jsxs("div",{className:"field",children:[p.jsx("label",{htmlFor:"fb-opt-b",className:"field-label",children:"Option B"}),p.jsx("input",{id:"fb-opt-b",className:"input",value:S,onChange:k=>_(k.target.value),maxLength:100})]}),p.jsxs("div",{className:"field",children:[p.jsx("label",{htmlFor:"fb-opt-c",className:"field-label",children:"Option C"}),p.jsx("input",{id:"fb-opt-c",className:"input",value:v,onChange:k=>E(k.target.value),maxLength:100})]}),p.jsxs("div",{className:"field",children:[p.jsx("label",{htmlFor:"fb-opt-d",className:"field-label",children:"Option D"}),p.jsx("input",{id:"fb-opt-d",className:"input",value:T,onChange:k=>L(k.target.value),maxLength:100})]})]}),p.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:10},children:[p.jsx("button",{type:"button",className:"btn btn-secondary",onClick:t,children:"Close"}),p.jsxs("button",{type:"submit",className:"btn btn-lime",disabled:D,children:[p.jsx(Sp,{size:16}),D?"Saving...":"Save Question"]})]})]}):p.jsxs("form",{onSubmit:X,children:[p.jsxs("div",{className:"field",children:[p.jsx("label",{htmlFor:"fb-topic",className:"field-label",children:"Topic"}),p.jsxs("select",{id:"fb-topic",className:"select",value:M,onChange:k=>y(k.target.value),children:[p.jsx("option",{value:"Content / Tone Check",children:"Content / Tone Check"}),p.jsx("option",{value:"Factual Correction",children:"Factual Correction"}),p.jsx("option",{value:"Nickname Report",children:"Nickname Report"}),p.jsx("option",{value:"Bug / Mobile Layout",children:"Bug / Mobile Layout"})]})]}),p.jsxs("div",{className:"field",children:[p.jsx("label",{htmlFor:"fb-msg",className:"field-label",children:"Details (5–400 chars)"}),p.jsx("textarea",{id:"fb-msg",className:"textarea",rows:4,value:A,onChange:k=>z(k.target.value),placeholder:"Tell us what needs updating...",maxLength:400,required:!0})]}),p.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:10},children:[p.jsx("button",{type:"button",className:"btn btn-secondary",onClick:t,children:"Close"}),p.jsxs("button",{type:"submit",className:"btn btn-orange",disabled:D,children:[p.jsx(Sp,{size:16}),D?"Sending...":"Send Note"]})]})]})]})})}function BR({packs:o,avatars:t,currentPlayerId:i}){const[s,l]=Me.useState("weekly"),[f,d]=Me.useState("all"),[h,m]=Me.useState([]),[g,S]=Me.useState(""),[_,v]=Me.useState(!0),[E,T]=Me.useState(null),[L,M]=Me.useState(null),y=o.filter(H=>H.scored),A=Me.useCallback(async()=>{v(!0),M(null);try{const H=await yp(s,f);m(H.entries),S(H.resetLabel)}catch(H){M(H instanceof Error?H.message:"Could not load leaderboard.")}finally{v(!1)}},[s,f]);Me.useEffect(()=>{A()},[A]);async function z(H){T(null);try{const F=await nE(H.playerId,`Reported from leaderboard (${H.nickname})`);T(F.message),await A()}catch(F){M(F instanceof Error?F.message:"Could not submit report.")}}const D=h[0],I=h[1],O=h[2],b=h.slice(3),w=(H,F)=>{if(!H)return p.jsx("div",{});const X=t.find(k=>k.id===H.avatarId);return p.jsxs("div",{className:`podium-col p${F}`,children:[p.jsx("div",{className:"podium-avatar",children:(X==null?void 0:X.emoji)||"🦊"}),p.jsx("div",{className:"podium-name",children:H.nickname}),p.jsxs("div",{className:"podium-xp",children:[H.score," XP"]}),p.jsx("div",{className:`podium-block b${F}`,children:F})]})};return p.jsxs("div",{className:"card",children:[p.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10},children:[p.jsxs("div",{className:"lb-header-ribbon",style:{marginBottom:0},children:[p.jsx("span",{children:"👑"}),p.jsx("span",{children:"Leaderboard"}),p.jsx("span",{children:"🏆"})]}),p.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>void A(),disabled:_,children:[p.jsx(wb,{size:15}),"Refresh"]})]}),p.jsx("p",{style:{margin:"10px 0 14px",color:"var(--text-muted)",fontSize:"0.88rem"},children:g||"Server-verified scored modes only — Vibe Check is unranked."}),p.jsx("div",{className:"tabs-row",children:["daily","weekly","all-time"].map(H=>p.jsx("button",{type:"button",className:`tab-btn ${s===H?"active":""}`,onClick:()=>l(H),children:H==="daily"?"Daily":H==="weekly"?"Weekly":"All-Time"},H))}),p.jsxs("div",{className:"field",style:{maxWidth:320},children:[p.jsx("label",{htmlFor:"lb-pack-filter",className:"field-label",children:"Quiz Pack"}),p.jsxs("select",{id:"lb-pack-filter",className:"select",value:f,onChange:H=>d(H.target.value),children:[p.jsx("option",{value:"all",children:"All Scored Packs"}),y.map(H=>p.jsx("option",{value:H.id,children:H.title},H.id))]})]}),E&&p.jsx("div",{className:"success-box",children:E}),L&&p.jsx("div",{className:"error-box",children:L}),_?p.jsx("p",{style:{color:"var(--text-muted)"},children:"Loading rankings..."}):h.length===0?p.jsx("div",{style:{padding:24,borderRadius:16,border:"2px dashed var(--border-strong)",textAlign:"center",color:"var(--text-muted)"},children:"No verified scores yet in this window. Play Mepco Lore or 60-Second Brainrot to take #1!"}):p.jsxs(p.Fragment,{children:[p.jsxs("div",{className:"podium-stage",children:[w(I,2),w(D,1),w(O,3)]}),p.jsx("div",{className:"lb-list",children:(b.length>0?b:h).map(H=>{const F=t.find(k=>k.id===H.avatarId),X=i&&H.playerId===i;return p.jsxs("div",{className:`lb-row ${H.rank===1?"rank-1":""}`,children:[p.jsxs("div",{className:"lb-left",children:[p.jsxs("span",{className:"rank-badge",children:["#",H.rank]}),p.jsx("span",{style:{fontSize:"1.45rem"},children:(F==null?void 0:F.emoji)||"🦫"}),p.jsxs("div",{style:{minWidth:0},children:[p.jsxs("div",{style:{fontWeight:800,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:[H.nickname," ",X?p.jsx("span",{style:{color:"var(--teal)"},children:"(You)"}):null]}),p.jsx("div",{style:{fontSize:"0.78rem",color:"var(--text-muted)"},children:H.packTitle})]})]}),p.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexShrink:0},children:[p.jsxs("span",{className:"tag-pill",style:{background:"#fef3c7",borderColor:"#fcd34d",color:"#92400e"},children:[H.score," XP"]}),p.jsx("button",{type:"button",className:"icon-btn",title:"Report inappropriate nickname","aria-label":`Report nickname ${H.nickname}`,onClick:()=>void z(H),children:p.jsx(Kx,{size:14})})]})]},H.entryId)})})]})]})}const Gu=["Campus Trails ’27 presents...","A locked shutter. A missing weekend note. A midnight corridor rumour.","Every break hides a campus mystery only true Mepco minds can decode.","Welcome to CT Brainrot Arcade — Mepco life in mini-games."];function FR({onEnter:o}){const[t,i]=Me.useState(1);Me.useEffect(()=>{const l=[];for(let f=2;f<=Gu.length;f+=1){const d=window.setTimeout(()=>{i(f)},(f-1)*900);l.push(d)}return()=>l.forEach(f=>window.clearTimeout(f))},[]);const s=t>=Gu.length;return p.jsx("div",{className:"opening-screen",children:p.jsxs("div",{className:"opening-inner",children:[p.jsx("div",{className:"opening-lines",children:Gu.slice(0,t).map((l,f)=>p.jsx("p",{className:`opening-line ${f===Gu.length-1?"opening-line-hero":""}`,children:l},l))}),p.jsx("div",{className:"opening-actions",children:p.jsxs("button",{type:"button",className:"btn btn-lime",onClick:o,children:[s?"Enter Arcade":"Skip & Enter",p.jsx(XM,{size:18})]})})]})})}function HR({avatars:o,player:t,required:i=!1,onSave:s,onClose:l}){const[f,d]=Me.useState((t==null?void 0:t.nickname)||""),[h,m]=Me.useState((t==null?void 0:t.avatarId)||""),[g,S]=Me.useState(t?t.publicDisplayOptIn:!0),[_,v]=Me.useState(!1),[E,T]=Me.useState(null),L=f.trim().length>=2&&!!h&&!_;async function M(y){if(y.preventDefault(),!h){T("Pick your funny character avatar first!");return}T(null),v(!0);try{const A=await Jb({id:t==null?void 0:t.id,playerToken:t==null?void 0:t.playerToken,nickname:f,avatarId:h,publicDisplayOptIn:g});s(A.player,A.completedPackIds||[]),l()}catch(A){T(A instanceof Error?A.message:"Could not save player profile.")}finally{v(!1)}}return p.jsx("div",{className:"modal-backdrop",role:"dialog","aria-modal":"true","aria-labelledby":"profile-modal-title",children:p.jsxs("div",{className:"modal-card",children:[p.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8},children:[p.jsx("h2",{id:"profile-modal-title",style:{margin:0},children:i?"Pick Name & Character":"Edit Player Pass"}),!i&&p.jsx("button",{type:"button",className:"icon-btn",onClick:l,"aria-label":"Close profile dialog",children:p.jsx(Xl,{size:18})})]}),p.jsx("p",{style:{color:"var(--text-muted)",fontSize:"0.9rem",marginTop:0},children:"Both a nickname and a funny character avatar are required to start playing. No roll number or email needed!"}),E&&p.jsx("div",{className:"error-box",children:E}),p.jsxs("form",{onSubmit:M,children:[p.jsxs("div",{className:"field",children:[p.jsx("label",{htmlFor:"guest-nickname",className:"field-label",children:"1. Your Nickname *"}),p.jsx("input",{id:"guest-nickname",className:"input",value:f,onChange:y=>d(y.target.value),placeholder:"e.g. CapybaraKing, LastBenchPro",maxLength:20,required:!0,autoFocus:!0})]}),p.jsxs("div",{className:"field",children:[p.jsx("span",{className:"field-label",children:"2. Pick Your Funny Avatar *"}),p.jsx("div",{className:"avatar-grid",children:o.map(y=>p.jsxs("button",{type:"button",className:`avatar-choice ${h===y.id?"active":""}`,onClick:()=>m(y.id),children:[p.jsx("span",{style:{fontSize:"1.65rem"},children:y.emoji}),p.jsx("span",{children:y.label})]},y.id))})]}),p.jsxs("label",{style:{display:"flex",alignItems:"flex-start",gap:10,padding:"10px 12px",borderRadius:12,background:"#f0fdfa",border:"2px solid #99f6e4",marginBottom:16,cursor:"pointer",fontSize:"0.86rem"},children:[p.jsx("input",{type:"checkbox",checked:g,onChange:y=>S(y.target.checked),style:{marginTop:3}}),p.jsxs("span",{children:[p.jsx("strong",{children:"Show my nickname on the scored leaderboard"}),p.jsx("br",{}),p.jsx("span",{style:{color:"var(--text-muted)"},children:"Unranked Vibe Check scores never show on the leaderboard."})]})]}),p.jsxs("div",{style:{display:"flex",gap:10,justifyContent:"flex-end"},children:[!i&&p.jsx("button",{type:"button",className:"btn btn-secondary",onClick:l,children:"Cancel"}),p.jsxs("button",{type:"submit",className:"btn btn-lime",disabled:!L,children:[p.jsx(Pb,{size:18}),_?"Saving...":i?"Lock In & Play!":"Save Character"]})]})]})]})})}const GR=Array.from({length:10});function kR({attemptId:o,attemptToken:t,pack:i,soundEnabled:s,onComplete:l,onExit:f}){const[d,h]=Me.useState(0),[m,g]=Me.useState([]),[S,_]=Me.useState(null),[v,E]=Me.useState(0),[T,L]=Me.useState(0),[M,y]=Me.useState(0),[A,z]=Me.useState(!1),[D,I]=Me.useState(!1),[O,b]=Me.useState(null),[w,H]=Me.useState(i.durationSeconds??0),F=Me.useRef(!1),X=Me.useRef(m);X.current=m;const k=i.questions[d],oe=d>=i.questions.length-1,V=Math.round((d+(S?1:0))/i.questions.length*100),ee=Me.useCallback(async()=>{if(!F.current){F.current=!0,I(!0),b(null);try{const se=await tE(o,{attemptToken:t,submittedAnswers:X.current});yi(s,"finish"),l(se.result,se.completedPackIds||[])}catch(se){F.current=!1,I(!1),b(se instanceof Error?se.message:"Could not finish quiz round.")}}},[o,t,l,s]);Me.useEffect(()=>{if(!i.timed||!i.durationSeconds)return;const se=window.setInterval(()=>{H(K=>K<=1?(window.clearInterval(se),ee(),0):K-1)},1e3);return()=>window.clearInterval(se)},[i.timed,i.durationSeconds,ee]);const q=Me.useCallback(async se=>{if(!(!k||S||A||D)){z(!0),b(null);try{const K=await eE(o,{attemptToken:t,questionId:k.id,optionId:se});if(g(re=>[...re,{questionId:k.id,optionId:se}]),_(K),i.scored){if(K.isCorrect){const re=100+(K.speedBonus||0);E(_e=>_e+re),L(re),y(_e=>_e+1)}yi(s,K.isCorrect?"correct":"miss")}else yi(s,"tap")}catch(K){b(K instanceof Error?K.message:"Could not record answer.")}finally{z(!1)}}},[o,t,S,D,i.scored,k,s,A]),W=Me.useCallback(()=>{!S||D||(oe?ee():(h(se=>se+1),_(null)))},[S,ee,D,oe]);return Me.useEffect(()=>{function se(K){if(!k)return;const re=K.key.toLowerCase();if(S)re==="enter"&&(K.preventDefault(),W());else{const _e={1:0,2:1,3:2,4:3,a:0,b:1,c:2,d:3};if(re in _e){const Oe=k.options[_e[re]];Oe&&(K.preventDefault(),q(Oe.id))}}}return window.addEventListener("keydown",se),()=>window.removeEventListener("keydown",se)},[S,W,q,k]),k?p.jsxs("div",{className:"quiz-shell",children:[p.jsxs("div",{className:"quiz-top-hud",children:[p.jsx("button",{type:"button",className:"icon-btn",onClick:f,"aria-label":"Exit quiz",children:p.jsx(Xl,{size:18})}),p.jsx("div",{className:"progress-track",role:"progressbar","aria-valuenow":V,"aria-valuemin":0,"aria-valuemax":100,children:p.jsx("div",{className:"progress-fill",style:{width:`${V}%`}})}),i.scored&&p.jsxs("span",{className:"live-score-pill",children:["⭐ ",v,M>0&&T>0&&p.jsxs("span",{className:"score-pop",children:["+",T,"!"]},M)]}),i.timed&&p.jsxs("span",{className:`timer-pill ${w<=10?"urgent":""}`,"aria-live":"polite",children:[p.jsx(ob,{size:15}),w,"s"]})]}),p.jsxs("div",{className:"level-banner",children:[p.jsxs("div",{children:[p.jsx("span",{className:"tag-pill",style:{background:"#dcfce7",borderColor:"#86efac",color:"#166534",marginBottom:4},children:i.scored?"Scored • Speed Bonus On":"Chill Vibe Check"}),p.jsx("div",{className:"font-display",style:{fontSize:"1.2rem",fontWeight:700},children:i.title})]}),p.jsx("div",{className:"level-badge-tile",style:{background:`${i.accent}22`},children:i.icon})]}),O&&p.jsx("div",{className:"error-box",children:O}),p.jsxs("div",{className:"notebook-card",children:[p.jsx("div",{className:"binder-holes","aria-hidden":"true",children:GR.map((se,K)=>p.jsx("span",{className:"binder-dot"},K))}),p.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6},children:[p.jsxs("span",{style:{fontSize:"0.78rem",fontWeight:800,color:"var(--purple)",letterSpacing:"0.05em",textTransform:"uppercase"},children:["QUESTION ",String(d+1).padStart(2,"0")," OF ",String(i.questions.length).padStart(2,"0")]}),p.jsx("span",{className:"tag-pill",children:k.tag})]}),p.jsx("h2",{style:{margin:"0 0 6px",fontSize:"clamp(1.22rem, 3.2vw, 1.5rem)",lineHeight:1.3},children:k.prompt}),p.jsx("div",{className:"option-list",children:k.options.map(se=>{const K=(S==null?void 0:S.selectedOptionId)===se.id,re=!!(S&&i.scored&&S.correctOptionId===se.id),_e=!!(S&&i.scored&&K&&S.isCorrect===!1);let Oe="option-btn";return re?Oe+=" correct":_e?Oe+=" incorrect":K&&(Oe+=" selected"),p.jsxs("button",{type:"button",className:Oe,disabled:!!S||A||D,onClick:()=>q(se.id),children:[p.jsx("span",{children:se.label}),re&&p.jsx(ib,{size:20,color:"#059669"}),_e&&p.jsx(sb,{size:20,color:"#dc2626"})]},se.id)})}),S&&p.jsxs("div",{className:`feedback-banner ${i.scored?S.isCorrect?"is-correct":"is-miss":""}`,"aria-live":"polite",children:[p.jsx(Jx,{size:18,style:{flexShrink:0}}),p.jsxs("span",{children:[S.feedback,i.scored&&S.isCorrect&&p.jsxs("strong",{children:[" ","(+100",S.speedBonus?` +${S.speedBonus} speed ⚡`:"",")"]})]})]})]},k.id),S&&p.jsx("div",{style:{marginTop:14},children:p.jsx("button",{type:"button",className:"btn btn-lime",style:{width:"100%",minHeight:52,fontSize:"1.05rem"},onClick:W,disabled:D,children:D?"Finishing...":oe?"See Result":"Continue"})})]}):null}function ar(o,t,i,s,l,f){o.beginPath(),o.moveTo(t+f,i),o.arcTo(t+s,i,t+s,i+l,f),o.arcTo(t+s,i+l,t,i+l,f),o.arcTo(t,i+l,t,i,f),o.arcTo(t,i,t+s,i,f),o.closePath()}function VR(o,t,i,s,l,f){const d=t.split(" ");let h="",m=s;for(const g of d){const S=h?`${h} ${g}`:g;o.measureText(S).width>l&&h?(o.fillText(h,i,m),h=g,m+=f):h=S}h&&o.fillText(h,i,m)}function jR(o,t,i){const s=document.createElement("canvas");s.width=960,s.height=540;const l=s.getContext("2d");if(!l)return"";l.fillStyle="#f3f6fc",l.fillRect(0,0,960,540),l.fillStyle="#cbd5e1",ar(l,32,38,896,474,28),l.fill(),l.fillStyle="#ffffff",ar(l,32,30,896,474,28),l.fill(),l.strokeStyle="#cbd5e1",l.lineWidth=3,ar(l,32,30,896,474,28),l.stroke(),l.fillStyle="#1e293b";for(let f=0;f<12;f+=1)l.beginPath(),l.arc(82+f*72,62,6,0,Math.PI*2),l.fill();return l.fillStyle="#fef3c7",ar(l,64,92,390,38,12),l.fill(),l.fillStyle="#92400e",l.font="800 17px sans-serif",l.fillText("CAMPUS TRAILS '27 • CT BRAINROT ARCADE",82,117),l.fillStyle="#0d9488",l.font="700 22px sans-serif",l.fillText(`CATastrophe • ${o.packTitle}`,64,162),l.font="700 54px sans-serif",l.fillText(o.archetype.badge,64,232),l.fillStyle="#0f172a",l.font="800 38px sans-serif",l.fillText(o.archetype.title,140,226),l.fillStyle="#475569",l.font="600 22px sans-serif",VR(l,o.archetype.description,64,280,550,30),l.fillStyle="#f8fafc",ar(l,646,152,248,210,22),l.fill(),l.strokeStyle=o.archetype.accent||"#f97316",l.lineWidth=3,ar(l,646,152,248,210,22),l.stroke(),o.scored&&o.scoreBreakdown?(l.fillStyle="#64748b",l.font="800 16px sans-serif",l.fillText("VERIFIED SCORE",678,194),l.fillStyle="#d97706",l.font="800 54px sans-serif",l.fillText(String(o.scoreBreakdown.totalScore),678,258),l.fillStyle="#0d9488",l.font="700 20px sans-serif",l.fillText(`${o.correctCount??0}/${o.totalQuestions} spot-on`,678,302),o.leaderboardRank&&(l.fillStyle="#ea580c",l.font="800 18px sans-serif",l.fillText(`Rank #${o.leaderboardRank}`,678,336))):(l.fillStyle="#7c3aed",l.font="800 16px sans-serif",l.fillText("CHILL VIBE CHECK",678,198),l.fillStyle="#0f172a",l.font="800 32px sans-serif",l.fillText("100% Pure",678,256),l.fillText("Campus Aura",678,296),l.fillStyle="#64748b",l.font="600 16px sans-serif",l.fillText("Unranked warmup mode",678,336)),l.fillStyle="#f1f5f9",ar(l,64,404,830,68,16),l.fill(),l.font="600 30px sans-serif",l.fillText((t==null?void 0:t.emoji)||"🦫",86,448),l.fillStyle="#0f172a",l.font="800 24px sans-serif",l.fillText(i,138,446),l.fillStyle="#64748b",l.font="600 17px sans-serif",l.fillText("Unofficial Student Arcade • Scan & Play CATastrophe",440,445),s.toDataURL("image/png")}function XR({result:o,avatars:t,onReplay:i,onGoArena:s,onGoLeaderboard:l}){var T,L;const[f,d]=Me.useState(!1),[h,m]=Me.useState(!1),g=t.find(M=>{var y;return M.id===((y=o.player)==null?void 0:y.avatarId)})||t[0],S=(T=o.player)!=null&&T.publicDisplayOptIn?o.player.nickname:"Guest Explorer",_=o.scored&&o.scoreBreakdown?`${o.archetype.badge} I got "${o.archetype.title}" on CATastrophe (${o.packTitle}) with ${o.scoreBreakdown.totalScore} XP! Played as ${S} on CT Brainrot Arcade.`:`${o.archetype.badge} My Mepco Vibe Check is "${o.archetype.title}" on CATastrophe! Played as ${S} on CT Brainrot Arcade.`;async function v(){try{await navigator.clipboard.writeText(_),d(!0),window.setTimeout(()=>d(!1),2200)}catch{}}function E(){const M=jR(o,g,S);if(!M)return;const y=document.createElement("a");y.href=M,y.download=`ct-brainrot-${o.packId}.png`,y.click()}return p.jsx("div",{className:"quiz-shell",children:p.jsxs("div",{className:"card",children:[p.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:8,marginBottom:10},children:[p.jsxs("span",{className:"tag-pill",style:{background:"#f0fdfa",borderColor:"#5eead4",color:"#0f766e"},children:[p.jsx(qM,{size:14})," Round Complete"]}),p.jsx("span",{className:o.scored?"tag-pill tag-pill-live":"tag-pill tag-pill-fun",children:o.scored?"Verified Server Score":"Unranked Warmup"}),o.leaderboardRank&&p.jsxs("span",{className:"tag-pill",style:{background:"#fef3c7",borderColor:"#fcd34d",color:"#92400e"},children:[p.jsx(Mo,{size:14})," Rank #",o.leaderboardRank]})]}),p.jsxs("div",{className:"share-card-preview",children:[p.jsx("div",{style:{fontSize:"0.75rem",fontWeight:800,color:"var(--teal)",letterSpacing:"0.05em"},children:"CAMPUS TRAILS '27 • RESULT CARD"}),p.jsxs("div",{style:{display:"flex",alignItems:"center",gap:14,marginTop:12,flexWrap:"wrap"},children:[p.jsx("div",{style:{width:66,height:66,borderRadius:18,background:"#ffffff",border:`3px solid ${o.archetype.accent}`,display:"grid",placeItems:"center",fontSize:"2.1rem"},children:o.archetype.badge}),p.jsxs("div",{style:{flex:1,minWidth:200},children:[p.jsx("div",{style:{fontSize:"0.84rem",color:"var(--text-muted)",fontWeight:700},children:o.packTitle}),p.jsx("h2",{style:{margin:"2px 0 4px",fontSize:"clamp(1.4rem, 4vw, 1.9rem)"},children:o.archetype.title}),p.jsx("p",{style:{margin:0,color:"var(--text-muted)",fontSize:"0.94rem"},children:o.archetype.description})]})]}),o.scored&&o.scoreBreakdown?p.jsxs("div",{className:"score-breakdown-grid",children:[p.jsxs("div",{className:"stat-tile",children:[p.jsx("div",{className:"stat-label",children:"Total XP"}),p.jsx("div",{className:"stat-val",style:{color:"#d97706"},children:o.scoreBreakdown.totalScore})]}),p.jsxs("div",{className:"stat-tile",children:[p.jsxs("div",{className:"stat-label",children:["Correct (",o.correctCount,"/",o.totalQuestions,")"]}),p.jsxs("div",{className:"stat-val",style:{color:"var(--teal)"},children:["+",o.scoreBreakdown.answerPoints]})]}),p.jsxs("div",{className:"stat-tile",children:[p.jsx("div",{className:"stat-label",children:"Completion"}),p.jsxs("div",{className:"stat-val",style:{color:"#16a34a"},children:["+",o.scoreBreakdown.completionPoints]})]}),p.jsxs("div",{className:"stat-tile",children:[p.jsx("div",{className:"stat-label",children:"Speed Bonus"}),p.jsxs("div",{className:"stat-val",style:{color:"var(--orange)"},children:["+",o.scoreBreakdown.speedBonus]})]})]}):p.jsxs("div",{style:{marginTop:14,padding:"11px 13px",borderRadius:12,background:"#f3e8ff",border:"2px solid #d8b4fe",color:"#581c87",fontSize:"0.88rem",fontWeight:600},children:[p.jsx("strong",{children:"Just for laughs:"})," Vibe Check keeps things chill and unranked — try Mepco Lore or 60s Brainrot for leaderboard XP!"]}),p.jsxs("div",{style:{marginTop:14,paddingTop:12,borderTop:"2px dashed #cbd5e1",display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:10,fontSize:"0.88rem"},children:[p.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,fontWeight:800},children:[p.jsx("span",{style:{fontSize:"1.3rem"},children:(g==null?void 0:g.emoji)||"🦫"}),p.jsx("span",{children:S})]}),p.jsx("span",{style:{color:"var(--text-muted)",fontSize:"0.8rem",fontWeight:600},children:(L=o.player)!=null&&L.publicDisplayOptIn?"Shown on leaderboard (opt-in)":"Privacy mode: hidden"})]})]}),p.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:10,marginBottom:14},children:[p.jsxs("button",{type:"button",className:"btn btn-lime",onClick:E,children:[p.jsx(fb,{size:18}),"Download Card"]}),p.jsxs("button",{type:"button",className:"btn btn-secondary",onClick:v,children:[f?p.jsx(Zx,{size:18}):p.jsx(cb,{size:18}),f?"Copied!":"Copy Text"]}),p.jsxs("button",{type:"button",className:"btn btn-orange",onClick:()=>i(o.packId),children:[p.jsx(yo,{size:18}),"Play Again"]}),o.scored&&p.jsxs("button",{type:"button",className:"btn btn-purple",onClick:l,children:[p.jsx(Mo,{size:18}),"Leaderboard"]}),p.jsx("button",{type:"button",className:"btn btn-secondary",onClick:s,children:"All Packs"})]}),p.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>m(M=>!M),children:[h?p.jsx(tb,{size:16}):p.jsx($M,{size:16}),h?"Hide Breakdown":`Review ${o.questionReviews.length} Questions`]}),h&&p.jsx("div",{style:{display:"grid",gap:8,marginTop:12},children:o.questionReviews.map((M,y)=>p.jsxs("div",{style:{padding:"10px 13px",borderRadius:12,background:"#f8fafc",border:"2px solid var(--border-card)",fontSize:"0.9rem"},children:[p.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:3},children:[p.jsxs("strong",{children:["Question #",y+1]}),o.scored&&p.jsx("span",{style:{fontWeight:800,color:M.isCorrect?"#16a34a":"#dc2626"},children:M.isCorrect?`✓ Spot on (+100${M.speedBonus?` +${M.speedBonus}⚡`:""})`:"✗ Missed (0)"})]}),p.jsx("div",{style:{color:"var(--text-muted)",fontWeight:600},children:M.feedback})]},M.questionId))})]})})}const Wx=["Canteen & Store Chronicles","Operation: Weekend Escape","Office Quest — Forms & OD","Fest & Event Mode","Hostel Chronicles","CAT & Study-Holiday Survival","Last Wednesday Feast"];function WR({defaultNickname:o}){const[t,i]=Me.useState(Wx[0]),[s,l]=Me.useState(""),[f,d]=Me.useState(""),[h,m]=Me.useState(""),[g,S]=Me.useState(""),[_,v]=Me.useState(""),[E,T]=Me.useState(o||""),[L,M]=Me.useState(!1),[y,A]=Me.useState(null),[z,D]=Me.useState(null);async function I(O){O.preventDefault(),D(null),A(null),M(!0);try{const b=[f,h,g,_].map(H=>H.trim()).filter(Boolean),w=await $x({category:t,prompt:s,options:b,suggestedByNickname:E.trim()||void 0});A(w.message),l(""),d(""),m(""),S(""),v("")}catch(b){D(b instanceof Error?b.message:"Could not submit question idea.")}finally{M(!1)}}return p.jsxs("div",{className:"card",style:{maxWidth:700,margin:"0 auto"},children:[p.jsx("h2",{style:{marginTop:0},children:"Suggest a Campus Question"}),p.jsxs("div",{style:{display:"flex",alignItems:"flex-start",gap:10,padding:"12px 14px",borderRadius:14,background:"#f3e8ff",border:"2px solid #d8b4fe",color:"#4c1d95",marginBottom:16,fontSize:"0.88rem"},children:[p.jsx(Qx,{size:18,style:{marginTop:2,flexShrink:0,color:"#7c3aed"}}),p.jsxs("div",{children:[p.jsx("strong",{children:"Moderated Queue:"})," Submissions stay private until reviewed by Campus Trails student editors. Keep jokes focused on shared situations — never name real staff or students, and never include roll numbers or private details."]})]}),y&&p.jsx("div",{className:"success-box",children:y}),z&&p.jsx("div",{className:"error-box",children:z}),p.jsxs("form",{onSubmit:I,children:[p.jsxs("div",{className:"field",children:[p.jsx("label",{htmlFor:"sub-cat",className:"field-label",children:"Campus World / Category"}),p.jsx("select",{id:"sub-cat",className:"select",value:t,onChange:O=>i(O.target.value),children:Wx.map(O=>p.jsx("option",{value:O,children:O},O))})]}),p.jsxs("div",{className:"field",children:[p.jsx("label",{htmlFor:"sub-prompt",className:"field-label",children:"Question Prompt (10–260 chars)"}),p.jsx("textarea",{id:"sub-prompt",className:"textarea",rows:3,value:s,onChange:O=>l(O.target.value),placeholder:"e.g. You spot the last ₹15 bun cake in the store rack. What is your move?",maxLength:260,required:!0})]}),p.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(220px, 1fr))",gap:10},children:[p.jsxs("div",{className:"field",children:[p.jsx("label",{htmlFor:"sub-a",className:"field-label",children:"Option A (optional)"}),p.jsx("input",{id:"sub-a",className:"input",value:f,onChange:O=>d(O.target.value),maxLength:100})]}),p.jsxs("div",{className:"field",children:[p.jsx("label",{htmlFor:"sub-b",className:"field-label",children:"Option B (optional)"}),p.jsx("input",{id:"sub-b",className:"input",value:h,onChange:O=>m(O.target.value),maxLength:100})]}),p.jsxs("div",{className:"field",children:[p.jsx("label",{htmlFor:"sub-c",className:"field-label",children:"Option C (optional)"}),p.jsx("input",{id:"sub-c",className:"input",value:g,onChange:O=>S(O.target.value),maxLength:100})]}),p.jsxs("div",{className:"field",children:[p.jsx("label",{htmlFor:"sub-d",className:"field-label",children:"Option D (optional)"}),p.jsx("input",{id:"sub-d",className:"input",value:_,onChange:O=>v(O.target.value),maxLength:100})]})]}),p.jsxs("div",{className:"field",children:[p.jsx("label",{htmlFor:"sub-nick",className:"field-label",children:"Credit Nickname (optional, never required)"}),p.jsx("input",{id:"sub-nick",className:"input",value:E,onChange:O=>T(O.target.value),placeholder:"Anonymous Student",maxLength:20})]}),p.jsxs("button",{type:"submit",className:"btn btn-primary",disabled:L,children:[p.jsx(Sp,{size:18}),L?"Submitting...":"Send to Review Queue"]})]})]})}const qx="ct_brainrot_guest_player_v2";function qR(){const[o,t]=Me.useState(!0),[i,s]=Me.useState("hub"),[l,f]=Me.useState([]),[d,h]=Me.useState([]),[m,g]=Me.useState(""),[S,_]=Me.useState([]),[v,E]=Me.useState(()=>{try{const te=localStorage.getItem(qx);if(!te)return null;const ae=JSON.parse(te);return ae!=null&&ae.nickname&&(ae!=null&&ae.avatarId)?ae:null}catch{return null}}),[T,L]=Me.useState(!1),[M,y]=Me.useState(!1),[A,z]=Me.useState(!1),[D,I]=Me.useState(null),[O,b]=Me.useState(!1),[w,H]=Me.useState(!1),[F,X]=Me.useState(!1),[k,oe]=Me.useState(null),[V,ee]=Me.useState(null),[q,W]=Me.useState(null),[se,K]=Me.useState(null),re=Me.useCallback(async()=>{try{const te=await yp("weekly","all");_(te.entries.slice(0,3))}catch{}},[]),_e=Me.useCallback(async()=>{try{const te=await q_();f(te.packs)}catch{}},[]);Me.useEffect(()=>{async function te(){try{const[ae,$,ye]=await Promise.all([Qb(),q_(),yp("weekly","all")]);h(ae.avatars),g(ae.disclaimer),f($.packs),_(ye.entries.slice(0,3))}catch(ae){K(ae instanceof Error?ae.message:"Failed to load arcade data.")}}te()},[]);const Oe=!!(v!=null&&v.id&&v.nickname&&d.length>0&&d.some(te=>te.id===v.avatarId));function Je(te){E(te);try{localStorage.setItem(qx,JSON.stringify(te))}catch{}if(D){const ae=D;I(null),U(ae,te.id)}else O&&(b(!1),s("campusrun"),window.scrollTo({top:0,behavior:"smooth"}))}async function U(te,ae){K(null),W(te);try{yi(T,"tap");const $=await $b({playerId:ae,packId:te});oe({attemptId:$.attemptId,attemptToken:$.attemptToken,pack:$.pack}),ee(null),s("play"),window.scrollTo({top:0,behavior:"smooth"})}catch($){K($ instanceof Error?$.message:"Could not launch quiz pack.")}finally{W(null)}}function P(te){if(!Oe||!v){I(te),b(!1),z(!0),y(!0);return}U(te,v.id)}function ve(){if(!Oe||!v){b(!0),I(null),z(!0),y(!0);return}me("campusrun")}async function Re(te){ee(te),oe(null),s("result"),window.scrollTo({top:0,behavior:"smooth"}),await re()}function me(te){yi(T,"tap"),K(null),s(te),window.scrollTo({top:0,behavior:"smooth"})}const Ue=d.find(te=>te.id===(v==null?void 0:v.avatarId));return o?p.jsx(FR,{onEnter:()=>{t(!1),window.scrollTo({top:0})}}):p.jsxs("div",{className:"app-shell",children:[p.jsx("header",{className:"topbar",children:p.jsxs("div",{className:"container topbar-inner",children:[p.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[p.jsx("button",{type:"button",className:"brand-logo",onClick:()=>X(!0),"aria-label":"Arcade Icon",style:{cursor:"pointer"},children:"🕹️"}),p.jsx("button",{type:"button",className:"brand-btn",onClick:()=>me("hub"),children:p.jsxs("span",{children:[p.jsx("div",{className:"brand-title",children:"CT Brainrot Arcade"}),p.jsx("div",{className:"brand-sub",children:"Campus Trails '27"})]})})]}),p.jsxs("nav",{className:"nav-links","aria-label":"Primary Navigation",children:[p.jsxs("button",{type:"button",className:`nav-pill ${i==="hub"?"active":""}`,onClick:()=>me("hub"),children:[p.jsx(W_,{size:15})," Home"]}),p.jsxs("button",{type:"button",className:`nav-pill ${i==="arena"||i==="play"||i==="result"?"active":""}`,onClick:()=>me("arena"),children:[p.jsx(X_,{size:15})," Quizzes"]}),p.jsxs("button",{type:"button",className:`nav-pill ${i==="campusrun"?"active":""}`,onClick:ve,children:[p.jsx(Hh,{size:15})," Campus Run"]}),p.jsxs("button",{type:"button",className:`nav-pill ${i==="leaderboard"?"active":""}`,onClick:()=>me("leaderboard"),children:[p.jsx(Mo,{size:15})," Ranks"]}),p.jsxs("button",{type:"button",className:`nav-pill ${i==="submit"?"active":""}`,onClick:()=>me("submit"),children:[p.jsx(xp,{size:15})," Suggest"]})]}),p.jsxs("div",{className:"topbar-actions",children:[p.jsx("button",{type:"button",className:"icon-btn",onClick:()=>L(te=>!te),"aria-label":T?"Mute arcade sounds":"Enable arcade sounds",title:T?"Sound On":"Sound Muted",children:T?p.jsx(Vb,{size:17,color:"#0d9488"}):p.jsx(Xb,{size:17})}),p.jsxs("button",{type:"button",className:"profile-chip",onClick:()=>{z(!1),I(null),y(!0)},title:"Set name & character avatar",children:[p.jsx("span",{children:(Ue==null?void 0:Ue.emoji)||"🎭"}),p.jsx("span",{className:"profile-chip-name",children:Oe?v==null?void 0:v.nickname:"Pick Avatar"})]})]})]})}),p.jsx("main",{className:"main-content",children:p.jsxs("div",{className:"container",children:[se&&p.jsx("div",{className:"error-box",children:se}),i==="hub"&&p.jsxs(p.Fragment,{children:[p.jsxs("section",{className:"hero-card",children:[p.jsxs("div",{className:"hero-badge",children:[p.jsx(Jx,{size:13})," Campus Trails '27 Sidequest"]}),p.jsx("h1",{className:"hero-title",children:"Mepco Life, Mini-Game Style."}),p.jsx("p",{className:"hero-sub",children:"Pick your funny character, play shuffled campus quizzes, and earn speed bonus XP!"}),p.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:10},children:[p.jsxs("button",{type:"button",className:"btn btn-lime",onClick:()=>me("arena"),children:[p.jsx(So,{size:18}),"Play CATastrophe"]}),p.jsxs("button",{type:"button",className:"btn btn-secondary",onClick:()=>{z(!1),I(null),y(!0)},children:[p.jsx(Gb,{size:17}),Oe?`${(Ue==null?void 0:Ue.emoji)||""} ${v==null?void 0:v.nickname}`:"Pick Name & Avatar"]})]})]}),p.jsxs("section",{className:"tile-strip","aria-label":"Quick Modes",children:[l.map(te=>p.jsxs("button",{type:"button",className:"mode-tile",onClick:()=>P(te.id),disabled:q!==null,children:[p.jsx("span",{className:"mode-tile-icon",style:{background:`${te.accent}22`},children:te.icon}),p.jsx("span",{children:te.title})]},te.id)),p.jsxs("button",{type:"button",className:"mode-tile",onClick:ve,children:[p.jsx("span",{className:"mode-tile-icon",style:{background:"#ffedd5"},children:"🚗"}),p.jsx("span",{children:"Campus Run 3D"})]})]}),p.jsxs("section",{className:"game-grid","aria-label":"Arcade Games",children:[p.jsxs("div",{className:"card game-card game-card-cat",children:[p.jsxs("div",{children:[p.jsx("span",{className:"tag-pill tag-pill-live",style:{marginBottom:8},children:"● Live Now"}),p.jsx("h2",{style:{margin:"0 0 6px",fontSize:"1.45rem"},children:"📝 CATastrophe"}),p.jsxs("p",{style:{margin:0,color:"var(--text-muted)",fontSize:"0.94rem"},children:["3 unique quiz packs: ",p.jsx("strong",{children:"Mepco Vibe Check"}),", ",p.jsx("strong",{children:"Mepco Lore"}),", and ",p.jsx("strong",{children:"60-Second Brainrot"}),"."]})]}),p.jsx("button",{type:"button",className:"btn btn-primary",onClick:()=>me("arena"),children:"Choose Quiz Pack"})]}),p.jsxs("div",{className:"card game-card game-card-run",children:[p.jsxs("div",{children:[p.jsx("span",{className:"tag-pill tag-pill-live",style:{marginBottom:8},children:"● Live 3D Game"}),p.jsxs("h2",{style:{margin:"0 0 6px",fontSize:"1.45rem"},children:[p.jsx(Hh,{size:20,style:{verticalAlign:"text-bottom",marginRight:6}}),"Campus Run 3D"]}),p.jsx("p",{style:{margin:0,color:"var(--text-muted)",fontSize:"0.92rem"},children:"Drive across the 3D Mepco campus map! Free roam landmarks or beat the 6-checkpoint time trial."})]}),p.jsxs("button",{type:"button",className:"btn btn-orange",onClick:ve,children:[p.jsx(So,{size:17}),"Drive Campus Run 3D"]})]})]}),p.jsxs("section",{className:"card",children:[p.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,marginBottom:12},children:[p.jsxs("h2",{style:{margin:0,fontSize:"1.2rem",display:"flex",alignItems:"center",gap:8},children:[p.jsx(Mo,{size:20,color:"#d97706"}),"Weekly Top 3"]}),p.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>me("leaderboard"),children:"Full Podium"})]}),S.length===0?p.jsx("p",{style:{color:"var(--text-muted)",margin:0,fontSize:"0.92rem"},children:"No scores yet this week — play Mepco Lore or 60-Second Brainrot to take #1!"}):p.jsx("div",{className:"lb-list",children:S.map(te=>{const ae=d.find($=>$.id===te.avatarId);return p.jsxs("div",{className:`lb-row ${te.rank===1?"rank-1":""}`,children:[p.jsxs("div",{className:"lb-left",children:[p.jsxs("span",{className:"rank-badge",children:["#",te.rank]}),p.jsx("span",{style:{fontSize:"1.35rem"},children:(ae==null?void 0:ae.emoji)||"🦫"}),p.jsxs("div",{children:[p.jsx("div",{style:{fontWeight:800},children:te.nickname}),p.jsx("div",{style:{fontSize:"0.78rem",color:"var(--text-muted)"},children:te.packTitle})]})]}),p.jsxs("span",{className:"tag-pill",style:{background:"#fef3c7",borderColor:"#fcd34d",color:"#92400e"},children:[te.score," XP"]})]},te.entryId)})})]})]}),i==="arena"&&p.jsxs("section",{children:[p.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10,marginBottom:16},children:[p.jsxs("div",{children:[p.jsx("h1",{style:{margin:"0 0 4px",fontSize:"clamp(1.5rem, 4vw, 2rem)"},children:"Pick a Quiz Pack"}),p.jsx("p",{style:{margin:0,color:"var(--text-muted)",fontSize:"0.94rem"},children:"Questions shuffle every run — pick your character and jump in!"})]}),p.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>{z(!1),I(null),y(!0)},children:[(Ue==null?void 0:Ue.emoji)||"🎭"," ",Oe?v==null?void 0:v.nickname:"Pick Name & Avatar"]})]}),p.jsx("div",{className:"pack-grid",children:l.map(te=>p.jsxs("article",{className:"card pack-card",onClick:()=>{q===null&&P(te.id)},children:[p.jsxs("div",{children:[p.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:12},children:[p.jsx("div",{className:"pack-icon",style:{background:`${te.accent}20`},children:te.icon}),p.jsx("span",{className:te.scored?"tag-pill tag-pill-live":"tag-pill tag-pill-fun",children:te.scored?"Scored":"Warmup"})]}),p.jsx("h2",{style:{margin:"0 0 4px",fontSize:"1.25rem"},children:te.title}),p.jsx("div",{style:{color:"var(--teal)",fontWeight:700,fontSize:"0.84rem",marginBottom:8},children:te.subtitle}),p.jsx("p",{style:{color:"var(--text-muted)",fontSize:"0.9rem",margin:0},children:te.description})]}),p.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,marginTop:8},children:[p.jsxs("span",{className:"tag-pill",children:[te.questionCount," Qs • ",te.estimatedTime]}),p.jsxs("button",{type:"button",className:"btn btn-lime btn-sm",onClick:ae=>{ae.stopPropagation(),P(te.id)},disabled:q!==null,children:[p.jsx(So,{size:15}),q===te.id?"Loading...":"Play"]})]})]},te.id))})]}),i==="play"&&k&&p.jsx(kR,{attemptId:k.attemptId,attemptToken:k.attemptToken,pack:k.pack,soundEnabled:T,onComplete:te=>void Re(te),onExit:()=>me("arena")}),i==="result"&&V&&p.jsx(XR,{result:V,avatars:d,onReplay:te=>P(te),onGoArena:()=>me("arena"),onGoLeaderboard:()=>me("leaderboard")}),i==="campusrun"&&v&&p.jsx(zR,{player:v,avatars:d,soundEnabled:T,onExit:()=>me("hub")}),i==="leaderboard"&&p.jsx(BR,{packs:l,avatars:d,currentPlayerId:v==null?void 0:v.id}),i==="submit"&&p.jsx(WR,{defaultNickname:v==null?void 0:v.nickname})]})}),p.jsx("footer",{className:"footer",children:p.jsxs("div",{className:"container",style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12},children:[p.jsx("div",{style:{maxWidth:640},children:m||"CT Brainrot Arcade is an unofficial Campus Trails student entertainment mini-arcade. All scenarios are light-hearted & fictionalised."}),p.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>H(!0),children:[p.jsx(Eb,{size:15}),"Feedback / Add Q"]})]})}),p.jsxs("nav",{className:"mobile-nav","aria-label":"Mobile Navigation",children:[p.jsxs("button",{type:"button",className:`mobile-nav-btn ${i==="hub"?"active":""}`,onClick:()=>me("hub"),children:[p.jsx(W_,{size:18}),p.jsx("span",{children:"Home"})]}),p.jsxs("button",{type:"button",className:`mobile-nav-btn ${i==="arena"||i==="play"||i==="result"?"active":""}`,onClick:()=>me("arena"),children:[p.jsx(X_,{size:18}),p.jsx("span",{children:"Quizzes"})]}),p.jsxs("button",{type:"button",className:`mobile-nav-btn ${i==="campusrun"?"active":""}`,onClick:ve,children:[p.jsx(Hh,{size:18}),p.jsx("span",{children:"3D Run"})]}),p.jsxs("button",{type:"button",className:`mobile-nav-btn ${i==="leaderboard"?"active":""}`,onClick:()=>me("leaderboard"),children:[p.jsx(Mo,{size:18}),p.jsx("span",{children:"Ranks"})]}),p.jsxs("button",{type:"button",className:`mobile-nav-btn ${i==="submit"?"active":""}`,onClick:()=>me("submit"),children:[p.jsx(xp,{size:18}),p.jsx("span",{children:"Suggest"})]})]}),M&&p.jsx(HR,{avatars:d,player:Oe?v:null,required:A,onSave:Je,onClose:()=>{y(!1),z(!1),I(null),b(!1)}}),w&&p.jsx(IR,{defaultNickname:v==null?void 0:v.nickname,onClose:()=>H(!1)}),F&&p.jsx(hE,{packs:l,onLeaderboardReset:()=>void re(),onPacksUpdated:()=>void _e(),onClose:()=>X(!1)})]})}FM.createRoot(document.getElementById("root")).render(p.jsx(Me.StrictMode,{children:p.jsx(qR,{})}));
