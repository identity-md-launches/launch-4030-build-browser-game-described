(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var sv={exports:{}},mu={},av={exports:{}},ot={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jo=Symbol.for("react.element"),MM=Symbol.for("react.portal"),yM=Symbol.for("react.fragment"),SM=Symbol.for("react.strict_mode"),wM=Symbol.for("react.profiler"),EM=Symbol.for("react.provider"),TM=Symbol.for("react.context"),AM=Symbol.for("react.forward_ref"),bM=Symbol.for("react.suspense"),RM=Symbol.for("react.memo"),CM=Symbol.for("react.lazy"),Am=Symbol.iterator;function PM(t){return t===null||typeof t!="object"?null:(t=Am&&t[Am]||t["@@iterator"],typeof t=="function"?t:null)}var ov={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},lv=Object.assign,cv={};function Na(t,e,n){this.props=t,this.context=e,this.refs=cv,this.updater=n||ov}Na.prototype.isReactComponent={};Na.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Na.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function uv(){}uv.prototype=Na.prototype;function Yd(t,e,n){this.props=t,this.context=e,this.refs=cv,this.updater=n||ov}var qd=Yd.prototype=new uv;qd.constructor=Yd;lv(qd,Na.prototype);qd.isPureReactComponent=!0;var bm=Array.isArray,hv=Object.prototype.hasOwnProperty,$d={current:null},fv={key:!0,ref:!0,__self:!0,__source:!0};function dv(t,e,n){var i,r={},s=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(s=""+e.key),e)hv.call(e,i)&&!fv.hasOwnProperty(i)&&(r[i]=e[i]);var o=arguments.length-2;if(o===1)r.children=n;else if(1<o){for(var l=Array(o),c=0;c<o;c++)l[c]=arguments[c+2];r.children=l}if(t&&t.defaultProps)for(i in o=t.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return{$$typeof:jo,type:t,key:s,ref:a,props:r,_owner:$d.current}}function LM(t,e){return{$$typeof:jo,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Kd(t){return typeof t=="object"&&t!==null&&t.$$typeof===jo}function IM(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Rm=/\/+/g;function zu(t,e){return typeof t=="object"&&t!==null&&t.key!=null?IM(""+t.key):e.toString(36)}function ac(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var a=!1;if(t===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(t.$$typeof){case jo:case MM:a=!0}}if(a)return a=t,r=r(a),t=i===""?"."+zu(a,0):i,bm(r)?(n="",t!=null&&(n=t.replace(Rm,"$&/")+"/"),ac(r,e,n,"",function(c){return c})):r!=null&&(Kd(r)&&(r=LM(r,n+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(Rm,"$&/")+"/")+t)),e.push(r)),1;if(a=0,i=i===""?".":i+":",bm(t))for(var o=0;o<t.length;o++){s=t[o];var l=i+zu(s,o);a+=ac(s,e,n,l,r)}else if(l=PM(t),typeof l=="function")for(t=l.call(t),o=0;!(s=t.next()).done;)s=s.value,l=i+zu(s,o++),a+=ac(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function hl(t,e,n){if(t==null)return t;var i=[],r=0;return ac(t,i,"","",function(s){return e.call(n,s,r++)}),i}function NM(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Fn={current:null},oc={transition:null},DM={ReactCurrentDispatcher:Fn,ReactCurrentBatchConfig:oc,ReactCurrentOwner:$d};function pv(){throw Error("act(...) is not supported in production builds of React.")}ot.Children={map:hl,forEach:function(t,e,n){hl(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return hl(t,function(){e++}),e},toArray:function(t){return hl(t,function(e){return e})||[]},only:function(t){if(!Kd(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};ot.Component=Na;ot.Fragment=yM;ot.Profiler=wM;ot.PureComponent=Yd;ot.StrictMode=SM;ot.Suspense=bM;ot.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=DM;ot.act=pv;ot.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=lv({},t.props),r=t.key,s=t.ref,a=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,a=$d.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var o=t.type.defaultProps;for(l in e)hv.call(e,l)&&!fv.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&o!==void 0?o[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){o=Array(l);for(var c=0;c<l;c++)o[c]=arguments[c+2];i.children=o}return{$$typeof:jo,type:t.type,key:r,ref:s,props:i,_owner:a}};ot.createContext=function(t){return t={$$typeof:TM,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:EM,_context:t},t.Consumer=t};ot.createElement=dv;ot.createFactory=function(t){var e=dv.bind(null,t);return e.type=t,e};ot.createRef=function(){return{current:null}};ot.forwardRef=function(t){return{$$typeof:AM,render:t}};ot.isValidElement=Kd;ot.lazy=function(t){return{$$typeof:CM,_payload:{_status:-1,_result:t},_init:NM}};ot.memo=function(t,e){return{$$typeof:RM,type:t,compare:e===void 0?null:e}};ot.startTransition=function(t){var e=oc.transition;oc.transition={};try{t()}finally{oc.transition=e}};ot.unstable_act=pv;ot.useCallback=function(t,e){return Fn.current.useCallback(t,e)};ot.useContext=function(t){return Fn.current.useContext(t)};ot.useDebugValue=function(){};ot.useDeferredValue=function(t){return Fn.current.useDeferredValue(t)};ot.useEffect=function(t,e){return Fn.current.useEffect(t,e)};ot.useId=function(){return Fn.current.useId()};ot.useImperativeHandle=function(t,e,n){return Fn.current.useImperativeHandle(t,e,n)};ot.useInsertionEffect=function(t,e){return Fn.current.useInsertionEffect(t,e)};ot.useLayoutEffect=function(t,e){return Fn.current.useLayoutEffect(t,e)};ot.useMemo=function(t,e){return Fn.current.useMemo(t,e)};ot.useReducer=function(t,e,n){return Fn.current.useReducer(t,e,n)};ot.useRef=function(t){return Fn.current.useRef(t)};ot.useState=function(t){return Fn.current.useState(t)};ot.useSyncExternalStore=function(t,e,n){return Fn.current.useSyncExternalStore(t,e,n)};ot.useTransition=function(){return Fn.current.useTransition()};ot.version="18.3.1";av.exports=ot;var po=av.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var UM=po,FM=Symbol.for("react.element"),OM=Symbol.for("react.fragment"),zM=Object.prototype.hasOwnProperty,kM=UM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,BM={key:!0,ref:!0,__self:!0,__source:!0};function mv(t,e,n){var i,r={},s=null,a=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)zM.call(e,i)&&!BM.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:FM,type:t,key:s,ref:a,props:r,_owner:kM.current}}mu.Fragment=OM;mu.jsx=mv;mu.jsxs=mv;sv.exports=mu;var gv=sv.exports;const lc={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},HM="arcade-sdk",GM="arcade-host",vv=2,Qh=/^[a-z][a-z0-9-]{1,23}$/,_v=4096;let cc={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:lc,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},Cm=!1,Jh=new Set,jh="",ef=null,mo=!1,tf=null,so=!1,uc="",ao=null;function us(t){window.parent!==window&&window.parent.postMessage({ns:HM,v:vv,...t},"*")}window.addEventListener("message",t=>{if(window.parent===window||t.source!==window.parent)return;const e=t.data;!e||typeof e!="object"||e.ns!==GM||e.v!==vv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(Jh=new Set(e.owned.filter(n=>typeof n=="string"&&Qh.test(n))),typeof e.saved=="string"&&e.saved.length<=_v&&(jh=e.saved),so=e.store===!0,uc=typeof e.coin=="string"&&Qh.test(e.coin)?e.coin:"",ao==null||ao(),ao=null):e.type==="continue"&&mo&&ef?(mo=!1,ef()):e.type==="pause"&&tf&&tf())});function VM(t=600){return window.parent===window?Promise.resolve():new Promise(e=>{const n=window.setTimeout(e,t);ao=()=>{window.clearTimeout(n),e()},us({type:"hello"})})}const xn={ready(){Cm||(Cm=!0,us({type:"ready"}))},gameplayStart(){mo=!1,us({type:"gameplayStart"})},gameOver(t,e){mo=!e,us({type:"gameOver",score:Number.isFinite(t)?Math.max(0,Math.floor(t)):0,won:!!e})},report(t){cc=t},owns(t){return Jh.has(t)},setOwnedForPreview(t){Jh=new Set(t.filter(e=>Qh.test(e)))},onContinue(t){ef=t},onPause(t){tf=t},hasStore(){return so},hasContinue(){return so&&uc!==""},openStore(){so&&us({type:"store"})},offerContinue(){so&&uc&&mo&&us({type:"store",item:uc})},loadSaved(){return jh},save(t){t.length>_v||(jh=t,us({type:"save",data:t}))}};Object.defineProperty(window,"__gameState",{value:()=>({...cc,stats:{...cc.stats},camera:[...cc.camera]}),writable:!1,configurable:!1});var xv={exports:{}},oi={},Mv={exports:{}},yv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(z,D){var B=z.length;z.push(D);e:for(;0<B;){var k=B-1>>>1,j=z[k];if(0<r(j,D))z[k]=D,z[B]=j,B=k;else break e}}function n(z){return z.length===0?null:z[0]}function i(z){if(z.length===0)return null;var D=z[0],B=z.pop();if(B!==D){z[0]=B;e:for(var k=0,j=z.length,ge=j>>>1;k<ge;){var $=2*(k+1)-1,ue=z[$],ve=$+1,oe=z[ve];if(0>r(ue,B))ve<j&&0>r(oe,ue)?(z[k]=oe,z[ve]=B,k=ve):(z[k]=ue,z[$]=B,k=$);else if(ve<j&&0>r(oe,B))z[k]=oe,z[ve]=B,k=ve;else break e}}return D}function r(z,D){var B=z.sortIndex-D.sortIndex;return B!==0?B:z.id-D.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var a=Date,o=a.now();t.unstable_now=function(){return a.now()-o}}var l=[],c=[],h=1,u=null,p=3,d=!1,g=!1,x=!1,v=typeof setTimeout=="function"?setTimeout:null,f=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function y(z){for(var D=n(c);D!==null;){if(D.callback===null)i(c);else if(D.startTime<=z)i(c),D.sortIndex=D.expirationTime,e(l,D);else break;D=n(c)}}function S(z){if(x=!1,y(z),!g)if(n(l)!==null)g=!0,Z(E);else{var D=n(c);D!==null&&U(S,D.startTime-z)}}function E(z,D){g=!1,x&&(x=!1,f(M),M=-1),d=!0;var B=p;try{for(y(D),u=n(l);u!==null&&(!(u.expirationTime>D)||z&&!C());){var k=u.callback;if(typeof k=="function"){u.callback=null,p=u.priorityLevel;var j=k(u.expirationTime<=D);D=t.unstable_now(),typeof j=="function"?u.callback=j:u===n(l)&&i(l),y(D)}else i(l);u=n(l)}if(u!==null)var ge=!0;else{var $=n(c);$!==null&&U(S,$.startTime-D),ge=!1}return ge}finally{u=null,p=B,d=!1}}var w=!1,_=null,M=-1,R=5,b=-1;function C(){return!(t.unstable_now()-b<R)}function I(){if(_!==null){var z=t.unstable_now();b=z;var D=!0;try{D=_(!0,z)}finally{D?H():(w=!1,_=null)}}else w=!1}var H;if(typeof m=="function")H=function(){m(I)};else if(typeof MessageChannel<"u"){var L=new MessageChannel,V=L.port2;L.port1.onmessage=I,H=function(){V.postMessage(null)}}else H=function(){v(I,0)};function Z(z){_=z,w||(w=!0,H())}function U(z,D){M=v(function(){z(t.unstable_now())},D)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(z){z.callback=null},t.unstable_continueExecution=function(){g||d||(g=!0,Z(E))},t.unstable_forceFrameRate=function(z){0>z||125<z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<z?Math.floor(1e3/z):5},t.unstable_getCurrentPriorityLevel=function(){return p},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(z){switch(p){case 1:case 2:case 3:var D=3;break;default:D=p}var B=p;p=D;try{return z()}finally{p=B}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(z,D){switch(z){case 1:case 2:case 3:case 4:case 5:break;default:z=3}var B=p;p=z;try{return D()}finally{p=B}},t.unstable_scheduleCallback=function(z,D,B){var k=t.unstable_now();switch(typeof B=="object"&&B!==null?(B=B.delay,B=typeof B=="number"&&0<B?k+B:k):B=k,z){case 1:var j=-1;break;case 2:j=250;break;case 5:j=1073741823;break;case 4:j=1e4;break;default:j=5e3}return j=B+j,z={id:h++,callback:D,priorityLevel:z,startTime:B,expirationTime:j,sortIndex:-1},B>k?(z.sortIndex=B,e(c,z),n(l)===null&&z===n(c)&&(x?(f(M),M=-1):x=!0,U(S,B-k))):(z.sortIndex=j,e(l,z),g||d||(g=!0,Z(E))),z},t.unstable_shouldYield=C,t.unstable_wrapCallback=function(z){var D=p;return function(){var B=p;p=D;try{return z.apply(this,arguments)}finally{p=B}}}})(yv);Mv.exports=yv;var WM=Mv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var XM=po,si=WM;function _e(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Sv=new Set,bo={};function Cs(t,e){Ma(t,e),Ma(t+"Capture",e)}function Ma(t,e){for(bo[t]=e,t=0;t<e.length;t++)Sv.add(e[t])}var dr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),nf=Object.prototype.hasOwnProperty,YM=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Pm={},Lm={};function qM(t){return nf.call(Lm,t)?!0:nf.call(Pm,t)?!1:YM.test(t)?Lm[t]=!0:(Pm[t]=!0,!1)}function $M(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function KM(t,e,n,i){if(e===null||typeof e>"u"||$M(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function On(t,e,n,i,r,s,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=a}var gn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){gn[t]=new On(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];gn[e]=new On(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){gn[t]=new On(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){gn[t]=new On(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){gn[t]=new On(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){gn[t]=new On(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){gn[t]=new On(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){gn[t]=new On(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){gn[t]=new On(t,5,!1,t.toLowerCase(),null,!1,!1)});var Zd=/[\-:]([a-z])/g;function Qd(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(Zd,Qd);gn[e]=new On(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(Zd,Qd);gn[e]=new On(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(Zd,Qd);gn[e]=new On(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){gn[t]=new On(t,1,!1,t.toLowerCase(),null,!1,!1)});gn.xlinkHref=new On("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){gn[t]=new On(t,1,!1,t.toLowerCase(),null,!0,!0)});function Jd(t,e,n,i){var r=gn.hasOwnProperty(e)?gn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(KM(e,n,r,i)&&(n=null),i||r===null?qM(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var vr=XM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,fl=Symbol.for("react.element"),Js=Symbol.for("react.portal"),js=Symbol.for("react.fragment"),jd=Symbol.for("react.strict_mode"),rf=Symbol.for("react.profiler"),wv=Symbol.for("react.provider"),Ev=Symbol.for("react.context"),ep=Symbol.for("react.forward_ref"),sf=Symbol.for("react.suspense"),af=Symbol.for("react.suspense_list"),tp=Symbol.for("react.memo"),Ar=Symbol.for("react.lazy"),Tv=Symbol.for("react.offscreen"),Im=Symbol.iterator;function Ga(t){return t===null||typeof t!="object"?null:(t=Im&&t[Im]||t["@@iterator"],typeof t=="function"?t:null)}var kt=Object.assign,ku;function oo(t){if(ku===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);ku=e&&e[1]||""}return`
`+ku+t}var Bu=!1;function Hu(t,e){if(!t||Bu)return"";Bu=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(t,[],e)}else{try{e.call()}catch(c){i=c}t.call(e.prototype)}else{try{throw Error()}catch(c){i=c}t()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),a=r.length-1,o=s.length-1;1<=a&&0<=o&&r[a]!==s[o];)o--;for(;1<=a&&0<=o;a--,o--)if(r[a]!==s[o]){if(a!==1||o!==1)do if(a--,o--,0>o||r[a]!==s[o]){var l=`
`+r[a].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=a&&0<=o);break}}}finally{Bu=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?oo(t):""}function ZM(t){switch(t.tag){case 5:return oo(t.type);case 16:return oo("Lazy");case 13:return oo("Suspense");case 19:return oo("SuspenseList");case 0:case 2:case 15:return t=Hu(t.type,!1),t;case 11:return t=Hu(t.type.render,!1),t;case 1:return t=Hu(t.type,!0),t;default:return""}}function of(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case js:return"Fragment";case Js:return"Portal";case rf:return"Profiler";case jd:return"StrictMode";case sf:return"Suspense";case af:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case Ev:return(t.displayName||"Context")+".Consumer";case wv:return(t._context.displayName||"Context")+".Provider";case ep:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case tp:return e=t.displayName||null,e!==null?e:of(t.type)||"Memo";case Ar:e=t._payload,t=t._init;try{return of(t(e))}catch{}}return null}function QM(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return of(e);case 8:return e===jd?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Kr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Av(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function JM(t){var e=Av(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function dl(t){t._valueTracker||(t._valueTracker=JM(t))}function bv(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=Av(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Nc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function lf(t,e){var n=e.checked;return kt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Nm(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Kr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Rv(t,e){e=e.checked,e!=null&&Jd(t,"checked",e,!1)}function cf(t,e){Rv(t,e);var n=Kr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?uf(t,e.type,n):e.hasOwnProperty("defaultValue")&&uf(t,e.type,Kr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Dm(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function uf(t,e,n){(e!=="number"||Nc(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var lo=Array.isArray;function fa(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Kr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function hf(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(_e(91));return kt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Um(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(_e(92));if(lo(n)){if(1<n.length)throw Error(_e(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Kr(n)}}function Cv(t,e){var n=Kr(e.value),i=Kr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function Fm(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function Pv(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ff(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?Pv(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var pl,Lv=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(pl=pl||document.createElement("div"),pl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=pl.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Ro(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var go={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},jM=["Webkit","ms","Moz","O"];Object.keys(go).forEach(function(t){jM.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),go[e]=go[t]})});function Iv(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||go.hasOwnProperty(t)&&go[t]?(""+e).trim():e+"px"}function Nv(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=Iv(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var ey=kt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function df(t,e){if(e){if(ey[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(_e(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(_e(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(_e(61))}if(e.style!=null&&typeof e.style!="object")throw Error(_e(62))}}function pf(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var mf=null;function np(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var gf=null,da=null,pa=null;function Om(t){if(t=nl(t)){if(typeof gf!="function")throw Error(_e(280));var e=t.stateNode;e&&(e=Mu(e),gf(t.stateNode,t.type,e))}}function Dv(t){da?pa?pa.push(t):pa=[t]:da=t}function Uv(){if(da){var t=da,e=pa;if(pa=da=null,Om(t),e)for(t=0;t<e.length;t++)Om(e[t])}}function Fv(t,e){return t(e)}function Ov(){}var Gu=!1;function zv(t,e,n){if(Gu)return t(e,n);Gu=!0;try{return Fv(t,e,n)}finally{Gu=!1,(da!==null||pa!==null)&&(Ov(),Uv())}}function Co(t,e){var n=t.stateNode;if(n===null)return null;var i=Mu(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(_e(231,e,typeof n));return n}var vf=!1;if(dr)try{var Va={};Object.defineProperty(Va,"passive",{get:function(){vf=!0}}),window.addEventListener("test",Va,Va),window.removeEventListener("test",Va,Va)}catch{vf=!1}function ty(t,e,n,i,r,s,a,o,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(n,c)}catch(h){this.onError(h)}}var vo=!1,Dc=null,Uc=!1,_f=null,ny={onError:function(t){vo=!0,Dc=t}};function iy(t,e,n,i,r,s,a,o,l){vo=!1,Dc=null,ty.apply(ny,arguments)}function ry(t,e,n,i,r,s,a,o,l){if(iy.apply(this,arguments),vo){if(vo){var c=Dc;vo=!1,Dc=null}else throw Error(_e(198));Uc||(Uc=!0,_f=c)}}function Ps(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function kv(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function zm(t){if(Ps(t)!==t)throw Error(_e(188))}function sy(t){var e=t.alternate;if(!e){if(e=Ps(t),e===null)throw Error(_e(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return zm(r),t;if(s===i)return zm(r),e;s=s.sibling}throw Error(_e(188))}if(n.return!==i.return)n=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===n){a=!0,n=r,i=s;break}if(o===i){a=!0,i=r,n=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===n){a=!0,n=s,i=r;break}if(o===i){a=!0,i=s,n=r;break}o=o.sibling}if(!a)throw Error(_e(189))}}if(n.alternate!==i)throw Error(_e(190))}if(n.tag!==3)throw Error(_e(188));return n.stateNode.current===n?t:e}function Bv(t){return t=sy(t),t!==null?Hv(t):null}function Hv(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=Hv(t);if(e!==null)return e;t=t.sibling}return null}var Gv=si.unstable_scheduleCallback,km=si.unstable_cancelCallback,ay=si.unstable_shouldYield,oy=si.unstable_requestPaint,Ht=si.unstable_now,ly=si.unstable_getCurrentPriorityLevel,ip=si.unstable_ImmediatePriority,Vv=si.unstable_UserBlockingPriority,Fc=si.unstable_NormalPriority,cy=si.unstable_LowPriority,Wv=si.unstable_IdlePriority,gu=null,Yi=null;function uy(t){if(Yi&&typeof Yi.onCommitFiberRoot=="function")try{Yi.onCommitFiberRoot(gu,t,void 0,(t.current.flags&128)===128)}catch{}}var Di=Math.clz32?Math.clz32:dy,hy=Math.log,fy=Math.LN2;function dy(t){return t>>>=0,t===0?32:31-(hy(t)/fy|0)|0}var ml=64,gl=4194304;function co(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Oc(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,a=n&268435455;if(a!==0){var o=a&~r;o!==0?i=co(o):(s&=a,s!==0&&(i=co(s)))}else a=n&~r,a!==0?i=co(a):s!==0&&(i=co(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-Di(e),r=1<<n,i|=t[n],e&=~r;return i}function py(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function my(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var a=31-Di(s),o=1<<a,l=r[a];l===-1?(!(o&n)||o&i)&&(r[a]=py(o,e)):l<=e&&(t.expiredLanes|=o),s&=~o}}function xf(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Xv(){var t=ml;return ml<<=1,!(ml&4194240)&&(ml=64),t}function Vu(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function el(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-Di(e),t[e]=n}function gy(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-Di(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function rp(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Di(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var xt=0;function Yv(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var qv,sp,$v,Kv,Zv,Mf=!1,vl=[],kr=null,Br=null,Hr=null,Po=new Map,Lo=new Map,Pr=[],vy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Bm(t,e){switch(t){case"focusin":case"focusout":kr=null;break;case"dragenter":case"dragleave":Br=null;break;case"mouseover":case"mouseout":Hr=null;break;case"pointerover":case"pointerout":Po.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Lo.delete(e.pointerId)}}function Wa(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=nl(e),e!==null&&sp(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function _y(t,e,n,i,r){switch(e){case"focusin":return kr=Wa(kr,t,e,n,i,r),!0;case"dragenter":return Br=Wa(Br,t,e,n,i,r),!0;case"mouseover":return Hr=Wa(Hr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return Po.set(s,Wa(Po.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Lo.set(s,Wa(Lo.get(s)||null,t,e,n,i,r)),!0}return!1}function Qv(t){var e=ds(t.target);if(e!==null){var n=Ps(e);if(n!==null){if(e=n.tag,e===13){if(e=kv(n),e!==null){t.blockedOn=e,Zv(t.priority,function(){$v(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function hc(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=yf(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);mf=i,n.target.dispatchEvent(i),mf=null}else return e=nl(n),e!==null&&sp(e),t.blockedOn=n,!1;e.shift()}return!0}function Hm(t,e,n){hc(t)&&n.delete(e)}function xy(){Mf=!1,kr!==null&&hc(kr)&&(kr=null),Br!==null&&hc(Br)&&(Br=null),Hr!==null&&hc(Hr)&&(Hr=null),Po.forEach(Hm),Lo.forEach(Hm)}function Xa(t,e){t.blockedOn===e&&(t.blockedOn=null,Mf||(Mf=!0,si.unstable_scheduleCallback(si.unstable_NormalPriority,xy)))}function Io(t){function e(r){return Xa(r,t)}if(0<vl.length){Xa(vl[0],t);for(var n=1;n<vl.length;n++){var i=vl[n];i.blockedOn===t&&(i.blockedOn=null)}}for(kr!==null&&Xa(kr,t),Br!==null&&Xa(Br,t),Hr!==null&&Xa(Hr,t),Po.forEach(e),Lo.forEach(e),n=0;n<Pr.length;n++)i=Pr[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<Pr.length&&(n=Pr[0],n.blockedOn===null);)Qv(n),n.blockedOn===null&&Pr.shift()}var ma=vr.ReactCurrentBatchConfig,zc=!0;function My(t,e,n,i){var r=xt,s=ma.transition;ma.transition=null;try{xt=1,ap(t,e,n,i)}finally{xt=r,ma.transition=s}}function yy(t,e,n,i){var r=xt,s=ma.transition;ma.transition=null;try{xt=4,ap(t,e,n,i)}finally{xt=r,ma.transition=s}}function ap(t,e,n,i){if(zc){var r=yf(t,e,n,i);if(r===null)ju(t,e,i,kc,n),Bm(t,i);else if(_y(r,t,e,n,i))i.stopPropagation();else if(Bm(t,i),e&4&&-1<vy.indexOf(t)){for(;r!==null;){var s=nl(r);if(s!==null&&qv(s),s=yf(t,e,n,i),s===null&&ju(t,e,i,kc,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else ju(t,e,i,null,n)}}var kc=null;function yf(t,e,n,i){if(kc=null,t=np(i),t=ds(t),t!==null)if(e=Ps(t),e===null)t=null;else if(n=e.tag,n===13){if(t=kv(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return kc=t,null}function Jv(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(ly()){case ip:return 1;case Vv:return 4;case Fc:case cy:return 16;case Wv:return 536870912;default:return 16}default:return 16}}var Dr=null,op=null,fc=null;function jv(){if(fc)return fc;var t,e=op,n=e.length,i,r="value"in Dr?Dr.value:Dr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var a=n-t;for(i=1;i<=a&&e[n-i]===r[s-i];i++);return fc=r.slice(t,1<i?1-i:void 0)}function dc(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function _l(){return!0}function Gm(){return!1}function li(t){function e(n,i,r,s,a){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(n=t[o],this[o]=n?n(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?_l:Gm,this.isPropagationStopped=Gm,this}return kt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=_l)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=_l)},persist:function(){},isPersistent:_l}),e}var Da={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},lp=li(Da),tl=kt({},Da,{view:0,detail:0}),Sy=li(tl),Wu,Xu,Ya,vu=kt({},tl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:cp,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ya&&(Ya&&t.type==="mousemove"?(Wu=t.screenX-Ya.screenX,Xu=t.screenY-Ya.screenY):Xu=Wu=0,Ya=t),Wu)},movementY:function(t){return"movementY"in t?t.movementY:Xu}}),Vm=li(vu),wy=kt({},vu,{dataTransfer:0}),Ey=li(wy),Ty=kt({},tl,{relatedTarget:0}),Yu=li(Ty),Ay=kt({},Da,{animationName:0,elapsedTime:0,pseudoElement:0}),by=li(Ay),Ry=kt({},Da,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Cy=li(Ry),Py=kt({},Da,{data:0}),Wm=li(Py),Ly={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Iy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ny={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Dy(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=Ny[t])?!!e[t]:!1}function cp(){return Dy}var Uy=kt({},tl,{key:function(t){if(t.key){var e=Ly[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=dc(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Iy[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:cp,charCode:function(t){return t.type==="keypress"?dc(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?dc(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Fy=li(Uy),Oy=kt({},vu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Xm=li(Oy),zy=kt({},tl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:cp}),ky=li(zy),By=kt({},Da,{propertyName:0,elapsedTime:0,pseudoElement:0}),Hy=li(By),Gy=kt({},vu,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Vy=li(Gy),Wy=[9,13,27,32],up=dr&&"CompositionEvent"in window,_o=null;dr&&"documentMode"in document&&(_o=document.documentMode);var Xy=dr&&"TextEvent"in window&&!_o,e_=dr&&(!up||_o&&8<_o&&11>=_o),Ym=" ",qm=!1;function t_(t,e){switch(t){case"keyup":return Wy.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function n_(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ea=!1;function Yy(t,e){switch(t){case"compositionend":return n_(e);case"keypress":return e.which!==32?null:(qm=!0,Ym);case"textInput":return t=e.data,t===Ym&&qm?null:t;default:return null}}function qy(t,e){if(ea)return t==="compositionend"||!up&&t_(t,e)?(t=jv(),fc=op=Dr=null,ea=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return e_&&e.locale!=="ko"?null:e.data;default:return null}}var $y={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function $m(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!$y[t.type]:e==="textarea"}function i_(t,e,n,i){Dv(i),e=Bc(e,"onChange"),0<e.length&&(n=new lp("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var xo=null,No=null;function Ky(t){p_(t,0)}function _u(t){var e=ia(t);if(bv(e))return t}function Zy(t,e){if(t==="change")return e}var r_=!1;if(dr){var qu;if(dr){var $u="oninput"in document;if(!$u){var Km=document.createElement("div");Km.setAttribute("oninput","return;"),$u=typeof Km.oninput=="function"}qu=$u}else qu=!1;r_=qu&&(!document.documentMode||9<document.documentMode)}function Zm(){xo&&(xo.detachEvent("onpropertychange",s_),No=xo=null)}function s_(t){if(t.propertyName==="value"&&_u(No)){var e=[];i_(e,No,t,np(t)),zv(Ky,e)}}function Qy(t,e,n){t==="focusin"?(Zm(),xo=e,No=n,xo.attachEvent("onpropertychange",s_)):t==="focusout"&&Zm()}function Jy(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return _u(No)}function jy(t,e){if(t==="click")return _u(e)}function e1(t,e){if(t==="input"||t==="change")return _u(e)}function t1(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Fi=typeof Object.is=="function"?Object.is:t1;function Do(t,e){if(Fi(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!nf.call(e,r)||!Fi(t[r],e[r]))return!1}return!0}function Qm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Jm(t,e){var n=Qm(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Qm(n)}}function a_(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?a_(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function o_(){for(var t=window,e=Nc();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Nc(t.document)}return e}function hp(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function n1(t){var e=o_(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&a_(n.ownerDocument.documentElement,n)){if(i!==null&&hp(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=Jm(n,s);var a=Jm(n,i);r&&a&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==a.node||t.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var i1=dr&&"documentMode"in document&&11>=document.documentMode,ta=null,Sf=null,Mo=null,wf=!1;function jm(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;wf||ta==null||ta!==Nc(i)||(i=ta,"selectionStart"in i&&hp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Mo&&Do(Mo,i)||(Mo=i,i=Bc(Sf,"onSelect"),0<i.length&&(e=new lp("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=ta)))}function xl(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var na={animationend:xl("Animation","AnimationEnd"),animationiteration:xl("Animation","AnimationIteration"),animationstart:xl("Animation","AnimationStart"),transitionend:xl("Transition","TransitionEnd")},Ku={},l_={};dr&&(l_=document.createElement("div").style,"AnimationEvent"in window||(delete na.animationend.animation,delete na.animationiteration.animation,delete na.animationstart.animation),"TransitionEvent"in window||delete na.transitionend.transition);function xu(t){if(Ku[t])return Ku[t];if(!na[t])return t;var e=na[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in l_)return Ku[t]=e[n];return t}var c_=xu("animationend"),u_=xu("animationiteration"),h_=xu("animationstart"),f_=xu("transitionend"),d_=new Map,e0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Jr(t,e){d_.set(t,e),Cs(e,[t])}for(var Zu=0;Zu<e0.length;Zu++){var Qu=e0[Zu],r1=Qu.toLowerCase(),s1=Qu[0].toUpperCase()+Qu.slice(1);Jr(r1,"on"+s1)}Jr(c_,"onAnimationEnd");Jr(u_,"onAnimationIteration");Jr(h_,"onAnimationStart");Jr("dblclick","onDoubleClick");Jr("focusin","onFocus");Jr("focusout","onBlur");Jr(f_,"onTransitionEnd");Ma("onMouseEnter",["mouseout","mouseover"]);Ma("onMouseLeave",["mouseout","mouseover"]);Ma("onPointerEnter",["pointerout","pointerover"]);Ma("onPointerLeave",["pointerout","pointerover"]);Cs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Cs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Cs("onBeforeInput",["compositionend","keypress","textInput","paste"]);Cs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Cs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Cs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var uo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),a1=new Set("cancel close invalid load scroll toggle".split(" ").concat(uo));function t0(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,ry(i,e,void 0,t),t.currentTarget=null}function p_(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==s&&r.isPropagationStopped())break e;t0(r,o,c),s=l}else for(a=0;a<i.length;a++){if(o=i[a],l=o.instance,c=o.currentTarget,o=o.listener,l!==s&&r.isPropagationStopped())break e;t0(r,o,c),s=l}}}if(Uc)throw t=_f,Uc=!1,_f=null,t}function Ct(t,e){var n=e[Rf];n===void 0&&(n=e[Rf]=new Set);var i=t+"__bubble";n.has(i)||(m_(e,t,2,!1),n.add(i))}function Ju(t,e,n){var i=0;e&&(i|=4),m_(n,t,i,e)}var Ml="_reactListening"+Math.random().toString(36).slice(2);function Uo(t){if(!t[Ml]){t[Ml]=!0,Sv.forEach(function(n){n!=="selectionchange"&&(a1.has(n)||Ju(n,!1,t),Ju(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Ml]||(e[Ml]=!0,Ju("selectionchange",!1,e))}}function m_(t,e,n,i){switch(Jv(e)){case 1:var r=My;break;case 4:r=yy;break;default:r=ap}n=r.bind(null,e,n,t),r=void 0,!vf||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function ju(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var l=a.tag;if((l===3||l===4)&&(l=a.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;a=a.return}for(;o!==null;){if(a=ds(o),a===null)return;if(l=a.tag,l===5||l===6){i=s=a;continue e}o=o.parentNode}}i=i.return}zv(function(){var c=s,h=np(n),u=[];e:{var p=d_.get(t);if(p!==void 0){var d=lp,g=t;switch(t){case"keypress":if(dc(n)===0)break e;case"keydown":case"keyup":d=Fy;break;case"focusin":g="focus",d=Yu;break;case"focusout":g="blur",d=Yu;break;case"beforeblur":case"afterblur":d=Yu;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":d=Vm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":d=Ey;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":d=ky;break;case c_:case u_:case h_:d=by;break;case f_:d=Hy;break;case"scroll":d=Sy;break;case"wheel":d=Vy;break;case"copy":case"cut":case"paste":d=Cy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":d=Xm}var x=(e&4)!==0,v=!x&&t==="scroll",f=x?p!==null?p+"Capture":null:p;x=[];for(var m=c,y;m!==null;){y=m;var S=y.stateNode;if(y.tag===5&&S!==null&&(y=S,f!==null&&(S=Co(m,f),S!=null&&x.push(Fo(m,S,y)))),v)break;m=m.return}0<x.length&&(p=new d(p,g,null,n,h),u.push({event:p,listeners:x}))}}if(!(e&7)){e:{if(p=t==="mouseover"||t==="pointerover",d=t==="mouseout"||t==="pointerout",p&&n!==mf&&(g=n.relatedTarget||n.fromElement)&&(ds(g)||g[pr]))break e;if((d||p)&&(p=h.window===h?h:(p=h.ownerDocument)?p.defaultView||p.parentWindow:window,d?(g=n.relatedTarget||n.toElement,d=c,g=g?ds(g):null,g!==null&&(v=Ps(g),g!==v||g.tag!==5&&g.tag!==6)&&(g=null)):(d=null,g=c),d!==g)){if(x=Vm,S="onMouseLeave",f="onMouseEnter",m="mouse",(t==="pointerout"||t==="pointerover")&&(x=Xm,S="onPointerLeave",f="onPointerEnter",m="pointer"),v=d==null?p:ia(d),y=g==null?p:ia(g),p=new x(S,m+"leave",d,n,h),p.target=v,p.relatedTarget=y,S=null,ds(h)===c&&(x=new x(f,m+"enter",g,n,h),x.target=y,x.relatedTarget=v,S=x),v=S,d&&g)t:{for(x=d,f=g,m=0,y=x;y;y=Ns(y))m++;for(y=0,S=f;S;S=Ns(S))y++;for(;0<m-y;)x=Ns(x),m--;for(;0<y-m;)f=Ns(f),y--;for(;m--;){if(x===f||f!==null&&x===f.alternate)break t;x=Ns(x),f=Ns(f)}x=null}else x=null;d!==null&&n0(u,p,d,x,!1),g!==null&&v!==null&&n0(u,v,g,x,!0)}}e:{if(p=c?ia(c):window,d=p.nodeName&&p.nodeName.toLowerCase(),d==="select"||d==="input"&&p.type==="file")var E=Zy;else if($m(p))if(r_)E=e1;else{E=Jy;var w=Qy}else(d=p.nodeName)&&d.toLowerCase()==="input"&&(p.type==="checkbox"||p.type==="radio")&&(E=jy);if(E&&(E=E(t,c))){i_(u,E,n,h);break e}w&&w(t,p,c),t==="focusout"&&(w=p._wrapperState)&&w.controlled&&p.type==="number"&&uf(p,"number",p.value)}switch(w=c?ia(c):window,t){case"focusin":($m(w)||w.contentEditable==="true")&&(ta=w,Sf=c,Mo=null);break;case"focusout":Mo=Sf=ta=null;break;case"mousedown":wf=!0;break;case"contextmenu":case"mouseup":case"dragend":wf=!1,jm(u,n,h);break;case"selectionchange":if(i1)break;case"keydown":case"keyup":jm(u,n,h)}var _;if(up)e:{switch(t){case"compositionstart":var M="onCompositionStart";break e;case"compositionend":M="onCompositionEnd";break e;case"compositionupdate":M="onCompositionUpdate";break e}M=void 0}else ea?t_(t,n)&&(M="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(M="onCompositionStart");M&&(e_&&n.locale!=="ko"&&(ea||M!=="onCompositionStart"?M==="onCompositionEnd"&&ea&&(_=jv()):(Dr=h,op="value"in Dr?Dr.value:Dr.textContent,ea=!0)),w=Bc(c,M),0<w.length&&(M=new Wm(M,t,null,n,h),u.push({event:M,listeners:w}),_?M.data=_:(_=n_(n),_!==null&&(M.data=_)))),(_=Xy?Yy(t,n):qy(t,n))&&(c=Bc(c,"onBeforeInput"),0<c.length&&(h=new Wm("onBeforeInput","beforeinput",null,n,h),u.push({event:h,listeners:c}),h.data=_))}p_(u,e)})}function Fo(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Bc(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Co(t,n),s!=null&&i.unshift(Fo(t,s,r)),s=Co(t,e),s!=null&&i.push(Fo(t,s,r))),t=t.return}return i}function Ns(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function n0(t,e,n,i,r){for(var s=e._reactName,a=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(l!==null&&l===i)break;o.tag===5&&c!==null&&(o=c,r?(l=Co(n,s),l!=null&&a.unshift(Fo(n,l,o))):r||(l=Co(n,s),l!=null&&a.push(Fo(n,l,o)))),n=n.return}a.length!==0&&t.push({event:e,listeners:a})}var o1=/\r\n?/g,l1=/\u0000|\uFFFD/g;function i0(t){return(typeof t=="string"?t:""+t).replace(o1,`
`).replace(l1,"")}function yl(t,e,n){if(e=i0(e),i0(t)!==e&&n)throw Error(_e(425))}function Hc(){}var Ef=null,Tf=null;function Af(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var bf=typeof setTimeout=="function"?setTimeout:void 0,c1=typeof clearTimeout=="function"?clearTimeout:void 0,r0=typeof Promise=="function"?Promise:void 0,u1=typeof queueMicrotask=="function"?queueMicrotask:typeof r0<"u"?function(t){return r0.resolve(null).then(t).catch(h1)}:bf;function h1(t){setTimeout(function(){throw t})}function eh(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),Io(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);Io(e)}function Gr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function s0(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var Ua=Math.random().toString(36).slice(2),Wi="__reactFiber$"+Ua,Oo="__reactProps$"+Ua,pr="__reactContainer$"+Ua,Rf="__reactEvents$"+Ua,f1="__reactListeners$"+Ua,d1="__reactHandles$"+Ua;function ds(t){var e=t[Wi];if(e)return e;for(var n=t.parentNode;n;){if(e=n[pr]||n[Wi]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=s0(t);t!==null;){if(n=t[Wi])return n;t=s0(t)}return e}t=n,n=t.parentNode}return null}function nl(t){return t=t[Wi]||t[pr],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function ia(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(_e(33))}function Mu(t){return t[Oo]||null}var Cf=[],ra=-1;function jr(t){return{current:t}}function Lt(t){0>ra||(t.current=Cf[ra],Cf[ra]=null,ra--)}function bt(t,e){ra++,Cf[ra]=t.current,t.current=e}var Zr={},An=jr(Zr),Vn=jr(!1),ys=Zr;function ya(t,e){var n=t.type.contextTypes;if(!n)return Zr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function Wn(t){return t=t.childContextTypes,t!=null}function Gc(){Lt(Vn),Lt(An)}function a0(t,e,n){if(An.current!==Zr)throw Error(_e(168));bt(An,e),bt(Vn,n)}function g_(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(_e(108,QM(t)||"Unknown",r));return kt({},n,i)}function Vc(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Zr,ys=An.current,bt(An,t),bt(Vn,Vn.current),!0}function o0(t,e,n){var i=t.stateNode;if(!i)throw Error(_e(169));n?(t=g_(t,e,ys),i.__reactInternalMemoizedMergedChildContext=t,Lt(Vn),Lt(An),bt(An,t)):Lt(Vn),bt(Vn,n)}var ir=null,yu=!1,th=!1;function v_(t){ir===null?ir=[t]:ir.push(t)}function p1(t){yu=!0,v_(t)}function es(){if(!th&&ir!==null){th=!0;var t=0,e=xt;try{var n=ir;for(xt=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}ir=null,yu=!1}catch(r){throw ir!==null&&(ir=ir.slice(t+1)),Gv(ip,es),r}finally{xt=e,th=!1}}return null}var sa=[],aa=0,Wc=null,Xc=0,hi=[],fi=0,Ss=null,or=1,lr="";function hs(t,e){sa[aa++]=Xc,sa[aa++]=Wc,Wc=t,Xc=e}function __(t,e,n){hi[fi++]=or,hi[fi++]=lr,hi[fi++]=Ss,Ss=t;var i=or;t=lr;var r=32-Di(i)-1;i&=~(1<<r),n+=1;var s=32-Di(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,or=1<<32-Di(e)+r|n<<r|i,lr=s+t}else or=1<<s|n<<r|i,lr=t}function fp(t){t.return!==null&&(hs(t,1),__(t,1,0))}function dp(t){for(;t===Wc;)Wc=sa[--aa],sa[aa]=null,Xc=sa[--aa],sa[aa]=null;for(;t===Ss;)Ss=hi[--fi],hi[fi]=null,lr=hi[--fi],hi[fi]=null,or=hi[--fi],hi[fi]=null}var ri=null,ii=null,Nt=!1,Ci=null;function x_(t,e){var n=di(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function l0(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,ri=t,ii=Gr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,ri=t,ii=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=Ss!==null?{id:or,overflow:lr}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=di(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,ri=t,ii=null,!0):!1;default:return!1}}function Pf(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Lf(t){if(Nt){var e=ii;if(e){var n=e;if(!l0(t,e)){if(Pf(t))throw Error(_e(418));e=Gr(n.nextSibling);var i=ri;e&&l0(t,e)?x_(i,n):(t.flags=t.flags&-4097|2,Nt=!1,ri=t)}}else{if(Pf(t))throw Error(_e(418));t.flags=t.flags&-4097|2,Nt=!1,ri=t}}}function c0(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;ri=t}function Sl(t){if(t!==ri)return!1;if(!Nt)return c0(t),Nt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Af(t.type,t.memoizedProps)),e&&(e=ii)){if(Pf(t))throw M_(),Error(_e(418));for(;e;)x_(t,e),e=Gr(e.nextSibling)}if(c0(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(_e(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){ii=Gr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}ii=null}}else ii=ri?Gr(t.stateNode.nextSibling):null;return!0}function M_(){for(var t=ii;t;)t=Gr(t.nextSibling)}function Sa(){ii=ri=null,Nt=!1}function pp(t){Ci===null?Ci=[t]:Ci.push(t)}var m1=vr.ReactCurrentBatchConfig;function qa(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(_e(309));var i=n.stateNode}if(!i)throw Error(_e(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(a){var o=r.refs;a===null?delete o[s]:o[s]=a},e._stringRef=s,e)}if(typeof t!="string")throw Error(_e(284));if(!n._owner)throw Error(_e(290,t))}return t}function wl(t,e){throw t=Object.prototype.toString.call(e),Error(_e(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function u0(t){var e=t._init;return e(t._payload)}function y_(t){function e(f,m){if(t){var y=f.deletions;y===null?(f.deletions=[m],f.flags|=16):y.push(m)}}function n(f,m){if(!t)return null;for(;m!==null;)e(f,m),m=m.sibling;return null}function i(f,m){for(f=new Map;m!==null;)m.key!==null?f.set(m.key,m):f.set(m.index,m),m=m.sibling;return f}function r(f,m){return f=Yr(f,m),f.index=0,f.sibling=null,f}function s(f,m,y){return f.index=y,t?(y=f.alternate,y!==null?(y=y.index,y<m?(f.flags|=2,m):y):(f.flags|=2,m)):(f.flags|=1048576,m)}function a(f){return t&&f.alternate===null&&(f.flags|=2),f}function o(f,m,y,S){return m===null||m.tag!==6?(m=lh(y,f.mode,S),m.return=f,m):(m=r(m,y),m.return=f,m)}function l(f,m,y,S){var E=y.type;return E===js?h(f,m,y.props.children,S,y.key):m!==null&&(m.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Ar&&u0(E)===m.type)?(S=r(m,y.props),S.ref=qa(f,m,y),S.return=f,S):(S=Mc(y.type,y.key,y.props,null,f.mode,S),S.ref=qa(f,m,y),S.return=f,S)}function c(f,m,y,S){return m===null||m.tag!==4||m.stateNode.containerInfo!==y.containerInfo||m.stateNode.implementation!==y.implementation?(m=ch(y,f.mode,S),m.return=f,m):(m=r(m,y.children||[]),m.return=f,m)}function h(f,m,y,S,E){return m===null||m.tag!==7?(m=xs(y,f.mode,S,E),m.return=f,m):(m=r(m,y),m.return=f,m)}function u(f,m,y){if(typeof m=="string"&&m!==""||typeof m=="number")return m=lh(""+m,f.mode,y),m.return=f,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case fl:return y=Mc(m.type,m.key,m.props,null,f.mode,y),y.ref=qa(f,null,m),y.return=f,y;case Js:return m=ch(m,f.mode,y),m.return=f,m;case Ar:var S=m._init;return u(f,S(m._payload),y)}if(lo(m)||Ga(m))return m=xs(m,f.mode,y,null),m.return=f,m;wl(f,m)}return null}function p(f,m,y,S){var E=m!==null?m.key:null;if(typeof y=="string"&&y!==""||typeof y=="number")return E!==null?null:o(f,m,""+y,S);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case fl:return y.key===E?l(f,m,y,S):null;case Js:return y.key===E?c(f,m,y,S):null;case Ar:return E=y._init,p(f,m,E(y._payload),S)}if(lo(y)||Ga(y))return E!==null?null:h(f,m,y,S,null);wl(f,y)}return null}function d(f,m,y,S,E){if(typeof S=="string"&&S!==""||typeof S=="number")return f=f.get(y)||null,o(m,f,""+S,E);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case fl:return f=f.get(S.key===null?y:S.key)||null,l(m,f,S,E);case Js:return f=f.get(S.key===null?y:S.key)||null,c(m,f,S,E);case Ar:var w=S._init;return d(f,m,y,w(S._payload),E)}if(lo(S)||Ga(S))return f=f.get(y)||null,h(m,f,S,E,null);wl(m,S)}return null}function g(f,m,y,S){for(var E=null,w=null,_=m,M=m=0,R=null;_!==null&&M<y.length;M++){_.index>M?(R=_,_=null):R=_.sibling;var b=p(f,_,y[M],S);if(b===null){_===null&&(_=R);break}t&&_&&b.alternate===null&&e(f,_),m=s(b,m,M),w===null?E=b:w.sibling=b,w=b,_=R}if(M===y.length)return n(f,_),Nt&&hs(f,M),E;if(_===null){for(;M<y.length;M++)_=u(f,y[M],S),_!==null&&(m=s(_,m,M),w===null?E=_:w.sibling=_,w=_);return Nt&&hs(f,M),E}for(_=i(f,_);M<y.length;M++)R=d(_,f,M,y[M],S),R!==null&&(t&&R.alternate!==null&&_.delete(R.key===null?M:R.key),m=s(R,m,M),w===null?E=R:w.sibling=R,w=R);return t&&_.forEach(function(C){return e(f,C)}),Nt&&hs(f,M),E}function x(f,m,y,S){var E=Ga(y);if(typeof E!="function")throw Error(_e(150));if(y=E.call(y),y==null)throw Error(_e(151));for(var w=E=null,_=m,M=m=0,R=null,b=y.next();_!==null&&!b.done;M++,b=y.next()){_.index>M?(R=_,_=null):R=_.sibling;var C=p(f,_,b.value,S);if(C===null){_===null&&(_=R);break}t&&_&&C.alternate===null&&e(f,_),m=s(C,m,M),w===null?E=C:w.sibling=C,w=C,_=R}if(b.done)return n(f,_),Nt&&hs(f,M),E;if(_===null){for(;!b.done;M++,b=y.next())b=u(f,b.value,S),b!==null&&(m=s(b,m,M),w===null?E=b:w.sibling=b,w=b);return Nt&&hs(f,M),E}for(_=i(f,_);!b.done;M++,b=y.next())b=d(_,f,M,b.value,S),b!==null&&(t&&b.alternate!==null&&_.delete(b.key===null?M:b.key),m=s(b,m,M),w===null?E=b:w.sibling=b,w=b);return t&&_.forEach(function(I){return e(f,I)}),Nt&&hs(f,M),E}function v(f,m,y,S){if(typeof y=="object"&&y!==null&&y.type===js&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case fl:e:{for(var E=y.key,w=m;w!==null;){if(w.key===E){if(E=y.type,E===js){if(w.tag===7){n(f,w.sibling),m=r(w,y.props.children),m.return=f,f=m;break e}}else if(w.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Ar&&u0(E)===w.type){n(f,w.sibling),m=r(w,y.props),m.ref=qa(f,w,y),m.return=f,f=m;break e}n(f,w);break}else e(f,w);w=w.sibling}y.type===js?(m=xs(y.props.children,f.mode,S,y.key),m.return=f,f=m):(S=Mc(y.type,y.key,y.props,null,f.mode,S),S.ref=qa(f,m,y),S.return=f,f=S)}return a(f);case Js:e:{for(w=y.key;m!==null;){if(m.key===w)if(m.tag===4&&m.stateNode.containerInfo===y.containerInfo&&m.stateNode.implementation===y.implementation){n(f,m.sibling),m=r(m,y.children||[]),m.return=f,f=m;break e}else{n(f,m);break}else e(f,m);m=m.sibling}m=ch(y,f.mode,S),m.return=f,f=m}return a(f);case Ar:return w=y._init,v(f,m,w(y._payload),S)}if(lo(y))return g(f,m,y,S);if(Ga(y))return x(f,m,y,S);wl(f,y)}return typeof y=="string"&&y!==""||typeof y=="number"?(y=""+y,m!==null&&m.tag===6?(n(f,m.sibling),m=r(m,y),m.return=f,f=m):(n(f,m),m=lh(y,f.mode,S),m.return=f,f=m),a(f)):n(f,m)}return v}var wa=y_(!0),S_=y_(!1),Yc=jr(null),qc=null,oa=null,mp=null;function gp(){mp=oa=qc=null}function vp(t){var e=Yc.current;Lt(Yc),t._currentValue=e}function If(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function ga(t,e){qc=t,mp=oa=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(Bn=!0),t.firstContext=null)}function gi(t){var e=t._currentValue;if(mp!==t)if(t={context:t,memoizedValue:e,next:null},oa===null){if(qc===null)throw Error(_e(308));oa=t,qc.dependencies={lanes:0,firstContext:t}}else oa=oa.next=t;return e}var ps=null;function _p(t){ps===null?ps=[t]:ps.push(t)}function w_(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,_p(e)):(n.next=r.next,r.next=n),e.interleaved=n,mr(t,i)}function mr(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var br=!1;function xp(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function E_(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function ur(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Vr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,mt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,mr(t,n)}return r=i.interleaved,r===null?(e.next=e,_p(i)):(e.next=r.next,r.next=e),i.interleaved=e,mr(t,n)}function pc(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,rp(t,n)}}function h0(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var a={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=a:s=s.next=a,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function $c(t,e,n,i){var r=t.updateQueue;br=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var l=o,c=l.next;l.next=null,a===null?s=c:a.next=c,a=l;var h=t.alternate;h!==null&&(h=h.updateQueue,o=h.lastBaseUpdate,o!==a&&(o===null?h.firstBaseUpdate=c:o.next=c,h.lastBaseUpdate=l))}if(s!==null){var u=r.baseState;a=0,h=c=l=null,o=s;do{var p=o.lane,d=o.eventTime;if((i&p)===p){h!==null&&(h=h.next={eventTime:d,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var g=t,x=o;switch(p=e,d=n,x.tag){case 1:if(g=x.payload,typeof g=="function"){u=g.call(d,u,p);break e}u=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=x.payload,p=typeof g=="function"?g.call(d,u,p):g,p==null)break e;u=kt({},u,p);break e;case 2:br=!0}}o.callback!==null&&o.lane!==0&&(t.flags|=64,p=r.effects,p===null?r.effects=[o]:p.push(o))}else d={eventTime:d,lane:p,tag:o.tag,payload:o.payload,callback:o.callback,next:null},h===null?(c=h=d,l=u):h=h.next=d,a|=p;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;p=o,o=p.next,p.next=null,r.lastBaseUpdate=p,r.shared.pending=null}}while(!0);if(h===null&&(l=u),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=h,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Es|=a,t.lanes=a,t.memoizedState=u}}function f0(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(_e(191,r));r.call(i)}}}var il={},qi=jr(il),zo=jr(il),ko=jr(il);function ms(t){if(t===il)throw Error(_e(174));return t}function Mp(t,e){switch(bt(ko,e),bt(zo,t),bt(qi,il),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:ff(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=ff(e,t)}Lt(qi),bt(qi,e)}function Ea(){Lt(qi),Lt(zo),Lt(ko)}function T_(t){ms(ko.current);var e=ms(qi.current),n=ff(e,t.type);e!==n&&(bt(zo,t),bt(qi,n))}function yp(t){zo.current===t&&(Lt(qi),Lt(zo))}var Ut=jr(0);function Kc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var nh=[];function Sp(){for(var t=0;t<nh.length;t++)nh[t]._workInProgressVersionPrimary=null;nh.length=0}var mc=vr.ReactCurrentDispatcher,ih=vr.ReactCurrentBatchConfig,ws=0,zt=null,Qt=null,on=null,Zc=!1,yo=!1,Bo=0,g1=0;function Mn(){throw Error(_e(321))}function wp(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Fi(t[n],e[n]))return!1;return!0}function Ep(t,e,n,i,r,s){if(ws=s,zt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,mc.current=t===null||t.memoizedState===null?M1:y1,t=n(i,r),yo){s=0;do{if(yo=!1,Bo=0,25<=s)throw Error(_e(301));s+=1,on=Qt=null,e.updateQueue=null,mc.current=S1,t=n(i,r)}while(yo)}if(mc.current=Qc,e=Qt!==null&&Qt.next!==null,ws=0,on=Qt=zt=null,Zc=!1,e)throw Error(_e(300));return t}function Tp(){var t=Bo!==0;return Bo=0,t}function Hi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return on===null?zt.memoizedState=on=t:on=on.next=t,on}function vi(){if(Qt===null){var t=zt.alternate;t=t!==null?t.memoizedState:null}else t=Qt.next;var e=on===null?zt.memoizedState:on.next;if(e!==null)on=e,Qt=t;else{if(t===null)throw Error(_e(310));Qt=t,t={memoizedState:Qt.memoizedState,baseState:Qt.baseState,baseQueue:Qt.baseQueue,queue:Qt.queue,next:null},on===null?zt.memoizedState=on=t:on=on.next=t}return on}function Ho(t,e){return typeof e=="function"?e(t):e}function rh(t){var e=vi(),n=e.queue;if(n===null)throw Error(_e(311));n.lastRenderedReducer=t;var i=Qt,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var o=a=null,l=null,c=s;do{var h=c.lane;if((ws&h)===h)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:t(i,c.action);else{var u={lane:h,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(o=l=u,a=i):l=l.next=u,zt.lanes|=h,Es|=h}c=c.next}while(c!==null&&c!==s);l===null?a=i:l.next=o,Fi(i,e.memoizedState)||(Bn=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,zt.lanes|=s,Es|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function sh(t){var e=vi(),n=e.queue;if(n===null)throw Error(_e(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var a=r=r.next;do s=t(s,a.action),a=a.next;while(a!==r);Fi(s,e.memoizedState)||(Bn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function A_(){}function b_(t,e){var n=zt,i=vi(),r=e(),s=!Fi(i.memoizedState,r);if(s&&(i.memoizedState=r,Bn=!0),i=i.queue,Ap(P_.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||on!==null&&on.memoizedState.tag&1){if(n.flags|=2048,Go(9,C_.bind(null,n,i,r,e),void 0,null),cn===null)throw Error(_e(349));ws&30||R_(n,e,r)}return r}function R_(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=zt.updateQueue,e===null?(e={lastEffect:null,stores:null},zt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function C_(t,e,n,i){e.value=n,e.getSnapshot=i,L_(e)&&I_(t)}function P_(t,e,n){return n(function(){L_(e)&&I_(t)})}function L_(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Fi(t,n)}catch{return!0}}function I_(t){var e=mr(t,1);e!==null&&Ui(e,t,1,-1)}function d0(t){var e=Hi();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ho,lastRenderedState:t},e.queue=t,t=t.dispatch=x1.bind(null,zt,t),[e.memoizedState,t]}function Go(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=zt.updateQueue,e===null?(e={lastEffect:null,stores:null},zt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function N_(){return vi().memoizedState}function gc(t,e,n,i){var r=Hi();zt.flags|=t,r.memoizedState=Go(1|e,n,void 0,i===void 0?null:i)}function Su(t,e,n,i){var r=vi();i=i===void 0?null:i;var s=void 0;if(Qt!==null){var a=Qt.memoizedState;if(s=a.destroy,i!==null&&wp(i,a.deps)){r.memoizedState=Go(e,n,s,i);return}}zt.flags|=t,r.memoizedState=Go(1|e,n,s,i)}function p0(t,e){return gc(8390656,8,t,e)}function Ap(t,e){return Su(2048,8,t,e)}function D_(t,e){return Su(4,2,t,e)}function U_(t,e){return Su(4,4,t,e)}function F_(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function O_(t,e,n){return n=n!=null?n.concat([t]):null,Su(4,4,F_.bind(null,e,t),n)}function bp(){}function z_(t,e){var n=vi();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&wp(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function k_(t,e){var n=vi();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&wp(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function B_(t,e,n){return ws&21?(Fi(n,e)||(n=Xv(),zt.lanes|=n,Es|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,Bn=!0),t.memoizedState=n)}function v1(t,e){var n=xt;xt=n!==0&&4>n?n:4,t(!0);var i=ih.transition;ih.transition={};try{t(!1),e()}finally{xt=n,ih.transition=i}}function H_(){return vi().memoizedState}function _1(t,e,n){var i=Xr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},G_(t))V_(e,n);else if(n=w_(t,e,n,i),n!==null){var r=In();Ui(n,t,i,r),W_(n,e,i)}}function x1(t,e,n){var i=Xr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(G_(t))V_(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,o=s(a,n);if(r.hasEagerState=!0,r.eagerState=o,Fi(o,a)){var l=e.interleaved;l===null?(r.next=r,_p(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=w_(t,e,r,i),n!==null&&(r=In(),Ui(n,t,i,r),W_(n,e,i))}}function G_(t){var e=t.alternate;return t===zt||e!==null&&e===zt}function V_(t,e){yo=Zc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function W_(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,rp(t,n)}}var Qc={readContext:gi,useCallback:Mn,useContext:Mn,useEffect:Mn,useImperativeHandle:Mn,useInsertionEffect:Mn,useLayoutEffect:Mn,useMemo:Mn,useReducer:Mn,useRef:Mn,useState:Mn,useDebugValue:Mn,useDeferredValue:Mn,useTransition:Mn,useMutableSource:Mn,useSyncExternalStore:Mn,useId:Mn,unstable_isNewReconciler:!1},M1={readContext:gi,useCallback:function(t,e){return Hi().memoizedState=[t,e===void 0?null:e],t},useContext:gi,useEffect:p0,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,gc(4194308,4,F_.bind(null,e,t),n)},useLayoutEffect:function(t,e){return gc(4194308,4,t,e)},useInsertionEffect:function(t,e){return gc(4,2,t,e)},useMemo:function(t,e){var n=Hi();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=Hi();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=_1.bind(null,zt,t),[i.memoizedState,t]},useRef:function(t){var e=Hi();return t={current:t},e.memoizedState=t},useState:d0,useDebugValue:bp,useDeferredValue:function(t){return Hi().memoizedState=t},useTransition:function(){var t=d0(!1),e=t[0];return t=v1.bind(null,t[1]),Hi().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=zt,r=Hi();if(Nt){if(n===void 0)throw Error(_e(407));n=n()}else{if(n=e(),cn===null)throw Error(_e(349));ws&30||R_(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,p0(P_.bind(null,i,s,t),[t]),i.flags|=2048,Go(9,C_.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=Hi(),e=cn.identifierPrefix;if(Nt){var n=lr,i=or;n=(i&~(1<<32-Di(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=Bo++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=g1++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},y1={readContext:gi,useCallback:z_,useContext:gi,useEffect:Ap,useImperativeHandle:O_,useInsertionEffect:D_,useLayoutEffect:U_,useMemo:k_,useReducer:rh,useRef:N_,useState:function(){return rh(Ho)},useDebugValue:bp,useDeferredValue:function(t){var e=vi();return B_(e,Qt.memoizedState,t)},useTransition:function(){var t=rh(Ho)[0],e=vi().memoizedState;return[t,e]},useMutableSource:A_,useSyncExternalStore:b_,useId:H_,unstable_isNewReconciler:!1},S1={readContext:gi,useCallback:z_,useContext:gi,useEffect:Ap,useImperativeHandle:O_,useInsertionEffect:D_,useLayoutEffect:U_,useMemo:k_,useReducer:sh,useRef:N_,useState:function(){return sh(Ho)},useDebugValue:bp,useDeferredValue:function(t){var e=vi();return Qt===null?e.memoizedState=t:B_(e,Qt.memoizedState,t)},useTransition:function(){var t=sh(Ho)[0],e=vi().memoizedState;return[t,e]},useMutableSource:A_,useSyncExternalStore:b_,useId:H_,unstable_isNewReconciler:!1};function bi(t,e){if(t&&t.defaultProps){e=kt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Nf(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:kt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var wu={isMounted:function(t){return(t=t._reactInternals)?Ps(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=In(),r=Xr(t),s=ur(i,r);s.payload=e,n!=null&&(s.callback=n),e=Vr(t,s,r),e!==null&&(Ui(e,t,r,i),pc(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=In(),r=Xr(t),s=ur(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=Vr(t,s,r),e!==null&&(Ui(e,t,r,i),pc(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=In(),i=Xr(t),r=ur(n,i);r.tag=2,e!=null&&(r.callback=e),e=Vr(t,r,i),e!==null&&(Ui(e,t,i,n),pc(e,t,i))}};function m0(t,e,n,i,r,s,a){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!Do(n,i)||!Do(r,s):!0}function X_(t,e,n){var i=!1,r=Zr,s=e.contextType;return typeof s=="object"&&s!==null?s=gi(s):(r=Wn(e)?ys:An.current,i=e.contextTypes,s=(i=i!=null)?ya(t,r):Zr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=wu,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function g0(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&wu.enqueueReplaceState(e,e.state,null)}function Df(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},xp(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=gi(s):(s=Wn(e)?ys:An.current,r.context=ya(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Nf(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&wu.enqueueReplaceState(r,r.state,null),$c(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function Ta(t,e){try{var n="",i=e;do n+=ZM(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function ah(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function Uf(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var w1=typeof WeakMap=="function"?WeakMap:Map;function Y_(t,e,n){n=ur(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){jc||(jc=!0,Xf=i),Uf(t,e)},n}function q_(t,e,n){n=ur(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){Uf(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){Uf(t,e),typeof i!="function"&&(Wr===null?Wr=new Set([this]):Wr.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),n}function v0(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new w1;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=O1.bind(null,t,e,n),e.then(t,t))}function _0(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function x0(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=ur(-1,1),e.tag=2,Vr(n,e,1))),n.lanes|=1),t)}var E1=vr.ReactCurrentOwner,Bn=!1;function Ln(t,e,n,i){e.child=t===null?S_(e,null,n,i):wa(e,t.child,n,i)}function M0(t,e,n,i,r){n=n.render;var s=e.ref;return ga(e,r),i=Ep(t,e,n,i,s,r),n=Tp(),t!==null&&!Bn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,gr(t,e,r)):(Nt&&n&&fp(e),e.flags|=1,Ln(t,e,i,r),e.child)}function y0(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!Up(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,$_(t,e,s,i,r)):(t=Mc(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var a=s.memoizedProps;if(n=n.compare,n=n!==null?n:Do,n(a,i)&&t.ref===e.ref)return gr(t,e,r)}return e.flags|=1,t=Yr(s,i),t.ref=e.ref,t.return=e,e.child=t}function $_(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(Do(s,i)&&t.ref===e.ref)if(Bn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(Bn=!0);else return e.lanes=t.lanes,gr(t,e,r)}return Ff(t,e,n,i,r)}function K_(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},bt(ca,jn),jn|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,bt(ca,jn),jn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,bt(ca,jn),jn|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,bt(ca,jn),jn|=i;return Ln(t,e,r,n),e.child}function Z_(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Ff(t,e,n,i,r){var s=Wn(n)?ys:An.current;return s=ya(e,s),ga(e,r),n=Ep(t,e,n,i,s,r),i=Tp(),t!==null&&!Bn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,gr(t,e,r)):(Nt&&i&&fp(e),e.flags|=1,Ln(t,e,n,r),e.child)}function S0(t,e,n,i,r){if(Wn(n)){var s=!0;Vc(e)}else s=!1;if(ga(e,r),e.stateNode===null)vc(t,e),X_(e,n,i),Df(e,n,i,r),i=!0;else if(t===null){var a=e.stateNode,o=e.memoizedProps;a.props=o;var l=a.context,c=n.contextType;typeof c=="object"&&c!==null?c=gi(c):(c=Wn(n)?ys:An.current,c=ya(e,c));var h=n.getDerivedStateFromProps,u=typeof h=="function"||typeof a.getSnapshotBeforeUpdate=="function";u||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==i||l!==c)&&g0(e,a,i,c),br=!1;var p=e.memoizedState;a.state=p,$c(e,i,a,r),l=e.memoizedState,o!==i||p!==l||Vn.current||br?(typeof h=="function"&&(Nf(e,n,h,i),l=e.memoizedState),(o=br||m0(e,n,o,i,p,l,c))?(u||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),a.props=i,a.state=l,a.context=c,i=o):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,E_(t,e),o=e.memoizedProps,c=e.type===e.elementType?o:bi(e.type,o),a.props=c,u=e.pendingProps,p=a.context,l=n.contextType,typeof l=="object"&&l!==null?l=gi(l):(l=Wn(n)?ys:An.current,l=ya(e,l));var d=n.getDerivedStateFromProps;(h=typeof d=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==u||p!==l)&&g0(e,a,i,l),br=!1,p=e.memoizedState,a.state=p,$c(e,i,a,r);var g=e.memoizedState;o!==u||p!==g||Vn.current||br?(typeof d=="function"&&(Nf(e,n,d,i),g=e.memoizedState),(c=br||m0(e,n,c,i,p,g,l)||!1)?(h||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,g,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,g,l)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&p===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&p===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=g),a.props=i,a.state=g,a.context=l,i=c):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&p===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&p===t.memoizedState||(e.flags|=1024),i=!1)}return Of(t,e,n,i,s,r)}function Of(t,e,n,i,r,s){Z_(t,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&o0(e,n,!1),gr(t,e,s);i=e.stateNode,E1.current=e;var o=a&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&a?(e.child=wa(e,t.child,null,s),e.child=wa(e,null,o,s)):Ln(t,e,o,s),e.memoizedState=i.state,r&&o0(e,n,!0),e.child}function Q_(t){var e=t.stateNode;e.pendingContext?a0(t,e.pendingContext,e.pendingContext!==e.context):e.context&&a0(t,e.context,!1),Mp(t,e.containerInfo)}function w0(t,e,n,i,r){return Sa(),pp(r),e.flags|=256,Ln(t,e,n,i),e.child}var zf={dehydrated:null,treeContext:null,retryLane:0};function kf(t){return{baseLanes:t,cachePool:null,transitions:null}}function J_(t,e,n){var i=e.pendingProps,r=Ut.current,s=!1,a=(e.flags&128)!==0,o;if((o=a)||(o=t!==null&&t.memoizedState===null?!1:(r&2)!==0),o?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),bt(Ut,r&1),t===null)return Lf(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,t=i.fallback,s?(i=e.mode,s=e.child,a={mode:"hidden",children:a},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=a):s=Au(a,i,0,null),t=xs(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=kf(n),e.memoizedState=zf,t):Rp(e,a));if(r=t.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return T1(t,e,a,i,o,r,n);if(s){s=i.fallback,a=e.mode,r=t.child,o=r.sibling;var l={mode:"hidden",children:i.children};return!(a&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Yr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),o!==null?s=Yr(o,s):(s=xs(s,a,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,a=t.child.memoizedState,a=a===null?kf(n):{baseLanes:a.baseLanes|n,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=t.childLanes&~n,e.memoizedState=zf,i}return s=t.child,t=s.sibling,i=Yr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Rp(t,e){return e=Au({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function El(t,e,n,i){return i!==null&&pp(i),wa(e,t.child,null,n),t=Rp(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function T1(t,e,n,i,r,s,a){if(n)return e.flags&256?(e.flags&=-257,i=ah(Error(_e(422))),El(t,e,a,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Au({mode:"visible",children:i.children},r,0,null),s=xs(s,r,a,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&wa(e,t.child,null,a),e.child.memoizedState=kf(a),e.memoizedState=zf,s);if(!(e.mode&1))return El(t,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var o=i.dgst;return i=o,s=Error(_e(419)),i=ah(s,i,void 0),El(t,e,a,i)}if(o=(a&t.childLanes)!==0,Bn||o){if(i=cn,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|a)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,mr(t,r),Ui(i,t,r,-1))}return Dp(),i=ah(Error(_e(421))),El(t,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=z1.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,ii=Gr(r.nextSibling),ri=e,Nt=!0,Ci=null,t!==null&&(hi[fi++]=or,hi[fi++]=lr,hi[fi++]=Ss,or=t.id,lr=t.overflow,Ss=e),e=Rp(e,i.children),e.flags|=4096,e)}function E0(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),If(t.return,e,n)}function oh(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function j_(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Ln(t,e,i.children,n),i=Ut.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&E0(t,n,e);else if(t.tag===19)E0(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(bt(Ut,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&Kc(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),oh(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Kc(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}oh(e,!0,n,null,s);break;case"together":oh(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function vc(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function gr(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Es|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(_e(153));if(e.child!==null){for(t=e.child,n=Yr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Yr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function A1(t,e,n){switch(e.tag){case 3:Q_(e),Sa();break;case 5:T_(e);break;case 1:Wn(e.type)&&Vc(e);break;case 4:Mp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;bt(Yc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(bt(Ut,Ut.current&1),e.flags|=128,null):n&e.child.childLanes?J_(t,e,n):(bt(Ut,Ut.current&1),t=gr(t,e,n),t!==null?t.sibling:null);bt(Ut,Ut.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return j_(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),bt(Ut,Ut.current),i)break;return null;case 22:case 23:return e.lanes=0,K_(t,e,n)}return gr(t,e,n)}var ex,Bf,tx,nx;ex=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Bf=function(){};tx=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,ms(qi.current);var s=null;switch(n){case"input":r=lf(t,r),i=lf(t,i),s=[];break;case"select":r=kt({},r,{value:void 0}),i=kt({},i,{value:void 0}),s=[];break;case"textarea":r=hf(t,r),i=hf(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=Hc)}df(n,i);var a;n=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var o=r[c];for(a in o)o.hasOwnProperty(a)&&(n||(n={}),n[a]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(bo.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(o=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==o&&(l!=null||o!=null))if(c==="style")if(o){for(a in o)!o.hasOwnProperty(a)||l&&l.hasOwnProperty(a)||(n||(n={}),n[a]="");for(a in l)l.hasOwnProperty(a)&&o[a]!==l[a]&&(n||(n={}),n[a]=l[a])}else n||(s||(s=[]),s.push(c,n)),n=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,o=o?o.__html:void 0,l!=null&&o!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(bo.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&Ct("scroll",t),s||o===l||(s=[])):(s=s||[]).push(c,l))}n&&(s=s||[]).push("style",n);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};nx=function(t,e,n,i){n!==i&&(e.flags|=4)};function $a(t,e){if(!Nt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function yn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function b1(t,e,n){var i=e.pendingProps;switch(dp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return yn(e),null;case 1:return Wn(e.type)&&Gc(),yn(e),null;case 3:return i=e.stateNode,Ea(),Lt(Vn),Lt(An),Sp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(Sl(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Ci!==null&&($f(Ci),Ci=null))),Bf(t,e),yn(e),null;case 5:yp(e);var r=ms(ko.current);if(n=e.type,t!==null&&e.stateNode!=null)tx(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(_e(166));return yn(e),null}if(t=ms(qi.current),Sl(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[Wi]=e,i[Oo]=s,t=(e.mode&1)!==0,n){case"dialog":Ct("cancel",i),Ct("close",i);break;case"iframe":case"object":case"embed":Ct("load",i);break;case"video":case"audio":for(r=0;r<uo.length;r++)Ct(uo[r],i);break;case"source":Ct("error",i);break;case"img":case"image":case"link":Ct("error",i),Ct("load",i);break;case"details":Ct("toggle",i);break;case"input":Nm(i,s),Ct("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Ct("invalid",i);break;case"textarea":Um(i,s),Ct("invalid",i)}df(n,s),r=null;for(var a in s)if(s.hasOwnProperty(a)){var o=s[a];a==="children"?typeof o=="string"?i.textContent!==o&&(s.suppressHydrationWarning!==!0&&yl(i.textContent,o,t),r=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(s.suppressHydrationWarning!==!0&&yl(i.textContent,o,t),r=["children",""+o]):bo.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&Ct("scroll",i)}switch(n){case"input":dl(i),Dm(i,s,!0);break;case"textarea":dl(i),Fm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Hc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Pv(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=a.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=a.createElement(n,{is:i.is}):(t=a.createElement(n),n==="select"&&(a=t,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):t=a.createElementNS(t,n),t[Wi]=e,t[Oo]=i,ex(t,e,!1,!1),e.stateNode=t;e:{switch(a=pf(n,i),n){case"dialog":Ct("cancel",t),Ct("close",t),r=i;break;case"iframe":case"object":case"embed":Ct("load",t),r=i;break;case"video":case"audio":for(r=0;r<uo.length;r++)Ct(uo[r],t);r=i;break;case"source":Ct("error",t),r=i;break;case"img":case"image":case"link":Ct("error",t),Ct("load",t),r=i;break;case"details":Ct("toggle",t),r=i;break;case"input":Nm(t,i),r=lf(t,i),Ct("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=kt({},i,{value:void 0}),Ct("invalid",t);break;case"textarea":Um(t,i),r=hf(t,i),Ct("invalid",t);break;default:r=i}df(n,r),o=r;for(s in o)if(o.hasOwnProperty(s)){var l=o[s];s==="style"?Nv(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Lv(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&Ro(t,l):typeof l=="number"&&Ro(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(bo.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Ct("scroll",t):l!=null&&Jd(t,s,l,a))}switch(n){case"input":dl(t),Dm(t,i,!1);break;case"textarea":dl(t),Fm(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Kr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?fa(t,!!i.multiple,s,!1):i.defaultValue!=null&&fa(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=Hc)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return yn(e),null;case 6:if(t&&e.stateNode!=null)nx(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(_e(166));if(n=ms(ko.current),ms(qi.current),Sl(e)){if(i=e.stateNode,n=e.memoizedProps,i[Wi]=e,(s=i.nodeValue!==n)&&(t=ri,t!==null))switch(t.tag){case 3:yl(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&yl(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Wi]=e,e.stateNode=i}return yn(e),null;case 13:if(Lt(Ut),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Nt&&ii!==null&&e.mode&1&&!(e.flags&128))M_(),Sa(),e.flags|=98560,s=!1;else if(s=Sl(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(_e(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(_e(317));s[Wi]=e}else Sa(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;yn(e),s=!1}else Ci!==null&&($f(Ci),Ci=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||Ut.current&1?tn===0&&(tn=3):Dp())),e.updateQueue!==null&&(e.flags|=4),yn(e),null);case 4:return Ea(),Bf(t,e),t===null&&Uo(e.stateNode.containerInfo),yn(e),null;case 10:return vp(e.type._context),yn(e),null;case 17:return Wn(e.type)&&Gc(),yn(e),null;case 19:if(Lt(Ut),s=e.memoizedState,s===null)return yn(e),null;if(i=(e.flags&128)!==0,a=s.rendering,a===null)if(i)$a(s,!1);else{if(tn!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(a=Kc(t),a!==null){for(e.flags|=128,$a(s,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,t=a.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return bt(Ut,Ut.current&1|2),e.child}t=t.sibling}s.tail!==null&&Ht()>Aa&&(e.flags|=128,i=!0,$a(s,!1),e.lanes=4194304)}else{if(!i)if(t=Kc(a),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),$a(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!Nt)return yn(e),null}else 2*Ht()-s.renderingStartTime>Aa&&n!==1073741824&&(e.flags|=128,i=!0,$a(s,!1),e.lanes=4194304);s.isBackwards?(a.sibling=e.child,e.child=a):(n=s.last,n!==null?n.sibling=a:e.child=a,s.last=a)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Ht(),e.sibling=null,n=Ut.current,bt(Ut,i?n&1|2:n&1),e):(yn(e),null);case 22:case 23:return Np(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?jn&1073741824&&(yn(e),e.subtreeFlags&6&&(e.flags|=8192)):yn(e),null;case 24:return null;case 25:return null}throw Error(_e(156,e.tag))}function R1(t,e){switch(dp(e),e.tag){case 1:return Wn(e.type)&&Gc(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Ea(),Lt(Vn),Lt(An),Sp(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return yp(e),null;case 13:if(Lt(Ut),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(_e(340));Sa()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Lt(Ut),null;case 4:return Ea(),null;case 10:return vp(e.type._context),null;case 22:case 23:return Np(),null;case 24:return null;default:return null}}var Tl=!1,En=!1,C1=typeof WeakSet=="function"?WeakSet:Set,Ue=null;function la(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Bt(t,e,i)}else n.current=null}function Hf(t,e,n){try{n()}catch(i){Bt(t,e,i)}}var T0=!1;function P1(t,e){if(Ef=zc,t=o_(),hp(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var a=0,o=-1,l=-1,c=0,h=0,u=t,p=null;t:for(;;){for(var d;u!==n||r!==0&&u.nodeType!==3||(o=a+r),u!==s||i!==0&&u.nodeType!==3||(l=a+i),u.nodeType===3&&(a+=u.nodeValue.length),(d=u.firstChild)!==null;)p=u,u=d;for(;;){if(u===t)break t;if(p===n&&++c===r&&(o=a),p===s&&++h===i&&(l=a),(d=u.nextSibling)!==null)break;u=p,p=u.parentNode}u=d}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Tf={focusedElem:t,selectionRange:n},zc=!1,Ue=e;Ue!==null;)if(e=Ue,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Ue=t;else for(;Ue!==null;){e=Ue;try{var g=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(g!==null){var x=g.memoizedProps,v=g.memoizedState,f=e.stateNode,m=f.getSnapshotBeforeUpdate(e.elementType===e.type?x:bi(e.type,x),v);f.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var y=e.stateNode.containerInfo;y.nodeType===1?y.textContent="":y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(_e(163))}}catch(S){Bt(e,e.return,S)}if(t=e.sibling,t!==null){t.return=e.return,Ue=t;break}Ue=e.return}return g=T0,T0=!1,g}function So(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&Hf(e,n,s)}r=r.next}while(r!==i)}}function Eu(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function Gf(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function ix(t){var e=t.alternate;e!==null&&(t.alternate=null,ix(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Wi],delete e[Oo],delete e[Rf],delete e[f1],delete e[d1])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function rx(t){return t.tag===5||t.tag===3||t.tag===4}function A0(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||rx(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Vf(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Hc));else if(i!==4&&(t=t.child,t!==null))for(Vf(t,e,n),t=t.sibling;t!==null;)Vf(t,e,n),t=t.sibling}function Wf(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(Wf(t,e,n),t=t.sibling;t!==null;)Wf(t,e,n),t=t.sibling}var fn=null,Ri=!1;function Mr(t,e,n){for(n=n.child;n!==null;)sx(t,e,n),n=n.sibling}function sx(t,e,n){if(Yi&&typeof Yi.onCommitFiberUnmount=="function")try{Yi.onCommitFiberUnmount(gu,n)}catch{}switch(n.tag){case 5:En||la(n,e);case 6:var i=fn,r=Ri;fn=null,Mr(t,e,n),fn=i,Ri=r,fn!==null&&(Ri?(t=fn,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):fn.removeChild(n.stateNode));break;case 18:fn!==null&&(Ri?(t=fn,n=n.stateNode,t.nodeType===8?eh(t.parentNode,n):t.nodeType===1&&eh(t,n),Io(t)):eh(fn,n.stateNode));break;case 4:i=fn,r=Ri,fn=n.stateNode.containerInfo,Ri=!0,Mr(t,e,n),fn=i,Ri=r;break;case 0:case 11:case 14:case 15:if(!En&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,a=s.destroy;s=s.tag,a!==void 0&&(s&2||s&4)&&Hf(n,e,a),r=r.next}while(r!==i)}Mr(t,e,n);break;case 1:if(!En&&(la(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(o){Bt(n,e,o)}Mr(t,e,n);break;case 21:Mr(t,e,n);break;case 22:n.mode&1?(En=(i=En)||n.memoizedState!==null,Mr(t,e,n),En=i):Mr(t,e,n);break;default:Mr(t,e,n)}}function b0(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new C1),e.forEach(function(i){var r=k1.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function Si(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 5:fn=o.stateNode,Ri=!1;break e;case 3:fn=o.stateNode.containerInfo,Ri=!0;break e;case 4:fn=o.stateNode.containerInfo,Ri=!0;break e}o=o.return}if(fn===null)throw Error(_e(160));sx(s,a,r),fn=null,Ri=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){Bt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)ax(e,t),e=e.sibling}function ax(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Si(e,t),zi(t),i&4){try{So(3,t,t.return),Eu(3,t)}catch(x){Bt(t,t.return,x)}try{So(5,t,t.return)}catch(x){Bt(t,t.return,x)}}break;case 1:Si(e,t),zi(t),i&512&&n!==null&&la(n,n.return);break;case 5:if(Si(e,t),zi(t),i&512&&n!==null&&la(n,n.return),t.flags&32){var r=t.stateNode;try{Ro(r,"")}catch(x){Bt(t,t.return,x)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,a=n!==null?n.memoizedProps:s,o=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{o==="input"&&s.type==="radio"&&s.name!=null&&Rv(r,s),pf(o,a);var c=pf(o,s);for(a=0;a<l.length;a+=2){var h=l[a],u=l[a+1];h==="style"?Nv(r,u):h==="dangerouslySetInnerHTML"?Lv(r,u):h==="children"?Ro(r,u):Jd(r,h,u,c)}switch(o){case"input":cf(r,s);break;case"textarea":Cv(r,s);break;case"select":var p=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var d=s.value;d!=null?fa(r,!!s.multiple,d,!1):p!==!!s.multiple&&(s.defaultValue!=null?fa(r,!!s.multiple,s.defaultValue,!0):fa(r,!!s.multiple,s.multiple?[]:"",!1))}r[Oo]=s}catch(x){Bt(t,t.return,x)}}break;case 6:if(Si(e,t),zi(t),i&4){if(t.stateNode===null)throw Error(_e(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(x){Bt(t,t.return,x)}}break;case 3:if(Si(e,t),zi(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Io(e.containerInfo)}catch(x){Bt(t,t.return,x)}break;case 4:Si(e,t),zi(t);break;case 13:Si(e,t),zi(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Lp=Ht())),i&4&&b0(t);break;case 22:if(h=n!==null&&n.memoizedState!==null,t.mode&1?(En=(c=En)||h,Si(e,t),En=c):Si(e,t),zi(t),i&8192){if(c=t.memoizedState!==null,(t.stateNode.isHidden=c)&&!h&&t.mode&1)for(Ue=t,h=t.child;h!==null;){for(u=Ue=h;Ue!==null;){switch(p=Ue,d=p.child,p.tag){case 0:case 11:case 14:case 15:So(4,p,p.return);break;case 1:la(p,p.return);var g=p.stateNode;if(typeof g.componentWillUnmount=="function"){i=p,n=p.return;try{e=i,g.props=e.memoizedProps,g.state=e.memoizedState,g.componentWillUnmount()}catch(x){Bt(i,n,x)}}break;case 5:la(p,p.return);break;case 22:if(p.memoizedState!==null){C0(u);continue}}d!==null?(d.return=p,Ue=d):C0(u)}h=h.sibling}e:for(h=null,u=t;;){if(u.tag===5){if(h===null){h=u;try{r=u.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(o=u.stateNode,l=u.memoizedProps.style,a=l!=null&&l.hasOwnProperty("display")?l.display:null,o.style.display=Iv("display",a))}catch(x){Bt(t,t.return,x)}}}else if(u.tag===6){if(h===null)try{u.stateNode.nodeValue=c?"":u.memoizedProps}catch(x){Bt(t,t.return,x)}}else if((u.tag!==22&&u.tag!==23||u.memoizedState===null||u===t)&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===t)break e;for(;u.sibling===null;){if(u.return===null||u.return===t)break e;h===u&&(h=null),u=u.return}h===u&&(h=null),u.sibling.return=u.return,u=u.sibling}}break;case 19:Si(e,t),zi(t),i&4&&b0(t);break;case 21:break;default:Si(e,t),zi(t)}}function zi(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(rx(n)){var i=n;break e}n=n.return}throw Error(_e(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Ro(r,""),i.flags&=-33);var s=A0(t);Wf(t,s,r);break;case 3:case 4:var a=i.stateNode.containerInfo,o=A0(t);Vf(t,o,a);break;default:throw Error(_e(161))}}catch(l){Bt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function L1(t,e,n){Ue=t,ox(t)}function ox(t,e,n){for(var i=(t.mode&1)!==0;Ue!==null;){var r=Ue,s=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||Tl;if(!a){var o=r.alternate,l=o!==null&&o.memoizedState!==null||En;o=Tl;var c=En;if(Tl=a,(En=l)&&!c)for(Ue=r;Ue!==null;)a=Ue,l=a.child,a.tag===22&&a.memoizedState!==null?P0(r):l!==null?(l.return=a,Ue=l):P0(r);for(;s!==null;)Ue=s,ox(s),s=s.sibling;Ue=r,Tl=o,En=c}R0(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Ue=s):R0(t)}}function R0(t){for(;Ue!==null;){var e=Ue;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:En||Eu(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!En)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:bi(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&f0(e,s,i);break;case 3:var a=e.updateQueue;if(a!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}f0(e,a,n)}break;case 5:var o=e.stateNode;if(n===null&&e.flags&4){n=o;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var h=c.memoizedState;if(h!==null){var u=h.dehydrated;u!==null&&Io(u)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(_e(163))}En||e.flags&512&&Gf(e)}catch(p){Bt(e,e.return,p)}}if(e===t){Ue=null;break}if(n=e.sibling,n!==null){n.return=e.return,Ue=n;break}Ue=e.return}}function C0(t){for(;Ue!==null;){var e=Ue;if(e===t){Ue=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Ue=n;break}Ue=e.return}}function P0(t){for(;Ue!==null;){var e=Ue;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Eu(4,e)}catch(l){Bt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Bt(e,r,l)}}var s=e.return;try{Gf(e)}catch(l){Bt(e,s,l)}break;case 5:var a=e.return;try{Gf(e)}catch(l){Bt(e,a,l)}}}catch(l){Bt(e,e.return,l)}if(e===t){Ue=null;break}var o=e.sibling;if(o!==null){o.return=e.return,Ue=o;break}Ue=e.return}}var I1=Math.ceil,Jc=vr.ReactCurrentDispatcher,Cp=vr.ReactCurrentOwner,pi=vr.ReactCurrentBatchConfig,mt=0,cn=null,$t=null,mn=0,jn=0,ca=jr(0),tn=0,Vo=null,Es=0,Tu=0,Pp=0,wo=null,zn=null,Lp=0,Aa=1/0,nr=null,jc=!1,Xf=null,Wr=null,Al=!1,Ur=null,eu=0,Eo=0,Yf=null,_c=-1,xc=0;function In(){return mt&6?Ht():_c!==-1?_c:_c=Ht()}function Xr(t){return t.mode&1?mt&2&&mn!==0?mn&-mn:m1.transition!==null?(xc===0&&(xc=Xv()),xc):(t=xt,t!==0||(t=window.event,t=t===void 0?16:Jv(t.type)),t):1}function Ui(t,e,n,i){if(50<Eo)throw Eo=0,Yf=null,Error(_e(185));el(t,n,i),(!(mt&2)||t!==cn)&&(t===cn&&(!(mt&2)&&(Tu|=n),tn===4&&Lr(t,mn)),Xn(t,i),n===1&&mt===0&&!(e.mode&1)&&(Aa=Ht()+500,yu&&es()))}function Xn(t,e){var n=t.callbackNode;my(t,e);var i=Oc(t,t===cn?mn:0);if(i===0)n!==null&&km(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&km(n),e===1)t.tag===0?p1(L0.bind(null,t)):v_(L0.bind(null,t)),u1(function(){!(mt&6)&&es()}),n=null;else{switch(Yv(i)){case 1:n=ip;break;case 4:n=Vv;break;case 16:n=Fc;break;case 536870912:n=Wv;break;default:n=Fc}n=mx(n,lx.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function lx(t,e){if(_c=-1,xc=0,mt&6)throw Error(_e(327));var n=t.callbackNode;if(va()&&t.callbackNode!==n)return null;var i=Oc(t,t===cn?mn:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=tu(t,i);else{e=i;var r=mt;mt|=2;var s=ux();(cn!==t||mn!==e)&&(nr=null,Aa=Ht()+500,_s(t,e));do try{U1();break}catch(o){cx(t,o)}while(!0);gp(),Jc.current=s,mt=r,$t!==null?e=0:(cn=null,mn=0,e=tn)}if(e!==0){if(e===2&&(r=xf(t),r!==0&&(i=r,e=qf(t,r))),e===1)throw n=Vo,_s(t,0),Lr(t,i),Xn(t,Ht()),n;if(e===6)Lr(t,i);else{if(r=t.current.alternate,!(i&30)&&!N1(r)&&(e=tu(t,i),e===2&&(s=xf(t),s!==0&&(i=s,e=qf(t,s))),e===1))throw n=Vo,_s(t,0),Lr(t,i),Xn(t,Ht()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(_e(345));case 2:fs(t,zn,nr);break;case 3:if(Lr(t,i),(i&130023424)===i&&(e=Lp+500-Ht(),10<e)){if(Oc(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){In(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=bf(fs.bind(null,t,zn,nr),e);break}fs(t,zn,nr);break;case 4:if(Lr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var a=31-Di(i);s=1<<a,a=e[a],a>r&&(r=a),i&=~s}if(i=r,i=Ht()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*I1(i/1960))-i,10<i){t.timeoutHandle=bf(fs.bind(null,t,zn,nr),i);break}fs(t,zn,nr);break;case 5:fs(t,zn,nr);break;default:throw Error(_e(329))}}}return Xn(t,Ht()),t.callbackNode===n?lx.bind(null,t):null}function qf(t,e){var n=wo;return t.current.memoizedState.isDehydrated&&(_s(t,e).flags|=256),t=tu(t,e),t!==2&&(e=zn,zn=n,e!==null&&$f(e)),t}function $f(t){zn===null?zn=t:zn.push.apply(zn,t)}function N1(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!Fi(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Lr(t,e){for(e&=~Pp,e&=~Tu,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-Di(e),i=1<<n;t[n]=-1,e&=~i}}function L0(t){if(mt&6)throw Error(_e(327));va();var e=Oc(t,0);if(!(e&1))return Xn(t,Ht()),null;var n=tu(t,e);if(t.tag!==0&&n===2){var i=xf(t);i!==0&&(e=i,n=qf(t,i))}if(n===1)throw n=Vo,_s(t,0),Lr(t,e),Xn(t,Ht()),n;if(n===6)throw Error(_e(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,fs(t,zn,nr),Xn(t,Ht()),null}function Ip(t,e){var n=mt;mt|=1;try{return t(e)}finally{mt=n,mt===0&&(Aa=Ht()+500,yu&&es())}}function Ts(t){Ur!==null&&Ur.tag===0&&!(mt&6)&&va();var e=mt;mt|=1;var n=pi.transition,i=xt;try{if(pi.transition=null,xt=1,t)return t()}finally{xt=i,pi.transition=n,mt=e,!(mt&6)&&es()}}function Np(){jn=ca.current,Lt(ca)}function _s(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,c1(n)),$t!==null)for(n=$t.return;n!==null;){var i=n;switch(dp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Gc();break;case 3:Ea(),Lt(Vn),Lt(An),Sp();break;case 5:yp(i);break;case 4:Ea();break;case 13:Lt(Ut);break;case 19:Lt(Ut);break;case 10:vp(i.type._context);break;case 22:case 23:Np()}n=n.return}if(cn=t,$t=t=Yr(t.current,null),mn=jn=e,tn=0,Vo=null,Pp=Tu=Es=0,zn=wo=null,ps!==null){for(e=0;e<ps.length;e++)if(n=ps[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var a=s.next;s.next=r,i.next=a}n.pending=i}ps=null}return t}function cx(t,e){do{var n=$t;try{if(gp(),mc.current=Qc,Zc){for(var i=zt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Zc=!1}if(ws=0,on=Qt=zt=null,yo=!1,Bo=0,Cp.current=null,n===null||n.return===null){tn=1,Vo=e,$t=null;break}e:{var s=t,a=n.return,o=n,l=e;if(e=mn,o.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,h=o,u=h.tag;if(!(h.mode&1)&&(u===0||u===11||u===15)){var p=h.alternate;p?(h.updateQueue=p.updateQueue,h.memoizedState=p.memoizedState,h.lanes=p.lanes):(h.updateQueue=null,h.memoizedState=null)}var d=_0(a);if(d!==null){d.flags&=-257,x0(d,a,o,s,e),d.mode&1&&v0(s,c,e),e=d,l=c;var g=e.updateQueue;if(g===null){var x=new Set;x.add(l),e.updateQueue=x}else g.add(l);break e}else{if(!(e&1)){v0(s,c,e),Dp();break e}l=Error(_e(426))}}else if(Nt&&o.mode&1){var v=_0(a);if(v!==null){!(v.flags&65536)&&(v.flags|=256),x0(v,a,o,s,e),pp(Ta(l,o));break e}}s=l=Ta(l,o),tn!==4&&(tn=2),wo===null?wo=[s]:wo.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var f=Y_(s,l,e);h0(s,f);break e;case 1:o=l;var m=s.type,y=s.stateNode;if(!(s.flags&128)&&(typeof m.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(Wr===null||!Wr.has(y)))){s.flags|=65536,e&=-e,s.lanes|=e;var S=q_(s,o,e);h0(s,S);break e}}s=s.return}while(s!==null)}fx(n)}catch(E){e=E,$t===n&&n!==null&&($t=n=n.return);continue}break}while(!0)}function ux(){var t=Jc.current;return Jc.current=Qc,t===null?Qc:t}function Dp(){(tn===0||tn===3||tn===2)&&(tn=4),cn===null||!(Es&268435455)&&!(Tu&268435455)||Lr(cn,mn)}function tu(t,e){var n=mt;mt|=2;var i=ux();(cn!==t||mn!==e)&&(nr=null,_s(t,e));do try{D1();break}catch(r){cx(t,r)}while(!0);if(gp(),mt=n,Jc.current=i,$t!==null)throw Error(_e(261));return cn=null,mn=0,tn}function D1(){for(;$t!==null;)hx($t)}function U1(){for(;$t!==null&&!ay();)hx($t)}function hx(t){var e=px(t.alternate,t,jn);t.memoizedProps=t.pendingProps,e===null?fx(t):$t=e,Cp.current=null}function fx(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=R1(n,e),n!==null){n.flags&=32767,$t=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{tn=6,$t=null;return}}else if(n=b1(n,e,jn),n!==null){$t=n;return}if(e=e.sibling,e!==null){$t=e;return}$t=e=t}while(e!==null);tn===0&&(tn=5)}function fs(t,e,n){var i=xt,r=pi.transition;try{pi.transition=null,xt=1,F1(t,e,n,i)}finally{pi.transition=r,xt=i}return null}function F1(t,e,n,i){do va();while(Ur!==null);if(mt&6)throw Error(_e(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(_e(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(gy(t,s),t===cn&&($t=cn=null,mn=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Al||(Al=!0,mx(Fc,function(){return va(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=pi.transition,pi.transition=null;var a=xt;xt=1;var o=mt;mt|=4,Cp.current=null,P1(t,n),ax(n,t),n1(Tf),zc=!!Ef,Tf=Ef=null,t.current=n,L1(n),oy(),mt=o,xt=a,pi.transition=s}else t.current=n;if(Al&&(Al=!1,Ur=t,eu=r),s=t.pendingLanes,s===0&&(Wr=null),uy(n.stateNode),Xn(t,Ht()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(jc)throw jc=!1,t=Xf,Xf=null,t;return eu&1&&t.tag!==0&&va(),s=t.pendingLanes,s&1?t===Yf?Eo++:(Eo=0,Yf=t):Eo=0,es(),null}function va(){if(Ur!==null){var t=Yv(eu),e=pi.transition,n=xt;try{if(pi.transition=null,xt=16>t?16:t,Ur===null)var i=!1;else{if(t=Ur,Ur=null,eu=0,mt&6)throw Error(_e(331));var r=mt;for(mt|=4,Ue=t.current;Ue!==null;){var s=Ue,a=s.child;if(Ue.flags&16){var o=s.deletions;if(o!==null){for(var l=0;l<o.length;l++){var c=o[l];for(Ue=c;Ue!==null;){var h=Ue;switch(h.tag){case 0:case 11:case 15:So(8,h,s)}var u=h.child;if(u!==null)u.return=h,Ue=u;else for(;Ue!==null;){h=Ue;var p=h.sibling,d=h.return;if(ix(h),h===c){Ue=null;break}if(p!==null){p.return=d,Ue=p;break}Ue=d}}}var g=s.alternate;if(g!==null){var x=g.child;if(x!==null){g.child=null;do{var v=x.sibling;x.sibling=null,x=v}while(x!==null)}}Ue=s}}if(s.subtreeFlags&2064&&a!==null)a.return=s,Ue=a;else e:for(;Ue!==null;){if(s=Ue,s.flags&2048)switch(s.tag){case 0:case 11:case 15:So(9,s,s.return)}var f=s.sibling;if(f!==null){f.return=s.return,Ue=f;break e}Ue=s.return}}var m=t.current;for(Ue=m;Ue!==null;){a=Ue;var y=a.child;if(a.subtreeFlags&2064&&y!==null)y.return=a,Ue=y;else e:for(a=m;Ue!==null;){if(o=Ue,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:Eu(9,o)}}catch(E){Bt(o,o.return,E)}if(o===a){Ue=null;break e}var S=o.sibling;if(S!==null){S.return=o.return,Ue=S;break e}Ue=o.return}}if(mt=r,es(),Yi&&typeof Yi.onPostCommitFiberRoot=="function")try{Yi.onPostCommitFiberRoot(gu,t)}catch{}i=!0}return i}finally{xt=n,pi.transition=e}}return!1}function I0(t,e,n){e=Ta(n,e),e=Y_(t,e,1),t=Vr(t,e,1),e=In(),t!==null&&(el(t,1,e),Xn(t,e))}function Bt(t,e,n){if(t.tag===3)I0(t,t,n);else for(;e!==null;){if(e.tag===3){I0(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Wr===null||!Wr.has(i))){t=Ta(n,t),t=q_(e,t,1),e=Vr(e,t,1),t=In(),e!==null&&(el(e,1,t),Xn(e,t));break}}e=e.return}}function O1(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=In(),t.pingedLanes|=t.suspendedLanes&n,cn===t&&(mn&n)===n&&(tn===4||tn===3&&(mn&130023424)===mn&&500>Ht()-Lp?_s(t,0):Pp|=n),Xn(t,e)}function dx(t,e){e===0&&(t.mode&1?(e=gl,gl<<=1,!(gl&130023424)&&(gl=4194304)):e=1);var n=In();t=mr(t,e),t!==null&&(el(t,e,n),Xn(t,n))}function z1(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),dx(t,n)}function k1(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(_e(314))}i!==null&&i.delete(e),dx(t,n)}var px;px=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Vn.current)Bn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return Bn=!1,A1(t,e,n);Bn=!!(t.flags&131072)}else Bn=!1,Nt&&e.flags&1048576&&__(e,Xc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;vc(t,e),t=e.pendingProps;var r=ya(e,An.current);ga(e,n),r=Ep(null,e,i,t,r,n);var s=Tp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Wn(i)?(s=!0,Vc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,xp(e),r.updater=wu,e.stateNode=r,r._reactInternals=e,Df(e,i,t,n),e=Of(null,e,i,!0,s,n)):(e.tag=0,Nt&&s&&fp(e),Ln(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(vc(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=H1(i),t=bi(i,t),r){case 0:e=Ff(null,e,i,t,n);break e;case 1:e=S0(null,e,i,t,n);break e;case 11:e=M0(null,e,i,t,n);break e;case 14:e=y0(null,e,i,bi(i.type,t),n);break e}throw Error(_e(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:bi(i,r),Ff(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:bi(i,r),S0(t,e,i,r,n);case 3:e:{if(Q_(e),t===null)throw Error(_e(387));i=e.pendingProps,s=e.memoizedState,r=s.element,E_(t,e),$c(e,i,null,n);var a=e.memoizedState;if(i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Ta(Error(_e(423)),e),e=w0(t,e,i,n,r);break e}else if(i!==r){r=Ta(Error(_e(424)),e),e=w0(t,e,i,n,r);break e}else for(ii=Gr(e.stateNode.containerInfo.firstChild),ri=e,Nt=!0,Ci=null,n=S_(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Sa(),i===r){e=gr(t,e,n);break e}Ln(t,e,i,n)}e=e.child}return e;case 5:return T_(e),t===null&&Lf(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,a=r.children,Af(i,r)?a=null:s!==null&&Af(i,s)&&(e.flags|=32),Z_(t,e),Ln(t,e,a,n),e.child;case 6:return t===null&&Lf(e),null;case 13:return J_(t,e,n);case 4:return Mp(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=wa(e,null,i,n):Ln(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:bi(i,r),M0(t,e,i,r,n);case 7:return Ln(t,e,e.pendingProps,n),e.child;case 8:return Ln(t,e,e.pendingProps.children,n),e.child;case 12:return Ln(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,a=r.value,bt(Yc,i._currentValue),i._currentValue=a,s!==null)if(Fi(s.value,a)){if(s.children===r.children&&!Vn.current){e=gr(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var o=s.dependencies;if(o!==null){a=s.child;for(var l=o.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=ur(-1,n&-n),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var h=c.pending;h===null?l.next=l:(l.next=h.next,h.next=l),c.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),If(s.return,n,e),o.lanes|=n;break}l=l.next}}else if(s.tag===10)a=s.type===e.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(_e(341));a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),If(a,n,e),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}Ln(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,ga(e,n),r=gi(r),i=i(r),e.flags|=1,Ln(t,e,i,n),e.child;case 14:return i=e.type,r=bi(i,e.pendingProps),r=bi(i.type,r),y0(t,e,i,r,n);case 15:return $_(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:bi(i,r),vc(t,e),e.tag=1,Wn(i)?(t=!0,Vc(e)):t=!1,ga(e,n),X_(e,i,r),Df(e,i,r,n),Of(null,e,i,!0,t,n);case 19:return j_(t,e,n);case 22:return K_(t,e,n)}throw Error(_e(156,e.tag))};function mx(t,e){return Gv(t,e)}function B1(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function di(t,e,n,i){return new B1(t,e,n,i)}function Up(t){return t=t.prototype,!(!t||!t.isReactComponent)}function H1(t){if(typeof t=="function")return Up(t)?1:0;if(t!=null){if(t=t.$$typeof,t===ep)return 11;if(t===tp)return 14}return 2}function Yr(t,e){var n=t.alternate;return n===null?(n=di(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Mc(t,e,n,i,r,s){var a=2;if(i=t,typeof t=="function")Up(t)&&(a=1);else if(typeof t=="string")a=5;else e:switch(t){case js:return xs(n.children,r,s,e);case jd:a=8,r|=8;break;case rf:return t=di(12,n,e,r|2),t.elementType=rf,t.lanes=s,t;case sf:return t=di(13,n,e,r),t.elementType=sf,t.lanes=s,t;case af:return t=di(19,n,e,r),t.elementType=af,t.lanes=s,t;case Tv:return Au(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case wv:a=10;break e;case Ev:a=9;break e;case ep:a=11;break e;case tp:a=14;break e;case Ar:a=16,i=null;break e}throw Error(_e(130,t==null?t:typeof t,""))}return e=di(a,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function xs(t,e,n,i){return t=di(7,t,i,e),t.lanes=n,t}function Au(t,e,n,i){return t=di(22,t,i,e),t.elementType=Tv,t.lanes=n,t.stateNode={isHidden:!1},t}function lh(t,e,n){return t=di(6,t,null,e),t.lanes=n,t}function ch(t,e,n){return e=di(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function G1(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Vu(0),this.expirationTimes=Vu(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Vu(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Fp(t,e,n,i,r,s,a,o,l){return t=new G1(t,e,n,o,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=di(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},xp(s),t}function V1(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Js,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function gx(t){if(!t)return Zr;t=t._reactInternals;e:{if(Ps(t)!==t||t.tag!==1)throw Error(_e(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Wn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(_e(171))}if(t.tag===1){var n=t.type;if(Wn(n))return g_(t,n,e)}return e}function vx(t,e,n,i,r,s,a,o,l){return t=Fp(n,i,!0,t,r,s,a,o,l),t.context=gx(null),n=t.current,i=In(),r=Xr(n),s=ur(i,r),s.callback=e??null,Vr(n,s,r),t.current.lanes=r,el(t,r,i),Xn(t,i),t}function bu(t,e,n,i){var r=e.current,s=In(),a=Xr(r);return n=gx(n),e.context===null?e.context=n:e.pendingContext=n,e=ur(s,a),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=Vr(r,e,a),t!==null&&(Ui(t,r,a,s),pc(t,r,a)),a}function nu(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function N0(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Op(t,e){N0(t,e),(t=t.alternate)&&N0(t,e)}function W1(){return null}var _x=typeof reportError=="function"?reportError:function(t){console.error(t)};function zp(t){this._internalRoot=t}Ru.prototype.render=zp.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(_e(409));bu(t,e,null,null)};Ru.prototype.unmount=zp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Ts(function(){bu(null,t,null,null)}),e[pr]=null}};function Ru(t){this._internalRoot=t}Ru.prototype.unstable_scheduleHydration=function(t){if(t){var e=Kv();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Pr.length&&e!==0&&e<Pr[n].priority;n++);Pr.splice(n,0,t),n===0&&Qv(t)}};function kp(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Cu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function D0(){}function X1(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=nu(a);s.call(c)}}var a=vx(e,i,t,0,null,!1,!1,"",D0);return t._reactRootContainer=a,t[pr]=a.current,Uo(t.nodeType===8?t.parentNode:t),Ts(),a}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var o=i;i=function(){var c=nu(l);o.call(c)}}var l=Fp(t,0,!1,null,null,!1,!1,"",D0);return t._reactRootContainer=l,t[pr]=l.current,Uo(t.nodeType===8?t.parentNode:t),Ts(function(){bu(e,l,n,i)}),l}function Pu(t,e,n,i,r){var s=n._reactRootContainer;if(s){var a=s;if(typeof r=="function"){var o=r;r=function(){var l=nu(a);o.call(l)}}bu(e,a,t,r)}else a=X1(n,e,t,r,i);return nu(a)}qv=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=co(e.pendingLanes);n!==0&&(rp(e,n|1),Xn(e,Ht()),!(mt&6)&&(Aa=Ht()+500,es()))}break;case 13:Ts(function(){var i=mr(t,1);if(i!==null){var r=In();Ui(i,t,1,r)}}),Op(t,1)}};sp=function(t){if(t.tag===13){var e=mr(t,134217728);if(e!==null){var n=In();Ui(e,t,134217728,n)}Op(t,134217728)}};$v=function(t){if(t.tag===13){var e=Xr(t),n=mr(t,e);if(n!==null){var i=In();Ui(n,t,e,i)}Op(t,e)}};Kv=function(){return xt};Zv=function(t,e){var n=xt;try{return xt=t,e()}finally{xt=n}};gf=function(t,e,n){switch(e){case"input":if(cf(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=Mu(i);if(!r)throw Error(_e(90));bv(i),cf(i,r)}}}break;case"textarea":Cv(t,n);break;case"select":e=n.value,e!=null&&fa(t,!!n.multiple,e,!1)}};Fv=Ip;Ov=Ts;var Y1={usingClientEntryPoint:!1,Events:[nl,ia,Mu,Dv,Uv,Ip]},Ka={findFiberByHostInstance:ds,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},q1={bundleType:Ka.bundleType,version:Ka.version,rendererPackageName:Ka.rendererPackageName,rendererConfig:Ka.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:vr.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Bv(t),t===null?null:t.stateNode},findFiberByHostInstance:Ka.findFiberByHostInstance||W1,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var bl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!bl.isDisabled&&bl.supportsFiber)try{gu=bl.inject(q1),Yi=bl}catch{}}oi.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Y1;oi.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!kp(e))throw Error(_e(200));return V1(t,e,null,n)};oi.createRoot=function(t,e){if(!kp(t))throw Error(_e(299));var n=!1,i="",r=_x;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Fp(t,1,!1,null,null,n,!1,i,r),t[pr]=e.current,Uo(t.nodeType===8?t.parentNode:t),new zp(e)};oi.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(_e(188)):(t=Object.keys(t).join(","),Error(_e(268,t)));return t=Bv(e),t=t===null?null:t.stateNode,t};oi.flushSync=function(t){return Ts(t)};oi.hydrate=function(t,e,n){if(!Cu(e))throw Error(_e(200));return Pu(null,t,e,!0,n)};oi.hydrateRoot=function(t,e,n){if(!kp(t))throw Error(_e(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",a=_x;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),e=vx(e,null,t,1,n??null,r,!1,s,a),t[pr]=e.current,Uo(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new Ru(e)};oi.render=function(t,e,n){if(!Cu(e))throw Error(_e(200));return Pu(null,t,e,!1,n)};oi.unmountComponentAtNode=function(t){if(!Cu(t))throw Error(_e(40));return t._reactRootContainer?(Ts(function(){Pu(null,null,t,!1,function(){t._reactRootContainer=null,t[pr]=null})}),!0):!1};oi.unstable_batchedUpdates=Ip;oi.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!Cu(n))throw Error(_e(200));if(t==null||t._reactInternals===void 0)throw Error(_e(38));return Pu(t,e,n,!1,i)};oi.version="18.3.1-next-f1338f8080-20240426";function xx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(xx)}catch(t){console.error(t)}}xx(),xv.exports=oi;var $1=xv.exports,Mx,U0=$1;Mx=U0.createRoot,U0.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Bp="187",K1=0,F0=1,Z1=2,yc=1,yx=2,ho=3,As=0,Nn=1,Kt=2,Ms=0,To=1,Yn=2,O0=3,z0=4,Q1=5,Zs=100,J1=101,j1=102,eS=103,tS=104,nS=200,iS=201,rS=202,sS=203,Sx=204,wx=205,aS=206,oS=207,lS=208,cS=209,uS=210,hS=211,fS=212,dS=213,pS=214,Kf=0,Zf=1,Qf=2,Wo=3,Jf=4,jf=5,ed=6,td=7,Lu=0,mS=1,gS=2,hr=0,Hp=1,Gp=2,Vp=3,Iu=4,Wp=5,Xp=6,Yp=7,Ex=300,ba=301,Xo=302,uh=303,hh=304,Yo=1e3,cr=1001,nd=1002,pn=1003,vS=1004,Rl=1005,Hn=1006,fh=1007,Fr=1008,ni=1009,Tx=1010,Ax=1011,qo=1012,qp=1013,$i=1014,Ii=1015,Dn=1016,$p=1017,Kp=1018,Ra=1020,bx=35902,Rx=35899,Cx=1021,Px=1022,Xi=1023,Qr=1026,Or=1027,Zp=1028,Qp=1029,bs=1030,Jp=1031,jp=1033,Sc=33776,wc=33777,Ec=33778,Tc=33779,id=35840,rd=35841,sd=35842,ad=35843,od=36196,ld=37492,cd=37496,ud=37488,hd=37489,iu=37490,fd=37491,dd=37808,pd=37809,md=37810,gd=37811,vd=37812,_d=37813,xd=37814,Md=37815,yd=37816,Sd=37817,wd=37818,Ed=37819,Td=37820,Ad=37821,bd=36492,Rd=36494,Cd=36495,Pd=36283,Ld=36284,ru=36285,Id=36286,_S=3200,Ca=0,xS=1,Ir="",ei="srgb",su="srgb-linear",au="linear",_t="srgb",dh=7680,MS=519,yS=512,SS=513,wS=514,Lx=515,ES=516,TS=517,Ix=518,Nx=519,AS=35044,Ac=35048,k0="300 es",Ni=2e3,$o=2001;function bS(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function ou(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function RS(){const t=ou("canvas");return t.style.display="block",t}const B0={};function H0(...t){const e="THREE."+t.shift();console.log(e,...t)}function Dx(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Ze(...t){t=Dx(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function vt(...t){t=Dx(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function bc(...t){const e=t.join(" ");e in B0||(B0[e]=!0,Ze(...t))}function CS(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const PS={[Kf]:Kf,[Qf]:ed,[Jf]:Jf,[Wo]:jf,[Zf]:Zf,[ed]:Qf,[td]:td,[jf]:Wo};class Ls{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ph=Math.PI/180,Nd=180/Math.PI;function rl(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Sn[t&255]+Sn[t>>8&255]+Sn[t>>16&255]+Sn[t>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[n&63|128]+Sn[n>>8&255]+"-"+Sn[n>>16&255]+Sn[n>>24&255]+Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]).toLowerCase()}function at(t,e,n){return Math.max(e,Math.min(n,t))}function LS(t,e){return(t%e+e)%e}function mh(t,e,n){return(1-n)*t+n*e}function IS(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function em(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function NS(t,e){if(e.constructor===Float32Array)return t;const n=em(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function DS(t,e){if(e.constructor===Float32Array)return t;const n=em(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const gm=class gm{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=at(this.x,e.x,n.x),this.y=at(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=at(this.x,e,n),this.y=at(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};gm.prototype.isVector2=!0;let Te=gm;class ai{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],p=s[a+0],d=s[a+1],g=s[a+2],x=s[a+3];if(u!==x||l!==p||c!==d||h!==g){let v=l*p+c*d+h*g+u*x;v<0&&(p=-p,d=-d,g=-g,x=-x,v=-v);let f=1-o;if(v<.9995){const m=Math.acos(v),y=Math.sin(m);f=Math.sin(f*m)/y,o=Math.sin(o*m)/y,l=l*f+p*o,c=c*f+d*o,h=h*f+g*o,u=u*f+x*o}else{l=l*f+p*o,c=c*f+d*o,h=h*f+g*o,u=u*f+x*o;const m=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=m,c*=m,h*=m,u*=m}}e[n]=l,e[n+1]=c,e[n+2]=h,e[n+3]=u}static multiplyQuaternionsFlat(e,n,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=s[a],p=s[a+1],d=s[a+2],g=s[a+3];return e[n]=o*g+h*u+l*d-c*p,e[n+1]=l*g+h*p+c*u-o*d,e[n+2]=c*g+h*d+o*p-l*u,e[n+3]=h*g-o*u-l*p-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),u=o(s/2),p=l(i/2),d=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=p*h*u+c*d*g,this._y=c*d*u-p*h*g,this._z=c*h*g+p*d*u,this._w=c*h*u-p*d*g;break;case"YXZ":this._x=p*h*u+c*d*g,this._y=c*d*u-p*h*g,this._z=c*h*g-p*d*u,this._w=c*h*u+p*d*g;break;case"ZXY":this._x=p*h*u-c*d*g,this._y=c*d*u+p*h*g,this._z=c*h*g+p*d*u,this._w=c*h*u-p*d*g;break;case"ZYX":this._x=p*h*u-c*d*g,this._y=c*d*u+p*h*g,this._z=c*h*g-p*d*u,this._w=c*h*u+p*d*g;break;case"YZX":this._x=p*h*u+c*d*g,this._y=c*d*u+p*h*g,this._z=c*h*g-p*d*u,this._w=c*h*u-p*d*g;break;case"XZY":this._x=p*h*u-c*d*g,this._y=c*d*u-p*h*g,this._z=c*h*g+p*d*u,this._w=c*h*u+p*d*g;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],l=n[9],c=n[2],h=n[6],u=n[10],p=i+o+u;if(p>0){const d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(a-r)*d}else if(i>o&&i>u){const d=2*Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-i-u);this._w=(s-c)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-i-o);this._w=(a-r)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-r*o,this._w=a*h-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-n;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,n=Math.sin(n*c)/h,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const vm=class vm{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(G0.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(G0.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),h=2*(o*n-s*r),u=2*(s*i-a*n);return this.x=n+l*c+a*u-o*h,this.y=i+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=at(this.x,e.x,n.x),this.y=at(this.y,e.y,n.y),this.z=at(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=at(this.x,e,n),this.y=at(this.y,e,n),this.z=at(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,l=n.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return gh.copy(this).projectOnVector(e),this.sub(gh)}reflect(e){return this.sub(gh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};vm.prototype.isVector3=!0;let W=vm;const gh=new W,G0=new ai,_m=class _m{constructor(e,n,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c)}set(e,n,i,r,s,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=n,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],p=i[2],d=i[5],g=i[8],x=r[0],v=r[3],f=r[6],m=r[1],y=r[4],S=r[7],E=r[2],w=r[5],_=r[8];return s[0]=a*x+o*m+l*E,s[3]=a*v+o*y+l*w,s[6]=a*f+o*S+l*_,s[1]=c*x+h*m+u*E,s[4]=c*v+h*y+u*w,s[7]=c*f+h*S+u*_,s[2]=p*x+d*m+g*E,s[5]=p*v+d*y+g*w,s[8]=p*f+d*S+g*_,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return n*a*h-n*o*c-i*s*h+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,p=o*l-h*s,d=c*s-a*l,g=n*u+i*p+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=u*x,e[1]=(r*c-h*i)*x,e[2]=(o*i-r*a)*x,e[3]=p*x,e[4]=(h*n-r*l)*x,e[5]=(r*s-o*n)*x,e[6]=d*x,e[7]=(i*l-c*n)*x,e[8]=(a*n-i*s)*x,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return bc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vh.makeScale(e,n)),this}rotate(e){return bc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vh.makeRotation(-e)),this}translate(e,n){return bc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vh.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};_m.prototype.isMatrix3=!0;let Je=_m;const vh=new Je,V0=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),W0=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function US(){const t={enabled:!0,workingColorSpace:su,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===_t&&(r.r=fr(r.r),r.g=fr(r.g),r.b=fr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(r.r=_a(r.r),r.g=_a(r.g),r.b=_a(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ir?au:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[su]:{primaries:e,whitePoint:i,transfer:au,toXYZ:V0,fromXYZ:W0,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ei},outputColorSpaceConfig:{drawingBufferColorSpace:ei}},[ei]:{primaries:e,whitePoint:i,transfer:_t,toXYZ:V0,fromXYZ:W0,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ei}}}),t}const ut=US();function fr(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function _a(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Ds;class FS{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ds===void 0&&(Ds=ou("canvas")),Ds.width=e.width,Ds.height=e.height;const r=Ds.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ds}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=ou("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=fr(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(fr(n[i]/255)*255):n[i]=fr(n[i]);return{data:n,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let OS=0;class tm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:OS++}),this.uuid=rl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(_h(r[a].image)):s.push(_h(r[a]))}else s=_h(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function _h(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?FS.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}let zS=0;const xh=new W;class Tn extends Ls{constructor(e=Tn.DEFAULT_IMAGE,n=Tn.DEFAULT_MAPPING,i=cr,r=cr,s=Hn,a=Fr,o=Xi,l=ni,c=Tn.DEFAULT_ANISOTROPY,h=Ir){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zS++}),this.uuid=rl(),this.name="",this.source=new tm(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xh).x}get height(){return this.source.getSize(xh).y}get depth(){return this.source.getSize(xh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){Ze(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Ze(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ex)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yo:e.x=e.x-Math.floor(e.x);break;case cr:e.x=e.x<0?0:1;break;case nd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yo:e.y=e.y-Math.floor(e.y);break;case cr:e.y=e.y<0?0:1;break;case nd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=Ex;Tn.DEFAULT_ANISOTROPY=1;const xm=class xm{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,c=l[0],h=l[4],u=l[8],p=l[1],d=l[5],g=l[9],x=l[2],v=l[6],f=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-x)<.01&&Math.abs(g-v)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+x)<.1&&Math.abs(g+v)<.1&&Math.abs(c+d+f-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const y=(c+1)/2,S=(d+1)/2,E=(f+1)/2,w=(h+p)/4,_=(u+x)/4,M=(g+v)/4;return y>S&&y>E?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=w/i,s=_/i):S>E?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=w/r,s=M/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=_/s,r=M/s),this.set(i,r,s,n),this}let m=Math.sqrt((v-g)*(v-g)+(u-x)*(u-x)+(p-h)*(p-h));return Math.abs(m)<.001&&(m=1),this.x=(v-g)/m,this.y=(u-x)/m,this.z=(p-h)/m,this.w=Math.acos((c+d+f-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=at(this.x,e.x,n.x),this.y=at(this.y,e.y,n.y),this.z=at(this.z,e.z,n.z),this.w=at(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=at(this.x,e,n),this.y=at(this.y,e,n),this.z=at(this.z,e,n),this.w=at(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};xm.prototype.isVector4=!0;let Ot=xm;class kS extends Ls{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Ot(0,0,e,n),this.scissorTest=!1,this.viewport=new Ot(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Tn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:Hn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new tm(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Un extends kS{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class Ux extends Tn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=pn,this.minFilter=pn,this.wrapR=cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class BS extends Tn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=pn,this.minFilter=pn,this.wrapR=cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const pu=class pu{constructor(e,n,i,r,s,a,o,l,c,h,u,p,d,g,x,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c,h,u,p,d,g,x,v)}set(e,n,i,r,s,a,o,l,c,h,u,p,d,g,x,v){const f=this.elements;return f[0]=e,f[4]=n,f[8]=i,f[12]=r,f[1]=s,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=p,f[3]=d,f[7]=g,f[11]=x,f[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pu().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/Us.setFromMatrixColumn(e,0).length(),s=1/Us.setFromMatrixColumn(e,1).length(),a=1/Us.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const p=a*h,d=a*u,g=o*h,x=o*u;n[0]=l*h,n[4]=-l*u,n[8]=c,n[1]=d+g*c,n[5]=p-x*c,n[9]=-o*l,n[2]=x-p*c,n[6]=g+d*c,n[10]=a*l}else if(e.order==="YXZ"){const p=l*h,d=l*u,g=c*h,x=c*u;n[0]=p+x*o,n[4]=g*o-d,n[8]=a*c,n[1]=a*u,n[5]=a*h,n[9]=-o,n[2]=d*o-g,n[6]=x+p*o,n[10]=a*l}else if(e.order==="ZXY"){const p=l*h,d=l*u,g=c*h,x=c*u;n[0]=p-x*o,n[4]=-a*u,n[8]=g+d*o,n[1]=d+g*o,n[5]=a*h,n[9]=x-p*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){const p=a*h,d=a*u,g=o*h,x=o*u;n[0]=l*h,n[4]=g*c-d,n[8]=p*c+x,n[1]=l*u,n[5]=x*c+p,n[9]=d*c-g,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){const p=a*l,d=a*c,g=o*l,x=o*c;n[0]=l*h,n[4]=x-p*u,n[8]=g*u+d,n[1]=u,n[5]=a*h,n[9]=-o*h,n[2]=-c*h,n[6]=d*u+g,n[10]=p-x*u}else if(e.order==="XZY"){const p=a*l,d=a*c,g=o*l,x=o*c;n[0]=l*h,n[4]=-u,n[8]=c*h,n[1]=p*u+x,n[5]=a*h,n[9]=d*u-g,n[2]=g*u-d,n[6]=o*h,n[10]=x*u+p}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(HS,e,GS)}lookAt(e,n,i){const r=this.elements;return Qn.subVectors(e,n),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),yr.crossVectors(i,Qn),yr.lengthSq()===0&&(Math.abs(i.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),yr.crossVectors(i,Qn)),yr.normalize(),Cl.crossVectors(Qn,yr),r[0]=yr.x,r[4]=Cl.x,r[8]=Qn.x,r[1]=yr.y,r[5]=Cl.y,r[9]=Qn.y,r[2]=yr.z,r[6]=Cl.z,r[10]=Qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],p=i[9],d=i[13],g=i[2],x=i[6],v=i[10],f=i[14],m=i[3],y=i[7],S=i[11],E=i[15],w=r[0],_=r[4],M=r[8],R=r[12],b=r[1],C=r[5],I=r[9],H=r[13],L=r[2],V=r[6],Z=r[10],U=r[14],z=r[3],D=r[7],B=r[11],k=r[15];return s[0]=a*w+o*b+l*L+c*z,s[4]=a*_+o*C+l*V+c*D,s[8]=a*M+o*I+l*Z+c*B,s[12]=a*R+o*H+l*U+c*k,s[1]=h*w+u*b+p*L+d*z,s[5]=h*_+u*C+p*V+d*D,s[9]=h*M+u*I+p*Z+d*B,s[13]=h*R+u*H+p*U+d*k,s[2]=g*w+x*b+v*L+f*z,s[6]=g*_+x*C+v*V+f*D,s[10]=g*M+x*I+v*Z+f*B,s[14]=g*R+x*H+v*U+f*k,s[3]=m*w+y*b+S*L+E*z,s[7]=m*_+y*C+S*V+E*D,s[11]=m*M+y*I+S*Z+E*B,s[15]=m*R+y*H+S*U+E*k,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],p=e[10],d=e[14],g=e[3],x=e[7],v=e[11],f=e[15],m=l*d-c*p,y=o*d-c*u,S=o*p-l*u,E=a*d-c*h,w=a*p-l*h,_=a*u-o*h;return n*(x*m-v*y+f*S)-i*(g*m-v*E+f*w)+r*(g*y-x*E+f*_)-s*(g*S-x*w+v*_)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return n*(a*h-o*c)-i*(s*h-o*l)+r*(s*c-a*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],p=e[10],d=e[11],g=e[12],x=e[13],v=e[14],f=e[15],m=n*o-i*a,y=n*l-r*a,S=n*c-s*a,E=i*l-r*o,w=i*c-s*o,_=r*c-s*l,M=h*x-u*g,R=h*v-p*g,b=h*f-d*g,C=u*v-p*x,I=u*f-d*x,H=p*f-d*v,L=m*H-y*I+S*C+E*b-w*R+_*M;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/L;return e[0]=(o*H-l*I+c*C)*V,e[1]=(r*I-i*H-s*C)*V,e[2]=(x*_-v*w+f*E)*V,e[3]=(p*w-u*_-d*E)*V,e[4]=(l*b-a*H-c*R)*V,e[5]=(n*H-r*b+s*R)*V,e[6]=(v*S-g*_-f*y)*V,e[7]=(h*_-p*S+d*y)*V,e[8]=(a*I-o*b+c*M)*V,e[9]=(i*b-n*I-s*M)*V,e[10]=(g*w-x*S+f*m)*V,e[11]=(u*S-h*w-d*m)*V,e[12]=(o*R-a*C-l*M)*V,e[13]=(n*C-i*R+r*M)*V,e[14]=(x*y-g*E-v*m)*V,e[15]=(h*E-u*y+p*m)*V,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,a=n._y,o=n._z,l=n._w,c=s+s,h=a+a,u=o+o,p=s*c,d=s*h,g=s*u,x=a*h,v=a*u,f=o*u,m=l*c,y=l*h,S=l*u,E=i.x,w=i.y,_=i.z;return r[0]=(1-(x+f))*E,r[1]=(d+S)*E,r[2]=(g-y)*E,r[3]=0,r[4]=(d-S)*w,r[5]=(1-(p+f))*w,r[6]=(v+m)*w,r[7]=0,r[8]=(g+y)*_,r[9]=(v-m)*_,r[10]=(1-(p+x))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let a=Us.set(r[0],r[1],r[2]).length();const o=Us.set(r[4],r[5],r[6]).length(),l=Us.set(r[8],r[9],r[10]).length();s<0&&(a=-a),wi.copy(this);const c=1/a,h=1/o,u=1/l;return wi.elements[0]*=c,wi.elements[1]*=c,wi.elements[2]*=c,wi.elements[4]*=h,wi.elements[5]*=h,wi.elements[6]*=h,wi.elements[8]*=u,wi.elements[9]*=u,wi.elements[10]*=u,n.setFromRotationMatrix(wi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,n,i,r,s,a,o=Ni,l=!1){const c=this.elements,h=2*s/(n-e),u=2*s/(i-r),p=(n+e)/(n-e),d=(i+r)/(i-r);let g,x;if(l)g=s/(a-s),x=a*s/(a-s);else if(o===Ni)g=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===$o)g=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=Ni,l=!1){const c=this.elements,h=2/(n-e),u=2/(i-r),p=-(n+e)/(n-e),d=-(i+r)/(i-r);let g,x;if(l)g=1/(a-s),x=a/(a-s);else if(o===Ni)g=-2/(a-s),x=-(a+s)/(a-s);else if(o===$o)g=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};pu.prototype.isMatrix4=!0;let ft=pu;const Us=new W,wi=new ft,HS=new W(0,0,0),GS=new W(1,1,1),yr=new W,Cl=new W,Qn=new W,X0=new ft,Y0=new ai;class qn{constructor(e=0,n=0,i=0,r=qn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],p=r[6],d=r[10];switch(n){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(at(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return X0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(X0,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Y0.setFromEuler(this),this.setFromQuaternion(Y0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qn.DEFAULT_ORDER="XYZ";class Fx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let VS=0;const q0=new W,Fs=new ai,Qi=new ft,Pl=new W,Za=new W,WS=new W,XS=new ai,$0=new W(1,0,0),K0=new W(0,1,0),Z0=new W(0,0,1),Q0={type:"added"},YS={type:"removed"},Os={type:"childadded",child:null},Mh={type:"childremoved",child:null};class un extends Ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:VS++}),this.uuid=rl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=un.DEFAULT_UP.clone();const e=new W,n=new qn,i=new ai,r=new W(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ft},normalMatrix:{value:new Je}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=un.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Fs.setFromAxisAngle(e,n),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(e,n){return Fs.setFromAxisAngle(e,n),this.quaternion.premultiply(Fs),this}rotateX(e){return this.rotateOnAxis($0,e)}rotateY(e){return this.rotateOnAxis(K0,e)}rotateZ(e){return this.rotateOnAxis(Z0,e)}translateOnAxis(e,n){return q0.copy(e).applyQuaternion(this.quaternion),this.position.add(q0.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis($0,e)}translateY(e){return this.translateOnAxis(K0,e)}translateZ(e){return this.translateOnAxis(Z0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Pl.copy(e):Pl.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Za.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(Za,Pl,this.up):Qi.lookAt(Pl,Za,this.up),this.quaternion.setFromRotationMatrix(Qi),r&&(Qi.extractRotation(r.matrixWorld),Fs.setFromRotationMatrix(Qi),this.quaternion.premultiply(Fs.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(vt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Q0),Os.child=e,this.dispatchEvent(Os),Os.child=null):vt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(YS),Mh.child=e,this.dispatchEvent(Mh),Mh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Q0),Os.child=e,this.dispatchEvent(Os),Os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Za,e,WS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Za,XS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(n){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),p=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),p.length>0&&(i.skeletons=p),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}un.DEFAULT_UP=new W(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Jt extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}}const qS={type:"move"};class yh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const v=n.getJointPose(x,i),f=this._getHandJoint(c,x);v!==null&&(f.matrix.fromArray(v.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=v.radius),f.visible=v!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&p>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qS)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Jt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const Ox={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sr={h:0,s:0,l:0},Ll={h:0,s:0,l:0};function Sh(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class De{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=ei){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=ut.workingColorSpace){return this.r=e,this.g=n,this.b=i,ut.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=ut.workingColorSpace){if(e=LS(e,1),n=at(n,0,1),i=at(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=Sh(a,s,e+1/3),this.g=Sh(a,s,e),this.b=Sh(a,s,e-1/3)}return ut.colorSpaceToWorking(this,r),this}setStyle(e,n=ei){function i(s){s!==void 0&&parseFloat(s)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:Ze("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=ei){const i=Ox[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}copyLinearToSRGB(e){return this.r=_a(e.r),this.g=_a(e.g),this.b=_a(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ei){return ut.workingToColorSpace(wn.copy(this),e),Math.round(at(wn.r*255,0,255))*65536+Math.round(at(wn.g*255,0,255))*256+Math.round(at(wn.b*255,0,255))}getHexString(e=ei){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=ut.workingColorSpace){ut.workingToColorSpace(wn.copy(this),n);const i=wn.r,r=wn.g,s=wn.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,n=ut.workingColorSpace){return ut.workingToColorSpace(wn.copy(this),n),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=ei){ut.workingToColorSpace(wn.copy(this),e);const n=wn.r,i=wn.g,r=wn.b;return e!==ei?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(Sr),this.setHSL(Sr.h+e,Sr.s+n,Sr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Sr),e.getHSL(Ll);const i=mh(Sr.h,Ll.h,n),r=mh(Sr.s,Ll.s,n),s=mh(Sr.l,Ll.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const wn=new De;De.NAMES=Ox;class nm{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new De(e),this.density=n}clone(){return new nm(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class im extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const Ei=new W,Ji=new W,wh=new W,ji=new W,zs=new W,ks=new W,J0=new W,Eh=new W,Th=new W,Ah=new W,bh=new Ot,Rh=new Ot,Ch=new Ot;class Li{constructor(e=new W,n=new W,i=new W){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),Ei.subVectors(e,n),r.cross(Ei);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){Ei.subVectors(r,n),Ji.subVectors(i,n),wh.subVectors(e,n);const a=Ei.dot(Ei),o=Ei.dot(Ji),l=Ei.dot(wh),c=Ji.dot(Ji),h=Ji.dot(wh),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;const p=1/u,d=(c*l-o*h)*p,g=(a*h-o*l)*p;return s.set(1-d-g,g,d)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(e,n,i,r,s,a,o,l){return this.getBarycoord(e,n,i,r,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ji.x),l.addScaledVector(a,ji.y),l.addScaledVector(o,ji.z),l)}static getInterpolatedAttribute(e,n,i,r,s,a){return bh.setScalar(0),Rh.setScalar(0),Ch.setScalar(0),bh.fromBufferAttribute(e,n),Rh.fromBufferAttribute(e,i),Ch.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(bh,s.x),a.addScaledVector(Rh,s.y),a.addScaledVector(Ch,s.z),a}static isFrontFacing(e,n,i,r){return Ei.subVectors(i,n),Ji.subVectors(e,n),Ei.cross(Ji).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),Ei.cross(Ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Li.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Li.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return Li.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return Li.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Li.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let a,o;zs.subVectors(r,i),ks.subVectors(s,i),Eh.subVectors(e,i);const l=zs.dot(Eh),c=ks.dot(Eh);if(l<=0&&c<=0)return n.copy(i);Th.subVectors(e,r);const h=zs.dot(Th),u=ks.dot(Th);if(h>=0&&u<=h)return n.copy(r);const p=l*u-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),n.copy(i).addScaledVector(zs,a);Ah.subVectors(e,s);const d=zs.dot(Ah),g=ks.dot(Ah);if(g>=0&&d<=g)return n.copy(s);const x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),n.copy(i).addScaledVector(ks,o);const v=h*g-d*u;if(v<=0&&u-h>=0&&d-g>=0)return J0.subVectors(s,r),o=(u-h)/(u-h+(d-g)),n.copy(r).addScaledVector(J0,o);const f=1/(v+x+p);return a=x*f,o=p*f,n.copy(i).addScaledVector(zs,a).addScaledVector(ks,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ts{constructor(e=new W(1/0,1/0,1/0),n=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Ti.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Ti.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=Ti.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ti):Ti.fromBufferAttribute(s,a),Ti.applyMatrix4(e.matrixWorld),this.expandByPoint(Ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Il.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Il.copy(i.boundingBox)),Il.applyMatrix4(e.matrixWorld),this.union(Il)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ti),Ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qa),Nl.subVectors(this.max,Qa),Bs.subVectors(e.a,Qa),Hs.subVectors(e.b,Qa),Gs.subVectors(e.c,Qa),wr.subVectors(Hs,Bs),Er.subVectors(Gs,Hs),rs.subVectors(Bs,Gs);let n=[0,-wr.z,wr.y,0,-Er.z,Er.y,0,-rs.z,rs.y,wr.z,0,-wr.x,Er.z,0,-Er.x,rs.z,0,-rs.x,-wr.y,wr.x,0,-Er.y,Er.x,0,-rs.y,rs.x,0];return!Ph(n,Bs,Hs,Gs,Nl)||(n=[1,0,0,0,1,0,0,0,1],!Ph(n,Bs,Hs,Gs,Nl))?!1:(Dl.crossVectors(wr,Er),n=[Dl.x,Dl.y,Dl.z],Ph(n,Bs,Hs,Gs,Nl))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(er[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),er[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),er[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),er[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),er[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),er[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),er[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),er[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(er),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const er=[new W,new W,new W,new W,new W,new W,new W,new W],Ti=new W,Il=new ts,Bs=new W,Hs=new W,Gs=new W,wr=new W,Er=new W,rs=new W,Qa=new W,Nl=new W,Dl=new W,ss=new W;function Ph(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){ss.fromArray(t,s);const o=r.x*Math.abs(ss.x)+r.y*Math.abs(ss.y)+r.z*Math.abs(ss.z),l=e.dot(ss),c=n.dot(ss),h=i.dot(ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const qt=new W,Ul=new Te;let $S=0;class Gt extends Ls{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$S++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=AS,this.updateRanges=[],this.gpuType=Ii,this.version=0,this._normalizationScale=e!==void 0?em(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Ul.fromBufferAttribute(this,n),Ul.applyMatrix3(e),this.setXY(n,Ul.x,Ul.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)qt.fromBufferAttribute(this,n),qt.applyMatrix3(e),this.setXYZ(n,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)qt.fromBufferAttribute(this,n),qt.applyMatrix4(e),this.setXYZ(n,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)qt.fromBufferAttribute(this,n),qt.applyNormalMatrix(e),this.setXYZ(n,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)qt.fromBufferAttribute(this,n),qt.transformDirection(e),this.setXYZ(n,qt.x,qt.y,qt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):NS(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):DS(e,this.array)}}class zx extends Gt{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class kx extends Gt{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class nt extends Gt{constructor(e,n,i){super(new Float32Array(e),n,i)}}const KS=new ts,Ja=new W,Lh=new W;class Fa{constructor(e=new W,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):KS.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ja.subVectors(e,this.center);const n=Ja.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Ja,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ja.copy(e.center).add(Lh)),this.expandByPoint(Ja.copy(e.center).sub(Lh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let ZS=0;const ui=new ft,Ih=new un,Vs=new W,Jn=new ts,ja=new ts,an=new W;class Rt extends Ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ZS++}),this.uuid=rl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(bS(e)?kx:zx)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Je().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,n,i){return ui.makeTranslation(e,n,i),this.applyMatrix4(ui),this}scale(e,n,i){return ui.makeScale(e,n,i),this.applyMatrix4(ui),this}lookAt(e){return Ih.lookAt(e),Ih.updateMatrix(),this.applyMatrix4(Ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new nt(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ts);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];Jn.setFromBufferAttribute(s),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fa);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){const i=this.boundingSphere.center;if(Jn.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){const o=n[s];ja.setFromBufferAttribute(o),this.morphTargetsRelative?(an.addVectors(Jn.min,ja.min),Jn.expandByPoint(an),an.addVectors(Jn.max,ja.max),Jn.expandByPoint(an)):(Jn.expandByPoint(ja.min),Jn.expandByPoint(ja.max))}Jn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)an.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(an));if(n)for(let s=0,a=n.length;s<a;s++){const o=n[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)an.fromBufferAttribute(o,c),l&&(Vs.fromBufferAttribute(e,c),an.add(Vs)),r=Math.max(r,i.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Gt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new W,l[R]=new W;const h=new W,u=new W,p=new W,d=new Te,g=new Te,x=new Te,v=new W,f=new W;function m(R,b,C){c[R]=c[b]=c[C]=1,h.fromBufferAttribute(i,R),u.fromBufferAttribute(i,b),p.fromBufferAttribute(i,C),d.fromBufferAttribute(s,R),g.fromBufferAttribute(s,b),x.fromBufferAttribute(s,C),u.sub(h),p.sub(h),g.sub(d),x.sub(d);const I=1/(g.x*x.y-x.x*g.y);isFinite(I)&&(v.copy(u).multiplyScalar(x.y).addScaledVector(p,-g.y).multiplyScalar(I),f.copy(p).multiplyScalar(g.x).addScaledVector(u,-x.x).multiplyScalar(I),o[R].add(v),o[b].add(v),o[C].add(v),l[R].add(f),l[b].add(f),l[C].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,b=y.length;R<b;++R){const C=y[R],I=C.start,H=C.count;for(let L=I,V=I+H;L<V;L+=3)m(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const S=new W,E=new W,w=new W,_=new W;function M(R){w.fromBufferAttribute(r,R),_.copy(w);const b=o[R];S.copy(b),S.sub(w.multiplyScalar(w.dot(b))).normalize(),E.crossVectors(_,b);const I=E.dot(l[R])<0?-1:1;a.setXYZW(R,S.x,S.y,S.z,I)}for(let R=0,b=i.count;R<b;++R)c[R]&&M(R);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Gt(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let p=0,d=i.count;p<d;p++)i.setXYZ(p,0,0,0);const r=new W,s=new W,a=new W,o=new W,l=new W,c=new W,h=new W,u=new W;if(e)for(let p=0,d=e.count;p<d;p+=3){const g=e.getX(p+0),x=e.getX(p+1),v=e.getX(p+2);r.fromBufferAttribute(n,g),s.fromBufferAttribute(n,x),a.fromBufferAttribute(n,v),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,v),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let p=0,d=n.count;p<d;p+=3)r.fromBufferAttribute(n,p+0),s.fromBufferAttribute(n,p+1),a.fromBufferAttribute(n,p+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)an.fromBufferAttribute(e,n),an.normalize(),e.setXYZ(n,an.x,an.y,an.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,p=new c.constructor(l.length*h);let d=0,g=0;for(let x=0,v=l.length;x<v;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let f=0;f<h;f++)p[g++]=c[d++]}return new Gt(p,h,u)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Rt,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);n.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){const p=c[h],d=e(p,i);l.push(d)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){const d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(n))}const s=e.morphAttributes;for(const c in s){const h=[],u=s[c];for(let p=0,d=u.length;p<d;p++)h.push(u[p].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Nh=new W,QS=new W,JS=new Je;class Rr{constructor(e=new W(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=Nh.subVectors(i,n).cross(QS.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(Nh),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:n.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||JS.getNormalMatrix(e),r=this.coplanarPoint(Nh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let jS=0;class _r extends Ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jS++}),this.uuid=rl(),this.name="",this.type="Material",this.blending=To,this.side=As,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sx,this.blendDst=wx,this.blendEquation=Zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=Wo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=MS,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dh,this.stencilZFail=dh,this.stencilZPass=dh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){Ze(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Ze(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(n){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new De().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Rr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Te().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Te().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const tr=new W,Dh=new W,Fl=new W,Ol=new W;class Bx{constructor(e=new W,n=new W(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,tr)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=tr.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(tr.copy(this.origin).addScaledVector(this.direction,n),tr.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Dh.copy(e).add(n).multiplyScalar(.5),Fl.copy(n).sub(e).normalize(),Ol.copy(this.origin).sub(Dh);const s=e.distanceTo(n)*.5,a=-this.direction.dot(Fl),o=Ol.dot(this.direction),l=-Ol.dot(Fl),c=Ol.lengthSq(),h=Math.abs(1-a*a);let u,p,d,g;if(h>0)if(u=a*l-o,p=a*o-l,g=s*h,u>=0)if(p>=-g)if(p<=g){const x=1/h;u*=x,p*=x,d=u*(u+a*p+2*o)+p*(a*u+p+2*l)+c}else p=s,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*l)+c;else p=-s,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*l)+c;else p<=-g?(u=Math.max(0,-(-a*s+o)),p=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+p*(p+2*l)+c):p<=g?(u=0,p=Math.min(Math.max(-s,-l),s),d=p*(p+2*l)+c):(u=Math.max(0,-(a*s+o)),p=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+p*(p+2*l)+c);else p=a>0?-s:s,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Dh).addScaledVector(Fl,p),d}intersectSphere(e,n){if(e.radius<0)return null;tr.subVectors(e.center,this.origin);const i=tr.dot(this.direction),r=tr.dot(tr)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,r=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,r=(e.min.x-p.x)*c),h>=0?(s=(e.min.y-p.y)*h,a=(e.max.y-p.y)*h):(s=(e.max.y-p.y)*h,a=(e.min.y-p.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-p.z)*u,l=(e.max.z-p.z)*u):(o=(e.max.z-p.z)*u,l=(e.min.z-p.z)*u),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,tr)!==null}intersectTriangle(e,n,i,r,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,p=e.y-a.y,d=e.z-a.z,g=n.x-a.x,x=n.y-a.y,v=n.z-a.z,f=i.x-a.x,m=i.y-a.y,y=i.z-a.z,S=Math.abs(l),E=Math.abs(c),w=Math.abs(h);let _,M,R,b,C,I,H,L,V,Z,U,z;if(S>=E&&S>=w?(R=l,I=u,V=g,z=f,l>=0?(_=c,M=h,b=p,C=d,H=x,L=v,Z=m,U=y):(_=h,M=c,b=d,C=p,H=v,L=x,Z=y,U=m)):E>=w?(R=c,I=p,V=x,z=m,c>=0?(_=h,M=l,b=d,C=u,H=v,L=g,Z=y,U=f):(_=l,M=h,b=u,C=d,H=g,L=v,Z=f,U=y)):(R=h,I=d,V=v,z=y,h>=0?(_=l,M=c,b=u,C=p,H=g,L=x,Z=f,U=m):(_=c,M=l,b=p,C=u,H=x,L=g,Z=m,U=f)),R===0)return null;const D=_/R,B=M/R,k=1/R,j=b-D*I,ge=C-B*I,$=H-D*V,ue=L-B*V,ve=Z-D*z,oe=U-B*z,fe=ve*ue-oe*$,Le=j*oe-ge*ve,Ye=$*ge-ue*j;if(r){if(fe<0||Le<0||Ye<0)return null}else if((fe<0||Le<0||Ye<0)&&(fe>0||Le>0||Ye>0))return null;const Fe=fe+Le+Ye;if(Fe===0)return null;const qe=k*(fe*I+Le*V+Ye*z);return(Fe>0?qe<0:qe>0)?null:this.at(qe/Fe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $n extends _r{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Lu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const j0=new ft,as=new Bx,zl=new Fa,eg=new W,kl=new W,Bl=new W,Hl=new W,Uh=new W,Gl=new W,tg=new W,Vl=new W;class dt extends un{constructor(e=new Rt,n=new $n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Gl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],u=s[l];h!==0&&(Uh.fromBufferAttribute(u,e),a?Gl.addScaledVector(Uh,h):Gl.addScaledVector(Uh.sub(n),h))}n.add(Gl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),zl.copy(i.boundingSphere),zl.applyMatrix4(s),as.copy(e.ray).recast(e.near),!(zl.containsPoint(as.origin)===!1&&(as.intersectSphere(zl,eg)===null||as.origin.distanceToSquared(eg)>(e.far-e.near)**2))&&(j0.copy(s).invert(),as.copy(e.ray).applyMatrix4(j0),!(i.boundingBox!==null&&as.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,as)))}_computeIntersections(e,n,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,p=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=p.length;g<x;g++){const v=p[g],f=a[v.materialIndex],m=Math.max(v.start,d.start),y=Math.min(o.count,Math.min(v.start+v.count,d.start+d.count));for(let S=m,E=y;S<E;S+=3){const w=o.getX(S),_=o.getX(S+1),M=o.getX(S+2);r=Wl(this,f,e,i,c,h,u,w,_,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{const g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let v=g,f=x;v<f;v+=3){const m=o.getX(v),y=o.getX(v+1),S=o.getX(v+2);r=Wl(this,a,e,i,c,h,u,m,y,S),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=p.length;g<x;g++){const v=p[g],f=a[v.materialIndex],m=Math.max(v.start,d.start),y=Math.min(l.count,Math.min(v.start+v.count,d.start+d.count));for(let S=m,E=y;S<E;S+=3){const w=S,_=S+1,M=S+2;r=Wl(this,f,e,i,c,h,u,w,_,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{const g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let v=g,f=x;v<f;v+=3){const m=v,y=v+1,S=v+2;r=Wl(this,a,e,i,c,h,u,m,y,S),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}}}function ew(t,e,n,i,r,s,a,o){let l;if(e.side===Nn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===As,o),l===null)return null;Vl.copy(o),Vl.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(Vl);return c<n.near||c>n.far?null:{distance:c,point:Vl.clone(),object:t}}function Wl(t,e,n,i,r,s,a,o,l,c){t.getVertexPosition(o,kl),t.getVertexPosition(l,Bl),t.getVertexPosition(c,Hl);const h=ew(t,e,n,i,kl,Bl,Hl,tg);if(h){const u=new W;Li.getBarycoord(tg,kl,Bl,Hl,u),r&&(h.uv=Li.getInterpolatedAttribute(r,o,l,c,u,new Te)),s&&(h.uv1=Li.getInterpolatedAttribute(s,o,l,c,u,new Te)),a&&(h.normal=Li.getInterpolatedAttribute(a,o,l,c,u,new W),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const p={a:o,b:l,c,normal:new W,materialIndex:0};Li.getNormal(kl,Bl,Hl,p.normal),h.face=p,h.barycoord=u}return h}class Hx extends Tn{constructor(e=null,n=1,i=1,r,s,a,o,l,c=pn,h=pn,u,p){super(null,a,o,l,c,h,r,s,u,p),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ng extends Gt{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ws=new ft,ig=new ft,Xl=[],rg=new ts,tw=new ft,eo=new dt,to=new Fa;class qr extends dt{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new ng(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,tw)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new ts),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Ws),rg.copy(e.boundingBox).applyMatrix4(Ws),this.boundingBox.union(rg)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fa),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Ws),to.copy(e.boundingSphere).applyMatrix4(Ws),this.boundingSphere.union(to)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(eo.geometry=this.geometry,eo.material=this.material,eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),to.copy(this.boundingSphere),to.applyMatrix4(i),e.ray.intersectsSphere(to)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ws),ig.multiplyMatrices(i,Ws),eo.matrixWorld=ig,eo.raycast(e,Xl);for(let a=0,o=Xl.length;a<o;a++){const l=Xl[a];l.instanceId=s,l.object=this,n.push(l)}Xl.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new ng(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Hx(new Float32Array(r*this.count),r,this.count,Zp,Ii));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const os=new Fa,nw=new Te(.5,.5),Yl=new W;class Ko{constructor(e=new Rr,n=new Rr,i=new Rr,r=new Rr,s=new Rr,a=new Rr){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Ni,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],p=s[6],d=s[7],g=s[8],x=s[9],v=s[10],f=s[11],m=s[12],y=s[13],S=s[14],E=s[15];if(r[0].setComponents(c-a,d-h,f-g,E-m).normalize(),r[1].setComponents(c+a,d+h,f+g,E+m).normalize(),r[2].setComponents(c+o,d+u,f+x,E+y).normalize(),r[3].setComponents(c-o,d-u,f-x,E-y).normalize(),i)r[4].setComponents(l,p,v,S).normalize(),r[5].setComponents(c-l,d-p,f-v,E-S).normalize();else if(r[4].setComponents(c-l,d-p,f-v,E-S).normalize(),n===Ni)r[5].setComponents(c+l,d+p,f+v,E+S).normalize();else if(n===$o)r[5].setComponents(l,p,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),os.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(e){os.center.set(0,0,0);const n=nw.distanceTo(e.center);return os.radius=.7071067811865476+n,os.applyMatrix4(e.matrixWorld),this.intersectsSphere(os)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Yl.x=r.normal.x>0?e.max.x:e.min.x,Yl.y=r.normal.y>0?e.max.y:e.min.y,Yl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Yl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const sg=new ft;class rm{constructor(){this.coordinateSystem=Ni,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];sg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Ko),i[r].setFromProjectionMatrix(sg,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new Ko),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new rm().copy(this)}}class Gx extends _r{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const ag=new ft,Dd=new Bx,ql=new Fa,$l=new W;class Vx extends un{constructor(e=new Rt,n=new Gx){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ql.copy(i.boundingSphere),ql.applyMatrix4(r),ql.radius+=s,e.ray.intersectsSphere(ql)===!1)return;ag.copy(r).invert(),Dd.copy(e.ray).applyMatrix4(ag);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){const p=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=p,x=d;g<x;g++){const v=c.getX(g);$l.fromBufferAttribute(u,v),og($l,v,l,r,e,n,this)}}else{const p=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=p,x=d;g<x;g++)$l.fromBufferAttribute(u,g),og($l,g,l,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function og(t,e,n,i,r,s,a){const o=Dd.distanceSqToPoint(t);if(o<n){const l=new W;Dd.closestPointToPoint(t,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Wx extends Tn{constructor(e=[],n=ba,i,r,s,a,o,l,c,h){super(e,n,i,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class iw extends Tn{constructor(e,n,i,r,s,a,o,l,c){super(e,n,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Pa extends Tn{constructor(e,n,i=$i,r,s,a,o=pn,l=pn,c,h=Qr,u=1){if(h!==Qr&&h!==Or)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:e,height:n,depth:u};super(p,r,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class Xx extends Pa{constructor(e,n=$i,i=ba,r,s,a=pn,o=pn,l,c=Qr){const h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,n,i,r,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Yx extends Tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Oa extends Rt{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],u=[];let p=0,d=0;g("z","y","x",-1,-1,i,n,e,a,s,0),g("z","y","x",1,-1,i,n,-e,a,s,1),g("x","z","y",1,1,e,i,n,r,a,2),g("x","z","y",1,-1,e,i,-n,r,a,3),g("x","y","z",1,-1,e,n,i,r,s,4),g("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(u,2));function g(x,v,f,m,y,S,E,w,_,M,R){const b=S/_,C=E/M,I=S/2,H=E/2,L=w/2,V=_+1,Z=M+1;let U=0,z=0;const D=new W;for(let B=0;B<Z;B++){const k=B*C-H;for(let j=0;j<V;j++){const ge=j*b-I;D[x]=ge*m,D[v]=k*y,D[f]=L,c.push(D.x,D.y,D.z),D[x]=0,D[v]=0,D[f]=w>0?1:-1,h.push(D.x,D.y,D.z),u.push(j/_),u.push(1-B/M),U+=1}}for(let B=0;B<M;B++)for(let k=0;k<_;k++){const j=p+k+V*B,ge=p+k+V*(B+1),$=p+(k+1)+V*(B+1),ue=p+(k+1)+V*B;l.push(j,ge,ue),l.push(ge,$,ue),z+=6}o.addGroup(d,z,R),d+=z,p+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oa(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class sm extends Rt{constructor(e=1,n=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:n,capSegments:i,radialSegments:r,heightSegments:s},n=Math.max(0,n),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const a=[],o=[],l=[],c=[],h=n/2,u=Math.PI/2*e,p=n,d=2*u+p,g=i*2+s,x=r+1,v=new W,f=new W;for(let m=0;m<=g;m++){let y=0,S=0,E=0,w=0;if(m<=i){const R=m/i,b=R*Math.PI/2;S=-h-e*Math.cos(b),E=e*Math.sin(b),w=-e*Math.cos(b),y=R*u}else if(m<=i+s){const R=(m-i)/s;S=-h+R*n,E=e,w=0,y=u+R*p}else{const R=(m-i-s)/i,b=R*Math.PI/2;S=h+e*Math.sin(b),E=e*Math.cos(b),w=e*Math.sin(b),y=u+p+R*u}const _=Math.max(0,Math.min(1,y/d));let M=0;m===0?M=.5/r:m===g&&(M=-.5/r);for(let R=0;R<=r;R++){const b=R/r,C=b*Math.PI*2,I=Math.sin(C),H=Math.cos(C);f.x=-E*H,f.y=S,f.z=E*I,o.push(f.x,f.y,f.z),v.set(-E*H,w,E*I),v.normalize(),l.push(v.x,v.y,v.z),c.push(b+M,_)}if(m>0){const R=(m-1)*x;for(let b=0;b<r;b++){const C=R+b,I=R+b+1,H=m*x+b,L=m*x+b+1;a.push(C,I,H),a.push(I,L,H)}}}this.setIndex(a),this.setAttribute("position",new nt(o,3)),this.setAttribute("normal",new nt(l,3)),this.setAttribute("uv",new nt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sm(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class _i extends Rt{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const s=[],a=[],o=[],l=[],c=new W,h=new Te;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=n;u++,p+=3){const d=i+u/n*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/e+1)/2,h.y=(a[p+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=n;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new nt(a,3)),this.setAttribute("normal",new nt(o,3)),this.setAttribute("uv",new nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _i(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class am extends Rt{constructor(e=1,n=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const h=[],u=[],p=[],d=[];let g=0;const x=[],v=i/2;let f=0;m(),a===!1&&(e>0&&y(!0),n>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new nt(u,3)),this.setAttribute("normal",new nt(p,3)),this.setAttribute("uv",new nt(d,2));function m(){const S=new W,E=new W;let w=0;const _=(n-e)/i;for(let M=0;M<=s;M++){const R=[],b=M/s,C=b*(n-e)+e;for(let I=0;I<=r;I++){const H=I/r,L=H*l+o,V=Math.sin(L),Z=Math.cos(L);E.x=C*V,E.y=-b*i+v,E.z=C*Z,u.push(E.x,E.y,E.z),S.set(V,_,Z).normalize(),p.push(S.x,S.y,S.z),d.push(H,1-b),R.push(g++)}x.push(R)}for(let M=0;M<r;M++)for(let R=0;R<s;R++){const b=x[R][M],C=x[R+1][M],I=x[R+1][M+1],H=x[R][M+1];(e>0||R!==0)&&(h.push(b,C,H),w+=3),(n>0||R!==s-1)&&(h.push(C,I,H),w+=3)}c.addGroup(f,w,0),f+=w}function y(S){const E=g,w=new Te,_=new W;let M=0;const R=S===!0?e:n,b=S===!0?1:-1;for(let I=1;I<=r;I++)u.push(0,v*b,0),p.push(0,b,0),d.push(.5,.5),g++;const C=g;for(let I=0;I<=r;I++){const L=I/r*l+o,V=Math.cos(L),Z=Math.sin(L);_.x=R*Z,_.y=v*b,_.z=R*V,u.push(_.x,_.y,_.z),p.push(0,b,0),w.x=V*.5+.5,w.y=Z*.5*b+.5,d.push(w.x,w.y),g++}for(let I=0;I<r;I++){const H=E+I,L=C+I;S===!0?h.push(L,L+1,H):h.push(L+1,L,H),M+=3}c.addGroup(f,M,S===!0?1:2),f+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new am(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Zo extends am{constructor(e=1,n=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,n,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Zo(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Nu extends Rt{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};const s=[],a=[];o(r),c(i),h(),this.setAttribute("position",new nt(s,3)),this.setAttribute("normal",new nt(s.slice(),3)),this.setAttribute("uv",new nt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(m){const y=new W,S=new W,E=new W;for(let w=0;w<n.length;w+=3)d(n[w+0],y),d(n[w+1],S),d(n[w+2],E),l(y,S,E,m)}function l(m,y,S,E){const w=E+1,_=[];for(let M=0;M<=w;M++){_[M]=[];const R=m.clone().lerp(S,M/w),b=y.clone().lerp(S,M/w),C=w-M;for(let I=0;I<=C;I++)I===0&&M===w?_[M][I]=R:_[M][I]=R.clone().lerp(b,I/C)}for(let M=0;M<w;M++)for(let R=0;R<2*(w-M)-1;R++){const b=Math.floor(R/2);R%2===0?(p(_[M][b+1]),p(_[M+1][b]),p(_[M][b])):(p(_[M][b+1]),p(_[M+1][b+1]),p(_[M+1][b]))}}function c(m){const y=new W;for(let S=0;S<s.length;S+=3)y.x=s[S+0],y.y=s[S+1],y.z=s[S+2],y.normalize().multiplyScalar(m),s[S+0]=y.x,s[S+1]=y.y,s[S+2]=y.z}function h(){const m=new W;for(let y=0;y<s.length;y+=3){m.x=s[y+0],m.y=s[y+1],m.z=s[y+2];const S=v(m)/2/Math.PI+.5,E=f(m)/Math.PI+.5;a.push(S,1-E)}g(),u()}function u(){for(let m=0;m<a.length;m+=6){const y=a[m+0],S=a[m+2],E=a[m+4],w=Math.max(y,S,E),_=Math.min(y,S,E);w>.9&&_<.1&&(y<.2&&(a[m+0]+=1),S<.2&&(a[m+2]+=1),E<.2&&(a[m+4]+=1))}}function p(m){s.push(m.x,m.y,m.z)}function d(m,y){const S=m*3;y.x=e[S+0],y.y=e[S+1],y.z=e[S+2]}function g(){const m=new W,y=new W,S=new W,E=new W,w=new Te,_=new Te,M=new Te;for(let R=0,b=0;R<s.length;R+=9,b+=6){m.set(s[R+0],s[R+1],s[R+2]),y.set(s[R+3],s[R+4],s[R+5]),S.set(s[R+6],s[R+7],s[R+8]),w.set(a[b+0],a[b+1]),_.set(a[b+2],a[b+3]),M.set(a[b+4],a[b+5]),E.copy(m).add(y).add(S).divideScalar(3);const C=v(E);x(w,b+0,m,C),x(_,b+2,y,C),x(M,b+4,S,C)}}function x(m,y,S,E){E<0&&m.x===1&&(a[y]=m.x-1),S.x===0&&S.z===0&&(a[y]=E/2/Math.PI+.5)}function v(m){return Math.atan2(m.z,-m.x)}function f(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nu(e.vertices,e.indices,e.radius,e.detail)}}class rw{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,n){const i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let i,r=this.getPoint(0),s=0;n.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){const i=this.getLengths();let r=0;const s=i.length;let a;n?a=n:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);const h=i[r],p=i[r+1]-h,d=(a-h)/p;return(r+d)/(s-1)}getTangent(e,n){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=n||(a.isVector2?new Te:new W);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,n){const i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){const i=new W,r=[],s=[],a=[],o=new W,l=new ft;for(let d=0;d<=e;d++){const g=d/e;r[d]=this.getTangentAt(g,new W)}s[0]=new W,a[0]=new W;let c=Number.MAX_VALUE;const h=Math.abs(r[0].x),u=Math.abs(r[0].y),p=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),p<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(r[d-1],r[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(at(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(r[d],s[d])}if(n===!0){let d=Math.acos(at(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],d*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}function om(){let t=0,e=0,n=0,i=0;function r(s,a,o,l){t=s,e=o,n=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let p=(a-s)/c-(o-s)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;p*=h,d*=h,r(a,o,p,d)},calc:function(s){const a=s*s,o=a*s;return t+e*s+n*a+i*o}}}const lg=new W,cg=new W,Fh=new om,Oh=new om,zh=new om;class sw extends rw{constructor(e=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=r}getPoint(e,n=new W){const i=n,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:(cg.subVectors(r[0],r[1]).add(r[0]),c=cg);const u=r[o%s],p=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(lg.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=lg),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(p),d),v=Math.pow(p.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),v<1e-4&&(v=x),Fh.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,g,x,v),Oh.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,g,x,v),zh.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,g,x,v)}else this.curveType==="catmullrom"&&(Fh.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),Oh.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),zh.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return i.set(Fh.calc(l),Oh.calc(l),zh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(new W().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}class Du extends Nu{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new Du(e.radius,e.detail)}}class sl extends Rt{constructor(e=[new Te(0,-.5),new Te(.5,0),new Te(0,.5)],n=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:n,phiStart:i,phiLength:r},n=Math.floor(n),r=at(r,0,Math.PI*2);const s=[],a=[],o=[],l=[],c=[],h=1/n,u=new W,p=new Te,d=new W,g=new W,x=new W;let v=0,f=0;for(let m=0;m<=e.length-1;m++)switch(m){case 0:v=e[m+1].x-e[m].x,f=e[m+1].y-e[m].y,d.x=f*1,d.y=-v,d.z=f*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:v=e[m+1].x-e[m].x,f=e[m+1].y-e[m].y,d.x=f*1,d.y=-v,d.z=f*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let m=0;m<=n;m++){const y=i+m*h*r,S=Math.sin(y),E=Math.cos(y);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*S,u.y=e[w].y,u.z=e[w].x*E,a.push(u.x,u.y,u.z),p.x=m/n,p.y=w/(e.length-1),o.push(p.x,p.y);const _=l[3*w+0]*S,M=l[3*w+1],R=l[3*w+0]*E;c.push(_,M,R)}}for(let m=0;m<n;m++)for(let y=0;y<e.length-1;y++){const S=y+m*e.length,E=S,w=S+e.length,_=S+e.length+1,M=S+1;s.push(E,w,M),s.push(_,M,w)}this.setIndex(s),this.setAttribute("position",new nt(a,3)),this.setAttribute("uv",new nt(o,2)),this.setAttribute("normal",new nt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sl(e.points,e.segments,e.phiStart,e.phiLength)}}class lm extends Nu{constructor(e=1,n=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,n),this.type="OctahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new lm(e.radius,e.detail)}}class Rs extends Rt{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,a=n/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,u=e/o,p=n/l,d=[],g=[],x=[],v=[];for(let f=0;f<h;f++){const m=f*p-a;for(let y=0;y<c;y++){const S=y*u-s;g.push(S,-m,0),x.push(0,0,1),v.push(y/o),v.push(1-f/l)}}for(let f=0;f<l;f++)for(let m=0;m<o;m++){const y=m+c*f,S=m+c*(f+1),E=m+1+c*(f+1),w=m+1+c*f;d.push(y,S,w),d.push(S,E,w)}this.setIndex(d),this.setAttribute("position",new nt(g,3)),this.setAttribute("normal",new nt(x,3)),this.setAttribute("uv",new nt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rs(e.width,e.height,e.widthSegments,e.heightSegments)}}class al extends Rt{constructor(e=.5,n=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);const o=[],l=[],c=[],h=[];let u=e;const p=(n-e)/r,d=new W,g=new Te;for(let x=0;x<=r;x++){for(let v=0;v<=i;v++){const f=s+v/i*a;d.x=u*Math.cos(f),d.y=u*Math.sin(f),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/n+1)/2,g.y=(d.y/n+1)/2,h.push(g.x,g.y)}u+=p}for(let x=0;x<r;x++){const v=x*(i+1);for(let f=0;f<i;f++){const m=f+v,y=m,S=m+i+1,E=m+i+2,w=m+1;o.push(y,S,w),o.push(S,E,w)}}this.setIndex(o),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(c,3)),this.setAttribute("uv",new nt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new al(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class dn extends Rt{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new W,p=new W,d=[],g=[],x=[],v=[];for(let f=0;f<=i;f++){const m=[],y=f/i,S=a+y*o,E=e*Math.cos(S),w=Math.sqrt(e*e-E*E);let _=0;f===0&&a===0?_=.5/n:f===i&&l===Math.PI&&(_=-.5/n);for(let M=0;M<=n;M++){const R=M/n,b=r+R*s;u.x=-w*Math.cos(b),u.y=E,u.z=w*Math.sin(b),g.push(u.x,u.y,u.z),p.copy(u).normalize(),x.push(p.x,p.y,p.z),v.push(R+_,1-y),m.push(c++)}h.push(m)}for(let f=0;f<i;f++)for(let m=0;m<n;m++){const y=h[f][m+1],S=h[f][m],E=h[f+1][m],w=h[f+1][m+1];(f!==0||a>0)&&d.push(y,S,w),(f!==i-1||l<Math.PI)&&d.push(S,E,w)}this.setIndex(d),this.setAttribute("position",new nt(g,3)),this.setAttribute("normal",new nt(x,3)),this.setAttribute("uv",new nt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class gs extends Rt{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],h=[],u=[],p=new W,d=new W,g=new W;for(let x=0;x<=i;x++){const v=a+x/i*o;for(let f=0;f<=r;f++){const m=f/r*s;d.x=(e+n*Math.cos(v))*Math.cos(m),d.y=(e+n*Math.cos(v))*Math.sin(m),d.z=n*Math.sin(v),c.push(d.x,d.y,d.z),p.x=e*Math.cos(m),p.y=e*Math.sin(m),g.subVectors(d,p).normalize(),h.push(g.x,g.y,g.z),u.push(f/r),u.push(x/i)}}for(let x=1;x<=i;x++)for(let v=1;v<=r;v++){const f=(r+1)*x+v-1,m=(r+1)*(x-1)+v-1,y=(r+1)*(x-1)+v,S=(r+1)*x+v;l.push(f,m,S),l.push(m,y,S)}this.setIndex(l),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gs(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function La(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(ug(r))r.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(ug(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function Pn(t){const e={};for(let n=0;n<t.length;n++){const i=La(t[n]);for(const r in i)e[r]=i[r]}return e}function ug(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function aw(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function qx(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}const Qo={clone:La,merge:Pn};var ow=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Gn extends _r{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ow,this.fragmentShader=lw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=La(e.uniforms),this.uniformsGroups=aw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new De().setHex(r.value);break;case"v2":this.uniforms[i].value=new Te().fromArray(r.value);break;case"v3":this.uniforms[i].value=new W().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ot().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Je().fromArray(r.value);break;case"m4":this.uniforms[i].value=new ft().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class $x extends Gn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class At extends _r{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ca,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class cw extends _r{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new De(16777215),this.specular=new De(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ca,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Lu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class hg extends _r{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new De(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ca,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class uw extends _r{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ca,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Lu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class hw extends _r{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_S,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class fw extends _r{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Uu extends un{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class Kx extends Uu{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const kh=new ft,fg=new W,dg=new W;class Zx{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.mapType=ni,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ko,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;fg.setFromMatrixPosition(e.matrixWorld),n.position.copy(fg),dg.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(dg),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){kh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(kh,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===$o||e.reversedDepth?n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),n.multiply(kh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Kl=new W,Zl=new ai,ki=new W;class Qx extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=Ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Kl,Zl,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kl,Zl,ki.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(Kl,Zl,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kl,Zl,ki.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Tr=new W,pg=new Te,mg=new Te;class ti extends Qx{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Nd*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ph*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Nd*2*Math.atan(Math.tan(ph*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z),Tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z)}getViewSize(e,n){return this.getViewBounds(e,pg,mg),n.subVectors(mg,pg)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(ph*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,n-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class dw extends Zx{constructor(){super(new ti(90,1,.5,500)),this.isPointLightShadow=!0}}class cm extends Uu{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new dw}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class um extends Qx{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class pw extends Zx{constructor(){super(new um(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ud extends Uu{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new pw}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const Xs=-90,Ys=1;class Fd extends un{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new ti(Xs,Ys,e,n);r.layers=this.layers,this.add(r);const s=new ti(Xs,Ys,e,n);s.layers=this.layers,this.add(s);const a=new ti(Xs,Ys,e,n);a.layers=this.layers,this.add(a);const o=new ti(Xs,Ys,e,n);o.layers=this.layers,this.add(o);const l=new ti(Xs,Ys,e,n);l.layers=this.layers,this.add(l);const c=new ti(Xs,Ys,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,l]=n;for(const c of n)this.remove(c);if(e===Ni)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===$o)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,h),e.setRenderTarget(u,p,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class mw extends ti{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class gw{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=vw.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function vw(){this._document.hidden===!1&&this.reset()}function gg(t,e,n,i){const r=_w(i);switch(n){case Cx:return t*e;case Zp:return t*e/r.components*r.byteLength;case Qp:return t*e/r.components*r.byteLength;case bs:return t*e*2/r.components*r.byteLength;case Jp:return t*e*2/r.components*r.byteLength;case Px:return t*e*3/r.components*r.byteLength;case Xi:return t*e*4/r.components*r.byteLength;case jp:return t*e*4/r.components*r.byteLength;case Sc:case wc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Ec:case Tc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case rd:case ad:return Math.max(t,16)*Math.max(e,8)/4;case id:case sd:return Math.max(t,8)*Math.max(e,8)/2;case od:case ld:case ud:case hd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case cd:case iu:case fd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case dd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case pd:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case md:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case gd:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case vd:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case _d:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case xd:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Md:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case yd:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Sd:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case wd:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Ed:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Td:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Ad:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case bd:case Rd:case Cd:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Pd:case Ld:return Math.ceil(t/4)*Math.ceil(e/4)*8;case ru:case Id:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function _w(t){switch(t){case ni:case Tx:return{byteLength:1,components:1};case qo:case Ax:case Dn:return{byteLength:2,components:1};case $p:case Kp:return{byteLength:2,components:4};case $i:case qp:case Ii:return{byteLength:4,components:1};case bx:case Rx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bp}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Jx(){let t=null,e=!1,n=null,i=null;function r(s,a){i=t.requestAnimationFrame(r),n(s,a)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function xw(t){const e=new WeakMap;function n(o,l){const c=o.array,h=o.usage,u=c.byteLength,p=t.createBuffer();t.bindBuffer(l,p),t.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=t.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=t.HALF_FLOAT:d=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=t.SHORT;else if(c instanceof Uint32Array)d=t.UNSIGNED_INT;else if(c instanceof Int32Array)d=t.INT;else if(c instanceof Int8Array)d=t.BYTE;else if(c instanceof Uint8Array)d=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const h=l.array,u=l.updateRanges;if(t.bindBuffer(c,o),u.length===0)t.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let p=0;for(let d=1;d<u.length;d++){const g=u[p],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++p,u[p]=x)}u.length=p+1;for(let d=0,g=u.length;d<g;d++){const x=u[d];t.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Mw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yw=`#ifdef USE_ALPHAHASH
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
#endif`,Sw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ww=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ew=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Aw=`#ifdef USE_AOMAP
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
#endif`,bw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rw=`#ifdef USE_BATCHING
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
#endif`,Cw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Iw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nw=`#ifdef USE_IRIDESCENCE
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
#endif`,Dw=`#ifdef USE_BUMPMAP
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
#endif`,Uw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ow=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Bw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Hw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Vw=`#define PI 3.141592653589793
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
} // validated`,Ww=`vec3 transformedNormal = objectNormal;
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
#endif`,Xw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$w=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kw="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qw=`#ifdef USE_ENVMAP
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
#endif`,Jw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,jw=`#ifdef USE_ENVMAP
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
#endif`,eE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tE=`#ifdef USE_ENVMAP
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
#endif`,nE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,iE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,aE=`#ifdef USE_GRADIENTMAP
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
}`,oE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,uE=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,hE=`#ifdef USE_ENVMAP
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
#endif`,fE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gE=`PhysicalMaterial material;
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
#endif`,vE=`uniform sampler2D dfgLUT;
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
}`,_E=`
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
#endif`,xE=`#if defined( RE_IndirectDiffuse )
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
#endif`,ME=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yE=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,SE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,EE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,TE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,AE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,RE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,CE=`#if defined( USE_POINTS_UV )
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
#endif`,PE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,LE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,IE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,NE=`#if defined( USE_MORPHCOLORS )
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
#endif`,DE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,UE=`#ifdef USE_MORPHTARGETS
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
#endif`,FE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,OE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,BE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,HE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,GE=`#ifdef USE_NORMALMAP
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
#endif`,VE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,WE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,XE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,YE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$E=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,KE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ZE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,QE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,JE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,eT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rT=`float getShadowMask() {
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
}`,sT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,aT=`#ifdef USE_SKINNING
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
#endif`,oT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lT=`#ifdef USE_SKINNING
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
#endif`,cT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,uT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dT=`#ifdef USE_TRANSMISSION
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
#endif`,pT=`#ifdef USE_TRANSMISSION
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
#endif`,mT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_T=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const xT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,MT=`uniform sampler2D t2D;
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
}`,yT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ST=`uniform float backgroundBlurriness;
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
}`,wT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ET=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,TT=`#include <common>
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
}`,AT=`#if DEPTH_PACKING == 3200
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
}`,bT=`#define DISTANCE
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
}`,RT=`#define DISTANCE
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
}`,CT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,PT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,LT=`uniform float scale;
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
}`,IT=`uniform vec3 diffuse;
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
}`,NT=`#include <common>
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
}`,DT=`uniform vec3 diffuse;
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
}`,UT=`#define LAMBERT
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
}`,FT=`#define LAMBERT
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
}`,OT=`#define MATCAP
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
}`,zT=`#define MATCAP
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
}`,kT=`#define NORMAL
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
}`,BT=`#define NORMAL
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
}`,HT=`#define PHONG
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
}`,GT=`#define PHONG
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
}`,VT=`#define STANDARD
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
}`,WT=`#define STANDARD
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
}`,XT=`#define TOON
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
}`,YT=`#define TOON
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
}`,qT=`uniform float size;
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
}`,$T=`uniform vec3 diffuse;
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
}`,KT=`#include <common>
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
}`,ZT=`uniform vec3 color;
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
}`,QT=`uniform float rotation;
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
}`,JT=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:Mw,alphahash_pars_fragment:yw,alphamap_fragment:Sw,alphamap_pars_fragment:ww,alphatest_fragment:Ew,alphatest_pars_fragment:Tw,aomap_fragment:Aw,aomap_pars_fragment:bw,batching_pars_vertex:Rw,batching_vertex:Cw,begin_vertex:Pw,beginnormal_vertex:Lw,bsdfs:Iw,iridescence_fragment:Nw,bumpmap_pars_fragment:Dw,clipping_planes_fragment:Uw,clipping_planes_pars_fragment:Fw,clipping_planes_pars_vertex:Ow,clipping_planes_vertex:zw,color_fragment:kw,color_pars_fragment:Bw,color_pars_vertex:Hw,color_vertex:Gw,common:Vw,defaultnormal_vertex:Ww,displacementmap_pars_vertex:Xw,displacementmap_vertex:Yw,emissivemap_fragment:qw,emissivemap_pars_fragment:$w,colorspace_fragment:Kw,colorspace_pars_fragment:Zw,envmap_fragment:Qw,envmap_common_pars_fragment:Jw,envmap_pars_fragment:jw,envmap_pars_vertex:eE,envmap_physical_pars_fragment:hE,envmap_vertex:tE,fog_vertex:nE,fog_pars_vertex:iE,fog_fragment:rE,fog_pars_fragment:sE,gradientmap_pars_fragment:aE,lightmap_pars_fragment:oE,lights_lambert_fragment:lE,lights_lambert_pars_fragment:cE,lights_pars_begin:uE,lights_toon_fragment:fE,lights_toon_pars_fragment:dE,lights_phong_fragment:pE,lights_phong_pars_fragment:mE,lights_physical_fragment:gE,lights_physical_pars_fragment:vE,lights_fragment_begin:_E,lights_fragment_maps:xE,lights_fragment_end:ME,lightprobes_pars_fragment:yE,logdepthbuf_fragment:SE,logdepthbuf_pars_fragment:wE,logdepthbuf_pars_vertex:EE,logdepthbuf_vertex:TE,map_fragment:AE,map_pars_fragment:bE,map_particle_fragment:RE,map_particle_pars_fragment:CE,metalnessmap_fragment:PE,metalnessmap_pars_fragment:LE,morphinstance_vertex:IE,morphcolor_vertex:NE,morphnormal_vertex:DE,morphtarget_pars_vertex:UE,morphtarget_vertex:FE,normal_fragment_begin:OE,normal_fragment_maps:zE,normal_pars_fragment:kE,normal_pars_vertex:BE,normal_vertex:HE,normalmap_pars_fragment:GE,clearcoat_normal_fragment_begin:VE,clearcoat_normal_fragment_maps:WE,clearcoat_pars_fragment:XE,iridescence_pars_fragment:YE,opaque_fragment:qE,packing:$E,premultiplied_alpha_fragment:KE,project_vertex:ZE,dithering_fragment:QE,dithering_pars_fragment:JE,roughnessmap_fragment:jE,roughnessmap_pars_fragment:eT,shadowmap_pars_fragment:tT,shadowmap_pars_vertex:nT,shadowmap_vertex:iT,shadowmask_pars_fragment:rT,skinbase_vertex:sT,skinning_pars_vertex:aT,skinning_vertex:oT,skinnormal_vertex:lT,specularmap_fragment:cT,specularmap_pars_fragment:uT,tonemapping_fragment:hT,tonemapping_pars_fragment:fT,transmission_fragment:dT,transmission_pars_fragment:pT,uv_pars_fragment:mT,uv_pars_vertex:gT,uv_vertex:vT,worldpos_vertex:_T,background_vert:xT,background_frag:MT,backgroundCube_vert:yT,backgroundCube_frag:ST,cube_vert:wT,cube_frag:ET,depth_vert:TT,depth_frag:AT,distance_vert:bT,distance_frag:RT,equirect_vert:CT,equirect_frag:PT,linedashed_vert:LT,linedashed_frag:IT,meshbasic_vert:NT,meshbasic_frag:DT,meshlambert_vert:UT,meshlambert_frag:FT,meshmatcap_vert:OT,meshmatcap_frag:zT,meshnormal_vert:kT,meshnormal_frag:BT,meshphong_vert:HT,meshphong_frag:GT,meshphysical_vert:VT,meshphysical_frag:WT,meshtoon_vert:XT,meshtoon_frag:YT,points_vert:qT,points_frag:$T,shadow_vert:KT,shadow_frag:ZT,sprite_vert:QT,sprite_frag:JT},Pe={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Vi={basic:{uniforms:Pn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:Pn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new De(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:Pn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:Pn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:Pn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new De(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:Pn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:Pn([Pe.points,Pe.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:Pn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:Pn([Pe.common,Pe.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:Pn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:Pn([Pe.sprite,Pe.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:Pn([Pe.common,Pe.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:Pn([Pe.lights,Pe.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Vi.physical={uniforms:Pn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};const Ql={r:0,b:0,g:0},jT=new ft,jx=new Je;jx.set(-1,0,0,0,1,0,0,0,1);function e2(t,e,n,i,r,s){const a=new De(0);let o=r===!0?0:1,l,c,h=null,u=0,p=null;function d(m){let y=m.isScene===!0?m.background:null;if(y&&y.isTexture){const S=m.backgroundBlurriness>0;y=e.get(y,S)}return y}function g(m){let y=!1;const S=d(m);S===null?v(a,o):S&&S.isColor&&(v(S,1),y=!0);const E=t.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function x(m,y){const S=d(y);S&&S.isCubeTexture?(c===void 0&&(c=new dt(new Oa(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:La(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(jT.makeRotationFromEuler(y.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(jx),c.material.toneMapped=ut.getTransfer(S.colorSpace)!==_t,(h!==S||u!==S.version||p!==t.toneMapping)&&(c.material.needsUpdate=!0,h=S,u=S.version,p=t.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new dt(new Rs(2,2),new Gn({name:"BackgroundMaterial",uniforms:La(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:As,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ut.getTransfer(S.colorSpace)!==_t,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||u!==S.version||p!==t.toneMapping)&&(l.material.needsUpdate=!0,h=S,u=S.version,p=t.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function v(m,y){m.getRGB(Ql,qx(t)),n.buffers.color.setClear(Ql.r,Ql.g,Ql.b,y,s)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(m,y=1){a.set(m),o=y,v(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(m){o=m,v(a,o)},render:g,addToRenderList:x,dispose:f}}function t2(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=p(null);let s=r,a=!1;function o(C,I,H,L,V){let Z=!1;const U=u(C,L,H,I);s!==U&&(s=U,c(s.object)),Z=d(C,L,H,V),Z&&g(C,L,H,V),V!==null&&e.update(V,t.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,S(C,I,H,L),V!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return t.createVertexArray()}function c(C){return t.bindVertexArray(C)}function h(C){return t.deleteVertexArray(C)}function u(C,I,H,L){const V=L.wireframe===!0;let Z=i[I.id];Z===void 0&&(Z={},i[I.id]=Z);const U=C.isInstancedMesh===!0?C.id:0;let z=Z[U];z===void 0&&(z={},Z[U]=z);let D=z[H.id];D===void 0&&(D={},z[H.id]=D);let B=D[V];return B===void 0&&(B=p(l()),D[V]=B),B}function p(C){const I=[],H=[],L=[];for(let V=0;V<n;V++)I[V]=0,H[V]=0,L[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:H,attributeDivisors:L,object:C,attributes:{},index:null}}function d(C,I,H,L){const V=s.attributes,Z=I.attributes;let U=0;const z=H.getAttributes();for(const D in z)if(z[D].location>=0){const k=V[D];let j=Z[D];if(j===void 0&&(D==="instanceMatrix"&&C.instanceMatrix&&(j=C.instanceMatrix),D==="instanceColor"&&C.instanceColor&&(j=C.instanceColor)),k===void 0||k.attribute!==j||j&&k.data!==j.data)return!0;U++}return s.attributesNum!==U||s.index!==L}function g(C,I,H,L){const V={},Z=I.attributes;let U=0;const z=H.getAttributes();for(const D in z)if(z[D].location>=0){let k=Z[D];k===void 0&&(D==="instanceMatrix"&&C.instanceMatrix&&(k=C.instanceMatrix),D==="instanceColor"&&C.instanceColor&&(k=C.instanceColor));const j={};j.attribute=k,k&&k.data&&(j.data=k.data),V[D]=j,U++}s.attributes=V,s.attributesNum=U,s.index=L}function x(){const C=s.newAttributes;for(let I=0,H=C.length;I<H;I++)C[I]=0}function v(C){f(C,0)}function f(C,I){const H=s.newAttributes,L=s.enabledAttributes,V=s.attributeDivisors;H[C]=1,L[C]===0&&(t.enableVertexAttribArray(C),L[C]=1),V[C]!==I&&(t.vertexAttribDivisor(C,I),V[C]=I)}function m(){const C=s.newAttributes,I=s.enabledAttributes;for(let H=0,L=I.length;H<L;H++)I[H]!==C[H]&&(t.disableVertexAttribArray(H),I[H]=0)}function y(C,I,H,L,V,Z,U){U===!0?t.vertexAttribIPointer(C,I,H,V,Z):t.vertexAttribPointer(C,I,H,L,V,Z)}function S(C,I,H,L){x();const V=L.attributes,Z=H.getAttributes(),U=I.defaultAttributeValues;for(const z in Z){const D=Z[z];if(D.location>=0){let B=V[z];if(B===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(B=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(B=C.instanceColor)),B!==void 0){const k=B.normalized,j=B.itemSize,ge=e.get(B);if(ge===void 0)continue;const $=ge.buffer,ue=ge.type,ve=ge.bytesPerElement,oe=ue===t.INT||ue===t.UNSIGNED_INT||B.gpuType===qp;if(B.isInterleavedBufferAttribute){const fe=B.data,Le=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,Ye=B.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let Fe=0;Fe<D.locationSize;Fe++)f(D.location+Fe,fe.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Fe=0;Fe<D.locationSize;Fe++)v(D.location+Fe);t.bindBuffer(t.ARRAY_BUFFER,$);for(let Fe=0;Fe<D.locationSize;Fe++)y(D.location+Fe,j/D.locationSize,ue,k,Le*ve,(Ye+j/D.locationSize*Fe)*ve,oe)}else{if(B.isInstancedBufferAttribute){for(let fe=0;fe<D.locationSize;fe++)f(D.location+fe,B.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let fe=0;fe<D.locationSize;fe++)v(D.location+fe);t.bindBuffer(t.ARRAY_BUFFER,$);for(let fe=0;fe<D.locationSize;fe++)y(D.location+fe,j/D.locationSize,ue,k,j*ve,j/D.locationSize*fe*ve,oe)}}else if(U!==void 0){const k=U[z];if(k!==void 0)switch(k.length){case 2:t.vertexAttrib2fv(D.location,k);break;case 3:t.vertexAttrib3fv(D.location,k);break;case 4:t.vertexAttrib4fv(D.location,k);break;default:t.vertexAttrib1fv(D.location,k)}}}}m()}function E(){R();for(const C in i){const I=i[C];for(const H in I){const L=I[H];for(const V in L){const Z=L[V];for(const U in Z)h(Z[U].object),delete Z[U];delete L[V]}}delete i[C]}}function w(C){if(i[C.id]===void 0)return;const I=i[C.id];for(const H in I){const L=I[H];for(const V in L){const Z=L[V];for(const U in Z)h(Z[U].object),delete Z[U];delete L[V]}}delete i[C.id]}function _(C){for(const I in i){const H=i[I];for(const L in H){const V=H[L];if(V[C.id]===void 0)continue;const Z=V[C.id];for(const U in Z)h(Z[U].object),delete Z[U];delete V[C.id]}}}function M(C){for(const I in i){const H=i[I],L=C.isInstancedMesh===!0?C.id:0,V=H[L];if(V!==void 0){for(const Z in V){const U=V[Z];for(const z in U)h(U[z].object),delete U[z];delete V[Z]}delete H[L],Object.keys(H).length===0&&delete i[I]}}}function R(){b(),a=!0,s!==r&&(s=r,c(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:R,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:v,disableUnusedAttributes:m}}function n2(t,e,n){let i;function r(l){i=l}function s(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,h){h!==0&&(t.drawArraysInstanced(i,l,c,h),n.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let p=0;for(let d=0;d<h;d++)p+=c[d];n.update(p,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function i2(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(_){return!(_!==Xi&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const M=_===Dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==ni&&_!==Ii&&!M&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const h=l(c);h!==c&&(Ze("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.logarithmicDepthBuffer===!0&&u===!1;n.reversedDepthBuffer===!0&&u===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&u===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_TEXTURE_SIZE),v=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),f=t.getParameter(t.MAX_VERTEX_ATTRIBS),m=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),y=t.getParameter(t.MAX_VARYING_VECTORS),S=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),E=t.getParameter(t.MAX_SAMPLES),w=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:v,maxAttributes:f,maxVertexUniforms:m,maxVaryings:y,maxFragmentUniforms:S,maxSamples:E,samples:w}}function r2(t){const e=this;let n=null,i=0,r=!1,s=!1;const a=new Rr,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){const d=u.length!==0||p||i!==0||r;return r=p,i=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,p){n=h(u,p,0)},this.setState=function(u,p,d){const g=u.clippingPlanes,x=u.clipIntersection,v=u.clipShadows,f=t.get(u);if(!r||g===null||g.length===0||s&&!v)s?h(null):c();else{const m=s?0:i,y=m*4;let S=f.clippingState||null;l.value=S,S=h(g,p,y,d);for(let E=0;E!==y;++E)S[E]=n[E];f.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,p,d,g){const x=u!==null?u.length:0;let v=null;if(x!==0){if(v=l.value,g!==!0||v===null){const f=d+x*4,m=p.matrixWorldInverse;o.getNormalMatrix(m),(v===null||v.length<f)&&(v=new Float32Array(f));for(let y=0,S=d;y!==x;++y,S+=4)a.copy(u[y]).applyMatrix4(m,o),a.normal.toArray(v,S),v[S+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,v}}class hm extends Un{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Wx(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Oa(5,5,5),s=new Gn({name:"CubemapFromEquirect",uniforms:La(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Nn,blending:Ms});s.uniforms.tEquirect.value=n;const a=new dt(r,s),o=n.minFilter;return n.minFilter===Fr&&(n.minFilter=Hn),new Fd(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}}const vg=256,s2=3,a2=20,eM=256,tM=16,o2=3,l2=new W,c2=new De;class Jo{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Fd(1,10,null),this._boxMesh=new dt(new Oa(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:a=256,position:o=l2}=s,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);n>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,p=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(c2));const v=new Fd(i,r,h);return v.position.copy(o),v.update(l,e),l.autoClear=u,l.autoClearColor=p,l.autoClearDepth=d,l.autoClearStencil=g,e.background=x,n>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(vg,IS(e))}_fromTexture(e,n){e.mapping===ba||e.mapping===Xo?this._setSize(e.image.length===0?vg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=_g(e,!1,!1),i=Math.log2(e)-s2;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=_g(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const a=e.width>>n;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===ba||e.mapping===Xo?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mg()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xg()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=u2(),this._integrationMaterial=h2());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/tM);for(let a=0;a<=i;a++){const o=Jo.lodToRoughness(a,i);if(a>i-o2)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(n)+.5*Math.log2(6/(eM*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=f2());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function _g(t,e,n){return new hm(t,{minFilter:Fr,generateMipmaps:e,type:Dn,colorSpace:su,depthBuffer:n})}function ol(t,e,n){return new Gn({name:t,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:n,side:Nn,blending:Ms,depthTest:!1,depthWrite:!1})}function u2(){return ol("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${eM}u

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
	`)}function h2(){return ol("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:tM}},`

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
	`)}function f2(){return ol("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${a2}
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
	`)}function xg(){return ol("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Mg(){return ol("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function d2(t){let e=new WeakMap,n=new WeakMap,i=null;function r(p,d=!1){return p==null?null:d?a(p):s(p)}function s(p){if(p&&p.isTexture){const d=p.mapping;if(d===uh||d===hh)if(e.has(p)){const g=e.get(p).texture;return o(g,p.mapping)}else{const g=p.image;if(g&&g.height>0){const x=new hm(g.height);return x.fromEquirectangularTexture(t,p),e.set(p,x),p.addEventListener("dispose",c),o(x.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){const d=p.mapping,g=d===uh||d===hh,x=d===ba||d===Xo;if(g||x){let v=n.get(p);const f=v!==void 0?v.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==f)return i===null&&(i=new Jo(t)),v=g?i.fromEquirectangular(p,v):i.fromCubemap(p,v),v.texture.pmremVersion=p.pmremVersion,n.set(p,v),v.texture;if(v!==void 0)return v.texture;{const m=p.image;return g&&m&&m.height>0||x&&m&&l(m)?(i===null&&(i=new Jo(t)),v=g?i.fromEquirectangular(p):i.fromCubemap(p),v.texture.pmremVersion=p.pmremVersion,n.set(p,v),p.addEventListener("dispose",h),v.texture):null}}}return p}function o(p,d){return d===uh?p.mapping=ba:d===hh&&(p.mapping=Xo),p}function l(p){let d=0;const g=6;for(let x=0;x<g;x++)p[x]!==void 0&&d++;return d===g}function c(p){const d=p.target;d.removeEventListener("dispose",c);const g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(p){const d=p.target;d.removeEventListener("dispose",h);const g=n.get(d);g!==void 0&&(n.delete(d),g.dispose())}function u(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:u}}function p2(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&bc("WebGLRenderer: "+i+" extension not supported."),r}}}function m2(t,e,n,i){const r={},s=new WeakMap,a=new FinalizationRegistry(g=>delete r[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const v in g.attributes)e.remove(g.attributes[v]);g.removeEventListener("dispose",o),delete r[g.id],a.unregister(g);const x=s.get(g);x&&(e.remove(x),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,n.memory.geometries--}function c(g,x){return r[x.id]!==void 0||(x.addEventListener("dispose",o),r[x.id]=new WeakRef(x),a.register(x,x.id,x),n.memory.geometries++),x}function h(g){const x=g.attributes;for(const v in x)e.update(x[v],t.ARRAY_BUFFER)}function u(g){const x=g.index,v=g.attributes.position;let f=0;if(v===void 0)return;const m=x!==null?x.array.length:v.array.length/3-1,y=v.count>=65535?kx:zx,S=new y(Math.ceil(m/3)*6,1),E=S.array;if(x!==null){const _=x.array;f=x.version;for(let M=0,R=0;M<m;M+=3){const b=_[M+0],C=_[M+1],I=_[M+2];E[R++]=b,E[R++]=C,E[R++]=C,E[R++]=I,E[R++]=I,E[R++]=b}}else{f=v.version;for(let _=0,M=0;_<m;_+=3){const R=_+0,b=_+1,C=_+2;E[M++]=R,E[M++]=b,E[M++]=b,E[M++]=C,E[M++]=C,E[M++]=R}}S.version=f;const w=s.get(g);w&&e.remove(w),s.set(g,S)}function p(g){const x=s.get(g);if(x){const v=g.index;v!==null&&x.version<v.version&&u(g)}else u(g);return s.get(g)}function d(){for(const g in r){const x=r[g].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:p,dispose:d}}function g2(t,e,n){let i;function r(u){i=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,p){t.drawElements(i,p,s,u*a),n.update(p,i,1)}function c(u,p,d){d!==0&&(t.drawElementsInstanced(i,p,s,u*a,d),n.update(p,i,d))}function h(u,p,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,u,0,d);let x=0;for(let v=0;v<d;v++)x+=p[v];n.update(x,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function v2(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(s/3);break;case t.LINES:n.lines+=o*(s/2);break;case t.LINE_STRIP:n.lines+=o*(s-1);break;case t.LINE_LOOP:n.lines+=o*s;break;case t.POINTS:n.points+=o*s;break;default:vt("WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function _2(t,e,n){const i=new WeakMap,r=new Ot;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let p=i.get(o);if(p===void 0||p.count!==u){let b=function(){M.dispose(),i.delete(o),o.removeEventListener("dispose",b)};var d=b;p!==void 0&&p.texture.dispose();const g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let S=0;g===!0&&(S=1),x===!0&&(S=2),v===!0&&(S=3);let E=o.attributes.position.count*S,w=1;E>e.maxTextureSize&&(w=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const _=new Float32Array(E*w*4*u),M=new Ux(_,E,w,u);M.type=Ii,M.needsUpdate=!0;const R=S*4;for(let C=0;C<u;C++){const I=f[C],H=m[C],L=y[C],V=E*w*4*C;for(let Z=0;Z<I.count;Z++){const U=Z*R;g===!0&&(r.fromBufferAttribute(I,Z),_[V+U+0]=r.x,_[V+U+1]=r.y,_[V+U+2]=r.z,_[V+U+3]=0),x===!0&&(r.fromBufferAttribute(H,Z),_[V+U+4]=r.x,_[V+U+5]=r.y,_[V+U+6]=r.z,_[V+U+7]=0),v===!0&&(r.fromBufferAttribute(L,Z),_[V+U+8]=r.x,_[V+U+9]=r.y,_[V+U+10]=r.z,_[V+U+11]=L.itemSize===4?r.w:1)}}p={count:u,texture:M,size:new Te(E,w)},i.set(o,p),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let g=0;for(let v=0;v<c.length;v++)g+=c[v];const x=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(t,"morphTargetBaseInfluence",x),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",p.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",p.size)}return{update:s}}function x2(t,e,n,i,r){let s=new WeakMap;function a(c){const h=r.render.frame,u=c.geometry,p=e.get(c,u);if(s.get(p)!==h&&(e.update(p),s.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return p}function o(){s=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:a,dispose:o}}const M2={[Hp]:"LINEAR_TONE_MAPPING",[Gp]:"REINHARD_TONE_MAPPING",[Vp]:"CINEON_TONE_MAPPING",[Iu]:"ACES_FILMIC_TONE_MAPPING",[Xp]:"AGX_TONE_MAPPING",[Yp]:"NEUTRAL_TONE_MAPPING",[Wp]:"CUSTOM_TONE_MAPPING"};function y2(t,e,n,i,r,s){const a=new Un(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Rt;h.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new nt([0,2,0,0,2,0],2));const u=new $x({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new dt(h,u),d=new um(-1,1,1,-1,0,1);let g=null,x=null,v=!1,f,m=null,y=[],S=!1;this.setSize=function(E,w){a.setSize(E,w),o!==null&&o.setSize(E,w),l!==null&&l.setSize(E,w);for(let _=0;_<y.length;_++){const M=y[_];M.setSize&&M.setSize(E,w)}},this.setEffects=function(E){y=E,S=y.length>0&&y[0].isRenderPass===!0;const w=a.width,_=a.height;y.length>0&&o===null&&(o=new Un(w,_,{type:Dn,depthBuffer:!1,stencilBuffer:!1}),l=new Un(w,_,{type:Dn,depthBuffer:!1,stencilBuffer:!1}));const M=r===!0&&y.some(R=>R.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new Pa(w,_),s===!0&&(c.format=Or,c.type=Ra)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let R=0;R<y.length;R++){const b=y[R];b.setSize&&b.setSize(w,_),M&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(c)}},this.begin=function(E,w){if(v||E.toneMapping===hr&&y.length===0)return!1;if(m=w,w!==null){const _=w.width,M=w.height;(a.width!==_||a.height!==M)&&this.setSize(_,M)}return S===!1&&E.setRenderTarget(a),f=E.toneMapping,E.toneMapping=hr,!0},this.hasRenderPass=function(){return S},this.end=function(E,w){E.toneMapping=f,v=!0;let _=a,M=o;for(let R=0;R<y.length;R++){const b=y[R];b.enabled!==!1&&(b.render(E,M,_,w),b.needsSwap!==!1&&(_=M,M=M===o?l:o))}if(g!==E.outputColorSpace||x!==E.toneMapping){g=E.outputColorSpace,x=E.toneMapping,u.defines={},ut.getTransfer(g)===_t&&(u.defines.SRGB_TRANSFER="");const R=M2[x];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(m),E.render(p,d),m=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}const nM=new Tn,iM=new Pa(1,1),rM=new Xx(1),sM=new Ux,aM=new BS,oM=new Wx,yg=[],Sg=[],wg=new Float32Array(16),Eg=new Float32Array(9),Tg=new Float32Array(4);function za(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=yg[r];if(s===void 0&&(s=new Float32Array(r),yg[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function nn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function rn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Fu(t,e){let n=Sg[e];n===void 0&&(n=new Int32Array(e),Sg[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function S2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function w2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(nn(n,e))return;t.uniform2fv(this.addr,e),rn(n,e)}}function E2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(nn(n,e))return;t.uniform3fv(this.addr,e),rn(n,e)}}function T2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(nn(n,e))return;t.uniform4fv(this.addr,e),rn(n,e)}}function A2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(nn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),rn(n,e)}else{if(nn(n,i))return;Tg.set(i),t.uniformMatrix2fv(this.addr,!1,Tg),rn(n,i)}}function b2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(nn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),rn(n,e)}else{if(nn(n,i))return;Eg.set(i),t.uniformMatrix3fv(this.addr,!1,Eg),rn(n,i)}}function R2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(nn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),rn(n,e)}else{if(nn(n,i))return;wg.set(i),t.uniformMatrix4fv(this.addr,!1,wg),rn(n,i)}}function C2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function P2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(nn(n,e))return;t.uniform2iv(this.addr,e),rn(n,e)}}function L2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(nn(n,e))return;t.uniform3iv(this.addr,e),rn(n,e)}}function I2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(nn(n,e))return;t.uniform4iv(this.addr,e),rn(n,e)}}function N2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function D2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(nn(n,e))return;t.uniform2uiv(this.addr,e),rn(n,e)}}function U2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(nn(n,e))return;t.uniform3uiv(this.addr,e),rn(n,e)}}function F2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(nn(n,e))return;t.uniform4uiv(this.addr,e),rn(n,e)}}function Ou(t){return t.version===0&&(t.compareFunction=Nx,t.needsUpdate=!0),t}function O2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=Ou(iM):s=nM,n.setTexture2D(e||s,r)}function z2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||aM,r)}function k2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=Ou(rM):s=oM,n.setTextureCube(e||s,r)}function B2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||sM,r)}function H2(t){switch(t){case 5126:return S2;case 35664:return w2;case 35665:return E2;case 35666:return T2;case 35674:return A2;case 35675:return b2;case 35676:return R2;case 5124:case 35670:return C2;case 35667:case 35671:return P2;case 35668:case 35672:return L2;case 35669:case 35673:return I2;case 5125:return N2;case 36294:return D2;case 36295:return U2;case 36296:return F2;case 35678:case 36198:case 36298:case 36306:case 35682:return O2;case 35679:case 36299:case 36307:return z2;case 35680:case 36300:case 36308:case 36293:return k2;case 36289:case 36303:case 36311:case 36292:return B2}}function G2(t,e){t.uniform1fv(this.addr,e)}function V2(t,e){const n=za(e,this.size,2);t.uniform2fv(this.addr,n)}function W2(t,e){const n=za(e,this.size,3);t.uniform3fv(this.addr,n)}function X2(t,e){const n=za(e,this.size,4);t.uniform4fv(this.addr,n)}function Y2(t,e){const n=za(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function q2(t,e){const n=za(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function $2(t,e){const n=za(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function K2(t,e){t.uniform1iv(this.addr,e)}function Z2(t,e){t.uniform2iv(this.addr,e)}function Q2(t,e){t.uniform3iv(this.addr,e)}function J2(t,e){t.uniform4iv(this.addr,e)}function j2(t,e){t.uniform1uiv(this.addr,e)}function eA(t,e){t.uniform2uiv(this.addr,e)}function tA(t,e){t.uniform3uiv(this.addr,e)}function nA(t,e){t.uniform4uiv(this.addr,e)}function iA(t,e,n){const i=this.cache,r=e.length,s=Fu(n,r);nn(i,s)||(t.uniform1iv(this.addr,s),rn(i,s));let a;this.type===t.SAMPLER_2D_SHADOW?a=Ou(iM):a=nM;for(let o=0;o!==r;++o)n.setTexture2D(e[o]||a,s[o])}function rA(t,e,n){const i=this.cache,r=e.length,s=Fu(n,r);nn(i,s)||(t.uniform1iv(this.addr,s),rn(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||aM,s[a])}function sA(t,e,n){const i=this.cache,r=e.length,s=Fu(n,r);nn(i,s)||(t.uniform1iv(this.addr,s),rn(i,s));let a;this.type===t.SAMPLER_CUBE_SHADOW?a=Ou(rM):a=oM;for(let o=0;o!==r;++o)n.setTextureCube(e[o]||a,s[o])}function aA(t,e,n){const i=this.cache,r=e.length,s=Fu(n,r);nn(i,s)||(t.uniform1iv(this.addr,s),rn(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||sM,s[a])}function oA(t){switch(t){case 5126:return G2;case 35664:return V2;case 35665:return W2;case 35666:return X2;case 35674:return Y2;case 35675:return q2;case 35676:return $2;case 5124:case 35670:return K2;case 35667:case 35671:return Z2;case 35668:case 35672:return Q2;case 35669:case 35673:return J2;case 5125:return j2;case 36294:return eA;case 36295:return tA;case 36296:return nA;case 35678:case 36198:case 36298:case 36306:case 35682:return iA;case 35679:case 36299:case 36307:return rA;case 35680:case 36300:case 36308:case 36293:return sA;case 36289:case 36303:case 36311:case 36292:return aA}}class lA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=H2(n.type)}}class cA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=oA(n.type)}}class uA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,n[o.id],i)}}}const Bh=/(\w+)(\])?(\[|\.)?/g;function Ag(t,e){t.seq.push(e),t.map[e.id]=e}function hA(t,e,n){const i=t.name,r=i.length;for(Bh.lastIndex=0;;){const s=Bh.exec(i),a=Bh.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Ag(n,c===void 0?new lA(o,t,e):new cA(o,t,e));break}else{let u=n.map[o];u===void 0&&(u=new uA(o),Ag(n,u)),n=u}}}class Rc{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(n,a),l=e.getUniformLocation(n,o.name);hA(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){const o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in n&&i.push(a)}return i}}function bg(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const fA=37297;let dA=0;function pA(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}const Rg=new Je;function mA(t){ut._getMatrix(Rg,ut.workingColorSpace,t);const e=`mat3( ${Rg.elements.map(n=>n.toFixed(4))} )`;switch(ut.getTransfer(t)){case au:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Cg(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return n.toUpperCase()+`

`+s+`

`+pA(t.getShaderSource(e),o)}else return s}function gA(t,e){const n=mA(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const vA={[Hp]:"Linear",[Gp]:"Reinhard",[Vp]:"Cineon",[Iu]:"ACESFilmic",[Xp]:"AgX",[Yp]:"Neutral",[Wp]:"Custom"};function _A(t,e){const n=vA[e];return n===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Jl=new W;function xA(){ut.getLuminanceCoefficients(Jl);const t=Jl.x.toFixed(4),e=Jl.y.toFixed(4),n=Jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function MA(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fo).join(`
`)}function yA(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function SA(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),a=s.name;let o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),n[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function fo(t){return t!==""}function Pg(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Lg(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const wA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Od(t){return t.replace(wA,EA)}function EA(t,e){const n=rt[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Od(n)}const TA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ig(t){return t.replace(TA,AA)}function AA(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ng(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}const bA={[yc]:"SHADOWMAP_TYPE_PCF",[ho]:"SHADOWMAP_TYPE_VSM"};function RA(t){return bA[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const CA={[Xo]:"ENVMAP_MODE_REFRACTION"};function PA(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":CA[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const LA={[Lu]:"ENVMAP_BLENDING_MULTIPLY",[mS]:"ENVMAP_BLENDING_MIX",[gS]:"ENVMAP_BLENDING_ADD"};function IA(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":LA[t.combine]||"ENVMAP_BLENDING_NONE"}function NA(t,e,n,i){const r=t.getContext(),s=n.defines;let a=n.vertexShader,o=n.fragmentShader;const l=RA(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=PA(n),u=IA(n),p=MA(n),d=yA(s),g=r.createProgram();let x,v,f=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(fo).join(`
`),x.length>0&&(x+=`
`),v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(fo).join(`
`),v.length>0&&(v+=`
`)):(x=[Ng(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fo).join(`
`),v=[Ng(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==hr?"#define TONE_MAPPING":"",n.toneMapping!==hr?rt.tonemapping_pars_fragment:"",n.toneMapping!==hr?_A("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,gA("linearToOutputTexel",n.outputColorSpace),xA(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(fo).join(`
`)),a=Od(a),a=Pg(a,n),a=Lg(a,n),o=Od(o),o=Pg(o,n),o=Lg(o,n),a=Ig(a),o=Ig(o),n.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,x=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,v=["#define varying in",n.glslVersion===k0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===k0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const m=f+x+a,y=f+v+o,S=bg(r,r.VERTEX_SHADER,m),E=bg(r,r.FRAGMENT_SHADER,y);r.attachShader(g,S),r.attachShader(g,E),n.index0AttributeName!==void 0?r.bindAttribLocation(g,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function w(b){if(t.debug.checkShaderErrors){const C=r.getProgramInfoLog(g)||"",I=r.getShaderInfoLog(S)||"",H=r.getShaderInfoLog(E)||"",L=C.trim(),V=I.trim(),Z=H.trim();let U=!0,z=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(U=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,g,S,E);else{const D=Cg(r,S,"vertex"),B=Cg(r,E,"fragment");vt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+L+`
`+D+`
`+B)}else L!==""?Ze("WebGLProgram: Program Info Log:",L):(V===""||Z==="")&&(z=!1);z&&(b.diagnostics={runnable:U,programLog:L,vertexShader:{log:V,prefix:x},fragmentShader:{log:Z,prefix:v}})}r.deleteShader(S),r.deleteShader(E),_=new Rc(r,g),M=SA(r,g)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let R=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(g,fA)),R},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=dA++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=E,this}let DA=0;class UA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new FA(e),n.set(e,i)),i}}class FA{constructor(e){this.id=DA++,this.code=e,this.usedTimes=0}}function OA(t){return t===bs||t===iu||t===ru}function zA(t,e,n,i,r,s){const a=new Fx,o=new UA,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,M,R,b,C,I){const H=b.fog,L=C.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?b.environment:null,Z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,U=e.get(_.envMap||V,Z),z=p[_.type];let D=i.precision;_.precision!==null&&(D=i.getMaxPrecision(_.precision),D!==_.precision&&Ze("WebGLProgram.getParameters:",_.precision,"not supported, using",D,"instead."));const B=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,k=B!==void 0?B.length:0;let j=0;L.morphAttributes.position!==void 0&&(j=1),L.morphAttributes.normal!==void 0&&(j=2),L.morphAttributes.color!==void 0&&(j=3);let ge,$,ue,ve;if(z){const Me=Vi[z];ge=Me.vertexShader,$=Me.fragmentShader}else{ge=_.vertexShader,$=_.fragmentShader;const Me=o.getVertexShaderStage(_),it=o.getFragmentShaderStage(_);o.update(_,Me,it),ue=Me.id,ve=it.id}const oe=t.getRenderTarget(),fe=t.state.buffers.depth.getReversed(),Le=C.isInstancedMesh===!0,Ye=C.isBatchedMesh===!0,Fe=!!_.map,qe=!!_.matcap,Ke=!!U,Qe=Ke&&U.isPMREMTexture===!0,yt=!!_.aoMap,St=!!_.lightMap,et=!!_.bumpMap&&_.wireframe===!1,st=!!_.normalMap,Vt=!!_.displacementMap,se=!!_.emissiveMap,Re=!!_.metalnessMap,ze=!!_.roughnessMap,X=_.anisotropy>0,N=_.clearcoat>0,We=_.diffuseRoughness>0,Ne=_.dispersion>0,$e=_.retroreflectivity>0,pe=_.iridescence>0,tt=_.sheen>0,he=_.transmission>0,ke=X&&!!_.anisotropyMap,P=N&&!!_.clearcoatMap,T=N&&!!_.clearcoatNormalMap,q=N&&!!_.clearcoatRoughnessMap,le=We&&!!_.diffuseRoughnessMap,ae=pe&&!!_.iridescenceMap,Se=pe&&!!_.iridescenceThicknessMap,we=tt&&!!_.sheenColorMap,ne=tt&&!!_.sheenRoughnessMap,re=!!_.specularMap,xe=!!_.specularColorMap,F=!!_.specularIntensityMap,ie=he&&!!_.transmissionMap,te=he&&!!_.thicknessMap,Ee=!!_.gradientMap,ye=!!_.alphaMap,O=_.alphaTest>0,J=!!_.alphaHash,ce=!!_.extensions;let Y=hr;_.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Y=t.toneMapping);const me=Qe?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Oe={shaderID:z,shaderType:_.type,shaderName:_.name,vertexShader:ge,fragmentShader:$,defines:_.defines,customVertexShaderID:ue,customFragmentShaderID:ve,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:D,batching:Ye,batchingColor:Ye&&C._colorsTexture!==null,instancing:Le,instancingColor:Le&&C.instanceColor!==null,instancingMorph:Le&&C.morphTexture!==null,outputColorSpace:oe===null?t.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Fe,matcap:qe,envMap:Ke,envMapMode:Ke&&U.mapping,envMapPMREM:Qe,envMapMaxLod:Qe?me.length-1:null,envMapSize:Qe?me[0].width:null,aoMap:yt,lightMap:St,bumpMap:et,normalMap:st,displacementMap:Vt,emissiveMap:se,normalMapObjectSpace:st&&_.normalMapType===xS,normalMapTangentSpace:st&&_.normalMapType===Ca,packedNormalMap:st&&_.normalMapType===Ca&&OA(_.normalMap.format),metalnessMap:Re,roughnessMap:ze,anisotropy:X,anisotropyMap:ke,clearcoat:N,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:q,diffuseRoughness:We,diffuseRoughnessMap:le,dispersion:Ne,retroreflection:$e,iridescence:pe,iridescenceMap:ae,iridescenceThicknessMap:Se,sheen:tt,sheenColorMap:we,sheenRoughnessMap:ne,specularMap:re,specularColorMap:xe,specularIntensityMap:F,transmission:he,transmissionMap:ie,thicknessMap:te,gradientMap:Ee,opaque:_.transparent===!1&&_.blending===To&&_.alphaToCoverage===!1,alphaMap:ye,alphaTest:O,alphaHash:J,combine:_.combine,mapUv:Fe&&d(_.map.channel),aoMapUv:yt&&d(_.aoMap.channel),lightMapUv:St&&d(_.lightMap.channel),bumpMapUv:et&&d(_.bumpMap.channel),normalMapUv:st&&d(_.normalMap.channel),displacementMapUv:Vt&&d(_.displacementMap.channel),emissiveMapUv:se&&d(_.emissiveMap.channel),metalnessMapUv:Re&&d(_.metalnessMap.channel),roughnessMapUv:ze&&d(_.roughnessMap.channel),anisotropyMapUv:ke&&d(_.anisotropyMap.channel),clearcoatMapUv:P&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:we&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:ne&&d(_.sheenRoughnessMap.channel),specularMapUv:re&&d(_.specularMap.channel),specularColorMapUv:xe&&d(_.specularColorMap.channel),specularIntensityMapUv:F&&d(_.specularIntensityMap.channel),transmissionMapUv:ie&&d(_.transmissionMap.channel),thicknessMapUv:te&&d(_.thicknessMap.channel),alphaMapUv:ye&&d(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(st||X),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!L.attributes.uv&&(Fe||ye),fog:!!H,useFog:_.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&st===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:fe,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:j,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:I.filter(Me=>Me.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:t.shadowMap.enabled&&R.length>0,shadowMapType:t.shadowMap.type,toneMapping:Y,decodeVideoTexture:Fe&&_.map.isVideoTexture===!0&&ut.getTransfer(_.map.colorSpace)===_t,decodeVideoTextureEmissive:se&&_.emissiveMap.isVideoTexture===!0&&ut.getTransfer(_.emissiveMap.colorSpace)===_t,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Kt,flipSided:_.side===Nn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ce&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&_.extensions.multiDraw===!0||Ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function x(_){const M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(const R in _.defines)M.push(R),M.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(v(M,_),f(M,_),M.push(t.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function v(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function f(_,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function m(_){const M=p[_.type];let R;if(M){const b=Vi[M];R=Qo.clone(b.uniforms)}else R=_.uniforms;return R}function y(_,M){let R=h.get(M);return R!==void 0?++R.usedTimes:(R=new NA(t,M,_,r),c.push(R),h.set(M,R)),R}function S(_){if(--_.usedTimes===0){const M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:m,acquireProgram:y,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:w}}function kA(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function r(a,o,l){t.get(a)[o]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function BA(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function Dg(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Ug(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function a(p){let d=0;return p.isInstancedMesh&&(d+=2),p.isSkinnedMesh&&(d+=1),d}function o(p,d,g,x,v,f){let m=t[e];return m===void 0?(m={id:p.id,object:p,geometry:d,material:g,materialVariant:a(p),groupOrder:x,renderOrder:p.renderOrder,z:v,group:f},t[e]=m):(m.id=p.id,m.object=p,m.geometry=d,m.material=g,m.materialVariant=a(p),m.groupOrder=x,m.renderOrder=p.renderOrder,m.z=v,m.group=f),e++,m}function l(p,d,g,x,v,f,m){m.reversedDepth===!0&&(v=-v);const y=o(p,d,g,x,v,f);g.transmission>0?i.push(y):g.transparent===!0?r.push(y):n.push(y)}function c(p,d,g,x,v,f){const m=o(p,d,g,x,v,f);g.transmission>0?i.unshift(m):g.transparent===!0?r.unshift(m):n.unshift(m)}function h(p,d){n.length>1&&n.sort(p||BA),i.length>1&&i.sort(d||Dg),r.length>1&&r.sort(d||Dg)}function u(){for(let p=e,d=t.length;p<d;p++){const g=t[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:u,sort:h}}function HA(){let t=new WeakMap;function e(i,r){const s=t.get(i);let a;return s===void 0?(a=new Ug,t.set(i,[a])):r>=s.length?(a=new Ug,s.push(a)):a=s[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function GA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new W,color:new De};break;case"SpotLight":n={position:new W,direction:new W,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new W,color:new De,distance:0,decay:0};break;case"HemisphereLight":n={direction:new W,skyColor:new De,groundColor:new De};break;case"RectAreaLight":n={color:new De,position:new W,halfWidth:new W,halfHeight:new W};break}return t[e.id]=n,n}}}function VA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let WA=0;function XA(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function YA(t){const e=new GA,n=VA(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new W);const r=new W,s=new ft,a=new ft;function o(c){let h=0,u=0,p=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let d=0,g=0,x=0,v=0,f=0,m=0,y=0,S=0,E=0,w=0,_=0,M=0,R=0,b=0;c.sort(XA);for(let I=0,H=c.length;I<H;I++){const L=c[I],V=L.color,Z=L.intensity,U=L.distance;let z=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===bs?z=L.shadow.map.texture:z=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=V.r*Z,u+=V.g*Z,p+=V.b*Z;else if(L.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(L.sh.coefficients[D],Z);b++}else if(L.isSunLight){const D=e.get(L);if(D.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const B=L.shadow,k=n.get(L);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),i.sunShadow[g]=k,i.sunShadowMap[g]=z;const j=B.getViewportCount();for(let ge=0;ge<j;ge++)i.sunShadowMatrix[x+ge]=B.getMatrix(ge),i.sunShadowCascade[x+ge]=B._cascadeData[ge];x+=j,g++}i.sun[d]=D,d++}else if(L.isDirectionalLight){const D=e.get(L);if(D.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const B=L.shadow,k=n.get(L);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,i.directionalShadow[v]=k,i.directionalShadowMap[v]=z,i.directionalShadowMatrix[v]=L.shadow.matrix,E++}i.directional[v]=D,v++}else if(L.isSpotLight){const D=e.get(L);D.position.setFromMatrixPosition(L.matrixWorld),D.color.copy(V).multiplyScalar(Z),D.distance=U,D.coneCos=Math.cos(L.angle),D.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),D.decay=L.decay,i.spot[m]=D;const B=L.shadow;if(L.map&&(i.spotLightMap[M]=L.map,M++,B.updateMatrices(L),L.castShadow&&R++),i.spotLightMatrix[m]=B.matrix,L.castShadow){const k=n.get(L);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,i.spotShadow[m]=k,i.spotShadowMap[m]=z,_++}m++}else if(L.isRectAreaLight){const D=e.get(L);D.color.copy(V).multiplyScalar(Z),D.halfWidth.set(L.width*.5,0,0),D.halfHeight.set(0,L.height*.5,0),i.rectArea[y]=D,y++}else if(L.isPointLight){const D=e.get(L);if(D.color.copy(L.color).multiplyScalar(L.intensity),D.distance=L.distance,D.decay=L.decay,L.castShadow){const B=L.shadow,k=n.get(L);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,k.shadowCameraNear=B.camera.near,k.shadowCameraFar=B.camera.far,i.pointShadow[f]=k,i.pointShadowMap[f]=z,i.pointShadowMatrix[f]=L.shadow.matrix,w++}i.point[f]=D,f++}else if(L.isHemisphereLight){const D=e.get(L);D.skyColor.copy(L.color).multiplyScalar(Z),D.groundColor.copy(L.groundColor).multiplyScalar(Z),i.hemi[S]=D,S++}}y>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pe.LTC_FLOAT_1,i.rectAreaLTC2=Pe.LTC_FLOAT_2):(i.rectAreaLTC1=Pe.LTC_HALF_1,i.rectAreaLTC2=Pe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=p;const C=i.hash;(C.sunLength!==d||C.directionalLength!==v||C.pointLength!==f||C.spotLength!==m||C.rectAreaLength!==y||C.hemiLength!==S||C.numSunShadows!==g||C.numDirectionalShadows!==E||C.numPointShadows!==w||C.numSpotShadows!==_||C.numSpotMaps!==M||C.numLightProbes!==b)&&(i.sun.length=d,i.directional.length=v,i.spot.length=m,i.rectArea.length=y,i.point.length=f,i.hemi.length=S,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+M-R,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=b,C.sunLength=d,C.directionalLength=v,C.pointLength=f,C.spotLength=m,C.rectAreaLength=y,C.hemiLength=S,C.numSunShadows=g,C.numDirectionalShadows=E,C.numPointShadows=w,C.numSpotShadows=_,C.numSpotMaps=M,C.numLightProbes=b,i.version=WA++)}function l(c,h){let u=0,p=0,d=0,g=0,x=0,v=0;const f=h.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){const S=c[m];if(S.isSunLight){const E=i.sun[u];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(f),u++}else if(S.isDirectionalLight){const E=i.directional[p];E.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(f),p++}else if(S.isSpotLight){const E=i.spot[g];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(f),g++}else if(S.isRectAreaLight){const E=i.rectArea[x];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(f),a.identity(),s.copy(S.matrixWorld),s.premultiply(f),a.extractRotation(s),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){const E=i.point[d];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(f),d++}else if(S.isHemisphereLight){const E=i.hemi[v];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(f),v++}}}return{setup:o,setupView:l,state:i}}function Fg(t){const e=new YA(t),n=[],i=[],r=[];function s(u){h.camera=u,n.length=0,i.length=0,r.length=0}function a(u){u.isLightProbeGrid?r.push(u):n.push(u)}function o(u){i.push(u)}function l(){e.setup(n),r.sort((u,p)=>u.priority-p.priority||u.id-p.id)}function c(u){e.setupView(n,u)}const h={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function qA(t){let e=new WeakMap;function n(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Fg(t),e.set(r,[o])):s>=a.length?(o=new Fg(t),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:n,dispose:i}}const $A=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,KA=`uniform sampler2D shadow_pass;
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
}`,ZA=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],QA=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Og=new ft,no=new W,Hh=new W;function JA(t,e,n){let i=new Ko;const r=new Te,s=new Te,a=new Ot,o=new hw,l=new fw,c={},h=n.maxTextureSize,u={[As]:Nn,[Nn]:As,[Kt]:Kt},p=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:$A,fragmentShader:KA}),d=p.clone();d.defines.HORIZONTAL_PASS=1;const g=new Rt;g.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new dt(g,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yc;let f=this.type;this.render=function(w,_,M){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||w.length===0)return;this.type===yx&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=yc);const R=t.getRenderTarget(),b=t.getActiveCubeFace(),C=t.getActiveMipmapLevel(),I=t.state;I.setBlending(Ms),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const H=f!==this.type;H&&_.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(V=>V.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,V=w.length;L<V;L++){const Z=w[L],U=Z.shadow;if(U===void 0){Ze("WebGLShadowMap:",Z,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);const z=U.getFrameExtents();r.multiply(z),s.copy(U.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/z.x),r.x=s.x*z.x,U.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/z.y),r.y=s.y*z.y,U.mapSize.y=s.y));const D=t.state.buffers.depth.getReversed();if(U.camera._reversedDepth=D,U.map===null||H===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===ho){if(Z.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Un(r.x,r.y,{format:bs,type:Dn,minFilter:Hn,magFilter:Hn,generateMipmaps:!1}),U.map.texture.name=Z.name+".shadowMap",U.map.depthTexture=new Pa(r.x,r.y,Ii),U.map.depthTexture.name=Z.name+".shadowMapDepth",U.map.depthTexture.format=Qr,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=pn,U.map.depthTexture.magFilter=pn}else Z.isPointLight?(U.map=new hm(r.x),U.map.depthTexture=new Xx(r.x,$i)):(U.map=new Un(r.x,r.y),U.map.depthTexture=new Pa(r.x,r.y,$i)),U.map.depthTexture.name=Z.name+".shadowMap",U.map.depthTexture.format=Qr,this.type===yc?(U.map.depthTexture.compareFunction=D?Ix:Lx,U.map.depthTexture.minFilter=Hn,U.map.depthTexture.magFilter=Hn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=pn,U.map.depthTexture.magFilter=pn);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==r.x||U.map.height!==r.y)&&U.map.setSize(r.x,r.y);const B=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();Z.isPointLight!==!0&&U.updateMatrices(Z,M);const k=U.camera.layers.mask&4294967294?U.camera.layers:M.layers;for(let j=0;j<B;j++){const ge=U.getCamera(j);if(Z.isPointLight){const $=U.camera,ue=U.matrix,ve=Z.distance||$.far;ve!==$.far&&($.far=ve,$.updateProjectionMatrix()),no.setFromMatrixPosition(Z.matrixWorld),$.position.copy(no),Hh.copy($.position),Hh.add(ZA[j]),$.up.copy(QA[j]),$.lookAt(Hh),$.updateMatrixWorld(),ue.makeTranslation(-no.x,-no.y,-no.z),Og.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Og,$.coordinateSystem,$.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)t.setRenderTarget(U.map,j),t.clear();else{j===0&&(t.setRenderTarget(U.map),t.clear());const $=U.getViewport(j);a.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),I.viewport(a)}i=U.getFrustum(j),S(_,M,ge,Z,k,this.type)}U.isPointLightShadow!==!0&&this.type===ho&&m(U,M),U.needsUpdate=!1}f=this.type,v.needsUpdate=!1,t.setRenderTarget(R,b,C)};function m(w,_){const M=e.update(x);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new Un(r.x,r.y,{format:bs,type:Dn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),p.uniforms.shadow_pass.value=w.map.depthTexture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,t.setRenderTarget(w.mapPass),t.clear(),t.renderBufferDirect(_,null,M,p,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,t.setRenderTarget(w.map),t.clear(),t.renderBufferDirect(_,null,M,d,x,null)}function y(w,_,M,R){let b=null;const C=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)b=C;else if(b=M.isPointLight===!0?l:o,t.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const I=b.uuid,H=_.uuid;let L=c[I];L===void 0&&(L={},c[I]=L);let V=L[H];V===void 0&&(V=b.clone(),L[H]=V,_.addEventListener("dispose",E)),b=V}if(b.visible=_.visible,b.wireframe=_.wireframe,R===ho?b.side=_.shadowSide!==null?_.shadowSide:_.side:b.side=_.shadowSide!==null?_.shadowSide:u[_.side],b.alphaMap=_.alphaMap,b.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,b.map=_.map,b.clipShadows=_.clipShadows,b.clippingPlanes=_.clippingPlanes,b.clipIntersection=_.clipIntersection,b.displacementMap=_.displacementMap,b.displacementScale=_.displacementScale,b.displacementBias=_.displacementBias,b.wireframeLinewidth=_.wireframeLinewidth,b.linewidth=_.linewidth,M.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const I=t.properties.get(b);I.light=M}return b}function S(w,_,M,R,b,C){if(w.visible===!1)return;if(w.layers.test(b)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===ho)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);const L=e.update(w),V=w.material;if(Array.isArray(V)){const Z=L.groups;for(let U=0,z=Z.length;U<z;U++){const D=Z[U],B=V[D.materialIndex];if(B&&B.visible){const k=y(w,B,R,C);w.onBeforeShadow(t,w,_,M,L,k,D),t.renderBufferDirect(M,null,L,k,w,D),w.onAfterShadow(t,w,_,M,L,k,D)}}}else if(V.visible){const Z=y(w,V,R,C);w.onBeforeShadow(t,w,_,M,L,Z,null),t.renderBufferDirect(M,null,L,Z,w,null),w.onAfterShadow(t,w,_,M,L,Z,null)}}const H=w.children;for(let L=0,V=H.length;L<V;L++)S(H[L],_,M,R,b,C)}function E(w){w.target.removeEventListener("dispose",E);for(const M in c){const R=c[M],b=w.target.uuid;b in R&&(R[b].dispose(),delete R[b])}}}function jA(t,e){function n(){let F=!1;const ie=new Ot;let te=null;const Ee=new Ot(0,0,0,0);return{setMask:function(ye){te!==ye&&!F&&(t.colorMask(ye,ye,ye,ye),te=ye)},setLocked:function(ye){F=ye},setClear:function(ye,O,J,ce,Y){Y===!0&&(ye*=ce,O*=ce,J*=ce),ie.set(ye,O,J,ce),Ee.equals(ie)===!1&&(t.clearColor(ye,O,J,ce),Ee.copy(ie))},reset:function(){F=!1,te=null,Ee.set(-1,0,0,0)}}}function i(){let F=!1,ie=!1,te=null,Ee=null,ye=null;return{setReversed:function(O){if(ie!==O){const J=e.get("EXT_clip_control");O?J.clipControlEXT(J.LOWER_LEFT_EXT,J.ZERO_TO_ONE_EXT):J.clipControlEXT(J.LOWER_LEFT_EXT,J.NEGATIVE_ONE_TO_ONE_EXT),ie=O;const ce=ye;ye=null,this.setClear(ce)}},getReversed:function(){return ie},setTest:function(O){O?fe(t.DEPTH_TEST):Le(t.DEPTH_TEST)},setMask:function(O){te!==O&&!F&&(t.depthMask(O),te=O)},setFunc:function(O){if(ie&&(O=PS[O]),Ee!==O){switch(O){case Kf:t.depthFunc(t.NEVER);break;case Zf:t.depthFunc(t.ALWAYS);break;case Qf:t.depthFunc(t.LESS);break;case Wo:t.depthFunc(t.LEQUAL);break;case Jf:t.depthFunc(t.EQUAL);break;case jf:t.depthFunc(t.GEQUAL);break;case ed:t.depthFunc(t.GREATER);break;case td:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Ee=O}},setLocked:function(O){F=O},setClear:function(O){ye!==O&&(ye=O,ie&&(O=1-O),t.clearDepth(O))},reset:function(){F=!1,te=null,Ee=null,ye=null,ie=!1}}}function r(){let F=!1,ie=null,te=null,Ee=null,ye=null,O=null,J=null,ce=null,Y=null;return{setTest:function(me){F||(me?fe(t.STENCIL_TEST):Le(t.STENCIL_TEST))},setMask:function(me){ie!==me&&!F&&(t.stencilMask(me),ie=me)},setFunc:function(me,Oe,Me){(te!==me||Ee!==Oe||ye!==Me)&&(t.stencilFunc(me,Oe,Me),te=me,Ee=Oe,ye=Me)},setOp:function(me,Oe,Me){(O!==me||J!==Oe||ce!==Me)&&(t.stencilOp(me,Oe,Me),O=me,J=Oe,ce=Me)},setLocked:function(me){F=me},setClear:function(me){Y!==me&&(t.clearStencil(me),Y=me)},reset:function(){F=!1,ie=null,te=null,Ee=null,ye=null,O=null,J=null,ce=null,Y=null}}}const s=new n,a=new i,o=new r;let l={};const c=new WeakMap;let h={},u={},p={},d=new WeakMap,g=[],x=null,v=!1,f=null,m=null,y=null,S=null,E=null,w=null,_=null,M=new De(0,0,0),R=0,b=!1,C=null,I=null,H=null,L=null,V=null;const Z=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,z=0;const D=t.getParameter(t.VERSION);D.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(D)[1]),U=z>=1):D.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),U=z>=2);let B=null,k={};const j=t.getParameter(t.SCISSOR_BOX),ge=t.getParameter(t.VIEWPORT),$=new Ot().fromArray(j),ue=new Ot().fromArray(ge);function ve(F,ie,te,Ee){const ye=new Uint8Array(4),O=t.createTexture();t.bindTexture(F,O),t.texParameteri(F,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(F,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let J=0;J<te;J++)F===t.TEXTURE_3D||F===t.TEXTURE_2D_ARRAY?t.texImage3D(ie,0,t.RGBA,1,1,Ee,0,t.RGBA,t.UNSIGNED_BYTE,ye):t.texImage2D(ie+J,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ye);return O}const oe={};oe[t.TEXTURE_2D]=ve(t.TEXTURE_2D,t.TEXTURE_2D,1),oe[t.TEXTURE_CUBE_MAP]=ve(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[t.TEXTURE_2D_ARRAY]=ve(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),oe[t.TEXTURE_3D]=ve(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),fe(t.DEPTH_TEST),a.setFunc(Wo),et(!1),st(F0),fe(t.CULL_FACE),yt(Ms);function fe(F){h[F]!==!0&&(t.enable(F),h[F]=!0)}function Le(F){h[F]!==!1&&(t.disable(F),h[F]=!1)}function Ye(F,ie){return p[F]!==ie?(t.bindFramebuffer(F,ie),p[F]=ie,F===t.DRAW_FRAMEBUFFER&&(p[t.FRAMEBUFFER]=ie),F===t.FRAMEBUFFER&&(p[t.DRAW_FRAMEBUFFER]=ie),!0):!1}function Fe(F,ie){let te=g,Ee=!1;if(F){te=d.get(ie),te===void 0&&(te=[],d.set(ie,te));const ye=F.textures;if(te.length!==ye.length||te[0]!==t.COLOR_ATTACHMENT0){for(let O=0,J=ye.length;O<J;O++)te[O]=t.COLOR_ATTACHMENT0+O;te.length=ye.length,Ee=!0}}else te[0]!==t.BACK&&(te[0]=t.BACK,Ee=!0);Ee&&t.drawBuffers(te)}function qe(F){return x!==F?(t.useProgram(F),x=F,!0):!1}const Ke={[Zs]:t.FUNC_ADD,[J1]:t.FUNC_SUBTRACT,[j1]:t.FUNC_REVERSE_SUBTRACT};Ke[eS]=t.MIN,Ke[tS]=t.MAX;const Qe={[nS]:t.ZERO,[iS]:t.ONE,[rS]:t.SRC_COLOR,[Sx]:t.SRC_ALPHA,[uS]:t.SRC_ALPHA_SATURATE,[lS]:t.DST_COLOR,[aS]:t.DST_ALPHA,[sS]:t.ONE_MINUS_SRC_COLOR,[wx]:t.ONE_MINUS_SRC_ALPHA,[cS]:t.ONE_MINUS_DST_COLOR,[oS]:t.ONE_MINUS_DST_ALPHA,[hS]:t.CONSTANT_COLOR,[fS]:t.ONE_MINUS_CONSTANT_COLOR,[dS]:t.CONSTANT_ALPHA,[pS]:t.ONE_MINUS_CONSTANT_ALPHA};function yt(F,ie,te,Ee,ye,O,J,ce,Y,me){if(F===Ms){v===!0&&(Le(t.BLEND),v=!1);return}if(v===!1&&(fe(t.BLEND),v=!0),F!==Q1){if(F!==f||me!==b){if((m!==Zs||E!==Zs)&&(t.blendEquation(t.FUNC_ADD),m=Zs,E=Zs),me)switch(F){case To:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Yn:t.blendFunc(t.ONE,t.ONE);break;case O0:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case z0:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:vt("WebGLState: Invalid blending: ",F);break}else switch(F){case To:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Yn:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case O0:vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case z0:vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:vt("WebGLState: Invalid blending: ",F);break}y=null,S=null,w=null,_=null,M.set(0,0,0),R=0,f=F,b=me}return}ye=ye||ie,O=O||te,J=J||Ee,(ie!==m||ye!==E)&&(t.blendEquationSeparate(Ke[ie],Ke[ye]),m=ie,E=ye),(te!==y||Ee!==S||O!==w||J!==_)&&(t.blendFuncSeparate(Qe[te],Qe[Ee],Qe[O],Qe[J]),y=te,S=Ee,w=O,_=J),(ce.equals(M)===!1||Y!==R)&&(t.blendColor(ce.r,ce.g,ce.b,Y),M.copy(ce),R=Y),f=F,b=!1}function St(F,ie){F.side===Kt?Le(t.CULL_FACE):fe(t.CULL_FACE);let te=F.side===Nn;ie&&(te=!te),et(te),F.blending===To&&F.transparent===!1?yt(Ms):yt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),s.setMask(F.colorWrite);const Ee=F.stencilWrite;o.setTest(Ee),Ee&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),se(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?fe(t.SAMPLE_ALPHA_TO_COVERAGE):Le(t.SAMPLE_ALPHA_TO_COVERAGE)}function et(F){C!==F&&(F?t.frontFace(t.CW):t.frontFace(t.CCW),C=F)}function st(F){F!==K1?(fe(t.CULL_FACE),F!==I&&(F===F0?t.cullFace(t.BACK):F===Z1?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Le(t.CULL_FACE),I=F}function Vt(F){F!==H&&(U&&t.lineWidth(F),H=F)}function se(F,ie,te){F?(fe(t.POLYGON_OFFSET_FILL),(L!==ie||V!==te)&&(L=ie,V=te,a.getReversed()&&(ie=-ie,te=-te),t.polygonOffset(ie,te))):Le(t.POLYGON_OFFSET_FILL)}function Re(F){F?fe(t.SCISSOR_TEST):Le(t.SCISSOR_TEST)}function ze(F){F===void 0&&(F=t.TEXTURE0+Z-1),B!==F&&(t.activeTexture(F),B=F)}function X(F,ie,te){te===void 0&&(B===null?te=t.TEXTURE0+Z-1:te=B);let Ee=k[te];Ee===void 0&&(Ee={type:void 0,texture:void 0},k[te]=Ee),(Ee.type!==F||Ee.texture!==ie)&&(B!==te&&(t.activeTexture(te),B=te),t.bindTexture(F,ie||oe[F]),Ee.type=F,Ee.texture=ie)}function N(){const F=k[B];F!==void 0&&F.type!==void 0&&(t.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function We(){try{t.compressedTexImage2D(...arguments)}catch(F){vt("WebGLState:",F)}}function Ne(){try{t.compressedTexImage3D(...arguments)}catch(F){vt("WebGLState:",F)}}function $e(){try{t.texSubImage2D(...arguments)}catch(F){vt("WebGLState:",F)}}function pe(){try{t.texSubImage3D(...arguments)}catch(F){vt("WebGLState:",F)}}function tt(){try{t.compressedTexSubImage2D(...arguments)}catch(F){vt("WebGLState:",F)}}function he(){try{t.compressedTexSubImage3D(...arguments)}catch(F){vt("WebGLState:",F)}}function ke(){try{t.texStorage2D(...arguments)}catch(F){vt("WebGLState:",F)}}function P(){try{t.texStorage3D(...arguments)}catch(F){vt("WebGLState:",F)}}function T(){try{t.texImage2D(...arguments)}catch(F){vt("WebGLState:",F)}}function q(){try{t.texImage3D(...arguments)}catch(F){vt("WebGLState:",F)}}function le(F){return u[F]!==void 0?u[F]:t.getParameter(F)}function ae(F,ie){u[F]!==ie&&(t.pixelStorei(F,ie),u[F]=ie)}function Se(F){$.equals(F)===!1&&(t.scissor(F.x,F.y,F.z,F.w),$.copy(F))}function we(F){ue.equals(F)===!1&&(t.viewport(F.x,F.y,F.z,F.w),ue.copy(F))}function ne(F,ie){let te=c.get(ie);te===void 0&&(te=new WeakMap,c.set(ie,te));let Ee=te.get(F);Ee===void 0&&(Ee=t.getUniformBlockIndex(ie,F.name),t.uniformBlockBinding(ie,Ee,Ee),te.set(F,Ee))}function re(F,ie,te){const ye=c.get(ie).get(F);l[ye]!==te&&(t.bindBufferBase(t.UNIFORM_BUFFER,ye,te),l[ye]=te)}function xe(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},u={},B=null,k={},p={},l={},d=new WeakMap,g=[],x=null,v=!1,f=null,m=null,y=null,S=null,E=null,w=null,_=null,M=new De(0,0,0),R=0,b=!1,C=null,I=null,H=null,L=null,V=null,$.set(0,0,t.canvas.width,t.canvas.height),ue.set(0,0,t.canvas.width,t.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:fe,disable:Le,bindFramebuffer:Ye,drawBuffers:Fe,useProgram:qe,setBlending:yt,setMaterial:St,setFlipSided:et,setCullFace:st,setLineWidth:Vt,setPolygonOffset:se,setScissorTest:Re,activeTexture:ze,bindTexture:X,unbindTexture:N,compressedTexImage2D:We,compressedTexImage3D:Ne,texImage2D:T,texImage3D:q,pixelStorei:ae,getParameter:le,updateUBOMapping:ne,uniformBlockBinding:re,texStorage2D:ke,texStorage3D:P,texSubImage2D:$e,texSubImage3D:pe,compressedTexSubImage2D:tt,compressedTexSubImage3D:he,scissor:Se,viewport:we,reset:xe}}function eb(t,e,n,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Te,h=new WeakMap,u=new Set;let p;const d=new WeakMap,g=new Set,x=new FinalizationRegistry(P=>g.delete(P));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(P,T){return v?new OffscreenCanvas(P,T):ou("canvas")}function m(P,T,q){let le=1;const ae=ke(P);if((ae.width>q||ae.height>q)&&(le=q/Math.max(ae.width,ae.height)),le<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Se=Math.floor(le*ae.width),we=Math.floor(le*ae.height);p===void 0&&(p=f(Se,we));const ne=T?f(Se,we):p;return ne.width=Se,ne.height=we,ne.getContext("2d").drawImage(P,0,0,Se,we),Ze("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+Se+"x"+we+")."),ne}else return"data"in P&&Ze("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),P;return P}function y(P){return P.generateMipmaps}function S(P){t.generateMipmap(P)}function E(P){return P.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?t.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function w(P,T,q,le,ae,Se=!1){if(P!==null){if(t[P]!==void 0)return t[P];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let we;le&&(we=e.get("EXT_texture_norm16"),we||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=T;if(T===t.RED&&(q===t.FLOAT&&(ne=t.R32F),q===t.HALF_FLOAT&&(ne=t.R16F),q===t.UNSIGNED_BYTE&&(ne=t.R8),q===t.UNSIGNED_SHORT&&we&&(ne=we.R16_EXT),q===t.SHORT&&we&&(ne=we.R16_SNORM_EXT)),T===t.RED_INTEGER&&(q===t.UNSIGNED_BYTE&&(ne=t.R8UI),q===t.UNSIGNED_SHORT&&(ne=t.R16UI),q===t.UNSIGNED_INT&&(ne=t.R32UI),q===t.BYTE&&(ne=t.R8I),q===t.SHORT&&(ne=t.R16I),q===t.INT&&(ne=t.R32I)),T===t.RG&&(q===t.FLOAT&&(ne=t.RG32F),q===t.HALF_FLOAT&&(ne=t.RG16F),q===t.UNSIGNED_BYTE&&(ne=t.RG8),q===t.UNSIGNED_SHORT&&we&&(ne=we.RG16_EXT),q===t.SHORT&&we&&(ne=we.RG16_SNORM_EXT)),T===t.RG_INTEGER&&(q===t.UNSIGNED_BYTE&&(ne=t.RG8UI),q===t.UNSIGNED_SHORT&&(ne=t.RG16UI),q===t.UNSIGNED_INT&&(ne=t.RG32UI),q===t.BYTE&&(ne=t.RG8I),q===t.SHORT&&(ne=t.RG16I),q===t.INT&&(ne=t.RG32I)),T===t.RGB_INTEGER&&(q===t.UNSIGNED_BYTE&&(ne=t.RGB8UI),q===t.UNSIGNED_SHORT&&(ne=t.RGB16UI),q===t.UNSIGNED_INT&&(ne=t.RGB32UI),q===t.BYTE&&(ne=t.RGB8I),q===t.SHORT&&(ne=t.RGB16I),q===t.INT&&(ne=t.RGB32I)),T===t.RGBA_INTEGER&&(q===t.UNSIGNED_BYTE&&(ne=t.RGBA8UI),q===t.UNSIGNED_SHORT&&(ne=t.RGBA16UI),q===t.UNSIGNED_INT&&(ne=t.RGBA32UI),q===t.BYTE&&(ne=t.RGBA8I),q===t.SHORT&&(ne=t.RGBA16I),q===t.INT&&(ne=t.RGBA32I)),T===t.RGB&&(q===t.UNSIGNED_SHORT&&we&&(ne=we.RGB16_EXT),q===t.SHORT&&we&&(ne=we.RGB16_SNORM_EXT),q===t.UNSIGNED_INT_5_9_9_9_REV&&(ne=t.RGB9_E5),q===t.UNSIGNED_INT_10F_11F_11F_REV&&(ne=t.R11F_G11F_B10F)),T===t.RGBA){const re=Se?au:ut.getTransfer(ae);q===t.FLOAT&&(ne=t.RGBA32F),q===t.HALF_FLOAT&&(ne=t.RGBA16F),q===t.UNSIGNED_BYTE&&(ne=re===_t?t.SRGB8_ALPHA8:t.RGBA8),q===t.UNSIGNED_SHORT&&we&&(ne=we.RGBA16_EXT),q===t.SHORT&&we&&(ne=we.RGBA16_SNORM_EXT),q===t.UNSIGNED_SHORT_4_4_4_4&&(ne=t.RGBA4),q===t.UNSIGNED_SHORT_5_5_5_1&&(ne=t.RGB5_A1)}return(ne===t.R16F||ne===t.R32F||ne===t.RG16F||ne===t.RG32F||ne===t.RGBA16F||ne===t.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function _(P,T){let q;return P?T===null||T===$i||T===Ra?q=t.DEPTH24_STENCIL8:T===Ii?q=t.DEPTH32F_STENCIL8:T===qo&&(q=t.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===$i||T===Ra?q=t.DEPTH_COMPONENT24:T===Ii?q=t.DEPTH_COMPONENT32F:T===qo&&(q=t.DEPTH_COMPONENT16),q}function M(P,T){return y(P)===!0||P.isFramebufferTexture&&P.minFilter!==pn&&P.minFilter!==Hn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function R(P){const T=new WeakRef(P);i.get(P).__ref=T,g.add(T),x.register(P,T,T)}function b(P){const T=i.get(P).__ref;T!==void 0&&(g.delete(T),x.unregister(T))}function C(P){H(P.target)}function I(P){L(P.target)}function H(P){P.removeEventListener("dispose",C),b(P),Z(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function L(P){P.removeEventListener("dispose",I),b(P),z(P)}function V(){for(const P of g){const T=P.deref();T!==void 0&&(T.isRenderTarget===!0?L(T):H(T))}g.clear(),u.clear()}function Z(P){const T=i.get(P);if(T.__webglInit===void 0)return;const q=P.source,le=d.get(q);if(le){const ae=le[T.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&U(P),Object.keys(le).length===0&&d.delete(q)}i.remove(P)}function U(P){const T=i.get(P);t.deleteTexture(T.__webglTexture);const q=P.source,le=d.get(q);delete le[T.__cacheKey],a.memory.textures--}function z(P){const T=i.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();const q=P.depthTexture;if(q&&q.renderTarget===P&&H(q),P.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(T.__webglFramebuffer[ae]))for(let Se=0;Se<T.__webglFramebuffer[ae].length;Se++)t.deleteFramebuffer(T.__webglFramebuffer[ae][Se]);else t.deleteFramebuffer(T.__webglFramebuffer[ae]);T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer[ae])}else{if(Array.isArray(T.__webglFramebuffer))for(let ae=0;ae<T.__webglFramebuffer.length;ae++)t.deleteFramebuffer(T.__webglFramebuffer[ae]);else t.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&t.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ae=0;ae<T.__webglColorRenderbuffer.length;ae++)T.__webglColorRenderbuffer[ae]&&t.deleteRenderbuffer(T.__webglColorRenderbuffer[ae]);T.__webglDepthRenderbuffer&&t.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const le=P.textures;for(let ae=0,Se=le.length;ae<Se;ae++){const we=i.get(le[ae]);we.__webglTexture&&(t.deleteTexture(we.__webglTexture),a.memory.textures--),i.remove(le[ae])}i.remove(P)}let D=0;function B(){D=0}function k(){return D}function j(P){D=P}function ge(){const P=D;return P>=r.maxTextures&&Ze("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+r.maxTextures),D+=1,P}function $(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function ue(P,T){const q=i.get(P);if(P.isVideoTexture&&tt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){const le=P.image;if(le===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{St(q,P,T);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,q.__webglTexture,t.TEXTURE0+T)}function ve(P,T){const q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){St(q,P,T);return}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,q.__webglTexture,t.TEXTURE0+T)}function oe(P,T){const q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){St(q,P,T);return}n.bindTexture(t.TEXTURE_3D,q.__webglTexture,t.TEXTURE0+T)}function fe(P,T){const q=i.get(P);if(P.version>0&&q.__version!==P.version){et(q,P,T);return}n.bindTexture(t.TEXTURE_CUBE_MAP,q.__webglTexture,t.TEXTURE0+T)}const Le={[Yo]:t.REPEAT,[cr]:t.CLAMP_TO_EDGE,[nd]:t.MIRRORED_REPEAT},Ye={[pn]:t.NEAREST,[vS]:t.NEAREST_MIPMAP_NEAREST,[Rl]:t.NEAREST_MIPMAP_LINEAR,[Hn]:t.LINEAR,[fh]:t.LINEAR_MIPMAP_NEAREST,[Fr]:t.LINEAR_MIPMAP_LINEAR},Fe={[yS]:t.NEVER,[Nx]:t.ALWAYS,[SS]:t.LESS,[Lx]:t.LEQUAL,[wS]:t.EQUAL,[Ix]:t.GEQUAL,[ES]:t.GREATER,[TS]:t.NOTEQUAL};function qe(P,T){if(T.type===Ii&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Hn||T.magFilter===fh||T.magFilter===Rl||T.magFilter===Fr||T.minFilter===Hn||T.minFilter===fh||T.minFilter===Rl||T.minFilter===Fr)&&Ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(P,t.TEXTURE_WRAP_S,Le[T.wrapS]),t.texParameteri(P,t.TEXTURE_WRAP_T,Le[T.wrapT]),(P===t.TEXTURE_3D||P===t.TEXTURE_2D_ARRAY)&&t.texParameteri(P,t.TEXTURE_WRAP_R,Le[T.wrapR]),t.texParameteri(P,t.TEXTURE_MAG_FILTER,Ye[T.magFilter]),t.texParameteri(P,t.TEXTURE_MIN_FILTER,Ye[T.minFilter]),T.compareFunction&&(t.texParameteri(P,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(P,t.TEXTURE_COMPARE_FUNC,Fe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===pn||T.minFilter!==Rl&&T.minFilter!==Fr||T.type===Ii&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const q=e.get("EXT_texture_filter_anisotropic");t.texParameterf(P,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ke(P,T){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",C),R(T));const le=T.source;let ae=d.get(le);ae===void 0&&(ae={},d.set(le,ae));const Se=$(T);if(Se!==P.__cacheKey){ae[Se]===void 0&&(ae[Se]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,q=!0),ae[Se].usedTimes++;const we=ae[P.__cacheKey];we!==void 0&&(ae[P.__cacheKey].usedTimes--,we.usedTimes===0&&U(T)),P.__cacheKey=Se,P.__webglTexture=ae[Se].texture}return q}function Qe(P,T,q){return Math.floor(Math.floor(P/q)/T)}function yt(P,T,q,le){const Se=P.updateRanges;if(Se.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,T.width,T.height,q,le,T.data);else{Se.sort((F,ie)=>F.start-ie.start);let we=0;for(let F=1;F<Se.length;F++){const ie=Se[we],te=Se[F],Ee=ie.start+ie.count,ye=Qe(te.start,T.width,4),O=Qe(ie.start,T.width,4);te.start<=Ee+1&&ye===O&&Qe(te.start+te.count-1,T.width,4)===ye?ie.count=Math.max(ie.count,te.start+te.count-ie.start):(++we,Se[we]=te)}Se.length=we+1;const ne=n.getParameter(t.UNPACK_ROW_LENGTH),re=n.getParameter(t.UNPACK_SKIP_PIXELS),xe=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,T.width);for(let F=0,ie=Se.length;F<ie;F++){const te=Se[F],Ee=Math.floor(te.start/4),ye=Math.ceil(te.count/4),O=Ee%T.width,J=Math.floor(Ee/T.width),ce=ye,Y=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,O),n.pixelStorei(t.UNPACK_SKIP_ROWS,J),n.texSubImage2D(t.TEXTURE_2D,0,O,J,ce,Y,q,le,T.data)}P.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,ne),n.pixelStorei(t.UNPACK_SKIP_PIXELS,re),n.pixelStorei(t.UNPACK_SKIP_ROWS,xe)}}function St(P,T,q){let le=t.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(le=t.TEXTURE_2D_ARRAY),T.isData3DTexture&&(le=t.TEXTURE_3D);const ae=Ke(P,T),Se=T.source;n.bindTexture(le,P.__webglTexture,t.TEXTURE0+q);const we=i.get(Se);if(Se.version!==we.__version||ae===!0){if(n.activeTexture(t.TEXTURE0+q),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const Y=ut.getPrimaries(ut.workingColorSpace),me=T.colorSpace===Ir?null:ut.getPrimaries(T.colorSpace),Oe=T.colorSpace===Ir||Y===me?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment);let re=m(T.image,!1,r.maxTextureSize);re=he(T,re);const xe=s.convert(T.format,T.colorSpace),F=s.convert(T.type);let ie=w(T.internalFormat,xe,F,T.normalized,T.colorSpace,T.isVideoTexture);qe(le,T);let te;const Ee=T.mipmaps,ye=T.isVideoTexture!==!0,O=we.__version===void 0||ae===!0,J=Se.dataReady,ce=M(T,re);if(T.isDepthTexture)ie=_(T.format===Or,T.type),O&&(ye?n.texStorage2D(t.TEXTURE_2D,1,ie,re.width,re.height):n.texImage2D(t.TEXTURE_2D,0,ie,re.width,re.height,0,xe,F,null));else if(T.isDataTexture)if(Ee.length>0){ye&&O&&n.texStorage2D(t.TEXTURE_2D,ce,ie,Ee[0].width,Ee[0].height);for(let Y=0,me=Ee.length;Y<me;Y++)te=Ee[Y],ye?J&&n.texSubImage2D(t.TEXTURE_2D,Y,0,0,te.width,te.height,xe,F,te.data):n.texImage2D(t.TEXTURE_2D,Y,ie,te.width,te.height,0,xe,F,te.data);T.generateMipmaps=!1}else ye?(O&&n.texStorage2D(t.TEXTURE_2D,ce,ie,re.width,re.height),J&&yt(T,re,xe,F)):n.texImage2D(t.TEXTURE_2D,0,ie,re.width,re.height,0,xe,F,re.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ye&&O&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ce,ie,Ee[0].width,Ee[0].height,re.depth);for(let Y=0,me=Ee.length;Y<me;Y++)if(te=Ee[Y],T.format!==Xi)if(xe!==null)if(ye){if(J)if(T.layerUpdates.size>0){const Oe=gg(te.width,te.height,T.format,T.type);for(const Me of T.layerUpdates){const it=te.data.subarray(Me*Oe/te.data.BYTES_PER_ELEMENT,(Me+1)*Oe/te.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,Y,0,0,Me,te.width,te.height,1,xe,it)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,Y,0,0,0,te.width,te.height,re.depth,xe,te.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,Y,ie,te.width,te.height,re.depth,0,te.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?J&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,Y,0,0,0,te.width,te.height,re.depth,xe,F,te.data):n.texImage3D(t.TEXTURE_2D_ARRAY,Y,ie,te.width,te.height,re.depth,0,xe,F,te.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ye&&O&&n.texStorage2D(t.TEXTURE_2D,ce,ie,Ee[0].width,Ee[0].height);for(let Y=0,me=Ee.length;Y<me;Y++)te=Ee[Y],T.format!==Xi?xe!==null?ye?J&&n.compressedTexSubImage2D(t.TEXTURE_2D,Y,0,0,te.width,te.height,xe,te.data):n.compressedTexImage2D(t.TEXTURE_2D,Y,ie,te.width,te.height,0,te.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?J&&n.texSubImage2D(t.TEXTURE_2D,Y,0,0,te.width,te.height,xe,F,te.data):n.texImage2D(t.TEXTURE_2D,Y,ie,te.width,te.height,0,xe,F,te.data)}else if(T.isDataArrayTexture)if(ye){if(O&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ce,ie,re.width,re.height,re.depth),J)if(T.layerUpdates.size>0){const Y=gg(re.width,re.height,T.format,T.type);for(const me of T.layerUpdates){const Oe=re.data.subarray(me*Y/re.data.BYTES_PER_ELEMENT,(me+1)*Y/re.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,me,re.width,re.height,1,xe,F,Oe)}T.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,xe,F,re.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,ie,re.width,re.height,re.depth,0,xe,F,re.data);else if(T.isData3DTexture)ye?(O&&n.texStorage3D(t.TEXTURE_3D,ce,ie,re.width,re.height,re.depth),J&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,xe,F,re.data)):n.texImage3D(t.TEXTURE_3D,0,ie,re.width,re.height,re.depth,0,xe,F,re.data);else if(T.isFramebufferTexture){if(O)if(ye)n.texStorage2D(t.TEXTURE_2D,ce,ie,re.width,re.height);else{let Y=re.width,me=re.height;for(let Oe=0;Oe<ce;Oe++)n.texImage2D(t.TEXTURE_2D,Oe,ie,Y,me,0,xe,F,null),Y>>=1,me>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in t){const Y=t.canvas;if(Y.hasAttribute("layoutsubtree")||Y.setAttribute("layoutsubtree","true"),re.parentNode!==Y){Y.appendChild(re),u.add(T),Y.onpaint=me=>{const Oe=me.changedElements;for(const Me of u)Oe.includes(Me.image)&&(Me.needsUpdate=!0)},Y.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,re);else{const Oe=t.RGBA,Me=t.RGBA,it=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,Oe,Me,it,re)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(Ee.length>0){if(ye&&O){const Y=ke(Ee[0]);n.texStorage2D(t.TEXTURE_2D,ce,ie,Y.width,Y.height)}for(let Y=0,me=Ee.length;Y<me;Y++)te=Ee[Y],ye?J&&n.texSubImage2D(t.TEXTURE_2D,Y,0,0,xe,F,te):n.texImage2D(t.TEXTURE_2D,Y,ie,xe,F,te);T.generateMipmaps=!1}else if(ye){if(O){const Y=ke(re);n.texStorage2D(t.TEXTURE_2D,ce,ie,Y.width,Y.height)}J&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,xe,F,re)}else n.texImage2D(t.TEXTURE_2D,0,ie,xe,F,re);y(T)&&T.mipmapsAutoUpdate===!0&&S(le),we.__version=Se.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function et(P,T,q){if(T.image.length!==6)return;const le=Ke(P,T),ae=T.source;n.bindTexture(t.TEXTURE_CUBE_MAP,P.__webglTexture,t.TEXTURE0+q);const Se=i.get(ae);if(ae.version!==Se.__version||le===!0){n.activeTexture(t.TEXTURE0+q);const we=ut.getPrimaries(ut.workingColorSpace),ne=T.colorSpace===Ir?null:ut.getPrimaries(T.colorSpace),re=T.colorSpace===Ir||we===ne?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);const xe=T.isCompressedTexture||T.image[0].isCompressedTexture,F=T.image[0]&&T.image[0].isDataTexture,ie=[];for(let Me=0;Me<6;Me++)!xe&&!F?ie[Me]=m(T.image[Me],!0,r.maxCubemapSize):ie[Me]=F?T.image[Me].image:T.image[Me],ie[Me]=he(T,ie[Me]);const te=ie[0],Ee=s.convert(T.format,T.colorSpace),ye=s.convert(T.type);let O=w(T.internalFormat,Ee,ye,T.normalized,T.colorSpace);const J=T.isVideoTexture!==!0,ce=Se.__version===void 0||le===!0,Y=ae.dataReady;let me=M(T,te);qe(t.TEXTURE_CUBE_MAP,T);let Oe;if(T.isDepthTexture){if(O=_(T.format===Or,T.type),ce)if(J)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,O,te.width,te.height);else for(let Me=0;Me<6;Me++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,O,te.width,te.height,0,Ee,ye,null)}else if(xe){J&&ce&&n.texStorage2D(t.TEXTURE_CUBE_MAP,me,O,te.width,te.height);for(let Me=0;Me<6;Me++){Oe=ie[Me].mipmaps;for(let it=0;it<Oe.length;it++){const Et=Oe[it];T.format!==Xi?Ee!==null?J?Y&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,it,0,0,Et.width,Et.height,Ee,Et.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,it,O,Et.width,Et.height,0,Et.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?Y&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,it,0,0,Et.width,Et.height,Ee,ye,Et.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,it,O,Et.width,Et.height,0,Ee,ye,Et.data)}}}else{if(Oe=T.mipmaps,J&&ce){Oe.length>0&&me++;const Me=ke(ie[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,me,O,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(F){J?Y&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,ie[Me].width,ie[Me].height,Ee,ye,ie[Me].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,O,ie[Me].width,ie[Me].height,0,Ee,ye,ie[Me].data);for(let it=0;it<Oe.length;it++){const It=Oe[it].image[Me].image;J?Y&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,it+1,0,0,It.width,It.height,Ee,ye,It.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,it+1,O,It.width,It.height,0,Ee,ye,It.data)}}else{J?Y&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,Ee,ye,ie[Me]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,O,Ee,ye,ie[Me]);for(let it=0;it<Oe.length;it++){const Et=Oe[it];J?Y&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,it+1,0,0,Ee,ye,Et.image[Me]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,it+1,O,Ee,ye,Et.image[Me])}}}y(T)&&T.mipmapsAutoUpdate===!0&&S(t.TEXTURE_CUBE_MAP),Se.__version=ae.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function st(P,T,q,le,ae,Se){const we=s.convert(q.format,q.colorSpace),ne=s.convert(q.type),re=w(q.internalFormat,we,ne,q.normalized,q.colorSpace),xe=i.get(T),F=i.get(q);if(F.__renderTarget=T,!xe.__hasExternalTextures){const ie=Math.max(1,T.width>>Se),te=Math.max(1,T.height>>Se);ae===t.TEXTURE_3D||ae===t.TEXTURE_2D_ARRAY?n.texImage3D(ae,Se,re,ie,te,T.depth,0,we,ne,null):n.texImage2D(ae,Se,re,ie,te,0,we,ne,null)}n.bindFramebuffer(t.FRAMEBUFFER,P),pe(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,le,ae,F.__webglTexture,0,$e(T)):(ae===t.TEXTURE_2D||ae>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,le,ae,F.__webglTexture,Se),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Vt(P,T,q){if(t.bindRenderbuffer(t.RENDERBUFFER,P),T.depthBuffer){const le=T.depthTexture,ae=le&&le.isDepthTexture?le.type:null,Se=_(T.stencilBuffer,ae),we=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;pe(T)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,$e(T),Se,T.width,T.height):q?t.renderbufferStorageMultisample(t.RENDERBUFFER,$e(T),Se,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,Se,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,we,t.RENDERBUFFER,P)}else{const le=T.textures;for(let ae=0;ae<le.length;ae++){const Se=le[ae],we=s.convert(Se.format,Se.colorSpace),ne=s.convert(Se.type),re=w(Se.internalFormat,we,ne,Se.normalized,Se.colorSpace);pe(T)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,$e(T),re,T.width,T.height):q?t.renderbufferStorageMultisample(t.RENDERBUFFER,$e(T),re,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,re,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function se(P,T,q){const le=T.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ae=i.get(T.depthTexture);ae.__renderTarget=T;const Se=le?T.depthTexture.image[0]:T.depthTexture.image;(!ae.__webglTexture||Se.width!==T.width||Se.height!==T.height)&&(Se.width=T.width,Se.height=T.height,T.depthTexture.needsUpdate=!0),le?fe(T.depthTexture,0):ue(T.depthTexture,0);const we=ae.__webglTexture,ne=$e(T),re=le?t.TEXTURE_CUBE_MAP_POSITIVE_X+q:t.TEXTURE_2D,xe=T.depthTexture.format===Or?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(T.depthTexture.format===Qr)pe(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,xe,re,we,0,ne):t.framebufferTexture2D(t.FRAMEBUFFER,xe,re,we,0);else if(T.depthTexture.format===Or)pe(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,xe,re,we,0,ne):t.framebufferTexture2D(t.FRAMEBUFFER,xe,re,we,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Re(P){const T=i.get(P),q=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const le=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),le){const ae=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,le.removeEventListener("dispose",ae)};le.addEventListener("dispose",ae),T.__depthDisposeCallback=ae}T.__boundDepthTexture=le}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(q)for(let le=0;le<6;le++)se(T.__webglFramebuffer[le],P,le);else P.texture.mipmaps.length>0?se(T.__webglFramebuffer[0],P,0):se(T.__webglFramebuffer,P,0);else if(q){T.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[le]),T.__webglDepthbuffer[le]===void 0)T.__webglDepthbuffer[le]=t.createRenderbuffer(),Vt(T.__webglDepthbuffer[le],P,!1);else{const ae=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Se=T.__webglDepthbuffer[le];t.bindRenderbuffer(t.RENDERBUFFER,Se),t.framebufferRenderbuffer(t.FRAMEBUFFER,ae,t.RENDERBUFFER,Se)}}else if(P.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=t.createRenderbuffer(),Vt(T.__webglDepthbuffer,P,!1);else{const ae=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Se=T.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,Se),t.framebufferRenderbuffer(t.FRAMEBUFFER,ae,t.RENDERBUFFER,Se)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function ze(P,T,q){const le=i.get(P);T!==void 0&&st(le.__webglFramebuffer,P,P.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),q!==void 0&&Re(P)}function X(P){const T=P.texture,q=i.get(P),le=i.get(T);P.addEventListener("dispose",I),R(P);const ae=P.textures,Se=P.isWebGLCubeRenderTarget===!0,we=ae.length>1;if(we||(le.__webglTexture===void 0&&(le.__webglTexture=t.createTexture()),le.__version=T.version,a.memory.textures++),Se){q.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(T.mipmaps.length>0){q.__webglFramebuffer[ne]=[];for(let re=0;re<T.mipmaps.length;re++)q.__webglFramebuffer[ne][re]=t.createFramebuffer()}else q.__webglFramebuffer[ne]=t.createFramebuffer()}else{if(T.mipmaps.length>0){q.__webglFramebuffer=[];for(let ne=0;ne<T.mipmaps.length;ne++)q.__webglFramebuffer[ne]=t.createFramebuffer()}else q.__webglFramebuffer=t.createFramebuffer();if(we)for(let ne=0,re=ae.length;ne<re;ne++){const xe=i.get(ae[ne]);xe.__webglTexture===void 0&&(xe.__webglTexture=t.createTexture(),a.memory.textures++)}if(P.samples>0&&pe(P)===!1){q.__webglMultisampledFramebuffer=t.createFramebuffer(),q.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ne=0;ne<ae.length;ne++){const re=ae[ne];q.__webglColorRenderbuffer[ne]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,q.__webglColorRenderbuffer[ne]);const xe=s.convert(re.format,re.colorSpace),F=s.convert(re.type),ie=w(re.internalFormat,xe,F,re.normalized,re.colorSpace,P.isXRRenderTarget===!0),te=$e(P);t.renderbufferStorageMultisample(t.RENDERBUFFER,te,ie,P.width,P.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ne,t.RENDERBUFFER,q.__webglColorRenderbuffer[ne])}t.bindRenderbuffer(t.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=t.createRenderbuffer(),Vt(q.__webglDepthRenderbuffer,P,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(Se){n.bindTexture(t.TEXTURE_CUBE_MAP,le.__webglTexture),qe(t.TEXTURE_CUBE_MAP,T);for(let ne=0;ne<6;ne++)if(T.mipmaps.length>0)for(let re=0;re<T.mipmaps.length;re++)st(q.__webglFramebuffer[ne][re],P,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,re);else st(q.__webglFramebuffer[ne],P,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);y(T)?S(t.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}else if(we){for(let ne=0,re=ae.length;ne<re;ne++){const xe=ae[ne],F=i.get(xe);let ie=t.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ie=P.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ie,F.__webglTexture),qe(ie,xe),st(q.__webglFramebuffer,P,xe,t.COLOR_ATTACHMENT0+ne,ie,0),y(xe)&&S(ie)}n.unbindTexture()}else{let ne=t.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ne=P.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ne,le.__webglTexture),qe(ne,T),T.mipmaps.length>0)for(let re=0;re<T.mipmaps.length;re++)st(q.__webglFramebuffer[re],P,T,t.COLOR_ATTACHMENT0,ne,re);else st(q.__webglFramebuffer,P,T,t.COLOR_ATTACHMENT0,ne,0);y(T)?S(ne):T.mipmaps.length>0&&t.texParameteri(ne,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}P.depthBuffer&&Re(P)}function N(P){const T=P.textures;for(let q=0,le=T.length;q<le;q++){const ae=T[q];if(y(ae)&&ae.mipmapsAutoUpdate===!0){const Se=E(P),we=i.get(ae).__webglTexture;n.bindTexture(Se,we),S(Se),n.unbindTexture()}}}const We=[];function Ne(P){if(P.samples>0){if(pe(P)===!1){const T=P.textures,q=P.width,le=P.height;let ae=t.COLOR_BUFFER_BIT;const Se=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,we=i.get(P),ne=T.length>1;if(ne)for(let xe=0;xe<T.length;xe++)n.bindFramebuffer(t.FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+xe,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,we.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+xe,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let xe=0;xe<T.length;xe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ae|=t.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ae|=t.STENCIL_BUFFER_BIT)),ne){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,we.__webglColorRenderbuffer[xe]);const F=i.get(T[xe]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,F,0)}t.blitFramebuffer(0,0,q,le,0,0,q,le,ae,t.NEAREST),l===!0&&(We.length=0,We.push(t.COLOR_ATTACHMENT0+xe),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&We.push(Se),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,We))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ne)for(let xe=0;xe<T.length;xe++){n.bindFramebuffer(t.FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+xe,t.RENDERBUFFER,we.__webglColorRenderbuffer[xe]);const F=i.get(T[xe]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,we.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+xe,t.TEXTURE_2D,F,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){const T=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[T])}}}function $e(P){return Math.min(r.maxSamples,P.samples)}function pe(P){const T=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function tt(P){const T=a.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function he(P,T){const q=P.colorSpace,le=P.format,ae=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==su&&q!==Ir&&(ut.getTransfer(q)===_t?(le!==Xi||ae!==ni)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):vt("WebGLTextures: Unsupported texture color space:",q)),T}function ke(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=ge,this.resetTextureUnits=B,this.getTextureUnits=k,this.setTextureUnits=j,this.setTexture2D=ue,this.setTexture2DArray=ve,this.setTexture3D=oe,this.setTextureCube=fe,this.rebindTextures=ze,this.setupRenderTarget=X,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=st,this.useMultisampledRTT=pe,this.dispose=V}function tb(t,e){function n(i,r=Ir){let s;const a=ut.getTransfer(r);if(i===ni)return t.UNSIGNED_BYTE;if(i===$p)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Kp)return t.UNSIGNED_SHORT_5_5_5_1;if(i===bx)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Rx)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Tx)return t.BYTE;if(i===Ax)return t.SHORT;if(i===qo)return t.UNSIGNED_SHORT;if(i===qp)return t.INT;if(i===$i)return t.UNSIGNED_INT;if(i===Ii)return t.FLOAT;if(i===Dn)return t.HALF_FLOAT;if(i===Cx)return t.ALPHA;if(i===Px)return t.RGB;if(i===Xi)return t.RGBA;if(i===Qr)return t.DEPTH_COMPONENT;if(i===Or)return t.DEPTH_STENCIL;if(i===Zp)return t.RED;if(i===Qp)return t.RED_INTEGER;if(i===bs)return t.RG;if(i===Jp)return t.RG_INTEGER;if(i===jp)return t.RGBA_INTEGER;if(i===Sc||i===wc||i===Ec||i===Tc)if(a===_t)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Sc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ec)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Tc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Sc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ec)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Tc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===id||i===rd||i===sd||i===ad)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===id)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===rd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===sd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ad)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===od||i===ld||i===cd||i===ud||i===hd||i===iu||i===fd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===od||i===ld)return a===_t?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===cd)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===ud)return s.COMPRESSED_R11_EAC;if(i===hd)return s.COMPRESSED_SIGNED_R11_EAC;if(i===iu)return s.COMPRESSED_RG11_EAC;if(i===fd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===dd||i===pd||i===md||i===gd||i===vd||i===_d||i===xd||i===Md||i===yd||i===Sd||i===wd||i===Ed||i===Td||i===Ad)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===dd)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===pd)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===md)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gd)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===vd)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===_d)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xd)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Md)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yd)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sd)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wd)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ed)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Td)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ad)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bd||i===Rd||i===Cd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===bd)return a===_t?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Rd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Cd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Pd||i===Ld||i===ru||i===Id)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Pd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ld)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ru)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Id)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ra?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const nb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ib=`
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

}`;class rb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new Yx(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new Gn({vertexShader:nb,fragmentShader:ib,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new dt(new Rs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class sb extends Ls{constructor(e,n){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,p=null,d=null,g=null;const x=typeof XRWebGLBinding<"u",v=new rb,f={},m=n.getContextAttributes();let y=null,S=null;const E=[],w=[],_=new Te;let M=null,R=null;const b=new ti;b.viewport=new Ot;const C=new ti;C.viewport=new Ot;const I=[b,C],H=new mw;let L=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ue=E[$];return ue===void 0&&(ue=new yh,E[$]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function($){let ue=E[$];return ue===void 0&&(ue=new yh,E[$]=ue),ue.getGripSpace()},this.getHand=function($){let ue=E[$];return ue===void 0&&(ue=new yh,E[$]=ue),ue.getHandSpace()};function Z($){const ue=w.indexOf($.inputSource);if(ue===-1)return;const ve=E[ue];ve!==void 0&&(ve.update($.inputSource,$.frame,c||a),ve.dispatchEvent({type:$.type,data:$.inputSource}))}function U(){r.removeEventListener("select",Z),r.removeEventListener("selectstart",Z),r.removeEventListener("selectend",Z),r.removeEventListener("squeeze",Z),r.removeEventListener("squeezestart",Z),r.removeEventListener("squeezeend",Z),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",z);for(let $=0;$<E.length;$++){const ue=w[$];ue!==null&&(w[$]=null,E[$].disconnect(ue))}L=null,V=null,v.reset();for(const $ in f)delete f[$];if(e.setRenderTarget(y),d=null,p=null,u=null,r=null,S=null,ge.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(_.width,_.height,!1),R!==null){const $=R.camera;$.fov=R.fov,$.zoom=R.zoom,$.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,i.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,n)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",Z),r.addEventListener("selectstart",Z),r.addEventListener("selectend",Z),r.addEventListener("squeeze",Z),r.addEventListener("squeezestart",Z),r.addEventListener("squeezeend",Z),r.addEventListener("end",U),r.addEventListener("inputsourceschange",z),m.xrCompatible!==!0&&await n.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,oe=null,fe=null;m.depth&&(fe=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ve=m.stencil?Or:Qr,oe=m.stencil?Ra:$i);const Le={colorFormat:n.RGBA8,depthFormat:fe,scaleFactor:s};u=this.getBinding(),p=u.createProjectionLayer(Le),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),S=new Un(p.textureWidth,p.textureHeight,{format:Xi,type:ni,depthTexture:new Pa(p.textureWidth,p.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{const ve={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,n,ve),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Un(d.framebufferWidth,d.framebufferHeight,{format:Xi,type:ni,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),ge.setContext(r),ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function z($){for(let ue=0;ue<$.removed.length;ue++){const ve=$.removed[ue],oe=w.indexOf(ve);oe>=0&&(w[oe]=null,E[oe].disconnect(ve))}for(let ue=0;ue<$.added.length;ue++){const ve=$.added[ue];let oe=w.indexOf(ve);if(oe===-1){for(let Le=0;Le<E.length;Le++)if(Le>=w.length){w.push(ve),oe=Le;break}else if(w[Le]===null){w[Le]=ve,oe=Le;break}if(oe===-1)break}const fe=E[oe];fe&&fe.connect(ve)}}function D($,ue){ue===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ue.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let ue=$.near,ve=$.far;v.texture!==null&&(v.depthNear>0&&(ue=v.depthNear),v.depthFar>0&&(ve=v.depthFar)),H.near=C.near=b.near=ue,H.far=C.far=b.far=ve,(L!==H.near||V!==H.far)&&(r.updateRenderState({depthNear:H.near,depthFar:H.far}),L=H.near,V=H.far),H.layers.mask=$.layers.mask|6,b.layers.mask=H.layers.mask&-5,C.layers.mask=H.layers.mask&-3;const oe=$.parent,fe=H.cameras;D(H,oe);for(let Le=0;Le<fe.length;Le++)D(fe[Le],oe);H.projectionMatrix.copy(b.projectionMatrix),H.projectionMatrixInverse.copy(b.projectionMatrixInverse),R===null&&$.isPerspectiveCamera&&(R={camera:$,fov:$.fov,zoom:$.zoom}),B($,H,oe)};function B($,ue,ve){ve===null?$.matrix.copy(ue.matrixWorld):($.matrix.copy(ve.matrixWorld),$.matrix.invert(),$.matrix.multiply(ue.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ue.projectionMatrix),$.projectionMatrixInverse.copy(ue.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Nd*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function($){l=$,p!==null&&(p.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(H)},this.getCameraTexture=function($){return f[$]};let k=null;function j($,ue){if(h=ue.getViewerPose(c||a),g=ue,h!==null){const ve=h.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let oe=!1;ve.length!==H.cameras.length&&(H.cameras.length=0,oe=!0);for(let Fe=0;Fe<ve.length;Fe++){const qe=ve[Fe];let Ke=null;if(d!==null)Ke=d.getViewport(qe);else{const yt=u.getViewSubImage(p,qe);Ke=yt.viewport,Fe===0&&(e.setRenderTargetTextures(S,yt.colorTexture,yt.depthStencilTexture),e.setRenderTarget(S))}let Qe=I[Fe];Qe===void 0&&(Qe=new ti,Qe.layers.enable(Fe),Qe.viewport=new Ot,I[Fe]=Qe),Qe.matrix.fromArray(qe.transform.matrix),Qe.matrix.decompose(Qe.position,Qe.quaternion,Qe.scale),Qe.projectionMatrix.fromArray(qe.projectionMatrix),Qe.projectionMatrixInverse.copy(Qe.projectionMatrix).invert(),Qe.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),Fe===0&&(H.matrix.copy(Qe.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),oe===!0&&H.cameras.push(Qe)}const fe=r.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=i.getBinding();const Fe=u.getDepthInformation(ve[0]);Fe&&Fe.isValid&&Fe.texture&&v.init(Fe,r.renderState)}if(fe&&fe.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let Fe=0;Fe<ve.length;Fe++){const qe=ve[Fe].camera;if(qe){let Ke=f[qe];Ke||(Ke=new Yx,f[qe]=Ke);const Qe=u.getCameraImage(qe);Ke.sourceTexture=Qe}}}}for(let ve=0;ve<E.length;ve++){const oe=w[ve],fe=E[ve];oe!==null&&fe!==void 0&&fe.update(oe,ue,c||a)}k&&k($,ue),ue.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ue}),g=null}const ge=new Jx;ge.setAnimationLoop(j),this.setAnimationLoop=function($){k=$},this.dispose=function(){}}}const ab=new ft,lM=new Je;lM.set(-1,0,0,0,1,0,0,0,1);function ob(t,e){function n(v,f){v.matrixAutoUpdate===!0&&v.updateMatrix(),f.value.copy(v.matrix)}function i(v,f){f.color.getRGB(v.fogColor.value,qx(t)),f.isFog?(v.fogNear.value=f.near,v.fogFar.value=f.far):f.isFogExp2&&(v.fogDensity.value=f.density)}function r(v,f,m,y,S){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(v,f):f.isMeshLambertMaterial?(s(v,f),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(v,f),u(v,f)):f.isMeshPhongMaterial?(s(v,f),h(v,f),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(v,f),p(v,f),f.isMeshPhysicalMaterial&&d(v,f,S)):f.isMeshMatcapMaterial?(s(v,f),g(v,f)):f.isMeshDepthMaterial?s(v,f):f.isMeshDistanceMaterial?(s(v,f),x(v,f)):f.isMeshNormalMaterial?s(v,f):f.isLineBasicMaterial?(a(v,f),f.isLineDashedMaterial&&o(v,f)):f.isPointsMaterial?l(v,f,m,y):f.isSpriteMaterial?c(v,f):f.isShadowMaterial?(v.color.value.copy(f.color),v.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(v,f){v.opacity.value=f.opacity,f.color&&v.diffuse.value.copy(f.color),f.emissive&&v.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(v.map.value=f.map,n(f.map,v.mapTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,n(f.alphaMap,v.alphaMapTransform)),f.bumpMap&&(v.bumpMap.value=f.bumpMap,n(f.bumpMap,v.bumpMapTransform),v.bumpScale.value=f.bumpScale,f.side===Nn&&(v.bumpScale.value*=-1)),f.normalMap&&(v.normalMap.value=f.normalMap,n(f.normalMap,v.normalMapTransform),v.normalScale.value.copy(f.normalScale),f.side===Nn&&v.normalScale.value.negate()),f.displacementMap&&(v.displacementMap.value=f.displacementMap,n(f.displacementMap,v.displacementMapTransform),v.displacementScale.value=f.displacementScale,v.displacementBias.value=f.displacementBias),f.emissiveMap&&(v.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,v.emissiveMapTransform)),f.specularMap&&(v.specularMap.value=f.specularMap,n(f.specularMap,v.specularMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest);const m=e.get(f),y=m.envMap,S=m.envMapRotation;y&&(v.envMap.value=y,v.envMapRotation.value.setFromMatrix4(ab.makeRotationFromEuler(S)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(lM),v.reflectivity.value=f.reflectivity,v.ior.value=f.ior,v.refractionRatio.value=f.refractionRatio),f.lightMap&&(v.lightMap.value=f.lightMap,v.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,v.lightMapTransform)),f.aoMap&&(v.aoMap.value=f.aoMap,v.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,v.aoMapTransform))}function a(v,f){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,f.map&&(v.map.value=f.map,n(f.map,v.mapTransform))}function o(v,f){v.dashSize.value=f.dashSize,v.totalSize.value=f.dashSize+f.gapSize,v.scale.value=f.scale}function l(v,f,m,y){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,v.size.value=f.size*m,v.scale.value=y*.5,f.map&&(v.map.value=f.map,n(f.map,v.uvTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,n(f.alphaMap,v.alphaMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest)}function c(v,f){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,v.rotation.value=f.rotation,f.map&&(v.map.value=f.map,n(f.map,v.mapTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,n(f.alphaMap,v.alphaMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest)}function h(v,f){v.specular.value.copy(f.specular),v.shininess.value=Math.max(f.shininess,1e-4)}function u(v,f){f.gradientMap&&(v.gradientMap.value=f.gradientMap)}function p(v,f){v.metalness.value=f.metalness,f.metalnessMap&&(v.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,v.metalnessMapTransform)),v.roughness.value=f.roughness,f.roughnessMap&&(v.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,v.roughnessMapTransform)),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)}function d(v,f,m){v.ior.value=f.ior,f.diffuseRoughness>0&&(v.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=f.diffuseRoughnessMap,n(f.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),f.sheen>0&&(v.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),v.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(v.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,v.sheenColorMapTransform)),f.sheenRoughnessMap&&(v.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,v.sheenRoughnessMapTransform))),f.clearcoat>0&&(v.clearcoat.value=f.clearcoat,v.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(v.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,v.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(v.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Nn&&v.clearcoatNormalScale.value.negate())),f.dispersion>0&&(v.dispersion.value=f.dispersion),f.retroreflectivity>0&&(v.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(v.iridescence.value=f.iridescence,v.iridescenceIOR.value=f.iridescenceIOR,v.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(v.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,v.iridescenceMapTransform)),f.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),f.transmission>0&&(v.transmission.value=f.transmission,v.transmissionSamplerMap.value=m.texture,v.transmissionSamplerSize.value.set(m.width,m.height),f.transmissionMap&&(v.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,v.transmissionMapTransform)),v.thickness.value=f.thickness,f.thicknessMap&&(v.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=f.attenuationDistance,v.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(v.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(v.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=f.specularIntensity,v.specularColor.value.copy(f.specularColor),f.specularColorMap&&(v.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,v.specularColorMapTransform)),f.specularIntensityMap&&(v.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,v.specularIntensityMapTransform))}function g(v,f){f.matcap&&(v.matcap.value=f.matcap)}function x(v,f){const m=e.get(f).light;v.referencePosition.value.setFromMatrixPosition(m.matrixWorld),v.nearDistance.value=m.shadow.camera.near,v.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function lb(t,e,n,i){let r={},s={};function a(m,y){const S=y.program;i.uniformBlockBinding(m,S,r[m.id])}function o(m,y){let S=r[m.id];S===void 0&&(g(m),S=l(m),r[m.id]=S,m.addEventListener("dispose",v));const E=y.program;i.updateUBOMapping(m,E);const w=e.render.frame;s[m.id]!==w&&(c(m),s[m.id]=w)}function l(m){const y=t.createBuffer(),S=m.__size,E=m.usage;return t.bindBuffer(t.UNIFORM_BUFFER,y),t.bufferData(t.UNIFORM_BUFFER,S,E),t.bindBuffer(t.UNIFORM_BUFFER,null),y}function c(m){const y=r[m.id],S=m.uniforms,E=m.__cache;t.bindBuffer(t.UNIFORM_BUFFER,y);for(let w=0,_=S.length;w<_;w++){const M=S[w];if(Array.isArray(M))for(let R=0,b=M.length;R<b;R++)h(M[R],w,R,E);else h(M,w,0,E)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(m,y,S,E){if(p(m,y,S,E)===!0){const w=m.__offset,_=m.value;if(Array.isArray(_)){let M=0;for(let R=0;R<_.length;R++){const b=_[R],C=x(b,!0);u(b,m.__data,M),M+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,m.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,w,m.__data)}}function u(m,y,S){typeof m=="number"||typeof m=="boolean"?y[S]=m:m.isMatrix3?(y[S]=m.elements[0],y[S+1]=m.elements[1],y[S+2]=m.elements[2],y[S+3]=0,y[S+4]=m.elements[3],y[S+5]=m.elements[4],y[S+6]=m.elements[5],y[S+7]=0,y[S+8]=m.elements[6],y[S+9]=m.elements[7],y[S+10]=m.elements[8],y[S+11]=0):ArrayBuffer.isView(m)?y.set(m.subarray(0,y.length-S),S):m.toArray(y,S)}function p(m,y,S,E){const w=m.value,_=y+"_"+S;if(Array.isArray(w)){E[_]===void 0&&(E[_]=[]);const M=E[_];let R=!1;for(let b=0;b<w.length;b++)d(w[b],M,b)===!0&&(R=!0);return R}return d(w,E,_)}function d(m,y,S){if(y[S]===void 0)return typeof m=="number"||typeof m=="boolean"?y[S]=m:ArrayBuffer.isView(m)?y[S]=m.slice():y[S]=m.clone(),!0;{const E=y[S];if(typeof m=="number"||typeof m=="boolean"){if(E!==m)return y[S]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(E.equals(m)===!1)return E.copy(m),!0}}return!1}function g(m){const y=m.uniforms;let S=0;const E=16;for(let _=0,M=y.length;_<M;_++){const R=Array.isArray(y[_])?y[_]:[y[_]];for(let b=0,C=R.length;b<C;b++){const I=R[b],H=Array.isArray(I.value)?I.value:[I.value],L=Array.isArray(y[_])||Array.isArray(I.value);let V=S;for(let U=0,z=H.length;U<z;U++){const D=H[U],B=x(D,L),k=S%E,j=k%B.boundary,ge=k+j;S+=j,ge!==0&&E-ge<B.storage&&(S+=E-ge),U===0&&(V=S),S+=B.storage}const Z=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new Z((S-V)/Float32Array.BYTES_PER_ELEMENT),I.__offset=V}}const w=S%E;return w>0&&(S+=E-w),m.__size=S,m.__cache={},this}function x(m,y){const S={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(S.boundary=4,S.storage=4):m.isVector2?(S.boundary=8,S.storage=8):m.isVector3||m.isColor?(S.boundary=16,S.storage=12):m.isVector4?(S.boundary=16,S.storage=16):m.isMatrix3?(S.boundary=16,S.storage=48):m.isMatrix4?(S.boundary=16,S.storage=64):m.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(S.boundary=16,S.storage=m.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",m),y===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function v(m){const y=m.target;y.removeEventListener("dispose",v),t.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function f(){for(const m in r)t.deleteBuffer(r[m]);r={},s={}}return{bind:a,update:o,dispose:f}}const cb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Bi=null;function ub(){return Bi===null&&(Bi=new Hx(cb,16,16,bs,Dn),Bi.name="DFG_LUT",Bi.minFilter=Hn,Bi.magFilter=Hn,Bi.wrapS=cr,Bi.wrapT=cr,Bi.generateMipmaps=!1,Bi.needsUpdate=!0),Bi}class hb{constructor(e={}){const{canvas:n=RS(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:d=ni}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const x=d,v=new Set([jp,Jp,Qp]),f=new Set([ni,$i,qo,Ra,$p,Kp]),m=new Uint32Array(4),y=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let E=null,w=null;const _=[],M=[];let R=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let C=!1,I=null,H=null,L=null,V=null;this._outputColorSpace=ei;let Z=0,U=0,z=null,D=-1,B=null;const k=new Ot,j=new Ot;let ge=null;const $=new De(0);let ue=0,ve=n.width,oe=n.height,fe=1,Le=null,Ye=null;const Fe=new Ot(0,0,ve,oe),qe=new Ot(0,0,ve,oe);let Ke=!1;const Qe=new Ko,yt=new rm;let St=!1,et=!1;const st=new ft,Vt=new W,se=new Ot,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ze=!1;function X(){return z===null?fe:1}let N=i;function We(A,G){return n.getContext(A,G)}let Ne,$e,pe,tt,he,ke,P,T,q,le,ae,Se,we,ne,re,xe,F,ie,te,Ee,ye,O,J;try{const A={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Bp}`),n.addEventListener("webglcontextlost",me,!1),n.addEventListener("webglcontextrestored",Oe,!1),n.addEventListener("webglcontextcreationerror",Me,!1),N===null){const G="webgl2";if(N=We(G,A),N===null)throw We(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ce()}catch(A){throw n.removeEventListener("webglcontextlost",me,!1),n.removeEventListener("webglcontextrestored",Oe,!1),n.removeEventListener("webglcontextcreationerror",Me,!1),vt("WebGLRenderer: "+A.message),A}function ce(){Ne=new p2(N),Ne.init(),ye=new tb(N,Ne),$e=new i2(N,Ne,e,ye),pe=new jA(N,Ne),$e.reversedDepthBuffer&&p&&pe.buffers.depth.setReversed(!0),H=N.createFramebuffer(),L=N.createFramebuffer(),V=N.createFramebuffer(),tt=new v2(N),he=new kA,ke=new eb(N,Ne,pe,he,$e,ye,tt),P=new d2(b),T=new xw(N),O=new t2(N,T),q=new m2(N,T,tt,O),le=new x2(N,q,T,O,tt),ie=new _2(N,$e,ke),re=new r2(he),ae=new zA(b,P,Ne,$e,O,re),Se=new ob(b,he),we=new HA,ne=new qA(Ne),F=new e2(b,P,pe,le,g,l),xe=new JA(b,le,$e),J=new lb(N,tt,$e,pe),te=new n2(N,Ne,tt),Ee=new g2(N,Ne,tt),tt.programs=ae.programs,b.capabilities=$e,b.extensions=Ne,b.properties=he,b.renderLists=we,b.shadowMap=xe,b.state=pe,b.info=tt}x!==ni&&(R=new y2(x,n.width,n.height,o,r,s));const Y=new sb(b,N);this.xr=Y,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const A=Ne.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Ne.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(A){A!==void 0&&(fe=A,this.setSize(ve,oe,!1))},this.getSize=function(A){return A.set(ve,oe)},this.setSize=function(A,G,ee=!0){if(Y.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=A,oe=G,n.width=Math.floor(A*fe),n.height=Math.floor(G*fe),ee===!0&&(n.style.width=A+"px",n.style.height=G+"px"),R!==null&&R.setSize(n.width,n.height),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(ve*fe,oe*fe).floor()},this.setDrawingBufferSize=function(A,G,ee){ve=A,oe=G,fe=ee,n.width=Math.floor(A*ee),n.height=Math.floor(G*ee),this.setViewport(0,0,A,G)},this.setEffects=function(A){if(x===ni){vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let G=0;G<A.length;G++)if(A[G].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(k)},this.getViewport=function(A){return A.copy(Fe)},this.setViewport=function(A,G,ee,K){A.isVector4?Fe.set(A.x,A.y,A.z,A.w):Fe.set(A,G,ee,K),pe.viewport(k.copy(Fe).multiplyScalar(X()).round())},this.getScissor=function(A){return A.copy(qe)},this.setScissor=function(A,G,ee,K){A.isVector4?qe.set(A.x,A.y,A.z,A.w):qe.set(A,G,ee,K),pe.scissor(j.copy(qe).multiplyScalar(X()).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(A){pe.setScissorTest(Ke=A)},this.setOpaqueSort=function(A){Le=A},this.setTransparentSort=function(A){Ye=A},this.getClearColor=function(A){return A.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(A=!0,G=!0,ee=!0){let K=0;if(A){let Q=!1;if(z!==null){const be=z.texture.format;Q=v.has(be)}if(Q){const be=z.texture.type,Be=f.has(be),Ae=F.getClearColor(),Ie=F.getClearAlpha(),Ve=Ae.r,je=Ae.g,lt=Ae.b;Be?(m[0]=Ve,m[1]=je,m[2]=lt,m[3]=Ie,N.clearBufferuiv(N.COLOR,0,m)):(y[0]=Ve,y[1]=je,y[2]=lt,y[3]=Ie,N.clearBufferiv(N.COLOR,0,y))}else K|=N.COLOR_BUFFER_BIT}G&&(K|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(K|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&N.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),I=A},this.dispose=function(){n.removeEventListener("webglcontextlost",me,!1),n.removeEventListener("webglcontextrestored",Oe,!1),n.removeEventListener("webglcontextcreationerror",Me,!1),F.dispose(),we.dispose(),ne.dispose(),ke.dispose(),he.dispose(),P.dispose(),le.dispose(),q.dispose(),O.dispose(),J.dispose(),ae.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Ki),Y.removeEventListener("sessionend",Oi),Xt.stop()};function me(A){A.preventDefault(),H0("WebGLRenderer: Context Lost."),C=!0}function Oe(){H0("WebGLRenderer: Context Restored."),C=!1;const A=tt.autoReset,G=xe.enabled,ee=xe.autoUpdate,K=xe.needsUpdate,Q=xe.type;ce(),tt.autoReset=A,xe.enabled=G,xe.autoUpdate=ee,xe.needsUpdate=K,xe.type=Q}function Me(A){vt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function it(A){const G=A.target;G.removeEventListener("dispose",it),Et(G)}function Et(A){It(A),he.remove(A)}function It(A){const G=he.get(A).programs;G!==void 0&&(G.forEach(function(ee){ae.releaseProgram(ee)}),A.isShaderMaterial&&ae.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,ee,K,Q,be){G===null&&(G=Re);const Be=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Ae=vM(A,G,ee,K,Q);pe.setMaterial(K,Be);let Ie=ee.index,Ve=1;if(K.wireframe===!0){if(Ie=q.getWireframeAttribute(ee),Ie===void 0)return;Ve=2}const je=ee.drawRange,lt=ee.attributes.position;let He=je.start*Ve,ct=(je.start+je.count)*Ve;be!==null&&(He=Math.max(He,be.start*Ve),ct=Math.min(ct,(be.start+be.count)*Ve)),Ie!==null?(He=Math.max(He,0),ct=Math.min(ct,Ie.count)):lt!=null&&(He=Math.max(He,0),ct=Math.min(ct,lt.count));const Yt=ct-He;if(Yt<0||Yt===1/0)return;O.setup(Q,K,Ae,ee,Ie);let Tt,wt=te;if(Ie!==null&&(Tt=T.get(Ie),wt=Ee,wt.setIndex(Tt)),Q.isMesh)K.wireframe===!0?(pe.setLineWidth(K.wireframeLinewidth*X()),wt.setMode(N.LINES)):wt.setMode(N.TRIANGLES);else if(Q.isLine){let vn=K.linewidth;vn===void 0&&(vn=1),pe.setLineWidth(vn*X()),Q.isLineSegments?wt.setMode(N.LINES):Q.isLineLoop?wt.setMode(N.LINE_LOOP):wt.setMode(N.LINE_STRIP)}else Q.isPoints?wt.setMode(N.POINTS):Q.isSprite&&wt.setMode(N.TRIANGLES);if(Q.isBatchedMesh)if(Ne.get("WEBGL_multi_draw"))wt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const vn=Q._multiDrawStarts,Ge=Q._multiDrawCounts,Rn=Q._multiDrawCount,gt=Ie?T.get(Ie).bytesPerElement:1,ns=he.get(K).currentProgram.getUniforms();for(let _n=0;_n<Rn;_n++)ns.setValue(N,"_gl_DrawID",_n),wt.render(vn[_n]/gt,Ge[_n])}else if(Q.isInstancedMesh)wt.renderInstances(He,Yt,Q.count);else if(ee.isInstancedBufferGeometry){const vn=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Ge=Math.min(ee.instanceCount,vn);wt.renderInstances(He,Yt,Ge)}else wt.render(He,Yt)};function Wt(A,G,ee,K){I!==null&&A.isNodeMaterial&&I.setObject(K,A),St===!0&&re.setState(A,ee,!1),A.transparent===!0&&A.side===Kt&&A.forceSinglePass===!1?(A.side=Nn,A.needsUpdate=!0,Ha(A,G,K),A.side=As,A.needsUpdate=!0,Ha(A,G,K),A.side=Kt):Ha(A,G,K)}this.compile=function(A,G,ee=null){ee===null&&(ee=A),I!==null&&I.renderStart(A,G,ee),w=ne.get(ee),w.init(G),M.push(w),ee.traverseVisible(function(Q){Q.isLight&&Q.layers.test(G.layers)&&(w.pushLight(Q),Q.castShadow&&w.pushShadow(Q))}),A!==ee&&A.traverseVisible(function(Q){Q.isLight&&Q.layers.test(G.layers)&&(w.pushLight(Q),Q.castShadow&&w.pushShadow(Q))}),w.setupLights(),I!==null&&I.updateLights(w.state.lightsArray),et=this.localClippingEnabled,St=re.init(this.clippingPlanes,et),St===!0&&re.setGlobalState(this.clippingPlanes,G),I!==null&&xe.render(w.state.shadowsArray,ee,G);const K=new Set;return A.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const be=Q.material;if(be)if(Array.isArray(be))for(let Be=0;Be<be.length;Be++){const Ae=be[Be];Wt(Ae,ee,G,Q),K.add(Ae)}else Wt(be,ee,G,Q),K.add(be)}),w=M.pop(),I!==null&&I.renderEnd(),K},this.compileAsync=function(A,G,ee=null){const K=this.compile(A,G,ee);return new Promise(Q=>{function be(){if(K.forEach(function(Be){const Ie=he.get(Be).currentProgram;(Ie===void 0||Ie.isReady())&&K.delete(Be)}),K.size===0){Q(A);return}setTimeout(be,10)}Ne.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let bn=null;function Kn(A){bn&&bn(A)}function Ki(){Xt.stop()}function Oi(){Xt.start()}const Xt=new Jx;Xt.setAnimationLoop(Kn),typeof self<"u"&&Xt.setContext(self),this.setAnimationLoop=function(A){bn=A,Y.setAnimationLoop(A),A===null?Xt.stop():Xt.start()},Y.addEventListener("sessionstart",Ki),Y.addEventListener("sessionend",Oi),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;I!==null&&I.renderStart(A,G);const ee=Y.enabled===!0&&Y.isPresenting===!0,K=R!==null&&(z===null||ee)&&R.begin(b,z);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(G),G=Y.getCamera()),A.isScene===!0&&A.onBeforeRender(b,A,G,z),w=ne.get(A,M.length),w.init(G),w.state.textureUnits=ke.getTextureUnits(),M.push(w),st.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?yt.setFromArrayCamera(G):Qe.setFromProjectionMatrix(st,Ni,G.reversedDepth),et=this.localClippingEnabled,St=re.init(this.clippingPlanes,et),E=we.get(A,_.length),E.init(),_.push(E),this.info.render.frame++,Y.enabled===!0&&Y.isPresenting===!0){const Be=b.xr.getDepthSensingMesh();Be!==null&&Zn(Be,G,-1/0,b.sortObjects)}Zn(A,G,0,b.sortObjects),E.finish(),I!==null&&I.updateLights(w.state.lightsArray),b.sortObjects===!0&&E.sort(Le,Ye),ze=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,ze&&F.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),St===!0&&re.beginShadows();const Q=w.state.shadowsArray;if(xe.render(Q,A,G),St===!0&&re.endShadows(),(K&&R.hasRenderPass())===!1){const Be=E.opaque,Ae=E.transmissive;if(w.setupLights(),G.isArrayCamera){const Ie=G.cameras;if(Ae.length>0)for(let Ve=0,je=Ie.length;Ve<je;Ve++){const lt=Ie[Ve];ci(Be,Ae,A,lt)}ze&&F.render(A);for(let Ve=0,je=Ie.length;Ve<je;Ve++){const lt=Ie[Ve];xi(E,A,lt,lt.viewport)}}else Ae.length>0&&ci(Be,Ae,A,G),ze&&F.render(A),xi(E,A,G)}z!==null&&U===0&&(ke.updateMultisampleRenderTarget(z),ke.updateRenderTargetMipmap(z)),K&&R.end(b),A.isScene===!0&&A.onAfterRender(b,A,G),O.resetDefaultState(),D=-1,B=null,M.pop(),M.length>0?(w=M[M.length-1],ke.setTextureUnits(w.state.textureUnits),St===!0&&re.setGlobalState(b.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,I!==null&&I.renderEnd()};function Zn(A,G,ee,K){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)ee=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){const Be=G.isArrayCamera?yt:Qe;if(!A.frustumCulled||A.intersectsFrustum(Be)){K&&se.setFromMatrixPosition(A.matrixWorld).applyMatrix4(st);const Ae=le.update(A),Ie=A.material;Ie.visible&&E.push(A,Ae,Ie,ee,se.z,null,G)}}else if(A.isMesh||A.isLine||A.isPoints){const Be=G.isArrayCamera?yt:Qe;if(!A.frustumCulled||A.intersectsFrustum(Be)){const Ae=le.update(A),Ie=A.material;if(K&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),se.copy(A.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),se.copy(Ae.boundingSphere.center)),se.applyMatrix4(A.matrixWorld).applyMatrix4(st)),Array.isArray(Ie)){const Ve=Ae.groups;for(let je=0,lt=Ve.length;je<lt;je++){const He=Ve[je],ct=Ie[He.materialIndex];ct&&ct.visible&&E.push(A,Ae,ct,ee,se.z,He,G)}}else Ie.visible&&E.push(A,Ae,Ie,ee,se.z,null,G)}}}const be=A.children;for(let Be=0,Ae=be.length;Be<Ae;Be++)Zn(be[Be],G,ee,K)}function xi(A,G,ee,K){const{opaque:Q,transmissive:be,transparent:Be}=A;w.setupLightsView(ee),St===!0&&re.setGlobalState(b.clippingPlanes,ee),K&&pe.viewport(k.copy(K)),Q.length>0&&Mi(Q,G,ee),be.length>0&&Mi(be,G,ee),Be.length>0&&Mi(Be,G,ee),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function ci(A,G,ee,K){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[K.id]===void 0){const He=Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[K.id]=new Un(1,1,{generateMipmaps:!0,type:He?Dn:ni,minFilter:Fr,samples:Math.max(4,$e.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}const be=w.state.transmissionRenderTarget[K.id],Be=K.viewport||k;be.setSize(Be.z*b.transmissionResolutionScale,Be.w*b.transmissionResolutionScale);const Ae=b.getRenderTarget(),Ie=b.getActiveCubeFace(),Ve=b.getActiveMipmapLevel();b.setRenderTarget(be),b.getClearColor($),ue=b.getClearAlpha(),ue<1&&b.setClearColor(16777215,.5),b.clear(),ze&&F.render(ee);const je=b.toneMapping;b.toneMapping=hr;const lt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),w.setupLightsView(K),St===!0&&re.setGlobalState(b.clippingPlanes,K),Mi(A,ee,K),ke.updateMultisampleRenderTarget(be),ke.updateRenderTargetMipmap(be),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let ct=0,Yt=G.length;ct<Yt;ct++){const Tt=G[ct],{object:wt,geometry:vn,material:Ge,group:Rn}=Tt;if(Ge.side===Kt&&wt.layers.test(K.layers)){const gt=Ge.side;Ge.side=Nn,Ge.needsUpdate=!0,Mm(wt,ee,K,vn,Ge,Rn),Ge.side=gt,Ge.needsUpdate=!0,He=!0}}He===!0&&(ke.updateMultisampleRenderTarget(be),ke.updateRenderTargetMipmap(be))}b.setRenderTarget(Ae,Ie,Ve),b.setClearColor($,ue),lt!==void 0&&(K.viewport=lt),b.toneMapping=je}function Mi(A,G,ee){const K=G.isScene===!0?G.overrideMaterial:null;for(let Q=0,be=A.length;Q<be;Q++){const Be=A[Q],{object:Ae,geometry:Ie,group:Ve}=Be;let je=Be.material;je.allowOverride===!0&&K!==null&&(je=K),Ae.layers.test(ee.layers)&&Mm(Ae,G,ee,Ie,je,Ve)}}function Mm(A,G,ee,K,Q,be){I!==null&&Q.isNodeMaterial&&I.setObject(A,Q),A.onBeforeRender(b,G,ee,K,Q,be),A.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Q.onBeforeRender(b,G,ee,K,A,be),Q.transparent===!0&&Q.side===Kt&&Q.forceSinglePass===!1?(Q.side=Nn,Q.needsUpdate=!0,b.renderBufferDirect(ee,G,K,Q,A,be),Q.side=As,Q.needsUpdate=!0,b.renderBufferDirect(ee,G,K,Q,A,be),Q.side=Kt):b.renderBufferDirect(ee,G,K,Q,A,be),A.onAfterRender(b,G,ee,K,Q,be)}function ym(A){let G=0;for(const ee of A)ee.texture!==null&&G++;return G}function Ha(A,G,ee){G.isScene!==!0&&(G=Re);const K=he.get(A),Q=w.state.lights,be=w.state.shadowsArray,Be=Q.state.version,Ae=ae.getParameters(A,Q.state,be,G,ee,w.state.lightProbeGridArray),Ie=ae.getProgramCacheKey(Ae);let Ve=K.programs;K.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?G.environment:null,K.fog=G.fog;const je=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;K.envMap=P.get(A.envMap||K.environment,je),K.envMapRotation=K.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,Ve===void 0&&(A.addEventListener("dispose",it),Ve=new Map,K.programs=Ve,K.programVariants=new Map);let lt=Ve.get(Ie);if(lt!==void 0){if(K.currentProgram===lt&&K.lightsStateVersion===Be)return wm(A,Ae),lt}else Ae.uniforms=ae.getUniforms(A),I!==null&&A.isNodeMaterial&&I.build(A,ee,Ae),A.onBeforeCompile(Ae,b),lt=ae.acquireProgram(Ae,Ie),Ve.set(Ie,lt),K.uniforms=Ae.uniforms;const He=K.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(He.clippingPlanes=re.uniform),wm(A,Ae),K.needsLights=xM(A),K.lightsStateVersion=Be,K.needsLights&&(He.ambientLightColor.value=Q.state.ambient,He.lightProbe.value=Q.state.probe,He.sunLights.value=Q.state.sun,He.sunLightShadows.value=Q.state.sunShadow,He.directionalLights.value=Q.state.directional,He.directionalLightShadows.value=Q.state.directionalShadow,He.spotLights.value=Q.state.spot,He.spotLightShadows.value=Q.state.spotShadow,He.rectAreaLights.value=Q.state.rectArea,He.ltc_1.value=Q.state.rectAreaLTC1,He.ltc_2.value=Q.state.rectAreaLTC2,He.pointLights.value=Q.state.point,He.pointLightShadows.value=Q.state.pointShadow,He.hemisphereLights.value=Q.state.hemi,He.sunShadowMatrix.value=Q.state.sunShadowMatrix,He.sunShadowCascade.value=Q.state.sunShadowCascade,He.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,He.spotLightMatrix.value=Q.state.spotLightMatrix,He.spotLightMap.value=Q.state.spotLightMap,He.pointShadowMatrix.value=Q.state.pointShadowMatrix),K.numLightProbeGrids=ym(w.state.lightProbeGridArray),K.currentProgram=lt,K.uniformsList=null,lt}function gM(A,G,ee,K,Q){const be=he.get(A),Be=be.currentProgram.id+","+K+","+Q;let Ae=be.programVariants.get(Be);return Ae===void 0?(Ae=Ha(A,G,ee),be.programVariants.set(Be,Ae)):(be.currentProgram=Ae,be.uniformsList=null,be.outputColorSpace=K,be.toneMapping=Q),Ae}function Sm(A){if(A.uniformsList===null){const G=A.currentProgram.getUniforms();A.uniformsList=Rc.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function wm(A,G){const ee=he.get(A);ee.outputColorSpace=G.outputColorSpace,ee.batching=G.batching,ee.batchingColor=G.batchingColor,ee.instancing=G.instancing,ee.instancingColor=G.instancingColor,ee.instancingMorph=G.instancingMorph,ee.skinning=G.skinning,ee.morphTargets=G.morphTargets,ee.morphNormals=G.morphNormals,ee.morphColors=G.morphColors,ee.morphTargetsCount=G.morphTargetsCount,ee.numClippingPlanes=G.numClippingPlanes,ee.numIntersection=G.numClipIntersection,ee.vertexAlphas=G.vertexAlphas,ee.vertexTangents=G.vertexTangents,ee.toneMapping=G.toneMapping}function vM(A,G,ee,K,Q){G.isScene!==!0&&(G=Re),ke.resetTextureUnits();const be=G.fog,Be=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?G.environment:null,Ae=z===null?b.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:ut.workingColorSpace,Ie=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Ve=P.get(K.envMap||Be,Ie),je=K.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,lt=!!ee.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),He=!!ee.morphAttributes.position,ct=!!ee.morphAttributes.normal,Yt=!!ee.morphAttributes.color;let Tt=hr;K.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Tt=b.toneMapping);const wt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,vn=wt!==void 0?wt.length:0,Ge=he.get(K),Rn=w.state.lights;if(St===!0&&(et===!0||A!==B)){const Dt=A===B&&K.id===D;re.setState(K,A,Dt)}let gt=!1,ns=!1;K.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==Rn.state.version||Q.isBatchedMesh&&Ge.batching===!1||!Q.isBatchedMesh&&Ge.batching===!0||Q.isBatchedMesh&&Ge.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Ge.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Ge.instancing===!1||!Q.isInstancedMesh&&Ge.instancing===!0||Q.isSkinnedMesh&&Ge.skinning===!1||!Q.isSkinnedMesh&&Ge.skinning===!0||Q.isInstancedMesh&&Ge.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Ge.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Ge.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Ge.instancingMorph===!1&&Q.morphTexture!==null||Ge.envMap!==Ve||K.fog===!0&&Ge.fog!==be||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==re.numPlanes||Ge.numIntersection!==re.numIntersection)||Ge.vertexAlphas!==je||Ge.vertexTangents!==lt||Ge.morphTargets!==He||Ge.morphNormals!==ct||Ge.morphColors!==Yt||Ge.morphTargetsCount!==vn||Ge.numLightProbeGrids!==ym(w.state.lightProbeGridArray)?gt=!0:(Ge.outputColorSpace!==Ae||Ge.toneMapping!==Tt)&&(ns=!0):(gt=!0,Ge.__version=K.version);let _n=Ge.currentProgram;(gt===!0||ns===!0)&&(_n=ns===!0?gM(K,G,Q,Ae,Tt):Ha(K,G,Q),I&&K.isNodeMaterial&&I.onUpdateProgram(K,_n,Ge));let ul=!1,xr=!1,is=!1;const pt=_n.getUniforms(),hn=Ge.uniforms;if(pe.useProgram(_n.program)&&(ul=!0,xr=!0,is=!0),K.id!==D&&(D=K.id,xr=!0),ul||B!==A){pe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),pt.setValue(N,"projectionMatrix",A.projectionMatrix),pt.setValue(N,"viewMatrix",A.matrixWorldInverse);const sn=pt.map.cameraPosition;sn!==void 0&&sn.setValue(N,Vt.setFromMatrixPosition(A.matrixWorld)),$e.logarithmicDepthBuffer&&pt.setValue(N,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&pt.setValue(N,"isOrthographic",A.isOrthographicCamera===!0),B!==A&&(B=A,xr=!0,is=!0)}if(Ge.needsLights&&(Rn.state.sunShadowMap.length>0&&pt.setValue(N,"sunShadowMap",Rn.state.sunShadowMap,ke),Rn.state.directionalShadowMap.length>0&&pt.setValue(N,"directionalShadowMap",Rn.state.directionalShadowMap,ke),Rn.state.spotShadowMap.length>0&&pt.setValue(N,"spotShadowMap",Rn.state.spotShadowMap,ke),Rn.state.pointShadowMap.length>0&&pt.setValue(N,"pointShadowMap",Rn.state.pointShadowMap,ke)),Q.isSkinnedMesh){pt.setOptional(N,Q,"bindMatrix"),pt.setOptional(N,Q,"bindMatrixInverse");const Dt=Q.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),pt.setValue(N,"boneTexture",Dt.boneTexture,ke))}Q.isBatchedMesh&&(pt.setOptional(N,Q,"batchingTexture"),pt.setValue(N,"batchingTexture",Q._matricesTexture,ke),pt.setOptional(N,Q,"batchingIdTexture"),pt.setValue(N,"batchingIdTexture",Q._indirectTexture,ke),pt.setOptional(N,Q,"batchingColorTexture"),Q._colorsTexture!==null&&pt.setValue(N,"batchingColorTexture",Q._colorsTexture,ke));const yi=ee.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&ie.update(Q,ee,_n),(xr||Ge.receiveShadow!==Q.receiveShadow)&&(Ge.receiveShadow=Q.receiveShadow,pt.setValue(N,"receiveShadow",Q.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&G.environment!==null&&(hn.envMapIntensity.value=G.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=ub()),xr){if(pt.setValue(N,"toneMappingExposure",b.toneMappingExposure),Ge.needsLights&&_M(hn,is),be&&K.fog===!0&&Se.refreshFogUniforms(hn,be),Se.refreshMaterialUniforms(hn,K,fe,oe,w.state.transmissionRenderTarget[A.id]),Ge.needsLights&&Ge.numLightProbeGrids>0){const Dt=S;let sn=0;for(const Zi of w.state.lightProbeGridArray)Zi.texture!==null&&(Dt.textures[sn]=Zi.texture,Dt.min[sn]=Zi.boundingBox.min,Dt.max[sn]=Zi.boundingBox.max,Dt.resolution[sn]=Zi.resolution,sn++);for(const Zi in Dt)Dt[Zi].length=sn;hn.probesSH.value=Dt.textures,hn.probesMin.value=Dt.min,hn.probesMax.value=Dt.max,hn.probesResolution.value=Dt.resolution}Rc.upload(N,Sm(Ge),hn,ke)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Rc.upload(N,Sm(Ge),hn,ke),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&pt.setValue(N,"center",Q.center),pt.setValue(N,"modelViewMatrix",Q.modelViewMatrix),pt.setValue(N,"normalMatrix",Q.normalMatrix),pt.setValue(N,"modelMatrix",Q.matrixWorld),K.uniformsGroups!==void 0){const Dt=K.uniformsGroups;for(let sn=0,Zi=Dt.length;sn<Zi;sn++){const Tm=Dt[sn];J.update(Tm,_n),J.bind(Tm,_n)}}return _n}function _M(A,G){A.ambientLightColor.needsUpdate=G,A.lightProbe.needsUpdate=G,A.sunLights.needsUpdate=G,A.sunLightShadows.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function xM(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(A,G,ee){const K=he.get(A);K.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),he.get(A.texture).__webglTexture=G,he.get(A.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:ee,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,G){const ee=he.get(A);ee.__webglFramebuffer=G,ee.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,ee=0){z=A,Z=G,U=ee;let K=null,Q=!1,be=!1;if(A){const Ae=he.get(A);if(Ae.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(N.FRAMEBUFFER,Ae.__webglFramebuffer),k.copy(A.viewport),j.copy(A.scissor),ge=A.scissorTest,pe.viewport(k),pe.scissor(j),pe.setScissorTest(ge),D=-1;return}else if(Ae.__webglFramebuffer===void 0)ke.setupRenderTarget(A);else if(Ae.__hasExternalTextures)ke.rebindTextures(A,he.get(A.texture).__webglTexture,he.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const je=A.depthTexture;if(Ae.__boundDepthTexture!==je){if(je!==null&&he.has(je)&&(A.width!==je.image.width||A.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(A)}}const Ie=A.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(be=!0);const Ve=he.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ve[G])?K=Ve[G][ee]:K=Ve[G],Q=!0):A.samples>0&&ke.useMultisampledRTT(A)===!1?K=he.get(A).__webglMultisampledFramebuffer:Array.isArray(Ve)?K=Ve[ee]:K=Ve,k.copy(A.viewport),j.copy(A.scissor),ge=A.scissorTest}else k.copy(Fe).multiplyScalar(fe).floor(),j.copy(qe).multiplyScalar(fe).floor(),ge=Ke;if(ee!==0&&(K=H),pe.bindFramebuffer(N.FRAMEBUFFER,K)&&pe.drawBuffers(A,K),pe.viewport(k),pe.scissor(j),pe.setScissorTest(ge),Q){const Ae=he.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ae.__webglTexture,ee)}else if(be){const Ae=G;for(let Ie=0;Ie<A.textures.length;Ie++){const Ve=he.get(A.textures[Ie]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Ie,Ve.__webglTexture,ee,Ae)}}else if(A!==null&&ee!==0){const Ae=he.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ae.__webglTexture,ee)}D=-1};function Em(A){const G=he.get(A);return(G.__readFormat!==A.format||G.__readType!==A.type)&&(G.__readFormat=A.format,G.__readType=A.type,G.__formatReadable=$e.textureFormatReadable(A.format),G.__typeReadable=$e.textureTypeReadable(A.type)),G}this.readRenderTargetPixels=function(A,G,ee,K,Q,be,Be,Ae=0){if(!(A&&A.isWebGLRenderTarget)){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=he.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Be!==void 0&&(Ie=Ie[Be],Array.isArray(Ie)&&(Ie=Ie[0])),Ie){pe.bindFramebuffer(N.FRAMEBUFFER,Ie);try{const Ve=A.textures[Ae],je=Ve.format,lt=Ve.type;A.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ae);const He=Em(Ve);if(He.__formatReadable===!1){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(He.__typeReadable===!1){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-K&&ee>=0&&ee<=A.height-Q&&N.readPixels(G,ee,K,Q,ye.convert(je),ye.convert(lt),be)}finally{const Ve=z!==null?he.get(z).__webglFramebuffer:null;pe.bindFramebuffer(N.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(A,G,ee,K,Q,be,Be,Ae=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=he.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Be!==void 0&&(Ie=Ie[Be],Array.isArray(Ie)&&(Ie=Ie[0])),Ie)if(G>=0&&G<=A.width-K&&ee>=0&&ee<=A.height-Q){pe.bindFramebuffer(N.FRAMEBUFFER,Ie);const Ve=A.textures[Ae],je=Ve.format,lt=Ve.type;A.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ae);const He=Em(Ve);if(He.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(He.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ct=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ct),N.bufferData(N.PIXEL_PACK_BUFFER,be.byteLength,N.STREAM_READ),N.readPixels(G,ee,K,Q,ye.convert(je),ye.convert(lt),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);const Yt=z!==null?he.get(z).__webglFramebuffer:null;pe.bindFramebuffer(N.FRAMEBUFFER,Yt);const Tt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await CS(N,Tt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ct),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,be),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(ct),N.deleteSync(Tt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,G=null,ee=0){const K=Math.pow(2,-ee),Q=Math.floor(A.image.width*K),be=Math.floor(A.image.height*K),Be=G!==null?G.x:0,Ae=G!==null?G.y:0;ke.setTexture2D(A,0),N.copyTexSubImage2D(N.TEXTURE_2D,ee,0,0,Be,Ae,Q,be),pe.unbindTexture()},this.copyTextureToTexture=function(A,G,ee=null,K=null,Q=0,be=0){let Be,Ae,Ie,Ve,je,lt,He,ct,Yt;const Tt=A.isCompressedTexture?A.mipmaps[be]:A.image;if(ee!==null)Be=ee.max.x-ee.min.x,Ae=ee.max.y-ee.min.y,Ie=ee.isBox3?ee.max.z-ee.min.z:1,Ve=ee.min.x,je=ee.min.y,lt=ee.isBox3?ee.min.z:0;else{const pt=Math.pow(2,-Q);Be=Math.floor(Tt.width*pt),Ae=Math.floor(Tt.height*pt),A.isDataArrayTexture?Ie=Tt.depth:A.isData3DTexture?Ie=Math.floor(Tt.depth*pt):Ie=1,Ve=0,je=0,lt=0}K!==null?(He=K.x,ct=K.y,Yt=K.z):(He=0,ct=0,Yt=0);const wt=ye.convert(G.format),vn=ye.convert(G.type);let Ge;G.isData3DTexture?(ke.setTexture3D(G,0),Ge=N.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(ke.setTexture2DArray(G,0),Ge=N.TEXTURE_2D_ARRAY):(ke.setTexture2D(G,0),Ge=N.TEXTURE_2D),pe.activeTexture(N.TEXTURE0),pe.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,G.flipY),pe.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),pe.pixelStorei(N.UNPACK_ALIGNMENT,G.unpackAlignment);const Rn=pe.getParameter(N.UNPACK_ROW_LENGTH),gt=pe.getParameter(N.UNPACK_IMAGE_HEIGHT),ns=pe.getParameter(N.UNPACK_SKIP_PIXELS),_n=pe.getParameter(N.UNPACK_SKIP_ROWS),ul=pe.getParameter(N.UNPACK_SKIP_IMAGES);pe.pixelStorei(N.UNPACK_ROW_LENGTH,Tt.width),pe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Tt.height),pe.pixelStorei(N.UNPACK_SKIP_PIXELS,Ve),pe.pixelStorei(N.UNPACK_SKIP_ROWS,je),pe.pixelStorei(N.UNPACK_SKIP_IMAGES,lt);const xr=A.isDataArrayTexture||A.isData3DTexture,is=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){const pt=he.get(A),hn=he.get(G),yi=he.get(pt.__renderTarget),Dt=he.get(hn.__renderTarget);pe.bindFramebuffer(N.READ_FRAMEBUFFER,yi.__webglFramebuffer),pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let sn=0;sn<Ie;sn++)xr&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,he.get(A).__webglTexture,Q,lt+sn),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,he.get(G).__webglTexture,be,Yt+sn)),N.blitFramebuffer(Ve,je,Ve+Be,je+Ae,He,ct,He+Be,ct+Ae,N.DEPTH_BUFFER_BIT,N.NEAREST);pe.bindFramebuffer(N.READ_FRAMEBUFFER,null),pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(Q!==0||A.isRenderTargetTexture||he.has(A)){const pt=he.get(A),hn=he.get(G);pe.bindFramebuffer(N.READ_FRAMEBUFFER,L),pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,V);for(let yi=0;yi<Ie;yi++)xr?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,pt.__webglTexture,Q,lt+yi):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,pt.__webglTexture,Q),is?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,hn.__webglTexture,be,Yt+yi):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,hn.__webglTexture,be),Q!==0?N.blitFramebuffer(Ve,je,Ve+Be,je+Ae,He,ct,He+Be,ct+Ae,N.COLOR_BUFFER_BIT,N.NEAREST):is?N.copyTexSubImage3D(Ge,be,He,ct,Yt+yi,Ve,je,Be,Ae):N.copyTexSubImage2D(Ge,be,He,ct,Ve,je,Be,Ae);pe.bindFramebuffer(N.READ_FRAMEBUFFER,null),pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else is?A.isDataTexture||A.isData3DTexture?N.texSubImage3D(Ge,be,He,ct,Yt,Be,Ae,Ie,wt,vn,Tt.data):G.isCompressedArrayTexture?N.compressedTexSubImage3D(Ge,be,He,ct,Yt,Be,Ae,Ie,wt,Tt.data):N.texSubImage3D(Ge,be,He,ct,Yt,Be,Ae,Ie,wt,vn,Tt):A.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,be,He,ct,Be,Ae,wt,vn,Tt.data):A.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,be,He,ct,Tt.width,Tt.height,wt,Tt.data):N.texSubImage2D(N.TEXTURE_2D,be,He,ct,Be,Ae,wt,vn,Tt);pe.pixelStorei(N.UNPACK_ROW_LENGTH,Rn),pe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,gt),pe.pixelStorei(N.UNPACK_SKIP_PIXELS,ns),pe.pixelStorei(N.UNPACK_SKIP_ROWS,_n),pe.pixelStorei(N.UNPACK_SKIP_IMAGES,ul),be===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&N.generateMipmap(Ge),pe.unbindTexture()},this.initRenderTarget=function(A){he.get(A).__webglFramebuffer===void 0&&ke.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ke.setTextureCube(A,0):A.isData3DTexture?ke.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ke.setTexture2DArray(A,0):ke.setTexture2D(A,0),pe.unbindTexture()},this.resetState=function(){Z=0,U=0,z=null,pe.reset(),O.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),n.unpackColorSpace=ut._getUnpackColorSpace()}}const Cc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ka{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const fb=new um(-1,1,1,-1,0,1);class db extends Rt{constructor(){super(),this.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new nt([0,2,0,0,2,0],2))}}const pb=new db;class fm{constructor(e){this._mesh=new dt(pb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,fb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class mb extends ka{constructor(e,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,e instanceof Gn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Qo.clone(e.uniforms),this.material=new Gn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new fm(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class zg extends ka{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class gb extends ka{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class vb{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){const i=e.getSize(new Te);this._width=i.width,this._height=i.height,n=new Un(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Dn}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new mb(Cc),this.copyPass.material.blending=Ms,this.timer=new gw}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}zg!==void 0&&(a instanceof zg?i=!0:a instanceof gb&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){const n=this.renderer.getSize(new Te);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const jl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class _b extends ka{constructor(){super(),this.isOutputPass=!0,this.uniforms=Qo.clone(jl.uniforms),this.material=new $x({name:jl.name,uniforms:this.uniforms,vertexShader:jl.vertexShader,fragmentShader:jl.fragmentShader}),this._fsQuad=new fm(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ut.getTransfer(this._outputColorSpace)===_t&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Hp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Gp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Vp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Iu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Xp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Yp?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Wp&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class xb extends ka{constructor(e,n,i=null,r=null,s=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new De}render(e,n,i){const r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}}const Mb={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new De(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ia extends ka{constructor(e,n=1,i,r){super(),this.strength=n,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Te(e.x,e.y):new Te(256,256),this.clearColor=new De(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Un(s,a,{type:Dn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new Un(s,a,{type:Dn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const p=new Un(s,a,{type:Dn,depthBuffer:!1});p.texture.name="UnrealBloomPass.v"+h,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),s=Math.round(s/2),a=Math.round(a/2)}const o=Mb;this.highPassUniforms=Qo.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Gn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Te(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Qo.clone(Cc.uniforms),this.blendMaterial=new Gn({uniforms:this.copyUniforms,vertexShader:Cc.vertexShader,fragmentShader:Cc.fragmentShader,premultipliedAlpha:!0,blending:Yn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new De,this._oldClearAlpha=1,this._basic=new $n,this._fsQuad=new fm(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),r=Math.round(n/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Te(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,n,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ia.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ia.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const n=[],i=e/3;for(let a=0;a<e;a++)n.push(.39894*Math.exp(-.5*a*a/(i*i))/i);const r=[],s=[];for(let a=1;a<e;a+=2){const o=n[a],l=a+1<e?n[a+1]:0,c=o+l;r.push((a*o+(a+1)*l)/c),s.push(c)}return new Gn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new Te(.5,.5)},direction:{value:new Te(.5,.5)},centerWeight:{value:n[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Gn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Ia.BlurDirectionX=new Te(1,0);Ia.BlurDirectionY=new Te(0,1);const yb=130.81,Mt=t=>yb*Math.pow(2,t/12),qs=[[-12,-5,2,4],[-15,-8,0,7],[-17,-5,-1,4],[-10,-3,2,5]],Gh=[0,2,4,7,9],kg=[0,2,1,3,0,3,2,1];function Sb(t){const{ctx:e,out:n}=t.audio,i=e.createGain();i.connect(n);const s=e.createBuffer(2,Math.floor(e.sampleRate*3),e.sampleRate);for(let B=0;B<2;B+=1){const k=s.getChannelData(B);let j=0;for(let ge=0;ge<k.length;ge+=1){const $=ge/k.length;j+=(Math.random()*2-1-j)*(.5-$*.4),k[ge]=j*Math.pow(1-$,2.8)*1.6}}const a=e.createConvolver();a.buffer=s;const o=e.createGain();o.gain.value=.4,a.connect(o).connect(n);const l=e.createGain();l.connect(a);const c=e.createBuffer(1,e.sampleRate*2,e.sampleRate),h=c.getChannelData(0);for(let B=0;B<h.length;B+=1)h[B]=Math.random()*2-1;const u=(B,k,j,ge)=>{const $=e.createBufferSource();$.buffer=c,$.loop=!0;const ue=e.createBiquadFilter();ue.type=B,ue.frequency.value=k,ue.Q.value=j;const ve=e.createGain();return ve.gain.value=ge,$.connect(ue).connect(ve).connect(i),$.start(),{gain:ve,filter:ue}},p=u("lowpass",130,.4,.34),d=u("bandpass",420,.6,.05),g=u("bandpass",700,.8,0),x=e.createBiquadFilter();x.type="lowpass",x.frequency.value=420;const v=e.createGain();v.gain.value=.035,x.connect(v).connect(i),v.connect(l);const f=qs[0].map(B=>[-6,5].map(k=>{const j=e.createOscillator();return j.type="sawtooth",j.frequency.value=Mt(B),j.detune.value=k,j.connect(x),j.start(),j})),m=e.createGain();m.gain.value=0;const y=e.createBiquadFilter();y.type="lowpass",y.frequency.value=1200,y.connect(m).connect(i),m.connect(l);const S=e.createOscillator();S.frequency.value=5.2;const E=e.createGain();E.gain.value=9,S.connect(E),S.start();for(const[B,k,j]of[[12,.5,"triangle"],[19,.3,"sine"],[24,.18,"sine"]]){const ge=e.createOscillator();ge.type=j,ge.frequency.value=Mt(B),E.connect(ge.detune);const $=e.createGain();$.gain.value=k,ge.connect($).connect(y),ge.start()}const w=e.createGain();w.gain.value=0;const _=e.createBiquadFilter();_.type="lowpass",_.frequency.value=260,_.connect(w).connect(i);for(const B of[-19,-18]){const k=e.createOscillator();k.type="sawtooth",k.frequency.value=Mt(B),k.connect(_),k.start()}const M=(B,k,j,ge,$,ue=0,ve=.008,oe=.6)=>{const fe=e.currentTime+ue,Le=e.createOscillator();Le.type=B,Le.frequency.setValueAtTime(Math.max(10,k),fe),Le.frequency.exponentialRampToValueAtTime(Math.max(10,j),fe+ge);const Ye=e.createGain();Ye.gain.setValueAtTime(1e-4,fe),Ye.gain.exponentialRampToValueAtTime($,fe+ve),Ye.gain.exponentialRampToValueAtTime(1e-4,fe+ge);const Fe=e.createGain();Fe.gain.value=oe,Le.connect(Ye).connect(i),Ye.connect(Fe).connect(l),Le.start(fe),Le.stop(fe+ge+.05)},R=(B,k,j,ge,$,ue,ve=0)=>{const oe=e.currentTime+ve,fe=e.createBufferSource();fe.buffer=c;const Le=e.createBiquadFilter();Le.type=B,Le.Q.value=ge,Le.frequency.setValueAtTime(k,oe),Le.frequency.exponentialRampToValueAtTime(j,oe+$);const Ye=e.createGain();Ye.gain.setValueAtTime(1e-4,oe),Ye.gain.exponentialRampToValueAtTime(ue,oe+.015),Ye.gain.exponentialRampToValueAtTime(1e-4,oe+$),fe.connect(Le).connect(Ye).connect(i),Ye.connect(l),fe.start(oe,Math.random()),fe.stop(oe+$+.05)},b=(B,k,j=0)=>{M("sine",Mt(B),Mt(B),1.5,k,j,.004,.9),M("sine",Mt(B)*2.76,Mt(B)*2.76,.5,k*.35,j,.003)},C=(B,k)=>{for(let j=0;j<B;j+=1){const ge=300+Math.random()*600;M("sine",ge,ge*1.9,.09,k,j*.05+Math.random()*.04,.006,.3)}};let I=0,H=0,L=9,V=3,Z=0,U=0,z=0,D=0;return{update(B,k){I+=B;const j=e.currentTime;if(p.gain.gain.setTargetAtTime(.3+Math.sin(I*.23)*.07+k.turn*.25,j,.4),d.gain.gain.setTargetAtTime(.045+Math.sin(I*.37)*.02+k.turn*.12+k.surge*.4,j,k.surge>.2?.15:.4),d.filter.frequency.setTargetAtTime(400+Math.sin(I*.19)*140+k.turn*380+k.surge*700,j,.4),g.gain.gain.setTargetAtTime(k.speed*.055*(.7+.3*Math.sin(I*9)),j,.08),m.gain.setTargetAtTime(k.calling?.13:0,j,k.calling?.06:.16),w.gain.setTargetAtTime(k.danger*.17,j,.25),v.gain.setTargetAtTime(.03+k.warmth*.02,j,1),x.frequency.setTargetAtTime(380+k.warmth*900+Math.sin(I*.3)*90,j,.8),L-=B,L<=0&&(L=9,H=(H+1)%qs.length,qs[H].forEach((ge,$)=>{for(const ue of f[$])ue.frequency.setTargetAtTime(Mt(ge-(k.turn>.5&&$===2?1:0)),j,.7)}),k.warmth>.1&&b(qs[H][3]+12,.02,1.4),k.warmth>.4&&b(qs[H][2]+24,.014,2.9)),U-=B,k.act>0&&U<=0){U=k.act>1?.27:.42;const ge=qs[H][kg[z%kg.length]]+(z%8>5?12:0);M("triangle",Mt(ge),Mt(ge),.3,(z%4===0?.075:.04)*(.7+k.danger*.6),0,.006,.35),k.act>1&&z%4===2&&R("highpass",5200,4200,.7,.05,.022),z+=1}D-=B,k.prise>0&&D<=0&&(D=.11,M("square",260+k.prise*420,240+k.prise*420,.05,.03,0,.004,.2)),V-=B,V<=0&&(V=2.4+Math.random()*3,C(3+Math.floor(Math.random()*4),.022)),Z-=B,k.turn>.05&&Z<=0&&(Z=1.25-k.turn*.65,M("sine",74,42,.22,.3*(.4+k.turn*.6),0,.01,.1),M("sine",66,40,.2,.2*(.4+k.turn*.6),.17,.01,.1))},chime(B){const k=Gh[(B-1)%Gh.length]+12+Math.floor((B-1)/Gh.length)*12;b(k,.13),b(k+7,.05,.07)},play(B){switch(B){case"kick":R("bandpass",500,1500,.8,.32,.26),C(6,.035);break;case"flash":R("highpass",3e3,900,.5,.5,.2),M("triangle",1500,220,.5,.2),M("sine",110,45,.4,.34);break;case"dim":M("square",210,150,.1,.035);break;case"winded":C(9,.045),M("sine",260,130,.35,.07);break;case"full":[0,4,7,12,16].forEach((k,j)=>b(k+12,.11,j*.11)),M("triangle",Mt(-12),Mt(-12),2.4,.16,0,.05);break;case"growl":M("sawtooth",70,112,.7,.13,0,.12),M("sawtooth",74,119,.7,.1,0,.12);break;case"strike":R("bandpass",260,1300,1.1,.35,.4),M("sawtooth",160,55,.35,.15);break;case"caught":M("square",720,210,.3,.07),R("lowpass",900,200,1,.18,.4);break;case"swallowed":M("sine",190,52,.7,.24),M("triangle",Mt(3),Mt(-4),.9,.08,.1);break;case"bite":R("lowpass",1300,130,1,.28,.55),M("sine",130,38,.4,.4);break;case"rescue":[7,12,19].forEach((k,j)=>b(k+12,.1,j*.08));break;case"repel":M("sawtooth",210,62,.55,.13,0,.02);break;case"ready":b(24,.04);break;case"tide":M("triangle",Mt(-5),Mt(-6),2.2,.17,0,.3),M("triangle",Mt(1),Mt(0),2.2,.1,0,.3);break;case"shoal":[16,14,19,21].forEach((k,j)=>b(k+12,.035,j*.14));break;case"sting":R("highpass",2600,7e3,.8,.22,.3),M("square",940,180,.24,.08),M("sine",1900,1300,.4,.06,.03);break;case"startle":M("sine",1150,1750,.09,.06),M("sine",1350,2050,.09,.05,.07);break;case"shove":M("sine",240,520,.22,.14),M("sine",360,170,.3,.09,.08);break;case"clam":M("triangle",96,150,.4,.13,0,.05),C(5,.03),b(19,.03,.2);break;case"pearl":[12,16,19,24,28].forEach((k,j)=>b(k+5,.08,j*.06)),R("highpass",4e3,8e3,.5,.3,.05);break;case"pinch":R("lowpass",2200,240,1,.16,.55),M("square",190,60,.2,.12);break;case"lantern":M("sine",90,60,.3,.3),R("bandpass",900,2600,.7,.5,.12),[0,7,12].forEach((k,j)=>b(k+5,.08,.08+j*.1));break;case"lanternOut":M("triangle",Mt(12),Mt(5),.7,.09,0,.02),R("lowpass",1400,300,.6,.4,.07);break;case"surgeWarn":M("sawtooth",58,87,1.6,.11,0,.5),R("bandpass",200,620,.9,2.2,.16);break;case"surge":R("bandpass",420,1100,.5,1.6,.5),M("sine",62,34,1.2,.34,0,.05);break;case"act":M("triangle",Mt(-12),Mt(-12),2.6,.17,0,.12),M("triangle",Mt(-5),Mt(-5),2.6,.12,.25,.12),b(15,.06,.5),b(14,.05,.95);break;case"mate":M("sawtooth",58,92,.9,.14,0,.14),M("sawtooth",84,130,.9,.1,.5,.14);break;case"win":[0,4,7,11,12,16,19,24].forEach((k,j)=>b(k+12,.1,j*.14)),M("triangle",Mt(-12),Mt(-12),4,.15,0,.2);break;default:[7,3,0,-5].forEach((k,j)=>M("triangle",Mt(k),Mt(k-1),1.3,.12,j*.34,.04));break}}}}const dm=24,$r=6.5,wb=16,cM=2,Eb=3;class Tb{constructor(){this.all=Array.from({length:cM},()=>({x:0,z:0,left:0,age:0,smothered:0}))}reset(){for(const e of this.all)e.left=0,e.age=0,e.smothered=0}plant(e,n){let i=this.all[0];for(const r of this.all)r.left<i.left&&(i=r);i.x=e,i.z=n,i.left=dm,i.age=0,i.smothered=0}near(e,n,i){let r=i,s=null;for(const a of this.all){if(a.left<=0)continue;const o=Math.hypot(a.x-e,a.z-n);o<r&&(r=o,s=a)}return s}step(e,n){let i=null;for(const r of this.all)r.left<=0||(r.age+=e,r.smothered=n.filter(s=>s.here&&Math.hypot(s.x-r.x,s.z-r.z)<3.6).length,r.left-=e*(1+r.smothered*.8),r.left<=0&&(r.left=0,i=r));return i}}const Nr=42,Zt=5.2,Cr=.62,en=12,Vh=(t,e,n)=>{const i=t*Math.PI/180,r=Math.sin(i)*30,s=-Math.cos(i)*30;return{x:r,z:s,gate:Math.atan2(-r,-s),name:e,color:n}},Pt=[Vh(0,"Amber",16758861),Vh(120,"Rose",16743836),Vh(240,"Jade",6285488)],Gi=[60,180,300].map(t=>{const e=t*Math.PI/180,n=Math.sin(e)*43,i=-Math.cos(e)*43;return{x:n,z:i,angle:Math.atan2(n,i)}}),rr=[{x:-13,z:-12,r:6},{x:14,z:-13,r:6.5},{x:1,z:15,r:5.8},{x:-35,z:-4,r:5.5},{x:35,z:-5,r:5.5},{x:13,z:31,r:6},{x:-14,z:31,r:6.2},{x:-20,z:-30,r:6},{x:20,z:-31,r:5.8},{x:-16,z:6,r:4.4},{x:17,z:4,r:3.8}],zd=[{x:8.5,z:-21.5,r:2.2},{x:-8,z:-22.5,r:1.8},{x:25,z:-14,r:2.6},{x:-25,z:-14,r:2.2},{x:-6,z:24,r:2},{x:7,z:24.5,r:1.6},{x:32,z:26,r:2.4},{x:-32,z:26,r:2.3},{x:38,z:8,r:2},{x:-38,z:8,r:1.8},{x:7.5,z:-6.5,r:1.3},{x:-7,z:-1.5,r:1.1},{x:-4,z:-39,r:1.8}],Ab=[{x:1.5,z:-11},{x:31,z:-20},{x:-31,z:-20},{x:0,z:36.5},{x:-8.5,z:12.5},{x:36.5,z:17},{x:-36.5,z:17}],ec=(t,e)=>{const n=Math.sin(t*127.1+e*311.7)*43758.5453;return n-Math.floor(n)};function sr(t,e){const n=Math.floor(t),i=Math.floor(e);let r=t-n,s=e-i;r=r*r*(3-2*r),s=s*s*(3-2*s);const a=ec(n,i),o=ec(n+1,i),l=ec(n,i+1),c=ec(n+1,i+1);return a+(o-a)*r+(l-a)*s+(a-o-l+c)*r*s}function kn(t,e){let n=(sr(t*.09+4,e*.09)-.5)*2.2+(sr(t*.26,e*.26+9)-.5)*.7;for(const r of Pt){const s=Math.hypot(t-r.x,e-r.z);s<11&&(n*=Math.min(1,Math.max(0,(s-6)/5)))}const i=Math.hypot(t,e);if(i>42.5){const r=Math.min(1,(i-42.5)/9);n+=r*r*(3-2*r)*(7+sr(t*.16,e*.16)*6)+Math.max(0,i-51)*.12}return n}function pm(t,e){let n=0;for(const i of rr){const r=Math.hypot(t-i.x,e-i.z);r<i.r&&(n=Math.max(n,Math.min(1,(i.r-r)/1.6)))}return n}function zr(t,e){let n=e-t;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return n}function Ao(t,e,n=Nr){for(const r of zd){const s=t.x-r.x,a=t.z-r.z,o=Math.hypot(s,a),l=r.r+e;if(o<l){const c=o>.001?l/o:1;t.x=r.x+(o>.001?s*c:l),t.z=r.z+a*c}}const i=Math.hypot(t.x,t.z);i>n&&(t.x*=n/i,t.z*=n/i)}const lu=13,Bg=6,ar=45,kd=9,xa=5,bb=()=>({x:0,z:0,vx:0,vz:0,heading:0,state:"away",pen:-1,herded:0,calm:0,panic:0,phase:0,glow:.5});class Rb{constructor(){this.horses=Array.from({length:ar},bb),this.inPen=Pt.map(()=>0),this.shoals=0,this.heard=new Set}reset(){this.inPen.fill(0),this.horses.forEach((e,n)=>{e.vx=0,e.vz=0,e.state="away",e.pen=-1,e.herded=0,e.calm=0,e.panic=0,e.phase=n*2.39,e.glow=.5}),this.shoals=0,this.arrive(0,0)}arrive(e,n){const i=this.shoals*kd;if(i>=ar)return;this.shoals+=1;const r=[];for(i===0&&r.push(rr[0],rr[1],rr[2]);r.length<3;){let s=-1/0,a=rr[0];for(const o of rr){if(r.includes(o))continue;let l=Math.min(30,Math.hypot(o.x-e,o.z-n))+Math.random()*14;Pt.forEach((c,h)=>{this.inPen[h]<en&&Math.hypot(o.x-c.x,o.z-c.z)<22&&(l-=7)});for(const c of r)Math.hypot(o.x-c.x,o.z-c.z)<24&&(l-=20);l>s&&(s=l,a=o)}r.push(a)}for(let s=0;s<kd;s+=1){const a=this.horses[i+s],o=r[s%3],l=Math.floor(s/3)*2.1+s;a.x=o.x+Math.sin(l)*1.9,a.z=o.z+Math.cos(l)*1.9,a.heading=l,a.state="free"}}get loose(){return this.horses.filter(e=>e.state==="free"||e.state==="held").length}get following(){return this.heard.size}get living(){return this.horses.filter(e=>e.state!=="gone").length}get penned(){return this.inPen.reduce((e,n)=>e+n,0)}scatter(e,n,i){for(const r of this.horses){if(r.state!=="free"||Math.hypot(r.x-e,r.z-n)>i)continue;r.panic=1.5,r.calm=0;const s=Math.hypot(r.x-e,r.z-n)||1;r.vx=(r.x-e)/s*5.5,r.vz=(r.z-n)/s*5.5}}step(e,n,i,r,s,a,o){this.listen(i);for(let l=0;l<this.horses.length;l+=1){const c=this.horses[l];if(c.state==="penned"){this.stepPenned(c,l,e,n);continue}if(c.state!=="free")continue;c.herded=Math.max(0,c.herded-e),c.calm=Math.max(0,c.calm-e),c.panic=Math.max(0,c.panic-e);let h=0,u=0,p=0,d=0,g=0,x=0,v=0;for(const C of this.horses){if(C===c||C.state!=="free")continue;const I=C.x-c.x,H=C.z-c.z,L=Math.hypot(I,H);if(!(L>7)&&(v+=1,p+=I,d+=H,g+=C.vx,x+=C.vz,L<1.7)){const V=(1.7-L)*5/Math.max(.2,L);h-=I*V,u-=H*V}}v>0&&(h+=p/v*.55+(g/v-c.vx)*.5,u+=d/v*.55+(x/v-c.vz)*.5);let f=.7;h+=Math.sin(n*.31+c.phase)*.5,u+=Math.cos(n*.27+c.phase*1.7)*.5;const m=i.x-c.x,y=i.z-c.z,S=Math.hypot(m,y)||1;if(this.heard.has(l)){c.herded=1.6,c.calm=2.4;const C=S>2.4?Math.min(9,4+S):-2;h+=m/S*C,u+=y/S*C,f=S>5?5:4}else if(c.calm>0)f=2.6;else{const C=2.6+(Bg-2.6)*Math.min(1,i.speed/4);if(S<C){const I=(1-S/C)*26+3;h-=m/S*I,u-=y/S*I,c.herded=1.4,f=4.2}else c.herded>0&&(f=2.4)}let E=!1;for(const C of a){if(C.left<=0||this.heard.has(l))continue;const I=C.x-c.x,H=C.z-c.z,L=Math.hypot(I,H)||1;L>wb||(E=!0,S>Bg*.6&&(c.calm=Math.max(c.calm,.3)),L>2.6&&(h+=I/L*5,u+=H/L*5,f=Math.max(f,2.8)))}for(const C of r){const I=c.x-C.x,H=c.z-C.z,L=Math.hypot(I,H)||1;!C.fearsome||L>6.5||(h+=I/L*13*(1-L/8),u+=H/L*13*(1-L/8),f=Math.max(f,4.2))}c.panic>0&&(f=5.6);for(let C=0;C<Pt.length;C+=1){const I=Pt[C],H=c.x-I.x,L=c.z-I.z,V=Math.hypot(H,L);if(this.heard.has(l)&&V<Zt+1.8&&V>.1){const Z=Math.hypot(i.x-I.x,i.z-I.z)<Zt+.5,U=zr(Math.atan2(H,L),Z?I.gate:Math.atan2(i.x-I.x,i.z-I.z));Math.abs(U)>.35&&(h+=L/V*Math.sign(U)*12,u-=H/V*Math.sign(U)*12)}if(c.herded>0&&this.inPen[C]<en&&V<Zt+7){const Z=Math.abs(zr(I.gate,Math.atan2(H,L)));if(Z<1.15){const U=Z<Cr*.75,z=I.x+(U?0:Math.sin(I.gate)*(Zt+1.2)),D=I.z+(U?0:Math.cos(I.gate)*(Zt+1.2)),B=Math.hypot(z-c.x,D-c.z)||1;h+=(z-c.x)/B*15,u+=(D-c.z)/B*15}}}const w=pm(c.x,c.z);f*=1-w*.22;const _=c.herded>0||c.panic>0?1.4:2.6;c.vx+=(h-c.vx*_)*e,c.vz+=(u-c.vz*_)*e;const M=Math.hypot(c.vx,c.vz);if(M>f){const C=1+(f/M-1)*Math.min(1,e*8);c.vx*=C,c.vz*=C}const R=E?.05:1-w*.9;c.x+=(c.vx+s.x*R)*e,c.z+=(c.vz+s.z*R)*e,Ao(c,.6,Nr-1.5);for(let C=0;C<Pt.length;C+=1){const I=Pt[C],H=c.x-I.x,L=c.z-I.z,V=Math.hypot(H,L)||.01;if(V>Zt+.8)continue;if(Math.abs(zr(I.gate,Math.atan2(H,L)))<Cr&&c.herded>0&&this.inPen[C]<en){if(V>Zt-.7)continue;c.state="penned",c.pen=C,c.panic=0,this.inPen[C]+=1,o(l,C);break}c.x=I.x+H/V*(Zt+.8),c.z=I.z+L/V*(Zt+.8)}this.turn(c,e);const b=c.panic>0?1:c.herded>0?.95:.55;c.glow+=(b-c.glow)*Math.min(1,e*4)}}listen(e){if(!e.calling){this.heard.clear();return}const n=[];this.horses.forEach((i,r)=>{if(i.state!=="free"||i.panic>0)return;const s=Math.hypot(i.x-e.x,i.z-e.z);s<lu&&n.push({i:r,d:s-(this.heard.has(r)?6:0)})}),n.sort((i,r)=>i.d-r.d),this.heard.clear();for(const i of n.slice(0,xa))this.heard.add(i.i)}turn(e,n){Math.hypot(e.vx,e.vz)>.25&&(e.heading+=zr(e.heading,Math.atan2(e.vx,e.vz))*Math.min(1,n*5))}stepPenned(e,n,i,r){const s=Pt[e.pen],a=r*.35+n*Math.PI*2/en,o=(n%2?3.3:1.7)+Math.sin(r*.5+e.phase)*.4,l=s.x+Math.sin(a)*o,c=s.z+Math.cos(a)*o,h=Math.max(-3,Math.min(3,(l-e.x)*1.6)),u=Math.max(-3,Math.min(3,(c-e.z)*1.6));e.vx+=(h-e.vx)*Math.min(1,i*4),e.vz+=(u-e.vz)*Math.min(1,i*4),e.x+=e.vx*i,e.z+=e.vz*i,this.turn(e,i),e.glow+=(.8-e.glow)*Math.min(1,i*2)}}const tc=2.4,Hg=3.6,Cb=.45,uM=2.5,Pb=.95,Gg=3;class Lb{constructor(){this.all=Ab.map(e=>({x:e.x,z:e.z,pearl:!1,open:0,prise:0,shudder:!1,clock:0})),this.at=this.all[0],this.grow=0}reset(){const e=this.all.slice(1).map(n=>({clam:n,order:Math.random()})).sort((n,i)=>n.order-i.order);this.all.forEach(n=>{n.pearl=n===this.all[0],n.open=0,n.prise=0,n.shudder=!1,n.clock=tc}),e.slice(0,Gg-1).forEach(n=>{n.clam.pearl=!0,n.clam.clock=Math.random()*tc}),this.grow=0}step(e,n,i){let r="none";if(this.all.filter(a=>a.pearl).length<Gg&&(this.grow+=e,this.grow>13)){this.grow=0;const a=this.all.filter(l=>!l.pearl&&l.open<=0&&Math.hypot(l.x-n,l.z-i)>12),o=a[Math.floor(Math.random()*a.length)];o&&(o.pearl=!0,o.clock=0)}for(const a of this.all){if(!a.pearl){a.open=Math.max(0,a.open-e*1.6),a.prise=0,a.shudder=!1;continue}const o=Math.hypot(a.x-n,a.z-i)<uM,l=a.clock;a.clock+=e;const c=a.clock-tc;if(l<tc&&c>=0&&r==="none"&&(r="open",this.at=a),c>=Hg){a.clock=0,a.open=0,a.prise=0,a.shudder=!1,o&&(r="pinch",this.at=a);continue}a.shudder=c>Hg-1,a.open=c<0?0:Math.min(1,c/Cb)*(a.shudder?.86:1),o&&a.open>.6?(a.prise+=e/Pb,a.prise>=1&&(a.pearl=!1,a.prise=0,r="pearl",this.at=a)):a.prise=Math.max(0,a.prise-e*2)}return r}}const nc=(t,e,n,i)=>t.device==="touch"?e:t.device==="gamepad"?i:n;class Ib{constructor(e){this.waiting=[],this.busy=0,this.told=new Set,this.kit=e}start(){this.waiting=[],this.busy=0,this.told.clear()}now(e,n){this.kit.hud.say(e,n),this.busy=Math.min(n,2.6)}once(e,n,i){return this.told.has(e)?!1:(this.told.add(e),this.waiting.push({text:n,seconds:i}),!0)}step(e,n,i){if(this.lessons(n,i),this.busy-=e,this.busy>0)return;const r=this.waiting.shift();r&&(this.kit.hud.say(r.text,r.seconds),this.busy=Math.max(3.4,r.seconds*.75))}lessons(e,n){e.time>.4&&this.once("kelp","Seahorses are sheltering in the kelp. Swim up to a glow.",5),e.flock.horses.some(i=>i.state==="free"&&Math.hypot(i.x-e.x,i.z-e.z)<lu-3)&&this.once("call",`${nc(n,"Hold Call","Hold the left mouse button or F","Hold the right trigger")}. Up to ${xa} will follow you while your breath lasts.`,7),e.flock.following>=2&&this.once("gate","Lead them through the lit gate of a pen. The arrow points to the nearest one.",6),e.flock.penned>=3&&(this.once("tide","Each seahorse penned holds the tide off a little longer.",5),this.once("pearl","A clam is opening. Reach in for the pearl, and pull away when the shell shudders.",6)),e.clams.all.some(i=>i.pearl&&Math.hypot(i.x-e.x,i.z-e.z)<uM+1.5)&&this.once("pearl","Reach into an open clam for its pearl, and pull away when the shell shudders.",6)}hear(e,n,i){switch(e.kind){case"eelOut":!this.once("moray",`The moray is out, and it takes strays. ${nc(i,"Tap Flash","Right click or press G","Pull the left trigger")} to drive it off.`,6)&&n.act===0&&this.now("The moray is out.",2.5);break;case"caught":this.now("It has one. Flash it before it gets home.",3.5);break;case"swallowed":this.now(e.n>0?`Lost one. You can lose ${e.n} more and still fill the pens.`:"Lost one. You need every seahorse that is left.",4);break;case"rescue":this.now("It let go.",2);break;case"eelStung":this.now("It ran into a jelly and turned for home.",3);break;case"pearl":this.once("lantern",`A pearl makes a lantern. ${nc(i,"Tap Plant","Press E","Press X")} to set it down: seahorses gather there, and the moray keeps out.`,7);break;case"pinch":this.now("Pinched. Pull away when the shell shudders.",3);break;case"sting":this.once("sting","Jellies follow light. Lure them off with a lantern, or let the moray run into one.",6);break;case"act":e.n===1?this.once("bloom",`Moon jellies are drifting in. They sting and scatter seahorses. ${nc(i,"Tap Kick","Press Shift","Press B")} to shove them aside.`,7):this.once("turn","The tide is stirring. Surges sweep loose seahorses away, unless kelp or a lantern shelters them.",7),n.act>=n.tuning.surgeFrom&&this.once("surge","Watch the arrows: they show which way the water is about to run.",5);break;case"mate":this.once("mate","A second moray has joined the hunt.",5);break;case"full":{const r=3-n.full;r>0&&this.now(`That pen is full. ${r===1?"One pen":"Two pens"} to go.`,3.5);break}case"noLantern":this.now("No pearl in hand. Open clams hold them, and your chart shows where.",3.5);break;case"tideLow":this.now("The tide is about to turn. Pen a seahorse to hold it off.",4.5);break}}}function Nb(t,e=!1){const n=t[0].index!==null,i=new Set(Object.keys(t[0].attributes)),r=new Set(Object.keys(t[0].morphAttributes)),s={},a={},o=t[0].morphTargetsRelative,l=new Rt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<t.length;++h){const u=t[h];let p=0,d=0;if(n!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in u.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(u.attributes[g]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in u.morphAttributes){if(!r.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==t[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(u.morphAttributes[g]),d++}if(d!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(n)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(n){let h=0;const u=[];for(let p=0;p<t.length;++p){const d=t[p].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=t[p].attributes.position.count}l.setIndex(u)}for(const h in s){const u=Vg(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<u;++p){const d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][p]);const g=Vg(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function Vg(t){let e,n,i,r=-1,s=0;for(let c=0;c<t.length;++c){const h=t[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=h.itemSize),n!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*n}const a=new e(s),o=new Gt(a,n,i);let l=0;for(let c=0;c<t.length;++c){const h=t[c];if(h.isInterleavedBufferAttribute){const u=l/n;for(let p=0,d=h.count;p<d;p++)for(let g=0;g<n;g++){const x=h.getComponent(p,g);o.setComponent(p+u,g,x)}}else a.set(h.array,l);l+=h.count*n}return r!==void 0&&(o.gpuType=r),o}function jt(t,e,n=8,i=0,r=1){const s=new sw(t),a=i>0?i:(t.length-1)*3+1,o=[],l=[],c=[],h=new W,u=new W,p=new W,d=new W;s.getTangent(0,h),u.set(Math.abs(h.x)<.9?1:0,0,Math.abs(h.x)<.9?0:1);for(let v=0;v<a;v+=1){const f=v/(a-1);s.getPoint(f,d),s.getTangent(f,h),u.addScaledVector(h,-u.dot(h)).normalize(),p.crossVectors(h,u);const m=f*(e.length-1),y=Math.min(e.length-2,Math.floor(m)),S=e[y]+(e[y+1]-e[y])*(m-y);for(let E=0;E<=n;E+=1){const w=E/n*Math.PI*2,_=Math.cos(w)*S*r,M=Math.sin(w)*S;o.push(d.x+u.x*_+p.x*M,d.y+u.y*_+p.y*M,d.z+u.z*_+p.z*M),l.push(E/n,f*a*.12)}}const g=n+1;for(let v=0;v<a-1;v+=1)for(let f=0;f<n;f+=1){const m=v*g+f;c.push(m,m+1,m+g,m+1,m+g+1,m+g)}for(const v of[0,a-1]){const f=o.length/3;s.getPoint(v===0?0:1,d),o.push(d.x,d.y,d.z),l.push(.5,0);for(let m=0;m<n;m+=1){const y=v*g+m;v===0?c.push(f,y+1,y):c.push(f,y,y+1)}}const x=new Rt;return x.setAttribute("position",new nt(o,3)),x.setAttribute("uv",new nt(l,2)),x.setIndex(c),x.computeVertexNormals(),x}function Xe(t,e,n=0){const i=t.index?t.toNonIndexed():t,r=i.getAttribute("position").count,s=new De(e),a=new Float32Array(r*3),o=new Float32Array(r).fill(n);for(let c=0;c<r;c+=1)a[c*3]=s.r,a[c*3+1]=s.g,a[c*3+2]=s.b;const l=new Rt;return l.setAttribute("position",i.getAttribute("position")),l.setAttribute("normal",i.getAttribute("normal")),l.setAttribute("uv",i.getAttribute("uv")),l.setAttribute("color",new Gt(a,3)),l.setAttribute("aGlow",new Gt(o,1)),l}function ln(t){return Nb(t)??new Rt}const de=(t,e,n)=>new W(t,e,n);function Bd(t,e,n,i){const r=new Du(1,e),s=r.getAttribute("position"),a=[];for(let h=0;h<s.count;h+=1){const u=s.getX(h),p=s.getY(h),d=s.getZ(h),x=1+(i(u*1.7+t*7+p*1.1,d*1.7+p*1.9+t)-.5+(i(u*4.3+p*3+t,d*4.3-p*2.7)-.5)*.4)*n;s.setXYZ(h,u*x,p*x*.8,d*x),a.push(u*.55+p*.25+t*.3,d*.55+p*.35)}r.setAttribute("uv",new nt(a,2)),r.computeVertexNormals();const o=new Map,l=r.getAttribute("normal"),c=h=>`${Math.round(s.getX(h)*500)},${Math.round(s.getY(h)*500)},${Math.round(s.getZ(h)*500)}`;for(let h=0;h<s.count;h+=1){const u=c(h),p=o.get(u)??new W;p.x+=l.getX(h),p.y+=l.getY(h),p.z+=l.getZ(h),o.set(u,p)}for(let h=0;h<s.count;h+=1){const u=o.get(c(h));if(!u)continue;const p=u.length()||1;l.setXYZ(h,u.x/p,u.y/p,u.z/p)}return r}function Is(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function mi(t,e,n,i){const r=new Float32Array(t*t),s=Is(i);let a=.5,o=0,l=e;for(let c=0;c<n;c+=1){const h=new Float32Array(l*l);for(let p=0;p<h.length;p+=1)h[p]=s();const u=t/l;for(let p=0;p<t;p+=1){const d=p/u,g=Math.floor(d)%l,x=(g+1)%l;let v=d-Math.floor(d);v=v*v*(3-2*v);for(let f=0;f<t;f+=1){const m=f/u,y=Math.floor(m)%l,S=(y+1)%l;let E=m-Math.floor(m);E=E*E*(3-2*E);const w=h[g*l+y],_=h[g*l+S],M=h[x*l+y],R=h[x*l+S];r[p*t+f]+=a*(w+(_-w)*E+(M-w)*v+(w-_-M+R)*E*v)}}o+=a,a*=.5,l*=2}for(let c=0;c<r.length;c+=1)r[c]/=o;return r}function cu(t,e,n){const i=new iw(t);return e&&(i.wrapS=Yo,i.wrapT=Yo),n&&(i.colorSpace=ei),i.anisotropy=8,i.needsUpdate=!0,i}function uu(t){return t.getContext("2d")}function Ba(t,e,n){const i=t.canvas2d(e,e),r=t.canvas2d(e,e),s=uu(i),a=uu(r),o=s.createImageData(e,e),l=a.createImageData(e,e);for(let c=0;c<e;c+=1)for(let h=0;h<e;h+=1){const u=c*e+h,[p,d,g,x]=n(h,c,u);o.data[u*4]=p*255,o.data[u*4+1]=d*255,o.data[u*4+2]=g*255,o.data[u*4+3]=255;const v=x*255;l.data[u*4]=v,l.data[u*4+1]=v,l.data[u*4+2]=v,l.data[u*4+3]=255}return s.putImageData(o,0,0),a.putImageData(l,0,0),{map:cu(i,!0,!0),bump:cu(r,!0,!1)}}function Db(t){const n=mi(512,4,4,5),i=mi(512,3,5,17),r=mi(512,128,2,29),s=Is(41);return Ba(t,512,(a,o,l)=>{const c=.5+.5*Math.sin(o/512*Math.PI*2*9+(n[l]-.5)*22+Math.sin(a/512*Math.PI*2)*1.6),h=Math.pow(c,1.6),u=s()>.994?.3:0,p=Math.min(1,Math.max(0,i[l]*2.6-.75)),d=.68+h*.1*p+(i[l]-.5)*.34+(r[l]-.5)*.25+u;return[Math.min(1,d*.98),Math.min(1,d*.93),Math.min(1,d*.82),Math.min(1,h*.6*p+r[l]*.4)]})}function Ub(t){const n=mi(512,4,6,71),i=mi(512,5,4,83),r=mi(512,32,3,97);return Ba(t,512,(s,a,o)=>{const l=1-Math.abs(n[o]-.5)*2,c=Math.max(0,.42-r[o])*2.4,h=Math.max(.08,.2+n[o]*.6+l*.16-c);let u=h*.72,p=h*.78,d=h*.8;const g=Math.min(1,Math.max(0,(i[o]-.55)*9));u+=(h*1-u)*g,p+=(h*.5-p)*g,d+=(h*.66-d)*g;const x=Math.min(1,Math.max(0,(.4-i[o])*8))*.7;return u+=(h*.42-u)*x,p+=(h*.66-p)*x,d+=(h*.4-d)*x,[Math.min(1,u),Math.min(1,p),Math.min(1,d),Math.min(1,Math.max(0,n[o]*.8+l*.2-c*.6))]})}function Fb(t){const n=mi(256,4,4,113),i=mi(256,64,2,127);return Ba(t,256,(r,s,a)=>{const o=r/256,l=Math.exp(-Math.pow((o-.5)*16,2)),c=.5+.5*Math.sin(o*Math.PI*2*9+Math.sin(s/256*Math.PI*4)*1.4+n[a]*5),h=.55+c*.16+l*.3+(n[a]-.5)*.5+(i[a]-.5)*.14;return[Math.min(1,h),Math.min(1,h*.98),Math.min(1,h*.8),Math.min(1,c*.5+l*.5)]})}function ll(t){const i=Is(131),r=Array.from({length:16*16*2},()=>.25+i()*.5),s=mi(256,4,3,137);return Ba(t,256,(a,o,l)=>{const c=a/256*16,h=o/256*16;let u=9;for(let g=-1;g<=1;g+=1)for(let x=-1;x<=1;x+=1){const v=Math.floor(c)+x,f=Math.floor(h)+g,m=((f+16)%16*16+(v+16)%16)*2;u=Math.min(u,Math.hypot(v+r[m]-c,f+r[m+1]-h))}const p=u<.2?.25:Math.max(0,1-u*1.1),d=.55+p*.4+(s[l]-.5)*.5;return[Math.min(1,d),Math.min(1,d),Math.min(1,d),Math.min(1,p)]})}function Ob(t){const n=mi(256,8,3,151),i=mi(256,16,3,163);return Ba(t,256,(r,s,a)=>{const o=Math.max(0,1-Math.abs(n[a]-.5)*14),l=Math.min(1,Math.max(0,(i[a]-.58)*10)),c=Math.min(1,o*.75+l),h=.75+(i[a]-.5)*.6;return[(.17+c*.62)*h,(.15+c*.5)*h,(.08+c*.12)*h,.35+c*.4+(i[a]-.5)*.3]})}function hM(t,e,n,i){const s=mi(256,8,3,i);return Ba(t,256,(a,o,l)=>{const c=Math.pow(.5+.5*Math.cos(o/256*Math.PI*2*e),3),h=Math.pow(.5+.5*Math.cos(a/256*Math.PI*2*n),4),u=Math.max(c,h*.7),p=.62+u*.3+(s[l]-.5)*.3;return[Math.min(1,p),Math.min(1,p),Math.min(1,p),Math.min(1,u)]})}function cl(t){const n=t.canvas2d(128,128),i=uu(n),r=i.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return r.addColorStop(0,"rgba(255, 255, 255, 1)"),r.addColorStop(.25,"rgba(255, 255, 255, 0.55)"),r.addColorStop(.6,"rgba(255, 255, 255, 0.13)"),r.addColorStop(1,"rgba(255, 255, 255, 0)"),i.fillStyle=r,i.fillRect(0,0,128,128),cu(n,!1,!0)}function zb(t){const e=t.canvas2d(64,256),n=uu(e),i=n.createImageData(64,256);for(let r=0;r<256;r+=1)for(let s=0;s<64;s+=1){const a=Math.pow(Math.sin(s/63*Math.PI),2),o=Math.pow(1-r/255,.8)*Math.min(1,r/40),l=(r*64+s)*4;i.data[l]=255,i.data[l+1]=255,i.data[l+2]=255,i.data[l+3]=a*o*255}return n.putImageData(i,0,0),cu(e,!1,!0)}const Pi={uTime:{value:0},uCurrent:{value:new Te(.2,.1)},uDiver:{value:new W},uEye:{value:new W(0,30,20)},uCaustic:{value:1},uTurn:{value:0}},kb=5,Bb=`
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
`;function Ft(t,e){const n=e.sway??0,i=e.caustic??.8,r=e.glow??0,s=e.cutaway===!0;return t.customProgramCacheKey=()=>`water ${n} ${i} ${r} ${s}`,t.onBeforeCompile=a=>{a.uniforms.uTime=Pi.uTime,a.uniforms.uCurrent=Pi.uCurrent,a.uniforms.uDiver=Pi.uDiver,a.uniforms.uEye=Pi.uEye,a.uniforms.uCaustic=Pi.uCaustic,a.uniforms.uTurn=Pi.uTurn;const o=n>0?`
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
`:"";a.vertexShader=`uniform float uTime;
uniform vec2 uCurrent;
uniform vec3 uDiver;
varying vec3 vWater;
varying float vUp;
varying float vGlow;
${r>0?`attribute float aGlow;
`:""}${a.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
${o}
  vec4 inWater = vec4(transformed, 1.0);
  vec3 upward = objectNormal;
  #ifdef USE_INSTANCING
    inWater = instanceMatrix * inWater;
    upward = mat3(instanceMatrix) * upward;
  #endif
  vWater = (modelMatrix * inWater).xyz;
  vUp = normalize(mat3(modelMatrix) * upward).y;
  vGlow = ${r>0?"aGlow":"0.0"};`),a.fragmentShader=`${Bb}${a.fragmentShader}`.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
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
  outgoingLight = min(outgoingLight, vec3(${kb.toFixed(1)}));
#include <opaque_fragment>`)},t}const Wh=2902627,ic=16742972,Wg=16762428,$s=1712940,Hb=14263361;function Gb(t){const e=hM(t,22,22,201),n=Ft(new At({map:e.map,bumpMap:e.bump,bumpScale:.6,vertexColors:!0,roughness:.5,metalness:.12}),{caustic:.5}),i=new Jt,r=new Jt;i.add(r);const s=(_,M)=>{const R=new dt(_,n);return R.castShadow=!0,R.receiveShadow=!0,M.add(R),R},a=new dn(.36,20,14);a.translate(0,.08,.98);const o=new gs(.29,.07,8,20);o.translate(0,.03,.72);const l=new gs(.36,.045,6,18,Math.PI);l.rotateY(Math.PI/2),l.translate(0,.09,.98);const c=_=>{const M=new sm(.17,.78,6,14);return M.rotateX(Math.PI/2),M.translate(_,.4,.05),M},h=_=>{const M=new gs(.4,.045,6,18);return M.scale(1,.8,1),M.translate(0,.1,_),M};s(ln([Xe(jt([de(0,0,-.62),de(0,0,-.35),de(0,.02,.1),de(0,.03,.5),de(0,.04,.76)],[.2,.28,.33,.38,.24],14,20,1),Wh),Xe(a,Hb),Xe(o,ic),Xe(l,ic),Xe(c(-.19),Wg),Xe(c(.19),Wg),Xe(h(.28),$s),Xe(h(-.16),$s),Xe(jt([de(-.19,.42,.56),de(-.42,.42,.75),de(-.34,.1,1.1),de(-.12,-.04,1.28)],[.04,.04,.04,.05],6,14),$s),Xe(jt([de(.19,.42,.56),de(.42,.42,.75),de(.34,.1,1.1),de(.12,-.04,1.28)],[.04,.04,.04,.05],6,14),$s)]),r);const u=Ft(new At({color:731696,emissive:5824720,emissiveIntensity:.5,roughness:.3,metalness:.3}),{caustic:.2}),p=new dt(new dn(.27,16,12),u);p.position.set(0,.06,1.13),r.add(p);const d=[-1,1].map(_=>{const M=new Jt;M.position.set(_*.17,0,-.55),s(ln([Xe(jt([de(0,0,.1),de(0,0,-.4),de(0,0,-.85)],[.17,.15,.1],10,9),Wh),Xe(new gs(.135,.035,6,14).translate(0,0,-.62),ic)]),M);const R=new Jt;R.position.z=-.85;const b=new Oa(.44,.045,1,6,1,6),C=b.getAttribute("position");for(let I=0;I<C.count;I+=1){const H=.5-C.getZ(I);C.setX(I,C.getX(I)*(.45+H*.75)),C.setY(I,C.getY(I)*(1.6-H)+Math.cos(C.getX(I)*22)*.02),C.setZ(I,-H*1.02+Math.abs(C.getX(I))*H*.18)}return b.computeVertexNormals(),s(ln([Xe(b,ic),Xe(new dn(.14,10,8).scale(.9,.8,1.5),$s)]),R),M.add(R),r.add(M),{hip:M,ankle:R}}),g=_=>ln([Xe(jt([de(0,0,0),de(_*.3,-.08,.14),de(_*.36,-.1,.52),de(_*.32,-.08,.72)],[.13,.11,.09,.07],9,12),Wh),Xe(new dn(.1,10,8).translate(_*.32,-.08,.78),$s)]),x=new Jt;x.position.set(-.3,.04,.48),s(g(-1),x);const v=new Jt;v.position.set(.3,.04,.48),s(g(1),v),r.add(x,v),s(Xe(jt([de(.34,-.1,-.55),de(.32,-.08,.8),de(.3,-.02,1.75),de(.22,.02,2.2),de(-.08,.04,2.4),de(-.36,.02,2.18),de(-.3,0,1.9),de(-.12,0,1.86)],[.045,.05,.05,.05,.05,.045,.04,.03],8,44),15259048),v);const f=Ft(new At({color:4207386,emissive:16768146,emissiveIntensity:2,roughness:.5}),{caustic:.2}),m=new dt(new dn(.17,16,12),f);m.position.set(-.06,0,2.1),v.add(m);const y=new cm(16767392,26,18,1.5);y.position.set(0,.5,2.9),i.add(y);let S=0,E=0,w=0;return{group:i,lampAt:m,light:y,update(_,M){const R=M.kicking?2.4:.35+M.speed;S+=_*(3+R*6),d.forEach((I,H)=>{const L=Math.sin(S+H*Math.PI);I.hip.rotation.x=L*(.12+R*.16),I.ankle.rotation.x=Math.cos(S+H*Math.PI)*(.2+R*.2)}),E+=(Math.max(-.6,Math.min(.6,-M.turning*.16))-E)*Math.min(1,_*6);const b=1-Math.min(1,M.speed*1.6);w+=(-.42*b-w)*Math.min(1,_*3),r.rotation.set(w+Math.sin(M.clock*1.3)*.03,0,E+M.hurt*Math.sin(M.clock*40)*.25),r.position.y=Math.sin(M.clock*1.6)*.08,x.rotation.set(.15+Math.sin(S*.5)*.12*R,-.25-M.speed*.9,0);const C=M.calling?-.32+Math.sin(M.clock*6)*.05:0;v.rotation.x+=(C-v.rotation.x)*Math.min(1,_*9),v.rotation.y=M.calling?Math.sin(M.clock*3)*.12:0,f.emissiveIntensity=.35+M.lamp*1.9+M.flash*10+(M.calling?.6+Math.sin(M.clock*12)*.4:0),y.intensity=12+M.lamp*16+M.flash*320,y.distance=18+M.flash*12,u.emissiveIntensity=.5+M.hurt}}}function Vb(t,e,n){const i=ll(t),r=Ft(new At({map:i.map,bumpMap:i.bump,bumpScale:1.2,color:13085064,vertexColors:!0,roughness:.7}),{caustic:.6}),s=cl(t),a=ln([Xe(jt([de(0,-.4,0),de(.05,.9,.02),de(-.04,2.1,0),de(.12,2.75,0),de(.46,2.86,0),de(.6,2.55,0)],[.13,.1,.085,.075,.06,.035],8,30),16777215),...[0,1,2,3].map(p=>{const d=p/4*Math.PI*2,g=Math.sin(d),x=Math.cos(d);return Xe(jt([de(.6,2.52,0),de(.6+g*.36,2.28,x*.36),de(.6+g*.3,1.94,x*.3),de(.6,1.8,0)],[.035,.03,.03,.04],5,10),16758688)}),...[0,1,2,3,4].map(p=>Xe(new Du(.24,1).scale(1,.7,1).translate(Math.sin(p*1.26)*.28,.02,Math.cos(p*1.26)*.28),11051696))]),o=new al(.975,1,96).rotateX(-Math.PI/2),l=new _i($r*1.15,48).rotateX(-Math.PI/2),c=new dn(.26,16,12),h=Array.from({length:n},()=>{const p=new Jt,d=new dt(a,r);d.castShadow=!0,d.receiveShadow=!0;const g=Ft(new At({map:i.map,color:5588002,emissive:16766874,emissiveIntensity:3,roughness:.4}),{caustic:.2}),x=new dt(c,g);x.position.set(.6,2.16,0);const v=(w,_)=>new $n({map:w,color:_,transparent:!0,opacity:0,blending:Yn,depthWrite:!1}),f=v(s,16763262),m=new dt(l,f);m.position.y=.3;const y=v(null,16769192),S=new dt(o,y);S.position.y=.5,p.add(d,x,m,S),p.traverse(w=>{w.frustumCulled=!1}),e.add(p);const E=new cm(16765077,0,17,1.5);return e.add(E),{group:p,post:d,flame:g,poolMaterial:f,ring:S,ringMaterial:y,light:E,shown:0}});let u=3;return{update(p,d,g){u-=1,h.forEach((x,v)=>{const f=g[v],m=f.left>0;if(x.shown+=((m?1:0)-x.shown)*Math.min(1,p*(m?7:3)),x.group.visible=x.shown>.02,!x.group.visible){x.light.intensity=0,x.group.visible=u>0,x.group.position.y=-60;return}const y=kn(f.x,f.z);x.group.position.set(f.x,y,f.z);const S=m?1+Math.exp(-f.age*5)*Math.cos(f.age*16)*-1:x.shown;x.post.scale.set(1,Math.max(.02,S),1);const E=m?Math.min(1,.35+f.left/6):0,w=1-Math.min(.55,f.smothered*.25)*(.5+.5*Math.sin(d*21+Math.sin(d*13)*2)),_=x.shown*E*w;x.flame.emissiveIntensity=.3+_*3.4,x.poolMaterial.opacity=_*.2,x.ring.scale.setScalar($r*Math.min(1,.2+f.age*2.4)),x.ringMaterial.opacity=x.shown*(.2+.5*(f.left/dm))*w,x.light.position.set(f.x+.6,y+2.9,f.z),x.light.intensity=_*13})}}}const Pc=12,Wb=1.7,Xb=1.9,Xg=19,Xh=8;class Yb{constructor(){this.jellies=Array.from({length:Pc},(e,n)=>({x:0,z:0,vx:0,vz:0,here:!1,wait:0,phase:n*1.7,shown:0,stir:0})),this.wanted=0,this.lureX=0,this.lureZ=0,this.lureLeft=0}reset(){this.wanted=0,this.lureLeft=0;for(const e of this.jellies)e.here=!1,e.wait=0,e.shown=0,e.stir=0}get count(){return this.jellies.filter(e=>e.here).length}lure(e,n){this.lureX=e,this.lureZ=n,this.lureLeft=4.5}shove(e,n,i,r){let s=0;for(const a of this.jellies){if(!a.here)continue;const o=Math.hypot(a.x-e,a.z-n)||.01;o>i||(a.vx=(a.x-e)/o*r,a.vz=(a.z-n)/o*r,a.stir<.5&&(s+=1),a.stir=1)}return s}burst(e){e.here=!1,e.shown=0,e.wait=11}arrive(e,n,i){const s=(Math.hypot(n,i)>6?Math.atan2(-n,-i):Math.random()*Math.PI*2)+(Math.random()-.5)*3.6;e.x=Math.sin(s)*(Nr-1),e.z=Math.cos(s)*(Nr-1),e.vx=-Math.sin(s),e.vz=-Math.cos(s),e.here=!0,e.shown=0}step(e,n,i,r,s){this.lureLeft=Math.max(0,this.lureLeft-e),this.jellies.forEach((a,o)=>{if(!a.here){if(o>=this.wanted)return;a.wait-=e,a.wait<=0&&this.arrive(a,i.x,i.z);return}a.shown=Math.min(1,a.shown+e*.6),a.stir=Math.max(0,a.stir-e*1.4);const l=Math.hypot(a.x,a.z)||1;let c=Math.sin(n*.13+a.phase*2.1)*.95-a.x/l*Math.max(0,l-33)*.14,h=Math.cos(n*.11+a.phase*1.3)*.95-a.z/l*Math.max(0,l-33)*.14,u=Xg,p=0,d=0,g=0;for(const f of s){if(f.left<=0)continue;const m=Math.hypot(f.x-a.x,f.z-a.z);m<u&&(u=m,p=f.x,d=f.z,g=1.5)}if(this.lureLeft>0){const f=Math.hypot(this.lureX-a.x,this.lureZ-a.z);f<Xg&&(u=f,p=this.lureX,d=this.lureZ,g=2.1)}g>0&&u>.8&&(c=c*.3+(p-a.x)/u*g,h=h*.3+(d-a.z)/u*g);for(const f of this.jellies){if(f===a||!f.here)continue;const m=Math.hypot(a.x-f.x,a.z-f.z)||.01;m<Xh&&(c+=(a.x-f.x)/m*(Xh-m)*.32,h+=(a.z-f.z)/m*(Xh-m)*.32)}const x=Math.min(1,e*1.6);a.vx+=(c-a.vx)*x,a.vz+=(h-a.vz)*x,a.x+=(a.vx+r.x*.8)*e,a.z+=(a.vz+r.z*.8)*e;for(const f of Pt){const m=a.x-f.x,y=a.z-f.z,S=Math.hypot(m,y)||.01,E=Zt+3.2;S<E&&(a.x=f.x+m/S*E,a.z=f.z+y/S*E)}const v=Math.hypot(a.x,a.z);v>Nr&&(a.x*=Nr/v,a.z*=Nr/v)})}}function qb(){const t=[new Te(.5,.02),new Te(1.02,-.1),new Te(1.2,-.02),new Te(1.16,.2),new Te(.98,.46),new Te(.68,.66),new Te(.34,.76),new Te(.001,.79)],e=new sl(t,32),n=e.getAttribute("position");for(let o=0;o<n.count;o+=1){const l=Math.atan2(n.getX(o),n.getZ(o)),c=Math.max(0,1-n.getY(o)/.5),h=1+Math.sin(l*16)*.045*c;n.setXYZ(o,n.getX(o)*h,n.getY(o)+Math.sin(l*16)*.05*c,n.getZ(o)*h)}e.computeVertexNormals();const i=Xe(e,16777215,.5),r=i.getAttribute("position"),s=i.getAttribute("color"),a=i.getAttribute("aGlow");for(let o=0;o<r.count;o+=1){const l=Math.min(1,Math.hypot(r.getX(o),r.getZ(o))/1.2),c=Math.pow(.5+.5*Math.cos(Math.atan2(r.getX(o),r.getZ(o))*16),2),h=Math.pow(l,6),u=.3+c*.35*l+h*1.3;s.setXYZ(o,u*(1+h*.3),u*(.75+h*.5),u*1.15),a.setX(o,.35+c*.4*l+h*1.2)}return i}function $b(){const t=[];for(let e=0;e<4;e+=1){const n=new gs(.21,.075,6,14,Math.PI*1.5).rotateX(-Math.PI/2),i=e/4*Math.PI*2;n.rotateY(i+Math.PI*.25),n.translate(Math.sin(i)*.36,.44,Math.cos(i)*.36),t.push(Xe(n,16754402,2.2))}return ln(t)}function Kb(){const t=[];for(let e=0;e<4;e+=1){const n=e/4*Math.PI*2+.4,i=Math.sin(n),r=Math.cos(n);t.push(Xe(jt([de(i*.14,.2,r*.14),de(i*.34,-.35,r*.34),de(i*.16,-.85,r*.16),de(i*.34,-1.35,r*.34)],[.11,.15,.1,.015],5,12,.35),16765682,.7))}for(let e=0;e<14;e+=1){const n=e/14*Math.PI*2,i=1.1+e%3*.4,r=Math.sin(n),s=Math.cos(n);t.push(Xe(jt([de(r*1.1,0,s*1.1),de(r*1.42+s*.1,-i*.3,s*1.42-r*.1),de(r*1.62-s*.14,-i*.65,s*1.62+r*.14),de(r*1.95+s*.1,-i,s*1.95-r*.1)],[.036,.03,.02,.006],4,10),15127295,1.5))}return ln(t)}function Zb(t,e){const n=ll(t),i=Ft(new At({map:n.map,bumpMap:n.bump,bumpScale:.5,color:11832831,vertexColors:!0,roughness:.2,metalness:.05,transparent:!0,opacity:.55,side:Kt,depthWrite:!1}),{caustic:.35,glow:.9}),r=Ft(new At({map:n.map,bumpMap:n.bump,bumpScale:.8,color:14067455,vertexColors:!0,roughness:.45,side:Kt}),{caustic:.3,glow:1.1}),s=(y,S,E)=>{const w=new qr(y,S,Pc);return w.castShadow=E,w.frustumCulled=!1,e.add(w),w},a=s(Kb(),r,!1),o=s($b(),r,!1),l=s(qb(),i,!0);l.renderOrder=2;const c=cl(t),h=new qr(new _i(1,24).rotateX(-Math.PI/2),new $n({map:c,color:10120191,transparent:!0,opacity:.5,blending:Yn,depthWrite:!1}),Pc);h.frustumCulled=!1,e.add(h);const u=new qr(new al(.94,1,48).rotateX(-Math.PI/2),new $n({color:13214463,transparent:!0,opacity:.42,blending:Yn,depthWrite:!1}),Pc);u.frustumCulled=!1,e.add(u);let p=3;const d=new ft,g=new ai,x=new ai,v=new qn,f=de(0,0,0),m=de(1,1,1);return{update(y,S){p-=1;const E=p>0||S.some(w=>w.here);for(const w of[l,o,a,h,u])w.visible=E;if(E){S.forEach((w,_)=>{const M=w.here?w.shown*1.15:0,R=y*2.1+w.phase*3,b=Math.pow(.5+.5*Math.sin(R),3),C=Math.max(0,kn(w.x,w.z))+2.5+Math.sin(R-.9)*.22,I=w.stir*Math.sin(y*34+_)*.16;g.setFromEuler(v.set(w.vz*.09+I,y*.15+w.phase,-w.vx*.09+I)),f.set(w.x,C,w.z),m.set(M*(1.08-b*.24),M*(.92+b*.3),M*(1.08-b*.24)),l.setMatrixAt(_,d.compose(f,g,m)),o.setMatrixAt(_,d.compose(f,g,m));const H=Math.pow(.5+.5*Math.sin(R-.8),2);m.set(M*(1.05-H*.2),M*(.85+H*.35),M*(1.05-H*.2)),a.setMatrixAt(_,d.compose(f,g,m)),f.y=kn(w.x,w.z)+.24,m.setScalar(M*(3+b*.5+w.stir*1.5)),h.setMatrixAt(_,d.compose(f,x,m)),m.setScalar(M*1.55),u.setMatrixAt(_,d.compose(f,x,m))});for(const w of[l,o,a,h,u])w.instanceMatrix.needsUpdate=!0}}}}const Ai=56,Ks=12,fM=11,Qs=.2,Yg=Math.ceil((fM+2)/Qs),Qb=t=>(.5+Math.sin(Math.min(1,t*5)*Math.PI*.5)*.2)*Math.pow(1-t,.55)+.02;function Jb(t,e){const n=Ob(t),i=Ft(new At({map:n.map,bumpMap:n.bump,bumpScale:1.6,vertexColors:!0,roughness:.36,metalness:.08,side:Kt}),{caustic:.6}),r=Ks+1,s=Ai*r,a=new Float32Array((s+Ai*2)*3),o=new Float32Array((s+Ai*2)*2),l=new Float32Array((s+Ai*2)*3).fill(1),c=[];for(let U=0;U<Ai;U+=1){for(let z=0;z<=Ks;z+=1){const D=U*r+z;o[D*2]=z/Ks*2,o[D*2+1]=U/Ai*9,U<Ai-1&&z<Ks&&c.push(D,D+r,D+1,D+1,D+r,D+r+1)}for(let z=0;z<2;z+=1){const D=s+U*2+z;o[D*2]=z*.4,o[D*2+1]=U/Ai*9;const B=z===0?.6:1.5;l[D*3]=B,l[D*3+1]=B,l[D*3+2]=B*.6}if(U<Ai-1){const z=s+U*2;c.push(z,z+1,z+2,z+1,z+3,z+2)}}const h=new Rt,u=new Gt(a,3).setUsage(Ac);h.setAttribute("position",u),h.setAttribute("uv",new Gt(o,2)),h.setAttribute("color",new Gt(l,3)),h.setIndex(c);const p=new dt(h,i);p.castShadow=!0,p.receiveShadow=!0,p.frustumCulled=!1,e.add(p);const d=new Jt,g=(U,z)=>{const D=new dt(U,i);D.castShadow=!0,D.receiveShadow=!0,z.add(D)},x=(U,z,D,B)=>Xe(new Zo(.045,.2,5).rotateX(B?Math.PI:0).translate(U,z,D),16774880),v=new dn(.62,18,12,0,Math.PI*2,0,Math.PI*.62);v.scale(.86,.85,1.75),v.translate(0,0,.45);const f=[Xe(v,16777215)],m=[],y=new dn(.5,16,8,0,Math.PI*2,Math.PI*.5,Math.PI*.5);y.scale(.86,.6,1.75),y.translate(0,0,.7),m.push(Xe(y,14207120));const S=new _i(.42,14).rotateX(-Math.PI/2);S.scale(.86,1,1.75),S.translate(0,-.01,.7),m.push(Xe(S,12076378));for(let U=0;U<9;U+=1){const z=(U/8-.5)*2.5;f.push(x(Math.sin(z)*.4,-.14,.62+Math.cos(z)*.76,!0)),m.push(x(Math.sin(z)*.35,.07,.7+Math.cos(z)*.7,!1))}for(const U of[-1,1])f.push(Xe(new Zo(.05,.22,6).rotateX(.9).translate(U*.2,.2,1.42),15255648));g(ln(f),d);const E=new Jt;E.position.set(0,-.16,0),g(ln(m),E),d.add(E);const w=Ft(new At({color:2101248,emissive:16769082,emissiveIntensity:1.4,roughness:.45}),{caustic:.2});for(const U of[-1,1]){const z=new dt(new dn(.12,12,10),w);z.position.set(U*.36,.3,1),d.add(z)}e.add(d);const _=Array.from({length:Yg},()=>de(0,0,0)),M=de(0,0,0),R=de(0,0,0),b=de(0,0,0),C=de(0,0,0),I=de(0,0,0);let H=0,L=3;d.traverse(U=>{U.frustumCulled=!1});const V=(U,z)=>{const D=M.distanceTo(_[0]);if(U<=D)return z.copy(M).lerp(_[0],D>1e-4?U/D:0);const B=(U-D)/Qs,k=Math.min(Yg-2,Math.floor(B));return z.copy(_[k]).lerp(_[k+1],Math.min(1,B-k))},Z=U=>{M.set(U.x,U.y,U.z),_.forEach((z,D)=>z.set(U.x-Math.sin(U.heading)*Qs*(D+1),U.y,U.z-Math.cos(U.heading)*Qs*(D+1)))};return{reset:Z,update(U,z,D){for(Math.hypot(D.x-M.x,D.z-M.z)>3&&Z(D),M.set(D.x,M.y+(D.y-M.y)*Math.min(1,U*6),D.z);M.distanceTo(_[0])>Qs;){const j=_.pop();if(!j)break;j.copy(M).sub(_[0]).setLength(Qs).add(_[0]),_.unshift(j)}for(let j=0;j<Ai;j+=1){const ge=j/(Ai-1),$=ge*fM;V($,R),V($+.3,b),C.subVectors(R,b).setY(0),C.lengthSq()<1e-6&&C.set(Math.sin(D.heading),0,Math.cos(D.heading)),C.normalize(),I.set(C.z,0,-C.x);const ue=Math.sin($*1.15-z*(3+Math.abs(D.speed)*.9))*.6*Math.min(1,ge*2.4);R.addScaledVector(I,ue);const ve=Qb(ge);for(let Ye=0;Ye<=Ks;Ye+=1){const Fe=Ye/Ks*Math.PI*2,qe=(j*r+Ye)*3,Ke=Math.sin(Fe)*ve*.82;a[qe]=R.x+I.x*Ke,a[qe+1]=R.y+Math.cos(Fe)*ve,a[qe+2]=R.z+I.z*Ke}const oe=(s+j*2)*3,fe=.34*Math.sin(Math.PI*Math.min(1,.06+ge))+.05,Le=Math.sin($*2.2-z*6)*.14;a[oe]=R.x,a[oe+1]=R.y+ve*.9,a[oe+2]=R.z,a[oe+3]=R.x+I.x*Le,a[oe+4]=R.y+ve+fe,a[oe+5]=R.z+I.z*Le}u.needsUpdate=!0,h.computeVertexNormals(),d.position.copy(M),d.rotation.y=D.heading;const k=D.state==="rear"?.75:D.state==="strike"?.95:D.state==="carry"?.3:.1+Math.sin(z*1.4)*.05;H+=(k-H)*Math.min(1,U*12),E.rotation.x=H,d.rotation.x=-H*.4,w.emissiveIntensity=D.state==="rear"||D.state==="strike"?4.5:1.4,L-=1,p.visible=L>0||Math.hypot(D.x,D.z)<62&&D.state!=="rest",d.visible=p.visible}}}const dM=1.5,jb="system-ui, -apple-system, Segoe UI, sans-serif",pM="rgba(234, 250, 244, 0.96)",Hd="rgba(3, 22, 29, 0.72)",ua="#ff6b5e",e3="#c9a4ff",mM="#fff3dc",hu=Pt.map(t=>`#${t.color.toString(16).padStart(6,"0")}`),ht=new W;function t3(t){const e=t.getContext("2d");e&&e.clearRect(0,0,t.width,t.height)}function n3(t){const e=t.free,n=e.right-e.left,i=e.bottom-e.top,r=t.shape==="wide"?76:48,s=Math.max(24,Math.min(r,n*.2,i*.34)),a=t.shape==="wide"?20:10;return{x:e.right-a-s,y:e.top+a+s,r:s}}function Yh(t,e,n,i,r,s){if(s<.01)return;const a=t.createRadialGradient(e/2,n/2,Math.min(e,n)*i,e/2,n/2,Math.hypot(e,n)*.56);a.addColorStop(0,`rgba(${r}, 0)`),a.addColorStop(1,`rgba(${r}, ${s.toFixed(3)})`),t.fillStyle=a,t.fillRect(0,0,e,n)}function i3(t,e,n){const{x:i,y:r,r:s}=e,a=(s-5)/Nr,o=Math.cos(n.yaw),l=Math.sin(n.yaw),c=(d,g)=>i+(-d*o+g*l)*a,h=(d,g)=>r-(d*l+g*o)*a;t.fillStyle=Hd,t.beginPath(),t.arc(i,r,s,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(234, 250, 244, 0.3)",t.lineWidth=1.5,t.stroke(),t.fillStyle="rgba(122, 170, 84, 0.34)";for(const d of rr)t.beginPath(),t.arc(c(d.x,d.z),h(d.x,d.z),d.r*a,0,Math.PI*2),t.fill();const u=n.run;Pt.forEach((d,g)=>{const x=c(d.x,d.z),v=h(d.x,d.z),f=Math.max(5,s*.13);t.lineWidth=Math.max(2,s*.045),t.strokeStyle="rgba(234, 250, 244, 0.28)",t.beginPath(),t.arc(x,v,f,0,Math.PI*2),t.stroke(),t.strokeStyle=hu[g],t.beginPath(),t.arc(x,v,f,-Math.PI/2,-Math.PI/2+Math.PI*2*u.flock.inPen[g]/en),t.stroke(),t.fillStyle=hu[g],t.beginPath(),t.arc(x,v,f*(u.flock.inPen[g]>=en?.75:.32),0,Math.PI*2),t.fill()});for(const d of u.flock.horses)d.state!=="free"&&d.state!=="held"||(t.fillStyle=d.state==="held"?ua:"#ffe9b0",t.beginPath(),t.arc(c(d.x,d.z),h(d.x,d.z),Math.max(1.6,s*.032),0,Math.PI*2),t.fill());const p=(d,g,x,v,f)=>{t.save(),t.translate(c(d,g),h(d,g)),t.rotate(n.yaw-x),t.fillStyle=f,t.beginPath(),t.moveTo(0,-v),t.lineTo(v*.72,v*.8),t.lineTo(0,v*.4),t.lineTo(-v*.72,v*.8),t.closePath(),t.fill(),t.restore()};for(const d of u.lanterns.all)d.left<=0||(t.strokeStyle="#ffd795",t.lineWidth=1.5,t.beginPath(),t.arc(c(d.x,d.z),h(d.x,d.z),$r*a,0,Math.PI*2),t.stroke());for(const d of u.clams.all){if(!d.pearl)continue;const g=c(d.x,d.z),x=h(d.x,d.z),v=Math.max(3.4,s*.062);t.fillStyle=mM,t.beginPath(),t.moveTo(g,x-v),t.lineTo(g+v,x),t.lineTo(g,x+v),t.lineTo(g-v,x),t.closePath(),t.fill()}t.strokeStyle=e3,t.lineWidth=1.5;for(const d of u.bloom.jellies){if(!d.here)continue;const g=Math.max(2,s*.036);t.strokeRect(c(d.x,d.z)-g,h(d.x,d.z)-g,g*2,g*2)}for(const d of u.eels){if(!d.out)continue;const g=s*.075*(n.reducedMotion?1:1+Math.sin(n.time*8)*.15),x=c(d.x,d.z),v=h(d.x,d.z);t.strokeStyle=ua,t.lineWidth=Math.max(2,s*.05),t.beginPath(),t.moveTo(x-g,v-g),t.lineTo(x+g,v+g),t.moveTo(x+g,v-g),t.lineTo(x-g,v+g),t.stroke()}p(u.x,u.z,u.heading,Math.max(5,s*.11),pM)}function r3(t,e,n){const i=t.getContext("2d");if(!i)return;const r=t.width,s=t.height;i.clearRect(0,0,r,s);const a=n.run;Yh(i,r,s,.4,"1, 12, 18",.55);const o=n.reducedMotion?.8:.75+.25*Math.sin(n.time*5);Yh(i,r,s,.35,"120, 40, 110",n.turn*.42*o),Yh(i,r,s,.3,"200, 40, 30",Math.min(.7,Math.max(0,.5-a.health)*.8*o+(n.reducedMotion?0:n.hurt*.5)));const l=n3(e),c=e.free,h=(d,g,x)=>(ht.set(d,g,x).project(n.camera),ht.z>1||ht.z<-1?!1:(ht.x=(ht.x*.5+.5)*r,ht.y=(.5-ht.y*.5)*s,!0)),u=(d,g,x,v)=>d-x>c.left+6&&d+x<c.right-6&&g-v>c.top+6&&g+v<c.bottom-6&&!(d+x>l.x-l.r-6&&g-v<l.y+l.r+6);i.textAlign="center",i.textBaseline="middle",i.font=`700 14px ${jb}`,Pt.forEach((d,g)=>{if(!h(d.x,5,d.z)||!u(ht.x,ht.y,34,14))return;const x=a.flock.inPen[g],v=x>=en?"Full":`${x} of ${en}`;i.fillStyle=Hd,i.beginPath(),i.roundRect(ht.x-34,ht.y-13,68,26,13),i.fill(),i.fillStyle=hu[g],i.beginPath(),i.arc(ht.x-22,ht.y,4,0,Math.PI*2),i.fill(),i.fillStyle=pM,i.fillText(v,ht.x+7,ht.y+.5)});const p=d=>{const g=a.flock.horses[d.state==="carry"?d.held:d.target];if(g&&d.out&&(d.hunting||d.state==="carry")&&h(g.x,2,g.z)&&u(ht.x,ht.y-20,18,34)){const x=d.state!=="seek",v=n.reducedMotion||!x?1:1+Math.sin(n.time*14)*.12;i.strokeStyle=ua,i.globalAlpha=x?1:.65,i.lineWidth=x?3:2,i.beginPath(),i.arc(ht.x,ht.y,20*v,0,Math.PI*2),i.stroke(),i.globalAlpha=1,x&&(i.fillStyle=ua,i.beginPath(),i.arc(ht.x,ht.y-34,11,0,Math.PI*2),i.fill(),i.fillStyle="#1c0504",i.fillText("!",ht.x,ht.y-33))}};for(const d of a.eels)p(d);if(h(a.x,n.diverY,a.z)){const d=ht.x,g=ht.y,x=(v,f,m,y)=>{const S=v-a.x,E=f-a.z,w=-S*Math.cos(n.yaw)+E*Math.sin(n.yaw),_=S*Math.sin(n.yaw)+E*Math.cos(n.yaw),M=Math.atan2(-_*.84,w),R=Math.min(r,s)*.13+14;i.save(),i.translate(d+Math.cos(M)*R,g+Math.sin(M)*R),i.rotate(M),i.fillStyle=m,i.strokeStyle="rgba(2, 16, 22, 0.8)",i.lineWidth=2,i.beginPath(),i.moveTo(y,0),i.lineTo(-y*.7,-y*.75),i.lineTo(-y*.3,0),i.lineTo(-y*.7,y*.75),i.closePath(),i.stroke(),i.fill(),i.restore()};if(a.flock.following>0){let v=1/0,f=-1;Pt.forEach((m,y)=>{const S=Math.hypot(m.x-a.x,m.z-a.z);a.flock.inPen[y]<en&&S<v&&(v=S,f=y)}),f>=0&&v>9&&x(Pt[f].x,Pt[f].z,hu[f],13)}for(const v of a.eels)v.out&&(v.hunting||v.state==="carry")&&Math.hypot(v.x-a.x,v.z-a.z)>7&&x(v.x,v.z,ua,11);if(a.calling||a.flock.following>0){const f=g+Math.min(r,s)*.13;i.fillStyle=Hd,i.beginPath(),i.roundRect(d-xa*7-3,f-9,xa*14+6,18,9),i.fill();for(let m=0;m<xa;m+=1)i.beginPath(),i.arc(d+(-2+m)*14,f,4,0,Math.PI*2),i.fillStyle="#ffe9b0",i.strokeStyle="rgba(234, 250, 244, 0.5)",i.lineWidth=1.2,m<a.flock.following?i.fill():i.stroke()}for(const v of a.clams.all)v.prise<=0||!h(v.x,1.4,v.z)||(i.lineWidth=4,i.strokeStyle="rgba(234, 250, 244, 0.25)",i.beginPath(),i.arc(ht.x,ht.y,34,0,Math.PI*2),i.stroke(),i.strokeStyle=v.shudder?ua:mM,i.beginPath(),i.arc(ht.x,ht.y,34,-Math.PI/2,-Math.PI/2+Math.PI*2*v.prise),i.stroke());if(a.surge.phase!=="calm"){const v=-a.surge.x*Math.cos(n.yaw)+a.surge.z*Math.sin(n.yaw),f=a.surge.x*Math.sin(n.yaw)+a.surge.z*Math.cos(n.yaw),m=Math.atan2(-f,v),y=Math.min(r,s)*.13+44,S=a.surge.phase==="run";i.save(),i.translate(d,g),i.rotate(m),i.lineCap="round",i.lineJoin="round";for(let E=0;E<3;E+=1){const w=n.reducedMotion?0:n.time*(S?2.4:1.1)%1,_=y+(E+w)*15-15;i.globalAlpha=(S?1:.75)*(n.reducedMotion?1:Math.sin(Math.PI*Math.min(1,(E+w)/3)));for(const[M,R]of[["rgba(2, 16, 22, 0.8)",8],["#a9f1ff",4]])i.strokeStyle=M,i.lineWidth=R,i.beginPath(),i.moveTo(_-7,-13),i.lineTo(_+4,0),i.lineTo(_-7,13),i.stroke()}i.restore()}}i.textAlign="center",i.lineJoin="round";for(const d of n.popups){const g=d.age/dM;if(!h(d.x,d.y+(n.reducedMotion?1:g*2.4),d.z))continue;const x=i.measureText(d.text).width/2+4;u(ht.x,ht.y,x,10)&&(i.globalAlpha=Math.min(1,(1-g)*3),i.strokeStyle="rgba(2, 16, 22, 0.9)",i.lineWidth=5,i.strokeText(d.text,ht.x,ht.y),i.fillStyle=d.tone==="good"?"#ffe9b0":"#ffb3ab",i.fillText(d.text,ht.x,ht.y))}i.globalAlpha=1,i3(i,l,n)}const s3=`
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
}`,a3=`
varying vec4 vColor;
void main() {
  vec2 p = gl_PointCoord - 0.5;
  float d = length(p) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  gl_FragColor = vec4(vColor.rgb * a * a * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,ha=class ha{constructor(e){this.count=0,this.geometry=new Rt,this.uniforms={uScale:{value:600}},this.capacity=e,this.data=new Float32Array(e*ha.STRIDE),this.positions=new Float32Array(e*3),this.colors=new Float32Array(e*4),this.sizes=new Float32Array(e),this.geometry.setAttribute("position",new Gt(this.positions,3).setUsage(Ac)),this.geometry.setAttribute("aColor",new Gt(this.colors,4).setUsage(Ac)),this.geometry.setAttribute("aSize",new Gt(this.sizes,1).setUsage(Ac));const n=new Gn({vertexShader:s3,fragmentShader:a3,uniforms:this.uniforms,blending:Yn,depthWrite:!1,transparent:!0});this.points=new Vx(this.geometry,n),this.points.frustumCulled=!1,this.points.renderOrder=5,this.geometry.setDrawRange(0,0)}emit(e){if(this.count>=this.capacity)return;const n=this.count*ha.STRIDE,i=this.data;i[n]=e.x,i[n+1]=e.y,i[n+2]=e.z,i[n+3]=e.vx,i[n+4]=e.vy,i[n+5]=e.vz,i[n+6]=e.life,i[n+7]=e.life,i[n+8]=e.size,i[n+9]=e.r,i[n+10]=e.g,i[n+11]=e.b,i[n+12]=e.lift??0,i[n+13]=e.drag??0,this.count+=1}burst(e,n,i,r,s,a,o,l,c,h,u=0){for(let p=0;p<r;p+=1){const d=Math.random()*Math.PI*2,g=Math.random()*2-1,x=Math.sqrt(1-g*g),v=s*(.35+Math.random()*.65);this.emit({x:e,y:n,z:i,vx:Math.cos(d)*x*v,vy:g*v*.6+s*.2,vz:Math.sin(d)*x*v,life:a*(.5+Math.random()*.5),size:o*(.6+Math.random()*.8),r:l,g:c,b:h,lift:u,drag:1.6})}}clear(){this.count=0,this.geometry.setDrawRange(0,0)}update(e,n,i){const r=this.data,s=ha.STRIDE;let a=0;for(;a<this.count;){const o=a*s;if(r[o+6]-=e,r[o+6]<=0){this.count-=1;const u=this.count*s;if(u!==o)for(let p=0;p<s;p+=1)r[o+p]=r[u+p];continue}const l=Math.max(0,1-r[o+13]*e);r[o+3]*=l,r[o+4]=r[o+4]*l+r[o+12]*e,r[o+5]*=l,r[o]+=r[o+3]*e,r[o+1]+=r[o+4]*e,r[o+2]+=r[o+5]*e;const c=r[o+6]/r[o+7],h=Math.min(1,c*2.5)*Math.min(1,(1-c)*8);this.positions[a*3]=r[o],this.positions[a*3+1]=r[o+1],this.positions[a*3+2]=r[o+2],this.colors[a*4]=r[o+9],this.colors[a*4+1]=r[o+10],this.colors[a*4+2]=r[o+11],this.colors[a*4+3]=h,this.sizes[a]=r[o+8]*(.6+.4*c),a+=1}this.geometry.setDrawRange(0,this.count),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aColor.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.uniforms.uScale.value=n/(2*Math.tan(i*Math.PI/360))}};ha.STRIDE=14;let Gd=ha;function o3(t,e,n){const i=ll(t),r=Ft(new At({map:i.map,bumpMap:i.bump,bumpScale:.8,color:15787725,vertexColors:!0,roughness:.55}),{caustic:.6}),s=cl(t),a=Bd(4,2,.6,sr),o=[],l=[],c=15;for(let g=0;g<=c;g+=1){const x=Cr+.05+g/c*(Math.PI*2-Cr*2-.1),v=Math.sin(x),f=Math.cos(x),m=g===0||g===c,y=m?4.4:2.7+Math.sin(g*2.1)*.35,S=(E,w)=>de(v*E,w,f*E);o.push(Xe(jt([S(Zt,-.3),S(Zt+.65,y*.4),S(Zt+.55,y*.75),S(Zt-.25,y)],m?[.32,.3,.22,.08]:[.2,.19,.14,.05],7,12),16777215))}for(let g=0;g<34;g+=1){const x=Cr+.02+g/33*(Math.PI*2-Cr*2-.04),v=Zt+Math.sin(g*5.3)*.12,f=.52+Math.abs(Math.sin(g*3.1))*.22;l.push(new ft().compose(de(Math.sin(x)*v,.12,Math.cos(x)*v),new ai().setFromAxisAngle(de(0,1,0),g),de(f,f*.85,f)))}const h=ln(o),u=new dn(.42,16,7,0,Math.PI*2,0,Math.PI/2),p=u.getAttribute("position");for(let g=0;g<p.count;g+=1){const x=1+Math.sin(Math.atan2(p.getX(g),p.getZ(g))*8)*.07;p.setXYZ(g,p.getX(g)*x,p.getY(g)*.55,p.getZ(g)*x)}u.computeVertexNormals();const d=Pt.map(g=>{const x=new Jt;x.position.set(g.x,0,g.z),x.rotation.y=g.gate;const v=new De(g.color),f=new dt(h,r);f.castShadow=!0,f.receiveShadow=!0;const m=new qr(a,n.rockMaterial,l.length);l.forEach((L,V)=>{m.setMatrixAt(V,L),m.setColorAt(V,new De(12893384))}),m.castShadow=!0,m.receiveShadow=!0,x.add(f,m);const y=[];for(let L=0;L<en;L+=1){const V=Math.PI+(L-(en-1)/2)/(en-1)*3.5,Z=Ft(new At({map:i.map,bumpMap:i.bump,color:10130572,emissive:v,emissiveIntensity:0,roughness:.45}),{caustic:.5}),U=new dt(u,Z);U.position.set(Math.sin(V)*3.9,.02,Math.cos(V)*3.9),U.rotation.y=V,U.receiveShadow=!0,y.push(Z),x.add(U)}const S=new $n({map:s,color:v,transparent:!0,opacity:.2,blending:Yn,depthWrite:!1}),E=new dt(new _i(Zt+2,40).rotateX(-Math.PI/2),S);E.position.y=.12;const w=new $n({map:s,color:v,transparent:!0,opacity:.3,blending:Yn,depthWrite:!1}),_=new dt(new Rs(5.6,8).rotateX(-Math.PI/2),w);_.position.set(0,.6,Zt+2);const M=[],R=Math.sin(Cr)*Zt,b=Math.cos(Cr)*Zt;for(let L=0;L<4;L+=1)M.push(Xe(jt([de(-R,.6+L*.75,b),de(0,.35+L*.75,b+.5),de(R,.6+L*.75,b)],[.05,.05,.05],5,10),16777215));const C=Ft(new At({color:2236962,emissive:v,emissiveIntensity:2.4,roughness:.5}),{caustic:.2}),I=new dt(ln(M),C);I.visible=!1;const H=new cm(v,14,15,1.7);return H.position.set(0,2.6,0),x.add(E,_,I,H),e.add(x),{lamps:y,poolMaterial:S,pathMaterial:w,gate:I,light:H,shine:0,closed:0}});return{update(g,x,v){d.forEach((f,m)=>{const y=v[m]??0,S=y>=en;f.lamps.forEach((w,_)=>{const M=_<y?1.7+Math.sin(x*2+_)*.25:.05;w.emissiveIntensity+=(M-w.emissiveIntensity)*Math.min(1,g*5)});const E=.35+y/en*.65;f.shine+=(E-f.shine)*Math.min(1,g*3),f.closed+=((S?1:0)-f.closed)*Math.min(1,g*3),f.light.intensity=12+f.shine*34,f.poolMaterial.opacity=.1+f.shine*.24,f.pathMaterial.opacity=(.24+Math.sin(x*2.2+m)*.09)*(1-f.closed),f.gate.visible=f.closed>.02,f.gate.scale.y=Math.max(.02,f.closed)})}}}const qh=new De(405565),l3=new De(2824246);function c3(t){const e=new im,n=new dn(20,24,16),i=n.getAttribute("position"),r=new Float32Array(i.count*3);for(let c=0;c<i.count;c+=1){const h=Math.min(1,Math.max(0,i.getY(c)/40+.5));r[c*3]=.03+h*h*.25,r[c*3+1]=.08+h*h*.95,r[c*3+2]=.1+h*h*1.05}n.setAttribute("color",new Gt(r,3)),e.add(new dt(n,new $n({side:Nn,vertexColors:!0})));const s=new $n;s.color.setRGB(7,11,10);const a=new dt(new dn(2.6,12,8),s);a.position.set(-5,15,6),e.add(a);const o=new Jo(t.renderer),l=o.fromScene(e,.05).texture;return o.dispose(),l}function io(t,e,n,i,r,s){const a=new qr(e,n,i.length);return i.forEach((o,l)=>a.setMatrixAt(l,o)),r.forEach((o,l)=>a.setColorAt(l,o)),a.castShadow=s,a.receiveShadow=!0,a.frustumCulled=!1,t.add(a),a}const u3=new ai,h3=new W(0,1,0),ro=(t,e,n,i,r,s=r,a=r)=>new ft().compose(de(t,e,n),u3.setFromAxisAngle(h3,i).clone(),de(r,s,a));function fu(t,e,n,i,r,s,a,o=5){const l=[],c=[],h=[];for(let p=0;p<=o;p+=1){const d=p/o,g=n*d,x=t.y+s*d-r*d*d+Math.sin(d*9+e*3)*.05*d,v=i*Math.pow(Math.sin(Math.PI*Math.min(1,.1+d*.9)),.7)*.5+.012,f=Math.sin(d*13+e)*.07;for(const m of[-1,1])l.push(t.x+Math.sin(e)*g+Math.cos(e)*v*m,x+f*m,t.z+Math.cos(e)*g-Math.sin(e)*v*m),c.push(m*.5+.5,d*n*.5)}for(let p=0;p<o;p+=1){const d=p*2;h.push(d,d+1,d+2,d+1,d+3,d+2)}const u=new Rt;return u.setAttribute("position",new nt(l,3)),u.setAttribute("uv",new nt(c,2)),u.setIndex(h),u.computeVertexNormals(),Xe(u,a)}const Lc=6;function f3(t){const e=Is(t),n=[],i=[];for(let a=0;a<=5;a+=1)i.push(de(Math.sin(a*1.3+t)*.12*a*.4,a/5*Lc,Math.cos(a*1.1+t)*.12*a*.4));n.push(Xe(jt(i,[.1,.07,.06,.05,.035,.02],4,7),10127940));const r=[9676095,11049532,8165957,11904328],s=12;for(let a=0;a<s;a+=1){const o=.12+a/s*.86,l=de(Math.sin(o*6.5+t)*.24*o,o*Lc,Math.cos(o*5.5+t)*.24*o),c=a*2.4+e()*.6;if(n.push(fu(l,c,1.35+e()*.8,.42+e()*.14,.9+e()*.5,.45,r[a%4],4)),a%2===0){const h=new lm(.1,0);h.translate(l.x+Math.sin(c)*.16,l.y+.05,l.z+Math.cos(c)*.16),n.push(Xe(h,13218908))}}for(let a=0;a<5;a+=1)n.push(fu(de(0,Lc*.985,0),a*1.26+e(),2+e()*.9,.5,.35,.18,r[(a+1)%4],5));return ln(n)}function d3(t){const e=Is(t),n=[],i=(r,s,a,o,l)=>{const c=r.clone().addScaledVector(s,a*.55).add(de((e()-.5)*.1,0,(e()-.5)*.1)),h=r.clone().addScaledVector(s,a);if(n.push(Xe(jt([r,c,h],[o,o*.85,o*.6],5,4),l===0?16777215:14207172)),l!==0)for(let u=0;u<3;u+=1){const p=u/3*Math.PI*2+e()*1.4;i(h,de(Math.sin(p)*.75,.8+e()*.4,Math.cos(p)*.75).normalize(),a*.72,o*.66,l-1)}};return i(de(0,-.1,0),de(0,1,0),.42,.13,2),ln(n)}function p3(t){const e=Is(t),n=[];for(let i=0;i<7;i+=1){const r=.6+e()*.9,s=.13+e()*.08,a=[new Te(s*.7,0),new Te(s,r*.5),new Te(s*1.25,r),new Te(s*.95,r*1.02),new Te(s*.7,r*.7),new Te(.01,r*.6)],o=new sl(a,9),l=i*.9;o.rotateZ((e()-.5)*.4),o.translate(Math.sin(l)*.35,0,Math.cos(l)*.35),n.push(Xe(o,16777215))}return ln(n)}function m3(){const t=[new Te(.18,0),new Te(.14,.4),new Te(.5,.62),new Te(1.1,.74),new Te(1.18,.8),new Te(.9,.84),new Te(.01,.78)],e=new sl(t,18),n=e.getAttribute("position");for(let i=0;i<n.count;i+=1){const r=Math.atan2(n.getX(i),n.getZ(i)),s=1+Math.sin(r*5)*.09+Math.sin(r*3+1)*.1;n.setX(i,n.getX(i)*s),n.setZ(i,n.getZ(i)*s)}return e.computeVertexNormals(),Xe(e,16777215)}function g3(){const t=Xe(jt([de(0,0,-.3),de(0,.01,-.1),de(0,0,.12),de(0,0,.3)],[.02,.09,.1,.02],6,8,.5),16777215),e=fu(de(0,0,-.27),Math.PI,.2,.22,0,0,14739711,2);return e.rotateZ(Math.PI/2),ln([t,e])}function v3(t,e){const n=Is(2024),i=t.quality==="low"?.5:t.quality==="medium"?.8:1,r=new nm(qh.getHex(),.0135);e.fog=r;const s=qh.clone();e.background=s;const a=new Kx(9430762,1849914,.85);e.add(a);const o=new Ud(13959154,3);o.castShadow=!0;const l=t.quality==="high"?2048:1024;o.shadow.mapSize.set(l,l),o.shadow.camera.left=-30,o.shadow.camera.right=30,o.shadow.camera.top=30,o.shadow.camera.bottom=-30,o.shadow.camera.near=1,o.shadow.camera.far=80,o.shadow.bias=-8e-4,o.shadow.normalBias=.06,e.add(o,o.target);const c=Db(t),h=150,u=t.quality==="low"?110:170,p=new Rs(h,h,u,u);p.rotateX(-Math.PI/2);const d=p.getAttribute("position"),g=new Float32Array(d.count*3),x=p.getAttribute("uv"),v=new De(14208425),f=new De(9414556),m=new De(5069370),y=new De(5922670),S=new De;for(let se=0;se<d.count;se+=1){const Re=d.getX(se),ze=d.getZ(se);d.setY(se,kn(Re,ze)),x.setXY(se,Re*.11,ze*.11),S.copy(v).lerp(f,Math.min(1,Math.max(0,sr(Re*.12+40,ze*.12)*1.7-.45)));let X=0;for(const N of rr)X=Math.max(X,Math.min(1,Math.max(0,(N.r+1.5-Math.hypot(Re-N.x,ze-N.z))/3)));S.lerp(m,X*.75),S.lerp(y,Math.min(1,Math.max(0,(Math.hypot(Re,ze)-41+sr(Re*.3,ze*.3)*3)/4))),g[se*3]=S.r,g[se*3+1]=S.g,g[se*3+2]=S.b}p.setAttribute("color",new Gt(g,3)),p.computeVertexNormals();const E=new dt(p,Ft(new At({map:c.map,bumpMap:c.bump,bumpScale:1.3,vertexColors:!0,roughness:.94,metalness:0}),{caustic:.85}));E.receiveShadow=!0,e.add(E);const w=Ub(t),_=Ft(new At({map:w.map,bumpMap:w.bump,bumpScale:3,roughness:.86,metalness:.02}),{caustic:.7}),M=[1,2,3].map(se=>Bd(se,3,.75,sr)),R=[[],[],[]],b=[[],[],[]],C=(se,Re,ze,X,N)=>{const We=Math.floor(n()*3);R[We].push(ro(se,kn(se,Re)-ze*N,Re,n()*6.28,ze,ze*X,ze*(.85+n()*.3))),b[We].push(new De().setHSL(.52+n()*.2,.12,.62+n()*.25))};for(const se of zd)C(se.x,se.z,se.r*1.08,1.15,.15),C(se.x+se.r*.95,se.z+se.r*.5,se.r*.45,.8,.1),C(se.x-se.r*.8,se.z+se.r*.75,se.r*.35,.8,.1);for(let se=0;se<96;se+=1){const Re=se/96*Math.PI*2+n()*.04,ze=Gi.some(We=>Math.abs(Math.atan2(Math.sin(Re-We.angle),Math.cos(Re-We.angle)))<.085),X=44.6+n()*2.6;ze||C(Math.sin(Re)*X,Math.cos(Re)*X,2+n()*1.9,.9+n()*.6,.25);const N=50+n()*7;C(Math.sin(Re)*N,Math.cos(Re)*N,2.4+n()*3,.8+n()*.6,.2)}for(const se of Gi){for(const[ze,X,N]of[[-3,.4,2],[3,.4,2],[-1.7,3.1,1.7],[1.7,3.1,1.7],[0,3.8,1.6]]){const We=Math.sin(se.angle)*44.4+Math.cos(se.angle)*ze,Ne=Math.cos(se.angle)*44.4-Math.sin(se.angle)*ze;R[1].push(ro(We,X,Ne,ze,N,N,N)),b[1].push(new De(9209504))}const Re=new dt(new _i(2.6,20),new At({color:132616,map:w.map,roughness:1,envMapIntensity:0}));Re.position.set(Math.sin(se.angle)*45.4,1.6,Math.cos(se.angle)*45.4),Re.lookAt(0,1.6,0),e.add(Re)}M.forEach((se,Re)=>io(e,se,_,R[Re],b[Re],!0));const I=Fb(t),H=Ft(new At({map:I.map,bumpMap:I.bump,bumpScale:1.2,vertexColors:!0,side:Kt,roughness:.48,metalness:0}),{sway:Lc,cutaway:!0,caustic:.8}),L=[[],[]],V=[[],[]];for(const se of rr){const Re=Math.round(se.r*se.r*.8*i);for(let ze=0;ze<Re;ze+=1){const X=Math.sqrt((ze+.5)/Re)*se.r,N=ze*2.39996+n()*.5,We=se.x+Math.sin(N)*X,Ne=se.z+Math.cos(N)*X,$e=.72+n()*.42-X/se.r*.16,pe=ze%2;L[pe].push(ro(We,kn(We,Ne)-.1,Ne,n()*6.28,$e)),V[pe].push(new De().setHSL(.17+n()*.1,.35+n()*.25,.55+n()*.25))}}[11,23].forEach((se,Re)=>io(e,f3(se),H,L[Re],V[Re],!0));const Z=[];for(let se=0;se<6;se+=1)Z.push(fu(de(Math.sin(se*2)*.1,0,Math.cos(se*2)*.1),se*1.05,.28+se%3*.12,.09,-.1,.7+se%2*.3,se%2?9158506:6267770,3));const U=[],z=[],D=Math.round(1500*i);for(let se=0;se<D*4&&U.length<D;se+=1){const Re=n()*6.28,ze=Math.sqrt(n())*42,X=Math.sin(Re)*ze,N=Math.cos(Re)*ze;sr(X*.14+80,N*.14)<.52||Pt.some(We=>Math.hypot(X-We.x,N-We.z)<6.6)||(U.push(ro(X,kn(X,N)-.05,N,n()*6.28,.7+n()*.8)),z.push(new De().setHSL(.3+n()*.16,.4,.6+n()*.2)))}io(e,ln(Z),Ft(new At({map:I.map,bumpMap:I.bump,vertexColors:!0,side:Kt,roughness:.6}),{sway:1.6,caustic:.7}),U,z,!1);const B=ll(t),k=Ft(new At({map:B.map,bumpMap:B.bump,bumpScale:2,vertexColors:!0,roughness:.62,side:Kt}),{caustic:.8}),j=Bd(9,3,.25,sr);j.setAttribute("uv",new nt(Array.from(j.getAttribute("uv").array,se=>se*1.6),2));const ge=[d3(5),p3(8),m3(),Xe(j,16777215)],$=[16740178,16753981,15228840,10451967,16765788,4641220],ue=ge.map(()=>[]),ve=ge.map(()=>[]),oe=(se,Re,ze)=>{const X=Math.floor(n()*ge.length);ue[X].push(ro(se,kn(se,Re)-.05,Re,n()*6.28,ze*(X===3?.7:1))),ve[X].push(new De($[Math.floor(n()*$.length)]).multiplyScalar(.8+n()*.3))};for(const se of zd)for(let Re=0;Re<6;Re+=1){const ze=n()*6.28,X=se.r+.5+n()*1.4;oe(se.x+Math.sin(ze)*X,se.z+Math.cos(ze)*X,.7+n()*.8)}for(let se=0;se<90*i;se+=1){const Re=n()*6.28;if(Gi.some(X=>Math.hypot(Math.sin(Re)*42-X.x,Math.cos(Re)*42-X.z)<4))continue;const ze=39.5+n()*4;oe(Math.sin(Re)*ze,Math.cos(Re)*ze,.9+n()*1.2)}for(const se of Pt)for(let Re=0;Re<14;Re+=1){const ze=se.gate+.95+Re/13*(Math.PI*2-1.9),X=6.7+n()*1.3;oe(se.x+Math.sin(ze)*X,se.z+Math.cos(ze)*X,.7+n()*.7)}ge.forEach((se,Re)=>io(e,se,k,ue[Re],ve[Re],!0));const fe=Math.round(66*i),Le=io(e,g3(),Ft(new At({map:B.map,vertexColors:!0,roughness:.3,metalness:.5,side:Kt}),{caustic:.7}),Array.from({length:fe},()=>new ft),Array.from({length:fe},(se,Re)=>new De([16762458,8376575,16748448][Re%3])),!0),Ye=new Rs(3.4,26);Ye.translate(0,13,0);const Fe=ln([Xe(Ye.clone(),16777215),Xe(Ye.clone().rotateY(Math.PI/2),16777215)]),qe=new $n({map:zb(t),color:9434598,transparent:!0,opacity:.07,blending:Yn,depthWrite:!1,side:Kt,fog:!1}),Ke=new qr(Fe,qe,16);Ke.frustumCulled=!1;const Qe=new ai().setFromEuler(new qn(.24,0,.2));for(let se=0;se<16;se+=1){const Re=se*2.4,ze=6+Math.sqrt(se/16)*34,X=.8+n()*1.1;Ke.setMatrixAt(se,new ft().compose(de(Math.sin(Re)*ze,-1,Math.cos(Re)*ze),Qe,de(X,1,X)))}e.add(Ke);const yt=new ft,St=new ai,et=new qn,st=de(1,1,1),Vt=de(0,0,0);return{rock:w,rockMaterial:_,update(se,Re,ze,X){Pi.uTime.value=Re,Pi.uTurn.value=X;const N=60/l*4,We=Math.round(ze.x/N)*N,Ne=Math.round(ze.z/N)*N;o.target.position.set(We,0,Ne),o.position.set(We-13,38,Ne+15),r.color.copy(qh).lerp(l3,X*.8),s.copy(r.color),o.intensity=3-X*.9,qe.opacity=.055+Math.sin(Re*.4)*.015;for(let $e=0;$e<fe;$e+=1){const pe=$e%3,tt=Math.floor($e/3),he=Re*(.13+pe*.03)*(pe===1?-1:1)+pe*2.2+tt*.028+Math.sin(tt*7)*.03,ke=19+pe*7+Math.sin(he*3+pe)*5+Math.sin(tt*3.7)*1.3;Vt.set(Math.sin(he)*ke,3.6+pe*.7+Math.sin(tt*5.1+Re*.6)*.6,Math.cos(he)*ke);const P=pe===1?-1:1;St.setFromEuler(et.set(0,he+Math.PI/2*P+Math.sin(Re*9+tt)*.16-Math.cos(he*3+pe)*.5*P,0)),Le.setMatrixAt($e,yt.compose(Vt,St,st))}Le.instanceMatrix.needsUpdate=!0}}}const _3=-1,ls=-2,cs=53,qg=(t,e,n)=>t.some(i=>i.left>0&&Math.hypot(i.x-e,i.z-n)<$r);class $g{constructor(){this.x=0,this.z=0,this.heading=0,this.state="rest",this.target=ls,this.held=-1,this.timer=0,this.speed=0,this.anger=0,this.den=1,this.restFor=10,this.patience=0,this.rethink=0}reset(e,n=1){this.den=n,this.x=Math.sin(Gi[n].angle)*cs,this.z=Math.cos(Gi[n].angle)*cs,this.heading=Gi[n].angle+Math.PI,this.state="rest",this.timer=e,this.target=ls,this.held=-1,this.anger=0,this.speed=0}get out(){return Math.hypot(this.x,this.z)<45}get hunting(){return this.state==="seek"||this.state==="rear"||this.state==="strike"}scare(){const e=this.held;return this.held=-1,this.goHome("flee"),e}goHome(e){this.state=e,this.target=ls;let n=1/0;Gi.forEach((i,r)=>{const s=Math.hypot(i.x-this.x,i.z-this.z);s<n&&(n=s,this.den=r)})}choose(e,n,i){let r=this.patience>9?-99:2.5;this.target=ls;for(let s=0;s<e.length;s+=1){const a=e[s];if(a.state!=="free"||qg(i,a.x,a.z))continue;let o=0;for(const h of e)h!==a&&h.state==="free"&&Math.hypot(h.x-a.x,h.z-a.z)<5&&(o+=1);const l=Math.hypot(n.diverX-a.x,n.diverZ-a.z),c=7-Math.min(5,o)*1.7+Math.min(12,l)*.25-Math.hypot(this.x-a.x,this.z-a.z)*.12-pm(a.x,a.z)*5;c>r&&(r=c,this.target=s)}}shun(e){for(const n of e){const i=Math.hypot(this.x-n.x,this.z-n.z)||.01;n.left<=0||i>$r||(this.x=n.x+(this.x-n.x)/i*$r,this.z=n.z+(this.z-n.z)/i*$r)}}steer(e,n,i,r,s){const a=zr(this.heading,Math.atan2(n-this.x,i-this.z));this.heading+=Math.max(-s*e,Math.min(s*e,a)),this.speed+=(r-this.speed)*Math.min(1,e*5),this.x+=Math.sin(this.heading)*this.speed*e,this.z+=Math.cos(this.heading)*this.speed*e}step(e,n,i,r){const s=Gi[this.den],a=1+this.anger*.12,o=Math.hypot(i.diverX-this.x,i.diverZ-this.z);if(this.state==="rest"){if(this.timer-=e,this.speed=0,this.timer>0)return"none";this.den=Math.floor(Math.random()*Gi.length);const u=Gi[this.den];return this.x=Math.sin(u.angle)*cs,this.z=Math.cos(u.angle)*cs,this.heading=u.angle+Math.PI,this.state="seek",this.patience=0,this.rethink=0,"out"}if(this.state==="seek"){if(this.patience+=e,Math.hypot(this.x,this.z)>41)return this.steer(e,s.x*.8,s.z*.8,5.5*a,5),"none";this.rethink-=e;const p=n[this.target];(this.rethink<=0||this.target>=0&&(p==null?void 0:p.state)!=="free")&&(this.rethink=1.4,this.choose(n,i,r)),o<3.6&&!i.diverSafe&&!qg(r,i.diverX,i.diverZ)&&(this.target=_3);let d=i.diverX,g=i.diverZ;const x=n[this.target];if(x&&(d=x.x,g=x.z),this.target===ls){const v=Math.atan2(this.x-d,this.z-g)+.7;d+=Math.sin(v)*12,g+=Math.cos(v)*12}return this.steer(e,d,g,4.6*a,2.8),Ao(this,.7),this.shun(r),this.target!==ls&&Math.hypot(d-this.x,g-this.z)<6.2&&Math.abs(zr(this.heading,Math.atan2(d-this.x,g-this.z)))<.7?(this.state="rear",this.timer=.85/a,"rear"):"none"}if(this.state==="rear"){this.timer-=e;const u=n[this.target],p=u?u.x:i.diverX,d=u?u.z:i.diverZ;return this.heading+=zr(this.heading,Math.atan2(p-this.x,d-this.z))*Math.min(1,e*6),this.speed=-.9,this.x+=Math.sin(this.heading)*this.speed*e,this.z+=Math.cos(this.heading)*this.speed*e,this.timer>0?"none":(this.state="strike",this.timer=.72,"strike")}if(this.state==="strike"){if(this.timer-=e,this.speed=13.5*a,this.x+=Math.sin(this.heading)*this.speed*e,this.z+=Math.cos(this.heading)*this.speed*e,Ao(this,.7),!i.diverSafe&&Math.hypot(i.diverX-this.x,i.diverZ-this.z)<1.7)return this.goHome("flee"),"bit";for(let u=0;u<n.length;u+=1)if(!(n[u].state!=="free"||Math.hypot(n[u].x-this.x,n[u].z-this.z)>1.5))return this.held=u,this.goHome("carry"),"caught";return this.timer<=0&&(this.state="seek",this.speed=2,this.patience=0,this.rethink=.9,this.target=ls),"none"}const l=this.state==="carry",c=Math.hypot(this.x,this.z),h=c>38&&Math.hypot(s.x-this.x,s.z-this.z)<6;return this.steer(e,h||c>43?Math.sin(s.angle)*(cs+3):s.x*.96,h||c>43?Math.cos(s.angle)*(cs+3):s.z*.96,l?4.5*a:10,4.5),c<40&&Ao(this,.7,60),l&&c>43.5?(this.held=-1,this.state="flee","swallowed"):(c>cs-1&&(this.state="rest",this.timer=Math.max(3.5,this.restFor-this.anger*2)),"none")}get y(){return Math.min(2.2,Math.max(-1,kn(this.x,this.z)))*(this.out?1:0)+1.5}}const x3=2.8,M3=3.4;class y3{constructor(){this.phase="calm",this.x=1,this.z=0,this.power=0,this.timer=9}reset(){this.phase="calm",this.power=0,this.timer=9}step(e,n){this.timer-=e;const i=this.phase==="run"?1:this.phase==="warn"?.1:0;if(this.power+=(i-this.power)*Math.min(1,e*(this.phase==="run"?3:1.8)),this.timer>0)return"none";if(this.phase==="calm"){const r=Math.random()*Math.PI*2;return this.x=Math.sin(r),this.z=Math.cos(r),this.phase="warn",this.timer=x3,"warn"}return this.phase==="warn"?(this.phase="run",this.timer=M3,"run"):(this.phase="calm",this.timer=n*(.8+Math.random()*.4),"none")}}const S3={tide:116,perHorse:[8.5,7.5,6.5],perPen:26,firstHunt:24,rest:12,temper:[0,1,1.8],mateFrom:3,jellies:[0,5,7],sting:.08,surgeFrom:2,surgeEvery:24,surgePush:3.2,worth:1},w3={tide:108,perHorse:[8,7.2,6.4],perPen:24,firstHunt:16,rest:10,temper:[.6,1.6,2.4],mateFrom:2,jellies:[0,7,9],sting:.12,surgeFrom:2,surgeEvery:20,surgePush:3.9,worth:1.25},E3={tide:100,perHorse:[7.6,6.8,6.2],perPen:22,firstHunt:9,rest:8,temper:[1,1.6,2.2],mateFrom:1,jellies:[2,7,10],sting:.15,surgeFrom:1,surgeEvery:17,surgePush:4.5,worth:1.6},Kg=t=>t==="wild"?E3:t==="spring"?w3:S3,vs=Pt.length*en,Ic=5.4,Vd=14,Wd=10.5,T3=.26,Zg=.22,A3=.09,b3=.17,Qg=.25,R3=.12,C3=4.6;class P3{constructor(){this.flock=new Rb,this.eels=[new $g,new $g],this.bloom=new Yb,this.clams=new Lb,this.lanterns=new Tb,this.surge=new y3,this.tuning=Kg(""),this.act=0,this.pearls=1,this.planted=0,this.mated=!1,this.events=[],this.current={x:0,z:0},this.x=0,this.z=0,this.vx=0,this.vz=0,this.heading=Math.PI,this.time=0,this.tide=110,this.tideFull=110,this.health=1,this.breath=1,this.winded=!1,this.lamp=1,this.calling=!1,this.kicking=0,this.safe=0,this.score=0,this.progress=0,this.lost=0,this.rescued=0,this.repelled=0,this.ending="playing",this.startled=0,this.chain=0,this.chainLeft=0,this.warned=!1}start(e){this.tuning=Kg(e),this.x=0,this.z=0,this.vx=0,this.vz=0,this.heading=Math.PI,this.time=0,this.tideFull=this.tuning.tide,this.tide=this.tideFull,this.health=1,this.breath=1,this.winded=!1,this.lamp=1,this.calling=!1,this.kicking=0,this.safe=0,this.score=0,this.progress=0,this.lost=0,this.rescued=0,this.repelled=0,this.chain=0,this.chainLeft=0,this.warned=!1,this.ending="playing",this.events.length=0,this.flock.reset();for(const n of this.eels)n.restFor=this.tuning.rest;this.eels[0].reset(this.tuning.firstHunt),this.eels[1].reset(1/0,0),this.act=-1,this.pearls=1,this.planted=0,this.mated=!1,this.startled=0,this.bloom.reset(),this.clams.reset(),this.lanterns.reset(),this.surge.reset(),this.enterAct(0)}get speed(){return Math.hypot(this.vx,this.vz)}get full(){return this.flock.inPen.filter(e=>e>=en).length}get pull(){return Math.min(1,Math.max(0,1-this.tide/70))}tell(e,n=this.x,i=this.z,r=0,s=0){this.events.push({kind:e,x:n,z:i,n:r,gain:s})}enterAct(e){this.act=e,this.bloom.wanted=this.tuning.jellies[e];for(const n of this.eels)n.anger=this.tuning.temper[e];e>0&&this.tell("act",this.x,this.z,e),e>=this.tuning.mateFrom&&!this.mated&&(this.mated=!0,this.eels[1].reset(7,0),this.eels[1].anger=this.tuning.temper[e],this.tell("mate"))}drift(e){const n=e*.05+.8,i=(.12+this.pull*.7)*(1-this.surge.power),r=this.surge.power*this.tuning.surgePush;this.current.x=Math.sin(n)*i+this.surge.x*r,this.current.z=Math.cos(n)*i+this.surge.z*r}step(e,n){if(this.ending!=="playing")return;if(this.time+=e,this.tide-=e,this.safe=Math.max(0,this.safe-e),this.act>=this.tuning.surgeFrom){const r=this.surge.step(e,this.tuning.surgeEvery);r!=="none"&&this.tell(r==="warn"?"surgeWarn":"surge")}this.drift(this.time),this.swim(e,n),n.flash&&this.flash(),n.plant&&this.plant(),this.reach(e),this.flock.step(e,this.time,{x:this.x,z:this.z,speed:this.speed,calling:this.calling},this.eels.map(r=>({x:r.x,z:r.z,fearsome:r.out&&r.state!=="flee"})),this.current,this.lanterns.all,(r,s)=>this.entered(r,s));for(const r of this.eels)this.hunt(r,e);this.jellies(e);const i=Math.min(2,Math.floor(this.flock.penned/en));i>this.act&&this.enterAct(i),this.flock.loose<=2&&this.flock.shoals*kd<ar&&(this.flock.arrive(this.x,this.z),this.tell("shoal")),this.chainLeft-=e,this.chainLeft<=0&&(this.chain=0),this.progress=Math.max(this.progress,this.flock.penned/vs),this.tide<25&&!this.warned&&(this.warned=!0,this.tell("tideLow")),this.tide>32&&(this.warned=!1),this.full===Pt.length?this.finish("won"):this.health<=0?this.finish("eel"):this.flock.living<vs?this.finish("few"):this.tide<=0&&this.finish("tide")}swim(e,n){const i=Math.hypot(n.x,n.z);this.calling=n.call&&!this.winded&&this.breath>0&&this.kicking<=0,this.calling?(this.breath=Math.max(0,this.breath-A3*e),this.breath<=0&&(this.winded=!0,this.tell("winded"))):(this.breath=Math.min(1,this.breath+b3*e),this.breath>.3&&(this.winded=!1));const r=this.lamp;if(this.lamp=Math.min(1,this.lamp+e/8),r<1&&this.lamp>=1&&this.tell("ready"),n.kick&&this.kicking<=0)if(this.breath>=Zg){this.breath-=Zg,this.kicking=T3;const a=i>.2?Math.atan2(n.x,n.z):this.heading;this.vx=Math.sin(a)*Vd,this.vz=Math.cos(a)*Vd,this.safe=Math.max(this.safe,.4),this.tell("kick"),this.bloom.shove(this.x,this.z,C3,13)>0&&this.tell("shove")}else this.tell("winded");if(this.kicking>0)this.kicking-=e,this.bloom.shove(this.x,this.z,2.8,11);else{const a=Ic*(this.calling?.56:1)*(1-pm(this.x,this.z)*.25),o=Math.min(1,e*(i>.05?7:4));this.vx+=(n.x*a-this.vx)*o,this.vz+=(n.z*a-this.vz)*o}this.x+=(this.vx+this.current.x*.35)*e,this.z+=(this.vz+this.current.z*.35)*e,Ao(this,.8);const s=this.speed>.6?Math.atan2(this.vx,this.vz):n.aim;this.heading+=zr(this.heading,s)*Math.min(1,e*(this.speed>.6?9:4))}flash(){if(this.lamp<1){this.tell("dim");return}this.lamp=0,this.tell("flash"),this.flock.scatter(this.x,this.z,6),this.bloom.lure(this.x,this.z);for(const e of this.eels)e.out&&e.state!=="flee"&&Math.hypot(e.x-this.x,e.z-this.z)<=Wd&&this.driveOff(e)}driveOff(e){const n=e.scare();this.repelled+=1,this.score+=60,this.tell("repel",e.x,e.z);const i=this.flock.horses[n];i&&(i.state="free",i.panic=.8,this.rescued+=1,this.score+=150,this.tell("rescue",i.x,i.z))}plant(){if(this.pearls<=0){this.tell("noLantern");return}this.pearls-=1,this.planted+=1,this.lanterns.plant(this.x,this.z),this.tell("lantern")}reach(e){const n=this.clams.step(e,this.x,this.z),{x:i,z:r}=this.clams.at;n==="open"&&Math.hypot(i-this.x,r-this.z)<16?this.tell("clam",i,r):n==="pearl"?(this.pearls=Math.min(Eb,this.pearls+1),this.breath=1,this.winded=!1,this.score+=75,this.tell("pearl",i,r)):n==="pinch"&&this.safe<=0&&(this.hurt(R3,.25,i,r),this.tell("pinch",i,r))}hurt(e,n,i,r){this.health=Math.max(0,this.health-e),this.breath=Math.max(0,this.breath-n),this.safe=1.2;const s=Math.hypot(this.x-i,this.z-r)||1;this.vx=(this.x-i)/s*7,this.vz=(this.z-r)/s*7}jellies(e){const n=this.lanterns.step(e,this.bloom.jellies);n&&this.tell("lanternOut",n.x,n.z),this.bloom.step(e,this.time,this,this.current,this.lanterns.all),this.startled-=e;for(const i of this.bloom.jellies)if(!(!i.here||i.shown<.5)){for(const r of this.eels)r.state!=="strike"&&r.state!=="carry"||Math.hypot(r.x-i.x,r.z-i.z)>1.8||(this.bloom.burst(i),this.score+=100,this.tell("eelStung",i.x,i.z),this.driveOff(r));if(i.here){if(this.safe<=0&&Math.hypot(i.x-this.x,i.z-this.z)<Wb){this.hurt(this.tuning.sting,.3,i.x,i.z),i.stir=1,this.flock.scatter(this.x,this.z,5),this.tell("sting",i.x,i.z);continue}if(!(i.stir>.3))for(const r of this.flock.horses){if(r.state!=="free"||r.panic>.4||Math.hypot(r.x-i.x,r.z-i.z)>Xb)continue;const s=Math.hypot(r.x-i.x,r.z-i.z)||1;r.panic=1.1,r.calm=0,r.vx=(r.x-i.x)/s*5,r.vz=(r.z-i.z)/s*5,i.stir=1,this.startled<=0&&(this.startled=.5,this.tell("startle",r.x,r.z))}}}}entered(e,n){const i=this.flock.horses[e];this.chain+=1,this.chainLeft=5,this.score+=100+(this.chain-1)*25;const r=this.tuning.perHorse[this.act];this.tide=Math.min(this.tideFull,this.tide+r),this.tell("pen",i.x,i.z,this.chain,r),!(this.flock.inPen[n]<en)&&(this.score+=400,this.tide=Math.min(this.tideFull,this.tide+this.tuning.perPen),this.health=Math.min(1,this.health+Qg),this.tell("full",Pt[n].x,Pt[n].z,n,this.tuning.perPen))}hunt(e,n){const i=e.held;e.state==="rest"&&this.calling&&(e.timer-=n*.6);const r=e.step(n,this.flock.horses,{diverX:this.x,diverZ:this.z,diverSafe:this.safe>0},this.lanterns.all),s=this.flock.horses[e.held];if(s&&(s.state="held",s.x=e.x+Math.sin(e.heading)*.9,s.z=e.z+Math.cos(e.heading)*.9,s.glow=.7),r==="out")this.tell("eelOut",e.x,e.z);else if(r==="rear")this.tell("rear",e.x,e.z);else if(r==="strike")this.tell("strike",e.x,e.z);else if(r==="caught")this.tell("caught",e.x,e.z);else if(r==="swallowed"){const a=this.flock.horses[i];a&&(a.state="gone"),this.lost+=1,this.tell("swallowed",e.x,e.z,ar-this.lost-vs)}else r==="bit"&&(this.health=Math.max(0,this.health-Qg),this.safe=1.6,this.vx+=Math.sin(e.heading)*9,this.vz+=Math.cos(e.heading)*9,this.tell("bite"))}finish(e){this.ending=e,this.calling=!1,e==="won"&&(this.progress=1,this.score+=Math.round(this.tide*6+this.health*200+(this.flock.living-vs)*60)),this.score=Math.round(this.score*(e==="won"?this.tuning.worth:1)),this.tell(e==="won"?"won":"lost")}}const Jg=[16758344,16744351,5827784,16769658,9417983];function L3(){const t=[de(0,-.5,.2),de(0,-.66,.26),de(0,-.76,.12),de(0,-.68,-.06),de(0,-.42,-.1),de(0,-.1,0),de(0,.22,.08),de(0,.52,-.02),de(0,.76,-.04),de(0,.9,.12),de(0,.88,.26)],e=[Xe(jt(t,[.02,.05,.075,.1,.15,.25,.27,.17,.13,.17,.08],10,40),16777215,.75),Xe(jt([de(0,.88,.2),de(0,.83,.42),de(0,.8,.6)],[.09,.055,.07],7,7),16774365,1),...[-.5,0,.5].map(i=>Xe(jt([de(0,.98,.04),de(Math.sin(i)*.12,1.14,0),de(Math.sin(i)*.2,1.24,-.05)],[.05,.035,.012],5,5),16774365,1.1)),...[.55,.32,.08,-.18,-.42].map((i,r)=>Xe(new Zo(.05,.17,5).rotateX(-Math.PI/2).translate(0,i,-.17-Math.sin((r+1)*.8)*.06),16774365,.9))],n=new _i(.27,10,-.2,Math.PI+.4);n.scale(1,.8,1),n.rotateY(-Math.PI/2),n.rotateX(-.9),n.translate(0,.16,-.18),e.push(Xe(n,15268863,1.2));for(const i of[-1,1]){const r=new _i(.12,8);r.rotateY(i*1.1),r.translate(i*.16,.72,.02),e.push(Xe(r,15268863,1.2)),e.push(Xe(new dn(.04,8,6).translate(i*.13,.94,.18),657938,0))}return ln(e)}function I3(t,e){const n=hM(t,5,6,221),i=Ft(new At({map:n.map,bumpMap:n.bump,bumpScale:1.4,vertexColors:!0,roughness:.38,metalness:.05,side:Kt}),{caustic:.3,glow:1.5}),r=new qr(L3(),i,ar);r.castShadow=!0,r.frustumCulled=!1,e.add(r);const s=cl(t),a=new qr(new _i(1,24).rotateX(-Math.PI/2),new $n({map:s,transparent:!0,opacity:.32,blending:Yn,depthWrite:!1}),ar);a.frustumCulled=!1,e.add(a);const o=new Float32Array(ar*3),l=new Float32Array(ar*3),c=new Rt,h=new Gt(o,3),u=new Gt(l,3);c.setAttribute("position",h),c.setAttribute("color",u);const p=new Vx(c,new Gx({map:s,size:5.2,vertexColors:!0,transparent:!0,opacity:.55,blending:Yn,depthWrite:!1,depthTest:!1}));p.frustumCulled=!1,p.renderOrder=4,e.add(p);const d=Array.from({length:ar},(E,w)=>new De(Jg[w%Jg.length])),g=new ft,x=new ai,v=new qn(0,0,0,"YXZ"),f=de(0,0,0),m=de(1,1,1),y=new De,S=(E,w,_)=>kn(E.x,E.z)+1.7+Math.sin(_*1.5+w*1.9)*.22;return{heightOf:S,colorOf:E=>d[E],update(E,w,_,M){_.forEach((R,b)=>{var Z;const C=R.state!=="gone"&&R.state!=="away",I=R.state==="held"?(((Z=M.find(U=>U.held===b))==null?void 0:Z.y)??1.5)+.1:S(R,b,w),H=Math.hypot(R.vx,R.vz);f.set(R.x,I,R.z);const L=R.panic>0||R.state==="held"?Math.sin(w*26+b)*.2:0;x.setFromEuler(v.set(.38+Math.min(.85,H*.2)+Math.sin(w*2.1+b)*.06,R.heading,L+Math.sin(w*1.7+b*2)*.08)),m.setScalar(C?1.5:0),r.setMatrixAt(b,g.compose(f,x,m));const V=R.glow*(.88+Math.sin(w*3+b*1.3)*.12);r.setColorAt(b,y.copy(d[b]).multiplyScalar(.7+V*.75)),f.y=kn(R.x,R.z)+.22,x.identity(),m.setScalar(C?2.8+V*1.5:0),a.setMatrixAt(b,g.compose(f,x,m)),a.setColorAt(b,y.copy(d[b]).multiplyScalar(.28+V*.45)),o[b*3]=R.x,o[b*3+1]=C?I+.2:-50,o[b*3+2]=R.z,y.copy(d[b]).multiplyScalar(C?.2+V*.4:0),l[b*3]=y.r,l[b*3+1]=y.g,l[b*3+2]=y.b}),r.instanceMatrix.needsUpdate=!0,a.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),a.instanceColor&&(a.instanceColor.needsUpdate=!0),h.needsUpdate=!0,u.needsUpdate=!0}}}const du=1.25;function jg(t){const i=[],r=[],s=[];for(let l=0;l<=10;l+=1){const c=l/10;for(let h=0;h<=40;h+=1){const u=(h/40-.5)*2*du,p=Math.cos(u/du*Math.PI*5),d=c*1.7*(.82+.18*Math.cos(u*1.1))*(1+p*.07*c),g=Math.sin(Math.PI*Math.min(1,c*.86))*.62*Math.cos(u*.82)+p*.08*c;i.push(Math.sin(u)*d,g*t,Math.cos(u)*d),r.push(h/40*2,c*2)}}const a=41;for(let l=0;l<10;l+=1)for(let c=0;c<40;c+=1){const h=l*a+c;t>0?s.push(h,h+a,h+1,h+1,h+a,h+a+1):s.push(h,h+1,h+a,h+1,h+a+1,h+a)}const o=new Rt;return o.setAttribute("position",new nt(i,3)),o.setAttribute("uv",new nt(r,2)),o.setIndex(s),o.computeVertexNormals(),Xe(o,16777215)}function N3(){const t=[];for(let e=0;e<=30;e+=1){const n=(e/30-.5)*2*du*.94,i=Math.cos(n/du*Math.PI*5),r=1.42*(.82+.18*Math.cos(n*1.1))*(1+i*.08);t.push(de(Math.sin(n)*r,.02+i*.1,Math.cos(n)*r))}return Xe(jt(t,[.08,.16,.18,.16,.08],7,90),16777215,.8)}function D3(t,e,n){const i=ll(t),r=Ft(new At({map:i.map,bumpMap:i.bump,bumpScale:1.6,color:14916230,vertexColors:!0,roughness:.55,side:Kt}),{caustic:.8}),s=Ft(new At({map:i.map,bumpMap:i.bump,bumpScale:1,color:3126985,vertexColors:!0,roughness:.35}),{caustic:.4,glow:.7}),a=Ft(new At({map:i.map,bumpMap:i.bump,bumpScale:1.2,color:6958947,vertexColors:!0,roughness:.4}),{caustic:.3,glow:.5}),o=Ft(new At({map:i.map,color:16777215,emissive:16773852,emissiveIntensity:1.5,roughness:.18,metalness:.1}),{caustic:.2}),l=cl(t),c=jg(1),h=jg(-1),u=N3(),p=new dn(.3,20,14),d=Xe(new dn(1,24,12).scale(1.02,.34,.68),16777215,.12),g=new _i(4.6,32).rotateX(-Math.PI/2),x=(f,m,y)=>{const S=new dt(f,m);return S.castShadow=!0,S.receiveShadow=!0,y.add(S),S},v=n.map((f,m)=>{const y=new Jt;y.position.set(f.x,kn(f.x,f.z)+.42,f.z),y.rotation.set(0,Math.atan2(-f.x,-f.z)+(m%2?.5:-.4),0);const S=new Jt;S.position.z=-.8,S.rotation.x=.12,S.scale.setScalar(1.55),y.add(S),x(h,r,S),x(u,s,S),x(d,a,S).position.set(0,-.14,.72);const E=new Jt;x(c,r,E),S.add(E);const w=x(p,o,S);w.position.set(0,.32,.85);const _=new $n({map:l,color:16773330,transparent:!0,opacity:0,blending:Yn,depthWrite:!1}),M=new dt(g,_);return M.position.y=.16,y.add(M),e.add(y),{hinge:E,gem:w,lightMaterial:_,open:0}});return{update(f,m,y){v.forEach((S,E)=>{const w=y[E];S.open+=(w.open-S.open)*Math.min(1,f*(w.open>S.open?6:22));const _=w.shudder?Math.sin(m*38)*.05:0;S.hinge.rotation.x=-(.06+S.open*1.15+_),S.gem.visible=w.pearl;const M=w.prise*w.prise;S.gem.position.y=.32+M*.55+(w.prise>0?Math.sin(m*30)*.03:0),S.lightMaterial.opacity=w.pearl?.1+S.open*.22+M*.25:0})}}}const $h=t=>`${Math.floor(Math.max(0,t)/60)}:${String(Math.floor(Math.max(0,t)%60)).padStart(2,"0")}`,ev=1;function U3(t){const e=new im,n=new ti(50,16/9,.5,220);t.renderer.toneMappingExposure=1.12,e.environment=c3(t),e.environmentIntensity=.42;const i=v3(t,e),r=o3(t,e,i),s=I3(t,e),a=Zb(t,e),o=Vb(t,e,cM),l=Gb(t);e.add(l.group);const c=new Gd(t.quality==="low"?700:1600);e.add(c.points);const h=Sb(t),u=new P3;u.start("");const p=u.eels.map(X=>{const N=Jb(t,e);return N.reset(X),N}),d=D3(t,e,u.clams.all),g=new Ib(t);let x=[];const v=new al(.955,1,96).rotateX(-Math.PI/2),f=X=>{const N=new $n({color:X,transparent:!0,opacity:0,blending:Yn,depthWrite:!1,depthTest:!1,side:Kt}),We=new dt(v,N);return We.visible=!1,We.renderOrder=3,e.add(We),{mesh:We,material:N}},m=[0,1,2].map(()=>f(16766346)),y=f(16056304);let S=0,E=0,w=1;const _=new W,M=new W,R=new W,b=new Te;let C=Math.PI,I=ev,H=25,L=0,V=0,Z=0,U=0,z=0,D=0,B=!1,k=0,j=0,ge=0;const $=(X,N)=>{M.set(u.x+u.vx*.35,1.5,u.z+u.vz*.35),N?_.copy(M):_.lerp(M,1-Math.exp(-X*5));const We=((B?24:19)+j*2.4)*Math.max(1,Math.min(1.45,.8/n.aspect));H+=(We-H)*(N?1:1-Math.exp(-X*(j>0?6:2)));const Ne=Math.cos(I)*H;n.position.set(_.x-Math.sin(C)*Ne,_.y+Math.sin(I)*H,_.z-Math.cos(C)*Ne),L>.001&&(n.position.x+=(Math.random()-.5)*L,n.position.z+=(Math.random()-.5)*L,L*=Math.max(0,1-X*7)),n.lookAt(_.x,_.y,_.z),n.updateMatrixWorld()},ue=()=>Math.max(1.5,kn(u.x,u.z)+2.3),ve=X=>{V+=X,Z=Math.max(0,Z-X*1.8),E=Math.max(0,E-X*2.6),j=Math.max(0,j-X*2.4);for(const he of x)he.age+=X;x=x.filter(he=>he.age<dM);const N=B?Math.min(1,Math.max(0,1-u.tide/25)):u.ending==="tide"?1:0;U+=(N-U)*Math.min(1,X*1.5);const We=Math.atan2(Math.sin(u.heading-z),Math.cos(u.heading-z))/Math.max(X,.001);z=u.heading,D+=(We-D)*Math.min(1,X*8);const Ne=ue();l.group.position.set(u.x,Ne,u.z),l.group.rotation.y=u.heading,l.group.visible=!(u.safe>.45&&!t.reducedMotion&&Math.floor(V*12)%2===0),l.update(X,{clock:V,speed:Math.min(1,u.speed/Ic),kicking:u.kicking>0,calling:u.calling,hurt:Z,lamp:u.lamp,flash:t.reducedMotion?E*.3:E,turning:D}),l.lampAt.getWorldPosition(R),Pi.uDiver.value.set(u.x,Ne,u.z),Pi.uEye.value.copy(n.position);const $e=Math.hypot(u.current.x,u.current.z),pe=$e>1.5?1.5/$e:1;if(Pi.uCurrent.value.set(u.current.x*pe,u.current.z*pe),i.update(X,V,_,U),r.update(X,V,u.flock.inPen),s.update(X,V,u.flock.horses,u.eels),u.eels.forEach((he,ke)=>p[ke].update(X,V,he)),a.update(V,u.bloom.jellies),d.update(X,V,u.clams.all),o.update(X,V,u.lanterns.all),S+=((u.calling?1:0)-S)*Math.min(1,X*8),m.forEach((he,ke)=>{const P=(V*.75+ke/3)%1;he.mesh.visible=S>.02,he.mesh.position.set(u.x,.9,u.z),he.mesh.scale.setScalar(1+P*(lu-1)),he.material.opacity=S*(1-P)*.5}),w=Math.min(1,w+X*2.2),y.mesh.visible=w<1,y.mesh.scale.setScalar(1+(1-Math.pow(1-w,3))*Wd),y.material.opacity=(1-w)*.9,ge-=X,ge<=0&&(ge=u.calling?.07:u.speed>4?.22:.4,c.emit({x:u.x+(Math.random()-.5)*.4,y:Ne+.6,z:u.z+(Math.random()-.5)*.4,vx:(Math.random()-.5)*.4,vy:1.4+Math.random(),vz:(Math.random()-.5)*.4,life:1.8+Math.random(),size:.16+Math.random()*.14,r:.3,g:.55,b:.6,lift:.8,drag:.4})),Math.random()<X*26){const he=Math.random()*Math.PI*2,ke=Math.sqrt(Math.random())*20;c.emit({x:_.x+Math.cos(he)*ke,y:.6+Math.random()*6,z:_.z+Math.sin(he)*ke,vx:u.current.x*1.6,vy:.05,vz:u.current.z*1.6,life:5,size:.12,r:.2,g:.42,b:.4})}const tt=u.surge.power*170*X*(t.quality==="low"?.4:1);for(let he=Math.floor(tt+Math.random());he>0;he-=1){const ke=(Math.random()-.5)*44,P=-6-Math.random()*18,T=13+Math.random()*7,{x:q,z:le}=u.surge;c.emit({x:_.x+q*P+le*ke,y:.5+Math.random()*4.5,z:_.z+le*P-q*ke,vx:q*T,vy:.1,vz:le*T,life:1.5,size:.24,r:.24,g:.5,b:.5})}for(const he of u.eels)he.state==="carry"&&Math.random()<X*24&&c.emit({x:he.x,y:he.y,z:he.z,vx:(Math.random()-.5)*.6,vy:.6,vz:(Math.random()-.5)*.6,life:1.6,size:.3,r:1.2,g:.35,b:.25,drag:1});for(const he of u.lanterns.all)he.left>0&&Math.random()<X*7&&c.emit({x:he.x+.6,y:kn(he.x,he.z)+2.3,z:he.z,vx:(Math.random()-.5)*.7,vy:.9,vz:(Math.random()-.5)*.7,life:1.5,size:.2,r:1,g:.75,b:.4,lift:.4});u.flock.horses.forEach((he,ke)=>{if(he.state!=="free"||he.herded<=0||Math.random()>X*9)return;const P=s.colorOf(ke);c.emit({x:he.x,y:s.heightOf(he,ke,V)-.4,z:he.z,vx:(Math.random()-.5)*.5,vy:.2,vz:(Math.random()-.5)*.5,life:.9,size:.28,r:P.r,g:P.g,b:P.b,drag:1})}),t.renderer.getDrawingBufferSize(b),c.update(X,b.y,n.fov)},oe=(X,N,We,Ne,$e)=>c.burst(X.x,1.8,X.z,N,We,.9,.4,Ne.r*$e,Ne.g*$e,Ne.b*$e,.6),fe=new De(15400950),Le=new De(16730682),Ye=new De(16763256),Fe=new De(12160255),qe=(X,N,We="good")=>{const Ne=x.filter($e=>$e.age<.5&&Math.hypot($e.x-X.x,$e.z-X.z)<3).length;x.length<12&&x.push({x:X.x,y:3.2+Ne*1.1,z:X.z,text:N,tone:We,age:0})},Ke=(X,N)=>{Z=Math.max(Z,X),!t.reducedMotion&&(L=Math.max(L,X*1.1),k=N)},Qe=(X,N)=>{var We;switch(g.hear(X,u,N),X.kind){case"kick":h.play("kick"),t.reducedMotion||(j=1),c.burst(X.x,ue(),X.z,16,3,.8,.22,.4,.7,.75,1.5);break;case"flash":h.play("flash"),E=1,w=0,y.mesh.position.set(X.x,1.4,X.z),oe(X,34,12,fe,1.4);break;case"dim":h.play("dim"),qe(X,"Lamp recharging","bad");break;case"winded":h.play("winded"),qe(X,"Out of breath","bad");break;case"ready":h.play("ready");break;case"pen":h.chime(X.n),oe(X,18,4,fe,.9),qe(X,X.n>1?`+${Math.round(X.gain)} s, ${X.n} in a row`:`+${Math.round(X.gain)} s`);break;case"full":{h.play("full");const Ne=new De(((We=Pt[X.n])==null?void 0:We.color)??16777215);c.burst(X.x,1.5,X.z,90,9,1.8,.5,Ne.r*1.8,Ne.g*1.8,Ne.b*1.8,1.4),qe(X,`Pen full, +${Math.round(X.gain)} s`),t.reducedMotion||(L=.35);break}case"shoal":h.play("shoal"),g.once("shoal","Another shoal has come into the kelp. Your chart shows where.",5);break;case"eelOut":h.play("growl");break;case"rear":h.play("growl");break;case"strike":h.play("strike");break;case"caught":h.play("caught"),oe(X,22,5,Le,1.3);break;case"swallowed":{h.play("swallowed");break}case"rescue":h.play("rescue"),oe(X,30,6,fe,1.3),qe(X,"Saved, +150");break;case"repel":h.play("repel"),oe(X,24,8,fe,1.1),qe(X,"Driven off, +60"),t.reducedMotion||(k=.1);break;case"bite":h.play("bite"),Ke(1,.16),oe(X,26,6,Le,1.4);break;case"sting":h.play("sting"),Ke(.6,.1),oe(X,34,7,Fe,1.6),qe(X,"Stung","bad");break;case"startle":h.play("startle"),oe(X,8,3.5,Fe,1.1);break;case"shove":h.play("shove"),oe(X,20,7,Fe,.9);break;case"eelStung":h.play("sting"),h.play("repel"),oe(X,60,9,Fe,1.8),qe(X,"Stung it, +100"),t.reducedMotion||(k=.12);break;case"clam":h.play("clam"),c.burst(X.x,1.6,X.z,12,1.6,1.4,.18,.4,.7,.75,2);break;case"pearl":h.play("pearl"),oe(X,36,6,Ye,1.5),qe(X,"Pearl, breath full");break;case"pinch":h.play("pinch"),Ke(.6,.1),oe(X,16,5,Le,1.1);break;case"lantern":h.play("lantern"),oe(X,44,8,Ye,1.5),t.reducedMotion||(L=.25);break;case"noLantern":h.play("dim"),qe(X,"No pearl","bad");break;case"lanternOut":h.play("lanternOut"),oe(X,16,3,Ye,.7);break;case"surgeWarn":h.play("surgeWarn");break;case"surge":h.play("surge"),t.reducedMotion||(L=.45);break;case"act":h.play("act");break;case"mate":h.play("mate");break;case"tideLow":h.play("tide");break;case"won":h.play("win");break;case"lost":h.play("lose");break}};let yt="";const St=()=>{const X=t.hud,N=u.flock.penned,Ne=u.eels.some($e=>$e.state==="carry")?"Flash the moray before it gets home":u.flock.following>0?"Lead them through a pen gate":`Fill the three pens: ${u.full} of ${Pt.length}`;Ne!==yt&&(yt=Ne,X.objective(Ne)),X.meter("health","Health",u.health),X.meter("breath","Breath",u.breath),X.meter("lamp","Lamp",u.lamp),X.counter("tide","Tide turns",$h(Math.ceil(u.tide))),X.counter("penned","Penned",`${N} / ${vs}`),X.counter("pearls","Lanterns",String(u.pearls)),X.counter("score","Score",String(u.score)),r3(X.canvas,X.layout(),{popups:x,camera:n,yaw:C,run:u,diverY:ue(),hurt:Z,turn:U,reducedMotion:t.reducedMotion,time:V})},et=X=>{const N=u.lost===1?"one seahorse":`${u.lost} seahorses`,Ne=new Map([["won",{title:"Home before the tide",reason:u.lost===0?"Three full pens, and not one seahorse lost.":`Three full pens with ${$h(u.tide)} of slack water left. You lost ${N}.`}],["tide",{title:"The tide turned",reason:`The current swept the basin with ${u.flock.penned} of ${vs} seahorses penned.`}],["eel",{title:"The reef had you",reason:"Too many bites and stings. Flash the moray when it rears, and kick jellies aside."}],["few",{title:"Too few left",reason:`The moray took ${N}, and what is left cannot fill three pens.`}]]).get(X);t.end({won:X==="won",title:Ne==null?void 0:Ne.title,reason:Ne==null?void 0:Ne.reason,results:[{label:"Time",value:$h(u.time)},{label:"Seahorses penned",value:`${u.flock.penned} of ${vs}`},{label:"Pens filled",value:`${u.full} of ${Pt.length}`},{label:"Lost to the morays",value:String(u.lost)},{label:"Pulled from their jaws",value:String(u.rescued)},{label:"Lanterns planted",value:String(u.planted)}]})};let st=null,Vt="";const se=new Te,ze={scene:e,camera:n,render:X=>{if(t.quality==="low"){X.render(e,n);return}X.getDrawingBufferSize(se),st||(st=new vb(X,new Un(se.x,se.y,{type:Dn,samples:t.quality==="high"?4:0})),st.addPass(new xb(e,n)),st.addPass(new Ia(new Te(se.x/2,se.y/2),.5,.75,.95)),st.addPass(new _b));const N=`${se.x}x${se.y}`;N!==Vt&&(Vt=N,st.setSize(se.x,se.y)),st.render()},start(X){u.start(X.water??""),B=!0,x=[],yt="",k=0,j=0,g.start(),C=Math.PI,I=ev,L=0,Z=0,E=0,w=1,U=0,S=0,z=u.heading,c.clear(),u.eels.forEach((N,We)=>p[We].reset(N)),$(0,!0)},update(X,N){if(u.ending!=="playing")return;C-=N.look.x,I=Math.max(.72,Math.min(1.38,I-N.look.y));const We=Math.sin(C),Ne=Math.cos(C);k=Math.max(0,k-X),u.step(k>0?X*.25:X,{x:We*N.move.y-Ne*N.move.x,z:Ne*N.move.y+We*N.move.x,aim:C,call:N.held("primary"),kick:N.pressed("dash"),flash:N.pressed("secondary"),plant:N.pressed("use")});for(const tt of u.events)Qe(tt,N);u.events.length=0,g.step(X,u,N),$(X,!1),ve(X);const $e=Math.max(...u.eels.map(tt=>tt.out&&tt.state!=="flee"?1-Math.hypot(tt.x-u.x,tt.z-u.z)/24:0),0),pe=Math.max(...u.clams.all.map(tt=>tt.prise));h.update(X,{warmth:u.progress,speed:Math.min(1,u.speed/Ic),calling:u.calling,danger:$e,turn:U,act:u.act,surge:u.surge.power,prise:pe}),St(),u.ending!=="playing"&&(B=!1,et(u.ending))},idle(X){B=!1,C+=X*.06,I+=(.74-I)*Math.min(1,X),u.vx=0,u.vz=0,u.calling=!1,u.kicking=0,u.safe=0,u.surge.power=Math.max(0,u.surge.power-X),u.drift(V),u.bloom.step(X,V,u,u.current,u.lanterns.all),u.flock.step(X,V,{x:u.x,z:u.z,speed:0,calling:!1},[],u.current,u.lanterns.all,()=>{}),$(X,!1),ve(X),h.update(X,{warmth:u.progress,speed:0,calling:!1,danger:0,turn:0,act:0,surge:0,prise:0}),t3(t.hud.canvas)},snapshot(){return{score:Math.max(0,Math.floor(u.score)),progress:u.progress,health:u.health,stats:{swimSpeed:Ic,kickSpeed:Vd,callRange:lu,callHolds:xa,flashRange:Wd,bitesToFall:4,penSize:en,lanternGuard:$r,lanternLife:dm,lanterns:u.pearls,act:u.act+1,jellies:u.bloom.count,surge:Math.round(u.surge.power*100)/100,breath:Math.round(u.breath*100)/100,lamp:Math.round(u.lamp*100)/100,lost:u.lost,tide:Math.max(0,Math.round(u.tide))}}}};return C=Math.PI-.5,I=.74,$(0,!0),ze}const F3={title:"Kelp Shepherd",tagline:"Bring them in before the tide turns",briefing:"You are the diver with the lamp. Call glowing seahorses out of the kelp and lead them into three pens before slack water ends. A moray eel hunts any that stray, and jellies drift in as the water wakes.",theme:{accent:"#ffb84d",ink:"#eafaf4",surface:"#04181f"},actions:{primary:"Call",secondary:"Flash",dash:"Kick",use:"Plant"},options:[{id:"water",label:"Tide",choices:[{id:"neap",label:"Gentle"},{id:"spring",label:"Strong"},{id:"wild",label:"Wild"}]}],setup:U3},O3=["primary","secondary","jump","dash","use"],tv=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],nv={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},rc={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},z3={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},Kh=56,k3=.16;class B3{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:n}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),n.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),n.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=n.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{n.setPointerCapture(r.pointerId)}catch{}}),n.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,a=r.clientY-this.stickOrigin.y,o=Math.hypot(s,a)||1,l=Math.min(o,Kh);this.stickVector={x:s/o*(l/Kh),y:-a/o*(l/Kh)};const c=n.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-c.left,y:this.stickOrigin.y-c.top,dx:s/o*l,dy:a/o*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===n||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i)}setTouchAction(e,n){this.device="touch",n?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var p,d;const n=this.keys;let i=(n.has("KeyD")||n.has("ArrowRight")?1:0)-(n.has("KeyA")||n.has("ArrowLeft")?1:0),r=(n.has("KeyW")||n.has("ArrowUp")?1:0)-(n.has("KeyS")||n.has("ArrowDown")?1:0),s=this.lookPending.x+((n.has("KeyL")?1:0)-(n.has("KeyJ")?1:0))*2.2*e,a=this.lookPending.y+((n.has("KeyI")?1:0)-(n.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const o=new Set(this.touchHeld);for(const g of n)rc[g]&&o.add(rc[g]);for(const g of this.tapped)rc[g]&&o.add(rc[g]);this.tapped.clear(),this.mouseButtons.has(0)&&o.add("primary"),this.mouseButtons.has(2)&&o.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let c=!1;for(const g of l){if(!g||!g.connected)continue;const x=E=>Math.abs(g.axes[E]??0)>k3?g.axes[E]:0,v=x(0),f=x(1),m=x(2),y=x(3);let S=v!==0||f!==0||m!==0||y!==0;i+=v,r-=f,s+=m*2.6*e,a-=y*1.8*e;for(const[E,w]of Object.entries(z3))(p=g.buttons[Number(E)])!=null&&p.pressed&&(o.add(w),S=!0);(d=g.buttons[9])!=null&&d.pressed&&(c=!0),S&&(this.device="gamepad")}c&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=c;const h=Math.hypot(i,r);h>1&&(i/=h,r/=h);const u=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*u,y:a*u*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=o}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const H3=[],Zh={items:H3},iv=Zh==null?void 0:Zh.items,mm=(Array.isArray(iv)?iv:[]).filter(t=>!!t&&typeof t.id=="string"&&typeof t.kind=="string"),G3=new Set(mm.map(t=>t.id)),rv=mm.some(t=>t.kind==="coin"),sc={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},V3={low:1,medium:1.5,high:2},W3={low:1e6,medium:16e5,high:16e5},Xd=new Set,Cn=t=>(t&&Xd.size<4e3&&Xd.add(t.slice(0,300)),t);Object.defineProperty(window,"__shownText",{value:()=>[...Xd],writable:!1,configurable:!1});function Ce(t,e={},n=[]){const i=document.createElement(t);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of n)r&&i.append(r);return i}async function X3(t,e){var ye;await VM();let n={...sc},i={},r=0;try{const O=JSON.parse(xn.loadSaved()||"{}");if(O&&typeof O=="object"){const J=O.settings||{};n={volume:typeof J.volume=="number"?Math.min(1,Math.max(0,J.volume)):sc.volume,sensitivity:typeof J.sensitivity=="number"?Math.min(3,Math.max(.2,J.sensitivity)):sc.sensitivity,invertY:J.invertY===!0,quality:["low","medium","high"].includes(J.quality)?J.quality:sc.quality,reducedMotion:typeof J.reducedMotion=="boolean"?J.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},O.store&&typeof O.store=="object"&&(i=O.store),typeof O.best=="number"&&Number.isFinite(O.best)&&(r=Math.max(0,Math.floor(O.best)))}}catch{}const s=()=>xn.save(JSON.stringify({settings:n,store:i,best:r})),a=new URLSearchParams(window.location.search),o=a.has("preview"),l=a.has("still"),c=Ce("canvas",{id:"toki-view",tabindex:0}),h=Ce("canvas",{id:"toki-hud-canvas"}),u=Ce("div",{class:"toki-objective"}),p=Ce("div",{class:"toki-meters"}),d=Ce("div",{class:"toki-counters"}),g=Ce("div",{class:"toki-say",role:"status"}),x=Ce("div",{class:"toki-crosshair",hidden:!0}),v=Ce("div",{class:"toki-say-room"},[g]),f=Ce("div",{id:"toki-hud"},[u,p,d,v,x]),m=Ce("div",{class:"toki-safe"}),y=Ce("div",{class:"toki-stick",hidden:!0},[Ce("div",{class:"toki-knob"})]),S=Ce("div",{class:"toki-touch-buttons",hidden:!0}),E=Ce("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>ze()}),w=Ce("div",{id:"toki-screen",hidden:!0}),_=Ce("div",{id:"toki-shell"},[c,h,f,y,S,E,w,m]);_.style.setProperty("--accent",t.theme.accent),_.style.setProperty("--ink",t.theme.ink),_.style.setProperty("--surface",t.theme.surface),e.replaceChildren(_),document.title=t.title;const M=new hb({canvas:c,antialias:n.quality!=="low",powerPreference:"high-performance"});M.shadowMap.enabled=n.quality!=="low",M.shadowMap.type=yx,M.toneMapping=Iu,M.info.autoReset=!1;let R=1,b=0,C=!1;const I=()=>{const O=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),J=Math.sqrt(W3[n.quality]/O),ce=Math.min(window.devicePixelRatio||1,V3[n.quality],J)*R;Math.abs(ce-M.getPixelRatio())>.01&&M.setPixelRatio(ce)};I();const H=new AudioContext,L=H.createGain(),V=H.createAnalyser();V.fftSize=512,L.gain.value=n.volume,L.connect(V),V.connect(H.destination);const Z=new Float32Array(V.fftSize);let U=0;const z=new Map,D=new Map;let B=0,k=null,j=!1;const ge=[],$=()=>{const O=_.getBoundingClientRect(),J=e.clientWidth||1,ce=e.clientHeight||1,Y=ci=>{const Mi=ci.getBoundingClientRect();return Mi.width<1||Mi.height<1?null:Object.freeze({left:Math.floor(Mi.left-O.left),top:Math.floor(Mi.top-O.top),right:Math.ceil(Mi.right-O.left),bottom:Math.ceil(Mi.bottom-O.top)})},me=window.getComputedStyle(m),Oe=ci=>Math.max(0,Math.round(parseFloat(ci)||0)),Me=Object.freeze({top:Oe(me.paddingTop),right:Oe(me.paddingRight),bottom:Oe(me.paddingBottom),left:Oe(me.paddingLeft)}),it=window.getComputedStyle(_).getPropertyValue("--toki-shape").trim(),Et=Y(u),It=Y(p),Wt=Y(d),bn=Y(v),Kn=Y(S),Ki=Y(E);let Oi=Me.left,Xt=Me.top,Zn=J-Me.right,xi=ce-Me.bottom;for(const ci of[Et,Ki,Wt,It,bn])ci&&(ci.top+ci.bottom<ce?Xt=Math.max(Xt,ci.bottom):xi=Math.min(xi,ci.top));return Kn&&Kn.top<xi&&Kn.bottom>Xt&&((Kn.left-Oi)*(xi-Xt)>=(Zn-Oi)*(Kn.top-Xt)?Zn=Math.min(Zn,Kn.left):xi=Kn.top),Zn=Math.max(Oi,Zn),xi=Math.max(Xt,xi),Object.freeze({width:J,height:ce,shape:it==="upright"||it==="short"?it:"wide",touch:!E.hidden,inset:Me,objective:Et,meters:It,counters:Wt,say:bn,actions:Kn,pause:Ki,free:Object.freeze({left:Oi,top:Xt,right:Zn,bottom:xi})})},ue={layout(){return k??(k=$())},onLayout(O){typeof O=="function"&&ge.length<8&&ge.push(O)},objective(O){u.textContent!==O&&(k=null),u.textContent=Cn(O),u.hidden=!O},meter(O,J,ce){let Y=z.get(O);if(ce===null){Y==null||Y.row.remove(),z.delete(O),k=null;return}if(!Y){k=null;const me=Ce("div",{class:"toki-meter-fill"}),Oe=Ce("div",{class:"toki-meter"},[Ce("span",{text:Cn(J)}),Ce("div",{class:"toki-meter-track"},[me])]);p.append(Oe),Y={row:Oe,fill:me},z.set(O,Y)}Y.fill.style.width=`${Math.round(Math.min(1,Math.max(0,ce))*100)}%`},counter(O,J,ce){let Y=D.get(O);if(ce===null){Y==null||Y.row.remove(),D.delete(O),k=null;return}if(!Y){k=null;const me=Ce("strong"),Oe=Ce("div",{class:"toki-counter"},[Ce("span",{text:Cn(J)}),me]);d.append(Oe),Y={row:Oe,value:me},D.set(O,Y)}Y.value.textContent!==ce&&((Y.value.textContent||"").length!==ce.length&&(k=null),Y.value.textContent=Cn(ce))},say(O,J=4){g.textContent=Cn(O),g.hidden=!O,k=null,window.clearTimeout(B),O&&(B=window.setTimeout(()=>{g.hidden=!0,k=null},J*1e3))},crosshair(O){x.hidden=!O},canvas:h},ve=()=>{var O;ue.objective("");for(const J of[...z.keys()])ue.meter(J,"",null);for(const J of[...D.keys()])ue.counter(J,"",null);ue.say(""),ue.crosshair(!1),(O=h.getContext("2d"))==null||O.clearRect(0,0,h.width,h.height)};let oe=o?"preview":"title",fe=!1,Le={title:"",reason:"",results:[],newBest:!1};const Ye=(O,J)=>typeof O=="string"||typeof O=="number"?String(O).replace(/\s+/g," ").trim().slice(0,J):"",Fe={renderer:M,audio:{ctx:H,out:L},hud:ue,owns:O=>G3.has(O)&&xn.owns(O),get quality(){return n.quality},get reducedMotion(){return n.reducedMotion},canvas2d(O,J){const ce=document.createElement("canvas");return ce.width=Math.max(1,Math.min(4096,Math.floor(O))),ce.height=Math.max(1,Math.min(4096,Math.floor(J))),ce},end(O){if(oe!=="playing")return;oe="ended",fe=!!(O!=null&&O.won),Ke.releaseAll(),St();const J=Math.max(0,Math.floor(et.snapshot().score||0)),ce=(Array.isArray(O==null?void 0:O.results)?O.results:[]).slice(0,6).map(me=>({label:Ye(me==null?void 0:me.label,24),value:Ye(me==null?void 0:me.value,24)})).filter(me=>me.label&&me.value),Y=J>r;Y&&(r=J,s()),Le={title:Ye(O==null?void 0:O.title,40),reason:Ye(O==null?void 0:O.reason,160),results:ce,newBest:Y},xn.gameOver(J,fe),le("ended")},store:{get:O=>i[O],set(O,J){O.length>32||Object.keys(i).length>=16&&!(O in i)||(i[O]=typeof J=="string"?J.slice(0,120):J,s())}}};if(o){const O=(a.get("preview")||"").split(",").filter(Boolean);xn.setOwnedForPreview(O),f.hidden=!0;const J=new im;J.background=new De(1645345),J.add(new Kx(14673663,2105898,1.1));const ce=new Ud(16777215,2.4);ce.position.set(3,5,4),ce.castShadow=!0,J.add(ce);const Y=new Ud(10467327,1.2);Y.position.set(-4,2,-3),J.add(Y);const me=new dt(new _i(1.6,48),new At({color:2369070,roughness:.9}));me.rotation.x=-Math.PI/2,me.receiveShadow=!0,J.add(me);const Oe=t.preview?t.preview(Fe,O):new Jt,Me=new ts().setFromObject(Oe),it=Me.getSize(new W),Et=Me.getCenter(new W),It=1.5/Math.max(it.x,it.y,it.z,.001),Wt=new Jt;Oe.position.sub(Et),Wt.add(Oe),Wt.scale.setScalar(It),Wt.position.y=it.y*It/2+.02,J.add(Wt);const bn=new ti(38,1,.1,50);bn.position.set(2.1,1.5,2.6),bn.lookAt(0,.7,0);const Kn=()=>{const Xt=e.clientWidth||1,Zn=e.clientHeight||1;M.setSize(Xt,Zn,!1),bn.aspect=Xt/Zn,bn.updateProjectionMatrix()};new ResizeObserver(Kn).observe(e),Kn();let Ki=0;const Oi=Xt=>{l||(Wt.rotation.y=Xt*6e-4),M.info.reset(),M.render(J,bn),Ki+=1,xn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:Ki,runSeconds:0,fps:0,triangles:M.info.render.triangles,drawCalls:M.info.render.calls,shadows:!0,look:lc,audioPeak:0,camera:[bn.position.x,bn.position.y,bn.position.z],yaw:0,pitch:0,device:"keyboard"}),Ki===3&&xn.ready(),window.requestAnimationFrame(Oi)};window.requestAnimationFrame(Oi);return}const qe=O3.filter(O=>typeof t.actions[O]=="string"),Ke=new B3({surface:c,sensitivity:()=>n.sensitivity,invertY:()=>n.invertY,onPause:()=>{oe==="playing"?ze():oe==="paused"&&Ne==="pause"&&X()},onTouch:()=>{$e=!0,pe()},onStick:O=>{y.hidden=!O,O&&(y.style.left=`${O.x}px`,y.style.top=`${O.y}px`,y.firstElementChild.style.transform=`translate(${O.dx}px, ${O.dy}px)`)}});for(const O of qe){const J=Ce("button",{type:"button",class:`toki-touch toki-touch-${O}`,text:Cn(t.actions[O])}),ce=Y=>me=>{me.preventDefault(),Ke.setTouchAction(O,Y)};J.addEventListener("pointerdown",ce(!0));for(const Y of["pointerup","pointercancel","pointerleave"])J.addEventListener(Y,ce(!1));S.append(J)}let Qe=!1;const yt=()=>{var O;if(Ke.device==="keyboard")try{const J=c.requestPointerLock();(O=J==null?void 0:J.catch)==null||O.call(J,()=>{})}catch{}},St=()=>{document.pointerLockElement&&document.exitPointerLock(),Qe=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===c?Qe=!0:Qe&&oe==="playing"&&(Qe=!1,ze())}),document.addEventListener("visibilitychange",()=>{document.hidden&&oe==="playing"&&ze()}),c.addEventListener("pointerdown",O=>{window.focus(),oe==="playing"&&O.pointerType==="mouse"&&yt()});const et=t.setup(Fe),st={};for(const O of t.options||[])st[O.id]=((ye=O.choices[0])==null?void 0:ye.id)??"";let Vt=0,se=0;const Re=()=>{ve(),Ke.releaseAll(),et.start({...st}),Vt=0,se=0,U=0,oe="playing",le(null),H.resume(),xn.gameplayStart(),yt(),C=!1,b=0},ze=()=>{oe==="playing"&&(oe="paused",Ke.releaseAll(),St(),H.suspend(),le("pause"))},X=()=>{oe==="paused"&&(oe="playing",le(null),H.resume(),yt())},N=()=>{ve(),oe="title",H.resume(),le("title")};xn.onPause(()=>ze()),xn.onContinue(()=>{oe!=="ended"||fe||!rv||!et.resume||(Ke.releaseAll(),et.resume(),oe="playing",le(null),H.resume())}),window.addEventListener("keydown",O=>{O.code!=="Enter"||O.repeat||Ne!=="title"&&Ne!=="ended"&&Ne!=="pause"||(O.preventDefault(),Ne==="pause"?X():Re())});const We=O=>{var J;O&&(window.parent===window||(J=navigator.userActivation)!=null&&J.hasBeenActive)&&O.focus({preventScroll:!0})};let Ne=null,$e=!1;function pe(){const O=$e&&Ne===null;S.hidden===O&&(k=null,j=!0),S.hidden=!O,E.hidden=!O}let tt="title";const he=(O,J,ce,Y=!1)=>Ce("button",{id:O,type:"button",class:Y?"toki-button toki-primary":"toki-button",text:J,onclick:ce}),ke=(O,J,ce,Y)=>Ce("div",{class:"toki-field"},[Ce("span",{class:"toki-label",text:O}),Ce("div",{class:"toki-segmented",role:"group","aria-label":O},J.map(me=>Ce("button",{type:"button",class:"toki-segment","aria-pressed":String(ce()===me.id),text:me.label,onclick:()=>{Y(me.id),le(Ne)}})))]),P=(O,J,ce,Y,me,Oe)=>{const Me=Ce("input",{type:"range",min:J,max:ce,step:Y,value:me,"aria-label":O,oninput:()=>{Oe(Number(Me.value)),s()}});return Ce("label",{class:"toki-field"},[Ce("span",{class:"toki-label",text:O}),Me])},T=(O,J,ce)=>{const Y=Ce("input",{type:"checkbox","aria-label":O,oninput:()=>{ce(Y.checked),s()}});return Y.checked=J,Ce("label",{class:"toki-field toki-toggle"},[Ce("span",{class:"toki-label",text:O}),Y])},q=()=>mm.length>0&&xn.hasStore()?he("toki-store","Store",()=>xn.openStore()):null;function le(O){if(Ne=O,pe(),w.hidden=O===null,w.dataset.screen=O??"",f.hidden=oe!=="playing"&&oe!=="paused",k=null,O===null){w.replaceChildren(),We(c);return}let J;if(O==="title")J=Ce("div",{class:"toki-panel toki-title"},[Ce("h1",{text:Cn(t.title)}),Ce("p",{class:"toki-tagline",text:Cn(t.tagline)}),Ce("p",{class:"toki-briefing",text:Cn(t.briefing)}),...(t.options||[]).map(ce=>ke(Cn(ce.label),ce.choices.map(Y=>({id:Y.id,label:Cn(Y.label)})),()=>st[ce.id],Y=>{st[ce.id]=Y})),Ce("div",{class:"toki-row"},[he("toki-play","Play",Re,!0),q(),he("toki-settings","Settings",()=>{tt="title",le("settings")}),he("toki-controls","Controls",()=>{tt="title",le("controls")})])]);else if(O==="pause")J=Ce("div",{class:"toki-panel"},[Ce("h2",{text:"Paused"}),Ce("div",{class:"toki-column"},[he("toki-resume","Resume",X,!0),q(),he("toki-settings","Settings",()=>{tt="pause",le("settings")}),he("toki-controls","Controls",()=>{tt="pause",le("controls")}),he("toki-restart","Restart",Re),he("toki-title","Quit to title",N)])]);else if(O==="ended"){const ce=Math.max(0,Math.floor(et.snapshot().score||0)),Y=me=>me.toLocaleString("en-US");J=Ce("div",{class:`toki-panel toki-ended ${fe?"toki-won":"toki-lost"}`},[Ce("p",{class:"toki-tagline",text:fe?"Run complete":"Run over"}),Ce("h2",{text:Cn(Le.title)||(fe?"You made it":"Not this time")}),Le.reason?Ce("p",{class:"toki-briefing",text:Cn(Le.reason)}):null,Ce("div",{class:"toki-scoreline"},[Ce("div",{class:"toki-score"},[Ce("span",{class:"toki-label",text:"Score"}),Ce("strong",{text:Y(ce)})]),Ce("div",{class:"toki-score toki-best"},[Ce("span",{class:"toki-label",text:Le.newBest?"New best":"Best"}),Ce("strong",{text:Y(Math.max(r,ce))})])]),Le.results.length?Ce("dl",{class:"toki-results"},Le.results.flatMap(me=>[Ce("dt",{text:Cn(me.label)}),Ce("dd",{text:Cn(me.value)})])):null,Ce("div",{class:"toki-row"},[he("toki-again","Play again",Re,!0),!fe&&rv&&et.resume&&xn.hasContinue()?he("toki-continue","Continue",()=>xn.offerContinue()):null,q(),he("toki-title","Title",N)])])}else if(O==="settings")J=Ce("div",{class:"toki-panel"},[Ce("h2",{text:"Settings"}),P("Volume",0,1,.05,n.volume,ce=>{n.volume=ce,L.gain.value=ce}),P("Look sensitivity",.2,3,.1,n.sensitivity,ce=>{n.sensitivity=ce}),T("Invert look up and down",n.invertY,ce=>{n.invertY=ce}),ke("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>n.quality,ce=>{n.quality=ce,M.shadowMap.enabled=ce!=="low",R=1,C=!1,b=0,I(),s()}),T("Reduce motion",n.reducedMotion,ce=>{n.reducedMotion=ce}),Ce("div",{class:"toki-row"},[he("toki-back","Back",()=>le(tt),!0)])]);else{const ce=[["Move",tv[0][1],"Left stick"],["Look",tv[1][1],"Right stick"],...qe.map(Y=>[t.actions[Y],nv[Y].keyboard,nv[Y].controller]),["Pause","Esc or P","Start"]];J=Ce("div",{class:"toki-panel"},[Ce("h2",{text:"Controls"}),Ce("table",{class:"toki-table"},[Ce("thead",{},[Ce("tr",{},[Ce("th",{text:""}),Ce("th",{text:"Keyboard and mouse"}),Ce("th",{text:"Controller"})])]),Ce("tbody",{},ce.map(([Y,me,Oe])=>Ce("tr",{},[Ce("th",{text:Y}),Ce("td",{text:me}),Ce("td",{text:Oe})])))]),Ce("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Ce("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Ce("div",{class:"toki-row"},[he("toki-back","Back",()=>le(tt),!0)])])}w.replaceChildren(J),w.scrollTop=0,We(J.querySelector(".toki-primary"))}const ae=()=>{var ce;const O=e.clientWidth||1,J=e.clientHeight||1;I(),M.setSize(O,J,!1),et.camera.aspect=O/J,et.camera.updateProjectionMatrix(),h.width=O,h.height=J,k=null,j=!0,(ce=et.resize)==null||ce.call(et,O,J)};new ResizeObserver(ae).observe(e),ae();const Se=new W,we=new W;let ne=lc;const re=()=>{const O=et.scene,J={...lc,environment:O.environment!==null,fog:O.fog!==null,post:typeof et.render=="function"};return O.traverseVisible(ce=>{if(ce instanceof Uu){J.lights+=1,ce.castShadow&&(J.shadowLights+=1);return}if(!(ce instanceof dt))return;J.meshes+=1,ce.castShadow&&(J.casters+=1);const Y=Array.isArray(ce.material)?ce.material[0]:ce.material;Y&&(Y instanceof At?(J.lit+=1,(Y.map||Y.bumpMap||Y.normalMap||Y.roughnessMap)&&(J.textured+=1),(Y.bumpMap||Y.normalMap)&&(J.relief+=1),(J.environment||Y.envMap)&&(J.reflecting+=1)):Y instanceof uw||Y instanceof cw||Y instanceof hg?(J.lit+=1,(Y.map||Y.bumpMap||Y.normalMap)&&(J.textured+=1),(Y.bumpMap||Y.normalMap)&&(J.relief+=1),!(Y instanceof hg)&&Y.envMap&&(J.reflecting+=1)):Y instanceof $n?J.unlit+=1:J.custom+=1)}),J},xe=[];let F=performance.now(),ie=0,te=0;const Ee=O=>{var Et;const J=(O-F)/1e3;F=O;const ce=Math.min(Math.max(J,0),1/20);if(te+=1,j){j=!1;const It=ue.layout();for(const Wt of ge)Wt(It)}oe==="playing"?(Ke.beginFrame(ce),et.update(ce,Ke),Vt+=1,se+=ce):(oe==="title"||oe==="ended")&&((Et=et.idle)==null||Et.call(et,ce)),M.info.reset(),et.render?et.render(M):M.render(et.scene,et.camera);const Y=J>.25;oe!=="paused"&&!Y&&(xe.push(J),xe.length>90&&xe.shift());const me=xe.reduce((It,Wt)=>It+Wt,0)/Math.max(1,xe.length),Oe=me>0?1/me:0;if(te%6===0&&H.state==="running"){V.getFloatTimeDomainData(Z);let It=0;for(let Wt=0;Wt<Z.length;Wt+=1)It+=Z[Wt]*Z[Wt];U=Math.max(U,Math.sqrt(It/Z.length))}if(Y)ie=0;else if(oe!=="paused"&&xe.length>=45&&!C){if(b>0)Oe<b*1.1&&(C=!0,R=1,I(),xe.length=0),b=0,ie=0;else if(ie=Oe<50?ie+J:0,ie>1.5&&R>.5){const It=R===1;It&&(b=Oe),R=Math.max(.5,R*(It?.7:.85)),I(),ie=0,xe.length=0}}(te===2||te%60===0)&&(ne=re());const Me=et.snapshot();et.camera.getWorldPosition(we),et.camera.getWorldDirection(Se);const it={phase:oe,score:Math.max(0,Math.floor(Me.score||0)),progress:Math.min(1,Math.max(0,Me.progress||0)),health:Math.min(1,Math.max(0,Me.health??1)),stats:Me.stats||{},tick:Vt,runSeconds:se,fps:Oe,triangles:M.info.render.triangles,drawCalls:M.info.render.calls,shadows:M.shadowMap.enabled,look:ne,audioPeak:U,camera:[we.x,we.y,we.z],yaw:Math.atan2(Se.x,Se.z),pitch:Math.asin(Math.max(-1,Math.min(1,Se.y))),device:Ke.device};xn.report(it),te===2&&xn.ready(),window.requestAnimationFrame(Ee)};le("title"),window.requestAnimationFrame(Ee)}function Y3(){const t=po.useRef(null),e=po.useRef(!1);return po.useEffect(()=>{e.current||!t.current||(e.current=!0,X3(F3,t.current))},[]),gv.jsx("div",{id:"game-root",ref:t,style:{width:"100%",height:"100%"}})}Mx(document.getElementById("root")).render(gv.jsx(Y3,{}));
