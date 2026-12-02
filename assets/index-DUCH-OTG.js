(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const f of l)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const f={};return l.integrity&&(f.integrity=l.integrity),l.referrerPolicy&&(f.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?f.credentials="include":l.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(l){if(l.ep)return;l.ep=!0;const f=i(l);fetch(l.href,f)}})();var _h={exports:{}},hl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ux;function rM(){if(ux)return hl;ux=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(s,l,f){var d=null;if(f!==void 0&&(d=""+f),l.key!==void 0&&(d=""+l.key),"key"in l){f={};for(var p in l)p!=="key"&&(f[p]=l[p])}else f=l;return l=f.ref,{$$typeof:o,type:s,key:d,ref:l!==void 0?l:null,props:f}}return hl.Fragment=t,hl.jsx=i,hl.jsxs=i,hl}var fx;function sM(){return fx||(fx=1,_h.exports=rM()),_h.exports}var h=sM(),yh={exports:{}},ft={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var dx;function oM(){if(dx)return ft;dx=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),p=Symbol.for("react.forward_ref"),v=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),y=Symbol.for("react.view_transition"),b=Symbol.iterator;function T(R){return R===null||typeof R!="object"?null:(R=b&&R[b]||R["@@iterator"],typeof R=="function"?R:null)}var D={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,M={};function L(R,J,se){this.props=R,this.context=J,this.refs=M,this.updater=se||D}L.prototype.isReactComponent={},L.prototype.setState=function(R,J){if(typeof R!="object"&&typeof R!="function"&&R!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,R,J,"setState")},L.prototype.forceUpdate=function(R){this.updater.enqueueForceUpdate(this,R,"forceUpdate")};function z(){}z.prototype=L.prototype;function O(R,J,se){this.props=R,this.context=J,this.refs=M,this.updater=se||D}var F=O.prototype=new z;F.constructor=O,S(F,L.prototype),F.isPureReactComponent=!0;var P=Array.isArray;function E(){}var N={H:null,A:null,T:null,S:null},te=Object.prototype.hasOwnProperty;function j(R,J,se){var ve=se.ref;return{$$typeof:o,type:R,key:J,ref:ve!==void 0?ve:null,props:se}}function K(R,J){return j(R.type,J,R.props)}function G(R){return typeof R=="object"&&R!==null&&R.$$typeof===o}function V(R){var J={"=":"=0",":":"=2"};return"$"+R.replace(/[=:]/g,function(se){return J[se]})}var U=/\/+/g;function Z(R,J){return typeof R=="object"&&R!==null&&R.key!=null?V(""+R.key):J.toString(36)}function W(R){switch(R.status){case"fulfilled":return R.value;case"rejected":throw R.reason;default:switch(typeof R.status=="string"?R.then(E,E):(R.status="pending",R.then(function(J){R.status==="pending"&&(R.status="fulfilled",R.value=J)},function(J){R.status==="pending"&&(R.status="rejected",R.reason=J)})),R.status){case"fulfilled":return R.value;case"rejected":throw R.reason}}throw R}function H(R,J,se,ve,be){var we=typeof R;(we==="undefined"||we==="boolean")&&(R=null);var nt=!1;if(R===null)nt=!0;else switch(we){case"bigint":case"string":case"number":nt=!0;break;case"object":switch(R.$$typeof){case o:case t:nt=!0;break;case _:return nt=R._init,H(nt(R._payload),J,se,ve,be)}}if(nt)return be=be(R),nt=ve===""?"."+Z(R,0):ve,P(be)?(se="",nt!=null&&(se=nt.replace(U,"$&/")+"/"),H(be,J,se,"",function(vt){return vt})):be!=null&&(G(be)&&(be=K(be,se+(be.key==null||R&&R.key===be.key?"":(""+be.key).replace(U,"$&/")+"/")+nt)),J.push(be)),1;nt=0;var Ee=ve===""?".":ve+":";if(P(R))for(var ze=0;ze<R.length;ze++)ve=R[ze],we=Ee+Z(ve,ze),nt+=H(ve,J,se,we,be);else if(ze=T(R),typeof ze=="function")for(R=ze.call(R),ze=0;!(ve=R.next()).done;)ve=ve.value,we=Ee+Z(ve,ze++),nt+=H(ve,J,se,we,be);else if(we==="object"){if(typeof R.then=="function")return H(W(R),J,se,ve,be);throw J=String(R),Error("Objects are not valid as a React child (found: "+(J==="[object Object]"?"object with keys {"+Object.keys(R).join(", ")+"}":J)+"). If you meant to render a collection of children, use an array instead.")}return nt}function ue(R,J,se){if(R==null)return R;var ve=[],be=0;return H(R,ve,"","",function(we){return J.call(se,we,be++)}),ve}function ne(R){if(R._status===-1){var J=R._result,se=J();se.then(function(ve){(R._status===0||R._status===-1)&&(R._status=1,R._result=ve,se.status===void 0&&(se.status="fulfilled",se.value=ve))},function(ve){(R._status===0||R._status===-1)&&(R._status=2,R._result=ve,se.status===void 0&&(se.status="rejected",se.reason=ve))}),R._status===-1&&(R._status=0,R._result=se)}if(R._status===1)return R._result.default;throw R._result}var oe=typeof reportError=="function"?reportError:function(R){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var J=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof R=="object"&&R!==null&&typeof R.message=="string"?String(R.message):String(R),error:R});if(!window.dispatchEvent(J))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",R);return}console.error(R)};function ge(R){var J=N.T,se={};se.types=J!==null?J.types:null,N.T=se;try{var ve=R(),be=N.S;be!==null&&be(se,ve),typeof ve=="object"&&ve!==null&&typeof ve.then=="function"&&ve.then(E,oe)}catch(we){oe(we)}finally{J!==null&&se.types!==null&&(J.types=se.types),N.T=J}}function Ge(R){var J=N.T;if(J!==null){var se=J.types;se===null?J.types=[R]:se.indexOf(R)===-1&&se.push(R)}else ge(Ge.bind(null,R))}var qe={map:ue,forEach:function(R,J,se){ue(R,function(){J.apply(this,arguments)},se)},count:function(R){var J=0;return ue(R,function(){J++}),J},toArray:function(R){return ue(R,function(J){return J})||[]},only:function(R){if(!G(R))throw Error("React.Children.only expected to receive a single React element child.");return R}};return ft.Activity=g,ft.Children=qe,ft.Component=L,ft.Fragment=i,ft.Profiler=l,ft.PureComponent=O,ft.StrictMode=s,ft.Suspense=v,ft.ViewTransition=y,ft.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=N,ft.__COMPILER_RUNTIME={__proto__:null,c:function(R){return N.H.useMemoCache(R)}},ft.addTransitionType=Ge,ft.cache=function(R){return function(){return R.apply(null,arguments)}},ft.cacheSignal=function(){return null},ft.cloneElement=function(R,J,se){if(R==null)throw Error("The argument must be a React element, but you passed "+R+".");var ve=S({},R.props),be=R.key;if(J!=null)for(we in J.key!==void 0&&(be=""+J.key),J)!te.call(J,we)||we==="key"||we==="__self"||we==="__source"||we==="ref"&&J.ref===void 0||(ve[we]=J[we]);var we=arguments.length-2;if(we===1)ve.children=se;else if(1<we){for(var nt=Array(we),Ee=0;Ee<we;Ee++)nt[Ee]=arguments[Ee+2];ve.children=nt}return j(R.type,be,ve)},ft.createContext=function(R){return R={$$typeof:d,_currentValue:R,_currentValue2:R,_threadCount:0,Provider:null,Consumer:null},R.Provider=R,R.Consumer={$$typeof:f,_context:R},R},ft.createElement=function(R,J,se){var ve,be={},we=null;if(J!=null)for(ve in J.key!==void 0&&(we=""+J.key),J)te.call(J,ve)&&ve!=="key"&&ve!=="__self"&&ve!=="__source"&&(be[ve]=J[ve]);var nt=arguments.length-2;if(nt===1)be.children=se;else if(1<nt){for(var Ee=Array(nt),ze=0;ze<nt;ze++)Ee[ze]=arguments[ze+2];be.children=Ee}if(R&&R.defaultProps)for(ve in nt=R.defaultProps,nt)be[ve]===void 0&&(be[ve]=nt[ve]);return j(R,we,be)},ft.createRef=function(){return{current:null}},ft.forwardRef=function(R){return{$$typeof:p,render:R}},ft.isValidElement=G,ft.lazy=function(R){return{$$typeof:_,_payload:{_status:-1,_result:R},_init:ne}},ft.memo=function(R,J){return{$$typeof:m,type:R,compare:J===void 0?null:J}},ft.startTransition=ge,ft.unstable_useCacheRefresh=function(){return N.H.useCacheRefresh()},ft.use=function(R){return N.H.use(R)},ft.useActionState=function(R,J,se){return N.H.useActionState(R,J,se)},ft.useCallback=function(R,J){return N.H.useCallback(R,J)},ft.useContext=function(R){return N.H.useContext(R)},ft.useDebugValue=function(){},ft.useDeferredValue=function(R,J){return N.H.useDeferredValue(R,J)},ft.useEffect=function(R,J){return N.H.useEffect(R,J)},ft.useEffectEvent=function(R){return N.H.useEffectEvent(R)},ft.useId=function(){return N.H.useId()},ft.useImperativeHandle=function(R,J,se){return N.H.useImperativeHandle(R,J,se)},ft.useInsertionEffect=function(R,J){return N.H.useInsertionEffect(R,J)},ft.useLayoutEffect=function(R,J){return N.H.useLayoutEffect(R,J)},ft.useMemo=function(R,J){return N.H.useMemo(R,J)},ft.useOptimistic=function(R,J){return N.H.useOptimistic(R,J)},ft.useReducer=function(R,J,se){return N.H.useReducer(R,J,se)},ft.useRef=function(R){return N.H.useRef(R)},ft.useState=function(R){return N.H.useState(R)},ft.useSyncExternalStore=function(R,J,se){return N.H.useSyncExternalStore(R,J,se)},ft.useTransition=function(){return N.H.useTransition()},ft.version="19.3.1",ft}var hx;function jp(){return hx||(hx=1,yh.exports=oM()),yh.exports}var Xe=jp(),Sh={exports:{}},pl={},bh={exports:{}},Mh={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var px;function lM(){return px||(px=1,(function(o){function t(W,H){var ue=W.length;W.push(H);e:for(;0<ue;){var ne=ue-1>>>1,oe=W[ne];if(0<l(oe,H))W[ne]=H,W[ue]=oe,ue=ne;else break e}}function i(W){return W.length===0?null:W[0]}function s(W){if(W.length===0)return null;var H=W[0],ue=W.pop();if(ue!==H){W[0]=ue;e:for(var ne=0,oe=W.length,ge=oe>>>1;ne<ge;){var Ge=2*(ne+1)-1,qe=W[Ge],R=Ge+1,J=W[R];if(0>l(qe,ue))R<oe&&0>l(J,qe)?(W[ne]=J,W[R]=ue,ne=R):(W[ne]=qe,W[Ge]=ue,ne=Ge);else if(R<oe&&0>l(J,ue))W[ne]=J,W[R]=ue,ne=R;else break e}}return H}function l(W,H){var ue=W.sortIndex-H.sortIndex;return ue!==0?ue:W.id-H.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var d=Date,p=d.now();o.unstable_now=function(){return d.now()-p}}var v=[],m=[],_=1,g=null,y=3,b=!1,T=!1,D=!1,S=!1,M=typeof setTimeout=="function"?setTimeout:null,L=typeof clearTimeout=="function"?clearTimeout:null,z=typeof setImmediate<"u"?setImmediate:null;function O(W){for(var H=i(m);H!==null;){if(H.callback===null)s(m);else if(H.startTime<=W)s(m),H.sortIndex=H.expirationTime,t(v,H);else break;H=i(m)}}function F(W){if(D=!1,O(W),!T)if(i(v)!==null)T=!0,P||(P=!0,G());else{var H=i(m);H!==null&&Z(F,H.startTime-W)}}var P=!1,E=-1,N=5,te=-1;function j(){return S?!0:!(o.unstable_now()-te<N)}function K(){if(S=!1,P){var W=o.unstable_now();te=W;var H=!0;try{e:{T=!1,D&&(D=!1,L(E),E=-1),b=!0;var ue=y;try{t:{for(O(W),g=i(v);g!==null&&!(g.expirationTime>W&&j());){var ne=g.callback;if(typeof ne=="function"){g.callback=null,y=g.priorityLevel;var oe=ne(g.expirationTime<=W);if(W=o.unstable_now(),typeof oe=="function"){g.callback=oe,O(W),H=!0;break t}g===i(v)&&s(v),O(W)}else s(v);g=i(v)}if(g!==null)H=!0;else{var ge=i(m);ge!==null&&Z(F,ge.startTime-W),H=!1}}break e}finally{g=null,y=ue,b=!1}H=void 0}}finally{H?G():P=!1}}}var G;if(typeof z=="function")G=function(){z(K)};else if(typeof MessageChannel<"u"){var V=new MessageChannel,U=V.port2;V.port1.onmessage=K,G=function(){U.postMessage(null)}}else G=function(){M(K,0)};function Z(W,H){E=M(function(){W(o.unstable_now())},H)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(W){W.callback=null},o.unstable_forceFrameRate=function(W){0>W||125<W?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):N=0<W?Math.floor(1e3/W):5},o.unstable_getCurrentPriorityLevel=function(){return y},o.unstable_next=function(W){switch(y){case 1:case 2:case 3:var H=3;break;default:H=y}var ue=y;y=H;try{return W()}finally{y=ue}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(W,H){switch(W){case 1:case 2:case 3:case 4:case 5:break;default:W=3}var ue=y;y=W;try{return H()}finally{y=ue}},o.unstable_scheduleCallback=function(W,H,ue){var ne=o.unstable_now();switch(typeof ue=="object"&&ue!==null?(ue=ue.delay,ue=typeof ue=="number"&&0<ue?ne+ue:ne):ue=ne,W){case 1:var oe=-1;break;case 2:oe=250;break;case 5:oe=1073741823;break;case 4:oe=1e4;break;default:oe=5e3}return oe=ue+oe,W={id:_++,callback:H,priorityLevel:W,startTime:ue,expirationTime:oe,sortIndex:-1},ue>ne?(W.sortIndex=ue,t(m,W),i(v)===null&&W===i(m)&&(D?(L(E),E=-1):D=!0,Z(F,ue-ne))):(W.sortIndex=oe,t(v,W),T||b||(T=!0,P||(P=!0,G()))),W},o.unstable_shouldYield=j,o.unstable_wrapCallback=function(W){var H=y;return function(){var ue=y;y=H;try{return W.apply(this,arguments)}finally{y=ue}}}})(Mh)),Mh}var mx;function cM(){return mx||(mx=1,bh.exports=lM()),bh.exports}var Eh={exports:{}},Hn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var gx;function uM(){if(gx)return Hn;gx=1;var o=jp();function t(_){var g="https://react.dev/errors/"+_;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var y=2;y<arguments.length;y++)g+="&args[]="+encodeURIComponent(arguments[y])}return"Minified React error #"+_+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function p(_,g,y){var b=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:b==null?null:b===d?d:""+b,children:_,containerInfo:g,implementation:y}}var v=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(_,g){if(_==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return Hn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Hn.browser=function(_){return{$$typeof:f,_reason:_}},Hn.createPortal=function(_,g){var y=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(t(299));return p(_,g,null,y)},Hn.flushSync=function(_){var g=v.T,y=s.p;try{if(v.T=null,s.p=2,_)return _()}finally{v.T=g,s.p=y,s.d.f()}},Hn.preconnect=function(_,g){typeof _=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,s.d.C(_,g))},Hn.prefetchDNS=function(_){typeof _=="string"&&s.d.D(_)},Hn.preinit=function(_,g){if(typeof _=="string"&&g&&typeof g.as=="string"){var y=g.as,b=m(y,g.crossOrigin),T=typeof g.integrity=="string"?g.integrity:void 0,D=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;y==="style"?s.d.S(_,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:b,integrity:T,fetchPriority:D}):y==="script"&&s.d.X(_,{crossOrigin:b,integrity:T,fetchPriority:D,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},Hn.preinitModule=function(_,g){if(typeof _=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var y=m(g.as,g.crossOrigin);s.d.M(_,{crossOrigin:y,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&s.d.M(_)},Hn.preload=function(_,g){if(typeof _=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var y=g.as,b=m(y,g.crossOrigin);s.d.L(_,y,{crossOrigin:b,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},Hn.preloadModule=function(_,g){if(typeof _=="string")if(g){var y=m(g.as,g.crossOrigin);s.d.m(_,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:y,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else s.d.m(_)},Hn.requestFormReset=function(_){s.d.r(_)},Hn.unstable_batchedUpdates=function(_,g){return _(g)},Hn.useFormState=function(_,g,y){return v.H.useFormState(_,g,y)},Hn.useFormStatus=function(){return v.H.useHostTransitionStatus()},Hn.version="19.3.1",Hn}var vx;function fM(){if(vx)return Eh.exports;vx=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),Eh.exports=uM(),Eh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xx;function dM(){if(xx)return pl;xx=1;var o=cM(),t=jp(),i=fM();function s(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function f(e){for(var n=e,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(e=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function d(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function p(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function v(e){if(f(e)!==e)throw Error(s(188))}function m(e){var n=e.alternate;if(!n){if(n=f(e),n===null)throw Error(s(188));return n!==e?null:e}for(var a=e,r=n;;){var c=a.return;if(c===null)break;var u=c.alternate;if(u===null){if(r=c.return,r!==null){a=r;continue}break}if(c.child===u.child){for(u=c.child;u;){if(u===a)return v(c),e;if(u===r)return v(c),n;u=u.sibling}throw Error(s(188))}if(a.return!==r.return)a=c,r=u;else{for(var x=!1,w=c.child;w;){if(w===a){x=!0,a=c,r=u;break}if(w===r){x=!0,r=c,a=u;break}w=w.sibling}if(!x){for(w=u.child;w;){if(w===a){x=!0,a=u,r=c;break}if(w===r){x=!0,r=u,a=c;break}w=w.sibling}if(!x)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?e:n}function _(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=_(e),n!==null)return n;e=e.sibling}return null}function g(e,n,a,r,c,u){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,r,c,u)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&g(e.child,n,a,r,c,u))return!0;e=e.sibling}return!1}function y(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function b(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function T(e){var n=[null,null],a=y(e);return a===null||D(n,e,a.child,{foundSelf:!1}),n}function D(e,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&D(e,n,a.child,r))return!0;a=a.sibling}return!1}function S(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(s(559))}}var M=null,L=null;function z(e,n,a){return e===a?!0:e===n?(M=e,!0):!1}function O(e,n,a){return e===a?(L=e,!1):e===n?(L!==null&&(M=e),!0):!1}function F(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function P(e,n,a){for(var r=0,c=e;c;c=a(c))r++;c=0;for(var u=n;u;u=a(u))c++;for(;0<r-c;)e=a(e),r--;for(;0<c-r;)n=a(n),c--;for(;r--;){if(e===n||n!==null&&e===n.alternate)return e;e=a(e),n=a(n)}return null}var E=Object.assign,N=Symbol.for("react.element"),te=Symbol.for("react.transitional.element"),j=Symbol.for("react.portal"),K=Symbol.for("react.fragment"),G=Symbol.for("react.strict_mode"),V=Symbol.for("react.profiler"),U=Symbol.for("react.consumer"),Z=Symbol.for("react.context"),W=Symbol.for("react.forward_ref"),H=Symbol.for("react.suspense"),ue=Symbol.for("react.suspense_list"),ne=Symbol.for("react.memo"),oe=Symbol.for("react.lazy"),ge=Symbol.for("react.activity"),Ge=Symbol.for("react.legacy_hidden"),qe=Symbol.for("react.memo_cache_sentinel"),R=Symbol.for("react.view_transition"),J=Symbol.for("react.recoverable"),se=Symbol.iterator;function ve(e){return e===null||typeof e!="object"?null:(e=se&&e[se]||e["@@iterator"],typeof e=="function"?e:null)}var be=Symbol.for("react.client.reference");function we(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===be?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case K:return"Fragment";case V:return"Profiler";case G:return"StrictMode";case H:return"Suspense";case ue:return"SuspenseList";case ge:return"Activity";case R:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case j:return"Portal";case Z:return e.displayName||"Context";case U:return(e._context.displayName||"Context")+".Consumer";case W:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ne:return n=e.displayName||null,n!==null?n:we(e.type)||"Memo";case oe:n=e._payload,e=e._init;try{return we(e(n))}catch{}}return null}var nt=Array.isArray,Ee=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ze=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,vt={pending:!1,data:null,method:null,action:null},ut=[],an=-1;function kt(e){return{current:e}}function Bt(e){0>an||(e.current=ut[an],ut[an]=null,an--)}function rt(e,n){an++,ut[an]=e.current,e.current=n}var At=kt(null),Gt=kt(null),ln=kt(null),Dt=kt(null);function yt(e,n){switch(rt(ln,n),rt(Gt,e),rt(At,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?_v(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=_v(n),e=yv(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Bt(At),rt(At,e)}function Y(){Bt(At),Bt(Gt),Bt(ln)}function en(e){var n=e.memoizedState;n!==null&&(qs._currentValue=n.memoizedState,rt(Dt,e)),n=At.current;var a=yv(n,e.type);n!==a&&(rt(Gt,e),rt(At,a))}function Tt(e){Gt.current===e&&(Bt(At),Bt(Gt)),Dt.current===e&&(Bt(Dt),qs._currentValue=vt)}var wt,Re;function Ct(e){if(wt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);wt=n&&n[1]||"",Re=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+wt+e+Re}var et=!1;function st(e,n){if(!e||et)return"";et=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var Se=function(){throw Error()};if(Object.defineProperty(Se.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Se,[])}catch(He){var Q=He}Reflect.construct(e,[],Se)}else{try{Se.call()}catch(He){Q=He}Se=!1;try{var ce=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),Se=!0,new e}finally{Se&&(ce!==void 0?Object.defineProperty(e.prototype,"props",ce):delete e.prototype.props)}}}else{try{throw Error()}catch(He){Q=He}(Se=e())&&typeof Se.catch=="function"&&Se.catch(function(){})}}catch(He){if(He&&Q&&typeof He.stack=="string")return[He.stack,Q.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=r.DetermineComponentFrameRoot(),x=u[0],w=u[1];if(x&&w){var B=x.split(`
`),ee=w.split(`
`);for(c=r=0;r<B.length&&!B[r].includes("DetermineComponentFrameRoot");)r++;for(;c<ee.length&&!ee[c].includes("DetermineComponentFrameRoot");)c++;if(r===B.length||c===ee.length)for(r=B.length-1,c=ee.length-1;1<=r&&0<=c&&B[r]!==ee[c];)c--;for(;1<=r&&0<=c;r--,c--)if(B[r]!==ee[c]){if(r!==1||c!==1)do if(r--,c--,0>c||B[r]!==ee[c]){var fe=`
`+B[r].replace(" at new "," at ");return e.displayName&&fe.includes("<anonymous>")&&(fe=fe.replace("<anonymous>",e.displayName)),fe}while(1<=r&&0<=c);break}}}finally{et=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?Ct(a):""}function I(e,n){switch(e.tag){case 26:case 27:case 5:return Ct(e.type);case 16:return Ct("Lazy");case 13:return e.child!==n&&n!==null?Ct("Suspense Fallback"):Ct("Suspense");case 19:return Ct("SuspenseList");case 0:case 15:return st(e.type,!1);case 11:return st(e.type.render,!1);case 1:return st(e.type,!0);case 31:return Ct("Activity");case 30:return Ct("ViewTransition");default:return""}}function A(e){try{var n="",a=null;do n+=I(e,a),a=e,e=e.return;while(e);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var ae=Object.prototype.hasOwnProperty,Ae=o.unstable_scheduleCallback,Me=o.unstable_cancelCallback,Le=o.unstable_shouldYield,Ie=o.unstable_requestPaint,pe=o.unstable_now,_e=o.unstable_getCurrentPriorityLevel,Ue=o.unstable_ImmediatePriority,k=o.unstable_UserBlockingPriority,xe=o.unstable_NormalPriority,me=o.unstable_LowPriority,Oe=o.unstable_IdlePriority,Ce=o.log,Pe=o.unstable_setDisableYieldValue,$e=null,at=null;function Te(e){if(typeof Ce=="function"&&Pe(e),at&&typeof at.setStrictMode=="function")try{at.setStrictMode($e,e)}catch{}}var Ye=Math.clz32?Math.clz32:Vt,pt=Math.log,Ve=Math.LN2;function Vt(e){return e>>>=0,e===0?32:31-(pt(e)/Ve|0)|0}var un=256,oi=262144,Cr=4194304;function Ui(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function rs(e,n,a){var r=e.pendingLanes;if(r===0)return 0;var c=0,u=e.suspendedLanes,x=e.pingedLanes;e=e.warmLanes;var w=r&134217727;return w!==0?(r=w&~u,r!==0?c=Ui(r):(x&=w,x!==0?c=Ui(x):a||(a=w&~e,a!==0&&(c=Ui(a))))):(w=r&~u,w!==0?c=Ui(w):x!==0?c=Ui(x):a||(a=r&~e,a!==0&&(c=Ui(a)))),c===0?0:n!==0&&n!==c&&(n&u)===0&&(u=c&-c,a=n&-n,u>=a||u===32&&(a&4194048)!==0)?n:c}function Ha(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function yo(e,n){(n&8)!==0&&(n|=n&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=n;0<a;){var r=31-Ye(a),c=1<<r;n|=e[r],a&=~c}return n}function ha(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ss(){var e=Cr;return Cr<<=1,(Cr&62914560)===0&&(Cr=4194304),e}function os(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function Ga(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function ls(e,n,a,r,c,u){var x=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var w=e.entanglements,B=e.expirationTimes,ee=e.hiddenUpdates;for(a=x&~a;0<a;){var fe=31-Ye(a),Se=1<<fe;w[fe]=0,B[fe]=-1;var Q=ee[fe];if(Q!==null)for(ee[fe]=null,fe=0;fe<Q.length;fe++){var ce=Q[fe];ce!==null&&(ce.lane&=-536870913)}a&=~Se}r!==0&&So(e,r,0),u!==0&&c===0&&e.tag!==0&&(e.suspendedLanes|=u&~(x&~n))}function So(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var r=31-Ye(n);e.entangledLanes|=n,e.entanglements[r]=e.entanglements[r]|1073741824|a&261930}function bo(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var r=31-Ye(a),c=1<<r;c&n|e[r]&n&&(e[r]|=n),a&=~c}}function Va(e,n){var a=n&-n;return a=(a&42)!==0?1:Mo(a),(a&(e.suspendedLanes|n))!==0?0:a}function Mo(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function cs(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Eo(){var e=ze.p;return e!==0?e:(e=window.event,e===void 0?32:ix(e.type))}function Ol(e,n){var a=ze.p;try{return ze.p=e,n()}finally{ze.p=a}}var Oi=Math.random().toString(36).slice(2),Tn="__reactFiber$"+Oi,Pn="__reactProps$"+Oi,C="__reactContainer$"+Oi,X="__reactEvents$"+Oi,de="__reactListeners$"+Oi,re="__reactHandles$"+Oi,le="__reactResources$"+Oi,Ne="__reactMarker$"+Oi,We="__reactLoad$"+Oi;function De(e){delete e[Tn],delete e[Pn],delete e[de],delete e[re]}function ke(e){var n;if(n=e[Tn])return n;for(var a=e.parentNode;a;){if(n=a[C]||a[Tn]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=Bv(e);e!==null;){if(a=e[Tn])return a;e=Bv(e)}return n}e=a,a=e.parentNode}return null}function Ze(e){if(e=e[Tn]||e[C]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function ot(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(s(33))}function mt(e){var n=e[le];return n||(n=e[le]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Fe(e){e[Ne]=!0}function bt(e){e[We]=void 0}var fn=new Set,Kt={};function Ot(e,n){dn(e,n),dn(e+"Capture",n)}function dn(e,n){for(Kt[e]=n,e=0;e<n.length;e++)fn.add(n[e])}var Qe=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Nn={},Ft={};function pa(e){return ae.call(Ft,e)?!0:ae.call(Nn,e)?!1:Qe.test(e)?Ft[e]=!0:(Nn[e]=!0,!1)}var ct=!1;function Rr(){var e=ct;return ct=!1,e}function li(e,n,a){if(pa(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,a)}}function xi(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,a)}}function gt(e,n,a,r){if(r===null)e.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,r)}}function jt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Jn(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function on(e,n,a){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var c=r.get,u=r.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return c.call(this)},set:function(x){a=""+x,u.call(this,x)}}),Object.defineProperty(e,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(x){a=""+x},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function pn(e){if(!e._valueTracker){var n=Jn(e)?"checked":"value";e._valueTracker=on(e,n,""+e[n])}}function _i(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return e&&(r=Jn(e)?e.checked?"true":"false":e.value),e=r,e!==a?(n.setValue(e),!0):!1}var Pl=/[\n"\\]/g;function yi(e){return e.replace(Pl,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Ku(e,n,a,r,c,u,x,w){e.name="",x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?e.type=x:e.removeAttribute("type"),n!=null?x==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+jt(n)):e.value!==""+jt(n)&&(e.value=""+jt(n)):x!=="submit"&&x!=="reset"||e.removeAttribute("value"),n!=null?x==="number"&&e.value==n?Zu(e,jt(e.value)):Zu(e,jt(n)):a!=null?Zu(e,jt(a)):r!=null&&e.removeAttribute("value"),c==null&&u!=null&&(e.defaultChecked=!!u),c!=null&&(e.checked=c&&typeof c!="function"&&typeof c!="symbol"),w!=null&&typeof w!="function"&&typeof w!="symbol"&&typeof w!="boolean"?e.name=""+jt(w):e.removeAttribute("name")}function lm(e,n,a,r,c,u,x,w){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(e.type=u),n!=null||a!=null){if(!(u!=="submit"&&u!=="reset"||n!=null)){pn(e);return}a=a!=null?""+jt(a):"",n=n!=null?""+jt(n):a,w||n===e.value||(e.value=n),e.defaultValue=n}r=r??c,r=typeof r!="function"&&typeof r!="symbol"&&!!r,e.checked=w?e.checked:!!r,e.defaultChecked=!!r,x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"&&(e.name=x),pn(e)}function Zu(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function us(e,n,a,r){if(e=e.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<e.length;a++)c=n.hasOwnProperty("$"+e[a].value),e[a].selected!==c&&(e[a].selected=c),c&&r&&(e[a].defaultSelected=!0)}else{for(a=""+jt(a),n=null,c=0;c<e.length;c++){if(e[c].value===a){e[c].selected=!0,r&&(e[c].defaultSelected=!0);return}n!==null||e[c].disabled||(n=e[c])}n!==null&&(n.selected=!0)}}function cm(e,n,a){if(n!=null&&(n=""+jt(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+jt(a):""}function um(e,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(nt(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=jt(n),e.defaultValue=a,r=e.textContent,r===a&&r!==""&&r!==null&&(e.value=r),pn(e)}function fs(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var wy=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function fm(e,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":r?e.setProperty(n,a):typeof a!="number"||a===0||wy.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function dm(e,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(e=e.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?e.setProperty(r,""):r==="float"?e.cssFloat="":e[r]="",ct=!0);for(var c in n)r=n[c],n.hasOwnProperty(c)&&a[c]!==r&&(fm(e,c,r),ct=!0)}else for(var u in n)n.hasOwnProperty(u)&&fm(e,u,n[u])}function Qu(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Cy=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Ry=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Il(e){return Ry.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function qi(){}var Ju=null;function $u(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ds=null,hs=null;function hm(e){var n=Ze(e);if(n&&(e=n.stateNode)){var a=e[Pn]||null;e:switch(e=n.stateNode,n.type){case"input":if(Ku(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+yi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==e&&r.form===e.form){var c=r[Pn]||null;if(!c)throw Error(s(90));Ku(r,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===e.form&&_i(r)}break e;case"textarea":cm(e,a.value,a.defaultValue);break e;case"select":n=a.value,n!=null&&us(e,!!a.multiple,n,!1)}}}var ef=!1;function pm(e,n,a){if(ef)return e(n,a);ef=!0;try{var r=e(n);return r}finally{if(ef=!1,(ds!==null||hs!==null)&&(Ic(),ds&&(n=ds,e=hs,hs=ds=null,hm(n),e)))for(n=0;n<e.length;n++)hm(e[n])}}function To(e,n){var a=e.stateNode;if(a===null)return null;var r=a[Pn]||null;if(r===null)return null;a=r[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var ma=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),tf=!1;if(ma)try{var Ao={};Object.defineProperty(Ao,"passive",{get:function(){tf=!0}}),window.addEventListener("test",Ao,Ao),window.removeEventListener("test",Ao,Ao)}catch{tf=!1}var ja=null,nf=null,Bl=null;function mm(){if(Bl)return Bl;var e,n=nf,a=n.length,r,c="value"in ja?ja.value:ja.textContent,u=c.length;for(e=0;e<a&&n[e]===c[e];e++);var x=a-e;for(r=1;r<=x&&n[a-r]===c[u-r];r++);return Bl=c.slice(e,1<r?1-r:void 0)}function Fl(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function zl(){return!0}function gm(){return!1}function qn(e){function n(a,r,c,u,x){this._reactName=a,this._targetInst=c,this.type=r,this.nativeEvent=u,this.target=x,this.currentTarget=null;for(var w in e)e.hasOwnProperty(w)&&(a=e[w],this[w]=a?a(u):u[w]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?zl:gm,this.isPropagationStopped=gm,this}return E(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=zl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=zl)},persist:function(){},isPersistent:zl}),n}var Xa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},kl=qn(Xa),wo=E({},Xa,{view:0,detail:0}),Ny=qn(wo),af,rf,Co,Hl=E({},wo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:of,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Co&&(Co&&e.type==="mousemove"?(af=e.screenX-Co.screenX,rf=e.screenY-Co.screenY):rf=af=0,Co=e),af)},movementY:function(e){return"movementY"in e?e.movementY:rf}}),vm=qn(Hl),Dy=E({},Hl,{dataTransfer:0}),Ly=qn(Dy),Uy=E({},wo,{relatedTarget:0}),sf=qn(Uy),Oy=E({},Xa,{animationName:0,elapsedTime:0,pseudoElement:0}),Py=qn(Oy),Iy=E({},Xa,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),By=qn(Iy),Fy=E({},Xa,{data:0}),xm=qn(Fy),zy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ky={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Hy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Gy(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=Hy[e])?!!n[e]:!1}function of(){return Gy}var Vy=E({},wo,{key:function(e){if(e.key){var n=zy[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Fl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?ky[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:of,charCode:function(e){return e.type==="keypress"?Fl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Fl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),jy=qn(Vy),Xy=E({},Hl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),_m=qn(Xy),qy=E({},Xa,{submitter:0}),Wy=qn(qy),Yy=E({},wo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:of}),Ky=qn(Yy),Zy=E({},Xa,{propertyName:0,elapsedTime:0,pseudoElement:0}),Qy=qn(Zy),Jy=E({},Hl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),$y=qn(Jy),eS=E({},Xa,{newState:0,oldState:0,source:0}),tS=qn(eS),nS=[9,13,27,32],lf=ma&&"CompositionEvent"in window,Ro=null;ma&&"documentMode"in document&&(Ro=document.documentMode);var iS=ma&&"TextEvent"in window&&!Ro,ym=ma&&(!lf||Ro&&8<Ro&&11>=Ro),Sm=" ",bm=!1;function Mm(e,n){switch(e){case"keyup":return nS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Em(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ps=!1;function aS(e,n){switch(e){case"compositionend":return Em(n);case"keypress":return n.which!==32?null:(bm=!0,Sm);case"textInput":return e=n.data,e===Sm&&bm?null:e;default:return null}}function rS(e,n){if(ps)return e==="compositionend"||!lf&&Mm(e,n)?(e=mm(),Bl=nf=ja=null,ps=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return ym&&n.locale!=="ko"?null:n.data;default:return null}}var sS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Tm(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!sS[e.type]:n==="textarea"}function Am(e,n,a,r){ds?hs?hs.push(r):hs=[r]:ds=r,n=Gc(n,"onChange"),0<n.length&&(a=new kl("onChange","change",null,a,r),e.push({event:a,listeners:n}))}var No=null,Do=null;function oS(e){hv(e,0)}function Gl(e){var n=ot(e);if(_i(n))return e}function wm(e,n){if(e==="change")return n}var Cm=!1;if(ma){var cf;if(ma){var uf="oninput"in document;if(!uf){var Rm=document.createElement("div");Rm.setAttribute("oninput","return;"),uf=typeof Rm.oninput=="function"}cf=uf}else cf=!1;Cm=cf&&(!document.documentMode||9<document.documentMode)}function Nm(){No&&(No.detachEvent("onpropertychange",Dm),Do=No=null)}function Dm(e){if(e.propertyName==="value"&&Gl(Do)){var n=[];Am(n,Do,e,$u(e)),pm(oS,n)}}function lS(e,n,a){e==="focusin"?(Nm(),No=n,Do=a,No.attachEvent("onpropertychange",Dm)):e==="focusout"&&Nm()}function cS(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Gl(Do)}function uS(e,n){if(e==="click")return Gl(n)}function fS(e,n){if(e==="input"||e==="change")return Gl(n)}function dS(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var ci=typeof Object.is=="function"?Object.is:dS;function Lo(e,n){if(ci(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var c=a[r];if(!ae.call(n,c)||!ci(e[c],n[c]))return!1}return!0}function ff(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Lm(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Um(e,n){var a=Lm(e);e=0;for(var r;a;){if(a.nodeType===3){if(r=e+a.textContent.length,e<=n&&r>=n)return{node:a,offset:n-e};e=r}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Lm(a)}}function Om(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Om(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Pm(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=ff(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=ff(e.document)}return n}function df(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var hS=ma&&"documentMode"in document&&11>=document.documentMode,ms=null,hf=null,Uo=null,pf=!1;function Im(e,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;pf||ms==null||ms!==ff(r)||(r=ms,"selectionStart"in r&&df(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Uo&&Lo(Uo,r)||(Uo=r,r=Gc(hf,"onSelect"),0<r.length&&(n=new kl("onSelect","select",null,n,a),e.push({event:n,listeners:r}),n.target=ms)))}function Nr(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var gs={animationend:Nr("Animation","AnimationEnd"),animationiteration:Nr("Animation","AnimationIteration"),animationstart:Nr("Animation","AnimationStart"),transitionrun:Nr("Transition","TransitionRun"),transitionstart:Nr("Transition","TransitionStart"),transitioncancel:Nr("Transition","TransitionCancel"),transitionend:Nr("Transition","TransitionEnd")},mf={},Bm={};ma&&(Bm=document.createElement("div").style,"AnimationEvent"in window||(delete gs.animationend.animation,delete gs.animationiteration.animation,delete gs.animationstart.animation),"TransitionEvent"in window||delete gs.transitionend.transition);function Dr(e){if(mf[e])return mf[e];if(!gs[e])return e;var n=gs[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in Bm)return mf[e]=n[a];return e}var Fm=Dr("animationend"),zm=Dr("animationiteration"),km=Dr("animationstart"),pS=Dr("transitionrun"),mS=Dr("transitionstart"),gS=Dr("transitioncancel"),Hm=Dr("transitionend"),Gm=new Map,gf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");gf.push("scrollEnd");function Pi(e,n){Gm.set(e,n),Ot(n,[e])}var vS=0;function ga(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=zi.identifierPrefix;var a=vS++;return e="_"+e+"t_"+a.toString(32)+"_",n.autoName=e}function Vm(e){if(e==null||typeof e=="string")return e;var n=null,a=Is;if(a!==null)for(var r=0;r<a.length;r++){var c=e[a[r]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??e.default}function va(e,n){return e=Vm(e),n=Vm(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var Vl=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Si=[],vs=0,vf=0;function jl(){for(var e=vs,n=vf=vs=0;n<e;){var a=Si[n];Si[n++]=null;var r=Si[n];Si[n++]=null;var c=Si[n];Si[n++]=null;var u=Si[n];if(Si[n++]=null,r!==null&&c!==null){var x=r.pending;x===null?c.next=c:(c.next=x.next,x.next=c),r.pending=c}u!==0&&jm(a,c,u)}}function Xl(e,n,a,r){Si[vs++]=e,Si[vs++]=n,Si[vs++]=a,Si[vs++]=r,vf|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function xf(e,n,a,r){return Xl(e,n,a,r),ql(e)}function Lr(e,n){return Xl(e,null,null,n),ql(e)}function jm(e,n,a){e.lanes|=a;var r=e.alternate;r!==null&&(r.lanes|=a);for(var c=!1,u=e.return;u!==null;)u.childLanes|=a,r=u.alternate,r!==null&&(r.childLanes|=a),u.tag===22&&(e=u.stateNode,e===null||e._visibility&1||(c=!0)),e=u,u=u.return;return e.tag===3?(u=e.stateNode,c&&n!==null&&(c=31-Ye(a),e=u.hiddenUpdates,r=e[c],r===null?e[c]=[n]:r.push(n),n.lane=a|536870912),u):null}function ql(e){if(50<tl)throw tl=0,Pc=null,Error(s(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var xs={};function xS(e,n,a,r){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function $n(e,n,a,r){return new xS(e,n,a,r)}function _f(e){return e=e.prototype,!(!e||!e.isReactComponent)}function xa(e,n){var a=e.alternate;return a===null?(a=$n(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function Xm(e,n){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function Wl(e,n,a,r,c,u){var x=0;if(r=e,typeof r=="function")_f(r)&&(x=1);else if(typeof r=="string")x=qb(e,a,At.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(r){case ge:return e=$n(31,a,n,c),e.elementType=ge,e.lanes=u,e;case K:return Ur(a.children,c,u,n);case G:x=8,c|=24;break;case V:return e=$n(12,a,n,c|2),e.elementType=V,e.lanes=u,e;case H:return e=$n(13,a,n,c),e.elementType=H,e.lanes=u,e;case ue:return e=$n(19,a,n,c),e.elementType=ue,e.lanes=u,e;case Ge:case R:return e=c|32,e=$n(30,a,n,e),e.elementType=R,e.lanes=u,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case Z:x=10;break e;case U:x=9;break e;case W:x=11;break e;case ne:x=14;break e;case oe:x=16,r=null;break e}x=29,a=Error(s(130,e===null?"null":typeof e,"")),r=null}return n=$n(x,a,n,c),n.elementType=e,n.type=r,n.lanes=u,n}function Ur(e,n,a,r){return e=$n(7,e,r,n),e.lanes=a,e}function yf(e,n,a){return e=$n(6,e,null,n),e.lanes=a,e}function qm(e){var n=$n(18,null,null,0);return n.stateNode=e,n}function Sf(e,n,a){return n=$n(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var Wm=new WeakMap;function bi(e,n){if(typeof e=="object"&&e!==null){var a=Wm.get(e);return a!==void 0?a:(n={value:e,source:n,stack:A(n)},Wm.set(e,n),n)}return{value:e,source:n,stack:A(n)}}var _s=[],ys=0,Yl=null,Oo=0,Mi=[],Ei=0,qa=null,Wi=1,Yi="";function _a(e,n){_s[ys++]=Oo,_s[ys++]=Yl,Yl=e,Oo=n}function Ym(e,n,a){Mi[Ei++]=Wi,Mi[Ei++]=Yi,Mi[Ei++]=qa,qa=e;var r=Wi;e=Yi;var c=32-Ye(r)-1;r&=~(1<<c),a+=1;var u=32-Ye(n)+c;if(30<u){var x=c-c%5;u=(r&(1<<x)-1).toString(32),r>>=x,c-=x,Wi=1<<32-Ye(n)+c|a<<c|r,Yi=u+e}else Wi=1<<u|a<<c|r,Yi=e}function Kl(e){e.return!==null&&(_a(e,1),Ym(e,1,0))}function bf(e){for(;e===Yl;)Yl=_s[--ys],_s[ys]=null,Oo=_s[--ys],_s[ys]=null;for(;e===qa;)qa=Mi[--Ei],Mi[Ei]=null,Yi=Mi[--Ei],Mi[Ei]=null,Wi=Mi[--Ei],Mi[Ei]=null}function Km(e,n){Mi[Ei++]=Wi,Mi[Ei++]=Yi,Mi[Ei++]=qa,Wi=n.id,Yi=n.overflow,qa=e}var Dn=null,rn=null,Mt=!1,Wa=null,Ti=!1,Mf=Error(s(519));function Ya(e){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Po(bi(n,e)),Mf}function Zm(e){var n=e.stateNode,a=e.type,r=e.memoizedProps;switch(n[Tn]=e,n[Pn]=r,a){case"dialog":Nt("cancel",n),Nt("close",n);break;case"iframe":case"object":case"embed":Nt("load",n);break;case"video":case"audio":for(a=0;a<il.length;a++)Nt(il[a],n);break;case"source":Nt("error",n);break;case"img":case"image":case"link":Nt("error",n),Nt("load",n);break;case"details":Nt("toggle",n);break;case"input":Nt("invalid",n),lm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Nt("invalid",n);break;case"textarea":Nt("invalid",n),um(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||vv(n.textContent,a)?(r.popover!=null&&(Nt("beforetoggle",n),Nt("toggle",n)),r.onScroll!=null&&Nt("scroll",n),r.onScrollEnd!=null&&Nt("scrollend",n),r.onClick!=null&&(n.onclick=qi),n=!0):n=!1,n||Ya(e,!0)}function Zl(e){for(Dn=e.return;Dn;)switch(Dn.tag){case 5:case 31:case 13:Ti=!1;return;case 27:case 3:Ti=!0;return;default:Dn=Dn.return}}function Ss(e){if(e!==Dn)return!1;if(!Mt)return Zl(e),Mt=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||$d(e.type,e.memoizedProps)),a=!a),a&&rn&&Ya(e),Zl(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));rn=Iv(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));rn=Iv(e)}else n===27?(n=rn,ur(e.type)?(e=lh,lh=null,rn=e):rn=n):rn=Dn?wi(e.stateNode.nextSibling):null;return!0}function Or(){rn=Dn=null,Mt=!1}function Ef(){var e=Wa;return e!==null&&(ni===null?ni=e:ni.push.apply(ni,e),Wa=null),e}function Po(e){Wa===null?Wa=[e]:Wa.push(e)}var Tf=kt(null),Pr=null,ya=null;function Ka(e,n,a){rt(Tf,n._currentValue),n._currentValue=a}function Sa(e){e._currentValue=Tf.current,Bt(Tf)}function Ql(e,n,a){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===a)break;e=e.return}}function Af(e,n,a,r){var c=e.child;for(c!==null&&(c.return=e);c!==null;){var u=c.dependencies;if(u!==null){var x=c.child;u=u.firstContext;e:for(;u!==null;){var w=u;u=c;for(var B=0;B<n.length;B++)if(w.context===n[B]){u.lanes|=a,w=u.alternate,w!==null&&(w.lanes|=a),Ql(u.return,a,e),r||(x=null);break e}u=w.next}}else if(c.tag===18){if(x=c.return,x===null)throw Error(s(341));x.lanes|=a,u=x.alternate,u!==null&&(u.lanes|=a),Ql(x,a,e),x=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,x=c.alternate,x!==null&&(x.lanes|=a),Ql(c.return,a,e),x=c.child,x=x!==null?x.sibling:null):x=c.child;if(x!==null)x.return=c;else for(x=c;x!==null;){if(x===e){x=null;break}if(c=x.sibling,c!==null){c.return=x.return,x=c;break}x=x.return}c=x}}function Ir(e,n,a,r){e=null;for(var c=n,u=!1;c!==null;){if(!u){if((c.flags&524288)!==0)u=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var x=c.alternate;if(x===null)throw Error(s(387));if(x=x.memoizedProps,x!==null){var w=c.type;ci(c.pendingProps.value,x.value)||(e!==null?e.push(w):e=[w])}}else if(c===Dt.current){if(x=c.alternate,x===null)throw Error(s(387));x.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(e!==null?e.push(qs):e=[qs])}c=c.return}return e!==null&&Af(n,e,a,r),n.flags|=262144,e!==null}function Jl(e){for(e=e.firstContext;e!==null;){if(!ci(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Br(e){Pr=e,ya=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function In(e){return Qm(Pr,e)}function $l(e,n){return Pr===null&&Br(e),Qm(e,n)}function Qm(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ya===null){if(e===null)throw Error(s(308));ya=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else ya=ya.next=n;return a}var _S=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,r){e.push(r)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},yS=o.unstable_scheduleCallback,SS=o.unstable_NormalPriority,yn={$$typeof:Z,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function wf(){return{controller:new _S,data:new Map,refCount:0}}function Io(e){e.refCount--,e.refCount===0&&yS(SS,function(){e.controller.abort()})}function Jm(e,n){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<n.length;e++){var r=n[e];a.indexOf(r)===-1&&a.push(r)}}}var Bo=null;function bS(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var Fo=null,Cf=0,Fr=0,bs=null;function MS(e,n){if(Fo===null){var a=Fo=[];Cf=0,Fr=jd(),bs={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Cf++,n.then($m,$m),n}function $m(){if(--Cf===0&&(Bo=null,Fo!==null)){bs!==null&&(bs.status="fulfilled");var e=Fo;Fo=null,Fr=0,bs=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function ES(e,n){var a=[],r={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return e.then(function(){r.status="fulfilled",r.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(r.status="rejected",r.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),r}var eg=Ee.S;Ee.S=function(e,n){if(q0=pe(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&MS(e,n),Bo!==null)for(var a=ks;a!==null;)Jm(a,Bo),a=a.next;if(a=e.types,a!==null){for(var r=ks;r!==null;)Jm(r,a),r=r.next;if(Fr!==0){r=Bo,r===null&&(r=Bo=[]);for(var c=0;c<a.length;c++){var u=a[c];r.indexOf(u)===-1&&r.push(u)}}}eg!==null&&eg(e,n)};var zr=kt(null);function Rf(){var e=zr.current;return e!==null?e:nn.pooledCache}function ec(e,n){n===null?rt(zr,zr.current):rt(zr,n.pool)}function tg(){var e=Rf();return e===null?null:{parent:yn._currentValue,pool:e}}var Ms=Error(s(460)),Nf=Error(s(474)),tc=Error(s(542)),nc={then:function(){}};function ng(e){return e=e.status,e==="fulfilled"||e==="rejected"}function ig(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(qi,qi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,rg(e),e===void 0&&!("reason"in n)?Error(s(600)):e;default:if(typeof n.status=="string")n.then(qi,qi);else{if(e=nn,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=n,e.status="pending",e.then(function(r){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=r}},function(r){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,rg(e),e}throw Hr=n,Ms}}function kr(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Hr=a,Ms):a}}var Hr=null;function ag(){if(Hr===null)throw Error(s(459));var e=Hr;return Hr=null,e}function rg(e){if(e===Ms||e===tc)throw Error(s(483))}var Es=null,zo=0;function ic(e){var n=zo;return zo+=1,Es===null&&(Es=[]),ig(Es,e,n)}function Za(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function ac(e,n){throw n.$$typeof===N?Error(s(525)):(e=Object.prototype.toString.call(n),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function sg(e){function n($,q){if(e){var ie=$.deletions;ie===null?($.deletions=[q],$.flags|=16):ie.push(q)}}function a($,q){if(!e)return null;for(;q!==null;)n($,q),q=q.sibling;return null}function r($){for(var q=new Map;$!==null;)$.key===null?q.set($.index,$):q.set($.key,$),$=$.sibling;return q}function c($,q){return $=xa($,q),$.index=0,$.sibling=null,$}function u($,q,ie){return $.index=ie,e?(ie=$.alternate,ie!==null?(ie=ie.index,ie<q?($.flags|=2,q):ie):($.flags|=134217730,q)):($.flags|=1048576,q)}function x($){return e&&$.alternate===null&&($.flags|=134217730),$}function w($,q,ie,ye){return q===null||q.tag!==6?(q=yf(ie,$.mode,ye),q.return=$,q):(q=c(q,ie),q.return=$,q)}function B($,q,ie,ye){var Ke=ie.type;return Ke===K?($=fe($,q,ie.props.children,ye,ie.key),Za($,ie),$):q!==null&&(q.elementType===Ke||typeof Ke=="object"&&Ke!==null&&Ke.$$typeof===oe&&kr(Ke)===q.type)?(q=c(q,ie.props),Za(q,ie),q.return=$,q):(q=Wl(ie.type,ie.key,ie.props,null,$.mode,ye),Za(q,ie),q.return=$,q)}function ee($,q,ie,ye){return q===null||q.tag!==4||q.stateNode.containerInfo!==ie.containerInfo||q.stateNode.implementation!==ie.implementation?(q=Sf(ie,$.mode,ye),q.return=$,q):(q=c(q,ie.children||[]),q.return=$,q)}function fe($,q,ie,ye,Ke){return q===null||q.tag!==7?(q=Ur(ie,$.mode,ye,Ke),q.return=$,q):(q=c(q,ie),q.return=$,q)}function Se($,q,ie){if(typeof q=="string"&&q!==""||typeof q=="number"||typeof q=="bigint")return q=yf(""+q,$.mode,ie),q.return=$,q;if(typeof q=="object"&&q!==null){switch(q.$$typeof){case te:return ie=Wl(q.type,q.key,q.props,null,$.mode,ie),Za(ie,q),ie.return=$,ie;case j:return q=Sf(q,$.mode,ie),q.return=$,q;case oe:return q=kr(q),Se($,q,ie)}if(nt(q)||ve(q))return q=Ur(q,$.mode,ie,null),q.return=$,q;if(typeof q.then=="function")return Se($,ic(q),ie);if(q.$$typeof===Z)return Se($,$l($,q),ie);ac($,q)}return null}function Q($,q,ie,ye){var Ke=q!==null?q.key:null;if(typeof ie=="string"&&ie!==""||typeof ie=="number"||typeof ie=="bigint")return Ke!==null?null:w($,q,""+ie,ye);if(typeof ie=="object"&&ie!==null){switch(ie.$$typeof){case te:return ie.key===Ke?B($,q,ie,ye):null;case j:return ie.key===Ke?ee($,q,ie,ye):null;case oe:return ie=kr(ie),Q($,q,ie,ye)}if(nt(ie)||ve(ie))return Ke!==null?null:fe($,q,ie,ye,null);if(typeof ie.then=="function")return Q($,q,ic(ie),ye);if(ie.$$typeof===Z)return Q($,q,$l($,ie),ye);ac($,ie)}return null}function ce($,q,ie,ye,Ke){if(typeof ye=="string"&&ye!==""||typeof ye=="number"||typeof ye=="bigint")return $=$.get(ie)||null,w(q,$,""+ye,Ke);if(typeof ye=="object"&&ye!==null){switch(ye.$$typeof){case te:return $=$.get(ye.key===null?ie:ye.key)||null,B(q,$,ye,Ke);case j:return $=$.get(ye.key===null?ie:ye.key)||null,ee(q,$,ye,Ke);case oe:return ye=kr(ye),ce($,q,ie,ye,Ke)}if(nt(ye)||ve(ye))return $=$.get(ie)||null,fe(q,$,ye,Ke,null);if(typeof ye.then=="function")return ce($,q,ie,ic(ye),Ke);if(ye.$$typeof===Z)return ce($,q,ie,$l(q,ye),Ke);ac(q,ye)}return null}function He($,q,ie,ye){for(var Ke=null,Ut=null,tt=q,lt=q=0,Mn=null;tt!==null&&lt<ie.length;lt++){tt.index>lt?(Mn=tt,tt=null):Mn=tt.sibling;var zt=Q($,tt,ie[lt],ye);if(zt===null){tt===null&&(tt=Mn);break}e&&tt&&zt.alternate===null&&n($,tt),q=u(zt,q,lt),Ut===null?Ke=zt:Ut.sibling=zt,Ut=zt,tt=Mn}if(lt===ie.length)return a($,tt),Mt&&_a($,lt),Ke;if(tt===null){for(;lt<ie.length;lt++)tt=Se($,ie[lt],ye),tt!==null&&(q=u(tt,q,lt),Ut===null?Ke=tt:Ut.sibling=tt,Ut=tt);return Mt&&_a($,lt),Ke}for(tt=r(tt);lt<ie.length;lt++)Mn=ce(tt,$,lt,ie[lt],ye),Mn!==null&&(e&&(zt=Mn.alternate,zt!==null&&tt.delete(zt.key===null?lt:zt.key)),q=u(Mn,q,lt),Ut===null?Ke=Mn:Ut.sibling=Mn,Ut=Mn);return e&&tt.forEach(function(mr){return n($,mr)}),Mt&&_a($,lt),Ke}function Je($,q,ie,ye){if(ie==null)throw Error(s(151));for(var Ke=null,Ut=null,tt=q,lt=q=0,Mn=null,zt=ie.next();tt!==null&&!zt.done;lt++,zt=ie.next()){tt.index>lt?(Mn=tt,tt=null):Mn=tt.sibling;var mr=Q($,tt,zt.value,ye);if(mr===null){tt===null&&(tt=Mn);break}e&&tt&&mr.alternate===null&&n($,tt),q=u(mr,q,lt),Ut===null?Ke=mr:Ut.sibling=mr,Ut=mr,tt=Mn}if(zt.done)return a($,tt),Mt&&_a($,lt),Ke;if(tt===null){for(;!zt.done;lt++,zt=ie.next())zt=Se($,zt.value,ye),zt!==null&&(q=u(zt,q,lt),Ut===null?Ke=zt:Ut.sibling=zt,Ut=zt);return Mt&&_a($,lt),Ke}for(tt=r(tt);!zt.done;lt++,zt=ie.next())zt=ce(tt,$,lt,zt.value,ye),zt!==null&&(e&&(Mn=zt.alternate,Mn!==null&&tt.delete(Mn.key===null?lt:Mn.key)),q=u(zt,q,lt),Ut===null?Ke=zt:Ut.sibling=zt,Ut=zt);return e&&tt.forEach(function(aM){return n($,aM)}),Mt&&_a($,lt),Ke}function _t($,q,ie,ye){if(typeof ie=="object"&&ie!==null&&ie.type===K&&ie.key===null&&ie.props.ref===void 0&&(ie=ie.props.children),typeof ie=="object"&&ie!==null){switch(ie.$$typeof){case te:e:{for(var Ke=ie.key;q!==null;){if(q.key===Ke){if(Ke=ie.type,Ke===K){if(q.tag===7){a($,q.sibling),ye=c(q,ie.props.children),Za(ye,ie),ye.return=$,$=ye;break e}}else if(q.elementType===Ke||typeof Ke=="object"&&Ke!==null&&Ke.$$typeof===oe&&kr(Ke)===q.type){a($,q.sibling),ye=c(q,ie.props),Za(ye,ie),ye.return=$,$=ye;break e}a($,q);break}else n($,q);q=q.sibling}ie.type===K?(ye=Ur(ie.props.children,$.mode,ye,ie.key),Za(ye,ie),ye.return=$,$=ye):(ye=Wl(ie.type,ie.key,ie.props,null,$.mode,ye),Za(ye,ie),ye.return=$,$=ye)}return x($);case j:e:{for(Ke=ie.key;q!==null;){if(q.key===Ke)if(q.tag===4&&q.stateNode.containerInfo===ie.containerInfo&&q.stateNode.implementation===ie.implementation){a($,q.sibling),ye=c(q,ie.children||[]),ye.return=$,$=ye;break e}else{a($,q);break}else n($,q);q=q.sibling}ye=Sf(ie,$.mode,ye),ye.return=$,$=ye}return x($);case oe:return ie=kr(ie),_t($,q,ie,ye)}if(nt(ie))return He($,q,ie,ye);if(ve(ie)){if(Ke=ve(ie),typeof Ke!="function")throw Error(s(150));return ie=Ke.call(ie),Je($,q,ie,ye)}if(typeof ie.then=="function")return _t($,q,ic(ie),ye);if(ie.$$typeof===Z)return _t($,q,$l($,ie),ye);ac($,ie)}return typeof ie=="string"&&ie!==""||typeof ie=="number"||typeof ie=="bigint"?(ie=""+ie,q!==null&&q.tag===6?(a($,q.sibling),ye=c(q,ie),ye.return=$,$=ye):(a($,q),ye=yf(ie,$.mode,ye),ye.return=$,$=ye),x($)):a($,q)}return function($,q,ie,ye){try{zo=0;var Ke=_t($,q,ie,ye);return Es=null,Ke}catch(tt){if(tt===Ms||tt===tc)throw tt;var Ut=$n(29,tt,null,$.mode);return Ut.lanes=ye,Ut.return=$,Ut}finally{}}}var Gr=sg(!0),og=sg(!1),Qa=!1;function Df(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Lf(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ja(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function $a(e,n,a){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(Xt&2)!==0){var c=r.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),r.pending=n,n=ql(e),jm(e,null,a),n}return Xl(e,r,n,a),ql(e)}function ko(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,bo(e,a)}}function Uf(e,n){var a=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var c=null,u=null;if(a=a.firstBaseUpdate,a!==null){do{var x={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};u===null?c=u=x:u=u.next=x,a=a.next}while(a!==null);u===null?c=u=n:u=u.next=n}else c=u=n;a={baseState:r.baseState,firstBaseUpdate:c,lastBaseUpdate:u,shared:r.shared,callbacks:r.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var Of=!1;function Ho(){if(Of){var e=bs;if(e!==null)throw e}}function Go(e,n,a,r){Of=!1;var c=e.updateQueue;Qa=!1;var u=c.firstBaseUpdate,x=c.lastBaseUpdate,w=c.shared.pending;if(w!==null){c.shared.pending=null;var B=w,ee=B.next;B.next=null,x===null?u=ee:x.next=ee,x=B;var fe=e.alternate;fe!==null&&(fe=fe.updateQueue,w=fe.lastBaseUpdate,w!==x&&(w===null?fe.firstBaseUpdate=ee:w.next=ee,fe.lastBaseUpdate=B))}if(u!==null){var Se=c.baseState;x=0,fe=ee=B=null,w=u;do{var Q=w.lane&-536870913,ce=Q!==w.lane;if(ce?(Lt&Q)===Q:(r&Q)===Q){Q!==0&&Q===Fr&&(Of=!0),fe!==null&&(fe=fe.next={lane:0,tag:w.tag,payload:w.payload,callback:null,next:null});e:{var He=e,Je=w;Q=n;var _t=a;switch(Je.tag){case 1:if(He=Je.payload,typeof He=="function"){Se=He.call(_t,Se,Q);break e}Se=He;break e;case 3:He.flags=He.flags&-65537|128;case 0:if(He=Je.payload,Q=typeof He=="function"?He.call(_t,Se,Q):He,Q==null)break e;Se=E({},Se,Q);break e;case 2:Qa=!0}}Q=w.callback,Q!==null&&(e.flags|=64,ce&&(e.flags|=8192),ce=c.callbacks,ce===null?c.callbacks=[Q]:ce.push(Q))}else ce={lane:Q,tag:w.tag,payload:w.payload,callback:w.callback,next:null},fe===null?(ee=fe=ce,B=Se):fe=fe.next=ce,x|=Q;if(w=w.next,w===null){if(w=c.shared.pending,w===null)break;ce=w,w=ce.next,ce.next=null,c.lastBaseUpdate=ce,c.shared.pending=null}}while(!0);fe===null&&(B=Se),c.baseState=B,c.firstBaseUpdate=ee,c.lastBaseUpdate=fe,u===null&&(c.shared.lanes=0),sr|=x,e.lanes=x,e.memoizedState=Se}}function lg(e,n){if(typeof e!="function")throw Error(s(191,e));e.call(n)}function cg(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)lg(a[e],n)}var er=kt(null),rc=kt(0);function ug(e,n){e=Aa,rt(rc,e),rt(er,n),Aa=e|n.baseLanes}function Pf(){rt(rc,Aa),rt(er,er.current)}function If(){Aa=rc.current,Bt(er),Bt(rc)}var Bn=kt(null),Vn=null;function tr(e){var n=e.alternate;rt(Fn,Fn.current&1),rt(Bn,e),Vn===null&&(n===null||er.current!==null||n.memoizedState!==null)&&(Vn=e)}function Bf(e){rt(Fn,Fn.current),rt(Bn,e),Vn===null&&(Vn=e)}function fg(e){e.tag===22?(rt(Fn,Fn.current),rt(Bn,e),Vn===null&&(Vn=e)):nr()}function nr(){rt(Fn,Fn.current),rt(Bn,Bn.current)}function ui(e){Bt(Bn),Vn===e&&(Vn=null),Bt(Fn)}var Fn=kt(0);function Vo(e,n){rt(Bn,Bn.current),rt(Fn,n)}function Ff(e){Bt(Fn),Bt(Bn),Vn===e&&(Vn=null)}function sc(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||sh(a)||oh(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ba=0,xt=null,tn=null,Sn=null,oc=!1,Ts=!1,Vr=!1,lc=0,jo=0,As=null,TS=0;function mn(){throw Error(s(321))}function zf(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!ci(e[a],n[a]))return!1;return!0}function kf(e,n,a,r,c,u){return ba=u,xt=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Ee.H=e===null||e.memoizedState===null?Yg:Kg,Vr=!1,u=a(r,c),Vr=!1,Ts&&(u=hg(n,a,r,c)),dg(e),u}function dg(e){Ee.H=mc;var n=tn!==null&&tn.next!==null;if(ba=0,Sn=tn=xt=null,oc=!1,jo=0,As=null,n)throw Error(s(300));e===null||bn||(e=e.dependencies,e!==null&&Jl(e)&&(bn=!0))}function hg(e,n,a,r){xt=e;var c=0;do{if(Ts&&(As=null),jo=0,Ts=!1,25<=c)throw Error(s(301));if(c+=1,Sn=tn=null,e.updateQueue!=null){var u=e.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}Ee.H=US,u=n(a,r)}while(Ts);return u}function AS(){var e=Ee.H,n=e.useState()[0];return n=typeof n.then=="function"?Xo(n):n,e=e.useState()[0],(tn!==null?tn.memoizedState:null)!==e&&(xt.flags|=1024),n}function Hf(){var e=lc!==0;return lc=0,e}function Gf(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function Vf(e){if(oc){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}oc=!1}ba=0,Sn=tn=xt=null,Ts=!1,jo=lc=0,As=null}function Wn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Sn===null?xt.memoizedState=Sn=e:Sn=Sn.next=e,Sn}function _n(){if(tn===null){var e=xt.alternate;e=e!==null?e.memoizedState:null}else e=tn.next;var n=Sn===null?xt.memoizedState:Sn.next;if(n!==null)Sn=n,tn=e;else{if(e===null)throw xt.alternate===null?Error(s(467)):Error(s(310));tn=e,e={memoizedState:tn.memoizedState,baseState:tn.baseState,baseQueue:tn.baseQueue,queue:tn.queue,next:null},Sn===null?xt.memoizedState=Sn=e:Sn=Sn.next=e}return Sn}function cc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Xo(e){var n=jo;return jo+=1,As===null&&(As=[]),e=ig(As,e,n),n=xt,(Sn===null?n.memoizedState:Sn.next)===null&&(n=n.alternate,Ee.H=n===null||n.memoizedState===null?Yg:Kg),e}function uc(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Xo(e);if(e.$$typeof===J)return;if(e.$$typeof===Z)return In(e)}throw Error(s(438,String(e)))}function jf(e){var n=null,a=xt.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=xt.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=cc(),xt.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),r=0;r<e;r++)a[r]=qe;return n.index++,a}function Ma(e,n){return typeof n=="function"?n(e):n}function fc(e){var n=_n();return Xf(n,tn,e)}function Xf(e,n,a){var r=e.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var c=e.baseQueue,u=r.pending;if(u!==null){if(c!==null){var x=c.next;c.next=u.next,u.next=x}n.baseQueue=c=u,r.pending=null}if(u=e.baseState,c===null)e.memoizedState=u;else{n=c.next;var w=x=null,B=null,ee=n,fe=!1;do{var Se=ee.lane&-536870913;if(Se!==ee.lane?(Lt&Se)===Se:(ba&Se)===Se){var Q=ee.revertLane;if(Q===0)B!==null&&(B=B.next={lane:0,revertLane:0,gesture:null,action:ee.action,hasEagerState:ee.hasEagerState,eagerState:ee.eagerState,next:null}),Se===Fr&&(fe=!0);else if((ba&Q)===Q){ee=ee.next,Q===Fr&&(fe=!0);continue}else Se={lane:0,revertLane:ee.revertLane,gesture:null,action:ee.action,hasEagerState:ee.hasEagerState,eagerState:ee.eagerState,next:null},B===null?(w=B=Se,x=u):B=B.next=Se,xt.lanes|=Q,sr|=Q;Se=ee.action,Vr&&a(u,Se),u=ee.hasEagerState?ee.eagerState:a(u,Se)}else Q={lane:Se,revertLane:ee.revertLane,gesture:ee.gesture,action:ee.action,hasEagerState:ee.hasEagerState,eagerState:ee.eagerState,next:null},B===null?(w=B=Q,x=u):B=B.next=Q,xt.lanes|=Se,sr|=Se;ee=ee.next}while(ee!==null&&ee!==n);if(B===null?x=u:B.next=w,!ci(u,e.memoizedState)&&(bn=!0,fe&&(a=bs,a!==null)))throw a;e.memoizedState=u,e.baseState=x,e.baseQueue=B,r.lastRenderedState=u}return c===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function qf(e){var n=_n(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=e;var r=a.dispatch,c=a.pending,u=n.memoizedState;if(c!==null){a.pending=null;var x=c=c.next;do u=e(u,x.action),x=x.next;while(x!==c);ci(u,n.memoizedState)||(bn=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),a.lastRenderedState=u}return[u,r]}function pg(e,n,a){var r=xt,c=_n(),u=Mt;if(u){if(a===void 0)throw Error(s(407));a=a()}else a=n();var x=!ci((tn||c).memoizedState,a);if(x&&(c.memoizedState=a,bn=!0),c=c.queue,Kf(vg.bind(null,r,c,e),[e]),e=c.getSnapshot!==n||x||Sn!==null&&(Sn.memoizedState.tag&1)!==0,ws(e?9:8,{destroy:void 0},gg.bind(null,r,c,a,n),null),e){if(r.flags|=2048,nn===null)throw Error(s(349));u||(ba&127)!==0||mg(r,n,a)}return a}function mg(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=xt.updateQueue,n===null?(n=cc(),xt.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function gg(e,n,a,r){n.value=a,n.getSnapshot=r,xg(n)&&_g(e)}function vg(e,n,a){return a(function(){xg(n)&&_g(e)})}function xg(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!ci(e,a)}catch{return!0}}function _g(e){var n=Lr(e,2);n!==null&&ii(n,e,2)}function Wf(e){var n=Wn();if(typeof e=="function"){var a=e;if(e=a(),Vr){Te(!0);try{a()}finally{Te(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ma,lastRenderedState:e},n}function yg(e,n,a,r){return e.baseState=a,Xf(e,tn,typeof r=="function"?r:Ma)}function wS(e,n,a,r,c){if(pc(e))throw Error(s(485));if(e=n.action,e!==null){var u={payload:c,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(x){u.listeners.push(x)}};Ee.T!==null?a(!0):u.isTransition=!1,r(u),a=n.pending,a===null?(u.next=n.pending=u,Sg(n,u)):(u.next=a.next,n.pending=a.next=u)}}function Sg(e,n){var a=n.action,r=n.payload,c=e.state;if(n.isTransition){var u=Ee.T,x={};x.types=u!==null?u.types:null,Ee.T=x;try{var w=a(c,r),B=Ee.S;B!==null&&B(x,w),bg(e,n,w)}catch(ee){Yf(e,n,ee)}finally{u!==null&&x.types!==null&&(u.types=x.types),Ee.T=u}}else try{u=a(c,r),bg(e,n,u)}catch(ee){Yf(e,n,ee)}}function bg(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){Mg(e,n,r)},function(r){return Yf(e,n,r)}):Mg(e,n,a)}function Mg(e,n,a){n.status="fulfilled",n.value=a,Eg(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,Sg(e,a)))}function Yf(e,n,a){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,Eg(n),n=n.next;while(n!==r)}e.action=null}function Eg(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function Tg(e,n){return n}function Ag(e,n){if(Mt){var a=nn.formState;if(a!==null){e:{var r=xt;if(Mt){if(rn){t:{for(var c=rn,u=Ti;c.nodeType!==8;){if(!u){c=null;break t}if(c=wi(c.nextSibling),c===null){c=null;break t}}u=c.data,c=u==="F!"||u==="F"?c:null}if(c){rn=wi(c.nextSibling),r=c.data==="F!";break e}}Ya(r)}r=!1}r&&(n=a[0])}}return a=Wn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Tg,lastRenderedState:n},a.queue=r,a=Xg.bind(null,xt,r),r.dispatch=a,r=Wf(!1),u=ed.bind(null,xt,!1,r.queue),r=Wn(),c={state:n,dispatch:null,action:e,pending:null},r.queue=c,a=wS.bind(null,xt,c,u,a),c.dispatch=a,r.memoizedState=e,[n,a,!1]}function wg(e){var n=_n();return Cg(n,tn,e)}function Cg(e,n,a){if(n=Xf(e,n,Tg)[0],e=fc(Ma)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=Xo(n)}catch(x){throw x===Ms?tc:x}else r=n;n=_n();var c=n.queue,u=c.dispatch;return a!==n.memoizedState&&(xt.flags|=2048,ws(9,{destroy:void 0},CS.bind(null,c,a),null)),[r,u,e]}function CS(e,n){e.action=n}function Rg(e){var n=_n(),a=tn;if(a!==null)return Cg(n,a,e);_n(),n=n.memoizedState,a=_n();var r=a.queue.dispatch;return a.memoizedState=e,[n,r,!1]}function ws(e,n,a,r){return e={tag:e,create:a,deps:r,inst:n,next:null},n=xt.updateQueue,n===null&&(n=cc(),xt.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(r=a.next,a.next=e,e.next=r,n.lastEffect=e),e}function Ng(){return _n().memoizedState}function dc(e,n,a,r){var c=Wn();xt.flags|=e,c.memoizedState=ws(1|n,{destroy:void 0},a,r===void 0?null:r)}function hc(e,n,a,r){var c=_n();r=r===void 0?null:r;var u=c.memoizedState.inst;tn!==null&&r!==null&&zf(r,tn.memoizedState.deps)?c.memoizedState=ws(n,u,a,r):(xt.flags|=e,c.memoizedState=ws(1|n,u,a,r))}function Dg(e,n){dc(8390656,8,e,n)}function Kf(e,n){hc(2048,8,e,n)}function RS(e){xt.flags|=4;var n=xt.updateQueue;if(n===null)n=cc(),xt.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function Lg(e){var n=_n().memoizedState;return RS({ref:n,nextImpl:e}),function(){if((Xt&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function Ug(e,n){return hc(4,2,e,n)}function Og(e,n){return hc(4,4,e,n)}function Pg(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Ig(e,n,a){a=a!=null?a.concat([e]):null,hc(4,4,Pg.bind(null,n,e),a)}function Zf(){}function Bg(e,n){var a=_n();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&zf(n,r[1])?r[0]:(a.memoizedState=[e,n],e)}function Fg(e,n){var a=_n();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&zf(n,r[1]))return r[0];if(r=e(),Vr){Te(!0);try{e()}finally{Te(!1)}}return a.memoizedState=[r,n],r}function Qf(e,n,a){return a===void 0||(ba&1073741824)!==0&&(Lt&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=Y0(),xt.lanes|=e,sr|=e,a)}function zg(e,n,a,r){return ci(a,n)?a:er.current!==null?(e=Qf(e,a,r),ci(e,n)||(bn=!0),e):(ba&106)===0||(ba&1073741824)!==0&&(Lt&261930)===0?(bn=!0,e.memoizedState=a):(e=Y0(),xt.lanes|=e,sr|=e,n)}function kg(e,n,a,r,c){var u=ze.p;ze.p=u!==0&&8>u?u:8;var x=Ee.T,w={};w.types=x!==null?x.types:null,Ee.T=w,ed(e,!1,n,a);try{var B=c(),ee=Ee.S;if(ee!==null&&ee(w,B),B!==null&&typeof B=="object"&&typeof B.then=="function"){var fe=ES(B,r);qo(e,n,fe,pi(e))}else qo(e,n,r,pi(e))}catch(Se){qo(e,n,{then:function(){},status:"rejected",reason:Se},pi())}finally{ze.p=u,x!==null&&w.types!==null&&(x.types=w.types),Ee.T=x}}function NS(){}function Jf(e,n,a,r){if(e.tag!==5)throw Error(s(476));var c=Hg(e).queue;kg(e,c,n,vt,a===null?NS:function(){return Gg(e),a(r)})}function Hg(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:vt,baseState:vt,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ma,lastRenderedState:vt},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ma,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function Gg(e){var n=Hg(e);n.next===null&&(n=e.alternate.memoizedState),qo(e,n.next.queue,{},pi())}function $f(){return In(qs)}function Vg(){return _n().memoizedState}function jg(){return _n().memoizedState}function DS(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=pi();e=Ja(a);var r=$a(n,e,a);r!==null&&(ii(r,n,a),ko(r,n,a)),n={cache:wf()},e.payload=n;return}n=n.return}}function LS(e,n,a){var r=pi();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},pc(e)?qg(n,a):(a=xf(e,n,a,r),a!==null&&(ii(a,e,r),Wg(a,n,r)))}function Xg(e,n,a){var r=pi();qo(e,n,a,r)}function qo(e,n,a,r){var c={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(pc(e))qg(n,c);else{var u=e.alternate;if(e.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var x=n.lastRenderedState,w=u(x,a);if(c.hasEagerState=!0,c.eagerState=w,ci(w,x))return Xl(e,n,c,0),nn===null&&jl(),!1}catch{}finally{}if(a=xf(e,n,c,r),a!==null)return ii(a,e,r),Wg(a,n,r),!0}return!1}function ed(e,n,a,r){if(r={lane:2,revertLane:jd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},pc(e)){if(n)throw Error(s(479))}else n=xf(e,a,r,2),n!==null&&ii(n,e,2)}function pc(e){var n=e.alternate;return e===xt||n!==null&&n===xt}function qg(e,n){Ts=oc=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function Wg(e,n,a){if((a&4194048)!==0){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,bo(e,a)}}var mc={readContext:In,use:uc,useCallback:mn,useContext:mn,useEffect:mn,useImperativeHandle:mn,useLayoutEffect:mn,useInsertionEffect:mn,useMemo:mn,useReducer:mn,useRef:mn,useState:mn,useDebugValue:mn,useDeferredValue:mn,useTransition:mn,useSyncExternalStore:mn,useId:mn,useHostTransitionStatus:mn,useFormState:mn,useActionState:mn,useOptimistic:mn,useMemoCache:mn,useCacheRefresh:mn,useEffectEvent:mn},Yg={readContext:In,use:uc,useCallback:function(e,n){return Wn().memoizedState=[e,n===void 0?null:n],e},useContext:In,useEffect:Dg,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,dc(4194308,4,Pg.bind(null,n,e),a)},useLayoutEffect:function(e,n){return dc(4194308,4,e,n)},useInsertionEffect:function(e,n){dc(4,2,e,n)},useMemo:function(e,n){var a=Wn();n=n===void 0?null:n;var r=e();if(Vr){Te(!0);try{e()}finally{Te(!1)}}return a.memoizedState=[r,n],r},useReducer:function(e,n,a){var r=Wn();if(a!==void 0){var c=a(n);if(Vr){Te(!0);try{a(n)}finally{Te(!1)}}}else c=n;return r.memoizedState=r.baseState=c,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:c},r.queue=e,e=e.dispatch=LS.bind(null,xt,e),[r.memoizedState,e]},useRef:function(e){var n=Wn();return e={current:e},n.memoizedState=e},useState:function(e){e=Wf(e);var n=e.queue,a=Xg.bind(null,xt,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:Zf,useDeferredValue:function(e,n){var a=Wn();return Qf(a,e,n)},useTransition:function(){var e=Wf(!1);return e=kg.bind(null,xt,e.queue,!0,!1),Wn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var r=xt,c=Wn();if(Mt){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),nn===null)throw Error(s(349));(Lt&127)!==0||mg(r,n,a)}c.memoizedState=a;var u={value:a,getSnapshot:n};return c.queue=u,Dg(vg.bind(null,r,u,e),[e]),r.flags|=2048,ws(9,{destroy:void 0},gg.bind(null,r,u,a,n),null),a},useId:function(){var e=Wn(),n=nn.identifierPrefix;if(Mt){var a=Yi,r=Wi;a=(r&~(1<<32-Ye(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=lc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=TS++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:$f,useFormState:Ag,useActionState:Ag,useOptimistic:function(e){var n=Wn();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=ed.bind(null,xt,!0,a),a.dispatch=n,[e,n]},useMemoCache:jf,useCacheRefresh:function(){return Wn().memoizedState=DS.bind(null,xt)},useEffectEvent:function(e){var n=Wn(),a={impl:e};return n.memoizedState=a,function(){if((Xt&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},Kg={readContext:In,use:uc,useCallback:Bg,useContext:In,useEffect:Kf,useImperativeHandle:Ig,useInsertionEffect:Ug,useLayoutEffect:Og,useMemo:Fg,useReducer:fc,useRef:Ng,useState:function(){return fc(Ma)},useDebugValue:Zf,useDeferredValue:function(e,n){var a=_n();return zg(a,tn.memoizedState,e,n)},useTransition:function(){var e=fc(Ma)[0],n=_n().memoizedState;return[typeof e=="boolean"?e:Xo(e),n]},useSyncExternalStore:pg,useId:Vg,useHostTransitionStatus:$f,useFormState:wg,useActionState:wg,useOptimistic:function(e,n){var a=_n();return yg(a,tn,e,n)},useMemoCache:jf,useCacheRefresh:jg,useEffectEvent:Lg},US={readContext:In,use:uc,useCallback:Bg,useContext:In,useEffect:Kf,useImperativeHandle:Ig,useInsertionEffect:Ug,useLayoutEffect:Og,useMemo:Fg,useReducer:qf,useRef:Ng,useState:function(){return qf(Ma)},useDebugValue:Zf,useDeferredValue:function(e,n){var a=_n();return tn===null?Qf(a,e,n):zg(a,tn.memoizedState,e,n)},useTransition:function(){var e=qf(Ma)[0],n=_n().memoizedState;return[typeof e=="boolean"?e:Xo(e),n]},useSyncExternalStore:pg,useId:Vg,useHostTransitionStatus:$f,useFormState:Rg,useActionState:Rg,useOptimistic:function(e,n){var a=_n();return tn!==null?yg(a,tn,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:jf,useCacheRefresh:jg,useEffectEvent:Lg};function td(e,n,a,r){n=e.memoizedState,a=a(r,n),a=a==null?n:E({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var nd={enqueueSetState:function(e,n,a){e=e._reactInternals;var r=pi(),c=Ja(r);c.payload=n,a!=null&&(c.callback=a),n=$a(e,c,r),n!==null&&(ii(n,e,r),ko(n,e,r))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var r=pi(),c=Ja(r);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=$a(e,c,r),n!==null&&(ii(n,e,r),ko(n,e,r))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=pi(),r=Ja(a);r.tag=2,n!=null&&(r.callback=n),n=$a(e,r,a),n!==null&&(ii(n,e,a),ko(n,e,a))}};function Zg(e,n,a,r,c,u,x){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,u,x):n.prototype&&n.prototype.isPureReactComponent?!Lo(a,r)||!Lo(c,u):!0}function Qg(e,n,a,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==e&&nd.enqueueReplaceState(n,n.state,null)}function jr(e,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(e=e.defaultProps){a===n&&(a=E({},a));for(var c in e)a[c]===void 0&&(a[c]=e[c])}return a}function Jg(e){Vl(e)}function $g(e){console.error(e)}function e0(e){Vl(e)}function gc(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function t0(e,n,a){try{var r=e.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function id(e,n,a){return a=Ja(a),a.tag=3,a.payload={element:null},a.callback=function(){gc(e,n)},a}function n0(e){return e=Ja(e),e.tag=3,e}function i0(e,n,a,r){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var u=r.value;e.payload=function(){return c(u)},e.callback=function(){t0(n,a,r)}}var x=a.stateNode;x!==null&&typeof x.componentDidCatch=="function"&&(e.callback=function(){t0(n,a,r),typeof c!="function"&&(or===null?or=new Set([this]):or.add(this));var w=r.stack;this.componentDidCatch(r.value,{componentStack:w!==null?w:""})})}function OS(e,n,a,r,c){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Ir(n,a,c,!0),a=Bn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Vn===null?Bc():a.alternate===null&&gn===0&&(gn=3),a.flags&=-257,a.flags|=65536,a.lanes=c,r===nc?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Hd(e,r,c)),!1;case 22:return a.flags|=65536,r===nc?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Hd(e,r,c)),!1}throw Error(s(435,a.tag))}return Hd(e,r,c),Bc(),!1}if(Mt)return n=Bn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,r!==Mf&&(e=Error(s(422),{cause:r}),Po(bi(e,a)))):(r!==Mf&&(n=Error(s(423),{cause:r}),Po(bi(n,a))),e=e.current.alternate,e.flags|=65536,c&=-c,e.lanes|=c,r=bi(r,a),c=id(e.stateNode,r,c),Uf(e,c),gn!==4&&(gn=2)),!1;var u=Error(s(520),{cause:r});if(u=bi(u,a),el===null?el=[u]:el.push(u),gn!==4&&(gn=2),n===null)return!0;r=bi(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=c&-c,a.lanes|=e,e=id(a.stateNode,r,e),Uf(a,e),!1;case 1:if(n=a.type,u=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(or===null||!or.has(u))))return a.flags|=65536,c&=-c,a.lanes|=c,c=n0(c),i0(c,e,a,r),Uf(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var ad=Error(s(461)),bn=!1;function An(e,n,a,r){n.child=e===null?og(n,null,a,r):Gr(n,e.child,a,r)}function a0(e,n,a,r,c){a=a.render;var u=n.ref;if("ref"in r){var x={};for(var w in r)w!=="ref"&&(x[w]=r[w])}else x=r;return Br(n),r=kf(e,n,a,x,u,c),w=Hf(),e!==null&&!bn?(Gf(e,n,c),Ea(e,n,c)):(Mt&&w&&Kl(n),n.flags|=1,An(e,n,r,c),n.child)}function r0(e,n,a,r,c){if(e===null){var u=a.type;return typeof u=="function"&&!_f(u)&&u.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=u,s0(e,n,u,r,c)):(e=Wl(a.type,null,r,n,n.mode,c),e.ref=n.ref,e.return=n,n.child=e)}if(u=e.child,!dd(e,c)){var x=u.memoizedProps;if(a=a.compare,a=a!==null?a:Lo,a(x,r)&&e.ref===n.ref)return Ea(e,n,c)}return n.flags|=1,e=xa(u,r),e.ref=n.ref,e.return=n,n.child=e}function s0(e,n,a,r,c){if(e!==null){var u=e.memoizedProps;if(Lo(u,r)&&e.ref===n.ref)if(bn=!1,n.pendingProps=r=u,dd(e,c))(e.flags&131072)!==0&&(bn=!0);else return n.lanes=e.lanes,Ea(e,n,c)}return rd(e,n,a,r,c)}function o0(e,n,a,r){var c=r.children,u=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(u=u!==null?u.baseLanes|a:a,e!==null){for(r=n.child=e.child,c=0;r!==null;)c=c|r.lanes|r.childLanes,r=r.sibling;r=c&~u}else r=0,n.child=null;return l0(e,n,u,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&ec(n,u!==null?u.cachePool:null),u!==null?ug(n,u):Pf(),fg(n);else return r=n.lanes=536870912,l0(e,n,u!==null?u.baseLanes|a:a,a,r)}else u!==null?(ec(n,u.cachePool),ug(n,u),nr(),n.memoizedState=null):(e!==null&&ec(n,null),Pf(),nr());return An(e,n,c,a),n.child}function Wo(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function l0(e,n,a,r,c){var u=Rf();return u=u===null?null:{parent:yn._currentValue,pool:u},n.memoizedState={baseLanes:a,cachePool:u},e!==null&&ec(n,null),Pf(),fg(n),e!==null&&Ir(e,n,r,!0),n.childLanes=c,null}function vc(e,n){return n=xc({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function c0(e,n,a){return Gr(n,e.child,null,a),e=vc(n,n.pendingProps),e.flags|=2,ui(n),n.memoizedState=null,e}function PS(e,n,a){var r=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(Mt){if(r.mode==="hidden")return e=vc(n,r),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Wo(null,e);if(Bf(n),(e=rn)?(e=Pv(e,Ti),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:qa!==null?{id:Wi,overflow:Yi}:null,retryLane:536870912,hydrationErrors:null},a=qm(e),a.return=n,n.child=a,Dn=n,rn=null)):e=null,e===null)throw Ya(n);return n.lanes=536870912,null}return vc(n,r)}var u=e.memoizedState;if(u!==null){var x=u.dehydrated;if(Bf(n),c)if(n.flags&256)n.flags&=-257,n=c0(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(s(558));else if(bn||Ir(e,n,a,!1),c=(a&e.childLanes)!==0,bn||c){if(er.current===null){if(r=nn,r!==null&&(x=Va(r,a),x!==0&&x!==u.retryLane))throw u.retryLane=x,Lr(e,x),ii(r,e,x),ad;Bc()}n=c0(e,n,a)}else e=u.treeContext,rn=wi(x.nextSibling),Dn=n,Mt=!0,Wa=null,Ti=!1,e!==null&&Km(n,e),n=vc(n,r),n.flags|=134221824;return n}return e=xa(e.child,{mode:r.mode,children:r.children}),e.ref=n.ref,n.child=e,e.return=n,e}function Cs(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function rd(e,n,a,r,c){return Br(n),a=kf(e,n,a,r,void 0,c),r=Hf(),e!==null&&!bn?(Gf(e,n,c),Ea(e,n,c)):(Mt&&r&&Kl(n),n.flags|=1,An(e,n,a,c),n.child)}function u0(e,n,a,r,c,u){return Br(n),n.updateQueue=null,a=hg(n,r,a,c),dg(e),r=Hf(),e!==null&&!bn?(Gf(e,n,u),Ea(e,n,u)):(Mt&&r&&Kl(n),n.flags|=1,An(e,n,a,u),n.child)}function f0(e,n,a,r,c){if(Br(n),n.stateNode===null){var u=xs,x=a.contextType;typeof x=="object"&&x!==null&&(u=In(x)),u=new a(r,u),n.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=nd,n.stateNode=u,u._reactInternals=n,u=n.stateNode,u.props=r,u.state=n.memoizedState,u.refs={},Df(n),x=a.contextType,u.context=typeof x=="object"&&x!==null?In(x):xs,u.state=n.memoizedState,x=a.getDerivedStateFromProps,typeof x=="function"&&(td(n,a,x,r),u.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(x=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),x!==u.state&&nd.enqueueReplaceState(u,u.state,null),Go(n,r,u,c),Ho(),u.state=n.memoizedState),typeof u.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(e===null){u=n.stateNode;var w=n.memoizedProps,B=jr(a,w);u.props=B;var ee=u.context,fe=a.contextType;x=xs,typeof fe=="object"&&fe!==null&&(x=In(fe));var Se=a.getDerivedStateFromProps;fe=typeof Se=="function"||typeof u.getSnapshotBeforeUpdate=="function",w=n.pendingProps!==w,fe||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(w||ee!==x)&&Qg(n,u,r,x),Qa=!1;var Q=n.memoizedState;u.state=Q,Go(n,r,u,c),Ho(),ee=n.memoizedState,w||Q!==ee||Qa?(typeof Se=="function"&&(td(n,a,Se,r),ee=n.memoizedState),(B=Qa||Zg(n,a,B,r,Q,ee,x))?(fe||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(n.flags|=4194308)):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=ee),u.props=r,u.state=ee,u.context=x,r=B):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{u=n.stateNode,Lf(e,n),x=n.memoizedProps,fe=jr(a,x),u.props=fe,Se=n.pendingProps,Q=u.context,ee=a.contextType,B=xs,typeof ee=="object"&&ee!==null&&(B=In(ee)),w=a.getDerivedStateFromProps,(ee=typeof w=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(x!==Se||Q!==B)&&Qg(n,u,r,B),Qa=!1,Q=n.memoizedState,u.state=Q,Go(n,r,u,c),Ho();var ce=n.memoizedState;x!==Se||Q!==ce||Qa||e!==null&&e.dependencies!==null&&Jl(e.dependencies)?(typeof w=="function"&&(td(n,a,w,r),ce=n.memoizedState),(fe=Qa||Zg(n,a,fe,r,Q,ce,B)||e!==null&&e.dependencies!==null&&Jl(e.dependencies))?(ee||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(r,ce,B),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(r,ce,B)),typeof u.componentDidUpdate=="function"&&(n.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof u.componentDidUpdate!="function"||x===e.memoizedProps&&Q===e.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||x===e.memoizedProps&&Q===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=ce),u.props=r,u.state=ce,u.context=B,r=fe):(typeof u.componentDidUpdate!="function"||x===e.memoizedProps&&Q===e.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||x===e.memoizedProps&&Q===e.memoizedState||(n.flags|=1024),r=!1)}return u=r,Cs(e,n),r=(n.flags&128)!==0,u||r?(u=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:u.render(),n.flags|=1,e!==null&&r?(n.child=Gr(n,e.child,null,c),n.child=Gr(n,null,a,c)):An(e,n,a,c),n.memoizedState=u.state,e=n.child):e=Ea(e,n,c),e}function d0(e,n,a,r){return Or(),n.flags|=256,An(e,n,a,r),n.child}var sd={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function od(e){return{baseLanes:e,cachePool:tg()}}function ld(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=hi),e}function h0(e,n,a){var r=n.pendingProps,c=!1,u=(n.flags&128)!==0,x;if((x=u)||(x=e!==null&&e.memoizedState===null?!1:(Fn.current&2)!==0),x&&(c=!0,n.flags&=-129),x=(n.flags&32)!==0,n.flags&=-33,e===null){if(Mt){if(c?tr(n):nr(),(e=rn)?(e=Pv(e,Ti),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:qa!==null?{id:Wi,overflow:Yi}:null,retryLane:536870912,hydrationErrors:null},a=qm(e),a.return=n,n.child=a,Dn=n,rn=null)):e=null,e===null)throw Ya(n);return oh(e)?n.lanes=32:n.lanes=536870912,null}return u=r.children,r=r.fallback,c?(nr(),c=n.mode,u=xc({mode:"hidden",children:u},c),r=Ur(r,c,a,null),u.return=n,r.return=n,u.sibling=r,n.child=u,r=n.child,r.memoizedState=od(a),r.childLanes=ld(e,x,a),n.memoizedState=sd,Wo(null,r)):(tr(n),cd(n,u))}var w=e.memoizedState;if(w!==null){var B=w.dehydrated;if(B!==null)return IS(e,n,u,x,r,B,w,a)}return c?(nr(),c=r.fallback,u=n.mode,w=e.child,B=w.sibling,r=xa(w,{mode:"hidden",children:r.children}),r.subtreeFlags=w.subtreeFlags&1206910976,B!==null?c=xa(B,c):(c=Ur(c,u,a,null),c.flags|=2),c.return=n,r.return=n,r.sibling=c,n.child=r,Wo(null,r),r=n.child,c=e.child.memoizedState,c===null?c=od(a):(u=c.cachePool,u!==null?(w=yn._currentValue,u=u.parent!==w?{parent:w,pool:w}:u):u=tg(),c={baseLanes:c.baseLanes|a,cachePool:u}),r.memoizedState=c,r.childLanes=ld(e,x,a),n.memoizedState=sd,Wo(e.child,r)):(tr(n),a=e.child,e=a.sibling,a=xa(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,e!==null&&(x=n.deletions,x===null?(n.deletions=[e],n.flags|=16):x.push(e)),n.child=a,n.memoizedState=null,a)}function cd(e,n){return n=xc({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function xc(e,n){return e=$n(22,e,null,n),e.lanes=0,e}function _c(e,n,a){return Gr(n,e.child,null,a),e=cd(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function IS(e,n,a,r,c,u,x,w){if(a)return n.flags&256?(tr(n),n.flags&=-257,_c(e,n,w)):n.memoizedState!==null?(nr(),n.child=e.child,n.flags|=128,null):(nr(),u=c.fallback,x=n.mode,c=xc({mode:"visible",children:c.children},x),u=Ur(u,x,w,null),u.flags|=2,c.return=n,u.return=n,c.sibling=u,n.child=c,Gr(n,e.child,null,w),c=n.child,c.memoizedState=od(w),c.childLanes=ld(e,r,w),n.memoizedState=sd,Wo(null,c));if(tr(n),oh(u)){if(r=u.nextSibling&&u.nextSibling.dataset,r)var B=r.dgst;return r=B,r!==""&&(c=Error(s(419)),c.stack="",c.digest=r,Po({value:c,source:null,stack:null})),_c(e,n,w)}if(bn||Ir(e,n,w,!1),r=(w&e.childLanes)!==0,bn||r){if(er.current!==null)return _c(e,n,w);if(r=nn,r!==null&&(c=Va(r,w),c!==0&&c!==x.retryLane))throw x.retryLane=c,Lr(e,c),ii(r,e,c),ad;return sh(u)||Bc(),_c(e,n,w)}return sh(u)?(n.flags|=192,n.child=e.child,null):(e=x.treeContext,rn=wi(u.nextSibling),Dn=n,Mt=!0,Wa=null,Ti=!1,e!==null&&Km(n,e),n=cd(n,c.children),n.flags|=134221824,n)}function p0(e,n,a){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),Ql(e.return,n,a)}function m0(e){for(var n=null;e!==null;){var a=e.alternate;a!==null&&sc(a)===null&&(n=e),e=e.sibling}return n}function yc(e,n,a,r,c,u){var x=e.memoizedState;x===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:c,treeForkCount:u}:(x.isBackwards=n,x.rendering=null,x.renderingStartTime=0,x.last=r,x.tail=a,x.tailMode=c,x.treeForkCount=u)}function ud(e){var n=e.child;for(e.child=null;n!==null;){var a=n.sibling;n.sibling=e.child,e.child=n,n=a}}function fd(e,n,a){var r=n.pendingProps,c=r.revealOrder,u=r.tail;r=r.children;var x=Fn.current;if(n.flags&128)return Vo(n,x),null;var w=(x&2)!==0;if(w?(x=x&1|2,n.flags|=128):x&=1,Vo(n,x),c==="backwards"&&e!==null?(ud(e),An(e,n,r,a),ud(e)):An(e,n,r,a),r=Mt?Oo:0,!w&&e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&p0(e,a,n);else if(e.tag===19)p0(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(c){case"backwards":a=m0(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,ud(n)),yc(n,!0,c,null,u,r);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(e=c.alternate,e!==null&&sc(e)===null){n.child=c;break}e=c.sibling,c.sibling=a,a=c,c=e}yc(n,!0,a,null,u,r);break;case"together":yc(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=m0(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),yc(n,!1,c,a,u,r)}return n.child}function g0(e,n,a){var r=n.pendingProps;return Ka(n,n.type,r.value),An(e,n,r.children,a),n.child}function Ea(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),sr|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(Ir(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(s(153));if(n.child!==null){for(e=n.child,a=xa(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=xa(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function dd(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&Jl(e)))}function BS(e,n,a){switch(n.tag){case 3:yt(n,n.stateNode.containerInfo),Ka(n,yn,e.memoizedState.cache),Or();break;case 27:case 5:en(n);break;case 4:yt(n,n.stateNode.containerInfo);break;case 10:Ka(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Bf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return tr(n),n.flags|=128,null;r=Ir(e,n,a,!1);var c=n.child.childLanes;return r||(a&c)!==0?h0(e,n,a):(tr(n),e=Ea(e,n,a),e!==null?e.sibling:null)}tr(n);break;case 19:if(n.flags&128)return fd(e,n,a);if(c=(e.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Ir(e,n,a,!1),r=(a&n.childLanes)!==0),c){if(r)return fd(e,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),Vo(n,Fn.current),r)break;return null;case 22:return n.lanes=0,o0(e,n,a,n.pendingProps);case 24:Ka(n,yn,e.memoizedState.cache)}return Ea(e,n,a)}function v0(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)bn=!0;else{if(!dd(e,a)&&(n.flags&128)===0)return bn=!1,BS(e,n,a);bn=(e.flags&131072)!==0}else bn=!1,Mt&&(n.flags&1048576)!==0&&Ym(n,Oo,n.index);switch(n.lanes=0,n.tag){case 16:e:{var r=n.pendingProps;if(e=kr(n.elementType),n.type=e,typeof e=="function")_f(e)?(r=jr(e,r),n.tag=1,n=f0(null,n,e,r,a)):(n.tag=0,n=rd(null,n,e,r,a));else{if(e!=null){var c=e.$$typeof;if(c===W){n.tag=11,n=a0(null,n,e,r,a);break e}else if(c===ne){n.tag=14,n=r0(null,n,e,r,a);break e}else if(c===Z){n.tag=10,n.type=e,n=g0(null,n,a);break e}}throw n=we(e)||e,Error(s(306,n,""))}}return n;case 0:return rd(e,n,n.type,n.pendingProps,a);case 1:return r=n.type,c=jr(r,n.pendingProps),f0(e,n,r,c,a);case 3:e:{if(yt(n,n.stateNode.containerInfo),e===null)throw Error(s(387));r=n.pendingProps;var u=n.memoizedState;c=u.element,Lf(e,n),Go(n,r,null,a);var x=n.memoizedState;if(r=x.cache,Ka(n,yn,r),r!==u.cache&&Af(n,[yn],a,!0),Ho(),r=x.element,u.isDehydrated)if(u={element:r,isDehydrated:!1,cache:x.cache},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){n=d0(e,n,r,a);break e}else if(r!==c){c=bi(Error(s(424)),n),Po(c),n=d0(e,n,r,a);break e}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(rn=wi(e.firstChild),Dn=n,Mt=!0,Wa=null,Ti=!0,a=og(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Or(),r===c){n=Ea(e,n,a);break e}An(e,n,r,a)}n=n.child}return n;case 26:return Cs(e,n),e===null?(a=Gv(n.type,null,n.pendingProps,null))?n.memoizedState=a:Mt||(n.stateNode=Sv(n.type,n.pendingProps,ln.current,n)):n.memoizedState=Gv(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return en(n),e===null&&Mt&&(r=n.stateNode=Fv(n.type,n.pendingProps,ln.current),Dn=n,Ti=!0,c=rn,ur(n.type)?(lh=c,rn=wi(r.firstChild)):rn=c),An(e,n,n.pendingProps.children,a),Cs(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&Mt&&((c=r=rn)&&(r=Db(r,n.type,n.pendingProps,Ti),r!==null?(n.stateNode=r,Dn=n,rn=wi(r.firstChild),Ti=!1,c=!0):c=!1),c||Ya(n)),en(n),c=n.type,u=n.pendingProps,x=e!==null?e.memoizedProps:null,r=u.children,$d(c,u)?r=null:x!==null&&$d(c,x)&&(n.flags|=32),n.memoizedState!==null&&(c=kf(e,n,AS,null,null,a),qs._currentValue=c),Cs(e,n),An(e,n,r,a),n.child;case 6:return e===null&&Mt&&((e=a=rn)&&(a=Lb(a,n.pendingProps,Ti),a!==null?(n.stateNode=a,Dn=n,rn=null,e=!0):e=!1),e||Ya(n)),null;case 13:return h0(e,n,a);case 4:return yt(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=Gr(n,null,r,a):An(e,n,r,a),n.child;case 11:return a0(e,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,Cs(e,n),An(e,n,r,a),n.child;case 8:return An(e,n,n.pendingProps.children,a),n.child;case 12:return An(e,n,n.pendingProps.children,a),n.child;case 10:return g0(e,n,a);case 9:return c=n.type._context,r=n.pendingProps.children,Br(n),c=In(c),r=r(c),n.flags|=1,An(e,n,r,a),n.child;case 14:return r0(e,n,n.type,n.pendingProps,a);case 15:return s0(e,n,n.type,n.pendingProps,a);case 19:return fd(e,n,a);case 31:return PS(e,n,a);case 22:return o0(e,n,a,n.pendingProps);case 24:return Br(n),r=In(yn),e===null?(c=Rf(),c===null&&(c=nn,u=wf(),c.pooledCache=u,u.refCount++,u!==null&&(c.pooledCacheLanes|=a),c=u),n.memoizedState={parent:r,cache:c},Df(n),Ka(n,yn,c)):((e.lanes&a)!==0&&(Lf(e,n),Go(n,null,null,a),Ho()),c=e.memoizedState,u=n.memoizedState,c.parent!==r?(c={parent:r,cache:r},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),Ka(n,yn,r)):(r=u.cache,Ka(n,yn,r),r!==c.cache&&Af(n,[yn],a,!0))),An(e,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=e===null?18882560:18874368:Mt&&Kl(n),e!==null&&e.memoizedProps.name!==r.name?n.flags|=4194816:Cs(e,n),An(e,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Ta(e){e.flags|=4}function hd(e,n,a,r,c){var u;if((u=(e.mode&32)!==0)&&(u=a===null?qv(n,r):qv(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),u){if(e.flags|=16777216,(c&335544128)===c)if(e.stateNode.complete)e.flags|=8192;else if(J0())e.flags|=8192;else throw Hr=nc,Nf}else e.flags&=-16777217}function x0(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Wv(n))if(J0())e.flags|=8192;else throw Hr=nc,Nf}function Sc(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?ss():536870912,e.lanes|=n,Us|=n)}function Yo(e,n){if(!Mt)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null}}function sn(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,r=0;if(n)for(var c=e.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags&1206910976,r|=c.flags&1206910976,c.return=e,c=c.sibling;else for(c=e.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags,r|=c.flags,c.return=e,c=c.sibling;return e.subtreeFlags|=r,e.childLanes=a,n}function FS(e,n,a){var r=n.pendingProps;switch(bf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return sn(n),null;case 1:return sn(n),null;case 3:return a=n.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),Sa(yn),Y(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(Ss(n)?Ta(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Ef())),sn(n),null;case 26:var c=n.type,u=n.memoizedState;return e===null?(Ta(n),u!==null?(sn(n),x0(n,u)):(sn(n),hd(n,c,null,r,a))):u?u!==e.memoizedState?(Ta(n),sn(n),x0(n,u)):(sn(n),n.flags&=-16777217):(e=e.memoizedProps,e!==r&&Ta(n),sn(n),hd(n,c,e,r,a)),null;case 27:if(Tt(n),a=ln.current,c=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&Ta(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return sn(n),n.subtreeFlags&=-33554433,null}e=At.current,Ss(n)?Zm(n):(e=Fv(c,r,a),n.stateNode=e,Ta(n))}return sn(n),n.subtreeFlags&=-33554433,null;case 5:if(Tt(n),c=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&Ta(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return sn(n),n.subtreeFlags&=-33554433,null}if(u=At.current,Ss(n))Zm(n);else{var x=rl(ln.current);switch(u){case 1:u=x.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:u=x.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":u=x.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":u=x.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":u=x.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof r.is=="string"?x.createElement("select",{is:r.is}):x.createElement("select"),r.multiple?u.multiple=!0:r.size&&(u.size=r.size);break;default:u=typeof r.is=="string"?x.createElement(c,{is:r.is}):x.createElement(c)}}u[Tn]=n,u[Pn]=r;e:for(x=n.child;x!==null;){if(x.tag===5||x.tag===6)u.appendChild(x.stateNode);else if(x.tag!==4&&x.tag!==27&&x.child!==null){x.child.return=x,x=x.child;continue}if(x===n)break e;for(;x.sibling===null;){if(x.return===null||x.return===n)break e;x=x.return}x.sibling.return=x.return,x=x.sibling}n.stateNode=u;e:switch(kn(u,c,r),c){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}r&&Ta(n)}}return sn(n),n.subtreeFlags&=-33554433,hd(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==r&&Ta(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(e=ln.current,Ss(n)){if(e=n.stateNode,a=n.memoizedProps,r=null,c=Dn,c!==null)switch(c.tag){case 27:case 5:r=c.memoizedProps}e[Tn]=n,e=!!(e.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||vv(e.nodeValue,a)),e||Ya(n,!0)}else e=rl(e).createTextNode(r),e[Tn]=n,n.stateNode=e}return sn(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(r=Ss(n),a!==null){if(e===null){if(!r)throw Error(s(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(557));e[Tn]=n}else Or(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;sn(n),e=!1}else a=Ef(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(ui(n),n):(ui(n),null);if((n.flags&128)!==0)throw Error(s(558))}return sn(n),null;case 13:if(r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(c=Ss(n),r!==null&&r.dehydrated!==null){if(e===null){if(!c)throw Error(s(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(s(317));c[Tn]=n}else Or(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;sn(n),c=!1}else c=Ef(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(ui(n),n):(ui(n),null)}return ui(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,e=e!==null&&e.memoizedState!==null,a&&(r=n.child,c=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(c=r.alternate.memoizedState.cachePool.pool),u=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(u=r.memoizedState.cachePool.pool),u!==c&&(r.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),Sc(n,n.updateQueue),sn(n),null);case 4:return Y(),e===null&&Yd(n.stateNode.containerInfo),n.flags|=67108864,sn(n),null;case 10:return Sa(n.type),sn(n),null;case 19:if(Ff(n),r=n.memoizedState,r===null)return sn(n),null;if(c=(n.flags&128)!==0,u=r.rendering,u===null)if(c)Yo(r,!1);else{if(gn!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(u=sc(e),u!==null){for(n.flags|=128,Yo(r,!1),e=u.updateQueue,n.updateQueue=e,Sc(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)Xm(a,e),a=a.sibling;return Vo(n,Fn.current&1|2),Mt&&_a(n,r.treeForkCount),n.child}e=e.sibling}r.tail!==null&&pe()>Uc&&(n.flags|=128,c=!0,Yo(r,!1),n.lanes=4194304)}else{if(!c)if(e=sc(u),e!==null){if(n.flags|=128,c=!0,e=e.updateQueue,n.updateQueue=e,Sc(n,e),Yo(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!u.alternate&&!Mt)return sn(n),null}else 2*pe()-r.renderingStartTime>Uc&&a!==536870912&&(n.flags|=128,c=!0,Yo(r,!1),n.lanes=4194304);r.isBackwards?(u.sibling=n.child,n.child=u):(e=r.last,e!==null?e.sibling=u:n.child=u,r.last=u)}if(r.tail!==null){e=r.tail;e:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=pe(),e.sibling=null,u=Fn.current,u=c?u&1|2:u&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||Mt?Vo(n,u):(a=u,rt(Bn,n),rt(Fn,a),Vn===null&&(Vn=n)),Mt&&_a(n,r.treeForkCount),e}return sn(n),null;case 22:case 23:return ui(n),If(),r=n.memoizedState!==null,e!==null?e.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(sn(n),n.subtreeFlags&6&&(n.flags|=8192)):sn(n),a=n.updateQueue,a!==null&&Sc(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),e!==null&&Bt(zr),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Sa(yn),sn(n),null;case 25:return null;case 30:return n.flags|=33554432,sn(n),null}throw Error(s(156,n.tag))}function zS(e,n){switch(bf(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Sa(yn),Y(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return Tt(n),null;case 31:if(n.memoizedState!==null){if(ui(n),n.alternate===null)throw Error(s(340));Or()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(ui(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Or()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return Ff(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return Y(),null;case 10:return Sa(n.type),null;case 22:case 23:return ui(n),If(),e!==null&&Bt(zr),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Sa(yn),null;case 25:return null;default:return null}}function _0(e,n){switch(bf(n),n.tag){case 3:Sa(yn),Y();break;case 26:case 27:case 5:Tt(n);break;case 4:Y();break;case 31:n.memoizedState!==null&&ui(n);break;case 13:ui(n);break;case 19:Ff(n);break;case 10:Sa(n.type);break;case 22:case 23:ui(n),If(),e!==null&&Bt(zr);break;case 24:Sa(yn)}}function Ko(e,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var c=r.next;a=c;do{if((a.tag&e)===e){r=void 0;var u=a.create,x=a.inst;r=u(),x.destroy=r}a=a.next}while(a!==c)}}catch(w){Qt(n,n.return,w)}}function ir(e,n,a){try{var r=n.updateQueue,c=r!==null?r.lastEffect:null;if(c!==null){var u=c.next;r=u;do{if((r.tag&e)===e){var x=r.inst,w=x.destroy;if(w!==void 0){x.destroy=void 0,c=n;var B=a,ee=w;try{ee()}catch(fe){Qt(c,B,fe)}}}r=r.next}while(r!==u)}}catch(fe){Qt(n,n.return,fe)}}function y0(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{cg(n,a)}catch(r){Qt(e,e.return,r)}}}function S0(e,n,a){a.props=jr(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(r){Qt(e,n,r)}}function Ki(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var c=e.stateNode,u=ga(e.memoizedProps,c);(c.ref===null||c.ref.name!==u)&&(c.ref=Cv(u)),r=c.ref;break;case 7:if(e.stateNode===null){var x=new mi(e);g(e.child,!1,Rb,x,void 0,void 0),e.stateNode=x}r=e.stateNode;break;default:r=e.stateNode}typeof a=="function"?e.refCleanup=a(r):a.current=r}}catch(w){Qt(e,n,w)}}function zn(e,n){var a=e.ref,r=e.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(c){Qt(e,n,c)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){Qt(e,n,c)}else a.current=null}function bc(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Ov(e.stateNode,n[a])}function b0(e){for(var n=e.return;n!==null&&(md(n)&&Ov(e.stateNode,n.stateNode),!pd(n));)n=n.return}function Zo(e){for(var n=e.return;n!==null&&(md(n)&&Nb(e.stateNode,n.stateNode),!pd(n));)n=n.return}function pd(e){return e.tag===5||e.tag===3||e.tag===27}function md(e){return e&&e.tag===7&&e.stateNode!==null}function gd(e){var n=e.type,a=e.memoizedProps,r=e.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break e;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(c){Qt(e,e.return,c)}}function vd(e,n,a){try{var r=e.stateNode;fb(r,e.type,a,n),r[Pn]=n}catch(c){Qt(e,e.return,c)}}function M0(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&ur(e.type)||e.tag===4}function xd(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||M0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&ur(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function _d(e,n,a,r){var c=e.tag;if(c===5||c===6)c=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=qi)),bc(e,r),ct=!0;else if(c!==4&&(c===27&&(bc(e,r),r=null,ur(e.type)&&(a=e.stateNode,n=null)),e=e.child,e!==null))for(_d(e,n,a,r),e=e.sibling;e!==null;)_d(e,n,a,r),e=e.sibling}function Mc(e,n,a,r){var c=e.tag;if(c===5||c===6)c=e.stateNode,n?a.insertBefore(c,n):a.appendChild(c),bc(e,r),ct=!0;else if(c!==4&&(c===27&&(bc(e,r),r=null,ur(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(Mc(e,n,a,r),e=e.sibling;e!==null;)Mc(e,n,a,r),e=e.sibling}function E0(e){var n=e.stateNode,a=e.memoizedProps;try{for(var r=e.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);kn(n,r,a),n[Tn]=e,n[Pn]=a}catch(u){Qt(e,e.return,u)}}var Ec=!1,fi=null;function T0(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Ec=!0)}var Zi=null;function A0(){var e=Zi;return Zi=null,e}var ei=0;function Rs(e,n,a,r,c){return ei=0,w0(e.child,n,a,r,c)}function w0(e,n,a,r,c){for(var u=!1;e!==null;){if(e.tag===5){var x=e.stateNode;if(r!==null){var w=nh(x);r.push(w),w.view&&(u=!0)}else u||nh(x).view&&(u=!0);Ec=!0,Av(x,ei===0?n:n+"_"+ei,a),ei++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&c||w0(e.child,n,a,r,c)&&(u=!0));e=e.sibling}return u}function Qi(e,n){for(;e!==null;)e.tag===5?wv(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||Qi(e.child,n)),e=e.sibling}function Tc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Tc(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=va(n.default,n.share),n!=="none"&&(Rs(e,a,n,null,!1)||Qi(e.child,!1))}e=e.sibling}}function yd(e,n){if(e.tag===30){var a=e.stateNode,r=e.memoizedProps,c=ga(r,a),u=va(r.default,a.paired?r.share:r.enter);u!=="none"?Rs(e,c,u,null,!1)?(Tc(e),a.paired||n||Bs(e,r.onEnter)):Qi(e.child,!1):Tc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)yd(e,n),e=e.sibling;else Tc(e)}function Sd(e){if(fi!==null&&fi.size!==0){var n=fi;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var c=n.get(r);if(c!==void 0){var u=va(a.default,a.share);if(u!=="none"&&(Rs(e,r,u,null,!1)?(u=e.stateNode,c.paired=u,u.paired=c,Bs(e,a.onShare)):Qi(e.child,!1)),n.delete(r),n.size===0)break}}}Sd(e)}e=e.sibling}}}function bd(e){if(e.tag===30){var n=e.memoizedProps,a=ga(n,e.stateNode),r=fi!==null?fi.get(a):void 0,c=va(n.default,r!==void 0?n.share:n.exit);c!=="none"&&(Rs(e,a,c,null,!1)?r!==void 0?(c=e.stateNode,r.paired=c,c.paired=r,fi.delete(a),Bs(e,n.onShare)):Bs(e,n.onExit):Qi(e.child,!1)),fi!==null&&Sd(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)bd(e),e=e.sibling;else fi!==null&&Sd(e)}function C0(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=ga(n,e.stateNode);n=va(n.default,n.update),e.flags&=-5,n!=="none"&&Rs(e,a,n,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&C0(e);e=e.sibling}}function Md(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.stateNode;n.paired!==null&&(n.paired=null,Qi(e.child,!1))}Md(e)}e=e.sibling}}function Ac(e){if(e.tag===30)e.stateNode.paired=null,Qi(e.child,!1),Md(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Ac(e),e=e.sibling;else Md(e)}function R0(e){for(e=e.child;e!==null;)e.tag===30?Qi(e.child,!1):(e.subtreeFlags&33554432)!==0&&R0(e),e=e.sibling}function Ed(e,n,a,r,c,u,x){for(var w=!1;n!==null;){if(n.tag===5){var B=n.stateNode;if(u!==null&&ei<u.length){var ee=u[ei],fe=nh(B);(ee.view||fe.view)&&(w=!0);var Se;if(Se=(e.flags&4)===0)if(fe.clip)Se=!0;else{Se=ee.rect;var Q=fe.rect;Se=Se.y!==Q.y||Se.x!==Q.x||Se.height!==Q.height||Se.width!==Q.width}Se&&(e.flags|=4),fe.abs?fe=!ee.abs:(ee=ee.rect,fe=fe.rect,fe=ee.height!==fe.height||ee.width!==fe.width),fe&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Av(B,ei===0?a:a+"_"+ei,c),w&&(e.flags&4)!==0||(Zi===null&&(Zi=[]),Zi.push(B,ei===0?r:r+"_"+ei,n.memoizedProps)),ei++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&x?e.flags|=n.flags&32:Ed(e,n.child,a,r,c,u,x)&&(w=!0));n=n.sibling}return w}function N0(e,n){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,r=e.stateNode,c=ga(a,r),u=va(a.default,a.update),x;x=e.memoizedState,e.memoizedState=null,r=e;var w=e.child;ei=0,c=Ed(r,w,c,c,u,x,!1),(e.flags&4)!==0&&c&&Bs(e,a.onUpdate)}else(e.subtreeFlags&33554432)!==0&&N0(e);e=e.sibling}}var Ln=!1,Yt=!1,Ji=!1,Td=!1,D0=typeof WeakSet=="function"?WeakSet:Set,Un=null,$i=!1,Qo=!1,wc=!1,Ad=!1;function kS(e,n,a){if(e=e.containerInfo,Qd=Ws,e=Pm(e),df(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var c=r.getSelection&&r.getSelection();if(c&&c.rangeCount!==0){r=c.anchorNode;var u=c.anchorOffset,x=c.focusNode;c=c.focusOffset;try{r.nodeType,x.nodeType}catch{r=null;break e}var w=0,B=-1,ee=-1,fe=0,Se=0,Q=e,ce=null;t:for(;;){for(var He;Q!==r||u!==0&&Q.nodeType!==3||(B=w+u),Q!==x||c!==0&&Q.nodeType!==3||(ee=w+c),Q.nodeType===3&&(w+=Q.nodeValue.length),(He=Q.firstChild)!==null;)ce=Q,Q=He;for(;;){if(Q===e)break t;if(ce===r&&++fe===u&&(B=w),ce===x&&++Se===c&&(ee=w),(He=Q.nextSibling)!==null)break;Q=ce,ce=Q.parentNode}Q=He}r=B===-1||ee===-1?null:{start:B,end:ee}}else r=null}r=r||{start:0,end:0}}else r=null;for(Jd={focusedElem:e,selectionRange:r},Ws=!1,a=(a&335544064)===a,Un=n,n=a?9270:1024;Un!==null;){if(e=Un,a&&(r=e.deletions,r!==null))for(u=0;u<r.length;u++)a&&bd(r[u]);if(e.alternate===null&&(e.flags&2)!==0)a&&T0(e),Cc(a);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&bd(r),Cc(a);continue}else if(r!==null&&r.memoizedState!==null){a&&T0(e),Cc(a);continue}}r=e.child,(e.subtreeFlags&n)!==0&&r!==null?(r.return=e,Un=r):(a&&C0(e),Cc(a))}}fi=null}function Cc(e){for(;Un!==null;){var n=Un,a=e,r=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&r!==null){a=void 0,c=r.memoizedProps,r=r.memoizedState;var u=n.stateNode;try{var x=jr(n.type,c);a=u.getSnapshotBeforeUpdate(x,r),u.__reactInternalSnapshotBeforeUpdate=a}catch(w){Qt(n,n.return,w)}}break;case 3:if((c&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)rh(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":rh(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=ga(r.memoizedProps,r.stateNode),c=n.memoizedProps,c=va(c.default,c.update),c!=="none"&&Rs(r,a,c,r.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,Un=r;break}Un=n.return}}function L0(e,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:ea(e,a),r&4&&Ko(5,a);break;case 1:if(ea(e,a),r&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(x){Qt(a,a.return,x)}else{var c=jr(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(c,n,e.__reactInternalSnapshotBeforeUpdate)}catch(x){Qt(a,a.return,x)}}r&64&&y0(a),r&512&&Ki(a,a.return);break;case 3:if(ea(e,a),r&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{cg(e,n)}catch(x){Qt(a,a.return,x)}}break;case 27:n===null&&r&4&&E0(a);case 26:case 5:ea(e,a),n===null&&r&4&&gd(a),r&512&&Ki(a,a.return);break;case 12:ea(e,a);break;case 31:ea(e,a),r&4&&I0(e,a);break;case 13:ea(e,a),r&4&&B0(e,a),r&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=JS.bind(null,a),Ub(e,a))));break;case 22:if(r=a.memoizedState!==null||Ln,!r){var u=n!==null&&n.memoizedState!==null||Yt;n=Ln,c=Yt,Ln=r,(Yt=u)&&!c?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Fi(e,a,r)):ea(e,a),Ln=n,Yt=c}break;case 30:ea(e,a),r&512&&Ki(a,a.return);break;case 7:r&512&&Ki(a,a.return);default:ea(e,a)}}function wd(e,n){for(e=e.child;e!==null;)U0(e,n),e=e.sibling}function U0(e,n){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var c=e.stateNode,u=e.memoizedProps.style,x=u!=null&&u.hasOwnProperty("display")?u.display:null;c.style.display=x==null||typeof x=="boolean"?"":(""+x).trim()}}catch(B){Qt(e,e.return,B)}Cd(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,ct=!0}catch(B){Qt(e,e.return,B)}break;case 18:try{var w=e.stateNode;n?Tv(w,!0):Tv(e.stateNode,!1)}catch(B){Qt(e,e.return,B)}break;case 22:case 23:e.memoizedState===null&&wd(e,n);break;default:wd(e,n)}}function Cd(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var a=e,r=n;switch(a.tag){case 4:U0(a,r);break e;case 22:a.memoizedState===null&&Cd(a,r);break e;default:Cd(a,r)}}e=e.sibling}}function O0(e){var n=e.alternate;n!==null&&(e.alternate=null,O0(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&De(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var cn=null,ti=!1;function Ii(e,n,a){for(a=a.child;a!==null;)P0(e,n,a),a=a.sibling}function P0(e,n,a){if(at&&typeof at.onCommitFiberUnmount=="function")try{at.onCommitFiberUnmount($e,a)}catch{}switch(a.tag){case 26:Yt||zn(a,n),Ii(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Yt&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Yt||zn(a,n),Zo(a);var r=cn,c=ti;ur(a.type)&&(cn=a.stateNode,ti=!1),Ii(e,n,a),zv(a.stateNode,a.type,a.memoizedProps),cn=r,ti=c;break;case 5:Yt||zn(a,n),Zo(a);case 6:if(a.tag===6&&Zo(a),r=cn,c=ti,cn=null,Ii(e,n,a),cn=r,ti=c,cn!==null)if(ti)try{(cn.nodeType===9?cn.body:cn.nodeName==="HTML"?cn.ownerDocument.body:cn).removeChild(a.stateNode),ct=!0}catch(u){Qt(a,n,u)}else try{cn.removeChild(a.stateNode),ct=!0}catch(u){Qt(a,n,u)}break;case 18:cn!==null&&(ti?(e=cn,Ev(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),Ys(e)):Ev(cn,a.stateNode));break;case 4:r=cn,c=ti,cn=a.stateNode.containerInfo,ti=!0,Ii(e,n,a),cn=r,ti=c;break;case 0:case 11:case 14:case 15:ir(2,a,n),Yt||ir(4,a,n),Ii(e,n,a);break;case 1:Yt||(zn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&S0(a,n,r)),Ii(e,n,a);break;case 21:Ii(e,n,a);break;case 22:Yt=(r=Yt)||a.memoizedState!==null,Ii(e,n,a),Yt=r;break;case 30:zn(a,n),Ii(e,n,a);break;case 7:Yt||zn(a,n),Ii(e,n,a);break;default:Ii(e,n,a)}}function I0(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Ys(e)}catch(a){Qt(n,n.return,a)}}}function B0(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Ys(e)}catch(a){Qt(n,n.return,a)}}function HS(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new D0),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new D0),n;default:throw Error(s(435,e.tag))}}function Rc(e,n){var a=HS(e);n.forEach(function(r){if(!a.has(r)){a.add(r);var c=$S.bind(null,e,r);r.then(c,c)}})}function Yn(e,n,a){var r=n.deletions;if(r!==null)for(var c=0;c<r.length;c++){var u=r[c],x=e,w=n,B=w;e:for(;B!==null;){switch(B.tag){case 27:if(ur(B.type)){cn=B.stateNode,ti=!1;break e}break;case 5:cn=B.stateNode,ti=!1;break e;case 3:case 4:cn=B.stateNode.containerInfo,ti=!0;break e}B=B.return}if(cn===null)throw Error(s(160));P0(x,w,u),cn=null,ti=!1,x=u.alternate,x!==null&&(x.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)F0(n,e,a),n=n.sibling}var Bi=null;function F0(e,n,a){var r=e.alternate,c=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(c&4&&(r=e.updateQueue,r=r!==null?r.events:null,r!==null))for(var u=0;u<r.length;u++){var x=r[u];x.ref.impl=x.nextImpl}Yn(n,e,a),Kn(e),c&4&&(ir(3,e,e.return),Ko(3,e),ir(5,e,e.return));break;case 1:Yn(n,e,a),Kn(e),c&512&&(Yt||r===null||zn(r,r.return)),c&64&&Ln&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(u=Bi,Yn(n,e,a),Kn(e),c&512&&(Yt||r===null||zn(r,r.return)),c&4)if(c=r!==null?r.memoizedState:null,a=e.memoizedState,r===null)if(a===null)if(e.stateNode===null)if(Ln)e.stateNode=Sv(e.type,e.memoizedProps,n.containerInfo,e);else{e:{n=e.type,a=e.memoizedProps,c=u.ownerDocument||u;t:switch(n){case"title":r=c.getElementsByTagName("title")[0],(!r||r[Ne]||r[Tn]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=c.createElement(n),c.head.insertBefore(r,c.querySelector("head > title"))),kn(r,n,a),r[Tn]=e,Fe(r),n=r;break e;case"link":if(u=Xv("link","href",c).get(n+(a.href||""))){for(x=0;x<u.length;x++)if(r=u[x],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){u.splice(x,1);break t}}r=c.createElement(n),kn(r,n,a),c.head.appendChild(r);break;case"meta":if(u=Xv("meta","content",c).get(n+(a.content||""))){for(x=0;x<u.length;x++)if(r=u[x],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){u.splice(x,1);break t}}r=c.createElement(n),kn(r,n,a),c.head.appendChild(r);break;default:throw Error(s(468,n))}r[Tn]=e,Fe(r),n=r}e.stateNode=n}else Ln||dh(u,e.type,e.stateNode);else e.stateNode=jv(u,a,e.memoizedProps);else c!==a?(c===null?(n=r.stateNode,n===null||Yt||n.parentNode.removeChild(n)):c.count--,a===null?Ln||dh(u,e.type,e.stateNode):jv(u,a,e.memoizedProps)):a===null&&e.stateNode!==null&&vd(e,e.memoizedProps,r.memoizedProps);break;case 27:Yn(n,e,a),Kn(e),c&512&&(Yt||r===null||zn(r,r.return)),r!==null&&c&4&&vd(e,e.memoizedProps,r.memoizedProps);break;case 5:if(u=Ji,Ji=!1,Yn(n,e,a),Ji=u,Kn(e),c&512&&(Yt||r===null||zn(r,r.return)),e.flags&32){n=e.stateNode;try{fs(n,""),ct=!0}catch(fe){Qt(e,e.return,fe)}}c&4&&e.stateNode!=null&&(n=e.memoizedProps,vd(e,n,r!==null?r.memoizedProps:n)),c&1024&&(Td=!0);break;case 6:if(Yn(n,e,a),Kn(e),c&4){if(e.stateNode===null)throw Error(s(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n,ct=!0}catch(fe){Qt(e,e.return,fe)}}break;case 3:if(ct=!1,jc=null,u=Bi,Bi=sl(n.containerInfo),Yn(n,e,a),Bi=u,Kn(e),c&4&&r!==null&&r.memoizedState.isDehydrated)try{Ys(n.containerInfo)}catch(fe){Qt(e,e.return,fe)}Td&&(Td=!1,z0(e)),ct=!1;break;case 4:c=Ji,Ji=Ln,r=Rr(),u=Bi,Bi=sl(e.stateNode.containerInfo),Yn(n,e,a),Kn(e),Bi=u,ct&&Qo&&(wc=!0),ct=r,Ji=c;break;case 12:Yn(n,e,a),Kn(e);break;case 31:Yn(n,e,a),Kn(e),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Rc(e,n)));break;case 13:Yn(n,e,a),Kn(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Lc=pe()),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Rc(e,n)));break;case 22:u=e.memoizedState!==null,x=r!==null&&r.memoizedState!==null;var w=Ln,B=Yt,ee=Ji;Ln=w||u,Ji=ee||u,Yt=B||x,Yn(n,e,a),Yt=B,Ji=ee,Ln=w,Kn(e),c&8192&&(n=e.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,!u||r===null||x||Ln||Yt||(n=x||Yt,a=Ln,r=Yt,Ln=u||Ln,Yt=n,ar(e,2),Ln=a,Yt=r),!u&&Ji||wd(e,u)),c&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Rc(e,a))));break;case 19:Yn(n,e,a),Kn(e),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Rc(e,n)));break;case 30:c&512&&(Yt||r===null||zn(r,r.return)),c=Rr(),u=Qo,x=(a&335544064)===a,w=e.memoizedProps,Qo=x&&va(w.default,w.update)!=="none",Yn(n,e,a),Kn(e),x&&r!==null&&ct&&(e.flags|=4),Qo=u,ct=c;break;case 21:break;case 7:c&512&&(Yt||r===null||zn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Yn(n,e,a),Kn(e)}}function Kn(e){var n=e.flags;if(n&2){try{for(var a,r=e.return;r!==null;){if(M0(r)){a=r;break}r=r.return}r=null;for(var c=e.return;c!==null;){if(md(c)){var u=c.stateNode;r===null?r=[u]:r.push(u)}if(pd(c))break;c=c.return}var x=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var w=a.stateNode,B=xd(e);Mc(e,B,w,x);break;case 5:var ee=a.stateNode;a.flags&32&&(fs(ee,""),a.flags&=-33);var fe=xd(e);Mc(e,fe,ee,x);break;case 3:case 4:var Se=a.stateNode.containerInfo,Q=xd(e);_d(e,Q,Se,x);break;default:throw Error(s(161))}}catch(ce){Qt(e,e.return,ce)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function z0(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;z0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Ws=!0,n.reset(),Ws=!1),e=e.sibling}}function Ns(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)k0(n,e),n=n.sibling;else N0(n)}function k0(e,n){var a=e.alternate;if(a===null)yd(e,!1);else switch(e.tag){case 3:if(Ad=$i=!1,A0(),Ns(n,e),!$i&&!wc){if(e=Zi,e!==null)for(var r=0;r<e.length;r+=3){a=e[r];var c=e[r+1];wv(a,e[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Ad=!0}Zi=null;break;case 5:Ns(n,e);break;case 4:r=$i,$i=!1,Ns(n,e),$i&&(wc=!0),$i=r;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?yd(e,!1):Ns(n,e));break;case 30:r=$i,c=A0(),$i=!1,Ns(n,e),$i&&(e.flags|=4);var u=e.memoizedProps,x=e.stateNode;n=ga(u,x),x=ga(a.memoizedProps,x);var w=va(u.default,u.update);w==="none"?n=!1:(u=a.memoizedState,a.memoizedState=null,a=e.child,ei=0,n=Ed(e,a,n,x,w,u,!0),ei!==(u===null?0:u.length)&&(e.flags|=32)),(e.flags&4)!==0&&n?(Bs(e,e.memoizedProps.onUpdate),Zi=c):c!==null&&(c.push.apply(c,Zi),Zi=c),$i=(e.flags&32)!==0?!0:r;break;default:Ns(n,e)}}function ea(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)L0(e,n.alternate,n),n=n.sibling}function ar(e,n){for(e=e.child;e!==null;){var a=e,r=n;switch(a.tag){case 0:case 11:case 14:case 15:ir(4,a,a.return),ar(a,r);break;case 1:zn(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&S0(a,a.return,c),ar(a,r);break;case 27:(r&2)!==0&&zv(a.stateNode,a.type,a.memoizedProps);case 5:zn(a,a.return),a.tag!==5&&a.tag!==27||Zo(a),ar(a,r);break;case 6:Zo(a);break;case 26:zn(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||Yt||c.parentNode.removeChild(c),ar(a,r);break;case 22:a.memoizedState===null&&ar(a,r);break;case 30:zn(a,a.return),ar(a,r);break;case 7:zn(a,a.return);default:ar(a,r)}e=e.sibling}}function Fi(e,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,c=e,u=n,x=u.flags,w=(a&1)!==0;switch(u.tag){case 0:case 11:case 15:Fi(c,u,a),Ko(4,u);break;case 1:if(Fi(c,u,a),r=u,c=r.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(fe){Qt(r,r.return,fe)}if(r=u,c=r.updateQueue,c!==null){var B=r.stateNode;try{var ee=c.shared.hiddenCallbacks;if(ee!==null)for(c.shared.hiddenCallbacks=null,c=0;c<ee.length;c++)lg(ee[c],B)}catch(fe){Qt(r,r.return,fe)}}w&&x&64&&y0(u),Ki(u,u.return);break;case 27:(a&2)!==0&&E0(u);case 5:u.tag!==5&&u.tag!==27||b0(u),Fi(c,u,a),w&&r===null&&x&4&&gd(u),Ki(u,u.return);break;case 6:b0(u);break;case 26:B=u.stateNode,u.memoizedState!==null||B===null||Ln||dh(sl(B.ownerDocument),u.type,B),Fi(c,u,a),w&&r===null&&x&4&&gd(u),Ki(u,u.return);break;case 12:Fi(c,u,a);break;case 31:Fi(c,u,a),w&&x&4&&I0(c,u);break;case 13:Fi(c,u,a),w&&x&4&&B0(c,u);break;case 22:u.memoizedState===null&&Fi(c,u,a),Ki(u,u.return);break;case 30:Fi(c,u,a),Ki(u,u.return);break;case 7:Ki(u,u.return);default:Fi(c,u,a)}n=n.sibling}}function Rd(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Io(a))}function Nd(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Io(e))}function Ai(e,n,a,r){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)H0(e,n,a,r),n=n.sibling;else c&&R0(n)}function H0(e,n,a,r){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Ac(n);var u=n.flags;switch(n.tag){case 0:case 11:case 15:Ai(e,n,a,r),u&2048&&Ko(9,n);break;case 1:Ai(e,n,a,r);break;case 3:Ai(e,n,a,r),c&&Ad&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),u&2048&&(u=null,n.alternate!==null&&(u=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==u&&(n.refCount++,u!=null&&Io(u)));break;case 12:if(u&2048){Ai(e,n,a,r),u=n.stateNode;try{var x=n.memoizedProps,w=x.id,B=x.onPostCommit;typeof B=="function"&&B(w,n.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(ee){Qt(n,n.return,ee)}}else Ai(e,n,a,r);break;case 31:Ai(e,n,a,r);break;case 13:Ai(e,n,a,r);break;case 23:break;case 22:x=n.stateNode,w=n.alternate,n.memoizedState!==null?(c&&w!==null&&w.memoizedState===null&&Ac(w),x._visibility&2?Ai(e,n,a,r):Jo(e,n)):(c&&w!==null&&w.memoizedState!==null&&Ac(n),x._visibility&2?Ai(e,n,a,r):(x._visibility|=2,Ds(e,n,a,r,(n.subtreeFlags&10256)!==0||!1))),u&2048&&Rd(w,n);break;case 24:Ai(e,n,a,r),u&2048&&Nd(n.alternate,n);break;case 30:c&&(u=n.alternate,u!==null&&(Qi(u.child,!0),Qi(n.child,!0))),Ai(e,n,a,r);break;default:Ai(e,n,a,r)}}function Ds(e,n,a,r,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var u=e,x=n,w=a,B=r,ee=x.flags;switch(x.tag){case 0:case 11:case 15:Ds(u,x,w,B,c),Ko(8,x);break;case 23:break;case 22:var fe=x.stateNode;x.memoizedState!==null?fe._visibility&2?Ds(u,x,w,B,c):Jo(u,x):(fe._visibility|=2,Ds(u,x,w,B,c)),c&&ee&2048&&Rd(x.alternate,x);break;case 24:Ds(u,x,w,B,c),c&&ee&2048&&Nd(x.alternate,x);break;default:Ds(u,x,w,B,c)}n=n.sibling}}function Jo(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,r=n,c=r.flags;switch(r.tag){case 22:Jo(a,r),c&2048&&Rd(r.alternate,r);break;case 24:Jo(a,r),c&2048&&Nd(r.alternate,r);break;default:Jo(a,r)}n=n.sibling}}var Xr=8192;function qr(e,n,a){if(e.subtreeFlags&Xr)for(e=e.child;e!==null;)G0(e,n,a),e=e.sibling}function G0(e,n,a){switch(e.tag){case 26:qr(e,n,a),e.flags&Xr&&(e.memoizedState!==null?Wb(a,Bi,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&Kv(a,e)));break;case 5:qr(e,n,a),e.flags&Xr&&(e=e.stateNode,(n&335544128)===n&&Kv(a,e));break;case 3:case 4:var r=Bi;Bi=sl(e.stateNode.containerInfo),qr(e,n,a),Bi=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Xr,Xr=16777216,qr(e,n,a),Xr=r):qr(e,n,a));break;case 30:if((e.flags&Xr)!==0&&(r=e.memoizedProps.name,r!=null&&r!=="auto")){var c=e.stateNode;c.paired=null,fi===null&&(fi=new Map),fi.set(r,c)}qr(e,n,a);break;default:qr(e,n,a)}}function V0(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function $o(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Un=r,X0(r,e)}V0(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)j0(e),e=e.sibling}function j0(e){switch(e.tag){case 0:case 11:case 15:$o(e),e.flags&2048&&ir(9,e,e.return);break;case 3:$o(e);break;case 12:$o(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Nc(e)):$o(e);break;default:$o(e)}}function Nc(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Un=r,X0(r,e)}V0(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:ir(8,n,n.return),Nc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Nc(n));break;default:Nc(n)}e=e.sibling}}function X0(e,n){for(;Un!==null;){var a=Un;switch(a.tag){case 0:case 11:case 15:ir(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Io(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,Un=r;else e:for(a=e;Un!==null;){r=Un;var c=r.sibling,u=r.return;if(O0(r),r===a){Un=null;break e}if(c!==null){c.return=u,Un=c;break e}Un=u}}}var GS={getCacheForType:function(e){var n=In(yn),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return In(yn).controller.signal}},VS=typeof WeakMap=="function"?WeakMap:Map,Xt=0,nn=null,Rt=null,Lt=0,Zt=0,di=null,rr=!1,Ls=!1,Dd=!1,Aa=0,gn=0,sr=0,Wr=0,Dc=0,hi=0,Us=0,el=null,ni=null,Ld=!1,Lc=0,q0=0,Uc=1/0,Oc=null,or=null,hn=0,zi=null,Yr=null,ta=0,Ud=0,Od=null,W0=null,Os=null,Ps=null,Is=null,tl=0,Pc=null;function pi(){return(Xt&2)!==0&&Lt!==0?Lt&-Lt:Ee.T!==null?jd():Eo()}function Y0(){if(hi===0)if((Lt&536870912)===0||Mt){var e=oi;oi<<=1,(oi&3932160)===0&&(oi=262144),hi=e}else hi=536870912;return e=Bn.current,e!==null&&(e.flags|=32),hi}function Bs(e,n){if(n!=null){var a=e.stateNode,r=a.ref;r===null&&(r=a.ref=Cv(ga(e.memoizedProps,a))),Ps===null&&(Ps=[]),Ps.push(n.bind(null,r))}}function ii(e,n,a){(e===nn&&(Zt===2||Zt===9)||e.cancelPendingCommit!==null)&&(Fs(e,0),lr(e,Lt,hi,!1)),Ga(e,a),((Xt&2)===0||e!==nn)&&(e===nn&&((Xt&2)===0&&(Wr|=a),gn===4&&lr(e,Lt,hi,!1)),na(e))}function K0(e,n,a){if((Xt&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&e.expiredLanes)===0||Ha(e,n),c=r?qS(e,n):Id(e,n,!0),u=r;do{if(c===0){Ls&&!r&&lr(e,n,0,!1);break}else{if(a=e.current.alternate,u&&!jS(a)){c=Id(e,n,!1),u=!1;continue}if(c===2){if(u=n,e.errorRecoveryDisabledLanes&u)var x=0;else x=e.pendingLanes&-536870913,x=x!==0?x:x&536870912?536870912:0;if(x!==0){n=x;e:{var w=e;c=el;var B=w.current.memoizedState.isDehydrated;if(B&&(Fs(w,x).flags|=256),x=Id(w,x,!1),x!==2&&x!==6){if(Dd&&!B){w.errorRecoveryDisabledLanes|=u,Wr|=u,c=4;break e}u=ni,ni=c,u!==null&&(ni===null?ni=u:ni.push.apply(ni,u))}c=x}if(u=!1,c!==2)continue}}if(c===1){Fs(e,0),lr(e,n,0,!0);break}e:{switch(r=e,u=c,u){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:lr(r,n,hi,!rr);break e;case 2:ni=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(c=Lc+300-pe(),10<c)){if(lr(r,n,hi,!rr),rs(r,0,!0)!==0)break e;ta=n,r.timeoutHandle=th(Z0.bind(null,r,a,ni,Oc,Ld,n,hi,Wr,Us,rr,u,"Throttled",-0,0),c);break e}Z0(r,a,ni,Oc,Ld,n,hi,Wr,Us,rr,u,null,-0,0)}}break}while(!0);na(e)}function Z0(e,n,a,r,c,u,x,w,B,ee,fe,Se,Q,ce){e.timeoutHandle=-1;var He=n.subtreeFlags,Je=(u&335544064)===u;if(Se=null,(Je||He&8192||(He&16785408)===16785408)&&(Se={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:qi},fi=null,G0(n,u,Se),Je&&(He=Se,Je=e.containerInfo,Je=(Je.nodeType===9?Je:Je.ownerDocument).__reactViewTransition,Je!=null&&(He.count++,He.waitingForViewTransition=!0,He=cl.bind(He),Je.finished.then(He,He))),He=(u&62914560)===u?Lc-pe():(u&4194048)===u?q0-pe():0,He=Yb(Se,He),He!==null)){ta=u,e.cancelPendingCommit=He(av.bind(null,e,n,u,a,r,c,x,w,B,ee,fe,Se,null,Q,ce)),lr(e,u,x,!ee);return}av(e,n,u,a,r,c,x,w,B,ee,fe,Se)}function jS(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var c=a[r],u=c.getSnapshot;c=c.value;try{if(!ci(u(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function lr(e,n,a,r){n=yo(e,n),n&=~Dc,n&=~Wr,e.suspendedLanes|=n,e.pingedLanes&=~n,r&&(e.warmLanes|=n),r=e.expirationTimes;for(var c=n;0<c;){var u=31-Ye(c),x=1<<u;r[u]=-1,c&=~x}a!==0&&So(e,a,n)}function Ic(){return(Xt&6)===0?(nl(0),!1):!0}function Pd(){if(Rt!==null){if(Zt===0)var e=Rt.return;else e=Rt,ya=Pr=null,Vf(e),Es=null,zo=0,e=Rt;for(;e!==null;)_0(e.alternate,e),e=e.return;Rt=null}}function Fs(e,n){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,pb(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),ta=0,Pd(),nn=e,Rt=a=xa(e.current,null),Lt=n,Zt=0,di=null,rr=!1,Ls=Ha(e,n),Dd=!1,Us=hi=Dc=Wr=sr=gn=0,ni=el=null,Ld=!1,Aa=yo(e,n),jl(),a}function Q0(e,n){xt=null,Ee.H=mc,n===Ms||n===tc?(n=ag(),Zt=3):n===Nf?(n=ag(),Zt=4):Zt=n===ad?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,di=n,Rt===null&&(gn=1,gc(e,bi(n,e.current)))}function J0(){var e=Bn.current;return e===null?!0:(Lt&4194048)===Lt?Vn===null:(Lt&62914560)===Lt||(Lt&536870912)!==0?e===Vn:!1}function $0(){var e=Ee.H;return Ee.H=mc,e===null?mc:e}function ev(){var e=Ee.A;return Ee.A=GS,e}function Bc(){gn=4,rr||(Lt&4194048)!==Lt&&Bn.current!==null||(Ls=!0),(sr&134217727)===0&&(Wr&134217727)===0||nn===null||lr(nn,Lt,hi,!1)}function Id(e,n,a){var r=Xt;Xt|=2;var c=$0(),u=ev();(nn!==e||Lt!==n)&&(Oc=null,Fs(e,n)),n=!1;var x=gn;e:do try{if(Zt!==0&&Rt!==null){var w=Rt,B=di;switch(Zt){case 8:Pd(),x=6;break e;case 3:case 2:case 9:case 6:Bn.current===null&&(n=!0);var ee=Zt;if(Zt=0,di=null,zs(e,w,B,ee),a&&Ls){x=0;break e}break;default:ee=Zt,Zt=0,di=null,zs(e,w,B,ee)}}XS(),x=gn;break}catch(fe){Q0(e,fe)}while(!0);return n&&e.shellSuspendCounter++,ya=Pr=null,Xt=r,Ee.H=c,Ee.A=u,Rt===null&&(nn=null,Lt=0,jl()),x}function XS(){for(;Rt!==null;)tv(Rt)}function qS(e,n){var a=Xt;Xt|=2;var r=$0(),c=ev();nn!==e||Lt!==n?(Oc=null,Uc=pe()+500,Fs(e,n)):Ls=Ha(e,n);e:do try{if(Zt!==0&&Rt!==null){n=Rt;var u=di;t:switch(Zt){case 1:Zt=0,di=null,zs(e,n,u,1);break;case 2:case 9:if(ng(u)){Zt=0,di=null,nv(n);break}n=function(){Zt!==2&&Zt!==9||nn!==e||(Zt=7),na(e)},u.then(n,n);break e;case 3:Zt=7;break e;case 4:Zt=5;break e;case 7:ng(u)?(Zt=0,di=null,nv(n)):(Zt=0,di=null,zs(e,n,u,7));break;case 5:var x=null;switch(Rt.tag){case 26:x=Rt.memoizedState;case 5:case 27:var w=Rt;if(x?Wv(x):w.stateNode.complete){Zt=0,di=null;var B=w.sibling;if(B!==null)Rt=B;else{var ee=w.return;ee!==null?(Rt=ee,Fc(ee)):Rt=null}break t}}Zt=0,di=null,zs(e,n,u,5);break;case 6:Zt=0,di=null,zs(e,n,u,6);break;case 8:Pd(),gn=6;break e;default:throw Error(s(462))}}WS();break}catch(fe){Q0(e,fe)}while(!0);return ya=Pr=null,Ee.H=r,Ee.A=c,Xt=a,Rt!==null?0:(nn=null,Lt=0,jl(),gn)}function WS(){for(;Rt!==null&&!Le();)tv(Rt)}function tv(e){var n=v0(e.alternate,e,Aa);e.memoizedProps=e.pendingProps,n===null?Fc(e):Rt=n}function nv(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=u0(a,n,n.pendingProps,n.type,void 0,Lt);break;case 11:n=u0(a,n,n.pendingProps,n.type.render,n.ref,Lt);break;case 5:Vf(n);var r=n;r===Dn&&(Mt?(Zl(r),r.tag===5&&r.stateNode!=null&&(rn=r.stateNode)):(Zl(r),Mt=!0));default:_0(a,n),n=Rt=Xm(n,Aa),n=v0(a,n,Aa)}e.memoizedProps=e.pendingProps,n===null?Fc(e):Rt=n}function zs(e,n,a,r){ya=Pr=null,Vf(n),Es=null,zo=0;var c=n.return;try{if(OS(e,c,n,a,Lt)){gn=1,gc(e,bi(a,e.current)),Rt=null;return}}catch(u){if(c!==null)throw Rt=c,u;gn=1,gc(e,bi(a,e.current)),Rt=null;return}n.flags&32768?(Mt||r===1?e=!0:Ls||(Lt&536870912)!==0?e=!1:(rr=e=!0,(r===2||r===9||r===3||r===6)&&(r=Bn.current,r!==null&&r.tag===13&&(r.flags|=16384))),iv(n,e)):Fc(n)}function Fc(e){var n=e;do{if((n.flags&32768)!==0){iv(n,rr);return}e=n.return;var a=FS(n.alternate,n,Aa);if(a!==null){Rt=a;return}if(n=n.sibling,n!==null){Rt=n;return}Rt=n=e}while(n!==null);gn===0&&(gn=5)}function iv(e,n){do{var a=zS(e.alternate,e);if(a!==null){a.flags&=32767,Rt=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){Rt=e;return}Rt=e=a}while(e!==null);gn=6,Rt=null}function av(e,n,a,r,c,u,x,w,B,ee,fe,Se){e.cancelPendingCommit=null;do zc();while(hn!==0);if((Xt&6)!==0)throw Error(s(327));if(n!==null){if(n===e.current)throw Error(s(177));e===nn&&(Rt=nn=null,Lt=0),Yr=n,zi=e,ta=a,Od=c,W0=r,YS(e,n,a,x,w,B,Se)}}function YS(e,n,a,r,c,u,x){var w=n.lanes|n.childLanes;if(Ud=w,w|=vf,ls(e,a,w,r,c,u),Ps=null,(a&335544064)===a?(Is=bS(e),r=10262):(Is=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,eb(xe,function(){return kd(),null})):(e.callbackNode=null,e.callbackPriority=0),Ec=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=Ee.T,Ee.T=null,c=ze.p,ze.p=2,u=Xt,Xt|=4;try{kS(e,n,a)}finally{Xt=u,ze.p=c,Ee.T=r}}hn=1,Ec?Os=yb(x,e.containerInfo,Is,Bd,Fd,ZS,zd,kd,KS):(Bd(),Fd(),zd())}function KS(e){if(hn!==0){var n=zi.onRecoverableError;n(e,{componentStack:null})}}function ZS(){hn===3&&(hn=0,k0(Yr,zi),hn=4)}function Bd(){if(hn===1){hn=0;var e=zi,n=Yr,a=ta,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=Ee.T,Ee.T=null;var c=ze.p;ze.p=2;var u=Xt;Xt|=4;try{Qo=wc=!1,F0(n,e,a),a=Jd;var x=Pm(e.containerInfo),w=a.focusedElem,B=a.selectionRange;if(x!==w&&w&&w.ownerDocument&&Om(w.ownerDocument.documentElement,w)){if(B!==null&&df(w)){var ee=B.start,fe=B.end;if(fe===void 0&&(fe=ee),"selectionStart"in w)w.selectionStart=ee,w.selectionEnd=Math.min(fe,w.value.length);else{var Se=w.ownerDocument||document,Q=Se&&Se.defaultView||window;if(Q.getSelection){var ce=Q.getSelection(),He=w.textContent.length,Je=Math.min(B.start,He),_t=B.end===void 0?Je:Math.min(B.end,He);!ce.extend&&Je>_t&&(x=_t,_t=Je,Je=x);var $=Um(w,Je),q=Um(w,_t);if($&&q&&(ce.rangeCount!==1||ce.anchorNode!==$.node||ce.anchorOffset!==$.offset||ce.focusNode!==q.node||ce.focusOffset!==q.offset)){var ie=Se.createRange();ie.setStart($.node,$.offset),ce.removeAllRanges(),Je>_t?(ce.addRange(ie),ce.extend(q.node,q.offset)):(ie.setEnd(q.node,q.offset),ce.addRange(ie))}}}}for(Se=[],ce=w;ce=ce.parentNode;)ce.nodeType===1&&Se.push({element:ce,left:ce.scrollLeft,top:ce.scrollTop});for(typeof w.focus=="function"&&w.focus(),w=0;w<Se.length;w++){var ye=Se[w];ye.element.scrollLeft=ye.left,ye.element.scrollTop=ye.top}}Ws=!!Qd,Jd=Qd=null}finally{Xt=u,ze.p=c,Ee.T=r}}e.current=n,hn=2}}function Fd(){if(hn===2){hn=0;var e=zi,n=Yr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Ee.T,Ee.T=null;var r=ze.p;ze.p=2;var c=Xt;Xt|=4;try{L0(e,n.alternate,n)}finally{Xt=c,ze.p=r,Ee.T=a}}hn=3}}function zd(){if(hn===4||hn===3){hn=0;var e=Os;Os=null,Ie();var n=zi,a=Yr,r=ta,c=W0,u=(r&335544064)===r?10262:10256;if((a.subtreeFlags&u)!==0||(a.flags&u)!==0?hn=5:(hn=0,Yr=zi=null,rv(n,n.pendingLanes)),u=n.pendingLanes,u===0&&(or=null),cs(r),a=a.stateNode,at&&typeof at.onCommitFiberRoot=="function")try{at.onCommitFiberRoot($e,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=Ee.T,u=ze.p,ze.p=2,Ee.T=null;try{for(var x=n.onRecoverableError,w=0;w<c.length;w++){var B=c[w];x(B.value,{componentStack:B.stack})}}finally{Ee.T=a,ze.p=u}}if(c=Ps,x=Is,Is=null,c!==null&&(Ps=null,x===null&&(x=[]),e!==null))for(B=0;B<c.length;B++)a=(0,c[B])(x),a!==void 0&&e.finished.finally(a);(ta&3)!==0&&zc(),na(n),u=n.pendingLanes,(r&261930)!==0&&(u&42)!==0?n===Pc?tl++:(tl=0,Pc=n):(tl=0,Pc=null),nl(0)}}function rv(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,Io(n)))}function zc(){return Os!==null&&(Os.skipTransition(),Os=null),Bd(),Fd(),zd(),kd()}function kd(){if(hn!==5)return!1;var e=zi,n=Ud;Ud=0;var a=cs(ta),r=Ee.T,c=ze.p;try{ze.p=32>a?32:a,Ee.T=null,a=Od,Od=null;var u=zi,x=ta;if(hn=0,Yr=zi=null,ta=0,(Xt&6)!==0)throw Error(s(331));var w=Xt;if(Xt|=4,j0(u.current),H0(u,u.current,x,a),Xt=w,nl(0,!1),at&&typeof at.onPostCommitFiberRoot=="function")try{at.onPostCommitFiberRoot($e,u)}catch{}return!0}finally{ze.p=c,Ee.T=r,rv(e,n)}}function sv(e,n,a){n=bi(a,n),n=id(e.stateNode,n,2),e=$a(e,n,2),e!==null&&(Ga(e,2),na(e))}function Qt(e,n,a){if(e.tag===3)sv(e,e,a);else for(;n!==null;){if(n.tag===3){sv(n,e,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(or===null||!or.has(r))){e=bi(a,e),a=n0(2),r=$a(n,a,2),r!==null&&(i0(a,r,n,e),Ga(r,2),na(r));break}}n=n.return}}function Hd(e,n,a){var r=e.pingCache;if(r===null){r=e.pingCache=new VS;var c=new Set;r.set(n,c)}else c=r.get(n),c===void 0&&(c=new Set,r.set(n,c));c.has(a)||(Dd=!0,c.add(a),e=QS.bind(null,e,n,a),n.then(e,e))}function QS(e,n,a){var r=e.pingCache;r!==null&&r.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,nn===e&&(Lt&a)===a&&((gn===4||gn===3&&(Lt&62914560)===Lt&&300>pe()-Lc)&&(Xt&2)===0?Fs(e,0):Dc|=a,Us===Lt&&(Us=0)),na(e)}function ov(e,n){n===0&&(n=ss()),e=Lr(e,n),e!==null&&(Ga(e,n),na(e))}function JS(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),ov(e,a)}function $S(e,n){var a=0;switch(e.tag){case 31:case 13:var r=e.stateNode,c=e.memoizedState;c!==null&&(a=c.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),ov(e,a)}function eb(e,n){return Ae(e,n)}var ks=null,Hs=null,Gd=!1,kc=!1,Vd=!1,cr=0;function na(e){e!==Hs&&e.next===null&&(Hs===null?ks=Hs=e:Hs=Hs.next=e),kc=!0,Gd||(Gd=!0,nb())}function nl(e,n){if(!Vd&&kc){Vd=!0;do for(var a=!1,r=ks;r!==null;){if(e!==0){var c=r.pendingLanes;if(c===0)var u=0;else{var x=r.suspendedLanes,w=r.pingedLanes;u=(1<<31-Ye(42|e)+1)-1,u&=c&~(x&~w),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(a=!0,fv(r,u))}else u=Lt,u=rs(r,r===nn?u:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(u&3)===0||Ha(r,u)||(a=!0,fv(r,u));r=r.next}while(a);Vd=!1}}function tb(){lv()}function lv(){kc=Gd=!1;var e=0;cr!==0&&hb()&&(e=cr);for(var n=pe(),a=null,r=ks;r!==null;){var c=r.next,u=cv(r,n);u===0?(r.next=null,a===null?ks=c:a.next=c,c===null&&(Hs=a)):(a=r,(e!==0||(u&3)!==0)&&(kc=!0)),r=c}hn!==0&&hn!==5||nl(e),cr!==0&&(cr=0)}function cv(e,n){for(var a=e.suspendedLanes,r=e.pingedLanes,c=e.expirationTimes,u=e.pendingLanes&-62914561;0<u;){var x=31-Ye(u),w=1<<x,B=c[x];B===-1?((w&a)===0||(w&r)!==0)&&(c[x]=ha(w,n)):B<=n&&(e.expiredLanes|=w),u&=~w}if(n=nn,a=Lt,a=rs(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,a===0||e===n&&(Zt===2||Zt===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Me(r),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Ha(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(r!==null&&Me(r),cs(a)){case 2:case 8:a=k;break;case 32:a=xe;break;case 268435456:a=Oe;break;default:a=xe}return r=uv.bind(null,e),a=Ae(a,r),e.callbackPriority=n,e.callbackNode=a,n}return r!==null&&r!==null&&Me(r),e.callbackPriority=2,e.callbackNode=null,2}function uv(e,n){if(hn!==0&&hn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(zc()&&e.callbackNode!==a)return null;var r=Lt;return r=rs(e,e===nn?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(K0(e,r,n),cv(e,pe()),e.callbackNode!=null&&e.callbackNode===a?uv.bind(null,e):null)}function fv(e,n){if(zc())return null;K0(e,n,!0)}function nb(){mb(function(){(Xt&6)!==0?Ae(Ue,tb):lv()})}function jd(){if(cr===0){var e=Fr;e===0&&(e=un,un<<=1,(un&261888)===0&&(un=256)),cr=e}return cr}function dv(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Il(e)}function ib(e,n,a,r,c){if(n==="submit"&&a&&a.stateNode===c){var u=dv((c[Pn]||null).action),x=r.submitter;x&&(n=(n=x[Pn]||null)?dv(n.formAction):x.getAttribute("formAction"),n!==null&&(u=n,x=null));var w=new kl("action","action",null,r,c);e.push({event:w,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(cr!==0){var B=new FormData(c,x);Jf(a,{pending:!0,data:B,method:c.method,action:u},null,B)}}else typeof u=="function"&&(w.preventDefault(),B=new FormData(c,x),Jf(a,{pending:!0,data:B,method:c.method,action:u},u,B))},currentTarget:c}]})}}for(var Xd=0;Xd<gf.length;Xd++){var qd=gf[Xd],ab=qd.toLowerCase(),rb=qd[0].toUpperCase()+qd.slice(1);Pi(ab,"on"+rb)}Pi(Fm,"onAnimationEnd"),Pi(zm,"onAnimationIteration"),Pi(km,"onAnimationStart"),Pi("dblclick","onDoubleClick"),Pi("focusin","onFocus"),Pi("focusout","onBlur"),Pi(pS,"onTransitionRun"),Pi(mS,"onTransitionStart"),Pi(gS,"onTransitionCancel"),Pi(Hm,"onTransitionEnd"),dn("onMouseEnter",["mouseout","mouseover"]),dn("onMouseLeave",["mouseout","mouseover"]),dn("onPointerEnter",["pointerout","pointerover"]),dn("onPointerLeave",["pointerout","pointerover"]),Ot("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ot("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ot("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ot("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ot("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ot("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var il="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),sb=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(il));function hv(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var r=e[a],c=r.event;r=r.listeners;e:{var u=void 0;if(n)for(var x=r.length-1;0<=x;x--){var w=r[x],B=w.instance,ee=w.currentTarget;if(w=w.listener,B!==u&&c.isPropagationStopped())break e;u=w,c.currentTarget=ee;try{u(c)}catch(fe){Vl(fe)}c.currentTarget=null,u=B}else for(x=0;x<r.length;x++){if(w=r[x],B=w.instance,ee=w.currentTarget,w=w.listener,B!==u&&c.isPropagationStopped())break e;u=w,c.currentTarget=ee;try{u(c)}catch(fe){Vl(fe)}c.currentTarget=null,u=B}}}}function Nt(e,n){var a=n[X];a===void 0&&(a=n[X]=new Set);var r=e+"__bubble";a.has(r)||(pv(n,e,2,!1),a.add(r))}function Wd(e,n,a){var r=0;n&&(r|=4),pv(a,e,r,n)}var Hc="_reactListening"+Math.random().toString(36).slice(2);function Yd(e){if(!e[Hc]){e[Hc]=!0,fn.forEach(function(a){a!=="selectionchange"&&(sb.has(a)||Wd(a,!1,e),Wd(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Hc]||(n[Hc]=!0,Wd("selectionchange",!1,n))}}function pv(e,n,a,r){switch(ix(n)){case 2:var c=Jb;break;case 8:c=$b;break;default:c=ph}a=c.bind(null,n,a,e),c=void 0,!tf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),r?c!==void 0?e.addEventListener(n,a,{capture:!0,passive:c}):e.addEventListener(n,a,!0):c!==void 0?e.addEventListener(n,a,{passive:c}):e.addEventListener(n,a,!1)}function Kd(e,n,a,r,c){var u=r;if((n&1)===0&&(n&2)===0&&r!==null)e:for(;;){if(r===null)return;var x=r.tag;if(x===3||x===4){var w=r.stateNode.containerInfo;if(w===c)break;if(x===4)for(x=r.return;x!==null;){var B=x.tag;if((B===3||B===4)&&x.stateNode.containerInfo===c)return;x=x.return}for(;w!==null;){if(x=ke(w),x===null)return;if(B=x.tag,B===5||B===6||B===26||B===27){r=u=x;continue e}w=w.parentNode}}r=r.return}pm(function(){var ee=u,fe=$u(a),Se=[];e:{var Q=Gm.get(e);if(Q!==void 0){var ce=kl,He=e;switch(e){case"keypress":if(Fl(a)===0)break e;case"keydown":case"keyup":ce=jy;break;case"focusin":He="focus",ce=sf;break;case"focusout":He="blur",ce=sf;break;case"beforeblur":case"afterblur":ce=sf;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ce=vm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ce=Ly;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ce=Ky;break;case Fm:case zm:case km:ce=Py;break;case Hm:ce=Qy;break;case"scroll":case"scrollend":ce=Ny;break;case"wheel":ce=$y;break;case"copy":case"cut":case"paste":ce=By;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ce=_m;break;case"submit":ce=Wy;break;case"toggle":case"beforetoggle":ce=tS}var Je=(n&4)!==0,_t=!Je&&(e==="scroll"||e==="scrollend"),$=Je?Q!==null?Q+"Capture":null:Q;Je=[];for(var q=ee,ie;q!==null;){var ye=q;if(ie=ye.stateNode,ye=ye.tag,ye!==5&&ye!==26&&ye!==27||ie===null||$===null||(ye=To(q,$),ye!=null&&Je.push(al(q,ye,ie))),_t)break;q=q.return}0<Je.length&&(Q=new ce(Q,He,null,a,fe),Se.push({event:Q,listeners:Je}))}}if((n&7)===0){e:{if(ce=e==="mouseover"||e==="pointerover",Q=e==="mouseout"||e==="pointerout",ce&&a!==Ju&&(He=a.relatedTarget||a.fromElement)&&(ke(He)||He[C]))break e;(Q||ce)&&(He=fe.window===fe?fe:(ce=fe.ownerDocument)?ce.defaultView||ce.parentWindow:window,Q?(ce=a.relatedTarget||a.toElement,Q=ee,ce=ce?ke(ce):null,ce!==null&&(_t=f(ce),Je=ce.tag,ce!==_t||Je!==5&&Je!==27&&Je!==6)&&(ce=null)):(Q=null,ce=ee),Q!==ce&&(Je=vm,ye="onMouseLeave",$="onMouseEnter",q="mouse",(e==="pointerout"||e==="pointerover")&&(Je=_m,ye="onPointerLeave",$="onPointerEnter",q="pointer"),_t=Q==null?He:ot(Q),ie=ce==null?He:ot(ce),He=new Je(ye,q+"leave",Q,a,fe),He.target=_t,He.relatedTarget=ie,ye=null,ke(fe)===ee&&(Je=new Je($,q+"enter",ce,a,fe),Je.target=ie,Je.relatedTarget=_t,ye=Je),_t=ye,Je=Q&&ce?P(Q,ce,ob):null,Q!==null&&mv(Se,He,Q,Je,!1),ce!==null&&_t!==null&&mv(Se,_t,ce,Je,!0)))}e:{if(Q=ee?ot(ee):window,ce=Q.nodeName&&Q.nodeName.toLowerCase(),ce==="select"||ce==="input"&&Q.type==="file")var Ke=wm;else if(Tm(Q))if(Cm)Ke=fS;else{Ke=cS;var Ut=lS}else ce=Q.nodeName,!ce||ce.toLowerCase()!=="input"||Q.type!=="checkbox"&&Q.type!=="radio"?ee&&Qu(ee.elementType)&&(Ke=wm):Ke=uS;if(Ke&&(Ke=Ke(e,ee))){Am(Se,Ke,a,fe);break e}Ut&&Ut(e,Q,ee)}switch(Ut=ee?ot(ee):window,e){case"focusin":(Tm(Ut)||Ut.contentEditable==="true")&&(ms=Ut,hf=ee,Uo=null);break;case"focusout":Uo=hf=ms=null;break;case"mousedown":pf=!0;break;case"contextmenu":case"mouseup":case"dragend":pf=!1,Im(Se,a,fe);break;case"selectionchange":if(hS)break;case"keydown":case"keyup":Im(Se,a,fe)}var tt;if(lf)e:{switch(e){case"compositionstart":var lt="onCompositionStart";break e;case"compositionend":lt="onCompositionEnd";break e;case"compositionupdate":lt="onCompositionUpdate";break e}lt=void 0}else ps?Mm(e,a)&&(lt="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(lt="onCompositionStart");lt&&(ym&&a.locale!=="ko"&&(ps||lt!=="onCompositionStart"?lt==="onCompositionEnd"&&ps&&(tt=mm()):(ja=fe,nf="value"in ja?ja.value:ja.textContent,ps=!0)),Ut=Gc(ee,lt),0<Ut.length&&(lt=new xm(lt,e,null,a,fe),Se.push({event:lt,listeners:Ut}),tt?lt.data=tt:(tt=Em(a),tt!==null&&(lt.data=tt)))),(tt=iS?aS(e,a):rS(e,a))&&(lt=Gc(ee,"onBeforeInput"),0<lt.length&&(Ut=new xm("onBeforeInput","beforeinput",null,a,fe),Se.push({event:Ut,listeners:lt}),Ut.data=tt)),ib(Se,e,ee,a,fe)}hv(Se,n)})}function al(e,n,a){return{instance:e,listener:n,currentTarget:a}}function Gc(e,n){for(var a=n+"Capture",r=[];e!==null;){var c=e,u=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||u===null||(c=To(e,a),c!=null&&r.unshift(al(e,c,u)),c=To(e,n),c!=null&&r.push(al(e,c,u))),e.tag===3)return r;e=e.return}return[]}function ob(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function mv(e,n,a,r,c){for(var u=n._reactName,x=[];a!==null&&a!==r;){var w=a,B=w.alternate,ee=w.stateNode;if(w=w.tag,B!==null&&B===r)break;w!==5&&w!==26&&w!==27||ee===null||(B=ee,c?(ee=To(a,u),ee!=null&&x.unshift(al(a,ee,B))):c||(ee=To(a,u),ee!=null&&x.push(al(a,ee,B)))),a=a.return}x.length!==0&&e.push({event:n,listeners:x})}var lb=/\r\n?/g,cb=/\u0000|\uFFFD/g;function gv(e){return(typeof e=="string"?e:""+e).replace(lb,`
`).replace(cb,"")}function vv(e,n){return n=gv(n),gv(e)===n}function Jt(e,n,a,r,c,u){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||fs(e,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&fs(e,""+r);else return;break;case"className":xi(e,"class",r);break;case"tabIndex":xi(e,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":xi(e,a,r);break;case"style":dm(e,r,u);return;case"data":if(n!=="object"){xi(e,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=Il(r),e.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(a==="formAction"?(n!=="input"&&Jt(e,n,"name",c.name,c,null),Jt(e,n,"formEncType",c.formEncType,c,null),Jt(e,n,"formMethod",c.formMethod,c,null),Jt(e,n,"formTarget",c.formTarget,c,null)):(Jt(e,n,"encType",c.encType,c,null),Jt(e,n,"method",c.method,c,null),Jt(e,n,"target",c.target,c,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=Il(r),e.setAttribute(a,r);break;case"onClick":r!=null&&(e.onclick=qi);return;case"onScroll":r!=null&&Nt("scroll",e);return;case"onScrollEnd":r!=null&&Nt("scrollend",e);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(u!=null?u.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":e.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){e.removeAttribute("xlink:href");break}a=Il(r),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,r):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":r===!0?e.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,r):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?e.setAttribute(a,r):e.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?e.removeAttribute(a):e.setAttribute(a,r);break;case"popover":Nt("beforetoggle",e),Nt("toggle",e),li(e,"popover",r);break;case"xlinkActuate":gt(e,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":gt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":gt(e,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":gt(e,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":gt(e,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":gt(e,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":gt(e,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":gt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":gt(e,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":li(e,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Cy.get(a)||a,li(e,a,r);else return}ct=!0}function Zd(e,n,a,r,c,u){switch(a){case"style":dm(e,r,u);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(u!=null?u.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"children":if(typeof r=="string")fs(e,r);else if(typeof r=="number"||typeof r=="bigint")fs(e,""+r);else return;break;case"onScroll":r!=null&&Nt("scroll",e);return;case"onScrollEnd":r!=null&&Nt("scrollend",e);return;case"onClick":r!=null&&(e.onclick=qi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Kt.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),u=a.slice(2,c?a.length-7:void 0),n=e[Pn]||null,n=n!=null?n[a]:null,typeof n=="function"&&e.removeEventListener(u,n,c),typeof r=="function")){typeof n!="function"&&n!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(u,r,c);break e}ct=!0,a in e?e[a]=r:r===!0?e.setAttribute(a,""):li(e,a,r)}return}ct=!0}function kn(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Nt("error",e),Nt("load",e);var r=!1,c=!1,u;for(u in a)if(a.hasOwnProperty(u)){var x=a[u];if(x!=null)switch(u){case"src":r=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Jt(e,n,u,x,a,null)}}c&&Jt(e,n,"srcSet",a.srcSet,a,null),r&&Jt(e,n,"src",a.src,a,null);return;case"input":Nt("invalid",e);var w=u=x=c=null,B=null,ee=null;for(r in a)if(a.hasOwnProperty(r)){var fe=a[r];if(fe!=null)switch(r){case"name":c=fe;break;case"type":x=fe;break;case"checked":B=fe;break;case"defaultChecked":ee=fe;break;case"value":u=fe;break;case"defaultValue":w=fe;break;case"children":case"dangerouslySetInnerHTML":if(fe!=null)throw Error(s(137,n));break;default:Jt(e,n,r,fe,a,null)}}lm(e,u,w,B,ee,x,c,!1);return;case"select":Nt("invalid",e),r=x=u=null;for(c in a)if(a.hasOwnProperty(c)&&(w=a[c],w!=null))switch(c){case"value":u=w;break;case"defaultValue":x=w;break;case"multiple":r=w;default:Jt(e,n,c,w,a,null)}n=u,a=x,e.multiple=!!r,n!=null?us(e,!!r,n,!1):a!=null&&us(e,!!r,a,!0);return;case"textarea":Nt("invalid",e),u=c=r=null;for(x in a)if(a.hasOwnProperty(x)&&(w=a[x],w!=null))switch(x){case"value":r=w;break;case"defaultValue":c=w;break;case"children":u=w;break;case"dangerouslySetInnerHTML":if(w!=null)throw Error(s(91));break;default:Jt(e,n,x,w,a,null)}um(e,r,c,u);return;case"option":for(B in a)if(a.hasOwnProperty(B)&&(r=a[B],r!=null))switch(B){case"selected":e.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Jt(e,n,B,r,a,null)}return;case"dialog":Nt("beforetoggle",e),Nt("toggle",e),Nt("cancel",e),Nt("close",e);break;case"iframe":case"object":Nt("load",e);break;case"video":case"audio":for(r=0;r<il.length;r++)Nt(il[r],e);break;case"image":Nt("error",e),Nt("load",e);break;case"details":Nt("toggle",e);break;case"embed":case"source":case"link":Nt("error",e),Nt("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(ee in a)if(a.hasOwnProperty(ee)&&(r=a[ee],r!=null))switch(ee){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Jt(e,n,ee,r,a,null)}return;default:if(Qu(n)){for(fe in a)a.hasOwnProperty(fe)&&(r=a[fe],r!==void 0&&Zd(e,n,fe,r,a,void 0));return}}for(w in a)a.hasOwnProperty(w)&&(r=a[w],r!=null&&Jt(e,n,w,r,a,null))}var ub={};function fb(e,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,u=null,x=null,w=null,B=null,ee=null,fe=null;for(ce in a){var Se=a[ce];if(a.hasOwnProperty(ce)&&Se!=null)switch(ce){case"checked":break;case"value":break;case"defaultValue":B=Se;default:r.hasOwnProperty(ce)||Jt(e,n,ce,null,r,Se)}}for(var Q in r){var ce=r[Q];if(Se=a[Q],r.hasOwnProperty(Q)&&(ce!=null||Se!=null))switch(Q){case"type":ce!==Se&&(ct=!0),u=ce;break;case"name":ce!==Se&&(ct=!0),c=ce;break;case"checked":ce!==Se&&(ct=!0),ee=ce;break;case"defaultChecked":ce!==Se&&(ct=!0),fe=ce;break;case"value":ce!==Se&&(ct=!0),x=ce;break;case"defaultValue":ce!==Se&&(ct=!0),w=ce;break;case"children":case"dangerouslySetInnerHTML":if(ce!=null)throw Error(s(137,n));break;default:ce!==Se&&Jt(e,n,Q,ce,r,Se)}}Ku(e,x,w,B,ee,fe,u,c);return;case"select":ce=x=w=Q=null;for(u in a)if(B=a[u],a.hasOwnProperty(u)&&B!=null)switch(u){case"value":break;case"multiple":ce=B;default:r.hasOwnProperty(u)||Jt(e,n,u,null,r,B)}for(c in r)if(u=r[c],B=a[c],r.hasOwnProperty(c)&&(u!=null||B!=null))switch(c){case"value":u!==B&&(ct=!0),Q=u;break;case"defaultValue":u!==B&&(ct=!0),w=u;break;case"multiple":u!==B&&(ct=!0),x=u;default:u!==B&&Jt(e,n,c,u,r,B)}n=w,a=x,r=ce,Q!=null?us(e,!!a,Q,!1):!!r!=!!a&&(n!=null?us(e,!!a,n,!0):us(e,!!a,a?[]:"",!1));return;case"textarea":ce=Q=null;for(w in a)if(c=a[w],a.hasOwnProperty(w)&&c!=null&&!r.hasOwnProperty(w))switch(w){case"value":break;case"children":break;default:Jt(e,n,w,null,r,c)}for(x in r)if(c=r[x],u=a[x],r.hasOwnProperty(x)&&(c!=null||u!=null))switch(x){case"value":c!==u&&(ct=!0),Q=c;break;case"defaultValue":c!==u&&(ct=!0),ce=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:c!==u&&Jt(e,n,x,c,r,u)}cm(e,Q,ce);return;case"option":for(var He in a)if(Q=a[He],a.hasOwnProperty(He)&&Q!=null&&!r.hasOwnProperty(He))switch(He){case"selected":e.selected=!1;break;default:Jt(e,n,He,null,r,Q)}for(B in r)if(Q=r[B],ce=a[B],r.hasOwnProperty(B)&&Q!==ce&&(Q!=null||ce!=null))switch(B){case"selected":Q!==ce&&(ct=!0),e.selected=Q&&typeof Q!="function"&&typeof Q!="symbol";break;default:Jt(e,n,B,Q,r,ce)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Je in a)Q=a[Je],a.hasOwnProperty(Je)&&Q!=null&&!r.hasOwnProperty(Je)&&Jt(e,n,Je,null,r,Q);for(ee in r)if(Q=r[ee],ce=a[ee],r.hasOwnProperty(ee)&&Q!==ce&&(Q!=null||ce!=null))switch(ee){case"children":case"dangerouslySetInnerHTML":if(Q!=null)throw Error(s(137,n));break;default:Jt(e,n,ee,Q,r,ce)}return;default:if(Qu(n)){for(var _t in a)Q=a[_t],a.hasOwnProperty(_t)&&Q!==void 0&&!r.hasOwnProperty(_t)&&Zd(e,n,_t,void 0,r,Q);for(fe in r)Q=r[fe],ce=a[fe],!r.hasOwnProperty(fe)||Q===ce||Q===void 0&&ce===void 0||Zd(e,n,fe,Q,r,ce);return}}for(var $ in a)Q=a[$],a.hasOwnProperty($)&&Q!=null&&!r.hasOwnProperty($)&&Jt(e,n,$,null,r,Q);for(Se in r)Q=r[Se],ce=a[Se],!r.hasOwnProperty(Se)||Q===ce||Q==null&&ce==null||Jt(e,n,Se,Q,r,ce)}function xv(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function db(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var c=a[r],u=c.transferSize,x=c.initiatorType,w=c.duration;if(u&&w&&xv(x)){for(x=0,w=c.responseEnd,r+=1;r<a.length;r++){var B=a[r],ee=B.startTime;if(ee>w)break;var fe=B.transferSize,Se=B.initiatorType;fe&&xv(Se)&&(B=B.responseEnd,x+=fe*(B<w?1:(w-ee)/(B-ee)))}if(--r,n+=8*(u+x)/(c.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Qd=null,Jd=null;function rl(e){return e.nodeType===9?e:e.ownerDocument}function _v(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function yv(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function Sv(e,n,a,r){return a=rl(a).createElement(e),a[Tn]=r,a[Pn]=n,kn(a,e,n),Fe(a),a}function $d(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var eh=null;function hb(){var e=window.event;return e&&e.type==="popstate"?e===eh?!1:(eh=e,!0):(eh=null,!1)}var th=typeof setTimeout=="function"?setTimeout:void 0,pb=typeof clearTimeout=="function"?clearTimeout:void 0,bv=typeof Promise=="function"?Promise:void 0,Mv=typeof requestAnimationFrame=="function"?requestAnimationFrame:th,mb=typeof queueMicrotask=="function"?queueMicrotask:typeof bv<"u"?function(e){return bv.resolve(null).then(e).catch(gb)}:th;function gb(e){setTimeout(function(){throw e})}function ur(e){return e==="head"}function Ev(e,n){var a=n,r=0;do{var c=a.nextSibling;if(e.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(r===0){e.removeChild(c),Ys(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")ch(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,ch(a);for(var u=a.firstChild;u;){var x=u.nextSibling,w=u.nodeName;u[Ne]||w==="SCRIPT"||w==="STYLE"||w==="LINK"&&u.rel.toLowerCase()==="stylesheet"||a.removeChild(u),u=x}}else a==="body"&&ch(e.ownerDocument.body);a=c}while(a);Ys(n)}function Tv(e,n){var a=e;e=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=r}while(a)}function Av(e,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(n=e.getClientRects(),n.length===1)var r=1;else for(var c=r=0;c<n.length;c++){var u=n[c];0<u.width&&0<u.height&&r++}r===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function wv(e,n){e=e.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(a=n.display,e.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?e.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function vb(e,n,a){return a=a.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function nh(e){var n=e.getBoundingClientRect(),a=getComputedStyle(e);return vb(n,a,e)}function xb(e){return e.documentElement.clientHeight}function _b(e){this.addEventListener("load",e),this.addEventListener("error",e)}function yb(e,n,a,r,c,u,x,w,B){var ee=n.nodeType===9?n:n.ownerDocument;try{var fe=ee.startViewTransition({update:function(){var Q=ee.defaultView,ce=Q.navigation&&Q.navigation.transition,He=ee.fonts.status;r();var Je=[];if(He==="loaded"&&(xb(ee),ee.fonts.status==="loading"&&Je.push(ee.fonts.ready)),He=Je.length,e!==null)for(var _t=e.suspenseyImages,$=0,q=0;q<_t.length;q++){var ie=_t[q];if(!ie.complete){var ye=ie.getBoundingClientRect();if(0<ye.bottom&&0<ye.right&&ye.top<Q.innerHeight&&ye.left<Q.innerWidth){if($+=Yv(ie),$>Xc){Je.length=He;break}ie=new Promise(_b.bind(ie)),Je.push(ie)}}}if(0<Je.length)return Q=Promise.race([Promise.all(Je),new Promise(function(Ke){return setTimeout(Ke,500)})]).then(c,c),(ce?Promise.allSettled([ce.finished,Q]):Q).then(u,u);if(c(),ce)return ce.finished.then(u,u);u()},types:a});ee.__reactViewTransition=fe;var Se=[];return fe.ready.then(function(){for(var Q=ee.documentElement.getAnimations({subtree:!0}),ce=0;ce<Q.length;ce++){var He=Q[ce],Je=He.effect,_t=Je.pseudoElement;if(_t!=null&&_t.startsWith("::view-transition")){Se.push(He),He=Je.getKeyframes();for(var $=_t=void 0,q=!0,ie=0;ie<He.length;ie++){var ye=He[ie],Ke=ye.width;if(_t===void 0)_t=Ke;else if(_t!==Ke){q=!1;break}if(Ke=ye.height,$===void 0)$=Ke;else if($!==Ke){q=!1;break}delete ye.width,delete ye.height,ye.transform==="none"&&delete ye.transform}q&&_t!==void 0&&$!==void 0&&(Je.setKeyframes(He),q=getComputedStyle(Je.target,Je.pseudoElement),q.width!==_t||q.height!==$)&&(q=He[0],q.width=_t,q.height=$,q=He[He.length-1],q.width=_t,q.height=$,Je.setKeyframes(He))}}x()},function(Q){ee.__reactViewTransition===fe&&(ee.__reactViewTransition=null);try{if(typeof Q=="object"&&Q!==null)switch(Q.name){case"InvalidStateError":(Q.message==="View transition was skipped because document visibility state is hidden."||Q.message==="Skipping view transition because document visibility state has become hidden."||Q.message==="Skipping view transition because viewport size changed."||Q.message==="Transition was aborted because of invalid state")&&(Q=null)}Q!==null&&B(Q)}finally{r(),c(),x()}}),fe.finished.finally(function(){for(var Q=0;Q<Se.length;Q++)Se[Q].cancel();ee.__reactViewTransition===fe&&(ee.__reactViewTransition=null),w()}),fe}catch{return r(),c(),x(),null}}function Kr(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}Kr.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:E({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)},Kr.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,a=e.getAnimations({subtree:!0}),r=[],c=0;c<a.length;c++){var u=a[c].effect;u!==null&&u.target===e&&u.pseudoElement===n&&r.push(a[c])}return r},Kr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Cv(e){return{name:e,group:new Kr("group",e),imagePair:new Kr("image-pair",e),old:new Kr("old",e),new:new Kr("new",e)}}function mi(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}mi.prototype.addEventListener=function(e,n,a){var r=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(Nv(u,e,n,a)===-1){var x=this,w=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(w=function(B){x.removeEventListener(e,n,a),typeof n=="function"?n.call(this,B):n.handleEvent(B)}),r!==null&&(c=x.removeEventListener.bind(x,e,n,a),r.addEventListener("abort",c,{once:!0}),c=r.removeEventListener.bind(r,"abort",c)),r=Gs(a),u.push({type:e,listener:n,optionsOrUseCapture:a,attachedListener:w,cleanup:c}),g(this._fragmentFiber.child,!1,Sb,e,w,r)}this._eventListeners=u}};function Sb(e,n,a,r){return S(e).addEventListener(n,a,r),!1}mi.prototype.removeEventListener=function(e,n,a){var r=this._eventListeners;if(r!==null&&(n=Nv(r,e,n,a),n!==-1)){var c=r[n];a=c.attachedListener;var u=c.cleanup;c=Gs(c.optionsOrUseCapture),g(this._fragmentFiber.child,!1,bb,e,a,c),r.splice(n,1),u!==null&&u()}};function bb(e,n,a,r){return S(e).removeEventListener(n,a,r),!1}function Gs(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Rv(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Nv(e,n,a,r){if(e.length===0)return-1;r=Rv(r);for(var c=0;c<e.length;c++){var u=e[c];if(u.type===n&&u.listener===a&&Rv(u.optionsOrUseCapture)===r)return c}return-1}mi.prototype.dispatchEvent=function(e){var n=y(this._fragmentFiber);if(n===null)return!0;n=S(n);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var u=a[c];r.addEventListener(u.type,u.attachedListener,Gs(u.optionsOrUseCapture))}if(n.appendChild(r),e=r.dispatchEvent(e),a)for(c=0;c<a.length;c++)u=a[c],r.removeEventListener(u.type,u.attachedListener,Gs(u.optionsOrUseCapture));return n.removeChild(r),e}return n.dispatchEvent(e)},mi.prototype.focus=function(e){g(this._fragmentFiber.child,!0,Dv,e,void 0,void 0)};function Dv(e,n){return e.tag===6?!1:(e=S(e),Ob(e,n))}mi.prototype.focusLast=function(e){var n=[];g(this._fragmentFiber.child,!0,ih,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Dv(n[a],e);a--);};function ih(e,n){return n.push(e),!1}mi.prototype.blur=function(){var e=y(this._fragmentFiber);e!==null&&(e=S(e),e=rl(e).activeElement,e!==null&&g(this._fragmentFiber.child,!1,Mb,e,void 0,void 0))};function Mb(e,n){return e.tag===6?!1:(e=S(e),e===n||e.contains(n)?(n.blur(),!0):!1)}mi.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),g(this._fragmentFiber.child,!1,Eb,e,void 0,void 0)};function Eb(e,n){return e.tag===6||(e=S(e),n.observe(e)),!1}mi.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),g(this._fragmentFiber.child,!1,Tb,e,void 0,void 0);for(var a=n=0;a<ki.length;a++){var r=ki[a];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):ki[n++]=r}ki.length=n}};function Tb(e,n){return e.tag===6||(e=S(e),n.unobserve(e)),!1}var ki=[],ah=!1;function Ab(e,n,a){ki.push({fragmentInstance:e,observer:n,instance:a}),ah||(ah=!0,Pb(function(){ah=!1;var r=ki;ki=[];for(var c=0;c<r.length;c++){var u=r[c];u.observer.unobserve(u.instance)}}))}mi.prototype.getClientRects=function(){var e=[];return g(this._fragmentFiber.child,!1,wb,e,void 0,void 0),e};function wb(e,n){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),n.push.apply(n,a.getClientRects())}else e=S(e),n.push.apply(n,e.getClientRects());return!1}mi.prototype.getRootNode=function(e){var n=y(this._fragmentFiber);return n===null?this:S(n).getRootNode(e)},mi.prototype.compareDocumentPosition=function(e){var n=y(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];g(this._fragmentFiber.child,!1,ih,a,void 0,void 0);var r=S(n);if(a.length===0){if(a=r,b(this._fragmentFiber)){e:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break e}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=r=a.compareDocumentPosition(e);return a===e?c=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=T(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(e=S(a).compareDocumentPosition(e),c=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=S(a[0]),c=S(a[a.length-1]);var u=b(this._fragmentFiber)?n.parentElement:r;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=u.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var x=n.compareDocumentPosition(e),w=c.compareDocumentPosition(e),B=x&Node.DOCUMENT_POSITION_CONTAINED_BY||w&Node.DOCUMENT_POSITION_CONTAINED_BY;return w=r&&u&&x&Node.DOCUMENT_POSITION_FOLLOWING&&w&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===e||u&&c===e||B||w?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===e||!u&&c===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:x,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Cb(n,this._fragmentFiber,a[0],a[a.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Cb(e,n,a,r,c){var u=ke(c);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!u)e:{for(;u!==null;){if(u.tag===7&&(u===n||u.alternate===n)){a=!0;break e}u=u.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=c.ownerDocument,c===u||c===u.documentElement||c===u.body;e:{for(u=n,n=y(n);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==n&&u.alternate!==n)){u=!0;break e}u=u.return}u=!1}return u}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!u)&&!(n=u===a)&&(n=P(a,u,F),n===null?n=!1:(g(n,!0,z,u,a),u=M,M=null,n=u!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!u)&&!(n=u===r)&&(n=P(r,u,F),n===null?n=!1:(g(n,!0,O,u,r),u=M,L=M=null,n=u!==null)),n):!1}function Lv(e,n){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}mi.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(s(566));var n=[];g(this._fragmentFiber.child,!1,ih,n,void 0,void 0);var a=e!==!1;if(n.length===0){var r=T(this._fragmentFiber);if(r=a?r[1]||r[0]||y(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=S(r),Lv(e,a);return}if(r=S(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var c=n[r];c.tag===6?(c=S(c),Lv(c,a)):S(c).scrollIntoView(e),r+=a?-1:1}};function Rb(e,n){return e=S(e),Uv(e,n),!1}function Uv(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function Ov(e,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];e.addEventListener(c.type,c.attachedListener,Gs(c.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){for(var x=0,w=0;w<ki.length;w++){var B=ki[w];(B.fragmentInstance!==n||B.observer!==u||B.instance!==e)&&(ki[x++]=B)}ki.length=x,u.observe(e)}),Uv(e,n))}function Nb(e,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];e.removeEventListener(c.type,c.attachedListener,Gs(c.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){typeof u.rootMargin=="string"?Ab(n,u,e):u.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function rh(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":rh(a),De(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function Db(e,n,a,r){for(;e.nodeType===1;){var c=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(r){if(!e[Ne])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(u=e.getAttribute("rel"),u==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(u!==c.rel||e.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||e.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||e.getAttribute("title")!==(c.title==null?null:c.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(u=e.getAttribute("src"),(u!==(c.src==null?null:c.src)||e.getAttribute("type")!==(c.type==null?null:c.type)||e.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&u&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var u=c.name==null?null:""+c.name;if(c.type==="hidden"&&e.getAttribute("name")===u)return e}else return e;if(e=wi(e.nextSibling),e===null)break}return null}function Lb(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=wi(e.nextSibling),e===null))return null;return e}function Pv(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=wi(e.nextSibling),e===null))return null;return e}function sh(e){return e.data==="$?"||e.data==="$~"}function oh(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Ub(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),e._reactRetry=r}}function wi(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var lh=null;function Iv(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return wi(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function Bv(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function Ob(e,n){function a(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return r}function Pb(e){Mv(function(){Mv(function(n){return e(n)})})}function Fv(e,n,a){switch(n=rl(a),e){case"html":if(e=n.documentElement,!e)throw Error(s(452));return e;case"head":if(e=n.head,!e)throw Error(s(453));return e;case"body":if(e=n.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function zv(e,n,a){for(var r in a){var c=a[r];a.hasOwnProperty(r)&&c!=null&&Jt(e,n,r,null,ub,c)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===qi&&(e.onclick=null),De(e)}function ch(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);De(e)}var Ci=new Map,kv=new Set;function sl(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var wa=ze.d;ze.d={f:Ib,r:Bb,D:Fb,C:zb,L:kb,m:Hb,X:Vb,S:Gb,M:jb};function Ib(){var e=wa.f(),n=Ic();return e||n}function Bb(e){var n=Ze(e);n!==null&&n.tag===5&&n.type==="form"?Gg(n):wa.r(e)}var Vs=typeof document>"u"?null:document;function Hv(e,n,a){var r=Vs;if(r&&typeof n=="string"&&n){var c=yi(n);c='link[rel="'+e+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),kv.has(c)||(kv.add(c),e={rel:e,crossOrigin:a,href:n},r.querySelector(c)===null&&(n=r.createElement("link"),kn(n,"link",e),Fe(n),r.head.appendChild(n)))}}function Fb(e){wa.D(e),Hv("dns-prefetch",e,null)}function zb(e,n){wa.C(e,n),Hv("preconnect",e,n)}function kb(e,n,a){wa.L(e,n,a);var r=Vs;if(r&&e&&n){var c='link[rel="preload"][as="'+yi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+yi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+yi(a.imageSizes)+'"]')):c+='[href="'+yi(e)+'"]';var u=c;switch(n){case"style":u=js(e);break;case"script":u=Xs(e)}if(!(Ci.has(u)||(e=E({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),Ci.set(u,e),r.querySelector(c)!==null||n==="style"&&r.querySelector(ol(u))||n==="script"&&r.querySelector(ll(u))))){var x=r.createElement("link");kn(x,"link",e),n==="style"&&(x[We]=!0,x.onload=x.onerror=function(){bt(x)}),Fe(x),r.head.appendChild(x)}}}function Hb(e,n){wa.m(e,n);var a=Vs;if(a&&e){var r=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+yi(r)+'"][href="'+yi(e)+'"]',u=c;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=Xs(e)}if(!Ci.has(u)&&(e=E({rel:"modulepreload",href:e},n),Ci.set(u,e),a.querySelector(c)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(ll(u)))return}r=a.createElement("link"),kn(r,"link",e),Fe(r),a.head.appendChild(r)}}}function Gb(e,n,a){wa.S(e,n,a);var r=Vs;if(r&&e){var c=mt(r).hoistableStyles,u=js(e);n=n||"default";var x=c.get(u);if(!x){var w={loading:0,preload:null};if(x=r.querySelector(ol(u)))w.loading=5;else{e=E({rel:"stylesheet",href:e,"data-precedence":n},a),(a=Ci.get(u))&&uh(e,a);var B=x=r.createElement("link");Fe(B),kn(B,"link",e),B._p=new Promise(function(ee,fe){B.onload=ee,B.onerror=fe}),B.addEventListener("load",function(){w.loading|=1}),B.addEventListener("error",function(){w.loading|=2}),w.loading|=4,Vc(x,n,r)}x={type:"stylesheet",instance:x,count:1,state:w},c.set(u,x)}}}function Vb(e,n){wa.X(e,n);var a=Vs;if(a&&e){var r=mt(a).hoistableScripts,c=Xs(e),u=r.get(c);u||(u=a.querySelector(ll(c)),u||(e=E({src:e,async:!0},n),(n=Ci.get(c))&&fh(e,n),u=a.createElement("script"),Fe(u),kn(u,"link",e),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},r.set(c,u))}}function jb(e,n){wa.M(e,n);var a=Vs;if(a&&e){var r=mt(a).hoistableScripts,c=Xs(e),u=r.get(c);u||(u=a.querySelector(ll(c)),u||(e=E({src:e,async:!0,type:"module"},n),(n=Ci.get(c))&&fh(e,n),u=a.createElement("script"),Fe(u),kn(u,"link",e),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},r.set(c,u))}}function Gv(e,n,a,r){var c=(c=ln.current)?sl(c):null;if(!c)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=js(a.href),n=mt(c).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=js(a.href);var u=mt(c).hoistableStyles,x=u.get(e);if(x||(c=c.ownerDocument||c,x={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(e,x),(u=c.querySelector(ol(e)))?u._p||(x.instance=u,x.state.loading=5):(u=Ci.get(e),u||(u={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ci.set(e,u)),Xb(c,e,u,x.state))),n&&r===null)throw Error(s(528,""));return x}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Xs(a),n=mt(c).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function js(e){return'href="'+yi(e)+'"'}function ol(e){return'link[rel="stylesheet"]['+e+"]"}function Vv(e){return E({},e,{"data-precedence":e.precedence,precedence:null})}function Xb(e,n,a,r){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[We]!==!0){r.loading=1;return}}else n=e.createElement("link"),n[We]=!0,n.onload=n.onerror=bt.bind(null,n),kn(n,"link",a),Fe(n),e.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Xs(e){return'[src="'+yi(e)+'"]'}function ll(e){return"script[async]"+e}function jv(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=e.querySelector('style[data-href~="'+yi(a.href)+'"]');if(r)return n.instance=r,Fe(r),r;var c=E({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement("style"),Fe(r),kn(r,"style",c),Vc(r,a.precedence,e),n.instance=r;case"stylesheet":c=js(a.href);var u=e.querySelector(ol(c));if(u)return n.state.loading|=4,n.instance=u,Fe(u),u;r=Vv(a),(c=Ci.get(c))&&uh(r,c),u=(e.ownerDocument||e).createElement("link"),Fe(u);var x=u;return x._p=new Promise(function(w,B){x.onload=w,x.onerror=B}),kn(u,"link",r),n.state.loading|=4,Vc(u,a.precedence,e),n.instance=u;case"script":return u=Xs(a.src),(c=e.querySelector(ll(u)))?(n.instance=c,Fe(c),c):(r=a,(c=Ci.get(u))&&(r=E({},a),fh(r,c)),e=e.ownerDocument||e,c=e.createElement("script"),Fe(c),kn(c,"link",r),e.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Vc(r,a.precedence,e));return n.instance}function Vc(e,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=r.length?r[r.length-1]:null,u=c,x=0;x<r.length;x++){var w=r[x];if(w.dataset.precedence===n)u=w;else if(u!==c)break}u?u.parentNode.insertBefore(e,u.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function uh(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function fh(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var jc=null;function Xv(e,n,a){if(jc===null){var r=new Map,c=jc=new Map;c.set(a,r)}else c=jc,r=c.get(a),r||(r=new Map,c.set(a,r));if(r.has(e))return r;for(r.set(e,null),a=a.getElementsByTagName(e),c=0;c<a.length;c++){var u=a[c];if(!(u[Ne]||u[Tn]||e==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var x=u.getAttribute(n)||"";x=e+x;var w=r.get(x);w?w.push(u):r.set(x,[u])}}return r}function dh(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function qb(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function qv(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Wv(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Yv(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Kv(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=Yv(n),e.suspenseyImages.push(n)),e=Kb.bind(e),n.decode().then(e,e))}function Wb(e,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=js(r.href),u=n.querySelector(ol(c));if(u){n=u._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=cl.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=u,Fe(u);return}u=n.ownerDocument||n,r=Vv(r),(c=Ci.get(c))&&uh(r,c),u=u.createElement("link"),Fe(u);var x=u;x._p=new Promise(function(w,B){x.onload=w,x.onerror=B}),kn(u,"link",r),a.instance=u}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=cl.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var Xc=0;function Yb(e,n){return e.stylesheets&&e.count===0&&Wc(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var r=setTimeout(function(){if(e.stylesheets&&Wc(e,e.stylesheets),e.unsuspend){var u=e.unsuspend;e.unsuspend=null,u()}},6e4+n);0<e.imgBytes&&Xc===0&&(Xc=62500*db());var c=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Wc(e,e.stylesheets),e.unsuspend)){var u=e.unsuspend;e.unsuspend=null,u()}},(e.imgBytes>Xc?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(c)}}:null}function Zv(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Wc(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function cl(){this.count--,Zv(this)}function Kb(){this.imgCount--,Zv(this)}var qc=null;function Wc(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,qc=new Map,n.forEach(Zb,e),qc=null,cl.call(e))}function Zb(e,n){if(!(n.state.loading&4)){var a=qc.get(e);if(a)var r=a.get(null);else{a=new Map,qc.set(e,a);for(var c=e.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<c.length;u++){var x=c[u];(x.nodeName==="LINK"||x.getAttribute("media")!=="not all")&&(a.set(x.dataset.precedence,x),r=x)}r&&a.set(null,r)}c=n.instance,x=c.getAttribute("data-precedence"),u=a.get(x)||r,u===r&&a.set(null,c),a.set(x,c),this.count++,r=cl.bind(this),c.addEventListener("load",r),c.addEventListener("error",r),u?u.parentNode.insertBefore(c,u.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(c,e.firstChild)),n.state.loading|=4}}var qs={$$typeof:Z,Provider:null,Consumer:null,_currentValue:vt,_currentValue2:vt,_threadCount:0};function Qb(e,n,a,r,c,u,x,w,B){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=os(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=os(0),this.hiddenUpdates=os(null),this.identifierPrefix=r,this.onUncaughtError=c,this.onCaughtError=u,this.onRecoverableError=x,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=B,this.transitionTypes=null,this.incompleteTransitions=new Map}function Qv(e,n,a,r,c,u,x,w,B,ee,fe,Se){return e=new Qb(e,n,a,x,B,ee,fe,Se,w),n=1,u===!0&&(n|=24),u=$n(3,null,null,n),e.current=u,u.stateNode=e,n=wf(),n.refCount++,e.pooledCache=n,n.refCount++,u.memoizedState={element:r,isDehydrated:a,cache:n},Df(u),e}function Jv(e){return e?(e=xs,e):xs}function $v(e,n,a,r,c,u){c=Jv(c),r.context===null?r.context=c:r.pendingContext=c,r=Ja(n),r.payload={element:a},u=u===void 0?null:u,u!==null&&(r.callback=u),a=$a(e,r,n),a!==null&&(ii(a,e,n),ko(a,e,n))}function ex(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function hh(e,n){ex(e,n),(e=e.alternate)&&ex(e,n)}function tx(e){if(e.tag===13||e.tag===31){var n=Lr(e,67108864);n!==null&&ii(n,e,67108864),hh(e,67108864)}}function nx(e){if(e.tag===13||e.tag===31){var n=pi();n=Mo(n);var a=Lr(e,n);a!==null&&ii(a,e,n),hh(e,n)}}var Ws=!0;function Jb(e,n,a,r){var c=Ee.T;Ee.T=null;var u=ze.p;try{ze.p=2,ph(e,n,a,r)}finally{ze.p=u,Ee.T=c}}function $b(e,n,a,r){var c=Ee.T;Ee.T=null;var u=ze.p;try{ze.p=8,ph(e,n,a,r)}finally{ze.p=u,Ee.T=c}}function ph(e,n,a,r){if(Ws){var c=mh(r);if(c===null)Kd(e,n,r,Yc,a),ax(e,r);else if(tM(c,e,n,a,r))r.stopPropagation();else if(ax(e,r),n&4&&-1<eM.indexOf(e)){for(;c!==null;){var u=Ze(c);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var x=Ui(u.pendingLanes);if(x!==0){var w=u;for(w.pendingLanes|=2,w.entangledLanes|=2;x;){var B=1<<31-Ye(x);w.entanglements[1]|=B,x&=~B}na(u),(Xt&6)===0&&(Uc=pe()+500,nl(0))}}break;case 31:case 13:w=Lr(u,2),w!==null&&ii(w,u,2),Ic(),hh(u,2)}if(u=mh(r),u===null&&Kd(e,n,r,Yc,a),u===c)break;c=u}c!==null&&r.stopPropagation()}else Kd(e,n,r,null,a)}}function mh(e){return e=$u(e),gh(e)}var Yc=null;function gh(e){if(Yc=null,e=ke(e),e!==null){var n=f(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=d(n),e!==null)return e;e=null}else if(a===31){if(e=p(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return Yc=e,null}function ix(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(_e()){case Ue:return 2;case k:return 8;case xe:case me:return 32;case Oe:return 268435456;default:return 32}default:return 32}}var vh=!1,fr=null,dr=null,hr=null,ul=new Map,fl=new Map,pr=[],eM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function ax(e,n){switch(e){case"focusin":case"focusout":fr=null;break;case"dragenter":case"dragleave":dr=null;break;case"mouseover":case"mouseout":hr=null;break;case"pointerover":case"pointerout":ul.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":fl.delete(n.pointerId)}}function dl(e,n,a,r,c,u){return e===null||e.nativeEvent!==u?(e={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:u,targetContainers:[c]},n!==null&&(n=Ze(n),n!==null&&tx(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),e)}function tM(e,n,a,r,c){switch(n){case"focusin":return fr=dl(fr,e,n,a,r,c),!0;case"dragenter":return dr=dl(dr,e,n,a,r,c),!0;case"mouseover":return hr=dl(hr,e,n,a,r,c),!0;case"pointerover":var u=c.pointerId;return ul.set(u,dl(ul.get(u)||null,e,n,a,r,c)),!0;case"gotpointercapture":return u=c.pointerId,fl.set(u,dl(fl.get(u)||null,e,n,a,r,c)),!0}return!1}function rx(e){var n=ke(e.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){e.blockedOn=n,Ol(e.priority,function(){nx(a)});return}}else if(n===31){if(n=p(a),n!==null){e.blockedOn=n,Ol(e.priority,function(){nx(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Kc(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=mh(e.nativeEvent);if(a===null){a=e.nativeEvent;var r=new a.constructor(a.type,a);Ju=r,a.target.dispatchEvent(r),Ju=null}else return n=Ze(a),n!==null&&tx(n),e.blockedOn=a,!1;n.shift()}return!0}function sx(e,n,a){Kc(e)&&a.delete(n)}function nM(){vh=!1,fr!==null&&Kc(fr)&&(fr=null),dr!==null&&Kc(dr)&&(dr=null),hr!==null&&Kc(hr)&&(hr=null),ul.forEach(sx),fl.forEach(sx)}function Zc(e,n){e.blockedOn===n&&(e.blockedOn=null,vh||(vh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,nM)))}var Qc=null;function ox(e){Qc!==e&&(Qc=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Qc===e&&(Qc=null);for(var n=0;n<e.length;n+=3){var a=e[n],r=e[n+1],c=e[n+2];if(typeof r!="function"){if(gh(r||a)===null)continue;break}var u=Ze(a);u!==null&&(e.splice(n,3),n-=3,Jf(u,{pending:!0,data:c,method:a.method,action:r},r,c))}}))}function Ys(e){function n(B){return Zc(B,e)}fr!==null&&Zc(fr,e),dr!==null&&Zc(dr,e),hr!==null&&Zc(hr,e),ul.forEach(n),fl.forEach(n);for(var a=0;a<pr.length;a++){var r=pr[a];r.blockedOn===e&&(r.blockedOn=null)}for(;0<pr.length&&(a=pr[0],a.blockedOn===null);)rx(a),a.blockedOn===null&&pr.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var c=a[r],u=a[r+1],x=c[Pn]||null;if(typeof u=="function")x||ox(a);else if(x){var w=null;if(u&&u.hasAttribute("formAction")){if(c=u,x=u[Pn]||null)w=x.formAction;else if(gh(c)!==null)continue}else w=x.action;typeof w=="function"?a[r+1]=w:(a.splice(r,3),r-=3),ox(a)}}}function lx(){function e(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(x){return c=x})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,c=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function xh(e){this._internalRoot=e}Jc.prototype.render=xh.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=pi();$v(a,r,e,n,null,null)},Jc.prototype.unmount=xh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;$v(e.current,2,null,e,null,null),Ic(),n[C]=null}};function Jc(e){this._internalRoot=e}Jc.prototype.unstable_scheduleHydration=function(e){if(e){var n=Eo();e={blockedOn:null,target:e,priority:n};for(var a=0;a<pr.length&&n!==0&&n<pr[a].priority;a++);pr.splice(a,0,e),a===0&&rx(e)}};var cx=t.version;if(cx!=="19.3.1")throw Error(s(527,cx,"19.3.1"));ze.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=m(n),e=e!==null?_(e):null,e=e===null?null:e.stateNode,e};var iM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Ee,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var $c=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!$c.isDisabled&&$c.supportsFiber)try{$e=$c.inject(iM),at=$c}catch{}}return pl.createRoot=function(e,n){if(!l(e))throw Error(s(299));var a=!1,r="",c=Jg,u=$g,x=e0;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(u=n.onCaughtError),n.onRecoverableError!==void 0&&(x=n.onRecoverableError)),n=Qv(e,1,!1,null,null,a,r,null,c,u,x,lx),e[C]=n.current,Yd(e),new xh(n)},pl.hydrateRoot=function(e,n,a){if(!l(e))throw Error(s(299));var r=!1,c="",u=Jg,x=$g,w=e0,B=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(u=a.onUncaughtError),a.onCaughtError!==void 0&&(x=a.onCaughtError),a.onRecoverableError!==void 0&&(w=a.onRecoverableError),a.formState!==void 0&&(B=a.formState)),n=Qv(e,1,!0,n,a??null,r,c,B,u,x,w,lx),n.context=Jv(null),a=n.current,r=pi(),r=Mo(r),c=Ja(r),c.callback=null,$a(a,c,r),a=r,n.current.lanes=a,Ga(n,a),na(n),e[C]=n.current,Yd(e),new Jc(n)},pl.version="19.3.1",pl}var _x;function hM(){if(_x)return Sh.exports;_x=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),Sh.exports=dM(),Sh.exports}var pM=hM();/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mM=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),gM=o=>o.replace(/^([A-Z])|[\s-_]+(\w)/g,(t,i,s)=>s?s.toUpperCase():i.toLowerCase()),yx=o=>{const t=gM(o);return t.charAt(0).toUpperCase()+t.slice(1)},R_=(...o)=>o.filter((t,i,s)=>!!t&&t.trim()!==""&&s.indexOf(t)===i).join(" ").trim(),vM=o=>{for(const t in o)if(t.startsWith("aria-")||t==="role"||t==="title")return!0};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var xM={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _M=Xe.forwardRef(({color:o="currentColor",size:t=24,strokeWidth:i=2,absoluteStrokeWidth:s,className:l="",children:f,iconNode:d,...p},v)=>Xe.createElement("svg",{ref:v,...xM,width:t,height:t,stroke:o,strokeWidth:s?Number(i)*24/Number(t):i,className:R_("lucide",l),...!f&&!vM(p)&&{"aria-hidden":"true"},...p},[...d.map(([m,_])=>Xe.createElement(m,_)),...Array.isArray(f)?f:[f]]));/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const it=(o,t)=>{const i=Xe.forwardRef(({className:s,...l},f)=>Xe.createElement(_M,{ref:f,iconNode:t,className:R_(`lucide-${mM(yx(o))}`,`lucide-${o}`,s),...l}));return i.displayName=yx(o),i};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yM=[["path",{d:"m7 7 10 10",key:"1fmybs"}],["path",{d:"M17 7v10H7",key:"6fjiku"}]],SM=it("arrow-down-right",yM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bM=[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]],Sx=it("arrow-down",bM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MM=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],EM=it("arrow-left",MM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TM=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],Ua=it("arrow-right",TM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AM=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],uo=it("arrow-up-right",AM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wM=[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]],CM=it("arrow-up",wM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RM=[["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["path",{d:"M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z",key:"1l2ple"}],["path",{d:"M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z",key:"1wam0m"}]],NM=it("atom",RM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DM=[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]],LM=it("award",DM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const UM=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Iu=it("check",UM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OM=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],PM=it("circle-check",OM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IM=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}],["path",{d:"M12 11h4",key:"1jrz19"}],["path",{d:"M12 16h4",key:"n85exb"}],["path",{d:"M8 11h.01",key:"1dfujw"}],["path",{d:"M8 16h.01",key:"18s6g9"}]],BM=it("clipboard-list",IM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FM=[["path",{d:"m10.852 19.772-.383.924",key:"r7sl7d"}],["path",{d:"m13.148 14.228.383-.923",key:"1d5zpm"}],["path",{d:"M13.148 19.772a3 3 0 1 0-2.296-5.544l-.383-.923",key:"1ydik7"}],["path",{d:"m13.53 20.696-.382-.924a3 3 0 1 1-2.296-5.544",key:"1m1vsf"}],["path",{d:"m14.772 15.852.923-.383",key:"660p6e"}],["path",{d:"m14.772 18.148.923.383",key:"hrcpis"}],["path",{d:"M4.2 15.1a7 7 0 1 1 9.93-9.858A7 7 0 0 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.2",key:"j2q98n"}],["path",{d:"m9.228 15.852-.923-.383",key:"1p9ong"}],["path",{d:"m9.228 18.148-.923.383",key:"6558rz"}]],zM=it("cloud-cog",FM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kM=[["path",{d:"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z",key:"p7xjir"}]],HM=it("cloud",kM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GM=[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]],VM=it("code-xml",GM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jM=[["path",{d:"M10 2v2",key:"7u0qdc"}],["path",{d:"M14 2v2",key:"6buw04"}],["path",{d:"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1",key:"pwadti"}],["path",{d:"M6 2v2",key:"colzsn"}]],XM=it("coffee",jM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qM=[["path",{d:"M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3",key:"11bfej"}]],WM=it("command",qM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YM=[["path",{d:"M22 7.7c0-.6-.4-1.2-.8-1.5l-6.3-3.9a1.72 1.72 0 0 0-1.7 0l-10.3 6c-.5.2-.9.8-.9 1.4v6.6c0 .5.4 1.2.8 1.5l6.3 3.9a1.72 1.72 0 0 0 1.7 0l10.3-6c.5-.3.9-1 .9-1.5Z",key:"1t2lqe"}],["path",{d:"M10 21.9V14L2.1 9.1",key:"o7czzq"}],["path",{d:"m10 14 11.9-6.9",key:"zm5e20"}],["path",{d:"M14 19.8v-8.1",key:"159ecu"}],["path",{d:"M18 17.5V9.4",key:"11uown"}]],KM=it("container",YM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZM=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],Ml=it("copy",ZM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QM=[["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M17 20v2",key:"1rnc9c"}],["path",{d:"M17 2v2",key:"11trls"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M2 17h2",key:"7oei6x"}],["path",{d:"M2 7h2",key:"asdhe0"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"M20 17h2",key:"1fpfkl"}],["path",{d:"M20 7h2",key:"1o8tra"}],["path",{d:"M7 20v2",key:"4gnj0m"}],["path",{d:"M7 2v2",key:"1i4yhu"}],["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2",key:"1vbyd7"}],["rect",{x:"8",y:"8",width:"8",height:"8",rx:"1",key:"z9xiuo"}]],JM=it("cpu",QM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $M=[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]],e1=it("database",$M);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const t1=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]],El=it("external-link",t1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const n1=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],bx=it("eye",n1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i1=[["path",{d:"M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",key:"1jg4f8"}]],a1=it("facebook",i1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const r1=[["path",{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",key:"1pf5j1"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"m5 12-3 3 3 3",key:"oke12k"}],["path",{d:"m9 18 3-3-3-3",key:"112psh"}]],s1=it("file-code-2",r1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o1=[["line",{x1:"6",x2:"6",y1:"3",y2:"15",key:"17qcm7"}],["circle",{cx:"18",cy:"6",r:"3",key:"1h7g24"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["path",{d:"M18 9a9 9 0 0 1-9 9",key:"n2h4wq"}]],l1=it("git-branch",o1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c1=[["path",{d:"M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",key:"tonef"}],["path",{d:"M9 18c-4.51 2-5-2-7-2",key:"9comsn"}]],u1=it("github",c1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f1=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]],N_=it("globe",f1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d1=[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]],h1=it("graduation-cap",d1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p1=[["path",{d:"M6 5v11",key:"mdvv1e"}],["path",{d:"M12 5v6",key:"14ar3b"}],["path",{d:"M18 5v14",key:"7ji314"}]],m1=it("kanban",p1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g1=[["path",{d:"m5 8 6 6",key:"1wu5hv"}],["path",{d:"m4 14 6-6 2-3",key:"1k1g8d"}],["path",{d:"M2 5h12",key:"or177f"}],["path",{d:"M7 2h1",key:"1t2jsx"}],["path",{d:"m22 22-5-10-5 10",key:"don7ne"}],["path",{d:"M14 18h6",key:"1m8k6r"}]],v1=it("languages",g1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x1=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],D_=it("layers",x1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _1=[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z",key:"nnexq3"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12",key:"mt58a7"}]],y1=it("leaf",_1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S1=[["path",{d:"M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",key:"c2jq9f"}],["rect",{width:"4",height:"12",x:"2",y:"9",key:"mk3on5"}],["circle",{cx:"4",cy:"4",r:"2",key:"bt5ra8"}]],b1=it("linkedin",S1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M1=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]],Xp=it("mail",M1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E1=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],T1=it("map-pin",E1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A1=[["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 18h16",key:"19g7jn"}],["path",{d:"M4 6h16",key:"1o0s65"}]],w1=it("menu",A1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C1=[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]],L_=it("moon",C1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R1=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M9 21V9",key:"1oto5p"}]],N1=it("panels-top-left",R1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D1=[["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",key:"9njp5v"}]],L1=it("phone",D1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U1=[["path",{d:"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z",key:"m3kijz"}],["path",{d:"m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z",key:"1fmvmk"}],["path",{d:"M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0",key:"1f8sc4"}],["path",{d:"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5",key:"qeys4"}]],O1=it("rocket",U1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P1=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",key:"1p45f6"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}]],Mx=it("rotate-cw",P1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I1=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],B1=it("search",I1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F1=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]],z1=it("send",F1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k1=[["rect",{width:"20",height:"8",x:"2",y:"2",rx:"2",ry:"2",key:"ngkwjq"}],["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2",ry:"2",key:"iecqi9"}],["line",{x1:"6",x2:"6.01",y1:"6",y2:"6",key:"16zg32"}],["line",{x1:"6",x2:"6.01",y1:"18",y2:"18",key:"nzw8ys"}]],H1=it("server",k1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G1=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],U_=it("sun",G1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V1=[["path",{d:"M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18",key:"gugj83"}]],j1=it("table-2",V1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X1=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]],q1=it("target",X1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W1=[["path",{d:"M12 19h8",key:"baeox8"}],["path",{d:"m4 17 6-6-6-6",key:"1yngyt"}]],Y1=it("terminal",W1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K1=[["path",{d:"M13.73 4a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z",key:"14u9p9"}]],Z1=it("triangle",K1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q1=[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]],O_=it("user",Q1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J1=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744",key:"16gr8j"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]],P_=it("users",J1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $1=[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2",key:"148xed"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2",key:"1u4tom"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2",key:"75valh"}]],eE=it("wind",$1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tE=[["rect",{width:"8",height:"8",x:"3",y:"3",rx:"2",key:"by2w9f"}],["path",{d:"M7 11v4a2 2 0 0 0 2 2h4",key:"xkn7yn"}],["rect",{width:"8",height:"8",x:"13",y:"13",rx:"2",key:"1cgmvn"}]],nE=it("workflow",tE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iE=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],qp=it("x",iE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aE=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],rE=it("zap",aE),Et={brand:"THANHPHAT",fullNameLine1:"ĐẶNG THÀNH",fullNameLine2:"PHÁT",fullName:"Đặng Thành Phát",avatarImage:"./images/avatar.jpg",roleLocation:{vi:"Kỹ sư phần mềm Full-Stack · Hồ Chí Minh, Việt Nam",en:"Full-Stack Software Engineer · Ho Chi Minh City, Vietnam"},headlineLede:{vi:"Tôi làm sản phẩm thật và mang đến cho người dùng trải nghiệm tốt.",en:"I build real products and deliver great experiences for users."},contact:{phone:"+84 847 427 827",phoneHref:"tel:+84847427827",email:"shiginami2510@gmail.com",github:"https://github.com/PhatDT07",linkedin:"https://www.linkedin.com/in/%C4%91%E1%BA%B7ng-th%C3%A0nh-ph%C3%A1t-3b93823b5/",facebook:"https://www.facebook.com/thanhphats.07",address:{vi:"Phường An Nhơn, TP. Hồ Chí Minh, Việt Nam",en:"An Nhon Ward, Ho Chi Minh City, Vietnam"}},stats:[{label:{vi:"SẢN PHẨM WEB",en:"WEB PRODUCTS"},value:"10+"},{label:{vi:"KỸ NĂNG · NHÓM",en:"SKILLS · GROUPS"},value:"24 · 6"},{label:{vi:"GPA · ĐẠI HỌC FPT",en:"GPA · FPT UNIVERSITY"},value:"8.1/10"}]},Ex=["TYPESCRIPT","JAVASCRIPT","JAVA","REACT.JS","NEXT.JS","NODE.JS","EXPRESS.JS","SPRING BOOT","TAILWINDCSS","MONGODB","MYSQL","SQL SERVER","DOCKER","GITHUB ACTIONS","AZURE","VERCEL","NETLIFY","RENDER","SWAGGER / OPENAPI","POSTMAN","JIRA"],eu=[{id:"languages",title:{vi:"Ngôn ngữ",en:"Languages"},shortLabel:{vi:"Ngôn ngữ",en:"Languages"},items:[{index:"01",name:"TypeScript",note:{vi:"Type-safe Full-Stack",en:"Type-safe Full-Stack"},iconKey:"code"},{index:"02",name:"JavaScript",note:{vi:"ES6+ / Async",en:"ES6+ / Async"},iconKey:"terminal"},{index:"03",name:"Java",note:{vi:"Core & Enterprise",en:"Core & Enterprise"},iconKey:"coffee"},{index:"04",name:"HTML / CSS",note:{vi:"Semantic & Responsive",en:"Semantic & Responsive"},iconKey:"layout"}]},{id:"frameworks",title:{vi:"Framework & Thư viện",en:"Frameworks & Libraries"},shortLabel:{vi:"Framework",en:"Frameworks"},items:[{index:"05",name:"React.js",note:{vi:"SPA & Interactive UI",en:"SPA & Interactive UI"},iconKey:"atom"},{index:"06",name:"Next.js",note:{vi:"SSR / App Router",en:"SSR / App Router"},iconKey:"triangle"},{index:"07",name:"Node.js",note:{vi:"Runtime & APIs",en:"Runtime & APIs"},iconKey:"server"},{index:"08",name:"Express.js",note:{vi:"REST Services",en:"REST Services"},iconKey:"zap"},{index:"09",name:"Spring Boot",note:{vi:"Java Backend / JPA / Security",en:"Java Backend / JPA / Security"},iconKey:"leaf"},{index:"10",name:"TailwindCSS",note:{vi:"Design Systems",en:"Design Systems"},iconKey:"wind"}]},{id:"databases",title:{vi:"Cơ sở dữ liệu",en:"Databases"},shortLabel:{vi:"Cơ sở dữ liệu",en:"Database"},items:[{index:"11",name:"MongoDB",note:{vi:"NoSQL Document Store",en:"NoSQL Document Store"},iconKey:"database"},{index:"12",name:"MySQL",note:{vi:"Relational SQL",en:"Relational SQL"},iconKey:"table"},{index:"13",name:"SQL Server",note:{vi:"Enterprise RDBMS",en:"Enterprise RDBMS"},iconKey:"layers"}]},{id:"devops",title:{vi:"DevOps & Công cụ",en:"DevOps & Tooling"},shortLabel:{vi:"DevOps",en:"DevOps"},items:[{index:"14",name:"Docker",note:{vi:"Container & Compose",en:"Container & Compose"},iconKey:"container"},{index:"15",name:"GitHub Actions",note:{vi:"CI/CD Automation",en:"CI/CD Automation"},iconKey:"workflow"},{index:"16",name:"Vercel",note:{vi:"Frontend Edge Deploy",en:"Frontend Edge Deploy"},iconKey:"triangle"},{index:"17",name:"Netlify",note:{vi:"Static & JAMstack",en:"Static & JAMstack"},iconKey:"globe"},{index:"18",name:"Render",note:{vi:"Backend Cloud Hosting",en:"Backend Cloud Hosting"},iconKey:"rocket"},{index:"19",name:"Postman",note:{vi:"API Testing",en:"API Testing"},iconKey:"send"},{index:"20",name:"Swagger / OpenAPI",note:{vi:"API Documentation",en:"API Documentation"},iconKey:"fileCode"},{index:"21",name:"Azure",note:{vi:"Cloud Services",en:"Cloud Services"},iconKey:"cloudCog"}]},{id:"pm",title:{vi:"Quản lý dự án",en:"Project Management"},shortLabel:{vi:"Quản lý",en:"Management"},items:[{index:"22",name:"Jira",note:{vi:"Agile / Scrum Sprint",en:"Agile / Scrum Sprint"},iconKey:"kanban"}]},{id:"foreign",title:{vi:"Ngoại ngữ",en:"Languages Spoken"},shortLabel:{vi:"Ngoại ngữ",en:"Spoken"},items:[{index:"23",name:"Tiếng Anh (B2)",note:{vi:"Giao tiếp & đọc tài liệu kỹ thuật",en:"Upper-Intermediate · Technical fluency"},iconKey:"languages"},{index:"24",name:"Tiếng Nhật (N5)",note:{vi:"Nền tảng sơ cấp · Đang nâng cấp",en:"JLPT N5 · Actively advancing"},iconKey:"languages"}]}],sE=[{id:"web-gas",number:"01",title:"Gas Thành Nam",subtitle:{vi:"Hệ thống đặt gas trực tuyến & điều phối giao nhận đa vai trò",en:"Online Gas Ordering & Multi-Role Delivery Ecosystem"},scope:"solo",category:{vi:"Thương mại điện tử · Vận hành đa vai trò",en:"E-Commerce · Multi-Role Operations"},summary:{vi:"Website thương mại và quản trị chuỗi cung ứng gas toàn diện: đặt hàng, đổi vỏ bình, thanh toán trực tuyến và điều phối giao hàng qua 4 cổng vai trò riêng biệt.",en:"Comprehensive gas commerce and distribution web platform covering ordering, cylinder exchange, online payment, and dispatch across four dedicated role portals."},details:{vi:"Xây dựng trọn vẹn vòng đời đơn hàng cho đại lý Gas Thành Nam: khách hàng dễ dàng chọn bình/bếp gas và thanh toán qua cổng trực tuyến, quản lý duyệt đơn và kiểm soát tồn kho bình đầy — vỏ rỗng, còn shipper nhận lộ trình giao hàng cập nhật tức thì.",en:"Covers the full order lifecycle for Gas Thanh Nam: customers browse cylinders and appliances with online checkout, managers handle approvals and full/empty cylinder inventory, and shippers coordinate live deliveries."},highlights:{vi:["Phân tách rõ 4 cổng nghiệp vụ: Khách hàng, Shipper, Quản lý và Quản trị hệ thống.","Quản lý quy trình đổi vỏ bình, tồn kho và hoàn tiền minh bạch.","Tích hợp thanh toán trực tuyến, kiểm soát phân quyền và nhật ký vận hành chặt chẽ."],en:["Four tailored portals for Customers, Shippers, Managers, and System Admins.","End-to-end cylinder exchange, stock tracking, and refund workflows.","Integrated online checkout, strict access ownership, and operational audit trail."]},focus:{vi:"Đặt hàng · Giao vận · Quản lý kho vỏ bình",en:"Ordering · Dispatch · Cylinder Inventory"},image:"./images/projects/gas-1.jpg",secondaryImage:"./images/projects/gas-2.jpg",imagePosition:"top",imageFit:"contain",imageBg:"#f8fafc",visualTheme:"gas",liveUrl:"https://gasthanhnam.id.vn/",repoUrl:"https://github.com/PhatDT07"},{id:"web-parking",number:"02",title:"ParkFlow Pro",subtitle:{vi:"Nền tảng đặt chỗ & quản lý bãi đỗ xe thông minh",en:"Smart Parking Reservation & Operations Platform"},scope:"team",category:{vi:"Web Ứng Dụng · Vận hành thông minh",en:"Web Application · Smart Operations"},summary:{vi:"Giải pháp số hóa quy trình tìm kiếm, giữ chỗ bãi đỗ xe trực tuyến, tự động ước tính chi phí, quản lý tiền cọc và điều phối lượt ra/vào theo thời gian thực.",en:"End-to-end web platform digitizing parking spot discovery, reservation booking, automated fee & deposit estimation, and real-time lot occupancy tracking."},details:{vi:"ParkFlow Pro giúp tài xế tra cứu vị trí đỗ trống nhanh chóng, đặt chỗ trước với bảng tính phí ước tính & phí cọc minh bạch, đồng thời cung cấp cổng quản trị giúp chủ bãi xe theo dõi công suất, duyệt lịch đặt và tối ưu hóa vận hành hàng ngày.",en:"ParkFlow Pro lets drivers locate open bays effortlessly, reserve slots ahead with transparent estimated-fee and deposit calculations, and empowers operators to monitor live capacity, bookings, and daily turnover from a unified portal."},highlights:{vi:["Đặt chỗ trước theo khung giờ kèm tính toán phí ước tính & phí đặt cọc minh bạch.","Theo dõi trạng thái vị trí đỗ xe trực quan theo thời gian thực.","Phân luồng rõ ràng giữa khách gửi xe và quản trị vận hành bãi."],en:["Time-slot reservation workflow with transparent estimated fee & deposit logic.","Live visual slot status tracking across parking zones.","Dedicated experiences for drivers and parking lot administrators."]},focus:{vi:"Đặt chỗ · Tính phí & Cọc · Quản lý bãi",en:"Booking · Fee & Deposit · Lot Ops"},image:"./images/projects/parking.jpg",imagePosition:"bottom",imageFit:"cover",visualTheme:"parking",liveUrl:"https://parking-driver-tau.vercel.app/driver/auth",repoUrl:"https://github.com/PhatDT07"},{id:"web-smart-meet",number:"03",title:"Smart Meet",subtitle:{vi:"Thu âm cuộc họp đa ngôn ngữ & tạo biên bản tự động bằng Gemini AI",en:"AI Meeting Recorder, Multilingual Transcript & Minutes Generator"},scope:"solo",category:{vi:"AI Web App · Trợ lý cuộc họp",en:"AI Web App · Meeting Copilot"},summary:{vi:"Thu âm trực tiếp cả tab Google Meet / Zoom / Teams lẫn micro không cần Bot, chép lời song ngữ Việt + Anh & Tiếng Nhật kèm mốc thời gian và tóm tắt biên bản bằng Gemini AI.",en:"Bot-free browser recorder capturing both Google Meet / Zoom / Teams tab audio and microphone, producing timestamped VI/EN & Japanese transcripts plus Gemini AI meeting minutes."},details:{vi:"SmartMeet giải quyết bài toán ghi chép cuộc họp đa ngôn ngữ: bắt trọn âm thanh 2 phía ngay trên trình duyệt, lưu nhật ký theo mốc [MM:SS] có thể tua lại tức thì và tự động trích xuất tóm tắt, quyết định quan trọng cùng Action Items chỉ trong 1–2 giây.",en:"SmartMeet solves multilingual meeting documentation by capturing dual-channel tab + mic audio in-browser, syncing clickable [MM:SS] timelines, and generating structured summaries, decisions, and action items with Gemini AI."},highlights:{vi:["Thu trực tiếp Tab Google Meet / Zoom / Teams + Micro mà không cần mời Bot vào phòng.","Hỗ trợ nhận diện & chép lời song ngữ Việt + Anh và Tiếng Nhật kèm mốc [MM:SS].","Phân tích & sinh biên bản họp (Summary, Action Items, Decisions) bằng Gemini AI."],en:["Bot-free dual-channel capture combining browser tab audio and microphone.","Multilingual Vietnamese + English and Japanese transcription with [MM:SS] timestamps.","Instant Gemini AI minutes extracting summaries, action items, and key decisions."]},focus:{vi:"Thu âm Tab + Mic · Đa ngôn ngữ · Gemini AI",en:"Tab + Mic Capture · VI/EN/JP · Gemini AI"},image:"./images/projects/smartmeet.jpg",imagePosition:"top",imageFit:"contain",imageBg:"#070b19",visualTheme:"smartmeet",liveUrl:"https://phatdt07.github.io/SmartMeet/",repoUrl:"https://github.com/PhatDT07"},{id:"web-ngoc-hien-gallery",number:"04",title:"Ngoc Hien Gallery",subtitle:{vi:"Không gian triển lãm ảnh tương tác & chuyển động nghệ thuật",en:"Interactive Editorial Photo Exhibition & 3D Gallery"},scope:"solo",category:{vi:"Creative Web · Trải nghiệm thị giác",en:"Creative Web · Visual Storytelling"},summary:{vi:"Trang trưng bày bộ sưu tập ảnh mang phong cách tạp chí nghệ thuật với hiệu ứng mở rèm theo cuộn trang, thư viện cánh bướm, vòng xoay 3D và trình xem Lightbox mượt mà.",en:"Editorial visual archive featuring scroll-driven curtain reveals, a Butterfly Wings photo layout, an interactive 3D rotating showcase, and a refined lightbox."},details:{vi:"Dự án cá nhân chú trọng cảm xúc thị giác và độ mượt chuyển động: kết hợp nhịp cuộn mở rèm (scroll-scrubbed curtain), bố cục trưng bày ảnh tinh tế, vòng xoay 3D tùy chỉnh tốc độ & chiều quay cùng chế độ xem phóng lớn tối ưu cho từng khung hình.",en:"A solo creative frontend showcase built around visual rhythm and motion polish—pairing scroll-scrubbed reveal scenes with an interactive 3D photo carousel and crisp fullscreen lightbox viewing."},highlights:{vi:["Hiệu ứng mở màn theo nhịp cuộn trang (scroll-driven reveal) đậm chất editorial.","Vòng xoay bộ sưu tập 3D cho phép người xem tương tác đảo chiều & chỉnh tốc độ.","Trình xem ảnh Lightbox hỗ trợ phím tắt ESC và hiệu ứng chuyển cảnh nhẹ nhàng."],en:["Scroll-scrubbed opening curtain reveal with editorial typography.","Interactive 3D rotating gallery with direction and speed controls.","Smooth fullscreen lightbox viewer with keyboard navigation."]},focus:{vi:"Hiệu ứng cuộn · Vòng xoay 3D · Lightbox nghệ thuật",en:"Scroll Motion · 3D Carousel · Lightbox"},image:"./images/projects/ngoc-hien-gallery.jpg",imagePosition:"top",imageFit:"contain",imageBg:"#fff7fa",visualTheme:"gallery",liveUrl:"https://frontend-design-rose.vercel.app/",repoUrl:"https://github.com/PhatDT07"},{id:"web-birthday",number:"05",title:"Happy Birthday",subtitle:{vi:"Trải nghiệm web chúc mừng sinh nhật tương tác hiện đại",en:"Modern Interactive Birthday Celebration Experience"},scope:"solo",category:{vi:"Interactive Experience · Kể chuyện số",en:"Interactive Experience · Digital Storytelling"},summary:{vi:"Website kỷ niệm sinh nhật đa màn tương tác mang thẩm mỹ sang trọng: hiệu ứng bánh kem, nghi thức thổi nến lấp lánh, lựa chọn quà tặng vui nhộn và màn pháo hoa chúc mừng bùng nổ.",en:"Multi-stage interactive birthday celebration web app combining animated cake choreography, a candle-blowing ritual, playful gift interactions, and a celebratory fireworks finale."},details:{vi:"Được sáng tạo mới hoàn toàn theo phong cách hiện đại thay cho lối mòn cũ: dẫn dắt người xem qua chuỗi cảnh tương tác từ khoảnh khắc thổi tắt nến, bùng nổ ánh sáng lấp lánh, mở từng thẻ lời chúc ý nghĩa đến màn pháo hoa kết màn ấn tượng.",en:"Crafted from scratch with a refined modern atmosphere: guiding visitors through an interactive candle-blowing sequence, sparkling wish cards, and a high-energy celebratory climax."},highlights:{vi:["Kịch bản trải nghiệm nhiều giai đoạn nối tiếp mượt mà từ mở màn đến kết tiệc.","Nghi thức thổi nến tương tác kèm hiệu ứng hạt lấp lánh và pháo hoa rực rỡ.","Tương tác nút chọn thông minh kết hợp hệ thẻ lời chúc trình bày tinh tế."],en:["Multi-scene choreographed flow from opening stage to grand finale.","Interactive candle-blowing sequence with sparkle and fireworks animations.","Playful interactive choices paired with curated milestone wish cards."]},focus:{vi:"Hoạt ảnh đa cảnh · Tương tác thổi nến · Pháo hoa",en:"Choreographed Scenes · Candle Ritual · Finale"},image:"./images/projects/birthday.jpg",imagePosition:"center",imageFit:"contain",imageBg:"#fffbf5",visualTheme:"birthday",liveUrl:"https://phatdt07.github.io/happy-birthday/",repoUrl:"https://github.com/PhatDT07"}],oE=[{period:"09/2026 – 12/2026",company:"FPT Software",workType:{vi:"Full-time · Thực tập sinh",en:"Full-time · Internship"},role:{vi:"Intern · Kỹ sư phần mềm Full-Stack",en:"Intern · Full-Stack Software Engineer"},projectTitle:{vi:"Dự án: Hệ thống quản lý đào tạo & đánh giá năng lực (RBAC System v1.0)",en:"Project: Training & Competency Assessment Management System (RBAC System v1.0)"},bullets:{vi:["Phát triển Full-Stack (Spring Boot, Spring Data JPA, Spring Security JWT/RBAC, React + Vite, Docker) cho phân hệ Budget & Operation Info và Class Activities phục vụ đa vai trò Admin, Trainer và Trainee.","Xây dựng công thức Editable GPA Calculation có kiểm định 2 lớp Frontend & Backend (Topic Mark + Discipline Point = 100%) và bộ cấu hình Topic Assessment Configuration tự động đồng bộ cột điểm động theo trọng số & Quantity sang bảng điểm Topic Mark.","Thiết kế bảng Milestone Configuration tích hợp cơ chế khóa Draft ↔ Baselined, tự động tính lịch học theo Sessions, xuất báo cáo Excel 4 sheet (Budget & Operation Report) và ghi nhật ký Audit Log theo thời gian thực.","Tham gia làm việc toàn thời gian theo quy trình Agile/Scrum, kiểm thử API bằng Swagger/OpenAPI & Postman và hoàn thiện trọn bộ tài liệu đặc tả yêu cầu phần mềm SRS v4.0."],en:["Engineered Full-Stack modules (Spring Boot, Spring Data JPA, JWT/RBAC Security, React + Vite, Docker) for Budget & Operation Info and Class Activities across Admin, Trainer, and Trainee roles.","Built Editable GPA Calculation with two-tier FE/BE validation (Topic Mark + Discipline Point = 100%) and Topic Assessment Configuration dynamically syncing weighted & Quantity-split columns to Topic Mark while preserving trainee scores.","Implemented Milestone Configuration with Draft ↔ Baselined lock controls, session-derived topic schedules, 4-sheet Excel workbook exports, and real-time Audit Log tracking.","Worked full-time in an Agile/Scrum team, documented REST APIs with Swagger/OpenAPI, and authored the complete v4.0 Software Requirements Specification (SRS)."]}}],Ks={period:"09/2023 – 09/2026",status:{vi:"Đang theo học · Studying",en:"Currently Studying"},degree:{vi:"Kỹ thuật phần mềm (SE)",en:"Software Engineering (SE)"},school:{vi:"Đại học FPT · TP. Hồ Chí Minh",en:"FPT University · Ho Chi Minh City"},gpa:"8.1 / 10",honors:{vi:"Xếp loại Giỏi",en:"Good / Distinction Standing"}},Tx=[{index:"01",title:"Java Servlet Development",category:{vi:"Java Web Backend",en:"Java Web Backend"}},{index:"02",title:"Web Design for Everybody",category:{vi:"Frontend & Responsive Web",en:"Frontend & Responsive Web"}},{index:"03",title:"UX Research and Design",category:{vi:"Trải nghiệm người dùng (UX)",en:"User Experience (UX)"}},{index:"04",title:"Core Java Specialization",category:{vi:"Lập trình Java cốt lõi",en:"Core Java Programming"}},{index:"05",title:"Academic Skills for University Success Specialization",category:{vi:"Tư duy học thuật & Nghiên cứu",en:"Academic & Research Skills"}}],tu=[{id:"cs-gas",index:"01",tabLabel:"Gas Thành Nam",title:{vi:"Gas Thành Nam — Hệ thống đặt gas trực tuyến & điều phối giao nhận",en:"Gas Thanh Nam — Online Gas Ordering & Delivery Dispatch System"},context:{vi:"Dự án cá nhân Full-Stack · Thương mại & Giao vận đa vai trò",en:"Solo Full-Stack Project · Multi-Role Commerce & Delivery"},stackSummary:"React · Spring Boot · REST API · JWT · MongoDB · PayOS",problem:{intro:{vi:"Hệ thống được xây dựng để số hóa toàn bộ quy trình bán hàng, đổi vỏ bình và giao gas tận nhà thay cho cách ghi chép sổ sách rời rạc.",en:"Built to digitize gas cylinder ordering, shell exchange, and home delivery workflows, replacing error-prone manual spreadsheets."},points:{vi:["Khách hàng muốn đặt bình gas trực tuyến nhanh chóng thay vì gọi điện thủ công.","Cửa hàng khó quản lý đơn hàng thủ công, dễ nhầm lẫn khi cao điểm.","Không theo dõi được trạng thái giao hàng và tiến độ của nhân viên giao nhận.","Khó quản lý tồn kho bình đầy — vỏ rỗng và các chương trình khuyến mãi, voucher."],en:["Customers need to order gas cylinders online quickly instead of placing manual phone calls.","Store operators struggle to track manual orders accurately during peak hours.","No real-time visibility into delivery status or driver progress.","Difficult to track full/empty cylinder inventory alongside promotions and vouchers."]},goal:{vi:"Số hóa trọn vẹn từ bước khách đặt hàng, thanh toán đến điều phối giao nhận và quản lý kho minh bạch trên một hệ thống thống nhất.",en:"Unify customer ordering, online checkout, delivery dispatch, and transparent cylinder inventory on a single platform."}},requirements:{roles:[{actor:{vi:"Khách hàng",en:"Customer"},functions:{vi:"Đăng ký/đăng nhập, chọn bình gas, áp dụng voucher, đặt hàng và thanh toán trực tuyến.",en:"Register/login, browse gas cylinders, apply vouchers, place orders, and pay online."}},{actor:{vi:"Quản trị viên",en:"Admin"},functions:{vi:"Quản lý danh mục sản phẩm, tồn kho bình/vỏ, chương trình voucher và phân quyền tài khoản.",en:"Manage product catalog, cylinder stock, voucher campaigns, and user roles."}},{actor:{vi:"Quản lý & Giao hàng",en:"Staff & Shipper"},functions:{vi:"Duyệt đơn hàng, phân công chuyến giao, cập nhật trạng thái giao nhận và thu hồi vỏ bình.",en:"Approve orders, assign delivery batches, update delivery status, and collect empty shells."}},{actor:{vi:"Hệ thống",en:"System"},functions:{vi:"Tự động tính tổng tiền, kiểm tra điều kiện voucher, lưu lịch sử giá mua và kiểm soát quyền sở hữu.",en:"Calculate totals, validate voucher rules, store price snapshots, and enforce ownership checks."}}],rules:{vi:["Đơn hàng bắt buộc phải có ít nhất một sản phẩm hợp lệ và số lượng dương.","Không thể xác nhận hoặc chuyển giao đối với đơn hàng đã bị hủy.","Voucher phải còn hạn sử dụng, còn lượt dùng và đáp ứng giá trị đơn tối thiểu mới được áp dụng.","Chỉ chủ sở hữu đơn hàng hoặc tài khoản đúng vai trò mới được xem chi tiết thanh toán và giao nhận."],en:["Every order must contain at least one valid product with a positive quantity.","Canceled orders cannot be confirmed or dispatched for delivery.","Vouchers must be active, within usage limits, and meet minimum spend thresholds.","Only the order owner or authorized roles can inspect payment and delivery records."]}},architecture:{overview:{vi:"Tách biệt giao diện React với tầng REST API trên Spring Boot, xác thực qua JWT và kiểm soát dữ liệu tập trung bằng DTO trước khi lưu vào MongoDB.",en:"Clean separation between the React client and Spring Boot REST APIs, secured via JWT and strict DTO validation before persisting to MongoDB."},nodes:[{layer:{vi:"GIAO DIỆN NGƯỜI DÙNG",en:"CLIENT INTERFACE"},title:{vi:"React Frontend",en:"React Frontend"},detail:{vi:"4 cổng vai trò: Khách hàng, Giao hàng, Quản lý, Quản trị",en:"4 role portals: Customer, Shipper, Manager, Admin"}},{layer:{vi:"GIAO TIẾP & BẢO MẬT",en:"API & SECURITY"},title:{vi:"REST API & JWT",en:"REST API & JWT"},detail:{vi:"Xác thực token JWT, kiểm tra DTO và quyền sở hữu",en:"JWT authentication, DTO validation & ownership guards"}},{layer:{vi:"XỬ LÝ NGHIỆP VỤ",en:"BUSINESS LOGIC"},title:{vi:"Spring Boot Services",en:"Spring Boot Services"},detail:{vi:"Xử lý đơn hàng, tồn kho vỏ bình, voucher & thanh toán",en:"Order lifecycle, cylinder stock, vouchers & checkout"}},{layer:{vi:"LƯU TRỮ DỮ LIỆU",en:"DATA & PAYMENT"},title:{vi:"MongoDB & PayOS",en:"MongoDB & PayOS"},detail:{vi:"Lưu chứng từ đơn hàng, snapshot giá & cổng thanh toán",en:"Persist order records, price snapshots & PayOS gateway"}}],communication:{vi:["Giao diện React gửi yêu cầu kèm mã JWT và dữ liệu đầu vào tới REST API trên Spring Boot.","Tầng điều phối xác thực danh tính, kiểm tra quyền sở hữu (chống xem chéo đơn hàng) rồi chuyển vào tầng xử lý nghiệp vụ.","Tầng dịch vụ gom truy vấn theo lô (Batch Query) thay vì lặp từng dòng, đồng bộ trạng thái thanh toán PayOS và lưu vào MongoDB."],en:["The React client sends authenticated requests with JWT headers and validated payloads to Spring Boot REST endpoints.","The API layer verifies identity and resource ownership before delegating to domain services.","Services execute batched MongoDB queries to avoid N+1 bottlenecks and synchronize payment states with PayOS."]}},businessFlow:{scenario:{vi:"Khách hàng đặt một bình gas",en:"Customer places a gas cylinder order"},steps:[{actor:{vi:"Khách hàng",en:"Customer"},action:{vi:"Chọn bình gas, nhập địa chỉ giao hàng, áp dụng mã voucher (nếu có) và bấm đặt hàng.",en:"Select gas cylinder, enter delivery address, apply an optional voucher, and submit order."}},{actor:{vi:"Backend xử lý",en:"Backend Validation"},action:{vi:"Kiểm tra tồn kho sản phẩm, tính lại tổng tiền, xác thực điều kiện voucher và khởi tạo thanh toán.",en:"Verify product stock, recalculate pricing, validate voucher eligibility, and initiate checkout."}},{actor:{vi:"Cơ sở dữ liệu",en:"Database Persistence"},action:{vi:"Lưu đơn hàng kèm giá tại thời điểm mua (Snapshot) vào MongoDB và cập nhật số lượng kho.",en:"Persist order with immutable price snapshots in MongoDB and deduct inventory counts."}},{actor:{vi:"Tạo đơn thành công",en:"Order Created"},action:{vi:"Đơn hàng được tạo thành công, gửi điều phối tới nhân viên giao hàng và cập nhật trạng thái từng chặng.",en:"Order confirmed, dispatched to delivery staff, and tracked across every fulfillment stage."}}]},decisions:[{topic:{vi:"Backend",en:"Backend Framework"},decision:{vi:"Spring Boot",en:"Spring Boot"},reason:{vi:"Hệ sinh thái Java ổn định, phân tầng rõ ràng và hỗ trợ bảo mật chặt chẽ.",en:"Mature Java ecosystem with clean layered architecture and strong security support."}},{topic:{vi:"Giao tiếp API",en:"API Design"},decision:{vi:"REST API + DTO",en:"REST API + DTO"},reason:{vi:"Dễ tích hợp frontend và ẩn hoàn toàn trường nhạy cảm khỏi Entity thô.",en:"Clean frontend integration while preventing sensitive Entity fields from leaking."}},{topic:{vi:"Xác thực & Phân quyền",en:"Auth & Security"},decision:{vi:"JWT + Kiểm tra chủ sở hữu",en:"JWT + Ownership Guard"},reason:{vi:"Xác thực từng request và chặn truy cập chéo dữ liệu đơn hàng/thanh toán.",en:"Stateless request verification and strict protection against IDOR access."}},{topic:{vi:"Cơ sở dữ liệu",en:"Database"},decision:{vi:"MongoDB + Truy vấn theo lô",en:"MongoDB + Batch Loading"},reason:{vi:"Linh hoạt với cấu trúc dữ liệu đơn hàng hiện tại và giảm truy vấn N+1 khi tải danh sách.",en:"Flexible schema for evolving order catalogs paired with batched lookups to curb N+1."}},{topic:{vi:"Toàn vẹn hóa đơn",en:"Price Integrity"},decision:{vi:"Lưu Snapshot giá mua",en:"Order Price Snapshots"},reason:{vi:"Giữ lịch sử hóa đơn chính xác tuyệt đối kể cả khi giá bán gas thay đổi sau này.",en:"Keeps historical invoices immutable even when catalog gas prices change later."}}]},{id:"cs-parking",index:"02",tabLabel:"ParkFlow Pro",title:{vi:"ParkFlow Pro — Nền tảng đặt chỗ & vận hành bãi đỗ xe thông minh",en:"ParkFlow Pro — Smart Parking Reservation & Operations Platform"},context:{vi:"Dự án nhóm Ứng dụng Web · Đặt chỗ & Vận hành bãi đỗ xe",en:"Team Web Application · Smart Parking Reservation & Operations"},stackSummary:"React · TypeScript · REST API · JWT · Cơ sở dữ liệu SQL",problem:{intro:{vi:"Hệ thống giải quyết tình trạng ùn tắc khi tìm chỗ đỗ giờ cao điểm và thiếu minh bạch trong tính phí, đặt cọc tại các bãi giữ xe truyền thống.",en:"Solves peak-hour spot hunting delays and inconsistent fee/deposit handling in traditional parking operations."},points:{vi:["Tài xế mất nhiều thời gian chạy vòng tìm chỗ trống vào khung giờ cao điểm.","Chủ bãi xe thường gặp tình trạng giữ chỗ ảo (khách đặt nhưng không tới).","Cách tính phí gửi xe và khoản tiền cọc thủ công dễ gây nhầm lẫn, thiếu minh bạch.","Khó theo dõi công suất khu vực Zone A/B và lịch sử xe ra vào theo thời gian thực."],en:["Drivers waste time circling parking lots searching for open spots at peak hours.","Lot operators face frequent no-shows from unverified spot reservations.","Manual fee and deposit estimates lack transparency and consistency.","Hard to track live Zone A/B capacity and entry/exit logs in real time."]},goal:{vi:"Giúp tài xế xem sơ đồ ô trống trực quan, biết trước chi phí & tiền cọc, đồng thời hỗ trợ chủ bãi kiểm soát lịch đặt và lượt ra vào chính xác.",en:"Provide live slot maps with transparent fee/deposit previews for drivers while giving operators accurate gate and occupancy control."}},requirements:{roles:[{actor:{vi:"Tài xế",en:"Driver"},functions:{vi:"Tìm bãi đỗ, xem ô trống Zone A/B, chọn khung giờ, đặt chỗ và thanh toán tiền cọc.",en:"Search lots, view live Zone A/B availability, choose time windows, book spots, and pay deposits."}},{actor:{vi:"Quản trị bãi xe",en:"Lot Admin"},functions:{vi:"Cấu hình sơ đồ ô đỗ, đơn giá theo giờ, theo dõi công suất bãi và doanh thu.",en:"Configure parking bay maps, hourly pricing tiers, live occupancy, and revenue metrics."}},{actor:{vi:"Nhân viên cổng bãi",en:"Gate Staff"},functions:{vi:"Quét mã check-in khi xe vào, đối soát tiền cọc và xác nhận xe rời bãi.",en:"Scan check-in passes at entry, reconcile deposits, and confirm vehicle exit."}},{actor:{vi:"Hệ thống",en:"System"},functions:{vi:"Khóa trùng khung giờ đặt chỗ, tự động tính phí ước tính + cọc 50% và giải phóng ô khi hoàn tất.",en:"Lock conflicting time slots, compute estimated fee + 50% deposit, and release bays upon checkout."}}],rules:{vi:["Không cho phép hai tài xế đặt cùng một vị trí ô đỗ trong khung giờ giao nhau.","Đơn đặt chỗ chỉ chuyển sang trạng thái Đã đặt sau khi tính đủ phí ước tính và khoản cọc 50%.","Không thể check-in đối với đơn đặt chỗ đã hủy hoặc đã quá thời gian giữ chỗ quy định.","Khi xe rời bãi, tiền cọc được khấu trừ trực tiếp vào tổng hóa đơn và ô đỗ tự động chuyển về Trống."],en:["Two drivers cannot reserve the same bay across overlapping time windows.","Reservations transition to Reserved only after estimated fee and 50% deposit confirmation.","Canceled or expired reservations cannot be checked in at the gate.","On vehicle exit, the upfront deposit deducts from total checkout fees and frees the bay."]}},architecture:{overview:{vi:"Kiến trúc client-server rõ ràng giữa ứng dụng React + TypeScript và dịch vụ REST API quản lý khóa trạng thái ô đỗ cùng bộ tính phí đặt cọc.",en:"Clear client-server architecture connecting a React + TypeScript UI to REST API services handling slot state locking and pricing rules."},nodes:[{layer:{vi:"GIAO DIỆN ĐẶT CHỖ",en:"BOOKING INTERFACE"},title:{vi:"React + TypeScript",en:"React + TypeScript"},detail:{vi:"Sơ đồ ô đỗ Zone A/B & bảng ước tính chi phí trực quan",en:"Visual Zone A/B bay map & real-time fee estimator"}},{layer:{vi:"CỔNG API & XÁC THỰC",en:"API & AUTH"},title:{vi:"REST API & JWT",en:"REST API & JWT"},detail:{vi:"Phân tách luồng Tài xế, Nhân viên cổng và Quản trị bãi",en:"Separates Driver, Gate Staff, and Admin permissions"}},{layer:{vi:"ĐIỀU PHỐI & TÍNH PHÍ",en:"BOOKING ENGINE"},title:{vi:"Quản lý khóa ô & Phí",en:"Slot Lock & Pricing"},detail:{vi:"Kiểm tra xung đột khung giờ & trích cọc 50% minh bạch",en:"Time-window conflict checks & transparent 50% deposits"}},{layer:{vi:"LƯU TRỮ & ĐỐI SOÁT",en:"STORAGE & GATE"},title:{vi:"Cơ sở dữ liệu SQL",en:"Relational SQL DB"},detail:{vi:"Lưu trạng thái ô đỗ, mã check-in & nhật ký ra/vào",en:"Stores bay states, check-in passes & gate logs"}}],communication:{vi:["Giao diện gửi truy vấn trạng thái ô đỗ theo khung giờ để cập nhật sơ đồ Zone A/B chính xác.","Khi tài xế xác nhận đặt chỗ, API kiểm tra giao nhau khung giờ và tính toán phí ước tính cùng tiền cọc.","Cơ sở dữ liệu khóa trạng thái ô sang Đã đặt (Reserved), sinh mã check-in và đồng bộ tức thì cho nhân viên cổng."],en:["The UI queries bay availability by time window to render accurate Zone A/B occupancy maps.","On submission, APIs validate non-overlapping time windows and calculate estimated fees plus deposits.","Database locks the bay as Reserved, issues a gate pass, and updates operator dashboards immediately."]}},businessFlow:{scenario:{vi:"Tài xế đặt trước một vị trí đỗ xe",en:"Driver reserves a parking bay ahead of time"},steps:[{actor:{vi:"Tài xế",en:"Driver"},action:{vi:"Xem sơ đồ Zone A/B, chọn ô còn trống cùng khung giờ dự kiến gửi xe và nhấn đặt chỗ.",en:"Inspect Zone A/B map, pick an open bay and time window, and submit reservation."}},{actor:{vi:"Backend xử lý",en:"Backend Check"},action:{vi:"Kiểm tra xung đột lịch đặt cùng khung giờ, tính tổng phí ước tính và mức cọc 50%.",en:"Validate against overlapping bookings and compute estimated total fee plus 50% deposit."}},{actor:{vi:"Cơ sở dữ liệu",en:"Database Lock"},action:{vi:"Lưu đơn đặt chỗ, khóa trạng thái ô đỗ sang Đã đặt và cấp mã xác nhận check-in.",en:"Persist reservation, lock bay status to Reserved, and generate a gate check-in pass."}},{actor:{vi:"Check-in & Hoàn tất",en:"Check-in & Exit"},action:{vi:"Nhân viên cổng xác nhận xe vào bãi, khấu trừ tiền cọc khi thanh toán và giải phóng ô về Trống.",en:"Gate staff verifies vehicle arrival, deducts deposit at exit, and releases the bay."}}]},decisions:[{topic:{vi:"Giao diện người dùng",en:"Frontend Stack"},decision:{vi:"React + TypeScript",en:"React + TypeScript"},reason:{vi:"Cập nhật trạng thái sơ đồ ô đỗ mượt mà và kiểm soát chặt chẽ kiểu dữ liệu đặt chỗ.",en:"Responsive visual map updates paired with strict reservation type safety."}},{topic:{vi:"Giao tiếp hệ thống",en:"API Protocol"},decision:{vi:"REST API",en:"REST API"},reason:{vi:"Chuẩn hóa luồng đặt chỗ, check-in cổng bãi và thống kê công suất bãi xe.",en:"Standardizes endpoints across booking, gate check-in, and capacity reporting."}},{topic:{vi:"Chống đặt trùng ô",en:"Concurrency Guard"},decision:{vi:"Khóa theo khung giờ",en:"Time-Slot State Lock"},reason:{vi:"Đảm bảo hai tài xế không bao giờ giữ cùng một vị trí đỗ vào khung giờ giao nhau.",en:"Prevents double-booking the same physical bay during overlapping windows."}},{topic:{vi:"Chính sách cọc",en:"Pricing Engine"},decision:{vi:"Phí ước tính + Cọc 50%",en:"Fee Estimate + 50% Deposit"},reason:{vi:"Giảm tỷ lệ giữ chỗ ảo, minh bạch chi phí từ đầu và trừ thẳng vào hóa đơn cuối.",en:"Minimizes no-shows, clarifies upfront cost, and deducts cleanly at checkout."}},{topic:{vi:"Cơ sở dữ liệu",en:"Database"},decision:{vi:"Cơ sở dữ liệu quan hệ (SQL)",en:"Relational SQL DB"},reason:{vi:"Bảo đảm tính nhất quán giao dịch khi khóa ô đỗ và đối soát hóa đơn ra vào bãi.",en:"Guarantees transactional consistency for slot locks and financial reconciliation."}}]}],Be={nav:{about:{vi:"Giới thiệu",en:"About"},skills:{vi:"Kỹ năng",en:"Skills"},projects:{vi:"Dự án",en:"Projects"},caseStudies:{vi:"Phân tích dự án",en:"Case Studies"},experience:{vi:"Kinh nghiệm",en:"Experience"},contact:{vi:"Liên hệ",en:"Contact"}},hero:{ctaProjects:{vi:"Xem dự án",en:"View Projects"},ctaContact:{vi:"Liên hệ",en:"Get in Touch"},copyEmail:{vi:"Sao chép Email",en:"Copy Email"},copied:{vi:"Đã sao chép!",en:"Copied!"},flipBadge:{vi:"Lật thẻ",en:"Flip pass"}},skills:{eyebrow:{vi:"BỘ KỸ NĂNG",en:"CAPABILITY MATRIX"},title:{vi:"Kỹ năng",en:"Skills"},allFilter:{vi:"Tất cả",en:"All"},summaryUnit:{vi:"mục · 6 nhóm",en:"items · 6 groups"}},projects:{eyebrow:{vi:"DỰ ÁN TIÊU BIỂU",en:"SELECTED WORKS"},title:{vi:"Kiến tạo sản phẩm",en:"Building Products"},badgeTeam:{vi:"Dự án nhóm",en:"Team Project"},badgeSolo:{vi:"Dự án cá nhân",en:"Solo Project"},specScope:{vi:"HÌNH THỨC",en:"COLLABORATION"},specType:{vi:"LOẠI SẢN PHẨM",en:"PRODUCT TYPE"},specFocus:{vi:"TRỌNG TÂM",en:"CORE FOCUS"},viewDetails:{vi:"Xem chi tiết",en:"Inspect Overview"},visitLive:{vi:"Truy cập Web",en:"Open Live Site"},drawerHighlights:{vi:"Điểm nổi bật của sản phẩm",en:"Key Product Highlights"}},caseStudies:{eyebrow:{vi:"PHÂN TÍCH HỆ THỐNG",en:"SYSTEM DEEP DIVES"},title:{vi:"Phân tích dự án",en:"Case Studies"},subtitle:{vi:"Chọn dự án và từng mục bên dưới để xem rõ bài toán, phân tích yêu cầu, kiến trúc hệ thống, luồng nghiệp vụ và quyết định kỹ thuật.",en:"Select a project and section tab below to inspect the problem statement, requirements, system architecture, business flow, and technical decisions."},caseBadge:{vi:"DỰ ÁN",en:"CASE"},tabProblem:{vi:"Bài toán",en:"Problem Statement"},tabRequirements:{vi:"Phân tích yêu cầu",en:"Requirements"},tabArchitecture:{vi:"Kiến trúc hệ thống",en:"Architecture"},tabFlow:{vi:"Luồng nghiệp vụ",en:"Business Flow"},tabDecisions:{vi:"Quyết định kỹ thuật",en:"Technical Decisions"},problemGoal:{vi:"MỤC TIÊU HỆ THỐNG",en:"SYSTEM GOAL"},rolesHeading:{vi:"PHÂN TÁCH CHỨC NĂNG THEO ĐỐI TƯỢNG",en:"ROLE & CAPABILITY MATRIX"},colActor:{vi:"Đối tượng",en:"Actor"},colFunctions:{vi:"Chức năng chính",en:"Core Functions"},businessRules:{vi:"QUY TẮC NGHIỆP VỤ",en:"BUSINESS RULES"},commTitle:{vi:"CÁCH CÁC THÀNH PHẦN GIAO TIẾP",en:"COMPONENT COMMUNICATION"},scenarioLabel:{vi:"KỊCH BẢN MINH HỌA",en:"EXAMPLE SCENARIO"},colTopic:{vi:"Vấn đề",en:"Concern"},colDecision:{vi:"Quyết định",en:"Decision"},colReason:{vi:"Lý do",en:"Rationale"},prevPart:{vi:"Phần trước",en:"Previous"},nextPart:{vi:"Phần tiếp theo",en:"Next"}},journey:{eyebrow:{vi:"HÀNH TRÌNH",en:"THE JOURNEY"},title:{vi:"Kinh nghiệm",en:"Experience"},educationTitle:{vi:"Học vấn",en:"Education"},certificationsTitle:{vi:"Chứng chỉ",en:"Certifications"}},contact:{eyebrow:{vi:"BƯỚC TIẾP THEO",en:"NEXT STEP"},title:{vi:"Liên hệ",en:"Contact"},lede:{vi:"Đang mở đón cơ hội Full-Stack và những dự án sản phẩm thú vị tại TP. Hồ Chí Minh & Remote.",en:"Open to Full-Stack roles and meaningful product collaborations in Ho Chi Minh City & Remote."},emailLabel:{vi:"EMAIL TRỰC TIẾP",en:"DIRECT EMAIL"},phoneLabel:{vi:"ĐIỆN THOẠI",en:"PHONE"},locationLabel:{vi:"KHU VỰC",en:"LOCATION"},ctaLinkedin:{vi:"Nhắn qua LinkedIn",en:"Message on LinkedIn"},ctaFacebook:{vi:"Facebook · @thanhphats.07",en:"Facebook · @thanhphats.07"},ctaGithub:{vi:"GitHub · PhatDT07",en:"GitHub · PhatDT07"},copyHint:{vi:"Sao chép",en:"Copy"}},palette:{placeholder:{vi:"Tìm mục, chuyển giao diện, sao chép liên hệ...",en:"Jump to section, toggle theme, copy contact..."},empty:{vi:"Không tìm thấy lệnh phù hợp.",en:"No matching commands."},hint:{vi:"Lệnh nhanh",en:"Quick Actions"}}};function lE(o){Xe.useEffect(()=>{const t=window.matchMedia("(prefers-reduced-motion: reduce)").matches,i=()=>{document.querySelectorAll(".reveal").forEach(p=>{p.classList.add("is-visible")})};if(t||typeof IntersectionObserver>"u"){i();return}const s=new IntersectionObserver(p=>{p.forEach(v=>{v.isIntersecting&&(v.target.classList.add("is-visible"),s.unobserve(v.target))})},{threshold:.06,rootMargin:"0px 0px -24px 0px"}),l=()=>{document.querySelectorAll(".reveal:not(.is-visible)").forEach(p=>{s.observe(p)})};l();const f=new MutationObserver(()=>{l()}),d=document.getElementById("main")??document.body;return f.observe(d,{childList:!0,subtree:!0}),()=>{f.disconnect(),s.disconnect()}},[o])}function cE(){const[o,t]=Xe.useState({isScrolled:!1,isTucked:!1,progress:0});return Xe.useEffect(()=>{let i=window.scrollY,s=0;const l=()=>{s=0;const d=window.scrollY,p=document.documentElement.scrollHeight-window.innerHeight,v=p>0?Math.min(1,Math.max(0,d/p)):0,m=d-i;t(_=>{const g=d>80;let y=_.isTucked;return d<140?y=!1:m>8&&d>260?y=!0:m<-6&&(y=!1),{isScrolled:g,isTucked:y,progress:v}}),i=d},f=()=>{s||(s=window.requestAnimationFrame(l))};return l(),window.addEventListener("scroll",f,{passive:!0}),()=>{window.removeEventListener("scroll",f),s&&window.cancelAnimationFrame(s)}},[]),o}function uE(o){const[t,i]=Xe.useState(o[0]??"about");return Xe.useEffect(()=>{let s=0;const l=()=>{s=0;const d=window.scrollY,p=window.innerHeight,v=document.documentElement.scrollHeight;if(d+p>=v-64){i(o[o.length-1]??"contact");return}const m=d+p*.34;let _=o[0]??"about";for(const g of o){const y=document.getElementById(g);y&&y.offsetTop<=m&&(_=g)}i(_)},f=()=>{s||(s=window.requestAnimationFrame(l))};return l(),window.addEventListener("scroll",f,{passive:!0}),window.addEventListener("resize",f,{passive:!0}),()=>{window.removeEventListener("scroll",f),window.removeEventListener("resize",f),s&&window.cancelAnimationFrame(s)}},[o]),t}function fE(){const[o,t]=Xe.useState("");return Xe.useEffect(()=>{const i=()=>{try{return new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Ho_Chi_Minh",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1}).format(new Date)}catch{return new Date().toTimeString().slice(0,8)}};t(i());const s=window.setInterval(()=>t(i()),1e3);return()=>window.clearInterval(s)},[]),o}const Ax=[{id:"about",key:"about"},{id:"skills",key:"skills"},{id:"portfolio",key:"projects"},{id:"case-studies",key:"caseStudies"},{id:"experience",key:"experience"},{id:"contact",key:"contact"}];function dE({activeSection:o,theme:t,onToggleTheme:i,lang:s,onToggleLang:l,onOpenPalette:f}){const{isScrolled:d,isTucked:p,progress:v}=cE(),[m,_]=Xe.useState(!1);return Xe.useEffect(()=>{if(!m)return;const g=y=>{y.key==="Escape"&&_(!1)};return window.addEventListener("keydown",g),()=>window.removeEventListener("keydown",g)},[m]),h.jsxs(h.Fragment,{children:[h.jsx("div",{"aria-hidden":"true",className:"fixed top-0 left-0 right-0 z-[60] h-[2px] pointer-events-none",style:{backgroundColor:"transparent"},children:h.jsx("div",{className:"h-full origin-left transition-transform duration-100",style:{transform:`scaleX(${v})`,background:"linear-gradient(90deg, var(--accent) 0%, var(--ember) 100%)"}})}),h.jsx("header",{className:`site-header ${d?"is-scrolled":""} ${p&&!m?"is-tucked":""}`,children:h.jsxs("div",{className:"header-inner",children:[h.jsxs("a",{href:"#about",className:"inline-flex items-center gap-2.5 no-underline group","aria-label":Et.fullName,children:[h.jsx("span",{className:"w-2 h-2 inline-block transition-transform duration-300 group-hover:rotate-45",style:{backgroundColor:"var(--accent)"}}),h.jsx("span",{className:"font-display text-[1.25rem] tracking-[0.04em]",style:{color:"var(--ink-50)"},children:Et.brand})]}),h.jsx("nav",{"aria-label":"Primary navigation",className:"hidden md:flex items-center gap-6 lg:gap-7",children:Ax.map(g=>h.jsx("a",{href:`#${g.id}`,className:"nav-link","aria-current":o===g.id?"true":void 0,children:Be.nav[g.key][s]},g.id))}),h.jsxs("div",{className:"flex items-center gap-2",children:[h.jsxs("button",{type:"button",onClick:f,title:"Command Palette (Ctrl+K)",className:"hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[4px] border text-[0.72rem] font-mono-tab cursor-pointer transition-colors",style:{borderColor:"var(--hairline-strong)",color:"var(--ink-300)",backgroundColor:"transparent"},onMouseEnter:g=>{g.currentTarget.style.borderColor="var(--accent)",g.currentTarget.style.color="var(--ink-50)"},onMouseLeave:g=>{g.currentTarget.style.borderColor="var(--hairline-strong)",g.currentTarget.style.color="var(--ink-300)"},children:[h.jsx(WM,{className:"w-3 h-3"}),h.jsx("span",{children:"K"})]}),h.jsx("button",{type:"button",onClick:l,"aria-label":"Toggle language",className:"px-2.5 py-1.5 rounded-[4px] border text-[0.72rem] font-mono-tab tracking-wider cursor-pointer transition-colors",style:{borderColor:"var(--hairline-strong)",color:"var(--ink-100)",backgroundColor:"transparent"},onMouseEnter:g=>{g.currentTarget.style.borderColor="var(--accent)",g.currentTarget.style.color="var(--accent)"},onMouseLeave:g=>{g.currentTarget.style.borderColor="var(--hairline-strong)",g.currentTarget.style.color="var(--ink-100)"},children:s==="vi"?"VI":"EN"}),h.jsx("button",{type:"button",onClick:i,"aria-label":t==="dark"?"Switch to light mode":"Switch to dark mode",className:"w-9 h-9 inline-flex items-center justify-center rounded-[4px] border cursor-pointer transition-colors",style:{borderColor:"var(--hairline-strong)",color:"var(--ink-100)",backgroundColor:"transparent"},onMouseEnter:g=>{g.currentTarget.style.borderColor="var(--accent)",g.currentTarget.style.color="var(--accent)"},onMouseLeave:g=>{g.currentTarget.style.borderColor="var(--hairline-strong)",g.currentTarget.style.color="var(--ink-100)"},children:t==="dark"?h.jsx(U_,{className:"w-4 h-4"}):h.jsx(L_,{className:"w-4 h-4"})}),h.jsx("button",{type:"button",onClick:()=>_(g=>!g),"aria-expanded":m,"aria-label":"Toggle mobile menu",className:"md:hidden w-9 h-9 inline-flex items-center justify-center rounded-[4px] border cursor-pointer",style:{borderColor:"var(--hairline-strong)",color:"var(--ink-100)"},children:m?h.jsx(qp,{className:"w-4 h-4"}):h.jsx(w1,{className:"w-4 h-4"})})]})]})}),m&&h.jsxs("div",{className:"fixed inset-0 z-40 md:hidden flex flex-col justify-between pt-24 pb-10 px-6",style:{backgroundColor:"var(--bg-deepest)",borderBottom:"1px solid var(--hairline)"},children:[h.jsx("nav",{className:"flex flex-col border-t",style:{borderColor:"var(--hairline)"},children:Ax.map((g,y)=>h.jsxs("a",{href:`#${g.id}`,onClick:()=>_(!1),className:"flex items-baseline justify-between py-5 border-b no-underline",style:{borderColor:"var(--hairline)",color:o===g.id?"var(--accent)":"var(--ink-100)"},children:[h.jsx("span",{className:"font-display text-3xl tracking-wide",children:Be.nav[g.key][s]}),h.jsxs("span",{className:"font-mono-tab text-xs",style:{color:"var(--ink-400)"},children:["0",y+1]})]},g.id))}),h.jsxs("div",{className:"flex items-center justify-between pt-6 font-mono-tab text-xs",style:{color:"var(--ink-400)"},children:[h.jsx("span",{children:Et.contact.email}),h.jsx("span",{children:s==="vi"?"TP. HCM · VN":"HCMC · VN"})]})]})]})}const wx=[[255,107,107],[245,166,74],[45,212,191],[56,189,248],[255,241,193]],Zr=128,Cx=4.2,Rx=1.55,Nx=66;function hE({pointerRef:o}){const t=Xe.useRef(null);return Xe.useEffect(()=>{var D;const i=t.current;if(!i)return;const s=i.getContext("2d");if(!s)return;const l=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let f=document.documentElement.getAttribute("data-theme")==="light",d=[],p=((D=i.parentElement)==null?void 0:D.clientWidth)||380,v=Math.min(2,window.devicePixelRatio||1),m=0;const _=()=>{var E;p=((E=i.parentElement)==null?void 0:E.clientWidth)||380,v=Math.min(2,window.devicePixelRatio||1),i.width=Math.max(1,Math.round(p*v)),i.height=Math.round(Zr*v),i.style.width=`${p}px`,i.style.height=`${Zr}px`;const S=document.createElement("canvas");S.width=Math.max(1,Math.round(p)),S.height=Zr;const M=S.getContext("2d");if(!M)return;let L=84;M.font=`800 ${L}px "Be Vietnam Pro", "Inter", system-ui, sans-serif`;const z=M.measureText("Portfolio").width,O=Math.max(180,p-20);z>O&&(L=Math.floor(L*O/z)),M.clearRect(0,0,S.width,S.height),M.font=`800 ${L}px "Be Vietnam Pro", "Inter", system-ui, sans-serif`,M.textAlign="center",M.textBaseline="middle",M.fillStyle="#ffffff",M.fillText("Portfolio",p*.5,Zr*.54);const F=M.getImageData(0,0,S.width,S.height).data,P=[];for(let N=4;N<Zr-4;N+=Cx){const te=Math.round(N);for(let j=4;j<p-4;j+=Cx){const K=Math.round(j);if(F[(te*S.width+K)*4+3]>110){const V=(K+te)%wx.length;P.push({ox:j,oy:N,x:j,y:N,vx:0,vy:0,heat:0,rgb:wx[V],phase:(K*.13+te*.07)%(Math.PI*2)})}}}d=P},g=()=>{s.setTransform(v,0,0,v,0,0),s.clearRect(0,0,p,Zr),s.fillStyle=f?"rgba(55, 75, 86, 0.34)":"rgba(151, 170, 181, 0.46)";for(let S=0;S<d.length;S++){const M=d[S];s.beginPath(),s.arc(M.ox,M.oy,Rx,0,Math.PI*2),s.fill()}};_(),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{_(),l&&g()});const y=new MutationObserver(()=>{f=document.documentElement.getAttribute("data-theme")==="light",l&&g()});y.observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]});const b=new ResizeObserver(()=>{_(),l&&g()});if(i.parentElement&&b.observe(i.parentElement),l)return g(),()=>{y.disconnect(),b.disconnect()};const T=S=>{s.setTransform(v,0,0,v,0,0),s.clearRect(0,0,p,Zr);const M=o.current,L=f?[55,75,86]:[151,170,181],z=f?.34:.46,O=S*.004;for(let F=0;F<d.length;F++){const P=d[F];if(M.active){const V=P.x-M.x,U=P.y-M.y,Z=Math.hypot(V,U);if(Z<Nx){const W=1-Z/Nx,H=Z>.001?V/Z:Math.cos(P.phase),ue=Z>.001?U/Z:Math.sin(P.phase),ne=W*W*4.4,oe=Math.sin(O*2.2+P.phase)*W*.65,ge=Math.cos(O*2.5+P.phase)*W*.65;P.vx+=H*ne+oe,P.vy+=ue*ne+ge,P.heat=Math.min(1,Math.max(P.heat,.45+W*.55))}}P.vx+=(P.ox-P.x)*.11,P.vy+=(P.oy-P.y)*.11,P.vx*=.82,P.vy*=.82,P.x+=P.vx,P.y+=P.vy,P.heat*=.92,P.heat<.005&&(P.heat=0);const E=P.heat,N=Math.round(L[0]+(P.rgb[0]-L[0])*E),te=Math.round(L[1]+(P.rgb[1]-L[1])*E),j=Math.round(L[2]+(P.rgb[2]-L[2])*E),K=z+(1-z)*Math.min(1,E*1.15),G=Rx+E*1.05;E>.08&&(s.fillStyle=`rgba(${P.rgb[0]}, ${P.rgb[1]}, ${P.rgb[2]}, ${(E*.28).toFixed(3)})`,s.beginPath(),s.arc(P.x,P.y,G*2.25,0,Math.PI*2),s.fill()),s.fillStyle=`rgba(${N}, ${te}, ${j}, ${K.toFixed(3)})`,s.beginPath(),s.arc(P.x,P.y,G,0,Math.PI*2),s.fill()}m=window.requestAnimationFrame(T)};return m=window.requestAnimationFrame(T),()=>{window.cancelAnimationFrame(m),y.disconnect(),b.disconnect()}},[o]),h.jsx("div",{"aria-label":"Portfolio",className:"relative w-full h-[128px] pointer-events-none select-none z-[2]",children:h.jsx("canvas",{ref:t,className:"block w-full h-full"})})}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Wp="187",pE=0,Dx=1,mE=2,wu=1,gE=2,yl=3,ts=0,ri=1,Oa=2,fo=0,bl=1,ep=2,Lx=3,Ux=4,vE=5,co=100,xE=101,_E=102,yE=103,SE=104,bE=200,ME=201,EE=202,TE=203,I_=204,B_=205,AE=206,wE=207,CE=208,RE=209,NE=210,DE=211,LE=212,UE=213,OE=214,tp=0,np=1,ip=2,Tl=3,ap=4,rp=5,sp=6,op=7,F_=0,PE=1,IE=2,Ia=0,z_=1,k_=2,H_=3,G_=4,V_=5,j_=6,X_=7,q_=300,po=301,Al=302,Th=303,Ah=304,lp=1e3,Pa=1001,cp=1002,Gn=1003,BE=1004,nu=1005,ai=1006,wh=1007,Er=1008,Di=1009,W_=1010,Y_=1011,wl=1012,Yp=1013,fa=1014,la=1015,da=1016,Kp=1017,Zp=1018,mo=1020,K_=35902,Z_=35899,Q_=1021,J_=1022,ca=1023,Ar=1026,Tr=1027,$_=1028,Qp=1029,ns=1030,Jp=1031,$p=1033,Cu=33776,Ru=33777,Nu=33778,Du=33779,up=35840,fp=35841,dp=35842,hp=35843,pp=36196,mp=37492,gp=37496,vp=37488,xp=37489,Bu=37490,_p=37491,yp=37808,Sp=37809,bp=37810,Mp=37811,Ep=37812,Tp=37813,Ap=37814,wp=37815,Cp=37816,Rp=37817,Np=37818,Dp=37819,Lp=37820,Up=37821,Op=36492,Pp=36494,Ip=36495,Bp=36283,Fp=36284,Fu=36285,zp=36286,FE=3200,Ox=0,zE=1,Mr="",Ni="srgb",zu="srgb-linear",ku="linear",$t="srgb",Ch=7680,kE=519,HE=512,GE=513,VE=514,ey=515,jE=516,XE=517,ty=518,ny=519,qE=35044,Px="300 es",Xi=2e3,Hu=2001;function WE(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Gu(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function YE(){const o=Gu("canvas");return o.style.display="block",o}const Ix={};function Bx(...o){const t="THREE."+o.shift();console.log(t,...o)}function iy(o){const t=o[0];if(typeof t=="string"&&t.startsWith("TSL:")){const i=o[1];i&&i.isStackTrace?o[0]+=" "+i.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function dt(...o){o=iy(o);const t="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...o)}}function qt(...o){o=iy(o);const t="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...o)}}function Lu(...o){const t=o.join(" ");t in Ix||(Ix[t]=!0,dt(...o))}function KE(o,t,i){return new Promise(function(s,l){function f(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:s()}}setTimeout(f,i)})}const ZE={[tp]:tp,[ip]:sp,[ap]:ap,[Tl]:rp,[np]:np,[sp]:ip,[op]:op,[rp]:Tl};class as{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(i)===-1&&s[t].push(i)}hasEventListener(t,i){const s=this._listeners;return s===void 0?!1:s[t]!==void 0&&s[t].indexOf(i)!==-1}removeEventListener(t,i){const s=this._listeners;if(s===void 0)return;const l=s[t];if(l!==void 0){const f=l.indexOf(i);f!==-1&&l.splice(f,1)}}dispatchEvent(t){const i=this._listeners;if(i===void 0)return;const s=i[t.type];if(s!==void 0){t.target=this;const l=s.slice(0);for(let f=0,d=l.length;f<d;f++)l[f].call(this,t);t.target=null}}}const jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Rh=Math.PI/180,kp=180/Math.PI;function Cl(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(jn[o&255]+jn[o>>8&255]+jn[o>>16&255]+jn[o>>24&255]+"-"+jn[t&255]+jn[t>>8&255]+"-"+jn[t>>16&15|64]+jn[t>>24&255]+"-"+jn[i&63|128]+jn[i>>8&255]+"-"+jn[i>>16&255]+jn[i>>24&255]+jn[s&255]+jn[s>>8&255]+jn[s>>16&255]+jn[s>>24&255]).toLowerCase()}function It(o,t,i){return Math.max(t,Math.min(i,o))}function QE(o,t){return(o%t+t)%t}function Nh(o,t,i){return(1-i)*o+i*t}function JE(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function em(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $E(o,t){if(t.constructor===Float32Array)return o;const i=em(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/i,-1)}function eT(o,t){if(t.constructor===Float32Array)return o;const i=em(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*i)}const am=class am{constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,s=this.y,l=t.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=It(this.x,t.x,i.x),this.y=It(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=It(this.x,t,i),this.y=It(this.y,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(It(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(It(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y;return i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const s=Math.cos(i),l=Math.sin(i),f=this.x-t.x,d=this.y-t.y;return this.x=f*s-d*l+t.x,this.y=f*l+d*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};am.prototype.isVector2=!0;let Ht=am;class xo{constructor(t=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=s,this._w=l}static slerpFlat(t,i,s,l,f,d,p){let v=s[l+0],m=s[l+1],_=s[l+2],g=s[l+3],y=f[d+0],b=f[d+1],T=f[d+2],D=f[d+3];if(g!==D||v!==y||m!==b||_!==T){let S=v*y+m*b+_*T+g*D;S<0&&(y=-y,b=-b,T=-T,D=-D,S=-S);let M=1-p;if(S<.9995){const L=Math.acos(S),z=Math.sin(L);M=Math.sin(M*L)/z,p=Math.sin(p*L)/z,v=v*M+y*p,m=m*M+b*p,_=_*M+T*p,g=g*M+D*p}else{v=v*M+y*p,m=m*M+b*p,_=_*M+T*p,g=g*M+D*p;const L=1/Math.sqrt(v*v+m*m+_*_+g*g);v*=L,m*=L,_*=L,g*=L}}t[i]=v,t[i+1]=m,t[i+2]=_,t[i+3]=g}static multiplyQuaternionsFlat(t,i,s,l,f,d){const p=s[l],v=s[l+1],m=s[l+2],_=s[l+3],g=f[d],y=f[d+1],b=f[d+2],T=f[d+3];return t[i]=p*T+_*g+v*b-m*y,t[i+1]=v*T+_*y+m*g-p*b,t[i+2]=m*T+_*b+p*y-v*g,t[i+3]=_*T-p*g-v*y-m*b,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,s,l){return this._x=t,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const s=t._x,l=t._y,f=t._z,d=t._order,p=Math.cos,v=Math.sin,m=p(s/2),_=p(l/2),g=p(f/2),y=v(s/2),b=v(l/2),T=v(f/2);switch(d){case"XYZ":this._x=y*_*g+m*b*T,this._y=m*b*g-y*_*T,this._z=m*_*T+y*b*g,this._w=m*_*g-y*b*T;break;case"YXZ":this._x=y*_*g+m*b*T,this._y=m*b*g-y*_*T,this._z=m*_*T-y*b*g,this._w=m*_*g+y*b*T;break;case"ZXY":this._x=y*_*g-m*b*T,this._y=m*b*g+y*_*T,this._z=m*_*T+y*b*g,this._w=m*_*g-y*b*T;break;case"ZYX":this._x=y*_*g-m*b*T,this._y=m*b*g+y*_*T,this._z=m*_*T-y*b*g,this._w=m*_*g+y*b*T;break;case"YZX":this._x=y*_*g+m*b*T,this._y=m*b*g+y*_*T,this._z=m*_*T-y*b*g,this._w=m*_*g-y*b*T;break;case"XZY":this._x=y*_*g-m*b*T,this._y=m*b*g-y*_*T,this._z=m*_*T+y*b*g,this._w=m*_*g+y*b*T;break;default:dt("Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const s=i/2,l=Math.sin(s);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,s=i[0],l=i[4],f=i[8],d=i[1],p=i[5],v=i[9],m=i[2],_=i[6],g=i[10],y=s+p+g;if(y>0){const b=.5/Math.sqrt(y+1);this._w=.25/b,this._x=(_-v)*b,this._y=(f-m)*b,this._z=(d-l)*b}else if(s>p&&s>g){const b=2*Math.sqrt(1+s-p-g);this._w=(_-v)/b,this._x=.25*b,this._y=(l+d)/b,this._z=(f+m)/b}else if(p>g){const b=2*Math.sqrt(1+p-s-g);this._w=(f-m)/b,this._x=(l+d)/b,this._y=.25*b,this._z=(v+_)/b}else{const b=2*Math.sqrt(1+g-s-p);this._w=(d-l)/b,this._x=(f+m)/b,this._y=(v+_)/b,this._z=.25*b}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let s=t.dot(i)+1;return s<1e-8?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(It(this.dot(t),-1,1)))}rotateTowards(t,i){const s=this.angleTo(t);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const s=t._x,l=t._y,f=t._z,d=t._w,p=i._x,v=i._y,m=i._z,_=i._w;return this._x=s*_+d*p+l*m-f*v,this._y=l*_+d*v+f*p-s*m,this._z=f*_+d*m+s*v-l*p,this._w=d*_-s*p-l*v-f*m,this._onChangeCallback(),this}slerp(t,i){let s=t._x,l=t._y,f=t._z,d=t._w,p=this.dot(t);p<0&&(s=-s,l=-l,f=-f,d=-d,p=-p);let v=1-i;if(p<.9995){const m=Math.acos(p),_=Math.sin(m);v=Math.sin(v*m)/_,i=Math.sin(i*m)/_,this._x=this._x*v+s*i,this._y=this._y*v+l*i,this._z=this._z*v+f*i,this._w=this._w*v+d*i,this._onChangeCallback()}else this._x=this._x*v+s*i,this._y=this._y*v+l*i,this._z=this._z*v+f*i,this._w=this._w*v+d*i,this.normalize();return this}slerpQuaternions(t,i,s){return this.copy(t).slerp(i,s)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(l*Math.sin(t),l*Math.cos(t),f*Math.sin(i),f*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const rm=class rm{constructor(t=0,i=0,s=0){this.x=t,this.y=i,this.z=s}set(t,i,s){return s===void 0&&(s=this.z),this.x=t,this.y=i,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(Fx.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(Fx.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,s=this.y,l=this.z,f=t.elements;return this.x=f[0]*i+f[3]*s+f[6]*l,this.y=f[1]*i+f[4]*s+f[7]*l,this.z=f[2]*i+f[5]*s+f[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,f=t.elements,d=1/(f[3]*i+f[7]*s+f[11]*l+f[15]);return this.x=(f[0]*i+f[4]*s+f[8]*l+f[12])*d,this.y=(f[1]*i+f[5]*s+f[9]*l+f[13])*d,this.z=(f[2]*i+f[6]*s+f[10]*l+f[14])*d,this}applyQuaternion(t){const i=this.x,s=this.y,l=this.z,f=t.x,d=t.y,p=t.z,v=t.w,m=2*(d*l-p*s),_=2*(p*i-f*l),g=2*(f*s-d*i);return this.x=i+v*m+d*g-p*_,this.y=s+v*_+p*m-f*g,this.z=l+v*g+f*_-d*m,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,s=this.y,l=this.z,f=t.elements;return this.x=f[0]*i+f[4]*s+f[8]*l,this.y=f[1]*i+f[5]*s+f[9]*l,this.z=f[2]*i+f[6]*s+f[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=It(this.x,t.x,i.x),this.y=It(this.y,t.y,i.y),this.z=It(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=It(this.x,t,i),this.y=It(this.y,t,i),this.z=It(this.z,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(It(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const s=t.x,l=t.y,f=t.z,d=i.x,p=i.y,v=i.z;return this.x=l*v-f*p,this.y=f*d-s*v,this.z=s*p-l*d,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const s=t.dot(this)/i;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return Dh.copy(this).projectOnVector(t),this.sub(Dh)}reflect(t){return this.sub(Dh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(It(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y,l=this.z-t.z;return i*i+s*s+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,s){const l=Math.sin(i)*t;return this.x=l*Math.sin(s),this.y=Math.cos(i)*t,this.z=l*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,s){return this.x=t*Math.sin(i),this.y=s,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(t),this.y=i,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};rm.prototype.isVector3=!0;let he=rm;const Dh=new he,Fx=new xo,sm=class sm{constructor(t,i,s,l,f,d,p,v,m){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,s,l,f,d,p,v,m)}set(t,i,s,l,f,d,p,v,m){const _=this.elements;return _[0]=t,_[1]=l,_[2]=p,_[3]=i,_[4]=f,_[5]=v,_[6]=s,_[7]=d,_[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(t,i,s){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,f=this.elements,d=s[0],p=s[3],v=s[6],m=s[1],_=s[4],g=s[7],y=s[2],b=s[5],T=s[8],D=l[0],S=l[3],M=l[6],L=l[1],z=l[4],O=l[7],F=l[2],P=l[5],E=l[8];return f[0]=d*D+p*L+v*F,f[3]=d*S+p*z+v*P,f[6]=d*M+p*O+v*E,f[1]=m*D+_*L+g*F,f[4]=m*S+_*z+g*P,f[7]=m*M+_*O+g*E,f[2]=y*D+b*L+T*F,f[5]=y*S+b*z+T*P,f[8]=y*M+b*O+T*E,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[1],l=t[2],f=t[3],d=t[4],p=t[5],v=t[6],m=t[7],_=t[8];return i*d*_-i*p*m-s*f*_+s*p*v+l*f*m-l*d*v}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],f=t[3],d=t[4],p=t[5],v=t[6],m=t[7],_=t[8],g=_*d-p*m,y=p*v-_*f,b=m*f-d*v,T=i*g+s*y+l*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const D=1/T;return t[0]=g*D,t[1]=(l*m-_*s)*D,t[2]=(p*s-l*d)*D,t[3]=y*D,t[4]=(_*i-l*v)*D,t[5]=(l*f-p*i)*D,t[6]=b*D,t[7]=(s*v-m*i)*D,t[8]=(d*i-s*f)*D,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,s,l,f,d,p){const v=Math.cos(f),m=Math.sin(f);return this.set(s*v,s*m,-s*(v*d+m*p)+d+t,-l*m,l*v,-l*(-m*d+v*p)+p+i,0,0,1),this}scale(t,i){return Lu("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Lh.makeScale(t,i)),this}rotate(t){return Lu("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Lh.makeRotation(-t)),this}translate(t,i){return Lu("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Lh.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<9;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}};sm.prototype.isMatrix3=!0;let ht=sm;const Lh=new ht,zx=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kx=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tT(){const o={enabled:!0,workingColorSpace:zu,spaces:{},convert:function(l,f,d){return this.enabled===!1||f===d||!f||!d||(this.spaces[f].transfer===$t&&(l.r=Ba(l.r),l.g=Ba(l.g),l.b=Ba(l.b)),this.spaces[f].primaries!==this.spaces[d].primaries&&(l.applyMatrix3(this.spaces[f].toXYZ),l.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===$t&&(l.r=ho(l.r),l.g=ho(l.g),l.b=ho(l.b))),l},workingToColorSpace:function(l,f){return this.convert(l,this.workingColorSpace,f)},colorSpaceToWorking:function(l,f){return this.convert(l,f,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===Mr?ku:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,f=this.workingColorSpace){return l.fromArray(this.spaces[f].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,f,d){return l.copy(this.spaces[d].fromXYZ).multiply(this.spaces[f].toXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[zu]:{primaries:t,whitePoint:s,transfer:ku,toXYZ:zx,fromXYZ:kx,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Ni},outputColorSpaceConfig:{drawingBufferColorSpace:Ni}},[Ni]:{primaries:t,whitePoint:s,transfer:$t,toXYZ:zx,fromXYZ:kx,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Ni}}}),o}const Pt=tT();function Ba(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function ho(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Zs;class nT{static getDataURL(t,i="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let s;if(t instanceof HTMLCanvasElement)s=t;else{Zs===void 0&&(Zs=Gu("canvas")),Zs.width=t.width,Zs.height=t.height;const l=Zs.getContext("2d");t instanceof ImageData?l.putImageData(t,0,0):l.drawImage(t,0,0,t.width,t.height),s=Zs}return s.toDataURL(i)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=Gu("canvas");i.width=t.width,i.height=t.height;const s=i.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const l=s.getImageData(0,0,t.width,t.height),f=l.data;for(let d=0;d<f.length;d++)f[d]=Ba(f[d]/255)*255;return s.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Ba(i[s]/255)*255):i[s]=Ba(i[s]);return{data:i,width:t.width,height:t.height}}else return dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let iT=0;class tm{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:iT++}),this.uuid=Cl(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?t.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?t.set(i.displayWidth,i.displayHeight,0):i!==null?t.set(i.width||0,i.height||0,i.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let f;if(Array.isArray(l)){f=[];for(let d=0,p=l.length;d<p;d++)l[d].isDataTexture?f.push(Uh(l[d].image)):f.push(Uh(l[d]))}else f=Uh(l);s.url=f}return i||(t.images[this.uuid]=s),s}}function Uh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?nT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(dt("Texture: Unable to serialize Texture."),{})}let aT=0;const Oh=new he;class Qn extends as{constructor(t=Qn.DEFAULT_IMAGE,i=Qn.DEFAULT_MAPPING,s=Pa,l=Pa,f=ai,d=Er,p=ca,v=Di,m=Qn.DEFAULT_ANISOTROPY,_=Mr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:aT++}),this.uuid=Cl(),this.name="",this.source=new tm(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=f,this.minFilter=d,this.anisotropy=m,this.format=p,this.internalFormat=null,this.type=v,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Oh).x}get height(){return this.source.getSize(Oh).y}get depth(){return this.source.getSize(Oh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const i in t){const s=t[i];if(s===void 0){dt(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){dt(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==q_)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case lp:t.x=t.x-Math.floor(t.x);break;case Pa:t.x=t.x<0?0:1;break;case cp:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case lp:t.y=t.y-Math.floor(t.y);break;case Pa:t.y=t.y<0?0:1;break;case cp:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Qn.DEFAULT_IMAGE=null;Qn.DEFAULT_MAPPING=q_;Qn.DEFAULT_ANISOTROPY=1;const om=class om{constructor(t=0,i=0,s=0,l=1){this.x=t,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,s,l){return this.x=t,this.y=i,this.z=s,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,f=this.w,d=t.elements;return this.x=d[0]*i+d[4]*s+d[8]*l+d[12]*f,this.y=d[1]*i+d[5]*s+d[9]*l+d[13]*f,this.z=d[2]*i+d[6]*s+d[10]*l+d[14]*f,this.w=d[3]*i+d[7]*s+d[11]*l+d[15]*f,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,s,l,f;const v=t.elements,m=v[0],_=v[4],g=v[8],y=v[1],b=v[5],T=v[9],D=v[2],S=v[6],M=v[10];if(Math.abs(_-y)<.01&&Math.abs(g-D)<.01&&Math.abs(T-S)<.01){if(Math.abs(_+y)<.1&&Math.abs(g+D)<.1&&Math.abs(T+S)<.1&&Math.abs(m+b+M-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const z=(m+1)/2,O=(b+1)/2,F=(M+1)/2,P=(_+y)/4,E=(g+D)/4,N=(T+S)/4;return z>O&&z>F?z<.01?(s=0,l=.707106781,f=.707106781):(s=Math.sqrt(z),l=P/s,f=E/s):O>F?O<.01?(s=.707106781,l=0,f=.707106781):(l=Math.sqrt(O),s=P/l,f=N/l):F<.01?(s=.707106781,l=.707106781,f=0):(f=Math.sqrt(F),s=E/f,l=N/f),this.set(s,l,f,i),this}let L=Math.sqrt((S-T)*(S-T)+(g-D)*(g-D)+(y-_)*(y-_));return Math.abs(L)<.001&&(L=1),this.x=(S-T)/L,this.y=(g-D)/L,this.z=(y-_)/L,this.w=Math.acos((m+b+M-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=It(this.x,t.x,i.x),this.y=It(this.y,t.y,i.y),this.z=It(this.z,t.z,i.z),this.w=It(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=It(this.x,t,i),this.y=It(this.y,t,i),this.z=It(this.z,t,i),this.w=It(this.w,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(It(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this.w=t.w+(i.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};om.prototype.isVector4=!0;let vn=om;class rT extends as{constructor(t=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=s.depth,this.scissor=new vn(0,0,t,i),this.scissorTest=!1,this.viewport=new vn(0,0,t,i),this.textures=[];const l=s.count;for(let f=0;f<l;f++)this.textures[f]=new Qn({width:t,height:i,depth:s.depth}),this.textures[f].isRenderTargetTexture=!0,this.textures[f].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(t={}){const i={minFilter:ai,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(i.mapping=t.mapping),t.wrapS!==void 0&&(i.wrapS=t.wrapS),t.wrapT!==void 0&&(i.wrapT=t.wrapT),t.wrapR!==void 0&&(i.wrapR=t.wrapR),t.magFilter!==void 0&&(i.magFilter=t.magFilter),t.minFilter!==void 0&&(i.minFilter=t.minFilter),t.format!==void 0&&(i.format=t.format),t.type!==void 0&&(i.type=t.type),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(i.colorSpace=t.colorSpace),t.flipY!==void 0&&(i.flipY=t.flipY),t.generateMipmaps!==void 0&&(i.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(i.internalFormat=t.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,i,s=1){if(this.width!==t||this.height!==i||this.depth!==s){this.width=t,this.height=i,this.depth=s;for(let l=0,f=this.textures.length;l<f;l++)this.textures[l].image.width=t,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++){this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},t.textures[i].image);this.textures[i].source=new tm(l)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const i=t.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ua extends rT{constructor(t=1,i=1,s={}){super(t,i,s),this.isWebGLRenderTarget=!0}}class ay extends Qn{constructor(t=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=Pa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class sT extends Qn{constructor(t=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=Pa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Xu=class Xu{constructor(t,i,s,l,f,d,p,v,m,_,g,y,b,T,D,S){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,s,l,f,d,p,v,m,_,g,y,b,T,D,S)}set(t,i,s,l,f,d,p,v,m,_,g,y,b,T,D,S){const M=this.elements;return M[0]=t,M[4]=i,M[8]=s,M[12]=l,M[1]=f,M[5]=d,M[9]=p,M[13]=v,M[2]=m,M[6]=_,M[10]=g,M[14]=y,M[3]=b,M[7]=T,M[11]=D,M[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xu().fromArray(this.elements)}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(t){const i=this.elements,s=t.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,s){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),s.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(t,i,s){return this.set(t.x,i.x,s.x,0,t.y,i.y,s.y,0,t.z,i.z,s.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const i=this.elements,s=t.elements,l=1/Qs.setFromMatrixColumn(t,0).length(),f=1/Qs.setFromMatrixColumn(t,1).length(),d=1/Qs.setFromMatrixColumn(t,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*f,i[5]=s[5]*f,i[6]=s[6]*f,i[7]=0,i[8]=s[8]*d,i[9]=s[9]*d,i[10]=s[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,s=t.x,l=t.y,f=t.z,d=Math.cos(s),p=Math.sin(s),v=Math.cos(l),m=Math.sin(l),_=Math.cos(f),g=Math.sin(f);if(t.order==="XYZ"){const y=d*_,b=d*g,T=p*_,D=p*g;i[0]=v*_,i[4]=-v*g,i[8]=m,i[1]=b+T*m,i[5]=y-D*m,i[9]=-p*v,i[2]=D-y*m,i[6]=T+b*m,i[10]=d*v}else if(t.order==="YXZ"){const y=v*_,b=v*g,T=m*_,D=m*g;i[0]=y+D*p,i[4]=T*p-b,i[8]=d*m,i[1]=d*g,i[5]=d*_,i[9]=-p,i[2]=b*p-T,i[6]=D+y*p,i[10]=d*v}else if(t.order==="ZXY"){const y=v*_,b=v*g,T=m*_,D=m*g;i[0]=y-D*p,i[4]=-d*g,i[8]=T+b*p,i[1]=b+T*p,i[5]=d*_,i[9]=D-y*p,i[2]=-d*m,i[6]=p,i[10]=d*v}else if(t.order==="ZYX"){const y=d*_,b=d*g,T=p*_,D=p*g;i[0]=v*_,i[4]=T*m-b,i[8]=y*m+D,i[1]=v*g,i[5]=D*m+y,i[9]=b*m-T,i[2]=-m,i[6]=p*v,i[10]=d*v}else if(t.order==="YZX"){const y=d*v,b=d*m,T=p*v,D=p*m;i[0]=v*_,i[4]=D-y*g,i[8]=T*g+b,i[1]=g,i[5]=d*_,i[9]=-p*_,i[2]=-m*_,i[6]=b*g+T,i[10]=y-D*g}else if(t.order==="XZY"){const y=d*v,b=d*m,T=p*v,D=p*m;i[0]=v*_,i[4]=-g,i[8]=m*_,i[1]=y*g+D,i[5]=d*_,i[9]=b*g-T,i[2]=T*g-b,i[6]=p*_,i[10]=D*g+y}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(oT,t,lT)}lookAt(t,i,s){const l=this.elements;return gi.subVectors(t,i),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),gr.crossVectors(s,gi),gr.lengthSq()===0&&(Math.abs(s.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),gr.crossVectors(s,gi)),gr.normalize(),iu.crossVectors(gi,gr),l[0]=gr.x,l[4]=iu.x,l[8]=gi.x,l[1]=gr.y,l[5]=iu.y,l[9]=gi.y,l[2]=gr.z,l[6]=iu.z,l[10]=gi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,f=this.elements,d=s[0],p=s[4],v=s[8],m=s[12],_=s[1],g=s[5],y=s[9],b=s[13],T=s[2],D=s[6],S=s[10],M=s[14],L=s[3],z=s[7],O=s[11],F=s[15],P=l[0],E=l[4],N=l[8],te=l[12],j=l[1],K=l[5],G=l[9],V=l[13],U=l[2],Z=l[6],W=l[10],H=l[14],ue=l[3],ne=l[7],oe=l[11],ge=l[15];return f[0]=d*P+p*j+v*U+m*ue,f[4]=d*E+p*K+v*Z+m*ne,f[8]=d*N+p*G+v*W+m*oe,f[12]=d*te+p*V+v*H+m*ge,f[1]=_*P+g*j+y*U+b*ue,f[5]=_*E+g*K+y*Z+b*ne,f[9]=_*N+g*G+y*W+b*oe,f[13]=_*te+g*V+y*H+b*ge,f[2]=T*P+D*j+S*U+M*ue,f[6]=T*E+D*K+S*Z+M*ne,f[10]=T*N+D*G+S*W+M*oe,f[14]=T*te+D*V+S*H+M*ge,f[3]=L*P+z*j+O*U+F*ue,f[7]=L*E+z*K+O*Z+F*ne,f[11]=L*N+z*G+O*W+F*oe,f[15]=L*te+z*V+O*H+F*ge,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[4],l=t[8],f=t[12],d=t[1],p=t[5],v=t[9],m=t[13],_=t[2],g=t[6],y=t[10],b=t[14],T=t[3],D=t[7],S=t[11],M=t[15],L=v*b-m*y,z=p*b-m*g,O=p*y-v*g,F=d*b-m*_,P=d*y-v*_,E=d*g-p*_;return i*(D*L-S*z+M*O)-s*(T*L-S*F+M*P)+l*(T*z-D*F+M*E)-f*(T*O-D*P+S*E)}determinantAffine(){const t=this.elements,i=t[0],s=t[4],l=t[8],f=t[1],d=t[5],p=t[9],v=t[2],m=t[6],_=t[10];return i*(d*_-p*m)-s*(f*_-p*v)+l*(f*m-d*v)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,s){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=s),this}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],f=t[3],d=t[4],p=t[5],v=t[6],m=t[7],_=t[8],g=t[9],y=t[10],b=t[11],T=t[12],D=t[13],S=t[14],M=t[15],L=i*p-s*d,z=i*v-l*d,O=i*m-f*d,F=s*v-l*p,P=s*m-f*p,E=l*m-f*v,N=_*D-g*T,te=_*S-y*T,j=_*M-b*T,K=g*S-y*D,G=g*M-b*D,V=y*M-b*S,U=L*V-z*G+O*K+F*j-P*te+E*N;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const Z=1/U;return t[0]=(p*V-v*G+m*K)*Z,t[1]=(l*G-s*V-f*K)*Z,t[2]=(D*E-S*P+M*F)*Z,t[3]=(y*P-g*E-b*F)*Z,t[4]=(v*j-d*V-m*te)*Z,t[5]=(i*V-l*j+f*te)*Z,t[6]=(S*O-T*E-M*z)*Z,t[7]=(_*E-y*O+b*z)*Z,t[8]=(d*G-p*j+m*N)*Z,t[9]=(s*j-i*G-f*N)*Z,t[10]=(T*P-D*O+M*L)*Z,t[11]=(g*O-_*P-b*L)*Z,t[12]=(p*te-d*K-v*N)*Z,t[13]=(i*K-s*te+l*N)*Z,t[14]=(D*z-T*F-S*L)*Z,t[15]=(_*F-g*z+y*L)*Z,this}scale(t){const i=this.elements,s=t.x,l=t.y,f=t.z;return i[0]*=s,i[4]*=l,i[8]*=f,i[1]*=s,i[5]*=l,i[9]*=f,i[2]*=s,i[6]*=l,i[10]*=f,i[3]*=s,i[7]*=l,i[11]*=f,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(t,i,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const s=Math.cos(i),l=Math.sin(i),f=1-s,d=t.x,p=t.y,v=t.z,m=f*d,_=f*p;return this.set(m*d+s,m*p-l*v,m*v+l*p,0,m*p+l*v,_*p+s,_*v-l*d,0,m*v-l*p,_*v+l*d,f*v*v+s,0,0,0,0,1),this}makeScale(t,i,s){return this.set(t,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,i,s,l,f,d){return this.set(1,s,f,0,t,1,d,0,i,l,1,0,0,0,0,1),this}compose(t,i,s){const l=this.elements,f=i._x,d=i._y,p=i._z,v=i._w,m=f+f,_=d+d,g=p+p,y=f*m,b=f*_,T=f*g,D=d*_,S=d*g,M=p*g,L=v*m,z=v*_,O=v*g,F=s.x,P=s.y,E=s.z;return l[0]=(1-(D+M))*F,l[1]=(b+O)*F,l[2]=(T-z)*F,l[3]=0,l[4]=(b-O)*P,l[5]=(1-(y+M))*P,l[6]=(S+L)*P,l[7]=0,l[8]=(T+z)*E,l[9]=(S-L)*E,l[10]=(1-(y+D))*E,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,s){const l=this.elements;t.x=l[12],t.y=l[13],t.z=l[14];const f=this.determinantAffine();if(f===0)return s.set(1,1,1),i.identity(),this;let d=Qs.set(l[0],l[1],l[2]).length();const p=Qs.set(l[4],l[5],l[6]).length(),v=Qs.set(l[8],l[9],l[10]).length();f<0&&(d=-d),Hi.copy(this);const m=1/d,_=1/p,g=1/v;return Hi.elements[0]*=m,Hi.elements[1]*=m,Hi.elements[2]*=m,Hi.elements[4]*=_,Hi.elements[5]*=_,Hi.elements[6]*=_,Hi.elements[8]*=g,Hi.elements[9]*=g,Hi.elements[10]*=g,i.setFromRotationMatrix(Hi),s.x=d,s.y=p,s.z=v,this}makePerspective(t,i,s,l,f,d,p=Xi,v=!1){const m=this.elements,_=2*f/(i-t),g=2*f/(s-l),y=(i+t)/(i-t),b=(s+l)/(s-l);let T,D;if(v)T=f/(d-f),D=d*f/(d-f);else if(p===Xi)T=-(d+f)/(d-f),D=-2*d*f/(d-f);else if(p===Hu)T=-d/(d-f),D=-d*f/(d-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+p);return m[0]=_,m[4]=0,m[8]=y,m[12]=0,m[1]=0,m[5]=g,m[9]=b,m[13]=0,m[2]=0,m[6]=0,m[10]=T,m[14]=D,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(t,i,s,l,f,d,p=Xi,v=!1){const m=this.elements,_=2/(i-t),g=2/(s-l),y=-(i+t)/(i-t),b=-(s+l)/(s-l);let T,D;if(v)T=1/(d-f),D=d/(d-f);else if(p===Xi)T=-2/(d-f),D=-(d+f)/(d-f);else if(p===Hu)T=-1/(d-f),D=-f/(d-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+p);return m[0]=_,m[4]=0,m[8]=0,m[12]=y,m[1]=0,m[5]=g,m[9]=0,m[13]=b,m[2]=0,m[6]=0,m[10]=T,m[14]=D,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<16;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t[i+9]=s[9],t[i+10]=s[10],t[i+11]=s[11],t[i+12]=s[12],t[i+13]=s[13],t[i+14]=s[14],t[i+15]=s[15],t}};Xu.prototype.isMatrix4=!0;let xn=Xu;const Qs=new he,Hi=new xn,oT=new he(0,0,0),lT=new he(1,1,1),gr=new he,iu=new he,gi=new he,Hx=new xn,Gx=new xo;class is{constructor(t=0,i=0,s=0,l=is.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,s,l=this._order){return this._x=t,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,s=!0){const l=t.elements,f=l[0],d=l[4],p=l[8],v=l[1],m=l[5],_=l[9],g=l[2],y=l[6],b=l[10];switch(i){case"XYZ":this._y=Math.asin(It(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-_,b),this._z=Math.atan2(-d,f)):(this._x=Math.atan2(y,m),this._z=0);break;case"YXZ":this._x=Math.asin(-It(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(p,b),this._z=Math.atan2(v,m)):(this._y=Math.atan2(-g,f),this._z=0);break;case"ZXY":this._x=Math.asin(It(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-g,b),this._z=Math.atan2(-d,m)):(this._y=0,this._z=Math.atan2(v,f));break;case"ZYX":this._y=Math.asin(-It(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(y,b),this._z=Math.atan2(v,f)):(this._x=0,this._z=Math.atan2(-d,m));break;case"YZX":this._z=Math.asin(It(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(-_,m),this._y=Math.atan2(-g,f)):(this._x=0,this._y=Math.atan2(p,b));break;case"XZY":this._z=Math.asin(-It(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(y,m),this._y=Math.atan2(p,f)):(this._x=Math.atan2(-_,b),this._y=0);break;default:dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,s){return Hx.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hx,i,s)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Gx.setFromEuler(this),this.setFromQuaternion(Gx,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}is.DEFAULT_ORDER="XYZ";class ry{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let cT=0;const Vx=new he,Js=new xo,Ca=new xn,au=new he,ml=new he,uT=new he,fT=new xo,jx=new he(1,0,0),Xx=new he(0,1,0),qx=new he(0,0,1),Wx={type:"added"},dT={type:"removed"},$s={type:"childadded",child:null},Ph={type:"childremoved",child:null};class si extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cT++}),this.uuid=Cl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=si.DEFAULT_UP.clone();const t=new he,i=new is,s=new xo,l=new he(1,1,1);function f(){s.setFromEuler(i,!1)}function d(){i.setFromQuaternion(s,void 0,!1)}i._onChange(f),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new xn},normalMatrix:{value:new ht}}),this.matrix=new xn,this.matrixWorld=new xn,this.matrixAutoUpdate=si.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=si.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ry,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Js.setFromAxisAngle(t,i),this.quaternion.multiply(Js),this}rotateOnWorldAxis(t,i){return Js.setFromAxisAngle(t,i),this.quaternion.premultiply(Js),this}rotateX(t){return this.rotateOnAxis(jx,t)}rotateY(t){return this.rotateOnAxis(Xx,t)}rotateZ(t){return this.rotateOnAxis(qx,t)}translateOnAxis(t,i){return Vx.copy(t).applyQuaternion(this.quaternion),this.position.add(Vx.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(jx,t)}translateY(t){return this.translateOnAxis(Xx,t)}translateZ(t){return this.translateOnAxis(qx,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ca.copy(this.matrixWorld).invert())}lookAt(t,i,s){t.isVector3?au.copy(t):au.set(t,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),ml.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ca.lookAt(ml,au,this.up):Ca.lookAt(au,ml,this.up),this.quaternion.setFromRotationMatrix(Ca),l&&(Ca.extractRotation(l.matrixWorld),Js.setFromRotationMatrix(Ca),this.quaternion.premultiply(Js.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wx),$s.child=t,this.dispatchEvent($s),$s.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(dT),Ph.child=t,this.dispatchEvent(Ph),Ph.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ca.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ca.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ca),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wx),$s.child=t,this.dispatchEvent($s),$s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const d=this.children[s].getObjectByProperty(t,i);if(d!==void 0)return d}}getObjectsByProperty(t,i,s=[]){this[t]===i&&s.push(this);const l=this.children;for(let f=0,d=l.length;f<d;f++)l[f].getObjectsByProperty(t,i,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ml,t,uT),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ml,fT,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const i=t.x,s=t.y,l=t.z,f=this.matrix.elements;f[12]+=i-f[0]*i-f[4]*s-f[8]*l,f[13]+=s-f[1]*i-f[5]*s-f[9]*l,f[14]+=l-f[2]*i-f[6]*s-f[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(t)}updateWorldMatrix(t,i,s=!1){const l=this.parent;if(t===!0&&l!==null&&l.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),i===!0){const f=this.children;for(let d=0,p=f.length;d<p;d++)f[d].updateWorldMatrix(!1,!0,s)}}toJSON(t){const i=t===void 0||typeof t=="string",s={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,l.name=this.name,l.castShadow=this.castShadow,l.receiveShadow=this.receiveShadow,l.visible=this.visible,l.frustumCulled=this.frustumCulled,l.renderOrder=this.renderOrder,l.static=this.static,l.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(p=>({...p,boundingBox:p.boundingBox?p.boundingBox.toJSON():void 0,boundingSphere:p.boundingSphere?p.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(p=>({...p})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(t),l.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function f(p,v){return p[v.uuid]===void 0&&(p[v.uuid]=v.toJSON(t)),v.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=f(t.geometries,this.geometry);const p=this.geometry.parameters;if(p!==void 0&&p.shapes!==void 0){const v=p.shapes;if(Array.isArray(v))for(let m=0,_=v.length;m<_;m++){const g=v[m];f(t.shapes,g)}else f(t.shapes,v)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const p=[];for(let v=0,m=this.material.length;v<m;v++)p.push(f(t.materials,this.material[v]));l.material=p}else l.material=f(t.materials,this.material);if(this.children.length>0){l.children=[];for(let p=0;p<this.children.length;p++)l.children.push(this.children[p].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let p=0;p<this.animations.length;p++){const v=this.animations[p];l.animations.push(f(t.animations,v))}}if(i){const p=d(t.geometries),v=d(t.materials),m=d(t.textures),_=d(t.images),g=d(t.shapes),y=d(t.skeletons),b=d(t.animations),T=d(t.nodes);p.length>0&&(s.geometries=p),v.length>0&&(s.materials=v),m.length>0&&(s.textures=m),_.length>0&&(s.images=_),g.length>0&&(s.shapes=g),y.length>0&&(s.skeletons=y),b.length>0&&(s.animations=b),T.length>0&&(s.nodes=T)}return s.object=l,s;function d(p){const v=[];for(const m in p){const _=p[m];delete _.metadata,v.push(_)}return v}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let s=0;s<t.children.length;s++){const l=t.children[s];this.add(l.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}si.DEFAULT_UP=new he(0,1,0);si.DEFAULT_MATRIX_AUTO_UPDATE=!0;si.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ru extends si{constructor(){super(),this.isGroup=!0,this.type="Group"}}const hT={type:"move"};class Ih{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ru,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ru,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new he,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new he),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ru,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new he,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new he,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const s of t.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,s){let l=null,f=null,d=null;const p=this._targetRay,v=this._grip,m=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(m&&t.hand){d=!0;for(const D of t.hand.values()){const S=i.getJointPose(D,s),M=this._getHandJoint(m,D);S!==null&&(M.matrix.fromArray(S.transform.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale),M.matrixWorldNeedsUpdate=!0,M.jointRadius=S.radius),M.visible=S!==null}const _=m.joints["index-finger-tip"],g=m.joints["thumb-tip"],y=_.position.distanceTo(g.position),b=.02,T=.005;m.inputState.pinching&&y>b+T?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!m.inputState.pinching&&y<=b-T&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else v!==null&&t.gripSpace&&(f=i.getPose(t.gripSpace,s),f!==null&&(v.matrix.fromArray(f.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,f.linearVelocity?(v.hasLinearVelocity=!0,v.linearVelocity.copy(f.linearVelocity)):v.hasLinearVelocity=!1,f.angularVelocity?(v.hasAngularVelocity=!0,v.angularVelocity.copy(f.angularVelocity)):v.hasAngularVelocity=!1,v.eventsEnabled&&v.dispatchEvent({type:"gripUpdated",data:t,target:this})));p!==null&&(l=i.getPose(t.targetRaySpace,s),l===null&&f!==null&&(l=f),l!==null&&(p.matrix.fromArray(l.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,l.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(l.linearVelocity)):p.hasLinearVelocity=!1,l.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(l.angularVelocity)):p.hasAngularVelocity=!1,this.dispatchEvent(hT)))}return p!==null&&(p.visible=l!==null),v!==null&&(v.visible=f!==null),m!==null&&(m.visible=d!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const s=new ru;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[i.jointName]=s,t.add(s)}return t.joints[i.jointName]}}const sy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vr={h:0,s:0,l:0},su={h:0,s:0,l:0};function Bh(o,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(t-o)*6*i:i<1/2?t:i<2/3?o+(t-o)*6*(2/3-i):o}class Wt{constructor(t,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,s)}set(t,i,s){if(i===void 0&&s===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=Ni){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Pt.colorSpaceToWorking(this,i),this}setRGB(t,i,s,l=Pt.workingColorSpace){return this.r=t,this.g=i,this.b=s,Pt.colorSpaceToWorking(this,l),this}setHSL(t,i,s,l=Pt.workingColorSpace){if(t=QE(t,1),i=It(i,0,1),s=It(s,0,1),i===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+i):s+i-s*i,d=2*s-f;this.r=Bh(d,f,t+1/3),this.g=Bh(d,f,t),this.b=Bh(d,f,t-1/3)}return Pt.colorSpaceToWorking(this,l),this}setStyle(t,i=Ni){function s(f){f!==void 0&&parseFloat(f)<1&&dt("Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let f;const d=l[1],p=l[2];switch(d){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(p))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(p))return s(f[4]),this.setRGB(Math.min(100,parseFloat(f[1]))/100,Math.min(100,parseFloat(f[2]))/100,Math.min(100,parseFloat(f[3]))/100,i);break;case"hsl":case"hsla":if(f=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(p))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:dt("Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const f=l[1],d=f.length;if(d===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(f,16),i);dt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=Ni){const s=sy[t.toLowerCase()];return s!==void 0?this.setHex(s,i):dt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ba(t.r),this.g=Ba(t.g),this.b=Ba(t.b),this}copyLinearToSRGB(t){return this.r=ho(t.r),this.g=ho(t.g),this.b=ho(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ni){return Pt.workingToColorSpace(Xn.copy(this),t),Math.round(It(Xn.r*255,0,255))*65536+Math.round(It(Xn.g*255,0,255))*256+Math.round(It(Xn.b*255,0,255))}getHexString(t=Ni){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Pt.workingColorSpace){Pt.workingToColorSpace(Xn.copy(this),i);const s=Xn.r,l=Xn.g,f=Xn.b,d=Math.max(s,l,f),p=Math.min(s,l,f);let v,m;const _=(p+d)/2;if(p===d)v=0,m=0;else{const g=d-p;switch(m=_<=.5?g/(d+p):g/(2-d-p),d){case s:v=(l-f)/g+(l<f?6:0);break;case l:v=(f-s)/g+2;break;case f:v=(s-l)/g+4;break}v/=6}return t.h=v,t.s=m,t.l=_,t}getRGB(t,i=Pt.workingColorSpace){return Pt.workingToColorSpace(Xn.copy(this),i),t.r=Xn.r,t.g=Xn.g,t.b=Xn.b,t}getStyle(t=Ni){Pt.workingToColorSpace(Xn.copy(this),t);const i=Xn.r,s=Xn.g,l=Xn.b;return t!==Ni?`color(${t} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(t,i,s){return this.getHSL(vr),this.setHSL(vr.h+t,vr.s+i,vr.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,s){return this.r=t.r+(i.r-t.r)*s,this.g=t.g+(i.g-t.g)*s,this.b=t.b+(i.b-t.b)*s,this}lerpHSL(t,i){this.getHSL(vr),t.getHSL(su);const s=Nh(vr.h,su.h,i),l=Nh(vr.s,su.s,i),f=Nh(vr.l,su.l,i);return this.setHSL(s,l,f),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,s=this.g,l=this.b,f=t.elements;return this.r=f[0]*i+f[3]*s+f[6]*l,this.g=f[1]*i+f[4]*s+f[7]*l,this.b=f[2]*i+f[5]*s+f[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xn=new Wt;Wt.NAMES=sy;class pT extends si{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new is,this.environmentIntensity=1,this.environmentRotation=new is,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Gi=new he,Ra=new he,Fh=new he,Na=new he,eo=new he,to=new he,Yx=new he,zh=new he,kh=new he,Hh=new he,Gh=new vn,Vh=new vn,jh=new vn;class ji{constructor(t=new he,i=new he,s=new he){this.a=t,this.b=i,this.c=s}static getNormal(t,i,s,l){l.subVectors(s,i),Gi.subVectors(t,i),l.cross(Gi);const f=l.lengthSq();return f>0?l.multiplyScalar(1/Math.sqrt(f)):l.set(0,0,0)}static getBarycoord(t,i,s,l,f){Gi.subVectors(l,i),Ra.subVectors(s,i),Fh.subVectors(t,i);const d=Gi.dot(Gi),p=Gi.dot(Ra),v=Gi.dot(Fh),m=Ra.dot(Ra),_=Ra.dot(Fh),g=d*m-p*p;if(g===0)return f.set(0,0,0),null;const y=1/g,b=(m*v-p*_)*y,T=(d*_-p*v)*y;return f.set(1-b-T,T,b)}static containsPoint(t,i,s,l){return this.getBarycoord(t,i,s,l,Na)===null?!1:Na.x>=0&&Na.y>=0&&Na.x+Na.y<=1}static getInterpolation(t,i,s,l,f,d,p,v){return this.getBarycoord(t,i,s,l,Na)===null?(v.x=0,v.y=0,"z"in v&&(v.z=0),"w"in v&&(v.w=0),null):(v.setScalar(0),v.addScaledVector(f,Na.x),v.addScaledVector(d,Na.y),v.addScaledVector(p,Na.z),v)}static getInterpolatedAttribute(t,i,s,l,f,d){return Gh.setScalar(0),Vh.setScalar(0),jh.setScalar(0),Gh.fromBufferAttribute(t,i),Vh.fromBufferAttribute(t,s),jh.fromBufferAttribute(t,l),d.setScalar(0),d.addScaledVector(Gh,f.x),d.addScaledVector(Vh,f.y),d.addScaledVector(jh,f.z),d}static isFrontFacing(t,i,s,l){return Gi.subVectors(s,i),Ra.subVectors(t,i),Gi.cross(Ra).dot(l)<0}set(t,i,s){return this.a.copy(t),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(t,i,s,l){return this.a.copy(t[i]),this.b.copy(t[s]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,s,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gi.subVectors(this.c,this.b),Ra.subVectors(this.a,this.b),Gi.cross(Ra).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ji.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return ji.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,s,l,f){return ji.getInterpolation(t,this.a,this.b,this.c,i,s,l,f)}containsPoint(t){return ji.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ji.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const s=this.a,l=this.b,f=this.c;let d,p;eo.subVectors(l,s),to.subVectors(f,s),zh.subVectors(t,s);const v=eo.dot(zh),m=to.dot(zh);if(v<=0&&m<=0)return i.copy(s);kh.subVectors(t,l);const _=eo.dot(kh),g=to.dot(kh);if(_>=0&&g<=_)return i.copy(l);const y=v*g-_*m;if(y<=0&&v>=0&&_<=0&&v-_>0)return d=v/(v-_),i.copy(s).addScaledVector(eo,d);Hh.subVectors(t,f);const b=eo.dot(Hh),T=to.dot(Hh);if(T>=0&&b<=T)return i.copy(f);const D=b*m-v*T;if(D<=0&&m>=0&&T<=0)return p=m/(m-T),i.copy(s).addScaledVector(to,p);const S=_*T-b*g;if(S<=0&&g-_>=0&&b-T>=0)return Yx.subVectors(f,l),p=(g-_)/(g-_+(b-T)),i.copy(l).addScaledVector(Yx,p);const M=1/(S+D+y);return d=D*M,p=y*M,i.copy(s).addScaledVector(eo,d).addScaledVector(to,p)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Rl{constructor(t=new he(1/0,1/0,1/0),i=new he(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i+=3)this.expandByPoint(Vi.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,s=t.count;i<s;i++)this.expandByPoint(Vi.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const s=Vi.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const f=s.getAttribute("position");if(i===!0&&f!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let d=0,p=f.count;d<p;d++)t.isMesh===!0?t.getVertexPosition(d,Vi):Vi.fromBufferAttribute(f,d),Vi.applyMatrix4(t.matrixWorld),this.expandByPoint(Vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ou.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),ou.copy(s.boundingBox)),ou.applyMatrix4(t.matrixWorld),this.union(ou)}const l=t.children;for(let f=0,d=l.length;f<d;f++)this.expandByObject(l[f],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vi),Vi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,s;return t.normal.x>0?(i=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),i<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(gl),lu.subVectors(this.max,gl),no.subVectors(t.a,gl),io.subVectors(t.b,gl),ao.subVectors(t.c,gl),xr.subVectors(io,no),_r.subVectors(ao,io),Qr.subVectors(no,ao);let i=[0,-xr.z,xr.y,0,-_r.z,_r.y,0,-Qr.z,Qr.y,xr.z,0,-xr.x,_r.z,0,-_r.x,Qr.z,0,-Qr.x,-xr.y,xr.x,0,-_r.y,_r.x,0,-Qr.y,Qr.x,0];return!Xh(i,no,io,ao,lu)||(i=[1,0,0,0,1,0,0,0,1],!Xh(i,no,io,ao,lu))?!1:(cu.crossVectors(xr,_r),i=[cu.x,cu.y,cu.z],Xh(i,no,io,ao,lu))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Da[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Da[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Da[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Da[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Da[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Da[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Da[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Da[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Da),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Da=[new he,new he,new he,new he,new he,new he,new he,new he],Vi=new he,ou=new Rl,no=new he,io=new he,ao=new he,xr=new he,_r=new he,Qr=new he,gl=new he,lu=new he,cu=new he,Jr=new he;function Xh(o,t,i,s,l){for(let f=0,d=o.length-3;f<=d;f+=3){Jr.fromArray(o,f);const p=l.x*Math.abs(Jr.x)+l.y*Math.abs(Jr.y)+l.z*Math.abs(Jr.z),v=t.dot(Jr),m=i.dot(Jr),_=s.dot(Jr);if(Math.max(-Math.max(v,m,_),Math.min(v,m,_))>p)return!1}return!0}const En=new he,uu=new Ht;let mT=0;class Li extends as{constructor(t,i,s=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mT++}),this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=s,this.usage=qE,this.updateRanges=[],this.gpuType=la,this.version=0,this._normalizationScale=t!==void 0?em(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,i,s){t*=this.itemSize,s*=i.itemSize;for(let l=0,f=this.itemSize;l<f;l++)this.array[t+l]=i.array[s+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)uu.fromBufferAttribute(this,i),uu.applyMatrix3(t),this.setXY(i,uu.x,uu.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)En.fromBufferAttribute(this,i),En.applyMatrix3(t),this.setXYZ(i,En.x,En.y,En.z);return this}applyMatrix4(t){for(let i=0,s=this.count;i<s;i++)En.fromBufferAttribute(this,i),En.applyMatrix4(t),this.setXYZ(i,En.x,En.y,En.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)En.fromBufferAttribute(this,i),En.applyNormalMatrix(t),this.setXYZ(i,En.x,En.y,En.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)En.fromBufferAttribute(this,i),En.transformDirection(t),this.setXYZ(i,En.x,En.y,En.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let s=this.array[t*this.itemSize+i];return this.normalized&&(s=this._denormalize(s)),s}setComponent(t,i,s){return this.normalized&&(s=this._normalize(s)),this.array[t*this.itemSize+i]=s,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,s){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=i,this.array[t+1]=s,this}setXYZ(t,i,s,l){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this}setXYZW(t,i,s,l,f){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l),f=this._normalize(f)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this.array[t+3]=f,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const i=this._normalizationScale;return i!==void 0?Math.max(t/i,-1):$E(t,this.array)}_normalize(t){const i=this._normalizationScale;return i!==void 0?Math.round(t*i):eT(t,this.array)}}class oy extends Li{constructor(t,i,s){super(new Uint16Array(t),i,s)}}class ly extends Li{constructor(t,i,s){super(new Uint32Array(t),i,s)}}class Fa extends Li{constructor(t,i,s){super(new Float32Array(t),i,s)}}const gT=new Rl,vl=new he,qh=new he;class qu{constructor(t=new he,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const s=this.center;i!==void 0?s.copy(i):gT.setFromPoints(t).getCenter(s);let l=0;for(let f=0,d=t.length;f<d;f++)l=Math.max(l,s.distanceToSquared(t[f]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const s=this.center.distanceToSquared(t);return i.copy(t),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vl.subVectors(t,this.center);const i=vl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(vl,l/s),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vl.copy(t.center).add(qh)),this.expandByPoint(vl.copy(t.center).sub(qh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let vT=0;const Ri=new xn,Wh=new si,ro=new he,vi=new Rl,xl=new Rl,On=new he;class ka extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vT++}),this.uuid=Cl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(WE(t)?ly:oy)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,s=0){this.groups.push({start:t,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new ht().getNormalMatrix(t);s.applyNormalMatrix(f),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ri.makeRotationFromQuaternion(t),this.applyMatrix4(Ri),this}rotateX(t){return Ri.makeRotationX(t),this.applyMatrix4(Ri),this}rotateY(t){return Ri.makeRotationY(t),this.applyMatrix4(Ri),this}rotateZ(t){return Ri.makeRotationZ(t),this.applyMatrix4(Ri),this}translate(t,i,s){return Ri.makeTranslation(t,i,s),this.applyMatrix4(Ri),this}scale(t,i,s){return Ri.makeScale(t,i,s),this.applyMatrix4(Ri),this}lookAt(t){return Wh.lookAt(t),Wh.updateMatrix(),this.applyMatrix4(Wh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ro).negate(),this.translate(ro.x,ro.y,ro.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,f=t.length;l<f;l++){const d=t[l];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new Fa(s,3))}else{const s=Math.min(t.length,i.count);for(let l=0;l<s;l++){const f=t[l];i.setXYZ(l,f.x,f.y,f.z||0)}t.length>i.count&&dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rl);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new he(-1/0,-1/0,-1/0),new he(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let s=0,l=i.length;s<l;s++){const f=i[s];vi.setFromBufferAttribute(f),this.morphTargetsRelative?(On.addVectors(this.boundingBox.min,vi.min),this.boundingBox.expandByPoint(On),On.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(On)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qu);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new he,1/0);return}if(t){const s=this.boundingSphere.center;if(vi.setFromBufferAttribute(t),i)for(let f=0,d=i.length;f<d;f++){const p=i[f];xl.setFromBufferAttribute(p),this.morphTargetsRelative?(On.addVectors(vi.min,xl.min),vi.expandByPoint(On),On.addVectors(vi.max,xl.max),vi.expandByPoint(On)):(vi.expandByPoint(xl.min),vi.expandByPoint(xl.max))}vi.getCenter(s);let l=0;for(let f=0,d=t.count;f<d;f++)On.fromBufferAttribute(t,f),l=Math.max(l,s.distanceToSquared(On));if(i)for(let f=0,d=i.length;f<d;f++){const p=i[f],v=this.morphTargetsRelative;for(let m=0,_=p.count;m<_;m++)On.fromBufferAttribute(p,m),v&&(ro.fromBufferAttribute(t,m),On.add(ro)),l=Math.max(l,s.distanceToSquared(On))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,f=i.uv;let d=this.getAttribute("tangent");(d===void 0||d.count!==s.count)&&(d=new Li(new Float32Array(4*s.count),4),this.setAttribute("tangent",d));const p=[],v=[],m=new Uint8Array(s.count);for(let te=0;te<s.count;te++)p[te]=new he,v[te]=new he;const _=new he,g=new he,y=new he,b=new Ht,T=new Ht,D=new Ht,S=new he,M=new he;function L(te,j,K){m[te]=m[j]=m[K]=1,_.fromBufferAttribute(s,te),g.fromBufferAttribute(s,j),y.fromBufferAttribute(s,K),b.fromBufferAttribute(f,te),T.fromBufferAttribute(f,j),D.fromBufferAttribute(f,K),g.sub(_),y.sub(_),T.sub(b),D.sub(b);const G=1/(T.x*D.y-D.x*T.y);isFinite(G)&&(S.copy(g).multiplyScalar(D.y).addScaledVector(y,-T.y).multiplyScalar(G),M.copy(y).multiplyScalar(T.x).addScaledVector(g,-D.x).multiplyScalar(G),p[te].add(S),p[j].add(S),p[K].add(S),v[te].add(M),v[j].add(M),v[K].add(M))}let z=this.groups;z.length===0&&(z=[{start:0,count:t.count}]);for(let te=0,j=z.length;te<j;++te){const K=z[te],G=K.start,V=K.count;for(let U=G,Z=G+V;U<Z;U+=3)L(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const O=new he,F=new he,P=new he,E=new he;function N(te){P.fromBufferAttribute(l,te),E.copy(P);const j=p[te];O.copy(j),O.sub(P.multiplyScalar(P.dot(j))).normalize(),F.crossVectors(E,j);const G=F.dot(v[te])<0?-1:1;d.setXYZW(te,O.x,O.y,O.z,G)}for(let te=0,j=s.count;te<j;++te)m[te]&&N(te);this._transformed=!0}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==i.count)s=new Li(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let y=0,b=s.count;y<b;y++)s.setXYZ(y,0,0,0);const l=new he,f=new he,d=new he,p=new he,v=new he,m=new he,_=new he,g=new he;if(t)for(let y=0,b=t.count;y<b;y+=3){const T=t.getX(y+0),D=t.getX(y+1),S=t.getX(y+2);l.fromBufferAttribute(i,T),f.fromBufferAttribute(i,D),d.fromBufferAttribute(i,S),_.subVectors(d,f),g.subVectors(l,f),_.cross(g),p.fromBufferAttribute(s,T),v.fromBufferAttribute(s,D),m.fromBufferAttribute(s,S),p.add(_),v.add(_),m.add(_),s.setXYZ(T,p.x,p.y,p.z),s.setXYZ(D,v.x,v.y,v.z),s.setXYZ(S,m.x,m.y,m.z)}else for(let y=0,b=i.count;y<b;y+=3)l.fromBufferAttribute(i,y+0),f.fromBufferAttribute(i,y+1),d.fromBufferAttribute(i,y+2),_.subVectors(d,f),g.subVectors(l,f),_.cross(g),s.setXYZ(y+0,_.x,_.y,_.z),s.setXYZ(y+1,_.x,_.y,_.z),s.setXYZ(y+2,_.x,_.y,_.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,s=t.count;i<s;i++)On.fromBufferAttribute(t,i),On.normalize(),t.setXYZ(i,On.x,On.y,On.z)}toNonIndexed(){function t(p,v){const m=p.array,_=p.itemSize,g=p.normalized,y=new m.constructor(v.length*_);let b=0,T=0;for(let D=0,S=v.length;D<S;D++){p.isInterleavedBufferAttribute?b=v[D]*p.data.stride+p.offset:b=v[D]*_;for(let M=0;M<_;M++)y[T++]=m[b++]}return new Li(y,_,g)}if(this.index===null)return dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new ka,s=this.index.array,l=this.attributes;for(const p in l){const v=l[p],m=t(v,s);i.setAttribute(p,m)}const f=this.morphAttributes;for(const p in f){const v=[],m=f[p];for(let _=0,g=m.length;_<g;_++){const y=m[_],b=t(y,s);v.push(b)}i.morphAttributes[p]=v}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let p=0,v=d.length;p<v;p++){const m=d[p];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const v=this.parameters;for(const m in v)v[m]!==void 0&&(t[m]=v[m]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const v in s){const m=s[v];t.data.attributes[v]=m.toJSON(t.data)}const l={};let f=!1;for(const v in this.morphAttributes){const m=this.morphAttributes[v],_=[];for(let g=0,y=m.length;g<y;g++){const b=m[g];_.push(b.toJSON(t.data))}_.length>0&&(l[v]=_,f=!0)}f&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(t.data.groups=JSON.parse(JSON.stringify(d)));const p=this.boundingSphere;return p!==null&&(t.data.boundingSphere=p.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone());const l=t.attributes;for(const m in l){const _=l[m];this.setAttribute(m,_.clone(i))}const f=t.morphAttributes;for(const m in f){const _=[],g=f[m];for(let y=0,b=g.length;y<b;y++)_.push(g[y].clone(i));this.morphAttributes[m]=_}this.morphTargetsRelative=t.morphTargetsRelative;const d=t.groups;for(let m=0,_=d.length;m<_;m++){const g=d[m];this.addGroup(g.start,g.count,g.materialIndex)}const p=t.boundingBox;p!==null&&(this.boundingBox=p.clone());const v=t.boundingSphere;return v!==null&&(this.boundingSphere=v.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Yh=new he,xT=new he,_T=new ht;class br{constructor(t=new he(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,s,l){return this.normal.set(t,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,s){const l=Yh.subVectors(s,i).cross(xT.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i,s=!0){const l=t.delta(Yh),f=this.normal.dot(l);if(f===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const d=-(t.start.dot(this.normal)+this.constant)/f;return s===!0&&(d<0||d>1)?null:i.copy(t.start).addScaledVector(l,d)}intersectsLine(t){const i=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return i<0&&s>0||s<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const s=i||_T.getNormalMatrix(t),l=this.coplanarPoint(Yh).applyMatrix4(t),f=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(f),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let yT=0;class Nl extends as{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yT++}),this.uuid=Cl(),this.name="",this.type="Material",this.blending=bl,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=I_,this.blendDst=B_,this.blendEquation=co,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=Tl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kE,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ch,this.stencilZFail=Ch,this.stencilZPass=Ch,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const s=t[i];if(s===void 0){dt(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){dt(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector2&&s&&s.isVector2||l&&l.isEuler&&s&&s.isEuler||l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(f=>f.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(f){const d=[];for(const p in f){const v=f[p];delete v.metadata,d.push(v)}return d}if(i){const f=l(t.textures),d=l(t.images);f.length>0&&(s.textures=f),d.length>0&&(s.images=d)}return s}fromJSON(t,i){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(s=>new br().fromJSON(s))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=i[t.map]||null),t.matcap!==void 0&&(this.matcap=i[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=i[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=i[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=i[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let s=t.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new Ht().fromArray(s)}return t.displacementMap!==void 0&&(this.displacementMap=i[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=i[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=i[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=i[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=i[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=i[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=i[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=i[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=i[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=i[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=i[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ht().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=i[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=i[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=i[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=i[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=i[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let f=0;f!==l;++f)s[f]=i[f].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const La=new he,Kh=new he,fu=new he,du=new he;class cy{constructor(t=new he,i=new he(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,La)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=La.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(La.copy(this.origin).addScaledVector(this.direction,i),La.distanceToSquared(t))}distanceSqToSegment(t,i,s,l){Kh.copy(t).add(i).multiplyScalar(.5),fu.copy(i).sub(t).normalize(),du.copy(this.origin).sub(Kh);const f=t.distanceTo(i)*.5,d=-this.direction.dot(fu),p=du.dot(this.direction),v=-du.dot(fu),m=du.lengthSq(),_=Math.abs(1-d*d);let g,y,b,T;if(_>0)if(g=d*v-p,y=d*p-v,T=f*_,g>=0)if(y>=-T)if(y<=T){const D=1/_;g*=D,y*=D,b=g*(g+d*y+2*p)+y*(d*g+y+2*v)+m}else y=f,g=Math.max(0,-(d*y+p)),b=-g*g+y*(y+2*v)+m;else y=-f,g=Math.max(0,-(d*y+p)),b=-g*g+y*(y+2*v)+m;else y<=-T?(g=Math.max(0,-(-d*f+p)),y=g>0?-f:Math.min(Math.max(-f,-v),f),b=-g*g+y*(y+2*v)+m):y<=T?(g=0,y=Math.min(Math.max(-f,-v),f),b=y*(y+2*v)+m):(g=Math.max(0,-(d*f+p)),y=g>0?f:Math.min(Math.max(-f,-v),f),b=-g*g+y*(y+2*v)+m);else y=d>0?-f:f,g=Math.max(0,-(d*y+p)),b=-g*g+y*(y+2*v)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,g),l&&l.copy(Kh).addScaledVector(fu,y),b}intersectSphere(t,i){if(t.radius<0)return null;La.subVectors(t.center,this.origin);const s=La.dot(this.direction),l=La.dot(La)-s*s,f=t.radius*t.radius;if(l>f)return null;const d=Math.sqrt(f-l),p=s-d,v=s+d;return v<0?null:p<0?this.at(v,i):this.at(p,i)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/i;return s>=0?s:null}intersectPlane(t,i){const s=this.distanceToPlane(t);return s===null?null:this.at(s,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let s,l,f,d,p,v;const m=1/this.direction.x,_=1/this.direction.y,g=1/this.direction.z,y=this.origin;return m>=0?(s=(t.min.x-y.x)*m,l=(t.max.x-y.x)*m):(s=(t.max.x-y.x)*m,l=(t.min.x-y.x)*m),_>=0?(f=(t.min.y-y.y)*_,d=(t.max.y-y.y)*_):(f=(t.max.y-y.y)*_,d=(t.min.y-y.y)*_),s>d||f>l||((f>s||isNaN(s))&&(s=f),(d<l||isNaN(l))&&(l=d),g>=0?(p=(t.min.z-y.z)*g,v=(t.max.z-y.z)*g):(p=(t.max.z-y.z)*g,v=(t.min.z-y.z)*g),s>v||p>l)||((p>s||s!==s)&&(s=p),(v<l||l!==l)&&(l=v),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(t){return this.intersectBox(t,La)!==null}intersectTriangle(t,i,s,l,f){const d=this.origin,p=this.direction,v=p.x,m=p.y,_=p.z,g=t.x-d.x,y=t.y-d.y,b=t.z-d.z,T=i.x-d.x,D=i.y-d.y,S=i.z-d.z,M=s.x-d.x,L=s.y-d.y,z=s.z-d.z,O=Math.abs(v),F=Math.abs(m),P=Math.abs(_);let E,N,te,j,K,G,V,U,Z,W,H,ue;if(O>=F&&O>=P?(te=v,G=g,Z=T,ue=M,v>=0?(E=m,N=_,j=y,K=b,V=D,U=S,W=L,H=z):(E=_,N=m,j=b,K=y,V=S,U=D,W=z,H=L)):F>=P?(te=m,G=y,Z=D,ue=L,m>=0?(E=_,N=v,j=b,K=g,V=S,U=T,W=z,H=M):(E=v,N=_,j=g,K=b,V=T,U=S,W=M,H=z)):(te=_,G=b,Z=S,ue=z,_>=0?(E=v,N=m,j=g,K=y,V=T,U=D,W=M,H=L):(E=m,N=v,j=y,K=g,V=D,U=T,W=L,H=M)),te===0)return null;const ne=E/te,oe=N/te,ge=1/te,Ge=j-ne*G,qe=K-oe*G,R=V-ne*Z,J=U-oe*Z,se=W-ne*ue,ve=H-oe*ue,be=se*J-ve*R,we=Ge*ve-qe*se,nt=R*qe-J*Ge;if(l){if(be<0||we<0||nt<0)return null}else if((be<0||we<0||nt<0)&&(be>0||we>0||nt>0))return null;const Ee=be+we+nt;if(Ee===0)return null;const ze=ge*(be*G+we*Z+nt*ue);return(Ee>0?ze<0:ze>0)?null:this.at(ze/Ee,f)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ST extends Nl{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new is,this.combine=F_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Kx=new xn,$r=new cy,hu=new qu,Zx=new he,pu=new he,mu=new he,gu=new he,Zh=new he,vu=new he,Qx=new he,xu=new he;class wr extends si{constructor(t=new ka,i=new ST){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=l.length;f<d;f++){const p=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[p]=f}}}}getVertexPosition(t,i){const s=this.geometry,l=s.attributes.position,f=s.morphAttributes.position,d=s.morphTargetsRelative;i.fromBufferAttribute(l,t);const p=this.morphTargetInfluences;if(f&&p){vu.set(0,0,0);for(let v=0,m=f.length;v<m;v++){const _=p[v],g=f[v];_!==0&&(Zh.fromBufferAttribute(g,t),d?vu.addScaledVector(Zh,_):vu.addScaledVector(Zh.sub(i),_))}i.add(vu)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,i){const s=this.geometry,l=this.material,f=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),hu.copy(s.boundingSphere),hu.applyMatrix4(f),$r.copy(t.ray).recast(t.near),!(hu.containsPoint($r.origin)===!1&&($r.intersectSphere(hu,Zx)===null||$r.origin.distanceToSquared(Zx)>(t.far-t.near)**2))&&(Kx.copy(f).invert(),$r.copy(t.ray).applyMatrix4(Kx),!(s.boundingBox!==null&&$r.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,i,$r)))}_computeIntersections(t,i,s){let l;const f=this.geometry,d=this.material,p=f.index,v=f.attributes.position,m=f.attributes.uv,_=f.attributes.uv1,g=f.attributes.normal,y=f.groups,b=f.drawRange;if(p!==null)if(Array.isArray(d))for(let T=0,D=y.length;T<D;T++){const S=y[T],M=d[S.materialIndex],L=Math.max(S.start,b.start),z=Math.min(p.count,Math.min(S.start+S.count,b.start+b.count));for(let O=L,F=z;O<F;O+=3){const P=p.getX(O),E=p.getX(O+1),N=p.getX(O+2);l=_u(this,M,t,s,m,_,g,P,E,N),l&&(l.faceIndex=Math.floor(O/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const T=Math.max(0,b.start),D=Math.min(p.count,b.start+b.count);for(let S=T,M=D;S<M;S+=3){const L=p.getX(S),z=p.getX(S+1),O=p.getX(S+2);l=_u(this,d,t,s,m,_,g,L,z,O),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}else if(v!==void 0)if(Array.isArray(d))for(let T=0,D=y.length;T<D;T++){const S=y[T],M=d[S.materialIndex],L=Math.max(S.start,b.start),z=Math.min(v.count,Math.min(S.start+S.count,b.start+b.count));for(let O=L,F=z;O<F;O+=3){const P=O,E=O+1,N=O+2;l=_u(this,M,t,s,m,_,g,P,E,N),l&&(l.faceIndex=Math.floor(O/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const T=Math.max(0,b.start),D=Math.min(v.count,b.start+b.count);for(let S=T,M=D;S<M;S+=3){const L=S,z=S+1,O=S+2;l=_u(this,d,t,s,m,_,g,L,z,O),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}}}function bT(o,t,i,s,l,f,d,p){let v;if(t.side===ri?v=s.intersectTriangle(d,f,l,!0,p):v=s.intersectTriangle(l,f,d,t.side===ts,p),v===null)return null;xu.copy(p),xu.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(xu);return m<i.near||m>i.far?null:{distance:m,point:xu.clone(),object:o}}function _u(o,t,i,s,l,f,d,p,v,m){o.getVertexPosition(p,pu),o.getVertexPosition(v,mu),o.getVertexPosition(m,gu);const _=bT(o,t,i,s,pu,mu,gu,Qx);if(_){const g=new he;ji.getBarycoord(Qx,pu,mu,gu,g),l&&(_.uv=ji.getInterpolatedAttribute(l,p,v,m,g,new Ht)),f&&(_.uv1=ji.getInterpolatedAttribute(f,p,v,m,g,new Ht)),d&&(_.normal=ji.getInterpolatedAttribute(d,p,v,m,g,new he),_.normal.dot(s.direction)>0&&_.normal.multiplyScalar(-1));const y={a:p,b:v,c:m,normal:new he,materialIndex:0};ji.getNormal(pu,mu,gu,y.normal),_.face=y,_.barycoord=g}return _}class MT extends Qn{constructor(t=null,i=1,s=1,l,f,d,p,v,m=Gn,_=Gn,g,y){super(null,d,p,v,m,_,l,f,g,y),this.isDataTexture=!0,this.image={data:t,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const es=new qu,ET=new Ht(.5,.5),yu=new he;class Vu{constructor(t=new br,i=new br,s=new br,l=new br,f=new br,d=new br){this.planes=[t,i,s,l,f,d]}set(t,i,s,l,f,d){const p=this.planes;return p[0].copy(t),p[1].copy(i),p[2].copy(s),p[3].copy(l),p[4].copy(f),p[5].copy(d),this}copy(t){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,i=Xi,s=!1){const l=this.planes,f=t.elements,d=f[0],p=f[1],v=f[2],m=f[3],_=f[4],g=f[5],y=f[6],b=f[7],T=f[8],D=f[9],S=f[10],M=f[11],L=f[12],z=f[13],O=f[14],F=f[15];if(l[0].setComponents(m-d,b-_,M-T,F-L).normalize(),l[1].setComponents(m+d,b+_,M+T,F+L).normalize(),l[2].setComponents(m+p,b+g,M+D,F+z).normalize(),l[3].setComponents(m-p,b-g,M-D,F-z).normalize(),s)l[4].setComponents(v,y,S,O).normalize(),l[5].setComponents(m-v,b-y,M-S,F-O).normalize();else if(l[4].setComponents(m-v,b-y,M-S,F-O).normalize(),i===Xi)l[5].setComponents(m+v,b+y,M+S,F+O).normalize();else if(i===Hu)l[5].setComponents(v,y,S,O).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),es.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(t){es.center.set(0,0,0);const i=ET.distanceTo(t.center);return es.radius=.7071067811865476+i,es.applyMatrix4(t.matrixWorld),this.intersectsSphere(es)}intersectsSphere(t){const i=this.planes,s=t.center,l=-t.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(s)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(yu.x=l.normal.x>0?t.max.x:t.min.x,yu.y=l.normal.y>0?t.max.y:t.min.y,yu.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(yu)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Jx=new xn;class nm{constructor(){this.coordinateSystem=Xi,this._frustums=[],this._count=0}setFromArrayCamera(t){const i=t.cameras,s=this._frustums;for(let l=0;l<i.length;l++){const f=i[l];Jx.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),s[l]===void 0&&(s[l]=new Vu),s[l].setFromProjectionMatrix(Jx,f.coordinateSystem,f.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsObject(t))return!0;return!1}intersectsSprite(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSphere(t))return!0;return!1}intersectsBox(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsBox(t))return!0;return!1}containsPoint(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const i=this._frustums,s=t._frustums;for(let l=0;l<t._count;l++)i[l]===void 0&&(i[l]=new Vu),i[l].copy(s[l]);return this._count=t._count,this}clone(){return new nm().copy(this)}}class TT extends Nl{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const $x=new xn,Hp=new cy,Su=new qu,bu=new he;class AT extends si{constructor(t=new ka,i=new TT){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,i){const s=this.geometry,l=this.matrixWorld,f=t.params.Points.threshold,d=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Su.copy(s.boundingSphere),Su.applyMatrix4(l),Su.radius+=f,t.ray.intersectsSphere(Su)===!1)return;$x.copy(l).invert(),Hp.copy(t.ray).applyMatrix4($x);const p=f/((this.scale.x+this.scale.y+this.scale.z)/3),v=p*p,m=s.index,g=s.attributes.position;if(m!==null){const y=Math.max(0,d.start),b=Math.min(m.count,d.start+d.count);for(let T=y,D=b;T<D;T++){const S=m.getX(T);bu.fromBufferAttribute(g,S),e_(bu,S,v,l,t,i,this)}}else{const y=Math.max(0,d.start),b=Math.min(g.count,d.start+d.count);for(let T=y,D=b;T<D;T++)bu.fromBufferAttribute(g,T),e_(bu,T,v,l,t,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=l.length;f<d;f++){const p=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[p]=f}}}}}function e_(o,t,i,s,l,f,d){const p=Hp.distanceSqToPoint(o);if(p<i){const v=new he;Hp.closestPointToPoint(o,v),v.applyMatrix4(s);const m=l.ray.origin.distanceTo(v);if(m<l.near||m>l.far)return;f.push({distance:m,distanceToRay:Math.sqrt(p),point:v,index:t,face:null,faceIndex:null,barycoord:null,object:d})}}class uy extends Qn{constructor(t=[],i=po,s,l,f,d,p,v,m,_){super(t,i,s,l,f,d,p,v,m,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class go extends Qn{constructor(t,i,s=fa,l,f,d,p=Gn,v=Gn,m,_=Ar,g=1){if(_!==Ar&&_!==Tr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const y={width:t,height:i,depth:g};super(y,l,f,d,p,v,_,s,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new tm(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return i.compareFunction=this.compareFunction,i}}class fy extends go{constructor(t,i=fa,s=po,l,f,d=Gn,p=Gn,v,m=Ar){const _={width:t,height:t,depth:1},g=[_,_,_,_,_,_];super(t,t,i,s,l,f,d,p,v,m),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class dy extends Qn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Dl extends ka{constructor(t=1,i=1,s=1,l=1,f=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:s,widthSegments:l,heightSegments:f,depthSegments:d};const p=this;l=Math.floor(l),f=Math.floor(f),d=Math.floor(d);const v=[],m=[],_=[],g=[];let y=0,b=0;T("z","y","x",-1,-1,s,i,t,d,f,0),T("z","y","x",1,-1,s,i,-t,d,f,1),T("x","z","y",1,1,t,s,i,l,d,2),T("x","z","y",1,-1,t,s,-i,l,d,3),T("x","y","z",1,-1,t,i,s,l,f,4),T("x","y","z",-1,-1,t,i,-s,l,f,5),this.setIndex(v),this.setAttribute("position",new Fa(m,3)),this.setAttribute("normal",new Fa(_,3)),this.setAttribute("uv",new Fa(g,2));function T(D,S,M,L,z,O,F,P,E,N,te){const j=O/E,K=F/N,G=O/2,V=F/2,U=P/2,Z=E+1,W=N+1;let H=0,ue=0;const ne=new he;for(let oe=0;oe<W;oe++){const ge=oe*K-V;for(let Ge=0;Ge<Z;Ge++){const qe=Ge*j-G;ne[D]=qe*L,ne[S]=ge*z,ne[M]=U,m.push(ne.x,ne.y,ne.z),ne[D]=0,ne[S]=0,ne[M]=P>0?1:-1,_.push(ne.x,ne.y,ne.z),g.push(Ge/E),g.push(1-oe/N),H+=1}}for(let oe=0;oe<N;oe++)for(let ge=0;ge<E;ge++){const Ge=y+ge+Z*oe,qe=y+ge+Z*(oe+1),R=y+(ge+1)+Z*(oe+1),J=y+(ge+1)+Z*oe;v.push(Ge,qe,J),v.push(qe,R,J),ue+=6}p.addGroup(b,ue,te),b+=ue,y+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dl(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Ll extends ka{constructor(t=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:s,heightSegments:l};const f=t/2,d=i/2,p=Math.floor(s),v=Math.floor(l),m=p+1,_=v+1,g=t/p,y=i/v,b=[],T=[],D=[],S=[];for(let M=0;M<_;M++){const L=M*y-d;for(let z=0;z<m;z++){const O=z*g-f;T.push(O,-L,0),D.push(0,0,1),S.push(z/p),S.push(1-M/v)}}for(let M=0;M<v;M++)for(let L=0;L<p;L++){const z=L+m*M,O=L+m*(M+1),F=L+1+m*(M+1),P=L+1+m*M;b.push(z,O,P),b.push(O,F,P)}this.setIndex(b),this.setAttribute("position",new Fa(T,3)),this.setAttribute("normal",new Fa(D,3)),this.setAttribute("uv",new Fa(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ll(t.width,t.height,t.widthSegments,t.heightSegments)}}function vo(o){const t={};for(const i in o){t[i]={};for(const s in o[i]){const l=o[i][s];if(t_(l))l.isRenderTargetTexture?(dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][s]=null):t[i][s]=l.clone();else if(Array.isArray(l))if(t_(l[0])){const f=[];for(let d=0,p=l.length;d<p;d++)f[d]=l[d].clone();t[i][s]=f}else t[i][s]=l.slice();else t[i][s]=l}}return t}function Zn(o){const t={};for(let i=0;i<o.length;i++){const s=vo(o[i]);for(const l in s)t[l]=s[l]}return t}function t_(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function wT(o){const t=[];for(let i=0;i<o.length;i++)t.push(o[i].clone());return t}function hy(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Pt.workingColorSpace}const CT={clone:vo,merge:Zn};var RT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,NT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class za extends Nl{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=RT,this.fragmentShader=NT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vo(t.uniforms),this.uniformsGroups=wT(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(t).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}fromJSON(t,i){if(super.fromJSON(t,i),t.uniforms!==void 0)for(const s in t.uniforms){const l=t.uniforms[s];switch(this.uniforms[s]={},l.type){case"t":this.uniforms[s].value=i[l.value]||null;break;case"c":this.uniforms[s].value=new Wt().setHex(l.value);break;case"v2":this.uniforms[s].value=new Ht().fromArray(l.value);break;case"v3":this.uniforms[s].value=new he().fromArray(l.value);break;case"v4":this.uniforms[s].value=new vn().fromArray(l.value);break;case"m3":this.uniforms[s].value=new ht().fromArray(l.value);break;case"m4":this.uniforms[s].value=new xn().fromArray(l.value);break;default:this.uniforms[s].value=l.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const s in t.extensions)this.extensions[s]=t.extensions[s];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class DT extends za{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class LT extends Nl{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=FE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class UT extends Nl{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Mu=new he,Eu=new xo,ia=new he;class py extends si{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xn,this.projectionMatrix=new xn,this.projectionMatrixInverse=new xn,this.coordinateSystem=Xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Mu,Eu,ia),ia.x===1&&ia.y===1&&ia.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mu,Eu,ia.set(1,1,1)).invert()}updateWorldMatrix(t,i,s=!1){super.updateWorldMatrix(t,i,s),this.matrixWorld.decompose(Mu,Eu,ia),ia.x===1&&ia.y===1&&ia.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mu,Eu,ia.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const yr=new he,n_=new Ht,i_=new Ht;class sa extends py{constructor(t=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=kp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Rh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return kp*2*Math.atan(Math.tan(Rh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,s){yr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(yr.x,yr.y).multiplyScalar(-t/yr.z),yr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(yr.x,yr.y).multiplyScalar(-t/yr.z)}getViewSize(t,i){return this.getViewBounds(t,n_,i_),i.subVectors(i_,n_)}setViewOffset(t,i,s,l,f,d){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(Rh*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,f=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const v=d.fullWidth,m=d.fullHeight;f+=d.offsetX*l/v,i-=d.offsetY*s/m,l*=d.width/v,s*=d.height/m}const p=this.filmOffset;p!==0&&(f+=t*p/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+l,i,i-s,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class my extends py{constructor(t=-1,i=1,s=1,l=-1,f=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=s,this.bottom=l,this.near=f,this.far=d,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,s,l,f,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let f=s-t,d=s+t,p=l+i,v=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=m*this.view.offsetX,d=f+m*this.view.width,p-=_*this.view.offsetY,v=p-_*this.view.height}this.projectionMatrix.makeOrthographic(f,d,p,v,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const so=-90,oo=1;class Gp extends si{constructor(t,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new sa(so,oo,t,i);l.layers=this.layers,this.add(l);const f=new sa(so,oo,t,i);f.layers=this.layers,this.add(f);const d=new sa(so,oo,t,i);d.layers=this.layers,this.add(d);const p=new sa(so,oo,t,i);p.layers=this.layers,this.add(p);const v=new sa(so,oo,t,i);v.layers=this.layers,this.add(v);const m=new sa(so,oo,t,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[s,l,f,d,p,v]=i;for(const m of i)this.remove(m);if(t===Xi)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),p.up.set(0,1,0),p.lookAt(0,0,1),v.up.set(0,1,0),v.lookAt(0,0,-1);else if(t===Hu)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),p.up.set(0,-1,0),p.lookAt(0,0,1),v.up.set(0,-1,0),v.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const m of i)this.add(m),m.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[f,d,p,v,m,_]=this.children,g=t.getRenderTarget(),y=t.getActiveCubeFace(),b=t.getActiveMipmapLevel(),T=t.xr.enabled;t.xr.enabled=!1;const D=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let S=!1;t.isWebGLRenderer===!0?S=t.state.buffers.depth.getReversed():S=t.reversedDepthBuffer,t.setRenderTarget(s,0,l),S&&t.autoClear===!1&&t.clearDepth(),t.render(i,f),t.setRenderTarget(s,1,l),S&&t.autoClear===!1&&t.clearDepth(),t.render(i,d),t.setRenderTarget(s,2,l),S&&t.autoClear===!1&&t.clearDepth(),t.render(i,p),t.setRenderTarget(s,3,l),S&&t.autoClear===!1&&t.clearDepth(),t.render(i,v),t.setRenderTarget(s,4,l),S&&t.autoClear===!1&&t.clearDepth(),t.render(i,m),s.texture.mipmapsAutoUpdate=D,t.setRenderTarget(s,5,l),S&&t.autoClear===!1&&t.clearDepth(),t.render(i,_),t.setRenderTarget(g,y,b),t.xr.enabled=T,s.texture.needsPMREMUpdate=!0}}class OT extends sa{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function a_(o,t,i,s){const l=PT(s);switch(i){case Q_:return o*t;case $_:return o*t/l.components*l.byteLength;case Qp:return o*t/l.components*l.byteLength;case ns:return o*t*2/l.components*l.byteLength;case Jp:return o*t*2/l.components*l.byteLength;case J_:return o*t*3/l.components*l.byteLength;case ca:return o*t*4/l.components*l.byteLength;case $p:return o*t*4/l.components*l.byteLength;case Cu:case Ru:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Nu:case Du:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case fp:case hp:return Math.max(o,16)*Math.max(t,8)/4;case up:case dp:return Math.max(o,8)*Math.max(t,8)/2;case pp:case mp:case vp:case xp:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case gp:case Bu:case _p:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case yp:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Sp:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case bp:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case Mp:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case Ep:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case Tp:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case Ap:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case wp:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case Cp:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case Rp:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case Np:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case Dp:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case Lp:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case Up:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case Op:case Pp:case Ip:return Math.ceil(o/4)*Math.ceil(t/4)*16;case Bp:case Fp:return Math.ceil(o/4)*Math.ceil(t/4)*8;case Fu:case zp:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function PT(o){switch(o){case Di:case W_:return{byteLength:1,components:1};case wl:case Y_:case da:return{byteLength:2,components:1};case Kp:case Zp:return{byteLength:2,components:4};case fa:case Yp:case la:return{byteLength:4,components:1};case K_:case Z_:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wp}}));typeof window<"u"&&(window.__THREE__?dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function gy(){let o=null,t=!1,i=null,s=null;function l(f,d){s=o.requestAnimationFrame(l),i(f,d)}return{start:function(){t!==!0&&i!==null&&o!==null&&(s=o.requestAnimationFrame(l),t=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function IT(o){const t=new WeakMap;function i(p,v){const m=p.array,_=p.usage,g=m.byteLength,y=o.createBuffer();o.bindBuffer(v,y),o.bufferData(v,m,_),p.onUploadCallback();let b;if(m instanceof Float32Array)b=o.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)b=o.HALF_FLOAT;else if(m instanceof Uint16Array)p.isFloat16BufferAttribute?b=o.HALF_FLOAT:b=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)b=o.SHORT;else if(m instanceof Uint32Array)b=o.UNSIGNED_INT;else if(m instanceof Int32Array)b=o.INT;else if(m instanceof Int8Array)b=o.BYTE;else if(m instanceof Uint8Array)b=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)b=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:y,type:b,bytesPerElement:m.BYTES_PER_ELEMENT,version:p.version,size:g}}function s(p,v,m){const _=v.array,g=v.updateRanges;if(o.bindBuffer(m,p),g.length===0)o.bufferSubData(m,0,_);else{g.sort((b,T)=>b.start-T.start);let y=0;for(let b=1;b<g.length;b++){const T=g[y],D=g[b];D.start<=T.start+T.count+1?T.count=Math.max(T.count,D.start+D.count-T.start):(++y,g[y]=D)}g.length=y+1;for(let b=0,T=g.length;b<T;b++){const D=g[b];o.bufferSubData(m,D.start*_.BYTES_PER_ELEMENT,_,D.start,D.count)}v.clearUpdateRanges()}v.onUploadCallback()}function l(p){return p.isInterleavedBufferAttribute&&(p=p.data),t.get(p)}function f(p){p.isInterleavedBufferAttribute&&(p=p.data);const v=t.get(p);v&&(o.deleteBuffer(v.buffer),t.delete(p))}function d(p,v){if(p.isInterleavedBufferAttribute&&(p=p.data),p.isGLBufferAttribute){const _=t.get(p);(!_||_.version<p.version)&&t.set(p,{buffer:p.buffer,type:p.type,bytesPerElement:p.elementSize,version:p.version});return}const m=t.get(p);if(m===void 0)t.set(p,i(p,v));else if(m.version<p.version){if(m.size!==p.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,p,v),m.version=p.version}}return{get:l,remove:f,update:d}}var BT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,FT=`#ifdef USE_ALPHAHASH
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
#endif`,zT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,HT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,GT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,VT=`#ifdef USE_AOMAP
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
#endif`,jT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,XT=`#ifdef USE_BATCHING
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
#endif`,qT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,WT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,YT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,KT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ZT=`#ifdef USE_IRIDESCENCE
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
#endif`,QT=`#ifdef USE_BUMPMAP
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
#endif`,JT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$T=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,eA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tA=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,iA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,aA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,sA=`#define PI 3.141592653589793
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
} // validated`,oA=`vec3 transformedNormal = objectNormal;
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
#endif`,lA=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cA=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uA=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fA=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dA="gl_FragColor = linearToOutputTexel( gl_FragColor );",hA=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pA=`#ifdef USE_ENVMAP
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
#endif`,mA=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gA=`#ifdef USE_ENVMAP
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
#endif`,vA=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xA=`#ifdef USE_ENVMAP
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
#endif`,_A=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,SA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,MA=`#ifdef USE_GRADIENTMAP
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
}`,EA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,TA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,AA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wA=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,CA=`#ifdef USE_ENVMAP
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
#endif`,RA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,NA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,DA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,LA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,UA=`PhysicalMaterial material;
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
#endif`,OA=`uniform sampler2D dfgLUT;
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
}`,PA=`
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
#endif`,IA=`#if defined( RE_IndirectDiffuse )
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
#endif`,BA=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,FA=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,zA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,HA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,GA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,VA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,XA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qA=`#if defined( USE_POINTS_UV )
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
#endif`,WA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,YA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,KA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ZA=`#if defined( USE_MORPHCOLORS )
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
#endif`,QA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,JA=`#ifdef USE_MORPHTARGETS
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
#endif`,$A=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,t2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,n2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,r2=`#ifdef USE_NORMALMAP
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
#endif`,s2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,l2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,c2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,u2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,f2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,d2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,h2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,p2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,m2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,g2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,v2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,x2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,S2=`float getShadowMask() {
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
}`,b2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,M2=`#ifdef USE_SKINNING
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
#endif`,E2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,T2=`#ifdef USE_SKINNING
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
#endif`,A2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,w2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,C2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,R2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,N2=`#ifdef USE_TRANSMISSION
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
#endif`,D2=`#ifdef USE_TRANSMISSION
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
#endif`,L2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const I2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,B2=`uniform sampler2D t2D;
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
}`,F2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z2=`uniform float backgroundBlurriness;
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
}`,k2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G2=`#include <common>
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
}`,V2=`#if DEPTH_PACKING == 3200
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
}`,j2=`#define DISTANCE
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
}`,X2=`#define DISTANCE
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
}`,q2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,W2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y2=`uniform float scale;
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
}`,K2=`uniform vec3 diffuse;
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
}`,Z2=`#include <common>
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
}`,Q2=`uniform vec3 diffuse;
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
}`,J2=`#define LAMBERT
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
}`,$2=`#define LAMBERT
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
}`,ew=`#define MATCAP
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
}`,tw=`#define MATCAP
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
}`,nw=`#define NORMAL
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
}`,iw=`#define NORMAL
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
}`,aw=`#define PHONG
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
}`,rw=`#define PHONG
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
}`,sw=`#define STANDARD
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
}`,ow=`#define STANDARD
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
}`,lw=`#define TOON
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
}`,cw=`#define TOON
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
}`,uw=`uniform float size;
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
}`,fw=`uniform vec3 diffuse;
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
}`,dw=`#include <common>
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
}`,hw=`uniform vec3 color;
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
}`,pw=`uniform float rotation;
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
}`,mw=`uniform vec3 diffuse;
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
}`,St={alphahash_fragment:BT,alphahash_pars_fragment:FT,alphamap_fragment:zT,alphamap_pars_fragment:kT,alphatest_fragment:HT,alphatest_pars_fragment:GT,aomap_fragment:VT,aomap_pars_fragment:jT,batching_pars_vertex:XT,batching_vertex:qT,begin_vertex:WT,beginnormal_vertex:YT,bsdfs:KT,iridescence_fragment:ZT,bumpmap_pars_fragment:QT,clipping_planes_fragment:JT,clipping_planes_pars_fragment:$T,clipping_planes_pars_vertex:eA,clipping_planes_vertex:tA,color_fragment:nA,color_pars_fragment:iA,color_pars_vertex:aA,color_vertex:rA,common:sA,defaultnormal_vertex:oA,displacementmap_pars_vertex:lA,displacementmap_vertex:cA,emissivemap_fragment:uA,emissivemap_pars_fragment:fA,colorspace_fragment:dA,colorspace_pars_fragment:hA,envmap_fragment:pA,envmap_common_pars_fragment:mA,envmap_pars_fragment:gA,envmap_pars_vertex:vA,envmap_physical_pars_fragment:CA,envmap_vertex:xA,fog_vertex:_A,fog_pars_vertex:yA,fog_fragment:SA,fog_pars_fragment:bA,gradientmap_pars_fragment:MA,lightmap_pars_fragment:EA,lights_lambert_fragment:TA,lights_lambert_pars_fragment:AA,lights_pars_begin:wA,lights_toon_fragment:RA,lights_toon_pars_fragment:NA,lights_phong_fragment:DA,lights_phong_pars_fragment:LA,lights_physical_fragment:UA,lights_physical_pars_fragment:OA,lights_fragment_begin:PA,lights_fragment_maps:IA,lights_fragment_end:BA,lightprobes_pars_fragment:FA,logdepthbuf_fragment:zA,logdepthbuf_pars_fragment:kA,logdepthbuf_pars_vertex:HA,logdepthbuf_vertex:GA,map_fragment:VA,map_pars_fragment:jA,map_particle_fragment:XA,map_particle_pars_fragment:qA,metalnessmap_fragment:WA,metalnessmap_pars_fragment:YA,morphinstance_vertex:KA,morphcolor_vertex:ZA,morphnormal_vertex:QA,morphtarget_pars_vertex:JA,morphtarget_vertex:$A,normal_fragment_begin:e2,normal_fragment_maps:t2,normal_pars_fragment:n2,normal_pars_vertex:i2,normal_vertex:a2,normalmap_pars_fragment:r2,clearcoat_normal_fragment_begin:s2,clearcoat_normal_fragment_maps:o2,clearcoat_pars_fragment:l2,iridescence_pars_fragment:c2,opaque_fragment:u2,packing:f2,premultiplied_alpha_fragment:d2,project_vertex:h2,dithering_fragment:p2,dithering_pars_fragment:m2,roughnessmap_fragment:g2,roughnessmap_pars_fragment:v2,shadowmap_pars_fragment:x2,shadowmap_pars_vertex:_2,shadowmap_vertex:y2,shadowmask_pars_fragment:S2,skinbase_vertex:b2,skinning_pars_vertex:M2,skinning_vertex:E2,skinnormal_vertex:T2,specularmap_fragment:A2,specularmap_pars_fragment:w2,tonemapping_fragment:C2,tonemapping_pars_fragment:R2,transmission_fragment:N2,transmission_pars_fragment:D2,uv_pars_fragment:L2,uv_pars_vertex:U2,uv_vertex:O2,worldpos_vertex:P2,background_vert:I2,background_frag:B2,backgroundCube_vert:F2,backgroundCube_frag:z2,cube_vert:k2,cube_frag:H2,depth_vert:G2,depth_frag:V2,distance_vert:j2,distance_frag:X2,equirect_vert:q2,equirect_frag:W2,linedashed_vert:Y2,linedashed_frag:K2,meshbasic_vert:Z2,meshbasic_frag:Q2,meshlambert_vert:J2,meshlambert_frag:$2,meshmatcap_vert:ew,meshmatcap_frag:tw,meshnormal_vert:nw,meshnormal_frag:iw,meshphong_vert:aw,meshphong_frag:rw,meshphysical_vert:sw,meshphysical_frag:ow,meshtoon_vert:lw,meshtoon_frag:cw,points_vert:uw,points_frag:fw,shadow_vert:dw,shadow_frag:hw,sprite_vert:pw,sprite_frag:mw},je={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},oa={basic:{uniforms:Zn([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:Zn([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new Wt(0)},envMapIntensity:{value:1}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:Zn([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:Zn([je.common,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.roughnessmap,je.metalnessmap,je.fog,je.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:Zn([je.common,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.gradientmap,je.fog,je.lights,{emissive:{value:new Wt(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:Zn([je.common,je.bumpmap,je.normalmap,je.displacementmap,je.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:Zn([je.points,je.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:Zn([je.common,je.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:Zn([je.common,je.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:Zn([je.common,je.bumpmap,je.normalmap,je.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:Zn([je.sprite,je.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distance:{uniforms:Zn([je.common,je.displacementmap,{referencePosition:{value:new he},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distance_vert,fragmentShader:St.distance_frag},shadow:{uniforms:Zn([je.lights,je.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};oa.physical={uniforms:Zn([oa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};const Tu={r:0,b:0,g:0},gw=new xn,vy=new ht;vy.set(-1,0,0,0,1,0,0,0,1);function vw(o,t,i,s,l,f){const d=new Wt(0);let p=l===!0?0:1,v,m,_=null,g=0,y=null;function b(L){let z=L.isScene===!0?L.background:null;if(z&&z.isTexture){const O=L.backgroundBlurriness>0;z=t.get(z,O)}return z}function T(L){let z=!1;const O=b(L);O===null?S(d,p):O&&O.isColor&&(S(O,1),z=!0);const F=o.xr.getEnvironmentBlendMode();F==="additive"?i.buffers.color.setClear(0,0,0,1,f):F==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,f),(o.autoClear||z)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function D(L,z){const O=b(z);O&&O.isCubeTexture?(m===void 0&&(m=new wr(new Dl(1,1,1),new za({name:"BackgroundCubeMaterial",uniforms:vo(oa.backgroundCube.uniforms),vertexShader:oa.backgroundCube.vertexShader,fragmentShader:oa.backgroundCube.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(F,P,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(m)),m.material.uniforms.envMap.value=O,m.material.uniforms.backgroundBlurriness.value=z.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(gw.makeRotationFromEuler(z.backgroundRotation)).transpose(),O.isRenderTargetTexture===!1&&m.material.uniforms.backgroundRotation.value.premultiply(vy),m.material.toneMapped=Pt.getTransfer(O.colorSpace)!==$t,(_!==O||g!==O.version||y!==o.toneMapping)&&(m.material.needsUpdate=!0,_=O,g=O.version,y=o.toneMapping),m.layers.enableAll(),L.unshift(m,m.geometry,m.material,0,0,null)):O&&O.isTexture&&(v===void 0&&(v=new wr(new Ll(2,2),new za({name:"BackgroundMaterial",uniforms:vo(oa.background.uniforms),vertexShader:oa.background.vertexShader,fragmentShader:oa.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),Object.defineProperty(v.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(v)),v.material.uniforms.t2D.value=O,v.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,v.material.toneMapped=Pt.getTransfer(O.colorSpace)!==$t,O.matrixAutoUpdate===!0&&O.updateMatrix(),v.material.uniforms.uvTransform.value.copy(O.matrix),(_!==O||g!==O.version||y!==o.toneMapping)&&(v.material.needsUpdate=!0,_=O,g=O.version,y=o.toneMapping),v.layers.enableAll(),L.unshift(v,v.geometry,v.material,0,0,null))}function S(L,z){L.getRGB(Tu,hy(o)),i.buffers.color.setClear(Tu.r,Tu.g,Tu.b,z,f)}function M(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0)}return{getClearColor:function(){return d},setClearColor:function(L,z=1){d.set(L),p=z,S(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(L){p=L,S(d,p)},render:T,addToRenderList:D,dispose:M}}function xw(o,t){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=y(null);let f=l,d=!1;function p(K,G,V,U,Z){let W=!1;const H=g(K,U,V,G);f!==H&&(f=H,m(f.object)),W=b(K,U,V,Z),W&&T(K,U,V,Z),Z!==null&&t.update(Z,o.ELEMENT_ARRAY_BUFFER),(W||d)&&(d=!1,O(K,G,V,U),Z!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function v(){return o.createVertexArray()}function m(K){return o.bindVertexArray(K)}function _(K){return o.deleteVertexArray(K)}function g(K,G,V,U){const Z=U.wireframe===!0;let W=s[G.id];W===void 0&&(W={},s[G.id]=W);const H=K.isInstancedMesh===!0?K.id:0;let ue=W[H];ue===void 0&&(ue={},W[H]=ue);let ne=ue[V.id];ne===void 0&&(ne={},ue[V.id]=ne);let oe=ne[Z];return oe===void 0&&(oe=y(v()),ne[Z]=oe),oe}function y(K){const G=[],V=[],U=[];for(let Z=0;Z<i;Z++)G[Z]=0,V[Z]=0,U[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:V,attributeDivisors:U,object:K,attributes:{},index:null}}function b(K,G,V,U){const Z=f.attributes,W=G.attributes;let H=0;const ue=V.getAttributes();for(const ne in ue)if(ue[ne].location>=0){const ge=Z[ne];let Ge=W[ne];if(Ge===void 0&&(ne==="instanceMatrix"&&K.instanceMatrix&&(Ge=K.instanceMatrix),ne==="instanceColor"&&K.instanceColor&&(Ge=K.instanceColor)),ge===void 0||ge.attribute!==Ge||Ge&&ge.data!==Ge.data)return!0;H++}return f.attributesNum!==H||f.index!==U}function T(K,G,V,U){const Z={},W=G.attributes;let H=0;const ue=V.getAttributes();for(const ne in ue)if(ue[ne].location>=0){let ge=W[ne];ge===void 0&&(ne==="instanceMatrix"&&K.instanceMatrix&&(ge=K.instanceMatrix),ne==="instanceColor"&&K.instanceColor&&(ge=K.instanceColor));const Ge={};Ge.attribute=ge,ge&&ge.data&&(Ge.data=ge.data),Z[ne]=Ge,H++}f.attributes=Z,f.attributesNum=H,f.index=U}function D(){const K=f.newAttributes;for(let G=0,V=K.length;G<V;G++)K[G]=0}function S(K){M(K,0)}function M(K,G){const V=f.newAttributes,U=f.enabledAttributes,Z=f.attributeDivisors;V[K]=1,U[K]===0&&(o.enableVertexAttribArray(K),U[K]=1),Z[K]!==G&&(o.vertexAttribDivisor(K,G),Z[K]=G)}function L(){const K=f.newAttributes,G=f.enabledAttributes;for(let V=0,U=G.length;V<U;V++)G[V]!==K[V]&&(o.disableVertexAttribArray(V),G[V]=0)}function z(K,G,V,U,Z,W,H){H===!0?o.vertexAttribIPointer(K,G,V,Z,W):o.vertexAttribPointer(K,G,V,U,Z,W)}function O(K,G,V,U){D();const Z=U.attributes,W=V.getAttributes(),H=G.defaultAttributeValues;for(const ue in W){const ne=W[ue];if(ne.location>=0){let oe=Z[ue];if(oe===void 0&&(ue==="instanceMatrix"&&K.instanceMatrix&&(oe=K.instanceMatrix),ue==="instanceColor"&&K.instanceColor&&(oe=K.instanceColor)),oe!==void 0){const ge=oe.normalized,Ge=oe.itemSize,qe=t.get(oe);if(qe===void 0)continue;const R=qe.buffer,J=qe.type,se=qe.bytesPerElement,ve=J===o.INT||J===o.UNSIGNED_INT||oe.gpuType===Yp;if(oe.isInterleavedBufferAttribute){const be=oe.data,we=be.isInterleavedBuffer===!0?be.stride:be.itemSize,nt=oe.offset;if(be.isInstancedInterleavedBuffer||be.isInstancedBufferAttribute){for(let Ee=0;Ee<ne.locationSize;Ee++)M(ne.location+Ee,be.meshPerAttribute);K.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let Ee=0;Ee<ne.locationSize;Ee++)S(ne.location+Ee);o.bindBuffer(o.ARRAY_BUFFER,R);for(let Ee=0;Ee<ne.locationSize;Ee++)z(ne.location+Ee,Ge/ne.locationSize,J,ge,we*se,(nt+Ge/ne.locationSize*Ee)*se,ve)}else{if(oe.isInstancedBufferAttribute){for(let be=0;be<ne.locationSize;be++)M(ne.location+be,oe.meshPerAttribute);K.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let be=0;be<ne.locationSize;be++)S(ne.location+be);o.bindBuffer(o.ARRAY_BUFFER,R);for(let be=0;be<ne.locationSize;be++)z(ne.location+be,Ge/ne.locationSize,J,ge,Ge*se,Ge/ne.locationSize*be*se,ve)}}else if(H!==void 0){const ge=H[ue];if(ge!==void 0)switch(ge.length){case 2:o.vertexAttrib2fv(ne.location,ge);break;case 3:o.vertexAttrib3fv(ne.location,ge);break;case 4:o.vertexAttrib4fv(ne.location,ge);break;default:o.vertexAttrib1fv(ne.location,ge)}}}}L()}function F(){te();for(const K in s){const G=s[K];for(const V in G){const U=G[V];for(const Z in U){const W=U[Z];for(const H in W)_(W[H].object),delete W[H];delete U[Z]}}delete s[K]}}function P(K){if(s[K.id]===void 0)return;const G=s[K.id];for(const V in G){const U=G[V];for(const Z in U){const W=U[Z];for(const H in W)_(W[H].object),delete W[H];delete U[Z]}}delete s[K.id]}function E(K){for(const G in s){const V=s[G];for(const U in V){const Z=V[U];if(Z[K.id]===void 0)continue;const W=Z[K.id];for(const H in W)_(W[H].object),delete W[H];delete Z[K.id]}}}function N(K){for(const G in s){const V=s[G],U=K.isInstancedMesh===!0?K.id:0,Z=V[U];if(Z!==void 0){for(const W in Z){const H=Z[W];for(const ue in H)_(H[ue].object),delete H[ue];delete Z[W]}delete V[U],Object.keys(V).length===0&&delete s[G]}}}function te(){j(),d=!0,f!==l&&(f=l,m(f.object))}function j(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:p,reset:te,resetDefaultState:j,dispose:F,releaseStatesOfGeometry:P,releaseStatesOfObject:N,releaseStatesOfProgram:E,initAttributes:D,enableAttribute:S,disableUnusedAttributes:L}}function _w(o,t,i){let s;function l(v){s=v}function f(v,m){o.drawArrays(s,v,m),i.update(m,s,1)}function d(v,m,_){_!==0&&(o.drawArraysInstanced(s,v,m,_),i.update(m,s,_))}function p(v,m,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,v,0,m,0,_);let y=0;for(let b=0;b<_;b++)y+=m[b];i.update(y,s,1)}this.setMode=l,this.render=f,this.renderInstances=d,this.renderMultiDraw=p}function yw(o,t,i,s){let l;function f(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");l=o.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(E){return!(E!==ca&&s.convert(E)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function p(E){const N=E===da&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Di&&E!==la&&!N&&s.convert(E)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function v(E){if(E==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const _=v(m);_!==m&&(dt("WebGLRenderer:",m,"not supported, using",_,"instead."),m=_);const g=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),y=i.logarithmicDepthBuffer===!0&&g===!1;i.reversedDepthBuffer===!0&&g===!1&&dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&g===!0&&dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const b=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),D=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),M=o.getParameter(o.MAX_VERTEX_ATTRIBS),L=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),z=o.getParameter(o.MAX_VARYING_VECTORS),O=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),F=o.getParameter(o.MAX_SAMPLES),P=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:v,textureFormatReadable:d,textureTypeReadable:p,precision:m,logarithmicDepthBuffer:y,reversedDepthBuffer:g,maxTextures:b,maxVertexTextures:T,maxTextureSize:D,maxCubemapSize:S,maxAttributes:M,maxVertexUniforms:L,maxVaryings:z,maxFragmentUniforms:O,maxSamples:F,samples:P}}function Sw(o){const t=this;let i=null,s=0,l=!1,f=!1;const d=new br,p=new ht,v={value:null,needsUpdate:!1};this.uniform=v,this.numPlanes=0,this.numIntersection=0,this.init=function(g,y){const b=g.length!==0||y||s!==0||l;return l=y,s=g.length,b},this.beginShadows=function(){f=!0,_(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(g,y){i=_(g,y,0)},this.setState=function(g,y,b){const T=g.clippingPlanes,D=g.clipIntersection,S=g.clipShadows,M=o.get(g);if(!l||T===null||T.length===0||f&&!S)f?_(null):m();else{const L=f?0:s,z=L*4;let O=M.clippingState||null;v.value=O,O=_(T,y,z,b);for(let F=0;F!==z;++F)O[F]=i[F];M.clippingState=O,this.numIntersection=D?this.numPlanes:0,this.numPlanes+=L}};function m(){v.value!==i&&(v.value=i,v.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function _(g,y,b,T){const D=g!==null?g.length:0;let S=null;if(D!==0){if(S=v.value,T!==!0||S===null){const M=b+D*4,L=y.matrixWorldInverse;p.getNormalMatrix(L),(S===null||S.length<M)&&(S=new Float32Array(M));for(let z=0,O=b;z!==D;++z,O+=4)d.copy(g[z]).applyMatrix4(L,p),d.normal.toArray(S,O),S[O+3]=d.constant}v.value=S,v.needsUpdate=!0}return t.numPlanes=D,t.numIntersection=0,S}}class im extends ua{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const s={width:t,height:t,depth:1},l=[s,s,s,s,s,s];this.texture=new uy(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Dl(5,5,5),f=new za({name:"CubemapFromEquirect",uniforms:vo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ri,blending:fo});f.uniforms.tEquirect.value=i;const d=new wr(l,f),p=i.minFilter;return i.minFilter===Er&&(i.minFilter=ai),new Gp(1,10,this).update(t,d),i.minFilter=p,d.geometry.dispose(),d.material.dispose(),this}clear(t,i=!0,s=!0,l=!0){const f=t.getRenderTarget();for(let d=0;d<6;d++)t.setRenderTarget(this,d),t.clear(i,s,l);t.setRenderTarget(f)}}const r_=256,bw=3,Mw=20,xy=256,_y=16,Ew=3,Tw=new he,Aw=new Wt;class ju{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Gp(1,10,null),this._boxMesh=new wr(new Dl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,s=.1,l=100,f={}){const{size:d=256,position:p=Tw}=f,v=this._renderer;this._setSize(d);const m=this._allocateTarget(),_=this._getSourceTarget(!0);i>0&&(_.texture.mipmapsAutoUpdate=!1);const g=v.autoClear,y=v.autoClearColor,b=v.autoClearDepth,T=v.autoClearStencil,D=t.background;v.autoClear=!0,v.autoClearColor=!0,v.autoClearDepth=!0,v.autoClearStencil=!0,D===null&&(t.background=v.getClearColor(Aw));const S=new Gp(s,l,_);return S.position.copy(p),S.update(v,t),v.autoClear=g,v.autoClearColor=y,v.autoClearDepth=b,v.autoClearStencil=T,t.background=D,i>0&&(_.texture.mipmapsAutoUpdate=!0,this._blur(m,i)),this._applyPMREM(m),m}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=l_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=o_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(r_,JE(t))}_fromTexture(t,i){t.mapping===po||t.mapping===Al?this._setSize(t.image.length===0?r_:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const s=i||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(s),s}_allocateTarget(){const t=this._cubeSize,i=s_(t,!1,!1),s=Math.log2(t)-bw;for(let l=0;l<=s;l++)i.texture.mipmaps.push({width:t>>l,height:t>>l});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){const i=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==i||t&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=s_(i,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,i,s){const l=this._boxMesh,f=this._cubeCamera;l.material=s,f.renderTarget=t,f.activeMipmapLevel=i;const d=t.width>>i;t.viewport.set(0,0,d,d),f.update(this._renderer,l),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let i;t.mapping===po||t.mapping===Al?(this._cubemapMaterial===null&&(this._cubemapMaterial=l_()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=o_()),i=this._equirectMaterial),i.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ww(),this._integrationMaterial=Cw());const i=this._cubeSize,s=t.texture.mipmaps.length-1,l=this._ggxMaterial.uniforms;l.envMap.value=this._sourceTarget.texture;const f=this._integrationMaterial.uniforms;f.envMap.value=this._sourceTarget.texture,f.sourceLod.value=Math.log2(i/_y);for(let d=0;d<=s;d++){const p=ju.lodToRoughness(d,s);if(d>s-Ew)f.roughness.value=p,this._renderCube(t,d,this._integrationMaterial);else{const v=p>0?Math.log2(i)+.5*Math.log2(6/(xy*Math.pow(p,4)))+.5:0;l.roughness.value=p,l.lodBias.value=v,this._renderCube(t,d,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=Rw());const s=this._blurMaterial,l=s.uniforms,f=this._sourceTarget;l.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,l.envMap.value=f.texture,this._renderCube(t,0,s),l.envMap.value=t.texture,this._renderCube(f,0,s)}}function s_(o,t,i){return new im(o,{minFilter:Er,generateMipmaps:t,type:da,colorSpace:zu,depthBuffer:i})}function Ul(o,t,i){return new za({name:o,uniforms:t,vertexShader:St.cube_vert,fragmentShader:i,side:ri,blending:fo,depthTest:!1,depthWrite:!1})}function ww(){return Ul("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xy}u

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
	`)}function Cw(){return Ul("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_y}},`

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
	`)}function Rw(){return Ul("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Mw}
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
	`)}function o_(){return Ul("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function l_(){return Ul("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Nw(o){let t=new WeakMap,i=new WeakMap,s=null;function l(y,b=!1){return y==null?null:b?d(y):f(y)}function f(y){if(y&&y.isTexture){const b=y.mapping;if(b===Th||b===Ah)if(t.has(y)){const T=t.get(y).texture;return p(T,y.mapping)}else{const T=y.image;if(T&&T.height>0){const D=new im(T.height);return D.fromEquirectangularTexture(o,y),t.set(y,D),y.addEventListener("dispose",m),p(D.texture,y.mapping)}else return null}}return y}function d(y){if(y&&y.isTexture&&y.isPMREMTexture!==!0){const b=y.mapping,T=b===Th||b===Ah,D=b===po||b===Al;if(T||D){let S=i.get(y);const M=S!==void 0?S.texture.pmremVersion:0;if(y.isRenderTargetTexture&&y.pmremVersion!==M)return s===null&&(s=new ju(o)),S=T?s.fromEquirectangular(y,S):s.fromCubemap(y,S),S.texture.pmremVersion=y.pmremVersion,i.set(y,S),S.texture;if(S!==void 0)return S.texture;{const L=y.image;return T&&L&&L.height>0||D&&L&&v(L)?(s===null&&(s=new ju(o)),S=T?s.fromEquirectangular(y):s.fromCubemap(y),S.texture.pmremVersion=y.pmremVersion,i.set(y,S),y.addEventListener("dispose",_),S.texture):null}}}return y}function p(y,b){return b===Th?y.mapping=po:b===Ah&&(y.mapping=Al),y}function v(y){let b=0;const T=6;for(let D=0;D<T;D++)y[D]!==void 0&&b++;return b===T}function m(y){const b=y.target;b.removeEventListener("dispose",m);const T=t.get(b);T!==void 0&&(t.delete(b),T.dispose())}function _(y){const b=y.target;b.removeEventListener("dispose",_);const T=i.get(b);T!==void 0&&(i.delete(b),T.dispose())}function g(){t=new WeakMap,i=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:l,dispose:g}}function Dw(o){const t={};function i(s){if(t[s]!==void 0)return t[s];const l=o.getExtension(s);return t[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Lu("WebGLRenderer: "+s+" extension not supported."),l}}}function Lw(o,t,i,s){const l={},f=new WeakMap,d=new FinalizationRegistry(T=>delete l[T]);function p(T){v(T.target)}function v(T){T.index!==null&&t.remove(T.index);for(const S in T.attributes)t.remove(T.attributes[S]);T.removeEventListener("dispose",p),delete l[T.id],d.unregister(T);const D=f.get(T);D&&(t.remove(D),f.delete(T)),s.releaseStatesOfGeometry(T),T.isInstancedBufferGeometry===!0&&delete T._maxInstanceCount,i.memory.geometries--}function m(T,D){return l[D.id]!==void 0||(D.addEventListener("dispose",p),l[D.id]=new WeakRef(D),d.register(D,D.id,D),i.memory.geometries++),D}function _(T){const D=T.attributes;for(const S in D)t.update(D[S],o.ARRAY_BUFFER)}function g(T){const D=T.index,S=T.attributes.position;let M=0;if(S===void 0)return;const L=D!==null?D.array.length:S.array.length/3-1,z=S.count>=65535?ly:oy,O=new z(Math.ceil(L/3)*6,1),F=O.array;if(D!==null){const E=D.array;M=D.version;for(let N=0,te=0;N<L;N+=3){const j=E[N+0],K=E[N+1],G=E[N+2];F[te++]=j,F[te++]=K,F[te++]=K,F[te++]=G,F[te++]=G,F[te++]=j}}else{M=S.version;for(let E=0,N=0;E<L;E+=3){const te=E+0,j=E+1,K=E+2;F[N++]=te,F[N++]=j,F[N++]=j,F[N++]=K,F[N++]=K,F[N++]=te}}O.version=M;const P=f.get(T);P&&t.remove(P),f.set(T,O)}function y(T){const D=f.get(T);if(D){const S=T.index;S!==null&&D.version<S.version&&g(T)}else g(T);return f.get(T)}function b(){for(const T in l){const D=l[T].deref();D!==void 0&&v(D)}}return{get:m,update:_,getWireframeAttribute:y,dispose:b}}function Uw(o,t,i){let s;function l(g){s=g}let f,d;function p(g){f=g.type,d=g.bytesPerElement}function v(g,y){o.drawElements(s,y,f,g*d),i.update(y,s,1)}function m(g,y,b){b!==0&&(o.drawElementsInstanced(s,y,f,g*d,b),i.update(y,s,b))}function _(g,y,b){if(b===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,y,0,f,g,0,b);let D=0;for(let S=0;S<b;S++)D+=y[S];i.update(D,s,1)}this.setMode=l,this.setIndex=p,this.render=v,this.renderInstances=m,this.renderMultiDraw=_}function Ow(o){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,d,p){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=p*(f/3);break;case o.LINES:i.lines+=p*(f/2);break;case o.LINE_STRIP:i.lines+=p*(f-1);break;case o.LINE_LOOP:i.lines+=p*f;break;case o.POINTS:i.points+=p*f;break;default:qt("WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:s}}function Pw(o,t,i){const s=new WeakMap,l=new vn;function f(d,p,v){const m=d.morphTargetInfluences,_=p.morphAttributes.position||p.morphAttributes.normal||p.morphAttributes.color,g=_!==void 0?_.length:0;let y=s.get(p);if(y===void 0||y.count!==g){let j=function(){N.dispose(),s.delete(p),p.removeEventListener("dispose",j)};var b=j;y!==void 0&&y.texture.dispose();const T=p.morphAttributes.position!==void 0,D=p.morphAttributes.normal!==void 0,S=p.morphAttributes.color!==void 0,M=p.morphAttributes.position||[],L=p.morphAttributes.normal||[],z=p.morphAttributes.color||[];let O=0;T===!0&&(O=1),D===!0&&(O=2),S===!0&&(O=3);let F=p.attributes.position.count*O,P=1;F>t.maxTextureSize&&(P=Math.ceil(F/t.maxTextureSize),F=t.maxTextureSize);const E=new Float32Array(F*P*4*g),N=new ay(E,F,P,g);N.type=la,N.needsUpdate=!0;const te=O*4;for(let K=0;K<g;K++){const G=M[K],V=L[K],U=z[K],Z=F*P*4*K;for(let W=0;W<G.count;W++){const H=W*te;T===!0&&(l.fromBufferAttribute(G,W),E[Z+H+0]=l.x,E[Z+H+1]=l.y,E[Z+H+2]=l.z,E[Z+H+3]=0),D===!0&&(l.fromBufferAttribute(V,W),E[Z+H+4]=l.x,E[Z+H+5]=l.y,E[Z+H+6]=l.z,E[Z+H+7]=0),S===!0&&(l.fromBufferAttribute(U,W),E[Z+H+8]=l.x,E[Z+H+9]=l.y,E[Z+H+10]=l.z,E[Z+H+11]=U.itemSize===4?l.w:1)}}y={count:g,texture:N,size:new Ht(F,P)},s.set(p,y),p.addEventListener("dispose",j)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)v.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let T=0;for(let S=0;S<m.length;S++)T+=m[S];const D=p.morphTargetsRelative?1:1-T;v.getUniforms().setValue(o,"morphTargetBaseInfluence",D),v.getUniforms().setValue(o,"morphTargetInfluences",m)}v.getUniforms().setValue(o,"morphTargetsTexture",y.texture,i),v.getUniforms().setValue(o,"morphTargetsTextureSize",y.size)}return{update:f}}function Iw(o,t,i,s,l){let f=new WeakMap;function d(m){const _=l.render.frame,g=m.geometry,y=t.get(m,g);if(f.get(y)!==_&&(t.update(y),f.set(y,_)),m.isInstancedMesh&&(m.hasEventListener("dispose",v)===!1&&m.addEventListener("dispose",v),f.get(m)!==_&&(i.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,o.ARRAY_BUFFER),f.set(m,_))),m.isSkinnedMesh){const b=m.skeleton;f.get(b)!==_&&(b.update(),f.set(b,_))}return y}function p(){f=new WeakMap}function v(m){const _=m.target;_.removeEventListener("dispose",v),s.releaseStatesOfObject(_),i.remove(_.instanceMatrix),_.instanceColor!==null&&i.remove(_.instanceColor)}return{update:d,dispose:p}}const Bw={[z_]:"LINEAR_TONE_MAPPING",[k_]:"REINHARD_TONE_MAPPING",[H_]:"CINEON_TONE_MAPPING",[G_]:"ACES_FILMIC_TONE_MAPPING",[j_]:"AGX_TONE_MAPPING",[X_]:"NEUTRAL_TONE_MAPPING",[V_]:"CUSTOM_TONE_MAPPING"};function Fw(o,t,i,s,l,f){const d=new ua(t,i,{type:o,depthBuffer:l,stencilBuffer:f,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let p=null,v=null,m=null;const _=new ka;_.setAttribute("position",new Fa([-1,3,0,-1,-1,0,3,-1,0],3)),_.setAttribute("uv",new Fa([0,2,0,0,2,0],2));const g=new DT({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),y=new wr(_,g),b=new my(-1,1,1,-1,0,1);let T=null,D=null,S=!1,M,L=null,z=[],O=!1;this.setSize=function(F,P){d.setSize(F,P),p!==null&&p.setSize(F,P),v!==null&&v.setSize(F,P);for(let E=0;E<z.length;E++){const N=z[E];N.setSize&&N.setSize(F,P)}},this.setEffects=function(F){z=F,O=z.length>0&&z[0].isRenderPass===!0;const P=d.width,E=d.height;z.length>0&&p===null&&(p=new ua(P,E,{type:da,depthBuffer:!1,stencilBuffer:!1}),v=new ua(P,E,{type:da,depthBuffer:!1,stencilBuffer:!1}));const N=l===!0&&z.some(te=>te.needsDepthTexture===!0);N!==(d.depthTexture!==null)&&(N===!0&&m===null&&(m=new go(P,E),f===!0&&(m.format=Tr,m.type=mo)),d.dispose(),d.depthTexture=N?m:null,d.resolveDepthBuffer=N,d.storeMultisampledDepthBuffer=N);for(let te=0;te<z.length;te++){const j=z[te];j.setSize&&j.setSize(P,E),N&&j.needsDepthTexture===!0&&j.setDepthTexture&&j.setDepthTexture(m)}},this.begin=function(F,P){if(S||F.toneMapping===Ia&&z.length===0)return!1;if(L=P,P!==null){const E=P.width,N=P.height;(d.width!==E||d.height!==N)&&this.setSize(E,N)}return O===!1&&F.setRenderTarget(d),M=F.toneMapping,F.toneMapping=Ia,!0},this.hasRenderPass=function(){return O},this.end=function(F,P){F.toneMapping=M,S=!0;let E=d,N=p;for(let te=0;te<z.length;te++){const j=z[te];j.enabled!==!1&&(j.render(F,N,E,P),j.needsSwap!==!1&&(E=N,N=N===p?v:p))}if(T!==F.outputColorSpace||D!==F.toneMapping){T=F.outputColorSpace,D=F.toneMapping,g.defines={},Pt.getTransfer(T)===$t&&(g.defines.SRGB_TRANSFER="");const te=Bw[D];te&&(g.defines[te]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=E.texture,F.setRenderTarget(L),F.render(y,b),L=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){d.dispose(),p!==null&&p.dispose(),v!==null&&v.dispose(),_.dispose(),g.dispose()}}const yy=new Qn,Sy=new go(1,1),by=new fy(1),My=new ay,Ey=new sT,Ty=new uy,c_=[],u_=[],f_=new Float32Array(16),d_=new Float32Array(9),h_=new Float32Array(4);function _o(o,t,i){const s=o[0];if(s<=0||s>0)return o;const l=t*i;let f=c_[l];if(f===void 0&&(f=new Float32Array(l),c_[l]=f),t!==0){s.toArray(f,0);for(let d=1,p=0;d!==t;++d)p+=i,o[d].toArray(f,p)}return f}function Cn(o,t){if(o.length!==t.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==t[i])return!1;return!0}function Rn(o,t){for(let i=0,s=t.length;i<s;i++)o[i]=t[i]}function Wu(o,t){let i=u_[t];i===void 0&&(i=new Int32Array(t),u_[t]=i);for(let s=0;s!==t;++s)i[s]=o.allocateTextureUnit();return i}function zw(o,t){const i=this.cache;i[0]!==t&&(o.uniform1f(this.addr,t),i[0]=t)}function kw(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Cn(i,t))return;o.uniform2fv(this.addr,t),Rn(i,t)}}function Hw(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Cn(i,t))return;o.uniform3fv(this.addr,t),Rn(i,t)}}function Gw(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Cn(i,t))return;o.uniform4fv(this.addr,t),Rn(i,t)}}function Vw(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(Cn(i,t))return;o.uniformMatrix2fv(this.addr,!1,t),Rn(i,t)}else{if(Cn(i,s))return;h_.set(s),o.uniformMatrix2fv(this.addr,!1,h_),Rn(i,s)}}function jw(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(Cn(i,t))return;o.uniformMatrix3fv(this.addr,!1,t),Rn(i,t)}else{if(Cn(i,s))return;d_.set(s),o.uniformMatrix3fv(this.addr,!1,d_),Rn(i,s)}}function Xw(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(Cn(i,t))return;o.uniformMatrix4fv(this.addr,!1,t),Rn(i,t)}else{if(Cn(i,s))return;f_.set(s),o.uniformMatrix4fv(this.addr,!1,f_),Rn(i,s)}}function qw(o,t){const i=this.cache;i[0]!==t&&(o.uniform1i(this.addr,t),i[0]=t)}function Ww(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Cn(i,t))return;o.uniform2iv(this.addr,t),Rn(i,t)}}function Yw(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Cn(i,t))return;o.uniform3iv(this.addr,t),Rn(i,t)}}function Kw(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Cn(i,t))return;o.uniform4iv(this.addr,t),Rn(i,t)}}function Zw(o,t){const i=this.cache;i[0]!==t&&(o.uniform1ui(this.addr,t),i[0]=t)}function Qw(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Cn(i,t))return;o.uniform2uiv(this.addr,t),Rn(i,t)}}function Jw(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Cn(i,t))return;o.uniform3uiv(this.addr,t),Rn(i,t)}}function $w(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Cn(i,t))return;o.uniform4uiv(this.addr,t),Rn(i,t)}}function Yu(o){return o.version===0&&(o.compareFunction=ny,o.needsUpdate=!0),o}function e3(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let f;this.type===o.SAMPLER_2D_SHADOW?f=Yu(Sy):f=yy,i.setTexture2D(t||f,l)}function t3(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(t||Ey,l)}function n3(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let f;this.type===o.SAMPLER_CUBE_SHADOW?f=Yu(by):f=Ty,i.setTextureCube(t||f,l)}function i3(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(t||My,l)}function a3(o){switch(o){case 5126:return zw;case 35664:return kw;case 35665:return Hw;case 35666:return Gw;case 35674:return Vw;case 35675:return jw;case 35676:return Xw;case 5124:case 35670:return qw;case 35667:case 35671:return Ww;case 35668:case 35672:return Yw;case 35669:case 35673:return Kw;case 5125:return Zw;case 36294:return Qw;case 36295:return Jw;case 36296:return $w;case 35678:case 36198:case 36298:case 36306:case 35682:return e3;case 35679:case 36299:case 36307:return t3;case 35680:case 36300:case 36308:case 36293:return n3;case 36289:case 36303:case 36311:case 36292:return i3}}function r3(o,t){o.uniform1fv(this.addr,t)}function s3(o,t){const i=_o(t,this.size,2);o.uniform2fv(this.addr,i)}function o3(o,t){const i=_o(t,this.size,3);o.uniform3fv(this.addr,i)}function l3(o,t){const i=_o(t,this.size,4);o.uniform4fv(this.addr,i)}function c3(o,t){const i=_o(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function u3(o,t){const i=_o(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function f3(o,t){const i=_o(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function d3(o,t){o.uniform1iv(this.addr,t)}function h3(o,t){o.uniform2iv(this.addr,t)}function p3(o,t){o.uniform3iv(this.addr,t)}function m3(o,t){o.uniform4iv(this.addr,t)}function g3(o,t){o.uniform1uiv(this.addr,t)}function v3(o,t){o.uniform2uiv(this.addr,t)}function x3(o,t){o.uniform3uiv(this.addr,t)}function _3(o,t){o.uniform4uiv(this.addr,t)}function y3(o,t,i){const s=this.cache,l=t.length,f=Wu(i,l);Cn(s,f)||(o.uniform1iv(this.addr,f),Rn(s,f));let d;this.type===o.SAMPLER_2D_SHADOW?d=Yu(Sy):d=yy;for(let p=0;p!==l;++p)i.setTexture2D(t[p]||d,f[p])}function S3(o,t,i){const s=this.cache,l=t.length,f=Wu(i,l);Cn(s,f)||(o.uniform1iv(this.addr,f),Rn(s,f));for(let d=0;d!==l;++d)i.setTexture3D(t[d]||Ey,f[d])}function b3(o,t,i){const s=this.cache,l=t.length,f=Wu(i,l);Cn(s,f)||(o.uniform1iv(this.addr,f),Rn(s,f));let d;this.type===o.SAMPLER_CUBE_SHADOW?d=Yu(by):d=Ty;for(let p=0;p!==l;++p)i.setTextureCube(t[p]||d,f[p])}function M3(o,t,i){const s=this.cache,l=t.length,f=Wu(i,l);Cn(s,f)||(o.uniform1iv(this.addr,f),Rn(s,f));for(let d=0;d!==l;++d)i.setTexture2DArray(t[d]||My,f[d])}function E3(o){switch(o){case 5126:return r3;case 35664:return s3;case 35665:return o3;case 35666:return l3;case 35674:return c3;case 35675:return u3;case 35676:return f3;case 5124:case 35670:return d3;case 35667:case 35671:return h3;case 35668:case 35672:return p3;case 35669:case 35673:return m3;case 5125:return g3;case 36294:return v3;case 36295:return x3;case 36296:return _3;case 35678:case 36198:case 36298:case 36306:case 35682:return y3;case 35679:case 36299:case 36307:return S3;case 35680:case 36300:case 36308:case 36293:return b3;case 36289:case 36303:case 36311:case 36292:return M3}}class T3{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.setValue=a3(i.type)}}class A3{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=E3(i.type)}}class w3{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,s){const l=this.seq;for(let f=0,d=l.length;f!==d;++f){const p=l[f];p.setValue(t,i[p.id],s)}}}const Qh=/(\w+)(\])?(\[|\.)?/g;function p_(o,t){o.seq.push(t),o.map[t.id]=t}function C3(o,t,i){const s=o.name,l=s.length;for(Qh.lastIndex=0;;){const f=Qh.exec(s),d=Qh.lastIndex;let p=f[1];const v=f[2]==="]",m=f[3];if(v&&(p=p|0),m===void 0||m==="["&&d+2===l){p_(i,m===void 0?new T3(p,o,t):new A3(p,o,t));break}else{let g=i.map[p];g===void 0&&(g=new w3(p),p_(i,g)),i=g}}}class Uu{constructor(t,i){this.seq=[],this.map={};const s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let d=0;d<s;++d){const p=t.getActiveUniform(i,d),v=t.getUniformLocation(i,p.name);C3(p,v,this)}const l=[],f=[];for(const d of this.seq)d.type===t.SAMPLER_2D_SHADOW||d.type===t.SAMPLER_CUBE_SHADOW||d.type===t.SAMPLER_2D_ARRAY_SHADOW?l.push(d):f.push(d);l.length>0&&(this.seq=l.concat(f))}setValue(t,i,s,l){const f=this.map[i];f!==void 0&&f.setValue(t,s,l)}setOptional(t,i,s){const l=i[s];l!==void 0&&this.setValue(t,s,l)}static upload(t,i,s,l){for(let f=0,d=i.length;f!==d;++f){const p=i[f],v=s[p.id];v.needsUpdate!==!1&&p.setValue(t,v.value,l)}}static seqWithValue(t,i){const s=[];for(let l=0,f=t.length;l!==f;++l){const d=t[l];d.id in i&&s.push(d)}return s}}function m_(o,t,i){const s=o.createShader(t);return o.shaderSource(s,i),o.compileShader(s),s}const R3=37297;let N3=0;function D3(o,t){const i=o.split(`
`),s=[],l=Math.max(t-6,0),f=Math.min(t+6,i.length);for(let d=l;d<f;d++){const p=d+1;s.push(`${p===t?">":" "} ${p}: ${i[d]}`)}return s.join(`
`)}const g_=new ht;function L3(o){Pt._getMatrix(g_,Pt.workingColorSpace,o);const t=`mat3( ${g_.elements.map(i=>i.toFixed(4))} )`;switch(Pt.getTransfer(o)){case ku:return[t,"LinearTransferOETF"];case $t:return[t,"sRGBTransferOETF"];default:return dt("WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function v_(o,t,i){const s=o.getShaderParameter(t,o.COMPILE_STATUS),f=(o.getShaderInfoLog(t)||"").trim();if(s&&f==="")return"";const d=/ERROR: 0:(\d+)/.exec(f);if(d){const p=parseInt(d[1]);return i.toUpperCase()+`

`+f+`

`+D3(o.getShaderSource(t),p)}else return f}function U3(o,t){const i=L3(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const O3={[z_]:"Linear",[k_]:"Reinhard",[H_]:"Cineon",[G_]:"ACESFilmic",[j_]:"AgX",[X_]:"Neutral",[V_]:"Custom"};function P3(o,t){const i=O3[t];return i===void 0?(dt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Au=new he;function I3(){Pt.getLuminanceCoefficients(Au);const o=Au.x.toFixed(4),t=Au.y.toFixed(4),i=Au.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B3(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sl).join(`
`)}function F3(o){const t=[];for(const i in o){const s=o[i];s!==!1&&t.push("#define "+i+" "+s)}return t.join(`
`)}function z3(o,t){const i={},s=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const f=o.getActiveAttrib(t,l),d=f.name;let p=1;f.type===o.FLOAT_MAT2&&(p=2),f.type===o.FLOAT_MAT3&&(p=3),f.type===o.FLOAT_MAT4&&(p=4),i[d]={type:f.type,location:o.getAttribLocation(t,d),locationSize:p}}return i}function Sl(o){return o!==""}function x_(o,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function __(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const k3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vp(o){return o.replace(k3,H3)}function H3(o,t){const i=St[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Vp(i)}const G3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function y_(o){return o.replace(G3,V3)}function V3(o,t,i,s){let l="";for(let f=parseInt(t);f<parseInt(i);f++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return l}function S_(o){let t=`precision ${o.precision} float;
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
#define LOW_PRECISION`),t}const j3={[wu]:"SHADOWMAP_TYPE_PCF",[yl]:"SHADOWMAP_TYPE_VSM"};function X3(o){return j3[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const q3={[Al]:"ENVMAP_MODE_REFRACTION"};function W3(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":q3[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Y3={[F_]:"ENVMAP_BLENDING_MULTIPLY",[PE]:"ENVMAP_BLENDING_MIX",[IE]:"ENVMAP_BLENDING_ADD"};function K3(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":Y3[o.combine]||"ENVMAP_BLENDING_NONE"}function Z3(o,t,i,s){const l=o.getContext(),f=i.defines;let d=i.vertexShader,p=i.fragmentShader;const v=X3(i),m=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",_=W3(i),g=K3(i),y=B3(i),b=F3(f),T=l.createProgram();let D,S,M=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(D=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(Sl).join(`
`),D.length>0&&(D+=`
`),S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(Sl).join(`
`),S.length>0&&(S+=`
`)):(D=[S_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+v:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sl).join(`
`),S=[S_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+_:"",i.envMap?"#define "+g:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+v:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Ia?"#define TONE_MAPPING":"",i.toneMapping!==Ia?St.tonemapping_pars_fragment:"",i.toneMapping!==Ia?P3("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,U3("linearToOutputTexel",i.outputColorSpace),I3(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Sl).join(`
`)),d=Vp(d),d=x_(d,i),d=__(d,i),p=Vp(p),p=x_(p,i),p=__(p,i),d=y_(d),p=y_(p),i.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,D=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+D,S=["#define varying in",i.glslVersion===Px?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Px?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const L=M+D+d,z=M+S+p,O=m_(l,l.VERTEX_SHADER,L),F=m_(l,l.FRAGMENT_SHADER,z);l.attachShader(T,O),l.attachShader(T,F),i.index0AttributeName!==void 0?l.bindAttribLocation(T,0,i.index0AttributeName):i.hasPositionAttribute===!0&&l.bindAttribLocation(T,0,"position"),l.linkProgram(T);function P(j){if(o.debug.checkShaderErrors){const K=l.getProgramInfoLog(T)||"",G=l.getShaderInfoLog(O)||"",V=l.getShaderInfoLog(F)||"",U=K.trim(),Z=G.trim(),W=V.trim();let H=!0,ue=!0;if(l.getProgramParameter(T,l.LINK_STATUS)===!1)if(H=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,T,O,F);else{const ne=v_(l,O,"vertex"),oe=v_(l,F,"fragment");qt("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(T,l.VALIDATE_STATUS)+`

Material Name: `+j.name+`
Material Type: `+j.type+`

Program Info Log: `+U+`
`+ne+`
`+oe)}else U!==""?dt("WebGLProgram: Program Info Log:",U):(Z===""||W==="")&&(ue=!1);ue&&(j.diagnostics={runnable:H,programLog:U,vertexShader:{log:Z,prefix:D},fragmentShader:{log:W,prefix:S}})}l.deleteShader(O),l.deleteShader(F),E=new Uu(l,T),N=z3(l,T)}let E;this.getUniforms=function(){return E===void 0&&P(this),E};let N;this.getAttributes=function(){return N===void 0&&P(this),N};let te=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return te===!1&&(te=l.getProgramParameter(T,R3)),te},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(T),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=N3++,this.cacheKey=t,this.usedTimes=1,this.program=T,this.vertexShader=O,this.fragmentShader=F,this}let Q3=0;class J3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,i,s){const l=this._getShaderCacheForMaterial(t);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(s)===!1&&(l.add(s),s.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let s=i.get(t);return s===void 0&&(s=new Set,i.set(t,s)),s}_getShaderStage(t){const i=this.shaderCache;let s=i.get(t);return s===void 0&&(s=new $3(t),i.set(t,s)),s}}class $3{constructor(t){this.id=Q3++,this.code=t,this.usedTimes=0}}function eC(o){return o===ns||o===Bu||o===Fu}function tC(o,t,i,s,l,f){const d=new ry,p=new J3,v=new Set,m=[],_=new Map,g=s.logarithmicDepthBuffer,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(E){return v.add(E),E===0?"uv":`uv${E}`}function T(E,N,te,j,K,G){const V=j.fog,U=K.geometry,Z=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?j.environment:null,W=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,H=t.get(E.envMap||Z,W),ue=y[E.type];let ne=s.precision;E.precision!==null&&(ne=s.getMaxPrecision(E.precision),ne!==E.precision&&dt("WebGLProgram.getParameters:",E.precision,"not supported, using",ne,"instead."));const oe=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ge=oe!==void 0?oe.length:0;let Ge=0;U.morphAttributes.position!==void 0&&(Ge=1),U.morphAttributes.normal!==void 0&&(Ge=2),U.morphAttributes.color!==void 0&&(Ge=3);let qe,R,J,se;if(ue){const Ve=oa[ue];qe=Ve.vertexShader,R=Ve.fragmentShader}else{qe=E.vertexShader,R=E.fragmentShader;const Ve=p.getVertexShaderStage(E),Vt=p.getFragmentShaderStage(E);p.update(E,Ve,Vt),J=Ve.id,se=Vt.id}const ve=o.getRenderTarget(),be=o.state.buffers.depth.getReversed(),we=K.isInstancedMesh===!0,nt=K.isBatchedMesh===!0,Ee=!!E.map,ze=!!E.matcap,vt=!!H,ut=vt&&H.isPMREMTexture===!0,an=!!E.aoMap,kt=!!E.lightMap,Bt=!!E.bumpMap&&E.wireframe===!1,rt=!!E.normalMap,At=!!E.displacementMap,Gt=!!E.emissiveMap,ln=!!E.metalnessMap,Dt=!!E.roughnessMap,yt=E.anisotropy>0,Y=E.clearcoat>0,en=E.diffuseRoughness>0,Tt=E.dispersion>0,wt=E.retroreflectivity>0,Re=E.iridescence>0,Ct=E.sheen>0,et=E.transmission>0,st=yt&&!!E.anisotropyMap,I=Y&&!!E.clearcoatMap,A=Y&&!!E.clearcoatNormalMap,ae=Y&&!!E.clearcoatRoughnessMap,Ae=en&&!!E.diffuseRoughnessMap,Me=Re&&!!E.iridescenceMap,Le=Re&&!!E.iridescenceThicknessMap,Ie=Ct&&!!E.sheenColorMap,pe=Ct&&!!E.sheenRoughnessMap,_e=!!E.specularMap,Ue=!!E.specularColorMap,k=!!E.specularIntensityMap,xe=et&&!!E.transmissionMap,me=et&&!!E.thicknessMap,Oe=!!E.gradientMap,Ce=!!E.alphaMap,Pe=E.alphaTest>0,$e=!!E.alphaHash,at=!!E.extensions;let Te=Ia;E.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(Te=o.toneMapping);const Ye=ut?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,pt={shaderID:ue,shaderType:E.type,shaderName:E.name,vertexShader:qe,fragmentShader:R,defines:E.defines,customVertexShaderID:J,customFragmentShaderID:se,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:ne,batching:nt,batchingColor:nt&&K._colorsTexture!==null,instancing:we,instancingColor:we&&K.instanceColor!==null,instancingMorph:we&&K.morphTexture!==null,outputColorSpace:ve===null?o.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:Pt.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:Ee,matcap:ze,envMap:vt,envMapMode:vt&&H.mapping,envMapPMREM:ut,envMapMaxLod:ut?Ye.length-1:null,envMapSize:ut?Ye[0].width:null,aoMap:an,lightMap:kt,bumpMap:Bt,normalMap:rt,displacementMap:At,emissiveMap:Gt,normalMapObjectSpace:rt&&E.normalMapType===zE,normalMapTangentSpace:rt&&E.normalMapType===Ox,packedNormalMap:rt&&E.normalMapType===Ox&&eC(E.normalMap.format),metalnessMap:ln,roughnessMap:Dt,anisotropy:yt,anisotropyMap:st,clearcoat:Y,clearcoatMap:I,clearcoatNormalMap:A,clearcoatRoughnessMap:ae,diffuseRoughness:en,diffuseRoughnessMap:Ae,dispersion:Tt,retroreflection:wt,iridescence:Re,iridescenceMap:Me,iridescenceThicknessMap:Le,sheen:Ct,sheenColorMap:Ie,sheenRoughnessMap:pe,specularMap:_e,specularColorMap:Ue,specularIntensityMap:k,transmission:et,transmissionMap:xe,thicknessMap:me,gradientMap:Oe,opaque:E.transparent===!1&&E.blending===bl&&E.alphaToCoverage===!1,alphaMap:Ce,alphaTest:Pe,alphaHash:$e,combine:E.combine,mapUv:Ee&&b(E.map.channel),aoMapUv:an&&b(E.aoMap.channel),lightMapUv:kt&&b(E.lightMap.channel),bumpMapUv:Bt&&b(E.bumpMap.channel),normalMapUv:rt&&b(E.normalMap.channel),displacementMapUv:At&&b(E.displacementMap.channel),emissiveMapUv:Gt&&b(E.emissiveMap.channel),metalnessMapUv:ln&&b(E.metalnessMap.channel),roughnessMapUv:Dt&&b(E.roughnessMap.channel),anisotropyMapUv:st&&b(E.anisotropyMap.channel),clearcoatMapUv:I&&b(E.clearcoatMap.channel),clearcoatNormalMapUv:A&&b(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&b(E.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ae&&b(E.diffuseRoughnessMap.channel),iridescenceMapUv:Me&&b(E.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&b(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&b(E.sheenColorMap.channel),sheenRoughnessMapUv:pe&&b(E.sheenRoughnessMap.channel),specularMapUv:_e&&b(E.specularMap.channel),specularColorMapUv:Ue&&b(E.specularColorMap.channel),specularIntensityMapUv:k&&b(E.specularIntensityMap.channel),transmissionMapUv:xe&&b(E.transmissionMap.channel),thicknessMapUv:me&&b(E.thicknessMap.channel),alphaMapUv:Ce&&b(E.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(rt||yt),vertexNormals:!!U.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!U.attributes.uv&&(Ee||Ce),fog:!!V,useFog:E.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||U.attributes.normal===void 0&&rt===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:be,skinning:K.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:Ge,numSunLights:N.sun.length,numDirLights:N.directional.length,numPointLights:N.point.length,numSpotLights:N.spot.length,numSpotLightMaps:N.spotLightMap.length,numRectAreaLights:N.rectArea.length,numHemiLights:N.hemi.length,numSunLightShadows:N.sunShadowMap.length,numDirLightShadows:N.directionalShadowMap.length,numPointLightShadows:N.pointShadowMap.length,numSpotLightShadows:N.spotShadowMap.length,numSpotLightShadowsWithMaps:N.numSpotLightShadowsWithMaps,numLightProbes:N.numLightProbes,numLightProbeGrids:G.filter(Ve=>Ve.texture!==null).length,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:E.dithering,shadowMapEnabled:o.shadowMap.enabled&&te.length>0,shadowMapType:o.shadowMap.type,toneMapping:Te,decodeVideoTexture:Ee&&E.map.isVideoTexture===!0&&Pt.getTransfer(E.map.colorSpace)===$t,decodeVideoTextureEmissive:Gt&&E.emissiveMap.isVideoTexture===!0&&Pt.getTransfer(E.emissiveMap.colorSpace)===$t,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Oa,flipSided:E.side===ri,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:at&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&E.extensions.multiDraw===!0||nt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return pt.vertexUv1s=v.has(1),pt.vertexUv2s=v.has(2),pt.vertexUv3s=v.has(3),v.clear(),pt}function D(E){const N=[];if(E.shaderID?N.push(E.shaderID):(N.push(E.customVertexShaderID),N.push(E.customFragmentShaderID)),E.defines!==void 0)for(const te in E.defines)N.push(te),N.push(E.defines[te]);return E.isRawShaderMaterial===!1&&(S(N,E),M(N,E),N.push(o.outputColorSpace)),N.push(E.customProgramCacheKey),N.join()}function S(E,N){E.push(N.precision),E.push(N.outputColorSpace),E.push(N.envMapMode),E.push(N.envMapPMREM),E.push(N.envMapMaxLod),E.push(N.envMapSize),E.push(N.mapUv),E.push(N.alphaMapUv),E.push(N.lightMapUv),E.push(N.aoMapUv),E.push(N.bumpMapUv),E.push(N.normalMapUv),E.push(N.displacementMapUv),E.push(N.emissiveMapUv),E.push(N.metalnessMapUv),E.push(N.roughnessMapUv),E.push(N.anisotropyMapUv),E.push(N.clearcoatMapUv),E.push(N.clearcoatNormalMapUv),E.push(N.clearcoatRoughnessMapUv),E.push(N.diffuseRoughnessMapUv),E.push(N.iridescenceMapUv),E.push(N.iridescenceThicknessMapUv),E.push(N.sheenColorMapUv),E.push(N.sheenRoughnessMapUv),E.push(N.specularMapUv),E.push(N.specularColorMapUv),E.push(N.specularIntensityMapUv),E.push(N.transmissionMapUv),E.push(N.thicknessMapUv),E.push(N.combine),E.push(N.fogExp2),E.push(N.sizeAttenuation),E.push(N.morphTargetsCount),E.push(N.numSunLights),E.push(N.numDirLights),E.push(N.numPointLights),E.push(N.numSpotLights),E.push(N.numSpotLightMaps),E.push(N.numHemiLights),E.push(N.numRectAreaLights),E.push(N.numSunLightShadows),E.push(N.numDirLightShadows),E.push(N.numPointLightShadows),E.push(N.numSpotLightShadows),E.push(N.numSpotLightShadowsWithMaps),E.push(N.numLightProbes),E.push(N.numLightProbeGrids),E.push(N.shadowMapType),E.push(N.toneMapping),E.push(N.numClippingPlanes),E.push(N.numClipIntersection),E.push(N.depthPacking)}function M(E,N){d.disableAll(),N.instancing&&d.enable(0),N.instancingColor&&d.enable(1),N.instancingMorph&&d.enable(2),N.matcap&&d.enable(3),N.envMap&&d.enable(4),N.normalMapObjectSpace&&d.enable(5),N.normalMapTangentSpace&&d.enable(6),N.clearcoat&&d.enable(7),N.iridescence&&d.enable(8),N.alphaTest&&d.enable(9),N.vertexColors&&d.enable(10),N.vertexAlphas&&d.enable(11),N.vertexUv1s&&d.enable(12),N.vertexUv2s&&d.enable(13),N.vertexUv3s&&d.enable(14),N.vertexTangents&&d.enable(15),N.anisotropy&&d.enable(16),N.alphaHash&&d.enable(17),N.batching&&d.enable(18),N.dispersion&&d.enable(19),N.retroreflection&&d.enable(24),N.diffuseRoughness&&d.enable(25),N.batchingColor&&d.enable(20),N.gradientMap&&d.enable(21),N.packedNormalMap&&d.enable(22),N.vertexNormals&&d.enable(23),E.push(d.mask),d.disableAll(),N.fog&&d.enable(0),N.useFog&&d.enable(1),N.flatShading&&d.enable(2),N.logarithmicDepthBuffer&&d.enable(3),N.reversedDepthBuffer&&d.enable(4),N.skinning&&d.enable(5),N.morphTargets&&d.enable(6),N.morphNormals&&d.enable(7),N.morphColors&&d.enable(8),N.premultipliedAlpha&&d.enable(9),N.shadowMapEnabled&&d.enable(10),N.doubleSided&&d.enable(11),N.flipSided&&d.enable(12),N.useDepthPacking&&d.enable(13),N.dithering&&d.enable(14),N.transmission&&d.enable(15),N.sheen&&d.enable(16),N.opaque&&d.enable(17),N.pointsUvs&&d.enable(18),N.decodeVideoTexture&&d.enable(19),N.decodeVideoTextureEmissive&&d.enable(20),N.alphaToCoverage&&d.enable(21),N.numLightProbeGrids>0&&d.enable(22),N.hasPositionAttribute&&d.enable(23),E.push(d.mask)}function L(E){const N=y[E.type];let te;if(N){const j=oa[N];te=CT.clone(j.uniforms)}else te=E.uniforms;return te}function z(E,N){let te=_.get(N);return te!==void 0?++te.usedTimes:(te=new Z3(o,N,E,l),m.push(te),_.set(N,te)),te}function O(E){if(--E.usedTimes===0){const N=m.indexOf(E);m[N]=m[m.length-1],m.pop(),_.delete(E.cacheKey),E.destroy()}}function F(E){p.remove(E)}function P(){p.dispose()}return{getParameters:T,getProgramCacheKey:D,getUniforms:L,acquireProgram:z,releaseProgram:O,releaseShaderCache:F,programs:m,dispose:P}}function nC(){let o=new WeakMap;function t(d){return o.has(d)}function i(d){let p=o.get(d);return p===void 0&&(p={},o.set(d,p)),p}function s(d){o.delete(d)}function l(d,p,v){o.get(d)[p]=v}function f(){o=new WeakMap}return{has:t,get:i,remove:s,update:l,dispose:f}}function iC(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.materialVariant!==t.materialVariant?o.materialVariant-t.materialVariant:o.z!==t.z?o.z-t.z:o.id-t.id}function b_(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function M_(){const o=[];let t=0;const i=[],s=[],l=[];function f(){t=0,i.length=0,s.length=0,l.length=0}function d(y){let b=0;return y.isInstancedMesh&&(b+=2),y.isSkinnedMesh&&(b+=1),b}function p(y,b,T,D,S,M){let L=o[t];return L===void 0?(L={id:y.id,object:y,geometry:b,material:T,materialVariant:d(y),groupOrder:D,renderOrder:y.renderOrder,z:S,group:M},o[t]=L):(L.id=y.id,L.object=y,L.geometry=b,L.material=T,L.materialVariant=d(y),L.groupOrder=D,L.renderOrder=y.renderOrder,L.z=S,L.group=M),t++,L}function v(y,b,T,D,S,M,L){L.reversedDepth===!0&&(S=-S);const z=p(y,b,T,D,S,M);T.transmission>0?s.push(z):T.transparent===!0?l.push(z):i.push(z)}function m(y,b,T,D,S,M){const L=p(y,b,T,D,S,M);T.transmission>0?s.unshift(L):T.transparent===!0?l.unshift(L):i.unshift(L)}function _(y,b){i.length>1&&i.sort(y||iC),s.length>1&&s.sort(b||b_),l.length>1&&l.sort(b||b_)}function g(){for(let y=t,b=o.length;y<b;y++){const T=o[y];if(T.id===null)break;T.id=null,T.object=null,T.geometry=null,T.material=null,T.group=null}}return{opaque:i,transmissive:s,transparent:l,init:f,push:v,unshift:m,finish:g,sort:_}}function aC(){let o=new WeakMap;function t(s,l){const f=o.get(s);let d;return f===void 0?(d=new M_,o.set(s,[d])):l>=f.length?(d=new M_,f.push(d)):d=f[l],d}function i(){o=new WeakMap}return{get:t,dispose:i}}function rC(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new he,color:new Wt};break;case"SpotLight":i={position:new he,direction:new he,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new he,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":i={direction:new he,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":i={color:new Wt,position:new he,halfWidth:new he,halfHeight:new he};break}return o[t.id]=i,i}}}function sC(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=i,i}}}let oC=0;function lC(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function cC(o){const t=new rC,i=sC(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new he);const l=new he,f=new xn,d=new xn;function p(m){let _=0,g=0,y=0;for(let G=0;G<9;G++)s.probe[G].set(0,0,0);let b=0,T=0,D=0,S=0,M=0,L=0,z=0,O=0,F=0,P=0,E=0,N=0,te=0,j=0;m.sort(lC);for(let G=0,V=m.length;G<V;G++){const U=m[G],Z=U.color,W=U.intensity,H=U.distance;let ue=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===ns?ue=U.shadow.map.texture:ue=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)_+=Z.r*W,g+=Z.g*W,y+=Z.b*W;else if(U.isLightProbe){for(let ne=0;ne<9;ne++)s.probe[ne].addScaledVector(U.sh.coefficients[ne],W);j++}else if(U.isSunLight){const ne=t.get(U);if(ne.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const oe=U.shadow,ge=i.get(U);ge.shadowIntensity=oe.intensity,ge.shadowBias=oe.bias,ge.shadowNormalBias=oe.normalBias,ge.shadowRadius=oe.radius,ge.shadowMapSize.copy(oe.mapSize).multiply(oe.getFrameExtents()),s.sunShadow[T]=ge,s.sunShadowMap[T]=ue;const Ge=oe.getViewportCount();for(let qe=0;qe<Ge;qe++)s.sunShadowMatrix[D+qe]=oe.getMatrix(qe),s.sunShadowCascade[D+qe]=oe._cascadeData[qe];D+=Ge,T++}s.sun[b]=ne,b++}else if(U.isDirectionalLight){const ne=t.get(U);if(ne.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const oe=U.shadow,ge=i.get(U);ge.shadowIntensity=oe.intensity,ge.shadowBias=oe.bias,ge.shadowNormalBias=oe.normalBias,ge.shadowRadius=oe.radius,ge.shadowMapSize=oe.mapSize,s.directionalShadow[S]=ge,s.directionalShadowMap[S]=ue,s.directionalShadowMatrix[S]=U.shadow.matrix,F++}s.directional[S]=ne,S++}else if(U.isSpotLight){const ne=t.get(U);ne.position.setFromMatrixPosition(U.matrixWorld),ne.color.copy(Z).multiplyScalar(W),ne.distance=H,ne.coneCos=Math.cos(U.angle),ne.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),ne.decay=U.decay,s.spot[L]=ne;const oe=U.shadow;if(U.map&&(s.spotLightMap[N]=U.map,N++,oe.updateMatrices(U),U.castShadow&&te++),s.spotLightMatrix[L]=oe.matrix,U.castShadow){const ge=i.get(U);ge.shadowIntensity=oe.intensity,ge.shadowBias=oe.bias,ge.shadowNormalBias=oe.normalBias,ge.shadowRadius=oe.radius,ge.shadowMapSize=oe.mapSize,s.spotShadow[L]=ge,s.spotShadowMap[L]=ue,E++}L++}else if(U.isRectAreaLight){const ne=t.get(U);ne.color.copy(Z).multiplyScalar(W),ne.halfWidth.set(U.width*.5,0,0),ne.halfHeight.set(0,U.height*.5,0),s.rectArea[z]=ne,z++}else if(U.isPointLight){const ne=t.get(U);if(ne.color.copy(U.color).multiplyScalar(U.intensity),ne.distance=U.distance,ne.decay=U.decay,U.castShadow){const oe=U.shadow,ge=i.get(U);ge.shadowIntensity=oe.intensity,ge.shadowBias=oe.bias,ge.shadowNormalBias=oe.normalBias,ge.shadowRadius=oe.radius,ge.shadowMapSize=oe.mapSize,ge.shadowCameraNear=oe.camera.near,ge.shadowCameraFar=oe.camera.far,s.pointShadow[M]=ge,s.pointShadowMap[M]=ue,s.pointShadowMatrix[M]=U.shadow.matrix,P++}s.point[M]=ne,M++}else if(U.isHemisphereLight){const ne=t.get(U);ne.skyColor.copy(U.color).multiplyScalar(W),ne.groundColor.copy(U.groundColor).multiplyScalar(W),s.hemi[O]=ne,O++}}z>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=je.LTC_FLOAT_1,s.rectAreaLTC2=je.LTC_FLOAT_2):(s.rectAreaLTC1=je.LTC_HALF_1,s.rectAreaLTC2=je.LTC_HALF_2)),s.ambient[0]=_,s.ambient[1]=g,s.ambient[2]=y;const K=s.hash;(K.sunLength!==b||K.directionalLength!==S||K.pointLength!==M||K.spotLength!==L||K.rectAreaLength!==z||K.hemiLength!==O||K.numSunShadows!==T||K.numDirectionalShadows!==F||K.numPointShadows!==P||K.numSpotShadows!==E||K.numSpotMaps!==N||K.numLightProbes!==j)&&(s.sun.length=b,s.directional.length=S,s.spot.length=L,s.rectArea.length=z,s.point.length=M,s.hemi.length=O,s.sunShadow.length=T,s.sunShadowMap.length=T,s.sunShadowMatrix.length=D,s.sunShadowCascade.length=D,s.directionalShadow.length=F,s.directionalShadowMap.length=F,s.directionalShadowMatrix.length=F,s.pointShadow.length=P,s.pointShadowMap.length=P,s.pointShadowMatrix.length=P,s.spotShadow.length=E,s.spotShadowMap.length=E,s.spotLightMatrix.length=E+N-te,s.spotLightMap.length=N,s.numSpotLightShadowsWithMaps=te,s.numLightProbes=j,K.sunLength=b,K.directionalLength=S,K.pointLength=M,K.spotLength=L,K.rectAreaLength=z,K.hemiLength=O,K.numSunShadows=T,K.numDirectionalShadows=F,K.numPointShadows=P,K.numSpotShadows=E,K.numSpotMaps=N,K.numLightProbes=j,s.version=oC++)}function v(m,_){let g=0,y=0,b=0,T=0,D=0,S=0;const M=_.matrixWorldInverse;for(let L=0,z=m.length;L<z;L++){const O=m[L];if(O.isSunLight){const F=s.sun[g];F.direction.setFromMatrixPosition(O.matrixWorld),F.direction.transformDirection(M),g++}else if(O.isDirectionalLight){const F=s.directional[y];F.direction.setFromMatrixPosition(O.matrixWorld),l.setFromMatrixPosition(O.target.matrixWorld),F.direction.sub(l),F.direction.transformDirection(M),y++}else if(O.isSpotLight){const F=s.spot[T];F.position.setFromMatrixPosition(O.matrixWorld),F.position.applyMatrix4(M),F.direction.setFromMatrixPosition(O.matrixWorld),l.setFromMatrixPosition(O.target.matrixWorld),F.direction.sub(l),F.direction.transformDirection(M),T++}else if(O.isRectAreaLight){const F=s.rectArea[D];F.position.setFromMatrixPosition(O.matrixWorld),F.position.applyMatrix4(M),d.identity(),f.copy(O.matrixWorld),f.premultiply(M),d.extractRotation(f),F.halfWidth.set(O.width*.5,0,0),F.halfHeight.set(0,O.height*.5,0),F.halfWidth.applyMatrix4(d),F.halfHeight.applyMatrix4(d),D++}else if(O.isPointLight){const F=s.point[b];F.position.setFromMatrixPosition(O.matrixWorld),F.position.applyMatrix4(M),b++}else if(O.isHemisphereLight){const F=s.hemi[S];F.direction.setFromMatrixPosition(O.matrixWorld),F.direction.transformDirection(M),S++}}}return{setup:p,setupView:v,state:s}}function E_(o){const t=new cC(o),i=[],s=[],l=[];function f(g){_.camera=g,i.length=0,s.length=0,l.length=0}function d(g){g.isLightProbeGrid?l.push(g):i.push(g)}function p(g){s.push(g)}function v(){t.setup(i),l.sort((g,y)=>g.priority-y.priority||g.id-y.id)}function m(g){t.setupView(i,g)}const _={lightsArray:i,shadowsArray:s,lightProbeGridArray:l,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:f,state:_,setupLights:v,setupLightsView:m,pushLight:d,pushShadow:p}}function uC(o){let t=new WeakMap;function i(l,f=0){const d=t.get(l);let p;return d===void 0?(p=new E_(o),t.set(l,[p])):f>=d.length?(p=new E_(o),d.push(p)):p=d[f],p}function s(){t=new WeakMap}return{get:i,dispose:s}}const fC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dC=`uniform sampler2D shadow_pass;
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
}`,hC=[new he(1,0,0),new he(-1,0,0),new he(0,1,0),new he(0,-1,0),new he(0,0,1),new he(0,0,-1)],pC=[new he(0,-1,0),new he(0,-1,0),new he(0,0,1),new he(0,0,-1),new he(0,-1,0),new he(0,-1,0)],T_=new xn,_l=new he,Jh=new he;function mC(o,t,i){let s=new Vu;const l=new Ht,f=new Ht,d=new vn,p=new LT,v=new UT,m={},_=i.maxTextureSize,g={[ts]:ri,[ri]:ts,[Oa]:Oa},y=new za({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:fC,fragmentShader:dC}),b=y.clone();b.defines.HORIZONTAL_PASS=1;const T=new ka;T.setAttribute("position",new Li(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const D=new wr(T,y),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wu;let M=this.type;this.render=function(P,E,N){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||P.length===0)return;this.type===gE&&(dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wu);const te=o.getRenderTarget(),j=o.getActiveCubeFace(),K=o.getActiveMipmapLevel(),G=o.state;G.setBlending(fo),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const V=M!==this.type;V&&E.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(Z=>Z.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,Z=P.length;U<Z;U++){const W=P[U],H=W.shadow;if(H===void 0){dt("WebGLShadowMap:",W,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;l.copy(H.mapSize);const ue=H.getFrameExtents();l.multiply(ue),f.copy(H.mapSize),(l.x>_||l.y>_)&&(l.x>_&&(f.x=Math.floor(_/ue.x),l.x=f.x*ue.x,H.mapSize.x=f.x),l.y>_&&(f.y=Math.floor(_/ue.y),l.y=f.y*ue.y,H.mapSize.y=f.y));const ne=o.state.buffers.depth.getReversed();if(H.camera._reversedDepth=ne,H.map===null||V===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===yl){if(W.isPointLight){dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new ua(l.x,l.y,{format:ns,type:da,minFilter:ai,magFilter:ai,generateMipmaps:!1}),H.map.texture.name=W.name+".shadowMap",H.map.depthTexture=new go(l.x,l.y,la),H.map.depthTexture.name=W.name+".shadowMapDepth",H.map.depthTexture.format=Ar,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Gn,H.map.depthTexture.magFilter=Gn}else W.isPointLight?(H.map=new im(l.x),H.map.depthTexture=new fy(l.x,fa)):(H.map=new ua(l.x,l.y),H.map.depthTexture=new go(l.x,l.y,fa)),H.map.depthTexture.name=W.name+".shadowMap",H.map.depthTexture.format=Ar,this.type===wu?(H.map.depthTexture.compareFunction=ne?ty:ey,H.map.depthTexture.minFilter=ai,H.map.depthTexture.magFilter=ai):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Gn,H.map.depthTexture.magFilter=Gn);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==l.x||H.map.height!==l.y)&&H.map.setSize(l.x,l.y);const oe=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();W.isPointLight!==!0&&H.updateMatrices(W,N);const ge=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:N.layers;for(let Ge=0;Ge<oe;Ge++){const qe=H.getCamera(Ge);if(W.isPointLight){const R=H.camera,J=H.matrix,se=W.distance||R.far;se!==R.far&&(R.far=se,R.updateProjectionMatrix()),_l.setFromMatrixPosition(W.matrixWorld),R.position.copy(_l),Jh.copy(R.position),Jh.add(hC[Ge]),R.up.copy(pC[Ge]),R.lookAt(Jh),R.updateMatrixWorld(),J.makeTranslation(-_l.x,-_l.y,-_l.z),T_.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),H._frustum.setFromProjectionMatrix(T_,R.coordinateSystem,R.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)o.setRenderTarget(H.map,Ge),o.clear();else{Ge===0&&(o.setRenderTarget(H.map),o.clear());const R=H.getViewport(Ge);d.set(f.x*R.x,f.y*R.y,f.x*R.z,f.y*R.w),G.viewport(d)}s=H.getFrustum(Ge),O(E,N,qe,W,ge,this.type)}H.isPointLightShadow!==!0&&this.type===yl&&L(H,N),H.needsUpdate=!1}M=this.type,S.needsUpdate=!1,o.setRenderTarget(te,j,K)};function L(P,E){const N=t.update(D);y.defines.VSM_SAMPLES!==P.blurSamples&&(y.defines.VSM_SAMPLES=P.blurSamples,b.defines.VSM_SAMPLES=P.blurSamples,y.needsUpdate=!0,b.needsUpdate=!0),P.mapPass===null?P.mapPass=new ua(l.x,l.y,{format:ns,type:da}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),y.uniforms.shadow_pass.value=P.map.depthTexture,y.uniforms.resolution.value.set(P.map.width,P.map.height),y.uniforms.radius.value=P.radius,o.setRenderTarget(P.mapPass),o.clear(),o.renderBufferDirect(E,null,N,y,D,null),b.uniforms.shadow_pass.value=P.mapPass.texture,b.uniforms.resolution.value.set(P.map.width,P.map.height),b.uniforms.radius.value=P.radius,o.setRenderTarget(P.map),o.clear(),o.renderBufferDirect(E,null,N,b,D,null)}function z(P,E,N,te){let j=null;const K=N.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(K!==void 0)j=K;else if(j=N.isPointLight===!0?v:p,o.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const G=j.uuid,V=E.uuid;let U=m[G];U===void 0&&(U={},m[G]=U);let Z=U[V];Z===void 0&&(Z=j.clone(),U[V]=Z,E.addEventListener("dispose",F)),j=Z}if(j.visible=E.visible,j.wireframe=E.wireframe,te===yl?j.side=E.shadowSide!==null?E.shadowSide:E.side:j.side=E.shadowSide!==null?E.shadowSide:g[E.side],j.alphaMap=E.alphaMap,j.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,j.map=E.map,j.clipShadows=E.clipShadows,j.clippingPlanes=E.clippingPlanes,j.clipIntersection=E.clipIntersection,j.displacementMap=E.displacementMap,j.displacementScale=E.displacementScale,j.displacementBias=E.displacementBias,j.wireframeLinewidth=E.wireframeLinewidth,j.linewidth=E.linewidth,N.isPointLight===!0&&j.isMeshDistanceMaterial===!0){const G=o.properties.get(j);G.light=N}return j}function O(P,E,N,te,j,K){if(P.visible===!1)return;if(P.layers.test(j)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&K===yl)&&(!P.frustumCulled||P.intersectsFrustum(s))){P.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,P.matrixWorld);const U=t.update(P),Z=P.material;if(Array.isArray(Z)){const W=U.groups;for(let H=0,ue=W.length;H<ue;H++){const ne=W[H],oe=Z[ne.materialIndex];if(oe&&oe.visible){const ge=z(P,oe,te,K);P.onBeforeShadow(o,P,E,N,U,ge,ne),o.renderBufferDirect(N,null,U,ge,P,ne),P.onAfterShadow(o,P,E,N,U,ge,ne)}}}else if(Z.visible){const W=z(P,Z,te,K);P.onBeforeShadow(o,P,E,N,U,W,null),o.renderBufferDirect(N,null,U,W,P,null),P.onAfterShadow(o,P,E,N,U,W,null)}}const V=P.children;for(let U=0,Z=V.length;U<Z;U++)O(V[U],E,N,te,j,K)}function F(P){P.target.removeEventListener("dispose",F);for(const N in m){const te=m[N],j=P.target.uuid;j in te&&(te[j].dispose(),delete te[j])}}}function gC(o,t){function i(){let k=!1;const xe=new vn;let me=null;const Oe=new vn(0,0,0,0);return{setMask:function(Ce){me!==Ce&&!k&&(o.colorMask(Ce,Ce,Ce,Ce),me=Ce)},setLocked:function(Ce){k=Ce},setClear:function(Ce,Pe,$e,at,Te){Te===!0&&(Ce*=at,Pe*=at,$e*=at),xe.set(Ce,Pe,$e,at),Oe.equals(xe)===!1&&(o.clearColor(Ce,Pe,$e,at),Oe.copy(xe))},reset:function(){k=!1,me=null,Oe.set(-1,0,0,0)}}}function s(){let k=!1,xe=!1,me=null,Oe=null,Ce=null;return{setReversed:function(Pe){if(xe!==Pe){const $e=t.get("EXT_clip_control");Pe?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),xe=Pe;const at=Ce;Ce=null,this.setClear(at)}},getReversed:function(){return xe},setTest:function(Pe){Pe?be(o.DEPTH_TEST):we(o.DEPTH_TEST)},setMask:function(Pe){me!==Pe&&!k&&(o.depthMask(Pe),me=Pe)},setFunc:function(Pe){if(xe&&(Pe=ZE[Pe]),Oe!==Pe){switch(Pe){case tp:o.depthFunc(o.NEVER);break;case np:o.depthFunc(o.ALWAYS);break;case ip:o.depthFunc(o.LESS);break;case Tl:o.depthFunc(o.LEQUAL);break;case ap:o.depthFunc(o.EQUAL);break;case rp:o.depthFunc(o.GEQUAL);break;case sp:o.depthFunc(o.GREATER);break;case op:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Oe=Pe}},setLocked:function(Pe){k=Pe},setClear:function(Pe){Ce!==Pe&&(Ce=Pe,xe&&(Pe=1-Pe),o.clearDepth(Pe))},reset:function(){k=!1,me=null,Oe=null,Ce=null,xe=!1}}}function l(){let k=!1,xe=null,me=null,Oe=null,Ce=null,Pe=null,$e=null,at=null,Te=null;return{setTest:function(Ye){k||(Ye?be(o.STENCIL_TEST):we(o.STENCIL_TEST))},setMask:function(Ye){xe!==Ye&&!k&&(o.stencilMask(Ye),xe=Ye)},setFunc:function(Ye,pt,Ve){(me!==Ye||Oe!==pt||Ce!==Ve)&&(o.stencilFunc(Ye,pt,Ve),me=Ye,Oe=pt,Ce=Ve)},setOp:function(Ye,pt,Ve){(Pe!==Ye||$e!==pt||at!==Ve)&&(o.stencilOp(Ye,pt,Ve),Pe=Ye,$e=pt,at=Ve)},setLocked:function(Ye){k=Ye},setClear:function(Ye){Te!==Ye&&(o.clearStencil(Ye),Te=Ye)},reset:function(){k=!1,xe=null,me=null,Oe=null,Ce=null,Pe=null,$e=null,at=null,Te=null}}}const f=new i,d=new s,p=new l;let v={};const m=new WeakMap;let _={},g={},y={},b=new WeakMap,T=[],D=null,S=!1,M=null,L=null,z=null,O=null,F=null,P=null,E=null,N=new Wt(0,0,0),te=0,j=!1,K=null,G=null,V=null,U=null,Z=null;const W=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,ue=0;const ne=o.getParameter(o.VERSION);ne.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(ne)[1]),H=ue>=1):ne.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),H=ue>=2);let oe=null,ge={};const Ge=o.getParameter(o.SCISSOR_BOX),qe=o.getParameter(o.VIEWPORT),R=new vn().fromArray(Ge),J=new vn().fromArray(qe);function se(k,xe,me,Oe){const Ce=new Uint8Array(4),Pe=o.createTexture();o.bindTexture(k,Pe),o.texParameteri(k,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(k,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let $e=0;$e<me;$e++)k===o.TEXTURE_3D||k===o.TEXTURE_2D_ARRAY?o.texImage3D(xe,0,o.RGBA,1,1,Oe,0,o.RGBA,o.UNSIGNED_BYTE,Ce):o.texImage2D(xe+$e,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ce);return Pe}const ve={};ve[o.TEXTURE_2D]=se(o.TEXTURE_2D,o.TEXTURE_2D,1),ve[o.TEXTURE_CUBE_MAP]=se(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[o.TEXTURE_2D_ARRAY]=se(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),ve[o.TEXTURE_3D]=se(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),d.setClear(1),p.setClear(0),be(o.DEPTH_TEST),d.setFunc(Tl),Bt(!1),rt(Dx),be(o.CULL_FACE),an(fo);function be(k){_[k]!==!0&&(o.enable(k),_[k]=!0)}function we(k){_[k]!==!1&&(o.disable(k),_[k]=!1)}function nt(k,xe){return y[k]!==xe?(o.bindFramebuffer(k,xe),y[k]=xe,k===o.DRAW_FRAMEBUFFER&&(y[o.FRAMEBUFFER]=xe),k===o.FRAMEBUFFER&&(y[o.DRAW_FRAMEBUFFER]=xe),!0):!1}function Ee(k,xe){let me=T,Oe=!1;if(k){me=b.get(xe),me===void 0&&(me=[],b.set(xe,me));const Ce=k.textures;if(me.length!==Ce.length||me[0]!==o.COLOR_ATTACHMENT0){for(let Pe=0,$e=Ce.length;Pe<$e;Pe++)me[Pe]=o.COLOR_ATTACHMENT0+Pe;me.length=Ce.length,Oe=!0}}else me[0]!==o.BACK&&(me[0]=o.BACK,Oe=!0);Oe&&o.drawBuffers(me)}function ze(k){return D!==k?(o.useProgram(k),D=k,!0):!1}const vt={[co]:o.FUNC_ADD,[xE]:o.FUNC_SUBTRACT,[_E]:o.FUNC_REVERSE_SUBTRACT};vt[yE]=o.MIN,vt[SE]=o.MAX;const ut={[bE]:o.ZERO,[ME]:o.ONE,[EE]:o.SRC_COLOR,[I_]:o.SRC_ALPHA,[NE]:o.SRC_ALPHA_SATURATE,[CE]:o.DST_COLOR,[AE]:o.DST_ALPHA,[TE]:o.ONE_MINUS_SRC_COLOR,[B_]:o.ONE_MINUS_SRC_ALPHA,[RE]:o.ONE_MINUS_DST_COLOR,[wE]:o.ONE_MINUS_DST_ALPHA,[DE]:o.CONSTANT_COLOR,[LE]:o.ONE_MINUS_CONSTANT_COLOR,[UE]:o.CONSTANT_ALPHA,[OE]:o.ONE_MINUS_CONSTANT_ALPHA};function an(k,xe,me,Oe,Ce,Pe,$e,at,Te,Ye){if(k===fo){S===!0&&(we(o.BLEND),S=!1);return}if(S===!1&&(be(o.BLEND),S=!0),k!==vE){if(k!==M||Ye!==j){if((L!==co||F!==co)&&(o.blendEquation(o.FUNC_ADD),L=co,F=co),Ye)switch(k){case bl:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case ep:o.blendFunc(o.ONE,o.ONE);break;case Lx:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Ux:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:qt("WebGLState: Invalid blending: ",k);break}else switch(k){case bl:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case ep:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case Lx:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ux:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",k);break}z=null,O=null,P=null,E=null,N.set(0,0,0),te=0,M=k,j=Ye}return}Ce=Ce||xe,Pe=Pe||me,$e=$e||Oe,(xe!==L||Ce!==F)&&(o.blendEquationSeparate(vt[xe],vt[Ce]),L=xe,F=Ce),(me!==z||Oe!==O||Pe!==P||$e!==E)&&(o.blendFuncSeparate(ut[me],ut[Oe],ut[Pe],ut[$e]),z=me,O=Oe,P=Pe,E=$e),(at.equals(N)===!1||Te!==te)&&(o.blendColor(at.r,at.g,at.b,Te),N.copy(at),te=Te),M=k,j=!1}function kt(k,xe){k.side===Oa?we(o.CULL_FACE):be(o.CULL_FACE);let me=k.side===ri;xe&&(me=!me),Bt(me),k.blending===bl&&k.transparent===!1?an(fo):an(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),d.setFunc(k.depthFunc),d.setTest(k.depthTest),d.setMask(k.depthWrite),f.setMask(k.colorWrite);const Oe=k.stencilWrite;p.setTest(Oe),Oe&&(p.setMask(k.stencilWriteMask),p.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),p.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Gt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?be(o.SAMPLE_ALPHA_TO_COVERAGE):we(o.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(k){K!==k&&(k?o.frontFace(o.CW):o.frontFace(o.CCW),K=k)}function rt(k){k!==pE?(be(o.CULL_FACE),k!==G&&(k===Dx?o.cullFace(o.BACK):k===mE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):we(o.CULL_FACE),G=k}function At(k){k!==V&&(H&&o.lineWidth(k),V=k)}function Gt(k,xe,me){k?(be(o.POLYGON_OFFSET_FILL),(U!==xe||Z!==me)&&(U=xe,Z=me,d.getReversed()&&(xe=-xe,me=-me),o.polygonOffset(xe,me))):we(o.POLYGON_OFFSET_FILL)}function ln(k){k?be(o.SCISSOR_TEST):we(o.SCISSOR_TEST)}function Dt(k){k===void 0&&(k=o.TEXTURE0+W-1),oe!==k&&(o.activeTexture(k),oe=k)}function yt(k,xe,me){me===void 0&&(oe===null?me=o.TEXTURE0+W-1:me=oe);let Oe=ge[me];Oe===void 0&&(Oe={type:void 0,texture:void 0},ge[me]=Oe),(Oe.type!==k||Oe.texture!==xe)&&(oe!==me&&(o.activeTexture(me),oe=me),o.bindTexture(k,xe||ve[k]),Oe.type=k,Oe.texture=xe)}function Y(){const k=ge[oe];k!==void 0&&k.type!==void 0&&(o.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function en(){try{o.compressedTexImage2D(...arguments)}catch(k){qt("WebGLState:",k)}}function Tt(){try{o.compressedTexImage3D(...arguments)}catch(k){qt("WebGLState:",k)}}function wt(){try{o.texSubImage2D(...arguments)}catch(k){qt("WebGLState:",k)}}function Re(){try{o.texSubImage3D(...arguments)}catch(k){qt("WebGLState:",k)}}function Ct(){try{o.compressedTexSubImage2D(...arguments)}catch(k){qt("WebGLState:",k)}}function et(){try{o.compressedTexSubImage3D(...arguments)}catch(k){qt("WebGLState:",k)}}function st(){try{o.texStorage2D(...arguments)}catch(k){qt("WebGLState:",k)}}function I(){try{o.texStorage3D(...arguments)}catch(k){qt("WebGLState:",k)}}function A(){try{o.texImage2D(...arguments)}catch(k){qt("WebGLState:",k)}}function ae(){try{o.texImage3D(...arguments)}catch(k){qt("WebGLState:",k)}}function Ae(k){return g[k]!==void 0?g[k]:o.getParameter(k)}function Me(k,xe){g[k]!==xe&&(o.pixelStorei(k,xe),g[k]=xe)}function Le(k){R.equals(k)===!1&&(o.scissor(k.x,k.y,k.z,k.w),R.copy(k))}function Ie(k){J.equals(k)===!1&&(o.viewport(k.x,k.y,k.z,k.w),J.copy(k))}function pe(k,xe){let me=m.get(xe);me===void 0&&(me=new WeakMap,m.set(xe,me));let Oe=me.get(k);Oe===void 0&&(Oe=o.getUniformBlockIndex(xe,k.name),o.uniformBlockBinding(xe,Oe,Oe),me.set(k,Oe))}function _e(k,xe,me){const Ce=m.get(xe).get(k);v[Ce]!==me&&(o.bindBufferBase(o.UNIFORM_BUFFER,Ce,me),v[Ce]=me)}function Ue(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),_={},g={},oe=null,ge={},y={},v={},b=new WeakMap,T=[],D=null,S=!1,M=null,L=null,z=null,O=null,F=null,P=null,E=null,N=new Wt(0,0,0),te=0,j=!1,K=null,G=null,V=null,U=null,Z=null,R.set(0,0,o.canvas.width,o.canvas.height),J.set(0,0,o.canvas.width,o.canvas.height),f.reset(),d.reset(),p.reset()}return{buffers:{color:f,depth:d,stencil:p},enable:be,disable:we,bindFramebuffer:nt,drawBuffers:Ee,useProgram:ze,setBlending:an,setMaterial:kt,setFlipSided:Bt,setCullFace:rt,setLineWidth:At,setPolygonOffset:Gt,setScissorTest:ln,activeTexture:Dt,bindTexture:yt,unbindTexture:Y,compressedTexImage2D:en,compressedTexImage3D:Tt,texImage2D:A,texImage3D:ae,pixelStorei:Me,getParameter:Ae,updateUBOMapping:pe,uniformBlockBinding:_e,texStorage2D:st,texStorage3D:I,texSubImage2D:wt,texSubImage3D:Re,compressedTexSubImage2D:Ct,compressedTexSubImage3D:et,scissor:Le,viewport:Ie,reset:Ue}}function vC(o,t,i,s,l,f,d){const p=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,v=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Ht,_=new WeakMap,g=new Set;let y;const b=new WeakMap,T=new Set,D=new FinalizationRegistry(I=>T.delete(I));let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(I,A){return S?new OffscreenCanvas(I,A):Gu("canvas")}function L(I,A,ae){let Ae=1;const Me=st(I);if((Me.width>ae||Me.height>ae)&&(Ae=ae/Math.max(Me.width,Me.height)),Ae<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const Le=Math.floor(Ae*Me.width),Ie=Math.floor(Ae*Me.height);y===void 0&&(y=M(Le,Ie));const pe=A?M(Le,Ie):y;return pe.width=Le,pe.height=Ie,pe.getContext("2d").drawImage(I,0,0,Le,Ie),dt("WebGLRenderer: Texture has been resized from ("+Me.width+"x"+Me.height+") to ("+Le+"x"+Ie+")."),pe}else return"data"in I&&dt("WebGLRenderer: Image in DataTexture is too big ("+Me.width+"x"+Me.height+")."),I;return I}function z(I){return I.generateMipmaps}function O(I){o.generateMipmap(I)}function F(I){return I.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?o.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function P(I,A,ae,Ae,Me,Le=!1){if(I!==null){if(o[I]!==void 0)return o[I];dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Ie;Ae&&(Ie=t.get("EXT_texture_norm16"),Ie||dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pe=A;if(A===o.RED&&(ae===o.FLOAT&&(pe=o.R32F),ae===o.HALF_FLOAT&&(pe=o.R16F),ae===o.UNSIGNED_BYTE&&(pe=o.R8),ae===o.UNSIGNED_SHORT&&Ie&&(pe=Ie.R16_EXT),ae===o.SHORT&&Ie&&(pe=Ie.R16_SNORM_EXT)),A===o.RED_INTEGER&&(ae===o.UNSIGNED_BYTE&&(pe=o.R8UI),ae===o.UNSIGNED_SHORT&&(pe=o.R16UI),ae===o.UNSIGNED_INT&&(pe=o.R32UI),ae===o.BYTE&&(pe=o.R8I),ae===o.SHORT&&(pe=o.R16I),ae===o.INT&&(pe=o.R32I)),A===o.RG&&(ae===o.FLOAT&&(pe=o.RG32F),ae===o.HALF_FLOAT&&(pe=o.RG16F),ae===o.UNSIGNED_BYTE&&(pe=o.RG8),ae===o.UNSIGNED_SHORT&&Ie&&(pe=Ie.RG16_EXT),ae===o.SHORT&&Ie&&(pe=Ie.RG16_SNORM_EXT)),A===o.RG_INTEGER&&(ae===o.UNSIGNED_BYTE&&(pe=o.RG8UI),ae===o.UNSIGNED_SHORT&&(pe=o.RG16UI),ae===o.UNSIGNED_INT&&(pe=o.RG32UI),ae===o.BYTE&&(pe=o.RG8I),ae===o.SHORT&&(pe=o.RG16I),ae===o.INT&&(pe=o.RG32I)),A===o.RGB_INTEGER&&(ae===o.UNSIGNED_BYTE&&(pe=o.RGB8UI),ae===o.UNSIGNED_SHORT&&(pe=o.RGB16UI),ae===o.UNSIGNED_INT&&(pe=o.RGB32UI),ae===o.BYTE&&(pe=o.RGB8I),ae===o.SHORT&&(pe=o.RGB16I),ae===o.INT&&(pe=o.RGB32I)),A===o.RGBA_INTEGER&&(ae===o.UNSIGNED_BYTE&&(pe=o.RGBA8UI),ae===o.UNSIGNED_SHORT&&(pe=o.RGBA16UI),ae===o.UNSIGNED_INT&&(pe=o.RGBA32UI),ae===o.BYTE&&(pe=o.RGBA8I),ae===o.SHORT&&(pe=o.RGBA16I),ae===o.INT&&(pe=o.RGBA32I)),A===o.RGB&&(ae===o.UNSIGNED_SHORT&&Ie&&(pe=Ie.RGB16_EXT),ae===o.SHORT&&Ie&&(pe=Ie.RGB16_SNORM_EXT),ae===o.UNSIGNED_INT_5_9_9_9_REV&&(pe=o.RGB9_E5),ae===o.UNSIGNED_INT_10F_11F_11F_REV&&(pe=o.R11F_G11F_B10F)),A===o.RGBA){const _e=Le?ku:Pt.getTransfer(Me);ae===o.FLOAT&&(pe=o.RGBA32F),ae===o.HALF_FLOAT&&(pe=o.RGBA16F),ae===o.UNSIGNED_BYTE&&(pe=_e===$t?o.SRGB8_ALPHA8:o.RGBA8),ae===o.UNSIGNED_SHORT&&Ie&&(pe=Ie.RGBA16_EXT),ae===o.SHORT&&Ie&&(pe=Ie.RGBA16_SNORM_EXT),ae===o.UNSIGNED_SHORT_4_4_4_4&&(pe=o.RGBA4),ae===o.UNSIGNED_SHORT_5_5_5_1&&(pe=o.RGB5_A1)}return(pe===o.R16F||pe===o.R32F||pe===o.RG16F||pe===o.RG32F||pe===o.RGBA16F||pe===o.RGBA32F)&&t.get("EXT_color_buffer_float"),pe}function E(I,A){let ae;return I?A===null||A===fa||A===mo?ae=o.DEPTH24_STENCIL8:A===la?ae=o.DEPTH32F_STENCIL8:A===wl&&(ae=o.DEPTH24_STENCIL8,dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===fa||A===mo?ae=o.DEPTH_COMPONENT24:A===la?ae=o.DEPTH_COMPONENT32F:A===wl&&(ae=o.DEPTH_COMPONENT16),ae}function N(I,A){return z(I)===!0||I.isFramebufferTexture&&I.minFilter!==Gn&&I.minFilter!==ai?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function te(I){const A=new WeakRef(I);s.get(I).__ref=A,T.add(A),D.register(I,A,A)}function j(I){const A=s.get(I).__ref;A!==void 0&&(T.delete(A),D.unregister(A))}function K(I){V(I.target)}function G(I){U(I.target)}function V(I){I.removeEventListener("dispose",K),j(I),W(I),I.isVideoTexture&&_.delete(I),I.isHTMLTexture&&g.delete(I)}function U(I){I.removeEventListener("dispose",G),j(I),ue(I)}function Z(){for(const I of T){const A=I.deref();A!==void 0&&(A.isRenderTarget===!0?U(A):V(A))}T.clear(),g.clear()}function W(I){const A=s.get(I);if(A.__webglInit===void 0)return;const ae=I.source,Ae=b.get(ae);if(Ae){const Me=Ae[A.__cacheKey];Me.usedTimes--,Me.usedTimes===0&&H(I),Object.keys(Ae).length===0&&b.delete(ae)}s.remove(I)}function H(I){const A=s.get(I);o.deleteTexture(A.__webglTexture);const ae=I.source,Ae=b.get(ae);delete Ae[A.__cacheKey],d.memory.textures--}function ue(I){const A=s.get(I);A.__depthDisposeCallback&&A.__depthDisposeCallback();const ae=I.depthTexture;if(ae&&ae.renderTarget===I&&V(ae),I.isWebGLCubeRenderTarget)for(let Me=0;Me<6;Me++){if(Array.isArray(A.__webglFramebuffer[Me]))for(let Le=0;Le<A.__webglFramebuffer[Me].length;Le++)o.deleteFramebuffer(A.__webglFramebuffer[Me][Le]);else o.deleteFramebuffer(A.__webglFramebuffer[Me]);A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer[Me])}else{if(Array.isArray(A.__webglFramebuffer))for(let Me=0;Me<A.__webglFramebuffer.length;Me++)o.deleteFramebuffer(A.__webglFramebuffer[Me]);else o.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&o.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Me=0;Me<A.__webglColorRenderbuffer.length;Me++)A.__webglColorRenderbuffer[Me]&&o.deleteRenderbuffer(A.__webglColorRenderbuffer[Me]);A.__webglDepthRenderbuffer&&o.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const Ae=I.textures;for(let Me=0,Le=Ae.length;Me<Le;Me++){const Ie=s.get(Ae[Me]);Ie.__webglTexture&&(o.deleteTexture(Ie.__webglTexture),d.memory.textures--),s.remove(Ae[Me])}s.remove(I)}let ne=0;function oe(){ne=0}function ge(){return ne}function Ge(I){ne=I}function qe(){const I=ne;return I>=l.maxTextures&&dt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+l.maxTextures),ne+=1,I}function R(I){const A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.mipmapsAutoUpdate),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function J(I,A){const ae=s.get(I);if(I.isVideoTexture&&Ct(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&ae.__version!==I.version){const Ae=I.image;if(Ae===null)dt("WebGLRenderer: Texture marked for update but no image data found.");else if(Ae.complete===!1)dt("WebGLRenderer: Texture marked for update but image is incomplete");else{kt(ae,I,A);return}}else I.isExternalTexture&&(ae.__webglTexture=I.sourceTexture?I.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,ae.__webglTexture,o.TEXTURE0+A)}function se(I,A){const ae=s.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&ae.__version!==I.version){kt(ae,I,A);return}else I.isExternalTexture&&(ae.__webglTexture=I.sourceTexture?I.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,ae.__webglTexture,o.TEXTURE0+A)}function ve(I,A){const ae=s.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&ae.__version!==I.version){kt(ae,I,A);return}i.bindTexture(o.TEXTURE_3D,ae.__webglTexture,o.TEXTURE0+A)}function be(I,A){const ae=s.get(I);if(I.version>0&&ae.__version!==I.version){Bt(ae,I,A);return}i.bindTexture(o.TEXTURE_CUBE_MAP,ae.__webglTexture,o.TEXTURE0+A)}const we={[lp]:o.REPEAT,[Pa]:o.CLAMP_TO_EDGE,[cp]:o.MIRRORED_REPEAT},nt={[Gn]:o.NEAREST,[BE]:o.NEAREST_MIPMAP_NEAREST,[nu]:o.NEAREST_MIPMAP_LINEAR,[ai]:o.LINEAR,[wh]:o.LINEAR_MIPMAP_NEAREST,[Er]:o.LINEAR_MIPMAP_LINEAR},Ee={[HE]:o.NEVER,[ny]:o.ALWAYS,[GE]:o.LESS,[ey]:o.LEQUAL,[VE]:o.EQUAL,[ty]:o.GEQUAL,[jE]:o.GREATER,[XE]:o.NOTEQUAL};function ze(I,A){if(A.type===la&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===ai||A.magFilter===wh||A.magFilter===nu||A.magFilter===Er||A.minFilter===ai||A.minFilter===wh||A.minFilter===nu||A.minFilter===Er)&&dt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(I,o.TEXTURE_WRAP_S,we[A.wrapS]),o.texParameteri(I,o.TEXTURE_WRAP_T,we[A.wrapT]),(I===o.TEXTURE_3D||I===o.TEXTURE_2D_ARRAY)&&o.texParameteri(I,o.TEXTURE_WRAP_R,we[A.wrapR]),o.texParameteri(I,o.TEXTURE_MAG_FILTER,nt[A.magFilter]),o.texParameteri(I,o.TEXTURE_MIN_FILTER,nt[A.minFilter]),A.compareFunction&&(o.texParameteri(I,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(I,o.TEXTURE_COMPARE_FUNC,Ee[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Gn||A.minFilter!==nu&&A.minFilter!==Er||A.type===la&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||s.get(A).__currentAnisotropy){const ae=t.get("EXT_texture_filter_anisotropic");o.texParameterf(I,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,l.getMaxAnisotropy())),s.get(A).__currentAnisotropy=A.anisotropy}}}function vt(I,A){let ae=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",K),te(A));const Ae=A.source;let Me=b.get(Ae);Me===void 0&&(Me={},b.set(Ae,Me));const Le=R(A);if(Le!==I.__cacheKey){Me[Le]===void 0&&(Me[Le]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,ae=!0),Me[Le].usedTimes++;const Ie=Me[I.__cacheKey];Ie!==void 0&&(Me[I.__cacheKey].usedTimes--,Ie.usedTimes===0&&H(A)),I.__cacheKey=Le,I.__webglTexture=Me[Le].texture}return ae}function ut(I,A,ae){return Math.floor(Math.floor(I/ae)/A)}function an(I,A,ae,Ae){const Le=I.updateRanges;if(Le.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,A.width,A.height,ae,Ae,A.data);else{Le.sort((k,xe)=>k.start-xe.start);let Ie=0;for(let k=1;k<Le.length;k++){const xe=Le[Ie],me=Le[k],Oe=xe.start+xe.count,Ce=ut(me.start,A.width,4),Pe=ut(xe.start,A.width,4);me.start<=Oe+1&&Ce===Pe&&ut(me.start+me.count-1,A.width,4)===Ce?xe.count=Math.max(xe.count,me.start+me.count-xe.start):(++Ie,Le[Ie]=me)}Le.length=Ie+1;const pe=i.getParameter(o.UNPACK_ROW_LENGTH),_e=i.getParameter(o.UNPACK_SKIP_PIXELS),Ue=i.getParameter(o.UNPACK_SKIP_ROWS);i.pixelStorei(o.UNPACK_ROW_LENGTH,A.width);for(let k=0,xe=Le.length;k<xe;k++){const me=Le[k],Oe=Math.floor(me.start/4),Ce=Math.ceil(me.count/4),Pe=Oe%A.width,$e=Math.floor(Oe/A.width),at=Ce,Te=1;i.pixelStorei(o.UNPACK_SKIP_PIXELS,Pe),i.pixelStorei(o.UNPACK_SKIP_ROWS,$e),i.texSubImage2D(o.TEXTURE_2D,0,Pe,$e,at,Te,ae,Ae,A.data)}I.clearUpdateRanges(),i.pixelStorei(o.UNPACK_ROW_LENGTH,pe),i.pixelStorei(o.UNPACK_SKIP_PIXELS,_e),i.pixelStorei(o.UNPACK_SKIP_ROWS,Ue)}}function kt(I,A,ae){let Ae=o.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Ae=o.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Ae=o.TEXTURE_3D);const Me=vt(I,A),Le=A.source;i.bindTexture(Ae,I.__webglTexture,o.TEXTURE0+ae);const Ie=s.get(Le);if(Le.version!==Ie.__version||Me===!0){if(i.activeTexture(o.TEXTURE0+ae),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const Te=Pt.getPrimaries(Pt.workingColorSpace),Ye=A.colorSpace===Mr?null:Pt.getPrimaries(A.colorSpace),pt=A.colorSpace===Mr||Te===Ye?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt)}i.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment);let _e=L(A.image,!1,l.maxTextureSize);_e=et(A,_e);const Ue=f.convert(A.format,A.colorSpace),k=f.convert(A.type);let xe=P(A.internalFormat,Ue,k,A.normalized,A.colorSpace,A.isVideoTexture);ze(Ae,A);let me;const Oe=A.mipmaps,Ce=A.isVideoTexture!==!0,Pe=Ie.__version===void 0||Me===!0,$e=Le.dataReady,at=N(A,_e);if(A.isDepthTexture)xe=E(A.format===Tr,A.type),Pe&&(Ce?i.texStorage2D(o.TEXTURE_2D,1,xe,_e.width,_e.height):i.texImage2D(o.TEXTURE_2D,0,xe,_e.width,_e.height,0,Ue,k,null));else if(A.isDataTexture)if(Oe.length>0){Ce&&Pe&&i.texStorage2D(o.TEXTURE_2D,at,xe,Oe[0].width,Oe[0].height);for(let Te=0,Ye=Oe.length;Te<Ye;Te++)me=Oe[Te],Ce?$e&&i.texSubImage2D(o.TEXTURE_2D,Te,0,0,me.width,me.height,Ue,k,me.data):i.texImage2D(o.TEXTURE_2D,Te,xe,me.width,me.height,0,Ue,k,me.data);A.generateMipmaps=!1}else Ce?(Pe&&i.texStorage2D(o.TEXTURE_2D,at,xe,_e.width,_e.height),$e&&an(A,_e,Ue,k)):i.texImage2D(o.TEXTURE_2D,0,xe,_e.width,_e.height,0,Ue,k,_e.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Ce&&Pe&&i.texStorage3D(o.TEXTURE_2D_ARRAY,at,xe,Oe[0].width,Oe[0].height,_e.depth);for(let Te=0,Ye=Oe.length;Te<Ye;Te++)if(me=Oe[Te],A.format!==ca)if(Ue!==null)if(Ce){if($e)if(A.layerUpdates.size>0){const pt=a_(me.width,me.height,A.format,A.type);for(const Ve of A.layerUpdates){const Vt=me.data.subarray(Ve*pt/me.data.BYTES_PER_ELEMENT,(Ve+1)*pt/me.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Te,0,0,Ve,me.width,me.height,1,Ue,Vt)}}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Te,0,0,0,me.width,me.height,_e.depth,Ue,me.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Te,xe,me.width,me.height,_e.depth,0,me.data,0,0);else dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ce?$e&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Te,0,0,0,me.width,me.height,_e.depth,Ue,k,me.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Te,xe,me.width,me.height,_e.depth,0,Ue,k,me.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Ce&&Pe&&i.texStorage2D(o.TEXTURE_2D,at,xe,Oe[0].width,Oe[0].height);for(let Te=0,Ye=Oe.length;Te<Ye;Te++)me=Oe[Te],A.format!==ca?Ue!==null?Ce?$e&&i.compressedTexSubImage2D(o.TEXTURE_2D,Te,0,0,me.width,me.height,Ue,me.data):i.compressedTexImage2D(o.TEXTURE_2D,Te,xe,me.width,me.height,0,me.data):dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?$e&&i.texSubImage2D(o.TEXTURE_2D,Te,0,0,me.width,me.height,Ue,k,me.data):i.texImage2D(o.TEXTURE_2D,Te,xe,me.width,me.height,0,Ue,k,me.data)}else if(A.isDataArrayTexture)if(Ce){if(Pe&&i.texStorage3D(o.TEXTURE_2D_ARRAY,at,xe,_e.width,_e.height,_e.depth),$e)if(A.layerUpdates.size>0){const Te=a_(_e.width,_e.height,A.format,A.type);for(const Ye of A.layerUpdates){const pt=_e.data.subarray(Ye*Te/_e.data.BYTES_PER_ELEMENT,(Ye+1)*Te/_e.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Ye,_e.width,_e.height,1,Ue,k,pt)}A.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Ue,k,_e.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,xe,_e.width,_e.height,_e.depth,0,Ue,k,_e.data);else if(A.isData3DTexture)Ce?(Pe&&i.texStorage3D(o.TEXTURE_3D,at,xe,_e.width,_e.height,_e.depth),$e&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Ue,k,_e.data)):i.texImage3D(o.TEXTURE_3D,0,xe,_e.width,_e.height,_e.depth,0,Ue,k,_e.data);else if(A.isFramebufferTexture){if(Pe)if(Ce)i.texStorage2D(o.TEXTURE_2D,at,xe,_e.width,_e.height);else{let Te=_e.width,Ye=_e.height;for(let pt=0;pt<at;pt++)i.texImage2D(o.TEXTURE_2D,pt,xe,Te,Ye,0,Ue,k,null),Te>>=1,Ye>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in o){const Te=o.canvas;if(Te.hasAttribute("layoutsubtree")||Te.setAttribute("layoutsubtree","true"),_e.parentNode!==Te){Te.appendChild(_e),g.add(A),Te.onpaint=Ye=>{const pt=Ye.changedElements;for(const Ve of g)pt.includes(Ve.image)&&(Ve.needsUpdate=!0)},Te.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,_e);else{const pt=o.RGBA,Ve=o.RGBA,Vt=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,0,pt,Ve,Vt,_e)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(Oe.length>0){if(Ce&&Pe){const Te=st(Oe[0]);i.texStorage2D(o.TEXTURE_2D,at,xe,Te.width,Te.height)}for(let Te=0,Ye=Oe.length;Te<Ye;Te++)me=Oe[Te],Ce?$e&&i.texSubImage2D(o.TEXTURE_2D,Te,0,0,Ue,k,me):i.texImage2D(o.TEXTURE_2D,Te,xe,Ue,k,me);A.generateMipmaps=!1}else if(Ce){if(Pe){const Te=st(_e);i.texStorage2D(o.TEXTURE_2D,at,xe,Te.width,Te.height)}$e&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Ue,k,_e)}else i.texImage2D(o.TEXTURE_2D,0,xe,Ue,k,_e);z(A)&&A.mipmapsAutoUpdate===!0&&O(Ae),Ie.__version=Le.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Bt(I,A,ae){if(A.image.length!==6)return;const Ae=vt(I,A),Me=A.source;i.bindTexture(o.TEXTURE_CUBE_MAP,I.__webglTexture,o.TEXTURE0+ae);const Le=s.get(Me);if(Me.version!==Le.__version||Ae===!0){i.activeTexture(o.TEXTURE0+ae);const Ie=Pt.getPrimaries(Pt.workingColorSpace),pe=A.colorSpace===Mr?null:Pt.getPrimaries(A.colorSpace),_e=A.colorSpace===Mr||Ie===pe?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);const Ue=A.isCompressedTexture||A.image[0].isCompressedTexture,k=A.image[0]&&A.image[0].isDataTexture,xe=[];for(let Ve=0;Ve<6;Ve++)!Ue&&!k?xe[Ve]=L(A.image[Ve],!0,l.maxCubemapSize):xe[Ve]=k?A.image[Ve].image:A.image[Ve],xe[Ve]=et(A,xe[Ve]);const me=xe[0],Oe=f.convert(A.format,A.colorSpace),Ce=f.convert(A.type);let Pe=P(A.internalFormat,Oe,Ce,A.normalized,A.colorSpace);const $e=A.isVideoTexture!==!0,at=Le.__version===void 0||Ae===!0,Te=Me.dataReady;let Ye=N(A,me);ze(o.TEXTURE_CUBE_MAP,A);let pt;if(A.isDepthTexture){if(Pe=E(A.format===Tr,A.type),at)if($e)i.texStorage2D(o.TEXTURE_CUBE_MAP,1,Pe,me.width,me.height);else for(let Ve=0;Ve<6;Ve++)i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Pe,me.width,me.height,0,Oe,Ce,null)}else if(Ue){$e&&at&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Ye,Pe,me.width,me.height);for(let Ve=0;Ve<6;Ve++){pt=xe[Ve].mipmaps;for(let Vt=0;Vt<pt.length;Vt++){const un=pt[Vt];A.format!==ca?Oe!==null?$e?Te&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Vt,0,0,un.width,un.height,Oe,un.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Vt,Pe,un.width,un.height,0,un.data):dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?Te&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Vt,0,0,un.width,un.height,Oe,Ce,un.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Vt,Pe,un.width,un.height,0,Oe,Ce,un.data)}}}else{if(pt=A.mipmaps,$e&&at){pt.length>0&&Ye++;const Ve=st(xe[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Ye,Pe,Ve.width,Ve.height)}for(let Ve=0;Ve<6;Ve++)if(k){$e?Te&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,xe[Ve].width,xe[Ve].height,Oe,Ce,xe[Ve].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Pe,xe[Ve].width,xe[Ve].height,0,Oe,Ce,xe[Ve].data);for(let Vt=0;Vt<pt.length;Vt++){const oi=pt[Vt].image[Ve].image;$e?Te&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Vt+1,0,0,oi.width,oi.height,Oe,Ce,oi.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Vt+1,Pe,oi.width,oi.height,0,Oe,Ce,oi.data)}}else{$e?Te&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,Oe,Ce,xe[Ve]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Pe,Oe,Ce,xe[Ve]);for(let Vt=0;Vt<pt.length;Vt++){const un=pt[Vt];$e?Te&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Vt+1,0,0,Oe,Ce,un.image[Ve]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Vt+1,Pe,Oe,Ce,un.image[Ve])}}}z(A)&&A.mipmapsAutoUpdate===!0&&O(o.TEXTURE_CUBE_MAP),Le.__version=Me.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function rt(I,A,ae,Ae,Me,Le){const Ie=f.convert(ae.format,ae.colorSpace),pe=f.convert(ae.type),_e=P(ae.internalFormat,Ie,pe,ae.normalized,ae.colorSpace),Ue=s.get(A),k=s.get(ae);if(k.__renderTarget=A,!Ue.__hasExternalTextures){const xe=Math.max(1,A.width>>Le),me=Math.max(1,A.height>>Le);Me===o.TEXTURE_3D||Me===o.TEXTURE_2D_ARRAY?i.texImage3D(Me,Le,_e,xe,me,A.depth,0,Ie,pe,null):i.texImage2D(Me,Le,_e,xe,me,0,Ie,pe,null)}i.bindFramebuffer(o.FRAMEBUFFER,I),Re(A)?p.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Ae,Me,k.__webglTexture,0,wt(A)):(Me===o.TEXTURE_2D||Me>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Me<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,Ae,Me,k.__webglTexture,Le),i.bindFramebuffer(o.FRAMEBUFFER,null)}function At(I,A,ae){if(o.bindRenderbuffer(o.RENDERBUFFER,I),A.depthBuffer){const Ae=A.depthTexture,Me=Ae&&Ae.isDepthTexture?Ae.type:null,Le=E(A.stencilBuffer,Me),Ie=A.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;Re(A)?p.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,wt(A),Le,A.width,A.height):ae?o.renderbufferStorageMultisample(o.RENDERBUFFER,wt(A),Le,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,Le,A.width,A.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ie,o.RENDERBUFFER,I)}else{const Ae=A.textures;for(let Me=0;Me<Ae.length;Me++){const Le=Ae[Me],Ie=f.convert(Le.format,Le.colorSpace),pe=f.convert(Le.type),_e=P(Le.internalFormat,Ie,pe,Le.normalized,Le.colorSpace);Re(A)?p.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,wt(A),_e,A.width,A.height):ae?o.renderbufferStorageMultisample(o.RENDERBUFFER,wt(A),_e,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,_e,A.width,A.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Gt(I,A,ae){const Ae=A.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(o.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Me=s.get(A.depthTexture);Me.__renderTarget=A;const Le=Ae?A.depthTexture.image[0]:A.depthTexture.image;(!Me.__webglTexture||Le.width!==A.width||Le.height!==A.height)&&(Le.width=A.width,Le.height=A.height,A.depthTexture.needsUpdate=!0),Ae?be(A.depthTexture,0):J(A.depthTexture,0);const Ie=Me.__webglTexture,pe=wt(A),_e=Ae?o.TEXTURE_CUBE_MAP_POSITIVE_X+ae:o.TEXTURE_2D,Ue=A.depthTexture.format===Tr?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(A.depthTexture.format===Ar)Re(A)?p.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Ue,_e,Ie,0,pe):o.framebufferTexture2D(o.FRAMEBUFFER,Ue,_e,Ie,0);else if(A.depthTexture.format===Tr)Re(A)?p.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Ue,_e,Ie,0,pe):o.framebufferTexture2D(o.FRAMEBUFFER,Ue,_e,Ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ln(I){const A=s.get(I),ae=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){const Ae=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Ae){const Me=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Ae.removeEventListener("dispose",Me)};Ae.addEventListener("dispose",Me),A.__depthDisposeCallback=Me}A.__boundDepthTexture=Ae}if(I.depthTexture&&!A.__autoAllocateDepthBuffer)if(ae)for(let Ae=0;Ae<6;Ae++)Gt(A.__webglFramebuffer[Ae],I,Ae);else I.texture.mipmaps.length>0?Gt(A.__webglFramebuffer[0],I,0):Gt(A.__webglFramebuffer,I,0);else if(ae){A.__webglDepthbuffer=[];for(let Ae=0;Ae<6;Ae++)if(i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[Ae]),A.__webglDepthbuffer[Ae]===void 0)A.__webglDepthbuffer[Ae]=o.createRenderbuffer(),At(A.__webglDepthbuffer[Ae],I,!1);else{const Me=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Le=A.__webglDepthbuffer[Ae];o.bindRenderbuffer(o.RENDERBUFFER,Le),o.framebufferRenderbuffer(o.FRAMEBUFFER,Me,o.RENDERBUFFER,Le)}}else if(I.texture.mipmaps.length>0?i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=o.createRenderbuffer(),At(A.__webglDepthbuffer,I,!1);else{const Me=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Le=A.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Le),o.framebufferRenderbuffer(o.FRAMEBUFFER,Me,o.RENDERBUFFER,Le)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Dt(I,A,ae){const Ae=s.get(I);A!==void 0&&rt(Ae.__webglFramebuffer,I,I.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),ae!==void 0&&ln(I)}function yt(I){const A=I.texture,ae=s.get(I),Ae=s.get(A);I.addEventListener("dispose",G),te(I);const Me=I.textures,Le=I.isWebGLCubeRenderTarget===!0,Ie=Me.length>1;if(Ie||(Ae.__webglTexture===void 0&&(Ae.__webglTexture=o.createTexture()),Ae.__version=A.version,d.memory.textures++),Le){ae.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(A.mipmaps.length>0){ae.__webglFramebuffer[pe]=[];for(let _e=0;_e<A.mipmaps.length;_e++)ae.__webglFramebuffer[pe][_e]=o.createFramebuffer()}else ae.__webglFramebuffer[pe]=o.createFramebuffer()}else{if(A.mipmaps.length>0){ae.__webglFramebuffer=[];for(let pe=0;pe<A.mipmaps.length;pe++)ae.__webglFramebuffer[pe]=o.createFramebuffer()}else ae.__webglFramebuffer=o.createFramebuffer();if(Ie)for(let pe=0,_e=Me.length;pe<_e;pe++){const Ue=s.get(Me[pe]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=o.createTexture(),d.memory.textures++)}if(I.samples>0&&Re(I)===!1){ae.__webglMultisampledFramebuffer=o.createFramebuffer(),ae.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,ae.__webglMultisampledFramebuffer);for(let pe=0;pe<Me.length;pe++){const _e=Me[pe];ae.__webglColorRenderbuffer[pe]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,ae.__webglColorRenderbuffer[pe]);const Ue=f.convert(_e.format,_e.colorSpace),k=f.convert(_e.type),xe=P(_e.internalFormat,Ue,k,_e.normalized,_e.colorSpace,I.isXRRenderTarget===!0),me=wt(I);o.renderbufferStorageMultisample(o.RENDERBUFFER,me,xe,I.width,I.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+pe,o.RENDERBUFFER,ae.__webglColorRenderbuffer[pe])}o.bindRenderbuffer(o.RENDERBUFFER,null),I.depthBuffer&&(ae.__webglDepthRenderbuffer=o.createRenderbuffer(),At(ae.__webglDepthRenderbuffer,I,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(Le){i.bindTexture(o.TEXTURE_CUBE_MAP,Ae.__webglTexture),ze(o.TEXTURE_CUBE_MAP,A);for(let pe=0;pe<6;pe++)if(A.mipmaps.length>0)for(let _e=0;_e<A.mipmaps.length;_e++)rt(ae.__webglFramebuffer[pe][_e],I,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+pe,_e);else rt(ae.__webglFramebuffer[pe],I,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);z(A)?O(o.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),i.unbindTexture()}else if(Ie){for(let pe=0,_e=Me.length;pe<_e;pe++){const Ue=Me[pe],k=s.get(Ue);let xe=o.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(xe=I.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(xe,k.__webglTexture),ze(xe,Ue),rt(ae.__webglFramebuffer,I,Ue,o.COLOR_ATTACHMENT0+pe,xe,0),z(Ue)&&O(xe)}i.unbindTexture()}else{let pe=o.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(pe=I.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(pe,Ae.__webglTexture),ze(pe,A),A.mipmaps.length>0)for(let _e=0;_e<A.mipmaps.length;_e++)rt(ae.__webglFramebuffer[_e],I,A,o.COLOR_ATTACHMENT0,pe,_e);else rt(ae.__webglFramebuffer,I,A,o.COLOR_ATTACHMENT0,pe,0);z(A)?O(pe):A.mipmaps.length>0&&o.texParameteri(pe,o.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),i.unbindTexture()}I.depthBuffer&&ln(I)}function Y(I){const A=I.textures;for(let ae=0,Ae=A.length;ae<Ae;ae++){const Me=A[ae];if(z(Me)&&Me.mipmapsAutoUpdate===!0){const Le=F(I),Ie=s.get(Me).__webglTexture;i.bindTexture(Le,Ie),O(Le),i.unbindTexture()}}}const en=[];function Tt(I){if(I.samples>0){if(Re(I)===!1){const A=I.textures,ae=I.width,Ae=I.height;let Me=o.COLOR_BUFFER_BIT;const Le=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ie=s.get(I),pe=A.length>1;if(pe)for(let Ue=0;Ue<A.length;Ue++)i.bindFramebuffer(o.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ue,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Ie.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ue,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Ue=0;Ue<A.length;Ue++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Me|=o.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Me|=o.STENCIL_BUFFER_BIT)),pe){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ue]);const k=s.get(A[Ue]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,k,0)}o.blitFramebuffer(0,0,ae,Ae,0,0,ae,Ae,Me,o.NEAREST),v===!0&&(en.length=0,en.push(o.COLOR_ATTACHMENT0+Ue),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&en.push(Le),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,en))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),pe)for(let Ue=0;Ue<A.length;Ue++){i.bindFramebuffer(o.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ue,o.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ue]);const k=s.get(A[Ue]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Ie.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ue,o.TEXTURE_2D,k,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&v){const A=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[A])}}}function wt(I){return Math.min(l.maxSamples,I.samples)}function Re(I){const A=s.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ct(I){const A=d.render.frame;_.get(I)!==A&&(_.set(I,A),I.update())}function et(I,A){const ae=I.colorSpace,Ae=I.format,Me=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||ae!==zu&&ae!==Mr&&(Pt.getTransfer(ae)===$t?(Ae!==ca||Me!==Di)&&dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",ae)),A}function st(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(m.width=I.naturalWidth||I.width,m.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(m.width=I.displayWidth,m.height=I.displayHeight):(m.width=I.width,m.height=I.height),m}this.allocateTextureUnit=qe,this.resetTextureUnits=oe,this.getTextureUnits=ge,this.setTextureUnits=Ge,this.setTexture2D=J,this.setTexture2DArray=se,this.setTexture3D=ve,this.setTextureCube=be,this.rebindTextures=Dt,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=ln,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=Re,this.dispose=Z}function xC(o,t){function i(s,l=Mr){let f;const d=Pt.getTransfer(l);if(s===Di)return o.UNSIGNED_BYTE;if(s===Kp)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Zp)return o.UNSIGNED_SHORT_5_5_5_1;if(s===K_)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===Z_)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===W_)return o.BYTE;if(s===Y_)return o.SHORT;if(s===wl)return o.UNSIGNED_SHORT;if(s===Yp)return o.INT;if(s===fa)return o.UNSIGNED_INT;if(s===la)return o.FLOAT;if(s===da)return o.HALF_FLOAT;if(s===Q_)return o.ALPHA;if(s===J_)return o.RGB;if(s===ca)return o.RGBA;if(s===Ar)return o.DEPTH_COMPONENT;if(s===Tr)return o.DEPTH_STENCIL;if(s===$_)return o.RED;if(s===Qp)return o.RED_INTEGER;if(s===ns)return o.RG;if(s===Jp)return o.RG_INTEGER;if(s===$p)return o.RGBA_INTEGER;if(s===Cu||s===Ru||s===Nu||s===Du)if(d===$t)if(f=t.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===Cu)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Ru)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Nu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Du)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=t.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===Cu)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Ru)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Nu)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Du)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===up||s===fp||s===dp||s===hp)if(f=t.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===up)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===fp)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===dp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===hp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===pp||s===mp||s===gp||s===vp||s===xp||s===Bu||s===_p)if(f=t.get("WEBGL_compressed_texture_etc"),f!==null){if(s===pp||s===mp)return d===$t?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===gp)return d===$t?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC;if(s===vp)return f.COMPRESSED_R11_EAC;if(s===xp)return f.COMPRESSED_SIGNED_R11_EAC;if(s===Bu)return f.COMPRESSED_RG11_EAC;if(s===_p)return f.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===yp||s===Sp||s===bp||s===Mp||s===Ep||s===Tp||s===Ap||s===wp||s===Cp||s===Rp||s===Np||s===Dp||s===Lp||s===Up)if(f=t.get("WEBGL_compressed_texture_astc"),f!==null){if(s===yp)return d===$t?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Sp)return d===$t?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===bp)return d===$t?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Mp)return d===$t?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Ep)return d===$t?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Tp)return d===$t?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Ap)return d===$t?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===wp)return d===$t?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Cp)return d===$t?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Rp)return d===$t?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Np)return d===$t?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Dp)return d===$t?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Lp)return d===$t?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Up)return d===$t?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Op||s===Pp||s===Ip)if(f=t.get("EXT_texture_compression_bptc"),f!==null){if(s===Op)return d===$t?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Pp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Ip)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Bp||s===Fp||s===Fu||s===zp)if(f=t.get("EXT_texture_compression_rgtc"),f!==null){if(s===Bp)return f.COMPRESSED_RED_RGTC1_EXT;if(s===Fp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Fu)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===zp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===mo?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const _C=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yC=`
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

}`;class SC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i){if(this.texture===null){const s=new dy(t.texture);(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,s=new za({vertexShader:_C,fragmentShader:yC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new wr(new Ll(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class bC extends as{constructor(t,i){super();const s=this;let l=null,f=1,d=null,p="local-floor",v=1,m=null,_=null,g=null,y=null,b=null,T=null;const D=typeof XRWebGLBinding<"u",S=new SC,M={},L=i.getContextAttributes();let z=null,O=null;const F=[],P=[],E=new Ht;let N=null,te=null;const j=new sa;j.viewport=new vn;const K=new sa;K.viewport=new vn;const G=[j,K],V=new OT;let U=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(R){let J=F[R];return J===void 0&&(J=new Ih,F[R]=J),J.getTargetRaySpace()},this.getControllerGrip=function(R){let J=F[R];return J===void 0&&(J=new Ih,F[R]=J),J.getGripSpace()},this.getHand=function(R){let J=F[R];return J===void 0&&(J=new Ih,F[R]=J),J.getHandSpace()};function W(R){const J=P.indexOf(R.inputSource);if(J===-1)return;const se=F[J];se!==void 0&&(se.update(R.inputSource,R.frame,m||d),se.dispatchEvent({type:R.type,data:R.inputSource}))}function H(){l.removeEventListener("select",W),l.removeEventListener("selectstart",W),l.removeEventListener("selectend",W),l.removeEventListener("squeeze",W),l.removeEventListener("squeezestart",W),l.removeEventListener("squeezeend",W),l.removeEventListener("end",H),l.removeEventListener("inputsourceschange",ue);for(let R=0;R<F.length;R++){const J=P[R];J!==null&&(P[R]=null,F[R].disconnect(J))}U=null,Z=null,S.reset();for(const R in M)delete M[R];if(t.setRenderTarget(z),b=null,y=null,g=null,l=null,O=null,qe.stop(),s.isPresenting=!1,t.setPixelRatio(N),t.setSize(E.width,E.height,!1),te!==null){const R=te.camera;R.fov=te.fov,R.zoom=te.zoom,R.updateProjectionMatrix(),te=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(R){f=R,s.isPresenting===!0&&dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(R){p=R,s.isPresenting===!0&&dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||d},this.setReferenceSpace=function(R){m=R},this.getBaseLayer=function(){return y!==null?y:b},this.getBinding=function(){return g===null&&D&&(g=new XRWebGLBinding(l,i)),g},this.getFrame=function(){return T},this.getSession=function(){return l},this.setSession=async function(R){if(l=R,l!==null){if(z=t.getRenderTarget(),l.addEventListener("select",W),l.addEventListener("selectstart",W),l.addEventListener("selectend",W),l.addEventListener("squeeze",W),l.addEventListener("squeezestart",W),l.addEventListener("squeezeend",W),l.addEventListener("end",H),l.addEventListener("inputsourceschange",ue),L.xrCompatible!==!0&&await i.makeXRCompatible(),N=t.getPixelRatio(),t.getSize(E),D&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,ve=null,be=null;L.depth&&(be=L.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,se=L.stencil?Tr:Ar,ve=L.stencil?mo:fa);const we={colorFormat:i.RGBA8,depthFormat:be,scaleFactor:f};g=this.getBinding(),y=g.createProjectionLayer(we),l.updateRenderState({layers:[y]}),t.setPixelRatio(1),t.setSize(y.textureWidth,y.textureHeight,!1),O=new ua(y.textureWidth,y.textureHeight,{format:ca,type:Di,depthTexture:new go(y.textureWidth,y.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:L.stencil,colorSpace:t.outputColorSpace,samples:L.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1,storeMultisampledDepthBuffer:y.ignoreDepthValues===!1,storeMultisampledStencilBuffer:y.ignoreDepthValues===!1})}else{const se={antialias:L.antialias,alpha:!0,depth:L.depth,stencil:L.stencil,framebufferScaleFactor:f};b=new XRWebGLLayer(l,i,se),l.updateRenderState({baseLayer:b}),t.setPixelRatio(1),t.setSize(b.framebufferWidth,b.framebufferHeight,!1),O=new ua(b.framebufferWidth,b.framebufferHeight,{format:ca,type:Di,colorSpace:t.outputColorSpace,stencilBuffer:L.stencil,resolveDepthBuffer:b.ignoreDepthValues===!1,resolveStencilBuffer:b.ignoreDepthValues===!1,storeMultisampledDepthBuffer:b.ignoreDepthValues===!1,storeMultisampledStencilBuffer:b.ignoreDepthValues===!1})}O.isXRRenderTarget=!0,this.setFoveation(v),m=null,d=await l.requestReferenceSpace(p),qe.setContext(l),qe.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function ue(R){for(let J=0;J<R.removed.length;J++){const se=R.removed[J],ve=P.indexOf(se);ve>=0&&(P[ve]=null,F[ve].disconnect(se))}for(let J=0;J<R.added.length;J++){const se=R.added[J];let ve=P.indexOf(se);if(ve===-1){for(let we=0;we<F.length;we++)if(we>=P.length){P.push(se),ve=we;break}else if(P[we]===null){P[we]=se,ve=we;break}if(ve===-1)break}const be=F[ve];be&&be.connect(se)}}function ne(R,J){J===null?R.matrixWorld.copy(R.matrix):R.matrixWorld.multiplyMatrices(J.matrixWorld,R.matrix),R.matrixWorldInverse.copy(R.matrixWorld).invert()}this.updateCamera=function(R){if(l===null)return;let J=R.near,se=R.far;S.texture!==null&&(S.depthNear>0&&(J=S.depthNear),S.depthFar>0&&(se=S.depthFar)),V.near=K.near=j.near=J,V.far=K.far=j.far=se,(U!==V.near||Z!==V.far)&&(l.updateRenderState({depthNear:V.near,depthFar:V.far}),U=V.near,Z=V.far),V.layers.mask=R.layers.mask|6,j.layers.mask=V.layers.mask&-5,K.layers.mask=V.layers.mask&-3;const ve=R.parent,be=V.cameras;ne(V,ve);for(let we=0;we<be.length;we++)ne(be[we],ve);V.projectionMatrix.copy(j.projectionMatrix),V.projectionMatrixInverse.copy(j.projectionMatrixInverse),te===null&&R.isPerspectiveCamera&&(te={camera:R,fov:R.fov,zoom:R.zoom}),oe(R,V,ve)};function oe(R,J,se){se===null?R.matrix.copy(J.matrixWorld):(R.matrix.copy(se.matrixWorld),R.matrix.invert(),R.matrix.multiply(J.matrixWorld)),R.matrix.decompose(R.position,R.quaternion,R.scale),R.updateMatrixWorld(!0),R.projectionMatrix.copy(J.projectionMatrix),R.projectionMatrixInverse.copy(J.projectionMatrixInverse),R.isPerspectiveCamera&&(R.fov=kp*2*Math.atan(1/R.projectionMatrix.elements[5]),R.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(y===null&&b===null))return v},this.setFoveation=function(R){v=R,y!==null&&(y.fixedFoveation=R),b!==null&&b.fixedFoveation!==void 0&&(b.fixedFoveation=R)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(V)},this.getCameraTexture=function(R){return M[R]};let ge=null;function Ge(R,J){if(_=J.getViewerPose(m||d),T=J,_!==null){const se=_.views;b!==null&&(t.setRenderTargetFramebuffer(O,b.framebuffer),t.setRenderTarget(O));let ve=!1;se.length!==V.cameras.length&&(V.cameras.length=0,ve=!0);for(let Ee=0;Ee<se.length;Ee++){const ze=se[Ee];let vt=null;if(b!==null)vt=b.getViewport(ze);else{const an=g.getViewSubImage(y,ze);vt=an.viewport,Ee===0&&(t.setRenderTargetTextures(O,an.colorTexture,an.depthStencilTexture),t.setRenderTarget(O))}let ut=G[Ee];ut===void 0&&(ut=new sa,ut.layers.enable(Ee),ut.viewport=new vn,G[Ee]=ut),ut.matrix.fromArray(ze.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(ze.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(vt.x,vt.y,vt.width,vt.height),Ee===0&&(V.matrix.copy(ut.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),ve===!0&&V.cameras.push(ut)}const be=l.enabledFeatures;if(be&&be.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&D){g=s.getBinding();const Ee=g.getDepthInformation(se[0]);Ee&&Ee.isValid&&Ee.texture&&S.init(Ee,l.renderState)}if(be&&be.includes("camera-access")&&D){t.state.unbindTexture(),g=s.getBinding();for(let Ee=0;Ee<se.length;Ee++){const ze=se[Ee].camera;if(ze){let vt=M[ze];vt||(vt=new dy,M[ze]=vt);const ut=g.getCameraImage(ze);vt.sourceTexture=ut}}}}for(let se=0;se<F.length;se++){const ve=P[se],be=F[se];ve!==null&&be!==void 0&&be.update(ve,J,m||d)}ge&&ge(R,J),J.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:J}),T=null}const qe=new gy;qe.setAnimationLoop(Ge),this.setAnimationLoop=function(R){ge=R},this.dispose=function(){}}}const MC=new xn,Ay=new ht;Ay.set(-1,0,0,0,1,0,0,0,1);function EC(o,t){function i(S,M){S.matrixAutoUpdate===!0&&S.updateMatrix(),M.value.copy(S.matrix)}function s(S,M){M.color.getRGB(S.fogColor.value,hy(o)),M.isFog?(S.fogNear.value=M.near,S.fogFar.value=M.far):M.isFogExp2&&(S.fogDensity.value=M.density)}function l(S,M,L,z,O){M.isNodeMaterial?M.uniformsNeedUpdate=!1:M.isMeshBasicMaterial?f(S,M):M.isMeshLambertMaterial?(f(S,M),M.envMap&&(S.envMapIntensity.value=M.envMapIntensity)):M.isMeshToonMaterial?(f(S,M),g(S,M)):M.isMeshPhongMaterial?(f(S,M),_(S,M),M.envMap&&(S.envMapIntensity.value=M.envMapIntensity)):M.isMeshStandardMaterial?(f(S,M),y(S,M),M.isMeshPhysicalMaterial&&b(S,M,O)):M.isMeshMatcapMaterial?(f(S,M),T(S,M)):M.isMeshDepthMaterial?f(S,M):M.isMeshDistanceMaterial?(f(S,M),D(S,M)):M.isMeshNormalMaterial?f(S,M):M.isLineBasicMaterial?(d(S,M),M.isLineDashedMaterial&&p(S,M)):M.isPointsMaterial?v(S,M,L,z):M.isSpriteMaterial?m(S,M):M.isShadowMaterial?(S.color.value.copy(M.color),S.opacity.value=M.opacity):M.isShaderMaterial&&(M.uniformsNeedUpdate=!1)}function f(S,M){S.opacity.value=M.opacity,M.color&&S.diffuse.value.copy(M.color),M.emissive&&S.emissive.value.copy(M.emissive).multiplyScalar(M.emissiveIntensity),M.map&&(S.map.value=M.map,i(M.map,S.mapTransform)),M.alphaMap&&(S.alphaMap.value=M.alphaMap,i(M.alphaMap,S.alphaMapTransform)),M.bumpMap&&(S.bumpMap.value=M.bumpMap,i(M.bumpMap,S.bumpMapTransform),S.bumpScale.value=M.bumpScale,M.side===ri&&(S.bumpScale.value*=-1)),M.normalMap&&(S.normalMap.value=M.normalMap,i(M.normalMap,S.normalMapTransform),S.normalScale.value.copy(M.normalScale),M.side===ri&&S.normalScale.value.negate()),M.displacementMap&&(S.displacementMap.value=M.displacementMap,i(M.displacementMap,S.displacementMapTransform),S.displacementScale.value=M.displacementScale,S.displacementBias.value=M.displacementBias),M.emissiveMap&&(S.emissiveMap.value=M.emissiveMap,i(M.emissiveMap,S.emissiveMapTransform)),M.specularMap&&(S.specularMap.value=M.specularMap,i(M.specularMap,S.specularMapTransform)),M.alphaTest>0&&(S.alphaTest.value=M.alphaTest);const L=t.get(M),z=L.envMap,O=L.envMapRotation;z&&(S.envMap.value=z,S.envMapRotation.value.setFromMatrix4(MC.makeRotationFromEuler(O)).transpose(),z.isCubeTexture&&z.isRenderTargetTexture===!1&&S.envMapRotation.value.premultiply(Ay),S.reflectivity.value=M.reflectivity,S.ior.value=M.ior,S.refractionRatio.value=M.refractionRatio),M.lightMap&&(S.lightMap.value=M.lightMap,S.lightMapIntensity.value=M.lightMapIntensity,i(M.lightMap,S.lightMapTransform)),M.aoMap&&(S.aoMap.value=M.aoMap,S.aoMapIntensity.value=M.aoMapIntensity,i(M.aoMap,S.aoMapTransform))}function d(S,M){S.diffuse.value.copy(M.color),S.opacity.value=M.opacity,M.map&&(S.map.value=M.map,i(M.map,S.mapTransform))}function p(S,M){S.dashSize.value=M.dashSize,S.totalSize.value=M.dashSize+M.gapSize,S.scale.value=M.scale}function v(S,M,L,z){S.diffuse.value.copy(M.color),S.opacity.value=M.opacity,S.size.value=M.size*L,S.scale.value=z*.5,M.map&&(S.map.value=M.map,i(M.map,S.uvTransform)),M.alphaMap&&(S.alphaMap.value=M.alphaMap,i(M.alphaMap,S.alphaMapTransform)),M.alphaTest>0&&(S.alphaTest.value=M.alphaTest)}function m(S,M){S.diffuse.value.copy(M.color),S.opacity.value=M.opacity,S.rotation.value=M.rotation,M.map&&(S.map.value=M.map,i(M.map,S.mapTransform)),M.alphaMap&&(S.alphaMap.value=M.alphaMap,i(M.alphaMap,S.alphaMapTransform)),M.alphaTest>0&&(S.alphaTest.value=M.alphaTest)}function _(S,M){S.specular.value.copy(M.specular),S.shininess.value=Math.max(M.shininess,1e-4)}function g(S,M){M.gradientMap&&(S.gradientMap.value=M.gradientMap)}function y(S,M){S.metalness.value=M.metalness,M.metalnessMap&&(S.metalnessMap.value=M.metalnessMap,i(M.metalnessMap,S.metalnessMapTransform)),S.roughness.value=M.roughness,M.roughnessMap&&(S.roughnessMap.value=M.roughnessMap,i(M.roughnessMap,S.roughnessMapTransform)),M.envMap&&(S.envMapIntensity.value=M.envMapIntensity)}function b(S,M,L){S.ior.value=M.ior,M.diffuseRoughness>0&&(S.diffuseRoughness.value=M.diffuseRoughness,M.diffuseRoughnessMap&&(S.diffuseRoughnessMap.value=M.diffuseRoughnessMap,i(M.diffuseRoughnessMap,S.diffuseRoughnessMapTransform))),M.sheen>0&&(S.sheenColor.value.copy(M.sheenColor).multiplyScalar(M.sheen),S.sheenRoughness.value=M.sheenRoughness,M.sheenColorMap&&(S.sheenColorMap.value=M.sheenColorMap,i(M.sheenColorMap,S.sheenColorMapTransform)),M.sheenRoughnessMap&&(S.sheenRoughnessMap.value=M.sheenRoughnessMap,i(M.sheenRoughnessMap,S.sheenRoughnessMapTransform))),M.clearcoat>0&&(S.clearcoat.value=M.clearcoat,S.clearcoatRoughness.value=M.clearcoatRoughness,M.clearcoatMap&&(S.clearcoatMap.value=M.clearcoatMap,i(M.clearcoatMap,S.clearcoatMapTransform)),M.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=M.clearcoatRoughnessMap,i(M.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),M.clearcoatNormalMap&&(S.clearcoatNormalMap.value=M.clearcoatNormalMap,i(M.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(M.clearcoatNormalScale),M.side===ri&&S.clearcoatNormalScale.value.negate())),M.dispersion>0&&(S.dispersion.value=M.dispersion),M.retroreflectivity>0&&(S.retroreflectivity.value=M.retroreflectivity),M.iridescence>0&&(S.iridescence.value=M.iridescence,S.iridescenceIOR.value=M.iridescenceIOR,S.iridescenceThicknessMinimum.value=M.iridescenceThicknessMinimum,S.iridescenceThicknessMaximum.value=M.iridescenceThicknessMaximum,M.iridescenceMap&&(S.iridescenceMap.value=M.iridescenceMap,i(M.iridescenceMap,S.iridescenceMapTransform)),M.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=M.iridescenceThicknessMap,i(M.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),M.transmission>0&&(S.transmission.value=M.transmission,S.transmissionSamplerMap.value=L.texture,S.transmissionSamplerSize.value.set(L.width,L.height),M.transmissionMap&&(S.transmissionMap.value=M.transmissionMap,i(M.transmissionMap,S.transmissionMapTransform)),S.thickness.value=M.thickness,M.thicknessMap&&(S.thicknessMap.value=M.thicknessMap,i(M.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=M.attenuationDistance,S.attenuationColor.value.copy(M.attenuationColor)),M.anisotropy>0&&(S.anisotropyVector.value.set(M.anisotropy*Math.cos(M.anisotropyRotation),M.anisotropy*Math.sin(M.anisotropyRotation)),M.anisotropyMap&&(S.anisotropyMap.value=M.anisotropyMap,i(M.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=M.specularIntensity,S.specularColor.value.copy(M.specularColor),M.specularColorMap&&(S.specularColorMap.value=M.specularColorMap,i(M.specularColorMap,S.specularColorMapTransform)),M.specularIntensityMap&&(S.specularIntensityMap.value=M.specularIntensityMap,i(M.specularIntensityMap,S.specularIntensityMapTransform))}function T(S,M){M.matcap&&(S.matcap.value=M.matcap)}function D(S,M){const L=t.get(M).light;S.referencePosition.value.setFromMatrixPosition(L.matrixWorld),S.nearDistance.value=L.shadow.camera.near,S.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function TC(o,t,i,s){let l={},f={};function d(L,z){const O=z.program;s.uniformBlockBinding(L,O,l[L.id])}function p(L,z){let O=l[L.id];O===void 0&&(T(L),O=v(L),l[L.id]=O,L.addEventListener("dispose",S));const F=z.program;s.updateUBOMapping(L,F);const P=t.render.frame;f[L.id]!==P&&(m(L),f[L.id]=P)}function v(L){const z=o.createBuffer(),O=L.__size,F=L.usage;return o.bindBuffer(o.UNIFORM_BUFFER,z),o.bufferData(o.UNIFORM_BUFFER,O,F),o.bindBuffer(o.UNIFORM_BUFFER,null),z}function m(L){const z=l[L.id],O=L.uniforms,F=L.__cache;o.bindBuffer(o.UNIFORM_BUFFER,z);for(let P=0,E=O.length;P<E;P++){const N=O[P];if(Array.isArray(N))for(let te=0,j=N.length;te<j;te++)_(N[te],P,te,F);else _(N,P,0,F)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function _(L,z,O,F){if(y(L,z,O,F)===!0){const P=L.__offset,E=L.value;if(Array.isArray(E)){let N=0;for(let te=0;te<E.length;te++){const j=E[te],K=D(j,!0);g(j,L.__data,N),N+=K.storage/Float32Array.BYTES_PER_ELEMENT}}else g(E,L.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,P,L.__data)}}function g(L,z,O){typeof L=="number"||typeof L=="boolean"?z[O]=L:L.isMatrix3?(z[O]=L.elements[0],z[O+1]=L.elements[1],z[O+2]=L.elements[2],z[O+3]=0,z[O+4]=L.elements[3],z[O+5]=L.elements[4],z[O+6]=L.elements[5],z[O+7]=0,z[O+8]=L.elements[6],z[O+9]=L.elements[7],z[O+10]=L.elements[8],z[O+11]=0):ArrayBuffer.isView(L)?z.set(L.subarray(0,z.length-O),O):L.toArray(z,O)}function y(L,z,O,F){const P=L.value,E=z+"_"+O;if(Array.isArray(P)){F[E]===void 0&&(F[E]=[]);const N=F[E];let te=!1;for(let j=0;j<P.length;j++)b(P[j],N,j)===!0&&(te=!0);return te}return b(P,F,E)}function b(L,z,O){if(z[O]===void 0)return typeof L=="number"||typeof L=="boolean"?z[O]=L:ArrayBuffer.isView(L)?z[O]=L.slice():z[O]=L.clone(),!0;{const F=z[O];if(typeof L=="number"||typeof L=="boolean"){if(F!==L)return z[O]=L,!0}else{if(ArrayBuffer.isView(L))return!0;if(F.equals(L)===!1)return F.copy(L),!0}}return!1}function T(L){const z=L.uniforms;let O=0;const F=16;for(let E=0,N=z.length;E<N;E++){const te=Array.isArray(z[E])?z[E]:[z[E]];for(let j=0,K=te.length;j<K;j++){const G=te[j],V=Array.isArray(G.value)?G.value:[G.value],U=Array.isArray(z[E])||Array.isArray(G.value);let Z=O;for(let H=0,ue=V.length;H<ue;H++){const ne=V[H],oe=D(ne,U),ge=O%F,Ge=ge%oe.boundary,qe=ge+Ge;O+=Ge,qe!==0&&F-qe<oe.storage&&(O+=F-qe),H===0&&(Z=O),O+=oe.storage}const W=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new W((O-Z)/Float32Array.BYTES_PER_ELEMENT),G.__offset=Z}}const P=O%F;return P>0&&(O+=F-P),L.__size=O,L.__cache={},this}function D(L,z){const O={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(O.boundary=4,O.storage=4):L.isVector2?(O.boundary=8,O.storage=8):L.isVector3||L.isColor?(O.boundary=16,O.storage=12):L.isVector4?(O.boundary=16,O.storage=16):L.isMatrix3?(O.boundary=16,O.storage=48):L.isMatrix4?(O.boundary=16,O.storage=64):L.isTexture?dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(L)?(O.boundary=16,O.storage=L.byteLength):dt("WebGLRenderer: Unsupported uniform value type.",L),z===!0&&(O.boundary=16,O.storage=Math.ceil(O.storage/16)*16),O}function S(L){const z=L.target;z.removeEventListener("dispose",S),o.deleteBuffer(l[z.id]),delete l[z.id],delete f[z.id]}function M(){for(const L in l)o.deleteBuffer(l[L]);l={},f={}}return{bind:d,update:p,dispose:M}}const AC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let aa=null;function wC(){return aa===null&&(aa=new MT(AC,16,16,ns,da),aa.name="DFG_LUT",aa.minFilter=ai,aa.magFilter=ai,aa.wrapS=Pa,aa.wrapT=Pa,aa.generateMipmaps=!1,aa.needsUpdate=!0),aa}class CC{constructor(t={}){const{canvas:i=YE(),context:s=null,depth:l=!0,stencil:f=!1,alpha:d=!1,antialias:p=!1,premultipliedAlpha:v=!0,preserveDrawingBuffer:m=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:y=!1,outputBufferType:b=Di}=t;this.isWebGLRenderer=!0;let T;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");T=s.getContextAttributes().alpha}else T=d;const D=b,S=new Set([$p,Jp,Qp]),M=new Set([Di,fa,wl,mo,Kp,Zp]),L=new Uint32Array(4),z=new Int32Array(4),O={textures:[],min:[],max:[],resolution:[]};let F=null,P=null;const E=[],N=[];let te=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ia,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const j=this;let K=!1,G=null,V=null,U=null,Z=null;this._outputColorSpace=Ni;let W=0,H=0,ue=null,ne=-1,oe=null;const ge=new vn,Ge=new vn;let qe=null;const R=new Wt(0);let J=0,se=i.width,ve=i.height,be=1,we=null,nt=null;const Ee=new vn(0,0,se,ve),ze=new vn(0,0,se,ve);let vt=!1;const ut=new Vu,an=new nm;let kt=!1,Bt=!1;const rt=new xn,At=new he,Gt=new vn,ln={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Dt=!1;function yt(){return ue===null?be:1}let Y=s;function en(C,X){return i.getContext(C,X)}let Tt,wt,Re,Ct,et,st,I,A,ae,Ae,Me,Le,Ie,pe,_e,Ue,k,xe,me,Oe,Ce,Pe,$e;try{const C={alpha:!0,depth:l,stencil:f,antialias:p,premultipliedAlpha:v,preserveDrawingBuffer:m,powerPreference:_,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Wp}`),i.addEventListener("webglcontextlost",Ye,!1),i.addEventListener("webglcontextrestored",pt,!1),i.addEventListener("webglcontextcreationerror",Ve,!1),Y===null){const X="webgl2";if(Y=en(X,C),Y===null)throw en(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}at()}catch(C){throw i.removeEventListener("webglcontextlost",Ye,!1),i.removeEventListener("webglcontextrestored",pt,!1),i.removeEventListener("webglcontextcreationerror",Ve,!1),qt("WebGLRenderer: "+C.message),C}function at(){Tt=new Dw(Y),Tt.init(),Ce=new xC(Y,Tt),wt=new yw(Y,Tt,t,Ce),Re=new gC(Y,Tt),wt.reversedDepthBuffer&&y&&Re.buffers.depth.setReversed(!0),V=Y.createFramebuffer(),U=Y.createFramebuffer(),Z=Y.createFramebuffer(),Ct=new Ow(Y),et=new nC,st=new vC(Y,Tt,Re,et,wt,Ce,Ct),I=new Nw(j),A=new IT(Y),Pe=new xw(Y,A),ae=new Lw(Y,A,Ct,Pe),Ae=new Iw(Y,ae,A,Pe,Ct),xe=new Pw(Y,wt,st),_e=new Sw(et),Me=new tC(j,I,Tt,wt,Pe,_e),Le=new EC(j,et),Ie=new aC,pe=new uC(Tt),k=new vw(j,I,Re,Ae,T,v),Ue=new mC(j,Ae,wt),$e=new TC(Y,Ct,wt,Re),me=new _w(Y,Tt,Ct),Oe=new Uw(Y,Tt,Ct),Ct.programs=Me.programs,j.capabilities=wt,j.extensions=Tt,j.properties=et,j.renderLists=Ie,j.shadowMap=Ue,j.state=Re,j.info=Ct}D!==Di&&(te=new Fw(D,i.width,i.height,p,l,f));const Te=new bC(j,Y);this.xr=Te,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){const C=Tt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Tt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(C){C!==void 0&&(be=C,this.setSize(se,ve,!1))},this.getSize=function(C){return C.set(se,ve)},this.setSize=function(C,X,de=!0){if(Te.isPresenting){dt("WebGLRenderer: Can't change size while VR device is presenting.");return}se=C,ve=X,i.width=Math.floor(C*be),i.height=Math.floor(X*be),de===!0&&(i.style.width=C+"px",i.style.height=X+"px"),te!==null&&te.setSize(i.width,i.height),this.setViewport(0,0,C,X)},this.getDrawingBufferSize=function(C){return C.set(se*be,ve*be).floor()},this.setDrawingBufferSize=function(C,X,de){se=C,ve=X,be=de,i.width=Math.floor(C*de),i.height=Math.floor(X*de),this.setViewport(0,0,C,X)},this.setEffects=function(C){if(D===Di){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let X=0;X<C.length;X++)if(C[X].isOutputPass===!0){dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}te.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(ge)},this.getViewport=function(C){return C.copy(Ee)},this.setViewport=function(C,X,de,re){C.isVector4?Ee.set(C.x,C.y,C.z,C.w):Ee.set(C,X,de,re),Re.viewport(ge.copy(Ee).multiplyScalar(yt()).round())},this.getScissor=function(C){return C.copy(ze)},this.setScissor=function(C,X,de,re){C.isVector4?ze.set(C.x,C.y,C.z,C.w):ze.set(C,X,de,re),Re.scissor(Ge.copy(ze).multiplyScalar(yt()).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(C){Re.setScissorTest(vt=C)},this.setOpaqueSort=function(C){we=C},this.setTransparentSort=function(C){nt=C},this.getClearColor=function(C){return C.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(C=!0,X=!0,de=!0){let re=0;if(C){let le=!1;if(ue!==null){const Ne=ue.texture.format;le=S.has(Ne)}if(le){const Ne=ue.texture.type,We=M.has(Ne),De=k.getClearColor(),ke=k.getClearAlpha(),Ze=De.r,ot=De.g,mt=De.b;We?(L[0]=Ze,L[1]=ot,L[2]=mt,L[3]=ke,Y.clearBufferuiv(Y.COLOR,0,L)):(z[0]=Ze,z[1]=ot,z[2]=mt,z[3]=ke,Y.clearBufferiv(Y.COLOR,0,z))}else re|=Y.COLOR_BUFFER_BIT}X&&(re|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),de&&(re|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),re!==0&&Y.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),G=C},this.dispose=function(){i.removeEventListener("webglcontextlost",Ye,!1),i.removeEventListener("webglcontextrestored",pt,!1),i.removeEventListener("webglcontextcreationerror",Ve,!1),k.dispose(),Ie.dispose(),pe.dispose(),st.dispose(),et.dispose(),I.dispose(),Ae.dispose(),ae.dispose(),Pe.dispose(),$e.dispose(),Me.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",Ha),Te.removeEventListener("sessionend",yo),ha.stop()};function Ye(C){C.preventDefault(),Bx("WebGLRenderer: Context Lost."),K=!0}function pt(){Bx("WebGLRenderer: Context Restored."),K=!1;const C=Ct.autoReset,X=Ue.enabled,de=Ue.autoUpdate,re=Ue.needsUpdate,le=Ue.type;at(),Ct.autoReset=C,Ue.enabled=X,Ue.autoUpdate=de,Ue.needsUpdate=re,Ue.type=le}function Ve(C){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Vt(C){const X=C.target;X.removeEventListener("dispose",Vt),un(X)}function un(C){oi(C),et.remove(C)}function oi(C){const X=et.get(C).programs;X!==void 0&&(X.forEach(function(de){Me.releaseProgram(de)}),C.isShaderMaterial&&Me.releaseShaderCache(C))}this.renderBufferDirect=function(C,X,de,re,le,Ne){X===null&&(X=ln);const We=le.isMesh&&le.matrixWorld.determinantAffine()<0,De=Ol(C,X,de,re,le);Re.setMaterial(re,We);let ke=de.index,Ze=1;if(re.wireframe===!0){if(ke=ae.getWireframeAttribute(de),ke===void 0)return;Ze=2}const ot=de.drawRange,mt=de.attributes.position;let Fe=ot.start*Ze,bt=(ot.start+ot.count)*Ze;Ne!==null&&(Fe=Math.max(Fe,Ne.start*Ze),bt=Math.min(bt,(Ne.start+Ne.count)*Ze)),ke!==null?(Fe=Math.max(Fe,0),bt=Math.min(bt,ke.count)):mt!=null&&(Fe=Math.max(Fe,0),bt=Math.min(bt,mt.count));const fn=bt-Fe;if(fn<0||fn===1/0)return;Pe.setup(le,re,De,de,ke);let Kt,Ot=me;if(ke!==null&&(Kt=A.get(ke),Ot=Oe,Ot.setIndex(Kt)),le.isMesh)re.wireframe===!0?(Re.setLineWidth(re.wireframeLinewidth*yt()),Ot.setMode(Y.LINES)):Ot.setMode(Y.TRIANGLES);else if(le.isLine){let dn=re.linewidth;dn===void 0&&(dn=1),Re.setLineWidth(dn*yt()),le.isLineSegments?Ot.setMode(Y.LINES):le.isLineLoop?Ot.setMode(Y.LINE_LOOP):Ot.setMode(Y.LINE_STRIP)}else le.isPoints?Ot.setMode(Y.POINTS):le.isSprite&&Ot.setMode(Y.TRIANGLES);if(le.isBatchedMesh)if(Tt.get("WEBGL_multi_draw"))Ot.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else{const dn=le._multiDrawStarts,Qe=le._multiDrawCounts,Nn=le._multiDrawCount,Ft=ke?A.get(ke).bytesPerElement:1,pa=et.get(re).currentProgram.getUniforms();for(let ct=0;ct<Nn;ct++)pa.setValue(Y,"_gl_DrawID",ct),Ot.render(dn[ct]/Ft,Qe[ct])}else if(le.isInstancedMesh)Ot.renderInstances(Fe,fn,le.count);else if(de.isInstancedBufferGeometry){const dn=de._maxInstanceCount!==void 0?de._maxInstanceCount:1/0,Qe=Math.min(de.instanceCount,dn);Ot.renderInstances(Fe,fn,Qe)}else Ot.render(Fe,fn)};function Cr(C,X,de,re){G!==null&&C.isNodeMaterial&&G.setObject(re,C),kt===!0&&_e.setState(C,de,!1),C.transparent===!0&&C.side===Oa&&C.forceSinglePass===!1?(C.side=ri,C.needsUpdate=!0,Va(C,X,re),C.side=ts,C.needsUpdate=!0,Va(C,X,re),C.side=Oa):Va(C,X,re)}this.compile=function(C,X,de=null){de===null&&(de=C),G!==null&&G.renderStart(C,X,de),P=pe.get(de),P.init(X),N.push(P),de.traverseVisible(function(le){le.isLight&&le.layers.test(X.layers)&&(P.pushLight(le),le.castShadow&&P.pushShadow(le))}),C!==de&&C.traverseVisible(function(le){le.isLight&&le.layers.test(X.layers)&&(P.pushLight(le),le.castShadow&&P.pushShadow(le))}),P.setupLights(),G!==null&&G.updateLights(P.state.lightsArray),Bt=this.localClippingEnabled,kt=_e.init(this.clippingPlanes,Bt),kt===!0&&_e.setGlobalState(this.clippingPlanes,X),G!==null&&Ue.render(P.state.shadowsArray,de,X);const re=new Set;return C.traverse(function(le){if(!(le.isMesh||le.isPoints||le.isLine||le.isSprite))return;const Ne=le.material;if(Ne)if(Array.isArray(Ne))for(let We=0;We<Ne.length;We++){const De=Ne[We];Cr(De,de,X,le),re.add(De)}else Cr(Ne,de,X,le),re.add(Ne)}),P=N.pop(),G!==null&&G.renderEnd(),re},this.compileAsync=function(C,X,de=null){const re=this.compile(C,X,de);return new Promise(le=>{function Ne(){if(re.forEach(function(We){const ke=et.get(We).currentProgram;(ke===void 0||ke.isReady())&&re.delete(We)}),re.size===0){le(C);return}setTimeout(Ne,10)}Tt.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let Ui=null;function rs(C){Ui&&Ui(C)}function Ha(){ha.stop()}function yo(){ha.start()}const ha=new gy;ha.setAnimationLoop(rs),typeof self<"u"&&ha.setContext(self),this.setAnimationLoop=function(C){Ui=C,Te.setAnimationLoop(C),C===null?ha.stop():ha.start()},Te.addEventListener("sessionstart",Ha),Te.addEventListener("sessionend",yo),this.render=function(C,X){if(X!==void 0&&X.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(K===!0)return;G!==null&&G.renderStart(C,X);const de=Te.enabled===!0&&Te.isPresenting===!0,re=te!==null&&(ue===null||de)&&te.begin(j,ue);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(te===null||te.isCompositing()===!1)&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(X),X=Te.getCamera()),C.isScene===!0&&C.onBeforeRender(j,C,X,ue),P=pe.get(C,N.length),P.init(X),P.state.textureUnits=st.getTextureUnits(),N.push(P),rt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?an.setFromArrayCamera(X):ut.setFromProjectionMatrix(rt,Xi,X.reversedDepth),Bt=this.localClippingEnabled,kt=_e.init(this.clippingPlanes,Bt),F=Ie.get(C,E.length),F.init(),E.push(F),this.info.render.frame++,Te.enabled===!0&&Te.isPresenting===!0){const We=j.xr.getDepthSensingMesh();We!==null&&ss(We,X,-1/0,j.sortObjects)}ss(C,X,0,j.sortObjects),F.finish(),G!==null&&G.updateLights(P.state.lightsArray),j.sortObjects===!0&&F.sort(we,nt),Dt=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,Dt&&k.addToRenderList(F,C),this.info.autoReset===!0&&this.info.reset(),kt===!0&&_e.beginShadows();const le=P.state.shadowsArray;if(Ue.render(le,C,X),kt===!0&&_e.endShadows(),(re&&te.hasRenderPass())===!1){const We=F.opaque,De=F.transmissive;if(P.setupLights(),X.isArrayCamera){const ke=X.cameras;if(De.length>0)for(let Ze=0,ot=ke.length;Ze<ot;Ze++){const mt=ke[Ze];Ga(We,De,C,mt)}Dt&&k.render(C);for(let Ze=0,ot=ke.length;Ze<ot;Ze++){const mt=ke[Ze];os(F,C,mt,mt.viewport)}}else De.length>0&&Ga(We,De,C,X),Dt&&k.render(C),os(F,C,X)}ue!==null&&H===0&&(st.updateMultisampleRenderTarget(ue),st.updateRenderTargetMipmap(ue)),re&&te.end(j),C.isScene===!0&&C.onAfterRender(j,C,X),Pe.resetDefaultState(),ne=-1,oe=null,N.pop(),N.length>0?(P=N[N.length-1],st.setTextureUnits(P.state.textureUnits),kt===!0&&_e.setGlobalState(j.clippingPlanes,P.state.camera)):P=null,E.pop(),E.length>0?F=E[E.length-1]:F=null,G!==null&&G.renderEnd()};function ss(C,X,de,re){if(C.visible===!1)return;if(C.layers.test(X.layers)){if(C.isGroup)de=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(X);else if(C.isLight)P.pushLight(C),C.castShadow&&P.pushShadow(C);else if(C.isSprite){const We=X.isArrayCamera?an:ut;if(!C.frustumCulled||C.intersectsFrustum(We)){re&&Gt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(rt);const De=Ae.update(C),ke=C.material;ke.visible&&F.push(C,De,ke,de,Gt.z,null,X)}}else if(C.isMesh||C.isLine||C.isPoints){const We=X.isArrayCamera?an:ut;if(!C.frustumCulled||C.intersectsFrustum(We)){const De=Ae.update(C),ke=C.material;if(re&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Gt.copy(C.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),Gt.copy(De.boundingSphere.center)),Gt.applyMatrix4(C.matrixWorld).applyMatrix4(rt)),Array.isArray(ke)){const Ze=De.groups;for(let ot=0,mt=Ze.length;ot<mt;ot++){const Fe=Ze[ot],bt=ke[Fe.materialIndex];bt&&bt.visible&&F.push(C,De,bt,de,Gt.z,Fe,X)}}else ke.visible&&F.push(C,De,ke,de,Gt.z,null,X)}}}const Ne=C.children;for(let We=0,De=Ne.length;We<De;We++)ss(Ne[We],X,de,re)}function os(C,X,de,re){const{opaque:le,transmissive:Ne,transparent:We}=C;P.setupLightsView(de),kt===!0&&_e.setGlobalState(j.clippingPlanes,de),re&&Re.viewport(ge.copy(re)),le.length>0&&ls(le,X,de),Ne.length>0&&ls(Ne,X,de),We.length>0&&ls(We,X,de),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function Ga(C,X,de,re){if((de.isScene===!0?de.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[re.id]===void 0){const Fe=Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[re.id]=new ua(1,1,{generateMipmaps:!0,type:Fe?da:Di,minFilter:Er,samples:Math.max(4,wt.samples),stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Pt.workingColorSpace})}const Ne=P.state.transmissionRenderTarget[re.id],We=re.viewport||ge;Ne.setSize(We.z*j.transmissionResolutionScale,We.w*j.transmissionResolutionScale);const De=j.getRenderTarget(),ke=j.getActiveCubeFace(),Ze=j.getActiveMipmapLevel();j.setRenderTarget(Ne),j.getClearColor(R),J=j.getClearAlpha(),J<1&&j.setClearColor(16777215,.5),j.clear(),Dt&&k.render(de);const ot=j.toneMapping;j.toneMapping=Ia;const mt=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),P.setupLightsView(re),kt===!0&&_e.setGlobalState(j.clippingPlanes,re),ls(C,de,re),st.updateMultisampleRenderTarget(Ne),st.updateRenderTargetMipmap(Ne),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let bt=0,fn=X.length;bt<fn;bt++){const Kt=X[bt],{object:Ot,geometry:dn,material:Qe,group:Nn}=Kt;if(Qe.side===Oa&&Ot.layers.test(re.layers)){const Ft=Qe.side;Qe.side=ri,Qe.needsUpdate=!0,So(Ot,de,re,dn,Qe,Nn),Qe.side=Ft,Qe.needsUpdate=!0,Fe=!0}}Fe===!0&&(st.updateMultisampleRenderTarget(Ne),st.updateRenderTargetMipmap(Ne))}j.setRenderTarget(De,ke,Ze),j.setClearColor(R,J),mt!==void 0&&(re.viewport=mt),j.toneMapping=ot}function ls(C,X,de){const re=X.isScene===!0?X.overrideMaterial:null;for(let le=0,Ne=C.length;le<Ne;le++){const We=C[le],{object:De,geometry:ke,group:Ze}=We;let ot=We.material;ot.allowOverride===!0&&re!==null&&(ot=re),De.layers.test(de.layers)&&So(De,X,de,ke,ot,Ze)}}function So(C,X,de,re,le,Ne){G!==null&&le.isNodeMaterial&&G.setObject(C,le),C.onBeforeRender(j,X,de,re,le,Ne),C.modelViewMatrix.multiplyMatrices(de.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),le.onBeforeRender(j,X,de,re,C,Ne),le.transparent===!0&&le.side===Oa&&le.forceSinglePass===!1?(le.side=ri,le.needsUpdate=!0,j.renderBufferDirect(de,X,re,le,C,Ne),le.side=ts,le.needsUpdate=!0,j.renderBufferDirect(de,X,re,le,C,Ne),le.side=Oa):j.renderBufferDirect(de,X,re,le,C,Ne),C.onAfterRender(j,X,de,re,le,Ne)}function bo(C){let X=0;for(const de of C)de.texture!==null&&X++;return X}function Va(C,X,de){X.isScene!==!0&&(X=ln);const re=et.get(C),le=P.state.lights,Ne=P.state.shadowsArray,We=le.state.version,De=Me.getParameters(C,le.state,Ne,X,de,P.state.lightProbeGridArray),ke=Me.getProgramCacheKey(De);let Ze=re.programs;re.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?X.environment:null,re.fog=X.fog;const ot=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;re.envMap=I.get(C.envMap||re.environment,ot),re.envMapRotation=re.environment!==null&&C.envMap===null?X.environmentRotation:C.envMapRotation,Ze===void 0&&(C.addEventListener("dispose",Vt),Ze=new Map,re.programs=Ze,re.programVariants=new Map);let mt=Ze.get(ke);if(mt!==void 0){if(re.currentProgram===mt&&re.lightsStateVersion===We)return Eo(C,De),mt}else De.uniforms=Me.getUniforms(C),G!==null&&C.isNodeMaterial&&G.build(C,de,De),C.onBeforeCompile(De,j),mt=Me.acquireProgram(De,ke),Ze.set(ke,mt),re.uniforms=De.uniforms;const Fe=re.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Fe.clippingPlanes=_e.uniform),Eo(C,De),re.needsLights=Tn(C),re.lightsStateVersion=We,re.needsLights&&(Fe.ambientLightColor.value=le.state.ambient,Fe.lightProbe.value=le.state.probe,Fe.sunLights.value=le.state.sun,Fe.sunLightShadows.value=le.state.sunShadow,Fe.directionalLights.value=le.state.directional,Fe.directionalLightShadows.value=le.state.directionalShadow,Fe.spotLights.value=le.state.spot,Fe.spotLightShadows.value=le.state.spotShadow,Fe.rectAreaLights.value=le.state.rectArea,Fe.ltc_1.value=le.state.rectAreaLTC1,Fe.ltc_2.value=le.state.rectAreaLTC2,Fe.pointLights.value=le.state.point,Fe.pointLightShadows.value=le.state.pointShadow,Fe.hemisphereLights.value=le.state.hemi,Fe.sunShadowMatrix.value=le.state.sunShadowMatrix,Fe.sunShadowCascade.value=le.state.sunShadowCascade,Fe.directionalShadowMatrix.value=le.state.directionalShadowMatrix,Fe.spotLightMatrix.value=le.state.spotLightMatrix,Fe.spotLightMap.value=le.state.spotLightMap,Fe.pointShadowMatrix.value=le.state.pointShadowMatrix),re.numLightProbeGrids=bo(P.state.lightProbeGridArray),re.currentProgram=mt,re.uniformsList=null,mt}function Mo(C,X,de,re,le){const Ne=et.get(C),We=Ne.currentProgram.id+","+re+","+le;let De=Ne.programVariants.get(We);return De===void 0?(De=Va(C,X,de),Ne.programVariants.set(We,De)):(Ne.currentProgram=De,Ne.uniformsList=null,Ne.outputColorSpace=re,Ne.toneMapping=le),De}function cs(C){if(C.uniformsList===null){const X=C.currentProgram.getUniforms();C.uniformsList=Uu.seqWithValue(X.seq,C.uniforms)}return C.uniformsList}function Eo(C,X){const de=et.get(C);de.outputColorSpace=X.outputColorSpace,de.batching=X.batching,de.batchingColor=X.batchingColor,de.instancing=X.instancing,de.instancingColor=X.instancingColor,de.instancingMorph=X.instancingMorph,de.skinning=X.skinning,de.morphTargets=X.morphTargets,de.morphNormals=X.morphNormals,de.morphColors=X.morphColors,de.morphTargetsCount=X.morphTargetsCount,de.numClippingPlanes=X.numClippingPlanes,de.numIntersection=X.numClipIntersection,de.vertexAlphas=X.vertexAlphas,de.vertexTangents=X.vertexTangents,de.toneMapping=X.toneMapping}function Ol(C,X,de,re,le){X.isScene!==!0&&(X=ln),st.resetTextureUnits();const Ne=X.fog,We=re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial?X.environment:null,De=ue===null?j.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:Pt.workingColorSpace,ke=re.isMeshStandardMaterial||re.isMeshLambertMaterial&&!re.envMap||re.isMeshPhongMaterial&&!re.envMap,Ze=I.get(re.envMap||We,ke),ot=re.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,mt=!!de.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),Fe=!!de.morphAttributes.position,bt=!!de.morphAttributes.normal,fn=!!de.morphAttributes.color;let Kt=Ia;re.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(Kt=j.toneMapping);const Ot=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,dn=Ot!==void 0?Ot.length:0,Qe=et.get(re),Nn=P.state.lights;if(kt===!0&&(Bt===!0||C!==oe)){const on=C===oe&&re.id===ne;_e.setState(re,C,on)}let Ft=!1,pa=!1;re.version===Qe.__version?Qe.needsLights&&Qe.lightsStateVersion!==Nn.state.version||le.isBatchedMesh&&Qe.batching===!1||!le.isBatchedMesh&&Qe.batching===!0||le.isBatchedMesh&&Qe.batchingColor===!0&&le._colorsTexture===null||le.isBatchedMesh&&Qe.batchingColor===!1&&le._colorsTexture!==null||le.isInstancedMesh&&Qe.instancing===!1||!le.isInstancedMesh&&Qe.instancing===!0||le.isSkinnedMesh&&Qe.skinning===!1||!le.isSkinnedMesh&&Qe.skinning===!0||le.isInstancedMesh&&Qe.instancingColor===!0&&le.instanceColor===null||le.isInstancedMesh&&Qe.instancingColor===!1&&le.instanceColor!==null||le.isInstancedMesh&&Qe.instancingMorph===!0&&le.morphTexture===null||le.isInstancedMesh&&Qe.instancingMorph===!1&&le.morphTexture!==null||Qe.envMap!==Ze||re.fog===!0&&Qe.fog!==Ne||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==_e.numPlanes||Qe.numIntersection!==_e.numIntersection)||Qe.vertexAlphas!==ot||Qe.vertexTangents!==mt||Qe.morphTargets!==Fe||Qe.morphNormals!==bt||Qe.morphColors!==fn||Qe.morphTargetsCount!==dn||Qe.numLightProbeGrids!==bo(P.state.lightProbeGridArray)?Ft=!0:(Qe.outputColorSpace!==De||Qe.toneMapping!==Kt)&&(pa=!0):(Ft=!0,Qe.__version=re.version);let ct=Qe.currentProgram;(Ft===!0||pa===!0)&&(ct=pa===!0?Mo(re,X,le,De,Kt):Va(re,X,le),G&&re.isNodeMaterial&&G.onUpdateProgram(re,ct,Qe));let Rr=!1,li=!1,xi=!1;const gt=ct.getUniforms(),jt=Qe.uniforms;if(Re.useProgram(ct.program)&&(Rr=!0,li=!0,xi=!0),re.id!==ne&&(ne=re.id,li=!0),Rr||oe!==C){Re.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),gt.setValue(Y,"projectionMatrix",C.projectionMatrix),gt.setValue(Y,"viewMatrix",C.matrixWorldInverse);const pn=gt.map.cameraPosition;pn!==void 0&&pn.setValue(Y,At.setFromMatrixPosition(C.matrixWorld)),wt.logarithmicDepthBuffer&&gt.setValue(Y,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&gt.setValue(Y,"isOrthographic",C.isOrthographicCamera===!0),oe!==C&&(oe=C,li=!0,xi=!0)}if(Qe.needsLights&&(Nn.state.sunShadowMap.length>0&&gt.setValue(Y,"sunShadowMap",Nn.state.sunShadowMap,st),Nn.state.directionalShadowMap.length>0&&gt.setValue(Y,"directionalShadowMap",Nn.state.directionalShadowMap,st),Nn.state.spotShadowMap.length>0&&gt.setValue(Y,"spotShadowMap",Nn.state.spotShadowMap,st),Nn.state.pointShadowMap.length>0&&gt.setValue(Y,"pointShadowMap",Nn.state.pointShadowMap,st)),le.isSkinnedMesh){gt.setOptional(Y,le,"bindMatrix"),gt.setOptional(Y,le,"bindMatrixInverse");const on=le.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),gt.setValue(Y,"boneTexture",on.boneTexture,st))}le.isBatchedMesh&&(gt.setOptional(Y,le,"batchingTexture"),gt.setValue(Y,"batchingTexture",le._matricesTexture,st),gt.setOptional(Y,le,"batchingIdTexture"),gt.setValue(Y,"batchingIdTexture",le._indirectTexture,st),gt.setOptional(Y,le,"batchingColorTexture"),le._colorsTexture!==null&&gt.setValue(Y,"batchingColorTexture",le._colorsTexture,st));const Jn=de.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&xe.update(le,de,ct),(li||Qe.receiveShadow!==le.receiveShadow)&&(Qe.receiveShadow=le.receiveShadow,gt.setValue(Y,"receiveShadow",le.receiveShadow)),(re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial)&&re.envMap===null&&X.environment!==null&&(jt.envMapIntensity.value=X.environmentIntensity),jt.dfgLUT!==void 0&&(jt.dfgLUT.value=wC()),li){if(gt.setValue(Y,"toneMappingExposure",j.toneMappingExposure),Qe.needsLights&&Oi(jt,xi),Ne&&re.fog===!0&&Le.refreshFogUniforms(jt,Ne),Le.refreshMaterialUniforms(jt,re,be,ve,P.state.transmissionRenderTarget[C.id]),Qe.needsLights&&Qe.numLightProbeGrids>0){const on=O;let pn=0;for(const _i of P.state.lightProbeGridArray)_i.texture!==null&&(on.textures[pn]=_i.texture,on.min[pn]=_i.boundingBox.min,on.max[pn]=_i.boundingBox.max,on.resolution[pn]=_i.resolution,pn++);for(const _i in on)on[_i].length=pn;jt.probesSH.value=on.textures,jt.probesMin.value=on.min,jt.probesMax.value=on.max,jt.probesResolution.value=on.resolution}Uu.upload(Y,cs(Qe),jt,st)}if(re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(Uu.upload(Y,cs(Qe),jt,st),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&gt.setValue(Y,"center",le.center),gt.setValue(Y,"modelViewMatrix",le.modelViewMatrix),gt.setValue(Y,"normalMatrix",le.normalMatrix),gt.setValue(Y,"modelMatrix",le.matrixWorld),re.uniformsGroups!==void 0){const on=re.uniformsGroups;for(let pn=0,_i=on.length;pn<_i;pn++){const Pl=on[pn];$e.update(Pl,ct),$e.bind(Pl,ct)}}return ct}function Oi(C,X){C.ambientLightColor.needsUpdate=X,C.lightProbe.needsUpdate=X,C.sunLights.needsUpdate=X,C.sunLightShadows.needsUpdate=X,C.directionalLights.needsUpdate=X,C.directionalLightShadows.needsUpdate=X,C.pointLights.needsUpdate=X,C.pointLightShadows.needsUpdate=X,C.spotLights.needsUpdate=X,C.spotLightShadows.needsUpdate=X,C.rectAreaLights.needsUpdate=X,C.hemisphereLights.needsUpdate=X}function Tn(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(C,X,de){const re=et.get(C);re.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),et.get(C.texture).__webglTexture=X,et.get(C.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:de,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,X){const de=et.get(C);de.__webglFramebuffer=X,de.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(C,X=0,de=0){ue=C,W=X,H=de;let re=null,le=!1,Ne=!1;if(C){const De=et.get(C);if(De.__useDefaultFramebuffer!==void 0){Re.bindFramebuffer(Y.FRAMEBUFFER,De.__webglFramebuffer),ge.copy(C.viewport),Ge.copy(C.scissor),qe=C.scissorTest,Re.viewport(ge),Re.scissor(Ge),Re.setScissorTest(qe),ne=-1;return}else if(De.__webglFramebuffer===void 0)st.setupRenderTarget(C);else if(De.__hasExternalTextures)st.rebindTextures(C,et.get(C.texture).__webglTexture,et.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const ot=C.depthTexture;if(De.__boundDepthTexture!==ot){if(ot!==null&&et.has(ot)&&(C.width!==ot.image.width||C.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");st.setupDepthRenderbuffer(C)}}const ke=C.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Ne=!0);const Ze=et.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ze[X])?re=Ze[X][de]:re=Ze[X],le=!0):C.samples>0&&st.useMultisampledRTT(C)===!1?re=et.get(C).__webglMultisampledFramebuffer:Array.isArray(Ze)?re=Ze[de]:re=Ze,ge.copy(C.viewport),Ge.copy(C.scissor),qe=C.scissorTest}else ge.copy(Ee).multiplyScalar(be).floor(),Ge.copy(ze).multiplyScalar(be).floor(),qe=vt;if(de!==0&&(re=V),Re.bindFramebuffer(Y.FRAMEBUFFER,re)&&Re.drawBuffers(C,re),Re.viewport(ge),Re.scissor(Ge),Re.setScissorTest(qe),le){const De=et.get(C.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+X,De.__webglTexture,de)}else if(Ne){const De=X;for(let ke=0;ke<C.textures.length;ke++){const Ze=et.get(C.textures[ke]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+ke,Ze.__webglTexture,de,De)}}else if(C!==null&&de!==0){const De=et.get(C.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,De.__webglTexture,de)}ne=-1};function Pn(C){const X=et.get(C);return(X.__readFormat!==C.format||X.__readType!==C.type)&&(X.__readFormat=C.format,X.__readType=C.type,X.__formatReadable=wt.textureFormatReadable(C.format),X.__typeReadable=wt.textureTypeReadable(C.type)),X}this.readRenderTargetPixels=function(C,X,de,re,le,Ne,We,De=0){if(!(C&&C.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=et.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&We!==void 0&&(ke=ke[We],Array.isArray(ke)&&(ke=ke[0])),ke){Re.bindFramebuffer(Y.FRAMEBUFFER,ke);try{const Ze=C.textures[De],ot=Ze.format,mt=Ze.type;C.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+De);const Fe=Pn(Ze);if(Fe.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Fe.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=C.width-re&&de>=0&&de<=C.height-le&&Y.readPixels(X,de,re,le,Ce.convert(ot),Ce.convert(mt),Ne)}finally{const Ze=ue!==null?et.get(ue).__webglFramebuffer:null;Re.bindFramebuffer(Y.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(C,X,de,re,le,Ne,We,De=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=et.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&We!==void 0&&(ke=ke[We],Array.isArray(ke)&&(ke=ke[0])),ke)if(X>=0&&X<=C.width-re&&de>=0&&de<=C.height-le){Re.bindFramebuffer(Y.FRAMEBUFFER,ke);const Ze=C.textures[De],ot=Ze.format,mt=Ze.type;C.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+De);const Fe=Pn(Ze);if(Fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const bt=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,bt),Y.bufferData(Y.PIXEL_PACK_BUFFER,Ne.byteLength,Y.STREAM_READ),Y.readPixels(X,de,re,le,Ce.convert(ot),Ce.convert(mt),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null);const fn=ue!==null?et.get(ue).__webglFramebuffer:null;Re.bindFramebuffer(Y.FRAMEBUFFER,fn);const Kt=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await KE(Y,Kt,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,bt),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Ne),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(bt),Y.deleteSync(Kt),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,X=null,de=0){const re=Math.pow(2,-de),le=Math.floor(C.image.width*re),Ne=Math.floor(C.image.height*re),We=X!==null?X.x:0,De=X!==null?X.y:0;st.setTexture2D(C,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,de,0,0,We,De,le,Ne),Re.unbindTexture()},this.copyTextureToTexture=function(C,X,de=null,re=null,le=0,Ne=0){let We,De,ke,Ze,ot,mt,Fe,bt,fn;const Kt=C.isCompressedTexture?C.mipmaps[Ne]:C.image;if(de!==null)We=de.max.x-de.min.x,De=de.max.y-de.min.y,ke=de.isBox3?de.max.z-de.min.z:1,Ze=de.min.x,ot=de.min.y,mt=de.isBox3?de.min.z:0;else{const gt=Math.pow(2,-le);We=Math.floor(Kt.width*gt),De=Math.floor(Kt.height*gt),C.isDataArrayTexture?ke=Kt.depth:C.isData3DTexture?ke=Math.floor(Kt.depth*gt):ke=1,Ze=0,ot=0,mt=0}re!==null?(Fe=re.x,bt=re.y,fn=re.z):(Fe=0,bt=0,fn=0);const Ot=Ce.convert(X.format),dn=Ce.convert(X.type);let Qe;X.isData3DTexture?(st.setTexture3D(X,0),Qe=Y.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(st.setTexture2DArray(X,0),Qe=Y.TEXTURE_2D_ARRAY):(st.setTexture2D(X,0),Qe=Y.TEXTURE_2D),Re.activeTexture(Y.TEXTURE0),Re.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,X.flipY),Re.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),Re.pixelStorei(Y.UNPACK_ALIGNMENT,X.unpackAlignment);const Nn=Re.getParameter(Y.UNPACK_ROW_LENGTH),Ft=Re.getParameter(Y.UNPACK_IMAGE_HEIGHT),pa=Re.getParameter(Y.UNPACK_SKIP_PIXELS),ct=Re.getParameter(Y.UNPACK_SKIP_ROWS),Rr=Re.getParameter(Y.UNPACK_SKIP_IMAGES);Re.pixelStorei(Y.UNPACK_ROW_LENGTH,Kt.width),Re.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Kt.height),Re.pixelStorei(Y.UNPACK_SKIP_PIXELS,Ze),Re.pixelStorei(Y.UNPACK_SKIP_ROWS,ot),Re.pixelStorei(Y.UNPACK_SKIP_IMAGES,mt);const li=C.isDataArrayTexture||C.isData3DTexture,xi=X.isDataArrayTexture||X.isData3DTexture;if(C.isDepthTexture){const gt=et.get(C),jt=et.get(X),Jn=et.get(gt.__renderTarget),on=et.get(jt.__renderTarget);Re.bindFramebuffer(Y.READ_FRAMEBUFFER,Jn.__webglFramebuffer),Re.bindFramebuffer(Y.DRAW_FRAMEBUFFER,on.__webglFramebuffer);for(let pn=0;pn<ke;pn++)li&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,et.get(C).__webglTexture,le,mt+pn),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,et.get(X).__webglTexture,Ne,fn+pn)),Y.blitFramebuffer(Ze,ot,Ze+We,ot+De,Fe,bt,Fe+We,bt+De,Y.DEPTH_BUFFER_BIT,Y.NEAREST);Re.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Re.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(le!==0||C.isRenderTargetTexture||et.has(C)){const gt=et.get(C),jt=et.get(X);Re.bindFramebuffer(Y.READ_FRAMEBUFFER,U),Re.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Z);for(let Jn=0;Jn<ke;Jn++)li?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,gt.__webglTexture,le,mt+Jn):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,gt.__webglTexture,le),xi?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,jt.__webglTexture,Ne,fn+Jn):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,jt.__webglTexture,Ne),le!==0?Y.blitFramebuffer(Ze,ot,Ze+We,ot+De,Fe,bt,Fe+We,bt+De,Y.COLOR_BUFFER_BIT,Y.NEAREST):xi?Y.copyTexSubImage3D(Qe,Ne,Fe,bt,fn+Jn,Ze,ot,We,De):Y.copyTexSubImage2D(Qe,Ne,Fe,bt,Ze,ot,We,De);Re.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Re.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else xi?C.isDataTexture||C.isData3DTexture?Y.texSubImage3D(Qe,Ne,Fe,bt,fn,We,De,ke,Ot,dn,Kt.data):X.isCompressedArrayTexture?Y.compressedTexSubImage3D(Qe,Ne,Fe,bt,fn,We,De,ke,Ot,Kt.data):Y.texSubImage3D(Qe,Ne,Fe,bt,fn,We,De,ke,Ot,dn,Kt):C.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,Ne,Fe,bt,We,De,Ot,dn,Kt.data):C.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,Ne,Fe,bt,Kt.width,Kt.height,Ot,Kt.data):Y.texSubImage2D(Y.TEXTURE_2D,Ne,Fe,bt,We,De,Ot,dn,Kt);Re.pixelStorei(Y.UNPACK_ROW_LENGTH,Nn),Re.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Ft),Re.pixelStorei(Y.UNPACK_SKIP_PIXELS,pa),Re.pixelStorei(Y.UNPACK_SKIP_ROWS,ct),Re.pixelStorei(Y.UNPACK_SKIP_IMAGES,Rr),Ne===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&Y.generateMipmap(Qe),Re.unbindTexture()},this.initRenderTarget=function(C){et.get(C).__webglFramebuffer===void 0&&st.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?st.setTextureCube(C,0):C.isData3DTexture?st.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?st.setTexture2DArray(C,0):st.setTexture2D(C,0),Re.unbindTexture()},this.resetState=function(){W=0,H=0,ue=null,Re.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorSpace=Pt._getDrawingBufferColorSpace(t),i.unpackColorSpace=Pt._getUnpackColorSpace()}}const RC=`
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,NC=`
precision highp float;

varying vec2 vUv;

uniform float uTime;
uniform float uAspect;
uniform vec2 uGaze;
uniform float uOpen;

float invSmooth(float lo, float hi, float x) {
  return 1.0 - smoothstep(lo, hi, x);
}

float upperLidY(float u, float openVal) {
  float uc = clamp(u, -1.0, 1.0);
  float base = max(0.0, 1.0 - uc * uc);
  float smile = -0.02 + 0.048 * uc * uc - 0.014 * uc;
  float arch = pow(base, 0.72) * (0.205 - 0.032 * uc);
  return smile + openVal * arch;
}

float lowerLidY(float u, float openVal) {
  float uc = clamp(u, -1.0, 1.0);
  float base = max(0.0, 1.0 - uc * uc);
  float smile = -0.02 + 0.048 * uc * uc - 0.014 * uc;
  float arch = pow(base, 0.78) * (0.145 + 0.012 * uc);
  return smile - openVal * arch;
}

float star4Mask(vec2 q, float size) {
  vec2 aq = abs(q);
  float d = (aq.x + aq.y) * 0.35 + min(aq.x, aq.y) * 2.25;
  return invSmooth(size * 0.22, size, d);
}

float taperedSegMask(vec2 p, vec2 a, vec2 b, float r0, float r1) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 0.00001), 0.0, 1.0);
  float d = length(pa - ba * h);
  float rad = mix(r0, r1, h);
  return invSmooth(max(0.0004, rad - 0.0018), rad + 0.0018, d);
}

void main() {
  vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);

  // 1. Soft Dreamy Twilight Indigo + Sakura Cheek Blush Backdrop
  float gradT = clamp(vUv.y, 0.0, 1.0);
  vec3 bgBottom = vec3(0.165, 0.149, 0.290); // #2a264a soft plum twilight
  vec3 bgMid = vec3(0.125, 0.169, 0.322);    // #202b52 serene periwinkle
  vec3 bgTop = vec3(0.082, 0.110, 0.212);    // #151c36 deep night sky
  vec3 bg = mix(bgBottom, bgMid, smoothstep(0.0, 0.52, gradT));
  bg = mix(bg, bgTop, smoothstep(0.52, 1.0, gradT));

  // Ambient soft sky glow behind the eye
  float skyGlow = exp(-dot(p * vec2(1.0, 1.35), p * vec2(1.0, 1.35)) * 6.5);
  bg += vec3(0.09, 0.16, 0.28) * skyGlow;

  // Warm pastel sakura-peach cheek blush beneath the outer lower corner
  vec2 blushPos = p - vec2(0.14, -0.235);
  float blush = exp(-dot(blushPos * vec2(1.1, 2.2), blushPos * vec2(1.1, 2.2)) * 26.0);
  bg = mix(bg, vec3(0.76, 0.42, 0.52), blush * 0.34);

  vec3 col = bg;

  // 2. Gentle Tareme-Inspired Anime Eye Geometry
  float hw = 0.355;
  float u = clamp(p.x / hw, -1.0, 1.0);
  float eps = 0.008;

  float yTop = upperLidY(u, uOpen);
  float yBot = lowerLidY(u, uOpen);

  float dTop = p.y - yTop;
  float dBot = yBot - p.y;
  float xInside = invSmooth(hw - 0.008, hw + 0.004, abs(p.x));
  float eyeInterior = invSmooth(-0.0045, 0.0045, max(dTop, dBot)) * xInside;

  // 3. Pearl Sclera + Cool Lavender Upper Eyelid Shadow + Crystal Anime Iris
  if (eyeInterior > 0.001) {
    vec3 scleraCol = vec3(1.0, 0.992, 0.976);
    float cornerPink = smoothstep(0.62, 1.0, abs(u));
    scleraCol = mix(scleraCol, vec3(0.985, 0.895, 0.92), cornerPink * 0.42);

    // Tall-oval Anime Iris (large, warm, gentle proportions)
    vec2 irisCenter = vec2(0.0, -0.008) + uGaze * vec2(0.068, 0.032);
    vec2 ip = (p - irisCenter) / vec2(0.162, 0.192);
    float r = length(ip);
    float ang = atan(ip.y + 0.00001, ip.x);

    // Subtle iris drop shadow onto sclera
    float irisShadow = invSmooth(0.96, 1.18, r) * 0.16;
    scleraCol = mix(scleraCol, vec3(0.64, 0.72, 0.92), irisShadow);

    // Crystal Jewel Iris Gradient
    float iy = ip.y;
    vec3 colTopShade = vec3(0.118, 0.176, 0.420); // deep twilight indigo
    vec3 colCerulean = vec3(0.220, 0.741, 0.973); // vibrant sky cerulean #38bdf8
    vec3 colAqua = vec3(0.180, 0.831, 0.749);     // crystal mint aqua #2dd4bf
    vec3 colGoldPool = vec3(0.992, 0.902, 0.541); // sunlit pastel gold #fde68a
    vec3 colSakura = vec3(0.984, 0.812, 0.910);   // soft sakura highlight #fbcfe8

    vec3 irisCol = mix(colCerulean, colTopShade, smoothstep(-0.08, 0.62, iy));
    irisCol = mix(irisCol, colAqua, invSmooth(-0.45, 0.15, iy) * 0.55);

    // Crisp Makoto Shinkai / KyoAni Jewel Facets & Radial Prism Lines
    float prismA = pow(0.5 + 0.5 * cos(ang * 12.0 + uTime * 0.35), 3.0);
    float prismB = pow(0.5 + 0.5 * sin(ang * 24.0 - uTime * 0.22), 4.0);
    float midBand = smoothstep(0.32, 0.48, r) * invSmooth(0.72, 0.92, r);
    float lowerBias = invSmooth(-0.55, 0.45, iy);
    irisCol += vec3(0.24, 0.42, 0.48) * prismA * midBand * (0.28 + 0.68 * lowerBias);
    irisCol += vec3(0.18, 0.26, 0.34) * prismB * midBand * 0.55;

    // Delicate inner crystal ring
    float ringHighlight = invSmooth(0.0, 0.032, abs(r - 0.60));
    irisCol = mix(irisCol, vec3(0.75, 0.93, 1.0), ringHighlight * 0.38);

    // Luminous Lower Crescent Light Pool (aqua -> sunlit gold -> pastel sakura)
    float crescentY = invSmooth(-0.62, -0.06, iy);
    float crescentR = smoothstep(0.28, 0.54, r) * invSmooth(0.76, 0.91, r);
    float crescentMask = crescentY * crescentR;
    vec3 poolTint = mix(colAqua, colGoldPool, invSmooth(-0.58, -0.18, iy) * 0.72);
    poolTint = mix(poolTint, colSakura, smoothstep(0.15, 0.68, ip.x) * 0.35);
    irisCol = mix(irisCol, poolTint, crescentMask * 0.82);

    // Crisp Deep Sapphire-Indigo Outer Iris Border
    float irisBorder = smoothstep(0.84, 0.95, r);
    irisCol = mix(irisCol, vec3(0.106, 0.153, 0.329), irisBorder);
    float irisMask = invSmooth(0.96, 1.0, r);

    // Soft Deep-Navy Oval Pupil with Sky-Cyan Halo
    vec2 pp = (p - irisCenter) / vec2(0.064, 0.084);
    float pr = length(pp);
    float pupilHalo = invSmooth(0.98, 1.42, pr);
    irisCol = mix(irisCol, vec3(0.36, 0.82, 0.98), pupilHalo * 0.28);
    float pupilMask = invSmooth(0.93, 1.03, pr);
    irisCol = mix(irisCol, vec3(0.071, 0.106, 0.239), pupilMask);

    vec3 eyeCol = mix(scleraCol, irisCol, irisMask);

    // Soft Upper Lid Cast Shadow across upper sclera & upper iris
    float upperCastDist = max(0.0, yTop - p.y);
    float lidShadow = invSmooth(0.0, 0.115 * max(uOpen, 0.18), upperCastDist);
    vec3 lidShadowTint = mix(vec3(0.76, 0.83, 0.96), vec3(0.16, 0.20, 0.44), irisMask);
    eyeCol = mix(eyeCol, lidShadowTint, lidShadow * 0.56);

    // 4. Iconic Crisp Anime Specular Catchlights & Twinkling 4-Point Stars
    // Primary large glossy upper-left oval highlight
    vec2 h1 = p - (irisCenter + vec2(-0.070, 0.078));
    float c1 = cos(-0.32);
    float s1 = sin(-0.32);
    vec2 h1Rot = vec2(c1 * h1.x - s1 * h1.y, s1 * h1.x + c1 * h1.y) / vec2(0.044, 0.031);
    float hl1 = invSmooth(0.78, 1.05, length(h1Rot));

    // Secondary lower-right pure-white gem highlight
    vec2 h2 = (p - (irisCenter + vec2(0.066, -0.074))) / vec2(0.021, 0.022);
    float hl2 = invSmooth(0.72, 1.05, length(h2));

    // Tiny upper-right sparkle dot
    vec2 h3 = (p - (irisCenter + vec2(0.064, 0.070))) / vec2(0.011, 0.011);
    float hl3 = invSmooth(0.65, 1.05, length(h3));

    // Two sharp twinkling 4-point crystal stars inside the lower crescent light pool + soft halo
    float twinkleA = 0.72 + 0.28 * sin(uTime * 2.1);
    float twinkleB = 0.68 + 0.32 * cos(uTime * 2.6 + 1.2);
    vec2 stPos1 = p - (irisCenter + vec2(-0.042, -0.098));
    vec2 stPos2 = p - (irisCenter + vec2(0.016, -0.112));
    float st1 = star4Mask(stPos1, 0.023) * twinkleA;
    float st2 = star4Mask(stPos2, 0.014) * twinkleB;
    float stGlow1 = exp(-dot(stPos1, stPos1) * 1800.0) * 0.38 * twinkleA;
    float stGlow2 = exp(-dot(stPos2, stPos2) * 2800.0) * 0.32 * twinkleB;

    float allHighlights = clamp(hl1 + hl2 + hl3, 0.0, 1.0);
    eyeCol = mix(eyeCol, vec3(1.0, 1.0, 1.0), allHighlights * 0.96);
    eyeCol += vec3(0.95, 0.92, 0.72) * stGlow1 + vec3(0.68, 0.94, 1.0) * stGlow2;
    eyeCol = mix(eyeCol, vec3(1.0, 0.985, 0.90), st1 * 0.92);
    eyeCol = mix(eyeCol, vec3(0.88, 0.98, 1.0), st2 * 0.88);

    col = mix(col, eyeCol, eyeInterior);
  }

  // 5. Crisp Tapered Anime Linework (Upper Lash, Outer Lash Flicks, Double Lid, Lower Lash, Eyebrow)
  float dyTop = (upperLidY(u + eps, uOpen) - upperLidY(u - eps, uOpen)) / (2.0 * eps * hw);
  float topPerp = abs(p.y - yTop) / sqrt(1.0 + dyTop * dyTop);
  float topTaper = invSmooth(0.78, 1.02, abs(u)) * (0.45 + 0.55 * smoothstep(-0.92, 0.35, u));
  float topWidth = mix(0.0055, 0.0155, topTaper) * xInside;
  float upperLashMask = invSmooth(max(0.0005, topWidth - 0.002), topWidth + 0.0035, topPerp) *
    invSmooth(hw - 0.002, hw + 0.012, abs(p.x));

  vec3 lashColor = vec3(0.059, 0.082, 0.196); // rich dark indigo #0f1532
  // Subtle lavender-aqua sheen along upper edge of thick lash
  float sheenBand = invSmooth(0.0, 0.004, abs((p.y - yTop) - topWidth * 0.52)) * smoothstep(-0.3, 0.7, u);
  vec3 topLashCol = mix(lashColor, vec3(0.38, 0.48, 0.78), sheenBand * 0.42 * (0.3 + 0.7 * uOpen));
  col = mix(col, topLashCol, upperLashMask);

  // Two gentle tapered wispy outer lash flicks at outer corner
  if (uOpen > 0.25) {
    float lashFade = smoothstep(0.25, 0.65, uOpen);
    vec2 w1a = vec2(hw * 0.76, upperLidY(0.76, uOpen));
    vec2 w1b = w1a + vec2(0.058, 0.032 * uOpen);
    float w1Mask = taperedSegMask(p, w1a, w1b, 0.0065, 0.001) * lashFade;

    vec2 w2a = vec2(hw * 0.90, upperLidY(0.90, uOpen));
    vec2 w2b = w2a + vec2(0.048, 0.018 * uOpen);
    float w2Mask = taperedSegMask(p, w2a, w2b, 0.0052, 0.001) * lashFade;

    col = mix(col, lashColor, clamp(w1Mask + w2Mask, 0.0, 1.0));
  }

  // Graceful Double-Eyelid Fold (Futae) above the upper lash
  float creaseY = yTop + 0.040 + 0.014 * uOpen;
  float dyCrease = dyTop;
  float creasePerp = abs(p.y - creaseY) / sqrt(1.0 + dyCrease * dyCrease);
  float creaseRange = smoothstep(-0.82, -0.52, u) * invSmooth(0.56, 0.88, u);
  float creaseMask = invSmooth(0.0008, 0.0042, creasePerp) * creaseRange;
  col = mix(col, vec3(0.46, 0.54, 0.80), creaseMask * 0.62);

  // Airy, Delicate Lower Lash Stroke across center-bottom
  float dyBot = (lowerLidY(u + eps, uOpen) - lowerLidY(u - eps, uOpen)) / (2.0 * eps * hw);
  float botPerp = abs(p.y - yBot) / sqrt(1.0 + dyBot * dyBot);
  float botRange = smoothstep(-0.68, -0.32, u) * invSmooth(0.36, 0.74, u) * smoothstep(0.15, 0.5, uOpen);
  float botMask = invSmooth(0.001, 0.0046, botPerp) * botRange;
  col = mix(col, vec3(0.16, 0.22, 0.44), botMask * 0.72);

  // Gentle Warm Curved Eyebrow Arc high above the eye
  float browU = clamp(p.x / 0.33, -1.0, 1.0);
  float browY = 0.295 - 0.055 * browU * browU + 0.012 * browU + 0.015 * uOpen;
  float browSlope = (-0.11 * browU + 0.012) / 0.33;
  float browPerp = abs(p.y - browY) / sqrt(1.0 + browSlope * browSlope);
  float browTaper = invSmooth(0.72, 1.0, abs(browU));
  float browWidth = mix(0.0025, 0.0095, browTaper);
  float browMask = invSmooth(max(0.0005, browWidth - 0.0015), browWidth + 0.003, browPerp) *
    invSmooth(0.31, 0.34, abs(p.x));
  col = mix(col, vec3(0.09, 0.13, 0.28), browMask * 0.68);

  // Subtle Soft Vignette keeping focus calmly on the eye
  float vig = invSmooth(0.32, 0.95, length((vUv - 0.5) * vec2(1.15, 1.05)));
  col *= mix(0.84, 1.0, vig);

  gl_FragColor = vec4(col, 1.0);
}
`,DC=`
uniform float uTime;
attribute float aSize;
attribute float aSpeed;
attribute float aPhase;
attribute vec3 aColor;
varying vec3 vColor;
varying float vAlpha;

void main() {
  vec3 pos = position;
  float travel = mod(pos.y + 1.15 + uTime * aSpeed, 2.3) - 1.15;
  pos.y = travel;
  pos.x += sin(uTime * 0.65 + aPhase) * 0.055;

  vColor = aColor;
  float edgeFade = smoothstep(-1.15, -0.7, travel) * (1.0 - smoothstep(0.7, 1.15, travel));
  float twinkle = 0.55 + 0.45 * sin(uTime * 1.9 + aPhase * 2.0);
  vAlpha = edgeFade * twinkle * 0.75;

  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  gl_PointSize = aSize * (0.85 + 0.25 * twinkle);
}
`,LC=`
precision highp float;

varying vec3 vColor;
varying float vAlpha;

void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c) * 2.0;
  float softDisc = exp(-d * d * 4.2);
  float core = (1.0 - smoothstep(0.0, 0.45, d)) * 0.65;
  float alpha = (softDisc + core) * vAlpha;
  if (alpha < 0.01) discard;
  gl_FragColor = vec4(vColor, alpha);
}
`;function Ou(o,t,i){return Math.max(t,Math.min(i,o))}function $h(o){const t=1-Ou(o,0,1);return 1-t*t*t}function UC({isActive:o}){const t=Xe.useRef(null);return Xe.useEffect(()=>{const i=t.current;if(!i)return;const s=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let l;try{l=new CC({antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch{return}const f=Math.min(window.devicePixelRatio||1,2);l.setPixelRatio(f),l.domElement.className="block w-full h-full pointer-events-none",i.innerHTML="",i.appendChild(l.domElement);const d=new pT,p=new my(-1,1,1,-1,.1,10);p.position.z=2;const v=i.clientWidth||256,m=i.clientHeight||280;l.setSize(v,m,!1);const _=new Ll(2,2),g=new za({vertexShader:RC,fragmentShader:NC,uniforms:{uTime:{value:0},uAspect:{value:v/Math.max(1,m)},uGaze:{value:new Ht(0,0)},uOpen:{value:1}},depthWrite:!1}),y=new wr(_,g);y.position.z=0,d.add(y);const b=34,T=new Float32Array(b*3),D=new Float32Array(b),S=new Float32Array(b),M=new Float32Array(b),L=new Float32Array(b*3),z=[[.45,.94,.88],[.99,.88,.56],[.98,.78,.9],[.56,.82,.99]];for(let se=0;se<b;se++){const ve=se*37%97/97,be=se*53%89/89;T[se*3]=(ve-.5)*1.9,T[se*3+1]=(be-.5)*2.1,T[se*3+2]=.5,D[se]=(4.5+se%4*2.8)*f,S[se]=.045+se%5*.015,M[se]=se*.83;const we=z[se%z.length];L[se*3]=we[0],L[se*3+1]=we[1],L[se*3+2]=we[2]}const O=new ka;O.setAttribute("position",new Li(T,3)),O.setAttribute("aSize",new Li(D,1)),O.setAttribute("aSpeed",new Li(S,1)),O.setAttribute("aPhase",new Li(M,1)),O.setAttribute("aColor",new Li(L,3));const F=new za({vertexShader:DC,fragmentShader:LC,uniforms:{uTime:{value:0}},transparent:!0,depthWrite:!1,blending:ep}),P=new AT(O,F);d.add(P);const E=()=>{const se=i.clientWidth,ve=i.clientHeight;se>0&&ve>0&&(l.setSize(se,ve,!1),g.uniforms.uAspect.value=se/ve)},N=new ResizeObserver(E);N.observe(i);let te=!1,j=0,K=0,G=0,V=0,U=0,Z=performance.now()+2e3,W=0,H=0;const ue=performance.now();let ne=ue,oe=1,ge=ue+2400;const Ge=se=>{if(!o)return;const ve=l.domElement.getBoundingClientRect();if(ve.width<=0||ve.height<=0)return;const be=ve.left+ve.width*.5,we=ve.top+ve.height*.5;K=Ou((se.clientX-be)/Math.max(ve.width*1.25,220),-1,1),G=Ou((we-se.clientY)/Math.max(ve.height*1.25,220),-1,1),te=!0,j=performance.now()};o&&!s&&window.addEventListener("pointermove",Ge,{passive:!0});const qe=se=>{const ve=Math.min(34,Math.max(8,se-ne));ne=se;const be=s?1:$h((se-ue)/520);if(!s&&o){se-j>2200&&(te=!1),!te&&se>=Z&&(V=Math.sin(se*.011)*.55,U=Math.cos(se*.017)*.32,Z=se+2200+Math.abs(Math.sin(se*.007))*1600);const ze=te?K:V,vt=te?G:U,ut=1-Math.exp(-.0085*ve);W+=(ze-W)*ut,H+=(vt-H)*ut,se>=ge&&oe>=1&&(oe=0,ge=se+3800+Math.abs(Math.sin(se*.029))*2400),oe<1&&(oe=Math.min(1,oe+ve/340))}else W=0,H=0,oe=1;let we=1;oe<1&&(oe<.35?we=1-$h(oe/.35):oe<.43?we=.02:we=$h((oe-.43)/.57));const nt=Ou(.02+.98*be*we,.02,1),Ee=(se-ue)*.001;g.uniforms.uTime.value=Ee,g.uniforms.uOpen.value=nt,g.uniforms.uGaze.value.set(W,H),F.uniforms.uTime.value=Ee,l.render(d,p)};if(s||!o)return qe(performance.now()),()=>{N.disconnect(),_.dispose(),g.dispose(),O.dispose(),F.dispose(),l.dispose(),l.domElement.parentNode===i&&i.removeChild(l.domElement)};let R=0;const J=se=>{qe(se),R=window.requestAnimationFrame(J)};return R=window.requestAnimationFrame(J),()=>{window.cancelAnimationFrame(R),window.removeEventListener("pointermove",Ge),N.disconnect(),_.dispose(),g.dispose(),O.dispose(),F.dispose(),l.dispose(),l.domElement.parentNode===i&&i.removeChild(l.domElement)}},[o]),h.jsx("div",{ref:t,className:"relative w-full h-full pointer-events-none select-none",style:{backgroundColor:"#151c36"}})}const wn=8,Sr=14,OC=14,PC=288,IC=14,ra=58,A_=220,BC=6,FC=12,zC=350;function kC(o){if(o.length<2)return"";let t=`M ${o[0].x.toFixed(1)} ${o[0].y.toFixed(1)}`;for(let s=1;s<o.length-1;s++){const l=o[s],f=o[s+1],d=(l.x+f.x)*.5,p=(l.y+f.y)*.5;t+=` Q ${l.x.toFixed(1)} ${l.y.toFixed(1)} ${d.toFixed(1)} ${p.toFixed(1)}`}const i=o[o.length-1];return t+=` L ${i.x.toFixed(1)} ${i.y.toFixed(1)}`,t}function HC({lang:o}){const t=Xe.useRef(null),i=Xe.useRef(null),s=Xe.useRef(null),l=Xe.useRef(null),f=Xe.useRef(null),d=Xe.useRef(null),p=Xe.useRef(null),v=Xe.useRef(null),m=Xe.useRef(null),_=Xe.useRef(null),g=Xe.useRef(null),y=Xe.useRef(null),b=Xe.useRef({x:0,y:0,active:!1}),[T,D]=Xe.useState(!1),[S,M]=Xe.useState(!1),L=Xe.useRef(!1);L.current=S;const z=Xe.useRef({stageW:400,anchorX:200,anchorY:ra,nodes:[],pointerDown:!1,movedBeyondDeadzone:!1,downX:0,downY:0,downTime:0,dragging:!1,pointerId:-1,grabOffsetX:0,grabOffsetY:0,targetX:200,targetY:ra+(wn-1)*Sr,dragVx:0,dragVy:0,lastPointerX:0,lastPointerY:0,lastPointerTime:0,dragDistance:0,hoverActive:!1,hoverNx:0,hoverNy:0,cardRotZ:0,cardRotVelZ:0,flipAngle:0,flipVel:0,smoothRotX:0,smoothRotY:0,lastClipX:200});Xe.useEffect(()=>{const G=t.current;if(!G)return;const V=window.matchMedia("(prefers-reduced-motion: reduce)").matches,U=z.current,Z=ge=>{U.anchorX=ge,U.nodes=Array.from({length:wn},(Ge,qe)=>{const R=U.anchorY+qe*Sr,J=V?0:qe/(wn-1)*5;return{x:ge+J,y:R,oldX:ge+J,oldY:R}}),U.lastClipX=U.nodes[wn-1].x},W=G.clientWidth||400;U.stageW=W,Z(W*.5),d.current&&d.current.setAttribute("transform",`translate(${U.anchorX.toFixed(1)}, ${U.anchorY.toFixed(1)})`);const H=new ResizeObserver(ge=>{for(const Ge of ge){const qe=Ge.contentRect.width;if(qe>0&&Math.abs(qe-U.stageW)>1){const R=qe*.5-U.anchorX;U.stageW=qe,U.anchorX=qe*.5;for(const J of U.nodes)J.x+=R,J.oldX=J.x,J.oldY=J.y;U.targetX+=R,U.lastClipX+=R,U.cardRotVelZ=0,d.current&&d.current.setAttribute("transform",`translate(${U.anchorX.toFixed(1)}, ${U.anchorY.toFixed(1)})`)}}});H.observe(G);let ue=0,ne=performance.now();const oe=ge=>{var J,se,ve;const qe=Math.min(32,Math.max(8,ge-ne))/16.667;ne=ge;const R=U.nodes;if(R.length===wn){if(V)for(let At=0;At<wn;At++)R[At].x=U.anchorX,R[At].y=U.anchorY+At*Sr;else{const At=.58*qe,Gt=.962,ln=U.dragging?0:Math.sin(ge*75e-5)*.0045*qe;for(let Dt=1;Dt<wn;Dt++){if(U.dragging&&Dt===wn-1)continue;const yt=R[Dt],Y=(yt.x-yt.oldX)*Gt,en=(yt.y-yt.oldY)*Gt;yt.oldX=yt.x,yt.oldY=yt.y,yt.x+=Y+ln,yt.y+=en+At}if(U.dragging){const Dt=R[wn-1],yt=U.targetX-U.anchorX,Y=U.targetY-U.anchorY,en=Math.hypot(yt,Y);let Tt=U.targetX,wt=U.targetY;if(en>A_){const Re=A_/en;Tt=U.anchorX+yt*Re,wt=U.anchorY+Y*Re}Dt.oldX=Dt.x,Dt.oldY=Dt.y,Dt.x+=(Tt-Dt.x)*.5,Dt.y+=(wt-Dt.y)*.5}for(let Dt=0;Dt<OC;Dt++){R[0].x=U.anchorX,R[0].y=U.anchorY;for(let yt=0;yt<wn-1;yt++){const Y=R[yt],en=R[yt+1],Tt=en.x-Y.x,wt=en.y-Y.y,Re=Math.hypot(Tt,wt)||1e-4,Ct=(Re-Sr)/Re,et=yt===0,st=U.dragging&&yt+1===wn-1;et&&st||(et?(en.x-=Tt*Ct,en.y-=wt*Ct):st?(Y.x+=Tt*Ct,Y.y+=wt*Ct):(Y.x+=Tt*Ct*.5,Y.y+=wt*Ct*.5,en.x-=Tt*Ct*.5,en.y-=wt*Ct*.5))}}}const be=R[wn-1],we=R[wn-2],Ee=-(Math.atan2(be.x-we.x,be.y-we.y)*180)/Math.PI,ze=be.x-U.lastClipX;if(U.lastClipX=be.x,V)U.cardRotZ=0,U.flipAngle=L.current?180:0,U.smoothRotX=0,U.smoothRotY=0;else{const Gt=(Math.max(-16,Math.min(16,Ee*.72-ze*.24))-U.cardRotZ)*.11*qe;U.cardRotVelZ=(U.cardRotVelZ+Gt)*.8,U.cardRotZ+=U.cardRotVelZ;const Dt=((L.current?180:0)-U.flipAngle)*.14*qe;U.flipVel=(U.flipVel+Dt)*.78,U.flipAngle+=U.flipVel;const yt=(U.hoverActive?U.hoverNx*7:0)+Math.max(-5,Math.min(5,ze*.45)),Y=U.hoverActive?-U.hoverNy*6:0;U.smoothRotY+=(yt-U.smoothRotY)*.12,U.smoothRotX+=(Y-U.smoothRotX)*.12}const vt=U.flipAngle>=90;m.current&&(m.current.style.visibility=vt?"hidden":"visible"),_.current&&(_.current.style.visibility=vt?"visible":"hidden");const ut=kC(R);if((J=i.current)==null||J.setAttribute("d",ut),(se=s.current)==null||se.setAttribute("d",ut),(ve=l.current)==null||ve.setAttribute("d",ut),f.current&&f.current.setAttribute("transform",`translate(${be.x.toFixed(1)}, ${be.y.toFixed(1)}) rotate(${Ee.toFixed(2)})`),p.current){const At=be.x-PC*.5,Gt=be.y-IC;p.current.style.transform=`translate3d(${At.toFixed(1)}px, ${Gt.toFixed(1)}px, 0) rotateZ(${U.cardRotZ.toFixed(2)}deg)`}const an=U.flipAngle+U.smoothRotY;v.current&&(v.current.style.transform=`rotateX(${U.smoothRotX.toFixed(2)}deg) rotateY(${an.toFixed(2)}deg)`);const kt=50+(U.hoverActive?U.hoverNx*36:U.cardRotZ*.9),Bt=30+(U.hoverActive?U.hoverNy*32:0),rt=118+U.cardRotZ*1.4+U.smoothRotY*1.8;for(const At of[g.current,y.current])At&&(At.style.setProperty("--glare-x",`${kt.toFixed(1)}%`),At.style.setProperty("--glare-y",`${Bt.toFixed(1)}%`),At.style.setProperty("--holo-angle",`${rt.toFixed(1)}deg`))}ue=window.requestAnimationFrame(oe)};return ue=window.requestAnimationFrame(oe),()=>{window.cancelAnimationFrame(ue),H.disconnect()}},[]);const O=(G,V)=>{var Z;const U=(Z=t.current)==null?void 0:Z.getBoundingClientRect();return U?{x:G-U.left,y:V-U.top}:{x:200,y:100}},F=G=>{const V=O(G.clientX,G.clientY);b.current={x:V.x,y:V.y,active:!0}},P=()=>{b.current.active=!1},E=G=>{if(G.button!==0&&G.pointerType==="mouse")return;const V=z.current,U=V.nodes[wn-1];if(!U)return;G.currentTarget.setPointerCapture(G.pointerId);const Z=O(G.clientX,G.clientY);V.pointerDown=!0,V.movedBeyondDeadzone=!1,V.dragging=!1,V.pointerId=G.pointerId,V.downX=Z.x,V.downY=Z.y,V.downTime=performance.now(),V.grabOffsetX=U.x-Z.x,V.grabOffsetY=U.y-Z.y,V.targetX=U.x,V.targetY=U.y,V.dragVx=0,V.dragVy=0,V.dragDistance=0,V.lastPointerX=Z.x,V.lastPointerY=Z.y,V.lastPointerTime=V.downTime},N=G=>{const V=z.current,U=O(G.clientX,G.clientY);if(b.current={x:U.x,y:U.y,active:!0},V.pointerDown&&V.pointerId===G.pointerId){const Z=Math.hypot(U.x-V.downX,U.y-V.downY);if(!V.movedBeyondDeadzone&&Z>BC&&(V.movedBeyondDeadzone=!0,V.dragging=!0,D(!0)),V.dragging){const W=performance.now(),H=Math.max(8,W-V.lastPointerTime),ue=U.x-V.lastPointerX,ne=U.y-V.lastPointerY;V.dragDistance+=Math.hypot(ue,ne);const oe=ue/H*16.667,ge=ne/H*16.667;V.dragVx=V.dragVx*.55+oe*.45,V.dragVy=V.dragVy*.55+ge*.45,V.targetX=U.x+V.grabOffsetX,V.targetY=U.y+V.grabOffsetY,V.lastPointerX=U.x,V.lastPointerY=U.y,V.lastPointerTime=W}}if(p.current&&G.pointerType==="mouse"){const Z=p.current.getBoundingClientRect();if(Z.width>0&&Z.height>0){const W=((G.clientX-Z.left)/Z.width-.5)*2,H=((G.clientY-Z.top)/Z.height-.5)*2;V.hoverActive=!0,V.hoverNx=Math.max(-1,Math.min(1,W)),V.hoverNy=Math.max(-1,Math.min(1,H))}}},te=()=>{M(G=>!G)},j=G=>{const V=z.current;if(!V.pointerDown||V.pointerId!==G.pointerId)return;G.currentTarget.hasPointerCapture(G.pointerId)&&G.currentTarget.releasePointerCapture(G.pointerId);const U=O(G.clientX,G.clientY),Z=Math.hypot(U.x-V.downX,U.y-V.downY),W=performance.now()-V.downTime,H=G.type==="pointerup"&&(!V.movedBeyondDeadzone||Z<FC&&W<zC);if(!H&&V.dragging){const ue=V.nodes[wn-1];if(ue){const ne=Math.max(-10,Math.min(10,V.dragVx*.45)),oe=Math.max(-8,Math.min(8,V.dragVy*.45));ue.oldX=ue.x-ne,ue.oldY=ue.y-oe}}V.pointerDown=!1,V.movedBeyondDeadzone=!1,V.dragging=!1,V.pointerId=-1,D(!1),H&&(G.button===0||G.pointerType!=="mouse")&&te()},K=()=>{z.current.hoverActive=!1};return h.jsx("div",{className:"w-full max-w-[420px] flex flex-col items-center",children:h.jsxs("div",{ref:t,onPointerMove:F,onPointerLeave:P,className:"lanyard-stage",children:[h.jsx(hE,{pointerRef:b}),h.jsxs("svg",{"aria-hidden":"true",className:"absolute inset-0 w-full h-full pointer-events-none overflow-visible z-[15]",children:[h.jsx("defs",{children:h.jsxs("linearGradient",{id:"lanyard-metal",x1:"0%",y1:"0%",x2:"100%",y2:"0%",children:[h.jsx("stop",{offset:"0%",stopColor:"#5a6b75"}),h.jsx("stop",{offset:"35%",stopColor:"#d0dde3"}),h.jsx("stop",{offset:"65%",stopColor:"#7a8c96"}),h.jsx("stop",{offset:"100%",stopColor:"#e5edf1"})]})}),h.jsx("path",{ref:i,d:`M 200 ${ra} L 200 ${ra+(wn-1)*Sr}`,fill:"none",stroke:"rgba(0,0,0,0.45)",strokeWidth:"22",strokeLinecap:"round",style:{filter:"blur(4px)"}}),h.jsx("path",{ref:s,d:`M 200 ${ra} L 200 ${ra+(wn-1)*Sr}`,fill:"none",stroke:"var(--strap-fabric)",strokeWidth:"16",strokeLinecap:"round"}),h.jsx("path",{ref:l,d:`M 200 ${ra} L 200 ${ra+(wn-1)*Sr}`,fill:"none",stroke:"var(--strap-stitch)",strokeWidth:"11",strokeDasharray:"1.5 4",opacity:"0.7"}),h.jsxs("g",{ref:d,transform:`translate(200, ${ra})`,children:[h.jsx("circle",{cx:"0",cy:"0",r:"8",fill:"#091016",stroke:"url(#lanyard-metal)",strokeWidth:"2"}),h.jsx("circle",{cx:"0",cy:"0",r:"3",fill:"var(--accent)"})]}),h.jsxs("g",{ref:f,transform:`translate(200, ${ra+(wn-1)*Sr})`,children:[h.jsx("rect",{x:"-10",y:"-18",width:"20",height:"7",rx:"2",fill:"url(#lanyard-metal)",stroke:"#243138",strokeWidth:"0.8"}),h.jsx("path",{d:"M -7 -11 L 7 -11 L 5 -4 L -5 -4 Z",fill:"url(#lanyard-metal)",stroke:"#243138",strokeWidth:"0.8"}),h.jsx("circle",{cx:"0",cy:"-1",r:"4",fill:"none",stroke:"url(#lanyard-metal)",strokeWidth:"2"}),h.jsx("path",{d:"M -3 1 C -3 6, -4 11, 0 14 C 4 11, 3 6, 3 1 Z",fill:"url(#lanyard-metal)",stroke:"#1e2a30",strokeWidth:"0.8"}),h.jsx("circle",{cx:"0",cy:"4",r:"1.4",fill:"#1e2a30"})]})]}),h.jsx("div",{ref:p,onPointerDown:E,onPointerMove:N,onPointerUp:j,onPointerCancel:j,onPointerLeave:K,className:`lanyard-card-wrap ${T?"is-dragging":""}`,children:h.jsxs("div",{ref:v,className:"lanyard-card-3d",children:[h.jsxs("div",{ref:m,className:`lanyard-face flex flex-col justify-between p-4 ${S?"pointer-events-none":"pointer-events-auto"}`,children:[h.jsx("div",{ref:g,className:"lanyard-glare",children:h.jsx("div",{className:"lanyard-holo-stripe"})}),h.jsx("div",{className:"relative z-10 flex justify-center pt-0.5 mb-2",children:h.jsx("div",{className:"w-11 h-3 rounded-full border shadow-inner",style:{backgroundColor:"var(--bg-base)",borderColor:"var(--hairline-strong)"}})}),h.jsxs("div",{className:"relative z-10 flex items-center justify-between gap-2 mb-2.5",children:[h.jsxs("div",{className:"flex items-center gap-1.5",children:[h.jsx("span",{className:"w-2 h-2 inline-block",style:{backgroundColor:"var(--accent)"}}),h.jsx("span",{className:"font-display text-base tracking-[0.06em]",style:{color:"var(--ink-50)"},children:Et.brand})]}),h.jsxs("div",{className:"flex items-center gap-1.5",children:[h.jsx("span",{className:"font-mono-tab text-[0.6rem] tracking-[0.14em]",style:{color:"var(--ink-400)"},children:o==="vi"?"THẺ // 2026":"PASS // 2026"}),h.jsx("button",{type:"button",tabIndex:S?-1:0,"aria-label":Be.hero.flipBadge[o],title:Be.hero.flipBadge[o],onPointerDown:G=>G.stopPropagation(),onPointerUp:G=>G.stopPropagation(),onClick:G=>{G.stopPropagation(),G.currentTarget.blur(),te()},className:"w-6 h-6 rounded-[4px] border inline-flex items-center justify-center bg-transparent cursor-pointer transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]",style:{borderColor:"var(--hairline-strong)",color:"var(--ink-300)"},children:h.jsx(Mx,{className:"w-3 h-3"})})]})]}),h.jsx("div",{className:"relative z-10 w-full aspect-[4/3.6] rounded-[8px] overflow-hidden border mb-3",style:{borderColor:"var(--badge-rim-inner)",backgroundColor:"var(--bg-plate)"},children:h.jsx("img",{src:Et.avatarImage,alt:Et.fullName,draggable:!1,className:"w-full h-full object-cover object-[52%_18%] scale-[1.06] block select-none"})}),h.jsxs("div",{className:"relative z-10 mb-2",children:[h.jsx("div",{className:"font-display text-[1.45rem] leading-tight tracking-[-0.01em]",style:{color:"var(--ink-50)"},children:Et.fullName}),h.jsx("div",{className:"font-editorial text-[0.95rem] leading-snug",style:{color:"var(--ink-300)"},children:o==="vi"?"Kỹ sư phần mềm Full-Stack":"Full-Stack Software Engineer"})]}),h.jsxs("div",{className:"relative z-10 pt-2 border-t flex items-center justify-between gap-2",style:{borderColor:"var(--hairline)"},children:[h.jsx("div",{"aria-hidden":"true",className:"flex items-center gap-[2px] h-4 opacity-70",children:[2,1,3,1,2,1,1,2,3,1,2,1,2].map((G,V)=>h.jsx("span",{className:"h-full inline-block",style:{width:`${G}px`,backgroundColor:V%4===0?"var(--accent)":"var(--ink-300)"}},V))}),h.jsxs("div",{className:"font-mono-tab text-[0.58rem] tracking-[0.1em] text-right",style:{color:"var(--ink-400)"},children:[h.jsx("div",{children:"ID: TP-2026-FSE"}),h.jsx("div",{children:"10.82°N · 106.63°E"})]})]})]}),h.jsxs("div",{ref:_,style:{visibility:"hidden"},className:`lanyard-face-back flex flex-col justify-between p-4 ${S?"pointer-events-auto":"pointer-events-none"}`,children:[h.jsx("div",{ref:y,className:"lanyard-glare",children:h.jsx("div",{className:"lanyard-holo-stripe"})}),h.jsxs("div",{className:"relative z-10",children:[h.jsx("div",{className:"w-full h-[2px] mb-2",style:{background:"linear-gradient(90deg, var(--accent) 0%, var(--ember) 100%)"}}),h.jsx("div",{className:"flex justify-center mb-2",children:h.jsx("div",{className:"w-11 h-3 rounded-full border shadow-inner",style:{backgroundColor:"var(--bg-base)",borderColor:"var(--hairline-strong)"}})}),h.jsxs("div",{className:"flex items-center justify-between gap-2 mb-2",children:[h.jsxs("div",{className:"flex items-center gap-1.5",children:[h.jsx("span",{className:"w-2 h-2 inline-block",style:{backgroundColor:"var(--ember)"}}),h.jsx("span",{className:"font-display text-base tracking-[0.06em] leading-none",style:{color:"var(--ink-50)"},children:Et.brand})]}),h.jsx("button",{type:"button",tabIndex:S?0:-1,"aria-label":Be.hero.flipBadge[o],title:Be.hero.flipBadge[o],onPointerDown:G=>G.stopPropagation(),onPointerUp:G=>G.stopPropagation(),onClick:G=>{G.stopPropagation(),G.currentTarget.blur(),te()},className:"w-6 h-6 rounded-[4px] border inline-flex items-center justify-center bg-transparent cursor-pointer transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]",style:{borderColor:"var(--hairline-strong)",color:"var(--ink-300)"},children:h.jsx(Mx,{className:"w-3 h-3"})})]})]}),h.jsxs("div",{className:"relative z-10 flex-1 w-full rounded-[10px] overflow-hidden border my-1.5 pointer-events-none",style:{borderColor:"var(--badge-rim-inner)",backgroundColor:"#151c36"},children:[h.jsx(UC,{isActive:S}),h.jsx("span",{"aria-hidden":"true",className:"absolute top-2.5 left-2.5 w-2.5 h-2.5 border-t border-l pointer-events-none",style:{borderColor:"var(--accent-border)"}}),h.jsx("span",{"aria-hidden":"true",className:"absolute top-2.5 right-2.5 w-2.5 h-2.5 border-t border-r pointer-events-none",style:{borderColor:"var(--ember-border)"}}),h.jsx("span",{"aria-hidden":"true",className:"absolute bottom-2.5 left-2.5 w-2.5 h-2.5 border-b border-l pointer-events-none",style:{borderColor:"var(--ember-border)"}}),h.jsx("span",{"aria-hidden":"true",className:"absolute bottom-2.5 right-2.5 w-2.5 h-2.5 border-b border-r pointer-events-none",style:{borderColor:"var(--accent-border)"}})]}),h.jsxs("div",{className:"relative z-10 pt-2 border-t flex items-center justify-between font-mono-tab text-[0.58rem] tracking-[0.14em]",style:{borderColor:"var(--hairline)",color:"var(--ink-400)"},children:[h.jsxs("span",{className:"inline-flex items-center gap-1.5",style:{color:"var(--accent)"},children:[h.jsx("span",{className:"w-1.5 h-1.5 rounded-full animate-pulse",style:{backgroundColor:"var(--accent)"}}),Et.brand]}),h.jsx("span",{children:"2026"})]})]})]})})]})})}function GC({lang:o,onCopyEmail:t,emailCopied:i}){const s=fE();return h.jsx("section",{id:"about",className:"relative min-h-[100dvh] flex flex-col justify-center overflow-x-clip pt-24 pb-12 md:pt-20 md:pb-14",style:{backgroundColor:"var(--bg-base)",backgroundImage:"var(--hero-halo)"},children:h.jsx("div",{className:"shell",children:h.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center",children:[h.jsxs("div",{className:"lg:col-span-7 flex flex-col items-start",children:[s&&h.jsx("div",{className:"mb-5",children:h.jsxs("span",{className:"inline-flex items-center gap-2 font-mono-tab text-[0.72rem] tracking-widest px-2.5 py-1 rounded-[3px] border",style:{color:"var(--ink-400)",borderColor:"var(--hairline-strong)"},children:[h.jsx("span",{className:"w-1.5 h-1.5 rounded-full animate-pulse",style:{backgroundColor:"var(--accent)"}}),o==="vi"?"TP. HCM":"HCMC"," · ",s," GMT+7"]})}),h.jsxs("h1",{className:"font-display display-safe m-0 select-none",style:{fontSize:"clamp(3.6rem, 1.5rem + 7.2vw, 8.6rem)",lineHeight:1.18,color:"var(--ink-50)"},children:[h.jsx("span",{className:"block",children:Et.fullNameLine1}),h.jsxs("span",{className:"block mt-1",style:{color:"var(--ink-100)"},children:[Et.fullNameLine2,h.jsx("span",{style:{color:"var(--accent)"},children:"."})]})]}),h.jsx("p",{className:"font-editorial mt-4 mb-2",style:{fontSize:"clamp(1.25rem, 1.05rem + 0.5vw, 1.55rem)",color:"var(--ink-300)"},children:Et.roleLocation[o]}),h.jsx("p",{className:"text-base sm:text-lg max-w-[44ch] mb-7 font-normal",style:{color:"var(--ink-150)"},children:Et.headlineLede[o]}),h.jsxs("div",{className:"flex flex-wrap items-center gap-3.5 mb-8",children:[h.jsxs("a",{href:"#portfolio",className:"btn-primary",children:[h.jsx("span",{children:Be.hero.ctaProjects[o]}),h.jsx(SM,{className:"w-4 h-4"})]}),h.jsxs("a",{href:"#contact",className:"btn-secondary",children:[h.jsx(Xp,{className:"w-4 h-4"}),h.jsx("span",{children:Be.hero.ctaContact[o]})]}),h.jsxs("button",{type:"button",onClick:t,className:"inline-flex items-center gap-2 px-3 py-2 text-xs font-mono-tab tracking-wider bg-transparent border-0 cursor-pointer transition-colors",style:{color:i?"var(--accent)":"var(--ink-400)"},onMouseEnter:l=>{i||(l.currentTarget.style.color="var(--ink-100)")},onMouseLeave:l=>{i||(l.currentTarget.style.color="var(--ink-400)")},children:[i?h.jsx(Iu,{className:"w-3.5 h-3.5"}):h.jsx(Ml,{className:"w-3.5 h-3.5"}),h.jsx("span",{children:i?Be.hero.copied[o]:Et.contact.email})]})]}),h.jsx("dl",{className:"w-full max-w-[540px] grid grid-cols-3 pt-5 border-t",style:{borderColor:"var(--hairline)"},children:Et.stats.map((l,f)=>h.jsxs("div",{className:f>0?"pl-4 sm:pl-6 border-l":"pr-4",style:f>0?{borderColor:"var(--hairline)"}:void 0,children:[h.jsx("dt",{className:"font-mono-tab text-[0.65rem] sm:text-[0.68rem] tracking-[0.14em] uppercase mb-1",style:{color:"var(--ink-400)"},children:l.label[o]}),h.jsx("dd",{className:"font-display text-2xl sm:text-3xl m-0",style:{color:"var(--ink-50)"},children:l.value})]},l.value))})]}),h.jsx("div",{className:"lg:col-span-5 flex flex-col items-center",children:h.jsx(HC,{lang:o})})]})})})}function VC(){const o=Xe.useRef(null);Xe.useEffect(()=>{const i=o.current;if(!i||typeof i.getAnimations!="function"||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let l=window.scrollY,f=performance.now(),d;const p=m=>{i.getAnimations().forEach(g=>{try{g.playbackRate=m}catch{}})},v=()=>{const m=performance.now(),_=Math.max(16,m-f),y=Math.abs(window.scrollY-l)/_,b=Math.min(2.8,Math.max(1,1+y*1.15));p(b),l=window.scrollY,f=m,d&&window.clearTimeout(d),d=window.setTimeout(()=>p(1),160)};return window.addEventListener("scroll",v,{passive:!0}),()=>{window.removeEventListener("scroll",v),d&&window.clearTimeout(d)}},[]);const t=[...Ex,...Ex];return h.jsx("div",{"aria-label":"Core technologies ticker",className:"marquee-wrapper border-y py-6 overflow-hidden select-none",style:{backgroundColor:"var(--bg-deepest)",borderColor:"var(--hairline)"},children:h.jsx("div",{className:"marquee-mask",children:h.jsx("div",{ref:o,className:"marquee-track items-center",children:t.map((i,s)=>h.jsxs("span",{className:"inline-flex items-center",children:[h.jsx("span",{className:"font-display text-3xl sm:text-4xl tracking-[0.04em] px-6 transition-colors duration-200 hover:text-[var(--accent)]",style:{color:"var(--ink-400)"},children:i}),h.jsx("span",{"aria-hidden":"true",className:"w-1.5 h-1.5 inline-block rotate-45",style:{backgroundColor:"var(--accent)",opacity:.65}})]},`${i}-${s}`))})})})}function jC({iconKey:o}){const t="w-[18px] h-[18px] stroke-[1.6]";switch(o){case"code":return h.jsx(VM,{className:t});case"terminal":return h.jsx(Y1,{className:t});case"coffee":return h.jsx(XM,{className:t});case"layout":return h.jsx(N1,{className:t});case"atom":return h.jsx(NM,{className:t});case"triangle":return h.jsx(Z1,{className:t});case"server":return h.jsx(H1,{className:t});case"zap":return h.jsx(rE,{className:t});case"leaf":return h.jsx(y1,{className:t});case"wind":return h.jsx(eE,{className:t});case"database":return h.jsx(e1,{className:t});case"table":return h.jsx(j1,{className:t});case"layers":return h.jsx(D_,{className:t});case"container":return h.jsx(KM,{className:t});case"workflow":return h.jsx(nE,{className:t});case"cloud":return h.jsx(HM,{className:t});case"globe":return h.jsx(N_,{className:t});case"rocket":return h.jsx(O1,{className:t});case"send":return h.jsx(z1,{className:t});case"fileCode":return h.jsx(s1,{className:t});case"cloudCog":return h.jsx(zM,{className:t});case"kanban":return h.jsx(m1,{className:t});case"languages":return h.jsx(v1,{className:t})}}function XC({lang:o}){const[t,i]=Xe.useState("all"),s=Xe.useRef(null),[l,f]=Xe.useState(null),[d,p]=Xe.useState(null),v=eu.reduce((_,g)=>_+g.items.length,0),m=t==="all"?eu:eu.filter(_=>_.id===t);return Xe.useEffect(()=>{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let g=0;const y=()=>{g=0;const T=s.current;if(!T)return;const D=T.getBoundingClientRect(),S=window.innerHeight*.52;if(S<D.top||S>D.bottom){f(null);return}const M=Array.from(T.querySelectorAll("[data-skill-row]"));if(!M.length){f(null);return}let L=null,z=1/0;for(const O of M){const F=O.getBoundingClientRect(),P=(F.top+F.bottom)/2,E=Math.abs(P-S);E<z&&(z=E,L=O)}if(L){const O=L.getBoundingClientRect();f(O.bottom-D.top-1)}},b=()=>{g||(g=window.requestAnimationFrame(y))};return y(),window.addEventListener("scroll",b,{passive:!0}),window.addEventListener("resize",b,{passive:!0}),()=>{window.removeEventListener("scroll",b),window.removeEventListener("resize",b),g&&window.cancelAnimationFrame(g)}},[t]),Xe.useEffect(()=>{const _=Array.from(document.querySelectorAll("[data-skill-row]"));if(!_.length)return;if(window.matchMedia("(prefers-reduced-motion: reduce)").matches||typeof IntersectionObserver>"u"){_.forEach(T=>T.classList.add("is-visible"));return}const y=[],b=new IntersectionObserver(T=>{T.filter(S=>S.isIntersecting).sort((S,M)=>{const L=Number(S.target.dataset.skillRow??0),z=Number(M.target.dataset.skillRow??0);return L-z}).forEach((S,M)=>{const L=S.target;b.unobserve(L);const z=window.setTimeout(()=>{L.classList.add("is-visible")},M*55);y.push(z)})},{threshold:.15,rootMargin:"0px 0px -48px 0px"});return _.forEach(T=>{T.classList.contains("is-visible")||b.observe(T)}),()=>{b.disconnect(),y.forEach(T=>window.clearTimeout(T))}},[t]),h.jsx("section",{id:"skills",className:"py-24 md:py-32",style:{backgroundColor:"var(--bg-base)"},children:h.jsxs("div",{className:"shell",children:[h.jsxs("div",{className:"reveal flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12",children:[h.jsxs("div",{children:[h.jsx("div",{className:"section-bar"}),h.jsx("span",{className:"eyebrow block mb-3",children:Be.skills.eyebrow[o]}),h.jsxs("div",{className:"flex flex-wrap items-baseline gap-x-5 gap-y-2",children:[h.jsx("h2",{className:"font-display display-safe m-0",style:{fontSize:"clamp(2.8rem, 5.2vw, 4.75rem)",color:"var(--ink-50)"},children:Be.skills.title[o]}),h.jsxs("span",{className:"font-mono-tab text-xs tracking-[0.14em] uppercase",style:{color:"var(--ink-400)"},children:[v," ",Be.skills.summaryUnit[o]]})]})]}),h.jsxs("div",{role:"tablist","aria-label":"Filter skills by category",className:"flex flex-wrap gap-1.5",children:[h.jsxs("button",{type:"button",role:"tab","aria-selected":t==="all",onClick:()=>i("all"),className:"px-3 py-1.5 text-xs font-mono-tab tracking-wider rounded-[3px] border cursor-pointer transition-colors",style:{borderColor:t==="all"?"var(--accent)":"var(--hairline-strong)",backgroundColor:t==="all"?"var(--accent-dim)":"transparent",color:t==="all"?"var(--accent)":"var(--ink-300)"},children:[Be.skills.allFilter[o]," (",v,")"]}),eu.map(_=>{const g=t===_.id;return h.jsxs("button",{type:"button",role:"tab","aria-selected":g,onClick:()=>i(_.id),className:"px-3 py-1.5 text-xs font-mono-tab tracking-wider rounded-[3px] border cursor-pointer transition-colors",style:{borderColor:g?"var(--accent)":"var(--hairline-strong)",backgroundColor:g?"var(--accent-dim)":"transparent",color:g?"var(--accent)":"var(--ink-300)"},children:[_.shortLabel[o]," (",_.items.length,")"]},_.id)})]})]}),h.jsxs("div",{ref:s,className:"relative space-y-14",children:[l!==null&&h.jsx("div",{"aria-hidden":"true",className:"skills-scanline hidden md:block",style:{top:`${l}px`}}),m.map(_=>h.jsxs("div",{children:[h.jsxs("div",{className:"reveal flex items-center justify-between mb-4",children:[h.jsx("h3",{className:"eyebrow m-0",children:_.title[o]}),h.jsxs("span",{className:"font-mono-tab text-[0.7rem] tracking-widest",style:{color:"var(--ink-400)"},children:[String(_.items.length).padStart(2,"0")," ",o==="vi"?"MỤC":"ITEMS"]})]}),h.jsx("ol",{className:"m-0 p-0 list-none border-t",style:{borderColor:"var(--hairline)"},children:_.items.map(g=>{const y=d===g.index;return h.jsxs("li",{"data-skill-row":g.index,className:"skill-row-reveal group relative grid grid-cols-[52px_1fr_auto] sm:grid-cols-[64px_minmax(0,1fr)_auto_44px] items-center gap-4 py-4 sm:py-5 px-2 sm:px-3 border-b",style:{borderColor:y?"var(--accent)":"var(--hairline)",backgroundColor:y?"var(--accent-dim)":"transparent"},onMouseEnter:b=>{if(p(g.index),s.current){const T=s.current.getBoundingClientRect(),D=b.currentTarget.getBoundingClientRect();f(D.bottom-T.top-1)}},onMouseLeave:()=>{p(null)},children:[h.jsx("span",{className:"font-mono-tab text-xs tracking-widest transition-colors duration-200 group-hover:text-[var(--accent)]",style:{color:"var(--ink-400)"},children:g.index}),h.jsx("span",{className:"text-lg sm:text-[1.22rem] font-bold tracking-[-0.01em] transition-transform duration-200 group-hover:translate-x-1",style:{color:"var(--ink-50)"},children:g.name}),h.jsx("span",{className:"hidden sm:inline-block font-mono-tab text-[0.72rem] tracking-wide text-right",style:{color:"var(--ink-400)"},children:g.note?g.note[o]:""}),h.jsx("span",{className:"flex justify-end transition-colors duration-200 group-hover:text-[var(--accent)]",style:{color:"var(--ink-400)"},children:h.jsx(jC,{iconKey:g.iconKey})})]},g.index)})})]},_.id))]})]})})}const qC={parking:"45, 212, 191",gas:"245, 166, 74",smartmeet:"56, 189, 248",gallery:"244, 114, 182",birthday:"251, 191, 36"};function Pu({project:o,variant:t="primary",imageUrl:i,unfoldDelayMs:s=0,disableUnfold:l=!1}){const f=Xe.useRef(null),[d,p]=Xe.useState(l);Xe.useEffect(()=>{if(l){p(!0);return}if(window.matchMedia("(prefers-reduced-motion: reduce)").matches||typeof IntersectionObserver>"u"){p(!0);return}const b=f.current;if(!b)return;let T;const D=new IntersectionObserver(S=>{for(const M of S)M.isIntersecting&&(D.unobserve(b),s>0?T=window.setTimeout(()=>p(!0),s):p(!0))},{threshold:.15,rootMargin:"0px 0px -48px 0px"});return D.observe(b),()=>{D.disconnect(),T&&window.clearTimeout(T)}},[l,s]);const v=y=>{const b=f.current;if(!b)return;const T=b.getBoundingClientRect(),D=y.clientX-T.left,S=y.clientY-T.top;b.style.setProperty("--mx",`${D.toFixed(1)}px`),b.style.setProperty("--my",`${S.toFixed(1)}px`)},m=qC[o.visualTheme],_=o.imageFit==="contain"?"object-contain":"object-cover",g=o.imagePosition==="bottom"?"object-bottom":o.imagePosition==="center"?"object-center":"object-top";return h.jsxs("div",{ref:f,onPointerMove:v,className:`project-plate-unfold ${d?"is-unfolded":""} project-plate-glow relative aspect-[16/10] w-full overflow-hidden border rounded-[4px] select-none`,style:{borderColor:"var(--hairline-strong)",backgroundColor:i&&o.imageBg?o.imageBg:"var(--bg-deepest)","--glow-rgb":m},children:[h.jsx("div",{className:"project-plate-media relative w-full h-full",children:i?h.jsx("img",{src:i,alt:o.title,loading:"lazy",className:`w-full h-full ${_} ${g}`}):h.jsxs(h.Fragment,{children:[h.jsx("div",{"aria-hidden":"true",className:"absolute inset-0 opacity-25 pointer-events-none",style:{backgroundImage:"linear-gradient(to right, var(--hairline) 1px, transparent 1px), linear-gradient(to bottom, var(--hairline) 1px, transparent 1px)",backgroundSize:"36px 36px"}}),o.visualTheme==="parking"&&t==="primary"&&h.jsxs("div",{className:"relative z-10 h-full p-5 sm:p-7 flex flex-col justify-between",children:[h.jsxs("div",{className:"flex items-center justify-between font-mono-tab text-[0.65rem] tracking-[0.15em]",children:[h.jsxs("span",{className:"inline-flex items-center gap-2",style:{color:"var(--accent)"},children:[h.jsx("span",{className:"w-1.5 h-1.5 rounded-full",style:{backgroundColor:"var(--accent)"}}),"SMART PARKING · LIVE ZONE MAP"]}),h.jsx("span",{style:{color:"var(--ink-400)"},children:"ZONE A / B"})]}),h.jsx("div",{className:"grid grid-cols-4 gap-2.5 sm:gap-3 my-auto py-3",children:[{id:"A-01",open:!0},{id:"A-02",open:!1},{id:"A-03",open:!0},{id:"A-04",open:!0,active:!0},{id:"B-01",open:!1},{id:"B-02",open:!1},{id:"B-03",open:!0},{id:"B-04",open:!1}].map(y=>h.jsxs("div",{className:"rounded-[3px] border px-2.5 py-3 flex flex-col justify-between transition-transform duration-300 group-hover:-translate-y-0.5",style:{borderColor:y.active?"var(--accent)":y.open?"var(--accent-border)":"var(--hairline-strong)",backgroundColor:y.active?"var(--accent-dim)":y.open?"rgba(45, 212, 191, 0.04)":"var(--bg-plate)"},children:[h.jsx("span",{className:"font-mono-tab text-[0.65rem] font-medium",style:{color:y.open?"var(--ink-100)":"var(--ink-400)"},children:y.id}),h.jsx("span",{className:"font-mono-tab text-[0.58rem] mt-2 uppercase tracking-wider",style:{color:y.open?"var(--accent)":"var(--ink-400)"},children:y.active?"BOOKED":y.open?"FREE":"IN USE"})]},y.id))}),h.jsxs("div",{className:"flex items-center justify-between pt-3 border-t font-mono-tab text-[0.64rem]",style:{borderColor:"var(--hairline)",color:"var(--ink-400)"},children:[h.jsx("span",{children:"CAPACITY: 48 / 64 SLOTS"}),h.jsx("span",{style:{color:"var(--accent)"},children:"REAL-TIME SYNC"})]})]}),o.visualTheme==="parking"&&t==="secondary"&&h.jsxs("div",{className:"relative z-10 h-full p-5 sm:p-7 flex flex-col justify-between",children:[h.jsxs("div",{className:"flex items-center justify-between font-mono-tab text-[0.65rem] tracking-[0.15em]",children:[h.jsx("span",{style:{color:"var(--ember-hover)"},children:"RESERVATION RECEIPT"}),h.jsx("span",{style:{color:"var(--ink-400)"},children:"#PK-2026"})]}),h.jsxs("div",{className:"my-auto rounded-[3px] border p-4 sm:p-5 space-y-3",style:{borderColor:"var(--hairline-strong)",backgroundColor:"var(--bg-base)"},children:[h.jsxs("div",{className:"flex items-baseline justify-between",children:[h.jsx("span",{className:"font-display text-2xl",style:{color:"var(--ink-50)"},children:"BAY A-04"}),h.jsx("span",{className:"font-mono-tab text-[0.65rem] px-2 py-0.5 border rounded-[2px]",style:{borderColor:"var(--accent-border)",color:"var(--accent)"},children:"CONFIRMED"})]}),h.jsxs("div",{className:"space-y-1.5 pt-2 border-t font-mono-tab text-xs",style:{borderColor:"var(--hairline)"},children:[h.jsxs("div",{className:"flex justify-between",children:[h.jsx("span",{style:{color:"var(--ink-400)"},children:"DURATION"}),h.jsx("span",{style:{color:"var(--ink-150)"},children:"08:30 — 12:30"})]}),h.jsxs("div",{className:"flex justify-between",children:[h.jsx("span",{style:{color:"var(--ink-400)"},children:"ESTIMATED FEE"}),h.jsx("span",{style:{color:"var(--ink-100)"},children:"50,000 VND"})]}),h.jsxs("div",{className:"flex justify-between",children:[h.jsx("span",{style:{color:"var(--ink-400)"},children:"DEPOSIT (50%)"}),h.jsx("span",{style:{color:"var(--accent)"},children:"25,000 VND"})]})]})]}),h.jsxs("div",{className:"flex items-center justify-between pt-3 border-t font-mono-tab text-[0.64rem]",style:{borderColor:"var(--hairline)",color:"var(--ink-400)"},children:[h.jsx("span",{children:"CHECK-IN · QR PASS"}),h.jsx("span",{children:"01 / DIPTYCH B"})]})]}),o.visualTheme==="gas"&&h.jsxs("div",{className:"relative z-10 h-full p-5 sm:p-7 flex flex-col justify-between",children:[h.jsxs("div",{className:"flex items-center justify-between font-mono-tab text-[0.65rem] tracking-[0.15em]",children:[h.jsx("span",{style:{color:"var(--ember-hover)"},children:"GAS THÀNH NAM · COMMERCE & OPS"}),h.jsx("span",{style:{color:"var(--ink-400)"},children:"4 PORTALS"})]}),h.jsxs("div",{className:"my-auto grid grid-cols-12 gap-3 items-stretch",children:[h.jsxs("div",{className:"col-span-7 rounded-[3px] border p-4 flex flex-col justify-between",style:{borderColor:"var(--hairline-strong)",backgroundColor:"var(--bg-base)"},children:[h.jsx("span",{className:"font-mono-tab text-[0.62rem]",style:{color:"var(--ink-400)"},children:"DELIVERY PIPELINE"}),h.jsx("div",{className:"space-y-2.5 my-3",children:[{label:"01 · Đặt bình & Thanh toán"},{label:"02 · Duyệt đơn & Điều phối"},{label:"03 · Shipper giao & Đổi vỏ"}].map(y=>h.jsxs("div",{className:"flex items-center gap-2.5",children:[h.jsx("span",{className:"w-2 h-2 shrink-0",style:{backgroundColor:"var(--ember)"}}),h.jsx("span",{className:"text-xs font-medium",style:{color:"var(--ink-100)"},children:y.label})]},y.label))}),h.jsxs("div",{className:"flex gap-1.5 font-mono-tab text-[0.58rem]",style:{color:"var(--ink-400)"},children:[h.jsx("span",{className:"px-1.5 py-0.5 border",style:{borderColor:"var(--hairline-strong)"},children:"CUSTOMER"}),h.jsx("span",{className:"px-1.5 py-0.5 border",style:{borderColor:"var(--hairline-strong)"},children:"SHIPPER"}),h.jsx("span",{className:"px-1.5 py-0.5 border",style:{borderColor:"var(--hairline-strong)"},children:"ADMIN"})]})]}),h.jsxs("div",{className:"col-span-5 rounded-[3px] border p-4 flex flex-col justify-between",style:{borderColor:"var(--ember-border)",background:"linear-gradient(160deg, var(--ember-dim), transparent 75%)"},children:[h.jsx("span",{className:"font-mono-tab text-[0.62rem]",style:{color:"var(--ember-hover)"},children:"INVENTORY"}),h.jsxs("div",{children:[h.jsx("div",{className:"font-display text-3xl",style:{color:"var(--ink-50)"},children:"12KG"}),h.jsx("div",{className:"font-mono-tab text-[0.62rem] mt-1",style:{color:"var(--ink-300)"},children:"FULL / EMPTY SYNC"})]}),h.jsx("span",{className:"font-mono-tab text-[0.6rem]",style:{color:"var(--accent)"},children:"ONLINE PAY READY"})]})]}),h.jsxs("div",{className:"flex items-center justify-between pt-3 border-t font-mono-tab text-[0.64rem]",style:{borderColor:"var(--hairline)",color:"var(--ink-400)"},children:[h.jsx("span",{children:"ORDER · INVENTORY · DISPATCH"}),h.jsx("span",{children:"PLATE 02"})]})]}),o.visualTheme==="smartmeet"&&h.jsxs("div",{className:"relative z-10 h-full p-5 sm:p-7 flex flex-col justify-between",children:[h.jsxs("div",{className:"flex items-center justify-between font-mono-tab text-[0.65rem] tracking-[0.15em]",children:[h.jsx("span",{style:{color:"var(--accent)"},children:"SMART MEET · SCHEDULE BOARD"}),h.jsx("span",{style:{color:"var(--ink-400)"},children:"LIVE SYNC"})]}),h.jsx("div",{className:"my-auto space-y-2.5",children:[{time:"09:00",title:"Sprint Planning · Product Core",room:"Room A",active:!0},{time:"11:00",title:"Architecture & API Review",room:"Online",active:!1},{time:"14:30",title:"UI/UX Feedback Session",room:"Room B",active:!1}].map(y=>h.jsxs("div",{className:"grid grid-cols-[54px_1fr_auto] items-center gap-3 px-3.5 py-2.5 border rounded-[3px]",style:{borderColor:y.active?"var(--accent-border)":"var(--hairline-strong)",backgroundColor:y.active?"var(--accent-dim)":"var(--bg-base)"},children:[h.jsx("span",{className:"font-mono-tab text-xs",style:{color:y.active?"var(--accent)":"var(--ink-400)"},children:y.time}),h.jsx("span",{className:"text-xs sm:text-sm font-medium truncate",style:{color:"var(--ink-100)"},children:y.title}),h.jsx("span",{className:"font-mono-tab text-[0.62rem] px-2 py-0.5 border rounded-[2px]",style:{borderColor:"var(--hairline-strong)",color:"var(--ink-300)"},children:y.room})]},y.time))}),h.jsxs("div",{className:"flex items-center justify-between pt-3 border-t font-mono-tab text-[0.64rem]",style:{borderColor:"var(--hairline)",color:"var(--ink-400)"},children:[h.jsx("span",{children:"CONFLICT-FREE BOOKING · TEAM AGENDA"}),h.jsx("span",{children:"PLATE 03"})]})]}),o.visualTheme==="gallery"&&h.jsxs("div",{className:"relative z-10 h-full p-5 sm:p-7 flex flex-col justify-between overflow-hidden",style:{background:"radial-gradient(ellipse 65% 60% at 50% 48%, rgba(244, 114, 182, 0.14), transparent 72%)"},children:[h.jsxs("div",{className:"flex items-center justify-between font-mono-tab text-[0.65rem] tracking-[0.15em]",children:[h.jsx("span",{style:{color:"#f472b6"},children:"VISUAL ARCHIVE · 3D EXHIBITION"}),h.jsx("span",{style:{color:"var(--ink-400)"},children:"CURTAIN REVEAL"})]}),h.jsxs("div",{className:"my-auto flex items-center justify-center gap-3 sm:gap-4 py-2",children:[h.jsx("div",{className:"w-20 sm:w-24 aspect-[3/4] border rounded-[3px] flex items-end p-2 opacity-75 -rotate-6 translate-y-2 transition-transform duration-500 group-hover:-rotate-12",style:{borderColor:"rgba(244, 114, 182, 0.35)",backgroundColor:"var(--bg-base)"},children:h.jsx("span",{className:"font-mono-tab text-[0.55rem]",style:{color:"var(--ink-400)"},children:"01 / WING"})}),h.jsxs("div",{className:"w-28 sm:w-36 aspect-[3/4] border rounded-[3px] flex flex-col items-center justify-center p-3 text-center shadow-lg transition-transform duration-500 group-hover:scale-105",style:{borderColor:"rgba(244, 114, 182, 0.55)",backgroundColor:"var(--bg-plate)"},children:[h.jsx("span",{className:"font-editorial text-xl sm:text-2xl leading-tight",style:{color:"var(--ink-50)"},children:"Ngoc Hien"}),h.jsx("span",{className:"font-mono-tab text-[0.58rem] tracking-[0.2em] uppercase mt-1.5",style:{color:"#f472b6"},children:"GALLERY"})]}),h.jsx("div",{className:"w-20 sm:w-24 aspect-[3/4] border rounded-[3px] flex items-end p-2 opacity-75 rotate-6 translate-y-2 transition-transform duration-500 group-hover:rotate-12",style:{borderColor:"rgba(244, 114, 182, 0.35)",backgroundColor:"var(--bg-base)"},children:h.jsx("span",{className:"font-mono-tab text-[0.55rem]",style:{color:"var(--ink-400)"},children:"3D / ORBIT"})})]}),h.jsxs("div",{className:"flex items-center justify-between pt-3 border-t font-mono-tab text-[0.64rem]",style:{borderColor:"var(--hairline)",color:"var(--ink-400)"},children:[h.jsx("span",{children:"SCROLL CURTAIN · 3D CAROUSEL · LIGHTBOX"}),h.jsx("span",{children:"PLATE 04"})]})]}),o.visualTheme==="birthday"&&h.jsxs("div",{className:"relative z-10 h-full p-5 sm:p-7 flex flex-col justify-between overflow-hidden",style:{background:"radial-gradient(ellipse 60% 60% at 50% 45%, rgba(245, 166, 74, 0.16), transparent 72%)"},children:[h.jsxs("div",{className:"flex items-center justify-between font-mono-tab text-[0.65rem] tracking-[0.15em]",children:[h.jsx("span",{style:{color:"var(--ember-hover)"},children:"INTERACTIVE CELEBRATION · 4 SCENES"}),h.jsx("span",{style:{color:"var(--ink-400)"},children:"FX READY"})]}),h.jsxs("div",{className:"my-auto flex flex-col items-center justify-center py-2",children:[h.jsxs("div",{className:"flex flex-col items-center mb-1",children:[h.jsx("div",{className:"w-2.5 h-4 rounded-full animate-pulse",style:{background:"radial-gradient(circle, #fff3c4 15%, #f59e0b 70%, transparent 100%)",boxShadow:"0 0 14px rgba(245, 158, 11, 0.8)"}}),h.jsx("div",{className:"w-1 h-5 rounded-t-[1px]",style:{backgroundColor:"var(--ember-hover)"}})]}),h.jsx("div",{className:"w-24 h-7 border rounded-t-[3px]",style:{borderColor:"var(--ember-border)",backgroundColor:"var(--bg-base)"}}),h.jsx("div",{className:"w-36 h-9 border border-t-0 rounded-b-[3px] flex items-center justify-center",style:{borderColor:"var(--ember-border)",backgroundColor:"var(--bg-plate)"},children:h.jsx("span",{className:"font-editorial text-sm",style:{color:"var(--ember-hover)"},children:"Make a Wish"})}),h.jsxs("div",{className:"flex items-center gap-2 mt-4",children:[h.jsx("span",{className:"px-2.5 py-1 rounded-[3px] font-mono-tab text-[0.62rem] border",style:{borderColor:"var(--ember-border)",backgroundColor:"var(--ember-dim)",color:"var(--ember-hover)"},children:"BLOW CANDLES"}),h.jsx("span",{className:"px-2.5 py-1 rounded-[3px] font-mono-tab text-[0.62rem] border",style:{borderColor:"var(--hairline-strong)",color:"var(--ink-300)"},children:"OPEN GIFT"})]})]}),h.jsxs("div",{className:"flex items-center justify-between pt-3 border-t font-mono-tab text-[0.64rem]",style:{borderColor:"var(--hairline)",color:"var(--ink-400)"},children:[h.jsx("span",{children:"CAKE MOTION · WISH CARDS · FIREWORKS"}),h.jsx("span",{children:"PLATE 05"})]})]})]})}),h.jsx("div",{"aria-hidden":"true",className:"project-plate-radiance"})]})}function WC({lang:o,onSelectProject:t}){return h.jsx("section",{id:"portfolio",className:"py-24 md:py-32 border-t",style:{backgroundColor:"var(--bg-plate)",borderColor:"var(--hairline)"},children:h.jsxs("div",{className:"shell",children:[h.jsxs("div",{className:"reveal mb-16",children:[h.jsx("div",{className:"section-bar"}),h.jsx("span",{className:"eyebrow block mb-3",children:Be.projects.eyebrow[o]}),h.jsx("h2",{className:"font-display display-safe m-0",style:{fontSize:"clamp(2.8rem, 5.2vw, 4.75rem)",color:"var(--ink-50)"},children:Be.projects.title[o]})]}),h.jsx("div",{className:"space-y-24 md:space-y-32",children:sE.map((i,s)=>{const l=s===0,f=s%2===1;return l?h.jsxs("article",{className:"group",children:[h.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-5 mb-9",children:[h.jsx(Pu,{project:i,variant:"primary",imageUrl:i.image,unfoldDelayMs:0}),h.jsx(Pu,{project:i,variant:"secondary",imageUrl:i.secondaryImage,unfoldDelayMs:140})]}),h.jsxs("div",{className:"reveal grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-2 items-start",children:[h.jsxs("div",{className:"lg:col-span-6",children:[h.jsxs("div",{className:"flex items-baseline gap-4 mb-2",children:[h.jsx("span",{"aria-hidden":"true",className:"font-display text-6xl sm:text-7xl leading-none select-none",style:{color:"var(--bg-ghost)"},children:i.number}),h.jsx(w_,{scope:i.scope,lang:o})]}),h.jsx("h3",{className:"text-2xl sm:text-3xl font-bold tracking-[-0.015em] mb-2",style:{color:"var(--ink-50)"},children:i.title}),h.jsx("p",{className:"font-editorial text-lg mb-3",style:{color:"var(--ink-300)"},children:i.subtitle[o]}),h.jsx("p",{className:"text-[0.96rem] max-w-[48ch] mb-6",style:{color:"var(--ink-150)"},children:i.summary[o]}),h.jsxs("div",{className:"flex flex-wrap items-center gap-4 sm:gap-5",children:[i.liveUrl&&h.jsxs("a",{href:i.liveUrl,target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center gap-2 px-3.5 py-2 rounded-[4px] border text-sm font-bold no-underline transition-colors",style:{borderColor:"var(--accent-border)",backgroundColor:"var(--accent-dim)",color:"var(--accent)"},children:[h.jsx(El,{className:"w-3.5 h-3.5"}),h.jsx("span",{children:Be.projects.visitLive[o]}),h.jsx(uo,{className:"w-4 h-4"})]}),h.jsxs("button",{type:"button",onClick:()=>t(i),className:"inline-flex items-center gap-2 text-sm font-bold bg-transparent border-0 border-b pb-1 cursor-pointer transition-colors",style:{color:"var(--accent)",borderColor:"var(--accent)"},children:[h.jsx(bx,{className:"w-4 h-4"}),h.jsx("span",{children:Be.projects.viewDetails[o]})]})]})]}),h.jsx("div",{className:"lg:col-span-6",children:h.jsx(C_,{project:i,lang:o})})]})]},i.id):h.jsx("article",{className:"group pt-12 border-t",style:{borderColor:"var(--hairline)"},children:h.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12 items-center",children:[h.jsxs("div",{className:`reveal lg:col-span-6 ${f?"lg:order-1":"lg:order-2"}`,children:[h.jsxs("div",{className:"flex items-baseline gap-4 mb-2",children:[h.jsx("span",{"aria-hidden":"true",className:"font-display text-6xl sm:text-7xl leading-none select-none",style:{color:"var(--bg-ghost)"},children:i.number}),h.jsx(w_,{scope:i.scope,lang:o})]}),h.jsx("h3",{className:"text-2xl sm:text-3xl font-bold tracking-[-0.015em] mb-1.5",style:{color:"var(--ink-50)"},children:i.title}),h.jsx("p",{className:"font-editorial text-lg mb-3",style:{color:"var(--ink-300)"},children:i.subtitle[o]}),h.jsx("p",{className:"text-[0.95rem] max-w-[46ch] mb-6",style:{color:"var(--ink-150)"},children:i.summary[o]}),h.jsx(C_,{project:i,lang:o}),h.jsxs("div",{className:"flex flex-wrap items-center gap-4 sm:gap-5 mt-6",children:[i.liveUrl&&h.jsxs("a",{href:i.liveUrl,target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center gap-2 px-3.5 py-2 rounded-[4px] border text-sm font-bold no-underline transition-colors",style:{borderColor:"var(--accent-border)",backgroundColor:"var(--accent-dim)",color:"var(--accent)"},children:[h.jsx(El,{className:"w-3.5 h-3.5"}),h.jsx("span",{children:Be.projects.visitLive[o]}),h.jsx(uo,{className:"w-4 h-4"})]}),h.jsxs("button",{type:"button",onClick:()=>t(i),className:"inline-flex items-center gap-2 text-sm font-bold bg-transparent border-0 border-b pb-1 cursor-pointer transition-colors",style:{color:"var(--accent)",borderColor:"var(--accent)"},children:[h.jsx(bx,{className:"w-4 h-4"}),h.jsx("span",{children:Be.projects.viewDetails[o]})]})]})]}),h.jsx("div",{className:`lg:col-span-6 ${f?"lg:order-2":"lg:order-1"}`,children:h.jsx("div",{role:"button",tabIndex:0,onClick:()=>t(i),onKeyDown:d=>{(d.key==="Enter"||d.key===" ")&&(d.preventDefault(),t(i))},className:"cursor-pointer focus:outline-none","aria-label":`Inspect ${i.title}`,children:h.jsx(Pu,{project:i,variant:"primary",imageUrl:i.image})})})]})},i.id)})})]})})}function w_({scope:o,lang:t}){const i=o==="team";return h.jsxs("span",{className:"inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[3px] border font-mono-tab text-[0.68rem] tracking-[0.12em] uppercase",style:{borderColor:i?"var(--accent-border)":"var(--ember-border)",backgroundColor:i?"var(--accent-dim)":"var(--ember-dim)",color:i?"var(--accent)":"var(--ember-hover)"},children:[i?h.jsx(P_,{className:"w-3 h-3"}):h.jsx(O_,{className:"w-3 h-3"}),h.jsx("span",{children:i?Be.projects.badgeTeam[t]:Be.projects.badgeSolo[t]})]})}function C_({project:o,lang:t}){const i=[{key:Be.projects.specScope[t],value:o.scope==="team"?Be.projects.badgeTeam[t]:Be.projects.badgeSolo[t]},{key:Be.projects.specType[t],value:o.category[t]},{key:Be.projects.specFocus[t],value:o.focus[t]}];return h.jsx("dl",{className:"m-0 border-t",style:{borderColor:"var(--hairline)"},children:i.map(s=>h.jsxs("div",{className:"grid grid-cols-[120px_1fr] sm:grid-cols-[140px_1fr] gap-4 py-3 border-b items-baseline",style:{borderColor:"var(--hairline)"},children:[h.jsx("dt",{className:"font-mono-tab text-[0.68rem] tracking-[0.14em] uppercase",style:{color:"var(--ink-400)"},children:s.key}),h.jsx("dd",{className:"m-0 text-sm font-medium",style:{color:"var(--ink-100)"},children:s.value})]},s.key))})}function YC({project:o,lang:t,onClose:i}){if(Xe.useEffect(()=>{if(!o)return;const l=document.body.style.overflow;document.body.style.overflow="hidden";const f=d=>{d.key==="Escape"&&i()};return window.addEventListener("keydown",f),()=>{document.body.style.overflow=l,window.removeEventListener("keydown",f)}},[o,i]),!o)return null;const s=o.scope==="team";return h.jsxs("div",{role:"dialog","aria-modal":"true","aria-label":o.title,className:"fixed inset-0 z-[70] flex justify-end",children:[h.jsx("div",{onClick:i,className:"absolute inset-0 bg-black/65 backdrop-blur-[3px]"}),h.jsxs("div",{className:"relative z-10 w-full max-w-[600px] h-full overflow-y-auto border-l p-6 sm:p-9 flex flex-col justify-between",style:{backgroundColor:"var(--bg-base)",borderColor:"var(--hairline-strong)"},children:[h.jsxs("div",{children:[h.jsxs("div",{className:"flex items-center justify-between pb-5 mb-7 border-b",style:{borderColor:"var(--hairline)"},children:[h.jsxs("div",{className:"flex items-center gap-3",children:[h.jsxs("span",{className:"font-mono-tab text-xs tracking-widest",style:{color:"var(--accent)"},children:[t==="vi"?"DỰ ÁN":"PROJECT"," ",o.number]}),h.jsxs("span",{className:"inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[3px] border font-mono-tab text-[0.65rem] tracking-[0.12em] uppercase",style:{borderColor:s?"var(--accent-border)":"var(--ember-border)",backgroundColor:s?"var(--accent-dim)":"var(--ember-dim)",color:s?"var(--accent)":"var(--ember-hover)"},children:[s?h.jsx(P_,{className:"w-3 h-3"}):h.jsx(O_,{className:"w-3 h-3"}),s?Be.projects.badgeTeam[t]:Be.projects.badgeSolo[t]]})]}),h.jsx("button",{type:"button",onClick:i,"aria-label":"Close drawer",className:"w-9 h-9 inline-flex items-center justify-center rounded-[4px] border cursor-pointer transition-colors",style:{borderColor:"var(--hairline-strong)",color:"var(--ink-100)"},children:h.jsx(qp,{className:"w-4 h-4"})})]}),h.jsx("div",{className:"mb-7",children:h.jsx(Pu,{project:o,imageUrl:o.image,disableUnfold:!0})}),h.jsx("h3",{className:"font-display display-safe text-4xl sm:text-5xl m-0 mb-2",style:{color:"var(--ink-50)"},children:o.title}),h.jsx("p",{className:"font-editorial text-xl mb-5",style:{color:"var(--ink-300)"},children:o.subtitle[t]}),h.jsx("p",{className:"text-[0.96rem] leading-relaxed mb-8",style:{color:"var(--ink-150)"},children:o.details[t]}),h.jsxs("div",{className:"mb-8",children:[h.jsx("h4",{className:"eyebrow mb-4",children:Be.projects.drawerHighlights[t]}),h.jsx("ul",{className:"m-0 p-0 list-none border-t",style:{borderColor:"var(--hairline)"},children:o.highlights[t].map((l,f)=>h.jsxs("li",{className:"grid grid-cols-[36px_1fr] gap-3 py-3.5 border-b text-sm",style:{borderColor:"var(--hairline)",color:"var(--ink-150)"},children:[h.jsxs("span",{className:"font-mono-tab text-xs",style:{color:"var(--accent)"},children:["0",f+1]}),h.jsx("span",{children:l})]},l))})]})]}),h.jsxs("div",{className:"pt-5 border-t flex flex-wrap items-center justify-between gap-4",style:{borderColor:"var(--hairline)"},children:[h.jsx("div",{className:"flex flex-wrap items-center gap-3",children:o.liveUrl&&h.jsxs("a",{href:o.liveUrl,target:"_blank",rel:"noopener noreferrer",className:"btn-primary",children:[h.jsx(El,{className:"w-4 h-4"}),h.jsx("span",{children:Be.projects.visitLive[t]}),h.jsx(uo,{className:"w-4 h-4"})]})}),h.jsx("span",{className:"font-mono-tab text-xs",style:{color:"var(--ink-400)"},children:t==="vi"?"NHẤN ESC ĐỂ ĐÓNG":"ESC TO CLOSE"})]})]})]})}const lo=[{id:"problem",num:"01",labelKey:"tabProblem"},{id:"requirements",num:"02",labelKey:"tabRequirements"},{id:"architecture",num:"03",labelKey:"tabArchitecture"},{id:"flow",num:"04",labelKey:"tabFlow"},{id:"decisions",num:"05",labelKey:"tabDecisions"}];function KC({lang:o}){const[t,i]=Xe.useState(tu[0].id),[s,l]=Xe.useState("problem"),f=tu.find(m=>m.id===t)??tu[0],d=lo.findIndex(m=>m.id===s),p=d>0?lo[d-1]:null,v=d<lo.length-1?lo[d+1]:null;return h.jsx("section",{id:"case-studies",className:"py-24 md:py-32 border-t",style:{backgroundColor:"var(--bg-deepest)",borderColor:"var(--hairline)"},children:h.jsxs("div",{className:"shell",children:[h.jsxs("div",{className:"reveal flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12",children:[h.jsxs("div",{children:[h.jsx("div",{className:"section-bar"}),h.jsx("span",{className:"eyebrow block mb-4",children:Be.caseStudies.eyebrow[o]}),h.jsx("h2",{className:"font-display display-safe m-0 mb-3",style:{fontSize:"clamp(2.8rem, 5.2vw, 4.75rem)",color:"var(--ink-50)"},children:Be.caseStudies.title[o]}),h.jsx("p",{className:"font-editorial text-lg sm:text-xl max-w-[54ch] m-0",style:{color:"var(--ink-300)"},children:Be.caseStudies.subtitle[o]})]}),h.jsx("div",{role:"tablist","aria-label":Be.caseStudies.title[o],className:"flex flex-wrap gap-2",children:tu.map(m=>{const _=m.id===f.id;return h.jsxs("button",{type:"button",role:"tab","aria-selected":_,onClick:()=>i(m.id),className:"inline-flex items-center gap-2 px-4 py-2.5 text-xs font-mono-tab tracking-wider rounded-[4px] border cursor-pointer transition-colors",style:{borderColor:_?"var(--accent)":"var(--hairline-strong)",backgroundColor:_?"var(--accent-dim)":"var(--bg-base)",color:_?"var(--accent)":"var(--ink-300)"},children:[h.jsx("span",{style:{opacity:.7},children:m.index}),h.jsx("span",{children:m.tabLabel})]},m.id)})})]}),h.jsxs("div",{className:"reveal border rounded-[4px] p-6 sm:p-8 lg:p-10",style:{borderColor:"var(--hairline-strong)",backgroundColor:"var(--bg-base)"},children:[h.jsxs("div",{className:"pb-6 mb-6 border-b flex flex-col lg:flex-row lg:items-end justify-between gap-4",style:{borderColor:"var(--hairline)"},children:[h.jsxs("div",{children:[h.jsxs("div",{className:"flex flex-wrap items-center gap-3 mb-2",children:[h.jsxs("span",{className:"font-mono-tab text-xs tracking-widest px-2.5 py-0.5 rounded-[3px] border",style:{borderColor:"var(--accent-border)",backgroundColor:"var(--accent-dim)",color:"var(--accent)"},children:[Be.caseStudies.caseBadge[o]," ",f.index]}),h.jsx("span",{className:"font-mono-tab text-xs tracking-wider",style:{color:"var(--ink-400)"},children:f.context[o]})]}),h.jsx("h3",{className:"text-xl sm:text-2xl lg:text-[1.75rem] font-bold tracking-[-0.015em] m-0",style:{color:"var(--ink-50)"},children:f.title[o]})]}),h.jsx("div",{className:"font-mono-tab text-xs tracking-wide px-3 py-2 rounded-[3px] border shrink-0",style:{borderColor:"var(--hairline-strong)",backgroundColor:"var(--bg-plate)",color:"var(--ink-300)"},children:f.stackSummary})]}),h.jsx("div",{role:"tablist","aria-label":Be.caseStudies.title[o],className:"flex flex-wrap gap-2 pb-7 mb-7 border-b",style:{borderColor:"var(--hairline)"},children:lo.map(m=>{const _=m.id===s;return h.jsxs("button",{type:"button",role:"tab","aria-selected":_,onClick:()=>l(m.id),className:"inline-flex items-center gap-2 px-3.5 py-2.5 text-xs font-mono-tab tracking-wider rounded-[4px] border cursor-pointer transition-colors",style:{borderColor:_?"var(--accent)":"var(--hairline-strong)",backgroundColor:_?"var(--accent-dim)":"var(--bg-plate)",color:_?"var(--accent)":"var(--ink-300)"},children:[h.jsx("span",{style:{opacity:.72},children:m.num}),h.jsx("span",{children:Be.caseStudies[m.labelKey][o]})]},m.id)})}),h.jsxs("div",{className:"min-h-[260px]",children:[s==="problem"&&h.jsxs("div",{className:"space-y-6",children:[h.jsx("p",{className:"text-base sm:text-[1.02rem] leading-relaxed max-w-[74ch] m-0",style:{color:"var(--ink-150)"},children:f.problem.intro[o]}),h.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-3.5",children:f.problem.points[o].map((m,_)=>h.jsxs("div",{className:"rounded-[4px] border p-4 sm:p-5 flex items-start gap-3.5",style:{borderColor:"var(--hairline-strong)",backgroundColor:"var(--bg-plate)"},children:[h.jsxs("span",{className:"font-mono-tab text-xs tracking-widest px-2 py-0.5 rounded-[2px] border shrink-0 mt-0.5",style:{borderColor:"var(--ember-border)",backgroundColor:"var(--ember-dim)",color:"var(--ember-hover)"},children:["0",_+1]}),h.jsx("p",{className:"text-sm sm:text-[0.94rem] leading-relaxed m-0",style:{color:"var(--ink-100)"},children:m})]},m))}),h.jsxs("div",{className:"rounded-[4px] border p-4 sm:p-5 flex items-start gap-3.5",style:{borderColor:"var(--accent-border)",backgroundColor:"var(--accent-dim)"},children:[h.jsx(q1,{className:"w-5 h-5 shrink-0 mt-0.5",style:{color:"var(--accent)"}}),h.jsxs("div",{children:[h.jsx("span",{className:"block font-mono-tab text-[0.66rem] tracking-[0.16em] uppercase mb-1",style:{color:"var(--accent)"},children:Be.caseStudies.problemGoal[o]}),h.jsx("p",{className:"text-sm sm:text-[0.95rem] font-medium leading-relaxed m-0",style:{color:"var(--ink-50)"},children:f.problem.goal[o]})]})]})]}),s==="requirements"&&h.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-7",children:[h.jsxs("div",{className:"lg:col-span-7",children:[h.jsxs("div",{className:"flex items-center gap-2 mb-3.5",children:[h.jsx(BM,{className:"w-4 h-4",style:{color:"var(--accent)"}}),h.jsx("span",{className:"font-mono-tab text-xs tracking-[0.15em] uppercase",style:{color:"var(--accent)"},children:Be.caseStudies.rolesHeading[o]})]}),h.jsx("div",{className:"rounded-[4px] border overflow-hidden",style:{borderColor:"var(--hairline-strong)",backgroundColor:"var(--bg-plate)"},children:h.jsxs("table",{className:"w-full border-collapse text-left",children:[h.jsx("thead",{children:h.jsxs("tr",{className:"border-b",style:{borderColor:"var(--hairline-strong)",backgroundColor:"var(--bg-deepest)"},children:[h.jsx("th",{className:"py-3 px-4 font-mono-tab text-[0.7rem] tracking-[0.14em] uppercase w-[150px] sm:w-[175px]",style:{color:"var(--ink-300)"},children:Be.caseStudies.colActor[o]}),h.jsx("th",{className:"py-3 px-4 font-mono-tab text-[0.7rem] tracking-[0.14em] uppercase",style:{color:"var(--ink-300)"},children:Be.caseStudies.colFunctions[o]})]})}),h.jsx("tbody",{children:f.requirements.roles.map((m,_)=>h.jsxs("tr",{className:_<f.requirements.roles.length-1?"border-b":"",style:{borderColor:"var(--hairline)"},children:[h.jsx("td",{className:"py-3.5 px-4 align-top",children:h.jsx("span",{className:"inline-block font-mono-tab text-xs font-medium px-2.5 py-1 rounded-[3px] border",style:{borderColor:"var(--accent-border)",backgroundColor:"var(--accent-dim)",color:"var(--accent)"},children:m.actor[o]})}),h.jsx("td",{className:"py-3.5 px-4 text-sm leading-relaxed",style:{color:"var(--ink-100)"},children:m.functions[o]})]},m.actor.vi))})]})})]}),h.jsxs("div",{className:"lg:col-span-5",children:[h.jsxs("div",{className:"flex items-center gap-2 mb-3.5",children:[h.jsx(PM,{className:"w-4 h-4",style:{color:"var(--ember-hover)"}}),h.jsx("span",{className:"font-mono-tab text-xs tracking-[0.15em] uppercase",style:{color:"var(--ember-hover)"},children:Be.caseStudies.businessRules[o]})]}),h.jsx("div",{className:"rounded-[4px] border p-5 space-y-3.5",style:{borderColor:"var(--hairline-strong)",backgroundColor:"var(--bg-plate)"},children:f.requirements.rules[o].map((m,_)=>h.jsxs("div",{className:`flex items-start gap-3 ${_<f.requirements.rules[o].length-1?"pb-3.5 border-b":""}`,style:{borderColor:"var(--hairline)"},children:[h.jsxs("span",{className:"font-mono-tab text-xs mt-0.5 shrink-0",style:{color:"var(--ember-hover)"},children:["0",_+1,"."]}),h.jsx("p",{className:"text-sm leading-relaxed m-0",style:{color:"var(--ink-150)"},children:m})]},m))})]})]}),s==="architecture"&&h.jsxs("div",{className:"space-y-7",children:[h.jsx("p",{className:"text-base sm:text-[1.02rem] leading-relaxed max-w-[76ch] m-0",style:{color:"var(--ink-150)"},children:f.architecture.overview[o]}),h.jsx("div",{className:"grid grid-cols-1 md:grid-cols-4 gap-3 items-stretch",children:f.architecture.nodes.map((m,_)=>h.jsxs("div",{className:"relative flex flex-col md:flex-row items-stretch",children:[h.jsxs("div",{className:"flex-1 rounded-[4px] border p-4 flex flex-col justify-between",style:{borderColor:_===2?"var(--accent-border)":"var(--hairline-strong)",backgroundColor:_===2?"var(--accent-dim)":"var(--bg-plate)"},children:[h.jsx("span",{className:"font-mono-tab text-[0.62rem] tracking-[0.14em] uppercase mb-2",style:{color:_===2?"var(--accent)":"var(--ink-400)"},children:m.layer[o]}),h.jsx("div",{className:"text-sm sm:text-base font-bold mb-1",style:{color:"var(--ink-50)"},children:m.title[o]}),h.jsx("div",{className:"text-xs leading-relaxed",style:{color:"var(--ink-300)"},children:m.detail[o]})]}),_<f.architecture.nodes.length-1&&h.jsxs("div",{"aria-hidden":"true",className:"flex items-center justify-center py-1.5 md:py-0 md:px-1.5 shrink-0",style:{color:"var(--accent)"},children:[h.jsx(Ua,{className:"w-4 h-4 hidden md:block"}),h.jsx(Sx,{className:"w-4 h-4 md:hidden"})]})]},m.title.vi))}),h.jsxs("div",{className:"rounded-[4px] border p-5",style:{borderColor:"var(--hairline-strong)",backgroundColor:"var(--bg-plate)"},children:[h.jsxs("div",{className:"flex items-center gap-2 mb-3.5",children:[h.jsx(D_,{className:"w-4 h-4",style:{color:"var(--accent)"}}),h.jsx("span",{className:"font-mono-tab text-xs tracking-[0.15em] uppercase",style:{color:"var(--accent)"},children:Be.caseStudies.commTitle[o]})]}),h.jsx("ul",{className:"m-0 p-0 list-none space-y-2.5",children:f.architecture.communication[o].map((m,_)=>h.jsxs("li",{className:"flex items-start gap-3 text-sm leading-relaxed",style:{color:"var(--ink-150)"},children:[h.jsxs("span",{className:"font-mono-tab text-xs mt-0.5 shrink-0",style:{color:"var(--accent)"},children:["0",_+1,"."]}),h.jsx("span",{children:m})]},m))})]})]}),s==="flow"&&h.jsxs("div",{className:"space-y-6",children:[h.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[h.jsxs("span",{className:"inline-flex items-center gap-2 font-mono-tab text-xs tracking-[0.14em] uppercase px-3 py-1.5 rounded-[3px] border",style:{borderColor:"var(--accent-border)",backgroundColor:"var(--accent-dim)",color:"var(--accent)"},children:[h.jsx(l1,{className:"w-3.5 h-3.5"}),h.jsx("span",{children:Be.caseStudies.scenarioLabel[o]})]}),h.jsx("span",{className:"text-base sm:text-lg font-bold",style:{color:"var(--ink-50)"},children:f.businessFlow.scenario[o]})]}),h.jsx("div",{className:"grid grid-cols-1 md:grid-cols-4 gap-3 items-stretch",children:f.businessFlow.steps.map((m,_)=>{const g=_===f.businessFlow.steps.length-1;return h.jsxs("div",{className:"relative flex flex-col md:flex-row items-stretch",children:[h.jsxs("div",{className:"flex-1 rounded-[4px] border p-5 flex flex-col justify-between",style:{borderColor:g?"var(--accent-border)":"var(--hairline-strong)",backgroundColor:g?"var(--accent-dim)":"var(--bg-plate)"},children:[h.jsxs("div",{children:[h.jsxs("span",{className:"inline-block font-mono-tab text-xs tracking-widest px-2 py-0.5 rounded-[2px] border mb-3",style:{borderColor:g?"var(--accent-border)":"var(--hairline-strong)",backgroundColor:"var(--bg-base)",color:g?"var(--accent)":"var(--ink-300)"},children:["0",_+1]}),h.jsx("h4",{className:"text-base font-bold m-0 mb-2",style:{color:"var(--ink-50)"},children:m.actor[o]})]}),h.jsx("p",{className:"text-sm leading-relaxed m-0",style:{color:"var(--ink-150)"},children:m.action[o]})]}),!g&&h.jsxs("div",{"aria-hidden":"true",className:"flex items-center justify-center py-1.5 md:py-0 md:px-1.5 shrink-0",style:{color:"var(--accent)"},children:[h.jsx(Ua,{className:"w-4 h-4 hidden md:block"}),h.jsx(Sx,{className:"w-4 h-4 md:hidden"})]})]},m.actor.vi)})})]}),s==="decisions"&&h.jsxs("div",{className:"space-y-4",children:[h.jsxs("div",{className:"flex items-center gap-2",children:[h.jsx(JM,{className:"w-4 h-4",style:{color:"var(--ember-hover)"}}),h.jsx("span",{className:"font-mono-tab text-xs tracking-[0.15em] uppercase",style:{color:"var(--ember-hover)"},children:Be.caseStudies.tabDecisions[o]})]}),h.jsx("div",{className:"rounded-[4px] border overflow-x-auto",style:{borderColor:"var(--hairline-strong)",backgroundColor:"var(--bg-plate)"},children:h.jsxs("table",{className:"w-full min-w-[600px] border-collapse text-left",children:[h.jsx("thead",{children:h.jsxs("tr",{className:"border-b",style:{borderColor:"var(--hairline-strong)",backgroundColor:"var(--bg-deepest)"},children:[h.jsx("th",{className:"py-3.5 px-4 font-mono-tab text-[0.7rem] tracking-[0.14em] uppercase w-[22%]",style:{color:"var(--ink-300)"},children:Be.caseStudies.colTopic[o]}),h.jsx("th",{className:"py-3.5 px-4 font-mono-tab text-[0.7rem] tracking-[0.14em] uppercase w-[28%]",style:{color:"var(--ink-300)"},children:Be.caseStudies.colDecision[o]}),h.jsx("th",{className:"py-3.5 px-4 font-mono-tab text-[0.7rem] tracking-[0.14em] uppercase",style:{color:"var(--ink-300)"},children:Be.caseStudies.colReason[o]})]})}),h.jsx("tbody",{children:f.decisions.map((m,_)=>h.jsxs("tr",{className:_<f.decisions.length-1?"border-b":"",style:{borderColor:"var(--hairline)"},children:[h.jsx("td",{className:"py-4 px-4 text-sm font-bold align-top",style:{color:"var(--ink-50)"},children:m.topic[o]}),h.jsx("td",{className:"py-4 px-4 align-top",children:h.jsx("span",{className:"inline-block font-mono-tab text-xs font-medium px-2.5 py-1 rounded-[3px] border",style:{borderColor:"var(--accent-border)",backgroundColor:"var(--accent-dim)",color:"var(--accent)"},children:m.decision[o]})}),h.jsx("td",{className:"py-4 px-4 text-sm leading-relaxed",style:{color:"var(--ink-150)"},children:m.reason[o]})]},m.topic.vi))})]})})]})]},`${f.id}-${s}`),h.jsxs("div",{className:"mt-8 pt-5 border-t flex items-center justify-between gap-4",style:{borderColor:"var(--hairline)"},children:[h.jsxs("button",{type:"button",disabled:!p,onClick:()=>p&&l(p.id),className:"inline-flex items-center gap-2 px-3.5 py-2 rounded-[4px] border text-xs font-mono-tab transition-colors disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer",style:{borderColor:"var(--hairline-strong)",backgroundColor:"var(--bg-plate)",color:"var(--ink-150)"},children:[h.jsx(EM,{className:"w-3.5 h-3.5"}),h.jsx("span",{children:Be.caseStudies.prevPart[o]})]}),h.jsxs("span",{className:"font-mono-tab text-xs tracking-widest",style:{color:"var(--ink-400)"},children:["0",d+1," / 0",lo.length]}),h.jsxs("button",{type:"button",disabled:!v,onClick:()=>v&&l(v.id),className:"inline-flex items-center gap-2 px-3.5 py-2 rounded-[4px] border text-xs font-mono-tab transition-colors disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer",style:{borderColor:v?"var(--accent-border)":"var(--hairline-strong)",backgroundColor:v?"var(--accent-dim)":"var(--bg-plate)",color:v?"var(--accent)":"var(--ink-300)"},children:[h.jsx("span",{children:Be.caseStudies.nextPart[o]}),h.jsx(Ua,{className:"w-3.5 h-3.5"})]})]})]})]})})}function ZC({lang:o}){const t=Xe.useRef(null),[i,s]=Xe.useState(1);return Xe.useEffect(()=>{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){s(1);return}let f=0;const d=()=>{f=0;const v=t.current;if(!v)return;const m=v.getBoundingClientRect(),g=(window.innerHeight*.78-m.top)/Math.max(1,m.height*.78);s(Math.min(1,Math.max(.08,g)))},p=()=>{f||(f=window.requestAnimationFrame(d))};return d(),window.addEventListener("scroll",p,{passive:!0}),()=>{window.removeEventListener("scroll",p),f&&window.cancelAnimationFrame(f)}},[]),h.jsx("section",{id:"experience",ref:t,className:"py-24 md:py-32",style:{backgroundColor:"var(--warm-ground)",borderTop:"2px solid var(--ember)"},children:h.jsxs("div",{className:"shell",children:[h.jsxs("div",{className:"reveal mb-16",children:[h.jsx("div",{className:"section-bar section-bar-warm"}),h.jsx("span",{className:"eyebrow eyebrow-warm block mb-3",children:Be.journey.eyebrow[o]}),h.jsx("h2",{className:"font-display display-safe m-0",style:{fontSize:"clamp(2.8rem, 5.2vw, 4.75rem)",color:"var(--ink-50)"},children:Be.journey.title[o]})]}),h.jsxs("div",{className:"reveal relative pl-7 sm:pl-10 pb-16",children:[h.jsx("div",{"aria-hidden":"true",className:"absolute left-[3px] top-2 bottom-4 w-[1px]",style:{backgroundColor:"var(--warm-hairline)"}}),h.jsx("div",{"aria-hidden":"true",className:"absolute left-[3px] top-2 bottom-4 w-[1.5px] origin-top",style:{backgroundColor:"var(--ember)",transform:`scaleY(${i})`}}),h.jsx("ol",{className:"m-0 p-0 list-none space-y-12",children:oE.map(l=>h.jsxs("li",{className:"relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10",children:[h.jsx("span",{"aria-hidden":"true",className:"absolute -left-7 sm:-left-10 top-2 w-[7px] h-[7px]",style:{backgroundColor:"var(--ember)"}}),h.jsxs("div",{className:"lg:col-span-4 space-y-1.5",children:[h.jsx("div",{className:"font-mono-tab text-sm font-medium tracking-wider",style:{color:"var(--ember-hover)"},children:l.period}),h.jsx("div",{className:"text-base font-bold",style:{color:"var(--ink-100)"},children:l.company}),h.jsx("div",{className:"font-mono-tab text-xs tracking-wider uppercase",style:{color:"var(--ink-400)"},children:l.workType[o]})]}),h.jsxs("div",{className:"lg:col-span-8",children:[h.jsx("h3",{className:"text-2xl sm:text-[1.7rem] font-bold tracking-[-0.015em] m-0 mb-2",style:{color:"var(--ink-50)"},children:l.role[o]}),h.jsx("p",{className:"font-editorial text-lg mb-5",style:{color:"var(--ember-hover)"},children:l.projectTitle[o]}),h.jsx("ul",{className:"m-0 p-0 list-none space-y-3.5 max-w-[66ch]",children:l.bullets[o].map(f=>h.jsxs("li",{className:"grid grid-cols-[16px_1fr] gap-2.5 text-[0.95rem] leading-relaxed",style:{color:"var(--ink-150)"},children:[h.jsx("span",{"aria-hidden":"true",className:"font-mono-tab select-none",style:{color:"var(--ember)"},children:"—"}),h.jsx("span",{children:f})]},f))})]})]},l.period))})]}),h.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 pt-14 border-t",style:{borderColor:"var(--warm-hairline)"},children:[h.jsxs("div",{className:"reveal lg:col-span-5",children:[h.jsxs("div",{className:"flex items-center gap-2.5 mb-7",children:[h.jsx(h1,{className:"w-5 h-5",style:{color:"var(--ember)"}}),h.jsx("h3",{className:"font-display text-3xl sm:text-4xl m-0",style:{color:"var(--ink-50)"},children:Be.journey.educationTitle[o]})]}),h.jsxs("div",{className:"relative pl-7",children:[h.jsx("div",{"aria-hidden":"true",className:"absolute left-[3px] top-2 bottom-2 w-[1.5px] origin-top",style:{backgroundColor:"var(--ember)",transform:`scaleY(${i})`}}),h.jsx("span",{"aria-hidden":"true",className:"absolute left-0 top-2 w-[7px] h-[7px]",style:{backgroundColor:"var(--ember)"}}),h.jsxs("div",{className:"flex flex-wrap items-center gap-3 mb-2",children:[h.jsx("span",{className:"font-mono-tab text-xs tracking-wider",style:{color:"var(--ember-hover)"},children:Ks.period}),h.jsxs("span",{className:"inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[2px] border font-mono-tab text-[0.64rem] tracking-widest uppercase",style:{borderColor:"var(--ember-border)",backgroundColor:"var(--ember-dim)",color:"var(--ember-hover)"},children:[h.jsx("span",{className:"w-1.5 h-1.5 rounded-full animate-pulse",style:{backgroundColor:"var(--ember-hover)"}}),Ks.status[o]]})]}),h.jsx("h4",{className:"text-xl sm:text-2xl font-bold m-0 mb-1.5",style:{color:"var(--ink-50)"},children:Ks.degree[o]}),h.jsx("p",{className:"text-sm sm:text-base m-0 mb-4",style:{color:"var(--ink-300)"},children:Ks.school[o]}),h.jsxs("div",{className:"inline-flex items-center gap-4 px-4 py-2.5 border rounded-[3px]",style:{borderColor:"var(--warm-hairline)",backgroundColor:"var(--warm-elevated)"},children:[h.jsxs("div",{children:[h.jsx("span",{className:"block font-mono-tab text-[0.62rem] tracking-widest uppercase",style:{color:"var(--ink-400)"},children:"GPA"}),h.jsx("span",{className:"font-display text-2xl",style:{color:"var(--ink-50)"},children:Ks.gpa})]}),h.jsx("div",{className:"h-8 w-[1px]",style:{backgroundColor:"var(--warm-hairline)"}}),h.jsxs("div",{children:[h.jsx("span",{className:"block font-mono-tab text-[0.62rem] tracking-widest uppercase",style:{color:"var(--ink-400)"},children:o==="vi"?"XẾP LOẠI":"STANDING"}),h.jsx("span",{className:"text-sm font-bold",style:{color:"var(--ember-hover)"},children:Ks.honors[o]})]})]})]})]}),h.jsxs("div",{className:"reveal lg:col-span-7",children:[h.jsxs("div",{className:"flex items-center justify-between gap-4 mb-7",children:[h.jsxs("div",{className:"flex items-center gap-2.5",children:[h.jsx(LM,{className:"w-5 h-5",style:{color:"var(--ember)"}}),h.jsx("h3",{className:"font-display text-3xl sm:text-4xl m-0",style:{color:"var(--ink-50)"},children:Be.journey.certificationsTitle[o]})]}),h.jsxs("span",{className:"font-mono-tab text-xs tracking-widest",style:{color:"var(--ink-400)"},children:["0",Tx.length," ",o==="vi"?"CHỨNG CHỈ":"CERTS"]})]}),h.jsx("ol",{className:"m-0 p-0 list-none border-t",style:{borderColor:"var(--warm-hairline)"},children:Tx.map(l=>h.jsxs("li",{className:"group grid grid-cols-[40px_1fr] sm:grid-cols-[48px_1fr_auto] items-baseline gap-3 py-4 px-2 border-b transition-colors duration-200",style:{borderColor:"var(--warm-hairline)"},onMouseEnter:f=>{f.currentTarget.style.backgroundColor="var(--ember-dim)"},onMouseLeave:f=>{f.currentTarget.style.backgroundColor="transparent"},children:[h.jsx("span",{className:"font-mono-tab text-xs tracking-widest",style:{color:"var(--ember)"},children:l.index}),h.jsx("span",{className:"text-base font-bold transition-transform duration-200 group-hover:translate-x-1",style:{color:"var(--ink-50)"},children:l.title}),h.jsx("span",{className:"col-start-2 sm:col-start-3 font-mono-tab text-[0.7rem] tracking-wide",style:{color:"var(--ink-400)"},children:l.category[o]})]},l.title))})]})]})]})})}function QC({lang:o,onCopy:t,copiedKey:i}){return h.jsx("section",{id:"contact",className:"py-24 md:py-32",style:{backgroundColor:"var(--bg-plate)",borderTop:"2px solid var(--accent)"},children:h.jsxs("div",{className:"shell-narrow",children:[h.jsxs("div",{className:"reveal",children:[h.jsx("div",{className:"section-bar"}),h.jsx("span",{className:"eyebrow block mb-4",children:Be.contact.eyebrow[o]}),h.jsx("h2",{className:"font-display display-safe m-0 mb-7",style:{fontSize:"clamp(3rem, 6vw, 5.2rem)",color:"var(--ink-50)"},children:Be.contact.title[o]}),h.jsx("p",{className:"font-editorial text-xl sm:text-2xl max-w-[46ch] mb-12",style:{color:"var(--ink-150)"},children:Be.contact.lede[o]})]}),h.jsxs("div",{className:"reveal border-t mb-11",style:{borderColor:"var(--hairline-strong)"},children:[h.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-5 border-b",style:{borderColor:"var(--hairline-strong)"},children:[h.jsxs("div",{className:"flex items-center gap-3.5",children:[h.jsx(Xp,{className:"w-4 h-4 shrink-0",style:{color:"var(--accent)"}}),h.jsxs("div",{children:[h.jsx("span",{className:"block font-mono-tab text-[0.65rem] tracking-[0.16em] uppercase",style:{color:"var(--ink-400)"},children:Be.contact.emailLabel[o]}),h.jsx("a",{href:`mailto:${Et.contact.email}`,className:"text-base sm:text-lg font-bold no-underline transition-colors hover:text-[var(--accent)]",style:{color:"var(--ink-50)"},children:Et.contact.email})]})]}),h.jsxs("button",{type:"button",onClick:()=>t(Et.contact.email,"email"),className:"self-start sm:self-center inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[3px] border text-xs font-mono-tab cursor-pointer transition-colors",style:{borderColor:i==="email"?"var(--accent)":"var(--hairline-strong)",backgroundColor:i==="email"?"var(--accent-dim)":"transparent",color:i==="email"?"var(--accent)":"var(--ink-300)"},children:[i==="email"?h.jsx(Iu,{className:"w-3.5 h-3.5"}):h.jsx(Ml,{className:"w-3.5 h-3.5"}),h.jsx("span",{children:i==="email"?Be.hero.copied[o]:Be.contact.copyHint[o]})]})]}),h.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-5 border-b",style:{borderColor:"var(--hairline-strong)"},children:[h.jsxs("div",{className:"flex items-center gap-3.5",children:[h.jsx(L1,{className:"w-4 h-4 shrink-0",style:{color:"var(--accent)"}}),h.jsxs("div",{children:[h.jsx("span",{className:"block font-mono-tab text-[0.65rem] tracking-[0.16em] uppercase",style:{color:"var(--ink-400)"},children:Be.contact.phoneLabel[o]}),h.jsx("a",{href:Et.contact.phoneHref,className:"font-mono-tab text-base sm:text-lg font-medium no-underline transition-colors hover:text-[var(--accent)]",style:{color:"var(--ink-50)"},children:Et.contact.phone})]})]}),h.jsxs("button",{type:"button",onClick:()=>t(Et.contact.phone,"phone"),className:"self-start sm:self-center inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[3px] border text-xs font-mono-tab cursor-pointer transition-colors",style:{borderColor:i==="phone"?"var(--accent)":"var(--hairline-strong)",backgroundColor:i==="phone"?"var(--accent-dim)":"transparent",color:i==="phone"?"var(--accent)":"var(--ink-300)"},children:[i==="phone"?h.jsx(Iu,{className:"w-3.5 h-3.5"}):h.jsx(Ml,{className:"w-3.5 h-3.5"}),h.jsx("span",{children:i==="phone"?Be.hero.copied[o]:Be.contact.copyHint[o]})]})]}),h.jsxs("div",{className:"flex items-center gap-3.5 py-5 border-b",style:{borderColor:"var(--hairline-strong)"},children:[h.jsx(T1,{className:"w-4 h-4 shrink-0",style:{color:"var(--accent)"}}),h.jsxs("div",{children:[h.jsx("span",{className:"block font-mono-tab text-[0.65rem] tracking-[0.16em] uppercase",style:{color:"var(--ink-400)"},children:Be.contact.locationLabel[o]}),h.jsx("span",{className:"text-base font-medium",style:{color:"var(--ink-100)"},children:Et.contact.address[o]})]})]})]}),h.jsxs("div",{className:"reveal flex flex-wrap items-center gap-4",children:[h.jsxs("a",{href:Et.contact.linkedin,target:"_blank",rel:"noopener noreferrer",className:"btn-primary",children:[h.jsx("span",{children:Be.contact.ctaLinkedin[o]}),h.jsx(uo,{className:"w-4 h-4"})]}),h.jsxs("a",{href:Et.contact.facebook,target:"_blank",rel:"noopener noreferrer",className:"btn-secondary",children:[h.jsx("span",{children:Be.contact.ctaFacebook[o]}),h.jsx(uo,{className:"w-4 h-4"})]}),h.jsxs("a",{href:Et.contact.github,target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center gap-1.5 px-2 py-2 text-sm font-medium no-underline border-b transition-colors hover:text-[var(--accent-hover)]",style:{color:"var(--accent)",borderColor:"var(--accent-border)"},children:[h.jsx("span",{children:Be.contact.ctaGithub[o]}),h.jsx(uo,{className:"w-4 h-4"})]})]})]})})}function JC({lang:o}){const t=Xe.useRef(null),[i,s]=Xe.useState(100);return Xe.useEffect(()=>{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){s(100);return}let f=0;const d=()=>{f=0;const v=t.current;if(!v)return;const m=v.getBoundingClientRect(),g=(window.innerHeight-m.top)/Math.max(1,m.height*.85);s(Math.round(Math.min(100,Math.max(12,g*100))))},p=()=>{f||(f=window.requestAnimationFrame(d))};return d(),window.addEventListener("scroll",p,{passive:!0}),()=>{window.removeEventListener("scroll",p),f&&window.cancelAnimationFrame(f)}},[]),h.jsx("footer",{ref:t,className:"pt-16 pb-10 border-t overflow-hidden",style:{backgroundColor:"var(--bg-deepest)",borderColor:"var(--hairline)"},children:h.jsxs("div",{className:"shell",children:[h.jsx("div",{className:"pb-10 sm:pb-14",children:h.jsx("p",{"aria-hidden":"true",className:"font-display footer-watermark m-0 text-center lg:text-left",style:{clipPath:`inset(0 ${100-i}% 0 0)`},children:Et.brand})}),h.jsxs("div",{className:"pt-7 border-t flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6",style:{borderColor:"var(--hairline)"},children:[h.jsx("nav",{"aria-label":"Footer navigation",className:"flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium",children:[{href:"#about",label:Be.nav.about[o]},{href:"#skills",label:Be.nav.skills[o]},{href:"#portfolio",label:Be.nav.projects[o]},{href:"#case-studies",label:Be.nav.caseStudies[o]},{href:"#experience",label:Be.nav.experience[o]},{href:"#contact",label:Be.nav.contact[o]}].map(l=>h.jsx("a",{href:l.href,className:"no-underline transition-colors hover:text-[var(--accent)]",style:{color:"var(--ink-300)"},children:l.label},l.href))}),h.jsxs("div",{className:"flex items-center gap-3",children:[[{href:Et.contact.github,label:"GitHub",icon:h.jsx(u1,{className:"w-4 h-4"})},{href:Et.contact.linkedin,label:"LinkedIn",icon:h.jsx(b1,{className:"w-4 h-4"})},{href:Et.contact.facebook,label:"Facebook",icon:h.jsx(a1,{className:"w-4 h-4"})},{href:`mailto:${Et.contact.email}`,label:"Email",icon:h.jsx(Xp,{className:"w-4 h-4"})}].map(l=>h.jsx("a",{href:l.href,target:l.href.startsWith("http")?"_blank":void 0,rel:l.href.startsWith("http")?"noopener noreferrer":void 0,"aria-label":l.label,className:"w-8 h-8 rounded-[4px] border inline-flex items-center justify-center transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]",style:{borderColor:"var(--hairline-strong)",color:"var(--ink-300)"},children:l.icon},l.label)),h.jsx("a",{href:"#about","aria-label":"Back to top",className:"w-8 h-8 rounded-[4px] border inline-flex items-center justify-center transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] ml-1",style:{borderColor:"var(--hairline-strong)",color:"var(--ink-300)"},children:h.jsx(CM,{className:"w-4 h-4"})})]}),h.jsxs("p",{className:"font-mono-tab text-[0.7rem] m-0 tracking-wide",style:{color:"var(--ink-400)"},children:["© 2026 ",Et.fullName," (",Et.brand,") · Hồ Chí Minh, VN"]})]})]})})}function $C({open:o,onClose:t,lang:i,theme:s,onToggleTheme:l,onToggleLang:f,onCopy:d}){const[p,v]=Xe.useState(""),m=Xe.useRef(null);Xe.useEffect(()=>{if(!o){v("");return}const b=window.setTimeout(()=>{var D;return(D=m.current)==null?void 0:D.focus()},30),T=D=>{D.key==="Escape"&&t()};return window.addEventListener("keydown",T),()=>{window.clearTimeout(b),window.removeEventListener("keydown",T)}},[o,t]);const _=Xe.useMemo(()=>{const b=T=>{t();const D=document.getElementById(T);D==null||D.scrollIntoView({behavior:"smooth"})};return[{id:"nav-about",label:Be.nav.about[i],group:i==="vi"?"ĐIỀU HƯỚNG":"NAVIGATION",keywords:"about hero intro gioi thieu",icon:h.jsx(Ua,{className:"w-4 h-4"}),action:()=>b("about")},{id:"nav-skills",label:Be.nav.skills[i],group:i==="vi"?"ĐIỀU HƯỚNG":"NAVIGATION",keywords:"skills tech stack ky nang java react spring",icon:h.jsx(Ua,{className:"w-4 h-4"}),action:()=>b("skills")},{id:"nav-projects",label:Be.projects.title[i],group:i==="vi"?"ĐIỀU HƯỚNG":"NAVIGATION",keywords:"projects du an parking gas smart meet ngoc hien birthday",icon:h.jsx(Ua,{className:"w-4 h-4"}),action:()=>b("portfolio")},{id:"nav-case-studies",label:Be.nav.caseStudies[i],group:i==="vi"?"ĐIỀU HƯỚNG":"NAVIGATION",keywords:"case studies system design architecture gas parking phan tich du an bai toan yeu cau kien truc luong quyet dinh",icon:h.jsx(Ua,{className:"w-4 h-4"}),action:()=>b("case-studies")},{id:"nav-journey",label:Be.nav.experience[i],group:i==="vi"?"ĐIỀU HƯỚNG":"NAVIGATION",keywords:"experience fpt software rbac education certs kinh nghiem hoc van",icon:h.jsx(Ua,{className:"w-4 h-4"}),action:()=>b("experience")},{id:"nav-contact",label:Be.nav.contact[i],group:i==="vi"?"ĐIỀU HƯỚNG":"NAVIGATION",keywords:"contact lien he email phone",icon:h.jsx(Ua,{className:"w-4 h-4"}),action:()=>b("contact")},{id:"act-theme",label:s==="dark"?i==="vi"?"Chuyển sang giao diện Sáng":"Switch to Light Mode":i==="vi"?"Chuyển sang giao diện Tối":"Switch to Dark Mode",group:i==="vi"?"TÙY CHỈNH":"PREFERENCES",keywords:"theme dark light sang toi",icon:s==="dark"?h.jsx(U_,{className:"w-4 h-4"}):h.jsx(L_,{className:"w-4 h-4"}),action:()=>{l(),t()}},{id:"act-lang",label:i==="vi"?"Chuyển sang Tiếng Anh (EN)":"Switch language to Vietnamese (VI)",group:i==="vi"?"TÙY CHỈNH":"PREFERENCES",keywords:"language english vietnamese vi en ngon ngu",icon:h.jsx(N_,{className:"w-4 h-4"}),action:()=>{f(),t()}},{id:"act-email",label:`${Be.hero.copyEmail[i]} (${Et.contact.email})`,group:i==="vi"?"LIÊN HỆ NHANH":"QUICK CONTACT",keywords:"copy email mail shiginami",icon:h.jsx(Ml,{className:"w-4 h-4"}),action:()=>{d(Et.contact.email,"email"),t()}},{id:"act-phone",label:`${i==="vi"?"Sao chép SĐT":"Copy Phone"} (${Et.contact.phone})`,group:i==="vi"?"LIÊN HỆ NHANH":"QUICK CONTACT",keywords:"copy phone sdt dien thoai 847",icon:h.jsx(Ml,{className:"w-4 h-4"}),action:()=>{d(Et.contact.phone,"phone"),t()}},{id:"ext-github",label:"GitHub · PhatDT07",group:i==="vi"?"LIÊN KẾT NGOÀI":"EXTERNAL LINKS",keywords:"github code repo phatdt07",icon:h.jsx(El,{className:"w-4 h-4"}),action:()=>{window.open(Et.contact.github,"_blank","noopener,noreferrer"),t()}},{id:"ext-linkedin",label:"LinkedIn · Đặng Thành Phát",group:i==="vi"?"LIÊN KẾT NGOÀI":"EXTERNAL LINKS",keywords:"linkedin profile work",icon:h.jsx(El,{className:"w-4 h-4"}),action:()=>{window.open(Et.contact.linkedin,"_blank","noopener,noreferrer"),t()}}]},[i,s,t,l,f,d]);if(!o)return null;const g=p.trim().toLowerCase(),y=g?_.filter(b=>b.label.toLowerCase().includes(g)||b.keywords.toLowerCase().includes(g)||b.group.toLowerCase().includes(g)):_;return h.jsxs("div",{role:"dialog","aria-modal":"true","aria-label":"Command Palette",className:"fixed inset-0 z-[80] flex items-start justify-center pt-[12vh] px-4",children:[h.jsx("div",{onClick:t,className:"absolute inset-0 bg-black/65 backdrop-blur-[3px]"}),h.jsxs("div",{className:"relative z-10 w-full max-w-[540px] rounded-[6px] border overflow-hidden shadow-2xl",style:{backgroundColor:"var(--bg-base)",borderColor:"var(--hairline-strong)"},children:[h.jsxs("div",{className:"flex items-center gap-3 px-4 py-3.5 border-b",style:{borderColor:"var(--hairline)"},children:[h.jsx(B1,{className:"w-4 h-4 shrink-0",style:{color:"var(--accent)"}}),h.jsx("input",{ref:m,type:"text",value:p,onChange:b=>v(b.target.value),placeholder:Be.palette.placeholder[i],className:"w-full bg-transparent border-0 outline-none text-sm",style:{color:"var(--ink-50)"}}),h.jsx("button",{type:"button",onClick:t,"aria-label":"Close palette",className:"p-1 bg-transparent border-0 cursor-pointer",style:{color:"var(--ink-400)"},children:h.jsx(qp,{className:"w-4 h-4"})})]}),h.jsx("div",{className:"max-h-[360px] overflow-y-auto p-2",children:y.length===0?h.jsx("p",{className:"py-10 text-center text-sm",style:{color:"var(--ink-400)"},children:Be.palette.empty[i]}):y.map(b=>h.jsxs("button",{type:"button",onClick:b.action,className:"w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-[4px] bg-transparent border-0 text-left cursor-pointer transition-colors",style:{color:"var(--ink-100)"},onMouseEnter:T=>{T.currentTarget.style.backgroundColor="var(--accent-dim)",T.currentTarget.style.color="var(--accent)"},onMouseLeave:T=>{T.currentTarget.style.backgroundColor="transparent",T.currentTarget.style.color="var(--ink-100)"},children:[h.jsxs("span",{className:"inline-flex items-center gap-3 text-sm font-medium",children:[b.icon,h.jsx("span",{children:b.label})]}),h.jsx("span",{className:"font-mono-tab text-[0.62rem] tracking-widest uppercase shrink-0",style:{color:"var(--ink-400)"},children:b.group})]},b.id))}),h.jsxs("div",{className:"px-4 py-2.5 border-t flex items-center justify-between font-mono-tab text-[0.65rem]",style:{borderColor:"var(--hairline)",color:"var(--ink-400)",backgroundColor:"var(--bg-plate)"},children:[h.jsx("span",{children:Be.palette.hint[i]}),h.jsx("span",{children:"ESC"})]})]})]})}const eR=["about","skills","portfolio","case-studies","experience","contact"];function tR(){const[o,t]=Xe.useState(()=>{try{return localStorage.getItem("thanhphat:theme")==="light"?"light":"dark"}catch{return"dark"}}),[i,s]=Xe.useState(()=>{try{return localStorage.getItem("thanhphat:lang")==="en"?"en":"vi"}catch{return"vi"}}),[l,f]=Xe.useState(null),[d,p]=Xe.useState(!1),[v,m]=Xe.useState(null),[_,g]=Xe.useState(null),y=uE(eR);lE(i),Xe.useEffect(()=>{document.documentElement.setAttribute("data-theme",o);try{localStorage.setItem("thanhphat:theme",o)}catch{}const T=document.querySelector('meta[name="theme-color"]');T&&T.setAttribute("content",o==="dark"?"#0B1217":"#F7FAF9")},[o]),Xe.useEffect(()=>{document.documentElement.setAttribute("lang",i);try{localStorage.setItem("thanhphat:lang",i)}catch{}},[i]),Xe.useEffect(()=>{const T=D=>{(D.metaKey||D.ctrlKey)&&D.key.toLowerCase()==="k"&&(D.preventDefault(),p(S=>!S))};return window.addEventListener("keydown",T),()=>window.removeEventListener("keydown",T)},[]);const b=Xe.useCallback((T,D)=>{navigator.clipboard&&navigator.clipboard.writeText&&navigator.clipboard.writeText(T).catch(()=>{}),m(D),g(i==="vi"?`Đã sao chép: ${T}`:`Copied to clipboard: ${T}`),window.setTimeout(()=>{m(S=>S===D?null:S)},2200),window.setTimeout(()=>{g(null)},2600)},[i]);return h.jsxs("div",{className:"min-h-screen flex flex-col",children:[h.jsx(dE,{activeSection:y,theme:o,onToggleTheme:()=>t(T=>T==="dark"?"light":"dark"),lang:i,onToggleLang:()=>s(T=>T==="vi"?"en":"vi"),onOpenPalette:()=>p(!0)}),h.jsxs("main",{id:"main",className:"flex-1",children:[h.jsx(GC,{lang:i,onCopyEmail:()=>b(Et.contact.email,"email"),emailCopied:v==="email"}),h.jsx(VC,{}),h.jsx(XC,{lang:i}),h.jsx(WC,{lang:i,onSelectProject:T=>f(T)}),h.jsx(KC,{lang:i}),h.jsx(ZC,{lang:i}),h.jsx(QC,{lang:i,onCopy:b,copiedKey:v})]}),h.jsx(JC,{lang:i}),h.jsx(YC,{project:l,lang:i,onClose:()=>f(null)}),h.jsx($C,{open:d,onClose:()=>p(!1),lang:i,theme:o,onToggleTheme:()=>t(T=>T==="dark"?"light":"dark"),onToggleLang:()=>s(T=>T==="vi"?"en":"vi"),onCopy:b}),_&&h.jsxs("div",{role:"status","aria-live":"polite",className:"fixed bottom-6 right-6 z-[90] flex items-center gap-2.5 px-4 py-3 rounded-[4px] border shadow-xl font-mono-tab text-xs",style:{backgroundColor:"var(--bg-elevated)",borderColor:"var(--accent)",color:"var(--ink-50)"},children:[h.jsx(Iu,{className:"w-4 h-4",style:{color:"var(--accent)"}}),h.jsx("span",{children:_})]})]})}"scrollRestoration"in window.history&&(window.history.scrollRestoration="manual");window.location.hash&&window.history.replaceState(null,"",window.location.pathname+window.location.search);window.scrollTo({top:0,left:0,behavior:"instant"});pM.createRoot(document.getElementById("root")).render(h.jsx(Xe.StrictMode,{children:h.jsx(tR,{})}));
