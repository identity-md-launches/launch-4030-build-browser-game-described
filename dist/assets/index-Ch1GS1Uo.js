(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var dv={exports:{}},xu={},pv={exports:{}},lt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jo=Symbol.for("react.element"),IM=Symbol.for("react.portal"),DM=Symbol.for("react.fragment"),NM=Symbol.for("react.strict_mode"),UM=Symbol.for("react.profiler"),FM=Symbol.for("react.provider"),OM=Symbol.for("react.context"),zM=Symbol.for("react.forward_ref"),kM=Symbol.for("react.suspense"),BM=Symbol.for("react.memo"),HM=Symbol.for("react.lazy"),Lm=Symbol.iterator;function GM(t){return t===null||typeof t!="object"?null:(t=Lm&&t[Lm]||t["@@iterator"],typeof t=="function"?t:null)}var mv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},gv=Object.assign,vv={};function Ua(t,e,n){this.props=t,this.context=e,this.refs=vv,this.updater=n||mv}Ua.prototype.isReactComponent={};Ua.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Ua.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function _v(){}_v.prototype=Ua.prototype;function Jd(t,e,n){this.props=t,this.context=e,this.refs=vv,this.updater=n||mv}var jd=Jd.prototype=new _v;jd.constructor=Jd;gv(jd,Ua.prototype);jd.isPureReactComponent=!0;var Im=Array.isArray,xv=Object.prototype.hasOwnProperty,ep={current:null},Mv={key:!0,ref:!0,__self:!0,__source:!0};function yv(t,e,n){var i,r={},s=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(s=""+e.key),e)xv.call(e,i)&&!Mv.hasOwnProperty(i)&&(r[i]=e[i]);var o=arguments.length-2;if(o===1)r.children=n;else if(1<o){for(var c=Array(o),l=0;l<o;l++)c[l]=arguments[l+2];r.children=c}if(t&&t.defaultProps)for(i in o=t.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return{$$typeof:jo,type:t,key:s,ref:a,props:r,_owner:ep.current}}function VM(t,e){return{$$typeof:jo,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function tp(t){return typeof t=="object"&&t!==null&&t.$$typeof===jo}function WM(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Dm=/\/+/g;function Yu(t,e){return typeof t=="object"&&t!==null&&t.key!=null?WM(""+t.key):e.toString(36)}function oc(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var a=!1;if(t===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(t.$$typeof){case jo:case IM:a=!0}}if(a)return a=t,r=r(a),t=i===""?"."+Yu(a,0):i,Im(r)?(n="",t!=null&&(n=t.replace(Dm,"$&/")+"/"),oc(r,e,n,"",function(l){return l})):r!=null&&(tp(r)&&(r=VM(r,n+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(Dm,"$&/")+"/")+t)),e.push(r)),1;if(a=0,i=i===""?".":i+":",Im(t))for(var o=0;o<t.length;o++){s=t[o];var c=i+Yu(s,o);a+=oc(s,e,n,c,r)}else if(c=GM(t),typeof c=="function")for(t=c.call(t),o=0;!(s=t.next()).done;)s=s.value,c=i+Yu(s,o++),a+=oc(s,e,n,c,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function cl(t,e,n){if(t==null)return t;var i=[],r=0;return oc(t,i,"","",function(s){return e.call(n,s,r++)}),i}function XM(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Bn={current:null},lc={transition:null},YM={ReactCurrentDispatcher:Bn,ReactCurrentBatchConfig:lc,ReactCurrentOwner:ep};function Sv(){throw Error("act(...) is not supported in production builds of React.")}lt.Children={map:cl,forEach:function(t,e,n){cl(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return cl(t,function(){e++}),e},toArray:function(t){return cl(t,function(e){return e})||[]},only:function(t){if(!tp(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};lt.Component=Ua;lt.Fragment=DM;lt.Profiler=UM;lt.PureComponent=Jd;lt.StrictMode=NM;lt.Suspense=kM;lt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=YM;lt.act=Sv;lt.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=gv({},t.props),r=t.key,s=t.ref,a=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,a=ep.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var o=t.type.defaultProps;for(c in e)xv.call(e,c)&&!Mv.hasOwnProperty(c)&&(i[c]=e[c]===void 0&&o!==void 0?o[c]:e[c])}var c=arguments.length-2;if(c===1)i.children=n;else if(1<c){o=Array(c);for(var l=0;l<c;l++)o[l]=arguments[l+2];i.children=o}return{$$typeof:jo,type:t.type,key:r,ref:s,props:i,_owner:a}};lt.createContext=function(t){return t={$$typeof:OM,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:FM,_context:t},t.Consumer=t};lt.createElement=yv;lt.createFactory=function(t){var e=yv.bind(null,t);return e.type=t,e};lt.createRef=function(){return{current:null}};lt.forwardRef=function(t){return{$$typeof:zM,render:t}};lt.isValidElement=tp;lt.lazy=function(t){return{$$typeof:HM,_payload:{_status:-1,_result:t},_init:XM}};lt.memo=function(t,e){return{$$typeof:BM,type:t,compare:e===void 0?null:e}};lt.startTransition=function(t){var e=lc.transition;lc.transition={};try{t()}finally{lc.transition=e}};lt.unstable_act=Sv;lt.useCallback=function(t,e){return Bn.current.useCallback(t,e)};lt.useContext=function(t){return Bn.current.useContext(t)};lt.useDebugValue=function(){};lt.useDeferredValue=function(t){return Bn.current.useDeferredValue(t)};lt.useEffect=function(t,e){return Bn.current.useEffect(t,e)};lt.useId=function(){return Bn.current.useId()};lt.useImperativeHandle=function(t,e,n){return Bn.current.useImperativeHandle(t,e,n)};lt.useInsertionEffect=function(t,e){return Bn.current.useInsertionEffect(t,e)};lt.useLayoutEffect=function(t,e){return Bn.current.useLayoutEffect(t,e)};lt.useMemo=function(t,e){return Bn.current.useMemo(t,e)};lt.useReducer=function(t,e,n){return Bn.current.useReducer(t,e,n)};lt.useRef=function(t){return Bn.current.useRef(t)};lt.useState=function(t){return Bn.current.useState(t)};lt.useSyncExternalStore=function(t,e,n){return Bn.current.useSyncExternalStore(t,e,n)};lt.useTransition=function(){return Bn.current.useTransition()};lt.version="18.3.1";pv.exports=lt;var mo=pv.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qM=mo,$M=Symbol.for("react.element"),KM=Symbol.for("react.fragment"),ZM=Object.prototype.hasOwnProperty,QM=qM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,JM={key:!0,ref:!0,__self:!0,__source:!0};function wv(t,e,n){var i,r={},s=null,a=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)ZM.call(e,i)&&!JM.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:$M,type:t,key:s,ref:a,props:r,_owner:QM.current}}xu.Fragment=KM;xu.jsx=wv;xu.jsxs=wv;dv.exports=xu;var Ev=dv.exports;const cc={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},jM="arcade-sdk",e1="arcade-host",Tv=2,sf=/^[a-z][a-z0-9-]{1,23}$/,Av=4096;let uc={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:cc,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},Nm=!1,af=new Set,of="",lf=null,go=!1,cf=null,ao=!1,hc="",oo=null;function hs(t){window.parent!==window&&window.parent.postMessage({ns:jM,v:Tv,...t},"*")}window.addEventListener("message",t=>{if(window.parent===window||t.source!==window.parent)return;const e=t.data;!e||typeof e!="object"||e.ns!==e1||e.v!==Tv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(af=new Set(e.owned.filter(n=>typeof n=="string"&&sf.test(n))),typeof e.saved=="string"&&e.saved.length<=Av&&(of=e.saved),ao=e.store===!0,hc=typeof e.coin=="string"&&sf.test(e.coin)?e.coin:"",oo==null||oo(),oo=null):e.type==="continue"&&go&&lf?(go=!1,lf()):e.type==="pause"&&cf&&cf())});function t1(t=600){return window.parent===window?Promise.resolve():new Promise(e=>{const n=window.setTimeout(e,t);oo=()=>{window.clearTimeout(n),e()},hs({type:"hello"})})}const Sn={ready(){Nm||(Nm=!0,hs({type:"ready"}))},gameplayStart(){go=!1,hs({type:"gameplayStart"})},gameOver(t,e){go=!e,hs({type:"gameOver",score:Number.isFinite(t)?Math.max(0,Math.floor(t)):0,won:!!e})},report(t){uc=t},owns(t){return af.has(t)},setOwnedForPreview(t){af=new Set(t.filter(e=>sf.test(e)))},onContinue(t){lf=t},onPause(t){cf=t},hasStore(){return ao},hasContinue(){return ao&&hc!==""},openStore(){ao&&hs({type:"store"})},offerContinue(){ao&&hc&&go&&hs({type:"store",item:hc})},loadSaved(){return of},save(t){t.length>Av||(of=t,hs({type:"save",data:t}))}};Object.defineProperty(window,"__gameState",{value:()=>({...uc,stats:{...uc.stats},camera:[...uc.camera]}),writable:!1,configurable:!1});var bv={exports:{}},ui={},Rv={exports:{}},Cv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(z,N){var W=z.length;z.push(N);e:for(;0<W;){var Q=W-1>>>1,pe=z[Q];if(0<r(pe,N))z[Q]=N,z[W]=pe,W=Q;else break e}}function n(z){return z.length===0?null:z[0]}function i(z){if(z.length===0)return null;var N=z[0],W=z.pop();if(W!==N){z[0]=W;e:for(var Q=0,pe=z.length,Be=pe>>>1;Q<Be;){var J=2*(Q+1)-1,_e=z[J],Te=J+1,fe=z[Te];if(0>r(_e,W))Te<pe&&0>r(fe,_e)?(z[Q]=fe,z[Te]=W,Q=Te):(z[Q]=_e,z[J]=W,Q=J);else if(Te<pe&&0>r(fe,W))z[Q]=fe,z[Te]=W,Q=Te;else break e}}return N}function r(z,N){var W=z.sortIndex-N.sortIndex;return W!==0?W:z.id-N.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var a=Date,o=a.now();t.unstable_now=function(){return a.now()-o}}var c=[],l=[],h=1,p=null,m=3,f=!1,u=!1,x=!1,v=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function M(z){for(var N=n(l);N!==null;){if(N.callback===null)i(l);else if(N.startTime<=z)i(l),N.sortIndex=N.expirationTime,e(c,N);else break;N=n(l)}}function y(z){if(x=!1,M(z),!u)if(n(c)!==null)u=!0,X(E);else{var N=n(l);N!==null&&U(y,N.startTime-z)}}function E(z,N){u=!1,x&&(x=!1,d(S),S=-1),f=!0;var W=m;try{for(M(N),p=n(c);p!==null&&(!(p.expirationTime>N)||z&&!P());){var Q=p.callback;if(typeof Q=="function"){p.callback=null,m=p.priorityLevel;var pe=Q(p.expirationTime<=N);N=t.unstable_now(),typeof pe=="function"?p.callback=pe:p===n(c)&&i(c),M(N)}else i(c);p=n(c)}if(p!==null)var Be=!0;else{var J=n(l);J!==null&&U(y,J.startTime-N),Be=!1}return Be}finally{p=null,m=W,f=!1}}var w=!1,_=null,S=-1,C=5,b=-1;function P(){return!(t.unstable_now()-b<C)}function D(){if(_!==null){var z=t.unstable_now();b=z;var N=!0;try{N=_(!0,z)}finally{N?k():(w=!1,_=null)}}else w=!1}var k;if(typeof g=="function")k=function(){g(D)};else if(typeof MessageChannel<"u"){var I=new MessageChannel,F=I.port2;I.port1.onmessage=D,k=function(){F.postMessage(null)}}else k=function(){v(D,0)};function X(z){_=z,w||(w=!0,k())}function U(z,N){S=v(function(){z(t.unstable_now())},N)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(z){z.callback=null},t.unstable_continueExecution=function(){u||f||(u=!0,X(E))},t.unstable_forceFrameRate=function(z){0>z||125<z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):C=0<z?Math.floor(1e3/z):5},t.unstable_getCurrentPriorityLevel=function(){return m},t.unstable_getFirstCallbackNode=function(){return n(c)},t.unstable_next=function(z){switch(m){case 1:case 2:case 3:var N=3;break;default:N=m}var W=m;m=N;try{return z()}finally{m=W}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(z,N){switch(z){case 1:case 2:case 3:case 4:case 5:break;default:z=3}var W=m;m=z;try{return N()}finally{m=W}},t.unstable_scheduleCallback=function(z,N,W){var Q=t.unstable_now();switch(typeof W=="object"&&W!==null?(W=W.delay,W=typeof W=="number"&&0<W?Q+W:Q):W=Q,z){case 1:var pe=-1;break;case 2:pe=250;break;case 5:pe=1073741823;break;case 4:pe=1e4;break;default:pe=5e3}return pe=W+pe,z={id:h++,callback:N,priorityLevel:z,startTime:W,expirationTime:pe,sortIndex:-1},W>Q?(z.sortIndex=W,e(l,z),n(c)===null&&z===n(l)&&(x?(d(S),S=-1):x=!0,U(y,W-Q))):(z.sortIndex=pe,e(c,z),u||f||(u=!0,X(E))),z},t.unstable_shouldYield=P,t.unstable_wrapCallback=function(z){var N=m;return function(){var W=m;m=N;try{return z.apply(this,arguments)}finally{m=W}}}})(Cv);Rv.exports=Cv;var n1=Rv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var i1=mo,li=n1;function ye(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Pv=new Set,bo={};function Ps(t,e){Sa(t,e),Sa(t+"Capture",e)}function Sa(t,e){for(bo[t]=e,t=0;t<e.length;t++)Pv.add(e[t])}var gr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),uf=Object.prototype.hasOwnProperty,r1=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Um={},Fm={};function s1(t){return uf.call(Fm,t)?!0:uf.call(Um,t)?!1:r1.test(t)?Fm[t]=!0:(Um[t]=!0,!1)}function a1(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function o1(t,e,n,i){if(e===null||typeof e>"u"||a1(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Hn(t,e,n,i,r,s,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=a}var xn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){xn[t]=new Hn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];xn[e]=new Hn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){xn[t]=new Hn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){xn[t]=new Hn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){xn[t]=new Hn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){xn[t]=new Hn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){xn[t]=new Hn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){xn[t]=new Hn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){xn[t]=new Hn(t,5,!1,t.toLowerCase(),null,!1,!1)});var np=/[\-:]([a-z])/g;function ip(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(np,ip);xn[e]=new Hn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(np,ip);xn[e]=new Hn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(np,ip);xn[e]=new Hn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){xn[t]=new Hn(t,1,!1,t.toLowerCase(),null,!1,!1)});xn.xlinkHref=new Hn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){xn[t]=new Hn(t,1,!1,t.toLowerCase(),null,!0,!0)});function rp(t,e,n,i){var r=xn.hasOwnProperty(e)?xn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(o1(e,n,r,i)&&(n=null),i||r===null?s1(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var Mr=i1.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ul=Symbol.for("react.element"),js=Symbol.for("react.portal"),ea=Symbol.for("react.fragment"),sp=Symbol.for("react.strict_mode"),hf=Symbol.for("react.profiler"),Lv=Symbol.for("react.provider"),Iv=Symbol.for("react.context"),ap=Symbol.for("react.forward_ref"),ff=Symbol.for("react.suspense"),df=Symbol.for("react.suspense_list"),op=Symbol.for("react.memo"),Cr=Symbol.for("react.lazy"),Dv=Symbol.for("react.offscreen"),Om=Symbol.iterator;function Wa(t){return t===null||typeof t!="object"?null:(t=Om&&t[Om]||t["@@iterator"],typeof t=="function"?t:null)}var Bt=Object.assign,qu;function lo(t){if(qu===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);qu=e&&e[1]||""}return`
`+qu+t}var $u=!1;function Ku(t,e){if(!t||$u)return"";$u=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(l){var i=l}Reflect.construct(t,[],e)}else{try{e.call()}catch(l){i=l}t.call(e.prototype)}else{try{throw Error()}catch(l){i=l}t()}}catch(l){if(l&&i&&typeof l.stack=="string"){for(var r=l.stack.split(`
`),s=i.stack.split(`
`),a=r.length-1,o=s.length-1;1<=a&&0<=o&&r[a]!==s[o];)o--;for(;1<=a&&0<=o;a--,o--)if(r[a]!==s[o]){if(a!==1||o!==1)do if(a--,o--,0>o||r[a]!==s[o]){var c=`
`+r[a].replace(" at new "," at ");return t.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",t.displayName)),c}while(1<=a&&0<=o);break}}}finally{$u=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?lo(t):""}function l1(t){switch(t.tag){case 5:return lo(t.type);case 16:return lo("Lazy");case 13:return lo("Suspense");case 19:return lo("SuspenseList");case 0:case 2:case 15:return t=Ku(t.type,!1),t;case 11:return t=Ku(t.type.render,!1),t;case 1:return t=Ku(t.type,!0),t;default:return""}}function pf(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case ea:return"Fragment";case js:return"Portal";case hf:return"Profiler";case sp:return"StrictMode";case ff:return"Suspense";case df:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case Iv:return(t.displayName||"Context")+".Consumer";case Lv:return(t._context.displayName||"Context")+".Provider";case ap:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case op:return e=t.displayName||null,e!==null?e:pf(t.type)||"Memo";case Cr:e=t._payload,t=t._init;try{return pf(t(e))}catch{}}return null}function c1(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return pf(e);case 8:return e===sp?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Kr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Nv(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function u1(t){var e=Nv(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function hl(t){t._valueTracker||(t._valueTracker=u1(t))}function Uv(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=Nv(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Fc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function mf(t,e){var n=e.checked;return Bt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function zm(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Kr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Fv(t,e){e=e.checked,e!=null&&rp(t,"checked",e,!1)}function gf(t,e){Fv(t,e);var n=Kr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?vf(t,e.type,n):e.hasOwnProperty("defaultValue")&&vf(t,e.type,Kr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function km(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function vf(t,e,n){(e!=="number"||Fc(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var co=Array.isArray;function da(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Kr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function _f(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(ye(91));return Bt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Bm(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(ye(92));if(co(n)){if(1<n.length)throw Error(ye(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Kr(n)}}function Ov(t,e){var n=Kr(e.value),i=Kr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function Hm(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function zv(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function xf(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?zv(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var fl,kv=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(fl=fl||document.createElement("div"),fl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=fl.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Ro(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var vo={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},h1=["Webkit","ms","Moz","O"];Object.keys(vo).forEach(function(t){h1.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),vo[e]=vo[t]})});function Bv(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||vo.hasOwnProperty(t)&&vo[t]?(""+e).trim():e+"px"}function Hv(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=Bv(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var f1=Bt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Mf(t,e){if(e){if(f1[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(ye(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(ye(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(ye(61))}if(e.style!=null&&typeof e.style!="object")throw Error(ye(62))}}function yf(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Sf=null;function lp(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var wf=null,pa=null,ma=null;function Gm(t){if(t=nl(t)){if(typeof wf!="function")throw Error(ye(280));var e=t.stateNode;e&&(e=Eu(e),wf(t.stateNode,t.type,e))}}function Gv(t){pa?ma?ma.push(t):ma=[t]:pa=t}function Vv(){if(pa){var t=pa,e=ma;if(ma=pa=null,Gm(t),e)for(t=0;t<e.length;t++)Gm(e[t])}}function Wv(t,e){return t(e)}function Xv(){}var Zu=!1;function Yv(t,e,n){if(Zu)return t(e,n);Zu=!0;try{return Wv(t,e,n)}finally{Zu=!1,(pa!==null||ma!==null)&&(Xv(),Vv())}}function Co(t,e){var n=t.stateNode;if(n===null)return null;var i=Eu(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(ye(231,e,typeof n));return n}var Ef=!1;if(gr)try{var Xa={};Object.defineProperty(Xa,"passive",{get:function(){Ef=!0}}),window.addEventListener("test",Xa,Xa),window.removeEventListener("test",Xa,Xa)}catch{Ef=!1}function d1(t,e,n,i,r,s,a,o,c){var l=Array.prototype.slice.call(arguments,3);try{e.apply(n,l)}catch(h){this.onError(h)}}var _o=!1,Oc=null,zc=!1,Tf=null,p1={onError:function(t){_o=!0,Oc=t}};function m1(t,e,n,i,r,s,a,o,c){_o=!1,Oc=null,d1.apply(p1,arguments)}function g1(t,e,n,i,r,s,a,o,c){if(m1.apply(this,arguments),_o){if(_o){var l=Oc;_o=!1,Oc=null}else throw Error(ye(198));zc||(zc=!0,Tf=l)}}function Ls(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function qv(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Vm(t){if(Ls(t)!==t)throw Error(ye(188))}function v1(t){var e=t.alternate;if(!e){if(e=Ls(t),e===null)throw Error(ye(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return Vm(r),t;if(s===i)return Vm(r),e;s=s.sibling}throw Error(ye(188))}if(n.return!==i.return)n=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===n){a=!0,n=r,i=s;break}if(o===i){a=!0,i=r,n=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===n){a=!0,n=s,i=r;break}if(o===i){a=!0,i=s,n=r;break}o=o.sibling}if(!a)throw Error(ye(189))}}if(n.alternate!==i)throw Error(ye(190))}if(n.tag!==3)throw Error(ye(188));return n.stateNode.current===n?t:e}function $v(t){return t=v1(t),t!==null?Kv(t):null}function Kv(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=Kv(t);if(e!==null)return e;t=t.sibling}return null}var Zv=li.unstable_scheduleCallback,Wm=li.unstable_cancelCallback,_1=li.unstable_shouldYield,x1=li.unstable_requestPaint,Vt=li.unstable_now,M1=li.unstable_getCurrentPriorityLevel,cp=li.unstable_ImmediatePriority,Qv=li.unstable_UserBlockingPriority,kc=li.unstable_NormalPriority,y1=li.unstable_LowPriority,Jv=li.unstable_IdlePriority,Mu=null,qi=null;function S1(t){if(qi&&typeof qi.onCommitFiberRoot=="function")try{qi.onCommitFiberRoot(Mu,t,void 0,(t.current.flags&128)===128)}catch{}}var Ni=Math.clz32?Math.clz32:T1,w1=Math.log,E1=Math.LN2;function T1(t){return t>>>=0,t===0?32:31-(w1(t)/E1|0)|0}var dl=64,pl=4194304;function uo(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Bc(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,a=n&268435455;if(a!==0){var o=a&~r;o!==0?i=uo(o):(s&=a,s!==0&&(i=uo(s)))}else a=n&~r,a!==0?i=uo(a):s!==0&&(i=uo(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-Ni(e),r=1<<n,i|=t[n],e&=~r;return i}function A1(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function b1(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var a=31-Ni(s),o=1<<a,c=r[a];c===-1?(!(o&n)||o&i)&&(r[a]=A1(o,e)):c<=e&&(t.expiredLanes|=o),s&=~o}}function Af(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function jv(){var t=dl;return dl<<=1,!(dl&4194240)&&(dl=64),t}function Qu(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function el(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-Ni(e),t[e]=n}function R1(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-Ni(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function up(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Ni(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var St=0;function e_(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var t_,hp,n_,i_,r_,bf=!1,ml=[],Hr=null,Gr=null,Vr=null,Po=new Map,Lo=new Map,Ir=[],C1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Xm(t,e){switch(t){case"focusin":case"focusout":Hr=null;break;case"dragenter":case"dragleave":Gr=null;break;case"mouseover":case"mouseout":Vr=null;break;case"pointerover":case"pointerout":Po.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Lo.delete(e.pointerId)}}function Ya(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=nl(e),e!==null&&hp(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function P1(t,e,n,i,r){switch(e){case"focusin":return Hr=Ya(Hr,t,e,n,i,r),!0;case"dragenter":return Gr=Ya(Gr,t,e,n,i,r),!0;case"mouseover":return Vr=Ya(Vr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return Po.set(s,Ya(Po.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Lo.set(s,Ya(Lo.get(s)||null,t,e,n,i,r)),!0}return!1}function s_(t){var e=ps(t.target);if(e!==null){var n=Ls(e);if(n!==null){if(e=n.tag,e===13){if(e=qv(n),e!==null){t.blockedOn=e,r_(t.priority,function(){n_(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function fc(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Rf(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Sf=i,n.target.dispatchEvent(i),Sf=null}else return e=nl(n),e!==null&&hp(e),t.blockedOn=n,!1;e.shift()}return!0}function Ym(t,e,n){fc(t)&&n.delete(e)}function L1(){bf=!1,Hr!==null&&fc(Hr)&&(Hr=null),Gr!==null&&fc(Gr)&&(Gr=null),Vr!==null&&fc(Vr)&&(Vr=null),Po.forEach(Ym),Lo.forEach(Ym)}function qa(t,e){t.blockedOn===e&&(t.blockedOn=null,bf||(bf=!0,li.unstable_scheduleCallback(li.unstable_NormalPriority,L1)))}function Io(t){function e(r){return qa(r,t)}if(0<ml.length){qa(ml[0],t);for(var n=1;n<ml.length;n++){var i=ml[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Hr!==null&&qa(Hr,t),Gr!==null&&qa(Gr,t),Vr!==null&&qa(Vr,t),Po.forEach(e),Lo.forEach(e),n=0;n<Ir.length;n++)i=Ir[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<Ir.length&&(n=Ir[0],n.blockedOn===null);)s_(n),n.blockedOn===null&&Ir.shift()}var ga=Mr.ReactCurrentBatchConfig,Hc=!0;function I1(t,e,n,i){var r=St,s=ga.transition;ga.transition=null;try{St=1,fp(t,e,n,i)}finally{St=r,ga.transition=s}}function D1(t,e,n,i){var r=St,s=ga.transition;ga.transition=null;try{St=4,fp(t,e,n,i)}finally{St=r,ga.transition=s}}function fp(t,e,n,i){if(Hc){var r=Rf(t,e,n,i);if(r===null)oh(t,e,i,Gc,n),Xm(t,i);else if(P1(r,t,e,n,i))i.stopPropagation();else if(Xm(t,i),e&4&&-1<C1.indexOf(t)){for(;r!==null;){var s=nl(r);if(s!==null&&t_(s),s=Rf(t,e,n,i),s===null&&oh(t,e,i,Gc,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else oh(t,e,i,null,n)}}var Gc=null;function Rf(t,e,n,i){if(Gc=null,t=lp(i),t=ps(t),t!==null)if(e=Ls(t),e===null)t=null;else if(n=e.tag,n===13){if(t=qv(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Gc=t,null}function a_(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(M1()){case cp:return 1;case Qv:return 4;case kc:case y1:return 16;case Jv:return 536870912;default:return 16}default:return 16}}var Fr=null,dp=null,dc=null;function o_(){if(dc)return dc;var t,e=dp,n=e.length,i,r="value"in Fr?Fr.value:Fr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var a=n-t;for(i=1;i<=a&&e[n-i]===r[s-i];i++);return dc=r.slice(t,1<i?1-i:void 0)}function pc(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function gl(){return!0}function qm(){return!1}function hi(t){function e(n,i,r,s,a){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(n=t[o],this[o]=n?n(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?gl:qm,this.isPropagationStopped=qm,this}return Bt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=gl)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=gl)},persist:function(){},isPersistent:gl}),e}var Fa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},pp=hi(Fa),tl=Bt({},Fa,{view:0,detail:0}),N1=hi(tl),Ju,ju,$a,yu=Bt({},tl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:mp,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==$a&&($a&&t.type==="mousemove"?(Ju=t.screenX-$a.screenX,ju=t.screenY-$a.screenY):ju=Ju=0,$a=t),Ju)},movementY:function(t){return"movementY"in t?t.movementY:ju}}),$m=hi(yu),U1=Bt({},yu,{dataTransfer:0}),F1=hi(U1),O1=Bt({},tl,{relatedTarget:0}),eh=hi(O1),z1=Bt({},Fa,{animationName:0,elapsedTime:0,pseudoElement:0}),k1=hi(z1),B1=Bt({},Fa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),H1=hi(B1),G1=Bt({},Fa,{data:0}),Km=hi(G1),V1={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},W1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},X1={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Y1(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=X1[t])?!!e[t]:!1}function mp(){return Y1}var q1=Bt({},tl,{key:function(t){if(t.key){var e=V1[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=pc(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?W1[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:mp,charCode:function(t){return t.type==="keypress"?pc(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?pc(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),$1=hi(q1),K1=Bt({},yu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Zm=hi(K1),Z1=Bt({},tl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:mp}),Q1=hi(Z1),J1=Bt({},Fa,{propertyName:0,elapsedTime:0,pseudoElement:0}),j1=hi(J1),ey=Bt({},yu,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),ty=hi(ey),ny=[9,13,27,32],gp=gr&&"CompositionEvent"in window,xo=null;gr&&"documentMode"in document&&(xo=document.documentMode);var iy=gr&&"TextEvent"in window&&!xo,l_=gr&&(!gp||xo&&8<xo&&11>=xo),Qm=" ",Jm=!1;function c_(t,e){switch(t){case"keyup":return ny.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function u_(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ta=!1;function ry(t,e){switch(t){case"compositionend":return u_(e);case"keypress":return e.which!==32?null:(Jm=!0,Qm);case"textInput":return t=e.data,t===Qm&&Jm?null:t;default:return null}}function sy(t,e){if(ta)return t==="compositionend"||!gp&&c_(t,e)?(t=o_(),dc=dp=Fr=null,ta=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return l_&&e.locale!=="ko"?null:e.data;default:return null}}var ay={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function jm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!ay[t.type]:e==="textarea"}function h_(t,e,n,i){Gv(i),e=Vc(e,"onChange"),0<e.length&&(n=new pp("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var Mo=null,Do=null;function oy(t){S_(t,0)}function Su(t){var e=ra(t);if(Uv(e))return t}function ly(t,e){if(t==="change")return e}var f_=!1;if(gr){var th;if(gr){var nh="oninput"in document;if(!nh){var e0=document.createElement("div");e0.setAttribute("oninput","return;"),nh=typeof e0.oninput=="function"}th=nh}else th=!1;f_=th&&(!document.documentMode||9<document.documentMode)}function t0(){Mo&&(Mo.detachEvent("onpropertychange",d_),Do=Mo=null)}function d_(t){if(t.propertyName==="value"&&Su(Do)){var e=[];h_(e,Do,t,lp(t)),Yv(oy,e)}}function cy(t,e,n){t==="focusin"?(t0(),Mo=e,Do=n,Mo.attachEvent("onpropertychange",d_)):t==="focusout"&&t0()}function uy(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Su(Do)}function hy(t,e){if(t==="click")return Su(e)}function fy(t,e){if(t==="input"||t==="change")return Su(e)}function dy(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Fi=typeof Object.is=="function"?Object.is:dy;function No(t,e){if(Fi(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!uf.call(e,r)||!Fi(t[r],e[r]))return!1}return!0}function n0(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function i0(t,e){var n=n0(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=n0(n)}}function p_(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?p_(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function m_(){for(var t=window,e=Fc();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Fc(t.document)}return e}function vp(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function py(t){var e=m_(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&p_(n.ownerDocument.documentElement,n)){if(i!==null&&vp(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=i0(n,s);var a=i0(n,i);r&&a&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==a.node||t.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var my=gr&&"documentMode"in document&&11>=document.documentMode,na=null,Cf=null,yo=null,Pf=!1;function r0(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Pf||na==null||na!==Fc(i)||(i=na,"selectionStart"in i&&vp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),yo&&No(yo,i)||(yo=i,i=Vc(Cf,"onSelect"),0<i.length&&(e=new pp("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=na)))}function vl(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var ia={animationend:vl("Animation","AnimationEnd"),animationiteration:vl("Animation","AnimationIteration"),animationstart:vl("Animation","AnimationStart"),transitionend:vl("Transition","TransitionEnd")},ih={},g_={};gr&&(g_=document.createElement("div").style,"AnimationEvent"in window||(delete ia.animationend.animation,delete ia.animationiteration.animation,delete ia.animationstart.animation),"TransitionEvent"in window||delete ia.transitionend.transition);function wu(t){if(ih[t])return ih[t];if(!ia[t])return t;var e=ia[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in g_)return ih[t]=e[n];return t}var v_=wu("animationend"),__=wu("animationiteration"),x_=wu("animationstart"),M_=wu("transitionend"),y_=new Map,s0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Jr(t,e){y_.set(t,e),Ps(e,[t])}for(var rh=0;rh<s0.length;rh++){var sh=s0[rh],gy=sh.toLowerCase(),vy=sh[0].toUpperCase()+sh.slice(1);Jr(gy,"on"+vy)}Jr(v_,"onAnimationEnd");Jr(__,"onAnimationIteration");Jr(x_,"onAnimationStart");Jr("dblclick","onDoubleClick");Jr("focusin","onFocus");Jr("focusout","onBlur");Jr(M_,"onTransitionEnd");Sa("onMouseEnter",["mouseout","mouseover"]);Sa("onMouseLeave",["mouseout","mouseover"]);Sa("onPointerEnter",["pointerout","pointerover"]);Sa("onPointerLeave",["pointerout","pointerover"]);Ps("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ps("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ps("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ps("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ps("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ps("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ho="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),_y=new Set("cancel close invalid load scroll toggle".split(" ").concat(ho));function a0(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,g1(i,e,void 0,t),t.currentTarget=null}function S_(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],c=o.instance,l=o.currentTarget;if(o=o.listener,c!==s&&r.isPropagationStopped())break e;a0(r,o,l),s=c}else for(a=0;a<i.length;a++){if(o=i[a],c=o.instance,l=o.currentTarget,o=o.listener,c!==s&&r.isPropagationStopped())break e;a0(r,o,l),s=c}}}if(zc)throw t=Tf,zc=!1,Tf=null,t}function Ct(t,e){var n=e[Uf];n===void 0&&(n=e[Uf]=new Set);var i=t+"__bubble";n.has(i)||(w_(e,t,2,!1),n.add(i))}function ah(t,e,n){var i=0;e&&(i|=4),w_(n,t,i,e)}var _l="_reactListening"+Math.random().toString(36).slice(2);function Uo(t){if(!t[_l]){t[_l]=!0,Pv.forEach(function(n){n!=="selectionchange"&&(_y.has(n)||ah(n,!1,t),ah(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[_l]||(e[_l]=!0,ah("selectionchange",!1,e))}}function w_(t,e,n,i){switch(a_(e)){case 1:var r=I1;break;case 4:r=D1;break;default:r=fp}n=r.bind(null,e,n,t),r=void 0,!Ef||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function oh(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var c=a.tag;if((c===3||c===4)&&(c=a.stateNode.containerInfo,c===r||c.nodeType===8&&c.parentNode===r))return;a=a.return}for(;o!==null;){if(a=ps(o),a===null)return;if(c=a.tag,c===5||c===6){i=s=a;continue e}o=o.parentNode}}i=i.return}Yv(function(){var l=s,h=lp(n),p=[];e:{var m=y_.get(t);if(m!==void 0){var f=pp,u=t;switch(t){case"keypress":if(pc(n)===0)break e;case"keydown":case"keyup":f=$1;break;case"focusin":u="focus",f=eh;break;case"focusout":u="blur",f=eh;break;case"beforeblur":case"afterblur":f=eh;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":f=$m;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":f=F1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":f=Q1;break;case v_:case __:case x_:f=k1;break;case M_:f=j1;break;case"scroll":f=N1;break;case"wheel":f=ty;break;case"copy":case"cut":case"paste":f=H1;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":f=Zm}var x=(e&4)!==0,v=!x&&t==="scroll",d=x?m!==null?m+"Capture":null:m;x=[];for(var g=l,M;g!==null;){M=g;var y=M.stateNode;if(M.tag===5&&y!==null&&(M=y,d!==null&&(y=Co(g,d),y!=null&&x.push(Fo(g,y,M)))),v)break;g=g.return}0<x.length&&(m=new f(m,u,null,n,h),p.push({event:m,listeners:x}))}}if(!(e&7)){e:{if(m=t==="mouseover"||t==="pointerover",f=t==="mouseout"||t==="pointerout",m&&n!==Sf&&(u=n.relatedTarget||n.fromElement)&&(ps(u)||u[vr]))break e;if((f||m)&&(m=h.window===h?h:(m=h.ownerDocument)?m.defaultView||m.parentWindow:window,f?(u=n.relatedTarget||n.toElement,f=l,u=u?ps(u):null,u!==null&&(v=Ls(u),u!==v||u.tag!==5&&u.tag!==6)&&(u=null)):(f=null,u=l),f!==u)){if(x=$m,y="onMouseLeave",d="onMouseEnter",g="mouse",(t==="pointerout"||t==="pointerover")&&(x=Zm,y="onPointerLeave",d="onPointerEnter",g="pointer"),v=f==null?m:ra(f),M=u==null?m:ra(u),m=new x(y,g+"leave",f,n,h),m.target=v,m.relatedTarget=M,y=null,ps(h)===l&&(x=new x(d,g+"enter",u,n,h),x.target=M,x.relatedTarget=v,y=x),v=y,f&&u)t:{for(x=f,d=u,g=0,M=x;M;M=Ns(M))g++;for(M=0,y=d;y;y=Ns(y))M++;for(;0<g-M;)x=Ns(x),g--;for(;0<M-g;)d=Ns(d),M--;for(;g--;){if(x===d||d!==null&&x===d.alternate)break t;x=Ns(x),d=Ns(d)}x=null}else x=null;f!==null&&o0(p,m,f,x,!1),u!==null&&v!==null&&o0(p,v,u,x,!0)}}e:{if(m=l?ra(l):window,f=m.nodeName&&m.nodeName.toLowerCase(),f==="select"||f==="input"&&m.type==="file")var E=ly;else if(jm(m))if(f_)E=fy;else{E=uy;var w=cy}else(f=m.nodeName)&&f.toLowerCase()==="input"&&(m.type==="checkbox"||m.type==="radio")&&(E=hy);if(E&&(E=E(t,l))){h_(p,E,n,h);break e}w&&w(t,m,l),t==="focusout"&&(w=m._wrapperState)&&w.controlled&&m.type==="number"&&vf(m,"number",m.value)}switch(w=l?ra(l):window,t){case"focusin":(jm(w)||w.contentEditable==="true")&&(na=w,Cf=l,yo=null);break;case"focusout":yo=Cf=na=null;break;case"mousedown":Pf=!0;break;case"contextmenu":case"mouseup":case"dragend":Pf=!1,r0(p,n,h);break;case"selectionchange":if(my)break;case"keydown":case"keyup":r0(p,n,h)}var _;if(gp)e:{switch(t){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else ta?c_(t,n)&&(S="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(S="onCompositionStart");S&&(l_&&n.locale!=="ko"&&(ta||S!=="onCompositionStart"?S==="onCompositionEnd"&&ta&&(_=o_()):(Fr=h,dp="value"in Fr?Fr.value:Fr.textContent,ta=!0)),w=Vc(l,S),0<w.length&&(S=new Km(S,t,null,n,h),p.push({event:S,listeners:w}),_?S.data=_:(_=u_(n),_!==null&&(S.data=_)))),(_=iy?ry(t,n):sy(t,n))&&(l=Vc(l,"onBeforeInput"),0<l.length&&(h=new Km("onBeforeInput","beforeinput",null,n,h),p.push({event:h,listeners:l}),h.data=_))}S_(p,e)})}function Fo(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Vc(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Co(t,n),s!=null&&i.unshift(Fo(t,s,r)),s=Co(t,e),s!=null&&i.push(Fo(t,s,r))),t=t.return}return i}function Ns(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function o0(t,e,n,i,r){for(var s=e._reactName,a=[];n!==null&&n!==i;){var o=n,c=o.alternate,l=o.stateNode;if(c!==null&&c===i)break;o.tag===5&&l!==null&&(o=l,r?(c=Co(n,s),c!=null&&a.unshift(Fo(n,c,o))):r||(c=Co(n,s),c!=null&&a.push(Fo(n,c,o)))),n=n.return}a.length!==0&&t.push({event:e,listeners:a})}var xy=/\r\n?/g,My=/\u0000|\uFFFD/g;function l0(t){return(typeof t=="string"?t:""+t).replace(xy,`
`).replace(My,"")}function xl(t,e,n){if(e=l0(e),l0(t)!==e&&n)throw Error(ye(425))}function Wc(){}var Lf=null,If=null;function Df(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Nf=typeof setTimeout=="function"?setTimeout:void 0,yy=typeof clearTimeout=="function"?clearTimeout:void 0,c0=typeof Promise=="function"?Promise:void 0,Sy=typeof queueMicrotask=="function"?queueMicrotask:typeof c0<"u"?function(t){return c0.resolve(null).then(t).catch(wy)}:Nf;function wy(t){setTimeout(function(){throw t})}function lh(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),Io(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);Io(e)}function Wr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function u0(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var Oa=Math.random().toString(36).slice(2),Xi="__reactFiber$"+Oa,Oo="__reactProps$"+Oa,vr="__reactContainer$"+Oa,Uf="__reactEvents$"+Oa,Ey="__reactListeners$"+Oa,Ty="__reactHandles$"+Oa;function ps(t){var e=t[Xi];if(e)return e;for(var n=t.parentNode;n;){if(e=n[vr]||n[Xi]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=u0(t);t!==null;){if(n=t[Xi])return n;t=u0(t)}return e}t=n,n=t.parentNode}return null}function nl(t){return t=t[Xi]||t[vr],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function ra(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(ye(33))}function Eu(t){return t[Oo]||null}var Ff=[],sa=-1;function jr(t){return{current:t}}function Pt(t){0>sa||(t.current=Ff[sa],Ff[sa]=null,sa--)}function Rt(t,e){sa++,Ff[sa]=t.current,t.current=e}var Zr={},Rn=jr(Zr),Xn=jr(!1),Ss=Zr;function wa(t,e){var n=t.type.contextTypes;if(!n)return Zr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function Yn(t){return t=t.childContextTypes,t!=null}function Xc(){Pt(Xn),Pt(Rn)}function h0(t,e,n){if(Rn.current!==Zr)throw Error(ye(168));Rt(Rn,e),Rt(Xn,n)}function E_(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(ye(108,c1(t)||"Unknown",r));return Bt({},n,i)}function Yc(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Zr,Ss=Rn.current,Rt(Rn,t),Rt(Xn,Xn.current),!0}function f0(t,e,n){var i=t.stateNode;if(!i)throw Error(ye(169));n?(t=E_(t,e,Ss),i.__reactInternalMemoizedMergedChildContext=t,Pt(Xn),Pt(Rn),Rt(Rn,t)):Pt(Xn),Rt(Xn,n)}var rr=null,Tu=!1,ch=!1;function T_(t){rr===null?rr=[t]:rr.push(t)}function Ay(t){Tu=!0,T_(t)}function es(){if(!ch&&rr!==null){ch=!0;var t=0,e=St;try{var n=rr;for(St=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}rr=null,Tu=!1}catch(r){throw rr!==null&&(rr=rr.slice(t+1)),Zv(cp,es),r}finally{St=e,ch=!1}}return null}var aa=[],oa=0,qc=null,$c=0,pi=[],mi=0,ws=null,lr=1,cr="";function fs(t,e){aa[oa++]=$c,aa[oa++]=qc,qc=t,$c=e}function A_(t,e,n){pi[mi++]=lr,pi[mi++]=cr,pi[mi++]=ws,ws=t;var i=lr;t=cr;var r=32-Ni(i)-1;i&=~(1<<r),n+=1;var s=32-Ni(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,lr=1<<32-Ni(e)+r|n<<r|i,cr=s+t}else lr=1<<s|n<<r|i,cr=t}function _p(t){t.return!==null&&(fs(t,1),A_(t,1,0))}function xp(t){for(;t===qc;)qc=aa[--oa],aa[oa]=null,$c=aa[--oa],aa[oa]=null;for(;t===ws;)ws=pi[--mi],pi[mi]=null,cr=pi[--mi],pi[mi]=null,lr=pi[--mi],pi[mi]=null}var oi=null,ai=null,Nt=!1,Pi=null;function b_(t,e){var n=gi(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function d0(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,oi=t,ai=Wr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,oi=t,ai=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=ws!==null?{id:lr,overflow:cr}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=gi(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,oi=t,ai=null,!0):!1;default:return!1}}function Of(t){return(t.mode&1)!==0&&(t.flags&128)===0}function zf(t){if(Nt){var e=ai;if(e){var n=e;if(!d0(t,e)){if(Of(t))throw Error(ye(418));e=Wr(n.nextSibling);var i=oi;e&&d0(t,e)?b_(i,n):(t.flags=t.flags&-4097|2,Nt=!1,oi=t)}}else{if(Of(t))throw Error(ye(418));t.flags=t.flags&-4097|2,Nt=!1,oi=t}}}function p0(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;oi=t}function Ml(t){if(t!==oi)return!1;if(!Nt)return p0(t),Nt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Df(t.type,t.memoizedProps)),e&&(e=ai)){if(Of(t))throw R_(),Error(ye(418));for(;e;)b_(t,e),e=Wr(e.nextSibling)}if(p0(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(ye(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){ai=Wr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}ai=null}}else ai=oi?Wr(t.stateNode.nextSibling):null;return!0}function R_(){for(var t=ai;t;)t=Wr(t.nextSibling)}function Ea(){ai=oi=null,Nt=!1}function Mp(t){Pi===null?Pi=[t]:Pi.push(t)}var by=Mr.ReactCurrentBatchConfig;function Ka(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(ye(309));var i=n.stateNode}if(!i)throw Error(ye(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(a){var o=r.refs;a===null?delete o[s]:o[s]=a},e._stringRef=s,e)}if(typeof t!="string")throw Error(ye(284));if(!n._owner)throw Error(ye(290,t))}return t}function yl(t,e){throw t=Object.prototype.toString.call(e),Error(ye(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function m0(t){var e=t._init;return e(t._payload)}function C_(t){function e(d,g){if(t){var M=d.deletions;M===null?(d.deletions=[g],d.flags|=16):M.push(g)}}function n(d,g){if(!t)return null;for(;g!==null;)e(d,g),g=g.sibling;return null}function i(d,g){for(d=new Map;g!==null;)g.key!==null?d.set(g.key,g):d.set(g.index,g),g=g.sibling;return d}function r(d,g){return d=$r(d,g),d.index=0,d.sibling=null,d}function s(d,g,M){return d.index=M,t?(M=d.alternate,M!==null?(M=M.index,M<g?(d.flags|=2,g):M):(d.flags|=2,g)):(d.flags|=1048576,g)}function a(d){return t&&d.alternate===null&&(d.flags|=2),d}function o(d,g,M,y){return g===null||g.tag!==6?(g=gh(M,d.mode,y),g.return=d,g):(g=r(g,M),g.return=d,g)}function c(d,g,M,y){var E=M.type;return E===ea?h(d,g,M.props.children,y,M.key):g!==null&&(g.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Cr&&m0(E)===g.type)?(y=r(g,M.props),y.ref=Ka(d,g,M),y.return=d,y):(y=yc(M.type,M.key,M.props,null,d.mode,y),y.ref=Ka(d,g,M),y.return=d,y)}function l(d,g,M,y){return g===null||g.tag!==4||g.stateNode.containerInfo!==M.containerInfo||g.stateNode.implementation!==M.implementation?(g=vh(M,d.mode,y),g.return=d,g):(g=r(g,M.children||[]),g.return=d,g)}function h(d,g,M,y,E){return g===null||g.tag!==7?(g=Ms(M,d.mode,y,E),g.return=d,g):(g=r(g,M),g.return=d,g)}function p(d,g,M){if(typeof g=="string"&&g!==""||typeof g=="number")return g=gh(""+g,d.mode,M),g.return=d,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case ul:return M=yc(g.type,g.key,g.props,null,d.mode,M),M.ref=Ka(d,null,g),M.return=d,M;case js:return g=vh(g,d.mode,M),g.return=d,g;case Cr:var y=g._init;return p(d,y(g._payload),M)}if(co(g)||Wa(g))return g=Ms(g,d.mode,M,null),g.return=d,g;yl(d,g)}return null}function m(d,g,M,y){var E=g!==null?g.key:null;if(typeof M=="string"&&M!==""||typeof M=="number")return E!==null?null:o(d,g,""+M,y);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case ul:return M.key===E?c(d,g,M,y):null;case js:return M.key===E?l(d,g,M,y):null;case Cr:return E=M._init,m(d,g,E(M._payload),y)}if(co(M)||Wa(M))return E!==null?null:h(d,g,M,y,null);yl(d,M)}return null}function f(d,g,M,y,E){if(typeof y=="string"&&y!==""||typeof y=="number")return d=d.get(M)||null,o(g,d,""+y,E);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case ul:return d=d.get(y.key===null?M:y.key)||null,c(g,d,y,E);case js:return d=d.get(y.key===null?M:y.key)||null,l(g,d,y,E);case Cr:var w=y._init;return f(d,g,M,w(y._payload),E)}if(co(y)||Wa(y))return d=d.get(M)||null,h(g,d,y,E,null);yl(g,y)}return null}function u(d,g,M,y){for(var E=null,w=null,_=g,S=g=0,C=null;_!==null&&S<M.length;S++){_.index>S?(C=_,_=null):C=_.sibling;var b=m(d,_,M[S],y);if(b===null){_===null&&(_=C);break}t&&_&&b.alternate===null&&e(d,_),g=s(b,g,S),w===null?E=b:w.sibling=b,w=b,_=C}if(S===M.length)return n(d,_),Nt&&fs(d,S),E;if(_===null){for(;S<M.length;S++)_=p(d,M[S],y),_!==null&&(g=s(_,g,S),w===null?E=_:w.sibling=_,w=_);return Nt&&fs(d,S),E}for(_=i(d,_);S<M.length;S++)C=f(_,d,S,M[S],y),C!==null&&(t&&C.alternate!==null&&_.delete(C.key===null?S:C.key),g=s(C,g,S),w===null?E=C:w.sibling=C,w=C);return t&&_.forEach(function(P){return e(d,P)}),Nt&&fs(d,S),E}function x(d,g,M,y){var E=Wa(M);if(typeof E!="function")throw Error(ye(150));if(M=E.call(M),M==null)throw Error(ye(151));for(var w=E=null,_=g,S=g=0,C=null,b=M.next();_!==null&&!b.done;S++,b=M.next()){_.index>S?(C=_,_=null):C=_.sibling;var P=m(d,_,b.value,y);if(P===null){_===null&&(_=C);break}t&&_&&P.alternate===null&&e(d,_),g=s(P,g,S),w===null?E=P:w.sibling=P,w=P,_=C}if(b.done)return n(d,_),Nt&&fs(d,S),E;if(_===null){for(;!b.done;S++,b=M.next())b=p(d,b.value,y),b!==null&&(g=s(b,g,S),w===null?E=b:w.sibling=b,w=b);return Nt&&fs(d,S),E}for(_=i(d,_);!b.done;S++,b=M.next())b=f(_,d,S,b.value,y),b!==null&&(t&&b.alternate!==null&&_.delete(b.key===null?S:b.key),g=s(b,g,S),w===null?E=b:w.sibling=b,w=b);return t&&_.forEach(function(D){return e(d,D)}),Nt&&fs(d,S),E}function v(d,g,M,y){if(typeof M=="object"&&M!==null&&M.type===ea&&M.key===null&&(M=M.props.children),typeof M=="object"&&M!==null){switch(M.$$typeof){case ul:e:{for(var E=M.key,w=g;w!==null;){if(w.key===E){if(E=M.type,E===ea){if(w.tag===7){n(d,w.sibling),g=r(w,M.props.children),g.return=d,d=g;break e}}else if(w.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Cr&&m0(E)===w.type){n(d,w.sibling),g=r(w,M.props),g.ref=Ka(d,w,M),g.return=d,d=g;break e}n(d,w);break}else e(d,w);w=w.sibling}M.type===ea?(g=Ms(M.props.children,d.mode,y,M.key),g.return=d,d=g):(y=yc(M.type,M.key,M.props,null,d.mode,y),y.ref=Ka(d,g,M),y.return=d,d=y)}return a(d);case js:e:{for(w=M.key;g!==null;){if(g.key===w)if(g.tag===4&&g.stateNode.containerInfo===M.containerInfo&&g.stateNode.implementation===M.implementation){n(d,g.sibling),g=r(g,M.children||[]),g.return=d,d=g;break e}else{n(d,g);break}else e(d,g);g=g.sibling}g=vh(M,d.mode,y),g.return=d,d=g}return a(d);case Cr:return w=M._init,v(d,g,w(M._payload),y)}if(co(M))return u(d,g,M,y);if(Wa(M))return x(d,g,M,y);yl(d,M)}return typeof M=="string"&&M!==""||typeof M=="number"?(M=""+M,g!==null&&g.tag===6?(n(d,g.sibling),g=r(g,M),g.return=d,d=g):(n(d,g),g=gh(M,d.mode,y),g.return=d,d=g),a(d)):n(d,g)}return v}var Ta=C_(!0),P_=C_(!1),Kc=jr(null),Zc=null,la=null,yp=null;function Sp(){yp=la=Zc=null}function wp(t){var e=Kc.current;Pt(Kc),t._currentValue=e}function kf(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function va(t,e){Zc=t,yp=la=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(Vn=!0),t.firstContext=null)}function _i(t){var e=t._currentValue;if(yp!==t)if(t={context:t,memoizedValue:e,next:null},la===null){if(Zc===null)throw Error(ye(308));la=t,Zc.dependencies={lanes:0,firstContext:t}}else la=la.next=t;return e}var ms=null;function Ep(t){ms===null?ms=[t]:ms.push(t)}function L_(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,Ep(e)):(n.next=r.next,r.next=n),e.interleaved=n,_r(t,i)}function _r(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var Pr=!1;function Tp(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function I_(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function hr(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Xr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,_t&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,_r(t,n)}return r=i.interleaved,r===null?(e.next=e,Ep(i)):(e.next=r.next,r.next=e),i.interleaved=e,_r(t,n)}function mc(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,up(t,n)}}function g0(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var a={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=a:s=s.next=a,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Qc(t,e,n,i){var r=t.updateQueue;Pr=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var c=o,l=c.next;c.next=null,a===null?s=l:a.next=l,a=c;var h=t.alternate;h!==null&&(h=h.updateQueue,o=h.lastBaseUpdate,o!==a&&(o===null?h.firstBaseUpdate=l:o.next=l,h.lastBaseUpdate=c))}if(s!==null){var p=r.baseState;a=0,h=l=c=null,o=s;do{var m=o.lane,f=o.eventTime;if((i&m)===m){h!==null&&(h=h.next={eventTime:f,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var u=t,x=o;switch(m=e,f=n,x.tag){case 1:if(u=x.payload,typeof u=="function"){p=u.call(f,p,m);break e}p=u;break e;case 3:u.flags=u.flags&-65537|128;case 0:if(u=x.payload,m=typeof u=="function"?u.call(f,p,m):u,m==null)break e;p=Bt({},p,m);break e;case 2:Pr=!0}}o.callback!==null&&o.lane!==0&&(t.flags|=64,m=r.effects,m===null?r.effects=[o]:m.push(o))}else f={eventTime:f,lane:m,tag:o.tag,payload:o.payload,callback:o.callback,next:null},h===null?(l=h=f,c=p):h=h.next=f,a|=m;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;m=o,o=m.next,m.next=null,r.lastBaseUpdate=m,r.shared.pending=null}}while(!0);if(h===null&&(c=p),r.baseState=c,r.firstBaseUpdate=l,r.lastBaseUpdate=h,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Ts|=a,t.lanes=a,t.memoizedState=p}}function v0(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(ye(191,r));r.call(i)}}}var il={},$i=jr(il),zo=jr(il),ko=jr(il);function gs(t){if(t===il)throw Error(ye(174));return t}function Ap(t,e){switch(Rt(ko,e),Rt(zo,t),Rt($i,il),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:xf(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=xf(e,t)}Pt($i),Rt($i,e)}function Aa(){Pt($i),Pt(zo),Pt(ko)}function D_(t){gs(ko.current);var e=gs($i.current),n=xf(e,t.type);e!==n&&(Rt(zo,t),Rt($i,n))}function bp(t){zo.current===t&&(Pt($i),Pt(zo))}var Ot=jr(0);function Jc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var uh=[];function Rp(){for(var t=0;t<uh.length;t++)uh[t]._workInProgressVersionPrimary=null;uh.length=0}var gc=Mr.ReactCurrentDispatcher,hh=Mr.ReactCurrentBatchConfig,Es=0,kt=null,Qt=null,on=null,jc=!1,So=!1,Bo=0,Ry=0;function wn(){throw Error(ye(321))}function Cp(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Fi(t[n],e[n]))return!1;return!0}function Pp(t,e,n,i,r,s){if(Es=s,kt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,gc.current=t===null||t.memoizedState===null?Iy:Dy,t=n(i,r),So){s=0;do{if(So=!1,Bo=0,25<=s)throw Error(ye(301));s+=1,on=Qt=null,e.updateQueue=null,gc.current=Ny,t=n(i,r)}while(So)}if(gc.current=eu,e=Qt!==null&&Qt.next!==null,Es=0,on=Qt=kt=null,jc=!1,e)throw Error(ye(300));return t}function Lp(){var t=Bo!==0;return Bo=0,t}function Hi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return on===null?kt.memoizedState=on=t:on=on.next=t,on}function xi(){if(Qt===null){var t=kt.alternate;t=t!==null?t.memoizedState:null}else t=Qt.next;var e=on===null?kt.memoizedState:on.next;if(e!==null)on=e,Qt=t;else{if(t===null)throw Error(ye(310));Qt=t,t={memoizedState:Qt.memoizedState,baseState:Qt.baseState,baseQueue:Qt.baseQueue,queue:Qt.queue,next:null},on===null?kt.memoizedState=on=t:on=on.next=t}return on}function Ho(t,e){return typeof e=="function"?e(t):e}function fh(t){var e=xi(),n=e.queue;if(n===null)throw Error(ye(311));n.lastRenderedReducer=t;var i=Qt,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var o=a=null,c=null,l=s;do{var h=l.lane;if((Es&h)===h)c!==null&&(c=c.next={lane:0,action:l.action,hasEagerState:l.hasEagerState,eagerState:l.eagerState,next:null}),i=l.hasEagerState?l.eagerState:t(i,l.action);else{var p={lane:h,action:l.action,hasEagerState:l.hasEagerState,eagerState:l.eagerState,next:null};c===null?(o=c=p,a=i):c=c.next=p,kt.lanes|=h,Ts|=h}l=l.next}while(l!==null&&l!==s);c===null?a=i:c.next=o,Fi(i,e.memoizedState)||(Vn=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=c,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,kt.lanes|=s,Ts|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function dh(t){var e=xi(),n=e.queue;if(n===null)throw Error(ye(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var a=r=r.next;do s=t(s,a.action),a=a.next;while(a!==r);Fi(s,e.memoizedState)||(Vn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function N_(){}function U_(t,e){var n=kt,i=xi(),r=e(),s=!Fi(i.memoizedState,r);if(s&&(i.memoizedState=r,Vn=!0),i=i.queue,Ip(z_.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||on!==null&&on.memoizedState.tag&1){if(n.flags|=2048,Go(9,O_.bind(null,n,i,r,e),void 0,null),un===null)throw Error(ye(349));Es&30||F_(n,e,r)}return r}function F_(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=kt.updateQueue,e===null?(e={lastEffect:null,stores:null},kt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function O_(t,e,n,i){e.value=n,e.getSnapshot=i,k_(e)&&B_(t)}function z_(t,e,n){return n(function(){k_(e)&&B_(t)})}function k_(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Fi(t,n)}catch{return!0}}function B_(t){var e=_r(t,1);e!==null&&Ui(e,t,1,-1)}function _0(t){var e=Hi();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ho,lastRenderedState:t},e.queue=t,t=t.dispatch=Ly.bind(null,kt,t),[e.memoizedState,t]}function Go(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=kt.updateQueue,e===null?(e={lastEffect:null,stores:null},kt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function H_(){return xi().memoizedState}function vc(t,e,n,i){var r=Hi();kt.flags|=t,r.memoizedState=Go(1|e,n,void 0,i===void 0?null:i)}function Au(t,e,n,i){var r=xi();i=i===void 0?null:i;var s=void 0;if(Qt!==null){var a=Qt.memoizedState;if(s=a.destroy,i!==null&&Cp(i,a.deps)){r.memoizedState=Go(e,n,s,i);return}}kt.flags|=t,r.memoizedState=Go(1|e,n,s,i)}function x0(t,e){return vc(8390656,8,t,e)}function Ip(t,e){return Au(2048,8,t,e)}function G_(t,e){return Au(4,2,t,e)}function V_(t,e){return Au(4,4,t,e)}function W_(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function X_(t,e,n){return n=n!=null?n.concat([t]):null,Au(4,4,W_.bind(null,e,t),n)}function Dp(){}function Y_(t,e){var n=xi();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Cp(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function q_(t,e){var n=xi();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Cp(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function $_(t,e,n){return Es&21?(Fi(n,e)||(n=jv(),kt.lanes|=n,Ts|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,Vn=!0),t.memoizedState=n)}function Cy(t,e){var n=St;St=n!==0&&4>n?n:4,t(!0);var i=hh.transition;hh.transition={};try{t(!1),e()}finally{St=n,hh.transition=i}}function K_(){return xi().memoizedState}function Py(t,e,n){var i=qr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},Z_(t))Q_(e,n);else if(n=L_(t,e,n,i),n!==null){var r=Un();Ui(n,t,i,r),J_(n,e,i)}}function Ly(t,e,n){var i=qr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(Z_(t))Q_(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,o=s(a,n);if(r.hasEagerState=!0,r.eagerState=o,Fi(o,a)){var c=e.interleaved;c===null?(r.next=r,Ep(e)):(r.next=c.next,c.next=r),e.interleaved=r;return}}catch{}finally{}n=L_(t,e,r,i),n!==null&&(r=Un(),Ui(n,t,i,r),J_(n,e,i))}}function Z_(t){var e=t.alternate;return t===kt||e!==null&&e===kt}function Q_(t,e){So=jc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function J_(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,up(t,n)}}var eu={readContext:_i,useCallback:wn,useContext:wn,useEffect:wn,useImperativeHandle:wn,useInsertionEffect:wn,useLayoutEffect:wn,useMemo:wn,useReducer:wn,useRef:wn,useState:wn,useDebugValue:wn,useDeferredValue:wn,useTransition:wn,useMutableSource:wn,useSyncExternalStore:wn,useId:wn,unstable_isNewReconciler:!1},Iy={readContext:_i,useCallback:function(t,e){return Hi().memoizedState=[t,e===void 0?null:e],t},useContext:_i,useEffect:x0,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,vc(4194308,4,W_.bind(null,e,t),n)},useLayoutEffect:function(t,e){return vc(4194308,4,t,e)},useInsertionEffect:function(t,e){return vc(4,2,t,e)},useMemo:function(t,e){var n=Hi();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=Hi();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=Py.bind(null,kt,t),[i.memoizedState,t]},useRef:function(t){var e=Hi();return t={current:t},e.memoizedState=t},useState:_0,useDebugValue:Dp,useDeferredValue:function(t){return Hi().memoizedState=t},useTransition:function(){var t=_0(!1),e=t[0];return t=Cy.bind(null,t[1]),Hi().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=kt,r=Hi();if(Nt){if(n===void 0)throw Error(ye(407));n=n()}else{if(n=e(),un===null)throw Error(ye(349));Es&30||F_(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,x0(z_.bind(null,i,s,t),[t]),i.flags|=2048,Go(9,O_.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=Hi(),e=un.identifierPrefix;if(Nt){var n=cr,i=lr;n=(i&~(1<<32-Ni(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=Bo++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=Ry++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},Dy={readContext:_i,useCallback:Y_,useContext:_i,useEffect:Ip,useImperativeHandle:X_,useInsertionEffect:G_,useLayoutEffect:V_,useMemo:q_,useReducer:fh,useRef:H_,useState:function(){return fh(Ho)},useDebugValue:Dp,useDeferredValue:function(t){var e=xi();return $_(e,Qt.memoizedState,t)},useTransition:function(){var t=fh(Ho)[0],e=xi().memoizedState;return[t,e]},useMutableSource:N_,useSyncExternalStore:U_,useId:K_,unstable_isNewReconciler:!1},Ny={readContext:_i,useCallback:Y_,useContext:_i,useEffect:Ip,useImperativeHandle:X_,useInsertionEffect:G_,useLayoutEffect:V_,useMemo:q_,useReducer:dh,useRef:H_,useState:function(){return dh(Ho)},useDebugValue:Dp,useDeferredValue:function(t){var e=xi();return Qt===null?e.memoizedState=t:$_(e,Qt.memoizedState,t)},useTransition:function(){var t=dh(Ho)[0],e=xi().memoizedState;return[t,e]},useMutableSource:N_,useSyncExternalStore:U_,useId:K_,unstable_isNewReconciler:!1};function Ri(t,e){if(t&&t.defaultProps){e=Bt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Bf(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Bt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var bu={isMounted:function(t){return(t=t._reactInternals)?Ls(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Un(),r=qr(t),s=hr(i,r);s.payload=e,n!=null&&(s.callback=n),e=Xr(t,s,r),e!==null&&(Ui(e,t,r,i),mc(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Un(),r=qr(t),s=hr(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=Xr(t,s,r),e!==null&&(Ui(e,t,r,i),mc(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Un(),i=qr(t),r=hr(n,i);r.tag=2,e!=null&&(r.callback=e),e=Xr(t,r,i),e!==null&&(Ui(e,t,i,n),mc(e,t,i))}};function M0(t,e,n,i,r,s,a){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!No(n,i)||!No(r,s):!0}function j_(t,e,n){var i=!1,r=Zr,s=e.contextType;return typeof s=="object"&&s!==null?s=_i(s):(r=Yn(e)?Ss:Rn.current,i=e.contextTypes,s=(i=i!=null)?wa(t,r):Zr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=bu,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function y0(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&bu.enqueueReplaceState(e,e.state,null)}function Hf(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Tp(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=_i(s):(s=Yn(e)?Ss:Rn.current,r.context=wa(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Bf(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&bu.enqueueReplaceState(r,r.state,null),Qc(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function ba(t,e){try{var n="",i=e;do n+=l1(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function ph(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function Gf(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var Uy=typeof WeakMap=="function"?WeakMap:Map;function ex(t,e,n){n=hr(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){nu||(nu=!0,Jf=i),Gf(t,e)},n}function tx(t,e,n){n=hr(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){Gf(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){Gf(t,e),typeof i!="function"&&(Yr===null?Yr=new Set([this]):Yr.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),n}function S0(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new Uy;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=Ky.bind(null,t,e,n),e.then(t,t))}function w0(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function E0(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=hr(-1,1),e.tag=2,Xr(n,e,1))),n.lanes|=1),t)}var Fy=Mr.ReactCurrentOwner,Vn=!1;function Nn(t,e,n,i){e.child=t===null?P_(e,null,n,i):Ta(e,t.child,n,i)}function T0(t,e,n,i,r){n=n.render;var s=e.ref;return va(e,r),i=Pp(t,e,n,i,s,r),n=Lp(),t!==null&&!Vn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,xr(t,e,r)):(Nt&&n&&_p(e),e.flags|=1,Nn(t,e,i,r),e.child)}function A0(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!Hp(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,nx(t,e,s,i,r)):(t=yc(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var a=s.memoizedProps;if(n=n.compare,n=n!==null?n:No,n(a,i)&&t.ref===e.ref)return xr(t,e,r)}return e.flags|=1,t=$r(s,i),t.ref=e.ref,t.return=e,e.child=t}function nx(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(No(s,i)&&t.ref===e.ref)if(Vn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(Vn=!0);else return e.lanes=t.lanes,xr(t,e,r)}return Vf(t,e,n,i,r)}function ix(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Rt(ua,ti),ti|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,Rt(ua,ti),ti|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,Rt(ua,ti),ti|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,Rt(ua,ti),ti|=i;return Nn(t,e,r,n),e.child}function rx(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Vf(t,e,n,i,r){var s=Yn(n)?Ss:Rn.current;return s=wa(e,s),va(e,r),n=Pp(t,e,n,i,s,r),i=Lp(),t!==null&&!Vn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,xr(t,e,r)):(Nt&&i&&_p(e),e.flags|=1,Nn(t,e,n,r),e.child)}function b0(t,e,n,i,r){if(Yn(n)){var s=!0;Yc(e)}else s=!1;if(va(e,r),e.stateNode===null)_c(t,e),j_(e,n,i),Hf(e,n,i,r),i=!0;else if(t===null){var a=e.stateNode,o=e.memoizedProps;a.props=o;var c=a.context,l=n.contextType;typeof l=="object"&&l!==null?l=_i(l):(l=Yn(n)?Ss:Rn.current,l=wa(e,l));var h=n.getDerivedStateFromProps,p=typeof h=="function"||typeof a.getSnapshotBeforeUpdate=="function";p||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==i||c!==l)&&y0(e,a,i,l),Pr=!1;var m=e.memoizedState;a.state=m,Qc(e,i,a,r),c=e.memoizedState,o!==i||m!==c||Xn.current||Pr?(typeof h=="function"&&(Bf(e,n,h,i),c=e.memoizedState),(o=Pr||M0(e,n,o,i,m,c,l))?(p||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=c),a.props=i,a.state=c,a.context=l,i=o):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,I_(t,e),o=e.memoizedProps,l=e.type===e.elementType?o:Ri(e.type,o),a.props=l,p=e.pendingProps,m=a.context,c=n.contextType,typeof c=="object"&&c!==null?c=_i(c):(c=Yn(n)?Ss:Rn.current,c=wa(e,c));var f=n.getDerivedStateFromProps;(h=typeof f=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==p||m!==c)&&y0(e,a,i,c),Pr=!1,m=e.memoizedState,a.state=m,Qc(e,i,a,r);var u=e.memoizedState;o!==p||m!==u||Xn.current||Pr?(typeof f=="function"&&(Bf(e,n,f,i),u=e.memoizedState),(l=Pr||M0(e,n,l,i,m,u,c)||!1)?(h||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,u,c),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,u,c)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&m===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&m===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=u),a.props=i,a.state=u,a.context=c,i=l):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&m===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&m===t.memoizedState||(e.flags|=1024),i=!1)}return Wf(t,e,n,i,s,r)}function Wf(t,e,n,i,r,s){rx(t,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&f0(e,n,!1),xr(t,e,s);i=e.stateNode,Fy.current=e;var o=a&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&a?(e.child=Ta(e,t.child,null,s),e.child=Ta(e,null,o,s)):Nn(t,e,o,s),e.memoizedState=i.state,r&&f0(e,n,!0),e.child}function sx(t){var e=t.stateNode;e.pendingContext?h0(t,e.pendingContext,e.pendingContext!==e.context):e.context&&h0(t,e.context,!1),Ap(t,e.containerInfo)}function R0(t,e,n,i,r){return Ea(),Mp(r),e.flags|=256,Nn(t,e,n,i),e.child}var Xf={dehydrated:null,treeContext:null,retryLane:0};function Yf(t){return{baseLanes:t,cachePool:null,transitions:null}}function ax(t,e,n){var i=e.pendingProps,r=Ot.current,s=!1,a=(e.flags&128)!==0,o;if((o=a)||(o=t!==null&&t.memoizedState===null?!1:(r&2)!==0),o?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),Rt(Ot,r&1),t===null)return zf(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,t=i.fallback,s?(i=e.mode,s=e.child,a={mode:"hidden",children:a},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=a):s=Pu(a,i,0,null),t=Ms(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=Yf(n),e.memoizedState=Xf,t):Np(e,a));if(r=t.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return Oy(t,e,a,i,o,r,n);if(s){s=i.fallback,a=e.mode,r=t.child,o=r.sibling;var c={mode:"hidden",children:i.children};return!(a&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=c,e.deletions=null):(i=$r(r,c),i.subtreeFlags=r.subtreeFlags&14680064),o!==null?s=$r(o,s):(s=Ms(s,a,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,a=t.child.memoizedState,a=a===null?Yf(n):{baseLanes:a.baseLanes|n,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=t.childLanes&~n,e.memoizedState=Xf,i}return s=t.child,t=s.sibling,i=$r(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Np(t,e){return e=Pu({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function Sl(t,e,n,i){return i!==null&&Mp(i),Ta(e,t.child,null,n),t=Np(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Oy(t,e,n,i,r,s,a){if(n)return e.flags&256?(e.flags&=-257,i=ph(Error(ye(422))),Sl(t,e,a,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Pu({mode:"visible",children:i.children},r,0,null),s=Ms(s,r,a,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&Ta(e,t.child,null,a),e.child.memoizedState=Yf(a),e.memoizedState=Xf,s);if(!(e.mode&1))return Sl(t,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var o=i.dgst;return i=o,s=Error(ye(419)),i=ph(s,i,void 0),Sl(t,e,a,i)}if(o=(a&t.childLanes)!==0,Vn||o){if(i=un,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|a)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,_r(t,r),Ui(i,t,r,-1))}return Bp(),i=ph(Error(ye(421))),Sl(t,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=Zy.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,ai=Wr(r.nextSibling),oi=e,Nt=!0,Pi=null,t!==null&&(pi[mi++]=lr,pi[mi++]=cr,pi[mi++]=ws,lr=t.id,cr=t.overflow,ws=e),e=Np(e,i.children),e.flags|=4096,e)}function C0(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),kf(t.return,e,n)}function mh(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function ox(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Nn(t,e,i.children,n),i=Ot.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&C0(t,n,e);else if(t.tag===19)C0(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(Rt(Ot,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&Jc(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),mh(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Jc(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}mh(e,!0,n,null,s);break;case"together":mh(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function _c(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function xr(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Ts|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(ye(153));if(e.child!==null){for(t=e.child,n=$r(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=$r(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function zy(t,e,n){switch(e.tag){case 3:sx(e),Ea();break;case 5:D_(e);break;case 1:Yn(e.type)&&Yc(e);break;case 4:Ap(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Rt(Kc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Rt(Ot,Ot.current&1),e.flags|=128,null):n&e.child.childLanes?ax(t,e,n):(Rt(Ot,Ot.current&1),t=xr(t,e,n),t!==null?t.sibling:null);Rt(Ot,Ot.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return ox(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Rt(Ot,Ot.current),i)break;return null;case 22:case 23:return e.lanes=0,ix(t,e,n)}return xr(t,e,n)}var lx,qf,cx,ux;lx=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};qf=function(){};cx=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,gs($i.current);var s=null;switch(n){case"input":r=mf(t,r),i=mf(t,i),s=[];break;case"select":r=Bt({},r,{value:void 0}),i=Bt({},i,{value:void 0}),s=[];break;case"textarea":r=_f(t,r),i=_f(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=Wc)}Mf(n,i);var a;n=null;for(l in r)if(!i.hasOwnProperty(l)&&r.hasOwnProperty(l)&&r[l]!=null)if(l==="style"){var o=r[l];for(a in o)o.hasOwnProperty(a)&&(n||(n={}),n[a]="")}else l!=="dangerouslySetInnerHTML"&&l!=="children"&&l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&l!=="autoFocus"&&(bo.hasOwnProperty(l)?s||(s=[]):(s=s||[]).push(l,null));for(l in i){var c=i[l];if(o=r!=null?r[l]:void 0,i.hasOwnProperty(l)&&c!==o&&(c!=null||o!=null))if(l==="style")if(o){for(a in o)!o.hasOwnProperty(a)||c&&c.hasOwnProperty(a)||(n||(n={}),n[a]="");for(a in c)c.hasOwnProperty(a)&&o[a]!==c[a]&&(n||(n={}),n[a]=c[a])}else n||(s||(s=[]),s.push(l,n)),n=c;else l==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,o=o?o.__html:void 0,c!=null&&o!==c&&(s=s||[]).push(l,c)):l==="children"?typeof c!="string"&&typeof c!="number"||(s=s||[]).push(l,""+c):l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&(bo.hasOwnProperty(l)?(c!=null&&l==="onScroll"&&Ct("scroll",t),s||o===c||(s=[])):(s=s||[]).push(l,c))}n&&(s=s||[]).push("style",n);var l=s;(e.updateQueue=l)&&(e.flags|=4)}};ux=function(t,e,n,i){n!==i&&(e.flags|=4)};function Za(t,e){if(!Nt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function En(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function ky(t,e,n){var i=e.pendingProps;switch(xp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return En(e),null;case 1:return Yn(e.type)&&Xc(),En(e),null;case 3:return i=e.stateNode,Aa(),Pt(Xn),Pt(Rn),Rp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(Ml(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Pi!==null&&(td(Pi),Pi=null))),qf(t,e),En(e),null;case 5:bp(e);var r=gs(ko.current);if(n=e.type,t!==null&&e.stateNode!=null)cx(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(ye(166));return En(e),null}if(t=gs($i.current),Ml(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[Xi]=e,i[Oo]=s,t=(e.mode&1)!==0,n){case"dialog":Ct("cancel",i),Ct("close",i);break;case"iframe":case"object":case"embed":Ct("load",i);break;case"video":case"audio":for(r=0;r<ho.length;r++)Ct(ho[r],i);break;case"source":Ct("error",i);break;case"img":case"image":case"link":Ct("error",i),Ct("load",i);break;case"details":Ct("toggle",i);break;case"input":zm(i,s),Ct("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Ct("invalid",i);break;case"textarea":Bm(i,s),Ct("invalid",i)}Mf(n,s),r=null;for(var a in s)if(s.hasOwnProperty(a)){var o=s[a];a==="children"?typeof o=="string"?i.textContent!==o&&(s.suppressHydrationWarning!==!0&&xl(i.textContent,o,t),r=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(s.suppressHydrationWarning!==!0&&xl(i.textContent,o,t),r=["children",""+o]):bo.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&Ct("scroll",i)}switch(n){case"input":hl(i),km(i,s,!0);break;case"textarea":hl(i),Hm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Wc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=zv(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=a.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=a.createElement(n,{is:i.is}):(t=a.createElement(n),n==="select"&&(a=t,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):t=a.createElementNS(t,n),t[Xi]=e,t[Oo]=i,lx(t,e,!1,!1),e.stateNode=t;e:{switch(a=yf(n,i),n){case"dialog":Ct("cancel",t),Ct("close",t),r=i;break;case"iframe":case"object":case"embed":Ct("load",t),r=i;break;case"video":case"audio":for(r=0;r<ho.length;r++)Ct(ho[r],t);r=i;break;case"source":Ct("error",t),r=i;break;case"img":case"image":case"link":Ct("error",t),Ct("load",t),r=i;break;case"details":Ct("toggle",t),r=i;break;case"input":zm(t,i),r=mf(t,i),Ct("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Bt({},i,{value:void 0}),Ct("invalid",t);break;case"textarea":Bm(t,i),r=_f(t,i),Ct("invalid",t);break;default:r=i}Mf(n,r),o=r;for(s in o)if(o.hasOwnProperty(s)){var c=o[s];s==="style"?Hv(t,c):s==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&kv(t,c)):s==="children"?typeof c=="string"?(n!=="textarea"||c!=="")&&Ro(t,c):typeof c=="number"&&Ro(t,""+c):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(bo.hasOwnProperty(s)?c!=null&&s==="onScroll"&&Ct("scroll",t):c!=null&&rp(t,s,c,a))}switch(n){case"input":hl(t),km(t,i,!1);break;case"textarea":hl(t),Hm(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Kr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?da(t,!!i.multiple,s,!1):i.defaultValue!=null&&da(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=Wc)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return En(e),null;case 6:if(t&&e.stateNode!=null)ux(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(ye(166));if(n=gs(ko.current),gs($i.current),Ml(e)){if(i=e.stateNode,n=e.memoizedProps,i[Xi]=e,(s=i.nodeValue!==n)&&(t=oi,t!==null))switch(t.tag){case 3:xl(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&xl(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Xi]=e,e.stateNode=i}return En(e),null;case 13:if(Pt(Ot),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Nt&&ai!==null&&e.mode&1&&!(e.flags&128))R_(),Ea(),e.flags|=98560,s=!1;else if(s=Ml(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(ye(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(ye(317));s[Xi]=e}else Ea(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;En(e),s=!1}else Pi!==null&&(td(Pi),Pi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||Ot.current&1?tn===0&&(tn=3):Bp())),e.updateQueue!==null&&(e.flags|=4),En(e),null);case 4:return Aa(),qf(t,e),t===null&&Uo(e.stateNode.containerInfo),En(e),null;case 10:return wp(e.type._context),En(e),null;case 17:return Yn(e.type)&&Xc(),En(e),null;case 19:if(Pt(Ot),s=e.memoizedState,s===null)return En(e),null;if(i=(e.flags&128)!==0,a=s.rendering,a===null)if(i)Za(s,!1);else{if(tn!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(a=Jc(t),a!==null){for(e.flags|=128,Za(s,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,t=a.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return Rt(Ot,Ot.current&1|2),e.child}t=t.sibling}s.tail!==null&&Vt()>Ra&&(e.flags|=128,i=!0,Za(s,!1),e.lanes=4194304)}else{if(!i)if(t=Jc(a),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Za(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!Nt)return En(e),null}else 2*Vt()-s.renderingStartTime>Ra&&n!==1073741824&&(e.flags|=128,i=!0,Za(s,!1),e.lanes=4194304);s.isBackwards?(a.sibling=e.child,e.child=a):(n=s.last,n!==null?n.sibling=a:e.child=a,s.last=a)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Vt(),e.sibling=null,n=Ot.current,Rt(Ot,i?n&1|2:n&1),e):(En(e),null);case 22:case 23:return kp(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?ti&1073741824&&(En(e),e.subtreeFlags&6&&(e.flags|=8192)):En(e),null;case 24:return null;case 25:return null}throw Error(ye(156,e.tag))}function By(t,e){switch(xp(e),e.tag){case 1:return Yn(e.type)&&Xc(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Aa(),Pt(Xn),Pt(Rn),Rp(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return bp(e),null;case 13:if(Pt(Ot),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(ye(340));Ea()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Pt(Ot),null;case 4:return Aa(),null;case 10:return wp(e.type._context),null;case 22:case 23:return kp(),null;case 24:return null;default:return null}}var wl=!1,bn=!1,Hy=typeof WeakSet=="function"?WeakSet:Set,Ge=null;function ca(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Gt(t,e,i)}else n.current=null}function $f(t,e,n){try{n()}catch(i){Gt(t,e,i)}}var P0=!1;function Gy(t,e){if(Lf=Hc,t=m_(),vp(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var a=0,o=-1,c=-1,l=0,h=0,p=t,m=null;t:for(;;){for(var f;p!==n||r!==0&&p.nodeType!==3||(o=a+r),p!==s||i!==0&&p.nodeType!==3||(c=a+i),p.nodeType===3&&(a+=p.nodeValue.length),(f=p.firstChild)!==null;)m=p,p=f;for(;;){if(p===t)break t;if(m===n&&++l===r&&(o=a),m===s&&++h===i&&(c=a),(f=p.nextSibling)!==null)break;p=m,m=p.parentNode}p=f}n=o===-1||c===-1?null:{start:o,end:c}}else n=null}n=n||{start:0,end:0}}else n=null;for(If={focusedElem:t,selectionRange:n},Hc=!1,Ge=e;Ge!==null;)if(e=Ge,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Ge=t;else for(;Ge!==null;){e=Ge;try{var u=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(u!==null){var x=u.memoizedProps,v=u.memoizedState,d=e.stateNode,g=d.getSnapshotBeforeUpdate(e.elementType===e.type?x:Ri(e.type,x),v);d.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var M=e.stateNode.containerInfo;M.nodeType===1?M.textContent="":M.nodeType===9&&M.documentElement&&M.removeChild(M.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(ye(163))}}catch(y){Gt(e,e.return,y)}if(t=e.sibling,t!==null){t.return=e.return,Ge=t;break}Ge=e.return}return u=P0,P0=!1,u}function wo(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&$f(e,n,s)}r=r.next}while(r!==i)}}function Ru(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function Kf(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function hx(t){var e=t.alternate;e!==null&&(t.alternate=null,hx(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Xi],delete e[Oo],delete e[Uf],delete e[Ey],delete e[Ty])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function fx(t){return t.tag===5||t.tag===3||t.tag===4}function L0(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||fx(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Zf(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Wc));else if(i!==4&&(t=t.child,t!==null))for(Zf(t,e,n),t=t.sibling;t!==null;)Zf(t,e,n),t=t.sibling}function Qf(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(Qf(t,e,n),t=t.sibling;t!==null;)Qf(t,e,n),t=t.sibling}var dn=null,Ci=!1;function wr(t,e,n){for(n=n.child;n!==null;)dx(t,e,n),n=n.sibling}function dx(t,e,n){if(qi&&typeof qi.onCommitFiberUnmount=="function")try{qi.onCommitFiberUnmount(Mu,n)}catch{}switch(n.tag){case 5:bn||ca(n,e);case 6:var i=dn,r=Ci;dn=null,wr(t,e,n),dn=i,Ci=r,dn!==null&&(Ci?(t=dn,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):dn.removeChild(n.stateNode));break;case 18:dn!==null&&(Ci?(t=dn,n=n.stateNode,t.nodeType===8?lh(t.parentNode,n):t.nodeType===1&&lh(t,n),Io(t)):lh(dn,n.stateNode));break;case 4:i=dn,r=Ci,dn=n.stateNode.containerInfo,Ci=!0,wr(t,e,n),dn=i,Ci=r;break;case 0:case 11:case 14:case 15:if(!bn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,a=s.destroy;s=s.tag,a!==void 0&&(s&2||s&4)&&$f(n,e,a),r=r.next}while(r!==i)}wr(t,e,n);break;case 1:if(!bn&&(ca(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(o){Gt(n,e,o)}wr(t,e,n);break;case 21:wr(t,e,n);break;case 22:n.mode&1?(bn=(i=bn)||n.memoizedState!==null,wr(t,e,n),bn=i):wr(t,e,n);break;default:wr(t,e,n)}}function I0(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new Hy),e.forEach(function(i){var r=Qy.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function wi(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 5:dn=o.stateNode,Ci=!1;break e;case 3:dn=o.stateNode.containerInfo,Ci=!0;break e;case 4:dn=o.stateNode.containerInfo,Ci=!0;break e}o=o.return}if(dn===null)throw Error(ye(160));dx(s,a,r),dn=null,Ci=!1;var c=r.alternate;c!==null&&(c.return=null),r.return=null}catch(l){Gt(r,e,l)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)px(e,t),e=e.sibling}function px(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(wi(e,t),zi(t),i&4){try{wo(3,t,t.return),Ru(3,t)}catch(x){Gt(t,t.return,x)}try{wo(5,t,t.return)}catch(x){Gt(t,t.return,x)}}break;case 1:wi(e,t),zi(t),i&512&&n!==null&&ca(n,n.return);break;case 5:if(wi(e,t),zi(t),i&512&&n!==null&&ca(n,n.return),t.flags&32){var r=t.stateNode;try{Ro(r,"")}catch(x){Gt(t,t.return,x)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,a=n!==null?n.memoizedProps:s,o=t.type,c=t.updateQueue;if(t.updateQueue=null,c!==null)try{o==="input"&&s.type==="radio"&&s.name!=null&&Fv(r,s),yf(o,a);var l=yf(o,s);for(a=0;a<c.length;a+=2){var h=c[a],p=c[a+1];h==="style"?Hv(r,p):h==="dangerouslySetInnerHTML"?kv(r,p):h==="children"?Ro(r,p):rp(r,h,p,l)}switch(o){case"input":gf(r,s);break;case"textarea":Ov(r,s);break;case"select":var m=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var f=s.value;f!=null?da(r,!!s.multiple,f,!1):m!==!!s.multiple&&(s.defaultValue!=null?da(r,!!s.multiple,s.defaultValue,!0):da(r,!!s.multiple,s.multiple?[]:"",!1))}r[Oo]=s}catch(x){Gt(t,t.return,x)}}break;case 6:if(wi(e,t),zi(t),i&4){if(t.stateNode===null)throw Error(ye(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(x){Gt(t,t.return,x)}}break;case 3:if(wi(e,t),zi(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Io(e.containerInfo)}catch(x){Gt(t,t.return,x)}break;case 4:wi(e,t),zi(t);break;case 13:wi(e,t),zi(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Op=Vt())),i&4&&I0(t);break;case 22:if(h=n!==null&&n.memoizedState!==null,t.mode&1?(bn=(l=bn)||h,wi(e,t),bn=l):wi(e,t),zi(t),i&8192){if(l=t.memoizedState!==null,(t.stateNode.isHidden=l)&&!h&&t.mode&1)for(Ge=t,h=t.child;h!==null;){for(p=Ge=h;Ge!==null;){switch(m=Ge,f=m.child,m.tag){case 0:case 11:case 14:case 15:wo(4,m,m.return);break;case 1:ca(m,m.return);var u=m.stateNode;if(typeof u.componentWillUnmount=="function"){i=m,n=m.return;try{e=i,u.props=e.memoizedProps,u.state=e.memoizedState,u.componentWillUnmount()}catch(x){Gt(i,n,x)}}break;case 5:ca(m,m.return);break;case 22:if(m.memoizedState!==null){N0(p);continue}}f!==null?(f.return=m,Ge=f):N0(p)}h=h.sibling}e:for(h=null,p=t;;){if(p.tag===5){if(h===null){h=p;try{r=p.stateNode,l?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(o=p.stateNode,c=p.memoizedProps.style,a=c!=null&&c.hasOwnProperty("display")?c.display:null,o.style.display=Bv("display",a))}catch(x){Gt(t,t.return,x)}}}else if(p.tag===6){if(h===null)try{p.stateNode.nodeValue=l?"":p.memoizedProps}catch(x){Gt(t,t.return,x)}}else if((p.tag!==22&&p.tag!==23||p.memoizedState===null||p===t)&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===t)break e;for(;p.sibling===null;){if(p.return===null||p.return===t)break e;h===p&&(h=null),p=p.return}h===p&&(h=null),p.sibling.return=p.return,p=p.sibling}}break;case 19:wi(e,t),zi(t),i&4&&I0(t);break;case 21:break;default:wi(e,t),zi(t)}}function zi(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(fx(n)){var i=n;break e}n=n.return}throw Error(ye(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Ro(r,""),i.flags&=-33);var s=L0(t);Qf(t,s,r);break;case 3:case 4:var a=i.stateNode.containerInfo,o=L0(t);Zf(t,o,a);break;default:throw Error(ye(161))}}catch(c){Gt(t,t.return,c)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function Vy(t,e,n){Ge=t,mx(t)}function mx(t,e,n){for(var i=(t.mode&1)!==0;Ge!==null;){var r=Ge,s=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||wl;if(!a){var o=r.alternate,c=o!==null&&o.memoizedState!==null||bn;o=wl;var l=bn;if(wl=a,(bn=c)&&!l)for(Ge=r;Ge!==null;)a=Ge,c=a.child,a.tag===22&&a.memoizedState!==null?U0(r):c!==null?(c.return=a,Ge=c):U0(r);for(;s!==null;)Ge=s,mx(s),s=s.sibling;Ge=r,wl=o,bn=l}D0(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Ge=s):D0(t)}}function D0(t){for(;Ge!==null;){var e=Ge;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:bn||Ru(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!bn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:Ri(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&v0(e,s,i);break;case 3:var a=e.updateQueue;if(a!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}v0(e,a,n)}break;case 5:var o=e.stateNode;if(n===null&&e.flags&4){n=o;var c=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&n.focus();break;case"img":c.src&&(n.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var l=e.alternate;if(l!==null){var h=l.memoizedState;if(h!==null){var p=h.dehydrated;p!==null&&Io(p)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(ye(163))}bn||e.flags&512&&Kf(e)}catch(m){Gt(e,e.return,m)}}if(e===t){Ge=null;break}if(n=e.sibling,n!==null){n.return=e.return,Ge=n;break}Ge=e.return}}function N0(t){for(;Ge!==null;){var e=Ge;if(e===t){Ge=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Ge=n;break}Ge=e.return}}function U0(t){for(;Ge!==null;){var e=Ge;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Ru(4,e)}catch(c){Gt(e,n,c)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(c){Gt(e,r,c)}}var s=e.return;try{Kf(e)}catch(c){Gt(e,s,c)}break;case 5:var a=e.return;try{Kf(e)}catch(c){Gt(e,a,c)}}}catch(c){Gt(e,e.return,c)}if(e===t){Ge=null;break}var o=e.sibling;if(o!==null){o.return=e.return,Ge=o;break}Ge=e.return}}var Wy=Math.ceil,tu=Mr.ReactCurrentDispatcher,Up=Mr.ReactCurrentOwner,vi=Mr.ReactCurrentBatchConfig,_t=0,un=null,Zt=null,vn=0,ti=0,ua=jr(0),tn=0,Vo=null,Ts=0,Cu=0,Fp=0,Eo=null,Gn=null,Op=0,Ra=1/0,ir=null,nu=!1,Jf=null,Yr=null,El=!1,Or=null,iu=0,To=0,jf=null,xc=-1,Mc=0;function Un(){return _t&6?Vt():xc!==-1?xc:xc=Vt()}function qr(t){return t.mode&1?_t&2&&vn!==0?vn&-vn:by.transition!==null?(Mc===0&&(Mc=jv()),Mc):(t=St,t!==0||(t=window.event,t=t===void 0?16:a_(t.type)),t):1}function Ui(t,e,n,i){if(50<To)throw To=0,jf=null,Error(ye(185));el(t,n,i),(!(_t&2)||t!==un)&&(t===un&&(!(_t&2)&&(Cu|=n),tn===4&&Dr(t,vn)),qn(t,i),n===1&&_t===0&&!(e.mode&1)&&(Ra=Vt()+500,Tu&&es()))}function qn(t,e){var n=t.callbackNode;b1(t,e);var i=Bc(t,t===un?vn:0);if(i===0)n!==null&&Wm(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&Wm(n),e===1)t.tag===0?Ay(F0.bind(null,t)):T_(F0.bind(null,t)),Sy(function(){!(_t&6)&&es()}),n=null;else{switch(e_(i)){case 1:n=cp;break;case 4:n=Qv;break;case 16:n=kc;break;case 536870912:n=Jv;break;default:n=kc}n=wx(n,gx.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function gx(t,e){if(xc=-1,Mc=0,_t&6)throw Error(ye(327));var n=t.callbackNode;if(_a()&&t.callbackNode!==n)return null;var i=Bc(t,t===un?vn:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=ru(t,i);else{e=i;var r=_t;_t|=2;var s=_x();(un!==t||vn!==e)&&(ir=null,Ra=Vt()+500,xs(t,e));do try{qy();break}catch(o){vx(t,o)}while(!0);Sp(),tu.current=s,_t=r,Zt!==null?e=0:(un=null,vn=0,e=tn)}if(e!==0){if(e===2&&(r=Af(t),r!==0&&(i=r,e=ed(t,r))),e===1)throw n=Vo,xs(t,0),Dr(t,i),qn(t,Vt()),n;if(e===6)Dr(t,i);else{if(r=t.current.alternate,!(i&30)&&!Xy(r)&&(e=ru(t,i),e===2&&(s=Af(t),s!==0&&(i=s,e=ed(t,s))),e===1))throw n=Vo,xs(t,0),Dr(t,i),qn(t,Vt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(ye(345));case 2:ds(t,Gn,ir);break;case 3:if(Dr(t,i),(i&130023424)===i&&(e=Op+500-Vt(),10<e)){if(Bc(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){Un(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=Nf(ds.bind(null,t,Gn,ir),e);break}ds(t,Gn,ir);break;case 4:if(Dr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var a=31-Ni(i);s=1<<a,a=e[a],a>r&&(r=a),i&=~s}if(i=r,i=Vt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*Wy(i/1960))-i,10<i){t.timeoutHandle=Nf(ds.bind(null,t,Gn,ir),i);break}ds(t,Gn,ir);break;case 5:ds(t,Gn,ir);break;default:throw Error(ye(329))}}}return qn(t,Vt()),t.callbackNode===n?gx.bind(null,t):null}function ed(t,e){var n=Eo;return t.current.memoizedState.isDehydrated&&(xs(t,e).flags|=256),t=ru(t,e),t!==2&&(e=Gn,Gn=n,e!==null&&td(e)),t}function td(t){Gn===null?Gn=t:Gn.push.apply(Gn,t)}function Xy(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!Fi(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Dr(t,e){for(e&=~Fp,e&=~Cu,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-Ni(e),i=1<<n;t[n]=-1,e&=~i}}function F0(t){if(_t&6)throw Error(ye(327));_a();var e=Bc(t,0);if(!(e&1))return qn(t,Vt()),null;var n=ru(t,e);if(t.tag!==0&&n===2){var i=Af(t);i!==0&&(e=i,n=ed(t,i))}if(n===1)throw n=Vo,xs(t,0),Dr(t,e),qn(t,Vt()),n;if(n===6)throw Error(ye(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,ds(t,Gn,ir),qn(t,Vt()),null}function zp(t,e){var n=_t;_t|=1;try{return t(e)}finally{_t=n,_t===0&&(Ra=Vt()+500,Tu&&es())}}function As(t){Or!==null&&Or.tag===0&&!(_t&6)&&_a();var e=_t;_t|=1;var n=vi.transition,i=St;try{if(vi.transition=null,St=1,t)return t()}finally{St=i,vi.transition=n,_t=e,!(_t&6)&&es()}}function kp(){ti=ua.current,Pt(ua)}function xs(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,yy(n)),Zt!==null)for(n=Zt.return;n!==null;){var i=n;switch(xp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Xc();break;case 3:Aa(),Pt(Xn),Pt(Rn),Rp();break;case 5:bp(i);break;case 4:Aa();break;case 13:Pt(Ot);break;case 19:Pt(Ot);break;case 10:wp(i.type._context);break;case 22:case 23:kp()}n=n.return}if(un=t,Zt=t=$r(t.current,null),vn=ti=e,tn=0,Vo=null,Fp=Cu=Ts=0,Gn=Eo=null,ms!==null){for(e=0;e<ms.length;e++)if(n=ms[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var a=s.next;s.next=r,i.next=a}n.pending=i}ms=null}return t}function vx(t,e){do{var n=Zt;try{if(Sp(),gc.current=eu,jc){for(var i=kt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}jc=!1}if(Es=0,on=Qt=kt=null,So=!1,Bo=0,Up.current=null,n===null||n.return===null){tn=1,Vo=e,Zt=null;break}e:{var s=t,a=n.return,o=n,c=e;if(e=vn,o.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var l=c,h=o,p=h.tag;if(!(h.mode&1)&&(p===0||p===11||p===15)){var m=h.alternate;m?(h.updateQueue=m.updateQueue,h.memoizedState=m.memoizedState,h.lanes=m.lanes):(h.updateQueue=null,h.memoizedState=null)}var f=w0(a);if(f!==null){f.flags&=-257,E0(f,a,o,s,e),f.mode&1&&S0(s,l,e),e=f,c=l;var u=e.updateQueue;if(u===null){var x=new Set;x.add(c),e.updateQueue=x}else u.add(c);break e}else{if(!(e&1)){S0(s,l,e),Bp();break e}c=Error(ye(426))}}else if(Nt&&o.mode&1){var v=w0(a);if(v!==null){!(v.flags&65536)&&(v.flags|=256),E0(v,a,o,s,e),Mp(ba(c,o));break e}}s=c=ba(c,o),tn!==4&&(tn=2),Eo===null?Eo=[s]:Eo.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var d=ex(s,c,e);g0(s,d);break e;case 1:o=c;var g=s.type,M=s.stateNode;if(!(s.flags&128)&&(typeof g.getDerivedStateFromError=="function"||M!==null&&typeof M.componentDidCatch=="function"&&(Yr===null||!Yr.has(M)))){s.flags|=65536,e&=-e,s.lanes|=e;var y=tx(s,o,e);g0(s,y);break e}}s=s.return}while(s!==null)}Mx(n)}catch(E){e=E,Zt===n&&n!==null&&(Zt=n=n.return);continue}break}while(!0)}function _x(){var t=tu.current;return tu.current=eu,t===null?eu:t}function Bp(){(tn===0||tn===3||tn===2)&&(tn=4),un===null||!(Ts&268435455)&&!(Cu&268435455)||Dr(un,vn)}function ru(t,e){var n=_t;_t|=2;var i=_x();(un!==t||vn!==e)&&(ir=null,xs(t,e));do try{Yy();break}catch(r){vx(t,r)}while(!0);if(Sp(),_t=n,tu.current=i,Zt!==null)throw Error(ye(261));return un=null,vn=0,tn}function Yy(){for(;Zt!==null;)xx(Zt)}function qy(){for(;Zt!==null&&!_1();)xx(Zt)}function xx(t){var e=Sx(t.alternate,t,ti);t.memoizedProps=t.pendingProps,e===null?Mx(t):Zt=e,Up.current=null}function Mx(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=By(n,e),n!==null){n.flags&=32767,Zt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{tn=6,Zt=null;return}}else if(n=ky(n,e,ti),n!==null){Zt=n;return}if(e=e.sibling,e!==null){Zt=e;return}Zt=e=t}while(e!==null);tn===0&&(tn=5)}function ds(t,e,n){var i=St,r=vi.transition;try{vi.transition=null,St=1,$y(t,e,n,i)}finally{vi.transition=r,St=i}return null}function $y(t,e,n,i){do _a();while(Or!==null);if(_t&6)throw Error(ye(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(ye(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(R1(t,s),t===un&&(Zt=un=null,vn=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||El||(El=!0,wx(kc,function(){return _a(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=vi.transition,vi.transition=null;var a=St;St=1;var o=_t;_t|=4,Up.current=null,Gy(t,n),px(n,t),py(If),Hc=!!Lf,If=Lf=null,t.current=n,Vy(n),x1(),_t=o,St=a,vi.transition=s}else t.current=n;if(El&&(El=!1,Or=t,iu=r),s=t.pendingLanes,s===0&&(Yr=null),S1(n.stateNode),qn(t,Vt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(nu)throw nu=!1,t=Jf,Jf=null,t;return iu&1&&t.tag!==0&&_a(),s=t.pendingLanes,s&1?t===jf?To++:(To=0,jf=t):To=0,es(),null}function _a(){if(Or!==null){var t=e_(iu),e=vi.transition,n=St;try{if(vi.transition=null,St=16>t?16:t,Or===null)var i=!1;else{if(t=Or,Or=null,iu=0,_t&6)throw Error(ye(331));var r=_t;for(_t|=4,Ge=t.current;Ge!==null;){var s=Ge,a=s.child;if(Ge.flags&16){var o=s.deletions;if(o!==null){for(var c=0;c<o.length;c++){var l=o[c];for(Ge=l;Ge!==null;){var h=Ge;switch(h.tag){case 0:case 11:case 15:wo(8,h,s)}var p=h.child;if(p!==null)p.return=h,Ge=p;else for(;Ge!==null;){h=Ge;var m=h.sibling,f=h.return;if(hx(h),h===l){Ge=null;break}if(m!==null){m.return=f,Ge=m;break}Ge=f}}}var u=s.alternate;if(u!==null){var x=u.child;if(x!==null){u.child=null;do{var v=x.sibling;x.sibling=null,x=v}while(x!==null)}}Ge=s}}if(s.subtreeFlags&2064&&a!==null)a.return=s,Ge=a;else e:for(;Ge!==null;){if(s=Ge,s.flags&2048)switch(s.tag){case 0:case 11:case 15:wo(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,Ge=d;break e}Ge=s.return}}var g=t.current;for(Ge=g;Ge!==null;){a=Ge;var M=a.child;if(a.subtreeFlags&2064&&M!==null)M.return=a,Ge=M;else e:for(a=g;Ge!==null;){if(o=Ge,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:Ru(9,o)}}catch(E){Gt(o,o.return,E)}if(o===a){Ge=null;break e}var y=o.sibling;if(y!==null){y.return=o.return,Ge=y;break e}Ge=o.return}}if(_t=r,es(),qi&&typeof qi.onPostCommitFiberRoot=="function")try{qi.onPostCommitFiberRoot(Mu,t)}catch{}i=!0}return i}finally{St=n,vi.transition=e}}return!1}function O0(t,e,n){e=ba(n,e),e=ex(t,e,1),t=Xr(t,e,1),e=Un(),t!==null&&(el(t,1,e),qn(t,e))}function Gt(t,e,n){if(t.tag===3)O0(t,t,n);else for(;e!==null;){if(e.tag===3){O0(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Yr===null||!Yr.has(i))){t=ba(n,t),t=tx(e,t,1),e=Xr(e,t,1),t=Un(),e!==null&&(el(e,1,t),qn(e,t));break}}e=e.return}}function Ky(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=Un(),t.pingedLanes|=t.suspendedLanes&n,un===t&&(vn&n)===n&&(tn===4||tn===3&&(vn&130023424)===vn&&500>Vt()-Op?xs(t,0):Fp|=n),qn(t,e)}function yx(t,e){e===0&&(t.mode&1?(e=pl,pl<<=1,!(pl&130023424)&&(pl=4194304)):e=1);var n=Un();t=_r(t,e),t!==null&&(el(t,e,n),qn(t,n))}function Zy(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),yx(t,n)}function Qy(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(ye(314))}i!==null&&i.delete(e),yx(t,n)}var Sx;Sx=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Xn.current)Vn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return Vn=!1,zy(t,e,n);Vn=!!(t.flags&131072)}else Vn=!1,Nt&&e.flags&1048576&&A_(e,$c,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;_c(t,e),t=e.pendingProps;var r=wa(e,Rn.current);va(e,n),r=Pp(null,e,i,t,r,n);var s=Lp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Yn(i)?(s=!0,Yc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Tp(e),r.updater=bu,e.stateNode=r,r._reactInternals=e,Hf(e,i,t,n),e=Wf(null,e,i,!0,s,n)):(e.tag=0,Nt&&s&&_p(e),Nn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(_c(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=jy(i),t=Ri(i,t),r){case 0:e=Vf(null,e,i,t,n);break e;case 1:e=b0(null,e,i,t,n);break e;case 11:e=T0(null,e,i,t,n);break e;case 14:e=A0(null,e,i,Ri(i.type,t),n);break e}throw Error(ye(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ri(i,r),Vf(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ri(i,r),b0(t,e,i,r,n);case 3:e:{if(sx(e),t===null)throw Error(ye(387));i=e.pendingProps,s=e.memoizedState,r=s.element,I_(t,e),Qc(e,i,null,n);var a=e.memoizedState;if(i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=ba(Error(ye(423)),e),e=R0(t,e,i,n,r);break e}else if(i!==r){r=ba(Error(ye(424)),e),e=R0(t,e,i,n,r);break e}else for(ai=Wr(e.stateNode.containerInfo.firstChild),oi=e,Nt=!0,Pi=null,n=P_(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Ea(),i===r){e=xr(t,e,n);break e}Nn(t,e,i,n)}e=e.child}return e;case 5:return D_(e),t===null&&zf(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,a=r.children,Df(i,r)?a=null:s!==null&&Df(i,s)&&(e.flags|=32),rx(t,e),Nn(t,e,a,n),e.child;case 6:return t===null&&zf(e),null;case 13:return ax(t,e,n);case 4:return Ap(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=Ta(e,null,i,n):Nn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ri(i,r),T0(t,e,i,r,n);case 7:return Nn(t,e,e.pendingProps,n),e.child;case 8:return Nn(t,e,e.pendingProps.children,n),e.child;case 12:return Nn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,a=r.value,Rt(Kc,i._currentValue),i._currentValue=a,s!==null)if(Fi(s.value,a)){if(s.children===r.children&&!Xn.current){e=xr(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var o=s.dependencies;if(o!==null){a=s.child;for(var c=o.firstContext;c!==null;){if(c.context===i){if(s.tag===1){c=hr(-1,n&-n),c.tag=2;var l=s.updateQueue;if(l!==null){l=l.shared;var h=l.pending;h===null?c.next=c:(c.next=h.next,h.next=c),l.pending=c}}s.lanes|=n,c=s.alternate,c!==null&&(c.lanes|=n),kf(s.return,n,e),o.lanes|=n;break}c=c.next}}else if(s.tag===10)a=s.type===e.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(ye(341));a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),kf(a,n,e),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}Nn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,va(e,n),r=_i(r),i=i(r),e.flags|=1,Nn(t,e,i,n),e.child;case 14:return i=e.type,r=Ri(i,e.pendingProps),r=Ri(i.type,r),A0(t,e,i,r,n);case 15:return nx(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ri(i,r),_c(t,e),e.tag=1,Yn(i)?(t=!0,Yc(e)):t=!1,va(e,n),j_(e,i,r),Hf(e,i,r,n),Wf(null,e,i,!0,t,n);case 19:return ox(t,e,n);case 22:return ix(t,e,n)}throw Error(ye(156,e.tag))};function wx(t,e){return Zv(t,e)}function Jy(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function gi(t,e,n,i){return new Jy(t,e,n,i)}function Hp(t){return t=t.prototype,!(!t||!t.isReactComponent)}function jy(t){if(typeof t=="function")return Hp(t)?1:0;if(t!=null){if(t=t.$$typeof,t===ap)return 11;if(t===op)return 14}return 2}function $r(t,e){var n=t.alternate;return n===null?(n=gi(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function yc(t,e,n,i,r,s){var a=2;if(i=t,typeof t=="function")Hp(t)&&(a=1);else if(typeof t=="string")a=5;else e:switch(t){case ea:return Ms(n.children,r,s,e);case sp:a=8,r|=8;break;case hf:return t=gi(12,n,e,r|2),t.elementType=hf,t.lanes=s,t;case ff:return t=gi(13,n,e,r),t.elementType=ff,t.lanes=s,t;case df:return t=gi(19,n,e,r),t.elementType=df,t.lanes=s,t;case Dv:return Pu(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Lv:a=10;break e;case Iv:a=9;break e;case ap:a=11;break e;case op:a=14;break e;case Cr:a=16,i=null;break e}throw Error(ye(130,t==null?t:typeof t,""))}return e=gi(a,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function Ms(t,e,n,i){return t=gi(7,t,i,e),t.lanes=n,t}function Pu(t,e,n,i){return t=gi(22,t,i,e),t.elementType=Dv,t.lanes=n,t.stateNode={isHidden:!1},t}function gh(t,e,n){return t=gi(6,t,null,e),t.lanes=n,t}function vh(t,e,n){return e=gi(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function eS(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Qu(0),this.expirationTimes=Qu(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Qu(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Gp(t,e,n,i,r,s,a,o,c){return t=new eS(t,e,n,o,c),e===1?(e=1,s===!0&&(e|=8)):e=0,s=gi(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Tp(s),t}function tS(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:js,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function Ex(t){if(!t)return Zr;t=t._reactInternals;e:{if(Ls(t)!==t||t.tag!==1)throw Error(ye(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Yn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(ye(171))}if(t.tag===1){var n=t.type;if(Yn(n))return E_(t,n,e)}return e}function Tx(t,e,n,i,r,s,a,o,c){return t=Gp(n,i,!0,t,r,s,a,o,c),t.context=Ex(null),n=t.current,i=Un(),r=qr(n),s=hr(i,r),s.callback=e??null,Xr(n,s,r),t.current.lanes=r,el(t,r,i),qn(t,i),t}function Lu(t,e,n,i){var r=e.current,s=Un(),a=qr(r);return n=Ex(n),e.context===null?e.context=n:e.pendingContext=n,e=hr(s,a),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=Xr(r,e,a),t!==null&&(Ui(t,r,a,s),mc(t,r,a)),a}function su(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function z0(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Vp(t,e){z0(t,e),(t=t.alternate)&&z0(t,e)}function nS(){return null}var Ax=typeof reportError=="function"?reportError:function(t){console.error(t)};function Wp(t){this._internalRoot=t}Iu.prototype.render=Wp.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(ye(409));Lu(t,e,null,null)};Iu.prototype.unmount=Wp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;As(function(){Lu(null,t,null,null)}),e[vr]=null}};function Iu(t){this._internalRoot=t}Iu.prototype.unstable_scheduleHydration=function(t){if(t){var e=i_();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Ir.length&&e!==0&&e<Ir[n].priority;n++);Ir.splice(n,0,t),n===0&&s_(t)}};function Xp(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Du(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function k0(){}function iS(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var l=su(a);s.call(l)}}var a=Tx(e,i,t,0,null,!1,!1,"",k0);return t._reactRootContainer=a,t[vr]=a.current,Uo(t.nodeType===8?t.parentNode:t),As(),a}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var o=i;i=function(){var l=su(c);o.call(l)}}var c=Gp(t,0,!1,null,null,!1,!1,"",k0);return t._reactRootContainer=c,t[vr]=c.current,Uo(t.nodeType===8?t.parentNode:t),As(function(){Lu(e,c,n,i)}),c}function Nu(t,e,n,i,r){var s=n._reactRootContainer;if(s){var a=s;if(typeof r=="function"){var o=r;r=function(){var c=su(a);o.call(c)}}Lu(e,a,t,r)}else a=iS(n,e,t,r,i);return su(a)}t_=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=uo(e.pendingLanes);n!==0&&(up(e,n|1),qn(e,Vt()),!(_t&6)&&(Ra=Vt()+500,es()))}break;case 13:As(function(){var i=_r(t,1);if(i!==null){var r=Un();Ui(i,t,1,r)}}),Vp(t,1)}};hp=function(t){if(t.tag===13){var e=_r(t,134217728);if(e!==null){var n=Un();Ui(e,t,134217728,n)}Vp(t,134217728)}};n_=function(t){if(t.tag===13){var e=qr(t),n=_r(t,e);if(n!==null){var i=Un();Ui(n,t,e,i)}Vp(t,e)}};i_=function(){return St};r_=function(t,e){var n=St;try{return St=t,e()}finally{St=n}};wf=function(t,e,n){switch(e){case"input":if(gf(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=Eu(i);if(!r)throw Error(ye(90));Uv(i),gf(i,r)}}}break;case"textarea":Ov(t,n);break;case"select":e=n.value,e!=null&&da(t,!!n.multiple,e,!1)}};Wv=zp;Xv=As;var rS={usingClientEntryPoint:!1,Events:[nl,ra,Eu,Gv,Vv,zp]},Qa={findFiberByHostInstance:ps,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},sS={bundleType:Qa.bundleType,version:Qa.version,rendererPackageName:Qa.rendererPackageName,rendererConfig:Qa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Mr.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=$v(t),t===null?null:t.stateNode},findFiberByHostInstance:Qa.findFiberByHostInstance||nS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Tl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Tl.isDisabled&&Tl.supportsFiber)try{Mu=Tl.inject(sS),qi=Tl}catch{}}ui.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=rS;ui.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Xp(e))throw Error(ye(200));return tS(t,e,null,n)};ui.createRoot=function(t,e){if(!Xp(t))throw Error(ye(299));var n=!1,i="",r=Ax;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Gp(t,1,!1,null,null,n,!1,i,r),t[vr]=e.current,Uo(t.nodeType===8?t.parentNode:t),new Wp(e)};ui.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(ye(188)):(t=Object.keys(t).join(","),Error(ye(268,t)));return t=$v(e),t=t===null?null:t.stateNode,t};ui.flushSync=function(t){return As(t)};ui.hydrate=function(t,e,n){if(!Du(e))throw Error(ye(200));return Nu(null,t,e,!0,n)};ui.hydrateRoot=function(t,e,n){if(!Xp(t))throw Error(ye(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",a=Ax;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),e=Tx(e,null,t,1,n??null,r,!1,s,a),t[vr]=e.current,Uo(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new Iu(e)};ui.render=function(t,e,n){if(!Du(e))throw Error(ye(200));return Nu(null,t,e,!1,n)};ui.unmountComponentAtNode=function(t){if(!Du(t))throw Error(ye(40));return t._reactRootContainer?(As(function(){Nu(null,null,t,!1,function(){t._reactRootContainer=null,t[vr]=null})}),!0):!1};ui.unstable_batchedUpdates=zp;ui.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!Du(n))throw Error(ye(200));if(t==null||t._reactInternals===void 0)throw Error(ye(38));return Nu(t,e,n,!1,i)};ui.version="18.3.1-next-f1338f8080-20240426";function bx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(bx)}catch(t){console.error(t)}}bx(),bv.exports=ui;var aS=bv.exports,Rx,B0=aS;Rx=B0.createRoot,B0.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Yp="187",oS=0,H0=1,lS=2,Sc=1,Cx=2,fo=3,bs=0,Fn=1,Wt=2,ys=0,Ao=1,Cn=2,G0=3,V0=4,cS=5,Qs=100,uS=101,hS=102,fS=103,dS=104,pS=200,mS=201,gS=202,vS=203,Px=204,Lx=205,_S=206,xS=207,MS=208,yS=209,SS=210,wS=211,ES=212,TS=213,AS=214,nd=0,id=1,rd=2,Wo=3,sd=4,ad=5,od=6,ld=7,Uu=0,bS=1,RS=2,fr=0,qp=1,$p=2,Kp=3,Fu=4,Zp=5,Qp=6,Jp=7,Ix=300,Ca=301,Xo=302,_h=303,xh=304,Yo=1e3,ur=1001,cd=1002,mn=1003,CS=1004,Al=1005,Wn=1006,Mh=1007,zr=1008,si=1009,Dx=1010,Nx=1011,qo=1012,jp=1013,Ki=1014,Ii=1015,On=1016,em=1017,tm=1018,Pa=1020,Ux=35902,Fx=35899,Ox=1021,zx=1022,Yi=1023,Qr=1026,kr=1027,nm=1028,im=1029,Rs=1030,rm=1031,sm=1033,wc=33776,Ec=33777,Tc=33778,Ac=33779,ud=35840,hd=35841,fd=35842,dd=35843,pd=36196,md=37492,gd=37496,vd=37488,_d=37489,au=37490,xd=37491,Md=37808,yd=37809,Sd=37810,wd=37811,Ed=37812,Td=37813,Ad=37814,bd=37815,Rd=37816,Cd=37817,Pd=37818,Ld=37819,Id=37820,Dd=37821,Nd=36492,Ud=36494,Fd=36495,Od=36283,zd=36284,ou=36285,kd=36286,PS=3200,La=0,LS=1,Nr="",ni="srgb",lu="srgb-linear",cu="linear",yt="srgb",yh=7680,IS=519,DS=512,NS=513,US=514,kx=515,FS=516,OS=517,Bx=518,Hx=519,zS=35044,bc=35048,W0="300 es",Di=2e3,$o=2001;function kS(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function uu(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function BS(){const t=uu("canvas");return t.style.display="block",t}const X0={};function Y0(...t){const e="THREE."+t.shift();console.log(e,...t)}function Gx(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function je(...t){t=Gx(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function Mt(...t){t=Gx(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Rc(...t){const e=t.join(" ");e in X0||(X0[e]=!0,je(...t))}function HS(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const GS={[nd]:nd,[rd]:od,[sd]:sd,[Wo]:ad,[id]:id,[od]:rd,[ld]:ld,[ad]:Wo};class Is{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sh=Math.PI/180,Bd=180/Math.PI;function rl(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Tn[t&255]+Tn[t>>8&255]+Tn[t>>16&255]+Tn[t>>24&255]+"-"+Tn[e&255]+Tn[e>>8&255]+"-"+Tn[e>>16&15|64]+Tn[e>>24&255]+"-"+Tn[n&63|128]+Tn[n>>8&255]+"-"+Tn[n>>16&255]+Tn[n>>24&255]+Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]).toLowerCase()}function ot(t,e,n){return Math.max(e,Math.min(n,t))}function VS(t,e){return(t%e+e)%e}function wh(t,e,n){return(1-n)*t+n*e}function WS(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function am(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function XS(t,e){if(e.constructor===Float32Array)return t;const n=am(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function YS(t,e){if(e.constructor===Float32Array)return t;const n=am(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const ym=class ym{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=ot(this.x,e.x,n.x),this.y=ot(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=ot(this.x,e,n),this.y=ot(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ym.prototype.isVector2=!0;let Ce=ym;class Kn{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let c=i[r+0],l=i[r+1],h=i[r+2],p=i[r+3],m=s[a+0],f=s[a+1],u=s[a+2],x=s[a+3];if(p!==x||c!==m||l!==f||h!==u){let v=c*m+l*f+h*u+p*x;v<0&&(m=-m,f=-f,u=-u,x=-x,v=-v);let d=1-o;if(v<.9995){const g=Math.acos(v),M=Math.sin(g);d=Math.sin(d*g)/M,o=Math.sin(o*g)/M,c=c*d+m*o,l=l*d+f*o,h=h*d+u*o,p=p*d+x*o}else{c=c*d+m*o,l=l*d+f*o,h=h*d+u*o,p=p*d+x*o;const g=1/Math.sqrt(c*c+l*l+h*h+p*p);c*=g,l*=g,h*=g,p*=g}}e[n]=c,e[n+1]=l,e[n+2]=h,e[n+3]=p}static multiplyQuaternionsFlat(e,n,i,r,s,a){const o=i[r],c=i[r+1],l=i[r+2],h=i[r+3],p=s[a],m=s[a+1],f=s[a+2],u=s[a+3];return e[n]=o*u+h*p+c*f-l*m,e[n+1]=c*u+h*m+l*p-o*f,e[n+2]=l*u+h*f+o*m-c*p,e[n+3]=h*u-o*p-c*m-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(r/2),p=o(s/2),m=c(i/2),f=c(r/2),u=c(s/2);switch(a){case"XYZ":this._x=m*h*p+l*f*u,this._y=l*f*p-m*h*u,this._z=l*h*u+m*f*p,this._w=l*h*p-m*f*u;break;case"YXZ":this._x=m*h*p+l*f*u,this._y=l*f*p-m*h*u,this._z=l*h*u-m*f*p,this._w=l*h*p+m*f*u;break;case"ZXY":this._x=m*h*p-l*f*u,this._y=l*f*p+m*h*u,this._z=l*h*u+m*f*p,this._w=l*h*p-m*f*u;break;case"ZYX":this._x=m*h*p-l*f*u,this._y=l*f*p+m*h*u,this._z=l*h*u-m*f*p,this._w=l*h*p+m*f*u;break;case"YZX":this._x=m*h*p+l*f*u,this._y=l*f*p+m*h*u,this._z=l*h*u-m*f*p,this._w=l*h*p-m*f*u;break;case"XZY":this._x=m*h*p-l*f*u,this._y=l*f*p-m*h*u,this._z=l*h*u+m*f*p,this._w=l*h*p+m*f*u;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],c=n[9],l=n[2],h=n[6],p=n[10],m=i+o+p;if(m>0){const f=.5/Math.sqrt(m+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(a-r)*f}else if(i>o&&i>p){const f=2*Math.sqrt(1+i-o-p);this._w=(h-c)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+l)/f}else if(o>p){const f=2*Math.sqrt(1+o-i-p);this._w=(s-l)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+p-i-o);this._w=(a-r)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,c=n._y,l=n._z,h=n._w;return this._x=i*h+a*o+r*l-s*c,this._y=r*h+a*c+s*o-i*l,this._z=s*h+a*l+i*c-r*o,this._w=a*h-i*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let c=1-n;if(o<.9995){const l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,n=Math.sin(n*l)/h,this._x=this._x*c+i*n,this._y=this._y*c+r*n,this._z=this._z*c+s*n,this._w=this._w*c+a*n,this._onChangeCallback()}else this._x=this._x*c+i*n,this._y=this._y*c+r*n,this._z=this._z*c+s*n,this._w=this._w*c+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Sm=class Sm{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(q0.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(q0.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*i),h=2*(o*n-s*r),p=2*(s*i-a*n);return this.x=n+c*l+a*p-o*h,this.y=i+c*h+o*l-s*p,this.z=r+c*p+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=ot(this.x,e.x,n.x),this.y=ot(this.y,e.y,n.y),this.z=ot(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=ot(this.x,e,n),this.y=ot(this.y,e,n),this.z=ot(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,c=n.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Eh.copy(this).projectOnVector(e),this.sub(Eh)}reflect(e){return this.sub(Eh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Sm.prototype.isVector3=!0;let G=Sm;const Eh=new G,q0=new Kn,wm=class wm{constructor(e,n,i,r,s,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,c,l)}set(e,n,i,r,s,a,o,c,l){const h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=n,h[4]=s,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],p=i[7],m=i[2],f=i[5],u=i[8],x=r[0],v=r[3],d=r[6],g=r[1],M=r[4],y=r[7],E=r[2],w=r[5],_=r[8];return s[0]=a*x+o*g+c*E,s[3]=a*v+o*M+c*w,s[6]=a*d+o*y+c*_,s[1]=l*x+h*g+p*E,s[4]=l*v+h*M+p*w,s[7]=l*d+h*y+p*_,s[2]=m*x+f*g+u*E,s[5]=m*v+f*M+u*w,s[8]=m*d+f*y+u*_,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return n*a*h-n*o*l-i*s*h+i*o*c+r*s*l-r*a*c}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],p=h*a-o*l,m=o*c-h*s,f=l*s-a*c,u=n*p+i*m+r*f;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/u;return e[0]=p*x,e[1]=(r*l-h*i)*x,e[2]=(o*i-r*a)*x,e[3]=m*x,e[4]=(h*n-r*c)*x,e[5]=(r*s-o*n)*x,e[6]=f*x,e[7]=(i*c-l*n)*x,e[8]=(a*n-i*s)*x,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+n,0,0,1),this}scale(e,n){return Rc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Th.makeScale(e,n)),this}rotate(e){return Rc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Th.makeRotation(-e)),this}translate(e,n){return Rc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Th.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};wm.prototype.isMatrix3=!0;let et=wm;const Th=new et,$0=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),K0=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qS(){const t={enabled:!0,workingColorSpace:lu,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===yt&&(r.r=dr(r.r),r.g=dr(r.g),r.b=dr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===yt&&(r.r=xa(r.r),r.g=xa(r.g),r.b=xa(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Nr?cu:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[lu]:{primaries:e,whitePoint:i,transfer:cu,toXYZ:$0,fromXYZ:K0,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ni},outputColorSpaceConfig:{drawingBufferColorSpace:ni}},[ni]:{primaries:e,whitePoint:i,transfer:yt,toXYZ:$0,fromXYZ:K0,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ni}}}),t}const ht=qS();function dr(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function xa(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Us;class $S{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Us===void 0&&(Us=uu("canvas")),Us.width=e.width,Us.height=e.height;const r=Us.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Us}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=uu("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=dr(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(dr(n[i]/255)*255):n[i]=dr(n[i]);return{data:n,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let KS=0;class om{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:KS++}),this.uuid=rl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Ah(r[a].image)):s.push(Ah(r[a]))}else s=Ah(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function Ah(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?$S.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}let ZS=0;const bh=new G;class _n extends Is{constructor(e=_n.DEFAULT_IMAGE,n=_n.DEFAULT_MAPPING,i=ur,r=ur,s=Wn,a=zr,o=Yi,c=si,l=_n.DEFAULT_ANISOTROPY,h=Nr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ZS++}),this.uuid=rl(),this.name="",this.source=new om(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bh).x}get height(){return this.source.getSize(bh).y}get depth(){return this.source.getSize(bh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){je(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){je(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ix)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yo:e.x=e.x-Math.floor(e.x);break;case ur:e.x=e.x<0?0:1;break;case cd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yo:e.y=e.y-Math.floor(e.y);break;case ur:e.y=e.y<0?0:1;break;case cd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Ix;_n.DEFAULT_ANISOTROPY=1;const Em=class Em{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const c=e.elements,l=c[0],h=c[4],p=c[8],m=c[1],f=c[5],u=c[9],x=c[2],v=c[6],d=c[10];if(Math.abs(h-m)<.01&&Math.abs(p-x)<.01&&Math.abs(u-v)<.01){if(Math.abs(h+m)<.1&&Math.abs(p+x)<.1&&Math.abs(u+v)<.1&&Math.abs(l+f+d-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const M=(l+1)/2,y=(f+1)/2,E=(d+1)/2,w=(h+m)/4,_=(p+x)/4,S=(u+v)/4;return M>y&&M>E?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=w/i,s=_/i):y>E?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=w/r,s=S/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=_/s,r=S/s),this.set(i,r,s,n),this}let g=Math.sqrt((v-u)*(v-u)+(p-x)*(p-x)+(m-h)*(m-h));return Math.abs(g)<.001&&(g=1),this.x=(v-u)/g,this.y=(p-x)/g,this.z=(m-h)/g,this.w=Math.acos((l+f+d-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=ot(this.x,e.x,n.x),this.y=ot(this.y,e.y,n.y),this.z=ot(this.z,e.z,n.z),this.w=ot(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=ot(this.x,e,n),this.y=ot(this.y,e,n),this.z=ot(this.z,e,n),this.w=ot(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Em.prototype.isVector4=!0;let zt=Em;class QS extends Is{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new zt(0,0,e,n),this.scissorTest=!1,this.viewport=new zt(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new _n({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:Wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new om(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zn extends QS{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class Vx extends _n{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=mn,this.minFilter=mn,this.wrapR=ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class JS extends _n{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=mn,this.minFilter=mn,this.wrapR=ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const _u=class _u{constructor(e,n,i,r,s,a,o,c,l,h,p,m,f,u,x,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,c,l,h,p,m,f,u,x,v)}set(e,n,i,r,s,a,o,c,l,h,p,m,f,u,x,v){const d=this.elements;return d[0]=e,d[4]=n,d[8]=i,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=h,d[10]=p,d[14]=m,d[3]=f,d[7]=u,d[11]=x,d[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _u().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/Fs.setFromMatrixColumn(e,0).length(),s=1/Fs.setFromMatrixColumn(e,1).length(),a=1/Fs.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){const m=a*h,f=a*p,u=o*h,x=o*p;n[0]=c*h,n[4]=-c*p,n[8]=l,n[1]=f+u*l,n[5]=m-x*l,n[9]=-o*c,n[2]=x-m*l,n[6]=u+f*l,n[10]=a*c}else if(e.order==="YXZ"){const m=c*h,f=c*p,u=l*h,x=l*p;n[0]=m+x*o,n[4]=u*o-f,n[8]=a*l,n[1]=a*p,n[5]=a*h,n[9]=-o,n[2]=f*o-u,n[6]=x+m*o,n[10]=a*c}else if(e.order==="ZXY"){const m=c*h,f=c*p,u=l*h,x=l*p;n[0]=m-x*o,n[4]=-a*p,n[8]=u+f*o,n[1]=f+u*o,n[5]=a*h,n[9]=x-m*o,n[2]=-a*l,n[6]=o,n[10]=a*c}else if(e.order==="ZYX"){const m=a*h,f=a*p,u=o*h,x=o*p;n[0]=c*h,n[4]=u*l-f,n[8]=m*l+x,n[1]=c*p,n[5]=x*l+m,n[9]=f*l-u,n[2]=-l,n[6]=o*c,n[10]=a*c}else if(e.order==="YZX"){const m=a*c,f=a*l,u=o*c,x=o*l;n[0]=c*h,n[4]=x-m*p,n[8]=u*p+f,n[1]=p,n[5]=a*h,n[9]=-o*h,n[2]=-l*h,n[6]=f*p+u,n[10]=m-x*p}else if(e.order==="XZY"){const m=a*c,f=a*l,u=o*c,x=o*l;n[0]=c*h,n[4]=-p,n[8]=l*h,n[1]=m*p+x,n[5]=a*h,n[9]=f*p-u,n[2]=u*p-f,n[6]=o*h,n[10]=x*p+m}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jS,e,ew)}lookAt(e,n,i){const r=this.elements;return jn.subVectors(e,n),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),Er.crossVectors(i,jn),Er.lengthSq()===0&&(Math.abs(i.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),Er.crossVectors(i,jn)),Er.normalize(),bl.crossVectors(jn,Er),r[0]=Er.x,r[4]=bl.x,r[8]=jn.x,r[1]=Er.y,r[5]=bl.y,r[9]=jn.y,r[2]=Er.z,r[6]=bl.z,r[10]=jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],p=i[5],m=i[9],f=i[13],u=i[2],x=i[6],v=i[10],d=i[14],g=i[3],M=i[7],y=i[11],E=i[15],w=r[0],_=r[4],S=r[8],C=r[12],b=r[1],P=r[5],D=r[9],k=r[13],I=r[2],F=r[6],X=r[10],U=r[14],z=r[3],N=r[7],W=r[11],Q=r[15];return s[0]=a*w+o*b+c*I+l*z,s[4]=a*_+o*P+c*F+l*N,s[8]=a*S+o*D+c*X+l*W,s[12]=a*C+o*k+c*U+l*Q,s[1]=h*w+p*b+m*I+f*z,s[5]=h*_+p*P+m*F+f*N,s[9]=h*S+p*D+m*X+f*W,s[13]=h*C+p*k+m*U+f*Q,s[2]=u*w+x*b+v*I+d*z,s[6]=u*_+x*P+v*F+d*N,s[10]=u*S+x*D+v*X+d*W,s[14]=u*C+x*k+v*U+d*Q,s[3]=g*w+M*b+y*I+E*z,s[7]=g*_+M*P+y*F+E*N,s[11]=g*S+M*D+y*X+E*W,s[15]=g*C+M*k+y*U+E*Q,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],p=e[6],m=e[10],f=e[14],u=e[3],x=e[7],v=e[11],d=e[15],g=c*f-l*m,M=o*f-l*p,y=o*m-c*p,E=a*f-l*h,w=a*m-c*h,_=a*p-o*h;return n*(x*g-v*M+d*y)-i*(u*g-v*E+d*w)+r*(u*M-x*E+d*_)-s*(u*y-x*w+v*_)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return n*(a*h-o*l)-i*(s*h-o*c)+r*(s*l-a*c)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],p=e[9],m=e[10],f=e[11],u=e[12],x=e[13],v=e[14],d=e[15],g=n*o-i*a,M=n*c-r*a,y=n*l-s*a,E=i*c-r*o,w=i*l-s*o,_=r*l-s*c,S=h*x-p*u,C=h*v-m*u,b=h*d-f*u,P=p*v-m*x,D=p*d-f*x,k=m*d-f*v,I=g*k-M*D+y*P+E*b-w*C+_*S;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/I;return e[0]=(o*k-c*D+l*P)*F,e[1]=(r*D-i*k-s*P)*F,e[2]=(x*_-v*w+d*E)*F,e[3]=(m*w-p*_-f*E)*F,e[4]=(c*b-a*k-l*C)*F,e[5]=(n*k-r*b+s*C)*F,e[6]=(v*y-u*_-d*M)*F,e[7]=(h*_-m*y+f*M)*F,e[8]=(a*D-o*b+l*S)*F,e[9]=(i*b-n*D-s*S)*F,e[10]=(u*w-x*y+d*g)*F,e[11]=(p*y-h*w-f*g)*F,e[12]=(o*C-a*P-c*S)*F,e[13]=(n*P-i*C+r*S)*F,e[14]=(x*M-u*E-v*g)*F,e[15]=(h*E-p*M+m*g)*F,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+i,l*o-r*c,l*c+r*o,0,l*o+r*c,h*o+i,h*c-r*a,0,l*c-r*o,h*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,a=n._y,o=n._z,c=n._w,l=s+s,h=a+a,p=o+o,m=s*l,f=s*h,u=s*p,x=a*h,v=a*p,d=o*p,g=c*l,M=c*h,y=c*p,E=i.x,w=i.y,_=i.z;return r[0]=(1-(x+d))*E,r[1]=(f+y)*E,r[2]=(u-M)*E,r[3]=0,r[4]=(f-y)*w,r[5]=(1-(m+d))*w,r[6]=(v+g)*w,r[7]=0,r[8]=(u+M)*_,r[9]=(v-g)*_,r[10]=(1-(m+x))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let a=Fs.set(r[0],r[1],r[2]).length();const o=Fs.set(r[4],r[5],r[6]).length(),c=Fs.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Ei.copy(this);const l=1/a,h=1/o,p=1/c;return Ei.elements[0]*=l,Ei.elements[1]*=l,Ei.elements[2]*=l,Ei.elements[4]*=h,Ei.elements[5]*=h,Ei.elements[6]*=h,Ei.elements[8]*=p,Ei.elements[9]*=p,Ei.elements[10]*=p,n.setFromRotationMatrix(Ei),i.x=a,i.y=o,i.z=c,this}makePerspective(e,n,i,r,s,a,o=Di,c=!1){const l=this.elements,h=2*s/(n-e),p=2*s/(i-r),m=(n+e)/(n-e),f=(i+r)/(i-r);let u,x;if(c)u=s/(a-s),x=a*s/(a-s);else if(o===Di)u=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===$o)u=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=m,l[12]=0,l[1]=0,l[5]=p,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=Di,c=!1){const l=this.elements,h=2/(n-e),p=2/(i-r),m=-(n+e)/(n-e),f=-(i+r)/(i-r);let u,x;if(c)u=1/(a-s),x=a/(a-s);else if(o===Di)u=-2/(a-s),x=-(a+s)/(a-s);else if(o===$o)u=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=m,l[1]=0,l[5]=p,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=u,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};_u.prototype.isMatrix4=!0;let ft=_u;const Fs=new G,Ei=new ft,jS=new G(0,0,0),ew=new G(1,1,1),Er=new G,bl=new G,jn=new G,Z0=new ft,Q0=new Kn;class Zn{constructor(e=0,n=0,i=0,r=Zn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],h=r[9],p=r[2],m=r[6],f=r[10];switch(n){case"XYZ":this._y=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(m,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(ot(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ot(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(m,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ot(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Z0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Z0,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Q0.setFromEuler(this),this.setFromQuaternion(Q0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Zn.DEFAULT_ORDER="XYZ";class Wx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let tw=0;const J0=new G,Os=new Kn,Ji=new ft,Rl=new G,Ja=new G,nw=new G,iw=new Kn,j0=new G(1,0,0),eg=new G(0,1,0),tg=new G(0,0,1),ng={type:"added"},rw={type:"removed"},zs={type:"childadded",child:null},Rh={type:"childremoved",child:null};class hn extends Is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tw++}),this.uuid=rl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=hn.DEFAULT_UP.clone();const e=new G,n=new Zn,i=new Kn,r=new G(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ft},normalMatrix:{value:new et}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=hn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Os.setFromAxisAngle(e,n),this.quaternion.multiply(Os),this}rotateOnWorldAxis(e,n){return Os.setFromAxisAngle(e,n),this.quaternion.premultiply(Os),this}rotateX(e){return this.rotateOnAxis(j0,e)}rotateY(e){return this.rotateOnAxis(eg,e)}rotateZ(e){return this.rotateOnAxis(tg,e)}translateOnAxis(e,n){return J0.copy(e).applyQuaternion(this.quaternion),this.position.add(J0.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(j0,e)}translateY(e){return this.translateOnAxis(eg,e)}translateZ(e){return this.translateOnAxis(tg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Rl.copy(e):Rl.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Ja.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(Ja,Rl,this.up):Ji.lookAt(Rl,Ja,this.up),this.quaternion.setFromRotationMatrix(Ji),r&&(Ji.extractRotation(r.matrixWorld),Os.setFromRotationMatrix(Ji),this.quaternion.premultiply(Os.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(Mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ng),zs.child=e,this.dispatchEvent(zs),zs.child=null):Mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(rw),Rh.child=e,this.dispatchEvent(Rh),Rh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ng),zs.child=e,this.dispatchEvent(zs),zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ja,e,nw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ja,iw,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const p=c[l];s(e.shapes,p)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];r.animations.push(s(e.animations,c))}}if(n){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),p=a(e.shapes),m=a(e.skeletons),f=a(e.animations),u=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),m.length>0&&(i.skeletons=m),f.length>0&&(i.animations=f),u.length>0&&(i.nodes=u)}return i.object=r,i;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}hn.DEFAULT_UP=new G(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Jt extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const sw={type:"move"};class Ch{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const x of e.hand.values()){const v=n.getJointPose(x,i),d=this._getHandJoint(l,x);v!==null&&(d.matrix.fromArray(v.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=v.radius),d.visible=v!==null}const h=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],m=h.position.distanceTo(p.position),f=.02,u=.005;l.inputState.pinching&&m>f+u?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&m<=f-u&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sw)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Jt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const Xx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Tr={h:0,s:0,l:0},Cl={h:0,s:0,l:0};function Ph(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Ue{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=ni){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=ht.workingColorSpace){return this.r=e,this.g=n,this.b=i,ht.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=ht.workingColorSpace){if(e=VS(e,1),n=ot(n,0,1),i=ot(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=Ph(a,s,e+1/3),this.g=Ph(a,s,e),this.b=Ph(a,s,e-1/3)}return ht.colorSpaceToWorking(this,r),this}setStyle(e,n=ni){function i(s){s!==void 0&&parseFloat(s)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:je("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=ni){const i=Xx[e.toLowerCase()];return i!==void 0?this.setHex(i,n):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}copyLinearToSRGB(e){return this.r=xa(e.r),this.g=xa(e.g),this.b=xa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ni){return ht.workingToColorSpace(An.copy(this),e),Math.round(ot(An.r*255,0,255))*65536+Math.round(ot(An.g*255,0,255))*256+Math.round(ot(An.b*255,0,255))}getHexString(e=ni){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=ht.workingColorSpace){ht.workingToColorSpace(An.copy(this),n);const i=An.r,r=An.g,s=An.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const p=a-o;switch(l=h<=.5?p/(a+o):p/(2-a-o),a){case i:c=(r-s)/p+(r<s?6:0);break;case r:c=(s-i)/p+2;break;case s:c=(i-r)/p+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,n=ht.workingColorSpace){return ht.workingToColorSpace(An.copy(this),n),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=ni){ht.workingToColorSpace(An.copy(this),e);const n=An.r,i=An.g,r=An.b;return e!==ni?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(Tr),this.setHSL(Tr.h+e,Tr.s+n,Tr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Tr),e.getHSL(Cl);const i=wh(Tr.h,Cl.h,n),r=wh(Tr.s,Cl.s,n),s=wh(Tr.l,Cl.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const An=new Ue;Ue.NAMES=Xx;class lm{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ue(e),this.density=n}clone(){return new lm(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class cm extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const Ti=new G,ji=new G,Lh=new G,er=new G,ks=new G,Bs=new G,ig=new G,Ih=new G,Dh=new G,Nh=new G,Uh=new zt,Fh=new zt,Oh=new zt;class Li{constructor(e=new G,n=new G,i=new G){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),Ti.subVectors(e,n),r.cross(Ti);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){Ti.subVectors(r,n),ji.subVectors(i,n),Lh.subVectors(e,n);const a=Ti.dot(Ti),o=Ti.dot(ji),c=Ti.dot(Lh),l=ji.dot(ji),h=ji.dot(Lh),p=a*l-o*o;if(p===0)return s.set(0,0,0),null;const m=1/p,f=(l*c-o*h)*m,u=(a*h-o*c)*m;return s.set(1-f-u,u,f)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,er)===null?!1:er.x>=0&&er.y>=0&&er.x+er.y<=1}static getInterpolation(e,n,i,r,s,a,o,c){return this.getBarycoord(e,n,i,r,er)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,er.x),c.addScaledVector(a,er.y),c.addScaledVector(o,er.z),c)}static getInterpolatedAttribute(e,n,i,r,s,a){return Uh.setScalar(0),Fh.setScalar(0),Oh.setScalar(0),Uh.fromBufferAttribute(e,n),Fh.fromBufferAttribute(e,i),Oh.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Uh,s.x),a.addScaledVector(Fh,s.y),a.addScaledVector(Oh,s.z),a}static isFrontFacing(e,n,i,r){return Ti.subVectors(i,n),ji.subVectors(e,n),Ti.cross(ji).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ti.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),Ti.cross(ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Li.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Li.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return Li.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return Li.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Li.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let a,o;ks.subVectors(r,i),Bs.subVectors(s,i),Ih.subVectors(e,i);const c=ks.dot(Ih),l=Bs.dot(Ih);if(c<=0&&l<=0)return n.copy(i);Dh.subVectors(e,r);const h=ks.dot(Dh),p=Bs.dot(Dh);if(h>=0&&p<=h)return n.copy(r);const m=c*p-h*l;if(m<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),n.copy(i).addScaledVector(ks,a);Nh.subVectors(e,s);const f=ks.dot(Nh),u=Bs.dot(Nh);if(u>=0&&f<=u)return n.copy(s);const x=f*l-c*u;if(x<=0&&l>=0&&u<=0)return o=l/(l-u),n.copy(i).addScaledVector(Bs,o);const v=h*u-f*p;if(v<=0&&p-h>=0&&f-u>=0)return ig.subVectors(s,r),o=(p-h)/(p-h+(f-u)),n.copy(r).addScaledVector(ig,o);const d=1/(v+x+m);return a=x*d,o=m*d,n.copy(i).addScaledVector(ks,a).addScaledVector(Bs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ts{constructor(e=new G(1/0,1/0,1/0),n=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Ai.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Ai.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=Ai.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ai):Ai.fromBufferAttribute(s,a),Ai.applyMatrix4(e.matrixWorld),this.expandByPoint(Ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Pl.copy(i.boundingBox)),Pl.applyMatrix4(e.matrixWorld),this.union(Pl)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ai),Ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ja),Ll.subVectors(this.max,ja),Hs.subVectors(e.a,ja),Gs.subVectors(e.b,ja),Vs.subVectors(e.c,ja),Ar.subVectors(Gs,Hs),br.subVectors(Vs,Gs),ss.subVectors(Hs,Vs);let n=[0,-Ar.z,Ar.y,0,-br.z,br.y,0,-ss.z,ss.y,Ar.z,0,-Ar.x,br.z,0,-br.x,ss.z,0,-ss.x,-Ar.y,Ar.x,0,-br.y,br.x,0,-ss.y,ss.x,0];return!zh(n,Hs,Gs,Vs,Ll)||(n=[1,0,0,0,1,0,0,0,1],!zh(n,Hs,Gs,Vs,Ll))?!1:(Il.crossVectors(Ar,br),n=[Il.x,Il.y,Il.z],zh(n,Hs,Gs,Vs,Ll))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(tr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),tr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),tr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),tr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),tr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),tr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),tr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),tr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(tr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const tr=[new G,new G,new G,new G,new G,new G,new G,new G],Ai=new G,Pl=new ts,Hs=new G,Gs=new G,Vs=new G,Ar=new G,br=new G,ss=new G,ja=new G,Ll=new G,Il=new G,as=new G;function zh(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){as.fromArray(t,s);const o=r.x*Math.abs(as.x)+r.y*Math.abs(as.y)+r.z*Math.abs(as.z),c=e.dot(as),l=n.dot(as),h=i.dot(as);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Kt=new G,Dl=new Ce;let aw=0;class Ut extends Is{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:aw++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=zS,this.updateRanges=[],this.gpuType=Ii,this.version=0,this._normalizationScale=e!==void 0?am(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Dl.fromBufferAttribute(this,n),Dl.applyMatrix3(e),this.setXY(n,Dl.x,Dl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Kt.fromBufferAttribute(this,n),Kt.applyMatrix3(e),this.setXYZ(n,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Kt.fromBufferAttribute(this,n),Kt.applyMatrix4(e),this.setXYZ(n,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Kt.fromBufferAttribute(this,n),Kt.applyNormalMatrix(e),this.setXYZ(n,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Kt.fromBufferAttribute(this,n),Kt.transformDirection(e),this.setXYZ(n,Kt.x,Kt.y,Kt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):XS(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):YS(e,this.array)}}class Yx extends Ut{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class qx extends Ut{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class it extends Ut{constructor(e,n,i){super(new Float32Array(e),n,i)}}const ow=new ts,eo=new G,kh=new G;class za{constructor(e=new G,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):ow.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;eo.subVectors(e,this.center);const n=eo.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(eo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(eo.copy(e.center).add(kh)),this.expandByPoint(eo.copy(e.center).sub(kh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let lw=0;const di=new ft,Bh=new hn,Ws=new G,ei=new ts,to=new ts,an=new G;class Tt extends Is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lw++}),this.uuid=rl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kS(e)?qx:Yx)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new et().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return di.makeRotationFromQuaternion(e),this.applyMatrix4(di),this}rotateX(e){return di.makeRotationX(e),this.applyMatrix4(di),this}rotateY(e){return di.makeRotationY(e),this.applyMatrix4(di),this}rotateZ(e){return di.makeRotationZ(e),this.applyMatrix4(di),this}translate(e,n,i){return di.makeTranslation(e,n,i),this.applyMatrix4(di),this}scale(e,n,i){return di.makeScale(e,n,i),this.applyMatrix4(di),this}lookAt(e){return Bh.lookAt(e),Bh.updateMatrix(),this.applyMatrix4(Bh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new it(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ts);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];ei.setFromBufferAttribute(s),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new za);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){const i=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){const o=n[s];to.setFromBufferAttribute(o),this.morphTargetsRelative?(an.addVectors(ei.min,to.min),ei.expandByPoint(an),an.addVectors(ei.max,to.max),ei.expandByPoint(an)):(ei.expandByPoint(to.min),ei.expandByPoint(to.max))}ei.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)an.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(an));if(n)for(let s=0,a=n.length;s<a;s++){const o=n[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)an.fromBufferAttribute(o,l),c&&(Ws.fromBufferAttribute(e,l),an.add(Ws)),r=Math.max(r,i.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ut(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new G,c[C]=new G;const h=new G,p=new G,m=new G,f=new Ce,u=new Ce,x=new Ce,v=new G,d=new G;function g(C,b,P){l[C]=l[b]=l[P]=1,h.fromBufferAttribute(i,C),p.fromBufferAttribute(i,b),m.fromBufferAttribute(i,P),f.fromBufferAttribute(s,C),u.fromBufferAttribute(s,b),x.fromBufferAttribute(s,P),p.sub(h),m.sub(h),u.sub(f),x.sub(f);const D=1/(u.x*x.y-x.x*u.y);isFinite(D)&&(v.copy(p).multiplyScalar(x.y).addScaledVector(m,-u.y).multiplyScalar(D),d.copy(m).multiplyScalar(u.x).addScaledVector(p,-x.x).multiplyScalar(D),o[C].add(v),o[b].add(v),o[P].add(v),c[C].add(d),c[b].add(d),c[P].add(d))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let C=0,b=M.length;C<b;++C){const P=M[C],D=P.start,k=P.count;for(let I=D,F=D+k;I<F;I+=3)g(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const y=new G,E=new G,w=new G,_=new G;function S(C){w.fromBufferAttribute(r,C),_.copy(w);const b=o[C];y.copy(b),y.sub(w.multiplyScalar(w.dot(b))).normalize(),E.crossVectors(_,b);const D=E.dot(c[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,D)}for(let C=0,b=i.count;C<b;++C)l[C]&&S(C);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Ut(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let m=0,f=i.count;m<f;m++)i.setXYZ(m,0,0,0);const r=new G,s=new G,a=new G,o=new G,c=new G,l=new G,h=new G,p=new G;if(e)for(let m=0,f=e.count;m<f;m+=3){const u=e.getX(m+0),x=e.getX(m+1),v=e.getX(m+2);r.fromBufferAttribute(n,u),s.fromBufferAttribute(n,x),a.fromBufferAttribute(n,v),h.subVectors(a,s),p.subVectors(r,s),h.cross(p),o.fromBufferAttribute(i,u),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,v),o.add(h),c.add(h),l.add(h),i.setXYZ(u,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(v,l.x,l.y,l.z)}else for(let m=0,f=n.count;m<f;m+=3)r.fromBufferAttribute(n,m+0),s.fromBufferAttribute(n,m+1),a.fromBufferAttribute(n,m+2),h.subVectors(a,s),p.subVectors(r,s),h.cross(p),i.setXYZ(m+0,h.x,h.y,h.z),i.setXYZ(m+1,h.x,h.y,h.z),i.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)an.fromBufferAttribute(e,n),an.normalize(),e.setXYZ(n,an.x,an.y,an.z)}toNonIndexed(){function e(o,c){const l=o.array,h=o.itemSize,p=o.normalized,m=new l.constructor(c.length*h);let f=0,u=0;for(let x=0,v=c.length;x<v;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*h;for(let d=0;d<h;d++)m[u++]=l[f++]}return new Ut(m,h,p)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Tt,i=this.index.array,r=this.attributes;for(const o in r){const c=r[o],l=e(c,i);n.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let h=0,p=l.length;h<p;h++){const m=l[h],f=e(m,i);c.push(f)}n.morphAttributes[o]=c}n.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];n.addGroup(l.start,l.count,l.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let p=0,m=l.length;p<m;p++){const f=l[p];h.push(f.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const l in r){const h=r[l];this.setAttribute(l,h.clone(n))}const s=e.morphAttributes;for(const l in s){const h=[],p=s[l];for(let m=0,f=p.length;m<f;m++)h.push(p[m].clone(n));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,h=a.length;l<h;l++){const p=a[l];this.addGroup(p.start,p.count,p.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Hh=new G,cw=new G,uw=new et;class Lr{constructor(e=new G(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=Hh.subVectors(i,n).cross(cw.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(Hh),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:n.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||uw.getNormalMatrix(e),r=this.coplanarPoint(Hh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let hw=0;class yr extends Is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hw++}),this.uuid=rl(),this.name="",this.type="Material",this.blending=Ao,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Px,this.blendDst=Lx,this.blendEquation=Qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Wo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=IS,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yh,this.stencilZFail=yh,this.stencilZPass=yh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){je(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){je(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(n){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Lr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ce().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const nr=new G,Gh=new G,Nl=new G,Ul=new G;class $x{constructor(e=new G,n=new G(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,nr)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=nr.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(nr.copy(this.origin).addScaledVector(this.direction,n),nr.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Gh.copy(e).add(n).multiplyScalar(.5),Nl.copy(n).sub(e).normalize(),Ul.copy(this.origin).sub(Gh);const s=e.distanceTo(n)*.5,a=-this.direction.dot(Nl),o=Ul.dot(this.direction),c=-Ul.dot(Nl),l=Ul.lengthSq(),h=Math.abs(1-a*a);let p,m,f,u;if(h>0)if(p=a*c-o,m=a*o-c,u=s*h,p>=0)if(m>=-u)if(m<=u){const x=1/h;p*=x,m*=x,f=p*(p+a*m+2*o)+m*(a*p+m+2*c)+l}else m=s,p=Math.max(0,-(a*m+o)),f=-p*p+m*(m+2*c)+l;else m=-s,p=Math.max(0,-(a*m+o)),f=-p*p+m*(m+2*c)+l;else m<=-u?(p=Math.max(0,-(-a*s+o)),m=p>0?-s:Math.min(Math.max(-s,-c),s),f=-p*p+m*(m+2*c)+l):m<=u?(p=0,m=Math.min(Math.max(-s,-c),s),f=m*(m+2*c)+l):(p=Math.max(0,-(a*s+o)),m=p>0?s:Math.min(Math.max(-s,-c),s),f=-p*p+m*(m+2*c)+l);else m=a>0?-s:s,p=Math.max(0,-(a*m+o)),f=-p*p+m*(m+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(Gh).addScaledVector(Nl,m),f}intersectSphere(e,n){if(e.radius<0)return null;nr.subVectors(e.center,this.origin);const i=nr.dot(this.direction),r=nr.dot(nr)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,m=this.origin;return l>=0?(i=(e.min.x-m.x)*l,r=(e.max.x-m.x)*l):(i=(e.max.x-m.x)*l,r=(e.min.x-m.x)*l),h>=0?(s=(e.min.y-m.y)*h,a=(e.max.y-m.y)*h):(s=(e.max.y-m.y)*h,a=(e.min.y-m.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),p>=0?(o=(e.min.z-m.z)*p,c=(e.max.z-m.z)*p):(o=(e.max.z-m.z)*p,c=(e.min.z-m.z)*p),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,nr)!==null}intersectTriangle(e,n,i,r,s){const a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,p=e.x-a.x,m=e.y-a.y,f=e.z-a.z,u=n.x-a.x,x=n.y-a.y,v=n.z-a.z,d=i.x-a.x,g=i.y-a.y,M=i.z-a.z,y=Math.abs(c),E=Math.abs(l),w=Math.abs(h);let _,S,C,b,P,D,k,I,F,X,U,z;if(y>=E&&y>=w?(C=c,D=p,F=u,z=d,c>=0?(_=l,S=h,b=m,P=f,k=x,I=v,X=g,U=M):(_=h,S=l,b=f,P=m,k=v,I=x,X=M,U=g)):E>=w?(C=l,D=m,F=x,z=g,l>=0?(_=h,S=c,b=f,P=p,k=v,I=u,X=M,U=d):(_=c,S=h,b=p,P=f,k=u,I=v,X=d,U=M)):(C=h,D=f,F=v,z=M,h>=0?(_=c,S=l,b=p,P=m,k=u,I=x,X=d,U=g):(_=l,S=c,b=m,P=p,k=x,I=u,X=g,U=d)),C===0)return null;const N=_/C,W=S/C,Q=1/C,pe=b-N*D,Be=P-W*D,J=k-N*F,_e=I-W*F,Te=X-N*z,fe=U-W*z,ie=Te*_e-fe*J,j=pe*fe-Be*Te,ge=J*Be-_e*pe;if(r){if(ie<0||j<0||ge<0)return null}else if((ie<0||j<0||ge<0)&&(ie>0||j>0||ge>0))return null;const Me=ie+j+ge;if(Me===0)return null;const Pe=Q*(ie*D+j*F+ge*z);return(Me>0?Pe<0:Pe>0)?null:this.at(Pe/Me,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class kn extends yr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=Uu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const rg=new ft,os=new $x,Fl=new za,sg=new G,Ol=new G,zl=new G,kl=new G,Vh=new G,Bl=new G,ag=new G,Hl=new G;class dt extends hn{constructor(e=new Tt,n=new kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Bl.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=o[c],p=s[c];h!==0&&(Vh.fromBufferAttribute(p,e),a?Bl.addScaledVector(Vh,h):Bl.addScaledVector(Vh.sub(n),h))}n.add(Bl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fl.copy(i.boundingSphere),Fl.applyMatrix4(s),os.copy(e.ray).recast(e.near),!(Fl.containsPoint(os.origin)===!1&&(os.intersectSphere(Fl,sg)===null||os.origin.distanceToSquared(sg)>(e.far-e.near)**2))&&(rg.copy(s).invert(),os.copy(e.ray).applyMatrix4(rg),!(i.boundingBox!==null&&os.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,os)))}_computeIntersections(e,n,i){let r;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,p=s.attributes.normal,m=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let u=0,x=m.length;u<x;u++){const v=m[u],d=a[v.materialIndex],g=Math.max(v.start,f.start),M=Math.min(o.count,Math.min(v.start+v.count,f.start+f.count));for(let y=g,E=M;y<E;y+=3){const w=o.getX(y),_=o.getX(y+1),S=o.getX(y+2);r=Gl(this,d,e,i,l,h,p,w,_,S),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{const u=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let v=u,d=x;v<d;v+=3){const g=o.getX(v),M=o.getX(v+1),y=o.getX(v+2);r=Gl(this,a,e,i,l,h,p,g,M,y),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let u=0,x=m.length;u<x;u++){const v=m[u],d=a[v.materialIndex],g=Math.max(v.start,f.start),M=Math.min(c.count,Math.min(v.start+v.count,f.start+f.count));for(let y=g,E=M;y<E;y+=3){const w=y,_=y+1,S=y+2;r=Gl(this,d,e,i,l,h,p,w,_,S),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{const u=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let v=u,d=x;v<d;v+=3){const g=v,M=v+1,y=v+2;r=Gl(this,a,e,i,l,h,p,g,M,y),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}}}function fw(t,e,n,i,r,s,a,o){let c;if(e.side===Fn?c=i.intersectTriangle(a,s,r,!0,o):c=i.intersectTriangle(r,s,a,e.side===bs,o),c===null)return null;Hl.copy(o),Hl.applyMatrix4(t.matrixWorld);const l=n.ray.origin.distanceTo(Hl);return l<n.near||l>n.far?null:{distance:l,point:Hl.clone(),object:t}}function Gl(t,e,n,i,r,s,a,o,c,l){t.getVertexPosition(o,Ol),t.getVertexPosition(c,zl),t.getVertexPosition(l,kl);const h=fw(t,e,n,i,Ol,zl,kl,ag);if(h){const p=new G;Li.getBarycoord(ag,Ol,zl,kl,p),r&&(h.uv=Li.getInterpolatedAttribute(r,o,c,l,p,new Ce)),s&&(h.uv1=Li.getInterpolatedAttribute(s,o,c,l,p,new Ce)),a&&(h.normal=Li.getInterpolatedAttribute(a,o,c,l,p,new G),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const m={a:o,b:c,c:l,normal:new G,materialIndex:0};Li.getNormal(Ol,zl,kl,m.normal),h.face=m,h.barycoord=p}return h}class Kx extends _n{constructor(e=null,n=1,i=1,r,s,a,o,c,l=mn,h=mn,p,m){super(null,a,o,c,l,h,r,s,p,m),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class og extends Ut{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Xs=new ft,lg=new ft,Vl=[],cg=new ts,dw=new ft,no=new dt,io=new za;class pr extends dt{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new og(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,dw)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new ts),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Xs),cg.copy(e.boundingBox).applyMatrix4(Xs),this.boundingBox.union(cg)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new za),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Xs),io.copy(e.boundingSphere).applyMatrix4(Xs),this.boundingSphere.union(io)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(no.geometry=this.geometry,no.material=this.material,no.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),io.copy(this.boundingSphere),io.applyMatrix4(i),e.ray.intersectsSphere(io)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Xs),lg.multiplyMatrices(i,Xs),no.matrixWorld=lg,no.raycast(e,Vl);for(let a=0,o=Vl.length;a<o;a++){const c=Vl[a];c.instanceId=s,c.object=this,n.push(c)}Vl.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new og(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Kx(new Float32Array(r*this.count),r,this.count,nm,Ii));const s=this.morphTexture.source.data.data;let a=0;for(let l=0;l<i.length;l++)a+=i[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;return s[c]=o,s.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ls=new za,pw=new Ce(.5,.5),Wl=new G;class Ko{constructor(e=new Lr,n=new Lr,i=new Lr,r=new Lr,s=new Lr,a=new Lr){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Di,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],p=s[5],m=s[6],f=s[7],u=s[8],x=s[9],v=s[10],d=s[11],g=s[12],M=s[13],y=s[14],E=s[15];if(r[0].setComponents(l-a,f-h,d-u,E-g).normalize(),r[1].setComponents(l+a,f+h,d+u,E+g).normalize(),r[2].setComponents(l+o,f+p,d+x,E+M).normalize(),r[3].setComponents(l-o,f-p,d-x,E-M).normalize(),i)r[4].setComponents(c,m,v,y).normalize(),r[5].setComponents(l-c,f-m,d-v,E-y).normalize();else if(r[4].setComponents(l-c,f-m,d-v,E-y).normalize(),n===Di)r[5].setComponents(l+c,f+m,d+v,E+y).normalize();else if(n===$o)r[5].setComponents(c,m,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),ls.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(e){ls.center.set(0,0,0);const n=pw.distanceTo(e.center);return ls.radius=.7071067811865476+n,ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Wl.x=r.normal.x>0?e.max.x:e.min.x,Wl.y=r.normal.y>0?e.max.y:e.min.y,Wl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Wl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const ug=new ft;class um{constructor(){this.coordinateSystem=Di,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];ug.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Ko),i[r].setFromProjectionMatrix(ug,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new Ko),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new um().copy(this)}}class Zx extends yr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const hg=new ft,Hd=new $x,Xl=new za,Yl=new G;class hm extends hn{constructor(e=new Tt,n=new Zx){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Xl.copy(i.boundingSphere),Xl.applyMatrix4(r),Xl.radius+=s,e.ray.intersectsSphere(Xl)===!1)return;hg.copy(r).invert(),Hd.copy(e.ray).applyMatrix4(hg);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,p=i.attributes.position;if(l!==null){const m=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let u=m,x=f;u<x;u++){const v=l.getX(u);Yl.fromBufferAttribute(p,v),fg(Yl,v,c,r,e,n,this)}}else{const m=Math.max(0,a.start),f=Math.min(p.count,a.start+a.count);for(let u=m,x=f;u<x;u++)Yl.fromBufferAttribute(p,u),fg(Yl,u,c,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function fg(t,e,n,i,r,s,a){const o=Hd.distanceSqToPoint(t);if(o<n){const c=new G;Hd.closestPointToPoint(t,c),c.applyMatrix4(i);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Qx extends _n{constructor(e=[],n=Ca,i,r,s,a,o,c,l,h){super(e,n,i,r,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Jx extends _n{constructor(e,n,i,r,s,a,o,c,l){super(e,n,i,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ia extends _n{constructor(e,n,i=Ki,r,s,a,o=mn,c=mn,l,h=Qr,p=1){if(h!==Qr&&h!==kr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const m={width:e,height:n,depth:p};super(m,r,s,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new om(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class jx extends Ia{constructor(e,n=Ki,i=Ca,r,s,a=mn,o=mn,c,l=Qr){const h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,n,i,r,s,a,o,c,l),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class eM extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ka extends Tt{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],h=[],p=[];let m=0,f=0;u("z","y","x",-1,-1,i,n,e,a,s,0),u("z","y","x",1,-1,i,n,-e,a,s,1),u("x","z","y",1,1,e,i,n,r,a,2),u("x","z","y",1,-1,e,i,-n,r,a,3),u("x","y","z",1,-1,e,n,i,r,s,4),u("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(p,2));function u(x,v,d,g,M,y,E,w,_,S,C){const b=y/_,P=E/S,D=y/2,k=E/2,I=w/2,F=_+1,X=S+1;let U=0,z=0;const N=new G;for(let W=0;W<X;W++){const Q=W*P-k;for(let pe=0;pe<F;pe++){const Be=pe*b-D;N[x]=Be*g,N[v]=Q*M,N[d]=I,l.push(N.x,N.y,N.z),N[x]=0,N[v]=0,N[d]=w>0?1:-1,h.push(N.x,N.y,N.z),p.push(pe/_),p.push(1-W/S),U+=1}}for(let W=0;W<S;W++)for(let Q=0;Q<_;Q++){const pe=m+Q+F*W,Be=m+Q+F*(W+1),J=m+(Q+1)+F*(W+1),_e=m+(Q+1)+F*W;c.push(pe,Be,_e),c.push(Be,J,_e),z+=6}o.addGroup(f,z,C),f+=z,m+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ka(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class fm extends Tt{constructor(e=1,n=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:n,capSegments:i,radialSegments:r,heightSegments:s},n=Math.max(0,n),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const a=[],o=[],c=[],l=[],h=n/2,p=Math.PI/2*e,m=n,f=2*p+m,u=i*2+s,x=r+1,v=new G,d=new G;for(let g=0;g<=u;g++){let M=0,y=0,E=0,w=0;if(g<=i){const C=g/i,b=C*Math.PI/2;y=-h-e*Math.cos(b),E=e*Math.sin(b),w=-e*Math.cos(b),M=C*p}else if(g<=i+s){const C=(g-i)/s;y=-h+C*n,E=e,w=0,M=p+C*m}else{const C=(g-i-s)/i,b=C*Math.PI/2;y=h+e*Math.sin(b),E=e*Math.cos(b),w=e*Math.sin(b),M=p+m+C*p}const _=Math.max(0,Math.min(1,M/f));let S=0;g===0?S=.5/r:g===u&&(S=-.5/r);for(let C=0;C<=r;C++){const b=C/r,P=b*Math.PI*2,D=Math.sin(P),k=Math.cos(P);d.x=-E*k,d.y=y,d.z=E*D,o.push(d.x,d.y,d.z),v.set(-E*k,w,E*D),v.normalize(),c.push(v.x,v.y,v.z),l.push(b+S,_)}if(g>0){const C=(g-1)*x;for(let b=0;b<r;b++){const P=C+b,D=C+b+1,k=g*x+b,I=g*x+b+1;a.push(P,D,k),a.push(D,I,k)}}}this.setIndex(a),this.setAttribute("position",new it(o,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fm(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class ci extends Tt{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const s=[],a=[],o=[],c=[],l=new G,h=new Ce;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let p=0,m=3;p<=n;p++,m+=3){const f=i+p/n*r;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[m]/e+1)/2,h.y=(a[m+1]/e+1)/2,c.push(h.x,h.y)}for(let p=1;p<=n;p++)s.push(p,p+1,0);this.setIndex(s),this.setAttribute("position",new it(a,3)),this.setAttribute("normal",new it(o,3)),this.setAttribute("uv",new it(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ci(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ou extends Tt{constructor(e=1,n=1,i=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const h=[],p=[],m=[],f=[];let u=0;const x=[],v=i/2;let d=0;g(),a===!1&&(e>0&&M(!0),n>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new it(p,3)),this.setAttribute("normal",new it(m,3)),this.setAttribute("uv",new it(f,2));function g(){const y=new G,E=new G;let w=0;const _=(n-e)/i;for(let S=0;S<=s;S++){const C=[],b=S/s,P=b*(n-e)+e;for(let D=0;D<=r;D++){const k=D/r,I=k*c+o,F=Math.sin(I),X=Math.cos(I);E.x=P*F,E.y=-b*i+v,E.z=P*X,p.push(E.x,E.y,E.z),y.set(F,_,X).normalize(),m.push(y.x,y.y,y.z),f.push(k,1-b),C.push(u++)}x.push(C)}for(let S=0;S<r;S++)for(let C=0;C<s;C++){const b=x[C][S],P=x[C+1][S],D=x[C+1][S+1],k=x[C][S+1];(e>0||C!==0)&&(h.push(b,P,k),w+=3),(n>0||C!==s-1)&&(h.push(P,D,k),w+=3)}l.addGroup(d,w,0),d+=w}function M(y){const E=u,w=new Ce,_=new G;let S=0;const C=y===!0?e:n,b=y===!0?1:-1;for(let D=1;D<=r;D++)p.push(0,v*b,0),m.push(0,b,0),f.push(.5,.5),u++;const P=u;for(let D=0;D<=r;D++){const I=D/r*c+o,F=Math.cos(I),X=Math.sin(I);_.x=C*X,_.y=v*b,_.z=C*F,p.push(_.x,_.y,_.z),m.push(0,b,0),w.x=F*.5+.5,w.y=X*.5*b+.5,f.push(w.x,w.y),u++}for(let D=0;D<r;D++){const k=E+D,I=P+D;y===!0?h.push(I,I+1,k):h.push(I+1,I,k),S+=3}l.addGroup(d,S,y===!0?1:2),d+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ou(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Zo extends Ou{constructor(e=1,n=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,n,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Zo(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class zu extends Tt{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};const s=[],a=[];o(r),l(i),h(),this.setAttribute("position",new it(s,3)),this.setAttribute("normal",new it(s.slice(),3)),this.setAttribute("uv",new it(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(g){const M=new G,y=new G,E=new G;for(let w=0;w<n.length;w+=3)f(n[w+0],M),f(n[w+1],y),f(n[w+2],E),c(M,y,E,g)}function c(g,M,y,E){const w=E+1,_=[];for(let S=0;S<=w;S++){_[S]=[];const C=g.clone().lerp(y,S/w),b=M.clone().lerp(y,S/w),P=w-S;for(let D=0;D<=P;D++)D===0&&S===w?_[S][D]=C:_[S][D]=C.clone().lerp(b,D/P)}for(let S=0;S<w;S++)for(let C=0;C<2*(w-S)-1;C++){const b=Math.floor(C/2);C%2===0?(m(_[S][b+1]),m(_[S+1][b]),m(_[S][b])):(m(_[S][b+1]),m(_[S+1][b+1]),m(_[S+1][b]))}}function l(g){const M=new G;for(let y=0;y<s.length;y+=3)M.x=s[y+0],M.y=s[y+1],M.z=s[y+2],M.normalize().multiplyScalar(g),s[y+0]=M.x,s[y+1]=M.y,s[y+2]=M.z}function h(){const g=new G;for(let M=0;M<s.length;M+=3){g.x=s[M+0],g.y=s[M+1],g.z=s[M+2];const y=v(g)/2/Math.PI+.5,E=d(g)/Math.PI+.5;a.push(y,1-E)}u(),p()}function p(){for(let g=0;g<a.length;g+=6){const M=a[g+0],y=a[g+2],E=a[g+4],w=Math.max(M,y,E),_=Math.min(M,y,E);w>.9&&_<.1&&(M<.2&&(a[g+0]+=1),y<.2&&(a[g+2]+=1),E<.2&&(a[g+4]+=1))}}function m(g){s.push(g.x,g.y,g.z)}function f(g,M){const y=g*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function u(){const g=new G,M=new G,y=new G,E=new G,w=new Ce,_=new Ce,S=new Ce;for(let C=0,b=0;C<s.length;C+=9,b+=6){g.set(s[C+0],s[C+1],s[C+2]),M.set(s[C+3],s[C+4],s[C+5]),y.set(s[C+6],s[C+7],s[C+8]),w.set(a[b+0],a[b+1]),_.set(a[b+2],a[b+3]),S.set(a[b+4],a[b+5]),E.copy(g).add(M).add(y).divideScalar(3);const P=v(E);x(w,b+0,g,P),x(_,b+2,M,P),x(S,b+4,y,P)}}function x(g,M,y,E){E<0&&g.x===1&&(a[M]=g.x-1),y.x===0&&y.z===0&&(a[M]=E/2/Math.PI+.5)}function v(g){return Math.atan2(g.z,-g.x)}function d(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zu(e.vertices,e.indices,e.radius,e.detail)}}class mw{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){je("Curve: .getPoint() not implemented.")}getPointAt(e,n){const i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let i,r=this.getPoint(0),s=0;n.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){const i=this.getLengths();let r=0;const s=i.length;let a;n?a=n:a=e*i[s-1];let o=0,c=s-1,l;for(;o<=c;)if(r=Math.floor(o+(c-o)/2),l=i[r]-a,l<0)o=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===a)return r/(s-1);const h=i[r],m=i[r+1]-h,f=(a-h)/m;return(r+f)/(s-1)}getTangent(e,n){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),c=n||(a.isVector2?new Ce:new G);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,n){const i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){const i=new G,r=[],s=[],a=[],o=new G,c=new ft;for(let f=0;f<=e;f++){const u=f/e;r[f]=this.getTangentAt(u,new G)}s[0]=new G,a[0]=new G;let l=Number.MAX_VALUE;const h=Math.abs(r[0].x),p=Math.abs(r[0].y),m=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),p<=l&&(l=p,i.set(0,1,0)),m<=l&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();const u=Math.acos(ot(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(o,u))}a[f].crossVectors(r[f],s[f])}if(n===!0){let f=Math.acos(ot(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let u=1;u<=e;u++)s[u].applyMatrix4(c.makeRotationAxis(r[u],f*u)),a[u].crossVectors(r[u],s[u])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}function dm(){let t=0,e=0,n=0,i=0;function r(s,a,o,c){t=s,e=o,n=-3*s+3*a-2*o-c,i=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){r(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,h,p){let m=(a-s)/l-(o-s)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+p)+(c-o)/p;m*=h,f*=h,r(a,o,m,f)},calc:function(s){const a=s*s,o=a*s;return t+e*s+n*a+i*o}}}const dg=new G,pg=new G,Wh=new dm,Xh=new dm,Yh=new dm;class gw extends mw{constructor(e=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=r}getPoint(e,n=new G){const i=n,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let l,h;this.closed||o>0?l=r[(o-1)%s]:(pg.subVectors(r[0],r[1]).add(r[0]),l=pg);const p=r[o%s],m=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(dg.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=dg),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let u=Math.pow(l.distanceToSquared(p),f),x=Math.pow(p.distanceToSquared(m),f),v=Math.pow(m.distanceToSquared(h),f);x<1e-4&&(x=1),u<1e-4&&(u=x),v<1e-4&&(v=x),Wh.initNonuniformCatmullRom(l.x,p.x,m.x,h.x,u,x,v),Xh.initNonuniformCatmullRom(l.y,p.y,m.y,h.y,u,x,v),Yh.initNonuniformCatmullRom(l.z,p.z,m.z,h.z,u,x,v)}else this.curveType==="catmullrom"&&(Wh.initCatmullRom(l.x,p.x,m.x,h.x,this.tension),Xh.initCatmullRom(l.y,p.y,m.y,h.y,this.tension),Yh.initCatmullRom(l.z,p.z,m.z,h.z,this.tension));return i.set(Wh.calc(c),Xh.calc(c),Yh.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(new G().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}class ku extends zu{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new ku(e.radius,e.detail)}}class sl extends Tt{constructor(e=[new Ce(0,-.5),new Ce(.5,0),new Ce(0,.5)],n=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:n,phiStart:i,phiLength:r},n=Math.floor(n),r=ot(r,0,Math.PI*2);const s=[],a=[],o=[],c=[],l=[],h=1/n,p=new G,m=new Ce,f=new G,u=new G,x=new G;let v=0,d=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:v=e[g+1].x-e[g].x,d=e[g+1].y-e[g].y,f.x=d*1,f.y=-v,f.z=d*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:v=e[g+1].x-e[g].x,d=e[g+1].y-e[g].y,f.x=d*1,f.y=-v,f.z=d*0,u.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(u)}for(let g=0;g<=n;g++){const M=i+g*h*r,y=Math.sin(M),E=Math.cos(M);for(let w=0;w<=e.length-1;w++){p.x=e[w].x*y,p.y=e[w].y,p.z=e[w].x*E,a.push(p.x,p.y,p.z),m.x=g/n,m.y=w/(e.length-1),o.push(m.x,m.y);const _=c[3*w+0]*y,S=c[3*w+1],C=c[3*w+0]*E;l.push(_,S,C)}}for(let g=0;g<n;g++)for(let M=0;M<e.length-1;M++){const y=M+g*e.length,E=y,w=y+e.length,_=y+e.length+1,S=y+1;s.push(E,w,S),s.push(_,S,w)}this.setIndex(s),this.setAttribute("position",new it(a,3)),this.setAttribute("uv",new it(o,2)),this.setAttribute("normal",new it(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sl(e.points,e.segments,e.phiStart,e.phiLength)}}class pm extends zu{constructor(e=1,n=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,n),this.type="OctahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new pm(e.radius,e.detail)}}class Cs extends Tt{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,a=n/2,o=Math.floor(i),c=Math.floor(r),l=o+1,h=c+1,p=e/o,m=n/c,f=[],u=[],x=[],v=[];for(let d=0;d<h;d++){const g=d*m-a;for(let M=0;M<l;M++){const y=M*p-s;u.push(y,-g,0),x.push(0,0,1),v.push(M/o),v.push(1-d/c)}}for(let d=0;d<c;d++)for(let g=0;g<o;g++){const M=g+l*d,y=g+l*(d+1),E=g+1+l*(d+1),w=g+1+l*d;f.push(M,y,w),f.push(y,E,w)}this.setIndex(f),this.setAttribute("position",new it(u,3)),this.setAttribute("normal",new it(x,3)),this.setAttribute("uv",new it(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cs(e.width,e.height,e.widthSegments,e.heightSegments)}}class Bu extends Tt{constructor(e=.5,n=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);const o=[],c=[],l=[],h=[];let p=e;const m=(n-e)/r,f=new G,u=new Ce;for(let x=0;x<=r;x++){for(let v=0;v<=i;v++){const d=s+v/i*a;f.x=p*Math.cos(d),f.y=p*Math.sin(d),c.push(f.x,f.y,f.z),l.push(0,0,1),u.x=(f.x/n+1)/2,u.y=(f.y/n+1)/2,h.push(u.x,u.y)}p+=m}for(let x=0;x<r;x++){const v=x*(i+1);for(let d=0;d<i;d++){const g=d+v,M=g,y=g+i+1,E=g+i+2,w=g+1;o.push(M,y,w),o.push(y,E,w)}}this.setIndex(o),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(l,3)),this.setAttribute("uv",new it(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bu(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class pn extends Tt{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let l=0;const h=[],p=new G,m=new G,f=[],u=[],x=[],v=[];for(let d=0;d<=i;d++){const g=[],M=d/i,y=a+M*o,E=e*Math.cos(y),w=Math.sqrt(e*e-E*E);let _=0;d===0&&a===0?_=.5/n:d===i&&c===Math.PI&&(_=-.5/n);for(let S=0;S<=n;S++){const C=S/n,b=r+C*s;p.x=-w*Math.cos(b),p.y=E,p.z=w*Math.sin(b),u.push(p.x,p.y,p.z),m.copy(p).normalize(),x.push(m.x,m.y,m.z),v.push(C+_,1-M),g.push(l++)}h.push(g)}for(let d=0;d<i;d++)for(let g=0;g<n;g++){const M=h[d][g+1],y=h[d][g],E=h[d+1][g],w=h[d+1][g+1];(d!==0||a>0)&&f.push(M,y,w),(d!==i-1||c<Math.PI)&&f.push(y,E,w)}this.setIndex(f),this.setAttribute("position",new it(u,3)),this.setAttribute("normal",new it(x,3)),this.setAttribute("uv",new it(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class vs extends Tt{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);const c=[],l=[],h=[],p=[],m=new G,f=new G,u=new G;for(let x=0;x<=i;x++){const v=a+x/i*o;for(let d=0;d<=r;d++){const g=d/r*s;f.x=(e+n*Math.cos(v))*Math.cos(g),f.y=(e+n*Math.cos(v))*Math.sin(g),f.z=n*Math.sin(v),l.push(f.x,f.y,f.z),m.x=e*Math.cos(g),m.y=e*Math.sin(g),u.subVectors(f,m).normalize(),h.push(u.x,u.y,u.z),p.push(d/r),p.push(x/i)}}for(let x=1;x<=i;x++)for(let v=1;v<=r;v++){const d=(r+1)*x+v-1,g=(r+1)*(x-1)+v-1,M=(r+1)*(x-1)+v,y=(r+1)*x+v;c.push(d,g,y),c.push(g,M,y)}this.setIndex(c),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vs(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Da(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(mg(r))r.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(mg(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function Dn(t){const e={};for(let n=0;n<t.length;n++){const i=Da(t[n]);for(const r in i)e[r]=i[r]}return e}function mg(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function vw(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function tM(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}const Qo={clone:Da,merge:Dn};var _w=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class gn extends yr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_w,this.fragmentShader=xw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Da(e.uniforms),this.uniformsGroups=vw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new Ue().setHex(r.value);break;case"v2":this.uniforms[i].value=new Ce().fromArray(r.value);break;case"v3":this.uniforms[i].value=new G().fromArray(r.value);break;case"v4":this.uniforms[i].value=new zt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new et().fromArray(r.value);break;case"m4":this.uniforms[i].value=new ft().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class nM extends gn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Et extends yr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=La,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Mw extends yr{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ue(16777215),this.specular=new Ue(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=La,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=Uu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class gg extends yr{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ue(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=La,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class yw extends yr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=La,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=Uu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Sw extends yr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=PS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ww extends yr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Hu extends hn{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class iM extends Hu{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const qh=new ft,vg=new G,_g=new G;class rM{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ko,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;vg.setFromMatrixPosition(e.matrixWorld),n.position.copy(vg),_g.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(_g),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){qh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(qh,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,c=r?r.x/s.x:0,l=r?r.y/s.y:0;e.coordinateSystem===$o||e.reversedDepth?n.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):n.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),n.multiply(qh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ql=new G,$l=new Kn,ki=new G;class sM extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=Di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ql,$l,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ql,$l,ki.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(ql,$l,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ql,$l,ki.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Rr=new G,xg=new Ce,Mg=new Ce;class ri extends sM{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Bd*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Sh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bd*2*Math.atan(Math.tan(Sh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Rr.x,Rr.y).multiplyScalar(-e/Rr.z),Rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Rr.x,Rr.y).multiplyScalar(-e/Rr.z)}getViewSize(e,n){return this.getViewBounds(e,xg,Mg),n.subVectors(Mg,xg)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Sh*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,n-=a.offsetY*i/l,r*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class Ew extends rM{constructor(){super(new ri(90,1,.5,500)),this.isPointLightShadow=!0}}class mm extends Hu{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Ew}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class gm extends sM{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+n,c=r-n;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class Tw extends rM{constructor(){super(new gm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Gd extends Hu{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new Tw}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const Ys=-90,qs=1;class Vd extends hn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new ri(Ys,qs,e,n);r.layers=this.layers,this.add(r);const s=new ri(Ys,qs,e,n);s.layers=this.layers,this.add(s);const a=new ri(Ys,qs,e,n);a.layers=this.layers,this.add(a);const o=new ri(Ys,qs,e,n);o.layers=this.layers,this.add(o);const c=new ri(Ys,qs,e,n);c.layers=this.layers,this.add(c);const l=new ri(Ys,qs,e,n);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,c]=n;for(const l of n)this.remove(l);if(e===Di)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===$o)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of n)this.add(l),l.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,h]=this.children,p=e.getRenderTarget(),m=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),u=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,h),e.setRenderTarget(p,m,f),e.xr.enabled=u,i.texture.needsPMREMUpdate=!0}}class Aw extends ri{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class bw{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Rw.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Rw(){this._document.hidden===!1&&this.reset()}function yg(t,e,n,i){const r=Cw(i);switch(n){case Ox:return t*e;case nm:return t*e/r.components*r.byteLength;case im:return t*e/r.components*r.byteLength;case Rs:return t*e*2/r.components*r.byteLength;case rm:return t*e*2/r.components*r.byteLength;case zx:return t*e*3/r.components*r.byteLength;case Yi:return t*e*4/r.components*r.byteLength;case sm:return t*e*4/r.components*r.byteLength;case wc:case Ec:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Tc:case Ac:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case hd:case dd:return Math.max(t,16)*Math.max(e,8)/4;case ud:case fd:return Math.max(t,8)*Math.max(e,8)/2;case pd:case md:case vd:case _d:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case gd:case au:case xd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Md:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case yd:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Sd:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case wd:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Ed:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Td:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Ad:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case bd:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Rd:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Cd:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Pd:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Ld:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Id:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Dd:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Nd:case Ud:case Fd:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Od:case zd:return Math.ceil(t/4)*Math.ceil(e/4)*8;case ou:case kd:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Cw(t){switch(t){case si:case Dx:return{byteLength:1,components:1};case qo:case Nx:case On:return{byteLength:2,components:1};case em:case tm:return{byteLength:2,components:4};case Ki:case jp:case Ii:return{byteLength:4,components:1};case Ux:case Fx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yp}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function aM(){let t=null,e=!1,n=null,i=null;function r(s,a){i=t.requestAnimationFrame(r),n(s,a)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function Pw(t){const e=new WeakMap;function n(o,c){const l=o.array,h=o.usage,p=l.byteLength,m=t.createBuffer();t.bindBuffer(c,m),t.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=t.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=t.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=t.HALF_FLOAT:f=t.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=t.SHORT;else if(l instanceof Uint32Array)f=t.UNSIGNED_INT;else if(l instanceof Int32Array)f=t.INT;else if(l instanceof Int8Array)f=t.BYTE;else if(l instanceof Uint8Array)f=t.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:m,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,c,l){const h=c.array,p=c.updateRanges;if(t.bindBuffer(l,o),p.length===0)t.bufferSubData(l,0,h);else{p.sort((f,u)=>f.start-u.start);let m=0;for(let f=1;f<p.length;f++){const u=p[m],x=p[f];x.start<=u.start+u.count+1?u.count=Math.max(u.count,x.start+x.count-u.start):(++m,p[m]=x)}p.length=m+1;for(let f=0,u=p.length;f<u;f++){const x=p[f];t.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(t.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,n(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var Lw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Iw=`#ifdef USE_ALPHAHASH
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
#endif`,Dw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Uw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ow=`#ifdef USE_AOMAP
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
#endif`,zw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kw=`#ifdef USE_BATCHING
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
#endif`,Bw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ww=`#ifdef USE_IRIDESCENCE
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
#endif`,Xw=`#ifdef USE_BUMPMAP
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
#endif`,Yw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$w=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Qw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Jw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,eE=`#define PI 3.141592653589793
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
} // validated`,tE=`vec3 transformedNormal = objectNormal;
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
#endif`,nE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,iE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,aE="gl_FragColor = linearToOutputTexel( gl_FragColor );",oE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lE=`#ifdef USE_ENVMAP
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
#endif`,cE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,uE=`#ifdef USE_ENVMAP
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
#endif`,hE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fE=`#ifdef USE_ENVMAP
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
#endif`,dE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vE=`#ifdef USE_GRADIENTMAP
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
}`,_E=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ME=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yE=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,SE=`#ifdef USE_ENVMAP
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
#endif`,wE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,EE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,TE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,AE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bE=`PhysicalMaterial material;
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
#endif`,RE=`uniform sampler2D dfgLUT;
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
}`,CE=`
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
#endif`,PE=`#if defined( RE_IndirectDiffuse )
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
#endif`,LE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,IE=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,DE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,NE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,UE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,FE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,OE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,BE=`#if defined( USE_POINTS_UV )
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
#endif`,HE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,GE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,VE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,WE=`#if defined( USE_MORPHCOLORS )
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
#endif`,XE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,YE=`#ifdef USE_MORPHTARGETS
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
#endif`,qE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$E=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,KE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ZE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,QE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,JE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jE=`#ifdef USE_NORMALMAP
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
#endif`,eT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,aT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,oT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,uT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mT=`float getShadowMask() {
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
}`,gT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vT=`#ifdef USE_SKINNING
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
#endif`,_T=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xT=`#ifdef USE_SKINNING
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
#endif`,MT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ST=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ET=`#ifdef USE_TRANSMISSION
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
#endif`,TT=`#ifdef USE_TRANSMISSION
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
#endif`,AT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,RT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,CT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const PT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,LT=`uniform sampler2D t2D;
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
}`,IT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,DT=`uniform float backgroundBlurriness;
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
}`,NT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,UT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,FT=`#include <common>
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
}`,OT=`#if DEPTH_PACKING == 3200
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
}`,zT=`#define DISTANCE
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
}`,kT=`#define DISTANCE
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
}`,BT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,HT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,GT=`uniform float scale;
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
}`,VT=`uniform vec3 diffuse;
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
}`,WT=`#include <common>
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
}`,XT=`uniform vec3 diffuse;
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
}`,YT=`#define LAMBERT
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
}`,qT=`#define LAMBERT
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
}`,$T=`#define MATCAP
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
}`,KT=`#define MATCAP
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
}`,ZT=`#define NORMAL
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
}`,QT=`#define NORMAL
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
}`,JT=`#define PHONG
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
}`,jT=`#define PHONG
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
}`,e2=`#define STANDARD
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
}`,t2=`#define STANDARD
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
}`,n2=`#define TOON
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
}`,i2=`#define TOON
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
}`,r2=`uniform float size;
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
}`,s2=`uniform vec3 diffuse;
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
}`,a2=`#include <common>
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
}`,o2=`uniform vec3 color;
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
}`,l2=`uniform float rotation;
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
}`,c2=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:Lw,alphahash_pars_fragment:Iw,alphamap_fragment:Dw,alphamap_pars_fragment:Nw,alphatest_fragment:Uw,alphatest_pars_fragment:Fw,aomap_fragment:Ow,aomap_pars_fragment:zw,batching_pars_vertex:kw,batching_vertex:Bw,begin_vertex:Hw,beginnormal_vertex:Gw,bsdfs:Vw,iridescence_fragment:Ww,bumpmap_pars_fragment:Xw,clipping_planes_fragment:Yw,clipping_planes_pars_fragment:qw,clipping_planes_pars_vertex:$w,clipping_planes_vertex:Kw,color_fragment:Zw,color_pars_fragment:Qw,color_pars_vertex:Jw,color_vertex:jw,common:eE,defaultnormal_vertex:tE,displacementmap_pars_vertex:nE,displacementmap_vertex:iE,emissivemap_fragment:rE,emissivemap_pars_fragment:sE,colorspace_fragment:aE,colorspace_pars_fragment:oE,envmap_fragment:lE,envmap_common_pars_fragment:cE,envmap_pars_fragment:uE,envmap_pars_vertex:hE,envmap_physical_pars_fragment:SE,envmap_vertex:fE,fog_vertex:dE,fog_pars_vertex:pE,fog_fragment:mE,fog_pars_fragment:gE,gradientmap_pars_fragment:vE,lightmap_pars_fragment:_E,lights_lambert_fragment:xE,lights_lambert_pars_fragment:ME,lights_pars_begin:yE,lights_toon_fragment:wE,lights_toon_pars_fragment:EE,lights_phong_fragment:TE,lights_phong_pars_fragment:AE,lights_physical_fragment:bE,lights_physical_pars_fragment:RE,lights_fragment_begin:CE,lights_fragment_maps:PE,lights_fragment_end:LE,lightprobes_pars_fragment:IE,logdepthbuf_fragment:DE,logdepthbuf_pars_fragment:NE,logdepthbuf_pars_vertex:UE,logdepthbuf_vertex:FE,map_fragment:OE,map_pars_fragment:zE,map_particle_fragment:kE,map_particle_pars_fragment:BE,metalnessmap_fragment:HE,metalnessmap_pars_fragment:GE,morphinstance_vertex:VE,morphcolor_vertex:WE,morphnormal_vertex:XE,morphtarget_pars_vertex:YE,morphtarget_vertex:qE,normal_fragment_begin:$E,normal_fragment_maps:KE,normal_pars_fragment:ZE,normal_pars_vertex:QE,normal_vertex:JE,normalmap_pars_fragment:jE,clearcoat_normal_fragment_begin:eT,clearcoat_normal_fragment_maps:tT,clearcoat_pars_fragment:nT,iridescence_pars_fragment:iT,opaque_fragment:rT,packing:sT,premultiplied_alpha_fragment:aT,project_vertex:oT,dithering_fragment:lT,dithering_pars_fragment:cT,roughnessmap_fragment:uT,roughnessmap_pars_fragment:hT,shadowmap_pars_fragment:fT,shadowmap_pars_vertex:dT,shadowmap_vertex:pT,shadowmask_pars_fragment:mT,skinbase_vertex:gT,skinning_pars_vertex:vT,skinning_vertex:_T,skinnormal_vertex:xT,specularmap_fragment:MT,specularmap_pars_fragment:yT,tonemapping_fragment:ST,tonemapping_pars_fragment:wT,transmission_fragment:ET,transmission_pars_fragment:TT,uv_pars_fragment:AT,uv_pars_vertex:bT,uv_vertex:RT,worldpos_vertex:CT,background_vert:PT,background_frag:LT,backgroundCube_vert:IT,backgroundCube_frag:DT,cube_vert:NT,cube_frag:UT,depth_vert:FT,depth_frag:OT,distance_vert:zT,distance_frag:kT,equirect_vert:BT,equirect_frag:HT,linedashed_vert:GT,linedashed_frag:VT,meshbasic_vert:WT,meshbasic_frag:XT,meshlambert_vert:YT,meshlambert_frag:qT,meshmatcap_vert:$T,meshmatcap_frag:KT,meshnormal_vert:ZT,meshnormal_frag:QT,meshphong_vert:JT,meshphong_frag:jT,meshphysical_vert:e2,meshphysical_frag:t2,meshtoon_vert:n2,meshtoon_frag:i2,points_vert:r2,points_frag:s2,shadow_vert:a2,shadow_frag:o2,sprite_vert:l2,sprite_frag:c2},Ne={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Vi={basic:{uniforms:Dn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:Dn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:Dn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:Dn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:Dn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Ue(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:Dn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:Dn([Ne.points,Ne.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:Dn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:Dn([Ne.common,Ne.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:Dn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:Dn([Ne.sprite,Ne.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:Dn([Ne.common,Ne.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:Dn([Ne.lights,Ne.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Vi.physical={uniforms:Dn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};const Kl={r:0,b:0,g:0},u2=new ft,oM=new et;oM.set(-1,0,0,0,1,0,0,0,1);function h2(t,e,n,i,r,s){const a=new Ue(0);let o=r===!0?0:1,c,l,h=null,p=0,m=null;function f(g){let M=g.isScene===!0?g.background:null;if(M&&M.isTexture){const y=g.backgroundBlurriness>0;M=e.get(M,y)}return M}function u(g){let M=!1;const y=f(g);y===null?v(a,o):y&&y.isColor&&(v(y,1),M=!0);const E=t.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function x(g,M){const y=f(M);y&&y.isCubeTexture?(l===void 0&&(l=new dt(new ka(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:Da(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(u2.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(oM),l.material.toneMapped=ht.getTransfer(y.colorSpace)!==yt,(h!==y||p!==y.version||m!==t.toneMapping)&&(l.material.needsUpdate=!0,h=y,p=y.version,m=t.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new dt(new Cs(2,2),new gn({name:"BackgroundMaterial",uniforms:Da(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ht.getTransfer(y.colorSpace)!==yt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||p!==y.version||m!==t.toneMapping)&&(c.material.needsUpdate=!0,h=y,p=y.version,m=t.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function v(g,M){g.getRGB(Kl,tM(t)),n.buffers.color.setClear(Kl.r,Kl.g,Kl.b,M,s)}function d(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(g,M=1){a.set(g),o=M,v(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(g){o=g,v(a,o)},render:u,addToRenderList:x,dispose:d}}function f2(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=m(null);let s=r,a=!1;function o(P,D,k,I,F){let X=!1;const U=p(P,I,k,D);s!==U&&(s=U,l(s.object)),X=f(P,I,k,F),X&&u(P,I,k,F),F!==null&&e.update(F,t.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,y(P,D,k,I),F!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function c(){return t.createVertexArray()}function l(P){return t.bindVertexArray(P)}function h(P){return t.deleteVertexArray(P)}function p(P,D,k,I){const F=I.wireframe===!0;let X=i[D.id];X===void 0&&(X={},i[D.id]=X);const U=P.isInstancedMesh===!0?P.id:0;let z=X[U];z===void 0&&(z={},X[U]=z);let N=z[k.id];N===void 0&&(N={},z[k.id]=N);let W=N[F];return W===void 0&&(W=m(c()),N[F]=W),W}function m(P){const D=[],k=[],I=[];for(let F=0;F<n;F++)D[F]=0,k[F]=0,I[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:k,attributeDivisors:I,object:P,attributes:{},index:null}}function f(P,D,k,I){const F=s.attributes,X=D.attributes;let U=0;const z=k.getAttributes();for(const N in z)if(z[N].location>=0){const Q=F[N];let pe=X[N];if(pe===void 0&&(N==="instanceMatrix"&&P.instanceMatrix&&(pe=P.instanceMatrix),N==="instanceColor"&&P.instanceColor&&(pe=P.instanceColor)),Q===void 0||Q.attribute!==pe||pe&&Q.data!==pe.data)return!0;U++}return s.attributesNum!==U||s.index!==I}function u(P,D,k,I){const F={},X=D.attributes;let U=0;const z=k.getAttributes();for(const N in z)if(z[N].location>=0){let Q=X[N];Q===void 0&&(N==="instanceMatrix"&&P.instanceMatrix&&(Q=P.instanceMatrix),N==="instanceColor"&&P.instanceColor&&(Q=P.instanceColor));const pe={};pe.attribute=Q,Q&&Q.data&&(pe.data=Q.data),F[N]=pe,U++}s.attributes=F,s.attributesNum=U,s.index=I}function x(){const P=s.newAttributes;for(let D=0,k=P.length;D<k;D++)P[D]=0}function v(P){d(P,0)}function d(P,D){const k=s.newAttributes,I=s.enabledAttributes,F=s.attributeDivisors;k[P]=1,I[P]===0&&(t.enableVertexAttribArray(P),I[P]=1),F[P]!==D&&(t.vertexAttribDivisor(P,D),F[P]=D)}function g(){const P=s.newAttributes,D=s.enabledAttributes;for(let k=0,I=D.length;k<I;k++)D[k]!==P[k]&&(t.disableVertexAttribArray(k),D[k]=0)}function M(P,D,k,I,F,X,U){U===!0?t.vertexAttribIPointer(P,D,k,F,X):t.vertexAttribPointer(P,D,k,I,F,X)}function y(P,D,k,I){x();const F=I.attributes,X=k.getAttributes(),U=D.defaultAttributeValues;for(const z in X){const N=X[z];if(N.location>=0){let W=F[z];if(W===void 0&&(z==="instanceMatrix"&&P.instanceMatrix&&(W=P.instanceMatrix),z==="instanceColor"&&P.instanceColor&&(W=P.instanceColor)),W!==void 0){const Q=W.normalized,pe=W.itemSize,Be=e.get(W);if(Be===void 0)continue;const J=Be.buffer,_e=Be.type,Te=Be.bytesPerElement,fe=_e===t.INT||_e===t.UNSIGNED_INT||W.gpuType===jp;if(W.isInterleavedBufferAttribute){const ie=W.data,j=ie.isInterleavedBuffer===!0?ie.stride:ie.itemSize,ge=W.offset;if(ie.isInstancedInterleavedBuffer||ie.isInstancedBufferAttribute){for(let Me=0;Me<N.locationSize;Me++)d(N.location+Me,ie.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Me=0;Me<N.locationSize;Me++)v(N.location+Me);t.bindBuffer(t.ARRAY_BUFFER,J);for(let Me=0;Me<N.locationSize;Me++)M(N.location+Me,pe/N.locationSize,_e,Q,j*Te,(ge+pe/N.locationSize*Me)*Te,fe)}else{if(W.isInstancedBufferAttribute){for(let ie=0;ie<N.locationSize;ie++)d(N.location+ie,W.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ie=0;ie<N.locationSize;ie++)v(N.location+ie);t.bindBuffer(t.ARRAY_BUFFER,J);for(let ie=0;ie<N.locationSize;ie++)M(N.location+ie,pe/N.locationSize,_e,Q,pe*Te,pe/N.locationSize*ie*Te,fe)}}else if(U!==void 0){const Q=U[z];if(Q!==void 0)switch(Q.length){case 2:t.vertexAttrib2fv(N.location,Q);break;case 3:t.vertexAttrib3fv(N.location,Q);break;case 4:t.vertexAttrib4fv(N.location,Q);break;default:t.vertexAttrib1fv(N.location,Q)}}}}g()}function E(){C();for(const P in i){const D=i[P];for(const k in D){const I=D[k];for(const F in I){const X=I[F];for(const U in X)h(X[U].object),delete X[U];delete I[F]}}delete i[P]}}function w(P){if(i[P.id]===void 0)return;const D=i[P.id];for(const k in D){const I=D[k];for(const F in I){const X=I[F];for(const U in X)h(X[U].object),delete X[U];delete I[F]}}delete i[P.id]}function _(P){for(const D in i){const k=i[D];for(const I in k){const F=k[I];if(F[P.id]===void 0)continue;const X=F[P.id];for(const U in X)h(X[U].object),delete X[U];delete F[P.id]}}}function S(P){for(const D in i){const k=i[D],I=P.isInstancedMesh===!0?P.id:0,F=k[I];if(F!==void 0){for(const X in F){const U=F[X];for(const z in U)h(U[z].object),delete U[z];delete F[X]}delete k[I],Object.keys(k).length===0&&delete i[D]}}}function C(){b(),a=!0,s!==r&&(s=r,l(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:C,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:v,disableUnusedAttributes:g}}function d2(t,e,n){let i;function r(c){i=c}function s(c,l){t.drawArrays(i,c,l),n.update(l,i,1)}function a(c,l,h){h!==0&&(t.drawArraysInstanced(i,c,l,h),n.update(l,i,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let m=0;for(let f=0;f<h;f++)m+=l[f];n.update(m,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function p2(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(_){return!(_!==Yi&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const S=_===On&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==si&&_!==Ii&&!S&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=n.precision!==void 0?n.precision:"highp";const h=c(l);h!==l&&(je("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const p=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.logarithmicDepthBuffer===!0&&p===!1;n.reversedDepthBuffer===!0&&p===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&p===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),u=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_TEXTURE_SIZE),v=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),d=t.getParameter(t.MAX_VERTEX_ATTRIBS),g=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),M=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),E=t.getParameter(t.MAX_SAMPLES),w=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:m,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:u,maxTextureSize:x,maxCubemapSize:v,maxAttributes:d,maxVertexUniforms:g,maxVaryings:M,maxFragmentUniforms:y,maxSamples:E,samples:w}}function m2(t){const e=this;let n=null,i=0,r=!1,s=!1;const a=new Lr,o=new et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,m){const f=p.length!==0||m||i!==0||r;return r=m,i=p.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,m){n=h(p,m,0)},this.setState=function(p,m,f){const u=p.clippingPlanes,x=p.clipIntersection,v=p.clipShadows,d=t.get(p);if(!r||u===null||u.length===0||s&&!v)s?h(null):l();else{const g=s?0:i,M=g*4;let y=d.clippingState||null;c.value=y,y=h(u,m,M,f);for(let E=0;E!==M;++E)y[E]=n[E];d.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=g}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(p,m,f,u){const x=p!==null?p.length:0;let v=null;if(x!==0){if(v=c.value,u!==!0||v===null){const d=f+x*4,g=m.matrixWorldInverse;o.getNormalMatrix(g),(v===null||v.length<d)&&(v=new Float32Array(d));for(let M=0,y=f;M!==x;++M,y+=4)a.copy(p[M]).applyMatrix4(g,o),a.normal.toArray(v,y),v[y+3]=a.constant}c.value=v,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,v}}class vm extends zn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Qx(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ka(5,5,5),s=new gn({name:"CubemapFromEquirect",uniforms:Da(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Fn,blending:ys});s.uniforms.tEquirect.value=n;const a=new dt(r,s),o=n.minFilter;return n.minFilter===zr&&(n.minFilter=Wn),new Vd(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}}const Sg=256,g2=3,v2=20,lM=256,cM=16,_2=3,x2=new G,M2=new Ue;class Jo{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Vd(1,10,null),this._boxMesh=new dt(new ka(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:a=256,position:o=x2}=s,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),h=this._getSourceTarget(!0);n>0&&(h.texture.mipmapsAutoUpdate=!1);const p=c.autoClear,m=c.autoClearColor,f=c.autoClearDepth,u=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(M2));const v=new Vd(i,r,h);return v.position.copy(o),v.update(c,e),c.autoClear=p,c.autoClearColor=m,c.autoClearDepth=f,c.autoClearStencil=u,e.background=x,n>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,n)),this._applyPMREM(l),l}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(Sg,WS(e))}_fromTexture(e,n){e.mapping===Ca||e.mapping===Xo?this._setSize(e.image.length===0?Sg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=wg(e,!1,!1),i=Math.log2(e)-g2;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=wg(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const a=e.width>>n;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===Ca||e.mapping===Xo?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tg()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Eg()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=y2(),this._integrationMaterial=S2());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/cM);for(let a=0;a<=i;a++){const o=Jo.lodToRoughness(a,i);if(a>i-_2)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const c=o>0?Math.log2(n)+.5*Math.log2(6/(lM*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=w2());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function wg(t,e,n){return new vm(t,{minFilter:zr,generateMipmaps:e,type:On,colorSpace:lu,depthBuffer:n})}function al(t,e,n){return new gn({name:t,uniforms:e,vertexShader:st.cube_vert,fragmentShader:n,side:Fn,blending:ys,depthTest:!1,depthWrite:!1})}function y2(){return al("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lM}u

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
	`)}function S2(){return al("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cM}},`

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
	`)}function w2(){return al("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${v2}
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
	`)}function Eg(){return al("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Tg(){return al("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function E2(t){let e=new WeakMap,n=new WeakMap,i=null;function r(m,f=!1){return m==null?null:f?a(m):s(m)}function s(m){if(m&&m.isTexture){const f=m.mapping;if(f===_h||f===xh)if(e.has(m)){const u=e.get(m).texture;return o(u,m.mapping)}else{const u=m.image;if(u&&u.height>0){const x=new vm(u.height);return x.fromEquirectangularTexture(t,m),e.set(m,x),m.addEventListener("dispose",l),o(x.texture,m.mapping)}else return null}}return m}function a(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){const f=m.mapping,u=f===_h||f===xh,x=f===Ca||f===Xo;if(u||x){let v=n.get(m);const d=v!==void 0?v.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==d)return i===null&&(i=new Jo(t)),v=u?i.fromEquirectangular(m,v):i.fromCubemap(m,v),v.texture.pmremVersion=m.pmremVersion,n.set(m,v),v.texture;if(v!==void 0)return v.texture;{const g=m.image;return u&&g&&g.height>0||x&&g&&c(g)?(i===null&&(i=new Jo(t)),v=u?i.fromEquirectangular(m):i.fromCubemap(m),v.texture.pmremVersion=m.pmremVersion,n.set(m,v),m.addEventListener("dispose",h),v.texture):null}}}return m}function o(m,f){return f===_h?m.mapping=Ca:f===xh&&(m.mapping=Xo),m}function c(m){let f=0;const u=6;for(let x=0;x<u;x++)m[x]!==void 0&&f++;return f===u}function l(m){const f=m.target;f.removeEventListener("dispose",l);const u=e.get(f);u!==void 0&&(e.delete(f),u.dispose())}function h(m){const f=m.target;f.removeEventListener("dispose",h);const u=n.get(f);u!==void 0&&(n.delete(f),u.dispose())}function p(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:p}}function T2(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Rc("WebGLRenderer: "+i+" extension not supported."),r}}}function A2(t,e,n,i){const r={},s=new WeakMap,a=new FinalizationRegistry(u=>delete r[u]);function o(u){c(u.target)}function c(u){u.index!==null&&e.remove(u.index);for(const v in u.attributes)e.remove(u.attributes[v]);u.removeEventListener("dispose",o),delete r[u.id],a.unregister(u);const x=s.get(u);x&&(e.remove(x),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,n.memory.geometries--}function l(u,x){return r[x.id]!==void 0||(x.addEventListener("dispose",o),r[x.id]=new WeakRef(x),a.register(x,x.id,x),n.memory.geometries++),x}function h(u){const x=u.attributes;for(const v in x)e.update(x[v],t.ARRAY_BUFFER)}function p(u){const x=u.index,v=u.attributes.position;let d=0;if(v===void 0)return;const g=x!==null?x.array.length:v.array.length/3-1,M=v.count>=65535?qx:Yx,y=new M(Math.ceil(g/3)*6,1),E=y.array;if(x!==null){const _=x.array;d=x.version;for(let S=0,C=0;S<g;S+=3){const b=_[S+0],P=_[S+1],D=_[S+2];E[C++]=b,E[C++]=P,E[C++]=P,E[C++]=D,E[C++]=D,E[C++]=b}}else{d=v.version;for(let _=0,S=0;_<g;_+=3){const C=_+0,b=_+1,P=_+2;E[S++]=C,E[S++]=b,E[S++]=b,E[S++]=P,E[S++]=P,E[S++]=C}}y.version=d;const w=s.get(u);w&&e.remove(w),s.set(u,y)}function m(u){const x=s.get(u);if(x){const v=u.index;v!==null&&x.version<v.version&&p(u)}else p(u);return s.get(u)}function f(){for(const u in r){const x=r[u].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:m,dispose:f}}function b2(t,e,n){let i;function r(p){i=p}let s,a;function o(p){s=p.type,a=p.bytesPerElement}function c(p,m){t.drawElements(i,m,s,p*a),n.update(m,i,1)}function l(p,m,f){f!==0&&(t.drawElementsInstanced(i,m,s,p*a,f),n.update(m,i,f))}function h(p,m,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,p,0,f);let x=0;for(let v=0;v<f;v++)x+=m[v];n.update(x,i,1)}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function R2(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(s/3);break;case t.LINES:n.lines+=o*(s/2);break;case t.LINE_STRIP:n.lines+=o*(s-1);break;case t.LINE_LOOP:n.lines+=o*s;break;case t.POINTS:n.points+=o*s;break;default:Mt("WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function C2(t,e,n){const i=new WeakMap,r=new zt;function s(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0;let m=i.get(o);if(m===void 0||m.count!==p){let b=function(){S.dispose(),i.delete(o),o.removeEventListener("dispose",b)};var f=b;m!==void 0&&m.texture.dispose();const u=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let y=0;u===!0&&(y=1),x===!0&&(y=2),v===!0&&(y=3);let E=o.attributes.position.count*y,w=1;E>e.maxTextureSize&&(w=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const _=new Float32Array(E*w*4*p),S=new Vx(_,E,w,p);S.type=Ii,S.needsUpdate=!0;const C=y*4;for(let P=0;P<p;P++){const D=d[P],k=g[P],I=M[P],F=E*w*4*P;for(let X=0;X<D.count;X++){const U=X*C;u===!0&&(r.fromBufferAttribute(D,X),_[F+U+0]=r.x,_[F+U+1]=r.y,_[F+U+2]=r.z,_[F+U+3]=0),x===!0&&(r.fromBufferAttribute(k,X),_[F+U+4]=r.x,_[F+U+5]=r.y,_[F+U+6]=r.z,_[F+U+7]=0),v===!0&&(r.fromBufferAttribute(I,X),_[F+U+8]=r.x,_[F+U+9]=r.y,_[F+U+10]=r.z,_[F+U+11]=I.itemSize===4?r.w:1)}}m={count:p,texture:S,size:new Ce(E,w)},i.set(o,m),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let u=0;for(let v=0;v<l.length;v++)u+=l[v];const x=o.morphTargetsRelative?1:1-u;c.getUniforms().setValue(t,"morphTargetBaseInfluence",x),c.getUniforms().setValue(t,"morphTargetInfluences",l)}c.getUniforms().setValue(t,"morphTargetsTexture",m.texture,n),c.getUniforms().setValue(t,"morphTargetsTextureSize",m.size)}return{update:s}}function P2(t,e,n,i,r){let s=new WeakMap;function a(l){const h=r.render.frame,p=l.geometry,m=e.get(l,p);if(s.get(m)!==h&&(e.update(m),s.set(m,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==h&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return m}function o(){s=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:a,dispose:o}}const L2={[qp]:"LINEAR_TONE_MAPPING",[$p]:"REINHARD_TONE_MAPPING",[Kp]:"CINEON_TONE_MAPPING",[Fu]:"ACES_FILMIC_TONE_MAPPING",[Qp]:"AGX_TONE_MAPPING",[Jp]:"NEUTRAL_TONE_MAPPING",[Zp]:"CUSTOM_TONE_MAPPING"};function I2(t,e,n,i,r,s){const a=new zn(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const h=new Tt;h.setAttribute("position",new it([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new it([0,2,0,0,2,0],2));const p=new nM({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new dt(h,p),f=new gm(-1,1,1,-1,0,1);let u=null,x=null,v=!1,d,g=null,M=[],y=!1;this.setSize=function(E,w){a.setSize(E,w),o!==null&&o.setSize(E,w),c!==null&&c.setSize(E,w);for(let _=0;_<M.length;_++){const S=M[_];S.setSize&&S.setSize(E,w)}},this.setEffects=function(E){M=E,y=M.length>0&&M[0].isRenderPass===!0;const w=a.width,_=a.height;M.length>0&&o===null&&(o=new zn(w,_,{type:On,depthBuffer:!1,stencilBuffer:!1}),c=new zn(w,_,{type:On,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&M.some(C=>C.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&l===null&&(l=new Ia(w,_),s===!0&&(l.format=kr,l.type=Pa)),a.dispose(),a.depthTexture=S?l:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let C=0;C<M.length;C++){const b=M[C];b.setSize&&b.setSize(w,_),S&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(l)}},this.begin=function(E,w){if(v||E.toneMapping===fr&&M.length===0)return!1;if(g=w,w!==null){const _=w.width,S=w.height;(a.width!==_||a.height!==S)&&this.setSize(_,S)}return y===!1&&E.setRenderTarget(a),d=E.toneMapping,E.toneMapping=fr,!0},this.hasRenderPass=function(){return y},this.end=function(E,w){E.toneMapping=d,v=!0;let _=a,S=o;for(let C=0;C<M.length;C++){const b=M[C];b.enabled!==!1&&(b.render(E,S,_,w),b.needsSwap!==!1&&(_=S,S=S===o?c:o))}if(u!==E.outputColorSpace||x!==E.toneMapping){u=E.outputColorSpace,x=E.toneMapping,p.defines={},ht.getTransfer(u)===yt&&(p.defines.SRGB_TRANSFER="");const C=L2[x];C&&(p.defines[C]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(g),E.render(m,f),g=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),p.dispose()}}const uM=new _n,hM=new Ia(1,1),fM=new jx(1),dM=new Vx,pM=new JS,mM=new Qx,Ag=[],bg=[],Rg=new Float32Array(16),Cg=new Float32Array(9),Pg=new Float32Array(4);function Ba(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=Ag[r];if(s===void 0&&(s=new Float32Array(r),Ag[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function nn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function rn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Gu(t,e){let n=bg[e];n===void 0&&(n=new Int32Array(e),bg[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function D2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function N2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(nn(n,e))return;t.uniform2fv(this.addr,e),rn(n,e)}}function U2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(nn(n,e))return;t.uniform3fv(this.addr,e),rn(n,e)}}function F2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(nn(n,e))return;t.uniform4fv(this.addr,e),rn(n,e)}}function O2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(nn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),rn(n,e)}else{if(nn(n,i))return;Pg.set(i),t.uniformMatrix2fv(this.addr,!1,Pg),rn(n,i)}}function z2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(nn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),rn(n,e)}else{if(nn(n,i))return;Cg.set(i),t.uniformMatrix3fv(this.addr,!1,Cg),rn(n,i)}}function k2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(nn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),rn(n,e)}else{if(nn(n,i))return;Rg.set(i),t.uniformMatrix4fv(this.addr,!1,Rg),rn(n,i)}}function B2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function H2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(nn(n,e))return;t.uniform2iv(this.addr,e),rn(n,e)}}function G2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(nn(n,e))return;t.uniform3iv(this.addr,e),rn(n,e)}}function V2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(nn(n,e))return;t.uniform4iv(this.addr,e),rn(n,e)}}function W2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function X2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(nn(n,e))return;t.uniform2uiv(this.addr,e),rn(n,e)}}function Y2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(nn(n,e))return;t.uniform3uiv(this.addr,e),rn(n,e)}}function q2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(nn(n,e))return;t.uniform4uiv(this.addr,e),rn(n,e)}}function Vu(t){return t.version===0&&(t.compareFunction=Hx,t.needsUpdate=!0),t}function $2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=Vu(hM):s=uM,n.setTexture2D(e||s,r)}function K2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||pM,r)}function Z2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=Vu(fM):s=mM,n.setTextureCube(e||s,r)}function Q2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||dM,r)}function J2(t){switch(t){case 5126:return D2;case 35664:return N2;case 35665:return U2;case 35666:return F2;case 35674:return O2;case 35675:return z2;case 35676:return k2;case 5124:case 35670:return B2;case 35667:case 35671:return H2;case 35668:case 35672:return G2;case 35669:case 35673:return V2;case 5125:return W2;case 36294:return X2;case 36295:return Y2;case 36296:return q2;case 35678:case 36198:case 36298:case 36306:case 35682:return $2;case 35679:case 36299:case 36307:return K2;case 35680:case 36300:case 36308:case 36293:return Z2;case 36289:case 36303:case 36311:case 36292:return Q2}}function j2(t,e){t.uniform1fv(this.addr,e)}function eA(t,e){const n=Ba(e,this.size,2);t.uniform2fv(this.addr,n)}function tA(t,e){const n=Ba(e,this.size,3);t.uniform3fv(this.addr,n)}function nA(t,e){const n=Ba(e,this.size,4);t.uniform4fv(this.addr,n)}function iA(t,e){const n=Ba(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function rA(t,e){const n=Ba(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function sA(t,e){const n=Ba(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function aA(t,e){t.uniform1iv(this.addr,e)}function oA(t,e){t.uniform2iv(this.addr,e)}function lA(t,e){t.uniform3iv(this.addr,e)}function cA(t,e){t.uniform4iv(this.addr,e)}function uA(t,e){t.uniform1uiv(this.addr,e)}function hA(t,e){t.uniform2uiv(this.addr,e)}function fA(t,e){t.uniform3uiv(this.addr,e)}function dA(t,e){t.uniform4uiv(this.addr,e)}function pA(t,e,n){const i=this.cache,r=e.length,s=Gu(n,r);nn(i,s)||(t.uniform1iv(this.addr,s),rn(i,s));let a;this.type===t.SAMPLER_2D_SHADOW?a=Vu(hM):a=uM;for(let o=0;o!==r;++o)n.setTexture2D(e[o]||a,s[o])}function mA(t,e,n){const i=this.cache,r=e.length,s=Gu(n,r);nn(i,s)||(t.uniform1iv(this.addr,s),rn(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||pM,s[a])}function gA(t,e,n){const i=this.cache,r=e.length,s=Gu(n,r);nn(i,s)||(t.uniform1iv(this.addr,s),rn(i,s));let a;this.type===t.SAMPLER_CUBE_SHADOW?a=Vu(fM):a=mM;for(let o=0;o!==r;++o)n.setTextureCube(e[o]||a,s[o])}function vA(t,e,n){const i=this.cache,r=e.length,s=Gu(n,r);nn(i,s)||(t.uniform1iv(this.addr,s),rn(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||dM,s[a])}function _A(t){switch(t){case 5126:return j2;case 35664:return eA;case 35665:return tA;case 35666:return nA;case 35674:return iA;case 35675:return rA;case 35676:return sA;case 5124:case 35670:return aA;case 35667:case 35671:return oA;case 35668:case 35672:return lA;case 35669:case 35673:return cA;case 5125:return uA;case 36294:return hA;case 36295:return fA;case 36296:return dA;case 35678:case 36198:case 36298:case 36306:case 35682:return pA;case 35679:case 36299:case 36307:return mA;case 35680:case 36300:case 36308:case 36293:return gA;case 36289:case 36303:case 36311:case 36292:return vA}}class xA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=J2(n.type)}}class MA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=_A(n.type)}}class yA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,n[o.id],i)}}}const $h=/(\w+)(\])?(\[|\.)?/g;function Lg(t,e){t.seq.push(e),t.map[e.id]=e}function SA(t,e,n){const i=t.name,r=i.length;for($h.lastIndex=0;;){const s=$h.exec(i),a=$h.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){Lg(n,l===void 0?new xA(o,t,e):new MA(o,t,e));break}else{let p=n.map[o];p===void 0&&(p=new yA(o),Lg(n,p)),n=p}}}class Cc{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(n,a),c=e.getUniformLocation(n,o.name);SA(o,c,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){const o=n[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in n&&i.push(a)}return i}}function Ig(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const wA=37297;let EA=0;function TA(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}const Dg=new et;function AA(t){ht._getMatrix(Dg,ht.workingColorSpace,t);const e=`mat3( ${Dg.elements.map(n=>n.toFixed(4))} )`;switch(ht.getTransfer(t)){case cu:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Ng(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return n.toUpperCase()+`

`+s+`

`+TA(t.getShaderSource(e),o)}else return s}function bA(t,e){const n=AA(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const RA={[qp]:"Linear",[$p]:"Reinhard",[Kp]:"Cineon",[Fu]:"ACESFilmic",[Qp]:"AgX",[Jp]:"Neutral",[Zp]:"Custom"};function CA(t,e){const n=RA[e];return n===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Zl=new G;function PA(){ht.getLuminanceCoefficients(Zl);const t=Zl.x.toFixed(4),e=Zl.y.toFixed(4),n=Zl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function LA(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(po).join(`
`)}function IA(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function DA(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),a=s.name;let o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),n[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function po(t){return t!==""}function Ug(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Fg(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const NA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wd(t){return t.replace(NA,UA)}function UA(t,e){const n=st[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Wd(n)}const FA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Og(t){return t.replace(FA,OA)}function OA(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function zg(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const zA={[Sc]:"SHADOWMAP_TYPE_PCF",[fo]:"SHADOWMAP_TYPE_VSM"};function kA(t){return zA[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const BA={[Xo]:"ENVMAP_MODE_REFRACTION"};function HA(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":BA[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const GA={[Uu]:"ENVMAP_BLENDING_MULTIPLY",[bS]:"ENVMAP_BLENDING_MIX",[RS]:"ENVMAP_BLENDING_ADD"};function VA(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":GA[t.combine]||"ENVMAP_BLENDING_NONE"}function WA(t,e,n,i){const r=t.getContext(),s=n.defines;let a=n.vertexShader,o=n.fragmentShader;const c=kA(n),l=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=HA(n),p=VA(n),m=LA(n),f=IA(s),u=r.createProgram();let x,v,d=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(po).join(`
`),x.length>0&&(x+=`
`),v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(po).join(`
`),v.length>0&&(v+=`
`)):(x=[zg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(po).join(`
`),v=[zg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+l:"",n.envMap?"#define "+h:"",n.envMap?"#define "+p:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==fr?"#define TONE_MAPPING":"",n.toneMapping!==fr?st.tonemapping_pars_fragment:"",n.toneMapping!==fr?CA("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,bA("linearToOutputTexel",n.outputColorSpace),PA(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(po).join(`
`)),a=Wd(a),a=Ug(a,n),a=Fg(a,n),o=Wd(o),o=Ug(o,n),o=Fg(o,n),a=Og(a),o=Og(o),n.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,x=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,v=["#define varying in",n.glslVersion===W0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===W0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const g=d+x+a,M=d+v+o,y=Ig(r,r.VERTEX_SHADER,g),E=Ig(r,r.FRAGMENT_SHADER,M);r.attachShader(u,y),r.attachShader(u,E),n.index0AttributeName!==void 0?r.bindAttribLocation(u,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(u,0,"position"),r.linkProgram(u);function w(b){if(t.debug.checkShaderErrors){const P=r.getProgramInfoLog(u)||"",D=r.getShaderInfoLog(y)||"",k=r.getShaderInfoLog(E)||"",I=P.trim(),F=D.trim(),X=k.trim();let U=!0,z=!0;if(r.getProgramParameter(u,r.LINK_STATUS)===!1)if(U=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,u,y,E);else{const N=Ng(r,y,"vertex"),W=Ng(r,E,"fragment");Mt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(u,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+I+`
`+N+`
`+W)}else I!==""?je("WebGLProgram: Program Info Log:",I):(F===""||X==="")&&(z=!1);z&&(b.diagnostics={runnable:U,programLog:I,vertexShader:{log:F,prefix:x},fragmentShader:{log:X,prefix:v}})}r.deleteShader(y),r.deleteShader(E),_=new Cc(r,u),S=DA(r,u)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let C=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(u,wA)),C},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(u),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=EA++,this.cacheKey=e,this.usedTimes=1,this.program=u,this.vertexShader=y,this.fragmentShader=E,this}let XA=0;class YA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new qA(e),n.set(e,i)),i}}class qA{constructor(e){this.id=XA++,this.code=e,this.usedTimes=0}}function $A(t){return t===Rs||t===au||t===ou}function KA(t,e,n,i,r,s){const a=new Wx,o=new YA,c=new Set,l=[],h=new Map,p=i.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return c.add(_),_===0?"uv":`uv${_}`}function u(_,S,C,b,P,D){const k=b.fog,I=P.geometry,F=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?b.environment:null,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,U=e.get(_.envMap||F,X),z=m[_.type];let N=i.precision;_.precision!==null&&(N=i.getMaxPrecision(_.precision),N!==_.precision&&je("WebGLProgram.getParameters:",_.precision,"not supported, using",N,"instead."));const W=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,Q=W!==void 0?W.length:0;let pe=0;I.morphAttributes.position!==void 0&&(pe=1),I.morphAttributes.normal!==void 0&&(pe=2),I.morphAttributes.color!==void 0&&(pe=3);let Be,J,_e,Te;if(z){const Ee=Vi[z];Be=Ee.vertexShader,J=Ee.fragmentShader}else{Be=_.vertexShader,J=_.fragmentShader;const Ee=o.getVertexShaderStage(_),rt=o.getFragmentShaderStage(_);o.update(_,Ee,rt),_e=Ee.id,Te=rt.id}const fe=t.getRenderTarget(),ie=t.state.buffers.depth.getReversed(),j=P.isInstancedMesh===!0,ge=P.isBatchedMesh===!0,Me=!!_.map,Pe=!!_.matcap,He=!!U,ke=He&&U.isPMREMTexture===!0,at=!!_.aoMap,Ke=!!_.lightMap,Oe=!!_.bumpMap&&_.wireframe===!1,Ze=!!_.normalMap,Je=!!_.displacementMap,gt=!!_.emissiveMap,Xt=!!_.metalnessMap,Ht=!!_.roughnessMap,H=_.anisotropy>0,R=_.clearcoat>0,me=_.diffuseRoughness>0,ue=_.dispersion>0,de=_.retroreflectivity>0,ae=_.iridescence>0,qe=_.sheen>0,te=_.transmission>0,ze=H&&!!_.anisotropyMap,L=R&&!!_.clearcoatMap,T=R&&!!_.clearcoatNormalMap,Y=R&&!!_.clearcoatRoughnessMap,ce=me&&!!_.diffuseRoughnessMap,le=ae&&!!_.iridescenceMap,Se=ae&&!!_.iridescenceThicknessMap,be=qe&&!!_.sheenColorMap,re=qe&&!!_.sheenRoughnessMap,oe=!!_.specularMap,we=!!_.specularColorMap,O=!!_.specularIntensityMap,se=te&&!!_.transmissionMap,ne=te&&!!_.thicknessMap,Re=!!_.gradientMap,Ae=!!_.alphaMap,B=_.alphaTest>0,Z=!!_.alphaHash,he=!!_.extensions;let q=fr;_.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(q=t.toneMapping);const xe=ke?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Ve={shaderID:z,shaderType:_.type,shaderName:_.name,vertexShader:Be,fragmentShader:J,defines:_.defines,customVertexShaderID:_e,customFragmentShaderID:Te,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:N,batching:ge,batchingColor:ge&&P._colorsTexture!==null,instancing:j,instancingColor:j&&P.instanceColor!==null,instancingMorph:j&&P.morphTexture!==null,outputColorSpace:fe===null?t.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Me,matcap:Pe,envMap:He,envMapMode:He&&U.mapping,envMapPMREM:ke,envMapMaxLod:ke?xe.length-1:null,envMapSize:ke?xe[0].width:null,aoMap:at,lightMap:Ke,bumpMap:Oe,normalMap:Ze,displacementMap:Je,emissiveMap:gt,normalMapObjectSpace:Ze&&_.normalMapType===LS,normalMapTangentSpace:Ze&&_.normalMapType===La,packedNormalMap:Ze&&_.normalMapType===La&&$A(_.normalMap.format),metalnessMap:Xt,roughnessMap:Ht,anisotropy:H,anisotropyMap:ze,clearcoat:R,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:Y,diffuseRoughness:me,diffuseRoughnessMap:ce,dispersion:ue,retroreflection:de,iridescence:ae,iridescenceMap:le,iridescenceThicknessMap:Se,sheen:qe,sheenColorMap:be,sheenRoughnessMap:re,specularMap:oe,specularColorMap:we,specularIntensityMap:O,transmission:te,transmissionMap:se,thicknessMap:ne,gradientMap:Re,opaque:_.transparent===!1&&_.blending===Ao&&_.alphaToCoverage===!1,alphaMap:Ae,alphaTest:B,alphaHash:Z,combine:_.combine,mapUv:Me&&f(_.map.channel),aoMapUv:at&&f(_.aoMap.channel),lightMapUv:Ke&&f(_.lightMap.channel),bumpMapUv:Oe&&f(_.bumpMap.channel),normalMapUv:Ze&&f(_.normalMap.channel),displacementMapUv:Je&&f(_.displacementMap.channel),emissiveMapUv:gt&&f(_.emissiveMap.channel),metalnessMapUv:Xt&&f(_.metalnessMap.channel),roughnessMapUv:Ht&&f(_.roughnessMap.channel),anisotropyMapUv:ze&&f(_.anisotropyMap.channel),clearcoatMapUv:L&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:le&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:be&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:re&&f(_.sheenRoughnessMap.channel),specularMapUv:oe&&f(_.specularMap.channel),specularColorMapUv:we&&f(_.specularColorMap.channel),specularIntensityMapUv:O&&f(_.specularIntensityMap.channel),transmissionMapUv:se&&f(_.transmissionMap.channel),thicknessMapUv:ne&&f(_.thicknessMap.channel),alphaMapUv:Ae&&f(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Ze||H),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!I.attributes.uv&&(Me||Ae),fog:!!k,useFog:_.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&Ze===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ie,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:pe,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:D.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:t.shadowMap.enabled&&C.length>0,shadowMapType:t.shadowMap.type,toneMapping:q,decodeVideoTexture:Me&&_.map.isVideoTexture===!0&&ht.getTransfer(_.map.colorSpace)===yt,decodeVideoTextureEmissive:gt&&_.emissiveMap.isVideoTexture===!0&&ht.getTransfer(_.emissiveMap.colorSpace)===yt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Wt,flipSided:_.side===Fn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:he&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&_.extensions.multiDraw===!0||ge)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ve.vertexUv1s=c.has(1),Ve.vertexUv2s=c.has(2),Ve.vertexUv3s=c.has(3),c.clear(),Ve}function x(_){const S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(const C in _.defines)S.push(C),S.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(v(S,_),d(S,_),S.push(t.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function v(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function d(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function g(_){const S=m[_.type];let C;if(S){const b=Vi[S];C=Qo.clone(b.uniforms)}else C=_.uniforms;return C}function M(_,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new WA(t,S,_,r),l.push(C),h.set(S,C)),C}function y(_){if(--_.usedTimes===0){const S=l.indexOf(_);l[S]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function w(){o.dispose()}return{getParameters:u,getProgramCacheKey:x,getUniforms:g,acquireProgram:M,releaseProgram:y,releaseShaderCache:E,programs:l,dispose:w}}function ZA(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function r(a,o,c){t.get(a)[o]=c}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function QA(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function kg(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Bg(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function a(m){let f=0;return m.isInstancedMesh&&(f+=2),m.isSkinnedMesh&&(f+=1),f}function o(m,f,u,x,v,d){let g=t[e];return g===void 0?(g={id:m.id,object:m,geometry:f,material:u,materialVariant:a(m),groupOrder:x,renderOrder:m.renderOrder,z:v,group:d},t[e]=g):(g.id=m.id,g.object=m,g.geometry=f,g.material=u,g.materialVariant=a(m),g.groupOrder=x,g.renderOrder=m.renderOrder,g.z=v,g.group=d),e++,g}function c(m,f,u,x,v,d,g){g.reversedDepth===!0&&(v=-v);const M=o(m,f,u,x,v,d);u.transmission>0?i.push(M):u.transparent===!0?r.push(M):n.push(M)}function l(m,f,u,x,v,d){const g=o(m,f,u,x,v,d);u.transmission>0?i.unshift(g):u.transparent===!0?r.unshift(g):n.unshift(g)}function h(m,f){n.length>1&&n.sort(m||QA),i.length>1&&i.sort(f||kg),r.length>1&&r.sort(f||kg)}function p(){for(let m=e,f=t.length;m<f;m++){const u=t[m];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:c,unshift:l,finish:p,sort:h}}function JA(){let t=new WeakMap;function e(i,r){const s=t.get(i);let a;return s===void 0?(a=new Bg,t.set(i,[a])):r>=s.length?(a=new Bg,s.push(a)):a=s[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function jA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new G,color:new Ue};break;case"SpotLight":n={position:new G,direction:new G,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new G,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":n={direction:new G,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":n={color:new Ue,position:new G,halfWidth:new G,halfHeight:new G};break}return t[e.id]=n,n}}}function eb(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let tb=0;function nb(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function ib(t){const e=new jA,n=eb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new G);const r=new G,s=new ft,a=new ft;function o(l){let h=0,p=0,m=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let f=0,u=0,x=0,v=0,d=0,g=0,M=0,y=0,E=0,w=0,_=0,S=0,C=0,b=0;l.sort(nb);for(let D=0,k=l.length;D<k;D++){const I=l[D],F=I.color,X=I.intensity,U=I.distance;let z=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Rs?z=I.shadow.map.texture:z=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=F.r*X,p+=F.g*X,m+=F.b*X;else if(I.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(I.sh.coefficients[N],X);b++}else if(I.isSunLight){const N=e.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const W=I.shadow,Q=n.get(I);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[u]=Q,i.sunShadowMap[u]=z;const pe=W.getViewportCount();for(let Be=0;Be<pe;Be++)i.sunShadowMatrix[x+Be]=W.getMatrix(Be),i.sunShadowCascade[x+Be]=W._cascadeData[Be];x+=pe,u++}i.sun[f]=N,f++}else if(I.isDirectionalLight){const N=e.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const W=I.shadow,Q=n.get(I);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,i.directionalShadow[v]=Q,i.directionalShadowMap[v]=z,i.directionalShadowMatrix[v]=I.shadow.matrix,E++}i.directional[v]=N,v++}else if(I.isSpotLight){const N=e.get(I);N.position.setFromMatrixPosition(I.matrixWorld),N.color.copy(F).multiplyScalar(X),N.distance=U,N.coneCos=Math.cos(I.angle),N.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),N.decay=I.decay,i.spot[g]=N;const W=I.shadow;if(I.map&&(i.spotLightMap[S]=I.map,S++,W.updateMatrices(I),I.castShadow&&C++),i.spotLightMatrix[g]=W.matrix,I.castShadow){const Q=n.get(I);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,i.spotShadow[g]=Q,i.spotShadowMap[g]=z,_++}g++}else if(I.isRectAreaLight){const N=e.get(I);N.color.copy(F).multiplyScalar(X),N.halfWidth.set(I.width*.5,0,0),N.halfHeight.set(0,I.height*.5,0),i.rectArea[M]=N,M++}else if(I.isPointLight){const N=e.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),N.distance=I.distance,N.decay=I.decay,I.castShadow){const W=I.shadow,Q=n.get(I);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,Q.shadowCameraNear=W.camera.near,Q.shadowCameraFar=W.camera.far,i.pointShadow[d]=Q,i.pointShadowMap[d]=z,i.pointShadowMatrix[d]=I.shadow.matrix,w++}i.point[d]=N,d++}else if(I.isHemisphereLight){const N=e.get(I);N.skyColor.copy(I.color).multiplyScalar(X),N.groundColor.copy(I.groundColor).multiplyScalar(X),i.hemi[y]=N,y++}}M>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ne.LTC_FLOAT_1,i.rectAreaLTC2=Ne.LTC_FLOAT_2):(i.rectAreaLTC1=Ne.LTC_HALF_1,i.rectAreaLTC2=Ne.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=p,i.ambient[2]=m;const P=i.hash;(P.sunLength!==f||P.directionalLength!==v||P.pointLength!==d||P.spotLength!==g||P.rectAreaLength!==M||P.hemiLength!==y||P.numSunShadows!==u||P.numDirectionalShadows!==E||P.numPointShadows!==w||P.numSpotShadows!==_||P.numSpotMaps!==S||P.numLightProbes!==b)&&(i.sun.length=f,i.directional.length=v,i.spot.length=g,i.rectArea.length=M,i.point.length=d,i.hemi.length=y,i.sunShadow.length=u,i.sunShadowMap.length=u,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+S-C,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=b,P.sunLength=f,P.directionalLength=v,P.pointLength=d,P.spotLength=g,P.rectAreaLength=M,P.hemiLength=y,P.numSunShadows=u,P.numDirectionalShadows=E,P.numPointShadows=w,P.numSpotShadows=_,P.numSpotMaps=S,P.numLightProbes=b,i.version=tb++)}function c(l,h){let p=0,m=0,f=0,u=0,x=0,v=0;const d=h.matrixWorldInverse;for(let g=0,M=l.length;g<M;g++){const y=l[g];if(y.isSunLight){const E=i.sun[p];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(d),p++}else if(y.isDirectionalLight){const E=i.directional[m];E.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(d),m++}else if(y.isSpotLight){const E=i.spot[u];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(d),E.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(d),u++}else if(y.isRectAreaLight){const E=i.rectArea[x];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(d),a.identity(),s.copy(y.matrixWorld),s.premultiply(d),a.extractRotation(s),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){const E=i.point[f];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(d),f++}else if(y.isHemisphereLight){const E=i.hemi[v];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(d),v++}}}return{setup:o,setupView:c,state:i}}function Hg(t){const e=new ib(t),n=[],i=[],r=[];function s(p){h.camera=p,n.length=0,i.length=0,r.length=0}function a(p){p.isLightProbeGrid?r.push(p):n.push(p)}function o(p){i.push(p)}function c(){e.setup(n),r.sort((p,m)=>p.priority-m.priority||p.id-m.id)}function l(p){e.setupView(n,p)}const h={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function rb(t){let e=new WeakMap;function n(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Hg(t),e.set(r,[o])):s>=a.length?(o=new Hg(t),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:n,dispose:i}}const sb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ab=`uniform sampler2D shadow_pass;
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
}`,ob=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],lb=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Gg=new ft,ro=new G,Kh=new G;function cb(t,e,n){let i=new Ko;const r=new Ce,s=new Ce,a=new zt,o=new Sw,c=new ww,l={},h=n.maxTextureSize,p={[bs]:Fn,[Fn]:bs,[Wt]:Wt},m=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:sb,fragmentShader:ab}),f=m.clone();f.defines.HORIZONTAL_PASS=1;const u=new Tt;u.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new dt(u,m),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sc;let d=this.type;this.render=function(w,_,S){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||w.length===0)return;this.type===Cx&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Sc);const C=t.getRenderTarget(),b=t.getActiveCubeFace(),P=t.getActiveMipmapLevel(),D=t.state;D.setBlending(ys),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const k=d!==this.type;k&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(F=>F.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,F=w.length;I<F;I++){const X=w[I],U=X.shadow;if(U===void 0){je("WebGLShadowMap:",X,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);const z=U.getFrameExtents();r.multiply(z),s.copy(U.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/z.x),r.x=s.x*z.x,U.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/z.y),r.y=s.y*z.y,U.mapSize.y=s.y));const N=t.state.buffers.depth.getReversed();if(U.camera._reversedDepth=N,U.map===null||k===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===fo){if(X.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new zn(r.x,r.y,{format:Rs,type:On,minFilter:Wn,magFilter:Wn,generateMipmaps:!1}),U.map.texture.name=X.name+".shadowMap",U.map.depthTexture=new Ia(r.x,r.y,Ii),U.map.depthTexture.name=X.name+".shadowMapDepth",U.map.depthTexture.format=Qr,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=mn,U.map.depthTexture.magFilter=mn}else X.isPointLight?(U.map=new vm(r.x),U.map.depthTexture=new jx(r.x,Ki)):(U.map=new zn(r.x,r.y),U.map.depthTexture=new Ia(r.x,r.y,Ki)),U.map.depthTexture.name=X.name+".shadowMap",U.map.depthTexture.format=Qr,this.type===Sc?(U.map.depthTexture.compareFunction=N?Bx:kx,U.map.depthTexture.minFilter=Wn,U.map.depthTexture.magFilter=Wn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=mn,U.map.depthTexture.magFilter=mn);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==r.x||U.map.height!==r.y)&&U.map.setSize(r.x,r.y);const W=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();X.isPointLight!==!0&&U.updateMatrices(X,S);const Q=U.camera.layers.mask&4294967294?U.camera.layers:S.layers;for(let pe=0;pe<W;pe++){const Be=U.getCamera(pe);if(X.isPointLight){const J=U.camera,_e=U.matrix,Te=X.distance||J.far;Te!==J.far&&(J.far=Te,J.updateProjectionMatrix()),ro.setFromMatrixPosition(X.matrixWorld),J.position.copy(ro),Kh.copy(J.position),Kh.add(ob[pe]),J.up.copy(lb[pe]),J.lookAt(Kh),J.updateMatrixWorld(),_e.makeTranslation(-ro.x,-ro.y,-ro.z),Gg.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Gg,J.coordinateSystem,J.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)t.setRenderTarget(U.map,pe),t.clear();else{pe===0&&(t.setRenderTarget(U.map),t.clear());const J=U.getViewport(pe);a.set(s.x*J.x,s.y*J.y,s.x*J.z,s.y*J.w),D.viewport(a)}i=U.getFrustum(pe),y(_,S,Be,X,Q,this.type)}U.isPointLightShadow!==!0&&this.type===fo&&g(U,S),U.needsUpdate=!1}d=this.type,v.needsUpdate=!1,t.setRenderTarget(C,b,P)};function g(w,_){const S=e.update(x);m.defines.VSM_SAMPLES!==w.blurSamples&&(m.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,m.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new zn(r.x,r.y,{format:Rs,type:On}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),m.uniforms.shadow_pass.value=w.map.depthTexture,m.uniforms.resolution.value.set(w.map.width,w.map.height),m.uniforms.radius.value=w.radius,t.setRenderTarget(w.mapPass),t.clear(),t.renderBufferDirect(_,null,S,m,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,t.setRenderTarget(w.map),t.clear(),t.renderBufferDirect(_,null,S,f,x,null)}function M(w,_,S,C){let b=null;const P=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)b=P;else if(b=S.isPointLight===!0?c:o,t.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const D=b.uuid,k=_.uuid;let I=l[D];I===void 0&&(I={},l[D]=I);let F=I[k];F===void 0&&(F=b.clone(),I[k]=F,_.addEventListener("dispose",E)),b=F}if(b.visible=_.visible,b.wireframe=_.wireframe,C===fo?b.side=_.shadowSide!==null?_.shadowSide:_.side:b.side=_.shadowSide!==null?_.shadowSide:p[_.side],b.alphaMap=_.alphaMap,b.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,b.map=_.map,b.clipShadows=_.clipShadows,b.clippingPlanes=_.clippingPlanes,b.clipIntersection=_.clipIntersection,b.displacementMap=_.displacementMap,b.displacementScale=_.displacementScale,b.displacementBias=_.displacementBias,b.wireframeLinewidth=_.wireframeLinewidth,b.linewidth=_.linewidth,S.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const D=t.properties.get(b);D.light=S}return b}function y(w,_,S,C,b,P){if(w.visible===!1)return;if(w.layers.test(b)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&P===fo)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);const I=e.update(w),F=w.material;if(Array.isArray(F)){const X=I.groups;for(let U=0,z=X.length;U<z;U++){const N=X[U],W=F[N.materialIndex];if(W&&W.visible){const Q=M(w,W,C,P);w.onBeforeShadow(t,w,_,S,I,Q,N),t.renderBufferDirect(S,null,I,Q,w,N),w.onAfterShadow(t,w,_,S,I,Q,N)}}}else if(F.visible){const X=M(w,F,C,P);w.onBeforeShadow(t,w,_,S,I,X,null),t.renderBufferDirect(S,null,I,X,w,null),w.onAfterShadow(t,w,_,S,I,X,null)}}const k=w.children;for(let I=0,F=k.length;I<F;I++)y(k[I],_,S,C,b,P)}function E(w){w.target.removeEventListener("dispose",E);for(const S in l){const C=l[S],b=w.target.uuid;b in C&&(C[b].dispose(),delete C[b])}}}function ub(t,e){function n(){let O=!1;const se=new zt;let ne=null;const Re=new zt(0,0,0,0);return{setMask:function(Ae){ne!==Ae&&!O&&(t.colorMask(Ae,Ae,Ae,Ae),ne=Ae)},setLocked:function(Ae){O=Ae},setClear:function(Ae,B,Z,he,q){q===!0&&(Ae*=he,B*=he,Z*=he),se.set(Ae,B,Z,he),Re.equals(se)===!1&&(t.clearColor(Ae,B,Z,he),Re.copy(se))},reset:function(){O=!1,ne=null,Re.set(-1,0,0,0)}}}function i(){let O=!1,se=!1,ne=null,Re=null,Ae=null;return{setReversed:function(B){if(se!==B){const Z=e.get("EXT_clip_control");B?Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.ZERO_TO_ONE_EXT):Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.NEGATIVE_ONE_TO_ONE_EXT),se=B;const he=Ae;Ae=null,this.setClear(he)}},getReversed:function(){return se},setTest:function(B){B?ie(t.DEPTH_TEST):j(t.DEPTH_TEST)},setMask:function(B){ne!==B&&!O&&(t.depthMask(B),ne=B)},setFunc:function(B){if(se&&(B=GS[B]),Re!==B){switch(B){case nd:t.depthFunc(t.NEVER);break;case id:t.depthFunc(t.ALWAYS);break;case rd:t.depthFunc(t.LESS);break;case Wo:t.depthFunc(t.LEQUAL);break;case sd:t.depthFunc(t.EQUAL);break;case ad:t.depthFunc(t.GEQUAL);break;case od:t.depthFunc(t.GREATER);break;case ld:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Re=B}},setLocked:function(B){O=B},setClear:function(B){Ae!==B&&(Ae=B,se&&(B=1-B),t.clearDepth(B))},reset:function(){O=!1,ne=null,Re=null,Ae=null,se=!1}}}function r(){let O=!1,se=null,ne=null,Re=null,Ae=null,B=null,Z=null,he=null,q=null;return{setTest:function(xe){O||(xe?ie(t.STENCIL_TEST):j(t.STENCIL_TEST))},setMask:function(xe){se!==xe&&!O&&(t.stencilMask(xe),se=xe)},setFunc:function(xe,Ve,Ee){(ne!==xe||Re!==Ve||Ae!==Ee)&&(t.stencilFunc(xe,Ve,Ee),ne=xe,Re=Ve,Ae=Ee)},setOp:function(xe,Ve,Ee){(B!==xe||Z!==Ve||he!==Ee)&&(t.stencilOp(xe,Ve,Ee),B=xe,Z=Ve,he=Ee)},setLocked:function(xe){O=xe},setClear:function(xe){q!==xe&&(t.clearStencil(xe),q=xe)},reset:function(){O=!1,se=null,ne=null,Re=null,Ae=null,B=null,Z=null,he=null,q=null}}}const s=new n,a=new i,o=new r;let c={};const l=new WeakMap;let h={},p={},m={},f=new WeakMap,u=[],x=null,v=!1,d=null,g=null,M=null,y=null,E=null,w=null,_=null,S=new Ue(0,0,0),C=0,b=!1,P=null,D=null,k=null,I=null,F=null;const X=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,z=0;const N=t.getParameter(t.VERSION);N.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(N)[1]),U=z>=1):N.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),U=z>=2);let W=null,Q={};const pe=t.getParameter(t.SCISSOR_BOX),Be=t.getParameter(t.VIEWPORT),J=new zt().fromArray(pe),_e=new zt().fromArray(Be);function Te(O,se,ne,Re){const Ae=new Uint8Array(4),B=t.createTexture();t.bindTexture(O,B),t.texParameteri(O,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(O,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Z=0;Z<ne;Z++)O===t.TEXTURE_3D||O===t.TEXTURE_2D_ARRAY?t.texImage3D(se,0,t.RGBA,1,1,Re,0,t.RGBA,t.UNSIGNED_BYTE,Ae):t.texImage2D(se+Z,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Ae);return B}const fe={};fe[t.TEXTURE_2D]=Te(t.TEXTURE_2D,t.TEXTURE_2D,1),fe[t.TEXTURE_CUBE_MAP]=Te(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[t.TEXTURE_2D_ARRAY]=Te(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),fe[t.TEXTURE_3D]=Te(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(t.DEPTH_TEST),a.setFunc(Wo),Oe(!1),Ze(H0),ie(t.CULL_FACE),at(ys);function ie(O){h[O]!==!0&&(t.enable(O),h[O]=!0)}function j(O){h[O]!==!1&&(t.disable(O),h[O]=!1)}function ge(O,se){return m[O]!==se?(t.bindFramebuffer(O,se),m[O]=se,O===t.DRAW_FRAMEBUFFER&&(m[t.FRAMEBUFFER]=se),O===t.FRAMEBUFFER&&(m[t.DRAW_FRAMEBUFFER]=se),!0):!1}function Me(O,se){let ne=u,Re=!1;if(O){ne=f.get(se),ne===void 0&&(ne=[],f.set(se,ne));const Ae=O.textures;if(ne.length!==Ae.length||ne[0]!==t.COLOR_ATTACHMENT0){for(let B=0,Z=Ae.length;B<Z;B++)ne[B]=t.COLOR_ATTACHMENT0+B;ne.length=Ae.length,Re=!0}}else ne[0]!==t.BACK&&(ne[0]=t.BACK,Re=!0);Re&&t.drawBuffers(ne)}function Pe(O){return x!==O?(t.useProgram(O),x=O,!0):!1}const He={[Qs]:t.FUNC_ADD,[uS]:t.FUNC_SUBTRACT,[hS]:t.FUNC_REVERSE_SUBTRACT};He[fS]=t.MIN,He[dS]=t.MAX;const ke={[pS]:t.ZERO,[mS]:t.ONE,[gS]:t.SRC_COLOR,[Px]:t.SRC_ALPHA,[SS]:t.SRC_ALPHA_SATURATE,[MS]:t.DST_COLOR,[_S]:t.DST_ALPHA,[vS]:t.ONE_MINUS_SRC_COLOR,[Lx]:t.ONE_MINUS_SRC_ALPHA,[yS]:t.ONE_MINUS_DST_COLOR,[xS]:t.ONE_MINUS_DST_ALPHA,[wS]:t.CONSTANT_COLOR,[ES]:t.ONE_MINUS_CONSTANT_COLOR,[TS]:t.CONSTANT_ALPHA,[AS]:t.ONE_MINUS_CONSTANT_ALPHA};function at(O,se,ne,Re,Ae,B,Z,he,q,xe){if(O===ys){v===!0&&(j(t.BLEND),v=!1);return}if(v===!1&&(ie(t.BLEND),v=!0),O!==cS){if(O!==d||xe!==b){if((g!==Qs||E!==Qs)&&(t.blendEquation(t.FUNC_ADD),g=Qs,E=Qs),xe)switch(O){case Ao:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Cn:t.blendFunc(t.ONE,t.ONE);break;case G0:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case V0:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Mt("WebGLState: Invalid blending: ",O);break}else switch(O){case Ao:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Cn:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case G0:Mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case V0:Mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Mt("WebGLState: Invalid blending: ",O);break}M=null,y=null,w=null,_=null,S.set(0,0,0),C=0,d=O,b=xe}return}Ae=Ae||se,B=B||ne,Z=Z||Re,(se!==g||Ae!==E)&&(t.blendEquationSeparate(He[se],He[Ae]),g=se,E=Ae),(ne!==M||Re!==y||B!==w||Z!==_)&&(t.blendFuncSeparate(ke[ne],ke[Re],ke[B],ke[Z]),M=ne,y=Re,w=B,_=Z),(he.equals(S)===!1||q!==C)&&(t.blendColor(he.r,he.g,he.b,q),S.copy(he),C=q),d=O,b=!1}function Ke(O,se){O.side===Wt?j(t.CULL_FACE):ie(t.CULL_FACE);let ne=O.side===Fn;se&&(ne=!ne),Oe(ne),O.blending===Ao&&O.transparent===!1?at(ys):at(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),s.setMask(O.colorWrite);const Re=O.stencilWrite;o.setTest(Re),Re&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),gt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ie(t.SAMPLE_ALPHA_TO_COVERAGE):j(t.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(O){P!==O&&(O?t.frontFace(t.CW):t.frontFace(t.CCW),P=O)}function Ze(O){O!==oS?(ie(t.CULL_FACE),O!==D&&(O===H0?t.cullFace(t.BACK):O===lS?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):j(t.CULL_FACE),D=O}function Je(O){O!==k&&(U&&t.lineWidth(O),k=O)}function gt(O,se,ne){O?(ie(t.POLYGON_OFFSET_FILL),(I!==se||F!==ne)&&(I=se,F=ne,a.getReversed()&&(se=-se,ne=-ne),t.polygonOffset(se,ne))):j(t.POLYGON_OFFSET_FILL)}function Xt(O){O?ie(t.SCISSOR_TEST):j(t.SCISSOR_TEST)}function Ht(O){O===void 0&&(O=t.TEXTURE0+X-1),W!==O&&(t.activeTexture(O),W=O)}function H(O,se,ne){ne===void 0&&(W===null?ne=t.TEXTURE0+X-1:ne=W);let Re=Q[ne];Re===void 0&&(Re={type:void 0,texture:void 0},Q[ne]=Re),(Re.type!==O||Re.texture!==se)&&(W!==ne&&(t.activeTexture(ne),W=ne),t.bindTexture(O,se||fe[O]),Re.type=O,Re.texture=se)}function R(){const O=Q[W];O!==void 0&&O.type!==void 0&&(t.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function me(){try{t.compressedTexImage2D(...arguments)}catch(O){Mt("WebGLState:",O)}}function ue(){try{t.compressedTexImage3D(...arguments)}catch(O){Mt("WebGLState:",O)}}function de(){try{t.texSubImage2D(...arguments)}catch(O){Mt("WebGLState:",O)}}function ae(){try{t.texSubImage3D(...arguments)}catch(O){Mt("WebGLState:",O)}}function qe(){try{t.compressedTexSubImage2D(...arguments)}catch(O){Mt("WebGLState:",O)}}function te(){try{t.compressedTexSubImage3D(...arguments)}catch(O){Mt("WebGLState:",O)}}function ze(){try{t.texStorage2D(...arguments)}catch(O){Mt("WebGLState:",O)}}function L(){try{t.texStorage3D(...arguments)}catch(O){Mt("WebGLState:",O)}}function T(){try{t.texImage2D(...arguments)}catch(O){Mt("WebGLState:",O)}}function Y(){try{t.texImage3D(...arguments)}catch(O){Mt("WebGLState:",O)}}function ce(O){return p[O]!==void 0?p[O]:t.getParameter(O)}function le(O,se){p[O]!==se&&(t.pixelStorei(O,se),p[O]=se)}function Se(O){J.equals(O)===!1&&(t.scissor(O.x,O.y,O.z,O.w),J.copy(O))}function be(O){_e.equals(O)===!1&&(t.viewport(O.x,O.y,O.z,O.w),_e.copy(O))}function re(O,se){let ne=l.get(se);ne===void 0&&(ne=new WeakMap,l.set(se,ne));let Re=ne.get(O);Re===void 0&&(Re=t.getUniformBlockIndex(se,O.name),t.uniformBlockBinding(se,Re,Re),ne.set(O,Re))}function oe(O,se,ne){const Ae=l.get(se).get(O);c[Ae]!==ne&&(t.bindBufferBase(t.UNIFORM_BUFFER,Ae,ne),c[Ae]=ne)}function we(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},p={},W=null,Q={},m={},c={},f=new WeakMap,u=[],x=null,v=!1,d=null,g=null,M=null,y=null,E=null,w=null,_=null,S=new Ue(0,0,0),C=0,b=!1,P=null,D=null,k=null,I=null,F=null,J.set(0,0,t.canvas.width,t.canvas.height),_e.set(0,0,t.canvas.width,t.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ie,disable:j,bindFramebuffer:ge,drawBuffers:Me,useProgram:Pe,setBlending:at,setMaterial:Ke,setFlipSided:Oe,setCullFace:Ze,setLineWidth:Je,setPolygonOffset:gt,setScissorTest:Xt,activeTexture:Ht,bindTexture:H,unbindTexture:R,compressedTexImage2D:me,compressedTexImage3D:ue,texImage2D:T,texImage3D:Y,pixelStorei:le,getParameter:ce,updateUBOMapping:re,uniformBlockBinding:oe,texStorage2D:ze,texStorage3D:L,texSubImage2D:de,texSubImage3D:ae,compressedTexSubImage2D:qe,compressedTexSubImage3D:te,scissor:Se,viewport:be,reset:we}}function hb(t,e,n,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ce,h=new WeakMap,p=new Set;let m;const f=new WeakMap,u=new Set,x=new FinalizationRegistry(L=>u.delete(L));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(L,T){return v?new OffscreenCanvas(L,T):uu("canvas")}function g(L,T,Y){let ce=1;const le=ze(L);if((le.width>Y||le.height>Y)&&(ce=Y/Math.max(le.width,le.height)),ce<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Se=Math.floor(ce*le.width),be=Math.floor(ce*le.height);m===void 0&&(m=d(Se,be));const re=T?d(Se,be):m;return re.width=Se,re.height=be,re.getContext("2d").drawImage(L,0,0,Se,be),je("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+Se+"x"+be+")."),re}else return"data"in L&&je("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),L;return L}function M(L){return L.generateMipmaps}function y(L){t.generateMipmap(L)}function E(L){return L.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?t.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function w(L,T,Y,ce,le,Se=!1){if(L!==null){if(t[L]!==void 0)return t[L];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let be;ce&&(be=e.get("EXT_texture_norm16"),be||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=T;if(T===t.RED&&(Y===t.FLOAT&&(re=t.R32F),Y===t.HALF_FLOAT&&(re=t.R16F),Y===t.UNSIGNED_BYTE&&(re=t.R8),Y===t.UNSIGNED_SHORT&&be&&(re=be.R16_EXT),Y===t.SHORT&&be&&(re=be.R16_SNORM_EXT)),T===t.RED_INTEGER&&(Y===t.UNSIGNED_BYTE&&(re=t.R8UI),Y===t.UNSIGNED_SHORT&&(re=t.R16UI),Y===t.UNSIGNED_INT&&(re=t.R32UI),Y===t.BYTE&&(re=t.R8I),Y===t.SHORT&&(re=t.R16I),Y===t.INT&&(re=t.R32I)),T===t.RG&&(Y===t.FLOAT&&(re=t.RG32F),Y===t.HALF_FLOAT&&(re=t.RG16F),Y===t.UNSIGNED_BYTE&&(re=t.RG8),Y===t.UNSIGNED_SHORT&&be&&(re=be.RG16_EXT),Y===t.SHORT&&be&&(re=be.RG16_SNORM_EXT)),T===t.RG_INTEGER&&(Y===t.UNSIGNED_BYTE&&(re=t.RG8UI),Y===t.UNSIGNED_SHORT&&(re=t.RG16UI),Y===t.UNSIGNED_INT&&(re=t.RG32UI),Y===t.BYTE&&(re=t.RG8I),Y===t.SHORT&&(re=t.RG16I),Y===t.INT&&(re=t.RG32I)),T===t.RGB_INTEGER&&(Y===t.UNSIGNED_BYTE&&(re=t.RGB8UI),Y===t.UNSIGNED_SHORT&&(re=t.RGB16UI),Y===t.UNSIGNED_INT&&(re=t.RGB32UI),Y===t.BYTE&&(re=t.RGB8I),Y===t.SHORT&&(re=t.RGB16I),Y===t.INT&&(re=t.RGB32I)),T===t.RGBA_INTEGER&&(Y===t.UNSIGNED_BYTE&&(re=t.RGBA8UI),Y===t.UNSIGNED_SHORT&&(re=t.RGBA16UI),Y===t.UNSIGNED_INT&&(re=t.RGBA32UI),Y===t.BYTE&&(re=t.RGBA8I),Y===t.SHORT&&(re=t.RGBA16I),Y===t.INT&&(re=t.RGBA32I)),T===t.RGB&&(Y===t.UNSIGNED_SHORT&&be&&(re=be.RGB16_EXT),Y===t.SHORT&&be&&(re=be.RGB16_SNORM_EXT),Y===t.UNSIGNED_INT_5_9_9_9_REV&&(re=t.RGB9_E5),Y===t.UNSIGNED_INT_10F_11F_11F_REV&&(re=t.R11F_G11F_B10F)),T===t.RGBA){const oe=Se?cu:ht.getTransfer(le);Y===t.FLOAT&&(re=t.RGBA32F),Y===t.HALF_FLOAT&&(re=t.RGBA16F),Y===t.UNSIGNED_BYTE&&(re=oe===yt?t.SRGB8_ALPHA8:t.RGBA8),Y===t.UNSIGNED_SHORT&&be&&(re=be.RGBA16_EXT),Y===t.SHORT&&be&&(re=be.RGBA16_SNORM_EXT),Y===t.UNSIGNED_SHORT_4_4_4_4&&(re=t.RGBA4),Y===t.UNSIGNED_SHORT_5_5_5_1&&(re=t.RGB5_A1)}return(re===t.R16F||re===t.R32F||re===t.RG16F||re===t.RG32F||re===t.RGBA16F||re===t.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function _(L,T){let Y;return L?T===null||T===Ki||T===Pa?Y=t.DEPTH24_STENCIL8:T===Ii?Y=t.DEPTH32F_STENCIL8:T===qo&&(Y=t.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ki||T===Pa?Y=t.DEPTH_COMPONENT24:T===Ii?Y=t.DEPTH_COMPONENT32F:T===qo&&(Y=t.DEPTH_COMPONENT16),Y}function S(L,T){return M(L)===!0||L.isFramebufferTexture&&L.minFilter!==mn&&L.minFilter!==Wn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function C(L){const T=new WeakRef(L);i.get(L).__ref=T,u.add(T),x.register(L,T,T)}function b(L){const T=i.get(L).__ref;T!==void 0&&(u.delete(T),x.unregister(T))}function P(L){k(L.target)}function D(L){I(L.target)}function k(L){L.removeEventListener("dispose",P),b(L),X(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&p.delete(L)}function I(L){L.removeEventListener("dispose",D),b(L),z(L)}function F(){for(const L of u){const T=L.deref();T!==void 0&&(T.isRenderTarget===!0?I(T):k(T))}u.clear(),p.clear()}function X(L){const T=i.get(L);if(T.__webglInit===void 0)return;const Y=L.source,ce=f.get(Y);if(ce){const le=ce[T.__cacheKey];le.usedTimes--,le.usedTimes===0&&U(L),Object.keys(ce).length===0&&f.delete(Y)}i.remove(L)}function U(L){const T=i.get(L);t.deleteTexture(T.__webglTexture);const Y=L.source,ce=f.get(Y);delete ce[T.__cacheKey],a.memory.textures--}function z(L){const T=i.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();const Y=L.depthTexture;if(Y&&Y.renderTarget===L&&k(Y),L.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(T.__webglFramebuffer[le]))for(let Se=0;Se<T.__webglFramebuffer[le].length;Se++)t.deleteFramebuffer(T.__webglFramebuffer[le][Se]);else t.deleteFramebuffer(T.__webglFramebuffer[le]);T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer[le])}else{if(Array.isArray(T.__webglFramebuffer))for(let le=0;le<T.__webglFramebuffer.length;le++)t.deleteFramebuffer(T.__webglFramebuffer[le]);else t.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&t.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let le=0;le<T.__webglColorRenderbuffer.length;le++)T.__webglColorRenderbuffer[le]&&t.deleteRenderbuffer(T.__webglColorRenderbuffer[le]);T.__webglDepthRenderbuffer&&t.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const ce=L.textures;for(let le=0,Se=ce.length;le<Se;le++){const be=i.get(ce[le]);be.__webglTexture&&(t.deleteTexture(be.__webglTexture),a.memory.textures--),i.remove(ce[le])}i.remove(L)}let N=0;function W(){N=0}function Q(){return N}function pe(L){N=L}function Be(){const L=N;return L>=r.maxTextures&&je("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+r.maxTextures),N+=1,L}function J(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function _e(L,T){const Y=i.get(L);if(L.isVideoTexture&&qe(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Y.__version!==L.version){const ce=L.image;if(ce===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{Ke(Y,L,T);return}}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,Y.__webglTexture,t.TEXTURE0+T)}function Te(L,T){const Y=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){Ke(Y,L,T);return}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,Y.__webglTexture,t.TEXTURE0+T)}function fe(L,T){const Y=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){Ke(Y,L,T);return}n.bindTexture(t.TEXTURE_3D,Y.__webglTexture,t.TEXTURE0+T)}function ie(L,T){const Y=i.get(L);if(L.version>0&&Y.__version!==L.version){Oe(Y,L,T);return}n.bindTexture(t.TEXTURE_CUBE_MAP,Y.__webglTexture,t.TEXTURE0+T)}const j={[Yo]:t.REPEAT,[ur]:t.CLAMP_TO_EDGE,[cd]:t.MIRRORED_REPEAT},ge={[mn]:t.NEAREST,[CS]:t.NEAREST_MIPMAP_NEAREST,[Al]:t.NEAREST_MIPMAP_LINEAR,[Wn]:t.LINEAR,[Mh]:t.LINEAR_MIPMAP_NEAREST,[zr]:t.LINEAR_MIPMAP_LINEAR},Me={[DS]:t.NEVER,[Hx]:t.ALWAYS,[NS]:t.LESS,[kx]:t.LEQUAL,[US]:t.EQUAL,[Bx]:t.GEQUAL,[FS]:t.GREATER,[OS]:t.NOTEQUAL};function Pe(L,T){if(T.type===Ii&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Wn||T.magFilter===Mh||T.magFilter===Al||T.magFilter===zr||T.minFilter===Wn||T.minFilter===Mh||T.minFilter===Al||T.minFilter===zr)&&je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(L,t.TEXTURE_WRAP_S,j[T.wrapS]),t.texParameteri(L,t.TEXTURE_WRAP_T,j[T.wrapT]),(L===t.TEXTURE_3D||L===t.TEXTURE_2D_ARRAY)&&t.texParameteri(L,t.TEXTURE_WRAP_R,j[T.wrapR]),t.texParameteri(L,t.TEXTURE_MAG_FILTER,ge[T.magFilter]),t.texParameteri(L,t.TEXTURE_MIN_FILTER,ge[T.minFilter]),T.compareFunction&&(t.texParameteri(L,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(L,t.TEXTURE_COMPARE_FUNC,Me[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===mn||T.minFilter!==Al&&T.minFilter!==zr||T.type===Ii&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const Y=e.get("EXT_texture_filter_anisotropic");t.texParameterf(L,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function He(L,T){let Y=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",P),C(T));const ce=T.source;let le=f.get(ce);le===void 0&&(le={},f.set(ce,le));const Se=J(T);if(Se!==L.__cacheKey){le[Se]===void 0&&(le[Se]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),le[Se].usedTimes++;const be=le[L.__cacheKey];be!==void 0&&(le[L.__cacheKey].usedTimes--,be.usedTimes===0&&U(T)),L.__cacheKey=Se,L.__webglTexture=le[Se].texture}return Y}function ke(L,T,Y){return Math.floor(Math.floor(L/Y)/T)}function at(L,T,Y,ce){const Se=L.updateRanges;if(Se.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,T.width,T.height,Y,ce,T.data);else{Se.sort((O,se)=>O.start-se.start);let be=0;for(let O=1;O<Se.length;O++){const se=Se[be],ne=Se[O],Re=se.start+se.count,Ae=ke(ne.start,T.width,4),B=ke(se.start,T.width,4);ne.start<=Re+1&&Ae===B&&ke(ne.start+ne.count-1,T.width,4)===Ae?se.count=Math.max(se.count,ne.start+ne.count-se.start):(++be,Se[be]=ne)}Se.length=be+1;const re=n.getParameter(t.UNPACK_ROW_LENGTH),oe=n.getParameter(t.UNPACK_SKIP_PIXELS),we=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,T.width);for(let O=0,se=Se.length;O<se;O++){const ne=Se[O],Re=Math.floor(ne.start/4),Ae=Math.ceil(ne.count/4),B=Re%T.width,Z=Math.floor(Re/T.width),he=Ae,q=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,B),n.pixelStorei(t.UNPACK_SKIP_ROWS,Z),n.texSubImage2D(t.TEXTURE_2D,0,B,Z,he,q,Y,ce,T.data)}L.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,re),n.pixelStorei(t.UNPACK_SKIP_PIXELS,oe),n.pixelStorei(t.UNPACK_SKIP_ROWS,we)}}function Ke(L,T,Y){let ce=t.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ce=t.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ce=t.TEXTURE_3D);const le=He(L,T),Se=T.source;n.bindTexture(ce,L.__webglTexture,t.TEXTURE0+Y);const be=i.get(Se);if(Se.version!==be.__version||le===!0){if(n.activeTexture(t.TEXTURE0+Y),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const q=ht.getPrimaries(ht.workingColorSpace),xe=T.colorSpace===Nr?null:ht.getPrimaries(T.colorSpace),Ve=T.colorSpace===Nr||q===xe?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment);let oe=g(T.image,!1,r.maxTextureSize);oe=te(T,oe);const we=s.convert(T.format,T.colorSpace),O=s.convert(T.type);let se=w(T.internalFormat,we,O,T.normalized,T.colorSpace,T.isVideoTexture);Pe(ce,T);let ne;const Re=T.mipmaps,Ae=T.isVideoTexture!==!0,B=be.__version===void 0||le===!0,Z=Se.dataReady,he=S(T,oe);if(T.isDepthTexture)se=_(T.format===kr,T.type),B&&(Ae?n.texStorage2D(t.TEXTURE_2D,1,se,oe.width,oe.height):n.texImage2D(t.TEXTURE_2D,0,se,oe.width,oe.height,0,we,O,null));else if(T.isDataTexture)if(Re.length>0){Ae&&B&&n.texStorage2D(t.TEXTURE_2D,he,se,Re[0].width,Re[0].height);for(let q=0,xe=Re.length;q<xe;q++)ne=Re[q],Ae?Z&&n.texSubImage2D(t.TEXTURE_2D,q,0,0,ne.width,ne.height,we,O,ne.data):n.texImage2D(t.TEXTURE_2D,q,se,ne.width,ne.height,0,we,O,ne.data);T.generateMipmaps=!1}else Ae?(B&&n.texStorage2D(t.TEXTURE_2D,he,se,oe.width,oe.height),Z&&at(T,oe,we,O)):n.texImage2D(t.TEXTURE_2D,0,se,oe.width,oe.height,0,we,O,oe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ae&&B&&n.texStorage3D(t.TEXTURE_2D_ARRAY,he,se,Re[0].width,Re[0].height,oe.depth);for(let q=0,xe=Re.length;q<xe;q++)if(ne=Re[q],T.format!==Yi)if(we!==null)if(Ae){if(Z)if(T.layerUpdates.size>0){const Ve=yg(ne.width,ne.height,T.format,T.type);for(const Ee of T.layerUpdates){const rt=ne.data.subarray(Ee*Ve/ne.data.BYTES_PER_ELEMENT,(Ee+1)*Ve/ne.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,q,0,0,Ee,ne.width,ne.height,1,we,rt)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,q,0,0,0,ne.width,ne.height,oe.depth,we,ne.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,q,se,ne.width,ne.height,oe.depth,0,ne.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ae?Z&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,q,0,0,0,ne.width,ne.height,oe.depth,we,O,ne.data):n.texImage3D(t.TEXTURE_2D_ARRAY,q,se,ne.width,ne.height,oe.depth,0,we,O,ne.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Ae&&B&&n.texStorage2D(t.TEXTURE_2D,he,se,Re[0].width,Re[0].height);for(let q=0,xe=Re.length;q<xe;q++)ne=Re[q],T.format!==Yi?we!==null?Ae?Z&&n.compressedTexSubImage2D(t.TEXTURE_2D,q,0,0,ne.width,ne.height,we,ne.data):n.compressedTexImage2D(t.TEXTURE_2D,q,se,ne.width,ne.height,0,ne.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ae?Z&&n.texSubImage2D(t.TEXTURE_2D,q,0,0,ne.width,ne.height,we,O,ne.data):n.texImage2D(t.TEXTURE_2D,q,se,ne.width,ne.height,0,we,O,ne.data)}else if(T.isDataArrayTexture)if(Ae){if(B&&n.texStorage3D(t.TEXTURE_2D_ARRAY,he,se,oe.width,oe.height,oe.depth),Z)if(T.layerUpdates.size>0){const q=yg(oe.width,oe.height,T.format,T.type);for(const xe of T.layerUpdates){const Ve=oe.data.subarray(xe*q/oe.data.BYTES_PER_ELEMENT,(xe+1)*q/oe.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,xe,oe.width,oe.height,1,we,O,Ve)}T.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,we,O,oe.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,se,oe.width,oe.height,oe.depth,0,we,O,oe.data);else if(T.isData3DTexture)Ae?(B&&n.texStorage3D(t.TEXTURE_3D,he,se,oe.width,oe.height,oe.depth),Z&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,we,O,oe.data)):n.texImage3D(t.TEXTURE_3D,0,se,oe.width,oe.height,oe.depth,0,we,O,oe.data);else if(T.isFramebufferTexture){if(B)if(Ae)n.texStorage2D(t.TEXTURE_2D,he,se,oe.width,oe.height);else{let q=oe.width,xe=oe.height;for(let Ve=0;Ve<he;Ve++)n.texImage2D(t.TEXTURE_2D,Ve,se,q,xe,0,we,O,null),q>>=1,xe>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in t){const q=t.canvas;if(q.hasAttribute("layoutsubtree")||q.setAttribute("layoutsubtree","true"),oe.parentNode!==q){q.appendChild(oe),p.add(T),q.onpaint=xe=>{const Ve=xe.changedElements;for(const Ee of p)Ve.includes(Ee.image)&&(Ee.needsUpdate=!0)},q.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,oe);else{const Ve=t.RGBA,Ee=t.RGBA,rt=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,Ve,Ee,rt,oe)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(Re.length>0){if(Ae&&B){const q=ze(Re[0]);n.texStorage2D(t.TEXTURE_2D,he,se,q.width,q.height)}for(let q=0,xe=Re.length;q<xe;q++)ne=Re[q],Ae?Z&&n.texSubImage2D(t.TEXTURE_2D,q,0,0,we,O,ne):n.texImage2D(t.TEXTURE_2D,q,se,we,O,ne);T.generateMipmaps=!1}else if(Ae){if(B){const q=ze(oe);n.texStorage2D(t.TEXTURE_2D,he,se,q.width,q.height)}Z&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,we,O,oe)}else n.texImage2D(t.TEXTURE_2D,0,se,we,O,oe);M(T)&&T.mipmapsAutoUpdate===!0&&y(ce),be.__version=Se.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Oe(L,T,Y){if(T.image.length!==6)return;const ce=He(L,T),le=T.source;n.bindTexture(t.TEXTURE_CUBE_MAP,L.__webglTexture,t.TEXTURE0+Y);const Se=i.get(le);if(le.version!==Se.__version||ce===!0){n.activeTexture(t.TEXTURE0+Y);const be=ht.getPrimaries(ht.workingColorSpace),re=T.colorSpace===Nr?null:ht.getPrimaries(T.colorSpace),oe=T.colorSpace===Nr||be===re?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);const we=T.isCompressedTexture||T.image[0].isCompressedTexture,O=T.image[0]&&T.image[0].isDataTexture,se=[];for(let Ee=0;Ee<6;Ee++)!we&&!O?se[Ee]=g(T.image[Ee],!0,r.maxCubemapSize):se[Ee]=O?T.image[Ee].image:T.image[Ee],se[Ee]=te(T,se[Ee]);const ne=se[0],Re=s.convert(T.format,T.colorSpace),Ae=s.convert(T.type);let B=w(T.internalFormat,Re,Ae,T.normalized,T.colorSpace);const Z=T.isVideoTexture!==!0,he=Se.__version===void 0||ce===!0,q=le.dataReady;let xe=S(T,ne);Pe(t.TEXTURE_CUBE_MAP,T);let Ve;if(T.isDepthTexture){if(B=_(T.format===kr,T.type),he)if(Z)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,B,ne.width,ne.height);else for(let Ee=0;Ee<6;Ee++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,B,ne.width,ne.height,0,Re,Ae,null)}else if(we){Z&&he&&n.texStorage2D(t.TEXTURE_CUBE_MAP,xe,B,ne.width,ne.height);for(let Ee=0;Ee<6;Ee++){Ve=se[Ee].mipmaps;for(let rt=0;rt<Ve.length;rt++){const At=Ve[rt];T.format!==Yi?Re!==null?Z?q&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,rt,0,0,At.width,At.height,Re,At.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,rt,B,At.width,At.height,0,At.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?q&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,rt,0,0,At.width,At.height,Re,Ae,At.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,rt,B,At.width,At.height,0,Re,Ae,At.data)}}}else{if(Ve=T.mipmaps,Z&&he){Ve.length>0&&xe++;const Ee=ze(se[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,xe,B,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(O){Z?q&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,se[Ee].width,se[Ee].height,Re,Ae,se[Ee].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,B,se[Ee].width,se[Ee].height,0,Re,Ae,se[Ee].data);for(let rt=0;rt<Ve.length;rt++){const Lt=Ve[rt].image[Ee].image;Z?q&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,rt+1,0,0,Lt.width,Lt.height,Re,Ae,Lt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,rt+1,B,Lt.width,Lt.height,0,Re,Ae,Lt.data)}}else{Z?q&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,Re,Ae,se[Ee]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,B,Re,Ae,se[Ee]);for(let rt=0;rt<Ve.length;rt++){const At=Ve[rt];Z?q&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,rt+1,0,0,Re,Ae,At.image[Ee]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,rt+1,B,Re,Ae,At.image[Ee])}}}M(T)&&T.mipmapsAutoUpdate===!0&&y(t.TEXTURE_CUBE_MAP),Se.__version=le.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Ze(L,T,Y,ce,le,Se){const be=s.convert(Y.format,Y.colorSpace),re=s.convert(Y.type),oe=w(Y.internalFormat,be,re,Y.normalized,Y.colorSpace),we=i.get(T),O=i.get(Y);if(O.__renderTarget=T,!we.__hasExternalTextures){const se=Math.max(1,T.width>>Se),ne=Math.max(1,T.height>>Se);le===t.TEXTURE_3D||le===t.TEXTURE_2D_ARRAY?n.texImage3D(le,Se,oe,se,ne,T.depth,0,be,re,null):n.texImage2D(le,Se,oe,se,ne,0,be,re,null)}n.bindFramebuffer(t.FRAMEBUFFER,L),ae(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ce,le,O.__webglTexture,0,de(T)):(le===t.TEXTURE_2D||le>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ce,le,O.__webglTexture,Se),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Je(L,T,Y){if(t.bindRenderbuffer(t.RENDERBUFFER,L),T.depthBuffer){const ce=T.depthTexture,le=ce&&ce.isDepthTexture?ce.type:null,Se=_(T.stencilBuffer,le),be=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;ae(T)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,de(T),Se,T.width,T.height):Y?t.renderbufferStorageMultisample(t.RENDERBUFFER,de(T),Se,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,Se,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,be,t.RENDERBUFFER,L)}else{const ce=T.textures;for(let le=0;le<ce.length;le++){const Se=ce[le],be=s.convert(Se.format,Se.colorSpace),re=s.convert(Se.type),oe=w(Se.internalFormat,be,re,Se.normalized,Se.colorSpace);ae(T)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,de(T),oe,T.width,T.height):Y?t.renderbufferStorageMultisample(t.RENDERBUFFER,de(T),oe,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,oe,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function gt(L,T,Y){const ce=T.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const le=i.get(T.depthTexture);le.__renderTarget=T;const Se=ce?T.depthTexture.image[0]:T.depthTexture.image;(!le.__webglTexture||Se.width!==T.width||Se.height!==T.height)&&(Se.width=T.width,Se.height=T.height,T.depthTexture.needsUpdate=!0),ce?ie(T.depthTexture,0):_e(T.depthTexture,0);const be=le.__webglTexture,re=de(T),oe=ce?t.TEXTURE_CUBE_MAP_POSITIVE_X+Y:t.TEXTURE_2D,we=T.depthTexture.format===kr?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(T.depthTexture.format===Qr)ae(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,we,oe,be,0,re):t.framebufferTexture2D(t.FRAMEBUFFER,we,oe,be,0);else if(T.depthTexture.format===kr)ae(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,we,oe,be,0,re):t.framebufferTexture2D(t.FRAMEBUFFER,we,oe,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xt(L){const T=i.get(L),Y=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){const ce=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ce){const le=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ce.removeEventListener("dispose",le)};ce.addEventListener("dispose",le),T.__depthDisposeCallback=le}T.__boundDepthTexture=ce}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(Y)for(let ce=0;ce<6;ce++)gt(T.__webglFramebuffer[ce],L,ce);else L.texture.mipmaps.length>0?gt(T.__webglFramebuffer[0],L,0):gt(T.__webglFramebuffer,L,0);else if(Y){T.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[ce]),T.__webglDepthbuffer[ce]===void 0)T.__webglDepthbuffer[ce]=t.createRenderbuffer(),Je(T.__webglDepthbuffer[ce],L,!1);else{const le=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Se=T.__webglDepthbuffer[ce];t.bindRenderbuffer(t.RENDERBUFFER,Se),t.framebufferRenderbuffer(t.FRAMEBUFFER,le,t.RENDERBUFFER,Se)}}else if(L.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=t.createRenderbuffer(),Je(T.__webglDepthbuffer,L,!1);else{const le=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Se=T.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,Se),t.framebufferRenderbuffer(t.FRAMEBUFFER,le,t.RENDERBUFFER,Se)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ht(L,T,Y){const ce=i.get(L);T!==void 0&&Ze(ce.__webglFramebuffer,L,L.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),Y!==void 0&&Xt(L)}function H(L){const T=L.texture,Y=i.get(L),ce=i.get(T);L.addEventListener("dispose",D),C(L);const le=L.textures,Se=L.isWebGLCubeRenderTarget===!0,be=le.length>1;if(be||(ce.__webglTexture===void 0&&(ce.__webglTexture=t.createTexture()),ce.__version=T.version,a.memory.textures++),Se){Y.__webglFramebuffer=[];for(let re=0;re<6;re++)if(T.mipmaps.length>0){Y.__webglFramebuffer[re]=[];for(let oe=0;oe<T.mipmaps.length;oe++)Y.__webglFramebuffer[re][oe]=t.createFramebuffer()}else Y.__webglFramebuffer[re]=t.createFramebuffer()}else{if(T.mipmaps.length>0){Y.__webglFramebuffer=[];for(let re=0;re<T.mipmaps.length;re++)Y.__webglFramebuffer[re]=t.createFramebuffer()}else Y.__webglFramebuffer=t.createFramebuffer();if(be)for(let re=0,oe=le.length;re<oe;re++){const we=i.get(le[re]);we.__webglTexture===void 0&&(we.__webglTexture=t.createTexture(),a.memory.textures++)}if(L.samples>0&&ae(L)===!1){Y.__webglMultisampledFramebuffer=t.createFramebuffer(),Y.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let re=0;re<le.length;re++){const oe=le[re];Y.__webglColorRenderbuffer[re]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,Y.__webglColorRenderbuffer[re]);const we=s.convert(oe.format,oe.colorSpace),O=s.convert(oe.type),se=w(oe.internalFormat,we,O,oe.normalized,oe.colorSpace,L.isXRRenderTarget===!0),ne=de(L);t.renderbufferStorageMultisample(t.RENDERBUFFER,ne,se,L.width,L.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+re,t.RENDERBUFFER,Y.__webglColorRenderbuffer[re])}t.bindRenderbuffer(t.RENDERBUFFER,null),L.depthBuffer&&(Y.__webglDepthRenderbuffer=t.createRenderbuffer(),Je(Y.__webglDepthRenderbuffer,L,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(Se){n.bindTexture(t.TEXTURE_CUBE_MAP,ce.__webglTexture),Pe(t.TEXTURE_CUBE_MAP,T);for(let re=0;re<6;re++)if(T.mipmaps.length>0)for(let oe=0;oe<T.mipmaps.length;oe++)Ze(Y.__webglFramebuffer[re][oe],L,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+re,oe);else Ze(Y.__webglFramebuffer[re],L,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);M(T)?y(t.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}else if(be){for(let re=0,oe=le.length;re<oe;re++){const we=le[re],O=i.get(we);let se=t.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(se=L.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(se,O.__webglTexture),Pe(se,we),Ze(Y.__webglFramebuffer,L,we,t.COLOR_ATTACHMENT0+re,se,0),M(we)&&y(se)}n.unbindTexture()}else{let re=t.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(re=L.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(re,ce.__webglTexture),Pe(re,T),T.mipmaps.length>0)for(let oe=0;oe<T.mipmaps.length;oe++)Ze(Y.__webglFramebuffer[oe],L,T,t.COLOR_ATTACHMENT0,re,oe);else Ze(Y.__webglFramebuffer,L,T,t.COLOR_ATTACHMENT0,re,0);M(T)?y(re):T.mipmaps.length>0&&t.texParameteri(re,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}L.depthBuffer&&Xt(L)}function R(L){const T=L.textures;for(let Y=0,ce=T.length;Y<ce;Y++){const le=T[Y];if(M(le)&&le.mipmapsAutoUpdate===!0){const Se=E(L),be=i.get(le).__webglTexture;n.bindTexture(Se,be),y(Se),n.unbindTexture()}}}const me=[];function ue(L){if(L.samples>0){if(ae(L)===!1){const T=L.textures,Y=L.width,ce=L.height;let le=t.COLOR_BUFFER_BIT;const Se=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,be=i.get(L),re=T.length>1;if(re)for(let we=0;we<T.length;we++)n.bindFramebuffer(t.FRAMEBUFFER,be.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+we,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,be.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+we,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let we=0;we<T.length;we++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(le|=t.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(le|=t.STENCIL_BUFFER_BIT)),re){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,be.__webglColorRenderbuffer[we]);const O=i.get(T[we]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,O,0)}t.blitFramebuffer(0,0,Y,ce,0,0,Y,ce,le,t.NEAREST),c===!0&&(me.length=0,me.push(t.COLOR_ATTACHMENT0+we),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&me.push(Se),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,me))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),re)for(let we=0;we<T.length;we++){n.bindFramebuffer(t.FRAMEBUFFER,be.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+we,t.RENDERBUFFER,be.__webglColorRenderbuffer[we]);const O=i.get(T[we]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,be.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+we,t.TEXTURE_2D,O,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){const T=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[T])}}}function de(L){return Math.min(r.maxSamples,L.samples)}function ae(L){const T=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function qe(L){const T=a.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function te(L,T){const Y=L.colorSpace,ce=L.format,le=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Y!==lu&&Y!==Nr&&(ht.getTransfer(Y)===yt?(ce!==Yi||le!==si)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Mt("WebGLTextures: Unsupported texture color space:",Y)),T}function ze(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=Be,this.resetTextureUnits=W,this.getTextureUnits=Q,this.setTextureUnits=pe,this.setTexture2D=_e,this.setTexture2DArray=Te,this.setTexture3D=fe,this.setTextureCube=ie,this.rebindTextures=Ht,this.setupRenderTarget=H,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=Ze,this.useMultisampledRTT=ae,this.dispose=F}function fb(t,e){function n(i,r=Nr){let s;const a=ht.getTransfer(r);if(i===si)return t.UNSIGNED_BYTE;if(i===em)return t.UNSIGNED_SHORT_4_4_4_4;if(i===tm)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Ux)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Fx)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Dx)return t.BYTE;if(i===Nx)return t.SHORT;if(i===qo)return t.UNSIGNED_SHORT;if(i===jp)return t.INT;if(i===Ki)return t.UNSIGNED_INT;if(i===Ii)return t.FLOAT;if(i===On)return t.HALF_FLOAT;if(i===Ox)return t.ALPHA;if(i===zx)return t.RGB;if(i===Yi)return t.RGBA;if(i===Qr)return t.DEPTH_COMPONENT;if(i===kr)return t.DEPTH_STENCIL;if(i===nm)return t.RED;if(i===im)return t.RED_INTEGER;if(i===Rs)return t.RG;if(i===rm)return t.RG_INTEGER;if(i===sm)return t.RGBA_INTEGER;if(i===wc||i===Ec||i===Tc||i===Ac)if(a===yt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===wc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ec)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Tc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ac)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===wc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ec)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Tc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ac)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ud||i===hd||i===fd||i===dd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ud)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===hd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===dd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===pd||i===md||i===gd||i===vd||i===_d||i===au||i===xd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===pd||i===md)return a===yt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===gd)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===vd)return s.COMPRESSED_R11_EAC;if(i===_d)return s.COMPRESSED_SIGNED_R11_EAC;if(i===au)return s.COMPRESSED_RG11_EAC;if(i===xd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Md||i===yd||i===Sd||i===wd||i===Ed||i===Td||i===Ad||i===bd||i===Rd||i===Cd||i===Pd||i===Ld||i===Id||i===Dd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Md)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===yd)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Sd)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===wd)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ed)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Td)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ad)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===bd)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Rd)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Cd)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Pd)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ld)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Id)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Dd)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Nd||i===Ud||i===Fd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Nd)return a===yt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ud)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Fd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Od||i===zd||i===ou||i===kd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Od)return s.COMPRESSED_RED_RGTC1_EXT;if(i===zd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ou)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===kd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Pa?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const db=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pb=`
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

}`;class mb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new eM(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new gn({vertexShader:db,fragmentShader:pb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new dt(new Cs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class gb extends Is{constructor(e,n){super();const i=this;let r=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,p=null,m=null,f=null,u=null;const x=typeof XRWebGLBinding<"u",v=new mb,d={},g=n.getContextAttributes();let M=null,y=null;const E=[],w=[],_=new Ce;let S=null,C=null;const b=new ri;b.viewport=new zt;const P=new ri;P.viewport=new zt;const D=[b,P],k=new Aw;let I=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let _e=E[J];return _e===void 0&&(_e=new Ch,E[J]=_e),_e.getTargetRaySpace()},this.getControllerGrip=function(J){let _e=E[J];return _e===void 0&&(_e=new Ch,E[J]=_e),_e.getGripSpace()},this.getHand=function(J){let _e=E[J];return _e===void 0&&(_e=new Ch,E[J]=_e),_e.getHandSpace()};function X(J){const _e=w.indexOf(J.inputSource);if(_e===-1)return;const Te=E[_e];Te!==void 0&&(Te.update(J.inputSource,J.frame,l||a),Te.dispatchEvent({type:J.type,data:J.inputSource}))}function U(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",z);for(let J=0;J<E.length;J++){const _e=w[J];_e!==null&&(w[J]=null,E[J].disconnect(_e))}I=null,F=null,v.reset();for(const J in d)delete d[J];if(e.setRenderTarget(M),f=null,m=null,p=null,r=null,y=null,Be.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),C!==null){const J=C.camera;J.fov=C.fov,J.zoom=C.zoom,J.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return m!==null?m:f},this.getBinding=function(){return p===null&&x&&(p=new XRWebGLBinding(r,n)),p},this.getFrame=function(){return u},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",U),r.addEventListener("inputsourceschange",z),g.xrCompatible!==!0&&await n.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,fe=null,ie=null;g.depth&&(ie=g.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Te=g.stencil?kr:Qr,fe=g.stencil?Pa:Ki);const j={colorFormat:n.RGBA8,depthFormat:ie,scaleFactor:s};p=this.getBinding(),m=p.createProjectionLayer(j),r.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),y=new zn(m.textureWidth,m.textureHeight,{format:Yi,type:si,depthTexture:new Ia(m.textureWidth,m.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{const Te={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,n,Te),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new zn(f.framebufferWidth,f.framebufferHeight,{format:Yi,type:si,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),Be.setContext(r),Be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function z(J){for(let _e=0;_e<J.removed.length;_e++){const Te=J.removed[_e],fe=w.indexOf(Te);fe>=0&&(w[fe]=null,E[fe].disconnect(Te))}for(let _e=0;_e<J.added.length;_e++){const Te=J.added[_e];let fe=w.indexOf(Te);if(fe===-1){for(let j=0;j<E.length;j++)if(j>=w.length){w.push(Te),fe=j;break}else if(w[j]===null){w[j]=Te,fe=j;break}if(fe===-1)break}const ie=E[fe];ie&&ie.connect(Te)}}function N(J,_e){_e===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(_e.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let _e=J.near,Te=J.far;v.texture!==null&&(v.depthNear>0&&(_e=v.depthNear),v.depthFar>0&&(Te=v.depthFar)),k.near=P.near=b.near=_e,k.far=P.far=b.far=Te,(I!==k.near||F!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),I=k.near,F=k.far),k.layers.mask=J.layers.mask|6,b.layers.mask=k.layers.mask&-5,P.layers.mask=k.layers.mask&-3;const fe=J.parent,ie=k.cameras;N(k,fe);for(let j=0;j<ie.length;j++)N(ie[j],fe);k.projectionMatrix.copy(b.projectionMatrix),k.projectionMatrixInverse.copy(b.projectionMatrixInverse),C===null&&J.isPerspectiveCamera&&(C={camera:J,fov:J.fov,zoom:J.zoom}),W(J,k,fe)};function W(J,_e,Te){Te===null?J.matrix.copy(_e.matrixWorld):(J.matrix.copy(Te.matrixWorld),J.matrix.invert(),J.matrix.multiply(_e.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(_e.projectionMatrix),J.projectionMatrixInverse.copy(_e.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Bd*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(m===null&&f===null))return c},this.setFoveation=function(J){c=J,m!==null&&(m.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(k)},this.getCameraTexture=function(J){return d[J]};let Q=null;function pe(J,_e){if(h=_e.getViewerPose(l||a),u=_e,h!==null){const Te=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let fe=!1;Te.length!==k.cameras.length&&(k.cameras.length=0,fe=!0);for(let Me=0;Me<Te.length;Me++){const Pe=Te[Me];let He=null;if(f!==null)He=f.getViewport(Pe);else{const at=p.getViewSubImage(m,Pe);He=at.viewport,Me===0&&(e.setRenderTargetTextures(y,at.colorTexture,at.depthStencilTexture),e.setRenderTarget(y))}let ke=D[Me];ke===void 0&&(ke=new ri,ke.layers.enable(Me),ke.viewport=new zt,D[Me]=ke),ke.matrix.fromArray(Pe.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(Pe.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(He.x,He.y,He.width,He.height),Me===0&&(k.matrix.copy(ke.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),fe===!0&&k.cameras.push(ke)}const ie=r.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){p=i.getBinding();const Me=p.getDepthInformation(Te[0]);Me&&Me.isValid&&Me.texture&&v.init(Me,r.renderState)}if(ie&&ie.includes("camera-access")&&x){e.state.unbindTexture(),p=i.getBinding();for(let Me=0;Me<Te.length;Me++){const Pe=Te[Me].camera;if(Pe){let He=d[Pe];He||(He=new eM,d[Pe]=He);const ke=p.getCameraImage(Pe);He.sourceTexture=ke}}}}for(let Te=0;Te<E.length;Te++){const fe=w[Te],ie=E[Te];fe!==null&&ie!==void 0&&ie.update(fe,_e,l||a)}Q&&Q(J,_e),_e.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:_e}),u=null}const Be=new aM;Be.setAnimationLoop(pe),this.setAnimationLoop=function(J){Q=J},this.dispose=function(){}}}const vb=new ft,gM=new et;gM.set(-1,0,0,0,1,0,0,0,1);function _b(t,e){function n(v,d){v.matrixAutoUpdate===!0&&v.updateMatrix(),d.value.copy(v.matrix)}function i(v,d){d.color.getRGB(v.fogColor.value,tM(t)),d.isFog?(v.fogNear.value=d.near,v.fogFar.value=d.far):d.isFogExp2&&(v.fogDensity.value=d.density)}function r(v,d,g,M,y){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(v,d):d.isMeshLambertMaterial?(s(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(v,d),p(v,d)):d.isMeshPhongMaterial?(s(v,d),h(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(v,d),m(v,d),d.isMeshPhysicalMaterial&&f(v,d,y)):d.isMeshMatcapMaterial?(s(v,d),u(v,d)):d.isMeshDepthMaterial?s(v,d):d.isMeshDistanceMaterial?(s(v,d),x(v,d)):d.isMeshNormalMaterial?s(v,d):d.isLineBasicMaterial?(a(v,d),d.isLineDashedMaterial&&o(v,d)):d.isPointsMaterial?c(v,d,g,M):d.isSpriteMaterial?l(v,d):d.isShadowMaterial?(v.color.value.copy(d.color),v.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(v,d){v.opacity.value=d.opacity,d.color&&v.diffuse.value.copy(d.color),d.emissive&&v.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(v.map.value=d.map,n(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,n(d.alphaMap,v.alphaMapTransform)),d.bumpMap&&(v.bumpMap.value=d.bumpMap,n(d.bumpMap,v.bumpMapTransform),v.bumpScale.value=d.bumpScale,d.side===Fn&&(v.bumpScale.value*=-1)),d.normalMap&&(v.normalMap.value=d.normalMap,n(d.normalMap,v.normalMapTransform),v.normalScale.value.copy(d.normalScale),d.side===Fn&&v.normalScale.value.negate()),d.displacementMap&&(v.displacementMap.value=d.displacementMap,n(d.displacementMap,v.displacementMapTransform),v.displacementScale.value=d.displacementScale,v.displacementBias.value=d.displacementBias),d.emissiveMap&&(v.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,v.emissiveMapTransform)),d.specularMap&&(v.specularMap.value=d.specularMap,n(d.specularMap,v.specularMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest);const g=e.get(d),M=g.envMap,y=g.envMapRotation;M&&(v.envMap.value=M,v.envMapRotation.value.setFromMatrix4(vb.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(gM),v.reflectivity.value=d.reflectivity,v.ior.value=d.ior,v.refractionRatio.value=d.refractionRatio),d.lightMap&&(v.lightMap.value=d.lightMap,v.lightMapIntensity.value=d.lightMapIntensity,n(d.lightMap,v.lightMapTransform)),d.aoMap&&(v.aoMap.value=d.aoMap,v.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,v.aoMapTransform))}function a(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,d.map&&(v.map.value=d.map,n(d.map,v.mapTransform))}function o(v,d){v.dashSize.value=d.dashSize,v.totalSize.value=d.dashSize+d.gapSize,v.scale.value=d.scale}function c(v,d,g,M){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.size.value=d.size*g,v.scale.value=M*.5,d.map&&(v.map.value=d.map,n(d.map,v.uvTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,n(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function l(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.rotation.value=d.rotation,d.map&&(v.map.value=d.map,n(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,n(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function h(v,d){v.specular.value.copy(d.specular),v.shininess.value=Math.max(d.shininess,1e-4)}function p(v,d){d.gradientMap&&(v.gradientMap.value=d.gradientMap)}function m(v,d){v.metalness.value=d.metalness,d.metalnessMap&&(v.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,v.metalnessMapTransform)),v.roughness.value=d.roughness,d.roughnessMap&&(v.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,v.roughnessMapTransform)),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)}function f(v,d,g){v.ior.value=d.ior,d.diffuseRoughness>0&&(v.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=d.diffuseRoughnessMap,n(d.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),d.sheen>0&&(v.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),v.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(v.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,v.sheenColorMapTransform)),d.sheenRoughnessMap&&(v.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,v.sheenRoughnessMapTransform))),d.clearcoat>0&&(v.clearcoat.value=d.clearcoat,v.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(v.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,v.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(v.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Fn&&v.clearcoatNormalScale.value.negate())),d.dispersion>0&&(v.dispersion.value=d.dispersion),d.retroreflectivity>0&&(v.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(v.iridescence.value=d.iridescence,v.iridescenceIOR.value=d.iridescenceIOR,v.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(v.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,v.iridescenceMapTransform)),d.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),d.transmission>0&&(v.transmission.value=d.transmission,v.transmissionSamplerMap.value=g.texture,v.transmissionSamplerSize.value.set(g.width,g.height),d.transmissionMap&&(v.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,v.transmissionMapTransform)),v.thickness.value=d.thickness,d.thicknessMap&&(v.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=d.attenuationDistance,v.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(v.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(v.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=d.specularIntensity,v.specularColor.value.copy(d.specularColor),d.specularColorMap&&(v.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,v.specularColorMapTransform)),d.specularIntensityMap&&(v.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,v.specularIntensityMapTransform))}function u(v,d){d.matcap&&(v.matcap.value=d.matcap)}function x(v,d){const g=e.get(d).light;v.referencePosition.value.setFromMatrixPosition(g.matrixWorld),v.nearDistance.value=g.shadow.camera.near,v.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function xb(t,e,n,i){let r={},s={};function a(g,M){const y=M.program;i.uniformBlockBinding(g,y,r[g.id])}function o(g,M){let y=r[g.id];y===void 0&&(u(g),y=c(g),r[g.id]=y,g.addEventListener("dispose",v));const E=M.program;i.updateUBOMapping(g,E);const w=e.render.frame;s[g.id]!==w&&(l(g),s[g.id]=w)}function c(g){const M=t.createBuffer(),y=g.__size,E=g.usage;return t.bindBuffer(t.UNIFORM_BUFFER,M),t.bufferData(t.UNIFORM_BUFFER,y,E),t.bindBuffer(t.UNIFORM_BUFFER,null),M}function l(g){const M=r[g.id],y=g.uniforms,E=g.__cache;t.bindBuffer(t.UNIFORM_BUFFER,M);for(let w=0,_=y.length;w<_;w++){const S=y[w];if(Array.isArray(S))for(let C=0,b=S.length;C<b;C++)h(S[C],w,C,E);else h(S,w,0,E)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(g,M,y,E){if(m(g,M,y,E)===!0){const w=g.__offset,_=g.value;if(Array.isArray(_)){let S=0;for(let C=0;C<_.length;C++){const b=_[C],P=x(b,!0);p(b,g.__data,S),S+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else p(_,g.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,w,g.__data)}}function p(g,M,y){typeof g=="number"||typeof g=="boolean"?M[y]=g:g.isMatrix3?(M[y]=g.elements[0],M[y+1]=g.elements[1],M[y+2]=g.elements[2],M[y+3]=0,M[y+4]=g.elements[3],M[y+5]=g.elements[4],M[y+6]=g.elements[5],M[y+7]=0,M[y+8]=g.elements[6],M[y+9]=g.elements[7],M[y+10]=g.elements[8],M[y+11]=0):ArrayBuffer.isView(g)?M.set(g.subarray(0,M.length-y),y):g.toArray(M,y)}function m(g,M,y,E){const w=g.value,_=M+"_"+y;if(Array.isArray(w)){E[_]===void 0&&(E[_]=[]);const S=E[_];let C=!1;for(let b=0;b<w.length;b++)f(w[b],S,b)===!0&&(C=!0);return C}return f(w,E,_)}function f(g,M,y){if(M[y]===void 0)return typeof g=="number"||typeof g=="boolean"?M[y]=g:ArrayBuffer.isView(g)?M[y]=g.slice():M[y]=g.clone(),!0;{const E=M[y];if(typeof g=="number"||typeof g=="boolean"){if(E!==g)return M[y]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(E.equals(g)===!1)return E.copy(g),!0}}return!1}function u(g){const M=g.uniforms;let y=0;const E=16;for(let _=0,S=M.length;_<S;_++){const C=Array.isArray(M[_])?M[_]:[M[_]];for(let b=0,P=C.length;b<P;b++){const D=C[b],k=Array.isArray(D.value)?D.value:[D.value],I=Array.isArray(M[_])||Array.isArray(D.value);let F=y;for(let U=0,z=k.length;U<z;U++){const N=k[U],W=x(N,I),Q=y%E,pe=Q%W.boundary,Be=Q+pe;y+=pe,Be!==0&&E-Be<W.storage&&(y+=E-Be),U===0&&(F=y),y+=W.storage}const X=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new X((y-F)/Float32Array.BYTES_PER_ELEMENT),D.__offset=F}}const w=y%E;return w>0&&(y+=E-w),g.__size=y,g.__cache={},this}function x(g,M){const y={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(y.boundary=4,y.storage=4):g.isVector2?(y.boundary=8,y.storage=8):g.isVector3||g.isColor?(y.boundary=16,y.storage=12):g.isVector4?(y.boundary=16,y.storage=16):g.isMatrix3?(y.boundary=16,y.storage=48):g.isMatrix4?(y.boundary=16,y.storage=64):g.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(y.boundary=16,y.storage=g.byteLength):je("WebGLRenderer: Unsupported uniform value type.",g),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function v(g){const M=g.target;M.removeEventListener("dispose",v),t.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function d(){for(const g in r)t.deleteBuffer(r[g]);r={},s={}}return{bind:a,update:o,dispose:d}}const Mb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Bi=null;function yb(){return Bi===null&&(Bi=new Kx(Mb,16,16,Rs,On),Bi.name="DFG_LUT",Bi.minFilter=Wn,Bi.magFilter=Wn,Bi.wrapS=ur,Bi.wrapT=ur,Bi.generateMipmaps=!1,Bi.needsUpdate=!0),Bi}class Sb{constructor(e={}){const{canvas:n=BS(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:m=!1,outputBufferType:f=si}=e;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=a;const x=f,v=new Set([sm,rm,im]),d=new Set([si,Ki,qo,Pa,em,tm]),g=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let E=null,w=null;const _=[],S=[];let C=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let P=!1,D=null,k=null,I=null,F=null;this._outputColorSpace=ni;let X=0,U=0,z=null,N=-1,W=null;const Q=new zt,pe=new zt;let Be=null;const J=new Ue(0);let _e=0,Te=n.width,fe=n.height,ie=1,j=null,ge=null;const Me=new zt(0,0,Te,fe),Pe=new zt(0,0,Te,fe);let He=!1;const ke=new Ko,at=new um;let Ke=!1,Oe=!1;const Ze=new ft,Je=new G,gt=new zt,Xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ht=!1;function H(){return z===null?ie:1}let R=i;function me(A,V){return n.getContext(A,V)}let ue,de,ae,qe,te,ze,L,T,Y,ce,le,Se,be,re,oe,we,O,se,ne,Re,Ae,B,Z;try{const A={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Yp}`),n.addEventListener("webglcontextlost",xe,!1),n.addEventListener("webglcontextrestored",Ve,!1),n.addEventListener("webglcontextcreationerror",Ee,!1),R===null){const V="webgl2";if(R=me(V,A),R===null)throw me(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}he()}catch(A){throw n.removeEventListener("webglcontextlost",xe,!1),n.removeEventListener("webglcontextrestored",Ve,!1),n.removeEventListener("webglcontextcreationerror",Ee,!1),Mt("WebGLRenderer: "+A.message),A}function he(){ue=new T2(R),ue.init(),Ae=new fb(R,ue),de=new p2(R,ue,e,Ae),ae=new ub(R,ue),de.reversedDepthBuffer&&m&&ae.buffers.depth.setReversed(!0),k=R.createFramebuffer(),I=R.createFramebuffer(),F=R.createFramebuffer(),qe=new R2(R),te=new ZA,ze=new hb(R,ue,ae,te,de,Ae,qe),L=new E2(b),T=new Pw(R),B=new f2(R,T),Y=new A2(R,T,qe,B),ce=new P2(R,Y,T,B,qe),se=new C2(R,de,ze),oe=new m2(te),le=new KA(b,L,ue,de,B,oe),Se=new _b(b,te),be=new JA,re=new rb(ue),O=new h2(b,L,ae,ce,u,c),we=new cb(b,ce,de),Z=new xb(R,qe,de,ae),ne=new d2(R,ue,qe),Re=new b2(R,ue,qe),qe.programs=le.programs,b.capabilities=de,b.extensions=ue,b.properties=te,b.renderLists=be,b.shadowMap=we,b.state=ae,b.info=qe}x!==si&&(C=new I2(x,n.width,n.height,o,r,s));const q=new gb(b,R);this.xr=q,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const A=ue.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ue.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(A){A!==void 0&&(ie=A,this.setSize(Te,fe,!1))},this.getSize=function(A){return A.set(Te,fe)},this.setSize=function(A,V,ee=!0){if(q.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=A,fe=V,n.width=Math.floor(A*ie),n.height=Math.floor(V*ie),ee===!0&&(n.style.width=A+"px",n.style.height=V+"px"),C!==null&&C.setSize(n.width,n.height),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(Te*ie,fe*ie).floor()},this.setDrawingBufferSize=function(A,V,ee){Te=A,fe=V,ie=ee,n.width=Math.floor(A*ee),n.height=Math.floor(V*ee),this.setViewport(0,0,A,V)},this.setEffects=function(A){if(x===si){Mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let V=0;V<A.length;V++)if(A[V].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Q)},this.getViewport=function(A){return A.copy(Me)},this.setViewport=function(A,V,ee,$){A.isVector4?Me.set(A.x,A.y,A.z,A.w):Me.set(A,V,ee,$),ae.viewport(Q.copy(Me).multiplyScalar(H()).round())},this.getScissor=function(A){return A.copy(Pe)},this.setScissor=function(A,V,ee,$){A.isVector4?Pe.set(A.x,A.y,A.z,A.w):Pe.set(A,V,ee,$),ae.scissor(pe.copy(Pe).multiplyScalar(H()).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(A){ae.setScissorTest(He=A)},this.setOpaqueSort=function(A){j=A},this.setTransparentSort=function(A){ge=A},this.getClearColor=function(A){return A.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(A=!0,V=!0,ee=!0){let $=0;if(A){let K=!1;if(z!==null){const Ie=z.texture.format;K=v.has(Ie)}if(K){const Ie=z.texture.type,We=d.has(Ie),Le=O.getClearColor(),Fe=O.getClearAlpha(),$e=Le.r,tt=Le.g,ct=Le.b;We?(g[0]=$e,g[1]=tt,g[2]=ct,g[3]=Fe,R.clearBufferuiv(R.COLOR,0,g)):(M[0]=$e,M[1]=tt,M[2]=ct,M[3]=Fe,R.clearBufferiv(R.COLOR,0,M))}else $|=R.COLOR_BUFFER_BIT}V&&($|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&($|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&R.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),D=A},this.dispose=function(){n.removeEventListener("webglcontextlost",xe,!1),n.removeEventListener("webglcontextrestored",Ve,!1),n.removeEventListener("webglcontextcreationerror",Ee,!1),O.dispose(),be.dispose(),re.dispose(),ze.dispose(),te.dispose(),L.dispose(),ce.dispose(),Y.dispose(),B.dispose(),Z.dispose(),le.dispose(),q.dispose(),q.removeEventListener("sessionstart",Zi),q.removeEventListener("sessionend",Oi),qt.stop()};function xe(A){A.preventDefault(),Y0("WebGLRenderer: Context Lost."),P=!0}function Ve(){Y0("WebGLRenderer: Context Restored."),P=!1;const A=qe.autoReset,V=we.enabled,ee=we.autoUpdate,$=we.needsUpdate,K=we.type;he(),qe.autoReset=A,we.enabled=V,we.autoUpdate=ee,we.needsUpdate=$,we.type=K}function Ee(A){Mt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function rt(A){const V=A.target;V.removeEventListener("dispose",rt),At(V)}function At(A){Lt(A),te.remove(A)}function Lt(A){const V=te.get(A).programs;V!==void 0&&(V.forEach(function(ee){le.releaseProgram(ee)}),A.isShaderMaterial&&le.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,ee,$,K,Ie){V===null&&(V=Xt);const We=K.isMesh&&K.matrixWorld.determinantAffine()<0,Le=CM(A,V,ee,$,K);ae.setMaterial($,We);let Fe=ee.index,$e=1;if($.wireframe===!0){if(Fe=Y.getWireframeAttribute(ee),Fe===void 0)return;$e=2}const tt=ee.drawRange,ct=ee.attributes.position;let Xe=tt.start*$e,ut=(tt.start+tt.count)*$e;Ie!==null&&(Xe=Math.max(Xe,Ie.start*$e),ut=Math.min(ut,(Ie.start+Ie.count)*$e)),Fe!==null?(Xe=Math.max(Xe,0),ut=Math.min(ut,Fe.count)):ct!=null&&(Xe=Math.max(Xe,0),ut=Math.min(ut,ct.count));const $t=ut-Xe;if($t<0||$t===1/0)return;B.setup(K,$,Le,ee,Fe);let bt,wt=ne;if(Fe!==null&&(bt=T.get(Fe),wt=Re,wt.setIndex(bt)),K.isMesh)$.wireframe===!0?(ae.setLineWidth($.wireframeLinewidth*H()),wt.setMode(R.LINES)):wt.setMode(R.TRIANGLES);else if(K.isLine){let Mn=$.linewidth;Mn===void 0&&(Mn=1),ae.setLineWidth(Mn*H()),K.isLineSegments?wt.setMode(R.LINES):K.isLineLoop?wt.setMode(R.LINE_LOOP):wt.setMode(R.LINE_STRIP)}else K.isPoints?wt.setMode(R.POINTS):K.isSprite&&wt.setMode(R.TRIANGLES);if(K.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))wt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const Mn=K._multiDrawStarts,Ye=K._multiDrawCounts,Ln=K._multiDrawCount,xt=Fe?T.get(Fe).bytesPerElement:1,is=te.get($).currentProgram.getUniforms();for(let yn=0;yn<Ln;yn++)is.setValue(R,"_gl_DrawID",yn),wt.render(Mn[yn]/xt,Ye[yn])}else if(K.isInstancedMesh)wt.renderInstances(Xe,$t,K.count);else if(ee.isInstancedBufferGeometry){const Mn=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Ye=Math.min(ee.instanceCount,Mn);wt.renderInstances(Xe,$t,Ye)}else wt.render(Xe,$t)};function Yt(A,V,ee,$){D!==null&&A.isNodeMaterial&&D.setObject($,A),Ke===!0&&oe.setState(A,ee,!1),A.transparent===!0&&A.side===Wt&&A.forceSinglePass===!1?(A.side=Fn,A.needsUpdate=!0,Va(A,V,$),A.side=bs,A.needsUpdate=!0,Va(A,V,$),A.side=Wt):Va(A,V,$)}this.compile=function(A,V,ee=null){ee===null&&(ee=A),D!==null&&D.renderStart(A,V,ee),w=re.get(ee),w.init(V),S.push(w),ee.traverseVisible(function(K){K.isLight&&K.layers.test(V.layers)&&(w.pushLight(K),K.castShadow&&w.pushShadow(K))}),A!==ee&&A.traverseVisible(function(K){K.isLight&&K.layers.test(V.layers)&&(w.pushLight(K),K.castShadow&&w.pushShadow(K))}),w.setupLights(),D!==null&&D.updateLights(w.state.lightsArray),Oe=this.localClippingEnabled,Ke=oe.init(this.clippingPlanes,Oe),Ke===!0&&oe.setGlobalState(this.clippingPlanes,V),D!==null&&we.render(w.state.shadowsArray,ee,V);const $=new Set;return A.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Ie=K.material;if(Ie)if(Array.isArray(Ie))for(let We=0;We<Ie.length;We++){const Le=Ie[We];Yt(Le,ee,V,K),$.add(Le)}else Yt(Ie,ee,V,K),$.add(Ie)}),w=S.pop(),D!==null&&D.renderEnd(),$},this.compileAsync=function(A,V,ee=null){const $=this.compile(A,V,ee);return new Promise(K=>{function Ie(){if($.forEach(function(We){const Fe=te.get(We).currentProgram;(Fe===void 0||Fe.isReady())&&$.delete(We)}),$.size===0){K(A);return}setTimeout(Ie,10)}ue.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let Pn=null;function Qn(A){Pn&&Pn(A)}function Zi(){qt.stop()}function Oi(){qt.start()}const qt=new aM;qt.setAnimationLoop(Qn),typeof self<"u"&&qt.setContext(self),this.setAnimationLoop=function(A){Pn=A,q.setAnimationLoop(A),A===null?qt.stop():qt.start()},q.addEventListener("sessionstart",Zi),q.addEventListener("sessionend",Oi),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){Mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;D!==null&&D.renderStart(A,V);const ee=q.enabled===!0&&q.isPresenting===!0,$=C!==null&&(z===null||ee)&&C.begin(b,z);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(q.cameraAutoUpdate===!0&&q.updateCamera(V),V=q.getCamera()),A.isScene===!0&&A.onBeforeRender(b,A,V,z),w=re.get(A,S.length),w.init(V),w.state.textureUnits=ze.getTextureUnits(),S.push(w),Ze.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?at.setFromArrayCamera(V):ke.setFromProjectionMatrix(Ze,Di,V.reversedDepth),Oe=this.localClippingEnabled,Ke=oe.init(this.clippingPlanes,Oe),E=be.get(A,_.length),E.init(),_.push(E),this.info.render.frame++,q.enabled===!0&&q.isPresenting===!0){const We=b.xr.getDepthSensingMesh();We!==null&&Jn(We,V,-1/0,b.sortObjects)}Jn(A,V,0,b.sortObjects),E.finish(),D!==null&&D.updateLights(w.state.lightsArray),b.sortObjects===!0&&E.sort(j,ge),Ht=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Ht&&O.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),Ke===!0&&oe.beginShadows();const K=w.state.shadowsArray;if(we.render(K,A,V),Ke===!0&&oe.endShadows(),($&&C.hasRenderPass())===!1){const We=E.opaque,Le=E.transmissive;if(w.setupLights(),V.isArrayCamera){const Fe=V.cameras;if(Le.length>0)for(let $e=0,tt=Fe.length;$e<tt;$e++){const ct=Fe[$e];fi(We,Le,A,ct)}Ht&&O.render(A);for(let $e=0,tt=Fe.length;$e<tt;$e++){const ct=Fe[$e];Mi(E,A,ct,ct.viewport)}}else Le.length>0&&fi(We,Le,A,V),Ht&&O.render(A),Mi(E,A,V)}z!==null&&U===0&&(ze.updateMultisampleRenderTarget(z),ze.updateRenderTargetMipmap(z)),$&&C.end(b),A.isScene===!0&&A.onAfterRender(b,A,V),B.resetDefaultState(),N=-1,W=null,S.pop(),S.length>0?(w=S[S.length-1],ze.setTextureUnits(w.state.textureUnits),Ke===!0&&oe.setGlobalState(b.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,D!==null&&D.renderEnd()};function Jn(A,V,ee,$){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)ee=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){const We=V.isArrayCamera?at:ke;if(!A.frustumCulled||A.intersectsFrustum(We)){$&&gt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ze);const Le=ce.update(A),Fe=A.material;Fe.visible&&E.push(A,Le,Fe,ee,gt.z,null,V)}}else if(A.isMesh||A.isLine||A.isPoints){const We=V.isArrayCamera?at:ke;if(!A.frustumCulled||A.intersectsFrustum(We)){const Le=ce.update(A),Fe=A.material;if($&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),gt.copy(A.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),gt.copy(Le.boundingSphere.center)),gt.applyMatrix4(A.matrixWorld).applyMatrix4(Ze)),Array.isArray(Fe)){const $e=Le.groups;for(let tt=0,ct=$e.length;tt<ct;tt++){const Xe=$e[tt],ut=Fe[Xe.materialIndex];ut&&ut.visible&&E.push(A,Le,ut,ee,gt.z,Xe,V)}}else Fe.visible&&E.push(A,Le,Fe,ee,gt.z,null,V)}}}const Ie=A.children;for(let We=0,Le=Ie.length;We<Le;We++)Jn(Ie[We],V,ee,$)}function Mi(A,V,ee,$){const{opaque:K,transmissive:Ie,transparent:We}=A;w.setupLightsView(ee),Ke===!0&&oe.setGlobalState(b.clippingPlanes,ee),$&&ae.viewport(Q.copy($)),K.length>0&&yi(K,V,ee),Ie.length>0&&yi(Ie,V,ee),We.length>0&&yi(We,V,ee),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function fi(A,V,ee,$){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[$.id]===void 0){const Xe=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[$.id]=new zn(1,1,{generateMipmaps:!0,type:Xe?On:si,minFilter:zr,samples:Math.max(4,de.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}const Ie=w.state.transmissionRenderTarget[$.id],We=$.viewport||Q;Ie.setSize(We.z*b.transmissionResolutionScale,We.w*b.transmissionResolutionScale);const Le=b.getRenderTarget(),Fe=b.getActiveCubeFace(),$e=b.getActiveMipmapLevel();b.setRenderTarget(Ie),b.getClearColor(J),_e=b.getClearAlpha(),_e<1&&b.setClearColor(16777215,.5),b.clear(),Ht&&O.render(ee);const tt=b.toneMapping;b.toneMapping=fr;const ct=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),w.setupLightsView($),Ke===!0&&oe.setGlobalState(b.clippingPlanes,$),yi(A,ee,$),ze.updateMultisampleRenderTarget(Ie),ze.updateRenderTargetMipmap(Ie),ue.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let ut=0,$t=V.length;ut<$t;ut++){const bt=V[ut],{object:wt,geometry:Mn,material:Ye,group:Ln}=bt;if(Ye.side===Wt&&wt.layers.test($.layers)){const xt=Ye.side;Ye.side=Fn,Ye.needsUpdate=!0,Tm(wt,ee,$,Mn,Ye,Ln),Ye.side=xt,Ye.needsUpdate=!0,Xe=!0}}Xe===!0&&(ze.updateMultisampleRenderTarget(Ie),ze.updateRenderTargetMipmap(Ie))}b.setRenderTarget(Le,Fe,$e),b.setClearColor(J,_e),ct!==void 0&&($.viewport=ct),b.toneMapping=tt}function yi(A,V,ee){const $=V.isScene===!0?V.overrideMaterial:null;for(let K=0,Ie=A.length;K<Ie;K++){const We=A[K],{object:Le,geometry:Fe,group:$e}=We;let tt=We.material;tt.allowOverride===!0&&$!==null&&(tt=$),Le.layers.test(ee.layers)&&Tm(Le,V,ee,Fe,tt,$e)}}function Tm(A,V,ee,$,K,Ie){D!==null&&K.isNodeMaterial&&D.setObject(A,K),A.onBeforeRender(b,V,ee,$,K,Ie),A.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),K.onBeforeRender(b,V,ee,$,A,Ie),K.transparent===!0&&K.side===Wt&&K.forceSinglePass===!1?(K.side=Fn,K.needsUpdate=!0,b.renderBufferDirect(ee,V,$,K,A,Ie),K.side=bs,K.needsUpdate=!0,b.renderBufferDirect(ee,V,$,K,A,Ie),K.side=Wt):b.renderBufferDirect(ee,V,$,K,A,Ie),A.onAfterRender(b,V,ee,$,K,Ie)}function Am(A){let V=0;for(const ee of A)ee.texture!==null&&V++;return V}function Va(A,V,ee){V.isScene!==!0&&(V=Xt);const $=te.get(A),K=w.state.lights,Ie=w.state.shadowsArray,We=K.state.version,Le=le.getParameters(A,K.state,Ie,V,ee,w.state.lightProbeGridArray),Fe=le.getProgramCacheKey(Le);let $e=$.programs;$.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?V.environment:null,$.fog=V.fog;const tt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;$.envMap=L.get(A.envMap||$.environment,tt),$.envMapRotation=$.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,$e===void 0&&(A.addEventListener("dispose",rt),$e=new Map,$.programs=$e,$.programVariants=new Map);let ct=$e.get(Fe);if(ct!==void 0){if($.currentProgram===ct&&$.lightsStateVersion===We)return Rm(A,Le),ct}else Le.uniforms=le.getUniforms(A),D!==null&&A.isNodeMaterial&&D.build(A,ee,Le),A.onBeforeCompile(Le,b),ct=le.acquireProgram(Le,Fe),$e.set(Fe,ct),$.uniforms=Le.uniforms;const Xe=$.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Xe.clippingPlanes=oe.uniform),Rm(A,Le),$.needsLights=LM(A),$.lightsStateVersion=We,$.needsLights&&(Xe.ambientLightColor.value=K.state.ambient,Xe.lightProbe.value=K.state.probe,Xe.sunLights.value=K.state.sun,Xe.sunLightShadows.value=K.state.sunShadow,Xe.directionalLights.value=K.state.directional,Xe.directionalLightShadows.value=K.state.directionalShadow,Xe.spotLights.value=K.state.spot,Xe.spotLightShadows.value=K.state.spotShadow,Xe.rectAreaLights.value=K.state.rectArea,Xe.ltc_1.value=K.state.rectAreaLTC1,Xe.ltc_2.value=K.state.rectAreaLTC2,Xe.pointLights.value=K.state.point,Xe.pointLightShadows.value=K.state.pointShadow,Xe.hemisphereLights.value=K.state.hemi,Xe.sunShadowMatrix.value=K.state.sunShadowMatrix,Xe.sunShadowCascade.value=K.state.sunShadowCascade,Xe.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Xe.spotLightMatrix.value=K.state.spotLightMatrix,Xe.spotLightMap.value=K.state.spotLightMap,Xe.pointShadowMatrix.value=K.state.pointShadowMatrix),$.numLightProbeGrids=Am(w.state.lightProbeGridArray),$.currentProgram=ct,$.uniformsList=null,ct}function RM(A,V,ee,$,K){const Ie=te.get(A),We=Ie.currentProgram.id+","+$+","+K;let Le=Ie.programVariants.get(We);return Le===void 0?(Le=Va(A,V,ee),Ie.programVariants.set(We,Le)):(Ie.currentProgram=Le,Ie.uniformsList=null,Ie.outputColorSpace=$,Ie.toneMapping=K),Le}function bm(A){if(A.uniformsList===null){const V=A.currentProgram.getUniforms();A.uniformsList=Cc.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function Rm(A,V){const ee=te.get(A);ee.outputColorSpace=V.outputColorSpace,ee.batching=V.batching,ee.batchingColor=V.batchingColor,ee.instancing=V.instancing,ee.instancingColor=V.instancingColor,ee.instancingMorph=V.instancingMorph,ee.skinning=V.skinning,ee.morphTargets=V.morphTargets,ee.morphNormals=V.morphNormals,ee.morphColors=V.morphColors,ee.morphTargetsCount=V.morphTargetsCount,ee.numClippingPlanes=V.numClippingPlanes,ee.numIntersection=V.numClipIntersection,ee.vertexAlphas=V.vertexAlphas,ee.vertexTangents=V.vertexTangents,ee.toneMapping=V.toneMapping}function CM(A,V,ee,$,K){V.isScene!==!0&&(V=Xt),ze.resetTextureUnits();const Ie=V.fog,We=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?V.environment:null,Le=z===null?b.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:ht.workingColorSpace,Fe=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,$e=L.get($.envMap||We,Fe),tt=$.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,ct=!!ee.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Xe=!!ee.morphAttributes.position,ut=!!ee.morphAttributes.normal,$t=!!ee.morphAttributes.color;let bt=fr;$.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(bt=b.toneMapping);const wt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,Mn=wt!==void 0?wt.length:0,Ye=te.get($),Ln=w.state.lights;if(Ke===!0&&(Oe===!0||A!==W)){const Ft=A===W&&$.id===N;oe.setState($,A,Ft)}let xt=!1,is=!1;$.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==Ln.state.version||K.isBatchedMesh&&Ye.batching===!1||!K.isBatchedMesh&&Ye.batching===!0||K.isBatchedMesh&&Ye.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ye.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ye.instancing===!1||!K.isInstancedMesh&&Ye.instancing===!0||K.isSkinnedMesh&&Ye.skinning===!1||!K.isSkinnedMesh&&Ye.skinning===!0||K.isInstancedMesh&&Ye.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ye.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ye.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ye.instancingMorph===!1&&K.morphTexture!==null||Ye.envMap!==$e||$.fog===!0&&Ye.fog!==Ie||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==oe.numPlanes||Ye.numIntersection!==oe.numIntersection)||Ye.vertexAlphas!==tt||Ye.vertexTangents!==ct||Ye.morphTargets!==Xe||Ye.morphNormals!==ut||Ye.morphColors!==$t||Ye.morphTargetsCount!==Mn||Ye.numLightProbeGrids!==Am(w.state.lightProbeGridArray)?xt=!0:(Ye.outputColorSpace!==Le||Ye.toneMapping!==bt)&&(is=!0):(xt=!0,Ye.__version=$.version);let yn=Ye.currentProgram;(xt===!0||is===!0)&&(yn=is===!0?RM($,V,K,Le,bt):Va($,V,K),D&&$.isNodeMaterial&&D.onUpdateProgram($,yn,Ye));let ll=!1,Sr=!1,rs=!1;const vt=yn.getUniforms(),fn=Ye.uniforms;if(ae.useProgram(yn.program)&&(ll=!0,Sr=!0,rs=!0),$.id!==N&&(N=$.id,Sr=!0),ll||W!==A){ae.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),vt.setValue(R,"projectionMatrix",A.projectionMatrix),vt.setValue(R,"viewMatrix",A.matrixWorldInverse);const sn=vt.map.cameraPosition;sn!==void 0&&sn.setValue(R,Je.setFromMatrixPosition(A.matrixWorld)),de.logarithmicDepthBuffer&&vt.setValue(R,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&vt.setValue(R,"isOrthographic",A.isOrthographicCamera===!0),W!==A&&(W=A,Sr=!0,rs=!0)}if(Ye.needsLights&&(Ln.state.sunShadowMap.length>0&&vt.setValue(R,"sunShadowMap",Ln.state.sunShadowMap,ze),Ln.state.directionalShadowMap.length>0&&vt.setValue(R,"directionalShadowMap",Ln.state.directionalShadowMap,ze),Ln.state.spotShadowMap.length>0&&vt.setValue(R,"spotShadowMap",Ln.state.spotShadowMap,ze),Ln.state.pointShadowMap.length>0&&vt.setValue(R,"pointShadowMap",Ln.state.pointShadowMap,ze)),K.isSkinnedMesh){vt.setOptional(R,K,"bindMatrix"),vt.setOptional(R,K,"bindMatrixInverse");const Ft=K.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),vt.setValue(R,"boneTexture",Ft.boneTexture,ze))}K.isBatchedMesh&&(vt.setOptional(R,K,"batchingTexture"),vt.setValue(R,"batchingTexture",K._matricesTexture,ze),vt.setOptional(R,K,"batchingIdTexture"),vt.setValue(R,"batchingIdTexture",K._indirectTexture,ze),vt.setOptional(R,K,"batchingColorTexture"),K._colorsTexture!==null&&vt.setValue(R,"batchingColorTexture",K._colorsTexture,ze));const Si=ee.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0)&&se.update(K,ee,yn),(Sr||Ye.receiveShadow!==K.receiveShadow)&&(Ye.receiveShadow=K.receiveShadow,vt.setValue(R,"receiveShadow",K.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&V.environment!==null&&(fn.envMapIntensity.value=V.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=yb()),Sr){if(vt.setValue(R,"toneMappingExposure",b.toneMappingExposure),Ye.needsLights&&PM(fn,rs),Ie&&$.fog===!0&&Se.refreshFogUniforms(fn,Ie),Se.refreshMaterialUniforms(fn,$,ie,fe,w.state.transmissionRenderTarget[A.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){const Ft=y;let sn=0;for(const Qi of w.state.lightProbeGridArray)Qi.texture!==null&&(Ft.textures[sn]=Qi.texture,Ft.min[sn]=Qi.boundingBox.min,Ft.max[sn]=Qi.boundingBox.max,Ft.resolution[sn]=Qi.resolution,sn++);for(const Qi in Ft)Ft[Qi].length=sn;fn.probesSH.value=Ft.textures,fn.probesMin.value=Ft.min,fn.probesMax.value=Ft.max,fn.probesResolution.value=Ft.resolution}Cc.upload(R,bm(Ye),fn,ze)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Cc.upload(R,bm(Ye),fn,ze),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&vt.setValue(R,"center",K.center),vt.setValue(R,"modelViewMatrix",K.modelViewMatrix),vt.setValue(R,"normalMatrix",K.normalMatrix),vt.setValue(R,"modelMatrix",K.matrixWorld),$.uniformsGroups!==void 0){const Ft=$.uniformsGroups;for(let sn=0,Qi=Ft.length;sn<Qi;sn++){const Pm=Ft[sn];Z.update(Pm,yn),Z.bind(Pm,yn)}}return yn}function PM(A,V){A.ambientLightColor.needsUpdate=V,A.lightProbe.needsUpdate=V,A.sunLights.needsUpdate=V,A.sunLightShadows.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function LM(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(A,V,ee){const $=te.get(A);$.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),te.get(A.texture).__webglTexture=V,te.get(A.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:ee,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,V){const ee=te.get(A);ee.__webglFramebuffer=V,ee.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(A,V=0,ee=0){z=A,X=V,U=ee;let $=null,K=!1,Ie=!1;if(A){const Le=te.get(A);if(Le.__useDefaultFramebuffer!==void 0){ae.bindFramebuffer(R.FRAMEBUFFER,Le.__webglFramebuffer),Q.copy(A.viewport),pe.copy(A.scissor),Be=A.scissorTest,ae.viewport(Q),ae.scissor(pe),ae.setScissorTest(Be),N=-1;return}else if(Le.__webglFramebuffer===void 0)ze.setupRenderTarget(A);else if(Le.__hasExternalTextures)ze.rebindTextures(A,te.get(A.texture).__webglTexture,te.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const tt=A.depthTexture;if(Le.__boundDepthTexture!==tt){if(tt!==null&&te.has(tt)&&(A.width!==tt.image.width||A.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(A)}}const Fe=A.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Ie=!0);const $e=te.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray($e[V])?$=$e[V][ee]:$=$e[V],K=!0):A.samples>0&&ze.useMultisampledRTT(A)===!1?$=te.get(A).__webglMultisampledFramebuffer:Array.isArray($e)?$=$e[ee]:$=$e,Q.copy(A.viewport),pe.copy(A.scissor),Be=A.scissorTest}else Q.copy(Me).multiplyScalar(ie).floor(),pe.copy(Pe).multiplyScalar(ie).floor(),Be=He;if(ee!==0&&($=k),ae.bindFramebuffer(R.FRAMEBUFFER,$)&&ae.drawBuffers(A,$),ae.viewport(Q),ae.scissor(pe),ae.setScissorTest(Be),K){const Le=te.get(A.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+V,Le.__webglTexture,ee)}else if(Ie){const Le=V;for(let Fe=0;Fe<A.textures.length;Fe++){const $e=te.get(A.textures[Fe]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Fe,$e.__webglTexture,ee,Le)}}else if(A!==null&&ee!==0){const Le=te.get(A.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Le.__webglTexture,ee)}N=-1};function Cm(A){const V=te.get(A);return(V.__readFormat!==A.format||V.__readType!==A.type)&&(V.__readFormat=A.format,V.__readType=A.type,V.__formatReadable=de.textureFormatReadable(A.format),V.__typeReadable=de.textureTypeReadable(A.type)),V}this.readRenderTargetPixels=function(A,V,ee,$,K,Ie,We,Le=0){if(!(A&&A.isWebGLRenderTarget)){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=te.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&We!==void 0&&(Fe=Fe[We],Array.isArray(Fe)&&(Fe=Fe[0])),Fe){ae.bindFramebuffer(R.FRAMEBUFFER,Fe);try{const $e=A.textures[Le],tt=$e.format,ct=$e.type;A.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Le);const Xe=Cm($e);if(Xe.__formatReadable===!1){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xe.__typeReadable===!1){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-$&&ee>=0&&ee<=A.height-K&&R.readPixels(V,ee,$,K,Ae.convert(tt),Ae.convert(ct),Ie)}finally{const $e=z!==null?te.get(z).__webglFramebuffer:null;ae.bindFramebuffer(R.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(A,V,ee,$,K,Ie,We,Le=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=te.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&We!==void 0&&(Fe=Fe[We],Array.isArray(Fe)&&(Fe=Fe[0])),Fe)if(V>=0&&V<=A.width-$&&ee>=0&&ee<=A.height-K){ae.bindFramebuffer(R.FRAMEBUFFER,Fe);const $e=A.textures[Le],tt=$e.format,ct=$e.type;A.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Le);const Xe=Cm($e);if(Xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ut=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,ut),R.bufferData(R.PIXEL_PACK_BUFFER,Ie.byteLength,R.STREAM_READ),R.readPixels(V,ee,$,K,Ae.convert(tt),Ae.convert(ct),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null);const $t=z!==null?te.get(z).__webglFramebuffer:null;ae.bindFramebuffer(R.FRAMEBUFFER,$t);const bt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await HS(R,bt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,ut),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,Ie),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(ut),R.deleteSync(bt),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,V=null,ee=0){const $=Math.pow(2,-ee),K=Math.floor(A.image.width*$),Ie=Math.floor(A.image.height*$),We=V!==null?V.x:0,Le=V!==null?V.y:0;ze.setTexture2D(A,0),R.copyTexSubImage2D(R.TEXTURE_2D,ee,0,0,We,Le,K,Ie),ae.unbindTexture()},this.copyTextureToTexture=function(A,V,ee=null,$=null,K=0,Ie=0){let We,Le,Fe,$e,tt,ct,Xe,ut,$t;const bt=A.isCompressedTexture?A.mipmaps[Ie]:A.image;if(ee!==null)We=ee.max.x-ee.min.x,Le=ee.max.y-ee.min.y,Fe=ee.isBox3?ee.max.z-ee.min.z:1,$e=ee.min.x,tt=ee.min.y,ct=ee.isBox3?ee.min.z:0;else{const vt=Math.pow(2,-K);We=Math.floor(bt.width*vt),Le=Math.floor(bt.height*vt),A.isDataArrayTexture?Fe=bt.depth:A.isData3DTexture?Fe=Math.floor(bt.depth*vt):Fe=1,$e=0,tt=0,ct=0}$!==null?(Xe=$.x,ut=$.y,$t=$.z):(Xe=0,ut=0,$t=0);const wt=Ae.convert(V.format),Mn=Ae.convert(V.type);let Ye;V.isData3DTexture?(ze.setTexture3D(V,0),Ye=R.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(ze.setTexture2DArray(V,0),Ye=R.TEXTURE_2D_ARRAY):(ze.setTexture2D(V,0),Ye=R.TEXTURE_2D),ae.activeTexture(R.TEXTURE0),ae.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,V.flipY),ae.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),ae.pixelStorei(R.UNPACK_ALIGNMENT,V.unpackAlignment);const Ln=ae.getParameter(R.UNPACK_ROW_LENGTH),xt=ae.getParameter(R.UNPACK_IMAGE_HEIGHT),is=ae.getParameter(R.UNPACK_SKIP_PIXELS),yn=ae.getParameter(R.UNPACK_SKIP_ROWS),ll=ae.getParameter(R.UNPACK_SKIP_IMAGES);ae.pixelStorei(R.UNPACK_ROW_LENGTH,bt.width),ae.pixelStorei(R.UNPACK_IMAGE_HEIGHT,bt.height),ae.pixelStorei(R.UNPACK_SKIP_PIXELS,$e),ae.pixelStorei(R.UNPACK_SKIP_ROWS,tt),ae.pixelStorei(R.UNPACK_SKIP_IMAGES,ct);const Sr=A.isDataArrayTexture||A.isData3DTexture,rs=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){const vt=te.get(A),fn=te.get(V),Si=te.get(vt.__renderTarget),Ft=te.get(fn.__renderTarget);ae.bindFramebuffer(R.READ_FRAMEBUFFER,Si.__webglFramebuffer),ae.bindFramebuffer(R.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let sn=0;sn<Fe;sn++)Sr&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,te.get(A).__webglTexture,K,ct+sn),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,te.get(V).__webglTexture,Ie,$t+sn)),R.blitFramebuffer($e,tt,$e+We,tt+Le,Xe,ut,Xe+We,ut+Le,R.DEPTH_BUFFER_BIT,R.NEAREST);ae.bindFramebuffer(R.READ_FRAMEBUFFER,null),ae.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(K!==0||A.isRenderTargetTexture||te.has(A)){const vt=te.get(A),fn=te.get(V);ae.bindFramebuffer(R.READ_FRAMEBUFFER,I),ae.bindFramebuffer(R.DRAW_FRAMEBUFFER,F);for(let Si=0;Si<Fe;Si++)Sr?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,vt.__webglTexture,K,ct+Si):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,vt.__webglTexture,K),rs?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,fn.__webglTexture,Ie,$t+Si):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,fn.__webglTexture,Ie),K!==0?R.blitFramebuffer($e,tt,$e+We,tt+Le,Xe,ut,Xe+We,ut+Le,R.COLOR_BUFFER_BIT,R.NEAREST):rs?R.copyTexSubImage3D(Ye,Ie,Xe,ut,$t+Si,$e,tt,We,Le):R.copyTexSubImage2D(Ye,Ie,Xe,ut,$e,tt,We,Le);ae.bindFramebuffer(R.READ_FRAMEBUFFER,null),ae.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else rs?A.isDataTexture||A.isData3DTexture?R.texSubImage3D(Ye,Ie,Xe,ut,$t,We,Le,Fe,wt,Mn,bt.data):V.isCompressedArrayTexture?R.compressedTexSubImage3D(Ye,Ie,Xe,ut,$t,We,Le,Fe,wt,bt.data):R.texSubImage3D(Ye,Ie,Xe,ut,$t,We,Le,Fe,wt,Mn,bt):A.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,Ie,Xe,ut,We,Le,wt,Mn,bt.data):A.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,Ie,Xe,ut,bt.width,bt.height,wt,bt.data):R.texSubImage2D(R.TEXTURE_2D,Ie,Xe,ut,We,Le,wt,Mn,bt);ae.pixelStorei(R.UNPACK_ROW_LENGTH,Ln),ae.pixelStorei(R.UNPACK_IMAGE_HEIGHT,xt),ae.pixelStorei(R.UNPACK_SKIP_PIXELS,is),ae.pixelStorei(R.UNPACK_SKIP_ROWS,yn),ae.pixelStorei(R.UNPACK_SKIP_IMAGES,ll),Ie===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&R.generateMipmap(Ye),ae.unbindTexture()},this.initRenderTarget=function(A){te.get(A).__webglFramebuffer===void 0&&ze.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ze.setTextureCube(A,0):A.isData3DTexture?ze.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ze.setTexture2DArray(A,0):ze.setTexture2D(A,0),ae.unbindTexture()},this.resetState=function(){X=0,U=0,z=null,ae.reset(),B.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),n.unpackColorSpace=ht._getUnpackColorSpace()}}const wb=130.81,pt=t=>wb*Math.pow(2,t/12),Zh=[[-12,-5,2,4],[-15,-8,0,7],[-17,-5,-1,4],[-10,-3,2,5]],Ql=[0,2,4,7,9],Vg=[.46,.4,.33],Eb=[[0,-1,2,-1,3,-1,6,-1,-1,1,-1,3,-1,-1,5,-1],[0,2,1,3,6,-1,3,2,0,2,1,3,7,-1,6,3],[0,3,2,6,1,3,7,3,0,3,2,6,5,7,6,3]],Tb=[[0,19,5],[6,16,2],[8,14,7],[16,12,4],[20,16,3],[24,14,7],[32,24,4],[36,21,3],[40,19,6],[48,16,3],[51,19,4],[56,14,7]];function Ab(t){const{ctx:e,out:n}=t.audio,i=e.createDynamicsCompressor();i.threshold.value=-16,i.knee.value=14,i.ratio.value=5,i.attack.value=.004,i.release.value=.2,i.connect(n);const r=e.createGain();r.connect(i);const a=e.createBuffer(2,Math.floor(e.sampleRate*3),e.sampleRate);for(let ie=0;ie<2;ie+=1){const j=a.getChannelData(ie);let ge=0;for(let Me=0;Me<j.length;Me+=1){const Pe=Me/j.length;ge+=(Math.random()*2-1-ge)*(.5-Pe*.4),j[Me]=ge*Math.pow(1-Pe,2.8)*1.6}}const o=e.createConvolver();o.buffer=a;const c=e.createGain();c.gain.value=.42,o.connect(c).connect(i);const l=e.createGain();l.connect(o);const h=e.createDelay(1);h.delayTime.value=.36;const p=e.createGain();p.gain.value=.36;const m=e.createBiquadFilter();m.type="lowpass",m.frequency.value=1500,h.connect(m).connect(p).connect(h),p.connect(r);const f=e.createGain();f.connect(r),f.connect(l),f.connect(h);const u=e.createBuffer(1,e.sampleRate*2,e.sampleRate),x=u.getChannelData(0);for(let ie=0;ie<x.length;ie+=1)x[ie]=Math.random()*2-1;const v=(ie,j,ge,Me)=>{const Pe=e.createBufferSource();Pe.buffer=u,Pe.loop=!0;const He=e.createBiquadFilter();He.type=ie,He.frequency.value=j,He.Q.value=ge;const ke=e.createGain();return ke.gain.value=Me,Pe.connect(He).connect(ke).connect(r),Pe.start(),{gain:ke,filter:He}},d=v("lowpass",130,.4,.34),g=v("bandpass",420,.6,.05),M=v("bandpass",700,.8,0),y=e.createBiquadFilter();y.type="lowpass",y.frequency.value=420;const E=e.createGain();E.gain.value=.035,y.connect(E).connect(r),E.connect(l);const w=Zh[0].map(ie=>[-6,5].map(j=>{const ge=e.createOscillator();return ge.type="sawtooth",ge.frequency.value=pt(ie),ge.detune.value=j,ge.connect(y),ge.start(),ge})),_=(ie,j,ge,Me)=>{const Pe=e.createGain();Pe.gain.value=0;const He=e.createBiquadFilter();He.type="lowpass",He.frequency.value=j,He.connect(Pe).connect(r),ge&&Pe.connect(l);const ke=e.createOscillator();ke.frequency.value=5.2;const at=e.createGain();at.gain.value=Me,ke.connect(at),ke.start();for(const[Ke,Oe,Ze]of ie){const Je=e.createOscillator();Je.type=Ze,Je.frequency.value=pt(Ke),at.connect(Je.detune);const gt=e.createGain();gt.gain.value=Oe,Je.connect(gt).connect(He),Je.start()}return Pe},S=_([[12,.5,"triangle"],[19,.3,"sine"],[24,.18,"sine"]],1200,!0,9),C=_([[-19,1,"sawtooth"],[-18,1,"sawtooth"]],260,!1,0),b=_([[30.4,.5,"sine"],[37.2,.3,"sine"],[30.9,.4,"sine"]],4e3,!0,22),P=e.createStereoPanner();P.connect(r);const D=e.createGain();P.connect(D).connect(l),D.gain.value=.5;let k=1,I=!1;const F=(ie,j,ge,Me,Pe,He=0,ke=.008,at=.6,Ke=null)=>{const Oe=e.currentTime+Math.max(0,He),Ze=e.createOscillator();Ze.type=ie,Ze.frequency.setValueAtTime(Math.max(10,j),Oe),Ze.frequency.exponentialRampToValueAtTime(Math.max(10,ge),Oe+Me);const Je=e.createGain();if(Je.gain.setValueAtTime(1e-4,Oe),Je.gain.exponentialRampToValueAtTime(Math.max(2e-4,Pe*(Ke?1:k)),Oe+ke),Je.gain.exponentialRampToValueAtTime(1e-4,Oe+Me),Ze.connect(Je),Ke)Je.connect(Ke);else if(I)Je.connect(P);else{Je.connect(r);const gt=e.createGain();gt.gain.value=at,Je.connect(gt).connect(l)}Ze.start(Oe),Ze.stop(Oe+Me+.05)},X=(ie,j,ge,Me,Pe,He,ke=0,at=null)=>{const Ke=e.currentTime+Math.max(0,ke),Oe=e.createBufferSource();Oe.buffer=u;const Ze=e.createBiquadFilter();Ze.type=ie,Ze.Q.value=Me,Ze.frequency.setValueAtTime(j,Ke),Ze.frequency.exponentialRampToValueAtTime(ge,Ke+Pe);const Je=e.createGain();Je.gain.setValueAtTime(1e-4,Ke),Je.gain.exponentialRampToValueAtTime(Math.max(2e-4,He*(at?1:k)),Ke+.015),Je.gain.exponentialRampToValueAtTime(1e-4,Ke+Pe),Oe.connect(Ze).connect(Je),at?Je.connect(at):I?Je.connect(P):(Je.connect(r),Je.connect(l)),Oe.start(Ke,Math.random()),Oe.stop(Ke+Pe+.05)},U=(ie,j,ge=0)=>{F("sine",pt(ie),pt(ie),1.5,j,ge,.004,.9),F("sine",pt(ie)*2.76,pt(ie)*2.76,.5,j*.35,ge,.003)},z=(ie,j)=>{for(let ge=0;ge<ie;ge+=1){const Me=300+Math.random()*600;F("sine",Me,Me*1.9,.09,j,ge*.05+Math.random()*.04,.006,.3)}},N=(ie,j,ge)=>{const Me=Math.min(2,Math.max(0,ge.act)),Pe=ie%16,He=Zh[Math.floor(ie/16)%Zh.length],ke=Vg[Me];if(Pe===0){const Ke=e.currentTime+j;He.forEach((Oe,Ze)=>{for(const Je of w[Ze])Je.frequency.setTargetAtTime(pt(Oe-(ge.turn>.5&&Ze===2?1:0)),Ke,.5)})}const at=Eb[Me][Pe];if(at>=0){const Ke=pt(He[at%4]+(at>3?12:0)+12),Oe=(Pe%8===0?.075:.05)*(.75+ge.warmth*.5);F("triangle",Ke,Ke,.7,Oe,j,.004,0,f),F("sine",Ke*2,Ke*2,.25,Oe*.4,j,.003,0,f)}if(Me>0&&(Pe%8===0||Pe%8===5||Me>1&&Pe%8===3)){const Ke=pt(He[0]);F("triangle",Ke,Ke,ke*2.2,.13,j,.012,.1),F("sine",Ke/2,Ke/2,ke*2.2,.12,j,.012,0)}if(Me>0&&Pe%4===2&&X("highpass",5200,4200,.7,.06,Me>1?.035:.018,j,f),Me>1&&((Pe%8===0||Pe%8===6)&&F("sine",118,46,.24,.24,j,.005,.15),Pe%8===4&&(F("sine",196,92,.18,.12,j,.004,.4),X("bandpass",1400,700,.8,.12,.05,j)),Pe%2===1&&X("highpass",7e3,6e3,.7,.035,.014,j)),ge.warmth>.08&&ge.danger<.6)for(const[Ke,Oe,Ze]of Tb){if(Ke!==ie%64)continue;const Je=.03+ge.warmth*.045;F("sine",pt(Oe+12),pt(Oe+12),Ze*ke*1.15,Je,j,.07,1),F("triangle",pt(Oe),pt(Oe),Ze*ke*1.1,Je*.55,j,.09,.8)}};let W=0,Q=0,pe=0,Be=-1,J=3,_e=0,Te=0,fe=.5;return{update(ie,j){const ge=e.currentTime;if(ge!==Be){for(Be=ge,W+=ie,d.gain.gain.setTargetAtTime(.3+Math.sin(W*.23)*.07+j.turn*.25,ge,.4),g.gain.gain.setTargetAtTime(.045+Math.sin(W*.37)*.02+j.turn*.12+j.surge*.4,ge,j.surge>.2?.15:.4),g.filter.frequency.setTargetAtTime(400+Math.sin(W*.19)*140+j.turn*380+j.surge*700,ge,.4),M.gain.gain.setTargetAtTime(j.speed*.055*(.7+.3*Math.sin(W*9)),ge,.08),S.gain.setTargetAtTime(j.calling?.12:0,ge,j.calling?.06:.16),C.gain.setTargetAtTime(j.danger*.17,ge,.25),b.gain.setTargetAtTime(j.jelly*j.jelly*.028,ge,.2),E.gain.setTargetAtTime(.03+j.warmth*.02,ge,1),y.frequency.setTargetAtTime(380+j.warmth*900+Math.sin(W*.3)*90,ge,.8),pe<ge-.3&&(pe=ge+.05);pe<ge+.12;)N(Q,pe-ge,j),pe+=Vg[Math.min(2,Math.max(0,j.act))]*(1-j.turn*.12),Q+=1;if(fe-=ie,fe<=0&&(fe=.25+Math.random()*1.1/Math.max(1,j.followers),j.followers>0)){const Me=pt(Ql[Math.floor(Math.random()*5)]+36);F("sine",Me,Me*1.12,.1,.016,0,.01,1),Math.random()<.5&&F("sine",Me*1.12,Me*1.34,.08,.012,.09,.01,1)}Te-=ie,j.prise>0&&Te<=0&&(Te=.11,F("square",260+j.prise*420,240+j.prise*420,.05,.03,0,.004,.2)),J-=ie,J<=0&&(J=2.4+Math.random()*3,z(3+Math.floor(Math.random()*4),.022)),_e-=ie,j.turn>.05&&_e<=0&&(_e=1.25-j.turn*.65,F("sine",74,42,.22,.3*(.4+j.turn*.6),0,.01,.1),F("sine",66,40,.2,.2*(.4+j.turn*.6),.17,.01,.1))}},place(ie,j){I=Math.abs(ie)>.05||j<.98,k=.25+.75*Math.min(1,Math.max(0,j)),I&&P.pan.setValueAtTime(Math.max(-.85,Math.min(.85,ie)),e.currentTime)},chime(ie){const j=Ql[(ie-1)%Ql.length]+12+Math.min(1,Math.floor((ie-1)/Ql.length))*12;U(j,.13),U(j+7,.05,.07)},play(ie){if(e.currentTime!==0)switch(ie){case"kick":X("bandpass",500,1500,.8,.32,.26),z(6,.035);break;case"flash":X("highpass",3e3,900,.5,.5,.2),F("triangle",1500,220,.5,.2),F("sine",110,45,.4,.34);break;case"dim":F("square",210,150,.1,.035);break;case"winded":z(9,.045),F("sine",260,130,.35,.07);break;case"full":[0,4,7,12,16].forEach((j,ge)=>U(j+12,.11,ge*.11)),F("triangle",pt(-12),pt(-12),2.4,.16,0,.05),X("bandpass",700,3200,.6,1.3,.09);break;case"growl":F("sawtooth",70,112,.7,.15,0,.12),F("sawtooth",74,119,.7,.12,0,.12),X("lowpass",300,160,2,.7,.3);break;case"strike":X("bandpass",260,1300,1.1,.35,.4),F("sawtooth",160,55,.35,.15);break;case"caught":F("square",720,210,.3,.07),X("lowpass",900,200,1,.18,.4);break;case"swallowed":F("sine",190,52,.7,.24),F("triangle",pt(3),pt(-4),.9,.08,.1);break;case"bite":X("lowpass",1300,130,1,.28,.55),F("sine",130,38,.4,.4);break;case"rescue":[7,12,19].forEach((j,ge)=>U(j+12,.1,ge*.08));break;case"repel":F("sawtooth",210,62,.55,.13,0,.02),X("bandpass",1600,300,1.4,.4,.2);break;case"ready":U(24,.04);break;case"tide":F("triangle",pt(-5),pt(-6),2.2,.17,0,.3),F("triangle",pt(1),pt(0),2.2,.1,0,.3);break;case"shoal":[16,14,19,21].forEach((j,ge)=>U(j+12,.035,ge*.14));break;case"sting":X("highpass",2600,7e3,.8,.22,.3),F("square",940,180,.24,.08),F("sine",1900,1300,.4,.06,.03);break;case"startle":F("sine",1150,1750,.09,.06),F("sine",1350,2050,.09,.05,.07);break;case"shove":F("sine",240,520,.22,.14),F("sine",360,170,.3,.09,.08);break;case"clam":F("triangle",96,150,.4,.13,0,.05),z(5,.03),U(19,.03,.2);break;case"pearl":[12,16,19,24,28].forEach((j,ge)=>U(j+5,.08,ge*.06)),X("highpass",4e3,8e3,.5,.3,.05);break;case"pinch":X("lowpass",2200,240,1,.16,.55),F("square",190,60,.2,.12);break;case"lantern":F("sine",90,60,.3,.3),X("bandpass",900,2600,.7,.5,.12),[0,7,12].forEach((j,ge)=>U(j+5,.08,.08+ge*.1));break;case"lanternOut":F("triangle",pt(12),pt(5),.7,.09,0,.02),X("lowpass",1400,300,.6,.4,.07);break;case"surgeWarn":F("sawtooth",58,87,1.6,.11,0,.5),X("bandpass",200,620,.9,2.2,.16);break;case"surge":X("bandpass",420,1100,.5,1.6,.5),F("sine",62,34,1.2,.34,0,.05);break;case"act":F("triangle",pt(-12),pt(-12),2.6,.17,0,.12),F("triangle",pt(-5),pt(-5),2.6,.12,.25,.12),U(16,.06,.5),U(14,.05,.95);break;case"mate":F("sawtooth",58,92,.9,.14,0,.14),F("sawtooth",84,130,.9,.1,.5,.14);break;case"win":[0,4,7,11,12,16,19,24].forEach((j,ge)=>U(j+12,.1,ge*.14)),F("triangle",pt(-12),pt(-12),4,.15,0,.2),[12,16,19].forEach(j=>F("triangle",pt(j),pt(j),3.6,.05,1.1,.5));break;default:[7,3,0,-5].forEach((j,ge)=>F("triangle",pt(j),pt(j-1),1.3,.12,ge*.34,.04)),X("lowpass",500,90,.5,2.4,.4);break}}}}const _m=24,mr=6.5,bb=16,vM=2,Rb=3;class Cb{constructor(){this.all=Array.from({length:vM},()=>({x:0,z:0,left:0,age:0,smothered:0}))}reset(){for(const e of this.all)e.left=0,e.age=0,e.smothered=0}plant(e,n){let i=this.all[0];for(const r of this.all)r.left<i.left&&(i=r);i.x=e,i.z=n,i.left=_m,i.age=0,i.smothered=0}near(e,n,i){let r=i,s=null;for(const a of this.all){if(a.left<=0)continue;const o=Math.hypot(a.x-e,a.z-n);o<r&&(r=o,s=a)}return s}step(e,n){let i=null;for(const r of this.all)r.left<=0||(r.age+=e,r.smothered=n.filter(s=>s.here&&Math.hypot(s.x-r.x,s.z-r.z)<3.6).length,r.left-=e*(1+r.smothered*.8),r.left<=0&&(r.left=0,i=r));return i}}const Ur=42,It=5.2,Wi=.62,en=12,Qh=(t,e,n)=>{const i=t*Math.PI/180,r=Math.sin(i)*30,s=-Math.cos(i)*30;return{x:r,z:s,gate:Math.atan2(-r,-s),name:e,color:n}},mt=[Qh(0,"Amber",16758861),Qh(120,"Rose",16743836),Qh(240,"Jade",6285488)],Gi=[60,180,300].map(t=>{const e=t*Math.PI/180,n=Math.sin(e)*43,i=-Math.cos(e)*43;return{x:n,z:i,angle:Math.atan2(n,i)}}),sr=[{x:-13,z:-12,r:6},{x:14,z:-13,r:6.5},{x:1,z:15,r:5.8},{x:-35,z:-4,r:5.5},{x:35,z:-5,r:5.5},{x:13,z:31,r:6},{x:-14,z:31,r:6.2},{x:-20,z:-30,r:6},{x:20,z:-31,r:5.8},{x:-16,z:6,r:4.4},{x:17,z:4,r:3.8}],Xd=[{x:8.5,z:-21.5,r:2.2},{x:-8,z:-22.5,r:1.8},{x:25,z:-14,r:2.6},{x:-25,z:-14,r:2.2},{x:-6,z:24,r:2},{x:7,z:24.5,r:1.6},{x:32,z:26,r:2.4},{x:-32,z:26,r:2.3},{x:38,z:8,r:2},{x:-38,z:8,r:1.8},{x:7.5,z:-6.5,r:1.3},{x:-7,z:-1.5,r:1.1},{x:-4,z:-39,r:1.8}],_M=[{x:1.5,z:-11},{x:31,z:-20},{x:-31,z:-20},{x:0,z:36.5},{x:-8.5,z:12.5},{x:36.5,z:17},{x:-36.5,z:17}],Jl=(t,e)=>{const n=Math.sin(t*127.1+e*311.7)*43758.5453;return n-Math.floor(n)};function ar(t,e){const n=Math.floor(t),i=Math.floor(e);let r=t-n,s=e-i;r=r*r*(3-2*r),s=s*s*(3-2*s);const a=Jl(n,i),o=Jl(n+1,i),c=Jl(n,i+1),l=Jl(n+1,i+1);return a+(o-a)*r+(c-a)*s+(a-o-c+l)*r*s}function ln(t,e){let n=(ar(t*.09+4,e*.09)-.5)*2.2+(ar(t*.26,e*.26+9)-.5)*.7;for(const r of mt){const s=Math.hypot(t-r.x,e-r.z);s<11&&(n*=Math.min(1,Math.max(0,(s-6)/5)))}const i=Math.hypot(t,e);if(i>42.5){const r=Math.min(1,(i-42.5)/9);n+=r*r*(3-2*r)*(7+ar(t*.16,e*.16)*6)+Math.max(0,i-51)*.12}return n}function Wu(t,e){let n=0;for(const i of sr){const r=Math.hypot(t-i.x,e-i.z);r<i.r&&(n=Math.max(n,Math.min(1,(i.r-r)/1.6)))}return n}function Br(t,e){let n=e-t;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return n}function Ma(t,e,n=Ur){for(const r of Xd){const s=t.x-r.x,a=t.z-r.z,o=Math.hypot(s,a),c=r.r+e;if(o<c){const l=o>.001?c/o:1;t.x=r.x+(o>.001?s*l:c),t.z=r.z+a*l}}const i=Math.hypot(t.x,t.z);i>n&&(t.x*=n/i,t.z*=n/i)}const hu=13,Wg=6,or=45,fu=9,ya=5,Pb=()=>({x:0,z:0,vx:0,vz:0,heading:0,state:"away",pen:-1,herded:0,calm:0,panic:0,phase:0,glow:.5});class Lb{constructor(){this.horses=Array.from({length:or},Pb),this.inPen=mt.map(()=>0),this.shoals=0,this.heard=new Set}reset(){this.inPen.fill(0),this.horses.forEach((e,n)=>{e.vx=0,e.vz=0,e.state="away",e.pen=-1,e.herded=0,e.calm=0,e.panic=0,e.phase=n*2.39,e.glow=.5}),this.shoals=0,this.arrive(0,0)}arrive(e,n){const i=this.shoals*fu;if(i>=or)return;this.shoals+=1;const r=[];for(i===0&&r.push(sr[0],sr[1],sr[2]);r.length<3;){let s=-1/0,a=sr[0];for(const o of sr){if(r.includes(o))continue;let c=Math.min(30,Math.hypot(o.x-e,o.z-n))+Math.random()*14;mt.forEach((l,h)=>{this.inPen[h]<en&&Math.hypot(o.x-l.x,o.z-l.z)<22&&(c-=7)});for(const l of r)Math.hypot(o.x-l.x,o.z-l.z)<24&&(c-=20);c>s&&(s=c,a=o)}r.push(a)}for(let s=0;s<fu;s+=1){const a=this.horses[i+s],o=r[s%3],c=Math.floor(s/3)*2.1+s;a.x=o.x+Math.sin(c)*1.9,a.z=o.z+Math.cos(c)*1.9,a.heading=c,a.state="free"}}get loose(){return this.horses.filter(e=>e.state==="free"||e.state==="held").length}get following(){return this.heard.size}get living(){return this.horses.filter(e=>e.state!=="gone").length}get penned(){return this.inPen.reduce((e,n)=>e+n,0)}scatter(e,n,i){for(const r of this.horses){if(r.state!=="free"||Math.hypot(r.x-e,r.z-n)>i)continue;r.panic=1.5,r.calm=0;const s=Math.hypot(r.x-e,r.z-n)||1;r.vx=(r.x-e)/s*5.5,r.vz=(r.z-n)/s*5.5}}step(e,n,i,r,s,a,o){this.listen(i);for(let c=0;c<this.horses.length;c+=1){const l=this.horses[c];if(l.state==="penned"){this.stepPenned(l,c,e,n);continue}if(l.state!=="free")continue;l.herded=Math.max(0,l.herded-e),l.calm=Math.max(0,l.calm-e),l.panic=Math.max(0,l.panic-e);let h=0,p=0,m=0,f=0,u=0,x=0,v=0;for(const P of this.horses){if(P===l||P.state!=="free")continue;const D=P.x-l.x,k=P.z-l.z,I=Math.hypot(D,k);if(!(I>7)&&(v+=1,m+=D,f+=k,u+=P.vx,x+=P.vz,I<1.7)){const F=(1.7-I)*5/Math.max(.2,I);h-=D*F,p-=k*F}}v>0&&(h+=m/v*.55+(u/v-l.vx)*.5,p+=f/v*.55+(x/v-l.vz)*.5);let d=.7;h+=Math.sin(n*.31+l.phase)*.5,p+=Math.cos(n*.27+l.phase*1.7)*.5;const g=i.x-l.x,M=i.z-l.z,y=Math.hypot(g,M)||1;if(this.heard.has(c)){l.herded=1.6,l.calm=2.4;const P=y>2.4?Math.min(9,4+y):-2;h+=g/y*P,p+=M/y*P,d=y>5?5:4}else if(l.calm>0)d=2.6;else{const P=2.6+(Wg-2.6)*Math.min(1,i.speed/4);if(y<P){const D=(1-y/P)*26+3;h-=g/y*D,p-=M/y*D,l.herded=1.4,d=4.2}else l.herded>0&&(d=2.4)}let E=!1;for(const P of a){if(P.left<=0||this.heard.has(c))continue;const D=P.x-l.x,k=P.z-l.z,I=Math.hypot(D,k)||1;I>bb||(E=!0,y>Wg*.6&&(l.calm=Math.max(l.calm,.3)),I>2.6&&(h+=D/I*5,p+=k/I*5,d=Math.max(d,2.8)))}for(const P of r){const D=l.x-P.x,k=l.z-P.z,I=Math.hypot(D,k)||1;!P.fearsome||I>6.5||(h+=D/I*13*(1-I/8),p+=k/I*13*(1-I/8),d=Math.max(d,4.2))}l.panic>0&&(d=5.6);for(let P=0;P<mt.length;P+=1){const D=mt[P],k=l.x-D.x,I=l.z-D.z,F=Math.hypot(k,I);if(this.heard.has(c)&&F<It+1.8&&F>.1){const X=Math.hypot(i.x-D.x,i.z-D.z)<It+.5,U=Br(Math.atan2(k,I),X?D.gate:Math.atan2(i.x-D.x,i.z-D.z));Math.abs(U)>.35&&(h+=I/F*Math.sign(U)*12,p-=k/F*Math.sign(U)*12)}if(l.herded>0&&this.inPen[P]<en&&F<It+7){const X=Math.abs(Br(D.gate,Math.atan2(k,I)));if(X<1.15){const U=X<Wi*.75,z=D.x+(U?0:Math.sin(D.gate)*(It+1.2)),N=D.z+(U?0:Math.cos(D.gate)*(It+1.2)),W=Math.hypot(z-l.x,N-l.z)||1;h+=(z-l.x)/W*15,p+=(N-l.z)/W*15}}}const w=Wu(l.x,l.z);d*=1-w*.22;const _=l.herded>0||l.panic>0?1.4:2.6;l.vx+=(h-l.vx*_)*e,l.vz+=(p-l.vz*_)*e;const S=Math.hypot(l.vx,l.vz);if(S>d){const P=1+(d/S-1)*Math.min(1,e*8);l.vx*=P,l.vz*=P}const C=E?.05:1-w*.9;l.x+=(l.vx+s.x*C)*e,l.z+=(l.vz+s.z*C)*e,Ma(l,.6,Ur-1.5);for(let P=0;P<mt.length;P+=1){const D=mt[P],k=l.x-D.x,I=l.z-D.z,F=Math.hypot(k,I)||.01;if(F>It+.8)continue;if(Math.abs(Br(D.gate,Math.atan2(k,I)))<Wi&&l.herded>0&&this.inPen[P]<en){if(F>It-.7)continue;l.state="penned",l.pen=P,l.panic=0,this.inPen[P]+=1,o(c,P);break}l.x=D.x+k/F*(It+.8),l.z=D.z+I/F*(It+.8)}this.turn(l,e);const b=l.panic>0?1:l.herded>0?.95:.55;l.glow+=(b-l.glow)*Math.min(1,e*4)}}listen(e){if(!e.calling){this.heard.clear();return}const n=[];this.horses.forEach((i,r)=>{if(i.state!=="free"||i.panic>0)return;const s=Math.hypot(i.x-e.x,i.z-e.z);s<hu&&n.push({i:r,d:s-(this.heard.has(r)?6:0)})}),n.sort((i,r)=>i.d-r.d),this.heard.clear();for(const i of n.slice(0,ya))this.heard.add(i.i)}turn(e,n){Math.hypot(e.vx,e.vz)>.25&&(e.heading+=Br(e.heading,Math.atan2(e.vx,e.vz))*Math.min(1,n*5))}stepPenned(e,n,i,r){const s=mt[e.pen],a=r*.35+n*Math.PI*2/en,o=(n%2?3.3:1.7)+Math.sin(r*.5+e.phase)*.4,c=s.x+Math.sin(a)*o,l=s.z+Math.cos(a)*o,h=Math.max(-3,Math.min(3,(c-e.x)*1.6)),p=Math.max(-3,Math.min(3,(l-e.z)*1.6));e.vx+=(h-e.vx)*Math.min(1,i*4),e.vz+=(p-e.vz)*Math.min(1,i*4),e.x+=e.vx*i,e.z+=e.vz*i,this.turn(e,i),e.glow+=(.8-e.glow)*Math.min(1,i*2)}}const jl=2.4,Xg=3.6,Ib=.45,xM=2.5,Db=.95,Yg=3;class Nb{constructor(){this.all=_M.map(e=>({x:e.x,z:e.z,pearl:!1,open:0,prise:0,shudder:!1,clock:0})),this.at=this.all[0],this.grow=0}reset(){const e=this.all.slice(1).map(n=>({clam:n,order:Math.random()})).sort((n,i)=>n.order-i.order);this.all.forEach(n=>{n.pearl=n===this.all[0],n.open=0,n.prise=0,n.shudder=!1,n.clock=jl}),e.slice(0,Yg-1).forEach(n=>{n.clam.pearl=!0,n.clam.clock=Math.random()*jl}),this.grow=0}step(e,n,i){let r="none";if(this.all.filter(a=>a.pearl).length<Yg&&(this.grow+=e,this.grow>13)){this.grow=0;const a=this.all.filter(c=>!c.pearl&&c.open<=0&&Math.hypot(c.x-n,c.z-i)>12),o=a[Math.floor(Math.random()*a.length)];o&&(o.pearl=!0,o.clock=0)}for(const a of this.all){if(!a.pearl){a.open=Math.max(0,a.open-e*1.6),a.prise=0,a.shudder=!1;continue}const o=Math.hypot(a.x-n,a.z-i)<xM,c=a.clock;a.clock+=e;const l=a.clock-jl;if(c<jl&&l>=0&&r==="none"&&(r="open",this.at=a),l>=Xg){a.clock=0,a.open=0,a.prise=0,a.shudder=!1,o&&(r="pinch",this.at=a);continue}a.shudder=l>Xg-1,a.open=l<0?0:Math.min(1,l/Ib)*(a.shudder?.86:1),o&&a.open>.6?(a.prise+=e/Db,a.prise>=1&&(a.pearl=!1,a.prise=0,r="pearl",this.at=a)):a.prise=Math.max(0,a.prise-e*2)}return r}}const ec=(t,e,n,i)=>t.device==="touch"?e:t.device==="gamepad"?i:n;class Ub{constructor(e){this.waiting=[],this.busy=0,this.told=new Set,this.kit=e}start(){this.waiting=[],this.busy=0,this.told.clear()}now(e,n){this.kit.hud.say(e,n),this.busy=Math.min(n,2.6)}once(e,n,i){return this.told.has(e)?!1:(this.told.add(e),this.waiting.push({text:n,seconds:i}),!0)}step(e,n,i){if(this.lessons(n,i),this.busy-=e,this.busy>0)return;const r=this.waiting.shift();r&&(this.kit.hud.say(r.text,r.seconds),this.busy=Math.max(3.4,r.seconds*.75))}lessons(e,n){e.time>.4&&this.once("kelp","Seahorses are sheltering in the kelp. Swim up to a glow.",5),e.flock.horses.some(i=>i.state==="free"&&Math.hypot(i.x-e.x,i.z-e.z)<hu-3)&&this.once("call",`${ec(n,"Hold Call","Hold the left mouse button or F","Hold the right trigger")}. Up to ${ya} will follow you while your breath lasts.`,7),e.flock.following>=2&&this.once("gate","Lead them through the lit gate of a pen. The arrow points to the nearest one.",6),e.flock.penned>=3&&(this.once("tide","Each seahorse penned holds the tide off a little longer.",5),this.once("pearl","A clam is opening. Reach in for the pearl, and pull away when the shell shudders.",6)),e.clams.all.some(i=>i.pearl&&Math.hypot(i.x-e.x,i.z-e.z)<xM+1.5)&&this.once("pearl","Reach into an open clam for its pearl, and pull away when the shell shudders.",6)}hear(e,n,i){switch(e.kind){case"eelOut":!this.once("moray",`The moray is out, and it takes strays. ${ec(i,"Tap Flash","Right click or press G","Pull the left trigger")} to drive it off.`,6)&&n.act===0&&this.now("The moray is out.",2.5);break;case"caught":this.now("It has one. Flash it before it gets home.",3.5);break;case"swallowed":this.now(e.n>0?`Lost one. You can lose ${e.n} more and still fill the pens.`:"Lost one. You need every seahorse that is left.",4);break;case"rescue":this.now("It let go.",2);break;case"eelStung":this.now("It ran into a jelly and turned for home.",3);break;case"pearl":this.once("lantern",`A pearl makes a lantern. ${ec(i,"Tap Plant","Press E","Press X")} to set it down: seahorses gather there, and the moray keeps out.`,7);break;case"pinch":this.now("Pinched. Pull away when the shell shudders.",3);break;case"sting":this.once("sting","Jellies follow light. Lure them off with a lantern, or let the moray run into one.",6);break;case"act":e.n===1?this.once("bloom",`Moon jellies are drifting in. They sting and scatter seahorses. ${ec(i,"Tap Kick","Press Shift","Press B")} to shove them aside.`,7):this.once("turn","The tide is stirring. Surges sweep loose seahorses away, unless kelp or a lantern shelters them.",7),n.act>=n.tuning.surgeFrom&&this.once("surge","Watch the arrows: they show which way the water is about to run.",5);break;case"mate":this.once("mate","A second moray has joined the hunt.",5);break;case"full":{const r=3-n.full;r>0&&this.now(`That pen is full. ${r===1?"One pen":"Two pens"} to go.`,3.5);break}case"noLantern":this.now("No pearl in hand. Open clams hold them, and your chart shows where.",3.5);break;case"tideLow":this.now("The tide is about to turn. Pen a seahorse to hold it off.",4.5);break}}}function ns(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function $n(t,e,n,i){const r=new Float32Array(t*t),s=ns(i);let a=.5,o=0,c=e;for(let l=0;l<n;l+=1){const h=new Float32Array(c*c);for(let m=0;m<h.length;m+=1)h[m]=s();const p=t/c;for(let m=0;m<t;m+=1){const f=m/p,u=Math.floor(f)%c,x=(u+1)%c;let v=f-Math.floor(f);v=v*v*(3-2*v);for(let d=0;d<t;d+=1){const g=d/p,M=Math.floor(g)%c,y=(M+1)%c;let E=g-Math.floor(g);E=E*E*(3-2*E);const w=h[u*c+M],_=h[u*c+y],S=h[x*c+M],C=h[x*c+y];r[m*t+d]+=a*(w+(_-w)*E+(S-w)*v+(w-_-S+C)*E*v)}}o+=a,a*=.5,c*=2}for(let l=0;l<r.length;l+=1)r[l]/=o;return r}function du(t,e,n){const i=new Jx(t);return e&&(i.wrapS=Yo,i.wrapT=Yo),n&&(i.colorSpace=ni),i.anisotropy=8,i.needsUpdate=!0,i}function pu(t){return t.getContext("2d")}function Ds(t,e,n){const i=t.canvas2d(e,e),r=t.canvas2d(e,e),s=pu(i),a=pu(r),o=s.createImageData(e,e),c=a.createImageData(e,e);for(let l=0;l<e;l+=1)for(let h=0;h<e;h+=1){const p=l*e+h,[m,f,u,x]=n(h,l,p);o.data[p*4]=m*255,o.data[p*4+1]=f*255,o.data[p*4+2]=u*255,o.data[p*4+3]=255;const v=x*255;c.data[p*4]=v,c.data[p*4+1]=v,c.data[p*4+2]=v,c.data[p*4+3]=255}return s.putImageData(o,0,0),a.putImageData(c,0,0),{map:du(i,!0,!0),bump:du(r,!0,!1)}}function Fb(t){const n=$n(512,4,4,5),i=$n(512,3,5,17),r=$n(512,128,2,29),s=ns(41);return Ds(t,512,(a,o,c)=>{const l=.5+.5*Math.sin(o/512*Math.PI*2*9+(n[c]-.5)*22+Math.sin(a/512*Math.PI*2)*1.6),h=Math.pow(l,1.6),p=s()>.994?.3:0,m=Math.min(1,Math.max(0,i[c]*2.6-.75)),f=.62+h*.26*m+(i[c]-.5)*.34+(r[c]-.5)*.25+p;return[Math.min(1,f*.98),Math.min(1,f*.93),Math.min(1,f*.82),Math.min(1,h*.75*m+r[c]*.25)]})}function Ob(t){const n=$n(512,4,6,71),i=$n(512,5,4,83),r=$n(512,32,3,97);return Ds(t,512,(s,a,o)=>{const c=1-Math.abs(n[o]-.5)*2,l=Math.max(0,.4-r[o])*1.1,h=Math.max(.12,.1+n[o]*.72+c*.1+(r[o]-.5)*.3-l);let p=h*.72,m=h*.78,f=h*.8;const u=Math.min(1,Math.max(0,(i[o]-.54)*5))*.62;p+=(h*1-p)*u,m+=(h*.5-m)*u,f+=(h*.66-f)*u;const x=Math.min(1,Math.max(0,(.46-i[o])*5))*.8;return p+=(h*.42-p)*x,m+=(h*.66-m)*x,f+=(h*.4-f)*x,[Math.min(1,p),Math.min(1,m),Math.min(1,f),Math.min(1,Math.max(0,n[o]*.8+c*.2-l*.6))]})}function zb(t){const n=$n(256,4,4,113),i=$n(256,64,2,127);return Ds(t,256,(r,s,a)=>{const o=r/256,c=Math.exp(-Math.pow((o-.5)*16,2)),l=.5+.5*Math.sin(o*Math.PI*2*9+Math.sin(s/256*Math.PI*4)*1.4+n[a]*5),h=.55+l*.16+c*.3+(n[a]-.5)*.5+(i[a]-.5)*.14;return[Math.min(1,h),Math.min(1,h*.98),Math.min(1,h*.8),Math.min(1,l*.5+c*.5)]})}function ol(t){const i=ns(131),r=Array.from({length:16*16*2},()=>.25+i()*.5),s=$n(256,4,3,137);return Ds(t,256,(a,o,c)=>{const l=a/256*16,h=o/256*16;let p=9;for(let u=-1;u<=1;u+=1)for(let x=-1;x<=1;x+=1){const v=Math.floor(l)+x,d=Math.floor(h)+u,g=((d+16)%16*16+(v+16)%16)*2;p=Math.min(p,Math.hypot(v+r[g]-l,d+r[g+1]-h))}const m=p<.2?.25:Math.max(0,1-p*1.1),f=.42+m*.56+(s[c]-.5)*.5;return[Math.min(1,f),Math.min(1,f),Math.min(1,f),Math.min(1,m)]})}function kb(t){const n=$n(256,4,3,311),i=$n(256,5,3,331);return Ds(t,256,(r,s,a)=>{const o=Math.sin((n[a]-.5)*62+Math.sin(r/256*Math.PI*2)*1.2)*.5+Math.sin((i[a]-.5)*58+Math.sin(s/256*Math.PI*2)*1.2)*.5,c=Math.min(1,Math.max(0,.5+o*1.5)),l=.34+c*.6+(i[a]-.5)*.2;return[Math.min(1,l),Math.min(1,l*.97),Math.min(1,l*.95),c]})}function Bb(t){const n=$n(256,8,3,151),i=$n(256,16,3,163);return Ds(t,256,(r,s,a)=>{const o=Math.max(0,1-Math.abs(n[a]-.5)*14),c=Math.min(1,Math.max(0,(i[a]-.58)*10)),l=Math.min(1,o*.75+c),h=.75+(i[a]-.5)*.6;return[(.17+l*.62)*h,(.15+l*.5)*h,(.08+l*.12)*h,.35+l*.4+(i[a]-.5)*.3]})}function MM(t,e,n,i){const s=$n(256,8,3,i);return Ds(t,256,(a,o,c)=>{const l=Math.pow(.5+.5*Math.cos(o/256*Math.PI*2*e),3),h=Math.pow(.5+.5*Math.cos(a/256*Math.PI*2*n),4),p=Math.max(l,h*.7),m=.62+p*.3+(s[c]-.5)*.3;return[Math.min(1,m),Math.min(1,m),Math.min(1,m),Math.min(1,p)]})}function Ha(t){const n=t.canvas2d(128,128),i=pu(n),r=i.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return r.addColorStop(0,"rgba(255, 255, 255, 1)"),r.addColorStop(.25,"rgba(255, 255, 255, 0.55)"),r.addColorStop(.6,"rgba(255, 255, 255, 0.13)"),r.addColorStop(1,"rgba(255, 255, 255, 0)"),i.fillStyle=r,i.fillRect(0,0,128,128),du(n,!1,!0)}function Hb(t){const e=t.canvas2d(64,256),n=pu(e),i=n.createImageData(64,256);for(let r=0;r<256;r+=1)for(let s=0;s<64;s+=1){const a=Math.pow(Math.sin(s/63*Math.PI),2),o=Math.pow(1-r/255,.8)*Math.min(1,r/40),c=(r*64+s)*4;i.data[c]=255,i.data[c+1]=255,i.data[c+2]=255,i.data[c+3]=a*o*255}return n.putImageData(i,0,0),du(e,!1,!0)}function Gb(t,e,n){const i=new kn({map:Ha(t),color:67597,transparent:!0,opacity:t.quality==="low"?.7:.42,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),r=new pr(new ci(1,20).rotateX(-Math.PI/2),i,n);r.frustumCulled=!1,r.renderOrder=-1,e.add(r);const s=new ft,a=new Kn,o=new G(0,1,0),c=new G,l=new G,h=new G;let p=0;return{begin(){p=0},add(m,f,u){if(p>=n)return;const x=ln(m,f);c.set(x-ln(m+1,f),1,x-ln(m,f+1)).normalize(),s.compose(l.set(m,x+.14,f),a.setFromUnitVectors(o,c),h.setScalar(u)),r.setMatrixAt(p,s),p+=1},end(){r.count=p,r.instanceMatrix.needsUpdate=!0}}}function Vb(t,e=!1){const n=t[0].index!==null,i=new Set(Object.keys(t[0].attributes)),r=new Set(Object.keys(t[0].morphAttributes)),s={},a={},o=t[0].morphTargetsRelative,c=new Tt;c.morphTargetsRelative=o;let l=0;for(let h=0;h<t.length;++h){const p=t[h];let m=0,f=0;if(n!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in p.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;s[u]===void 0&&(s[u]=[]),s[u].push(p.attributes[u]),m++}if(m!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in p.morphAttributes){if(!r.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[u].length!==t[0].morphAttributes[u].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+u+'" morph attribute.'),null;a[u]===void 0&&(a[u]=[]),a[u].push(p.morphAttributes[u]),f++}if(f!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let u;if(n)u=p.index.count;else if(p.attributes.position!==void 0)u=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,h),l+=u}}if(n){let h=0;const p=[];for(let m=0;m<t.length;++m){const f=t[m].index;for(let u=0;u<f.count;++u)p.push(f.getX(u)+h);h+=t[m].attributes.position.count}c.setIndex(p)}for(const h in s){const p=qg(s[h]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,p)}for(const h in a){const p=a[h][0].length;if(p!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let m=0;m<p;++m){const f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][m]);const u=qg(f);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(u)}}}return c}function qg(t){let e,n,i,r=-1,s=0;for(let l=0;l<t.length;++l){const h=t[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=h.itemSize),n!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*n}const a=new e(s),o=new Ut(a,n,i);let c=0;for(let l=0;l<t.length;++l){const h=t[l];if(h.isInterleavedBufferAttribute){const p=c/n;for(let m=0,f=h.count;m<f;m++)for(let u=0;u<n;u++){const x=h.getComponent(m,u);o.setComponent(m+p,u,x)}}else a.set(h.array,c);c+=h.count*n}return r!==void 0&&(o.gpuType=r),o}function Wb(t,e=1e-4){e=Math.max(e,Number.EPSILON);const n={},i=t.getIndex(),r=t.getAttribute("position"),s=i?i.count:r.count;let a=0;const o=Object.keys(t.attributes),c=[],l=new Map,h=[],p=["getX","getY","getZ","getW"],m=e*.5,f=Math.log10(1/e),u=Math.pow(10,f),x=m*u;for(let d=0;d<s;d++){const g=i?i.getX(d):d;let M="";for(let y=0,E=o.length;y<E;y++){const w=o[y],_=t.getAttribute(w),S=_.itemSize;for(let C=0;C<S;C++)M+=`${Math.trunc(_[p[C]](g)*u+x)},`}M in n?h.push(n[M]):(c.push(g),n[M]=a,h.push(a),a++)}const v=t.clone();for(const d in t.attributes)v.setAttribute(d,$g(t.attributes[d],c,l));for(const d in t.morphAttributes)v.morphAttributes[d]=t.morphAttributes[d].map(g=>$g(g,c,l));return v.setIndex(h),v}function $g(t,e,n=new Map){const i=t.isInterleavedBufferAttribute,r=i?t.data:t,s=i?r.stride:t.itemSize;let a=i?n.get(r):void 0;if(a===void 0){const c=new r.array.constructor(e.length*s);for(let l=0;l<e.length;l++)for(let h=0;h<s;h++)c[l*s+h]=r.array[e[l]*s+h];a=i?new r.constructor(c,s,r.meshPerAttribute):new t.constructor(c,t.itemSize,t.normalized,t.meshPerAttribute),a.setUsage(r.usage),i&&n.set(r,a)}const o=i?new t.constructor(a,t.itemSize,t.offset,t.normalized):a;return o.name=t.name,i||(o.gpuType=t.gpuType),o}function jt(t,e,n=8,i=0,r=1){const s=new gw(t),a=i>0?i:(t.length-1)*3+1,o=[],c=[],l=[],h=new G,p=new G,m=new G,f=new G;s.getTangent(0,h),p.set(Math.abs(h.x)<.9?1:0,0,Math.abs(h.x)<.9?0:1);for(let v=0;v<a;v+=1){const d=v/(a-1);s.getPoint(d,f),s.getTangent(d,h),p.addScaledVector(h,-p.dot(h)).normalize(),m.crossVectors(h,p);const g=d*(e.length-1),M=Math.min(e.length-2,Math.floor(g)),y=e[M]+(e[M+1]-e[M])*(g-M);for(let E=0;E<=n;E+=1){const w=E/n*Math.PI*2,_=Math.cos(w)*y*r,S=Math.sin(w)*y;o.push(f.x+p.x*_+m.x*S,f.y+p.y*_+m.y*S,f.z+p.z*_+m.z*S),c.push(E/n,d*a*.12)}}const u=n+1;for(let v=0;v<a-1;v+=1)for(let d=0;d<n;d+=1){const g=v*u+d;l.push(g,g+1,g+u,g+1,g+u+1,g+u)}for(const v of[0,a-1]){const d=o.length/3;s.getPoint(v===0?0:1,f),o.push(f.x,f.y,f.z),c.push(.5,0);for(let g=0;g<n;g+=1){const M=v*u+g;v===0?l.push(d,M+1,M):l.push(d,M,M+1)}}const x=new Tt;return x.setAttribute("position",new it(o,3)),x.setAttribute("uv",new it(c,2)),x.setIndex(l),x.computeVertexNormals(),x}function Qe(t,e,n=0){const i=t.index?t.toNonIndexed():t,r=i.getAttribute("position").count,s=new Ue(e),a=new Float32Array(r*3),o=new Float32Array(r).fill(n);for(let l=0;l<r;l+=1)a[l*3]=s.r,a[l*3+1]=s.g,a[l*3+2]=s.b;const c=new Tt;return c.setAttribute("position",i.getAttribute("position")),c.setAttribute("normal",i.getAttribute("normal")),c.setAttribute("uv",i.getAttribute("uv")),c.setAttribute("color",new Ut(a,3)),c.setAttribute("aGlow",new Ut(o,1)),c}const Xu=t=>Wb(t,1e-4);function cn(t){return Xu(Vb(t)??new Tt)}const ve=(t,e,n)=>new G(t,e,n);function Yd(t,e,n,i){const r=new ku(1,e),s=r.getAttribute("position"),a=[];for(let f=0;f<s.count;f+=1){const u=s.getX(f),x=s.getY(f),v=s.getZ(f),g=1+(i(u*1.7+t*7+x*1.1,v*1.7+x*1.9+t)-.5+(i(u*4.3+x*3+t,v*4.3-x*2.7)-.5)*.4)*n;s.setXYZ(f,u*g,x*g*.8,v*g)}const o=new G,c=new G,l=new G;for(let f=0;f<s.count;f+=3){o.fromBufferAttribute(s,f),c.fromBufferAttribute(s,f+1),l.fromBufferAttribute(s,f+2);const u=c.clone().sub(o).cross(l.clone().sub(o)),x=Math.abs(u.x),v=Math.abs(u.y)*1.3,d=Math.abs(u.z);for(const g of[o,c,l])v>=x&&v>=d?a.push(g.x*.5+t*.3,g.z*.5):x>=d?a.push(g.z*.5,g.y*.5+t*.3):a.push(g.x*.5,g.y*.5+t*.7)}r.setAttribute("uv",new it(a,2)),r.computeVertexNormals();const h=new Map,p=r.getAttribute("normal"),m=f=>`${Math.round(s.getX(f)*500)},${Math.round(s.getY(f)*500)},${Math.round(s.getZ(f)*500)}`;for(let f=0;f<s.count;f+=1){const u=m(f),x=h.get(u)??new G;x.x+=p.getX(f),x.y+=p.getY(f),x.z+=p.getZ(f),h.set(u,x)}for(let f=0;f<s.count;f+=1){const u=h.get(m(f));if(!u)continue;const x=u.length()||1;p.setXYZ(f,u.x/x,u.y/x,u.z/x)}return r}const qd=110;function Xb(t,e){const n=t.quality==="low"?1024:2048,i=t.canvas2d(n,n),r=i.getContext("2d"),s=n/qd,a=l=>(l+qd/2)*s;r.fillStyle="rgb(196, 204, 208)",r.fillRect(0,0,n,n);const o=(l,h,p,m,f)=>{const u=r.createRadialGradient(a(l),a(h),0,a(l),a(h),p*s);u.addColorStop(0,`rgba(${m}, ${f.toFixed(3)})`),u.addColorStop(.55,`rgba(${m}, ${(f*.62).toFixed(3)})`),u.addColorStop(1,`rgba(${m}, 0)`),r.fillStyle=u,r.fillRect(a(l)-p*s,a(h)-p*s,p*2*s,p*2*s)};for(const l of mt){for(let h=0;h<=30;h+=1){const p=h/30,m=Math.sin(p*Math.PI)*2.4+Math.sin(p*9)*.5,f=3+p*25;o(-Math.sin(l.gate)*f+Math.cos(l.gate)*m,-Math.cos(l.gate)*f-Math.sin(l.gate)*m,2.1+Math.sin(h*2.7)*.6,"255, 250, 236",.2)}o(l.x,l.z,It+.6,"255, 250, 236",.6);for(let h=0;h<40;h+=1){const p=l.gate+Wi+.02+h/39*(Math.PI*2-Wi*2-.04);o(l.x+Math.sin(p)*It,l.z+Math.cos(p)*It,1.15,"10, 20, 30",.5)}}for(const l of _M)o(l.x,l.z,3.2,"10, 20, 30",.75);for(const l of e)o(l.x,l.z,l.r,"10, 20, 30",l.dark);const c=new Jx(i);return c.flipY=!1,c.anisotropy=4,c}const ii={uTime:{value:0},uCurrent:{value:new Ce(.2,.1)},uDiver:{value:new G},uEye:{value:new G(0,30,20)},uCaustic:{value:1},uTurn:{value:0},uShade:{value:new _n}},Yb=5,qb=`
uniform float uTime;
uniform vec3 uDiver;
uniform vec3 uEye;
uniform float uCaustic;
uniform float uTurn;
varying vec3 vWater;
varying float vUp;
varying float vGlow;
float webOf(vec2 p) {
  p += vec2(sin(p.y * 1.3 + uTime * 0.7), cos(p.x * 1.1 - uTime * 0.6)) * 0.8;
  float a = abs(sin(p.x + sin(p.y * 0.7 + uTime * 0.4)));
  float b = abs(sin(p.y * 1.1 + sin(p.x * 0.8 - uTime * 0.5)));
  float m = 1.0 - min(a, b);
  return m * m * m * m;
}
float causticAt(vec2 p) {
  float a = webOf(p * 0.62);
  float b = webOf(mat2(0.8, -0.6, 0.6, 0.8) * p * 0.94 + 3.7);
  return a * b * 2.2 + a * 0.12;
}
`;function Dt(t,e){const n=e.sway??0,i=e.caustic??.8,r=e.glow??0,s=e.cutaway===!0,a=e.swims??"no",o=e.floor===!0;return t.customProgramCacheKey=()=>`water ${n} ${i} ${r} ${s} ${a} ${o}`,t.onBeforeCompile=c=>{c.uniforms.uTime=ii.uTime,c.uniforms.uCurrent=ii.uCurrent,c.uniforms.uDiver=ii.uDiver,c.uniforms.uEye=ii.uEye,c.uniforms.uCaustic=ii.uCaustic,c.uniforms.uTurn=ii.uTurn,o&&(c.uniforms.uShade=ii.uShade);const l=a==="seahorse"?`
  {
    float own = instanceMatrix[3].x * 1.7 + instanceMatrix[3].z * 1.3;
    float low = clamp(0.35 - position.y, 0.0, 1.2);
    transformed.x += sin(uTime * 4.2 + own * 0.2 + position.y * 5.0) * 0.12 * low;
    transformed.z += sin(uTime * 2.3 + own * 0.2) * 0.1 * low * low;
    transformed.x += step(1.15, aGlow) * sin(uTime * 38.0 + position.y * 16.0) * 0.045;
  }
`:a==="fish"?`
  transformed.x += sin(uTime * 11.0 + float(gl_InstanceID) * 1.7 + position.z * 7.0) * 0.16 * clamp(0.12 - position.z, 0.0, 0.6);
`:"",h=n>0?`
  #ifdef USE_INSTANCING
    vec2 root = instanceMatrix[3].xz;
    vec3 stands = (instanceMatrix * vec4(transformed, 1.0)).xyz;
  #else
    vec2 root = vec2(0.0);
    vec3 stands = transformed;
  #endif
    float reach = pow(clamp(position.y / ${n.toFixed(2)}, 0.0, 1.2), 1.5);
    float phase = root.x * 0.35 + root.y * 0.27;
    vec2 bend = uCurrent * (1.6 + 0.6 * sin(uTime * 0.8 + phase)) + vec2(sin(uTime * 0.9 + phase + position.y * 0.35), cos(uTime * 0.7 + phase * 1.3 + position.y * 0.3)) * 0.34;
    vec2 away = stands.xz - uDiver.xz;
    float gap = length(away);
    bend += away / max(gap, 0.3) * smoothstep(4.2, 0.4, gap) * 1.7;
    vec3 push = vec3(bend.x, -0.12 * dot(bend, bend), bend.y) * reach;
  #ifdef USE_INSTANCING
    transformed += (push * mat3(instanceMatrix)) / dot(instanceMatrix[0].xyz, instanceMatrix[0].xyz);
  #else
    transformed += push;
  #endif
`:"";c.vertexShader=`uniform float uTime;
uniform vec2 uCurrent;
uniform vec3 uDiver;
varying vec3 vWater;
varying float vUp;
varying float vGlow;
${r>0?`attribute float aGlow;
`:""}${c.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
${l}${h}
  vec4 inWater = vec4(transformed, 1.0);
  vec3 upward = objectNormal;
  #ifdef USE_INSTANCING
    inWater = instanceMatrix * inWater;
    upward = mat3(instanceMatrix) * upward;
  #endif
  vWater = (modelMatrix * inWater).xyz;
  vUp = normalize(mat3(modelMatrix) * upward).y;
  vGlow = ${r>0?"aGlow":"0.0"};`),c.fragmentShader=`${o?`uniform sampler2D uShade;
`:""}${qb}${c.fragmentShader}`.replace("#include <color_fragment>",`#include <color_fragment>
${o?`  diffuseColor.rgb *= texture2D(uShade, vWater.xz / ${qd.toFixed(1)} + 0.5).rgb;`:""}`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
${s?`
  {
    vec3 sight = uDiver - uEye;
    float t = clamp(dot(vWater - uEye, sight) / dot(sight, sight), 0.0, 0.96);
    float off = length(vWater - (uEye + sight * t));
    float grainy = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
    float near = smoothstep(12.5, 16.5, length(vWater - uEye));
    if (min(smoothstep(2.8, 4.6, off), near) + 0.06 < grainy) discard;
  }
`:""}`).replace("#include <opaque_fragment>",`
  float lit = causticAt(vWater.xz + vWater.y * 0.35) * uCaustic * ${i.toFixed(2)} * (0.25 + 0.75 * clamp(vUp, 0.0, 1.0));
  outgoingLight += diffuseColor.rgb * lit * mix(vec3(0.5, 1.25, 1.2), vec3(1.2, 0.5, 0.75), uTurn);
  outgoingLight += diffuseColor.rgb * vGlow * ${r.toFixed(2)};
  // Water takes the red out of what lies deep, and leaves it in what stands tall.
  outgoingLight *= mix(vec3(0.74, 0.93, 1.02), vec3(1.04, 1.02, 0.98), clamp(vWater.y / 6.0, 0.0, 1.0));
  outgoingLight = min(outgoingLight, vec3(${Yb.toFixed(1)}));
#include <opaque_fragment>`)},t}const Jh=2902627,tc=16742972,Kg=16762428,$s=1712940,$b=14263361;function Kb(t){const e=MM(t,22,22,201),n=Dt(new Et({map:e.map,bumpMap:e.bump,bumpScale:.6,vertexColors:!0,roughness:.5,metalness:.12}),{caustic:.5}),i=new Jt,r=new Jt;i.add(r);const s=(_,S)=>{const C=new dt(_,n);return C.castShadow=!0,C.receiveShadow=!0,S.add(C),C},a=new pn(.36,20,14);a.translate(0,.08,.98);const o=new vs(.29,.07,8,20);o.translate(0,.03,.72);const c=new vs(.36,.045,6,18,Math.PI);c.rotateY(Math.PI/2),c.translate(0,.09,.98);const l=_=>{const S=new fm(.17,.78,6,14);return S.rotateX(Math.PI/2),S.translate(_,.4,.05),S},h=_=>{const S=new vs(.4,.045,6,18);return S.scale(1,.8,1),S.translate(0,.1,_),S};s(cn([Qe(jt([ve(0,0,-.62),ve(0,0,-.35),ve(0,.02,.1),ve(0,.03,.5),ve(0,.04,.76)],[.2,.28,.33,.38,.24],14,20,1),Jh),Qe(a,$b),Qe(o,tc),Qe(c,tc),Qe(l(-.19),Kg),Qe(l(.19),Kg),Qe(h(.28),$s),Qe(h(-.16),$s),Qe(jt([ve(-.19,.42,.56),ve(-.42,.42,.75),ve(-.34,.1,1.1),ve(-.12,-.04,1.28)],[.04,.04,.04,.05],6,14),$s),Qe(jt([ve(.19,.42,.56),ve(.42,.42,.75),ve(.34,.1,1.1),ve(.12,-.04,1.28)],[.04,.04,.04,.05],6,14),$s)]),r);const p=Dt(new Et({color:731696,emissive:5824720,emissiveIntensity:.5,roughness:.3,metalness:.3}),{caustic:.2}),m=new dt(new pn(.27,16,12),p);m.position.set(0,.06,1.13),r.add(m);const f=[-1,1].map(_=>{const S=new Jt;S.position.set(_*.17,0,-.55),s(cn([Qe(jt([ve(0,0,.1),ve(0,0,-.4),ve(0,0,-.85)],[.17,.15,.1],10,9),Jh),Qe(new vs(.135,.035,6,14).translate(0,0,-.62),tc)]),S);const C=new Jt;C.position.z=-.85;const b=new ka(.44,.045,1,6,1,6),P=b.getAttribute("position");for(let D=0;D<P.count;D+=1){const k=.5-P.getZ(D);P.setX(D,P.getX(D)*(.45+k*.75)),P.setY(D,P.getY(D)*(1.6-k)+Math.cos(P.getX(D)*22)*.02),P.setZ(D,-k*1.02+Math.abs(P.getX(D))*k*.18)}return b.computeVertexNormals(),s(cn([Qe(b,tc),Qe(new pn(.14,10,8).scale(.9,.8,1.5),$s)]),C),S.add(C),r.add(S),{hip:S,ankle:C}}),u=_=>cn([Qe(jt([ve(0,0,0),ve(_*.3,-.08,.14),ve(_*.36,-.1,.52),ve(_*.32,-.08,.72)],[.13,.11,.09,.07],9,12),Jh),Qe(new pn(.1,10,8).translate(_*.32,-.08,.78),$s)]),x=new Jt;x.position.set(-.3,.04,.48),s(u(-1),x);const v=new Jt;v.position.set(.3,.04,.48),s(u(1),v),r.add(x,v),s(Qe(jt([ve(.34,-.1,-.55),ve(.32,-.08,.8),ve(.3,-.02,1.75),ve(.22,.02,2.2),ve(-.08,.04,2.4),ve(-.36,.02,2.18),ve(-.3,0,1.9),ve(-.12,0,1.86)],[.045,.05,.05,.05,.05,.045,.04,.03],8,44),15259048),v);const d=Dt(new Et({color:4207386,emissive:16768146,emissiveIntensity:2,roughness:.5}),{caustic:.2}),g=new dt(new pn(.17,16,12),d);g.position.set(-.06,0,2.1),v.add(g);const M=new mm(16763018,60,24,1.5);M.position.set(0,.5,2.9),i.add(M);let y=0,E=0,w=0;return{group:i,lampAt:g,light:M,update(_,S){const C=S.kicking?2.4:.35+S.speed;y+=_*(3+C*6),f.forEach((D,k)=>{const I=Math.sin(y+k*Math.PI);D.hip.rotation.x=I*(.12+C*.16),D.ankle.rotation.x=Math.cos(y+k*Math.PI)*(.2+C*.2)}),E+=(Math.max(-.6,Math.min(.6,-S.turning*.16))-E)*Math.min(1,_*6);const b=1-Math.min(1,S.speed*1.6);w+=(-.42*b-w)*Math.min(1,_*3),r.rotation.set(w+Math.sin(S.clock*1.3)*.03,0,E+S.hurt*Math.sin(S.clock*40)*.25),r.position.y=Math.sin(S.clock*1.6)*.08,x.rotation.set(.15+Math.sin(y*.5)*.12*C,-.25-S.speed*.9,0);const P=S.calling?-.32+Math.sin(S.clock*6)*.05:0;v.rotation.x+=(P-v.rotation.x)*Math.min(1,_*9),v.rotation.y=S.calling?Math.sin(S.clock*3)*.12:0,d.emissiveIntensity=.35+S.lamp*1.9+S.flash*10+(S.calling?.6+Math.sin(S.clock*12)*.4:0),M.intensity=34+S.lamp*34+(S.calling?14+Math.sin(S.clock*6)*5:0)+S.flash*420,M.distance=24+S.flash*10,p.emissiveIntensity=.5+S.hurt}}}function yM(t=.72){const e=new Bu(t,1,80,6).rotateX(-Math.PI/2),n=e.getAttribute("position"),i=new Float32Array(n.count*3);for(let r=0;r<n.count;r+=1){const s=Math.min(1,Math.max(0,(Math.hypot(n.getX(r),n.getZ(r))-t)/(1-t))),a=s>.92?0:Math.pow(s/.84,4);i[r*3]=a,i[r*3+1]=a,i[r*3+2]=a}return e.setAttribute("color",new Ut(i,3)),e}function Zb(t){const e=yM(),n=s=>{const a=new kn({color:s,vertexColors:!0,transparent:!0,opacity:0,blending:Cn,depthWrite:!1,depthTest:!1,side:Wt,fog:!1}),o=new dt(e,a);return o.visible=!1,o.renderOrder=3,o.frustumCulled=!1,t.add(o),{mesh:o,material:a,age:1,life:1,range:1,strength:0}},i=[0,1,2].map(()=>n(16764806)),r=Array.from({length:12},()=>n(16777215));return{send(s,a,o,c,l,h=.7){let p=r[0];for(const m of r)m.age/m.life>p.age/p.life&&(p=m);p.age=0,p.life=l,p.range=c,p.strength=h,p.material.color.setHex(o),p.mesh.position.set(s,.9,a)},call(s,a,o,c,l){i.forEach((h,p)=>{const m=(o*.55+p/3)%1;h.mesh.visible=c>.02,h.mesh.position.set(s,.8,a),h.mesh.scale.setScalar(1.5+m*(l-1.5)),h.material.opacity=c*Math.pow(1-m,1.4)*Math.min(1,m*6)*.42})},update(s){for(const a of r){a.age=Math.min(a.life,a.age+s);const o=a.age/a.life;a.mesh.visible=o<1,!(o>=1)&&(a.mesh.scale.setScalar(.6+(1-Math.pow(1-o,3))*a.range),a.material.opacity=Math.pow(1-o,1.5)*a.strength)}},clear(){for(const s of r)s.age=s.life,s.mesh.visible=!1}}}function Qb(t,e,n){const i=ol(t),r=Dt(new Et({map:i.map,bumpMap:i.bump,bumpScale:1.2,color:13085064,vertexColors:!0,roughness:.7}),{caustic:.6}),s=Ha(t),a=cn([Qe(jt([ve(0,-.4,0),ve(.05,.9,.02),ve(-.04,2.1,0),ve(.12,2.75,0),ve(.46,2.86,0),ve(.6,2.55,0)],[.13,.1,.085,.075,.06,.035],8,30),16777215),...[0,1,2,3].map(m=>{const f=m/4*Math.PI*2,u=Math.sin(f),x=Math.cos(f);return Qe(jt([ve(.6,2.52,0),ve(.6+u*.36,2.28,x*.36),ve(.6+u*.3,1.94,x*.3),ve(.6,1.8,0)],[.035,.03,.03,.04],5,10),16758688)}),...[0,1,2,3,4].map(m=>Qe(new ku(.24,1).scale(1,.7,1).translate(Math.sin(m*1.26)*.28,.02,Math.cos(m*1.26)*.28),11051696))]),o=yM(.86),c=new ci(mr*1.15,48).rotateX(-Math.PI/2),l=new pn(.26,16,12),h=Array.from({length:n},()=>{const m=new Jt,f=new dt(a,r);f.castShadow=!0,f.receiveShadow=!0;const u=Dt(new Et({map:i.map,color:5588002,emissive:16766874,emissiveIntensity:3,roughness:.4}),{caustic:.2}),x=new dt(l,u);x.position.set(.6,2.16,0);const v=(w,_)=>new kn({map:w,color:_,transparent:!0,opacity:0,blending:Cn,depthWrite:!1}),d=v(s,16763262),g=new dt(c,d);g.position.y=.3;const M=v(null,16763274);M.vertexColors=!0;const y=new dt(o,M);y.position.y=.5,m.add(f,x,g,y),m.traverse(w=>{w.frustumCulled=!1}),e.add(m);const E=new mm(16765077,0,17,1.5);return e.add(E),{group:m,post:f,flame:u,poolMaterial:d,ring:y,ringMaterial:M,light:E,shown:0}});let p=3;return{update(m,f,u){p-=1,h.forEach((x,v)=>{const d=u[v],g=d.left>0;if(x.shown+=((g?1:0)-x.shown)*Math.min(1,m*(g?7:3)),x.group.visible=x.shown>.02,!x.group.visible){x.light.intensity=0,x.group.visible=p>0,x.group.position.y=-60;return}const M=ln(d.x,d.z);x.group.position.set(d.x,M,d.z);const y=g?1+Math.exp(-d.age*5)*Math.cos(d.age*16)*-1:x.shown;x.post.scale.set(1,Math.max(.02,y),1);const E=g?Math.min(1,.35+d.left/6):0,w=1-Math.min(.55,d.smothered*.25)*(.5+.5*Math.sin(f*21+Math.sin(f*13)*2)),_=x.shown*E*w;x.flame.emissiveIntensity=.3+_*3.4,x.poolMaterial.opacity=_*.2,x.ring.scale.setScalar(mr*Math.min(1,.2+d.age*2.4)),x.ringMaterial.opacity=x.shown*(.2+.5*(d.left/_m))*w,x.light.position.set(d.x+.6,M+2.9,d.z),x.light.intensity=_*13})}}}const Pc=12,Jb=1.7,jb=1.9,Zg=19,jh=8;class e3{constructor(){this.jellies=Array.from({length:Pc},(e,n)=>({x:0,z:0,vx:0,vz:0,here:!1,wait:0,phase:n*1.7,shown:0,stir:0})),this.wanted=0,this.lureX=0,this.lureZ=0,this.lureLeft=0}reset(){this.wanted=0,this.lureLeft=0;for(const e of this.jellies)e.here=!1,e.wait=0,e.shown=0,e.stir=0}get count(){return this.jellies.filter(e=>e.here).length}lure(e,n){this.lureX=e,this.lureZ=n,this.lureLeft=4.5}shove(e,n,i,r){let s=0;for(const a of this.jellies){if(!a.here)continue;const o=Math.hypot(a.x-e,a.z-n)||.01;o>i||(a.vx=(a.x-e)/o*r,a.vz=(a.z-n)/o*r,a.stir<.5&&(s+=1),a.stir=1)}return s}burst(e){e.here=!1,e.shown=0,e.wait=11}arrive(e,n,i){const s=(Math.hypot(n,i)>6?Math.atan2(-n,-i):Math.random()*Math.PI*2)+(Math.random()-.5)*3.6;e.x=Math.sin(s)*(Ur-1),e.z=Math.cos(s)*(Ur-1),e.vx=-Math.sin(s),e.vz=-Math.cos(s),e.here=!0,e.shown=0}step(e,n,i,r,s){this.lureLeft=Math.max(0,this.lureLeft-e),this.jellies.forEach((a,o)=>{if(!a.here){if(o>=this.wanted)return;a.wait-=e,a.wait<=0&&this.arrive(a,i.x,i.z);return}a.shown=Math.min(1,a.shown+e*.6),a.stir=Math.max(0,a.stir-e*1.4);const c=Math.hypot(a.x,a.z)||1;let l=Math.sin(n*.13+a.phase*2.1)*.95-a.x/c*Math.max(0,c-33)*.14,h=Math.cos(n*.11+a.phase*1.3)*.95-a.z/c*Math.max(0,c-33)*.14,p=Zg,m=0,f=0,u=0;for(const d of s){if(d.left<=0)continue;const g=Math.hypot(d.x-a.x,d.z-a.z);g<p&&(p=g,m=d.x,f=d.z,u=1.5)}if(this.lureLeft>0){const d=Math.hypot(this.lureX-a.x,this.lureZ-a.z);d<Zg&&(p=d,m=this.lureX,f=this.lureZ,u=2.1)}u>0&&p>.8&&(l=l*.3+(m-a.x)/p*u,h=h*.3+(f-a.z)/p*u);for(const d of this.jellies){if(d===a||!d.here)continue;const g=Math.hypot(a.x-d.x,a.z-d.z)||.01;g<jh&&(l+=(a.x-d.x)/g*(jh-g)*.32,h+=(a.z-d.z)/g*(jh-g)*.32)}const x=Math.min(1,e*1.6);a.vx+=(l-a.vx)*x,a.vz+=(h-a.vz)*x,a.x+=(a.vx+r.x*.8)*e,a.z+=(a.vz+r.z*.8)*e;for(const d of mt){const g=a.x-d.x,M=a.z-d.z,y=Math.hypot(g,M)||.01,E=It+3.2;y<E&&(a.x=d.x+g/y*E,a.z=d.z+M/y*E)}const v=Math.hypot(a.x,a.z);v>Ur&&(a.x*=Ur/v,a.z*=Ur/v)})}}function t3(){const t=[new Ce(.5,.02),new Ce(1.02,-.1),new Ce(1.2,-.02),new Ce(1.16,.2),new Ce(.98,.46),new Ce(.68,.66),new Ce(.34,.76),new Ce(.001,.79)],e=new sl(t,32),n=e.getAttribute("position");for(let o=0;o<n.count;o+=1){const c=Math.atan2(n.getX(o),n.getZ(o)),l=Math.max(0,1-n.getY(o)/.5),h=1+Math.sin(c*16)*.045*l;n.setXYZ(o,n.getX(o)*h,n.getY(o)+Math.sin(c*16)*.05*l,n.getZ(o)*h)}e.computeVertexNormals();const i=Qe(e,16777215,.5),r=i.getAttribute("position"),s=i.getAttribute("color"),a=i.getAttribute("aGlow");for(let o=0;o<r.count;o+=1){const c=Math.min(1,Math.hypot(r.getX(o),r.getZ(o))/1.2),l=Math.pow(.5+.5*Math.cos(Math.atan2(r.getX(o),r.getZ(o))*16),2),h=Math.pow(c,6),p=.3+l*.35*c+h*1.3;s.setXYZ(o,p*(1+h*.3),p*(.75+h*.5),p*1.15),a.setX(o,.35+l*.4*c+h*1.2)}return i}function n3(){const t=[];for(let e=0;e<4;e+=1){const n=new vs(.21,.075,6,14,Math.PI*1.5).rotateX(-Math.PI/2),i=e/4*Math.PI*2;n.rotateY(i+Math.PI*.25),n.translate(Math.sin(i)*.36,.44,Math.cos(i)*.36),t.push(Qe(n,16754402,2.2))}return cn(t)}function i3(){const t=[];for(let e=0;e<4;e+=1){const n=e/4*Math.PI*2+.4,i=Math.sin(n),r=Math.cos(n);t.push(Qe(jt([ve(i*.14,.2,r*.14),ve(i*.34,-.35,r*.34),ve(i*.16,-.85,r*.16),ve(i*.34,-1.35,r*.34)],[.11,.15,.1,.015],5,12,.35),16765682,.7))}for(let e=0;e<14;e+=1){const n=e/14*Math.PI*2,i=1.1+e%3*.4,r=Math.sin(n),s=Math.cos(n);t.push(Qe(jt([ve(r*1.1,0,s*1.1),ve(r*1.42+s*.1,-i*.3,s*1.42-r*.1),ve(r*1.62-s*.14,-i*.65,s*1.62+r*.14),ve(r*1.95+s*.1,-i,s*1.95-r*.1)],[.036,.03,.02,.006],4,10),15127295,1.5))}return cn(t)}function r3(t,e){const n=ol(t),i=Dt(new Et({map:n.map,bumpMap:n.bump,bumpScale:.5,color:11832831,vertexColors:!0,roughness:.2,metalness:.05,transparent:!0,opacity:.55,side:Wt,depthWrite:!1}),{caustic:.35,glow:.9}),r=Dt(new Et({map:n.map,bumpMap:n.bump,bumpScale:.8,color:14067455,vertexColors:!0,roughness:.45,side:Wt}),{caustic:.3,glow:1.1}),s=(M,y,E)=>{const w=new pr(M,y,Pc);return w.castShadow=E,w.frustumCulled=!1,e.add(w),w},a=s(i3(),r,!1),o=s(n3(),r,!1),c=s(Xu(t3()),i,!0);c.renderOrder=2;const l=Ha(t),h=new pr(new ci(1,24).rotateX(-Math.PI/2),new kn({map:l,color:10120191,transparent:!0,opacity:.5,blending:Cn,depthWrite:!1}),Pc);h.frustumCulled=!1,e.add(h);const p=new pr(new Bu(.94,1,48).rotateX(-Math.PI/2),new kn({color:13214463,transparent:!0,opacity:.42,blending:Cn,depthWrite:!1}),Pc);p.frustumCulled=!1,e.add(p);let m=3;const f=new ft,u=new Kn,x=new Kn,v=new Zn,d=ve(0,0,0),g=ve(1,1,1);return{update(M,y){m-=1;const E=m>0||y.some(w=>w.here);for(const w of[c,o,a,h,p])w.visible=E;if(E){y.forEach((w,_)=>{const S=w.here?w.shown*1.15:0,C=M*2.1+w.phase*3,b=Math.pow(.5+.5*Math.sin(C),3),P=Math.max(0,ln(w.x,w.z))+2.5+Math.sin(C-.9)*.22,D=w.stir*Math.sin(M*34+_)*.16;u.setFromEuler(v.set(w.vz*.09+D,M*.15+w.phase,-w.vx*.09+D)),d.set(w.x,P,w.z),g.set(S*(1.08-b*.24),S*(.92+b*.3),S*(1.08-b*.24)),c.setMatrixAt(_,f.compose(d,u,g)),o.setMatrixAt(_,f.compose(d,u,g));const k=Math.pow(.5+.5*Math.sin(C-.8),2);g.set(S*(1.05-k*.2),S*(.85+k*.35),S*(1.05-k*.2)),a.setMatrixAt(_,f.compose(d,u,g)),d.y=ln(w.x,w.z)+.24,g.setScalar(S*(3+b*.5+w.stir*1.5)),h.setMatrixAt(_,f.compose(d,x,g)),g.setScalar(S*1.55),p.setMatrixAt(_,f.compose(d,x,g))});for(const w of[c,o,a,h,p])w.instanceMatrix.needsUpdate=!0}}}}const bi=56,Ks=12,SM=11,Js=.2,Qg=Math.ceil((SM+2)/Js),s3=t=>(.5+Math.sin(Math.min(1,t*5)*Math.PI*.5)*.2)*Math.pow(1-t,.55)+.02;function a3(t,e){const n=Bb(t),i=Dt(new Et({map:n.map,bumpMap:n.bump,bumpScale:1.6,vertexColors:!0,roughness:.36,metalness:.08,side:Wt}),{caustic:.6}),r=Ks+1,s=bi*r,a=new Float32Array((s+bi*2)*3),o=new Float32Array((s+bi*2)*2),c=new Float32Array((s+bi*2)*3).fill(1),l=[];for(let U=0;U<bi;U+=1){for(let z=0;z<=Ks;z+=1){const N=U*r+z;o[N*2]=z/Ks*2,o[N*2+1]=U/bi*9,U<bi-1&&z<Ks&&l.push(N,N+r,N+1,N+1,N+r,N+r+1)}for(let z=0;z<2;z+=1){const N=s+U*2+z;o[N*2]=z*.4,o[N*2+1]=U/bi*9;const W=z===0?.6:1.5;c[N*3]=W,c[N*3+1]=W,c[N*3+2]=W*.6}if(U<bi-1){const z=s+U*2;l.push(z,z+1,z+2,z+1,z+3,z+2)}}const h=new Tt,p=new Ut(a,3).setUsage(bc);h.setAttribute("position",p),h.setAttribute("uv",new Ut(o,2)),h.setAttribute("color",new Ut(c,3)),h.setIndex(l);const m=new dt(h,i);m.castShadow=!0,m.receiveShadow=!0,m.frustumCulled=!1,e.add(m);const f=new Jt,u=(U,z)=>{const N=new dt(U,i);N.castShadow=!0,N.receiveShadow=!0,z.add(N)},x=(U,z,N,W)=>Qe(new Zo(.045,.2,5).rotateX(W?Math.PI:0).translate(U,z,N),16774880),v=new pn(.62,18,12,0,Math.PI*2,0,Math.PI*.62);v.scale(.86,.85,1.75),v.translate(0,0,.45);const d=[Qe(v,16777215)],g=[],M=new pn(.5,16,8,0,Math.PI*2,Math.PI*.5,Math.PI*.5);M.scale(.86,.6,1.75),M.translate(0,0,.7),g.push(Qe(M,14207120));const y=new ci(.42,14).rotateX(-Math.PI/2);y.scale(.86,1,1.75),y.translate(0,-.01,.7),g.push(Qe(y,12076378));for(let U=0;U<9;U+=1){const z=(U/8-.5)*2.5;d.push(x(Math.sin(z)*.4,-.14,.62+Math.cos(z)*.76,!0)),g.push(x(Math.sin(z)*.35,.07,.7+Math.cos(z)*.7,!1))}for(const U of[-1,1])d.push(Qe(new Zo(.05,.22,6).rotateX(.9).translate(U*.2,.2,1.42),15255648));u(cn(d),f);const E=new Jt;E.position.set(0,-.16,0),u(cn(g),E),f.add(E);const w=Dt(new Et({color:2101248,emissive:16769082,emissiveIntensity:1.4,roughness:.45}),{caustic:.2});for(const U of[-1,1]){const z=new dt(new pn(.12,12,10),w);z.position.set(U*.36,.3,1),f.add(z)}e.add(f);const _=Array.from({length:Qg},()=>ve(0,0,0)),S=ve(0,0,0),C=ve(0,0,0),b=ve(0,0,0),P=ve(0,0,0),D=ve(0,0,0);let k=0,I=3;f.traverse(U=>{U.frustumCulled=!1});const F=(U,z)=>{const N=S.distanceTo(_[0]);if(U<=N)return z.copy(S).lerp(_[0],N>1e-4?U/N:0);const W=(U-N)/Js,Q=Math.min(Qg-2,Math.floor(W));return z.copy(_[Q]).lerp(_[Q+1],Math.min(1,W-Q))},X=U=>{S.set(U.x,U.y,U.z),_.forEach((z,N)=>z.set(U.x-Math.sin(U.heading)*Js*(N+1),U.y,U.z-Math.cos(U.heading)*Js*(N+1)))};return{reset:X,update(U,z,N){for(Math.hypot(N.x-S.x,N.z-S.z)>3&&X(N),S.set(N.x,S.y+(N.y-S.y)*Math.min(1,U*6),N.z);S.distanceTo(_[0])>Js;){const pe=_.pop();if(!pe)break;pe.copy(S).sub(_[0]).setLength(Js).add(_[0]),_.unshift(pe)}for(let pe=0;pe<bi;pe+=1){const Be=pe/(bi-1),J=Be*SM;F(J,C),F(J+.3,b),P.subVectors(C,b).setY(0),P.lengthSq()<1e-6&&P.set(Math.sin(N.heading),0,Math.cos(N.heading)),P.normalize(),D.set(P.z,0,-P.x);const _e=Math.sin(J*1.15-z*(3+Math.abs(N.speed)*.9))*.6*Math.min(1,Be*2.4);C.addScaledVector(D,_e);const Te=s3(Be);for(let ge=0;ge<=Ks;ge+=1){const Me=ge/Ks*Math.PI*2,Pe=(pe*r+ge)*3,He=Math.sin(Me)*Te*.82;a[Pe]=C.x+D.x*He,a[Pe+1]=C.y+Math.cos(Me)*Te,a[Pe+2]=C.z+D.z*He}const fe=(s+pe*2)*3,ie=.34*Math.sin(Math.PI*Math.min(1,.06+Be))+.05,j=Math.sin(J*2.2-z*6)*.14;a[fe]=C.x,a[fe+1]=C.y+Te*.9,a[fe+2]=C.z,a[fe+3]=C.x+D.x*j,a[fe+4]=C.y+Te+ie,a[fe+5]=C.z+D.z*j}p.needsUpdate=!0,h.computeVertexNormals(),f.position.copy(S),f.rotation.y=N.heading;const Q=N.state==="rear"?.75:N.state==="strike"?.95:N.state==="carry"?.3:.1+Math.sin(z*1.4)*.05;k+=(Q-k)*Math.min(1,U*12),E.rotation.x=k,f.rotation.x=-k*.4,w.emissiveIntensity=N.state==="rear"||N.state==="strike"?4.5:1.4,I-=1,m.visible=I>0||Math.hypot(N.x,N.z)<62&&N.state!=="rest",f.visible=m.visible}}}const wM=1.5,o3="system-ui, -apple-system, Segoe UI, sans-serif",EM="rgba(234, 250, 244, 0.96)",$d="rgba(3, 22, 29, 0.72)",ha="#ff6b5e",l3="#c9a4ff",TM="#fff3dc",mu=mt.map(t=>`#${t.color.toString(16).padStart(6,"0")}`),nt=new G;function c3(t){const e=t.getContext("2d");e&&(e.clearRect(0,0,t.width,t.height),e.fillStyle="rgba(0, 0, 0, 0.01)",e.fillRect(0,0,1,1))}function u3(t){const e=t.free,n=e.right-e.left,i=e.bottom-e.top,r=t.shape==="wide"?76:48,s=Math.max(24,Math.min(r,n*.2,i*.34)),a=t.shape==="wide"?20:10;return{x:e.right-a-s,y:e.top+a+s,r:s}}function ef(t,e,n,i,r,s){if(s<.01)return;const a=t.createRadialGradient(e/2,n/2,Math.min(e,n)*i,e/2,n/2,Math.hypot(e,n)*.56);a.addColorStop(0,`rgba(${r}, 0)`),a.addColorStop(1,`rgba(${r}, ${s.toFixed(3)})`),t.fillStyle=a,t.fillRect(0,0,e,n)}function h3(t,e,n){const{x:i,y:r,r:s}=e,a=(s-5)/Ur,o=Math.cos(n.yaw),c=Math.sin(n.yaw),l=(f,u)=>i+(-f*o+u*c)*a,h=(f,u)=>r-(f*c+u*o)*a;t.fillStyle=$d,t.beginPath(),t.arc(i,r,s,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(234, 250, 244, 0.3)",t.lineWidth=1.5,t.stroke(),t.fillStyle="rgba(122, 170, 84, 0.34)";for(const f of sr)t.beginPath(),t.arc(l(f.x,f.z),h(f.x,f.z),f.r*a,0,Math.PI*2),t.fill();const p=n.run;mt.forEach((f,u)=>{const x=l(f.x,f.z),v=h(f.x,f.z),d=Math.max(5,s*.13);t.lineWidth=Math.max(2,s*.045),t.strokeStyle="rgba(234, 250, 244, 0.28)",t.beginPath(),t.arc(x,v,d,0,Math.PI*2),t.stroke(),t.strokeStyle=mu[u],t.beginPath(),t.arc(x,v,d,-Math.PI/2,-Math.PI/2+Math.PI*2*p.flock.inPen[u]/en),t.stroke(),t.fillStyle=mu[u],t.beginPath(),t.arc(x,v,d*(p.flock.inPen[u]>=en?.75:.32),0,Math.PI*2),t.fill()});for(const f of p.flock.horses)f.state!=="free"&&f.state!=="held"||(t.fillStyle=f.state==="held"?ha:"#ffe9b0",t.beginPath(),t.arc(l(f.x,f.z),h(f.x,f.z),Math.max(1.6,s*.032),0,Math.PI*2),t.fill());const m=(f,u,x,v,d)=>{t.save(),t.translate(l(f,u),h(f,u)),t.rotate(n.yaw-x),t.fillStyle=d,t.beginPath(),t.moveTo(0,-v),t.lineTo(v*.72,v*.8),t.lineTo(0,v*.4),t.lineTo(-v*.72,v*.8),t.closePath(),t.fill(),t.restore()};for(const f of p.lanterns.all)f.left<=0||(t.strokeStyle="#ffd795",t.lineWidth=1.5,t.beginPath(),t.arc(l(f.x,f.z),h(f.x,f.z),mr*a,0,Math.PI*2),t.stroke());for(const f of p.clams.all){if(!f.pearl)continue;const u=l(f.x,f.z),x=h(f.x,f.z),v=Math.max(3.4,s*.062);t.fillStyle=TM,t.beginPath(),t.moveTo(u,x-v),t.lineTo(u+v,x),t.lineTo(u,x+v),t.lineTo(u-v,x),t.closePath(),t.fill()}t.strokeStyle=l3,t.lineWidth=1.5;for(const f of p.bloom.jellies){if(!f.here)continue;const u=Math.max(2,s*.036);t.strokeRect(l(f.x,f.z)-u,h(f.x,f.z)-u,u*2,u*2)}for(const f of p.eels){if(!f.out)continue;const u=s*.075*(n.reducedMotion?1:1+Math.sin(n.time*8)*.15),x=l(f.x,f.z),v=h(f.x,f.z);t.strokeStyle=ha,t.lineWidth=Math.max(2,s*.05),t.beginPath(),t.moveTo(x-u,v-u),t.lineTo(x+u,v+u),t.moveTo(x+u,v-u),t.lineTo(x-u,v+u),t.stroke()}m(p.x,p.z,p.heading,Math.max(5,s*.11),EM)}function f3(t,e,n){const i=t.getContext("2d");if(!i)return;const r=t.width,s=t.height;i.clearRect(0,0,r,s);const a=n.run;ef(i,r,s,.4,"1, 12, 18",.55);const o=n.reducedMotion?.8:.75+.25*Math.sin(n.time*5);ef(i,r,s,.35,"120, 40, 110",n.turn*.42*o),ef(i,r,s,.3,"200, 40, 30",Math.min(.7,Math.max(0,.5-a.health)*.8*o+(n.reducedMotion?0:n.hurt*.5)));const c=u3(e),l=e.free,h=(u,x,v)=>(nt.set(u,x,v).project(n.camera),nt.z>1||nt.z<-1?!1:(nt.x=(nt.x*.5+.5)*r,nt.y=(.5-nt.y*.5)*s,!0)),p=(u,x,v,d)=>u-v>l.left+6&&u+v<l.right-6&&x-d>l.top+6&&x+d<l.bottom-6&&!(u+v>c.x-c.r-6&&x-d<c.y+c.r+6),m=[];i.textAlign="center",i.textBaseline="middle",i.font=`700 14px ${o3}`,mt.forEach((u,x)=>{const v=a.flock.inPen[x],d=v>=en?"Full":`${v} of ${en}`,g=(i.measureText(d).width+14+24)/2;!h(u.x,5,u.z)||!p(nt.x,nt.y,g,14)||(m.push({x:nt.x,y:nt.y,half:g}),i.fillStyle=$d,i.beginPath(),i.roundRect(nt.x-g,nt.y-13,g*2,26,13),i.fill(),i.fillStyle=mu[x],i.beginPath(),i.arc(nt.x-g+16,nt.y,4,0,Math.PI*2),i.fill(),i.fillStyle=EM,i.fillText(d,nt.x+7,nt.y+.5))});const f=u=>{const x=a.flock.horses[u.state==="carry"?u.held:u.target];if(x&&u.out&&(u.hunting||u.state==="carry")&&h(x.x,2,x.z)&&p(nt.x,nt.y-20,18,34)){const v=u.state!=="seek",d=n.reducedMotion||!v?1:1+Math.sin(n.time*14)*.12;i.strokeStyle=ha,i.globalAlpha=v?1:.65,i.lineWidth=v?3:2,i.beginPath(),i.arc(nt.x,nt.y,20*d,0,Math.PI*2),i.stroke(),i.globalAlpha=1,v&&(i.fillStyle=ha,i.beginPath(),i.arc(nt.x,nt.y-34,11,0,Math.PI*2),i.fill(),i.fillStyle="#1c0504",i.fillText("!",nt.x,nt.y-33))}};for(const u of a.eels)f(u);if(h(a.x,n.diverY,a.z)){const u=nt.x,x=nt.y,v=(g,M,y)=>{for(let E=M;E>24;E-=5)if(p(u+Math.cos(g)*E,x+Math.sin(g)*E,y,y))return E;return 0},d=(g,M,y,E)=>{const w=g-a.x,_=M-a.z,S=-w*Math.cos(n.yaw)+_*Math.sin(n.yaw),C=w*Math.sin(n.yaw)+_*Math.cos(n.yaw),b=Math.atan2(-C*.84,S),P=v(b,Math.min(r,s)*.13+14,E+2);P!==0&&(i.save(),i.translate(u+Math.cos(b)*P,x+Math.sin(b)*P),i.rotate(b),i.fillStyle=y,i.strokeStyle="rgba(2, 16, 22, 0.8)",i.lineWidth=2,i.beginPath(),i.moveTo(E,0),i.lineTo(-E*.7,-E*.75),i.lineTo(-E*.3,0),i.lineTo(-E*.7,E*.75),i.closePath(),i.stroke(),i.fill(),i.restore())};if(a.flock.following>0){let g=1/0,M=-1;mt.forEach((y,E)=>{const w=Math.hypot(y.x-a.x,y.z-a.z);a.flock.inPen[E]<en&&w<g&&(g=w,M=E)}),M>=0&&g>9&&d(mt[M].x,mt[M].z,mu[M],13)}for(const g of a.eels)g.out&&(g.hunting||g.state==="carry")&&Math.hypot(g.x-a.x,g.z-a.z)>7&&d(g.x,g.z,ha,11);if(a.calling||a.flock.following>0){const M=x+Math.min(r,s)*.13,y=p(u,M,40,10)?M:x-Math.min(r,s)*.13;i.fillStyle=$d,i.beginPath(),i.roundRect(u-ya*7-3,y-9,ya*14+6,18,9),i.fill();for(let E=0;E<ya;E+=1)i.beginPath(),i.arc(u+(-2+E)*14,y,4,0,Math.PI*2),i.fillStyle="#ffe9b0",i.strokeStyle="rgba(234, 250, 244, 0.5)",i.lineWidth=1.2,E<a.flock.following?i.fill():i.stroke()}for(const g of a.clams.all)g.prise<=0||!h(g.x,1.4,g.z)||!p(nt.x,nt.y,36,36)||(i.lineWidth=4,i.strokeStyle="rgba(234, 250, 244, 0.25)",i.beginPath(),i.arc(nt.x,nt.y,34,0,Math.PI*2),i.stroke(),i.strokeStyle=g.shudder?ha:TM,i.beginPath(),i.arc(nt.x,nt.y,34,-Math.PI/2,-Math.PI/2+Math.PI*2*g.prise),i.stroke());if(a.surge.phase!=="calm"){const g=-a.surge.x*Math.cos(n.yaw)+a.surge.z*Math.sin(n.yaw),M=a.surge.x*Math.sin(n.yaw)+a.surge.z*Math.cos(n.yaw),y=Math.atan2(-M,g),E=Math.max(40,v(y,Math.min(r,s)*.13+44+34,16)-34),w=a.surge.phase==="run";i.save(),i.translate(u,x),i.rotate(y),i.lineCap="round",i.lineJoin="round";for(let _=0;_<3;_+=1){const S=n.reducedMotion?0:n.time*(w?2.4:1.1)%1,C=E+(_+S)*15-15;i.globalAlpha=(w?1:.75)*(n.reducedMotion?1:Math.sin(Math.PI*Math.min(1,(_+S)/3)));for(const[b,P]of[["rgba(2, 16, 22, 0.8)",8],["#a9f1ff",4]])i.strokeStyle=b,i.lineWidth=P,i.beginPath(),i.moveTo(C-7,-13),i.lineTo(C+4,0),i.lineTo(C-7,13),i.stroke()}i.restore()}}i.textAlign="center",i.lineJoin="round";for(const u of n.popups){const x=u.age/wM;if(!h(u.x,u.y+(n.reducedMotion?1:x*2.4),u.z))continue;const v=i.measureText(u.text).width/2+4;for(let d=0;d<6&&m.some(g=>Math.abs(g.y-nt.y)<22&&Math.abs(g.x-nt.x)<g.half+v);d+=1)nt.y-=11;p(nt.x,nt.y,v,10)&&(m.push({x:nt.x,y:nt.y,half:v}),i.globalAlpha=Math.min(1,(1-x)*3),i.strokeStyle="rgba(2, 16, 22, 0.9)",i.lineWidth=5,i.strokeText(u.text,nt.x,nt.y),i.fillStyle=u.tone==="good"?"#ffe9b0":"#ffb3ab",i.fillText(u.text,nt.x,nt.y))}i.globalAlpha=1,h3(i,c,n)}const d3=`
attribute float aSize;
attribute vec4 aColor;
uniform float uScale;
varying vec4 vColor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float haze = exp(-0.00016 * mv.z * mv.z);
  vColor = vec4(aColor.rgb, aColor.a * haze);
  gl_PointSize = min(aSize * uScale / max(0.1, -mv.z), uScale * 0.06);
  gl_Position = projectionMatrix * mv;
}`,p3=`
varying vec4 vColor;
void main() {
  vec2 p = gl_PointCoord - 0.5;
  float d = length(p) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  gl_FragColor = vec4(vColor.rgb * a * a * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,fa=class fa{constructor(e){this.count=0,this.geometry=new Tt,this.uniforms={uScale:{value:600}},this.capacity=e,this.data=new Float32Array(e*fa.STRIDE),this.positions=new Float32Array(e*3),this.colors=new Float32Array(e*4),this.sizes=new Float32Array(e),this.geometry.setAttribute("position",new Ut(this.positions,3).setUsage(bc)),this.geometry.setAttribute("aColor",new Ut(this.colors,4).setUsage(bc)),this.geometry.setAttribute("aSize",new Ut(this.sizes,1).setUsage(bc));const n=new gn({vertexShader:d3,fragmentShader:p3,uniforms:this.uniforms,blending:Cn,depthWrite:!1,transparent:!0});this.points=new hm(this.geometry,n),this.points.frustumCulled=!1,this.points.renderOrder=5,this.geometry.setDrawRange(0,0)}emit(e){if(this.count>=this.capacity)return;const n=this.count*fa.STRIDE,i=this.data;i[n]=e.x,i[n+1]=e.y,i[n+2]=e.z,i[n+3]=e.vx,i[n+4]=e.vy,i[n+5]=e.vz,i[n+6]=e.life,i[n+7]=e.life,i[n+8]=e.size,i[n+9]=e.r,i[n+10]=e.g,i[n+11]=e.b,i[n+12]=e.lift??0,i[n+13]=e.drag??0,this.count+=1}burst(e,n,i,r,s,a,o,c,l,h,p=0){for(let m=0;m<r;m+=1){const f=Math.random()*Math.PI*2,u=Math.random()*2-1,x=Math.sqrt(1-u*u),v=s*(.35+Math.random()*.65);this.emit({x:e,y:n,z:i,vx:Math.cos(f)*x*v,vy:u*v*.6+s*.2,vz:Math.sin(f)*x*v,life:a*(.5+Math.random()*.5),size:o*(.6+Math.random()*.8),r:c,g:l,b:h,lift:p,drag:1.6})}}clear(){this.count=0,this.geometry.setDrawRange(0,0)}update(e,n,i){const r=this.data,s=fa.STRIDE;let a=0;for(;a<this.count;){const o=a*s;if(r[o+6]-=e,r[o+6]<=0){this.count-=1;const p=this.count*s;if(p!==o)for(let m=0;m<s;m+=1)r[o+m]=r[p+m];continue}const c=Math.max(0,1-r[o+13]*e);r[o+3]*=c,r[o+4]=r[o+4]*c+r[o+12]*e,r[o+5]*=c,r[o]+=r[o+3]*e,r[o+1]+=r[o+4]*e,r[o+2]+=r[o+5]*e;const l=r[o+6]/r[o+7],h=Math.min(1,l*2.5)*Math.min(1,(1-l)*8);this.positions[a*3]=r[o],this.positions[a*3+1]=r[o+1],this.positions[a*3+2]=r[o+2],this.colors[a*4]=r[o+9],this.colors[a*4+1]=r[o+10],this.colors[a*4+2]=r[o+11],this.colors[a*4+3]=h,this.sizes[a]=r[o+8]*(.6+.4*l),a+=1}this.geometry.setDrawRange(0,this.count),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aColor.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.uniforms.uScale.value=n/(2*Math.tan(i*Math.PI/360))}};fa.STRIDE=14;let Kd=fa;function m3(t){const e={uColor:{value:t},uPower:{value:0},uTime:{value:0}},n=new gn({uniforms:e,vertexShader:`
varying vec2 vUv;
varying float vFace;
void main() {
  vUv = uv;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vFace = abs(dot(normalize(normalMatrix * normal), normalize(mv.xyz)));
  gl_Position = projectionMatrix * mv;
}`,fragmentShader:`
uniform vec3 uColor;
uniform float uPower;
uniform float uTime;
varying vec2 vUv;
varying float vFace;
void main() {
  float a = vUv.x * 6.2832;
  float streak = 0.6 + 0.25 * sin(a * 7.0 + uTime * 0.5) + 0.2 * sin(a * 12.0 - uTime * 0.8);
  gl_FragColor = vec4(uColor * streak * vFace * vFace * pow(1.0 - vUv.y, 1.5) * uPower, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,transparent:!0,blending:Cn,depthWrite:!1,side:Wt});return{uniforms:e,material:n}}function g3(t,e,n){const i=ol(t),r=Dt(new Et({map:i.map,bumpMap:i.bump,bumpScale:.8,color:15787725,vertexColors:!0,roughness:.55}),{caustic:.6}),s=Ha(t),a=Xu(Yd(4,2,.6,ar)),o=[],c=[],l=15;for(let v=0;v<=l;v+=1){const d=Wi+.05+v/l*(Math.PI*2-Wi*2-.1),g=Math.sin(d),M=Math.cos(d),y=v===0||v===l,E=y?4.4:2.7+Math.sin(v*2.1)*.35,w=(_,S)=>ve(g*_,S,M*_);o.push(Qe(jt([w(It,-.3),w(It+.65,E*.4),w(It+.55,E*.75),w(It-.25,E)],y?[.32,.3,.22,.08]:[.2,.19,.14,.05],7,12),16777215))}for(let v=0;v<34;v+=1){const d=Wi+.02+v/33*(Math.PI*2-Wi*2-.04),g=It+Math.sin(v*5.3)*.12,M=.52+Math.abs(Math.sin(v*3.1))*.22;c.push(new ft().compose(ve(Math.sin(d)*g,.12,Math.cos(d)*g),new Kn().setFromAxisAngle(ve(0,1,0),v),ve(M,M*.85,M)))}const h=cn(o),p=new pn(.42,16,7,0,Math.PI*2,0,Math.PI/2),m=p.getAttribute("position");for(let v=0;v<m.count;v+=1){const d=1+Math.sin(Math.atan2(m.getX(v),m.getZ(v))*8)*.07;m.setXYZ(v,m.getX(v)*d,m.getY(v)*.55,m.getZ(v)*d)}p.computeVertexNormals();const f=new Ou(It*.94,It*.72,15,40,1,!0).translate(0,7.5,0),u=mt.map(v=>{const d=new Jt;d.position.set(v.x,0,v.z),d.rotation.y=v.gate;const g=new Ue(v.color),M=new dt(h,r);M.castShadow=!0,M.receiveShadow=!0;const y=new pr(a,n.rockMaterial,c.length);c.forEach((U,z)=>{y.setMatrixAt(z,U),y.setColorAt(z,new Ue(12893384))}),y.castShadow=!0,y.receiveShadow=!0,d.add(M,y);const E=[];for(let U=0;U<en;U+=1){const z=Math.PI+(U-(en-1)/2)/(en-1)*3.5,N=Dt(new Et({map:i.map,bumpMap:i.bump,color:10130572,emissive:g,emissiveMap:i.bump,emissiveIntensity:0,roughness:.45}),{caustic:.5}),W=new dt(p,N);W.position.set(Math.sin(z)*3.9,.02,Math.cos(z)*3.9),W.rotation.y=z,W.receiveShadow=!0,E.push(N),d.add(W)}const w=new kn({map:s,color:g,transparent:!0,opacity:.2,blending:Cn,depthWrite:!1}),_=new dt(new ci(It+2,40).rotateX(-Math.PI/2),w);_.position.y=.12;const S=new kn({map:s,color:g,transparent:!0,opacity:.3,blending:Cn,depthWrite:!1}),C=new dt(new Cs(5.6,8).rotateX(-Math.PI/2),S);C.position.set(0,.6,It+2);const b=[],P=Math.sin(Wi)*It,D=Math.cos(Wi)*It;for(let U=0;U<4;U+=1)b.push(Qe(jt([ve(-P,.6+U*.75,D),ve(0,.35+U*.75,D+.5),ve(P,.6+U*.75,D)],[.05,.05,.05],5,10),16777215));const k=Dt(new Et({color:2236962,emissive:g,emissiveIntensity:2.4,roughness:.5}),{caustic:.2}),I=new dt(cn(b),k);I.visible=!1;const F=m3(g),X=new dt(f,F.material);return X.position.y=.2,d.add(_,C,I,X),e.add(d),{lamps:E,color:g,poolMaterial:w,pathMaterial:S,gate:I,beam:X,beamLook:F.uniforms,shine:0,closed:0,held:0,pulse:0}}),x=new mm(16777215,0,15,1.7);return e.add(x),{update(v,d,g,M){let y=0;const E=w=>Math.hypot(mt[w].x-M.x,mt[w].z-M.z);mt.forEach((w,_)=>{E(_)<E(y)&&(y=_)}),u.forEach((w,_)=>{const S=g[_]??0,C=S>=en;S>w.held&&(w.pulse=C?2.4:1),w.held=S,w.pulse=Math.max(0,w.pulse-v*1.5),w.lamps.forEach((D,k)=>{const I=k<S?2.6+Math.sin(d*2+k)*.25:.05;D.emissiveIntensity+=(I-D.emissiveIntensity)*Math.min(1,v*5)});const b=.35+S/en*.65;w.shine+=(b-w.shine)*Math.min(1,v*3),w.closed+=((C?1:0)-w.closed)*Math.min(1,v*3),_===y&&(x.position.set(mt[_].x,5.5,mt[_].z),x.color.copy(w.color),x.intensity=(34+w.shine*40+Math.min(1.4,w.pulse)*34)*Math.min(1,Math.max(0,(29-E(_))/6))),w.poolMaterial.opacity=Math.min(.5,.14+w.shine*.14+w.pulse*.1);const P=Math.min(1,w.closed*(.34+Math.sin(d*1.3+_)*.06)+w.pulse*.4);w.beamLook.uPower.value=P,w.beamLook.uTime.value=d,w.beam.visible=P>.01,w.pathMaterial.opacity=(.24+Math.sin(d*2.2+_)*.09)*(1-w.closed),w.gate.visible=w.closed>.02,w.gate.scale.y=Math.max(.02,w.closed)})}}}const Lc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ga{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const v3=new gm(-1,1,1,-1,0,1);class _3 extends Tt{constructor(){super(),this.setAttribute("position",new it([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new it([0,2,0,0,2,0],2))}}const x3=new _3;class xm{constructor(e){this._mesh=new dt(x3,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,v3)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class AM extends Ga{constructor(e,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,e instanceof gn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Qo.clone(e.uniforms),this.material=new gn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new xm(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Jg extends Ga{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class M3 extends Ga{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class y3{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){const i=e.getSize(new Ce);this._width=i.width,this._height=i.height,n=new zn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:On}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new AM(Lc),this.copyPass.material.blending=ys,this.timer=new bw}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Jg!==void 0&&(a instanceof Jg?i=!0:a instanceof M3&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){const n=this.renderer.getSize(new Ce);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const nc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class S3 extends Ga{constructor(){super(),this.isOutputPass=!0,this.uniforms=Qo.clone(nc.uniforms),this.material=new nM({name:nc.name,uniforms:this.uniforms,vertexShader:nc.vertexShader,fragmentShader:nc.fragmentShader}),this._fsQuad=new xm(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ht.getTransfer(this._outputColorSpace)===yt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===qp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===$p?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Kp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Fu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Qp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Jp?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Zp&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class w3 extends Ga{constructor(e,n,i=null,r=null,s=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ue}render(e,n,i){const r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}}const E3={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ue(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Na extends Ga{constructor(e,n=1,i,r){super(),this.strength=n,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Ce(e.x,e.y):new Ce(256,256),this.clearColor=new Ue(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new zn(s,a,{type:On,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const p=new zn(s,a,{type:On,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+h,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);const m=new zn(s,a,{type:On,depthBuffer:!1});m.texture.name="UnrealBloomPass.v"+h,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),s=Math.round(s/2),a=Math.round(a/2)}const o=E3;this.highPassUniforms=Qo.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new gn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Ce(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Qo.clone(Lc.uniforms),this.blendMaterial=new gn({uniforms:this.copyUniforms,vertexShader:Lc.vertexShader,fragmentShader:Lc.fragmentShader,premultipliedAlpha:!0,blending:Cn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ue,this._oldClearAlpha=1,this._basic=new kn,this._fsQuad=new xm(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),r=Math.round(n/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Ce(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,n,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=Na.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Na.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const n=[],i=e/3;for(let a=0;a<e;a++)n.push(.39894*Math.exp(-.5*a*a/(i*i))/i);const r=[],s=[];for(let a=1;a<e;a+=2){const o=n[a],c=a+1<e?n[a+1]:0,l=o+c;r.push((a*o+(a+1)*c)/l),s.push(l)}return new gn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ce(.5,.5)},direction:{value:new Ce(.5,.5)},centerWeight:{value:n[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new gn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Na.BlurDirectionX=new Ce(1,0);Na.BlurDirectionY=new Ce(0,1);const Ic={tDiffuse:{value:null},uTime:{value:0},uWaver:{value:1},uCold:{value:0}},T3=()=>new gn({uniforms:Ic,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
uniform sampler2D tDiffuse;
uniform float uTime;
uniform float uWaver;
uniform float uCold;
varying vec2 vUv;
void main() {
  vec2 away = vUv - 0.5;
  float e = dot(away, away);
  vec2 wave = vec2(sin(vUv.y * 21.0 + uTime * 1.2) + sin(vUv.y * 8.0 - uTime * 0.7), cos(vUv.x * 17.0 + uTime * 0.9)) * 0.00065 * uWaver;
  vec2 at = vUv + wave;
  vec2 split = away * e * 0.012;
  vec3 c = texture2D(tDiffuse, at).rgb;
  c.r = texture2D(tDiffuse, at + split).r;
  c.b = texture2D(tDiffuse, at - split).b;
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  vec3 graded = c * mix(vec3(0.8, 0.98, 1.16), vec3(1.1, 1.02, 0.92), smoothstep(0.02, 0.7, l));
  graded = mix(vec3(l), graded, 1.12);
  graded = mix(graded, vec3(l) * vec3(0.95, 0.85, 1.2), uCold * 0.3);
  graded *= 1.0 - smoothstep(0.1, 0.5, e) * 0.62;
  gl_FragColor = vec4(max(graded, 0.0), 1.0);
}`});function A3(t,e,n){let i=null,r="",s="";const a=new Ce;return{set(o,c,l){Ic.uTime.value=o,Ic.uWaver.value=c,Ic.uCold.value=l},render(o){if(t.quality==="low"){o.render(e,n);return}o.getDrawingBufferSize(a),(!i||r!==t.quality)&&(i==null||i.dispose(),r=t.quality,i=new y3(o,new zn(a.x,a.y,{type:On,samples:t.quality==="high"?4:0})),i.addPass(new w3(e,n)),i.addPass(new Na(new Ce(a.x/2,a.y/2),.62,.7,.9)),i.addPass(new AM(T3())),i.addPass(new S3),s="");const c=`${a.x}x${a.y}`;c!==s&&(s=c,i.setSize(a.x,a.y)),i.render()}}}const ic=[new Ue(337978),new Ue(663632),new Ue(1514316)],b3=new Ue(2824246);function R3(t){const e=new cm,n=new pn(20,24,16),i=n.getAttribute("position"),r=new Float32Array(i.count*3);for(let l=0;l<i.count;l+=1){const h=Math.min(1,Math.max(0,i.getY(l)/40+.5));r[l*3]=.03+h*h*.25,r[l*3+1]=.08+h*h*.95,r[l*3+2]=.1+h*h*1.05}n.setAttribute("color",new Ut(r,3)),e.add(new dt(n,new kn({side:Fn,vertexColors:!0})));const s=new kn;s.color.setRGB(7,11,10);const a=new dt(new pn(2.6,12,8),s);a.position.set(-5,15,6),e.add(a);const o=new Jo(t.renderer),c=o.fromScene(e,.05).texture;return o.dispose(),c}function bM(t,e,n,i,r,s){const a=new pr(e,n,i.length);return i.forEach((o,c)=>a.setMatrixAt(c,o)),r.forEach((o,c)=>a.setColorAt(c,o)),a.castShadow=s,a.receiveShadow=!0,a.frustumCulled=!1,t.add(a),a}const jg=34;function rc(t,e,n,i,r,s){const a=Xu(e),o=new Map;i.forEach((c,l)=>{const h=`${Math.round(c.elements[12]/jg)} ${Math.round(c.elements[14]/jg)}`,p=o.get(h);p?p.push(l):o.set(h,[l])});for(const c of o.values()){const l=bM(t,a,n,c.map(h=>i[h]),c.map(h=>r[h]),s);l.computeBoundingSphere(),l.boundingSphere&&(l.boundingSphere.radius+=2.5),l.frustumCulled=!0}}const C3=new Kn,P3=new G(0,1,0),so=(t,e,n,i,r,s=r,a=r)=>new ft().compose(ve(t,e,n),C3.setFromAxisAngle(P3,i).clone(),ve(r,s,a));function gu(t,e,n,i,r,s,a,o=5){const c=[],l=[],h=[];for(let m=0;m<=o;m+=1){const f=m/o,u=n*f,x=t.y+s*f-r*f*f+Math.sin(f*9+e*3)*.05*f,v=i*Math.pow(Math.sin(Math.PI*Math.min(1,.1+f*.9)),.7)*.5+.012,d=Math.sin(f*13+e)*.07;for(const g of[-1,1])c.push(t.x+Math.sin(e)*u+Math.cos(e)*v*g,x+d*g,t.z+Math.cos(e)*u-Math.sin(e)*v*g),l.push(g*.5+.5,f*n*.5)}for(let m=0;m<o;m+=1){const f=m*2;h.push(f,f+1,f+2,f+1,f+3,f+2)}const p=new Tt;return p.setAttribute("position",new it(c,3)),p.setAttribute("uv",new it(l,2)),p.setIndex(h),p.computeVertexNormals(),Qe(p,a)}const Dc=6;function L3(t){const e=ns(t),n=[],i=[];for(let a=0;a<=5;a+=1)i.push(ve(Math.sin(a*1.3+t)*.12*a*.4,a/5*Dc,Math.cos(a*1.1+t)*.12*a*.4));n.push(Qe(jt(i,[.1,.07,.06,.05,.035,.02],4,7),10127940));const r=[9676095,11049532,8165957,11904328],s=12;for(let a=0;a<s;a+=1){const o=.12+a/s*.86,c=ve(Math.sin(o*6.5+t)*.24*o,o*Dc,Math.cos(o*5.5+t)*.24*o),l=a*2.4+e()*.6;if(n.push(gu(c,l,1.35+e()*.8,.42+e()*.14,.9+e()*.5,.45,r[a%4],4)),a%2===0){const h=new pm(.1,0);h.translate(c.x+Math.sin(l)*.16,c.y+.05,c.z+Math.cos(l)*.16),n.push(Qe(h,13218908))}}for(let a=0;a<5;a+=1)n.push(gu(ve(0,Dc*.985,0),a*1.26+e(),2+e()*.9,.5,.35,.18,r[(a+1)%4],5));return cn(n)}function I3(t){const e=ns(t),n=[],i=(r,s,a,o,c)=>{const l=r.clone().addScaledVector(s,a*.55).add(ve((e()-.5)*.1,0,(e()-.5)*.1)),h=r.clone().addScaledVector(s,a);if(n.push(Qe(jt([r,l,h],[o,o*.85,o*.6],5,4),c===0?16777215:14207172)),c!==0)for(let p=0;p<3;p+=1){const m=p/3*Math.PI*2+e()*1.4;i(h,ve(Math.sin(m)*.75,.8+e()*.4,Math.cos(m)*.75).normalize(),a*.72,o*.66,c-1)}};return i(ve(0,-.1,0),ve(0,1,0),.42,.13,2),cn(n)}function D3(t){const e=ns(t),n=[];for(let i=0;i<7;i+=1){const r=.6+e()*.9,s=.13+e()*.08,a=[new Ce(s*.7,0),new Ce(s,r*.5),new Ce(s*1.25,r),new Ce(s*.95,r*1.02),new Ce(s*.7,r*.7),new Ce(.01,r*.6)],o=new sl(a,9),c=i*.9;o.rotateZ((e()-.5)*.4),o.translate(Math.sin(c)*.35,0,Math.cos(c)*.35),n.push(Qe(o,16777215))}return cn(n)}function N3(){const t=[new Ce(.18,0),new Ce(.14,.4),new Ce(.5,.62),new Ce(1.1,.74),new Ce(1.18,.8),new Ce(.98,.85),new Ce(.55,.8),new Ce(.01,.74)],e=new sl(t,36),n=e.getAttribute("position");for(let a=0;a<n.count;a+=1){const o=Math.atan2(n.getX(a),n.getZ(a)),c=1+Math.sin(o*5)*.09+Math.sin(o*3+1)*.1,l=Math.hypot(n.getX(a),n.getZ(a));n.setX(a,n.getX(a)*c),n.setZ(a,n.getZ(a)*c),l>.4&&n.setY(a,n.getY(a)+Math.cos(o*18)*.035*l+Math.sin(o*4)*.06*l)}e.computeVertexNormals();const i=Qe(e,16777215),r=i.getAttribute("position"),s=i.getAttribute("color");for(let a=0;a<r.count;a+=1){const o=Math.hypot(r.getX(a),r.getZ(a)),c=.42+Math.min(1,o/1.2)*.4+Math.max(0,o-.98)*2.6+Math.sin(o*30)*.09;s.setXYZ(a,c,c,c)}return i}function U3(){const t=Qe(jt([ve(0,0,-.3),ve(0,.01,-.1),ve(0,0,.12),ve(0,0,.3)],[.02,.09,.1,.02],6,8,.5),16777215),e=gu(ve(0,0,-.27),Math.PI,.2,.22,0,0,14739711,2);return e.rotateZ(Math.PI/2),cn([t,e])}function F3(t,e){const n=ns(2024),i=t.quality==="low"?.5:t.quality==="medium"?.8:1,r=new lm(ic[0].getHex(),.0155);e.fog=r;const s=ic[0].clone(),a=ic[0].clone(),o=[];e.background=s;const c=new iM(6927590,1191996,.62);e.add(c);const l=new Gd(11065599,2.1);l.castShadow=!0;const h=t.quality==="high"?2048:1024;l.shadow.mapSize.set(h,h),l.shadow.camera.left=-26,l.shadow.camera.right=26,l.shadow.camera.top=26,l.shadow.camera.bottom=-26,l.shadow.camera.near=1,l.shadow.camera.far=80,l.shadow.bias=-8e-4,l.shadow.normalBias=.06,e.add(l,l.target);const p=Fb(t),m=150,f=t.quality==="low"?110:170,u=new Cs(m,m,f,f);u.rotateX(-Math.PI/2);const x=u.getAttribute("position"),v=new Float32Array(x.count*3),d=u.getAttribute("uv"),g=new Ue(14208425),M=new Ue(9414556),y=new Ue(5069370),E=new Ue(5922670),w=new Ue;for(let R=0;R<x.count;R+=1){const me=x.getX(R),ue=x.getZ(R);x.setY(R,ln(me,ue)),d.setXY(R,me*.11,ue*.11),w.copy(g).lerp(M,Math.min(1,Math.max(0,ar(me*.12+40,ue*.12)*1.7-.45)));let de=0;for(const ae of sr)de=Math.max(de,Math.min(1,Math.max(0,(ae.r+1.5-Math.hypot(me-ae.x,ue-ae.z))/3)));w.lerp(y,de*.75),w.lerp(E,Math.min(1,Math.max(0,(Math.hypot(me,ue)-41+ar(me*.3,ue*.3)*3)/4))),v[R*3]=w.r,v[R*3+1]=w.g,v[R*3+2]=w.b}u.setAttribute("color",new Ut(v,3)),u.computeVertexNormals();const _=new dt(u,Dt(new Et({map:p.map,bumpMap:p.bump,bumpScale:1.3,vertexColors:!0,roughness:.9,metalness:0}),{caustic:.62,floor:!0}));_.receiveShadow=!0,_.renderOrder=1,e.add(_);const S=Ob(t),C=Dt(new Et({map:S.map,bumpMap:S.bump,bumpScale:2.6,color:12173516,roughness:.84,metalness:.02}),{caustic:.7}),b=[1,2,3].map(R=>Yd(R,3,.75,ar)),P=[[],[],[]],D=[[],[],[]],k=(R,me,ue,de,ae)=>{const qe=Math.floor(n()*3);Math.hypot(R,me)<50&&o.push({x:R,z:me,r:ue*1.75,dark:.85}),P[qe].push(so(R,ln(R,me)-ue*ae,me,n()*6.28,ue,ue*de,ue*(.85+n()*.3))),D[qe].push(new Ue().setHSL(.52+n()*.2,.12,.62+n()*.25))};for(const R of Xd)k(R.x,R.z,R.r*1.08,1.15,.15),k(R.x+R.r*.95,R.z+R.r*.5,R.r*.45,.8,.1),k(R.x-R.r*.8,R.z+R.r*.75,R.r*.35,.8,.1);for(let R=0;R<96;R+=1){const me=R/96*Math.PI*2+n()*.04,ue=Gi.some(qe=>Math.abs(Math.atan2(Math.sin(me-qe.angle),Math.cos(me-qe.angle)))<.085),de=44.6+n()*2.6;ue||k(Math.sin(me)*de,Math.cos(me)*de,2+n()*1.9,.9+n()*.6,.25);const ae=50+n()*7;k(Math.sin(me)*ae,Math.cos(me)*ae,2.4+n()*3,.8+n()*.6,.2)}for(const R of Gi){for(const[ue,de,ae]of[[-3,.4,2],[3,.4,2],[-1.7,3.1,1.7],[1.7,3.1,1.7],[0,3.8,1.6]]){const qe=Math.sin(R.angle)*44.4+Math.cos(R.angle)*ue,te=Math.cos(R.angle)*44.4-Math.sin(R.angle)*ue;P[1].push(so(qe,de,te,ue,ae,ae,ae)),D[1].push(new Ue(9209504))}const me=new dt(new ci(2.6,20),new Et({color:132616,map:S.map,roughness:1,envMapIntensity:0}));me.position.set(Math.sin(R.angle)*45.4,1.6,Math.cos(R.angle)*45.4),me.lookAt(0,1.6,0),e.add(me)}b.forEach((R,me)=>rc(e,R,C,P[me],D[me],!0));const I=zb(t),F=Dt(new Et({map:I.map,bumpMap:I.bump,bumpScale:1.2,vertexColors:!0,side:Wt,roughness:.48,metalness:0}),{sway:Dc,cutaway:!0,caustic:.8}),X=[[],[]],U=[[],[]];for(const R of sr){const me=Math.round(R.r*R.r*.8*i);for(let ue=0;ue<me;ue+=1){const de=Math.sqrt((ue+.5)/me)*R.r,ae=ue*2.39996+n()*.5,qe=R.x+Math.sin(ae)*de,te=R.z+Math.cos(ae)*de,ze=.72+n()*.42-de/R.r*.16,L=ue%2;o.push({x:qe,z:te,r:1.7,dark:.26}),X[L].push(so(qe,ln(qe,te)-.1,te,n()*6.28,ze)),U[L].push(new Ue().setHSL(.17+n()*.1,.35+n()*.25,.55+n()*.25))}}[11,23].forEach((R,me)=>rc(e,L3(R),F,X[me],U[me],!0));const z=[];for(let R=0;R<6;R+=1)z.push(gu(ve(Math.sin(R*2)*.1,0,Math.cos(R*2)*.1),R*1.05,.28+R%3*.12,.09,-.1,.7+R%2*.3,R%2?8237194:4886664,3));const N=[],W=[],Q=Math.round(1500*i);for(let R=0;R<Q*4&&N.length<Q;R+=1){const me=n()*6.28,ue=Math.sqrt(n())*42,de=Math.sin(me)*ue,ae=Math.cos(me)*ue;ar(de*.14+80,ae*.14)<.52||mt.some(qe=>Math.hypot(de-qe.x,ae-qe.z)<6.6)||(o.push({x:de,z:ae,r:.75,dark:.3}),N.push(so(de,ln(de,ae)-.05,ae,n()*6.28,.7+n()*.8)),W.push(new Ue().setHSL(.34+n()*.18,.34,.46+n()*.24)))}rc(e,cn(z),Dt(new Et({map:I.map,bumpMap:I.bump,vertexColors:!0,side:Wt,roughness:.6}),{sway:1.6,caustic:.7}),N,W,!1);const pe=ol(t),Be=Dt(new Et({map:pe.map,bumpMap:pe.bump,bumpScale:3.2,vertexColors:!0,roughness:.62,side:Wt}),{caustic:.8}),J=kb(t),_e=Dt(new Et({map:J.map,bumpMap:J.bump,bumpScale:4,vertexColors:!0,roughness:.7}),{caustic:.7}),Te=Yd(9,4,.22,ar);Te.setAttribute("uv",new it(Array.from(Te.getAttribute("uv").array,R=>R*1.5),2));const fe=[I3(5),D3(8),N3(),Qe(Te,16777215)],ie=[15230030,14719564,13194895,9396124,13610584,4171936],j=fe.map(()=>[]),ge=fe.map(()=>[]),Me=(R,me,ue)=>{const de=Math.floor(n()*fe.length);o.push({x:R,z:me,r:ue*(de===0?.9:de===1?1:1.5),dark:.7}),j[de].push(so(R,ln(R,me)-.05,me,n()*6.28,ue*(de===3?.7:1))),ge[de].push(new Ue(ie[Math.floor(n()*ie.length)]).multiplyScalar(.8+n()*.3))};for(const R of Xd)for(let me=0;me<6;me+=1){const ue=n()*6.28,de=R.r+.5+n()*1.4;Me(R.x+Math.sin(ue)*de,R.z+Math.cos(ue)*de,.7+n()*.8)}for(let R=0;R<90*i;R+=1){const me=n()*6.28;if(Gi.some(de=>Math.hypot(Math.sin(me)*42-de.x,Math.cos(me)*42-de.z)<4))continue;const ue=39.5+n()*4;Me(Math.sin(me)*ue,Math.cos(me)*ue,.9+n()*1.2)}for(const R of mt)for(let me=0;me<14;me+=1){const ue=R.gate+.95+me/13*(Math.PI*2-1.9),de=6.7+n()*1.3;Me(R.x+Math.sin(ue)*de,R.z+Math.cos(ue)*de,.7+n()*.7)}fe.forEach((R,me)=>rc(e,R,me===3?_e:Be,j[me],ge[me],!0)),ii.uShade.value=Xb(t,o);const Pe=Math.round(66*i),He=bM(e,U3(),Dt(new Et({map:pe.map,vertexColors:!0,roughness:.3,metalness:.5,side:Wt}),{caustic:.7,swims:"fish"}),Array.from({length:Pe},()=>new ft),Array.from({length:Pe},(R,me)=>new Ue([16762458,8376575,16748448][me%3])),!0),ke=new Cs(3.4,26);ke.translate(0,13,0);const at=cn([Qe(ke.clone(),16777215),Qe(ke.clone().rotateY(Math.PI/2),16777215)]),Ke=new kn({map:Hb(t),color:8376575,transparent:!0,opacity:.07,blending:Cn,depthWrite:!1,side:Wt,fog:!1}),Oe=new pr(at,Ke,16);Oe.frustumCulled=!1;const Ze=new Kn().setFromEuler(new Zn(.24,0,.2));for(let R=0;R<16;R+=1){const me=R*2.4,ue=6+Math.sqrt(R/16)*34,de=.8+n()*1.1;Oe.setMatrixAt(R,new ft().compose(ve(Math.sin(me)*ue,-1,Math.cos(me)*ue),Ze,ve(de,1,de)))}e.add(Oe);const Je=new ft,gt=new Kn,Xt=new Zn,Ht=ve(1,1,1),H=ve(0,0,0);return{rock:S,rockMaterial:C,update(R,me,ue,de,ae){ii.uTime.value=me,ii.uTurn.value=de;const qe=52/h*4,te=Math.round(ue.x/qe)*qe,ze=Math.round(ue.z/qe)*qe;l.target.position.set(te,0,ze),l.position.set(te-13,38,ze+15),a.lerp(ic[Math.max(0,Math.min(2,ae))],Math.min(1,R*.5)),r.color.copy(a).lerp(b3,de*.8),s.copy(r.color),l.intensity=2.1-de*.6,Ke.opacity=.075+Math.sin(me*.4)*.015;for(let L=0;L<Pe;L+=1){const T=L%3,Y=Math.floor(L/3),ce=me*(.13+T*.03)*(T===1?-1:1)+T*2.2+Y*.028+Math.sin(Y*7)*.03,le=19+T*7+Math.sin(ce*3+T)*5+Math.sin(Y*3.7)*1.3;H.set(Math.sin(ce)*le,3.6+T*.7+Math.sin(Y*5.1+me*.6)*.6,Math.cos(ce)*le);const Se=T===1?-1:1;gt.setFromEuler(Xt.set(0,ce+Math.PI/2*Se+Math.sin(me*9+Y)*.16-Math.cos(ce*3+T)*.5*Se,0)),He.setMatrixAt(L,Je.compose(H,gt,Ht))}He.instanceMatrix.needsUpdate=!0}}}const O3=-1,cs=-2,us=53,ev=(t,e,n)=>t.some(i=>i.left>0&&Math.hypot(i.x-e,i.z-n)<mr);class tv{constructor(){this.x=0,this.z=0,this.heading=0,this.state="rest",this.target=cs,this.held=-1,this.timer=0,this.speed=0,this.anger=0,this.den=1,this.restFor=10,this.patience=0,this.rethink=0}reset(e,n=1){this.den=n,this.x=Math.sin(Gi[n].angle)*us,this.z=Math.cos(Gi[n].angle)*us,this.heading=Gi[n].angle+Math.PI,this.state="rest",this.timer=e,this.target=cs,this.held=-1,this.anger=0,this.speed=0}get out(){return Math.hypot(this.x,this.z)<45}get hunting(){return this.state==="seek"||this.state==="rear"||this.state==="strike"}scare(){const e=this.held;return this.held=-1,this.goHome("flee"),e}goHome(e){this.state=e,this.target=cs;let n=1/0;Gi.forEach((i,r)=>{const s=Math.hypot(i.x-this.x,i.z-this.z);s<n&&(n=s,this.den=r)})}choose(e,n,i){let r=this.patience>9?-99:2.5;this.target=cs;for(let s=0;s<e.length;s+=1){const a=e[s];if(a.state!=="free"||ev(i,a.x,a.z))continue;let o=0;for(const h of e)h!==a&&h.state==="free"&&Math.hypot(h.x-a.x,h.z-a.z)<5&&(o+=1);const c=Math.hypot(n.diverX-a.x,n.diverZ-a.z),l=7-Math.min(5,o)*1.7+Math.min(12,c)*.25-Math.hypot(this.x-a.x,this.z-a.z)*.12-Wu(a.x,a.z)*5;l>r&&(r=l,this.target=s)}}shun(e){for(const n of e){const i=Math.hypot(this.x-n.x,this.z-n.z)||.01;n.left<=0||i>mr||(this.x=n.x+(this.x-n.x)/i*mr,this.z=n.z+(this.z-n.z)/i*mr)}}steer(e,n,i,r,s){const a=Br(this.heading,Math.atan2(n-this.x,i-this.z));this.heading+=Math.max(-s*e,Math.min(s*e,a)),this.speed+=(r-this.speed)*Math.min(1,e*5),this.x+=Math.sin(this.heading)*this.speed*e,this.z+=Math.cos(this.heading)*this.speed*e}step(e,n,i,r){const s=Gi[this.den],a=1+this.anger*.12,o=Math.hypot(i.diverX-this.x,i.diverZ-this.z);if(this.state==="rest"){if(this.timer-=e,this.speed=0,this.timer>0)return"none";this.den=Math.floor(Math.random()*Gi.length);const p=Gi[this.den];return this.x=Math.sin(p.angle)*us,this.z=Math.cos(p.angle)*us,this.heading=p.angle+Math.PI,this.state="seek",this.patience=0,this.rethink=0,"out"}if(this.state==="seek"){if(this.patience+=e,Math.hypot(this.x,this.z)>41)return this.steer(e,s.x*.8,s.z*.8,5.5*a,5),"none";this.rethink-=e;const m=n[this.target];(this.rethink<=0||this.target>=0&&(m==null?void 0:m.state)!=="free")&&(this.rethink=1.4,this.choose(n,i,r)),o<3.6&&!i.diverSafe&&!ev(r,i.diverX,i.diverZ)&&(this.target=O3);let f=i.diverX,u=i.diverZ;const x=n[this.target];if(x&&(f=x.x,u=x.z),this.target===cs){const v=Math.atan2(this.x-f,this.z-u)+.7;f+=Math.sin(v)*12,u+=Math.cos(v)*12}return this.steer(e,f,u,4.6*a,2.8),Ma(this,.7),this.shun(r),this.target!==cs&&Math.hypot(f-this.x,u-this.z)<6.2&&Math.abs(Br(this.heading,Math.atan2(f-this.x,u-this.z)))<.7?(this.state="rear",this.timer=.85/a,"rear"):"none"}if(this.state==="rear"){this.timer-=e;const p=n[this.target],m=p?p.x:i.diverX,f=p?p.z:i.diverZ;return this.heading+=Br(this.heading,Math.atan2(m-this.x,f-this.z))*Math.min(1,e*6),this.speed=-.9,this.x+=Math.sin(this.heading)*this.speed*e,this.z+=Math.cos(this.heading)*this.speed*e,this.timer>0?"none":(this.state="strike",this.timer=.72,"strike")}if(this.state==="strike"){if(this.timer-=e,this.speed=13.5*a,this.x+=Math.sin(this.heading)*this.speed*e,this.z+=Math.cos(this.heading)*this.speed*e,Ma(this,.7),!i.diverSafe&&Math.hypot(i.diverX-this.x,i.diverZ-this.z)<1.7)return this.goHome("flee"),"bit";for(let p=0;p<n.length;p+=1)if(!(n[p].state!=="free"||Math.hypot(n[p].x-this.x,n[p].z-this.z)>1.5))return this.held=p,this.goHome("carry"),"caught";return this.timer<=0&&(this.state="seek",this.speed=2,this.patience=0,this.rethink=.9,this.target=cs),"none"}const c=this.state==="carry",l=Math.hypot(this.x,this.z),h=l>38&&Math.hypot(s.x-this.x,s.z-this.z)<6;return this.steer(e,h||l>43?Math.sin(s.angle)*(us+3):s.x*.96,h||l>43?Math.cos(s.angle)*(us+3):s.z*.96,c?4.5*a:10,4.5),l<40&&Ma(this,.7,60),c&&l>43.5?(this.held=-1,this.state="flee","swallowed"):(l>us-1&&(this.state="rest",this.timer=Math.max(3.5,this.restFor-this.anger*2)),"none")}get y(){return Math.min(2.2,Math.max(-1,ln(this.x,this.z)))*(this.out?1:0)+1.5}}const z3=2.8,k3=3.4;class B3{constructor(){this.phase="calm",this.x=1,this.z=0,this.power=0,this.timer=9}reset(){this.phase="calm",this.power=0,this.timer=9}step(e,n){this.timer-=e;const i=this.phase==="run"?1:this.phase==="warn"?.1:0;if(this.power+=(i-this.power)*Math.min(1,e*(this.phase==="run"?3:1.8)),this.timer>0)return"none";if(this.phase==="calm"){const r=Math.random()*Math.PI*2;return this.x=Math.sin(r),this.z=Math.cos(r),this.phase="warn",this.timer=z3,"warn"}return this.phase==="warn"?(this.phase="run",this.timer=k3,"run"):(this.phase="calm",this.timer=n*(.8+Math.random()*.4),"none")}}const H3={tide:116,perHorse:[8.5,7.5,6.5],perPen:26,firstHunt:24,rest:12,temper:[0,1,1.8],mateFrom:3,jellies:[0,5,7],sting:.08,surgeFrom:2,surgeEvery:24,surgePush:3.2,worth:1},G3={tide:108,perHorse:[8,7.2,6.4],perPen:24,firstHunt:16,rest:10,temper:[.6,1.6,2.4],mateFrom:2,jellies:[0,7,9],sting:.12,surgeFrom:2,surgeEvery:20,surgePush:3.9,worth:1.25},V3={tide:100,perHorse:[7.6,6.8,6.2],perPen:22,firstHunt:9,rest:8,temper:[1,1.6,2.2],mateFrom:1,jellies:[2,7,10],sting:.15,surgeFrom:1,surgeEvery:17,surgePush:4.5,worth:1.6},nv=t=>t==="wild"?V3:t==="spring"?G3:H3,_s=mt.length*en,Nc=5.4,Zd=14,Uc=10.5,W3=.26,iv=.22,X3=.09,Y3=.17,rv=.25,q3=.12,$3=4.6;class K3{constructor(){this.flock=new Lb,this.eels=[new tv,new tv],this.bloom=new e3,this.clams=new Nb,this.lanterns=new Cb,this.surge=new B3,this.tuning=nv(""),this.act=0,this.pearls=1,this.planted=0,this.mated=!1,this.events=[],this.current={x:0,z:0},this.x=0,this.z=0,this.vx=0,this.vz=0,this.heading=Math.PI,this.time=0,this.tide=110,this.tideFull=110,this.health=1,this.breath=1,this.winded=!1,this.lamp=1,this.calling=!1,this.kicking=0,this.safe=0,this.score=0,this.progress=0,this.lost=0,this.rescued=0,this.repelled=0,this.ending="playing",this.startled=0,this.chain=0,this.chainLeft=0,this.warned=!1}start(e){this.tuning=nv(e),this.x=0,this.z=0,this.vx=0,this.vz=0,this.heading=Math.PI,this.time=0,this.tideFull=this.tuning.tide,this.tide=this.tideFull,this.health=1,this.breath=1,this.winded=!1,this.lamp=1,this.calling=!1,this.kicking=0,this.safe=0,this.score=0,this.progress=0,this.lost=0,this.rescued=0,this.repelled=0,this.chain=0,this.chainLeft=0,this.warned=!1,this.ending="playing",this.events.length=0,this.flock.reset();for(const n of this.eels)n.restFor=this.tuning.rest;this.eels[0].reset(this.tuning.firstHunt),this.eels[1].reset(1/0,0),this.act=-1,this.pearls=1,this.planted=0,this.mated=!1,this.startled=0,this.bloom.reset(),this.clams.reset(),this.lanterns.reset(),this.surge.reset(),this.enterAct(0)}get speed(){return Math.hypot(this.vx,this.vz)}get full(){return this.flock.inPen.filter(e=>e>=en).length}get pull(){return Math.min(1,Math.max(0,1-this.tide/70))}tell(e,n=this.x,i=this.z,r=0,s=0){this.events.push({kind:e,x:n,z:i,n:r,gain:s})}enterAct(e){this.act=e,this.bloom.wanted=this.tuning.jellies[e];for(const n of this.eels)n.anger=this.tuning.temper[e];e>0&&this.tell("act",this.x,this.z,e),e>=this.tuning.mateFrom&&!this.mated&&(this.mated=!0,this.eels[1].reset(7,0),this.eels[1].anger=this.tuning.temper[e],this.tell("mate"))}drift(e){const n=e*.05+.8,i=(.12+this.pull*.7)*(1-this.surge.power),r=this.surge.power*this.tuning.surgePush;this.current.x=Math.sin(n)*i+this.surge.x*r,this.current.z=Math.cos(n)*i+this.surge.z*r}step(e,n){if(this.ending!=="playing")return;if(this.time+=e,this.tide-=e,this.safe=Math.max(0,this.safe-e),this.act>=this.tuning.surgeFrom){const r=this.surge.step(e,this.tuning.surgeEvery);r!=="none"&&this.tell(r==="warn"?"surgeWarn":"surge")}this.drift(this.time),this.swim(e,n),n.flash&&this.flash(),n.plant&&this.plant(),this.reach(e),this.flock.step(e,this.time,{x:this.x,z:this.z,speed:this.speed,calling:this.calling},this.eels.map(r=>({x:r.x,z:r.z,fearsome:r.out&&r.state!=="flee"})),this.current,this.lanterns.all,(r,s)=>this.entered(r,s));for(const r of this.eels)this.hunt(r,e);this.jellies(e);const i=Math.min(2,Math.floor(this.flock.penned/en));i>this.act&&this.enterAct(i),this.flock.loose<=2&&this.flock.shoals*fu<or&&(this.flock.arrive(this.x,this.z),this.tell("shoal")),this.chainLeft-=e,this.chainLeft<=0&&(this.chain=0),this.progress=Math.max(this.progress,this.flock.penned/_s),this.tide<25&&!this.warned&&(this.warned=!0,this.tell("tideLow")),this.tide>32&&(this.warned=!1),this.full===mt.length?this.finish("won"):this.health<=0?this.finish("eel"):this.flock.living<_s?this.finish("few"):this.tide<=0&&this.finish("tide")}swim(e,n){const i=Math.hypot(n.x,n.z);this.calling=n.call&&!this.winded&&this.breath>0&&this.kicking<=0,this.calling?(this.breath=Math.max(0,this.breath-X3*e),this.breath<=0&&(this.winded=!0,this.tell("winded"))):(this.breath=Math.min(1,this.breath+Y3*e),this.breath>.3&&(this.winded=!1));const r=this.lamp;if(this.lamp=Math.min(1,this.lamp+e/8),r<1&&this.lamp>=1&&this.tell("ready"),n.kick&&this.kicking<=0)if(this.breath>=iv){this.breath-=iv,this.kicking=W3;const a=i>.2?Math.atan2(n.x,n.z):this.heading;this.vx=Math.sin(a)*Zd,this.vz=Math.cos(a)*Zd,this.safe=Math.max(this.safe,.4),this.tell("kick"),this.bloom.shove(this.x,this.z,$3,13)>0&&this.tell("shove")}else this.tell("winded");if(this.kicking>0)this.kicking-=e,this.bloom.shove(this.x,this.z,2.8,11);else{const a=Nc*(this.calling?.56:1)*(1-Wu(this.x,this.z)*.25),o=Math.min(1,e*(i>.05?7:4));this.vx+=(n.x*a-this.vx)*o,this.vz+=(n.z*a-this.vz)*o}this.x+=(this.vx+this.current.x*.35)*e,this.z+=(this.vz+this.current.z*.35)*e,Ma(this,.8);const s=this.speed>.6?Math.atan2(this.vx,this.vz):n.aim;this.heading+=Br(this.heading,s)*Math.min(1,e*(this.speed>.6?9:4))}flash(){if(this.lamp<1){this.tell("dim");return}this.lamp=0,this.tell("flash"),this.flock.scatter(this.x,this.z,6),this.bloom.lure(this.x,this.z);for(const e of this.eels)e.out&&e.state!=="flee"&&Math.hypot(e.x-this.x,e.z-this.z)<=Uc&&this.driveOff(e)}driveOff(e){const n=e.scare();this.repelled+=1,this.score+=60,this.tell("repel",e.x,e.z);const i=this.flock.horses[n];i&&(i.state="free",i.panic=.8,this.rescued+=1,this.score+=150,this.tell("rescue",i.x,i.z))}plant(){if(this.pearls<=0){this.tell("noLantern");return}this.pearls-=1,this.planted+=1,this.lanterns.plant(this.x,this.z),this.tell("lantern")}reach(e){const n=this.clams.step(e,this.x,this.z),{x:i,z:r}=this.clams.at;n==="open"&&Math.hypot(i-this.x,r-this.z)<16?this.tell("clam",i,r):n==="pearl"?(this.pearls=Math.min(Rb,this.pearls+1),this.breath=1,this.winded=!1,this.score+=75,this.tell("pearl",i,r)):n==="pinch"&&this.safe<=0&&(this.hurt(q3,.25,i,r),this.tell("pinch",i,r))}hurt(e,n,i,r){this.health=Math.max(0,this.health-e),this.breath=Math.max(0,this.breath-n),this.safe=1.2;const s=Math.hypot(this.x-i,this.z-r)||1;this.vx=(this.x-i)/s*7,this.vz=(this.z-r)/s*7}jellies(e){const n=this.lanterns.step(e,this.bloom.jellies);n&&this.tell("lanternOut",n.x,n.z),this.bloom.step(e,this.time,this,this.current,this.lanterns.all),this.startled-=e;for(const i of this.bloom.jellies)if(!(!i.here||i.shown<.5)){for(const r of this.eels)r.state!=="strike"&&r.state!=="carry"||Math.hypot(r.x-i.x,r.z-i.z)>1.8||(this.bloom.burst(i),this.score+=100,this.tell("eelStung",i.x,i.z),this.driveOff(r));if(i.here){if(this.safe<=0&&Math.hypot(i.x-this.x,i.z-this.z)<Jb){this.hurt(this.tuning.sting,.3,i.x,i.z),i.stir=1,this.flock.scatter(this.x,this.z,5),this.tell("sting",i.x,i.z);continue}if(!(i.stir>.3))for(const r of this.flock.horses){if(r.state!=="free"||r.panic>.4||Math.hypot(r.x-i.x,r.z-i.z)>jb)continue;const s=Math.hypot(r.x-i.x,r.z-i.z)||1;r.panic=1.1,r.calm=0,r.vx=(r.x-i.x)/s*5,r.vz=(r.z-i.z)/s*5,i.stir=1,this.startled<=0&&(this.startled=.5,this.tell("startle",r.x,r.z))}}}}entered(e,n){const i=this.flock.horses[e];this.chain+=1,this.chainLeft=5,this.score+=100+(this.chain-1)*25;const r=this.tuning.perHorse[this.act];this.tide=Math.min(this.tideFull,this.tide+r),this.tell("pen",i.x,i.z,this.chain,r),!(this.flock.inPen[n]<en)&&(this.score+=400,this.tide=Math.min(this.tideFull,this.tide+this.tuning.perPen),this.health=Math.min(1,this.health+rv),this.tell("full",mt[n].x,mt[n].z,n,this.tuning.perPen))}hunt(e,n){const i=e.held;e.state==="rest"&&this.calling&&(e.timer-=n*.6);const r=e.step(n,this.flock.horses,{diverX:this.x,diverZ:this.z,diverSafe:this.safe>0},this.lanterns.all),s=this.flock.horses[e.held];if(s&&(s.state="held",s.x=e.x+Math.sin(e.heading)*.9,s.z=e.z+Math.cos(e.heading)*.9,s.glow=.7),r==="out")this.tell("eelOut",e.x,e.z);else if(r==="rear")this.tell("rear",e.x,e.z);else if(r==="strike")this.tell("strike",e.x,e.z);else if(r==="caught")this.tell("caught",e.x,e.z);else if(r==="swallowed"){const a=this.flock.horses[i];a&&(a.state="gone"),this.lost+=1,this.tell("swallowed",e.x,e.z,or-this.lost-_s)}else r==="bit"&&(this.health=Math.max(0,this.health-rv),this.safe=1.6,this.vx+=Math.sin(e.heading)*9,this.vz+=Math.cos(e.heading)*9,this.tell("bite"))}finish(e){this.ending=e,this.calling=!1,e==="won"&&(this.progress=1,this.score+=Math.round(this.tide*6+this.health*200+(this.flock.living-_s)*60)),this.score=Math.round(this.score*(e==="won"?this.tuning.worth:1)),this.tell(e==="won"?"won":"lost")}}const sv=[16758344,16744351,5827784,16769658,9417983];function Z3(){const t=[ve(0,-.5,.2),ve(0,-.66,.26),ve(0,-.76,.12),ve(0,-.68,-.06),ve(0,-.42,-.1),ve(0,-.1,0),ve(0,.22,.08),ve(0,.52,-.02),ve(0,.76,-.04),ve(0,.9,.12),ve(0,.88,.26)],e=[Qe(jt(t,[.02,.05,.075,.1,.15,.25,.27,.17,.13,.17,.08],10,40),16777215,.75),Qe(jt([ve(0,.88,.2),ve(0,.83,.42),ve(0,.8,.6)],[.09,.055,.07],7,7),16774365,1),...[-.5,0,.5].map(i=>Qe(jt([ve(0,.98,.04),ve(Math.sin(i)*.12,1.14,0),ve(Math.sin(i)*.2,1.24,-.05)],[.05,.035,.012],5,5),16774365,1.1)),...[.55,.32,.08,-.18,-.42].map((i,r)=>Qe(new Zo(.05,.17,5).rotateX(-Math.PI/2).translate(0,i,-.17-Math.sin((r+1)*.8)*.06),16774365,.9))],n=new ci(.27,10,-.2,Math.PI+.4);n.scale(1,.8,1),n.rotateY(-Math.PI/2),n.rotateX(-.9),n.translate(0,.16,-.18),e.push(Qe(n,15268863,1.2));for(const i of[-1,1]){const r=new ci(.12,8);r.rotateY(i*1.1),r.translate(i*.16,.72,.02),e.push(Qe(r,15268863,1.2)),e.push(Qe(new pn(.04,8,6).translate(i*.13,.94,.18),657938,0))}return cn(e)}function Q3(t,e){const n=MM(t,5,6,221),i=Dt(new Et({map:n.map,bumpMap:n.bump,bumpScale:1.4,color:9079434,vertexColors:!0,roughness:.38,metalness:.05,side:Wt}),{caustic:.2,glow:4.2,swims:"seahorse"}),r=new pr(Z3(),i,or);r.castShadow=!0,r.frustumCulled=!1,e.add(r);const s=Ha(t),a=new pr(new ci(1,24).rotateX(-Math.PI/2),new kn({map:s,transparent:!0,opacity:.62,blending:Cn,depthWrite:!1}),or);a.frustumCulled=!1,e.add(a);const o=new Float32Array(or*3),c=new Float32Array(or*3),l=new Tt,h=new Ut(o,3),p=new Ut(c,3);l.setAttribute("position",h),l.setAttribute("color",p);const m=new hm(l,new Zx({map:s,size:6.4,vertexColors:!0,transparent:!0,opacity:.62,blending:Cn,depthWrite:!1,depthTest:!1}));m.frustumCulled=!1,m.renderOrder=4,e.add(m);const f=Array.from({length:or},(E,w)=>new Ue(sv[w%sv.length])),u=new ft,x=new Kn,v=new Zn(0,0,0,"YXZ"),d=ve(0,0,0),g=ve(1,1,1),M=new Ue,y=(E,w,_)=>ln(E.x,E.z)+1.7+Math.sin(_*1.5+w*1.9)*.22;return{heightOf:y,colorOf:E=>f[E],update(E,w,_,S){_.forEach((C,b)=>{var X;const P=C.state!=="gone"&&C.state!=="away",D=C.state==="held"?(((X=S.find(U=>U.held===b))==null?void 0:X.y)??1.5)+.1:y(C,b,w),k=Math.hypot(C.vx,C.vz);d.set(C.x,D,C.z);const I=C.panic>0||C.state==="held"?Math.sin(w*26+b)*.2:0;x.setFromEuler(v.set(.38+Math.min(.85,k*.2)+Math.sin(w*2.1+b)*.06,C.heading,I+Math.sin(w*1.7+b*2)*.08)),g.setScalar(P?1.5:0),r.setMatrixAt(b,u.compose(d,x,g));const F=C.glow*(.88+Math.sin(w*3+b*1.3)*.12);r.setColorAt(b,M.copy(f[b]).multiplyScalar(.7+F*.75)),d.y=ln(C.x,C.z)+.22,x.identity(),g.setScalar(P?2.8+F*1.5:0),a.setMatrixAt(b,u.compose(d,x,g)),a.setColorAt(b,M.copy(f[b]).multiplyScalar((.28+F*.45)*(C.state==="penned"?.35:1))),o[b*3]=C.x,o[b*3+1]=P?D+.2:-50,o[b*3+2]=C.z,M.copy(f[b]).multiplyScalar(P?.13+F*.12+Wu(C.x,C.z)*.45:0),C.state==="penned"&&M.multiplyScalar(.5),c[b*3]=M.r,c[b*3+1]=M.g,c[b*3+2]=M.b}),r.instanceMatrix.needsUpdate=!0,a.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),a.instanceColor&&(a.instanceColor.needsUpdate=!0),h.needsUpdate=!0,p.needsUpdate=!0}}}const vu=1.25;function av(t){const i=[],r=[],s=[];for(let c=0;c<=10;c+=1){const l=c/10;for(let h=0;h<=40;h+=1){const p=(h/40-.5)*2*vu,m=Math.cos(p/vu*Math.PI*5),f=l*1.7*(.82+.18*Math.cos(p*1.1))*(1+m*.07*l),u=Math.sin(Math.PI*Math.min(1,l*.86))*.62*Math.cos(p*.82)+m*.08*l;i.push(Math.sin(p)*f,u*t,Math.cos(p)*f),r.push(h/40*2,l*2)}}const a=41;for(let c=0;c<10;c+=1)for(let l=0;l<40;l+=1){const h=c*a+l;t>0?s.push(h,h+a,h+1,h+1,h+a,h+a+1):s.push(h,h+1,h+a,h+1,h+a+1,h+a)}const o=new Tt;return o.setAttribute("position",new it(i,3)),o.setAttribute("uv",new it(r,2)),o.setIndex(s),o.computeVertexNormals(),Qe(o,16777215)}function J3(){const t=[];for(let e=0;e<=30;e+=1){const n=(e/30-.5)*2*vu*.94,i=Math.cos(n/vu*Math.PI*5),r=1.42*(.82+.18*Math.cos(n*1.1))*(1+i*.08);t.push(ve(Math.sin(n)*r,.02+i*.1,Math.cos(n)*r))}return Qe(jt(t,[.08,.16,.18,.16,.08],7,90),16777215,.8)}function j3(t,e,n){const i=ol(t),r=Dt(new Et({map:i.map,bumpMap:i.bump,bumpScale:1.6,color:14916230,vertexColors:!0,roughness:.55,side:Wt}),{caustic:.8}),s=Dt(new Et({map:i.map,bumpMap:i.bump,bumpScale:1,color:3126985,vertexColors:!0,roughness:.35}),{caustic:.4,glow:.7}),a=Dt(new Et({map:i.map,bumpMap:i.bump,bumpScale:1.2,color:6958947,vertexColors:!0,roughness:.4}),{caustic:.3,glow:.5}),o=Dt(new Et({map:i.map,color:16777215,emissive:16773852,emissiveIntensity:1.5,roughness:.18,metalness:.1}),{caustic:.2}),c=Ha(t),l=av(1),h=av(-1),p=J3(),m=new pn(.3,20,14),f=Qe(new pn(1,24,12).scale(1.02,.34,.68),16777215,.12),u=new ci(4.6,32).rotateX(-Math.PI/2),x=(d,g,M)=>{const y=new dt(d,g);return y.castShadow=!0,y.receiveShadow=!0,M.add(y),y},v=n.map((d,g)=>{const M=new Jt;M.position.set(d.x,ln(d.x,d.z)+.42,d.z),M.rotation.set(0,Math.atan2(-d.x,-d.z)+(g%2?.5:-.4),0);const y=new Jt;y.position.z=-.8,y.rotation.x=.12,y.scale.setScalar(1.55),M.add(y),x(h,r,y),x(p,s,y),x(f,a,y).position.set(0,-.14,.72);const E=new Jt;x(l,r,E),y.add(E);const w=x(m,o,y);w.position.set(0,.32,.85);const _=new kn({map:c,color:16773330,transparent:!0,opacity:0,blending:Cn,depthWrite:!1}),S=new dt(u,_);return S.position.y=.16,M.add(S),e.add(M),{hinge:E,gem:w,lightMaterial:_,open:0}});return{update(d,g,M){v.forEach((y,E)=>{const w=M[E];y.open+=(w.open-y.open)*Math.min(1,d*(w.open>y.open?6:22));const _=w.shudder?Math.sin(g*38)*.05:0;y.hinge.rotation.x=-(.06+y.open*1.15+_),y.gem.visible=w.pearl;const S=w.prise*w.prise;y.gem.position.y=.32+S*.55+(w.prise>0?Math.sin(g*30)*.03:0),y.lightMaterial.opacity=w.pearl?.1+y.open*.22+S*.25:0})}}}const Zs=46,ov=17;function eR(t,e){const n=t.quality==="low"?260:620,i=ns(77),r=new Float32Array(n*3),s=new Float32Array(n*2);for(let h=0;h<n;h+=1)r[h*3]=i()*Zs,r[h*3+1]=i()*ov,r[h*3+2]=i()*Zs,s[h*2]=.05+Math.pow(i(),3)*.14,s[h*2+1]=i()*6.28;const a=new Tt;a.setAttribute("position",new Ut(r,3)),a.setAttribute("aLook",new Ut(s,2));const o={uTime:{value:0},uScale:{value:600},uFocus:{value:new G},uDrift:{value:new Ce}},c=new gn({uniforms:o,vertexShader:`
attribute vec2 aLook;
uniform float uTime;
uniform float uScale;
uniform vec3 uFocus;
uniform vec2 uDrift;
varying float vShine;
void main() {
  vec3 box = vec3(${Zs.toFixed(1)}, ${ov.toFixed(1)}, ${Zs.toFixed(1)});
  vec3 p = position + vec3(uDrift.x, -uTime * 0.12, uDrift.y) + vec3(sin(uTime * 0.4 + aLook.y), sin(uTime * 0.3 + aLook.y * 2.0), cos(uTime * 0.35 + aLook.y)) * 0.4;
  vec3 low = vec3(uFocus.x - box.x * 0.5, 0.0, uFocus.z - box.z * 0.5);
  p = low + mod(p - low, box);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  float d = -mv.z;
  // Specks close to the eye go wide and faint, as out of focus ones do.
  float blur = smoothstep(16.0, 5.0, d);
  gl_PointSize = min(uScale * 0.05, (aLook.x + blur * 0.2) * uScale / max(0.5, d));
  vShine = (0.5 + 0.5 * sin(uTime * 0.9 + aLook.y * 3.0)) * mix(0.34, 0.06, blur) * smoothstep(1.5, 4.0, d) * exp(-0.0005 * d * d);
  gl_Position = projectionMatrix * mv;
}`,fragmentShader:`
varying float vShine;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  gl_FragColor = vec4(vec3(0.55, 0.95, 1.0) * vShine * smoothstep(1.0, 0.2, d), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,blending:Cn,transparent:!0,depthWrite:!1}),l=new hm(a,c);return l.frustumCulled=!1,l.renderOrder=6,e.add(l),{update(h,p,m,f,u,x){o.uTime.value=p,o.uFocus.value.copy(m),o.uDrift.value.x=(o.uDrift.value.x+f.x*h*1.5)%Zs,o.uDrift.value.y=(o.uDrift.value.y+f.z*h*1.5)%Zs,o.uScale.value=u/(2*Math.tan(x*Math.PI/360))}}}const tf=t=>`${Math.floor(Math.max(0,t)/60)}:${String(Math.floor(Math.max(0,t)%60)).padStart(2,"0")}`,lv=1;function tR(t){const e=new cm,n=new ri(50,16/9,.5,220);t.renderer.toneMappingExposure=1.12,e.environment=R3(t),e.environmentIntensity=.34;const i=F3(t,e),r=g3(t,e,i),s=Q3(t,e),a=r3(t,e),o=Qb(t,e,vM),c=Kb(t);e.add(c.group);const l=new Kd(t.quality==="low"?700:1600);e.add(l.points);const h=eR(t,e),p=Gb(t,e,80),m=A3(t,e,n),f=Ab(t),u=new K3;u.start("");const x=u.eels.map(H=>{const R=a3(t,e);return R.reset(H),R}),v=j3(t,e,u.clams.all),d=new Ub(t);let g=[];const M=Zb(e);let y=0,E=0;const w=new G,_=new G,S=new G,C=new Ce;let b=Math.PI,P=lv,D=25,k=0,I=0,F=0,X=0,U=0,z=0,N=!1,W=0,Q=0,pe=0,Be=0;const J=(H,R)=>{if(_.set(u.x+u.vx*.35,1.5,u.z+u.vz*.35),!N){const de=n.aspect<.8?15:0,ae=n.aspect<.8?0:3.6;_.x+=-Math.sin(b)*de+Math.cos(b)*ae,_.z+=-Math.cos(b)*de-Math.sin(b)*ae}R?w.copy(_):w.lerp(_,1-Math.exp(-H*5));const me=((Q>0?u.ending==="won"?34:17:N?24:19)+pe*2.4)*Math.max(1,Math.min(1.45,.8/n.aspect));D+=(me-D)*(R?1:1-Math.exp(-H*(pe>0?6:Q>0?1.1:2)));const ue=Math.cos(P)*D;n.position.set(w.x-Math.sin(b)*ue,w.y+Math.sin(P)*D,w.z-Math.cos(b)*ue),k>.001&&(n.position.x+=(Math.random()-.5)*k,n.position.z+=(Math.random()-.5)*k,k*=Math.max(0,1-H*7)),n.lookAt(w.x,w.y,w.z),n.updateMatrixWorld()},_e=()=>Math.max(1.5,ln(u.x,u.z)+2.3),Te=H=>{I+=H,F=Math.max(0,F-H*1.8),E=Math.max(0,E-H*2.6),pe=Math.max(0,pe-H*2.4);for(const te of g)te.age+=H;g=g.filter(te=>te.age<wM);const R=N?Math.min(1,Math.max(0,1-u.tide/25)):u.ending==="tide"&&Q>0?1:0;X+=(R-X)*Math.min(1,H*1.5);const me=Math.atan2(Math.sin(u.heading-U),Math.cos(u.heading-U))/Math.max(H,.001);U=u.heading,z+=(me-z)*Math.min(1,H*8);const ue=_e();c.group.position.set(u.x,ue,u.z),c.group.rotation.y=u.heading,c.group.visible=!(u.safe>.45&&!t.reducedMotion&&Math.floor(I*12)%2===0),c.update(H,{clock:I,speed:Math.min(1,u.speed/Nc),kicking:u.kicking>0,calling:u.calling,hurt:F,lamp:u.lamp,flash:t.reducedMotion?E*.3:E,turning:z}),c.lampAt.getWorldPosition(S),ii.uDiver.value.set(u.x,ue,u.z),ii.uEye.value.copy(n.position);const de=Math.hypot(u.current.x,u.current.z),ae=de>1.5?1.5/de:1;if(ii.uCurrent.value.set(u.current.x*ae,u.current.z*ae),i.update(H,I,w,X,u.act),r.update(H,I,u.flock.inPen,w),s.update(H,I,u.flock.horses,u.eels),u.eels.forEach((te,ze)=>x[ze].update(H,I,te)),a.update(I,u.bloom.jellies),v.update(H,I,u.clams.all),o.update(H,I,u.lanterns.all),y+=((u.calling?1:0)-y)*Math.min(1,H*8),M.call(u.x,u.z,I,y,hu),M.update(H),Be-=H,Be<=0&&(Be=u.calling?.07:u.speed>4?.22:.4,l.emit({x:u.x+(Math.random()-.5)*.4,y:ue+.6,z:u.z+(Math.random()-.5)*.4,vx:(Math.random()-.5)*.4,vy:1.4+Math.random(),vz:(Math.random()-.5)*.4,life:1.8+Math.random(),size:.16+Math.random()*.14,r:.3,g:.55,b:.6,lift:.8,drag:.4})),Math.random()<H*26){const te=Math.random()*Math.PI*2,ze=Math.sqrt(Math.random())*20;l.emit({x:w.x+Math.cos(te)*ze,y:.6+Math.random()*6,z:w.z+Math.sin(te)*ze,vx:u.current.x*1.6,vy:.05,vz:u.current.z*1.6,life:5,size:.12,r:.2,g:.42,b:.4})}const qe=u.surge.power*170*H*(t.quality==="low"?.4:1);for(let te=Math.floor(qe+Math.random());te>0;te-=1){const ze=(Math.random()-.5)*44,L=-6-Math.random()*18,T=13+Math.random()*7,{x:Y,z:ce}=u.surge;l.emit({x:w.x+Y*L+ce*ze,y:.5+Math.random()*4.5,z:w.z+ce*L-Y*ze,vx:Y*T,vy:.1,vz:ce*T,life:1.5,size:.24,r:.24,g:.5,b:.5})}for(const te of u.eels)te.out&&Math.random()<H*Math.abs(te.speed)*1.6&&ke(te.x-Math.sin(te.heading)*3*Math.random(),te.z-Math.cos(te.heading)*3*Math.random(),1,.8);for(const te of u.eels)te.state==="carry"&&Math.random()<H*24&&l.emit({x:te.x,y:te.y,z:te.z,vx:(Math.random()-.5)*.6,vy:.6,vz:(Math.random()-.5)*.6,life:1.6,size:.3,r:1.2,g:.35,b:.25,drag:1});for(const te of u.lanterns.all)te.left>0&&Math.random()<H*7&&l.emit({x:te.x+.6,y:ln(te.x,te.z)+2.3,z:te.z,vx:(Math.random()-.5)*.7,vy:.9,vz:(Math.random()-.5)*.7,life:1.5,size:.2,r:1,g:.75,b:.4,lift:.4});u.flock.horses.forEach((te,ze)=>{if(te.state!=="free"||te.herded<=0||Math.random()>H*9)return;const L=s.colorOf(ze);l.emit({x:te.x,y:s.heightOf(te,ze,I)-.4,z:te.z,vx:(Math.random()-.5)*.5,vy:.2,vz:(Math.random()-.5)*.5,life:.9,size:.28,r:L.r,g:L.g,b:L.b,drag:1})}),t.renderer.getDrawingBufferSize(C),l.update(H,C.y,n.fov),h.update(H,I,w,u.current,C.y,n.fov),p.begin(),p.add(u.x,u.z,1.5);for(const te of u.flock.horses)(te.state==="free"||te.state==="penned")&&p.add(te.x,te.z,.8);for(const te of u.bloom.jellies)te.here&&p.add(te.x,te.z,1.7*te.shown);for(const te of u.eels)if(te.out)for(let ze=0;ze<5;ze+=1)p.add(te.x-Math.sin(te.heading)*ze*1.3,te.z-Math.cos(te.heading)*ze*1.3,1.3-ze*.12);p.end(),m.set(I,t.reducedMotion?0:1+u.surge.power*2.6+F*2,X)},fe=(H,R,me,ue,de)=>l.burst(H.x,1.8,H.z,R,me,.9,.4,ue.r*de,ue.g*de,ue.b*de,.6),ie=new Ue(15400950),j=new Ue(16730682),ge=new Ue(16763256),Me=new Ue(12160255),Pe=(H,R,me="good")=>{const ue=g.filter(de=>de.age<.5&&Math.hypot(de.x-H.x,de.z-H.z)<3).length;g.length<12&&g.push({x:H.x,y:3.2+ue*1.1,z:H.z,text:R,tone:me,age:0})},He=(H,R)=>{F=Math.max(F,H),!t.reducedMotion&&(k=Math.max(k,H*1.1),W=R)},ke=(H,R,me,ue)=>{for(let de=0;de<me;de+=1){const ae=Math.random()*Math.PI*2,qe=Math.random()*ue;l.emit({x:H+Math.cos(ae)*.6,y:ln(H,R)+.3,z:R+Math.sin(ae)*.6,vx:Math.cos(ae)*qe,vy:.5+Math.random()*1.2,vz:Math.sin(ae)*qe,life:1.6+Math.random(),size:.7+Math.random()*.6,r:.1,g:.15,b:.16,drag:1.4})}},at=(H,R)=>{const me=H-u.x,ue=R-u.z;f.place((-me*Math.cos(b)+ue*Math.sin(b))/18,1/(1+Math.max(0,Math.hypot(me,ue)-7)/13))},Ke=(H,R)=>{var me,ue;switch(d.hear(H,u,R),at(H.x,H.z),H.kind){case"kick":f.play("kick"),t.reducedMotion||(pe=1),l.burst(H.x,_e(),H.z,16,3,.8,.22,.4,.7,.75,1.5);break;case"flash":f.play("flash"),E=1,M.send(H.x,H.z,16056304,Uc,.55,1.1),M.send(H.x,H.z,16766346,Uc*.7,.8,.7),fe(H,34,12,ie,1.4);break;case"dim":f.play("dim"),Pe(H,"Lamp recharging","bad");break;case"winded":f.play("winded"),l.burst(H.x,_e()+.4,H.z,18,1.4,1.6,.26,.3,.5,.55,1.6),Pe(H,"Out of breath","bad");break;case"ready":f.play("ready"),l.burst(S.x,S.y,S.z,10,2.4,.7,.2,1.3,1,.55,.4),M.send(S.x,S.z,16766346,2.2,.6,.5);break;case"pen":f.chime(H.n);{const de=mt.reduce((qe,te)=>Math.hypot(te.x-H.x,te.z-H.z)<Math.hypot(qe.x-H.x,qe.z-H.z)?te:qe),ae=new Ue(de.color);fe(H,22,4.5,ae,1.5),M.send(H.x,H.z,de.color,3.4,.7,.8)}Pe(H,H.n>1?`+${Math.round(H.gain)} s, ${H.n} in a row`:`+${Math.round(H.gain)} s`);break;case"full":{f.play("full");const de=new Ue(((me=mt[H.n])==null?void 0:me.color)??16777215);l.burst(H.x,1.5,H.z,90,9,1.8,.5,de.r*1.8,de.g*1.8,de.b*1.8,1.4),M.send(H.x,H.z,((ue=mt[H.n])==null?void 0:ue.color)??16777215,14,1.4,.6),M.send(H.x,H.z,16774364,9,1,.4),Pe(H,`Pen full, +${Math.round(H.gain)} s`),t.reducedMotion||(k=.35);break}case"shoal":f.play("shoal"),u.flock.horses.forEach((de,ae)=>{if(de.state==="free"&&ae>=(u.flock.shoals-1)*fu){const qe=s.colorOf(ae);l.burst(de.x,3,de.z,9,2.4,1.5,.34,qe.r,qe.g,qe.b,1.2)}}),d.once("shoal","Another shoal has come into the kelp. Your chart shows where.",5);break;case"eelOut":f.play("growl"),ke(Math.sin(Math.atan2(H.x,H.z))*43,Math.cos(Math.atan2(H.x,H.z))*43,26,4);break;case"rear":f.play("growl"),M.send(H.x,H.z,16730682,3.4,.6,.9);break;case"strike":f.play("strike"),ke(H.x,H.z,14,3.5);break;case"caught":f.play("caught"),fe(H,22,5,j,1.3),M.send(H.x,H.z,16730682,4.5,.6);break;case"swallowed":{f.play("swallowed"),ke(H.x,H.z,20,3),fe(H,20,3,j,.9);break}case"rescue":f.play("rescue"),fe(H,30,6,ie,1.3),M.send(H.x,H.z,15400950,5,.8),Pe(H,"Saved, +150");break;case"repel":f.play("repel"),fe(H,24,8,ie,1.1),Pe(H,"Driven off, +60"),t.reducedMotion||(W=.1);break;case"bite":f.play("bite"),He(1,.16),fe(H,26,6,j,1.4);break;case"sting":f.play("sting"),He(.6,.1),fe(H,34,7,Me,1.6),M.send(H.x,H.z,12160255,5,.6,.9),Pe(H,"Stung","bad");break;case"startle":f.play("startle"),fe(H,8,3.5,Me,1.1);break;case"shove":f.play("shove"),fe(H,20,7,Me,.9);break;case"eelStung":f.play("sting"),f.play("repel"),fe(H,60,9,Me,1.8),M.send(H.x,H.z,12160255,7,.8,1),Pe(H,"Stung it, +100"),t.reducedMotion||(W=.12);break;case"clam":f.play("clam"),l.burst(H.x,1.6,H.z,12,1.6,1.4,.18,.4,.7,.75,2);break;case"pearl":f.play("pearl"),fe(H,36,6,ge,1.5),M.send(H.x,H.z,16770749,5,.9),Pe(H,"Pearl, breath full");break;case"pinch":f.play("pinch"),He(.6,.1),fe(H,16,5,j,1.1);break;case"lantern":f.play("lantern"),fe(H,44,8,ge,1.5),M.send(H.x,H.z,16763256,mr,.9,1),t.reducedMotion||(k=.25);break;case"noLantern":f.play("dim"),Pe(H,"No pearl","bad");break;case"lanternOut":f.play("lanternOut"),fe(H,16,3,ge,.7);break;case"surgeWarn":f.play("surgeWarn");for(let de=0;de<8;de+=1)ke(w.x+(Math.random()-.5)*26,w.z+(Math.random()-.5)*18,3,1.5);break;case"surge":f.play("surge"),t.reducedMotion||(k=.45);break;case"act":f.play("act"),M.send(H.x,H.z,H.n>1?8363519:12160255,38,2.6,.7);break;case"mate":f.play("mate");break;case"tideLow":f.play("tide"),M.send(H.x,H.z,16744384,30,2.2,.6);break;case"won":f.play("win");for(const de of mt){M.send(de.x,de.z,de.color,24,2.4,.45);const ae=new Ue(de.color);l.burst(de.x,2,de.z,70,9,2.4,.5,ae.r*1.8,ae.g*1.8,ae.b*1.8,2)}M.send(H.x,H.z,16773328,16,1.8,.4);break;case"lost":f.play("lose");break}f.place(0,1)};let Oe="";const Ze=()=>{const H=t.hud,R=u.flock.penned,ue=u.eels.some(de=>de.state==="carry")?"Flash the moray before it gets home":u.flock.following>0?"Lead them through a pen gate":`Fill the three pens: ${u.full} of ${mt.length}`;ue!==Oe&&(Oe=ue,H.objective(ue)),H.meter("health","Health",u.health),H.meter("breath","Breath",u.breath),H.meter("lamp","Lamp",u.lamp),H.counter("tide","Tide turns",tf(Math.ceil(u.tide))),H.counter("penned","Penned",`${R} / ${_s}`),H.counter("pearls","Lanterns",String(u.pearls)),H.counter("score","Score",String(u.score)),f3(H.canvas,H.layout(),{popups:g,camera:n,yaw:b,run:u,diverY:_e(),hurt:F,turn:X,reducedMotion:t.reducedMotion,time:I})},Je=H=>{const R=u.lost===1?"one seahorse":`${u.lost} seahorses`,ue=new Map([["won",{title:"Home before the tide",reason:u.lost===0?"Three full pens, and not one seahorse lost.":`Three full pens with ${tf(u.tide)} of slack water left. You lost ${R}.`}],["tide",{title:"The tide turned",reason:`The current swept the basin with ${u.flock.penned} of ${_s} seahorses penned.`}],["eel",{title:"The reef had you",reason:"Too many bites and stings. Flash the moray when it rears, and kick jellies aside."}],["few",{title:"Too few left",reason:`The moray took ${R}, and what is left cannot fill three pens.`}]]).get(H);t.end({won:H==="won",title:ue==null?void 0:ue.title,reason:ue==null?void 0:ue.reason,results:[{label:"Time",value:tf(u.time)},{label:"Penned",value:`${u.flock.penned}/${_s}`},{label:"Pens filled",value:`${u.full}/${mt.length}`},{label:"Lost to the morays",value:String(u.lost)},{label:"Pulled from their jaws",value:String(u.rescued)},{label:"Lanterns planted",value:String(u.planted)}]})},gt=H=>{Q-=H,u.calling=!1,u.ending==="tide"?(u.surge.power=Math.min(1,u.surge.power+H*1.4),u.x+=u.current.x*H*.9,u.z+=u.current.z*H*.9,Ma(u,.8)):u.ending==="eel"&&(u.lamp=Math.max(0,u.lamp-H*.7)),u.vx*=Math.max(0,1-H*3),u.vz*=Math.max(0,1-H*3),u.drift(I),u.bloom.step(H,I,u,u.current,u.lanterns.all),u.flock.step(H,I,{x:u.x,z:u.z,speed:0,calling:!1},[],u.current,u.lanterns.all,()=>{}),J(H,!1),Te(H),f.update(H,{warmth:u.progress,speed:0,calling:!1,danger:0,turn:u.ending==="tide"?1:0,act:0,surge:u.surge.power,prise:0,followers:0,jelly:0}),Ze(),Q<=0&&(N=!1,Je(u.ending))},Ht={scene:e,camera:n,render:H=>{m.render(H)},resize(){N||J(0,!0)},start(H){u.start(H.water??""),N=!0,g=[],Oe="",W=0,pe=0,Q=0,M.clear(),d.start(),b=Math.PI,P=lv,k=0,F=0,E=0,X=0,y=0,U=u.heading,l.clear(),u.eels.forEach((R,me)=>x[me].reset(R)),J(0,!0)},update(H,R){if(u.ending!=="playing"){Q>0&&gt(H);return}b-=R.look.x,P=Math.max(.72,Math.min(1.38,P-R.look.y));const me=Math.sin(b),ue=Math.cos(b);W=Math.max(0,W-H),u.step(W>0?H*.25:H,{x:me*R.move.y-ue*R.move.x,z:ue*R.move.y+me*R.move.x,aim:b,call:R.held("primary"),kick:R.pressed("dash"),flash:R.pressed("secondary"),plant:R.pressed("use")});for(const te of u.events)Ke(te,R);u.events.length=0,d.step(H,u,R),J(H,!1),Te(H);const de=Math.max(...u.eels.map(te=>te.out&&te.state!=="flee"?1-Math.hypot(te.x-u.x,te.z-u.z)/24:0),0),ae=Math.max(0,...u.bloom.jellies.map(te=>te.here?1-Math.hypot(te.x-u.x,te.z-u.z)/9:0)),qe=Math.max(...u.clams.all.map(te=>te.prise));f.update(H,{warmth:u.progress,speed:Math.min(1,u.speed/Nc),calling:u.calling,danger:de,turn:X,act:u.act,surge:u.surge.power,prise:qe,followers:u.flock.following,jelly:ae}),Ze(),u.ending!=="playing"&&(Q=2.4,t.hud.say(u.ending==="won"?"All three pens are full. They are safe.":u.ending==="tide"?"The tide has turned.":u.ending==="eel"?"Your lamp goes dark.":"Too few are left to fill the pens.",3))},idle(H){N=!1,b+=H*.06,P+=(.74-P)*Math.min(1,H),u.vx=0,u.vz=0,u.calling=!1,u.kicking=0,u.safe=0,u.surge.power=Math.max(0,u.surge.power-H),u.drift(I),u.bloom.step(H,I,u,u.current,u.lanterns.all),u.flock.step(H,I,{x:u.x,z:u.z,speed:0,calling:u.time===0},[],u.current,u.lanterns.all,()=>{}),J(H,!1),Te(H),f.update(H,{warmth:u.progress,speed:0,calling:!1,danger:0,turn:0,act:0,surge:0,prise:0,followers:0,jelly:0}),c3(t.hud.canvas)},snapshot(){return{score:Math.max(0,Math.floor(u.score)),progress:u.progress,health:u.health,stats:{swimSpeed:Nc,kickSpeed:Zd,callRange:hu,callHolds:ya,flashRange:Uc,bitesToFall:4,penSize:en,lanternGuard:mr,lanternLife:_m,lanterns:u.pearls,act:u.act+1,jellies:u.bloom.count,surge:Math.round(u.surge.power*100)/100,breath:Math.round(u.breath*100)/100,lamp:Math.round(u.lamp*100)/100,lost:u.lost,tide:Math.max(0,Math.round(u.tide))}}}};for(let H=0;H<5;H+=1){const R=u.flock.horses[H];R.x=Math.sin(H*1.4+2.4)*3.6,R.z=Math.cos(H*1.4+2.4)*3.6}return b=Math.PI-.5,P=.74,J(0,!0),Ht}const nR={title:"Kelp Shepherd",tagline:"Bring the glowing herd home",briefing:"You are the diver with the lamp. Call seahorses out of the kelp and lead them into three pens before the tide turns. A moray eel hunts any that stray.",theme:{accent:"#ffb84d",ink:"#eafaf4",surface:"#04181f"},actions:{primary:"Call",secondary:"Flash",dash:"Kick",use:"Plant"},options:[{id:"water",label:"Tide",choices:[{id:"neap",label:"Gentle"},{id:"spring",label:"Strong"},{id:"wild",label:"Wild"}]}],setup:tR},iR=["primary","secondary","jump","dash","use"],cv=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],uv={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},sc={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},rR={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},nf=56,sR=.16;class aR{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:n}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),n.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),n.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=n.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{n.setPointerCapture(r.pointerId)}catch{}}),n.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,a=r.clientY-this.stickOrigin.y,o=Math.hypot(s,a)||1,c=Math.min(o,nf);this.stickVector={x:s/o*(c/nf),y:-a/o*(c/nf)};const l=n.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-l.left,y:this.stickOrigin.y-l.top,dx:s/o*c,dy:a/o*c})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===n||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i)}setTouchAction(e,n){this.device="touch",n?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var m,f;const n=this.keys;let i=(n.has("KeyD")||n.has("ArrowRight")?1:0)-(n.has("KeyA")||n.has("ArrowLeft")?1:0),r=(n.has("KeyW")||n.has("ArrowUp")?1:0)-(n.has("KeyS")||n.has("ArrowDown")?1:0),s=this.lookPending.x+((n.has("KeyL")?1:0)-(n.has("KeyJ")?1:0))*2.2*e,a=this.lookPending.y+((n.has("KeyI")?1:0)-(n.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const o=new Set(this.touchHeld);for(const u of n)sc[u]&&o.add(sc[u]);for(const u of this.tapped)sc[u]&&o.add(sc[u]);this.tapped.clear(),this.mouseButtons.has(0)&&o.add("primary"),this.mouseButtons.has(2)&&o.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let c=[];try{typeof navigator.getGamepads=="function"&&(c=navigator.getGamepads())}catch{}let l=!1;for(const u of c){if(!u||!u.connected)continue;const x=E=>Math.abs(u.axes[E]??0)>sR?u.axes[E]:0,v=x(0),d=x(1),g=x(2),M=x(3);let y=v!==0||d!==0||g!==0||M!==0;i+=v,r-=d,s+=g*2.6*e,a-=M*1.8*e;for(const[E,w]of Object.entries(rR))(m=u.buttons[Number(E)])!=null&&m.pressed&&(o.add(w),y=!0);(f=u.buttons[9])!=null&&f.pressed&&(l=!0),y&&(this.device="gamepad")}l&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=l;const h=Math.hypot(i,r);h>1&&(i/=h,r/=h);const p=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*p,y:a*p*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=o}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const oR=[],rf={items:oR},hv=rf==null?void 0:rf.items,Mm=(Array.isArray(hv)?hv:[]).filter(t=>!!t&&typeof t.id=="string"&&typeof t.kind=="string"),lR=new Set(Mm.map(t=>t.id)),fv=Mm.some(t=>t.kind==="coin"),ac={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},cR={low:1,medium:1.5,high:2},uR={low:1e6,medium:16e5,high:16e5},Qd=new Set,In=t=>(t&&Qd.size<4e3&&Qd.add(t.slice(0,300)),t);Object.defineProperty(window,"__shownText",{value:()=>[...Qd],writable:!1,configurable:!1});function De(t,e={},n=[]){const i=document.createElement(t);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of n)r&&i.append(r);return i}async function hR(t,e){var Ae;await t1();let n={...ac},i={},r=0;try{const B=JSON.parse(Sn.loadSaved()||"{}");if(B&&typeof B=="object"){const Z=B.settings||{};n={volume:typeof Z.volume=="number"?Math.min(1,Math.max(0,Z.volume)):ac.volume,sensitivity:typeof Z.sensitivity=="number"?Math.min(3,Math.max(.2,Z.sensitivity)):ac.sensitivity,invertY:Z.invertY===!0,quality:["low","medium","high"].includes(Z.quality)?Z.quality:ac.quality,reducedMotion:typeof Z.reducedMotion=="boolean"?Z.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},B.store&&typeof B.store=="object"&&(i=B.store),typeof B.best=="number"&&Number.isFinite(B.best)&&(r=Math.max(0,Math.floor(B.best)))}}catch{}const s=()=>Sn.save(JSON.stringify({settings:n,store:i,best:r})),a=new URLSearchParams(window.location.search),o=a.has("preview"),c=a.has("still"),l=De("canvas",{id:"toki-view",tabindex:0}),h=De("canvas",{id:"toki-hud-canvas"}),p=De("div",{class:"toki-objective"}),m=De("div",{class:"toki-meters"}),f=De("div",{class:"toki-counters"}),u=De("div",{class:"toki-say",role:"status"}),x=De("div",{class:"toki-crosshair",hidden:!0}),v=De("div",{class:"toki-say-room"},[u]),d=De("div",{id:"toki-hud"},[p,m,f,v,x]),g=De("div",{class:"toki-safe"}),M=De("div",{class:"toki-stick",hidden:!0},[De("div",{class:"toki-knob"})]),y=De("div",{class:"toki-touch-buttons",hidden:!0}),E=De("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>Ht()}),w=De("div",{id:"toki-screen",hidden:!0}),_=De("div",{id:"toki-shell"},[l,h,d,M,y,E,w,g]);_.style.setProperty("--accent",t.theme.accent),_.style.setProperty("--ink",t.theme.ink),_.style.setProperty("--surface",t.theme.surface),e.replaceChildren(_),document.title=t.title;const S=new Sb({canvas:l,antialias:n.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=n.quality!=="low",S.shadowMap.type=Cx,S.toneMapping=Fu,S.info.autoReset=!1;let C=1,b=0,P=!1;const D=()=>{const B=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),Z=Math.sqrt(uR[n.quality]/B),he=Math.min(window.devicePixelRatio||1,cR[n.quality],Z)*C;Math.abs(he-S.getPixelRatio())>.01&&S.setPixelRatio(he)};D();const k=new AudioContext,I=k.createGain(),F=k.createAnalyser();F.fftSize=512,I.gain.value=n.volume,I.connect(F),F.connect(k.destination);const X=new Float32Array(F.fftSize);let U=0;const z=new Map,N=new Map;let W=0,Q=null,pe=!1;const Be=[],J=()=>{const B=_.getBoundingClientRect(),Z=e.clientWidth||1,he=e.clientHeight||1,q=fi=>{const yi=fi.getBoundingClientRect();return yi.width<1||yi.height<1?null:Object.freeze({left:Math.floor(yi.left-B.left),top:Math.floor(yi.top-B.top),right:Math.ceil(yi.right-B.left),bottom:Math.ceil(yi.bottom-B.top)})},xe=window.getComputedStyle(g),Ve=fi=>Math.max(0,Math.round(parseFloat(fi)||0)),Ee=Object.freeze({top:Ve(xe.paddingTop),right:Ve(xe.paddingRight),bottom:Ve(xe.paddingBottom),left:Ve(xe.paddingLeft)}),rt=window.getComputedStyle(_).getPropertyValue("--toki-shape").trim(),At=q(p),Lt=q(m),Yt=q(f),Pn=q(v),Qn=q(y),Zi=q(E);let Oi=Ee.left,qt=Ee.top,Jn=Z-Ee.right,Mi=he-Ee.bottom;for(const fi of[At,Zi,Yt,Lt,Pn])fi&&(fi.top+fi.bottom<he?qt=Math.max(qt,fi.bottom):Mi=Math.min(Mi,fi.top));return Qn&&Qn.top<Mi&&Qn.bottom>qt&&((Qn.left-Oi)*(Mi-qt)>=(Jn-Oi)*(Qn.top-qt)?Jn=Math.min(Jn,Qn.left):Mi=Qn.top),Jn=Math.max(Oi,Jn),Mi=Math.max(qt,Mi),Object.freeze({width:Z,height:he,shape:rt==="upright"||rt==="short"?rt:"wide",touch:!E.hidden,inset:Ee,objective:At,meters:Lt,counters:Yt,say:Pn,actions:Qn,pause:Zi,free:Object.freeze({left:Oi,top:qt,right:Jn,bottom:Mi})})},_e={layout(){return Q??(Q=J())},onLayout(B){typeof B=="function"&&Be.length<8&&Be.push(B)},objective(B){p.textContent!==B&&(Q=null),p.textContent=In(B),p.hidden=!B},meter(B,Z,he){let q=z.get(B);if(he===null){q==null||q.row.remove(),z.delete(B),Q=null;return}if(!q){Q=null;const xe=De("div",{class:"toki-meter-fill"}),Ve=De("div",{class:"toki-meter"},[De("span",{text:In(Z)}),De("div",{class:"toki-meter-track"},[xe])]);m.append(Ve),q={row:Ve,fill:xe},z.set(B,q)}q.fill.style.width=`${Math.round(Math.min(1,Math.max(0,he))*100)}%`},counter(B,Z,he){let q=N.get(B);if(he===null){q==null||q.row.remove(),N.delete(B),Q=null;return}if(!q){Q=null;const xe=De("strong"),Ve=De("div",{class:"toki-counter"},[De("span",{text:In(Z)}),xe]);f.append(Ve),q={row:Ve,value:xe},N.set(B,q)}q.value.textContent!==he&&((q.value.textContent||"").length!==he.length&&(Q=null),q.value.textContent=In(he))},say(B,Z=4){u.textContent=In(B),u.hidden=!B,Q=null,window.clearTimeout(W),B&&(W=window.setTimeout(()=>{u.hidden=!0,Q=null},Z*1e3))},crosshair(B){x.hidden=!B},canvas:h},Te=()=>{var B;_e.objective("");for(const Z of[...z.keys()])_e.meter(Z,"",null);for(const Z of[...N.keys()])_e.counter(Z,"",null);_e.say(""),_e.crosshair(!1),(B=h.getContext("2d"))==null||B.clearRect(0,0,h.width,h.height)};let fe=o?"preview":"title",ie=!1,j={title:"",reason:"",results:[],newBest:!1};const ge=(B,Z)=>typeof B=="string"||typeof B=="number"?String(B).replace(/\s+/g," ").trim().slice(0,Z):"",Me={renderer:S,audio:{ctx:k,out:I},hud:_e,owns:B=>lR.has(B)&&Sn.owns(B),get quality(){return n.quality},get reducedMotion(){return n.reducedMotion},canvas2d(B,Z){const he=document.createElement("canvas");return he.width=Math.max(1,Math.min(4096,Math.floor(B))),he.height=Math.max(1,Math.min(4096,Math.floor(Z))),he},end(B){if(fe!=="playing")return;fe="ended",ie=!!(B!=null&&B.won),He.releaseAll(),Ke();const Z=Math.max(0,Math.floor(Oe.snapshot().score||0)),he=(Array.isArray(B==null?void 0:B.results)?B.results:[]).slice(0,6).map(xe=>({label:ge(xe==null?void 0:xe.label,24),value:ge(xe==null?void 0:xe.value,24)})).filter(xe=>xe.label&&xe.value),q=Z>r;q&&(r=Z,s()),j={title:ge(B==null?void 0:B.title,40),reason:ge(B==null?void 0:B.reason,160),results:he,newBest:q},Sn.gameOver(Z,ie),ce("ended")},store:{get:B=>i[B],set(B,Z){B.length>32||Object.keys(i).length>=16&&!(B in i)||(i[B]=typeof Z=="string"?Z.slice(0,120):Z,s())}}};if(o){const B=(a.get("preview")||"").split(",").filter(Boolean);Sn.setOwnedForPreview(B),d.hidden=!0;const Z=new cm;Z.background=new Ue(1645345),Z.add(new iM(14673663,2105898,1.1));const he=new Gd(16777215,2.4);he.position.set(3,5,4),he.castShadow=!0,Z.add(he);const q=new Gd(10467327,1.2);q.position.set(-4,2,-3),Z.add(q);const xe=new dt(new ci(1.6,48),new Et({color:2369070,roughness:.9}));xe.rotation.x=-Math.PI/2,xe.receiveShadow=!0,Z.add(xe);const Ve=t.preview?t.preview(Me,B):new Jt,Ee=new ts().setFromObject(Ve),rt=Ee.getSize(new G),At=Ee.getCenter(new G),Lt=1.5/Math.max(rt.x,rt.y,rt.z,.001),Yt=new Jt;Ve.position.sub(At),Yt.add(Ve),Yt.scale.setScalar(Lt),Yt.position.y=rt.y*Lt/2+.02,Z.add(Yt);const Pn=new ri(38,1,.1,50);Pn.position.set(2.1,1.5,2.6),Pn.lookAt(0,.7,0);const Qn=()=>{const qt=e.clientWidth||1,Jn=e.clientHeight||1;S.setSize(qt,Jn,!1),Pn.aspect=qt/Jn,Pn.updateProjectionMatrix()};new ResizeObserver(Qn).observe(e),Qn();let Zi=0;const Oi=qt=>{c||(Yt.rotation.y=qt*6e-4),S.info.reset(),S.render(Z,Pn),Zi+=1,Sn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:Zi,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,look:cc,audioPeak:0,camera:[Pn.position.x,Pn.position.y,Pn.position.z],yaw:0,pitch:0,device:"keyboard"}),Zi===3&&Sn.ready(),window.requestAnimationFrame(Oi)};window.requestAnimationFrame(Oi);return}const Pe=iR.filter(B=>typeof t.actions[B]=="string"),He=new aR({surface:l,sensitivity:()=>n.sensitivity,invertY:()=>n.invertY,onPause:()=>{fe==="playing"?Ht():fe==="paused"&&ue==="pause"&&H()},onTouch:()=>{de=!0,ae()},onStick:B=>{M.hidden=!B,B&&(M.style.left=`${B.x}px`,M.style.top=`${B.y}px`,M.firstElementChild.style.transform=`translate(${B.dx}px, ${B.dy}px)`)}});for(const B of Pe){const Z=De("button",{type:"button",class:`toki-touch toki-touch-${B}`,text:In(t.actions[B])}),he=q=>xe=>{xe.preventDefault(),He.setTouchAction(B,q)};Z.addEventListener("pointerdown",he(!0));for(const q of["pointerup","pointercancel","pointerleave"])Z.addEventListener(q,he(!1));y.append(Z)}let ke=!1;const at=()=>{var B;if(He.device==="keyboard")try{const Z=l.requestPointerLock();(B=Z==null?void 0:Z.catch)==null||B.call(Z,()=>{})}catch{}},Ke=()=>{document.pointerLockElement&&document.exitPointerLock(),ke=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===l?ke=!0:ke&&fe==="playing"&&(ke=!1,Ht())}),document.addEventListener("visibilitychange",()=>{document.hidden&&fe==="playing"&&Ht()}),l.addEventListener("pointerdown",B=>{window.focus(),fe==="playing"&&B.pointerType==="mouse"&&at()});const Oe=t.setup(Me),Ze={};for(const B of t.options||[])Ze[B.id]=((Ae=B.choices[0])==null?void 0:Ae.id)??"";let Je=0,gt=0;const Xt=()=>{Te(),He.releaseAll(),Oe.start({...Ze}),Je=0,gt=0,U=0,fe="playing",ce(null),k.resume(),Sn.gameplayStart(),at(),P=!1,b=0},Ht=()=>{fe==="playing"&&(fe="paused",He.releaseAll(),Ke(),k.suspend(),ce("pause"))},H=()=>{fe==="paused"&&(fe="playing",ce(null),k.resume(),at())},R=()=>{Te(),fe="title",k.resume(),ce("title")};Sn.onPause(()=>Ht()),Sn.onContinue(()=>{fe!=="ended"||ie||!fv||!Oe.resume||(He.releaseAll(),Oe.resume(),fe="playing",ce(null),k.resume())}),window.addEventListener("keydown",B=>{B.code!=="Enter"||B.repeat||ue!=="title"&&ue!=="ended"&&ue!=="pause"||(B.preventDefault(),ue==="pause"?H():Xt())});const me=B=>{var Z;B&&(window.parent===window||(Z=navigator.userActivation)!=null&&Z.hasBeenActive)&&B.focus({preventScroll:!0})};let ue=null,de=!1;function ae(){const B=de&&ue===null;y.hidden===B&&(Q=null,pe=!0),y.hidden=!B,E.hidden=!B}let qe="title";const te=(B,Z,he,q=!1)=>De("button",{id:B,type:"button",class:q?"toki-button toki-primary":"toki-button",text:Z,onclick:he}),ze=(B,Z,he,q)=>De("div",{class:"toki-field"},[De("span",{class:"toki-label",text:B}),De("div",{class:"toki-segmented",role:"group","aria-label":B},Z.map(xe=>De("button",{type:"button",class:"toki-segment","aria-pressed":String(he()===xe.id),text:xe.label,onclick:()=>{q(xe.id),ce(ue)}})))]),L=(B,Z,he,q,xe,Ve)=>{const Ee=De("input",{type:"range",min:Z,max:he,step:q,value:xe,"aria-label":B,oninput:()=>{Ve(Number(Ee.value)),s()}});return De("label",{class:"toki-field"},[De("span",{class:"toki-label",text:B}),Ee])},T=(B,Z,he)=>{const q=De("input",{type:"checkbox","aria-label":B,oninput:()=>{he(q.checked),s()}});return q.checked=Z,De("label",{class:"toki-field toki-toggle"},[De("span",{class:"toki-label",text:B}),q])},Y=()=>Mm.length>0&&Sn.hasStore()?te("toki-store","Store",()=>Sn.openStore()):null;function ce(B){if(ue=B,ae(),w.hidden=B===null,w.dataset.screen=B??"",d.hidden=fe!=="playing"&&fe!=="paused",Q=null,B===null){w.replaceChildren(),me(l);return}let Z;if(B==="title")Z=De("div",{class:"toki-panel toki-title"},[De("h1",{text:In(t.title)}),De("p",{class:"toki-tagline",text:In(t.tagline)}),De("p",{class:"toki-briefing",text:In(t.briefing)}),...(t.options||[]).map(he=>ze(In(he.label),he.choices.map(q=>({id:q.id,label:In(q.label)})),()=>Ze[he.id],q=>{Ze[he.id]=q})),De("div",{class:"toki-row"},[te("toki-play","Play",Xt,!0),Y(),te("toki-settings","Settings",()=>{qe="title",ce("settings")}),te("toki-controls","Controls",()=>{qe="title",ce("controls")})])]);else if(B==="pause")Z=De("div",{class:"toki-panel"},[De("h2",{text:"Paused"}),De("div",{class:"toki-column"},[te("toki-resume","Resume",H,!0),Y(),te("toki-settings","Settings",()=>{qe="pause",ce("settings")}),te("toki-controls","Controls",()=>{qe="pause",ce("controls")}),te("toki-restart","Restart",Xt),te("toki-title","Quit to title",R)])]);else if(B==="ended"){const he=Math.max(0,Math.floor(Oe.snapshot().score||0)),q=xe=>xe.toLocaleString("en-US");Z=De("div",{class:`toki-panel toki-ended ${ie?"toki-won":"toki-lost"}`},[De("p",{class:"toki-tagline",text:ie?"Run complete":"Run over"}),De("h2",{text:In(j.title)||(ie?"You made it":"Not this time")}),j.reason?De("p",{class:"toki-briefing",text:In(j.reason)}):null,De("div",{class:"toki-scoreline"},[De("div",{class:"toki-score"},[De("span",{class:"toki-label",text:"Score"}),De("strong",{text:q(he)})]),De("div",{class:"toki-score toki-best"},[De("span",{class:"toki-label",text:j.newBest?"New best":"Best"}),De("strong",{text:q(Math.max(r,he))})])]),j.results.length?De("dl",{class:"toki-results"},j.results.flatMap(xe=>[De("dt",{text:In(xe.label)}),De("dd",{text:In(xe.value)})])):null,De("div",{class:"toki-row"},[te("toki-again","Play again",Xt,!0),!ie&&fv&&Oe.resume&&Sn.hasContinue()?te("toki-continue","Continue",()=>Sn.offerContinue()):null,Y(),te("toki-title","Title",R)])])}else if(B==="settings")Z=De("div",{class:"toki-panel"},[De("h2",{text:"Settings"}),L("Volume",0,1,.05,n.volume,he=>{n.volume=he,I.gain.value=he}),L("Look sensitivity",.2,3,.1,n.sensitivity,he=>{n.sensitivity=he}),T("Invert look up and down",n.invertY,he=>{n.invertY=he}),ze("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>n.quality,he=>{n.quality=he,S.shadowMap.enabled=he!=="low",C=1,P=!1,b=0,D(),s()}),T("Reduce motion",n.reducedMotion,he=>{n.reducedMotion=he}),De("div",{class:"toki-row"},[te("toki-back","Back",()=>ce(qe),!0)])]);else{const he=[["Move",cv[0][1],"Left stick"],["Look",cv[1][1],"Right stick"],...Pe.map(q=>[t.actions[q],uv[q].keyboard,uv[q].controller]),["Pause","Esc or P","Start"]];Z=De("div",{class:"toki-panel"},[De("h2",{text:"Controls"}),De("table",{class:"toki-table"},[De("thead",{},[De("tr",{},[De("th",{text:""}),De("th",{text:"Keyboard and mouse"}),De("th",{text:"Controller"})])]),De("tbody",{},he.map(([q,xe,Ve])=>De("tr",{},[De("th",{text:q}),De("td",{text:xe}),De("td",{text:Ve})])))]),De("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),De("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),De("div",{class:"toki-row"},[te("toki-back","Back",()=>ce(qe),!0)])])}w.replaceChildren(Z),w.scrollTop=0,me(Z.querySelector(".toki-primary"))}const le=()=>{var he;const B=e.clientWidth||1,Z=e.clientHeight||1;D(),S.setSize(B,Z,!1),Oe.camera.aspect=B/Z,Oe.camera.updateProjectionMatrix(),h.width=B,h.height=Z,Q=null,pe=!0,(he=Oe.resize)==null||he.call(Oe,B,Z)};new ResizeObserver(le).observe(e),le();const Se=new G,be=new G;let re=cc;const oe=()=>{const B=Oe.scene,Z={...cc,environment:B.environment!==null,fog:B.fog!==null,post:typeof Oe.render=="function"};return B.traverseVisible(he=>{if(he instanceof Hu){Z.lights+=1,he.castShadow&&(Z.shadowLights+=1);return}if(!(he instanceof dt))return;Z.meshes+=1,he.castShadow&&(Z.casters+=1);const q=Array.isArray(he.material)?he.material[0]:he.material;q&&(q instanceof Et?(Z.lit+=1,(q.map||q.bumpMap||q.normalMap||q.roughnessMap)&&(Z.textured+=1),(q.bumpMap||q.normalMap)&&(Z.relief+=1),(Z.environment||q.envMap)&&(Z.reflecting+=1)):q instanceof yw||q instanceof Mw||q instanceof gg?(Z.lit+=1,(q.map||q.bumpMap||q.normalMap)&&(Z.textured+=1),(q.bumpMap||q.normalMap)&&(Z.relief+=1),!(q instanceof gg)&&q.envMap&&(Z.reflecting+=1)):q instanceof kn?Z.unlit+=1:Z.custom+=1)}),Z},we=[];let O=performance.now(),se=0,ne=0;const Re=B=>{var At;const Z=(B-O)/1e3;O=B;const he=Math.min(Math.max(Z,0),1/20);if(ne+=1,pe){pe=!1;const Lt=_e.layout();for(const Yt of Be)Yt(Lt)}fe==="playing"?(He.beginFrame(he),Oe.update(he,He),Je+=1,gt+=he):(fe==="title"||fe==="ended")&&((At=Oe.idle)==null||At.call(Oe,he)),S.info.reset(),Oe.render?Oe.render(S):S.render(Oe.scene,Oe.camera);const q=Z>.25;fe!=="paused"&&!q&&(we.push(Z),we.length>90&&we.shift());const xe=we.reduce((Lt,Yt)=>Lt+Yt,0)/Math.max(1,we.length),Ve=xe>0?1/xe:0;if(ne%6===0&&k.state==="running"){F.getFloatTimeDomainData(X);let Lt=0;for(let Yt=0;Yt<X.length;Yt+=1)Lt+=X[Yt]*X[Yt];U=Math.max(U,Math.sqrt(Lt/X.length))}if(q)se=0;else if(fe!=="paused"&&we.length>=45&&!P){if(b>0)Ve<b*1.1&&(P=!0,C=1,D(),we.length=0),b=0,se=0;else if(se=Ve<50?se+Z:0,se>1.5&&C>.5){const Lt=C===1;Lt&&(b=Ve),C=Math.max(.5,C*(Lt?.7:.85)),D(),se=0,we.length=0}}(ne===2||ne%60===0)&&(re=oe());const Ee=Oe.snapshot();Oe.camera.getWorldPosition(be),Oe.camera.getWorldDirection(Se);const rt={phase:fe,score:Math.max(0,Math.floor(Ee.score||0)),progress:Math.min(1,Math.max(0,Ee.progress||0)),health:Math.min(1,Math.max(0,Ee.health??1)),stats:Ee.stats||{},tick:Je,runSeconds:gt,fps:Ve,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,look:re,audioPeak:U,camera:[be.x,be.y,be.z],yaw:Math.atan2(Se.x,Se.z),pitch:Math.asin(Math.max(-1,Math.min(1,Se.y))),device:He.device};Sn.report(rt),ne===2&&Sn.ready(),window.requestAnimationFrame(Re)};ce("title"),window.requestAnimationFrame(Re)}function fR(){const t=mo.useRef(null),e=mo.useRef(!1);return mo.useEffect(()=>{e.current||!t.current||(e.current=!0,hR(nR,t.current))},[]),Ev.jsx("div",{id:"game-root",ref:t,style:{width:"100%",height:"100%"}})}Rx(document.getElementById("root")).render(Ev.jsx(fR,{}));
