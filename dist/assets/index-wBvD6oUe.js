(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var yv={exports:{}},ku={},Mv={exports:{}},ot={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var bl=Symbol.for("react.element"),Dx=Symbol.for("react.portal"),Nx=Symbol.for("react.fragment"),Ux=Symbol.for("react.strict_mode"),Fx=Symbol.for("react.profiler"),Ox=Symbol.for("react.provider"),zx=Symbol.for("react.context"),kx=Symbol.for("react.forward_ref"),Bx=Symbol.for("react.suspense"),Hx=Symbol.for("react.memo"),Gx=Symbol.for("react.lazy"),k0=Symbol.iterator;function Vx(n){return n===null||typeof n!="object"?null:(n=k0&&n[k0]||n["@@iterator"],typeof n=="function"?n:null)}var Sv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},wv=Object.assign,Ev={};function Ja(n,e,t){this.props=n,this.context=e,this.refs=Ev,this.updater=t||Sv}Ja.prototype.isReactComponent={};Ja.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};Ja.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function Tv(){}Tv.prototype=Ja.prototype;function up(n,e,t){this.props=n,this.context=e,this.refs=Ev,this.updater=t||Sv}var fp=up.prototype=new Tv;fp.constructor=up;wv(fp,Ja.prototype);fp.isPureReactComponent=!0;var B0=Array.isArray,bv=Object.prototype.hasOwnProperty,hp={current:null},Av={key:!0,ref:!0,__self:!0,__source:!0};function Rv(n,e,t){var i,r={},s=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(s=""+e.key),e)bv.call(e,i)&&!Av.hasOwnProperty(i)&&(r[i]=e[i]);var o=arguments.length-2;if(o===1)r.children=t;else if(1<o){for(var l=Array(o),c=0;c<o;c++)l[c]=arguments[c+2];r.children=l}if(n&&n.defaultProps)for(i in o=n.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return{$$typeof:bl,type:n,key:s,ref:a,props:r,_owner:hp.current}}function Wx(n,e){return{$$typeof:bl,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function dp(n){return typeof n=="object"&&n!==null&&n.$$typeof===bl}function Xx(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var H0=/\/+/g;function uf(n,e){return typeof n=="object"&&n!==null&&n.key!=null?Xx(""+n.key):e.toString(36)}function Nc(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var a=!1;if(n===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(n.$$typeof){case bl:case Dx:a=!0}}if(a)return a=n,r=r(a),n=i===""?"."+uf(a,0):i,B0(r)?(t="",n!=null&&(t=n.replace(H0,"$&/")+"/"),Nc(r,e,t,"",function(c){return c})):r!=null&&(dp(r)&&(r=Wx(r,t+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(H0,"$&/")+"/")+n)),e.push(r)),1;if(a=0,i=i===""?".":i+":",B0(n))for(var o=0;o<n.length;o++){s=n[o];var l=i+uf(s,o);a+=Nc(s,e,t,l,r)}else if(l=Vx(n),typeof l=="function")for(n=l.call(n),o=0;!(s=n.next()).done;)s=s.value,l=i+uf(s,o++),a+=Nc(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function Ul(n,e,t){if(n==null)return n;var i=[],r=0;return Nc(n,i,"","",function(s){return e.call(t,s,r++)}),i}function Yx(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var $n={current:null},Uc={transition:null},$x={ReactCurrentDispatcher:$n,ReactCurrentBatchConfig:Uc,ReactCurrentOwner:hp};function Cv(){throw Error("act(...) is not supported in production builds of React.")}ot.Children={map:Ul,forEach:function(n,e,t){Ul(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return Ul(n,function(){e++}),e},toArray:function(n){return Ul(n,function(e){return e})||[]},only:function(n){if(!dp(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};ot.Component=Ja;ot.Fragment=Nx;ot.Profiler=Fx;ot.PureComponent=up;ot.StrictMode=Ux;ot.Suspense=Bx;ot.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=$x;ot.act=Cv;ot.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=wv({},n.props),r=n.key,s=n.ref,a=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,a=hp.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var o=n.type.defaultProps;for(l in e)bv.call(e,l)&&!Av.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&o!==void 0?o[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){o=Array(l);for(var c=0;c<l;c++)o[c]=arguments[c+2];i.children=o}return{$$typeof:bl,type:n.type,key:r,ref:s,props:i,_owner:a}};ot.createContext=function(n){return n={$$typeof:zx,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:Ox,_context:n},n.Consumer=n};ot.createElement=Rv;ot.createFactory=function(n){var e=Rv.bind(null,n);return e.type=n,e};ot.createRef=function(){return{current:null}};ot.forwardRef=function(n){return{$$typeof:kx,render:n}};ot.isValidElement=dp;ot.lazy=function(n){return{$$typeof:Gx,_payload:{_status:-1,_result:n},_init:Yx}};ot.memo=function(n,e){return{$$typeof:Hx,type:n,compare:e===void 0?null:e}};ot.startTransition=function(n){var e=Uc.transition;Uc.transition={};try{n()}finally{Uc.transition=e}};ot.unstable_act=Cv;ot.useCallback=function(n,e){return $n.current.useCallback(n,e)};ot.useContext=function(n){return $n.current.useContext(n)};ot.useDebugValue=function(){};ot.useDeferredValue=function(n){return $n.current.useDeferredValue(n)};ot.useEffect=function(n,e){return $n.current.useEffect(n,e)};ot.useId=function(){return $n.current.useId()};ot.useImperativeHandle=function(n,e,t){return $n.current.useImperativeHandle(n,e,t)};ot.useInsertionEffect=function(n,e){return $n.current.useInsertionEffect(n,e)};ot.useLayoutEffect=function(n,e){return $n.current.useLayoutEffect(n,e)};ot.useMemo=function(n,e){return $n.current.useMemo(n,e)};ot.useReducer=function(n,e,t){return $n.current.useReducer(n,e,t)};ot.useRef=function(n){return $n.current.useRef(n)};ot.useState=function(n){return $n.current.useState(n)};ot.useSyncExternalStore=function(n,e,t){return $n.current.useSyncExternalStore(n,e,t)};ot.useTransition=function(){return $n.current.useTransition()};ot.version="18.3.1";Mv.exports=ot;var Oo=Mv.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qx=Oo,Kx=Symbol.for("react.element"),Zx=Symbol.for("react.fragment"),Qx=Object.prototype.hasOwnProperty,Jx=qx.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,jx={key:!0,ref:!0,__self:!0,__source:!0};function Pv(n,e,t){var i,r={},s=null,a=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)Qx.call(e,i)&&!jx.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:Kx,type:n,key:s,ref:a,props:r,_owner:Jx.current}}ku.Fragment=Zx;ku.jsx=Pv;ku.jsxs=Pv;yv.exports=ku;var Lv=yv.exports;const Fc={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},ey="arcade-sdk",ty="arcade-host",Iv=2,Mh=/^[a-z][a-z0-9-]{1,23}$/,Dv=4096;let Oc={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:Fc,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},G0=!1,Sh=new Set,wh="",Eh=null,zo=!1,Th=null,Co=!1,zc="",Po=null;function ys(n){window.parent!==window&&window.parent.postMessage({ns:ey,v:Iv,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==ty||e.v!==Iv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(Sh=new Set(e.owned.filter(t=>typeof t=="string"&&Mh.test(t))),typeof e.saved=="string"&&e.saved.length<=Dv&&(wh=e.saved),Co=e.store===!0,zc=typeof e.coin=="string"&&Mh.test(e.coin)?e.coin:"",Po==null||Po(),Po=null):e.type==="continue"&&zo&&Eh?(zo=!1,Eh()):e.type==="pause"&&Th&&Th())});function ny(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);Po=()=>{window.clearTimeout(t),e()},ys({type:"hello"})})}const wn={ready(){G0||(G0=!0,ys({type:"ready"}))},gameplayStart(){zo=!1,ys({type:"gameplayStart"})},gameOver(n,e){zo=!e,ys({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){Oc=n},owns(n){return Sh.has(n)},setOwnedForPreview(n){Sh=new Set(n.filter(e=>Mh.test(e)))},onContinue(n){Eh=n},onPause(n){Th=n},hasStore(){return Co},hasContinue(){return Co&&zc!==""},openStore(){Co&&ys({type:"store"})},offerContinue(){Co&&zc&&zo&&ys({type:"store",item:zc})},loadSaved(){return wh},save(n){n.length>Dv||(wh=n,ys({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...Oc,stats:{...Oc.stats},camera:[...Oc.camera]}),writable:!1,configurable:!1});var Nv={exports:{}},xi={},Uv={exports:{}},Fv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(B,G){var Z=B.length;B.push(G);e:for(;0<Z;){var Q=Z-1>>>1,ge=B[Q];if(0<r(ge,G))B[Q]=G,B[Z]=ge,Z=Q;else break e}}function t(B){return B.length===0?null:B[0]}function i(B){if(B.length===0)return null;var G=B[0],Z=B.pop();if(Z!==G){B[0]=Z;e:for(var Q=0,ge=B.length,xe=ge>>>1;Q<xe;){var q=2*(Q+1)-1,X=B[q],D=q+1,j=B[D];if(0>r(X,Z))D<ge&&0>r(j,X)?(B[Q]=j,B[D]=Z,Q=D):(B[Q]=X,B[q]=Z,Q=q);else if(D<ge&&0>r(j,Z))B[Q]=j,B[D]=Z,Q=D;else break e}}return G}function r(B,G){var Z=B.sortIndex-G.sortIndex;return Z!==0?Z:B.id-G.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var a=Date,o=a.now();n.unstable_now=function(){return a.now()-o}}var l=[],c=[],h=1,d=null,f=3,m=!1,v=!1,M=!1,y=typeof setTimeout=="function"?setTimeout:null,p=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function x(B){for(var G=t(c);G!==null;){if(G.callback===null)i(c);else if(G.startTime<=B)i(c),G.sortIndex=G.expirationTime,e(l,G);else break;G=t(c)}}function u(B){if(M=!1,x(B),!v)if(t(l)!==null)v=!0,k(w);else{var G=t(c);G!==null&&L(u,G.startTime-B)}}function w(B,G){v=!1,M&&(M=!1,p(S),S=-1),m=!0;var Z=f;try{for(x(G),d=t(l);d!==null&&(!(d.expirationTime>G)||B&&!I());){var Q=d.callback;if(typeof Q=="function"){d.callback=null,f=d.priorityLevel;var ge=Q(d.expirationTime<=G);G=n.unstable_now(),typeof ge=="function"?d.callback=ge:d===t(l)&&i(l),x(G)}else i(l);d=t(l)}if(d!==null)var xe=!0;else{var q=t(c);q!==null&&L(u,q.startTime-G),xe=!1}return xe}finally{d=null,f=Z,m=!1}}var E=!1,_=null,S=-1,R=5,A=-1;function I(){return!(n.unstable_now()-A<R)}function P(){if(_!==null){var B=n.unstable_now();A=B;var G=!0;try{G=_(!0,B)}finally{G?O():(E=!1,_=null)}}else E=!1}var O;if(typeof g=="function")O=function(){g(P)};else if(typeof MessageChannel<"u"){var N=new MessageChannel,V=N.port2;N.port1.onmessage=P,O=function(){V.postMessage(null)}}else O=function(){y(P,0)};function k(B){_=B,E||(E=!0,O())}function L(B,G){S=y(function(){B(n.unstable_now())},G)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(B){B.callback=null},n.unstable_continueExecution=function(){v||m||(v=!0,k(w))},n.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<B?Math.floor(1e3/B):5},n.unstable_getCurrentPriorityLevel=function(){return f},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(B){switch(f){case 1:case 2:case 3:var G=3;break;default:G=f}var Z=f;f=G;try{return B()}finally{f=Z}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(B,G){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var Z=f;f=B;try{return G()}finally{f=Z}},n.unstable_scheduleCallback=function(B,G,Z){var Q=n.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?Q+Z:Q):Z=Q,B){case 1:var ge=-1;break;case 2:ge=250;break;case 5:ge=1073741823;break;case 4:ge=1e4;break;default:ge=5e3}return ge=Z+ge,B={id:h++,callback:G,priorityLevel:B,startTime:Z,expirationTime:ge,sortIndex:-1},Z>Q?(B.sortIndex=Z,e(c,B),t(l)===null&&B===t(c)&&(M?(p(S),S=-1):M=!0,L(u,Z-Q))):(B.sortIndex=ge,e(l,B),v||m||(v=!0,k(w))),B},n.unstable_shouldYield=I,n.unstable_wrapCallback=function(B){var G=f;return function(){var Z=f;f=G;try{return B.apply(this,arguments)}finally{f=Z}}}})(Fv);Uv.exports=Fv;var iy=Uv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ry=Oo,_i=iy;function Ee(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Ov=new Set,el={};function zs(n,e){za(n,e),za(n+"Capture",e)}function za(n,e){for(el[n]=e,n=0;n<e.length;n++)Ov.add(e[n])}var Ar=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),bh=Object.prototype.hasOwnProperty,sy=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,V0={},W0={};function ay(n){return bh.call(W0,n)?!0:bh.call(V0,n)?!1:sy.test(n)?W0[n]=!0:(V0[n]=!0,!1)}function oy(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function ly(n,e,t,i){if(e===null||typeof e>"u"||oy(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function qn(n,e,t,i,r,s,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=a}var yn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){yn[n]=new qn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];yn[e]=new qn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){yn[n]=new qn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){yn[n]=new qn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){yn[n]=new qn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){yn[n]=new qn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){yn[n]=new qn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){yn[n]=new qn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){yn[n]=new qn(n,5,!1,n.toLowerCase(),null,!1,!1)});var pp=/[\-:]([a-z])/g;function mp(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(pp,mp);yn[e]=new qn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(pp,mp);yn[e]=new qn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(pp,mp);yn[e]=new qn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){yn[n]=new qn(n,1,!1,n.toLowerCase(),null,!1,!1)});yn.xlinkHref=new qn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){yn[n]=new qn(n,1,!1,n.toLowerCase(),null,!0,!0)});function gp(n,e,t,i){var r=yn.hasOwnProperty(e)?yn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(ly(e,t,r,i)&&(t=null),i||r===null?ay(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var Ir=ry.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Fl=Symbol.for("react.element"),ma=Symbol.for("react.portal"),ga=Symbol.for("react.fragment"),vp=Symbol.for("react.strict_mode"),Ah=Symbol.for("react.profiler"),zv=Symbol.for("react.provider"),kv=Symbol.for("react.context"),_p=Symbol.for("react.forward_ref"),Rh=Symbol.for("react.suspense"),Ch=Symbol.for("react.suspense_list"),xp=Symbol.for("react.memo"),Hr=Symbol.for("react.lazy"),Bv=Symbol.for("react.offscreen"),X0=Symbol.iterator;function so(n){return n===null||typeof n!="object"?null:(n=X0&&n[X0]||n["@@iterator"],typeof n=="function"?n:null)}var Yt=Object.assign,ff;function Lo(n){if(ff===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);ff=e&&e[1]||""}return`
`+ff+n}var hf=!1;function df(n,e){if(!n||hf)return"";hf=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(n,[],e)}else{try{e.call()}catch(c){i=c}n.call(e.prototype)}else{try{throw Error()}catch(c){i=c}n()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),a=r.length-1,o=s.length-1;1<=a&&0<=o&&r[a]!==s[o];)o--;for(;1<=a&&0<=o;a--,o--)if(r[a]!==s[o]){if(a!==1||o!==1)do if(a--,o--,0>o||r[a]!==s[o]){var l=`
`+r[a].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=a&&0<=o);break}}}finally{hf=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?Lo(n):""}function cy(n){switch(n.tag){case 5:return Lo(n.type);case 16:return Lo("Lazy");case 13:return Lo("Suspense");case 19:return Lo("SuspenseList");case 0:case 2:case 15:return n=df(n.type,!1),n;case 11:return n=df(n.type.render,!1),n;case 1:return n=df(n.type,!0),n;default:return""}}function Ph(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case ga:return"Fragment";case ma:return"Portal";case Ah:return"Profiler";case vp:return"StrictMode";case Rh:return"Suspense";case Ch:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case kv:return(n.displayName||"Context")+".Consumer";case zv:return(n._context.displayName||"Context")+".Provider";case _p:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case xp:return e=n.displayName||null,e!==null?e:Ph(n.type)||"Memo";case Hr:e=n._payload,n=n._init;try{return Ph(n(e))}catch{}}return null}function uy(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Ph(e);case 8:return e===vp?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function as(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Hv(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function fy(n){var e=Hv(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function Ol(n){n._valueTracker||(n._valueTracker=fy(n))}function Gv(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=Hv(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function iu(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Lh(n,e){var t=e.checked;return Yt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function Y0(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=as(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Vv(n,e){e=e.checked,e!=null&&gp(n,"checked",e,!1)}function Ih(n,e){Vv(n,e);var t=as(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?Dh(n,e.type,t):e.hasOwnProperty("defaultValue")&&Dh(n,e.type,as(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function $0(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function Dh(n,e,t){(e!=="number"||iu(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var Io=Array.isArray;function Ra(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+as(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function Nh(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(Ee(91));return Yt({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function q0(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(Ee(92));if(Io(t)){if(1<t.length)throw Error(Ee(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:as(t)}}function Wv(n,e){var t=as(e.value),i=as(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function K0(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function Xv(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Uh(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?Xv(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var zl,Yv=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(zl=zl||document.createElement("div"),zl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=zl.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function tl(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var ko={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},hy=["Webkit","ms","Moz","O"];Object.keys(ko).forEach(function(n){hy.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),ko[e]=ko[n]})});function $v(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||ko.hasOwnProperty(n)&&ko[n]?(""+e).trim():e+"px"}function qv(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=$v(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var dy=Yt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Fh(n,e){if(e){if(dy[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(Ee(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(Ee(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(Ee(61))}if(e.style!=null&&typeof e.style!="object")throw Error(Ee(62))}}function Oh(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var zh=null;function yp(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var kh=null,Ca=null,Pa=null;function Z0(n){if(n=Cl(n)){if(typeof kh!="function")throw Error(Ee(280));var e=n.stateNode;e&&(e=Wu(e),kh(n.stateNode,n.type,e))}}function Kv(n){Ca?Pa?Pa.push(n):Pa=[n]:Ca=n}function Zv(){if(Ca){var n=Ca,e=Pa;if(Pa=Ca=null,Z0(n),e)for(n=0;n<e.length;n++)Z0(e[n])}}function Qv(n,e){return n(e)}function Jv(){}var pf=!1;function jv(n,e,t){if(pf)return n(e,t);pf=!0;try{return Qv(n,e,t)}finally{pf=!1,(Ca!==null||Pa!==null)&&(Jv(),Zv())}}function nl(n,e){var t=n.stateNode;if(t===null)return null;var i=Wu(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(Ee(231,e,typeof t));return t}var Bh=!1;if(Ar)try{var ao={};Object.defineProperty(ao,"passive",{get:function(){Bh=!0}}),window.addEventListener("test",ao,ao),window.removeEventListener("test",ao,ao)}catch{Bh=!1}function py(n,e,t,i,r,s,a,o,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(t,c)}catch(h){this.onError(h)}}var Bo=!1,ru=null,su=!1,Hh=null,my={onError:function(n){Bo=!0,ru=n}};function gy(n,e,t,i,r,s,a,o,l){Bo=!1,ru=null,py.apply(my,arguments)}function vy(n,e,t,i,r,s,a,o,l){if(gy.apply(this,arguments),Bo){if(Bo){var c=ru;Bo=!1,ru=null}else throw Error(Ee(198));su||(su=!0,Hh=c)}}function ks(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function e_(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function Q0(n){if(ks(n)!==n)throw Error(Ee(188))}function _y(n){var e=n.alternate;if(!e){if(e=ks(n),e===null)throw Error(Ee(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return Q0(r),n;if(s===i)return Q0(r),e;s=s.sibling}throw Error(Ee(188))}if(t.return!==i.return)t=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===t){a=!0,t=r,i=s;break}if(o===i){a=!0,i=r,t=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===t){a=!0,t=s,i=r;break}if(o===i){a=!0,i=s,t=r;break}o=o.sibling}if(!a)throw Error(Ee(189))}}if(t.alternate!==i)throw Error(Ee(190))}if(t.tag!==3)throw Error(Ee(188));return t.stateNode.current===t?n:e}function t_(n){return n=_y(n),n!==null?n_(n):null}function n_(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=n_(n);if(e!==null)return e;n=n.sibling}return null}var i_=_i.unstable_scheduleCallback,J0=_i.unstable_cancelCallback,xy=_i.unstable_shouldYield,yy=_i.unstable_requestPaint,Kt=_i.unstable_now,My=_i.unstable_getCurrentPriorityLevel,Mp=_i.unstable_ImmediatePriority,r_=_i.unstable_UserBlockingPriority,au=_i.unstable_NormalPriority,Sy=_i.unstable_LowPriority,s_=_i.unstable_IdlePriority,Bu=null,sr=null;function wy(n){if(sr&&typeof sr.onCommitFiberRoot=="function")try{sr.onCommitFiberRoot(Bu,n,void 0,(n.current.flags&128)===128)}catch{}}var Xi=Math.clz32?Math.clz32:by,Ey=Math.log,Ty=Math.LN2;function by(n){return n>>>=0,n===0?32:31-(Ey(n)/Ty|0)|0}var kl=64,Bl=4194304;function Do(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function ou(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,a=t&268435455;if(a!==0){var o=a&~r;o!==0?i=Do(o):(s&=a,s!==0&&(i=Do(s)))}else a=t&~r,a!==0?i=Do(a):s!==0&&(i=Do(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Xi(e),r=1<<t,i|=n[t],e&=~r;return i}function Ay(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ry(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var a=31-Xi(s),o=1<<a,l=r[a];l===-1?(!(o&t)||o&i)&&(r[a]=Ay(o,e)):l<=e&&(n.expiredLanes|=o),s&=~o}}function Gh(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function a_(){var n=kl;return kl<<=1,!(kl&4194240)&&(kl=64),n}function mf(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function Al(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Xi(e),n[e]=t}function Cy(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Xi(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function Sp(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Xi(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var bt=0;function o_(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var l_,wp,c_,u_,f_,Vh=!1,Hl=[],Jr=null,jr=null,es=null,il=new Map,rl=new Map,Wr=[],Py="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function j0(n,e){switch(n){case"focusin":case"focusout":Jr=null;break;case"dragenter":case"dragleave":jr=null;break;case"mouseover":case"mouseout":es=null;break;case"pointerover":case"pointerout":il.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":rl.delete(e.pointerId)}}function oo(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Cl(e),e!==null&&wp(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function Ly(n,e,t,i,r){switch(e){case"focusin":return Jr=oo(Jr,n,e,t,i,r),!0;case"dragenter":return jr=oo(jr,n,e,t,i,r),!0;case"mouseover":return es=oo(es,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return il.set(s,oo(il.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,rl.set(s,oo(rl.get(s)||null,n,e,t,i,r)),!0}return!1}function h_(n){var e=Es(n.target);if(e!==null){var t=ks(e);if(t!==null){if(e=t.tag,e===13){if(e=e_(t),e!==null){n.blockedOn=e,f_(n.priority,function(){c_(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function kc(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=Wh(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);zh=i,t.target.dispatchEvent(i),zh=null}else return e=Cl(t),e!==null&&wp(e),n.blockedOn=t,!1;e.shift()}return!0}function em(n,e,t){kc(n)&&t.delete(e)}function Iy(){Vh=!1,Jr!==null&&kc(Jr)&&(Jr=null),jr!==null&&kc(jr)&&(jr=null),es!==null&&kc(es)&&(es=null),il.forEach(em),rl.forEach(em)}function lo(n,e){n.blockedOn===e&&(n.blockedOn=null,Vh||(Vh=!0,_i.unstable_scheduleCallback(_i.unstable_NormalPriority,Iy)))}function sl(n){function e(r){return lo(r,n)}if(0<Hl.length){lo(Hl[0],n);for(var t=1;t<Hl.length;t++){var i=Hl[t];i.blockedOn===n&&(i.blockedOn=null)}}for(Jr!==null&&lo(Jr,n),jr!==null&&lo(jr,n),es!==null&&lo(es,n),il.forEach(e),rl.forEach(e),t=0;t<Wr.length;t++)i=Wr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Wr.length&&(t=Wr[0],t.blockedOn===null);)h_(t),t.blockedOn===null&&Wr.shift()}var La=Ir.ReactCurrentBatchConfig,lu=!0;function Dy(n,e,t,i){var r=bt,s=La.transition;La.transition=null;try{bt=1,Ep(n,e,t,i)}finally{bt=r,La.transition=s}}function Ny(n,e,t,i){var r=bt,s=La.transition;La.transition=null;try{bt=4,Ep(n,e,t,i)}finally{bt=r,La.transition=s}}function Ep(n,e,t,i){if(lu){var r=Wh(n,e,t,i);if(r===null)Tf(n,e,i,cu,t),j0(n,i);else if(Ly(r,n,e,t,i))i.stopPropagation();else if(j0(n,i),e&4&&-1<Py.indexOf(n)){for(;r!==null;){var s=Cl(r);if(s!==null&&l_(s),s=Wh(n,e,t,i),s===null&&Tf(n,e,i,cu,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else Tf(n,e,i,null,t)}}var cu=null;function Wh(n,e,t,i){if(cu=null,n=yp(i),n=Es(n),n!==null)if(e=ks(n),e===null)n=null;else if(t=e.tag,t===13){if(n=e_(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return cu=n,null}function d_(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(My()){case Mp:return 1;case r_:return 4;case au:case Sy:return 16;case s_:return 536870912;default:return 16}default:return 16}}var qr=null,Tp=null,Bc=null;function p_(){if(Bc)return Bc;var n,e=Tp,t=e.length,i,r="value"in qr?qr.value:qr.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var a=t-n;for(i=1;i<=a&&e[t-i]===r[s-i];i++);return Bc=r.slice(n,1<i?1-i:void 0)}function Hc(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function Gl(){return!0}function tm(){return!1}function yi(n){function e(t,i,r,s,a){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in n)n.hasOwnProperty(o)&&(t=n[o],this[o]=t?t(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Gl:tm,this.isPropagationStopped=tm,this}return Yt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Gl)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Gl)},persist:function(){},isPersistent:Gl}),e}var ja={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},bp=yi(ja),Rl=Yt({},ja,{view:0,detail:0}),Uy=yi(Rl),gf,vf,co,Hu=Yt({},Rl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ap,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==co&&(co&&n.type==="mousemove"?(gf=n.screenX-co.screenX,vf=n.screenY-co.screenY):vf=gf=0,co=n),gf)},movementY:function(n){return"movementY"in n?n.movementY:vf}}),nm=yi(Hu),Fy=Yt({},Hu,{dataTransfer:0}),Oy=yi(Fy),zy=Yt({},Rl,{relatedTarget:0}),_f=yi(zy),ky=Yt({},ja,{animationName:0,elapsedTime:0,pseudoElement:0}),By=yi(ky),Hy=Yt({},ja,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),Gy=yi(Hy),Vy=Yt({},ja,{data:0}),im=yi(Vy),Wy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Xy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Yy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function $y(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=Yy[n])?!!e[n]:!1}function Ap(){return $y}var qy=Yt({},Rl,{key:function(n){if(n.key){var e=Wy[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=Hc(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?Xy[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ap,charCode:function(n){return n.type==="keypress"?Hc(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Hc(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Ky=yi(qy),Zy=Yt({},Hu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),rm=yi(Zy),Qy=Yt({},Rl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ap}),Jy=yi(Qy),jy=Yt({},ja,{propertyName:0,elapsedTime:0,pseudoElement:0}),eM=yi(jy),tM=Yt({},Hu,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),nM=yi(tM),iM=[9,13,27,32],Rp=Ar&&"CompositionEvent"in window,Ho=null;Ar&&"documentMode"in document&&(Ho=document.documentMode);var rM=Ar&&"TextEvent"in window&&!Ho,m_=Ar&&(!Rp||Ho&&8<Ho&&11>=Ho),sm=" ",am=!1;function g_(n,e){switch(n){case"keyup":return iM.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function v_(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var va=!1;function sM(n,e){switch(n){case"compositionend":return v_(e);case"keypress":return e.which!==32?null:(am=!0,sm);case"textInput":return n=e.data,n===sm&&am?null:n;default:return null}}function aM(n,e){if(va)return n==="compositionend"||!Rp&&g_(n,e)?(n=p_(),Bc=Tp=qr=null,va=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return m_&&e.locale!=="ko"?null:e.data;default:return null}}var oM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function om(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!oM[n.type]:e==="textarea"}function __(n,e,t,i){Kv(i),e=uu(e,"onChange"),0<e.length&&(t=new bp("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var Go=null,al=null;function lM(n){C_(n,0)}function Gu(n){var e=ya(n);if(Gv(e))return n}function cM(n,e){if(n==="change")return e}var x_=!1;if(Ar){var xf;if(Ar){var yf="oninput"in document;if(!yf){var lm=document.createElement("div");lm.setAttribute("oninput","return;"),yf=typeof lm.oninput=="function"}xf=yf}else xf=!1;x_=xf&&(!document.documentMode||9<document.documentMode)}function cm(){Go&&(Go.detachEvent("onpropertychange",y_),al=Go=null)}function y_(n){if(n.propertyName==="value"&&Gu(al)){var e=[];__(e,al,n,yp(n)),jv(lM,e)}}function uM(n,e,t){n==="focusin"?(cm(),Go=e,al=t,Go.attachEvent("onpropertychange",y_)):n==="focusout"&&cm()}function fM(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Gu(al)}function hM(n,e){if(n==="click")return Gu(e)}function dM(n,e){if(n==="input"||n==="change")return Gu(e)}function pM(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var $i=typeof Object.is=="function"?Object.is:pM;function ol(n,e){if($i(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!bh.call(e,r)||!$i(n[r],e[r]))return!1}return!0}function um(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function fm(n,e){var t=um(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=um(t)}}function M_(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?M_(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function S_(){for(var n=window,e=iu();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=iu(n.document)}return e}function Cp(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function mM(n){var e=S_(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&M_(t.ownerDocument.documentElement,t)){if(i!==null&&Cp(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=fm(t,s);var a=fm(t,i);r&&a&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==a.node||n.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var gM=Ar&&"documentMode"in document&&11>=document.documentMode,_a=null,Xh=null,Vo=null,Yh=!1;function hm(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Yh||_a==null||_a!==iu(i)||(i=_a,"selectionStart"in i&&Cp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Vo&&ol(Vo,i)||(Vo=i,i=uu(Xh,"onSelect"),0<i.length&&(e=new bp("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=_a)))}function Vl(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var xa={animationend:Vl("Animation","AnimationEnd"),animationiteration:Vl("Animation","AnimationIteration"),animationstart:Vl("Animation","AnimationStart"),transitionend:Vl("Transition","TransitionEnd")},Mf={},w_={};Ar&&(w_=document.createElement("div").style,"AnimationEvent"in window||(delete xa.animationend.animation,delete xa.animationiteration.animation,delete xa.animationstart.animation),"TransitionEvent"in window||delete xa.transitionend.transition);function Vu(n){if(Mf[n])return Mf[n];if(!xa[n])return n;var e=xa[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in w_)return Mf[n]=e[t];return n}var E_=Vu("animationend"),T_=Vu("animationiteration"),b_=Vu("animationstart"),A_=Vu("transitionend"),R_=new Map,dm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function cs(n,e){R_.set(n,e),zs(e,[n])}for(var Sf=0;Sf<dm.length;Sf++){var wf=dm[Sf],vM=wf.toLowerCase(),_M=wf[0].toUpperCase()+wf.slice(1);cs(vM,"on"+_M)}cs(E_,"onAnimationEnd");cs(T_,"onAnimationIteration");cs(b_,"onAnimationStart");cs("dblclick","onDoubleClick");cs("focusin","onFocus");cs("focusout","onBlur");cs(A_,"onTransitionEnd");za("onMouseEnter",["mouseout","mouseover"]);za("onMouseLeave",["mouseout","mouseover"]);za("onPointerEnter",["pointerout","pointerover"]);za("onPointerLeave",["pointerout","pointerover"]);zs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));zs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));zs("onBeforeInput",["compositionend","keypress","textInput","paste"]);zs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));zs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));zs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var No="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),xM=new Set("cancel close invalid load scroll toggle".split(" ").concat(No));function pm(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,vy(i,e,void 0,n),n.currentTarget=null}function C_(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==s&&r.isPropagationStopped())break e;pm(r,o,c),s=l}else for(a=0;a<i.length;a++){if(o=i[a],l=o.instance,c=o.currentTarget,o=o.listener,l!==s&&r.isPropagationStopped())break e;pm(r,o,c),s=l}}}if(su)throw n=Hh,su=!1,Hh=null,n}function Dt(n,e){var t=e[Qh];t===void 0&&(t=e[Qh]=new Set);var i=n+"__bubble";t.has(i)||(P_(e,n,2,!1),t.add(i))}function Ef(n,e,t){var i=0;e&&(i|=4),P_(t,n,i,e)}var Wl="_reactListening"+Math.random().toString(36).slice(2);function ll(n){if(!n[Wl]){n[Wl]=!0,Ov.forEach(function(t){t!=="selectionchange"&&(xM.has(t)||Ef(t,!1,n),Ef(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Wl]||(e[Wl]=!0,Ef("selectionchange",!1,e))}}function P_(n,e,t,i){switch(d_(e)){case 1:var r=Dy;break;case 4:r=Ny;break;default:r=Ep}t=r.bind(null,e,t,n),r=void 0,!Bh||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function Tf(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var l=a.tag;if((l===3||l===4)&&(l=a.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;a=a.return}for(;o!==null;){if(a=Es(o),a===null)return;if(l=a.tag,l===5||l===6){i=s=a;continue e}o=o.parentNode}}i=i.return}jv(function(){var c=s,h=yp(t),d=[];e:{var f=R_.get(n);if(f!==void 0){var m=bp,v=n;switch(n){case"keypress":if(Hc(t)===0)break e;case"keydown":case"keyup":m=Ky;break;case"focusin":v="focus",m=_f;break;case"focusout":v="blur",m=_f;break;case"beforeblur":case"afterblur":m=_f;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=nm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=Oy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=Jy;break;case E_:case T_:case b_:m=By;break;case A_:m=eM;break;case"scroll":m=Uy;break;case"wheel":m=nM;break;case"copy":case"cut":case"paste":m=Gy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=rm}var M=(e&4)!==0,y=!M&&n==="scroll",p=M?f!==null?f+"Capture":null:f;M=[];for(var g=c,x;g!==null;){x=g;var u=x.stateNode;if(x.tag===5&&u!==null&&(x=u,p!==null&&(u=nl(g,p),u!=null&&M.push(cl(g,u,x)))),y)break;g=g.return}0<M.length&&(f=new m(f,v,null,t,h),d.push({event:f,listeners:M}))}}if(!(e&7)){e:{if(f=n==="mouseover"||n==="pointerover",m=n==="mouseout"||n==="pointerout",f&&t!==zh&&(v=t.relatedTarget||t.fromElement)&&(Es(v)||v[Rr]))break e;if((m||f)&&(f=h.window===h?h:(f=h.ownerDocument)?f.defaultView||f.parentWindow:window,m?(v=t.relatedTarget||t.toElement,m=c,v=v?Es(v):null,v!==null&&(y=ks(v),v!==y||v.tag!==5&&v.tag!==6)&&(v=null)):(m=null,v=c),m!==v)){if(M=nm,u="onMouseLeave",p="onMouseEnter",g="mouse",(n==="pointerout"||n==="pointerover")&&(M=rm,u="onPointerLeave",p="onPointerEnter",g="pointer"),y=m==null?f:ya(m),x=v==null?f:ya(v),f=new M(u,g+"leave",m,t,h),f.target=y,f.relatedTarget=x,u=null,Es(h)===c&&(M=new M(p,g+"enter",v,t,h),M.target=x,M.relatedTarget=y,u=M),y=u,m&&v)t:{for(M=m,p=v,g=0,x=M;x;x=Vs(x))g++;for(x=0,u=p;u;u=Vs(u))x++;for(;0<g-x;)M=Vs(M),g--;for(;0<x-g;)p=Vs(p),x--;for(;g--;){if(M===p||p!==null&&M===p.alternate)break t;M=Vs(M),p=Vs(p)}M=null}else M=null;m!==null&&mm(d,f,m,M,!1),v!==null&&y!==null&&mm(d,y,v,M,!0)}}e:{if(f=c?ya(c):window,m=f.nodeName&&f.nodeName.toLowerCase(),m==="select"||m==="input"&&f.type==="file")var w=cM;else if(om(f))if(x_)w=dM;else{w=fM;var E=uM}else(m=f.nodeName)&&m.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(w=hM);if(w&&(w=w(n,c))){__(d,w,t,h);break e}E&&E(n,f,c),n==="focusout"&&(E=f._wrapperState)&&E.controlled&&f.type==="number"&&Dh(f,"number",f.value)}switch(E=c?ya(c):window,n){case"focusin":(om(E)||E.contentEditable==="true")&&(_a=E,Xh=c,Vo=null);break;case"focusout":Vo=Xh=_a=null;break;case"mousedown":Yh=!0;break;case"contextmenu":case"mouseup":case"dragend":Yh=!1,hm(d,t,h);break;case"selectionchange":if(gM)break;case"keydown":case"keyup":hm(d,t,h)}var _;if(Rp)e:{switch(n){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else va?g_(n,t)&&(S="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(S="onCompositionStart");S&&(m_&&t.locale!=="ko"&&(va||S!=="onCompositionStart"?S==="onCompositionEnd"&&va&&(_=p_()):(qr=h,Tp="value"in qr?qr.value:qr.textContent,va=!0)),E=uu(c,S),0<E.length&&(S=new im(S,n,null,t,h),d.push({event:S,listeners:E}),_?S.data=_:(_=v_(t),_!==null&&(S.data=_)))),(_=rM?sM(n,t):aM(n,t))&&(c=uu(c,"onBeforeInput"),0<c.length&&(h=new im("onBeforeInput","beforeinput",null,t,h),d.push({event:h,listeners:c}),h.data=_))}C_(d,e)})}function cl(n,e,t){return{instance:n,listener:e,currentTarget:t}}function uu(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=nl(n,t),s!=null&&i.unshift(cl(n,s,r)),s=nl(n,e),s!=null&&i.push(cl(n,s,r))),n=n.return}return i}function Vs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function mm(n,e,t,i,r){for(var s=e._reactName,a=[];t!==null&&t!==i;){var o=t,l=o.alternate,c=o.stateNode;if(l!==null&&l===i)break;o.tag===5&&c!==null&&(o=c,r?(l=nl(t,s),l!=null&&a.unshift(cl(t,l,o))):r||(l=nl(t,s),l!=null&&a.push(cl(t,l,o)))),t=t.return}a.length!==0&&n.push({event:e,listeners:a})}var yM=/\r\n?/g,MM=/\u0000|\uFFFD/g;function gm(n){return(typeof n=="string"?n:""+n).replace(yM,`
`).replace(MM,"")}function Xl(n,e,t){if(e=gm(e),gm(n)!==e&&t)throw Error(Ee(425))}function fu(){}var $h=null,qh=null;function Kh(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Zh=typeof setTimeout=="function"?setTimeout:void 0,SM=typeof clearTimeout=="function"?clearTimeout:void 0,vm=typeof Promise=="function"?Promise:void 0,wM=typeof queueMicrotask=="function"?queueMicrotask:typeof vm<"u"?function(n){return vm.resolve(null).then(n).catch(EM)}:Zh;function EM(n){setTimeout(function(){throw n})}function bf(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),sl(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);sl(e)}function ts(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function _m(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var eo=Math.random().toString(36).slice(2),ir="__reactFiber$"+eo,ul="__reactProps$"+eo,Rr="__reactContainer$"+eo,Qh="__reactEvents$"+eo,TM="__reactListeners$"+eo,bM="__reactHandles$"+eo;function Es(n){var e=n[ir];if(e)return e;for(var t=n.parentNode;t;){if(e=t[Rr]||t[ir]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=_m(n);n!==null;){if(t=n[ir])return t;n=_m(n)}return e}n=t,t=n.parentNode}return null}function Cl(n){return n=n[ir]||n[Rr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function ya(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(Ee(33))}function Wu(n){return n[ul]||null}var Jh=[],Ma=-1;function us(n){return{current:n}}function Ut(n){0>Ma||(n.current=Jh[Ma],Jh[Ma]=null,Ma--)}function Lt(n,e){Ma++,Jh[Ma]=n.current,n.current=e}var os={},Fn=us(os),ti=us(!1),Ls=os;function ka(n,e){var t=n.type.contextTypes;if(!t)return os;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function ni(n){return n=n.childContextTypes,n!=null}function hu(){Ut(ti),Ut(Fn)}function xm(n,e,t){if(Fn.current!==os)throw Error(Ee(168));Lt(Fn,e),Lt(ti,t)}function L_(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(Ee(108,uy(n)||"Unknown",r));return Yt({},t,i)}function du(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||os,Ls=Fn.current,Lt(Fn,n),Lt(ti,ti.current),!0}function ym(n,e,t){var i=n.stateNode;if(!i)throw Error(Ee(169));t?(n=L_(n,e,Ls),i.__reactInternalMemoizedMergedChildContext=n,Ut(ti),Ut(Fn),Lt(Fn,n)):Ut(ti),Lt(ti,t)}var _r=null,Xu=!1,Af=!1;function I_(n){_r===null?_r=[n]:_r.push(n)}function AM(n){Xu=!0,I_(n)}function fs(){if(!Af&&_r!==null){Af=!0;var n=0,e=bt;try{var t=_r;for(bt=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}_r=null,Xu=!1}catch(r){throw _r!==null&&(_r=_r.slice(n+1)),i_(Mp,fs),r}finally{bt=e,Af=!1}}return null}var Sa=[],wa=0,pu=null,mu=0,Ei=[],Ti=0,Is=null,xr=1,yr="";function Ms(n,e){Sa[wa++]=mu,Sa[wa++]=pu,pu=n,mu=e}function D_(n,e,t){Ei[Ti++]=xr,Ei[Ti++]=yr,Ei[Ti++]=Is,Is=n;var i=xr;n=yr;var r=32-Xi(i)-1;i&=~(1<<r),t+=1;var s=32-Xi(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,xr=1<<32-Xi(e)+r|t<<r|i,yr=s+n}else xr=1<<s|t<<r|i,yr=n}function Pp(n){n.return!==null&&(Ms(n,1),D_(n,1,0))}function Lp(n){for(;n===pu;)pu=Sa[--wa],Sa[wa]=null,mu=Sa[--wa],Sa[wa]=null;for(;n===Is;)Is=Ei[--Ti],Ei[Ti]=null,yr=Ei[--Ti],Ei[Ti]=null,xr=Ei[--Ti],Ei[Ti]=null}var vi=null,mi=null,kt=!1,Gi=null;function N_(n,e){var t=Ai(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function Mm(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,vi=n,mi=ts(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,vi=n,mi=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=Is!==null?{id:xr,overflow:yr}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=Ai(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,vi=n,mi=null,!0):!1;default:return!1}}function jh(n){return(n.mode&1)!==0&&(n.flags&128)===0}function ed(n){if(kt){var e=mi;if(e){var t=e;if(!Mm(n,e)){if(jh(n))throw Error(Ee(418));e=ts(t.nextSibling);var i=vi;e&&Mm(n,e)?N_(i,t):(n.flags=n.flags&-4097|2,kt=!1,vi=n)}}else{if(jh(n))throw Error(Ee(418));n.flags=n.flags&-4097|2,kt=!1,vi=n}}}function Sm(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;vi=n}function Yl(n){if(n!==vi)return!1;if(!kt)return Sm(n),kt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!Kh(n.type,n.memoizedProps)),e&&(e=mi)){if(jh(n))throw U_(),Error(Ee(418));for(;e;)N_(n,e),e=ts(e.nextSibling)}if(Sm(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(Ee(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){mi=ts(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}mi=null}}else mi=vi?ts(n.stateNode.nextSibling):null;return!0}function U_(){for(var n=mi;n;)n=ts(n.nextSibling)}function Ba(){mi=vi=null,kt=!1}function Ip(n){Gi===null?Gi=[n]:Gi.push(n)}var RM=Ir.ReactCurrentBatchConfig;function uo(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(Ee(309));var i=t.stateNode}if(!i)throw Error(Ee(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(a){var o=r.refs;a===null?delete o[s]:o[s]=a},e._stringRef=s,e)}if(typeof n!="string")throw Error(Ee(284));if(!t._owner)throw Error(Ee(290,n))}return n}function $l(n,e){throw n=Object.prototype.toString.call(e),Error(Ee(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function wm(n){var e=n._init;return e(n._payload)}function F_(n){function e(p,g){if(n){var x=p.deletions;x===null?(p.deletions=[g],p.flags|=16):x.push(g)}}function t(p,g){if(!n)return null;for(;g!==null;)e(p,g),g=g.sibling;return null}function i(p,g){for(p=new Map;g!==null;)g.key!==null?p.set(g.key,g):p.set(g.index,g),g=g.sibling;return p}function r(p,g){return p=ss(p,g),p.index=0,p.sibling=null,p}function s(p,g,x){return p.index=x,n?(x=p.alternate,x!==null?(x=x.index,x<g?(p.flags|=2,g):x):(p.flags|=2,g)):(p.flags|=1048576,g)}function a(p){return n&&p.alternate===null&&(p.flags|=2),p}function o(p,g,x,u){return g===null||g.tag!==6?(g=Nf(x,p.mode,u),g.return=p,g):(g=r(g,x),g.return=p,g)}function l(p,g,x,u){var w=x.type;return w===ga?h(p,g,x.props.children,u,x.key):g!==null&&(g.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Hr&&wm(w)===g.type)?(u=r(g,x.props),u.ref=uo(p,g,x),u.return=p,u):(u=qc(x.type,x.key,x.props,null,p.mode,u),u.ref=uo(p,g,x),u.return=p,u)}function c(p,g,x,u){return g===null||g.tag!==4||g.stateNode.containerInfo!==x.containerInfo||g.stateNode.implementation!==x.implementation?(g=Uf(x,p.mode,u),g.return=p,g):(g=r(g,x.children||[]),g.return=p,g)}function h(p,g,x,u,w){return g===null||g.tag!==7?(g=Cs(x,p.mode,u,w),g.return=p,g):(g=r(g,x),g.return=p,g)}function d(p,g,x){if(typeof g=="string"&&g!==""||typeof g=="number")return g=Nf(""+g,p.mode,x),g.return=p,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Fl:return x=qc(g.type,g.key,g.props,null,p.mode,x),x.ref=uo(p,null,g),x.return=p,x;case ma:return g=Uf(g,p.mode,x),g.return=p,g;case Hr:var u=g._init;return d(p,u(g._payload),x)}if(Io(g)||so(g))return g=Cs(g,p.mode,x,null),g.return=p,g;$l(p,g)}return null}function f(p,g,x,u){var w=g!==null?g.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return w!==null?null:o(p,g,""+x,u);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Fl:return x.key===w?l(p,g,x,u):null;case ma:return x.key===w?c(p,g,x,u):null;case Hr:return w=x._init,f(p,g,w(x._payload),u)}if(Io(x)||so(x))return w!==null?null:h(p,g,x,u,null);$l(p,x)}return null}function m(p,g,x,u,w){if(typeof u=="string"&&u!==""||typeof u=="number")return p=p.get(x)||null,o(g,p,""+u,w);if(typeof u=="object"&&u!==null){switch(u.$$typeof){case Fl:return p=p.get(u.key===null?x:u.key)||null,l(g,p,u,w);case ma:return p=p.get(u.key===null?x:u.key)||null,c(g,p,u,w);case Hr:var E=u._init;return m(p,g,x,E(u._payload),w)}if(Io(u)||so(u))return p=p.get(x)||null,h(g,p,u,w,null);$l(g,u)}return null}function v(p,g,x,u){for(var w=null,E=null,_=g,S=g=0,R=null;_!==null&&S<x.length;S++){_.index>S?(R=_,_=null):R=_.sibling;var A=f(p,_,x[S],u);if(A===null){_===null&&(_=R);break}n&&_&&A.alternate===null&&e(p,_),g=s(A,g,S),E===null?w=A:E.sibling=A,E=A,_=R}if(S===x.length)return t(p,_),kt&&Ms(p,S),w;if(_===null){for(;S<x.length;S++)_=d(p,x[S],u),_!==null&&(g=s(_,g,S),E===null?w=_:E.sibling=_,E=_);return kt&&Ms(p,S),w}for(_=i(p,_);S<x.length;S++)R=m(_,p,S,x[S],u),R!==null&&(n&&R.alternate!==null&&_.delete(R.key===null?S:R.key),g=s(R,g,S),E===null?w=R:E.sibling=R,E=R);return n&&_.forEach(function(I){return e(p,I)}),kt&&Ms(p,S),w}function M(p,g,x,u){var w=so(x);if(typeof w!="function")throw Error(Ee(150));if(x=w.call(x),x==null)throw Error(Ee(151));for(var E=w=null,_=g,S=g=0,R=null,A=x.next();_!==null&&!A.done;S++,A=x.next()){_.index>S?(R=_,_=null):R=_.sibling;var I=f(p,_,A.value,u);if(I===null){_===null&&(_=R);break}n&&_&&I.alternate===null&&e(p,_),g=s(I,g,S),E===null?w=I:E.sibling=I,E=I,_=R}if(A.done)return t(p,_),kt&&Ms(p,S),w;if(_===null){for(;!A.done;S++,A=x.next())A=d(p,A.value,u),A!==null&&(g=s(A,g,S),E===null?w=A:E.sibling=A,E=A);return kt&&Ms(p,S),w}for(_=i(p,_);!A.done;S++,A=x.next())A=m(_,p,S,A.value,u),A!==null&&(n&&A.alternate!==null&&_.delete(A.key===null?S:A.key),g=s(A,g,S),E===null?w=A:E.sibling=A,E=A);return n&&_.forEach(function(P){return e(p,P)}),kt&&Ms(p,S),w}function y(p,g,x,u){if(typeof x=="object"&&x!==null&&x.type===ga&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case Fl:e:{for(var w=x.key,E=g;E!==null;){if(E.key===w){if(w=x.type,w===ga){if(E.tag===7){t(p,E.sibling),g=r(E,x.props.children),g.return=p,p=g;break e}}else if(E.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Hr&&wm(w)===E.type){t(p,E.sibling),g=r(E,x.props),g.ref=uo(p,E,x),g.return=p,p=g;break e}t(p,E);break}else e(p,E);E=E.sibling}x.type===ga?(g=Cs(x.props.children,p.mode,u,x.key),g.return=p,p=g):(u=qc(x.type,x.key,x.props,null,p.mode,u),u.ref=uo(p,g,x),u.return=p,p=u)}return a(p);case ma:e:{for(E=x.key;g!==null;){if(g.key===E)if(g.tag===4&&g.stateNode.containerInfo===x.containerInfo&&g.stateNode.implementation===x.implementation){t(p,g.sibling),g=r(g,x.children||[]),g.return=p,p=g;break e}else{t(p,g);break}else e(p,g);g=g.sibling}g=Uf(x,p.mode,u),g.return=p,p=g}return a(p);case Hr:return E=x._init,y(p,g,E(x._payload),u)}if(Io(x))return v(p,g,x,u);if(so(x))return M(p,g,x,u);$l(p,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,g!==null&&g.tag===6?(t(p,g.sibling),g=r(g,x),g.return=p,p=g):(t(p,g),g=Nf(x,p.mode,u),g.return=p,p=g),a(p)):t(p,g)}return y}var Ha=F_(!0),O_=F_(!1),gu=us(null),vu=null,Ea=null,Dp=null;function Np(){Dp=Ea=vu=null}function Up(n){var e=gu.current;Ut(gu),n._currentValue=e}function td(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function Ia(n,e){vu=n,Dp=Ea=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(jn=!0),n.firstContext=null)}function Pi(n){var e=n._currentValue;if(Dp!==n)if(n={context:n,memoizedValue:e,next:null},Ea===null){if(vu===null)throw Error(Ee(308));Ea=n,vu.dependencies={lanes:0,firstContext:n}}else Ea=Ea.next=n;return e}var Ts=null;function Fp(n){Ts===null?Ts=[n]:Ts.push(n)}function z_(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,Fp(e)):(t.next=r.next,r.next=t),e.interleaved=t,Cr(n,i)}function Cr(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Gr=!1;function Op(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function k_(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Sr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function ns(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,gt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Cr(n,t)}return r=i.interleaved,r===null?(e.next=e,Fp(i)):(e.next=r.next,r.next=e),i.interleaved=e,Cr(n,t)}function Gc(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Sp(n,t)}}function Em(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var a={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=a:s=s.next=a,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function _u(n,e,t,i){var r=n.updateQueue;Gr=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var l=o,c=l.next;l.next=null,a===null?s=c:a.next=c,a=l;var h=n.alternate;h!==null&&(h=h.updateQueue,o=h.lastBaseUpdate,o!==a&&(o===null?h.firstBaseUpdate=c:o.next=c,h.lastBaseUpdate=l))}if(s!==null){var d=r.baseState;a=0,h=c=l=null,o=s;do{var f=o.lane,m=o.eventTime;if((i&f)===f){h!==null&&(h=h.next={eventTime:m,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var v=n,M=o;switch(f=e,m=t,M.tag){case 1:if(v=M.payload,typeof v=="function"){d=v.call(m,d,f);break e}d=v;break e;case 3:v.flags=v.flags&-65537|128;case 0:if(v=M.payload,f=typeof v=="function"?v.call(m,d,f):v,f==null)break e;d=Yt({},d,f);break e;case 2:Gr=!0}}o.callback!==null&&o.lane!==0&&(n.flags|=64,f=r.effects,f===null?r.effects=[o]:f.push(o))}else m={eventTime:m,lane:f,tag:o.tag,payload:o.payload,callback:o.callback,next:null},h===null?(c=h=m,l=d):h=h.next=m,a|=f;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;f=o,o=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(h===null&&(l=d),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=h,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Ns|=a,n.lanes=a,n.memoizedState=d}}function Tm(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(Ee(191,r));r.call(i)}}}var Pl={},ar=us(Pl),fl=us(Pl),hl=us(Pl);function bs(n){if(n===Pl)throw Error(Ee(174));return n}function zp(n,e){switch(Lt(hl,e),Lt(fl,n),Lt(ar,Pl),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Uh(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=Uh(e,n)}Ut(ar),Lt(ar,e)}function Ga(){Ut(ar),Ut(fl),Ut(hl)}function B_(n){bs(hl.current);var e=bs(ar.current),t=Uh(e,n.type);e!==t&&(Lt(fl,n),Lt(ar,t))}function kp(n){fl.current===n&&(Ut(ar),Ut(fl))}var Gt=us(0);function xu(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Rf=[];function Bp(){for(var n=0;n<Rf.length;n++)Rf[n]._workInProgressVersionPrimary=null;Rf.length=0}var Vc=Ir.ReactCurrentDispatcher,Cf=Ir.ReactCurrentBatchConfig,Ds=0,Xt=null,rn=null,fn=null,yu=!1,Wo=!1,dl=0,CM=0;function En(){throw Error(Ee(321))}function Hp(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!$i(n[t],e[t]))return!1;return!0}function Gp(n,e,t,i,r,s){if(Ds=s,Xt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Vc.current=n===null||n.memoizedState===null?DM:NM,n=t(i,r),Wo){s=0;do{if(Wo=!1,dl=0,25<=s)throw Error(Ee(301));s+=1,fn=rn=null,e.updateQueue=null,Vc.current=UM,n=t(i,r)}while(Wo)}if(Vc.current=Mu,e=rn!==null&&rn.next!==null,Ds=0,fn=rn=Xt=null,yu=!1,e)throw Error(Ee(300));return n}function Vp(){var n=dl!==0;return dl=0,n}function tr(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return fn===null?Xt.memoizedState=fn=n:fn=fn.next=n,fn}function Li(){if(rn===null){var n=Xt.alternate;n=n!==null?n.memoizedState:null}else n=rn.next;var e=fn===null?Xt.memoizedState:fn.next;if(e!==null)fn=e,rn=n;else{if(n===null)throw Error(Ee(310));rn=n,n={memoizedState:rn.memoizedState,baseState:rn.baseState,baseQueue:rn.baseQueue,queue:rn.queue,next:null},fn===null?Xt.memoizedState=fn=n:fn=fn.next=n}return fn}function pl(n,e){return typeof e=="function"?e(n):e}function Pf(n){var e=Li(),t=e.queue;if(t===null)throw Error(Ee(311));t.lastRenderedReducer=n;var i=rn,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var o=a=null,l=null,c=s;do{var h=c.lane;if((Ds&h)===h)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:n(i,c.action);else{var d={lane:h,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(o=l=d,a=i):l=l.next=d,Xt.lanes|=h,Ns|=h}c=c.next}while(c!==null&&c!==s);l===null?a=i:l.next=o,$i(i,e.memoizedState)||(jn=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Xt.lanes|=s,Ns|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function Lf(n){var e=Li(),t=e.queue;if(t===null)throw Error(Ee(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var a=r=r.next;do s=n(s,a.action),a=a.next;while(a!==r);$i(s,e.memoizedState)||(jn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function H_(){}function G_(n,e){var t=Xt,i=Li(),r=e(),s=!$i(i.memoizedState,r);if(s&&(i.memoizedState=r,jn=!0),i=i.queue,Wp(X_.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||fn!==null&&fn.memoizedState.tag&1){if(t.flags|=2048,ml(9,W_.bind(null,t,i,r,e),void 0,null),dn===null)throw Error(Ee(349));Ds&30||V_(t,e,r)}return r}function V_(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Xt.updateQueue,e===null?(e={lastEffect:null,stores:null},Xt.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function W_(n,e,t,i){e.value=t,e.getSnapshot=i,Y_(e)&&$_(n)}function X_(n,e,t){return t(function(){Y_(e)&&$_(n)})}function Y_(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!$i(n,t)}catch{return!0}}function $_(n){var e=Cr(n,1);e!==null&&Yi(e,n,1,-1)}function bm(n){var e=tr();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:pl,lastRenderedState:n},e.queue=n,n=n.dispatch=IM.bind(null,Xt,n),[e.memoizedState,n]}function ml(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Xt.updateQueue,e===null?(e={lastEffect:null,stores:null},Xt.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function q_(){return Li().memoizedState}function Wc(n,e,t,i){var r=tr();Xt.flags|=n,r.memoizedState=ml(1|e,t,void 0,i===void 0?null:i)}function Yu(n,e,t,i){var r=Li();i=i===void 0?null:i;var s=void 0;if(rn!==null){var a=rn.memoizedState;if(s=a.destroy,i!==null&&Hp(i,a.deps)){r.memoizedState=ml(e,t,s,i);return}}Xt.flags|=n,r.memoizedState=ml(1|e,t,s,i)}function Am(n,e){return Wc(8390656,8,n,e)}function Wp(n,e){return Yu(2048,8,n,e)}function K_(n,e){return Yu(4,2,n,e)}function Z_(n,e){return Yu(4,4,n,e)}function Q_(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function J_(n,e,t){return t=t!=null?t.concat([n]):null,Yu(4,4,Q_.bind(null,e,n),t)}function Xp(){}function j_(n,e){var t=Li();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Hp(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function e1(n,e){var t=Li();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Hp(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function t1(n,e,t){return Ds&21?($i(t,e)||(t=a_(),Xt.lanes|=t,Ns|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,jn=!0),n.memoizedState=t)}function PM(n,e){var t=bt;bt=t!==0&&4>t?t:4,n(!0);var i=Cf.transition;Cf.transition={};try{n(!1),e()}finally{bt=t,Cf.transition=i}}function n1(){return Li().memoizedState}function LM(n,e,t){var i=rs(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},i1(n))r1(e,t);else if(t=z_(n,e,t,i),t!==null){var r=Vn();Yi(t,n,i,r),s1(t,e,i)}}function IM(n,e,t){var i=rs(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(i1(n))r1(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,o=s(a,t);if(r.hasEagerState=!0,r.eagerState=o,$i(o,a)){var l=e.interleaved;l===null?(r.next=r,Fp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=z_(n,e,r,i),t!==null&&(r=Vn(),Yi(t,n,i,r),s1(t,e,i))}}function i1(n){var e=n.alternate;return n===Xt||e!==null&&e===Xt}function r1(n,e){Wo=yu=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function s1(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Sp(n,t)}}var Mu={readContext:Pi,useCallback:En,useContext:En,useEffect:En,useImperativeHandle:En,useInsertionEffect:En,useLayoutEffect:En,useMemo:En,useReducer:En,useRef:En,useState:En,useDebugValue:En,useDeferredValue:En,useTransition:En,useMutableSource:En,useSyncExternalStore:En,useId:En,unstable_isNewReconciler:!1},DM={readContext:Pi,useCallback:function(n,e){return tr().memoizedState=[n,e===void 0?null:e],n},useContext:Pi,useEffect:Am,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,Wc(4194308,4,Q_.bind(null,e,n),t)},useLayoutEffect:function(n,e){return Wc(4194308,4,n,e)},useInsertionEffect:function(n,e){return Wc(4,2,n,e)},useMemo:function(n,e){var t=tr();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=tr();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=LM.bind(null,Xt,n),[i.memoizedState,n]},useRef:function(n){var e=tr();return n={current:n},e.memoizedState=n},useState:bm,useDebugValue:Xp,useDeferredValue:function(n){return tr().memoizedState=n},useTransition:function(){var n=bm(!1),e=n[0];return n=PM.bind(null,n[1]),tr().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Xt,r=tr();if(kt){if(t===void 0)throw Error(Ee(407));t=t()}else{if(t=e(),dn===null)throw Error(Ee(349));Ds&30||V_(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,Am(X_.bind(null,i,s,n),[n]),i.flags|=2048,ml(9,W_.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=tr(),e=dn.identifierPrefix;if(kt){var t=yr,i=xr;t=(i&~(1<<32-Xi(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=dl++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=CM++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},NM={readContext:Pi,useCallback:j_,useContext:Pi,useEffect:Wp,useImperativeHandle:J_,useInsertionEffect:K_,useLayoutEffect:Z_,useMemo:e1,useReducer:Pf,useRef:q_,useState:function(){return Pf(pl)},useDebugValue:Xp,useDeferredValue:function(n){var e=Li();return t1(e,rn.memoizedState,n)},useTransition:function(){var n=Pf(pl)[0],e=Li().memoizedState;return[n,e]},useMutableSource:H_,useSyncExternalStore:G_,useId:n1,unstable_isNewReconciler:!1},UM={readContext:Pi,useCallback:j_,useContext:Pi,useEffect:Wp,useImperativeHandle:J_,useInsertionEffect:K_,useLayoutEffect:Z_,useMemo:e1,useReducer:Lf,useRef:q_,useState:function(){return Lf(pl)},useDebugValue:Xp,useDeferredValue:function(n){var e=Li();return rn===null?e.memoizedState=n:t1(e,rn.memoizedState,n)},useTransition:function(){var n=Lf(pl)[0],e=Li().memoizedState;return[n,e]},useMutableSource:H_,useSyncExternalStore:G_,useId:n1,unstable_isNewReconciler:!1};function ki(n,e){if(n&&n.defaultProps){e=Yt({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function nd(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Yt({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var $u={isMounted:function(n){return(n=n._reactInternals)?ks(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=Vn(),r=rs(n),s=Sr(i,r);s.payload=e,t!=null&&(s.callback=t),e=ns(n,s,r),e!==null&&(Yi(e,n,r,i),Gc(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=Vn(),r=rs(n),s=Sr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=ns(n,s,r),e!==null&&(Yi(e,n,r,i),Gc(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=Vn(),i=rs(n),r=Sr(t,i);r.tag=2,e!=null&&(r.callback=e),e=ns(n,r,i),e!==null&&(Yi(e,n,i,t),Gc(e,n,i))}};function Rm(n,e,t,i,r,s,a){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!ol(t,i)||!ol(r,s):!0}function a1(n,e,t){var i=!1,r=os,s=e.contextType;return typeof s=="object"&&s!==null?s=Pi(s):(r=ni(e)?Ls:Fn.current,i=e.contextTypes,s=(i=i!=null)?ka(n,r):os),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=$u,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function Cm(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&$u.enqueueReplaceState(e,e.state,null)}function id(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},Op(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Pi(s):(s=ni(e)?Ls:Fn.current,r.context=ka(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(nd(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&$u.enqueueReplaceState(r,r.state,null),_u(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function Va(n,e){try{var t="",i=e;do t+=cy(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function If(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function rd(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var FM=typeof WeakMap=="function"?WeakMap:Map;function o1(n,e,t){t=Sr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){wu||(wu=!0,pd=i),rd(n,e)},t}function l1(n,e,t){t=Sr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){rd(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){rd(n,e),typeof i!="function"&&(is===null?is=new Set([this]):is.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),t}function Pm(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new FM;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=ZM.bind(null,n,e,t),e.then(n,n))}function Lm(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function Im(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=Sr(-1,1),e.tag=2,ns(t,e,1))),t.lanes|=1),n)}var OM=Ir.ReactCurrentOwner,jn=!1;function Gn(n,e,t,i){e.child=n===null?O_(e,null,t,i):Ha(e,n.child,t,i)}function Dm(n,e,t,i,r){t=t.render;var s=e.ref;return Ia(e,r),i=Gp(n,e,t,i,s,r),t=Vp(),n!==null&&!jn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Pr(n,e,r)):(kt&&t&&Pp(e),e.flags|=1,Gn(n,e,i,r),e.child)}function Nm(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!jp(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,c1(n,e,s,i,r)):(n=qc(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var a=s.memoizedProps;if(t=t.compare,t=t!==null?t:ol,t(a,i)&&n.ref===e.ref)return Pr(n,e,r)}return e.flags|=1,n=ss(s,i),n.ref=e.ref,n.return=e,e.child=n}function c1(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(ol(s,i)&&n.ref===e.ref)if(jn=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(jn=!0);else return e.lanes=n.lanes,Pr(n,e,r)}return sd(n,e,t,i,r)}function u1(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Lt(ba,li),li|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Lt(ba,li),li|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Lt(ba,li),li|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Lt(ba,li),li|=i;return Gn(n,e,r,t),e.child}function f1(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function sd(n,e,t,i,r){var s=ni(t)?Ls:Fn.current;return s=ka(e,s),Ia(e,r),t=Gp(n,e,t,i,s,r),i=Vp(),n!==null&&!jn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Pr(n,e,r)):(kt&&i&&Pp(e),e.flags|=1,Gn(n,e,t,r),e.child)}function Um(n,e,t,i,r){if(ni(t)){var s=!0;du(e)}else s=!1;if(Ia(e,r),e.stateNode===null)Xc(n,e),a1(e,t,i),id(e,t,i,r),i=!0;else if(n===null){var a=e.stateNode,o=e.memoizedProps;a.props=o;var l=a.context,c=t.contextType;typeof c=="object"&&c!==null?c=Pi(c):(c=ni(t)?Ls:Fn.current,c=ka(e,c));var h=t.getDerivedStateFromProps,d=typeof h=="function"||typeof a.getSnapshotBeforeUpdate=="function";d||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==i||l!==c)&&Cm(e,a,i,c),Gr=!1;var f=e.memoizedState;a.state=f,_u(e,i,a,r),l=e.memoizedState,o!==i||f!==l||ti.current||Gr?(typeof h=="function"&&(nd(e,t,h,i),l=e.memoizedState),(o=Gr||Rm(e,t,o,i,f,l,c))?(d||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),a.props=i,a.state=l,a.context=c,i=o):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,k_(n,e),o=e.memoizedProps,c=e.type===e.elementType?o:ki(e.type,o),a.props=c,d=e.pendingProps,f=a.context,l=t.contextType,typeof l=="object"&&l!==null?l=Pi(l):(l=ni(t)?Ls:Fn.current,l=ka(e,l));var m=t.getDerivedStateFromProps;(h=typeof m=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==d||f!==l)&&Cm(e,a,i,l),Gr=!1,f=e.memoizedState,a.state=f,_u(e,i,a,r);var v=e.memoizedState;o!==d||f!==v||ti.current||Gr?(typeof m=="function"&&(nd(e,t,m,i),v=e.memoizedState),(c=Gr||Rm(e,t,c,i,f,v,l)||!1)?(h||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,v,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,v,l)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=v),a.props=i,a.state=v,a.context=l,i=c):(typeof a.componentDidUpdate!="function"||o===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),i=!1)}return ad(n,e,t,i,s,r)}function ad(n,e,t,i,r,s){f1(n,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&ym(e,t,!1),Pr(n,e,s);i=e.stateNode,OM.current=e;var o=a&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&a?(e.child=Ha(e,n.child,null,s),e.child=Ha(e,null,o,s)):Gn(n,e,o,s),e.memoizedState=i.state,r&&ym(e,t,!0),e.child}function h1(n){var e=n.stateNode;e.pendingContext?xm(n,e.pendingContext,e.pendingContext!==e.context):e.context&&xm(n,e.context,!1),zp(n,e.containerInfo)}function Fm(n,e,t,i,r){return Ba(),Ip(r),e.flags|=256,Gn(n,e,t,i),e.child}var od={dehydrated:null,treeContext:null,retryLane:0};function ld(n){return{baseLanes:n,cachePool:null,transitions:null}}function d1(n,e,t){var i=e.pendingProps,r=Gt.current,s=!1,a=(e.flags&128)!==0,o;if((o=a)||(o=n!==null&&n.memoizedState===null?!1:(r&2)!==0),o?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Lt(Gt,r&1),n===null)return ed(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,n=i.fallback,s?(i=e.mode,s=e.child,a={mode:"hidden",children:a},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=a):s=Zu(a,i,0,null),n=Cs(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=ld(t),e.memoizedState=od,n):Yp(e,a));if(r=n.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return zM(n,e,a,i,o,r,t);if(s){s=i.fallback,a=e.mode,r=n.child,o=r.sibling;var l={mode:"hidden",children:i.children};return!(a&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=ss(r,l),i.subtreeFlags=r.subtreeFlags&14680064),o!==null?s=ss(o,s):(s=Cs(s,a,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,a=n.child.memoizedState,a=a===null?ld(t):{baseLanes:a.baseLanes|t,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=n.childLanes&~t,e.memoizedState=od,i}return s=n.child,n=s.sibling,i=ss(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function Yp(n,e){return e=Zu({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function ql(n,e,t,i){return i!==null&&Ip(i),Ha(e,n.child,null,t),n=Yp(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function zM(n,e,t,i,r,s,a){if(t)return e.flags&256?(e.flags&=-257,i=If(Error(Ee(422))),ql(n,e,a,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Zu({mode:"visible",children:i.children},r,0,null),s=Cs(s,r,a,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&Ha(e,n.child,null,a),e.child.memoizedState=ld(a),e.memoizedState=od,s);if(!(e.mode&1))return ql(n,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var o=i.dgst;return i=o,s=Error(Ee(419)),i=If(s,i,void 0),ql(n,e,a,i)}if(o=(a&n.childLanes)!==0,jn||o){if(i=dn,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|a)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Cr(n,r),Yi(i,n,r,-1))}return Jp(),i=If(Error(Ee(421))),ql(n,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=QM.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,mi=ts(r.nextSibling),vi=e,kt=!0,Gi=null,n!==null&&(Ei[Ti++]=xr,Ei[Ti++]=yr,Ei[Ti++]=Is,xr=n.id,yr=n.overflow,Is=e),e=Yp(e,i.children),e.flags|=4096,e)}function Om(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),td(n.return,e,t)}function Df(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function p1(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Gn(n,e,i.children,t),i=Gt.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Om(n,t,e);else if(n.tag===19)Om(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Lt(Gt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&xu(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),Df(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&xu(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}Df(e,!0,t,null,s);break;case"together":Df(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Xc(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function Pr(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),Ns|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(Ee(153));if(e.child!==null){for(n=e.child,t=ss(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=ss(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function kM(n,e,t){switch(e.tag){case 3:h1(e),Ba();break;case 5:B_(e);break;case 1:ni(e.type)&&du(e);break;case 4:zp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Lt(gu,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Lt(Gt,Gt.current&1),e.flags|=128,null):t&e.child.childLanes?d1(n,e,t):(Lt(Gt,Gt.current&1),n=Pr(n,e,t),n!==null?n.sibling:null);Lt(Gt,Gt.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return p1(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Lt(Gt,Gt.current),i)break;return null;case 22:case 23:return e.lanes=0,u1(n,e,t)}return Pr(n,e,t)}var m1,cd,g1,v1;m1=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};cd=function(){};g1=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,bs(ar.current);var s=null;switch(t){case"input":r=Lh(n,r),i=Lh(n,i),s=[];break;case"select":r=Yt({},r,{value:void 0}),i=Yt({},i,{value:void 0}),s=[];break;case"textarea":r=Nh(n,r),i=Nh(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=fu)}Fh(t,i);var a;t=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var o=r[c];for(a in o)o.hasOwnProperty(a)&&(t||(t={}),t[a]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(el.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(o=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==o&&(l!=null||o!=null))if(c==="style")if(o){for(a in o)!o.hasOwnProperty(a)||l&&l.hasOwnProperty(a)||(t||(t={}),t[a]="");for(a in l)l.hasOwnProperty(a)&&o[a]!==l[a]&&(t||(t={}),t[a]=l[a])}else t||(s||(s=[]),s.push(c,t)),t=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,o=o?o.__html:void 0,l!=null&&o!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(el.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&Dt("scroll",n),s||o===l||(s=[])):(s=s||[]).push(c,l))}t&&(s=s||[]).push("style",t);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};v1=function(n,e,t,i){t!==i&&(e.flags|=4)};function fo(n,e){if(!kt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function Tn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function BM(n,e,t){var i=e.pendingProps;switch(Lp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Tn(e),null;case 1:return ni(e.type)&&hu(),Tn(e),null;case 3:return i=e.stateNode,Ga(),Ut(ti),Ut(Fn),Bp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(Yl(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Gi!==null&&(vd(Gi),Gi=null))),cd(n,e),Tn(e),null;case 5:kp(e);var r=bs(hl.current);if(t=e.type,n!==null&&e.stateNode!=null)g1(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(Ee(166));return Tn(e),null}if(n=bs(ar.current),Yl(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[ir]=e,i[ul]=s,n=(e.mode&1)!==0,t){case"dialog":Dt("cancel",i),Dt("close",i);break;case"iframe":case"object":case"embed":Dt("load",i);break;case"video":case"audio":for(r=0;r<No.length;r++)Dt(No[r],i);break;case"source":Dt("error",i);break;case"img":case"image":case"link":Dt("error",i),Dt("load",i);break;case"details":Dt("toggle",i);break;case"input":Y0(i,s),Dt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Dt("invalid",i);break;case"textarea":q0(i,s),Dt("invalid",i)}Fh(t,s),r=null;for(var a in s)if(s.hasOwnProperty(a)){var o=s[a];a==="children"?typeof o=="string"?i.textContent!==o&&(s.suppressHydrationWarning!==!0&&Xl(i.textContent,o,n),r=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(s.suppressHydrationWarning!==!0&&Xl(i.textContent,o,n),r=["children",""+o]):el.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&Dt("scroll",i)}switch(t){case"input":Ol(i),$0(i,s,!0);break;case"textarea":Ol(i),K0(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=fu)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Xv(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=a.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=a.createElement(t,{is:i.is}):(n=a.createElement(t),t==="select"&&(a=n,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):n=a.createElementNS(n,t),n[ir]=e,n[ul]=i,m1(n,e,!1,!1),e.stateNode=n;e:{switch(a=Oh(t,i),t){case"dialog":Dt("cancel",n),Dt("close",n),r=i;break;case"iframe":case"object":case"embed":Dt("load",n),r=i;break;case"video":case"audio":for(r=0;r<No.length;r++)Dt(No[r],n);r=i;break;case"source":Dt("error",n),r=i;break;case"img":case"image":case"link":Dt("error",n),Dt("load",n),r=i;break;case"details":Dt("toggle",n),r=i;break;case"input":Y0(n,i),r=Lh(n,i),Dt("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=Yt({},i,{value:void 0}),Dt("invalid",n);break;case"textarea":q0(n,i),r=Nh(n,i),Dt("invalid",n);break;default:r=i}Fh(t,r),o=r;for(s in o)if(o.hasOwnProperty(s)){var l=o[s];s==="style"?qv(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Yv(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&tl(n,l):typeof l=="number"&&tl(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(el.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Dt("scroll",n):l!=null&&gp(n,s,l,a))}switch(t){case"input":Ol(n),$0(n,i,!1);break;case"textarea":Ol(n),K0(n);break;case"option":i.value!=null&&n.setAttribute("value",""+as(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?Ra(n,!!i.multiple,s,!1):i.defaultValue!=null&&Ra(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=fu)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Tn(e),null;case 6:if(n&&e.stateNode!=null)v1(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Ee(166));if(t=bs(hl.current),bs(ar.current),Yl(e)){if(i=e.stateNode,t=e.memoizedProps,i[ir]=e,(s=i.nodeValue!==t)&&(n=vi,n!==null))switch(n.tag){case 3:Xl(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Xl(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[ir]=e,e.stateNode=i}return Tn(e),null;case 13:if(Ut(Gt),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(kt&&mi!==null&&e.mode&1&&!(e.flags&128))U_(),Ba(),e.flags|=98560,s=!1;else if(s=Yl(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(Ee(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(Ee(317));s[ir]=e}else Ba(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Tn(e),s=!1}else Gi!==null&&(vd(Gi),Gi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Gt.current&1?sn===0&&(sn=3):Jp())),e.updateQueue!==null&&(e.flags|=4),Tn(e),null);case 4:return Ga(),cd(n,e),n===null&&ll(e.stateNode.containerInfo),Tn(e),null;case 10:return Up(e.type._context),Tn(e),null;case 17:return ni(e.type)&&hu(),Tn(e),null;case 19:if(Ut(Gt),s=e.memoizedState,s===null)return Tn(e),null;if(i=(e.flags&128)!==0,a=s.rendering,a===null)if(i)fo(s,!1);else{if(sn!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(a=xu(n),a!==null){for(e.flags|=128,fo(s,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,n=a.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Lt(Gt,Gt.current&1|2),e.child}n=n.sibling}s.tail!==null&&Kt()>Wa&&(e.flags|=128,i=!0,fo(s,!1),e.lanes=4194304)}else{if(!i)if(n=xu(a),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),fo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!kt)return Tn(e),null}else 2*Kt()-s.renderingStartTime>Wa&&t!==1073741824&&(e.flags|=128,i=!0,fo(s,!1),e.lanes=4194304);s.isBackwards?(a.sibling=e.child,e.child=a):(t=s.last,t!==null?t.sibling=a:e.child=a,s.last=a)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Kt(),e.sibling=null,t=Gt.current,Lt(Gt,i?t&1|2:t&1),e):(Tn(e),null);case 22:case 23:return Qp(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?li&1073741824&&(Tn(e),e.subtreeFlags&6&&(e.flags|=8192)):Tn(e),null;case 24:return null;case 25:return null}throw Error(Ee(156,e.tag))}function HM(n,e){switch(Lp(e),e.tag){case 1:return ni(e.type)&&hu(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return Ga(),Ut(ti),Ut(Fn),Bp(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return kp(e),null;case 13:if(Ut(Gt),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(Ee(340));Ba()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Ut(Gt),null;case 4:return Ga(),null;case 10:return Up(e.type._context),null;case 22:case 23:return Qp(),null;case 24:return null;default:return null}}var Kl=!1,Ln=!1,GM=typeof WeakSet=="function"?WeakSet:Set,ke=null;function Ta(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){$t(n,e,i)}else t.current=null}function ud(n,e,t){try{t()}catch(i){$t(n,e,i)}}var zm=!1;function VM(n,e){if($h=lu,n=S_(),Cp(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var a=0,o=-1,l=-1,c=0,h=0,d=n,f=null;t:for(;;){for(var m;d!==t||r!==0&&d.nodeType!==3||(o=a+r),d!==s||i!==0&&d.nodeType!==3||(l=a+i),d.nodeType===3&&(a+=d.nodeValue.length),(m=d.firstChild)!==null;)f=d,d=m;for(;;){if(d===n)break t;if(f===t&&++c===r&&(o=a),f===s&&++h===i&&(l=a),(m=d.nextSibling)!==null)break;d=f,f=d.parentNode}d=m}t=o===-1||l===-1?null:{start:o,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(qh={focusedElem:n,selectionRange:t},lu=!1,ke=e;ke!==null;)if(e=ke,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,ke=n;else for(;ke!==null;){e=ke;try{var v=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(v!==null){var M=v.memoizedProps,y=v.memoizedState,p=e.stateNode,g=p.getSnapshotBeforeUpdate(e.elementType===e.type?M:ki(e.type,M),y);p.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var x=e.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Ee(163))}}catch(u){$t(e,e.return,u)}if(n=e.sibling,n!==null){n.return=e.return,ke=n;break}ke=e.return}return v=zm,zm=!1,v}function Xo(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&ud(e,t,s)}r=r.next}while(r!==i)}}function qu(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function fd(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function _1(n){var e=n.alternate;e!==null&&(n.alternate=null,_1(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[ir],delete e[ul],delete e[Qh],delete e[TM],delete e[bM])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function x1(n){return n.tag===5||n.tag===3||n.tag===4}function km(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||x1(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function hd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=fu));else if(i!==4&&(n=n.child,n!==null))for(hd(n,e,t),n=n.sibling;n!==null;)hd(n,e,t),n=n.sibling}function dd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(dd(n,e,t),n=n.sibling;n!==null;)dd(n,e,t),n=n.sibling}var mn=null,Hi=!1;function Nr(n,e,t){for(t=t.child;t!==null;)y1(n,e,t),t=t.sibling}function y1(n,e,t){if(sr&&typeof sr.onCommitFiberUnmount=="function")try{sr.onCommitFiberUnmount(Bu,t)}catch{}switch(t.tag){case 5:Ln||Ta(t,e);case 6:var i=mn,r=Hi;mn=null,Nr(n,e,t),mn=i,Hi=r,mn!==null&&(Hi?(n=mn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):mn.removeChild(t.stateNode));break;case 18:mn!==null&&(Hi?(n=mn,t=t.stateNode,n.nodeType===8?bf(n.parentNode,t):n.nodeType===1&&bf(n,t),sl(n)):bf(mn,t.stateNode));break;case 4:i=mn,r=Hi,mn=t.stateNode.containerInfo,Hi=!0,Nr(n,e,t),mn=i,Hi=r;break;case 0:case 11:case 14:case 15:if(!Ln&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,a=s.destroy;s=s.tag,a!==void 0&&(s&2||s&4)&&ud(t,e,a),r=r.next}while(r!==i)}Nr(n,e,t);break;case 1:if(!Ln&&(Ta(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(o){$t(t,e,o)}Nr(n,e,t);break;case 21:Nr(n,e,t);break;case 22:t.mode&1?(Ln=(i=Ln)||t.memoizedState!==null,Nr(n,e,t),Ln=i):Nr(n,e,t);break;default:Nr(n,e,t)}}function Bm(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new GM),e.forEach(function(i){var r=JM.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function Ui(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 5:mn=o.stateNode,Hi=!1;break e;case 3:mn=o.stateNode.containerInfo,Hi=!0;break e;case 4:mn=o.stateNode.containerInfo,Hi=!0;break e}o=o.return}if(mn===null)throw Error(Ee(160));y1(s,a,r),mn=null,Hi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){$t(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)M1(e,n),e=e.sibling}function M1(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Ui(e,n),Ji(n),i&4){try{Xo(3,n,n.return),qu(3,n)}catch(M){$t(n,n.return,M)}try{Xo(5,n,n.return)}catch(M){$t(n,n.return,M)}}break;case 1:Ui(e,n),Ji(n),i&512&&t!==null&&Ta(t,t.return);break;case 5:if(Ui(e,n),Ji(n),i&512&&t!==null&&Ta(t,t.return),n.flags&32){var r=n.stateNode;try{tl(r,"")}catch(M){$t(n,n.return,M)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,a=t!==null?t.memoizedProps:s,o=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{o==="input"&&s.type==="radio"&&s.name!=null&&Vv(r,s),Oh(o,a);var c=Oh(o,s);for(a=0;a<l.length;a+=2){var h=l[a],d=l[a+1];h==="style"?qv(r,d):h==="dangerouslySetInnerHTML"?Yv(r,d):h==="children"?tl(r,d):gp(r,h,d,c)}switch(o){case"input":Ih(r,s);break;case"textarea":Wv(r,s);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var m=s.value;m!=null?Ra(r,!!s.multiple,m,!1):f!==!!s.multiple&&(s.defaultValue!=null?Ra(r,!!s.multiple,s.defaultValue,!0):Ra(r,!!s.multiple,s.multiple?[]:"",!1))}r[ul]=s}catch(M){$t(n,n.return,M)}}break;case 6:if(Ui(e,n),Ji(n),i&4){if(n.stateNode===null)throw Error(Ee(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(M){$t(n,n.return,M)}}break;case 3:if(Ui(e,n),Ji(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{sl(e.containerInfo)}catch(M){$t(n,n.return,M)}break;case 4:Ui(e,n),Ji(n);break;case 13:Ui(e,n),Ji(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Kp=Kt())),i&4&&Bm(n);break;case 22:if(h=t!==null&&t.memoizedState!==null,n.mode&1?(Ln=(c=Ln)||h,Ui(e,n),Ln=c):Ui(e,n),Ji(n),i&8192){if(c=n.memoizedState!==null,(n.stateNode.isHidden=c)&&!h&&n.mode&1)for(ke=n,h=n.child;h!==null;){for(d=ke=h;ke!==null;){switch(f=ke,m=f.child,f.tag){case 0:case 11:case 14:case 15:Xo(4,f,f.return);break;case 1:Ta(f,f.return);var v=f.stateNode;if(typeof v.componentWillUnmount=="function"){i=f,t=f.return;try{e=i,v.props=e.memoizedProps,v.state=e.memoizedState,v.componentWillUnmount()}catch(M){$t(i,t,M)}}break;case 5:Ta(f,f.return);break;case 22:if(f.memoizedState!==null){Gm(d);continue}}m!==null?(m.return=f,ke=m):Gm(d)}h=h.sibling}e:for(h=null,d=n;;){if(d.tag===5){if(h===null){h=d;try{r=d.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(o=d.stateNode,l=d.memoizedProps.style,a=l!=null&&l.hasOwnProperty("display")?l.display:null,o.style.display=$v("display",a))}catch(M){$t(n,n.return,M)}}}else if(d.tag===6){if(h===null)try{d.stateNode.nodeValue=c?"":d.memoizedProps}catch(M){$t(n,n.return,M)}}else if((d.tag!==22&&d.tag!==23||d.memoizedState===null||d===n)&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===n)break e;for(;d.sibling===null;){if(d.return===null||d.return===n)break e;h===d&&(h=null),d=d.return}h===d&&(h=null),d.sibling.return=d.return,d=d.sibling}}break;case 19:Ui(e,n),Ji(n),i&4&&Bm(n);break;case 21:break;default:Ui(e,n),Ji(n)}}function Ji(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(x1(t)){var i=t;break e}t=t.return}throw Error(Ee(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(tl(r,""),i.flags&=-33);var s=km(n);dd(n,s,r);break;case 3:case 4:var a=i.stateNode.containerInfo,o=km(n);hd(n,o,a);break;default:throw Error(Ee(161))}}catch(l){$t(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function WM(n,e,t){ke=n,S1(n)}function S1(n,e,t){for(var i=(n.mode&1)!==0;ke!==null;){var r=ke,s=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||Kl;if(!a){var o=r.alternate,l=o!==null&&o.memoizedState!==null||Ln;o=Kl;var c=Ln;if(Kl=a,(Ln=l)&&!c)for(ke=r;ke!==null;)a=ke,l=a.child,a.tag===22&&a.memoizedState!==null?Vm(r):l!==null?(l.return=a,ke=l):Vm(r);for(;s!==null;)ke=s,S1(s),s=s.sibling;ke=r,Kl=o,Ln=c}Hm(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,ke=s):Hm(n)}}function Hm(n){for(;ke!==null;){var e=ke;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Ln||qu(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Ln)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:ki(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Tm(e,s,i);break;case 3:var a=e.updateQueue;if(a!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}Tm(e,a,t)}break;case 5:var o=e.stateNode;if(t===null&&e.flags&4){t=o;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var h=c.memoizedState;if(h!==null){var d=h.dehydrated;d!==null&&sl(d)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Ee(163))}Ln||e.flags&512&&fd(e)}catch(f){$t(e,e.return,f)}}if(e===n){ke=null;break}if(t=e.sibling,t!==null){t.return=e.return,ke=t;break}ke=e.return}}function Gm(n){for(;ke!==null;){var e=ke;if(e===n){ke=null;break}var t=e.sibling;if(t!==null){t.return=e.return,ke=t;break}ke=e.return}}function Vm(n){for(;ke!==null;){var e=ke;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{qu(4,e)}catch(l){$t(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){$t(e,r,l)}}var s=e.return;try{fd(e)}catch(l){$t(e,s,l)}break;case 5:var a=e.return;try{fd(e)}catch(l){$t(e,a,l)}}}catch(l){$t(e,e.return,l)}if(e===n){ke=null;break}var o=e.sibling;if(o!==null){o.return=e.return,ke=o;break}ke=e.return}}var XM=Math.ceil,Su=Ir.ReactCurrentDispatcher,$p=Ir.ReactCurrentOwner,Ci=Ir.ReactCurrentBatchConfig,gt=0,dn=null,nn=null,xn=0,li=0,ba=us(0),sn=0,gl=null,Ns=0,Ku=0,qp=0,Yo=null,Qn=null,Kp=0,Wa=1/0,vr=null,wu=!1,pd=null,is=null,Zl=!1,Kr=null,Eu=0,$o=0,md=null,Yc=-1,$c=0;function Vn(){return gt&6?Kt():Yc!==-1?Yc:Yc=Kt()}function rs(n){return n.mode&1?gt&2&&xn!==0?xn&-xn:RM.transition!==null?($c===0&&($c=a_()),$c):(n=bt,n!==0||(n=window.event,n=n===void 0?16:d_(n.type)),n):1}function Yi(n,e,t,i){if(50<$o)throw $o=0,md=null,Error(Ee(185));Al(n,t,i),(!(gt&2)||n!==dn)&&(n===dn&&(!(gt&2)&&(Ku|=t),sn===4&&Xr(n,xn)),ii(n,i),t===1&&gt===0&&!(e.mode&1)&&(Wa=Kt()+500,Xu&&fs()))}function ii(n,e){var t=n.callbackNode;Ry(n,e);var i=ou(n,n===dn?xn:0);if(i===0)t!==null&&J0(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&J0(t),e===1)n.tag===0?AM(Wm.bind(null,n)):I_(Wm.bind(null,n)),wM(function(){!(gt&6)&&fs()}),t=null;else{switch(o_(i)){case 1:t=Mp;break;case 4:t=r_;break;case 16:t=au;break;case 536870912:t=s_;break;default:t=au}t=P1(t,w1.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function w1(n,e){if(Yc=-1,$c=0,gt&6)throw Error(Ee(327));var t=n.callbackNode;if(Da()&&n.callbackNode!==t)return null;var i=ou(n,n===dn?xn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=Tu(n,i);else{e=i;var r=gt;gt|=2;var s=T1();(dn!==n||xn!==e)&&(vr=null,Wa=Kt()+500,Rs(n,e));do try{qM();break}catch(o){E1(n,o)}while(!0);Np(),Su.current=s,gt=r,nn!==null?e=0:(dn=null,xn=0,e=sn)}if(e!==0){if(e===2&&(r=Gh(n),r!==0&&(i=r,e=gd(n,r))),e===1)throw t=gl,Rs(n,0),Xr(n,i),ii(n,Kt()),t;if(e===6)Xr(n,i);else{if(r=n.current.alternate,!(i&30)&&!YM(r)&&(e=Tu(n,i),e===2&&(s=Gh(n),s!==0&&(i=s,e=gd(n,s))),e===1))throw t=gl,Rs(n,0),Xr(n,i),ii(n,Kt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(Ee(345));case 2:Ss(n,Qn,vr);break;case 3:if(Xr(n,i),(i&130023424)===i&&(e=Kp+500-Kt(),10<e)){if(ou(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){Vn(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=Zh(Ss.bind(null,n,Qn,vr),e);break}Ss(n,Qn,vr);break;case 4:if(Xr(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var a=31-Xi(i);s=1<<a,a=e[a],a>r&&(r=a),i&=~s}if(i=r,i=Kt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*XM(i/1960))-i,10<i){n.timeoutHandle=Zh(Ss.bind(null,n,Qn,vr),i);break}Ss(n,Qn,vr);break;case 5:Ss(n,Qn,vr);break;default:throw Error(Ee(329))}}}return ii(n,Kt()),n.callbackNode===t?w1.bind(null,n):null}function gd(n,e){var t=Yo;return n.current.memoizedState.isDehydrated&&(Rs(n,e).flags|=256),n=Tu(n,e),n!==2&&(e=Qn,Qn=t,e!==null&&vd(e)),n}function vd(n){Qn===null?Qn=n:Qn.push.apply(Qn,n)}function YM(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!$i(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Xr(n,e){for(e&=~qp,e&=~Ku,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Xi(e),i=1<<t;n[t]=-1,e&=~i}}function Wm(n){if(gt&6)throw Error(Ee(327));Da();var e=ou(n,0);if(!(e&1))return ii(n,Kt()),null;var t=Tu(n,e);if(n.tag!==0&&t===2){var i=Gh(n);i!==0&&(e=i,t=gd(n,i))}if(t===1)throw t=gl,Rs(n,0),Xr(n,e),ii(n,Kt()),t;if(t===6)throw Error(Ee(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,Ss(n,Qn,vr),ii(n,Kt()),null}function Zp(n,e){var t=gt;gt|=1;try{return n(e)}finally{gt=t,gt===0&&(Wa=Kt()+500,Xu&&fs())}}function Us(n){Kr!==null&&Kr.tag===0&&!(gt&6)&&Da();var e=gt;gt|=1;var t=Ci.transition,i=bt;try{if(Ci.transition=null,bt=1,n)return n()}finally{bt=i,Ci.transition=t,gt=e,!(gt&6)&&fs()}}function Qp(){li=ba.current,Ut(ba)}function Rs(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,SM(t)),nn!==null)for(t=nn.return;t!==null;){var i=t;switch(Lp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&hu();break;case 3:Ga(),Ut(ti),Ut(Fn),Bp();break;case 5:kp(i);break;case 4:Ga();break;case 13:Ut(Gt);break;case 19:Ut(Gt);break;case 10:Up(i.type._context);break;case 22:case 23:Qp()}t=t.return}if(dn=n,nn=n=ss(n.current,null),xn=li=e,sn=0,gl=null,qp=Ku=Ns=0,Qn=Yo=null,Ts!==null){for(e=0;e<Ts.length;e++)if(t=Ts[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var a=s.next;s.next=r,i.next=a}t.pending=i}Ts=null}return n}function E1(n,e){do{var t=nn;try{if(Np(),Vc.current=Mu,yu){for(var i=Xt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}yu=!1}if(Ds=0,fn=rn=Xt=null,Wo=!1,dl=0,$p.current=null,t===null||t.return===null){sn=1,gl=e,nn=null;break}e:{var s=n,a=t.return,o=t,l=e;if(e=xn,o.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,h=o,d=h.tag;if(!(h.mode&1)&&(d===0||d===11||d===15)){var f=h.alternate;f?(h.updateQueue=f.updateQueue,h.memoizedState=f.memoizedState,h.lanes=f.lanes):(h.updateQueue=null,h.memoizedState=null)}var m=Lm(a);if(m!==null){m.flags&=-257,Im(m,a,o,s,e),m.mode&1&&Pm(s,c,e),e=m,l=c;var v=e.updateQueue;if(v===null){var M=new Set;M.add(l),e.updateQueue=M}else v.add(l);break e}else{if(!(e&1)){Pm(s,c,e),Jp();break e}l=Error(Ee(426))}}else if(kt&&o.mode&1){var y=Lm(a);if(y!==null){!(y.flags&65536)&&(y.flags|=256),Im(y,a,o,s,e),Ip(Va(l,o));break e}}s=l=Va(l,o),sn!==4&&(sn=2),Yo===null?Yo=[s]:Yo.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var p=o1(s,l,e);Em(s,p);break e;case 1:o=l;var g=s.type,x=s.stateNode;if(!(s.flags&128)&&(typeof g.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(is===null||!is.has(x)))){s.flags|=65536,e&=-e,s.lanes|=e;var u=l1(s,o,e);Em(s,u);break e}}s=s.return}while(s!==null)}A1(t)}catch(w){e=w,nn===t&&t!==null&&(nn=t=t.return);continue}break}while(!0)}function T1(){var n=Su.current;return Su.current=Mu,n===null?Mu:n}function Jp(){(sn===0||sn===3||sn===2)&&(sn=4),dn===null||!(Ns&268435455)&&!(Ku&268435455)||Xr(dn,xn)}function Tu(n,e){var t=gt;gt|=2;var i=T1();(dn!==n||xn!==e)&&(vr=null,Rs(n,e));do try{$M();break}catch(r){E1(n,r)}while(!0);if(Np(),gt=t,Su.current=i,nn!==null)throw Error(Ee(261));return dn=null,xn=0,sn}function $M(){for(;nn!==null;)b1(nn)}function qM(){for(;nn!==null&&!xy();)b1(nn)}function b1(n){var e=C1(n.alternate,n,li);n.memoizedProps=n.pendingProps,e===null?A1(n):nn=e,$p.current=null}function A1(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=HM(t,e),t!==null){t.flags&=32767,nn=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{sn=6,nn=null;return}}else if(t=BM(t,e,li),t!==null){nn=t;return}if(e=e.sibling,e!==null){nn=e;return}nn=e=n}while(e!==null);sn===0&&(sn=5)}function Ss(n,e,t){var i=bt,r=Ci.transition;try{Ci.transition=null,bt=1,KM(n,e,t,i)}finally{Ci.transition=r,bt=i}return null}function KM(n,e,t,i){do Da();while(Kr!==null);if(gt&6)throw Error(Ee(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(Ee(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(Cy(n,s),n===dn&&(nn=dn=null,xn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Zl||(Zl=!0,P1(au,function(){return Da(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=Ci.transition,Ci.transition=null;var a=bt;bt=1;var o=gt;gt|=4,$p.current=null,VM(n,t),M1(t,n),mM(qh),lu=!!$h,qh=$h=null,n.current=t,WM(t),yy(),gt=o,bt=a,Ci.transition=s}else n.current=t;if(Zl&&(Zl=!1,Kr=n,Eu=r),s=n.pendingLanes,s===0&&(is=null),wy(t.stateNode),ii(n,Kt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(wu)throw wu=!1,n=pd,pd=null,n;return Eu&1&&n.tag!==0&&Da(),s=n.pendingLanes,s&1?n===md?$o++:($o=0,md=n):$o=0,fs(),null}function Da(){if(Kr!==null){var n=o_(Eu),e=Ci.transition,t=bt;try{if(Ci.transition=null,bt=16>n?16:n,Kr===null)var i=!1;else{if(n=Kr,Kr=null,Eu=0,gt&6)throw Error(Ee(331));var r=gt;for(gt|=4,ke=n.current;ke!==null;){var s=ke,a=s.child;if(ke.flags&16){var o=s.deletions;if(o!==null){for(var l=0;l<o.length;l++){var c=o[l];for(ke=c;ke!==null;){var h=ke;switch(h.tag){case 0:case 11:case 15:Xo(8,h,s)}var d=h.child;if(d!==null)d.return=h,ke=d;else for(;ke!==null;){h=ke;var f=h.sibling,m=h.return;if(_1(h),h===c){ke=null;break}if(f!==null){f.return=m,ke=f;break}ke=m}}}var v=s.alternate;if(v!==null){var M=v.child;if(M!==null){v.child=null;do{var y=M.sibling;M.sibling=null,M=y}while(M!==null)}}ke=s}}if(s.subtreeFlags&2064&&a!==null)a.return=s,ke=a;else e:for(;ke!==null;){if(s=ke,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Xo(9,s,s.return)}var p=s.sibling;if(p!==null){p.return=s.return,ke=p;break e}ke=s.return}}var g=n.current;for(ke=g;ke!==null;){a=ke;var x=a.child;if(a.subtreeFlags&2064&&x!==null)x.return=a,ke=x;else e:for(a=g;ke!==null;){if(o=ke,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:qu(9,o)}}catch(w){$t(o,o.return,w)}if(o===a){ke=null;break e}var u=o.sibling;if(u!==null){u.return=o.return,ke=u;break e}ke=o.return}}if(gt=r,fs(),sr&&typeof sr.onPostCommitFiberRoot=="function")try{sr.onPostCommitFiberRoot(Bu,n)}catch{}i=!0}return i}finally{bt=t,Ci.transition=e}}return!1}function Xm(n,e,t){e=Va(t,e),e=o1(n,e,1),n=ns(n,e,1),e=Vn(),n!==null&&(Al(n,1,e),ii(n,e))}function $t(n,e,t){if(n.tag===3)Xm(n,n,t);else for(;e!==null;){if(e.tag===3){Xm(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(is===null||!is.has(i))){n=Va(t,n),n=l1(e,n,1),e=ns(e,n,1),n=Vn(),e!==null&&(Al(e,1,n),ii(e,n));break}}e=e.return}}function ZM(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=Vn(),n.pingedLanes|=n.suspendedLanes&t,dn===n&&(xn&t)===t&&(sn===4||sn===3&&(xn&130023424)===xn&&500>Kt()-Kp?Rs(n,0):qp|=t),ii(n,e)}function R1(n,e){e===0&&(n.mode&1?(e=Bl,Bl<<=1,!(Bl&130023424)&&(Bl=4194304)):e=1);var t=Vn();n=Cr(n,e),n!==null&&(Al(n,e,t),ii(n,t))}function QM(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),R1(n,t)}function JM(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(Ee(314))}i!==null&&i.delete(e),R1(n,t)}var C1;C1=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||ti.current)jn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return jn=!1,kM(n,e,t);jn=!!(n.flags&131072)}else jn=!1,kt&&e.flags&1048576&&D_(e,mu,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Xc(n,e),n=e.pendingProps;var r=ka(e,Fn.current);Ia(e,t),r=Gp(null,e,i,n,r,t);var s=Vp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,ni(i)?(s=!0,du(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Op(e),r.updater=$u,e.stateNode=r,r._reactInternals=e,id(e,i,n,t),e=ad(null,e,i,!0,s,t)):(e.tag=0,kt&&s&&Pp(e),Gn(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(Xc(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=eS(i),n=ki(i,n),r){case 0:e=sd(null,e,i,n,t);break e;case 1:e=Um(null,e,i,n,t);break e;case 11:e=Dm(null,e,i,n,t);break e;case 14:e=Nm(null,e,i,ki(i.type,n),t);break e}throw Error(Ee(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ki(i,r),sd(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ki(i,r),Um(n,e,i,r,t);case 3:e:{if(h1(e),n===null)throw Error(Ee(387));i=e.pendingProps,s=e.memoizedState,r=s.element,k_(n,e),_u(e,i,null,t);var a=e.memoizedState;if(i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Va(Error(Ee(423)),e),e=Fm(n,e,i,t,r);break e}else if(i!==r){r=Va(Error(Ee(424)),e),e=Fm(n,e,i,t,r);break e}else for(mi=ts(e.stateNode.containerInfo.firstChild),vi=e,kt=!0,Gi=null,t=O_(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Ba(),i===r){e=Pr(n,e,t);break e}Gn(n,e,i,t)}e=e.child}return e;case 5:return B_(e),n===null&&ed(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,a=r.children,Kh(i,r)?a=null:s!==null&&Kh(i,s)&&(e.flags|=32),f1(n,e),Gn(n,e,a,t),e.child;case 6:return n===null&&ed(e),null;case 13:return d1(n,e,t);case 4:return zp(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=Ha(e,null,i,t):Gn(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ki(i,r),Dm(n,e,i,r,t);case 7:return Gn(n,e,e.pendingProps,t),e.child;case 8:return Gn(n,e,e.pendingProps.children,t),e.child;case 12:return Gn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,a=r.value,Lt(gu,i._currentValue),i._currentValue=a,s!==null)if($i(s.value,a)){if(s.children===r.children&&!ti.current){e=Pr(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var o=s.dependencies;if(o!==null){a=s.child;for(var l=o.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Sr(-1,t&-t),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var h=c.pending;h===null?l.next=l:(l.next=h.next,h.next=l),c.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),td(s.return,t,e),o.lanes|=t;break}l=l.next}}else if(s.tag===10)a=s.type===e.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(Ee(341));a.lanes|=t,o=a.alternate,o!==null&&(o.lanes|=t),td(a,t,e),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}Gn(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Ia(e,t),r=Pi(r),i=i(r),e.flags|=1,Gn(n,e,i,t),e.child;case 14:return i=e.type,r=ki(i,e.pendingProps),r=ki(i.type,r),Nm(n,e,i,r,t);case 15:return c1(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ki(i,r),Xc(n,e),e.tag=1,ni(i)?(n=!0,du(e)):n=!1,Ia(e,t),a1(e,i,r),id(e,i,r,t),ad(null,e,i,!0,n,t);case 19:return p1(n,e,t);case 22:return u1(n,e,t)}throw Error(Ee(156,e.tag))};function P1(n,e){return i_(n,e)}function jM(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ai(n,e,t,i){return new jM(n,e,t,i)}function jp(n){return n=n.prototype,!(!n||!n.isReactComponent)}function eS(n){if(typeof n=="function")return jp(n)?1:0;if(n!=null){if(n=n.$$typeof,n===_p)return 11;if(n===xp)return 14}return 2}function ss(n,e){var t=n.alternate;return t===null?(t=Ai(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function qc(n,e,t,i,r,s){var a=2;if(i=n,typeof n=="function")jp(n)&&(a=1);else if(typeof n=="string")a=5;else e:switch(n){case ga:return Cs(t.children,r,s,e);case vp:a=8,r|=8;break;case Ah:return n=Ai(12,t,e,r|2),n.elementType=Ah,n.lanes=s,n;case Rh:return n=Ai(13,t,e,r),n.elementType=Rh,n.lanes=s,n;case Ch:return n=Ai(19,t,e,r),n.elementType=Ch,n.lanes=s,n;case Bv:return Zu(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case zv:a=10;break e;case kv:a=9;break e;case _p:a=11;break e;case xp:a=14;break e;case Hr:a=16,i=null;break e}throw Error(Ee(130,n==null?n:typeof n,""))}return e=Ai(a,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function Cs(n,e,t,i){return n=Ai(7,n,i,e),n.lanes=t,n}function Zu(n,e,t,i){return n=Ai(22,n,i,e),n.elementType=Bv,n.lanes=t,n.stateNode={isHidden:!1},n}function Nf(n,e,t){return n=Ai(6,n,null,e),n.lanes=t,n}function Uf(n,e,t){return e=Ai(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function tS(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=mf(0),this.expirationTimes=mf(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=mf(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function e0(n,e,t,i,r,s,a,o,l){return n=new tS(n,e,t,o,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Ai(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Op(s),n}function nS(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ma,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function L1(n){if(!n)return os;n=n._reactInternals;e:{if(ks(n)!==n||n.tag!==1)throw Error(Ee(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(ni(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(Ee(171))}if(n.tag===1){var t=n.type;if(ni(t))return L_(n,t,e)}return e}function I1(n,e,t,i,r,s,a,o,l){return n=e0(t,i,!0,n,r,s,a,o,l),n.context=L1(null),t=n.current,i=Vn(),r=rs(t),s=Sr(i,r),s.callback=e??null,ns(t,s,r),n.current.lanes=r,Al(n,r,i),ii(n,i),n}function Qu(n,e,t,i){var r=e.current,s=Vn(),a=rs(r);return t=L1(t),e.context===null?e.context=t:e.pendingContext=t,e=Sr(s,a),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=ns(r,e,a),n!==null&&(Yi(n,r,a,s),Gc(n,r,a)),a}function bu(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Ym(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function t0(n,e){Ym(n,e),(n=n.alternate)&&Ym(n,e)}function iS(){return null}var D1=typeof reportError=="function"?reportError:function(n){console.error(n)};function n0(n){this._internalRoot=n}Ju.prototype.render=n0.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(Ee(409));Qu(n,e,null,null)};Ju.prototype.unmount=n0.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;Us(function(){Qu(null,n,null,null)}),e[Rr]=null}};function Ju(n){this._internalRoot=n}Ju.prototype.unstable_scheduleHydration=function(n){if(n){var e=u_();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Wr.length&&e!==0&&e<Wr[t].priority;t++);Wr.splice(t,0,n),t===0&&h_(n)}};function i0(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function ju(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function $m(){}function rS(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=bu(a);s.call(c)}}var a=I1(e,i,n,0,null,!1,!1,"",$m);return n._reactRootContainer=a,n[Rr]=a.current,ll(n.nodeType===8?n.parentNode:n),Us(),a}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var o=i;i=function(){var c=bu(l);o.call(c)}}var l=e0(n,0,!1,null,null,!1,!1,"",$m);return n._reactRootContainer=l,n[Rr]=l.current,ll(n.nodeType===8?n.parentNode:n),Us(function(){Qu(e,l,t,i)}),l}function ef(n,e,t,i,r){var s=t._reactRootContainer;if(s){var a=s;if(typeof r=="function"){var o=r;r=function(){var l=bu(a);o.call(l)}}Qu(e,a,n,r)}else a=rS(t,e,n,r,i);return bu(a)}l_=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=Do(e.pendingLanes);t!==0&&(Sp(e,t|1),ii(e,Kt()),!(gt&6)&&(Wa=Kt()+500,fs()))}break;case 13:Us(function(){var i=Cr(n,1);if(i!==null){var r=Vn();Yi(i,n,1,r)}}),t0(n,1)}};wp=function(n){if(n.tag===13){var e=Cr(n,134217728);if(e!==null){var t=Vn();Yi(e,n,134217728,t)}t0(n,134217728)}};c_=function(n){if(n.tag===13){var e=rs(n),t=Cr(n,e);if(t!==null){var i=Vn();Yi(t,n,e,i)}t0(n,e)}};u_=function(){return bt};f_=function(n,e){var t=bt;try{return bt=n,e()}finally{bt=t}};kh=function(n,e,t){switch(e){case"input":if(Ih(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=Wu(i);if(!r)throw Error(Ee(90));Gv(i),Ih(i,r)}}}break;case"textarea":Wv(n,t);break;case"select":e=t.value,e!=null&&Ra(n,!!t.multiple,e,!1)}};Qv=Zp;Jv=Us;var sS={usingClientEntryPoint:!1,Events:[Cl,ya,Wu,Kv,Zv,Zp]},ho={findFiberByHostInstance:Es,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},aS={bundleType:ho.bundleType,version:ho.version,rendererPackageName:ho.rendererPackageName,rendererConfig:ho.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Ir.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=t_(n),n===null?null:n.stateNode},findFiberByHostInstance:ho.findFiberByHostInstance||iS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ql=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ql.isDisabled&&Ql.supportsFiber)try{Bu=Ql.inject(aS),sr=Ql}catch{}}xi.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=sS;xi.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!i0(e))throw Error(Ee(200));return nS(n,e,null,t)};xi.createRoot=function(n,e){if(!i0(n))throw Error(Ee(299));var t=!1,i="",r=D1;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=e0(n,1,!1,null,null,t,!1,i,r),n[Rr]=e.current,ll(n.nodeType===8?n.parentNode:n),new n0(e)};xi.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(Ee(188)):(n=Object.keys(n).join(","),Error(Ee(268,n)));return n=t_(e),n=n===null?null:n.stateNode,n};xi.flushSync=function(n){return Us(n)};xi.hydrate=function(n,e,t){if(!ju(e))throw Error(Ee(200));return ef(null,n,e,!0,t)};xi.hydrateRoot=function(n,e,t){if(!i0(n))throw Error(Ee(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",a=D1;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(a=t.onRecoverableError)),e=I1(e,null,n,1,t??null,r,!1,s,a),n[Rr]=e.current,ll(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new Ju(e)};xi.render=function(n,e,t){if(!ju(e))throw Error(Ee(200));return ef(null,n,e,!1,t)};xi.unmountComponentAtNode=function(n){if(!ju(n))throw Error(Ee(40));return n._reactRootContainer?(Us(function(){ef(null,null,n,!1,function(){n._reactRootContainer=null,n[Rr]=null})}),!0):!1};xi.unstable_batchedUpdates=Zp;xi.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!ju(t))throw Error(Ee(200));if(n==null||n._reactInternals===void 0)throw Error(Ee(38));return ef(n,e,t,!1,i)};xi.version="18.3.1-next-f1338f8080-20240426";function N1(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(N1)}catch(n){console.error(n)}}N1(),Nv.exports=xi;var oS=Nv.exports,U1,qm=oS;U1=qm.createRoot,qm.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const r0="187",lS=0,Km=1,cS=2,Kc=1,F1=2,Uo=3,Fs=0,Nn=1,Jn=2,Ps=0,Na=1,Wn=2,Zm=3,Qm=4,uS=5,fa=100,fS=101,hS=102,dS=103,pS=104,mS=200,gS=201,vS=202,_S=203,O1=204,z1=205,xS=206,yS=207,MS=208,SS=209,wS=210,ES=211,TS=212,bS=213,AS=214,_d=0,xd=1,yd=2,vl=3,Md=4,Sd=5,wd=6,Ed=7,tf=0,RS=1,CS=2,wr=0,s0=1,a0=2,o0=3,nf=4,l0=5,c0=6,u0=7,k1=300,Xa=301,_l=302,Ff=303,Of=304,xl=1e3,Mr=1001,Td=1002,_n=1003,PS=1004,Jl=1005,ei=1006,zf=1007,Zr=1008,hi=1009,B1=1010,H1=1011,yl=1012,f0=1013,or=1014,Vi=1015,Xn=1016,h0=1017,d0=1018,Ya=1020,G1=35902,V1=35899,W1=1021,X1=1022,rr=1023,ls=1026,Qr=1027,p0=1028,m0=1029,Os=1030,g0=1031,v0=1033,Zc=33776,Qc=33777,Jc=33778,jc=33779,bd=35840,Ad=35841,Rd=35842,Cd=35843,Pd=36196,Ld=37492,Id=37496,Dd=37488,Nd=37489,Au=37490,Ud=37491,Fd=37808,Od=37809,zd=37810,kd=37811,Bd=37812,Hd=37813,Gd=37814,Vd=37815,Wd=37816,Xd=37817,Yd=37818,$d=37819,qd=37820,Kd=37821,Zd=36492,Qd=36494,Jd=36495,jd=36283,ep=36284,Ru=36285,tp=36286,LS=3200,$a=0,IS=1,Yr="",ci="srgb",Cu="srgb-linear",Pu="linear",wt="srgb",kf=7680,DS=519,NS=512,US=513,FS=514,Y1=515,OS=516,zS=517,$1=518,q1=519,K1=35044,Bf=35048,Jm="300 es",Wi=2e3,Ml=2001;function kS(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Lu(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function BS(){const n=Lu("canvas");return n.style.display="block",n}const jm={};function Iu(...n){const e="THREE."+n.shift();console.log(e,...n)}function Z1(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Qe(...n){n=Z1(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function _t(...n){n=Z1(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function eu(...n){const e=n.join(" ");e in jm||(jm[e]=!0,Qe(...n))}function HS(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const GS={[_d]:_d,[yd]:wd,[Md]:Md,[vl]:Sd,[xd]:xd,[wd]:yd,[Ed]:Ed,[Sd]:vl};class Bs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hf=Math.PI/180,np=180/Math.PI;function Hs(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]+"-"+bn[e&255]+bn[e>>8&255]+"-"+bn[e>>16&15|64]+bn[e>>24&255]+"-"+bn[t&63|128]+bn[t>>8&255]+"-"+bn[t>>16&255]+bn[t>>24&255]+bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]).toLowerCase()}function dt(n,e,t){return Math.max(e,Math.min(t,n))}function VS(n,e){return(n%e+e)%e}function Gf(n,e,t){return(1-t)*n+t*e}function WS(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function rf(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Q1(n,e){if(e.constructor===Float32Array)return n;const t=rf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function J1(n,e){if(e.constructor===Float32Array)return n;const t=rf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const C0=class C0{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};C0.prototype.isVector2=!0;let We=C0;class hs{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],h=i[r+2],d=i[r+3],f=s[a+0],m=s[a+1],v=s[a+2],M=s[a+3];if(d!==M||l!==f||c!==m||h!==v){let y=l*f+c*m+h*v+d*M;y<0&&(f=-f,m=-m,v=-v,M=-M,y=-y);let p=1-o;if(y<.9995){const g=Math.acos(y),x=Math.sin(g);p=Math.sin(p*g)/x,o=Math.sin(o*g)/x,l=l*p+f*o,c=c*p+m*o,h=h*p+v*o,d=d*p+M*o}else{l=l*p+f*o,c=c*p+m*o,h=h*p+v*o,d=d*p+M*o;const g=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=g,c*=g,h*=g,d*=g}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],d=s[a],f=s[a+1],m=s[a+2],v=s[a+3];return e[t]=o*v+h*d+l*m-c*f,e[t+1]=l*v+h*f+c*d-o*m,e[t+2]=c*v+h*m+o*f-l*d,e[t+3]=h*v-o*d-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),d=o(s/2),f=l(i/2),m=l(r/2),v=l(s/2);switch(a){case"XYZ":this._x=f*h*d+c*m*v,this._y=c*m*d-f*h*v,this._z=c*h*v+f*m*d,this._w=c*h*d-f*m*v;break;case"YXZ":this._x=f*h*d+c*m*v,this._y=c*m*d-f*h*v,this._z=c*h*v-f*m*d,this._w=c*h*d+f*m*v;break;case"ZXY":this._x=f*h*d-c*m*v,this._y=c*m*d+f*h*v,this._z=c*h*v+f*m*d,this._w=c*h*d-f*m*v;break;case"ZYX":this._x=f*h*d-c*m*v,this._y=c*m*d+f*h*v,this._z=c*h*v-f*m*d,this._w=c*h*d+f*m*v;break;case"YZX":this._x=f*h*d+c*m*v,this._y=c*m*d+f*h*v,this._z=c*h*v-f*m*d,this._w=c*h*d-f*m*v;break;case"XZY":this._x=f*h*d-c*m*v,this._y=c*m*d-f*h*v,this._z=c*h*v+f*m*d,this._w=c*h*d+f*m*v;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],f=i+o+d;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-l)*m,this._y=(s-c)*m,this._z=(a-r)*m}else if(i>o&&i>d){const m=2*Math.sqrt(1+i-o-d);this._w=(h-l)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+c)/m}else if(o>d){const m=2*Math.sqrt(1+o-i-d);this._w=(s-c)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+d-i-o);this._w=(a-r)/m,this._x=(s+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-r*o,this._w=a*h-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const P0=class P0{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(eg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(eg.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),h=2*(o*t-s*r),d=2*(s*i-a*t);return this.x=t+l*c+a*d-o*h,this.y=i+l*h+o*c-s*d,this.z=r+l*d+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Vf.copy(this).projectOnVector(e),this.sub(Vf)}reflect(e){return this.sub(Vf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};P0.prototype.isVector3=!0;let K=P0;const Vf=new K,eg=new hs,L0=class L0{constructor(e,t,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],f=i[2],m=i[5],v=i[8],M=r[0],y=r[3],p=r[6],g=r[1],x=r[4],u=r[7],w=r[2],E=r[5],_=r[8];return s[0]=a*M+o*g+l*w,s[3]=a*y+o*x+l*E,s[6]=a*p+o*u+l*_,s[1]=c*M+h*g+d*w,s[4]=c*y+h*x+d*E,s[7]=c*p+h*u+d*_,s[2]=f*M+m*g+v*w,s[5]=f*y+m*x+v*E,s[8]=f*p+m*u+v*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*s*h+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,f=o*l-h*s,m=c*s-a*l,v=t*d+i*f+r*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/v;return e[0]=d*M,e[1]=(r*c-h*i)*M,e[2]=(o*i-r*a)*M,e[3]=f*M,e[4]=(h*t-r*l)*M,e[5]=(r*s-o*t)*M,e[6]=m*M,e[7]=(i*l-c*t)*M,e[8]=(a*t-i*s)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return eu("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wf.makeScale(e,t)),this}rotate(e){return eu("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wf.makeRotation(-e)),this}translate(e,t){return eu("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};L0.prototype.isMatrix3=!0;let Je=L0;const Wf=new Je,tg=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ng=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function XS(){const n={enabled:!0,workingColorSpace:Cu,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===wt&&(r.r=Er(r.r),r.g=Er(r.g),r.b=Er(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===wt&&(r.r=Ua(r.r),r.g=Ua(r.g),r.b=Ua(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Yr?Pu:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Cu]:{primaries:e,whitePoint:i,transfer:Pu,toXYZ:tg,fromXYZ:ng,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ci},outputColorSpaceConfig:{drawingBufferColorSpace:ci}},[ci]:{primaries:e,whitePoint:i,transfer:wt,toXYZ:tg,fromXYZ:ng,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ci}}}),n}const ft=XS();function Er(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ua(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ws;class YS{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ws===void 0&&(Ws=Lu("canvas")),Ws.width=e.width,Ws.height=e.height;const r=Ws.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ws}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Lu("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Er(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Er(t[i]/255)*255):t[i]=Er(t[i]);return{data:t,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let $S=0;class _0{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$S++}),this.uuid=Hs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Xf(r[a].image)):s.push(Xf(r[a]))}else s=Xf(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Xf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?YS.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Qe("Texture: Unable to serialize Texture."),{})}let qS=0;const Yf=new K;class Un extends Bs{constructor(e=Un.DEFAULT_IMAGE,t=Un.DEFAULT_MAPPING,i=Mr,r=Mr,s=ei,a=Zr,o=rr,l=hi,c=Un.DEFAULT_ANISOTROPY,h=Yr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qS++}),this.uuid=Hs(),this.name="",this.source=new _0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yf).x}get height(){return this.source.getSize(Yf).y}get depth(){return this.source.getSize(Yf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Qe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==k1)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xl:e.x=e.x-Math.floor(e.x);break;case Mr:e.x=e.x<0?0:1;break;case Td:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xl:e.y=e.y-Math.floor(e.y);break;case Mr:e.y=e.y<0?0:1;break;case Td:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=k1;Un.DEFAULT_ANISOTROPY=1;const I0=class I0{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],h=l[4],d=l[8],f=l[1],m=l[5],v=l[9],M=l[2],y=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-M)<.01&&Math.abs(v-y)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+M)<.1&&Math.abs(v+y)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,u=(m+1)/2,w=(p+1)/2,E=(h+f)/4,_=(d+M)/4,S=(v+y)/4;return x>u&&x>w?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=E/i,s=_/i):u>w?u<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(u),i=E/r,s=S/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=_/s,r=S/s),this.set(i,r,s,t),this}let g=Math.sqrt((y-v)*(y-v)+(d-M)*(d-M)+(f-h)*(f-h));return Math.abs(g)<.001&&(g=1),this.x=(y-v)/g,this.y=(d-M)/g,this.z=(f-h)/g,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};I0.prototype.isVector4=!0;let Wt=I0;class KS extends Bs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Wt(0,0,e,t),this.scissorTest=!1,this.viewport=new Wt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Un({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:ei,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new _0(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yn extends KS{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class j1 extends Un{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=_n,this.minFilter=_n,this.wrapR=Mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ZS extends Un{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=_n,this.minFilter=_n,this.wrapR=Mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const zu=class zu{constructor(e,t,i,r,s,a,o,l,c,h,d,f,m,v,M,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,h,d,f,m,v,M,y)}set(e,t,i,r,s,a,o,l,c,h,d,f,m,v,M,y){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=f,p[3]=m,p[7]=v,p[11]=M,p[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zu().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Xs.setFromMatrixColumn(e,0).length(),s=1/Xs.setFromMatrixColumn(e,1).length(),a=1/Xs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const f=a*h,m=a*d,v=o*h,M=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=m+v*c,t[5]=f-M*c,t[9]=-o*l,t[2]=M-f*c,t[6]=v+m*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*h,m=l*d,v=c*h,M=c*d;t[0]=f+M*o,t[4]=v*o-m,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=m*o-v,t[6]=M+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*h,m=l*d,v=c*h,M=c*d;t[0]=f-M*o,t[4]=-a*d,t[8]=v+m*o,t[1]=m+v*o,t[5]=a*h,t[9]=M-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*h,m=a*d,v=o*h,M=o*d;t[0]=l*h,t[4]=v*c-m,t[8]=f*c+M,t[1]=l*d,t[5]=M*c+f,t[9]=m*c-v,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,m=a*c,v=o*l,M=o*c;t[0]=l*h,t[4]=M-f*d,t[8]=v*d+m,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=m*d+v,t[10]=f-M*d}else if(e.order==="XZY"){const f=a*l,m=a*c,v=o*l,M=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=f*d+M,t[5]=a*h,t[9]=m*d-v,t[2]=v*d-m,t[6]=o*h,t[10]=M*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(QS,e,JS)}lookAt(e,t,i){const r=this.elements;return ai.subVectors(e,t),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),Ur.crossVectors(i,ai),Ur.lengthSq()===0&&(Math.abs(i.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),Ur.crossVectors(i,ai)),Ur.normalize(),jl.crossVectors(ai,Ur),r[0]=Ur.x,r[4]=jl.x,r[8]=ai.x,r[1]=Ur.y,r[5]=jl.y,r[9]=ai.y,r[2]=Ur.z,r[6]=jl.z,r[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],f=i[9],m=i[13],v=i[2],M=i[6],y=i[10],p=i[14],g=i[3],x=i[7],u=i[11],w=i[15],E=r[0],_=r[4],S=r[8],R=r[12],A=r[1],I=r[5],P=r[9],O=r[13],N=r[2],V=r[6],k=r[10],L=r[14],B=r[3],G=r[7],Z=r[11],Q=r[15];return s[0]=a*E+o*A+l*N+c*B,s[4]=a*_+o*I+l*V+c*G,s[8]=a*S+o*P+l*k+c*Z,s[12]=a*R+o*O+l*L+c*Q,s[1]=h*E+d*A+f*N+m*B,s[5]=h*_+d*I+f*V+m*G,s[9]=h*S+d*P+f*k+m*Z,s[13]=h*R+d*O+f*L+m*Q,s[2]=v*E+M*A+y*N+p*B,s[6]=v*_+M*I+y*V+p*G,s[10]=v*S+M*P+y*k+p*Z,s[14]=v*R+M*O+y*L+p*Q,s[3]=g*E+x*A+u*N+w*B,s[7]=g*_+x*I+u*V+w*G,s[11]=g*S+x*P+u*k+w*Z,s[15]=g*R+x*O+u*L+w*Q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],f=e[10],m=e[14],v=e[3],M=e[7],y=e[11],p=e[15],g=l*m-c*f,x=o*m-c*d,u=o*f-l*d,w=a*m-c*h,E=a*f-l*h,_=a*d-o*h;return t*(M*g-y*x+p*u)-i*(v*g-y*w+p*E)+r*(v*x-M*w+p*_)-s*(v*u-M*E+y*_)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(s*h-o*l)+r*(s*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],f=e[10],m=e[11],v=e[12],M=e[13],y=e[14],p=e[15],g=t*o-i*a,x=t*l-r*a,u=t*c-s*a,w=i*l-r*o,E=i*c-s*o,_=r*c-s*l,S=h*M-d*v,R=h*y-f*v,A=h*p-m*v,I=d*y-f*M,P=d*p-m*M,O=f*p-m*y,N=g*O-x*P+u*I+w*A-E*R+_*S;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/N;return e[0]=(o*O-l*P+c*I)*V,e[1]=(r*P-i*O-s*I)*V,e[2]=(M*_-y*E+p*w)*V,e[3]=(f*E-d*_-m*w)*V,e[4]=(l*A-a*O-c*R)*V,e[5]=(t*O-r*A+s*R)*V,e[6]=(y*u-v*_-p*x)*V,e[7]=(h*_-f*u+m*x)*V,e[8]=(a*P-o*A+c*S)*V,e[9]=(i*A-t*P-s*S)*V,e[10]=(v*E-M*u+p*g)*V,e[11]=(d*u-h*E-m*g)*V,e[12]=(o*R-a*I-l*S)*V,e[13]=(t*I-i*R+r*S)*V,e[14]=(M*x-v*w-y*g)*V,e[15]=(h*w-d*x+f*g)*V,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,d=o+o,f=s*c,m=s*h,v=s*d,M=a*h,y=a*d,p=o*d,g=l*c,x=l*h,u=l*d,w=i.x,E=i.y,_=i.z;return r[0]=(1-(M+p))*w,r[1]=(m+u)*w,r[2]=(v-x)*w,r[3]=0,r[4]=(m-u)*E,r[5]=(1-(f+p))*E,r[6]=(y+g)*E,r[7]=0,r[8]=(v+x)*_,r[9]=(y-g)*_,r[10]=(1-(f+M))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=Xs.set(r[0],r[1],r[2]).length();const o=Xs.set(r[4],r[5],r[6]).length(),l=Xs.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Fi.copy(this);const c=1/a,h=1/o,d=1/l;return Fi.elements[0]*=c,Fi.elements[1]*=c,Fi.elements[2]*=c,Fi.elements[4]*=h,Fi.elements[5]*=h,Fi.elements[6]*=h,Fi.elements[8]*=d,Fi.elements[9]*=d,Fi.elements[10]*=d,t.setFromRotationMatrix(Fi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=Wi,l=!1){const c=this.elements,h=2*s/(t-e),d=2*s/(i-r),f=(t+e)/(t-e),m=(i+r)/(i-r);let v,M;if(l)v=s/(a-s),M=a*s/(a-s);else if(o===Wi)v=-(a+s)/(a-s),M=-2*a*s/(a-s);else if(o===Ml)v=-a/(a-s),M=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Wi,l=!1){const c=this.elements,h=2/(t-e),d=2/(i-r),f=-(t+e)/(t-e),m=-(i+r)/(i-r);let v,M;if(l)v=1/(a-s),M=a/(a-s);else if(o===Wi)v=-2/(a-s),M=-(a+s)/(a-s);else if(o===Ml)v=-1/(a-s),M=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=v,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};zu.prototype.isMatrix4=!0;let xt=zu;const Xs=new K,Fi=new xt,QS=new K(0,0,0),JS=new K(1,1,1),Ur=new K,jl=new K,ai=new K,ig=new xt,rg=new hs;class qi{constructor(e=0,t=0,i=0,r=qi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],d=r[2],f=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(dt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-dt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ig.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ig,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rg.setFromEuler(this),this.setFromQuaternion(rg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qi.DEFAULT_ORDER="XYZ";class ex{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let jS=0;const sg=new K,Ys=new hs,hr=new xt,ec=new K,po=new K,ew=new K,tw=new hs,ag=new K(1,0,0),og=new K(0,1,0),lg=new K(0,0,1),cg={type:"added"},nw={type:"removed"},$s={type:"childadded",child:null},$f={type:"childremoved",child:null};class Ft extends Bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jS++}),this.uuid=Hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ft.DEFAULT_UP.clone();const e=new K,t=new qi,i=new hs,r=new K(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new xt},normalMatrix:{value:new Je}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=Ft.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ex,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.premultiply(Ys),this}rotateX(e){return this.rotateOnAxis(ag,e)}rotateY(e){return this.rotateOnAxis(og,e)}rotateZ(e){return this.rotateOnAxis(lg,e)}translateOnAxis(e,t){return sg.copy(e).applyQuaternion(this.quaternion),this.position.add(sg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ag,e)}translateY(e){return this.translateOnAxis(og,e)}translateZ(e){return this.translateOnAxis(lg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ec.copy(e):ec.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hr.lookAt(po,ec,this.up):hr.lookAt(ec,po,this.up),this.quaternion.setFromRotationMatrix(hr),r&&(hr.extractRotation(r.matrixWorld),Ys.setFromRotationMatrix(hr),this.quaternion.premultiply(Ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(_t("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cg),$s.child=e,this.dispatchEvent($s),$s.child=null):_t("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nw),$f.child=e,this.dispatchEvent($f),$f.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hr.multiply(e.parent.matrixWorld)),e.applyMatrix4(hr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cg),$s.child=e,this.dispatchEvent($s),$s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(po,e,ew),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(po,tw,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),f=a(e.skeletons),m=a(e.animations),v=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),v.length>0&&(i.nodes=v)}return i.object=r,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ft.DEFAULT_UP=new K(0,1,0);Ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Et extends Ft{constructor(){super(),this.isGroup=!0,this.type="Group"}}const iw={type:"move"};class qf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const M of e.hand.values()){const y=t.getJointPose(M,i),p=this._getHandJoint(c,M);y!==null&&(p.matrix.fromArray(y.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=y.radius),p.visible=y!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),m=.02,v=.005;c.inputState.pinching&&f>m+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(iw)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Et;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const tx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fr={h:0,s:0,l:0},tc={h:0,s:0,l:0};function Kf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ze{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ci){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ft.workingColorSpace){return this.r=e,this.g=t,this.b=i,ft.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ft.workingColorSpace){if(e=VS(e,1),t=dt(t,0,1),i=dt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Kf(a,s,e+1/3),this.g=Kf(a,s,e),this.b=Kf(a,s,e-1/3)}return ft.colorSpaceToWorking(this,r),this}setStyle(e,t=ci){function i(s){s!==void 0&&parseFloat(s)<1&&Qe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Qe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ci){const i=tx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Er(e.r),this.g=Er(e.g),this.b=Er(e.b),this}copyLinearToSRGB(e){return this.r=Ua(e.r),this.g=Ua(e.g),this.b=Ua(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ci){return ft.workingToColorSpace(An.copy(this),e),Math.round(dt(An.r*255,0,255))*65536+Math.round(dt(An.g*255,0,255))*256+Math.round(dt(An.b*255,0,255))}getHexString(e=ci){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(An.copy(this),t);const i=An.r,r=An.g,s=An.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(An.copy(this),t),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=ci){ft.workingToColorSpace(An.copy(this),e);const t=An.r,i=An.g,r=An.b;return e!==ci?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Fr),this.setHSL(Fr.h+e,Fr.s+t,Fr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Fr),e.getHSL(tc);const i=Gf(Fr.h,tc.h,t),r=Gf(Fr.s,tc.s,t),s=Gf(Fr.l,tc.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const An=new Ze;Ze.NAMES=tx;class x0{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ze(e),this.density=t}clone(){return new x0(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class y0 extends Ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qi,this.environmentIntensity=1,this.environmentRotation=new qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Oi=new K,dr=new K,Zf=new K,pr=new K,qs=new K,Ks=new K,ug=new K,Qf=new K,Jf=new K,jf=new K,eh=new Wt,th=new Wt,nh=new Wt;class bi{constructor(e=new K,t=new K,i=new K){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Oi.subVectors(e,t),r.cross(Oi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Oi.subVectors(r,t),dr.subVectors(i,t),Zf.subVectors(e,t);const a=Oi.dot(Oi),o=Oi.dot(dr),l=Oi.dot(Zf),c=dr.dot(dr),h=dr.dot(Zf),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;const f=1/d,m=(c*l-o*h)*f,v=(a*h-o*l)*f;return s.set(1-m-v,v,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,pr)===null?!1:pr.x>=0&&pr.y>=0&&pr.x+pr.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,pr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,pr.x),l.addScaledVector(a,pr.y),l.addScaledVector(o,pr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return eh.setScalar(0),th.setScalar(0),nh.setScalar(0),eh.fromBufferAttribute(e,t),th.fromBufferAttribute(e,i),nh.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(eh,s.x),a.addScaledVector(th,s.y),a.addScaledVector(nh,s.z),a}static isFrontFacing(e,t,i,r){return Oi.subVectors(i,t),dr.subVectors(e,t),Oi.cross(dr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Oi.subVectors(this.c,this.b),dr.subVectors(this.a,this.b),Oi.cross(dr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return bi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return bi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return bi.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return bi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return bi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;qs.subVectors(r,i),Ks.subVectors(s,i),Qf.subVectors(e,i);const l=qs.dot(Qf),c=Ks.dot(Qf);if(l<=0&&c<=0)return t.copy(i);Jf.subVectors(e,r);const h=qs.dot(Jf),d=Ks.dot(Jf);if(h>=0&&d<=h)return t.copy(r);const f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(qs,a);jf.subVectors(e,s);const m=qs.dot(jf),v=Ks.dot(jf);if(v>=0&&m<=v)return t.copy(s);const M=m*c-l*v;if(M<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(i).addScaledVector(Ks,o);const y=h*v-m*d;if(y<=0&&d-h>=0&&m-v>=0)return ug.subVectors(s,r),o=(d-h)/(d-h+(m-v)),t.copy(r).addScaledVector(ug,o);const p=1/(y+M+f);return a=M*p,o=f*p,t.copy(i).addScaledVector(qs,a).addScaledVector(Ks,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ds{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(zi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(zi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=zi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,zi):zi.fromBufferAttribute(s,a),zi.applyMatrix4(e.matrixWorld),this.expandByPoint(zi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),nc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),nc.copy(i.boundingBox)),nc.applyMatrix4(e.matrixWorld),this.union(nc)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zi),zi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(mo),ic.subVectors(this.max,mo),Zs.subVectors(e.a,mo),Qs.subVectors(e.b,mo),Js.subVectors(e.c,mo),Or.subVectors(Qs,Zs),zr.subVectors(Js,Qs),gs.subVectors(Zs,Js);let t=[0,-Or.z,Or.y,0,-zr.z,zr.y,0,-gs.z,gs.y,Or.z,0,-Or.x,zr.z,0,-zr.x,gs.z,0,-gs.x,-Or.y,Or.x,0,-zr.y,zr.x,0,-gs.y,gs.x,0];return!ih(t,Zs,Qs,Js,ic)||(t=[1,0,0,0,1,0,0,0,1],!ih(t,Zs,Qs,Js,ic))?!1:(rc.crossVectors(Or,zr),t=[rc.x,rc.y,rc.z],ih(t,Zs,Qs,Js,ic))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const mr=[new K,new K,new K,new K,new K,new K,new K,new K],zi=new K,nc=new ds,Zs=new K,Qs=new K,Js=new K,Or=new K,zr=new K,gs=new K,mo=new K,ic=new K,rc=new K,vs=new K;function ih(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){vs.fromArray(n,s);const o=r.x*Math.abs(vs.x)+r.y*Math.abs(vs.y)+r.z*Math.abs(vs.z),l=e.dot(vs),c=t.dot(vs),h=i.dot(vs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const en=new K,sc=new We;let rw=0;class Zt extends Bs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rw++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=K1,this.updateRanges=[],this.gpuType=Vi,this.version=0,this._normalizationScale=e!==void 0?rf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)sc.fromBufferAttribute(this,t),sc.applyMatrix3(e),this.setXY(t,sc.x,sc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Q1(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):J1(e,this.array)}}class nx extends Zt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class ix extends Zt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class nt extends Zt{constructor(e,t,i){super(new Float32Array(e),t,i)}}const sw=new ds,go=new K,rh=new K;class Gs{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):sw.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;go.subVectors(e,this.center);const t=go.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(go,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(go.copy(e.center).add(rh)),this.expandByPoint(go.copy(e.center).sub(rh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let aw=0;const Si=new xt,sh=new Ft,js=new K,oi=new ds,vo=new ds,cn=new K;class Bt extends Bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:aw++}),this.uuid=Hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kS(e)?ix:nx)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Je().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Si.makeRotationFromQuaternion(e),this.applyMatrix4(Si),this}rotateX(e){return Si.makeRotationX(e),this.applyMatrix4(Si),this}rotateY(e){return Si.makeRotationY(e),this.applyMatrix4(Si),this}rotateZ(e){return Si.makeRotationZ(e),this.applyMatrix4(Si),this}translate(e,t,i){return Si.makeTranslation(e,t,i),this.applyMatrix4(Si),this}scale(e,t,i){return Si.makeScale(e,t,i),this.applyMatrix4(Si),this}lookAt(e){return sh.lookAt(e),sh.updateMatrix(),this.applyMatrix4(sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new nt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ds);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];oi.setFromBufferAttribute(s),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,oi.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(e){const i=this.boundingSphere.center;if(oi.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];vo.setFromBufferAttribute(o),this.morphTargetsRelative?(cn.addVectors(oi.min,vo.min),oi.expandByPoint(cn),cn.addVectors(oi.max,vo.max),oi.expandByPoint(cn)):(oi.expandByPoint(vo.min),oi.expandByPoint(vo.max))}oi.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)cn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(cn));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)cn.fromBufferAttribute(o,c),l&&(js.fromBufferAttribute(e,c),cn.add(js)),r=Math.max(r,i.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&_t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){_t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Zt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new K,l[R]=new K;const h=new K,d=new K,f=new K,m=new We,v=new We,M=new We,y=new K,p=new K;function g(R,A,I){c[R]=c[A]=c[I]=1,h.fromBufferAttribute(i,R),d.fromBufferAttribute(i,A),f.fromBufferAttribute(i,I),m.fromBufferAttribute(s,R),v.fromBufferAttribute(s,A),M.fromBufferAttribute(s,I),d.sub(h),f.sub(h),v.sub(m),M.sub(m);const P=1/(v.x*M.y-M.x*v.y);isFinite(P)&&(y.copy(d).multiplyScalar(M.y).addScaledVector(f,-v.y).multiplyScalar(P),p.copy(f).multiplyScalar(v.x).addScaledVector(d,-M.x).multiplyScalar(P),o[R].add(y),o[A].add(y),o[I].add(y),l[R].add(p),l[A].add(p),l[I].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let R=0,A=x.length;R<A;++R){const I=x[R],P=I.start,O=I.count;for(let N=P,V=P+O;N<V;N+=3)g(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const u=new K,w=new K,E=new K,_=new K;function S(R){E.fromBufferAttribute(r,R),_.copy(E);const A=o[R];u.copy(A),u.sub(E.multiplyScalar(E.dot(A))).normalize(),w.crossVectors(_,A);const P=w.dot(l[R])<0?-1:1;a.setXYZW(R,u.x,u.y,u.z,P)}for(let R=0,A=i.count;R<A;++R)c[R]&&S(R);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Zt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);const r=new K,s=new K,a=new K,o=new K,l=new K,c=new K,h=new K,d=new K;if(e)for(let f=0,m=e.count;f<m;f+=3){const v=e.getX(f+0),M=e.getX(f+1),y=e.getX(f+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,M),a.fromBufferAttribute(t,y),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,y),o.add(h),l.add(h),c.add(h),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(y,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)cn.fromBufferAttribute(e,t),cn.normalize(),e.setXYZ(t,cn.x,cn.y,cn.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h);let m=0,v=0;for(let M=0,y=l.length;M<y;M++){o.isInterleavedBufferAttribute?m=l[M]*o.data.stride+o.offset:m=l[M]*h;for(let p=0;p<h;p++)f[v++]=c[m++]}return new Zt(f,h,d)}if(this.index===null)return Qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Bt,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){const f=c[h],m=e(f,i);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){const m=c[d];h.push(m.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],d=s[c];for(let f=0,m=d.length;f<m;f++)h.push(d[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ow{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=K1,this.updateRanges=[],this.version=0,this.uuid=Hs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=fg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=fg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function fg(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Hs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const kn=new K;class Du{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?rf(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)kn.fromBufferAttribute(this,t),kn.applyMatrix4(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)kn.fromBufferAttribute(this,t),kn.applyNormalMatrix(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)kn.fromBufferAttribute(this,t),kn.transformDirection(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Iu("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Zt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Du(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Iu("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Q1(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):J1(e,this.data.array)}}const ah=new K,lw=new K,cw=new Je;class Vr{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=ah.subVectors(i,t).cross(lw.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(ah),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||cw.getNormalMatrix(e),r=this.coplanarPoint(ah).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let uw=0;class Zi extends Bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uw++}),this.uuid=Hs(),this.name="",this.type="Material",this.blending=Na,this.side=Fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=O1,this.blendDst=z1,this.blendEquation=fa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=vl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=DS,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kf,this.stencilZFail=kf,this.stencilZPass=kf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Qe(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Vr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new We().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new We().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class qa extends Zi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ea;const _o=new K,ta=new K,na=new K,ia=new We,xo=new We,rx=new xt,ac=new K,yo=new K,oc=new K,hg=new We,oh=new We,dg=new We;class Sl extends Ft{constructor(e=new qa){if(super(),this.isSprite=!0,this.type="Sprite",ea===void 0){ea=new Bt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ow(t,5);ea.setIndex([0,1,2,0,2,3]),ea.setAttribute("position",new Du(i,3,0,!1)),ea.setAttribute("uv",new Du(i,2,3,!1))}this.geometry=ea,this.material=e,this.center=new We(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&_t('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ta.setFromMatrixScale(this.matrixWorld),rx.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),na.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ta.multiplyScalar(-na.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const a=this.center;lc(ac.set(-.5,-.5,0),na,a,ta,r,s),lc(yo.set(.5,-.5,0),na,a,ta,r,s),lc(oc.set(.5,.5,0),na,a,ta,r,s),hg.set(0,0),oh.set(1,0),dg.set(1,1);let o=e.ray.intersectTriangle(ac,yo,oc,!1,_o);if(o===null&&(lc(yo.set(-.5,.5,0),na,a,ta,r,s),oh.set(0,1),o=e.ray.intersectTriangle(ac,oc,yo,!1,_o),o===null))return;const l=e.ray.origin.distanceTo(_o);l<e.near||l>e.far||t.push({distance:l,point:_o.clone(),uv:bi.getInterpolation(_o,ac,yo,oc,hg,oh,dg,new We),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function lc(n,e,t,i,r,s){ia.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(xo.x=s*ia.x-r*ia.y,xo.y=r*ia.x+s*ia.y):xo.copy(ia),n.copy(e),n.x+=xo.x,n.y+=xo.y,n.applyMatrix4(rx)}const gr=new K,lh=new K,cc=new K,uc=new K;class M0{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=gr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gr.copy(this.origin).addScaledVector(this.direction,t),gr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){lh.copy(e).add(t).multiplyScalar(.5),cc.copy(t).sub(e).normalize(),uc.copy(this.origin).sub(lh);const s=e.distanceTo(t)*.5,a=-this.direction.dot(cc),o=uc.dot(this.direction),l=-uc.dot(cc),c=uc.lengthSq(),h=Math.abs(1-a*a);let d,f,m,v;if(h>0)if(d=a*l-o,f=a*o-l,v=s*h,d>=0)if(f>=-v)if(f<=v){const M=1/h;d*=M,f*=M,m=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=s,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+c;else f<=-v?(d=Math.max(0,-(-a*s+o)),f=d>0?-s:Math.min(Math.max(-s,-l),s),m=-d*d+f*(f+2*l)+c):f<=v?(d=0,f=Math.min(Math.max(-s,-l),s),m=f*(f+2*l)+c):(d=Math.max(0,-(a*s+o)),f=d>0?s:Math.min(Math.max(-s,-l),s),m=-d*d+f*(f+2*l)+c);else f=a>0?-s:s,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(lh).addScaledVector(cc,f),m}intersectSphere(e,t){if(e.radius<0)return null;gr.subVectors(e.center,this.origin);const i=gr.dot(this.direction),r=gr.dot(gr)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),h>=0?(s=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,gr)!==null}intersectTriangle(e,t,i,r,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,f=e.y-a.y,m=e.z-a.z,v=t.x-a.x,M=t.y-a.y,y=t.z-a.z,p=i.x-a.x,g=i.y-a.y,x=i.z-a.z,u=Math.abs(l),w=Math.abs(c),E=Math.abs(h);let _,S,R,A,I,P,O,N,V,k,L,B;if(u>=w&&u>=E?(R=l,P=d,V=v,B=p,l>=0?(_=c,S=h,A=f,I=m,O=M,N=y,k=g,L=x):(_=h,S=c,A=m,I=f,O=y,N=M,k=x,L=g)):w>=E?(R=c,P=f,V=M,B=g,c>=0?(_=h,S=l,A=m,I=d,O=y,N=v,k=x,L=p):(_=l,S=h,A=d,I=m,O=v,N=y,k=p,L=x)):(R=h,P=m,V=y,B=x,h>=0?(_=l,S=c,A=d,I=f,O=v,N=M,k=p,L=g):(_=c,S=l,A=f,I=d,O=M,N=v,k=g,L=p)),R===0)return null;const G=_/R,Z=S/R,Q=1/R,ge=A-G*P,xe=I-Z*P,q=O-G*V,X=N-Z*V,D=k-G*B,j=L-Z*B,ce=D*X-j*q,ye=ge*j-xe*D,Oe=q*xe-X*ge;if(r){if(ce<0||ye<0||Oe<0)return null}else if((ce<0||ye<0||Oe<0)&&(ce>0||ye>0||Oe>0))return null;const F=ce+ye+Oe;if(F===0)return null;const z=Q*(ce*P+ye*V+Oe*B);return(F>0?z<0:z>0)?null:this.at(z/F,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class lr extends Zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=tf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const pg=new xt,_s=new M0,fc=new Gs,mg=new K,hc=new K,dc=new K,pc=new K,ch=new K,mc=new K,gg=new K,gc=new K;class at extends Ft{constructor(e=new Bt,t=new lr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){mc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],d=s[l];h!==0&&(ch.fromBufferAttribute(d,e),a?mc.addScaledVector(ch,h):mc.addScaledVector(ch.sub(t),h))}t.add(mc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fc.copy(i.boundingSphere),fc.applyMatrix4(s),_s.copy(e.ray).recast(e.near),!(fc.containsPoint(_s.origin)===!1&&(_s.intersectSphere(fc,mg)===null||_s.origin.distanceToSquared(mg)>(e.far-e.near)**2))&&(pg.copy(s).invert(),_s.copy(e.ray).applyMatrix4(pg),!(i.boundingBox!==null&&_s.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,_s)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,f=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,M=f.length;v<M;v++){const y=f[v],p=a[y.materialIndex],g=Math.max(y.start,m.start),x=Math.min(o.count,Math.min(y.start+y.count,m.start+m.count));for(let u=g,w=x;u<w;u+=3){const E=o.getX(u),_=o.getX(u+1),S=o.getX(u+2);r=vc(this,p,e,i,c,h,d,E,_,S),r&&(r.faceIndex=Math.floor(u/3),r.face.materialIndex=y.materialIndex,t.push(r))}}else{const v=Math.max(0,m.start),M=Math.min(o.count,m.start+m.count);for(let y=v,p=M;y<p;y+=3){const g=o.getX(y),x=o.getX(y+1),u=o.getX(y+2);r=vc(this,a,e,i,c,h,d,g,x,u),r&&(r.faceIndex=Math.floor(y/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,M=f.length;v<M;v++){const y=f[v],p=a[y.materialIndex],g=Math.max(y.start,m.start),x=Math.min(l.count,Math.min(y.start+y.count,m.start+m.count));for(let u=g,w=x;u<w;u+=3){const E=u,_=u+1,S=u+2;r=vc(this,p,e,i,c,h,d,E,_,S),r&&(r.faceIndex=Math.floor(u/3),r.face.materialIndex=y.materialIndex,t.push(r))}}else{const v=Math.max(0,m.start),M=Math.min(l.count,m.start+m.count);for(let y=v,p=M;y<p;y+=3){const g=y,x=y+1,u=y+2;r=vc(this,a,e,i,c,h,d,g,x,u),r&&(r.faceIndex=Math.floor(y/3),t.push(r))}}}}function fw(n,e,t,i,r,s,a,o){let l;if(e.side===Nn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Fs,o),l===null)return null;gc.copy(o),gc.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(gc);return c<t.near||c>t.far?null:{distance:c,point:gc.clone(),object:n}}function vc(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,hc),n.getVertexPosition(l,dc),n.getVertexPosition(c,pc);const h=fw(n,e,t,i,hc,dc,pc,gg);if(h){const d=new K;bi.getBarycoord(gg,hc,dc,pc,d),r&&(h.uv=bi.getInterpolatedAttribute(r,o,l,c,d,new We)),s&&(h.uv1=bi.getInterpolatedAttribute(s,o,l,c,d,new We)),a&&(h.normal=bi.getInterpolatedAttribute(a,o,l,c,d,new K),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new K,materialIndex:0};bi.getNormal(hc,dc,pc,f.normal),h.face=f,h.barycoord=d}return h}class sx extends Un{constructor(e=null,t=1,i=1,r,s,a,o,l,c=_n,h=_n,d,f){super(null,a,o,l,c,h,r,s,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vg extends Zt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ra=new xt,_g=new xt,_c=[],xg=new ds,hw=new xt,Mo=new at,So=new Gs;class $r extends at{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vg(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,hw)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ds),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ra),xg.copy(e.boundingBox).applyMatrix4(ra),this.boundingBox.union(xg)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ra),So.copy(e.boundingSphere).applyMatrix4(ra),this.boundingSphere.union(So)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Mo.geometry=this.geometry,Mo.material=this.material,Mo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),So.copy(this.boundingSphere),So.applyMatrix4(i),e.ray.intersectsSphere(So)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ra),_g.multiplyMatrices(i,ra),Mo.matrixWorld=_g,Mo.raycast(e,_c);for(let a=0,o=_c.length;a<o;a++){const l=_c[a];l.instanceId=s,l.object=this,t.push(l)}_c.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new vg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new sx(new Float32Array(r*this.count),r,this.count,p0,Vi));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const xs=new Gs,dw=new We(.5,.5),xc=new K;class wl{constructor(e=new Vr,t=new Vr,i=new Vr,r=new Vr,s=new Vr,a=new Vr){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Wi,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],d=s[5],f=s[6],m=s[7],v=s[8],M=s[9],y=s[10],p=s[11],g=s[12],x=s[13],u=s[14],w=s[15];if(r[0].setComponents(c-a,m-h,p-v,w-g).normalize(),r[1].setComponents(c+a,m+h,p+v,w+g).normalize(),r[2].setComponents(c+o,m+d,p+M,w+x).normalize(),r[3].setComponents(c-o,m-d,p-M,w-x).normalize(),i)r[4].setComponents(l,f,y,u).normalize(),r[5].setComponents(c-l,m-f,p-y,w-u).normalize();else if(r[4].setComponents(c-l,m-f,p-y,w-u).normalize(),t===Wi)r[5].setComponents(c+l,m+f,p+y,w+u).normalize();else if(t===Ml)r[5].setComponents(l,f,y,u).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(e){xs.center.set(0,0,0);const t=dw.distanceTo(e.center);return xs.radius=.7071067811865476+t,xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(xc.x=r.normal.x>0?e.max.x:e.min.x,xc.y=r.normal.y>0?e.max.y:e.min.y,xc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(xc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const yg=new xt;class S0{constructor(){this.coordinateSystem=Wi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];yg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new wl),i[r].setFromProjectionMatrix(yg,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new wl),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new S0().copy(this)}}class pw extends Zi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Nu=new K,Uu=new K,Mg=new xt,wo=new M0,yc=new Gs,uh=new K,Sg=new K;class mw extends Ft{constructor(e=new Bt,t=new pw){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Nu.fromBufferAttribute(t,r-1),Uu.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Nu.distanceTo(Uu);e.setAttribute("lineDistance",new nt(i,1))}else Qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),yc.copy(i.boundingSphere),yc.applyMatrix4(r),yc.radius+=s,e.ray.intersectsSphere(yc)===!1)return;Mg.copy(r).invert(),wo.copy(e.ray).applyMatrix4(Mg);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){const m=Math.max(0,a.start),v=Math.min(h.count,a.start+a.count);for(let M=m,y=v-1;M<y;M+=c){const p=h.getX(M),g=h.getX(M+1),x=Mc(this,e,wo,l,p,g,M);x&&t.push(x)}if(this.isLineLoop){const M=h.getX(v-1),y=h.getX(m),p=Mc(this,e,wo,l,M,y,v-1);p&&t.push(p)}}else{const m=Math.max(0,a.start),v=Math.min(f.count,a.start+a.count);for(let M=m,y=v-1;M<y;M+=c){const p=Mc(this,e,wo,l,M,M+1,M);p&&t.push(p)}if(this.isLineLoop){const M=Mc(this,e,wo,l,v-1,m,v-1);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Mc(n,e,t,i,r,s,a){const o=n.geometry.attributes.position;if(Nu.fromBufferAttribute(o,r),Uu.fromBufferAttribute(o,s),t.distanceSqToSegment(Nu,Uu,uh,Sg)>i)return;uh.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(uh);if(!(c<e.near||c>e.far))return{distance:c,point:Sg.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const wg=new K,Eg=new K;class gw extends mw{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)wg.fromBufferAttribute(t,r),Eg.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+wg.distanceTo(Eg);e.setAttribute("lineDistance",new nt(i,1))}else Qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class vw extends Zi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Tg=new xt,ip=new M0,Sc=new Gs,wc=new K;class _w extends Ft{constructor(e=new Bt,t=new vw){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Sc.copy(i.boundingSphere),Sc.applyMatrix4(r),Sc.radius+=s,e.ray.intersectsSphere(Sc)===!1)return;Tg.copy(r).invert(),ip.copy(e.ray).applyMatrix4(Tg);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){const f=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let v=f,M=m;v<M;v++){const y=c.getX(v);wc.fromBufferAttribute(d,y),bg(wc,y,l,r,e,t,this)}}else{const f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let v=f,M=m;v<M;v++)wc.fromBufferAttribute(d,v),bg(wc,v,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function bg(n,e,t,i,r,s,a){const o=ip.distanceSqToPoint(n);if(o<t){const l=new K;ip.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class ax extends Un{constructor(e=[],t=Xa,i,r,s,a,o,l,c,h){super(e,t,i,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class xw extends Un{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ka extends Un{constructor(e,t,i=or,r,s,a,o=_n,l=_n,c,h=ls,d=1){if(h!==ls&&h!==Qr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:d};super(f,r,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _0(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class ox extends Ka{constructor(e,t=or,i=Xa,r,s,a=_n,o=_n,l,c=ls){const h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,r,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class lx extends Un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class di extends Bt{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],d=[];let f=0,m=0;v("z","y","x",-1,-1,i,t,e,a,s,0),v("z","y","x",1,-1,i,t,-e,a,s,1),v("x","z","y",1,1,e,i,t,r,a,2),v("x","z","y",1,-1,e,i,-t,r,a,3),v("x","y","z",1,-1,e,t,i,r,s,4),v("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(d,2));function v(M,y,p,g,x,u,w,E,_,S,R){const A=u/_,I=w/S,P=u/2,O=w/2,N=E/2,V=_+1,k=S+1;let L=0,B=0;const G=new K;for(let Z=0;Z<k;Z++){const Q=Z*I-O;for(let ge=0;ge<V;ge++){const xe=ge*A-P;G[M]=xe*g,G[y]=Q*x,G[p]=N,c.push(G.x,G.y,G.z),G[M]=0,G[y]=0,G[p]=E>0?1:-1,h.push(G.x,G.y,G.z),d.push(ge/_),d.push(1-Z/S),L+=1}}for(let Z=0;Z<S;Z++)for(let Q=0;Q<_;Q++){const ge=f+Q+V*Z,xe=f+Q+V*(Z+1),q=f+(Q+1)+V*(Z+1),X=f+(Q+1)+V*Z;l.push(ge,xe,X),l.push(xe,q,X),B+=6}o.addGroup(m,B,R),m+=B,f+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new di(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class pi extends Bt{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const a=[],o=[],l=[],c=[],h=t/2,d=Math.PI/2*e,f=t,m=2*d+f,v=i*2+s,M=r+1,y=new K,p=new K;for(let g=0;g<=v;g++){let x=0,u=0,w=0,E=0;if(g<=i){const R=g/i,A=R*Math.PI/2;u=-h-e*Math.cos(A),w=e*Math.sin(A),E=-e*Math.cos(A),x=R*d}else if(g<=i+s){const R=(g-i)/s;u=-h+R*t,w=e,E=0,x=d+R*f}else{const R=(g-i-s)/i,A=R*Math.PI/2;u=h+e*Math.sin(A),w=e*Math.cos(A),E=e*Math.sin(A),x=d+f+R*d}const _=Math.max(0,Math.min(1,x/m));let S=0;g===0?S=.5/r:g===v&&(S=-.5/r);for(let R=0;R<=r;R++){const A=R/r,I=A*Math.PI*2,P=Math.sin(I),O=Math.cos(I);p.x=-w*O,p.y=u,p.z=w*P,o.push(p.x,p.y,p.z),y.set(-w*O,E,w*P),y.normalize(),l.push(y.x,y.y,y.z),c.push(A+S,_)}if(g>0){const R=(g-1)*M;for(let A=0;A<r;A++){const I=R+A,P=R+A+1,O=g*M+A,N=g*M+A+1;a.push(I,P,O),a.push(P,N,O)}}}this.setIndex(a),this.setAttribute("position",new nt(o,3)),this.setAttribute("normal",new nt(l,3)),this.setAttribute("uv",new nt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pi(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Lr extends Bt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],a=[],o=[],l=[],c=new K,h=new We;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){const m=i+d/t*r;c.x=e*Math.cos(m),c.y=e*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new nt(a,3)),this.setAttribute("normal",new nt(o,3)),this.setAttribute("uv",new nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class vt extends Bt{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const h=[],d=[],f=[],m=[];let v=0;const M=[],y=i/2;let p=0;g(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new nt(d,3)),this.setAttribute("normal",new nt(f,3)),this.setAttribute("uv",new nt(m,2));function g(){const u=new K,w=new K;let E=0;const _=(t-e)/i;for(let S=0;S<=s;S++){const R=[],A=S/s,I=A*(t-e)+e;for(let P=0;P<=r;P++){const O=P/r,N=O*l+o,V=Math.sin(N),k=Math.cos(N);w.x=I*V,w.y=-A*i+y,w.z=I*k,d.push(w.x,w.y,w.z),u.set(V,_,k).normalize(),f.push(u.x,u.y,u.z),m.push(O,1-A),R.push(v++)}M.push(R)}for(let S=0;S<r;S++)for(let R=0;R<s;R++){const A=M[R][S],I=M[R+1][S],P=M[R+1][S+1],O=M[R][S+1];(e>0||R!==0)&&(h.push(A,I,O),E+=3),(t>0||R!==s-1)&&(h.push(I,P,O),E+=3)}c.addGroup(p,E,0),p+=E}function x(u){const w=v,E=new We,_=new K;let S=0;const R=u===!0?e:t,A=u===!0?1:-1;for(let P=1;P<=r;P++)d.push(0,y*A,0),f.push(0,A,0),m.push(.5,.5),v++;const I=v;for(let P=0;P<=r;P++){const N=P/r*l+o,V=Math.cos(N),k=Math.sin(N);_.x=R*k,_.y=y*A,_.z=R*V,d.push(_.x,_.y,_.z),f.push(0,A,0),E.x=V*.5+.5,E.y=k*.5*A+.5,m.push(E.x,E.y),v++}for(let P=0;P<r;P++){const O=w+P,N=I+P;u===!0?h.push(N,N+1,O):h.push(N+1,N,O),S+=3}c.addGroup(p,S,u===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Pn extends vt{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Pn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class sf extends Bt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],a=[];o(r),c(i),h(),this.setAttribute("position",new nt(s,3)),this.setAttribute("normal",new nt(s.slice(),3)),this.setAttribute("uv",new nt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(g){const x=new K,u=new K,w=new K;for(let E=0;E<t.length;E+=3)m(t[E+0],x),m(t[E+1],u),m(t[E+2],w),l(x,u,w,g)}function l(g,x,u,w){const E=w+1,_=[];for(let S=0;S<=E;S++){_[S]=[];const R=g.clone().lerp(u,S/E),A=x.clone().lerp(u,S/E),I=E-S;for(let P=0;P<=I;P++)P===0&&S===E?_[S][P]=R:_[S][P]=R.clone().lerp(A,P/I)}for(let S=0;S<E;S++)for(let R=0;R<2*(E-S)-1;R++){const A=Math.floor(R/2);R%2===0?(f(_[S][A+1]),f(_[S+1][A]),f(_[S][A])):(f(_[S][A+1]),f(_[S+1][A+1]),f(_[S+1][A]))}}function c(g){const x=new K;for(let u=0;u<s.length;u+=3)x.x=s[u+0],x.y=s[u+1],x.z=s[u+2],x.normalize().multiplyScalar(g),s[u+0]=x.x,s[u+1]=x.y,s[u+2]=x.z}function h(){const g=new K;for(let x=0;x<s.length;x+=3){g.x=s[x+0],g.y=s[x+1],g.z=s[x+2];const u=y(g)/2/Math.PI+.5,w=p(g)/Math.PI+.5;a.push(u,1-w)}v(),d()}function d(){for(let g=0;g<a.length;g+=6){const x=a[g+0],u=a[g+2],w=a[g+4],E=Math.max(x,u,w),_=Math.min(x,u,w);E>.9&&_<.1&&(x<.2&&(a[g+0]+=1),u<.2&&(a[g+2]+=1),w<.2&&(a[g+4]+=1))}}function f(g){s.push(g.x,g.y,g.z)}function m(g,x){const u=g*3;x.x=e[u+0],x.y=e[u+1],x.z=e[u+2]}function v(){const g=new K,x=new K,u=new K,w=new K,E=new We,_=new We,S=new We;for(let R=0,A=0;R<s.length;R+=9,A+=6){g.set(s[R+0],s[R+1],s[R+2]),x.set(s[R+3],s[R+4],s[R+5]),u.set(s[R+6],s[R+7],s[R+8]),E.set(a[A+0],a[A+1]),_.set(a[A+2],a[A+3]),S.set(a[A+4],a[A+5]),w.copy(g).add(x).add(u).divideScalar(3);const I=y(w);M(E,A+0,g,I),M(_,A+2,x,I),M(S,A+4,u,I)}}function M(g,x,u,w){w<0&&g.x===1&&(a[x]=g.x-1),u.x===0&&u.z===0&&(a[x]=w/2/Math.PI+.5)}function y(g){return Math.atan2(g.z,-g.x)}function p(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sf(e.vertices,e.indices,e.radius,e.detail)}}class Ll extends sf{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ll(e.radius,e.detail)}}class w0 extends sf{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new w0(e.radius,e.detail)}}class vn extends Bt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,d=e/o,f=t/l,m=[],v=[],M=[],y=[];for(let p=0;p<h;p++){const g=p*f-a;for(let x=0;x<c;x++){const u=x*d-s;v.push(u,-g,0),M.push(0,0,1),y.push(x/o),y.push(1-p/l)}}for(let p=0;p<l;p++)for(let g=0;g<o;g++){const x=g+c*p,u=g+c*(p+1),w=g+1+c*(p+1),E=g+1+c*p;m.push(x,u,E),m.push(u,w,E)}this.setIndex(m),this.setAttribute("position",new nt(v,3)),this.setAttribute("normal",new nt(M,3)),this.setAttribute("uv",new nt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vn(e.width,e.height,e.widthSegments,e.heightSegments)}}class qo extends Bt{constructor(e=.5,t=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);const o=[],l=[],c=[],h=[];let d=e;const f=(t-e)/r,m=new K,v=new We;for(let M=0;M<=r;M++){for(let y=0;y<=i;y++){const p=s+y/i*a;m.x=d*Math.cos(p),m.y=d*Math.sin(p),l.push(m.x,m.y,m.z),c.push(0,0,1),v.x=(m.x/t+1)/2,v.y=(m.y/t+1)/2,h.push(v.x,v.y)}d+=f}for(let M=0;M<r;M++){const y=M*(i+1);for(let p=0;p<i;p++){const g=p+y,x=g,u=g+i+1,w=g+i+2,E=g+1;o.push(x,u,E),o.push(u,w,E)}}this.setIndex(o),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(c,3)),this.setAttribute("uv",new nt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qo(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class mt extends Bt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new K,f=new K,m=[],v=[],M=[],y=[];for(let p=0;p<=i;p++){const g=[],x=p/i,u=a+x*o,w=e*Math.cos(u),E=Math.sqrt(e*e-w*w);let _=0;p===0&&a===0?_=.5/t:p===i&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){const R=S/t,A=r+R*s;d.x=-E*Math.cos(A),d.y=w,d.z=E*Math.sin(A),v.push(d.x,d.y,d.z),f.copy(d).normalize(),M.push(f.x,f.y,f.z),y.push(R+_,1-x),g.push(c++)}h.push(g)}for(let p=0;p<i;p++)for(let g=0;g<t;g++){const x=h[p][g+1],u=h[p][g],w=h[p+1][g],E=h[p+1][g+1];(p!==0||a>0)&&m.push(x,u,E),(p!==i-1||l<Math.PI)&&m.push(u,w,E)}this.setIndex(m),this.setAttribute("position",new nt(v,3)),this.setAttribute("normal",new nt(M,3)),this.setAttribute("uv",new nt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class gn extends Bt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],h=[],d=[],f=new K,m=new K,v=new K;for(let M=0;M<=i;M++){const y=a+M/i*o;for(let p=0;p<=r;p++){const g=p/r*s;m.x=(e+t*Math.cos(y))*Math.cos(g),m.y=(e+t*Math.cos(y))*Math.sin(g),m.z=t*Math.sin(y),c.push(m.x,m.y,m.z),f.x=e*Math.cos(g),f.y=e*Math.sin(g),v.subVectors(m,f).normalize(),h.push(v.x,v.y,v.z),d.push(p/r),d.push(M/i)}}for(let M=1;M<=i;M++)for(let y=1;y<=r;y++){const p=(r+1)*M+y-1,g=(r+1)*(M-1)+y-1,x=(r+1)*(M-1)+y,u=(r+1)*M+y;l.push(p,g,u),l.push(g,x,u)}this.setIndex(l),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Za(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(Ag(r))r.isRenderTargetTexture?(Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Ag(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Hn(n){const e={};for(let t=0;t<n.length;t++){const i=Za(n[t]);for(const r in i)e[r]=i[r]}return e}function Ag(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function yw(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function cx(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}const El={clone:Za,merge:Hn};var Mw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class hn extends Zi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mw,this.fragmentShader=Sw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Za(e.uniforms),this.uniformsGroups=yw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ze().setHex(r.value);break;case"v2":this.uniforms[i].value=new We().fromArray(r.value);break;case"v3":this.uniforms[i].value=new K().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Wt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Je().fromArray(r.value);break;case"m4":this.uniforms[i].value=new xt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class ux extends hn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Vt extends Zi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$a,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ww extends Zi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ze(16777215),this.specular=new Ze(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$a,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=tf,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Rg extends Zi{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ze(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$a,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class Ew extends Zi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$a,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=tf,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Tw extends Zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=LS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class bw extends Zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class af extends Ft{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class fx extends af{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const fh=new xt,Cg=new K,Pg=new K;class hx{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new We(512,512),this.mapType=hi,this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wl,this._frameExtents=new We(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Cg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cg),Pg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Pg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){fh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(fh,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Ml||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(fh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ec=new K,Tc=new hs,ji=new K;class dx extends Ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ec,Tc,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ec,Tc,ji.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Ec,Tc,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ec,Tc,ji.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const kr=new K,Lg=new We,Ig=new We;class ui extends dx{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=np*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Hf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return np*2*Math.atan(Math.tan(Hf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){kr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(kr.x,kr.y).multiplyScalar(-e/kr.z),kr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(kr.x,kr.y).multiplyScalar(-e/kr.z)}getViewSize(e,t){return this.getViewBounds(e,Lg,Ig),t.subVectors(Ig,Lg)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Hf*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Aw extends hx{constructor(){super(new ui(90,1,.5,500)),this.isPointLightShadow=!0}}class Aa extends af{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Aw}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class E0 extends dx{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Rw extends hx{constructor(){super(new E0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class rp extends af{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.shadow=new Rw}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const sa=-90,aa=1;class sp extends Ft{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new ui(sa,aa,e,t);r.layers=this.layers,this.add(r);const s=new ui(sa,aa,e,t);s.layers=this.layers,this.add(s);const a=new ui(sa,aa,e,t);a.layers=this.layers,this.add(a);const o=new ui(sa,aa,e,t);o.layers=this.layers,this.add(o);const l=new ui(sa,aa,e,t);l.layers=this.layers,this.add(l);const c=new ui(sa,aa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===Wi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ml)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,f,m),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class Cw extends ui{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Pw{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Lw.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Lw(){this._document.hidden===!1&&this.reset()}function Dg(n,e,t,i){const r=Iw(i);switch(t){case W1:return n*e;case p0:return n*e/r.components*r.byteLength;case m0:return n*e/r.components*r.byteLength;case Os:return n*e*2/r.components*r.byteLength;case g0:return n*e*2/r.components*r.byteLength;case X1:return n*e*3/r.components*r.byteLength;case rr:return n*e*4/r.components*r.byteLength;case v0:return n*e*4/r.components*r.byteLength;case Zc:case Qc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Jc:case jc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ad:case Cd:return Math.max(n,16)*Math.max(e,8)/4;case bd:case Rd:return Math.max(n,8)*Math.max(e,8)/2;case Pd:case Ld:case Dd:case Nd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Id:case Au:case Ud:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Od:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case zd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case kd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Bd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Hd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Gd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Vd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Wd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Xd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Yd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case $d:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case qd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Kd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Zd:case Qd:case Jd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case jd:case ep:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ru:case tp:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Iw(n){switch(n){case hi:case B1:return{byteLength:1,components:1};case yl:case H1:case Xn:return{byteLength:2,components:1};case h0:case d0:return{byteLength:2,components:4};case or:case f0:case Vi:return{byteLength:4,components:1};case G1:case V1:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:r0}}));typeof window<"u"&&(window.__THREE__?Qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=r0);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function px(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Dw(n){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){const h=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,h);else{d.sort((m,v)=>m.start-v.start);let f=0;for(let m=1;m<d.length;m++){const v=d[f],M=d[m];M.start<=v.start+v.count+1?v.count=Math.max(v.count,M.start+M.count-v.start):(++f,d[f]=M)}d.length=f+1;for(let m=0,v=d.length;m<v;m++){const M=d[m];n.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Nw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Uw=`#ifdef USE_ALPHAHASH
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
#endif`,Fw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ow=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bw=`#ifdef USE_AOMAP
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
#endif`,Hw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gw=`#ifdef USE_BATCHING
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
#endif`,Vw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ww=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$w=`#ifdef USE_IRIDESCENCE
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
#endif`,qw=`#ifdef USE_BUMPMAP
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
#endif`,Kw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,e2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,t2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,n2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,i2=`#define PI 3.141592653589793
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
} // validated`,r2=`vec3 transformedNormal = objectNormal;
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
#endif`,s2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,a2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,o2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,l2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,c2="gl_FragColor = linearToOutputTexel( gl_FragColor );",u2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,f2=`#ifdef USE_ENVMAP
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
#endif`,h2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,d2=`#ifdef USE_ENVMAP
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
#endif`,p2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,m2=`#ifdef USE_ENVMAP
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
#endif`,g2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,v2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,x2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,y2=`#ifdef USE_GRADIENTMAP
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
}`,M2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,S2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,w2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,E2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,T2=`#ifdef USE_ENVMAP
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
#endif`,b2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,A2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,R2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,C2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,P2=`PhysicalMaterial material;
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
#endif`,L2=`uniform sampler2D dfgLUT;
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
}`,I2=`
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
#endif`,D2=`#if defined( RE_IndirectDiffuse )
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
#endif`,N2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,U2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,F2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,O2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,B2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,H2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,G2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,V2=`#if defined( USE_POINTS_UV )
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
#endif`,W2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,X2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Y2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$2=`#if defined( USE_MORPHCOLORS )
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
#endif`,q2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K2=`#ifdef USE_MORPHTARGETS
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
#endif`,Z2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,J2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,j2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,nE=`#ifdef USE_NORMALMAP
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
#endif`,iE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,aE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,oE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,uE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_E=`float getShadowMask() {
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
}`,xE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yE=`#ifdef USE_SKINNING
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
#endif`,ME=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,SE=`#ifdef USE_SKINNING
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
#endif`,wE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,EE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,TE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,AE=`#ifdef USE_TRANSMISSION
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
#endif`,RE=`#ifdef USE_TRANSMISSION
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
#endif`,CE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,PE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,LE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,IE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const DE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,NE=`uniform sampler2D t2D;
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
}`,UE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,FE=`uniform float backgroundBlurriness;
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
}`,OE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kE=`#include <common>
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
}`,BE=`#if DEPTH_PACKING == 3200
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
}`,HE=`#define DISTANCE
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
}`,GE=`#define DISTANCE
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
}`,VE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,WE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,XE=`uniform float scale;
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
}`,YE=`uniform vec3 diffuse;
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
}`,$E=`#include <common>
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
}`,qE=`uniform vec3 diffuse;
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
}`,KE=`#define LAMBERT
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
}`,ZE=`#define LAMBERT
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
}`,QE=`#define MATCAP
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
}`,JE=`#define MATCAP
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
}`,jE=`#define NORMAL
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
}`,eT=`#define NORMAL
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
}`,tT=`#define PHONG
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
}`,nT=`#define PHONG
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
}`,iT=`#define STANDARD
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
}`,rT=`#define STANDARD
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
}`,sT=`#define TOON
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
}`,aT=`#define TOON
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
}`,oT=`uniform float size;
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
}`,lT=`uniform vec3 diffuse;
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
}`,cT=`#include <common>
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
}`,uT=`uniform vec3 color;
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
}`,fT=`uniform float rotation;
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
}`,hT=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:Nw,alphahash_pars_fragment:Uw,alphamap_fragment:Fw,alphamap_pars_fragment:Ow,alphatest_fragment:zw,alphatest_pars_fragment:kw,aomap_fragment:Bw,aomap_pars_fragment:Hw,batching_pars_vertex:Gw,batching_vertex:Vw,begin_vertex:Ww,beginnormal_vertex:Xw,bsdfs:Yw,iridescence_fragment:$w,bumpmap_pars_fragment:qw,clipping_planes_fragment:Kw,clipping_planes_pars_fragment:Zw,clipping_planes_pars_vertex:Qw,clipping_planes_vertex:Jw,color_fragment:jw,color_pars_fragment:e2,color_pars_vertex:t2,color_vertex:n2,common:i2,defaultnormal_vertex:r2,displacementmap_pars_vertex:s2,displacementmap_vertex:a2,emissivemap_fragment:o2,emissivemap_pars_fragment:l2,colorspace_fragment:c2,colorspace_pars_fragment:u2,envmap_fragment:f2,envmap_common_pars_fragment:h2,envmap_pars_fragment:d2,envmap_pars_vertex:p2,envmap_physical_pars_fragment:T2,envmap_vertex:m2,fog_vertex:g2,fog_pars_vertex:v2,fog_fragment:_2,fog_pars_fragment:x2,gradientmap_pars_fragment:y2,lightmap_pars_fragment:M2,lights_lambert_fragment:S2,lights_lambert_pars_fragment:w2,lights_pars_begin:E2,lights_toon_fragment:b2,lights_toon_pars_fragment:A2,lights_phong_fragment:R2,lights_phong_pars_fragment:C2,lights_physical_fragment:P2,lights_physical_pars_fragment:L2,lights_fragment_begin:I2,lights_fragment_maps:D2,lights_fragment_end:N2,lightprobes_pars_fragment:U2,logdepthbuf_fragment:F2,logdepthbuf_pars_fragment:O2,logdepthbuf_pars_vertex:z2,logdepthbuf_vertex:k2,map_fragment:B2,map_pars_fragment:H2,map_particle_fragment:G2,map_particle_pars_fragment:V2,metalnessmap_fragment:W2,metalnessmap_pars_fragment:X2,morphinstance_vertex:Y2,morphcolor_vertex:$2,morphnormal_vertex:q2,morphtarget_pars_vertex:K2,morphtarget_vertex:Z2,normal_fragment_begin:Q2,normal_fragment_maps:J2,normal_pars_fragment:j2,normal_pars_vertex:eE,normal_vertex:tE,normalmap_pars_fragment:nE,clearcoat_normal_fragment_begin:iE,clearcoat_normal_fragment_maps:rE,clearcoat_pars_fragment:sE,iridescence_pars_fragment:aE,opaque_fragment:oE,packing:lE,premultiplied_alpha_fragment:cE,project_vertex:uE,dithering_fragment:fE,dithering_pars_fragment:hE,roughnessmap_fragment:dE,roughnessmap_pars_fragment:pE,shadowmap_pars_fragment:mE,shadowmap_pars_vertex:gE,shadowmap_vertex:vE,shadowmask_pars_fragment:_E,skinbase_vertex:xE,skinning_pars_vertex:yE,skinning_vertex:ME,skinnormal_vertex:SE,specularmap_fragment:wE,specularmap_pars_fragment:EE,tonemapping_fragment:TE,tonemapping_pars_fragment:bE,transmission_fragment:AE,transmission_pars_fragment:RE,uv_pars_fragment:CE,uv_pars_vertex:PE,uv_vertex:LE,worldpos_vertex:IE,background_vert:DE,background_frag:NE,backgroundCube_vert:UE,backgroundCube_frag:FE,cube_vert:OE,cube_frag:zE,depth_vert:kE,depth_frag:BE,distance_vert:HE,distance_frag:GE,equirect_vert:VE,equirect_frag:WE,linedashed_vert:XE,linedashed_frag:YE,meshbasic_vert:$E,meshbasic_frag:qE,meshlambert_vert:KE,meshlambert_frag:ZE,meshmatcap_vert:QE,meshmatcap_frag:JE,meshnormal_vert:jE,meshnormal_frag:eT,meshphong_vert:tT,meshphong_frag:nT,meshphysical_vert:iT,meshphysical_frag:rT,meshtoon_vert:sT,meshtoon_frag:aT,points_vert:oT,points_frag:lT,shadow_vert:cT,shadow_frag:uT,sprite_vert:fT,sprite_frag:hT},Ne={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},nr={basic:{uniforms:Hn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:Hn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:Hn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:Hn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:Hn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Ze(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:Hn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:Hn([Ne.points,Ne.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:Hn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:Hn([Ne.common,Ne.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:Hn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:Hn([Ne.sprite,Ne.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:Hn([Ne.common,Ne.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:Hn([Ne.lights,Ne.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};nr.physical={uniforms:Hn([nr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};const bc={r:0,b:0,g:0},dT=new xt,mx=new Je;mx.set(-1,0,0,0,1,0,0,0,1);function pT(n,e,t,i,r,s){const a=new Ze(0);let o=r===!0?0:1,l,c,h=null,d=0,f=null;function m(g){let x=g.isScene===!0?g.background:null;if(x&&x.isTexture){const u=g.backgroundBlurriness>0;x=e.get(x,u)}return x}function v(g){let x=!1;const u=m(g);u===null?y(a,o):u&&u.isColor&&(y(u,1),x=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||x)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(g,x){const u=m(x);u&&u.isCubeTexture?(c===void 0&&(c=new at(new di(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:Za(nr.backgroundCube.uniforms),vertexShader:nr.backgroundCube.vertexShader,fragmentShader:nr.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=u,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(dT.makeRotationFromEuler(x.backgroundRotation)).transpose(),u.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(mx),c.material.toneMapped=ft.getTransfer(u.colorSpace)!==wt,(h!==u||d!==u.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=u,d=u.version,f=n.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null)):u&&u.isTexture&&(l===void 0&&(l=new at(new vn(2,2),new hn({name:"BackgroundMaterial",uniforms:Za(nr.background.uniforms),vertexShader:nr.background.vertexShader,fragmentShader:nr.background.fragmentShader,side:Fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=u,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ft.getTransfer(u.colorSpace)!==wt,u.matrixAutoUpdate===!0&&u.updateMatrix(),l.material.uniforms.uvTransform.value.copy(u.matrix),(h!==u||d!==u.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=u,d=u.version,f=n.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function y(g,x){g.getRGB(bc,cx(n)),t.buffers.color.setClear(bc.r,bc.g,bc.b,x,s)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(g,x=1){a.set(g),o=x,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(g){o=g,y(a,o)},render:v,addToRenderList:M,dispose:p}}function mT(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,a=!1;function o(I,P,O,N,V){let k=!1;const L=d(I,N,O,P);s!==L&&(s=L,c(s.object)),k=m(I,N,O,V),k&&v(I,N,O,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,u(I,P,O,N),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function h(I){return n.deleteVertexArray(I)}function d(I,P,O,N){const V=N.wireframe===!0;let k=i[P.id];k===void 0&&(k={},i[P.id]=k);const L=I.isInstancedMesh===!0?I.id:0;let B=k[L];B===void 0&&(B={},k[L]=B);let G=B[O.id];G===void 0&&(G={},B[O.id]=G);let Z=G[V];return Z===void 0&&(Z=f(l()),G[V]=Z),Z}function f(I){const P=[],O=[],N=[];for(let V=0;V<t;V++)P[V]=0,O[V]=0,N[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:N,object:I,attributes:{},index:null}}function m(I,P,O,N){const V=s.attributes,k=P.attributes;let L=0;const B=O.getAttributes();for(const G in B)if(B[G].location>=0){const Q=V[G];let ge=k[G];if(ge===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(ge=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(ge=I.instanceColor)),Q===void 0||Q.attribute!==ge||ge&&Q.data!==ge.data)return!0;L++}return s.attributesNum!==L||s.index!==N}function v(I,P,O,N){const V={},k=P.attributes;let L=0;const B=O.getAttributes();for(const G in B)if(B[G].location>=0){let Q=k[G];Q===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(Q=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(Q=I.instanceColor));const ge={};ge.attribute=Q,Q&&Q.data&&(ge.data=Q.data),V[G]=ge,L++}s.attributes=V,s.attributesNum=L,s.index=N}function M(){const I=s.newAttributes;for(let P=0,O=I.length;P<O;P++)I[P]=0}function y(I){p(I,0)}function p(I,P){const O=s.newAttributes,N=s.enabledAttributes,V=s.attributeDivisors;O[I]=1,N[I]===0&&(n.enableVertexAttribArray(I),N[I]=1),V[I]!==P&&(n.vertexAttribDivisor(I,P),V[I]=P)}function g(){const I=s.newAttributes,P=s.enabledAttributes;for(let O=0,N=P.length;O<N;O++)P[O]!==I[O]&&(n.disableVertexAttribArray(O),P[O]=0)}function x(I,P,O,N,V,k,L){L===!0?n.vertexAttribIPointer(I,P,O,V,k):n.vertexAttribPointer(I,P,O,N,V,k)}function u(I,P,O,N){M();const V=N.attributes,k=O.getAttributes(),L=P.defaultAttributeValues;for(const B in k){const G=k[B];if(G.location>=0){let Z=V[B];if(Z===void 0&&(B==="instanceMatrix"&&I.instanceMatrix&&(Z=I.instanceMatrix),B==="instanceColor"&&I.instanceColor&&(Z=I.instanceColor)),Z!==void 0){const Q=Z.normalized,ge=Z.itemSize,xe=e.get(Z);if(xe===void 0)continue;const q=xe.buffer,X=xe.type,D=xe.bytesPerElement,j=X===n.INT||X===n.UNSIGNED_INT||Z.gpuType===f0;if(Z.isInterleavedBufferAttribute){const ce=Z.data,ye=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,Oe=Z.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let F=0;F<G.locationSize;F++)p(G.location+F,ce.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let F=0;F<G.locationSize;F++)y(G.location+F);n.bindBuffer(n.ARRAY_BUFFER,q);for(let F=0;F<G.locationSize;F++)x(G.location+F,ge/G.locationSize,X,Q,ye*D,(Oe+ge/G.locationSize*F)*D,j)}else{if(Z.isInstancedBufferAttribute){for(let ce=0;ce<G.locationSize;ce++)p(G.location+ce,Z.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ce=0;ce<G.locationSize;ce++)y(G.location+ce);n.bindBuffer(n.ARRAY_BUFFER,q);for(let ce=0;ce<G.locationSize;ce++)x(G.location+ce,ge/G.locationSize,X,Q,ge*D,ge/G.locationSize*ce*D,j)}}else if(L!==void 0){const Q=L[B];if(Q!==void 0)switch(Q.length){case 2:n.vertexAttrib2fv(G.location,Q);break;case 3:n.vertexAttrib3fv(G.location,Q);break;case 4:n.vertexAttrib4fv(G.location,Q);break;default:n.vertexAttrib1fv(G.location,Q)}}}}g()}function w(){R();for(const I in i){const P=i[I];for(const O in P){const N=P[O];for(const V in N){const k=N[V];for(const L in k)h(k[L].object),delete k[L];delete N[V]}}delete i[I]}}function E(I){if(i[I.id]===void 0)return;const P=i[I.id];for(const O in P){const N=P[O];for(const V in N){const k=N[V];for(const L in k)h(k[L].object),delete k[L];delete N[V]}}delete i[I.id]}function _(I){for(const P in i){const O=i[P];for(const N in O){const V=O[N];if(V[I.id]===void 0)continue;const k=V[I.id];for(const L in k)h(k[L].object),delete k[L];delete V[I.id]}}}function S(I){for(const P in i){const O=i[P],N=I.isInstancedMesh===!0?I.id:0,V=O[N];if(V!==void 0){for(const k in V){const L=V[k];for(const B in L)h(L[B].object),delete L[B];delete V[k]}delete O[N],Object.keys(O).length===0&&delete i[P]}}}function R(){A(),a=!0,s!==r&&(s=r,c(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:M,enableAttribute:y,disableUnusedAttributes:g}}function gT(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let m=0;m<h;m++)f+=c[m];t.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function vT(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(_){return!(_!==rr&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const S=_===Xn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==hi&&_!==Vi&&!S&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(Qe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),y=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),u=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:v,maxTextureSize:M,maxCubemapSize:y,maxAttributes:p,maxVertexUniforms:g,maxVaryings:x,maxFragmentUniforms:u,maxSamples:w,samples:E}}function _T(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new Vr,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const m=d.length!==0||f||i!==0||r;return r=f,i=d.length,m},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,m){const v=d.clippingPlanes,M=d.clipIntersection,y=d.clipShadows,p=n.get(d);if(!r||v===null||v.length===0||s&&!y)s?h(null):c();else{const g=s?0:i,x=g*4;let u=p.clippingState||null;l.value=u,u=h(v,f,x,m);for(let w=0;w!==x;++w)u[w]=t[w];p.clippingState=u,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=g}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,f,m,v){const M=d!==null?d.length:0;let y=null;if(M!==0){if(y=l.value,v!==!0||y===null){const p=m+M*4,g=f.matrixWorldInverse;o.getNormalMatrix(g),(y===null||y.length<p)&&(y=new Float32Array(p));for(let x=0,u=m;x!==M;++x,u+=4)a.copy(d[x]).applyMatrix4(g,o),a.normal.toArray(y,u),y[u+3]=a.constant}l.value=y,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,y}}class T0 extends Yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ax(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new di(5,5,5),s=new hn({name:"CubemapFromEquirect",uniforms:Za(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Nn,blending:Ps});s.uniforms.tEquirect.value=t;const a=new at(r,s),o=t.minFilter;return t.minFilter===Zr&&(t.minFilter=ei),new sp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}const Ng=256,xT=3,yT=20,gx=256,vx=16,MT=3,ST=new K,wT=new Ze;class Tl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new sp(1,10,null),this._boxMesh=new at(new di(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=ST}=s,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,f=l.autoClearColor,m=l.autoClearDepth,v=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(wT));const y=new sp(i,r,h);return y.position.copy(o),y.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=m,l.autoClearStencil=v,e.background=M,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Og(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ng,WS(e))}_fromTexture(e,t){e.mapping===Xa||e.mapping===_l?this._setSize(e.image.length===0?Ng:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Ug(e,!1,!1),i=Math.log2(e)-xT;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ug(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Xa||e.mapping===_l?(this._cubemapMaterial===null&&(this._cubemapMaterial=Og()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ET(),this._integrationMaterial=TT());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/vx);for(let a=0;a<=i;a++){const o=Tl.lodToRoughness(a,i);if(a>i-MT)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(gx*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=bT());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function Ug(n,e,t){return new T0(n,{minFilter:Zr,generateMipmaps:e,type:Xn,colorSpace:Cu,depthBuffer:t})}function Il(n,e,t){return new hn({name:n,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:Nn,blending:Ps,depthTest:!1,depthWrite:!1})}function ET(){return Il("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gx}u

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
	`)}function TT(){return Il("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vx}},`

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
	`)}function bT(){return Il("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${yT}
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
	`)}function Fg(){return Il("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Og(){return Il("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function AT(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,m=!1){return f==null?null:m?a(f):s(f)}function s(f){if(f&&f.isTexture){const m=f.mapping;if(m===Ff||m===Of)if(e.has(f)){const v=e.get(f).texture;return o(v,f.mapping)}else{const v=f.image;if(v&&v.height>0){const M=new T0(v.height);return M.fromEquirectangularTexture(n,f),e.set(f,M),f.addEventListener("dispose",c),o(M.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const m=f.mapping,v=m===Ff||m===Of,M=m===Xa||m===_l;if(v||M){let y=t.get(f);const p=y!==void 0?y.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return i===null&&(i=new Tl(n)),y=v?i.fromEquirectangular(f,y):i.fromCubemap(f,y),y.texture.pmremVersion=f.pmremVersion,t.set(f,y),y.texture;if(y!==void 0)return y.texture;{const g=f.image;return v&&g&&g.height>0||M&&g&&l(g)?(i===null&&(i=new Tl(n)),y=v?i.fromEquirectangular(f):i.fromCubemap(f),y.texture.pmremVersion=f.pmremVersion,t.set(f,y),f.addEventListener("dispose",h),y.texture):null}}}return f}function o(f,m){return m===Ff?f.mapping=Xa:m===Of&&(f.mapping=_l),f}function l(f){let m=0;const v=6;for(let M=0;M<v;M++)f[M]!==void 0&&m++;return m===v}function c(f){const m=f.target;m.removeEventListener("dispose",c);const v=e.get(m);v!==void 0&&(e.delete(m),v.dispose())}function h(f){const m=f.target;m.removeEventListener("dispose",h);const v=t.get(m);v!==void 0&&(t.delete(m),v.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function RT(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&eu("WebGLRenderer: "+i+" extension not supported."),r}}}function CT(n,e,t,i){const r={},s=new WeakMap,a=new FinalizationRegistry(v=>delete r[v]);function o(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(const y in v.attributes)e.remove(v.attributes[y]);v.removeEventListener("dispose",o),delete r[v.id],a.unregister(v);const M=s.get(v);M&&(e.remove(M),s.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function c(v,M){return r[M.id]!==void 0||(M.addEventListener("dispose",o),r[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function h(v){const M=v.attributes;for(const y in M)e.update(M[y],n.ARRAY_BUFFER)}function d(v){const M=v.index,y=v.attributes.position;let p=0;if(y===void 0)return;const g=M!==null?M.array.length:y.array.length/3-1,x=y.count>=65535?ix:nx,u=new x(Math.ceil(g/3)*6,1),w=u.array;if(M!==null){const _=M.array;p=M.version;for(let S=0,R=0;S<g;S+=3){const A=_[S+0],I=_[S+1],P=_[S+2];w[R++]=A,w[R++]=I,w[R++]=I,w[R++]=P,w[R++]=P,w[R++]=A}}else{p=y.version;for(let _=0,S=0;_<g;_+=3){const R=_+0,A=_+1,I=_+2;w[S++]=R,w[S++]=A,w[S++]=A,w[S++]=I,w[S++]=I,w[S++]=R}}u.version=p;const E=s.get(v);E&&e.remove(E),s.set(v,u)}function f(v){const M=s.get(v);if(M){const y=v.index;y!==null&&M.version<y.version&&d(v)}else d(v);return s.get(v)}function m(){for(const v in r){const M=r[v].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:f,dispose:m}}function PT(n,e,t){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,s,d*a),t.update(f,i,1)}function c(d,f,m){m!==0&&(n.drawElementsInstanced(i,f,s,d*a,m),t.update(f,i,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,m);let M=0;for(let y=0;y<m;y++)M+=f[y];t.update(M,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function LT(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:_t("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function IT(n,e,t){const i=new WeakMap,r=new Wt;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let f=i.get(o);if(f===void 0||f.count!==d){let A=function(){S.dispose(),i.delete(o),o.removeEventListener("dispose",A)};var m=A;f!==void 0&&f.texture.dispose();const v=o.morphAttributes.position!==void 0,M=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let u=0;v===!0&&(u=1),M===!0&&(u=2),y===!0&&(u=3);let w=o.attributes.position.count*u,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const _=new Float32Array(w*E*4*d),S=new j1(_,w,E,d);S.type=Vi,S.needsUpdate=!0;const R=u*4;for(let I=0;I<d;I++){const P=p[I],O=g[I],N=x[I],V=w*E*4*I;for(let k=0;k<P.count;k++){const L=k*R;v===!0&&(r.fromBufferAttribute(P,k),_[V+L+0]=r.x,_[V+L+1]=r.y,_[V+L+2]=r.z,_[V+L+3]=0),M===!0&&(r.fromBufferAttribute(O,k),_[V+L+4]=r.x,_[V+L+5]=r.y,_[V+L+6]=r.z,_[V+L+7]=0),y===!0&&(r.fromBufferAttribute(N,k),_[V+L+8]=r.x,_[V+L+9]=r.y,_[V+L+10]=r.z,_[V+L+11]=N.itemSize===4?r.w:1)}}f={count:d,texture:S,size:new We(w,E)},i.set(o,f),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let v=0;for(let y=0;y<c.length;y++)v+=c[y];const M=o.morphTargetsRelative?1:1-v;l.getUniforms().setValue(n,"morphTargetBaseInfluence",M),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function DT(n,e,t,i,r){let s=new WeakMap;function a(c){const h=r.render.frame,d=c.geometry,f=e.get(c,d);if(s.get(f)!==h&&(e.update(f),s.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){const m=c.skeleton;s.get(m)!==h&&(m.update(),s.set(m,h))}return f}function o(){s=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const NT={[s0]:"LINEAR_TONE_MAPPING",[a0]:"REINHARD_TONE_MAPPING",[o0]:"CINEON_TONE_MAPPING",[nf]:"ACES_FILMIC_TONE_MAPPING",[c0]:"AGX_TONE_MAPPING",[u0]:"NEUTRAL_TONE_MAPPING",[l0]:"CUSTOM_TONE_MAPPING"};function UT(n,e,t,i,r,s){const a=new Yn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Bt;h.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new nt([0,2,0,0,2,0],2));const d=new ux({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new at(h,d),m=new E0(-1,1,1,-1,0,1);let v=null,M=null,y=!1,p,g=null,x=[],u=!1;this.setSize=function(w,E){a.setSize(w,E),o!==null&&o.setSize(w,E),l!==null&&l.setSize(w,E);for(let _=0;_<x.length;_++){const S=x[_];S.setSize&&S.setSize(w,E)}},this.setEffects=function(w){x=w,u=x.length>0&&x[0].isRenderPass===!0;const E=a.width,_=a.height;x.length>0&&o===null&&(o=new Yn(E,_,{type:Xn,depthBuffer:!1,stencilBuffer:!1}),l=new Yn(E,_,{type:Xn,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&x.some(R=>R.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Ka(E,_),s===!0&&(c.format=Qr,c.type=Ya)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let R=0;R<x.length;R++){const A=x[R];A.setSize&&A.setSize(E,_),S&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(w,E){if(y||w.toneMapping===wr&&x.length===0)return!1;if(g=E,E!==null){const _=E.width,S=E.height;(a.width!==_||a.height!==S)&&this.setSize(_,S)}return u===!1&&w.setRenderTarget(a),p=w.toneMapping,w.toneMapping=wr,!0},this.hasRenderPass=function(){return u},this.end=function(w,E){w.toneMapping=p,y=!0;let _=a,S=o;for(let R=0;R<x.length;R++){const A=x[R];A.enabled!==!1&&(A.render(w,S,_,E),A.needsSwap!==!1&&(_=S,S=S===o?l:o))}if(v!==w.outputColorSpace||M!==w.toneMapping){v=w.outputColorSpace,M=w.toneMapping,d.defines={},ft.getTransfer(v)===wt&&(d.defines.SRGB_TRANSFER="");const R=NT[M];R&&(d.defines[R]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,w.setRenderTarget(g),w.render(f,m),g=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}const _x=new Un,xx=new Ka(1,1),yx=new ox(1),Mx=new j1,Sx=new ZS,wx=new ax,zg=[],kg=[],Bg=new Float32Array(16),Hg=new Float32Array(9),Gg=new Float32Array(4);function to(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=zg[r];if(s===void 0&&(s=new Float32Array(r),zg[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function an(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function on(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function of(n,e){let t=kg[e];t===void 0&&(t=new Int32Array(e),kg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function FT(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function OT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2fv(this.addr,e),on(t,e)}}function zT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;n.uniform3fv(this.addr,e),on(t,e)}}function kT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4fv(this.addr,e),on(t,e)}}function BT(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(an(t,i))return;Gg.set(i),n.uniformMatrix2fv(this.addr,!1,Gg),on(t,i)}}function HT(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(an(t,i))return;Hg.set(i),n.uniformMatrix3fv(this.addr,!1,Hg),on(t,i)}}function GT(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(an(t,i))return;Bg.set(i),n.uniformMatrix4fv(this.addr,!1,Bg),on(t,i)}}function VT(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function WT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2iv(this.addr,e),on(t,e)}}function XT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;n.uniform3iv(this.addr,e),on(t,e)}}function YT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4iv(this.addr,e),on(t,e)}}function $T(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function qT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2uiv(this.addr,e),on(t,e)}}function KT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;n.uniform3uiv(this.addr,e),on(t,e)}}function ZT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4uiv(this.addr,e),on(t,e)}}function lf(n){return n.version===0&&(n.compareFunction=q1,n.needsUpdate=!0),n}function QT(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=lf(xx):s=_x,t.setTexture2D(e||s,r)}function JT(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Sx,r)}function jT(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=lf(yx):s=wx,t.setTextureCube(e||s,r)}function eb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Mx,r)}function tb(n){switch(n){case 5126:return FT;case 35664:return OT;case 35665:return zT;case 35666:return kT;case 35674:return BT;case 35675:return HT;case 35676:return GT;case 5124:case 35670:return VT;case 35667:case 35671:return WT;case 35668:case 35672:return XT;case 35669:case 35673:return YT;case 5125:return $T;case 36294:return qT;case 36295:return KT;case 36296:return ZT;case 35678:case 36198:case 36298:case 36306:case 35682:return QT;case 35679:case 36299:case 36307:return JT;case 35680:case 36300:case 36308:case 36293:return jT;case 36289:case 36303:case 36311:case 36292:return eb}}function nb(n,e){n.uniform1fv(this.addr,e)}function ib(n,e){const t=to(e,this.size,2);n.uniform2fv(this.addr,t)}function rb(n,e){const t=to(e,this.size,3);n.uniform3fv(this.addr,t)}function sb(n,e){const t=to(e,this.size,4);n.uniform4fv(this.addr,t)}function ab(n,e){const t=to(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ob(n,e){const t=to(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function lb(n,e){const t=to(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function cb(n,e){n.uniform1iv(this.addr,e)}function ub(n,e){n.uniform2iv(this.addr,e)}function fb(n,e){n.uniform3iv(this.addr,e)}function hb(n,e){n.uniform4iv(this.addr,e)}function db(n,e){n.uniform1uiv(this.addr,e)}function pb(n,e){n.uniform2uiv(this.addr,e)}function mb(n,e){n.uniform3uiv(this.addr,e)}function gb(n,e){n.uniform4uiv(this.addr,e)}function vb(n,e,t){const i=this.cache,r=e.length,s=of(t,r);an(i,s)||(n.uniform1iv(this.addr,s),on(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=lf(xx):a=_x;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function _b(n,e,t){const i=this.cache,r=e.length,s=of(t,r);an(i,s)||(n.uniform1iv(this.addr,s),on(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Sx,s[a])}function xb(n,e,t){const i=this.cache,r=e.length,s=of(t,r);an(i,s)||(n.uniform1iv(this.addr,s),on(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=lf(yx):a=wx;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function yb(n,e,t){const i=this.cache,r=e.length,s=of(t,r);an(i,s)||(n.uniform1iv(this.addr,s),on(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Mx,s[a])}function Mb(n){switch(n){case 5126:return nb;case 35664:return ib;case 35665:return rb;case 35666:return sb;case 35674:return ab;case 35675:return ob;case 35676:return lb;case 5124:case 35670:return cb;case 35667:case 35671:return ub;case 35668:case 35672:return fb;case 35669:case 35673:return hb;case 5125:return db;case 36294:return pb;case 36295:return mb;case 36296:return gb;case 35678:case 36198:case 36298:case 36306:case 35682:return vb;case 35679:case 36299:case 36307:return _b;case 35680:case 36300:case 36308:case 36293:return xb;case 36289:case 36303:case 36311:case 36292:return yb}}class Sb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=tb(t.type)}}class wb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Mb(t.type)}}class Eb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const hh=/(\w+)(\])?(\[|\.)?/g;function Vg(n,e){n.seq.push(e),n.map[e.id]=e}function Tb(n,e,t){const i=n.name,r=i.length;for(hh.lastIndex=0;;){const s=hh.exec(i),a=hh.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Vg(t,c===void 0?new Sb(o,n,e):new wb(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Eb(o),Vg(t,d)),t=d}}}class tu{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Tb(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function Wg(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const bb=37297;let Ab=0;function Rb(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Xg=new Je;function Cb(n){ft._getMatrix(Xg,ft.workingColorSpace,n);const e=`mat3( ${Xg.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(n)){case Pu:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Yg(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Rb(n.getShaderSource(e),o)}else return s}function Pb(n,e){const t=Cb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Lb={[s0]:"Linear",[a0]:"Reinhard",[o0]:"Cineon",[nf]:"ACESFilmic",[c0]:"AgX",[u0]:"Neutral",[l0]:"Custom"};function Ib(n,e){const t=Lb[e];return t===void 0?(Qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ac=new K;function Db(){ft.getLuminanceCoefficients(Ac);const n=Ac.x.toFixed(4),e=Ac.y.toFixed(4),t=Ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Nb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fo).join(`
`)}function Ub(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Fb(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Fo(n){return n!==""}function $g(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function qg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ob=/^[ \t]*#include +<([\w\d./]+)>/gm;function ap(n){return n.replace(Ob,zb)}function zb(n,e){const t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ap(t)}const kb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kg(n){return n.replace(kb,Bb)}function Bb(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Zg(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Hb={[Kc]:"SHADOWMAP_TYPE_PCF",[Uo]:"SHADOWMAP_TYPE_VSM"};function Gb(n){return Hb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Vb={[_l]:"ENVMAP_MODE_REFRACTION"};function Wb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Vb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Xb={[tf]:"ENVMAP_BLENDING_MULTIPLY",[RS]:"ENVMAP_BLENDING_MIX",[CS]:"ENVMAP_BLENDING_ADD"};function Yb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Xb[n.combine]||"ENVMAP_BLENDING_NONE"}function $b(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Gb(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Wb(t),d=Yb(t),f=Nb(t),m=Ub(s),v=r.createProgram();let M,y,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Fo).join(`
`),M.length>0&&(M+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Fo).join(`
`),y.length>0&&(y+=`
`)):(M=[Zg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fo).join(`
`),y=[Zg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wr?"#define TONE_MAPPING":"",t.toneMapping!==wr?rt.tonemapping_pars_fragment:"",t.toneMapping!==wr?Ib("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,Pb("linearToOutputTexel",t.outputColorSpace),Db(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fo).join(`
`)),a=ap(a),a=$g(a,t),a=qg(a,t),o=ap(o),o=$g(o,t),o=qg(o,t),a=Kg(a),o=Kg(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,y=["#define varying in",t.glslVersion===Jm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const g=p+M+a,x=p+y+o,u=Wg(r,r.VERTEX_SHADER,g),w=Wg(r,r.FRAGMENT_SHADER,x);r.attachShader(v,u),r.attachShader(v,w),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function E(A){if(n.debug.checkShaderErrors){const I=r.getProgramInfoLog(v)||"",P=r.getShaderInfoLog(u)||"",O=r.getShaderInfoLog(w)||"",N=I.trim(),V=P.trim(),k=O.trim();let L=!0,B=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(L=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,u,w);else{const G=Yg(r,u,"vertex"),Z=Yg(r,w,"fragment");_t("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+N+`
`+G+`
`+Z)}else N!==""?Qe("WebGLProgram: Program Info Log:",N):(V===""||k==="")&&(B=!1);B&&(A.diagnostics={runnable:L,programLog:N,vertexShader:{log:V,prefix:M},fragmentShader:{log:k,prefix:y}})}r.deleteShader(u),r.deleteShader(w),_=new tu(r,v),S=Fb(r,v)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(v,bb)),R},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ab++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=u,this.fragmentShader=w,this}let qb=0;class Kb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Zb(e),t.set(e,i)),i}}class Zb{constructor(e){this.id=qb++,this.code=e,this.usedTimes=0}}function Qb(n){return n===Os||n===Au||n===Ru}function Jb(n,e,t,i,r,s){const a=new ex,o=new Kb,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return l.add(_),_===0?"uv":`uv${_}`}function v(_,S,R,A,I,P){const O=A.fog,N=I.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,L=e.get(_.envMap||V,k),B=f[_.type];let G=i.precision;_.precision!==null&&(G=i.getMaxPrecision(_.precision),G!==_.precision&&Qe("WebGLProgram.getParameters:",_.precision,"not supported, using",G,"instead."));const Z=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Q=Z!==void 0?Z.length:0;let ge=0;N.morphAttributes.position!==void 0&&(ge=1),N.morphAttributes.normal!==void 0&&(ge=2),N.morphAttributes.color!==void 0&&(ge=3);let xe,q,X,D;if(B){const Te=nr[B];xe=Te.vertexShader,q=Te.fragmentShader}else{xe=_.vertexShader,q=_.fragmentShader;const Te=o.getVertexShaderStage(_),it=o.getFragmentShaderStage(_);o.update(_,Te,it),X=Te.id,D=it.id}const j=n.getRenderTarget(),ce=n.state.buffers.depth.getReversed(),ye=I.isInstancedMesh===!0,Oe=I.isBatchedMesh===!0,F=!!_.map,z=!!_.matcap,ne=!!L,ie=ne&&L.isPMREMTexture===!0,de=!!_.aoMap,Re=!!_.lightMap,Ce=!!_.bumpMap&&_.wireframe===!1,ze=!!_.normalMap,Ue=!!_.displacementMap,Ye=!!_.emissiveMap,qe=!!_.metalnessMap,yt=!!_.roughnessMap,ht=_.anisotropy>0,$=_.clearcoat>0,It=_.diffuseRoughness>0,et=_.dispersion>0,$e=_.retroreflectivity>0,Me=_.iridescence>0,Ke=_.sheen>0,Se=_.transmission>0,Ie=ht&&!!_.anisotropyMap,C=$&&!!_.clearcoatMap,T=$&&!!_.clearcoatNormalMap,J=$&&!!_.clearcoatRoughnessMap,ve=It&&!!_.diffuseRoughnessMap,me=Me&&!!_.iridescenceMap,W=Me&&!!_.iridescenceThicknessMap,se=Ke&&!!_.sheenColorMap,ee=Ke&&!!_.sheenRoughnessMap,oe=!!_.specularMap,pe=!!_.specularColorMap,U=!!_.specularIntensityMap,he=Se&&!!_.transmissionMap,ue=Se&&!!_.thicknessMap,Ae=!!_.gradientMap,be=!!_.alphaMap,H=_.alphaTest>0,le=!!_.alphaHash,_e=!!_.extensions;let te=wr;_.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(te=n.toneMapping);const we=ie?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,Be={shaderID:B,shaderType:_.type,shaderName:_.name,vertexShader:xe,fragmentShader:q,defines:_.defines,customVertexShaderID:X,customFragmentShaderID:D,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:G,batching:Oe,batchingColor:Oe&&I._colorsTexture!==null,instancing:ye,instancingColor:ye&&I.instanceColor!==null,instancingMorph:ye&&I.morphTexture!==null,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:F,matcap:z,envMap:ne,envMapMode:ne&&L.mapping,envMapPMREM:ie,envMapMaxLod:ie?we.length-1:null,envMapSize:ie?we[0].width:null,aoMap:de,lightMap:Re,bumpMap:Ce,normalMap:ze,displacementMap:Ue,emissiveMap:Ye,normalMapObjectSpace:ze&&_.normalMapType===IS,normalMapTangentSpace:ze&&_.normalMapType===$a,packedNormalMap:ze&&_.normalMapType===$a&&Qb(_.normalMap.format),metalnessMap:qe,roughnessMap:yt,anisotropy:ht,anisotropyMap:Ie,clearcoat:$,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:J,diffuseRoughness:It,diffuseRoughnessMap:ve,dispersion:et,retroreflection:$e,iridescence:Me,iridescenceMap:me,iridescenceThicknessMap:W,sheen:Ke,sheenColorMap:se,sheenRoughnessMap:ee,specularMap:oe,specularColorMap:pe,specularIntensityMap:U,transmission:Se,transmissionMap:he,thicknessMap:ue,gradientMap:Ae,opaque:_.transparent===!1&&_.blending===Na&&_.alphaToCoverage===!1,alphaMap:be,alphaTest:H,alphaHash:le,combine:_.combine,mapUv:F&&m(_.map.channel),aoMapUv:de&&m(_.aoMap.channel),lightMapUv:Re&&m(_.lightMap.channel),bumpMapUv:Ce&&m(_.bumpMap.channel),normalMapUv:ze&&m(_.normalMap.channel),displacementMapUv:Ue&&m(_.displacementMap.channel),emissiveMapUv:Ye&&m(_.emissiveMap.channel),metalnessMapUv:qe&&m(_.metalnessMap.channel),roughnessMapUv:yt&&m(_.roughnessMap.channel),anisotropyMapUv:Ie&&m(_.anisotropyMap.channel),clearcoatMapUv:C&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&m(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&m(_.diffuseRoughnessMap.channel),iridescenceMapUv:me&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:W&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:se&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:ee&&m(_.sheenRoughnessMap.channel),specularMapUv:oe&&m(_.specularMap.channel),specularColorMapUv:pe&&m(_.specularColorMap.channel),specularIntensityMapUv:U&&m(_.specularIntensityMap.channel),transmissionMapUv:he&&m(_.transmissionMap.channel),thicknessMapUv:ue&&m(_.thicknessMap.channel),alphaMapUv:be&&m(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ze||ht),vertexNormals:!!N.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!N.attributes.uv&&(F||be),fog:!!O,useFog:_.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||N.attributes.normal===void 0&&ze===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ce,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:ge,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:P.filter(Te=>Te.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:te,decodeVideoTexture:F&&_.map.isVideoTexture===!0&&ft.getTransfer(_.map.colorSpace)===wt,decodeVideoTextureEmissive:Ye&&_.emissiveMap.isVideoTexture===!0&&ft.getTransfer(_.emissiveMap.colorSpace)===wt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Jn,flipSided:_.side===Nn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:_e&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_e&&_.extensions.multiDraw===!0||Oe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Be.vertexUv1s=l.has(1),Be.vertexUv2s=l.has(2),Be.vertexUv3s=l.has(3),l.clear(),Be}function M(_){const S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(const R in _.defines)S.push(R),S.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(y(S,_),p(S,_),S.push(n.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function y(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function p(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function g(_){const S=f[_.type];let R;if(S){const A=nr[S];R=El.clone(A.uniforms)}else R=_.uniforms;return R}function x(_,S){let R=h.get(S);return R!==void 0?++R.usedTimes:(R=new $b(n,S,_,r),c.push(R),h.set(S,R)),R}function u(_){if(--_.usedTimes===0){const S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function E(){o.dispose()}return{getParameters:v,getProgramCacheKey:M,getUniforms:g,acquireProgram:x,releaseProgram:u,releaseShaderCache:w,programs:c,dispose:E}}function jb(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function e3(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Qg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Jg(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(f){let m=0;return f.isInstancedMesh&&(m+=2),f.isSkinnedMesh&&(m+=1),m}function o(f,m,v,M,y,p){let g=n[e];return g===void 0?(g={id:f.id,object:f,geometry:m,material:v,materialVariant:a(f),groupOrder:M,renderOrder:f.renderOrder,z:y,group:p},n[e]=g):(g.id=f.id,g.object=f,g.geometry=m,g.material=v,g.materialVariant=a(f),g.groupOrder=M,g.renderOrder=f.renderOrder,g.z=y,g.group=p),e++,g}function l(f,m,v,M,y,p,g){g.reversedDepth===!0&&(y=-y);const x=o(f,m,v,M,y,p);v.transmission>0?i.push(x):v.transparent===!0?r.push(x):t.push(x)}function c(f,m,v,M,y,p){const g=o(f,m,v,M,y,p);v.transmission>0?i.unshift(g):v.transparent===!0?r.unshift(g):t.unshift(g)}function h(f,m){t.length>1&&t.sort(f||e3),i.length>1&&i.sort(m||Qg),r.length>1&&r.sort(m||Qg)}function d(){for(let f=e,m=n.length;f<m;f++){const v=n[f];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:d,sort:h}}function t3(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new Jg,n.set(i,[a])):r>=s.length?(a=new Jg,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function n3(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new K,color:new Ze};break;case"SpotLight":t={position:new K,direction:new K,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new K,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new K,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new K,halfWidth:new K,halfHeight:new K};break}return n[e.id]=t,t}}}function i3(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let r3=0;function s3(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function a3(n){const e=new n3,t=i3(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new K);const r=new K,s=new xt,a=new xt;function o(c){let h=0,d=0,f=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let m=0,v=0,M=0,y=0,p=0,g=0,x=0,u=0,w=0,E=0,_=0,S=0,R=0,A=0;c.sort(s3);for(let P=0,O=c.length;P<O;P++){const N=c[P],V=N.color,k=N.intensity,L=N.distance;let B=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Os?B=N.shadow.map.texture:B=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=V.r*k,d+=V.g*k,f+=V.b*k;else if(N.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(N.sh.coefficients[G],k);A++}else if(N.isSunLight){const G=e.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const Z=N.shadow,Q=t.get(N);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),i.sunShadow[v]=Q,i.sunShadowMap[v]=B;const ge=Z.getViewportCount();for(let xe=0;xe<ge;xe++)i.sunShadowMatrix[M+xe]=Z.getMatrix(xe),i.sunShadowCascade[M+xe]=Z._cascadeData[xe];M+=ge,v++}i.sun[m]=G,m++}else if(N.isDirectionalLight){const G=e.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const Z=N.shadow,Q=t.get(N);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,i.directionalShadow[y]=Q,i.directionalShadowMap[y]=B,i.directionalShadowMatrix[y]=N.shadow.matrix,w++}i.directional[y]=G,y++}else if(N.isSpotLight){const G=e.get(N);G.position.setFromMatrixPosition(N.matrixWorld),G.color.copy(V).multiplyScalar(k),G.distance=L,G.coneCos=Math.cos(N.angle),G.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),G.decay=N.decay,i.spot[g]=G;const Z=N.shadow;if(N.map&&(i.spotLightMap[S]=N.map,S++,Z.updateMatrices(N),N.castShadow&&R++),i.spotLightMatrix[g]=Z.matrix,N.castShadow){const Q=t.get(N);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,i.spotShadow[g]=Q,i.spotShadowMap[g]=B,_++}g++}else if(N.isRectAreaLight){const G=e.get(N);G.color.copy(V).multiplyScalar(k),G.halfWidth.set(N.width*.5,0,0),G.halfHeight.set(0,N.height*.5,0),i.rectArea[x]=G,x++}else if(N.isPointLight){const G=e.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity),G.distance=N.distance,G.decay=N.decay,N.castShadow){const Z=N.shadow,Q=t.get(N);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,Q.shadowCameraNear=Z.camera.near,Q.shadowCameraFar=Z.camera.far,i.pointShadow[p]=Q,i.pointShadowMap[p]=B,i.pointShadowMatrix[p]=N.shadow.matrix,E++}i.point[p]=G,p++}else if(N.isHemisphereLight){const G=e.get(N);G.skyColor.copy(N.color).multiplyScalar(k),G.groundColor.copy(N.groundColor).multiplyScalar(k),i.hemi[u]=G,u++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ne.LTC_FLOAT_1,i.rectAreaLTC2=Ne.LTC_FLOAT_2):(i.rectAreaLTC1=Ne.LTC_HALF_1,i.rectAreaLTC2=Ne.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;const I=i.hash;(I.sunLength!==m||I.directionalLength!==y||I.pointLength!==p||I.spotLength!==g||I.rectAreaLength!==x||I.hemiLength!==u||I.numSunShadows!==v||I.numDirectionalShadows!==w||I.numPointShadows!==E||I.numSpotShadows!==_||I.numSpotMaps!==S||I.numLightProbes!==A)&&(i.sun.length=m,i.directional.length=y,i.spot.length=g,i.rectArea.length=x,i.point.length=p,i.hemi.length=u,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+S-R,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=A,I.sunLength=m,I.directionalLength=y,I.pointLength=p,I.spotLength=g,I.rectAreaLength=x,I.hemiLength=u,I.numSunShadows=v,I.numDirectionalShadows=w,I.numPointShadows=E,I.numSpotShadows=_,I.numSpotMaps=S,I.numLightProbes=A,i.version=r3++)}function l(c,h){let d=0,f=0,m=0,v=0,M=0,y=0;const p=h.matrixWorldInverse;for(let g=0,x=c.length;g<x;g++){const u=c[g];if(u.isSunLight){const w=i.sun[d];w.direction.setFromMatrixPosition(u.matrixWorld),w.direction.transformDirection(p),d++}else if(u.isDirectionalLight){const w=i.directional[f];w.direction.setFromMatrixPosition(u.matrixWorld),r.setFromMatrixPosition(u.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(p),f++}else if(u.isSpotLight){const w=i.spot[v];w.position.setFromMatrixPosition(u.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(u.matrixWorld),r.setFromMatrixPosition(u.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(p),v++}else if(u.isRectAreaLight){const w=i.rectArea[M];w.position.setFromMatrixPosition(u.matrixWorld),w.position.applyMatrix4(p),a.identity(),s.copy(u.matrixWorld),s.premultiply(p),a.extractRotation(s),w.halfWidth.set(u.width*.5,0,0),w.halfHeight.set(0,u.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),M++}else if(u.isPointLight){const w=i.point[m];w.position.setFromMatrixPosition(u.matrixWorld),w.position.applyMatrix4(p),m++}else if(u.isHemisphereLight){const w=i.hemi[y];w.direction.setFromMatrixPosition(u.matrixWorld),w.direction.transformDirection(p),y++}}}return{setup:o,setupView:l,state:i}}function jg(n){const e=new a3(n),t=[],i=[],r=[];function s(d){h.camera=d,t.length=0,i.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),r.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}const h={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function o3(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new jg(n),e.set(r,[o])):s>=a.length?(o=new jg(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const l3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c3=`uniform sampler2D shadow_pass;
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
}`,u3=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],f3=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],ev=new xt,Eo=new K,dh=new K;function h3(n,e,t){let i=new wl;const r=new We,s=new We,a=new Wt,o=new Tw,l=new bw,c={},h=t.maxTextureSize,d={[Fs]:Nn,[Nn]:Fs,[Jn]:Jn},f=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:l3,fragmentShader:c3}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const v=new Bt;v.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new at(v,f),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kc;let p=this.type;this.render=function(E,_,S){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||E.length===0)return;this.type===F1&&(Qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Kc);const R=n.getRenderTarget(),A=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Ps),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const O=p!==this.type;O&&_.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(V=>V.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,V=E.length;N<V;N++){const k=E[N],L=k.shadow;if(L===void 0){Qe("WebGLShadowMap:",k,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;r.copy(L.mapSize);const B=L.getFrameExtents();r.multiply(B),s.copy(L.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/B.x),r.x=s.x*B.x,L.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/B.y),r.y=s.y*B.y,L.mapSize.y=s.y));const G=n.state.buffers.depth.getReversed();if(L.camera._reversedDepth=G,L.map===null||O===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===Uo){if(k.isPointLight){Qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new Yn(r.x,r.y,{format:Os,type:Xn,minFilter:ei,magFilter:ei,generateMipmaps:!1}),L.map.texture.name=k.name+".shadowMap",L.map.depthTexture=new Ka(r.x,r.y,Vi),L.map.depthTexture.name=k.name+".shadowMapDepth",L.map.depthTexture.format=ls,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=_n,L.map.depthTexture.magFilter=_n}else k.isPointLight?(L.map=new T0(r.x),L.map.depthTexture=new ox(r.x,or)):(L.map=new Yn(r.x,r.y),L.map.depthTexture=new Ka(r.x,r.y,or)),L.map.depthTexture.name=k.name+".shadowMap",L.map.depthTexture.format=ls,this.type===Kc?(L.map.depthTexture.compareFunction=G?$1:Y1,L.map.depthTexture.minFilter=ei,L.map.depthTexture.magFilter=ei):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=_n,L.map.depthTexture.magFilter=_n);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==r.x||L.map.height!==r.y)&&L.map.setSize(r.x,r.y);const Z=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();k.isPointLight!==!0&&L.updateMatrices(k,S);const Q=L.camera.layers.mask&4294967294?L.camera.layers:S.layers;for(let ge=0;ge<Z;ge++){const xe=L.getCamera(ge);if(k.isPointLight){const q=L.camera,X=L.matrix,D=k.distance||q.far;D!==q.far&&(q.far=D,q.updateProjectionMatrix()),Eo.setFromMatrixPosition(k.matrixWorld),q.position.copy(Eo),dh.copy(q.position),dh.add(u3[ge]),q.up.copy(f3[ge]),q.lookAt(dh),q.updateMatrixWorld(),X.makeTranslation(-Eo.x,-Eo.y,-Eo.z),ev.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),L._frustum.setFromProjectionMatrix(ev,q.coordinateSystem,q.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)n.setRenderTarget(L.map,ge),n.clear();else{ge===0&&(n.setRenderTarget(L.map),n.clear());const q=L.getViewport(ge);a.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),P.viewport(a)}i=L.getFrustum(ge),u(_,S,xe,k,Q,this.type)}L.isPointLightShadow!==!0&&this.type===Uo&&g(L,S),L.needsUpdate=!1}p=this.type,y.needsUpdate=!1,n.setRenderTarget(R,A,I)};function g(E,_){const S=e.update(M);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null?E.mapPass=new Yn(r.x,r.y,{format:Os,type:Xn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(_,null,S,f,M,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value.set(E.map.width,E.map.height),m.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(_,null,S,m,M,null)}function x(E,_,S,R){let A=null;const I=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)A=I;else if(A=S.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const P=A.uuid,O=_.uuid;let N=c[P];N===void 0&&(N={},c[P]=N);let V=N[O];V===void 0&&(V=A.clone(),N[O]=V,_.addEventListener("dispose",w)),A=V}if(A.visible=_.visible,A.wireframe=_.wireframe,R===Uo?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:d[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const P=n.properties.get(A);P.light=S}return A}function u(E,_,S,R,A,I){if(E.visible===!1)return;if(E.layers.test(A)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&I===Uo)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);const N=e.update(E),V=E.material;if(Array.isArray(V)){const k=N.groups;for(let L=0,B=k.length;L<B;L++){const G=k[L],Z=V[G.materialIndex];if(Z&&Z.visible){const Q=x(E,Z,R,I);E.onBeforeShadow(n,E,_,S,N,Q,G),n.renderBufferDirect(S,null,N,Q,E,G),E.onAfterShadow(n,E,_,S,N,Q,G)}}}else if(V.visible){const k=x(E,V,R,I);E.onBeforeShadow(n,E,_,S,N,k,null),n.renderBufferDirect(S,null,N,k,E,null),E.onAfterShadow(n,E,_,S,N,k,null)}}const O=E.children;for(let N=0,V=O.length;N<V;N++)u(O[N],_,S,R,A,I)}function w(E){E.target.removeEventListener("dispose",w);for(const S in c){const R=c[S],A=E.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function d3(n,e){function t(){let U=!1;const he=new Wt;let ue=null;const Ae=new Wt(0,0,0,0);return{setMask:function(be){ue!==be&&!U&&(n.colorMask(be,be,be,be),ue=be)},setLocked:function(be){U=be},setClear:function(be,H,le,_e,te){te===!0&&(be*=_e,H*=_e,le*=_e),he.set(be,H,le,_e),Ae.equals(he)===!1&&(n.clearColor(be,H,le,_e),Ae.copy(he))},reset:function(){U=!1,ue=null,Ae.set(-1,0,0,0)}}}function i(){let U=!1,he=!1,ue=null,Ae=null,be=null;return{setReversed:function(H){if(he!==H){const le=e.get("EXT_clip_control");H?le.clipControlEXT(le.LOWER_LEFT_EXT,le.ZERO_TO_ONE_EXT):le.clipControlEXT(le.LOWER_LEFT_EXT,le.NEGATIVE_ONE_TO_ONE_EXT),he=H;const _e=be;be=null,this.setClear(_e)}},getReversed:function(){return he},setTest:function(H){H?ce(n.DEPTH_TEST):ye(n.DEPTH_TEST)},setMask:function(H){ue!==H&&!U&&(n.depthMask(H),ue=H)},setFunc:function(H){if(he&&(H=GS[H]),Ae!==H){switch(H){case _d:n.depthFunc(n.NEVER);break;case xd:n.depthFunc(n.ALWAYS);break;case yd:n.depthFunc(n.LESS);break;case vl:n.depthFunc(n.LEQUAL);break;case Md:n.depthFunc(n.EQUAL);break;case Sd:n.depthFunc(n.GEQUAL);break;case wd:n.depthFunc(n.GREATER);break;case Ed:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ae=H}},setLocked:function(H){U=H},setClear:function(H){be!==H&&(be=H,he&&(H=1-H),n.clearDepth(H))},reset:function(){U=!1,ue=null,Ae=null,be=null,he=!1}}}function r(){let U=!1,he=null,ue=null,Ae=null,be=null,H=null,le=null,_e=null,te=null;return{setTest:function(we){U||(we?ce(n.STENCIL_TEST):ye(n.STENCIL_TEST))},setMask:function(we){he!==we&&!U&&(n.stencilMask(we),he=we)},setFunc:function(we,Be,Te){(ue!==we||Ae!==Be||be!==Te)&&(n.stencilFunc(we,Be,Te),ue=we,Ae=Be,be=Te)},setOp:function(we,Be,Te){(H!==we||le!==Be||_e!==Te)&&(n.stencilOp(we,Be,Te),H=we,le=Be,_e=Te)},setLocked:function(we){U=we},setClear:function(we){te!==we&&(n.clearStencil(we),te=we)},reset:function(){U=!1,he=null,ue=null,Ae=null,be=null,H=null,le=null,_e=null,te=null}}}const s=new t,a=new i,o=new r;let l={};const c=new WeakMap;let h={},d={},f={},m=new WeakMap,v=[],M=null,y=!1,p=null,g=null,x=null,u=null,w=null,E=null,_=null,S=new Ze(0,0,0),R=0,A=!1,I=null,P=null,O=null,N=null,V=null;const k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let L=!1,B=0;const G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(G)[1]),L=B>=1):G.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),L=B>=2);let Z=null,Q={};const ge=n.getParameter(n.SCISSOR_BOX),xe=n.getParameter(n.VIEWPORT),q=new Wt().fromArray(ge),X=new Wt().fromArray(xe);function D(U,he,ue,Ae){const be=new Uint8Array(4),H=n.createTexture();n.bindTexture(U,H),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let le=0;le<ue;le++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(he,0,n.RGBA,1,1,Ae,0,n.RGBA,n.UNSIGNED_BYTE,be):n.texImage2D(he+le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,be);return H}const j={};j[n.TEXTURE_2D]=D(n.TEXTURE_2D,n.TEXTURE_2D,1),j[n.TEXTURE_CUBE_MAP]=D(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[n.TEXTURE_2D_ARRAY]=D(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),j[n.TEXTURE_3D]=D(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(n.DEPTH_TEST),a.setFunc(vl),Ce(!1),ze(Km),ce(n.CULL_FACE),de(Ps);function ce(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function ye(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function Oe(U,he){return f[U]!==he?(n.bindFramebuffer(U,he),f[U]=he,U===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=he),U===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=he),!0):!1}function F(U,he){let ue=v,Ae=!1;if(U){ue=m.get(he),ue===void 0&&(ue=[],m.set(he,ue));const be=U.textures;if(ue.length!==be.length||ue[0]!==n.COLOR_ATTACHMENT0){for(let H=0,le=be.length;H<le;H++)ue[H]=n.COLOR_ATTACHMENT0+H;ue.length=be.length,Ae=!0}}else ue[0]!==n.BACK&&(ue[0]=n.BACK,Ae=!0);Ae&&n.drawBuffers(ue)}function z(U){return M!==U?(n.useProgram(U),M=U,!0):!1}const ne={[fa]:n.FUNC_ADD,[fS]:n.FUNC_SUBTRACT,[hS]:n.FUNC_REVERSE_SUBTRACT};ne[dS]=n.MIN,ne[pS]=n.MAX;const ie={[mS]:n.ZERO,[gS]:n.ONE,[vS]:n.SRC_COLOR,[O1]:n.SRC_ALPHA,[wS]:n.SRC_ALPHA_SATURATE,[MS]:n.DST_COLOR,[xS]:n.DST_ALPHA,[_S]:n.ONE_MINUS_SRC_COLOR,[z1]:n.ONE_MINUS_SRC_ALPHA,[SS]:n.ONE_MINUS_DST_COLOR,[yS]:n.ONE_MINUS_DST_ALPHA,[ES]:n.CONSTANT_COLOR,[TS]:n.ONE_MINUS_CONSTANT_COLOR,[bS]:n.CONSTANT_ALPHA,[AS]:n.ONE_MINUS_CONSTANT_ALPHA};function de(U,he,ue,Ae,be,H,le,_e,te,we){if(U===Ps){y===!0&&(ye(n.BLEND),y=!1);return}if(y===!1&&(ce(n.BLEND),y=!0),U!==uS){if(U!==p||we!==A){if((g!==fa||w!==fa)&&(n.blendEquation(n.FUNC_ADD),g=fa,w=fa),we)switch(U){case Na:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wn:n.blendFunc(n.ONE,n.ONE);break;case Zm:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qm:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:_t("WebGLState: Invalid blending: ",U);break}else switch(U){case Na:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Zm:_t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qm:_t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_t("WebGLState: Invalid blending: ",U);break}x=null,u=null,E=null,_=null,S.set(0,0,0),R=0,p=U,A=we}return}be=be||he,H=H||ue,le=le||Ae,(he!==g||be!==w)&&(n.blendEquationSeparate(ne[he],ne[be]),g=he,w=be),(ue!==x||Ae!==u||H!==E||le!==_)&&(n.blendFuncSeparate(ie[ue],ie[Ae],ie[H],ie[le]),x=ue,u=Ae,E=H,_=le),(_e.equals(S)===!1||te!==R)&&(n.blendColor(_e.r,_e.g,_e.b,te),S.copy(_e),R=te),p=U,A=!1}function Re(U,he){U.side===Jn?ye(n.CULL_FACE):ce(n.CULL_FACE);let ue=U.side===Nn;he&&(ue=!ue),Ce(ue),U.blending===Na&&U.transparent===!1?de(Ps):de(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),s.setMask(U.colorWrite);const Ae=U.stencilWrite;o.setTest(Ae),Ae&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ye(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ce(n.SAMPLE_ALPHA_TO_COVERAGE):ye(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(U){I!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),I=U)}function ze(U){U!==lS?(ce(n.CULL_FACE),U!==P&&(U===Km?n.cullFace(n.BACK):U===cS?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ye(n.CULL_FACE),P=U}function Ue(U){U!==O&&(L&&n.lineWidth(U),O=U)}function Ye(U,he,ue){U?(ce(n.POLYGON_OFFSET_FILL),(N!==he||V!==ue)&&(N=he,V=ue,a.getReversed()&&(he=-he,ue=-ue),n.polygonOffset(he,ue))):ye(n.POLYGON_OFFSET_FILL)}function qe(U){U?ce(n.SCISSOR_TEST):ye(n.SCISSOR_TEST)}function yt(U){U===void 0&&(U=n.TEXTURE0+k-1),Z!==U&&(n.activeTexture(U),Z=U)}function ht(U,he,ue){ue===void 0&&(Z===null?ue=n.TEXTURE0+k-1:ue=Z);let Ae=Q[ue];Ae===void 0&&(Ae={type:void 0,texture:void 0},Q[ue]=Ae),(Ae.type!==U||Ae.texture!==he)&&(Z!==ue&&(n.activeTexture(ue),Z=ue),n.bindTexture(U,he||j[U]),Ae.type=U,Ae.texture=he)}function $(){const U=Q[Z];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function It(){try{n.compressedTexImage2D(...arguments)}catch(U){_t("WebGLState:",U)}}function et(){try{n.compressedTexImage3D(...arguments)}catch(U){_t("WebGLState:",U)}}function $e(){try{n.texSubImage2D(...arguments)}catch(U){_t("WebGLState:",U)}}function Me(){try{n.texSubImage3D(...arguments)}catch(U){_t("WebGLState:",U)}}function Ke(){try{n.compressedTexSubImage2D(...arguments)}catch(U){_t("WebGLState:",U)}}function Se(){try{n.compressedTexSubImage3D(...arguments)}catch(U){_t("WebGLState:",U)}}function Ie(){try{n.texStorage2D(...arguments)}catch(U){_t("WebGLState:",U)}}function C(){try{n.texStorage3D(...arguments)}catch(U){_t("WebGLState:",U)}}function T(){try{n.texImage2D(...arguments)}catch(U){_t("WebGLState:",U)}}function J(){try{n.texImage3D(...arguments)}catch(U){_t("WebGLState:",U)}}function ve(U){return d[U]!==void 0?d[U]:n.getParameter(U)}function me(U,he){d[U]!==he&&(n.pixelStorei(U,he),d[U]=he)}function W(U){q.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),q.copy(U))}function se(U){X.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),X.copy(U))}function ee(U,he){let ue=c.get(he);ue===void 0&&(ue=new WeakMap,c.set(he,ue));let Ae=ue.get(U);Ae===void 0&&(Ae=n.getUniformBlockIndex(he,U.name),n.uniformBlockBinding(he,Ae,Ae),ue.set(U,Ae))}function oe(U,he,ue){const be=c.get(he).get(U);l[be]!==ue&&(n.bindBufferBase(n.UNIFORM_BUFFER,be,ue),l[be]=ue)}function pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},Z=null,Q={},f={},l={},m=new WeakMap,v=[],M=null,y=!1,p=null,g=null,x=null,u=null,w=null,E=null,_=null,S=new Ze(0,0,0),R=0,A=!1,I=null,P=null,O=null,N=null,V=null,q.set(0,0,n.canvas.width,n.canvas.height),X.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ce,disable:ye,bindFramebuffer:Oe,drawBuffers:F,useProgram:z,setBlending:de,setMaterial:Re,setFlipSided:Ce,setCullFace:ze,setLineWidth:Ue,setPolygonOffset:Ye,setScissorTest:qe,activeTexture:yt,bindTexture:ht,unbindTexture:$,compressedTexImage2D:It,compressedTexImage3D:et,texImage2D:T,texImage3D:J,pixelStorei:me,getParameter:ve,updateUBOMapping:ee,uniformBlockBinding:oe,texStorage2D:Ie,texStorage3D:C,texSubImage2D:$e,texSubImage3D:Me,compressedTexSubImage2D:Ke,compressedTexSubImage3D:Se,scissor:W,viewport:se,reset:pe}}function p3(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new We,h=new WeakMap,d=new Set;let f;const m=new WeakMap,v=new Set,M=new FinalizationRegistry(C=>v.delete(C));let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,T){return y?new OffscreenCanvas(C,T):Lu("canvas")}function g(C,T,J){let ve=1;const me=Ie(C);if((me.width>J||me.height>J)&&(ve=J/Math.max(me.width,me.height)),ve<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const W=Math.floor(ve*me.width),se=Math.floor(ve*me.height);f===void 0&&(f=p(W,se));const ee=T?p(W,se):f;return ee.width=W,ee.height=se,ee.getContext("2d").drawImage(C,0,0,W,se),Qe("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+W+"x"+se+")."),ee}else return"data"in C&&Qe("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),C;return C}function x(C){return C.generateMipmaps}function u(C){n.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(C,T,J,ve,me,W=!1){if(C!==null){if(n[C]!==void 0)return n[C];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let se;ve&&(se=e.get("EXT_texture_norm16"),se||Qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=T;if(T===n.RED&&(J===n.FLOAT&&(ee=n.R32F),J===n.HALF_FLOAT&&(ee=n.R16F),J===n.UNSIGNED_BYTE&&(ee=n.R8),J===n.UNSIGNED_SHORT&&se&&(ee=se.R16_EXT),J===n.SHORT&&se&&(ee=se.R16_SNORM_EXT)),T===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(ee=n.R8UI),J===n.UNSIGNED_SHORT&&(ee=n.R16UI),J===n.UNSIGNED_INT&&(ee=n.R32UI),J===n.BYTE&&(ee=n.R8I),J===n.SHORT&&(ee=n.R16I),J===n.INT&&(ee=n.R32I)),T===n.RG&&(J===n.FLOAT&&(ee=n.RG32F),J===n.HALF_FLOAT&&(ee=n.RG16F),J===n.UNSIGNED_BYTE&&(ee=n.RG8),J===n.UNSIGNED_SHORT&&se&&(ee=se.RG16_EXT),J===n.SHORT&&se&&(ee=se.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(ee=n.RG8UI),J===n.UNSIGNED_SHORT&&(ee=n.RG16UI),J===n.UNSIGNED_INT&&(ee=n.RG32UI),J===n.BYTE&&(ee=n.RG8I),J===n.SHORT&&(ee=n.RG16I),J===n.INT&&(ee=n.RG32I)),T===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),J===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),J===n.UNSIGNED_INT&&(ee=n.RGB32UI),J===n.BYTE&&(ee=n.RGB8I),J===n.SHORT&&(ee=n.RGB16I),J===n.INT&&(ee=n.RGB32I)),T===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),J===n.UNSIGNED_INT&&(ee=n.RGBA32UI),J===n.BYTE&&(ee=n.RGBA8I),J===n.SHORT&&(ee=n.RGBA16I),J===n.INT&&(ee=n.RGBA32I)),T===n.RGB&&(J===n.UNSIGNED_SHORT&&se&&(ee=se.RGB16_EXT),J===n.SHORT&&se&&(ee=se.RGB16_SNORM_EXT),J===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),J===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),T===n.RGBA){const oe=W?Pu:ft.getTransfer(me);J===n.FLOAT&&(ee=n.RGBA32F),J===n.HALF_FLOAT&&(ee=n.RGBA16F),J===n.UNSIGNED_BYTE&&(ee=oe===wt?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT&&se&&(ee=se.RGBA16_EXT),J===n.SHORT&&se&&(ee=se.RGBA16_SNORM_EXT),J===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function _(C,T){let J;return C?T===null||T===or||T===Ya?J=n.DEPTH24_STENCIL8:T===Vi?J=n.DEPTH32F_STENCIL8:T===yl&&(J=n.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===or||T===Ya?J=n.DEPTH_COMPONENT24:T===Vi?J=n.DEPTH_COMPONENT32F:T===yl&&(J=n.DEPTH_COMPONENT16),J}function S(C,T){return x(C)===!0||C.isFramebufferTexture&&C.minFilter!==_n&&C.minFilter!==ei?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function R(C){const T=new WeakRef(C);i.get(C).__ref=T,v.add(T),M.register(C,T,T)}function A(C){const T=i.get(C).__ref;T!==void 0&&(v.delete(T),M.unregister(T))}function I(C){O(C.target)}function P(C){N(C.target)}function O(C){C.removeEventListener("dispose",I),A(C),k(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function N(C){C.removeEventListener("dispose",P),A(C),B(C)}function V(){for(const C of v){const T=C.deref();T!==void 0&&(T.isRenderTarget===!0?N(T):O(T))}v.clear(),d.clear()}function k(C){const T=i.get(C);if(T.__webglInit===void 0)return;const J=C.source,ve=m.get(J);if(ve){const me=ve[T.__cacheKey];me.usedTimes--,me.usedTimes===0&&L(C),Object.keys(ve).length===0&&m.delete(J)}i.remove(C)}function L(C){const T=i.get(C);n.deleteTexture(T.__webglTexture);const J=C.source,ve=m.get(J);delete ve[T.__cacheKey],a.memory.textures--}function B(C){const T=i.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();const J=C.depthTexture;if(J&&J.renderTarget===C&&O(J),C.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(T.__webglFramebuffer[me]))for(let W=0;W<T.__webglFramebuffer[me].length;W++)n.deleteFramebuffer(T.__webglFramebuffer[me][W]);else n.deleteFramebuffer(T.__webglFramebuffer[me]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[me])}else{if(Array.isArray(T.__webglFramebuffer))for(let me=0;me<T.__webglFramebuffer.length;me++)n.deleteFramebuffer(T.__webglFramebuffer[me]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let me=0;me<T.__webglColorRenderbuffer.length;me++)T.__webglColorRenderbuffer[me]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[me]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const ve=C.textures;for(let me=0,W=ve.length;me<W;me++){const se=i.get(ve[me]);se.__webglTexture&&(n.deleteTexture(se.__webglTexture),a.memory.textures--),i.remove(ve[me])}i.remove(C)}let G=0;function Z(){G=0}function Q(){return G}function ge(C){G=C}function xe(){const C=G;return C>=r.maxTextures&&Qe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+r.maxTextures),G+=1,C}function q(C){const T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function X(C,T){const J=i.get(C);if(C.isVideoTexture&&Ke(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&J.__version!==C.version){const ve=C.image;if(ve===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{Re(J,C,T);return}}else C.isExternalTexture&&(J.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+T)}function D(C,T){const J=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&J.__version!==C.version){Re(J,C,T);return}else C.isExternalTexture&&(J.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+T)}function j(C,T){const J=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&J.__version!==C.version){Re(J,C,T);return}t.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+T)}function ce(C,T){const J=i.get(C);if(C.version>0&&J.__version!==C.version){Ce(J,C,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+T)}const ye={[xl]:n.REPEAT,[Mr]:n.CLAMP_TO_EDGE,[Td]:n.MIRRORED_REPEAT},Oe={[_n]:n.NEAREST,[PS]:n.NEAREST_MIPMAP_NEAREST,[Jl]:n.NEAREST_MIPMAP_LINEAR,[ei]:n.LINEAR,[zf]:n.LINEAR_MIPMAP_NEAREST,[Zr]:n.LINEAR_MIPMAP_LINEAR},F={[NS]:n.NEVER,[q1]:n.ALWAYS,[US]:n.LESS,[Y1]:n.LEQUAL,[FS]:n.EQUAL,[$1]:n.GEQUAL,[OS]:n.GREATER,[zS]:n.NOTEQUAL};function z(C,T){if(T.type===Vi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===ei||T.magFilter===zf||T.magFilter===Jl||T.magFilter===Zr||T.minFilter===ei||T.minFilter===zf||T.minFilter===Jl||T.minFilter===Zr)&&Qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,ye[T.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,ye[T.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,ye[T.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Oe[T.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Oe[T.minFilter]),T.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,F[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===_n||T.minFilter!==Jl&&T.minFilter!==Zr||T.type===Vi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const J=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ne(C,T){let J=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",I),R(T));const ve=T.source;let me=m.get(ve);me===void 0&&(me={},m.set(ve,me));const W=q(T);if(W!==C.__cacheKey){me[W]===void 0&&(me[W]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,J=!0),me[W].usedTimes++;const se=me[C.__cacheKey];se!==void 0&&(me[C.__cacheKey].usedTimes--,se.usedTimes===0&&L(T)),C.__cacheKey=W,C.__webglTexture=me[W].texture}return J}function ie(C,T,J){return Math.floor(Math.floor(C/J)/T)}function de(C,T,J,ve){const W=C.updateRanges;if(W.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,J,ve,T.data);else{W.sort((U,he)=>U.start-he.start);let se=0;for(let U=1;U<W.length;U++){const he=W[se],ue=W[U],Ae=he.start+he.count,be=ie(ue.start,T.width,4),H=ie(he.start,T.width,4);ue.start<=Ae+1&&be===H&&ie(ue.start+ue.count-1,T.width,4)===be?he.count=Math.max(he.count,ue.start+ue.count-he.start):(++se,W[se]=ue)}W.length=se+1;const ee=t.getParameter(n.UNPACK_ROW_LENGTH),oe=t.getParameter(n.UNPACK_SKIP_PIXELS),pe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let U=0,he=W.length;U<he;U++){const ue=W[U],Ae=Math.floor(ue.start/4),be=Math.ceil(ue.count/4),H=Ae%T.width,le=Math.floor(Ae/T.width),_e=be,te=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,H),t.pixelStorei(n.UNPACK_SKIP_ROWS,le),t.texSubImage2D(n.TEXTURE_2D,0,H,le,_e,te,J,ve,T.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ee),t.pixelStorei(n.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(n.UNPACK_SKIP_ROWS,pe)}}function Re(C,T,J){let ve=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ve=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ve=n.TEXTURE_3D);const me=ne(C,T),W=T.source;t.bindTexture(ve,C.__webglTexture,n.TEXTURE0+J);const se=i.get(W);if(W.version!==se.__version||me===!0){if(t.activeTexture(n.TEXTURE0+J),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const te=ft.getPrimaries(ft.workingColorSpace),we=T.colorSpace===Yr?null:ft.getPrimaries(T.colorSpace),Be=T.colorSpace===Yr||te===we?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let oe=g(T.image,!1,r.maxTextureSize);oe=Se(T,oe);const pe=s.convert(T.format,T.colorSpace),U=s.convert(T.type);let he=E(T.internalFormat,pe,U,T.normalized,T.colorSpace,T.isVideoTexture);z(ve,T);let ue;const Ae=T.mipmaps,be=T.isVideoTexture!==!0,H=se.__version===void 0||me===!0,le=W.dataReady,_e=S(T,oe);if(T.isDepthTexture)he=_(T.format===Qr,T.type),H&&(be?t.texStorage2D(n.TEXTURE_2D,1,he,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,he,oe.width,oe.height,0,pe,U,null));else if(T.isDataTexture)if(Ae.length>0){be&&H&&t.texStorage2D(n.TEXTURE_2D,_e,he,Ae[0].width,Ae[0].height);for(let te=0,we=Ae.length;te<we;te++)ue=Ae[te],be?le&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,ue.width,ue.height,pe,U,ue.data):t.texImage2D(n.TEXTURE_2D,te,he,ue.width,ue.height,0,pe,U,ue.data);T.generateMipmaps=!1}else be?(H&&t.texStorage2D(n.TEXTURE_2D,_e,he,oe.width,oe.height),le&&de(T,oe,pe,U)):t.texImage2D(n.TEXTURE_2D,0,he,oe.width,oe.height,0,pe,U,oe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){be&&H&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,he,Ae[0].width,Ae[0].height,oe.depth);for(let te=0,we=Ae.length;te<we;te++)if(ue=Ae[te],T.format!==rr)if(pe!==null)if(be){if(le)if(T.layerUpdates.size>0){const Be=Dg(ue.width,ue.height,T.format,T.type);for(const Te of T.layerUpdates){const it=ue.data.subarray(Te*Be/ue.data.BYTES_PER_ELEMENT,(Te+1)*Be/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,Te,ue.width,ue.height,1,pe,it)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,ue.width,ue.height,oe.depth,pe,ue.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,te,he,ue.width,ue.height,oe.depth,0,ue.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?le&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,ue.width,ue.height,oe.depth,pe,U,ue.data):t.texImage3D(n.TEXTURE_2D_ARRAY,te,he,ue.width,ue.height,oe.depth,0,pe,U,ue.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{be&&H&&t.texStorage2D(n.TEXTURE_2D,_e,he,Ae[0].width,Ae[0].height);for(let te=0,we=Ae.length;te<we;te++)ue=Ae[te],T.format!==rr?pe!==null?be?le&&t.compressedTexSubImage2D(n.TEXTURE_2D,te,0,0,ue.width,ue.height,pe,ue.data):t.compressedTexImage2D(n.TEXTURE_2D,te,he,ue.width,ue.height,0,ue.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?le&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,ue.width,ue.height,pe,U,ue.data):t.texImage2D(n.TEXTURE_2D,te,he,ue.width,ue.height,0,pe,U,ue.data)}else if(T.isDataArrayTexture)if(be){if(H&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,he,oe.width,oe.height,oe.depth),le)if(T.layerUpdates.size>0){const te=Dg(oe.width,oe.height,T.format,T.type);for(const we of T.layerUpdates){const Be=oe.data.subarray(we*te/oe.data.BYTES_PER_ELEMENT,(we+1)*te/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,we,oe.width,oe.height,1,pe,U,Be)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,pe,U,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,he,oe.width,oe.height,oe.depth,0,pe,U,oe.data);else if(T.isData3DTexture)be?(H&&t.texStorage3D(n.TEXTURE_3D,_e,he,oe.width,oe.height,oe.depth),le&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,pe,U,oe.data)):t.texImage3D(n.TEXTURE_3D,0,he,oe.width,oe.height,oe.depth,0,pe,U,oe.data);else if(T.isFramebufferTexture){if(H)if(be)t.texStorage2D(n.TEXTURE_2D,_e,he,oe.width,oe.height);else{let te=oe.width,we=oe.height;for(let Be=0;Be<_e;Be++)t.texImage2D(n.TEXTURE_2D,Be,he,te,we,0,pe,U,null),te>>=1,we>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){const te=n.canvas;if(te.hasAttribute("layoutsubtree")||te.setAttribute("layoutsubtree","true"),oe.parentNode!==te){te.appendChild(oe),d.add(T),te.onpaint=we=>{const Be=we.changedElements;for(const Te of d)Be.includes(Te.image)&&(Te.needsUpdate=!0)},te.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,oe);else{const Be=n.RGBA,Te=n.RGBA,it=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Be,Te,it,oe)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ae.length>0){if(be&&H){const te=Ie(Ae[0]);t.texStorage2D(n.TEXTURE_2D,_e,he,te.width,te.height)}for(let te=0,we=Ae.length;te<we;te++)ue=Ae[te],be?le&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,pe,U,ue):t.texImage2D(n.TEXTURE_2D,te,he,pe,U,ue);T.generateMipmaps=!1}else if(be){if(H){const te=Ie(oe);t.texStorage2D(n.TEXTURE_2D,_e,he,te.width,te.height)}le&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe,U,oe)}else t.texImage2D(n.TEXTURE_2D,0,he,pe,U,oe);x(T)&&T.mipmapsAutoUpdate===!0&&u(ve),se.__version=W.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Ce(C,T,J){if(T.image.length!==6)return;const ve=ne(C,T),me=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+J);const W=i.get(me);if(me.version!==W.__version||ve===!0){t.activeTexture(n.TEXTURE0+J);const se=ft.getPrimaries(ft.workingColorSpace),ee=T.colorSpace===Yr?null:ft.getPrimaries(T.colorSpace),oe=T.colorSpace===Yr||se===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);const pe=T.isCompressedTexture||T.image[0].isCompressedTexture,U=T.image[0]&&T.image[0].isDataTexture,he=[];for(let Te=0;Te<6;Te++)!pe&&!U?he[Te]=g(T.image[Te],!0,r.maxCubemapSize):he[Te]=U?T.image[Te].image:T.image[Te],he[Te]=Se(T,he[Te]);const ue=he[0],Ae=s.convert(T.format,T.colorSpace),be=s.convert(T.type);let H=E(T.internalFormat,Ae,be,T.normalized,T.colorSpace);const le=T.isVideoTexture!==!0,_e=W.__version===void 0||ve===!0,te=me.dataReady;let we=S(T,ue);z(n.TEXTURE_CUBE_MAP,T);let Be;if(T.isDepthTexture){if(H=_(T.format===Qr,T.type),_e)if(le)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,H,ue.width,ue.height);else for(let Te=0;Te<6;Te++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,H,ue.width,ue.height,0,Ae,be,null)}else if(pe){le&&_e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,we,H,ue.width,ue.height);for(let Te=0;Te<6;Te++){Be=he[Te].mipmaps;for(let it=0;it<Be.length;it++){const Rt=Be[it];T.format!==rr?Ae!==null?le?te&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,it,0,0,Rt.width,Rt.height,Ae,Rt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,it,H,Rt.width,Rt.height,0,Rt.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):le?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,it,0,0,Rt.width,Rt.height,Ae,be,Rt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,it,H,Rt.width,Rt.height,0,Ae,be,Rt.data)}}}else{if(Be=T.mipmaps,le&&_e){Be.length>0&&we++;const Te=Ie(he[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,we,H,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(U){le?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,he[Te].width,he[Te].height,Ae,be,he[Te].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,H,he[Te].width,he[Te].height,0,Ae,be,he[Te].data);for(let it=0;it<Be.length;it++){const Ot=Be[it].image[Te].image;le?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,it+1,0,0,Ot.width,Ot.height,Ae,be,Ot.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,it+1,H,Ot.width,Ot.height,0,Ae,be,Ot.data)}}else{le?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,Ae,be,he[Te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,H,Ae,be,he[Te]);for(let it=0;it<Be.length;it++){const Rt=Be[it];le?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,it+1,0,0,Ae,be,Rt.image[Te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,it+1,H,Ae,be,Rt.image[Te])}}}x(T)&&T.mipmapsAutoUpdate===!0&&u(n.TEXTURE_CUBE_MAP),W.__version=me.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function ze(C,T,J,ve,me,W){const se=s.convert(J.format,J.colorSpace),ee=s.convert(J.type),oe=E(J.internalFormat,se,ee,J.normalized,J.colorSpace),pe=i.get(T),U=i.get(J);if(U.__renderTarget=T,!pe.__hasExternalTextures){const he=Math.max(1,T.width>>W),ue=Math.max(1,T.height>>W);me===n.TEXTURE_3D||me===n.TEXTURE_2D_ARRAY?t.texImage3D(me,W,oe,he,ue,T.depth,0,se,ee,null):t.texImage2D(me,W,oe,he,ue,0,se,ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),Me(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,me,U.__webglTexture,0,$e(T)):(me===n.TEXTURE_2D||me>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ve,me,U.__webglTexture,W),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ue(C,T,J){if(n.bindRenderbuffer(n.RENDERBUFFER,C),T.depthBuffer){const ve=T.depthTexture,me=ve&&ve.isDepthTexture?ve.type:null,W=_(T.stencilBuffer,me),se=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Me(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$e(T),W,T.width,T.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,$e(T),W,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,W,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,C)}else{const ve=T.textures;for(let me=0;me<ve.length;me++){const W=ve[me],se=s.convert(W.format,W.colorSpace),ee=s.convert(W.type),oe=E(W.internalFormat,se,ee,W.normalized,W.colorSpace);Me(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$e(T),oe,T.width,T.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,$e(T),oe,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,oe,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ye(C,T,J){const ve=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const me=i.get(T.depthTexture);me.__renderTarget=T;const W=ve?T.depthTexture.image[0]:T.depthTexture.image;(!me.__webglTexture||W.width!==T.width||W.height!==T.height)&&(W.width=T.width,W.height=T.height,T.depthTexture.needsUpdate=!0),ve?ce(T.depthTexture,0):X(T.depthTexture,0);const se=me.__webglTexture,ee=$e(T),oe=ve?n.TEXTURE_CUBE_MAP_POSITIVE_X+J:n.TEXTURE_2D,pe=T.depthTexture.format===Qr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===ls)Me(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,oe,se,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,pe,oe,se,0);else if(T.depthTexture.format===Qr)Me(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,oe,se,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,pe,oe,se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qe(C){const T=i.get(C),J=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){const ve=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ve){const me=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ve.removeEventListener("dispose",me)};ve.addEventListener("dispose",me),T.__depthDisposeCallback=me}T.__boundDepthTexture=ve}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(J)for(let ve=0;ve<6;ve++)Ye(T.__webglFramebuffer[ve],C,ve);else C.texture.mipmaps.length>0?Ye(T.__webglFramebuffer[0],C,0):Ye(T.__webglFramebuffer,C,0);else if(J){T.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ve]),T.__webglDepthbuffer[ve]===void 0)T.__webglDepthbuffer[ve]=n.createRenderbuffer(),Ue(T.__webglDepthbuffer[ve],C,!1);else{const me=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,W=T.__webglDepthbuffer[ve];n.bindRenderbuffer(n.RENDERBUFFER,W),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,W)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Ue(T.__webglDepthbuffer,C,!1);else{const me=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,W=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,W),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,W)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function yt(C,T,J){const ve=i.get(C);T!==void 0&&ze(ve.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&qe(C)}function ht(C){const T=C.texture,J=i.get(C),ve=i.get(T);C.addEventListener("dispose",P),R(C);const me=C.textures,W=C.isWebGLCubeRenderTarget===!0,se=me.length>1;if(se||(ve.__webglTexture===void 0&&(ve.__webglTexture=n.createTexture()),ve.__version=T.version,a.memory.textures++),W){J.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(T.mipmaps.length>0){J.__webglFramebuffer[ee]=[];for(let oe=0;oe<T.mipmaps.length;oe++)J.__webglFramebuffer[ee][oe]=n.createFramebuffer()}else J.__webglFramebuffer[ee]=n.createFramebuffer()}else{if(T.mipmaps.length>0){J.__webglFramebuffer=[];for(let ee=0;ee<T.mipmaps.length;ee++)J.__webglFramebuffer[ee]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(se)for(let ee=0,oe=me.length;ee<oe;ee++){const pe=i.get(me[ee]);pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&Me(C)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ee=0;ee<me.length;ee++){const oe=me[ee];J.__webglColorRenderbuffer[ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[ee]);const pe=s.convert(oe.format,oe.colorSpace),U=s.convert(oe.type),he=E(oe.internalFormat,pe,U,oe.normalized,oe.colorSpace,C.isXRRenderTarget===!0),ue=$e(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,he,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,J.__webglColorRenderbuffer[ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),Ue(J.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(W){t.bindTexture(n.TEXTURE_CUBE_MAP,ve.__webglTexture),z(n.TEXTURE_CUBE_MAP,T);for(let ee=0;ee<6;ee++)if(T.mipmaps.length>0)for(let oe=0;oe<T.mipmaps.length;oe++)ze(J.__webglFramebuffer[ee][oe],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,oe);else ze(J.__webglFramebuffer[ee],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);x(T)?u(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(se){for(let ee=0,oe=me.length;ee<oe;ee++){const pe=me[ee],U=i.get(pe);let he=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(he=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(he,U.__webglTexture),z(he,pe),ze(J.__webglFramebuffer,C,pe,n.COLOR_ATTACHMENT0+ee,he,0),x(pe)&&u(he)}t.unbindTexture()}else{let ee=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ee=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,ve.__webglTexture),z(ee,T),T.mipmaps.length>0)for(let oe=0;oe<T.mipmaps.length;oe++)ze(J.__webglFramebuffer[oe],C,T,n.COLOR_ATTACHMENT0,ee,oe);else ze(J.__webglFramebuffer,C,T,n.COLOR_ATTACHMENT0,ee,0);x(T)?u(ee):T.mipmaps.length>0&&n.texParameteri(ee,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&qe(C)}function $(C){const T=C.textures;for(let J=0,ve=T.length;J<ve;J++){const me=T[J];if(x(me)&&me.mipmapsAutoUpdate===!0){const W=w(C),se=i.get(me).__webglTexture;t.bindTexture(W,se),u(W),t.unbindTexture()}}}const It=[];function et(C){if(C.samples>0){if(Me(C)===!1){const T=C.textures,J=C.width,ve=C.height;let me=n.COLOR_BUFFER_BIT;const W=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=i.get(C),ee=T.length>1;if(ee)for(let pe=0;pe<T.length;pe++)t.bindFramebuffer(n.FRAMEBUFFER,se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,se.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let pe=0;pe<T.length;pe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(me|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(me|=n.STENCIL_BUFFER_BIT)),ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,se.__webglColorRenderbuffer[pe]);const U=i.get(T[pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,U,0)}n.blitFramebuffer(0,0,J,ve,0,0,J,ve,me,n.NEAREST),l===!0&&(It.length=0,It.push(n.COLOR_ATTACHMENT0+pe),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&It.push(W),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,It))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ee)for(let pe=0;pe<T.length;pe++){t.bindFramebuffer(n.FRAMEBUFFER,se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,se.__webglColorRenderbuffer[pe]);const U=i.get(T[pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,U,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const T=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function $e(C){return Math.min(r.maxSamples,C.samples)}function Me(C){const T=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ke(C){const T=a.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function Se(C,T){const J=C.colorSpace,ve=C.format,me=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||J!==Cu&&J!==Yr&&(ft.getTransfer(J)===wt?(ve!==rr||me!==hi)&&Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_t("WebGLTextures: Unsupported texture color space:",J)),T}function Ie(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=xe,this.resetTextureUnits=Z,this.getTextureUnits=Q,this.setTextureUnits=ge,this.setTexture2D=X,this.setTexture2DArray=D,this.setTexture3D=j,this.setTextureCube=ce,this.rebindTextures=yt,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=ze,this.useMultisampledRTT=Me,this.dispose=V}function m3(n,e){function t(i,r=Yr){let s;const a=ft.getTransfer(r);if(i===hi)return n.UNSIGNED_BYTE;if(i===h0)return n.UNSIGNED_SHORT_4_4_4_4;if(i===d0)return n.UNSIGNED_SHORT_5_5_5_1;if(i===G1)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===V1)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===B1)return n.BYTE;if(i===H1)return n.SHORT;if(i===yl)return n.UNSIGNED_SHORT;if(i===f0)return n.INT;if(i===or)return n.UNSIGNED_INT;if(i===Vi)return n.FLOAT;if(i===Xn)return n.HALF_FLOAT;if(i===W1)return n.ALPHA;if(i===X1)return n.RGB;if(i===rr)return n.RGBA;if(i===ls)return n.DEPTH_COMPONENT;if(i===Qr)return n.DEPTH_STENCIL;if(i===p0)return n.RED;if(i===m0)return n.RED_INTEGER;if(i===Os)return n.RG;if(i===g0)return n.RG_INTEGER;if(i===v0)return n.RGBA_INTEGER;if(i===Zc||i===Qc||i===Jc||i===jc)if(a===wt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Zc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Jc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===jc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Zc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Jc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===jc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===bd||i===Ad||i===Rd||i===Cd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===bd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ad)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Rd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Cd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Pd||i===Ld||i===Id||i===Dd||i===Nd||i===Au||i===Ud)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Pd||i===Ld)return a===wt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Id)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Dd)return s.COMPRESSED_R11_EAC;if(i===Nd)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Au)return s.COMPRESSED_RG11_EAC;if(i===Ud)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Fd||i===Od||i===zd||i===kd||i===Bd||i===Hd||i===Gd||i===Vd||i===Wd||i===Xd||i===Yd||i===$d||i===qd||i===Kd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Fd)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Od)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===zd)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===kd)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Bd)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Hd)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Gd)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vd)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wd)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Xd)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Yd)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===$d)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===qd)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Kd)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zd||i===Qd||i===Jd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Zd)return a===wt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Qd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Jd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===jd||i===ep||i===Ru||i===tp)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===jd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ep)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ru)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===tp)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ya?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const g3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,v3=`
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

}`;class _3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new lx(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new hn({vertexShader:g3,fragmentShader:v3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new at(new vn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class x3 extends Bs{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,m=null,v=null;const M=typeof XRWebGLBinding<"u",y=new _3,p={},g=t.getContextAttributes();let x=null,u=null;const w=[],E=[],_=new We;let S=null,R=null;const A=new ui;A.viewport=new Wt;const I=new ui;I.viewport=new Wt;const P=[A,I],O=new Cw;let N=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let X=w[q];return X===void 0&&(X=new qf,w[q]=X),X.getTargetRaySpace()},this.getControllerGrip=function(q){let X=w[q];return X===void 0&&(X=new qf,w[q]=X),X.getGripSpace()},this.getHand=function(q){let X=w[q];return X===void 0&&(X=new qf,w[q]=X),X.getHandSpace()};function k(q){const X=E.indexOf(q.inputSource);if(X===-1)return;const D=w[X];D!==void 0&&(D.update(q.inputSource,q.frame,c||a),D.dispatchEvent({type:q.type,data:q.inputSource}))}function L(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",L),r.removeEventListener("inputsourceschange",B);for(let q=0;q<w.length;q++){const X=E[q];X!==null&&(E[q]=null,w[q].disconnect(X))}N=null,V=null,y.reset();for(const q in p)delete p[q];if(e.setRenderTarget(x),m=null,f=null,d=null,r=null,u=null,xe.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),R!==null){const q=R.camera;q.fov=R.fov,q.zoom=R.zoom,q.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",L),r.addEventListener("inputsourceschange",B),g.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let D=null,j=null,ce=null;g.depth&&(ce=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,D=g.stencil?Qr:ls,j=g.stencil?Ya:or);const ye={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(ye),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),u=new Yn(f.textureWidth,f.textureHeight,{format:rr,type:hi,depthTexture:new Ka(f.textureWidth,f.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,D),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const D={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,D),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),u=new Yn(m.framebufferWidth,m.framebufferHeight,{format:rr,type:hi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}u.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),xe.setContext(r),xe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function B(q){for(let X=0;X<q.removed.length;X++){const D=q.removed[X],j=E.indexOf(D);j>=0&&(E[j]=null,w[j].disconnect(D))}for(let X=0;X<q.added.length;X++){const D=q.added[X];let j=E.indexOf(D);if(j===-1){for(let ye=0;ye<w.length;ye++)if(ye>=E.length){E.push(D),j=ye;break}else if(E[ye]===null){E[ye]=D,j=ye;break}if(j===-1)break}const ce=w[j];ce&&ce.connect(D)}}function G(q,X){X===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(X.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let X=q.near,D=q.far;y.texture!==null&&(y.depthNear>0&&(X=y.depthNear),y.depthFar>0&&(D=y.depthFar)),O.near=I.near=A.near=X,O.far=I.far=A.far=D,(N!==O.near||V!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),N=O.near,V=O.far),O.layers.mask=q.layers.mask|6,A.layers.mask=O.layers.mask&-5,I.layers.mask=O.layers.mask&-3;const j=q.parent,ce=O.cameras;G(O,j);for(let ye=0;ye<ce.length;ye++)G(ce[ye],j);O.projectionMatrix.copy(A.projectionMatrix),O.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&q.isPerspectiveCamera&&(R={camera:q,fov:q.fov,zoom:q.zoom}),Z(q,O,j)};function Z(q,X,D){D===null?q.matrix.copy(X.matrixWorld):(q.matrix.copy(D.matrixWorld),q.matrix.invert(),q.matrix.multiply(X.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(X.projectionMatrix),q.projectionMatrixInverse.copy(X.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=np*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=q)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(O)},this.getCameraTexture=function(q){return p[q]};let Q=null;function ge(q,X){if(h=X.getViewerPose(c||a),v=X,h!==null){const D=h.views;m!==null&&(e.setRenderTargetFramebuffer(u,m.framebuffer),e.setRenderTarget(u));let j=!1;D.length!==O.cameras.length&&(O.cameras.length=0,j=!0);for(let F=0;F<D.length;F++){const z=D[F];let ne=null;if(m!==null)ne=m.getViewport(z);else{const de=d.getViewSubImage(f,z);ne=de.viewport,F===0&&(e.setRenderTargetTextures(u,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(u))}let ie=P[F];ie===void 0&&(ie=new ui,ie.layers.enable(F),ie.viewport=new Wt,P[F]=ie),ie.matrix.fromArray(z.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(z.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(ne.x,ne.y,ne.width,ne.height),F===0&&(O.matrix.copy(ie.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),j===!0&&O.cameras.push(ie)}const ce=r.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){d=i.getBinding();const F=d.getDepthInformation(D[0]);F&&F.isValid&&F.texture&&y.init(F,r.renderState)}if(ce&&ce.includes("camera-access")&&M){e.state.unbindTexture(),d=i.getBinding();for(let F=0;F<D.length;F++){const z=D[F].camera;if(z){let ne=p[z];ne||(ne=new lx,p[z]=ne);const ie=d.getCameraImage(z);ne.sourceTexture=ie}}}}for(let D=0;D<w.length;D++){const j=E[D],ce=w[D];j!==null&&ce!==void 0&&ce.update(j,X,c||a)}Q&&Q(q,X),X.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:X}),v=null}const xe=new px;xe.setAnimationLoop(ge),this.setAnimationLoop=function(q){Q=q},this.dispose=function(){}}}const y3=new xt,Ex=new Je;Ex.set(-1,0,0,0,1,0,0,0,1);function M3(n,e){function t(y,p){y.matrixAutoUpdate===!0&&y.updateMatrix(),p.value.copy(y.matrix)}function i(y,p){p.color.getRGB(y.fogColor.value,cx(n)),p.isFog?(y.fogNear.value=p.near,y.fogFar.value=p.far):p.isFogExp2&&(y.fogDensity.value=p.density)}function r(y,p,g,x,u){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(y,p):p.isMeshLambertMaterial?(s(y,p),p.envMap&&(y.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(y,p),d(y,p)):p.isMeshPhongMaterial?(s(y,p),h(y,p),p.envMap&&(y.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(y,p),f(y,p),p.isMeshPhysicalMaterial&&m(y,p,u)):p.isMeshMatcapMaterial?(s(y,p),v(y,p)):p.isMeshDepthMaterial?s(y,p):p.isMeshDistanceMaterial?(s(y,p),M(y,p)):p.isMeshNormalMaterial?s(y,p):p.isLineBasicMaterial?(a(y,p),p.isLineDashedMaterial&&o(y,p)):p.isPointsMaterial?l(y,p,g,x):p.isSpriteMaterial?c(y,p):p.isShadowMaterial?(y.color.value.copy(p.color),y.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(y,p){y.opacity.value=p.opacity,p.color&&y.diffuse.value.copy(p.color),p.emissive&&y.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(y.map.value=p.map,t(p.map,y.mapTransform)),p.alphaMap&&(y.alphaMap.value=p.alphaMap,t(p.alphaMap,y.alphaMapTransform)),p.bumpMap&&(y.bumpMap.value=p.bumpMap,t(p.bumpMap,y.bumpMapTransform),y.bumpScale.value=p.bumpScale,p.side===Nn&&(y.bumpScale.value*=-1)),p.normalMap&&(y.normalMap.value=p.normalMap,t(p.normalMap,y.normalMapTransform),y.normalScale.value.copy(p.normalScale),p.side===Nn&&y.normalScale.value.negate()),p.displacementMap&&(y.displacementMap.value=p.displacementMap,t(p.displacementMap,y.displacementMapTransform),y.displacementScale.value=p.displacementScale,y.displacementBias.value=p.displacementBias),p.emissiveMap&&(y.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,y.emissiveMapTransform)),p.specularMap&&(y.specularMap.value=p.specularMap,t(p.specularMap,y.specularMapTransform)),p.alphaTest>0&&(y.alphaTest.value=p.alphaTest);const g=e.get(p),x=g.envMap,u=g.envMapRotation;x&&(y.envMap.value=x,y.envMapRotation.value.setFromMatrix4(y3.makeRotationFromEuler(u)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(Ex),y.reflectivity.value=p.reflectivity,y.ior.value=p.ior,y.refractionRatio.value=p.refractionRatio),p.lightMap&&(y.lightMap.value=p.lightMap,y.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,y.lightMapTransform)),p.aoMap&&(y.aoMap.value=p.aoMap,y.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,y.aoMapTransform))}function a(y,p){y.diffuse.value.copy(p.color),y.opacity.value=p.opacity,p.map&&(y.map.value=p.map,t(p.map,y.mapTransform))}function o(y,p){y.dashSize.value=p.dashSize,y.totalSize.value=p.dashSize+p.gapSize,y.scale.value=p.scale}function l(y,p,g,x){y.diffuse.value.copy(p.color),y.opacity.value=p.opacity,y.size.value=p.size*g,y.scale.value=x*.5,p.map&&(y.map.value=p.map,t(p.map,y.uvTransform)),p.alphaMap&&(y.alphaMap.value=p.alphaMap,t(p.alphaMap,y.alphaMapTransform)),p.alphaTest>0&&(y.alphaTest.value=p.alphaTest)}function c(y,p){y.diffuse.value.copy(p.color),y.opacity.value=p.opacity,y.rotation.value=p.rotation,p.map&&(y.map.value=p.map,t(p.map,y.mapTransform)),p.alphaMap&&(y.alphaMap.value=p.alphaMap,t(p.alphaMap,y.alphaMapTransform)),p.alphaTest>0&&(y.alphaTest.value=p.alphaTest)}function h(y,p){y.specular.value.copy(p.specular),y.shininess.value=Math.max(p.shininess,1e-4)}function d(y,p){p.gradientMap&&(y.gradientMap.value=p.gradientMap)}function f(y,p){y.metalness.value=p.metalness,p.metalnessMap&&(y.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,y.metalnessMapTransform)),y.roughness.value=p.roughness,p.roughnessMap&&(y.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,y.roughnessMapTransform)),p.envMap&&(y.envMapIntensity.value=p.envMapIntensity)}function m(y,p,g){y.ior.value=p.ior,p.diffuseRoughness>0&&(y.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),p.sheen>0&&(y.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),y.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(y.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,y.sheenColorMapTransform)),p.sheenRoughnessMap&&(y.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,y.sheenRoughnessMapTransform))),p.clearcoat>0&&(y.clearcoat.value=p.clearcoat,y.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(y.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,y.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(y.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Nn&&y.clearcoatNormalScale.value.negate())),p.dispersion>0&&(y.dispersion.value=p.dispersion),p.retroreflectivity>0&&(y.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(y.iridescence.value=p.iridescence,y.iridescenceIOR.value=p.iridescenceIOR,y.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(y.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,y.iridescenceMapTransform)),p.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),p.transmission>0&&(y.transmission.value=p.transmission,y.transmissionSamplerMap.value=g.texture,y.transmissionSamplerSize.value.set(g.width,g.height),p.transmissionMap&&(y.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,y.transmissionMapTransform)),y.thickness.value=p.thickness,p.thicknessMap&&(y.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=p.attenuationDistance,y.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(y.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(y.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=p.specularIntensity,y.specularColor.value.copy(p.specularColor),p.specularColorMap&&(y.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,y.specularColorMapTransform)),p.specularIntensityMap&&(y.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,y.specularIntensityMapTransform))}function v(y,p){p.matcap&&(y.matcap.value=p.matcap)}function M(y,p){const g=e.get(p).light;y.referencePosition.value.setFromMatrixPosition(g.matrixWorld),y.nearDistance.value=g.shadow.camera.near,y.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function S3(n,e,t,i){let r={},s={};function a(g,x){const u=x.program;i.uniformBlockBinding(g,u,r[g.id])}function o(g,x){let u=r[g.id];u===void 0&&(v(g),u=l(g),r[g.id]=u,g.addEventListener("dispose",y));const w=x.program;i.updateUBOMapping(g,w);const E=e.render.frame;s[g.id]!==E&&(c(g),s[g.id]=E)}function l(g){const x=n.createBuffer(),u=g.__size,w=g.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,u,w),n.bindBuffer(n.UNIFORM_BUFFER,null),x}function c(g){const x=r[g.id],u=g.uniforms,w=g.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let E=0,_=u.length;E<_;E++){const S=u[E];if(Array.isArray(S))for(let R=0,A=S.length;R<A;R++)h(S[R],E,R,w);else h(S,E,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(g,x,u,w){if(f(g,x,u,w)===!0){const E=g.__offset,_=g.value;if(Array.isArray(_)){let S=0;for(let R=0;R<_.length;R++){const A=_[R],I=M(A,!0);d(A,g.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,g.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,g.__data)}}function d(g,x,u){typeof g=="number"||typeof g=="boolean"?x[u]=g:g.isMatrix3?(x[u]=g.elements[0],x[u+1]=g.elements[1],x[u+2]=g.elements[2],x[u+3]=0,x[u+4]=g.elements[3],x[u+5]=g.elements[4],x[u+6]=g.elements[5],x[u+7]=0,x[u+8]=g.elements[6],x[u+9]=g.elements[7],x[u+10]=g.elements[8],x[u+11]=0):ArrayBuffer.isView(g)?x.set(g.subarray(0,x.length-u),u):g.toArray(x,u)}function f(g,x,u,w){const E=g.value,_=x+"_"+u;if(Array.isArray(E)){w[_]===void 0&&(w[_]=[]);const S=w[_];let R=!1;for(let A=0;A<E.length;A++)m(E[A],S,A)===!0&&(R=!0);return R}return m(E,w,_)}function m(g,x,u){if(x[u]===void 0)return typeof g=="number"||typeof g=="boolean"?x[u]=g:ArrayBuffer.isView(g)?x[u]=g.slice():x[u]=g.clone(),!0;{const w=x[u];if(typeof g=="number"||typeof g=="boolean"){if(w!==g)return x[u]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(w.equals(g)===!1)return w.copy(g),!0}}return!1}function v(g){const x=g.uniforms;let u=0;const w=16;for(let _=0,S=x.length;_<S;_++){const R=Array.isArray(x[_])?x[_]:[x[_]];for(let A=0,I=R.length;A<I;A++){const P=R[A],O=Array.isArray(P.value)?P.value:[P.value],N=Array.isArray(x[_])||Array.isArray(P.value);let V=u;for(let L=0,B=O.length;L<B;L++){const G=O[L],Z=M(G,N),Q=u%w,ge=Q%Z.boundary,xe=Q+ge;u+=ge,xe!==0&&w-xe<Z.storage&&(u+=w-xe),L===0&&(V=u),u+=Z.storage}const k=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new k((u-V)/Float32Array.BYTES_PER_ELEMENT),P.__offset=V}}const E=u%w;return E>0&&(u+=w-E),g.__size=u,g.__cache={},this}function M(g,x){const u={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(u.boundary=4,u.storage=4):g.isVector2?(u.boundary=8,u.storage=8):g.isVector3||g.isColor?(u.boundary=16,u.storage=12):g.isVector4?(u.boundary=16,u.storage=16):g.isMatrix3?(u.boundary=16,u.storage=48):g.isMatrix4?(u.boundary=16,u.storage=64):g.isTexture?Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(u.boundary=16,u.storage=g.byteLength):Qe("WebGLRenderer: Unsupported uniform value type.",g),x===!0&&(u.boundary=16,u.storage=Math.ceil(u.storage/16)*16),u}function y(g){const x=g.target;x.removeEventListener("dispose",y),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function p(){for(const g in r)n.deleteBuffer(r[g]);r={},s={}}return{bind:a,update:o,dispose:p}}const w3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let er=null;function E3(){return er===null&&(er=new sx(w3,16,16,Os,Xn),er.name="DFG_LUT",er.minFilter=ei,er.magFilter=ei,er.wrapS=Mr,er.wrapT=Mr,er.generateMipmaps=!1,er.needsUpdate=!0),er}class T3{constructor(e={}){const{canvas:t=BS(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:m=hi}=e;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=a;const M=m,y=new Set([v0,g0,m0]),p=new Set([hi,or,yl,Ya,h0,d0]),g=new Uint32Array(4),x=new Int32Array(4),u={textures:[],min:[],max:[],resolution:[]};let w=null,E=null;const _=[],S=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let I=!1,P=null,O=null,N=null,V=null;this._outputColorSpace=ci;let k=0,L=0,B=null,G=-1,Z=null;const Q=new Wt,ge=new Wt;let xe=null;const q=new Ze(0);let X=0,D=t.width,j=t.height,ce=1,ye=null,Oe=null;const F=new Wt(0,0,D,j),z=new Wt(0,0,D,j);let ne=!1;const ie=new wl,de=new S0;let Re=!1,Ce=!1;const ze=new xt,Ue=new K,Ye=new Wt,qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let yt=!1;function ht(){return B===null?ce:1}let $=i;function It(b,Y){return t.getContext(b,Y)}let et,$e,Me,Ke,Se,Ie,C,T,J,ve,me,W,se,ee,oe,pe,U,he,ue,Ae,be,H,le;try{const b={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${r0}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",Te,!1),$===null){const Y="webgl2";if($=It(Y,b),$===null)throw It(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}_e()}catch(b){throw t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),_t("WebGLRenderer: "+b.message),b}function _e(){et=new RT($),et.init(),be=new m3($,et),$e=new vT($,et,e,be),Me=new d3($,et),$e.reversedDepthBuffer&&f&&Me.buffers.depth.setReversed(!0),O=$.createFramebuffer(),N=$.createFramebuffer(),V=$.createFramebuffer(),Ke=new LT($),Se=new jb,Ie=new p3($,et,Me,Se,$e,be,Ke),C=new AT(A),T=new Dw($),H=new mT($,T),J=new CT($,T,Ke,H),ve=new DT($,J,T,H,Ke),he=new IT($,$e,Ie),oe=new _T(Se),me=new Jb(A,C,et,$e,H,oe),W=new M3(A,Se),se=new t3,ee=new o3(et),U=new pT(A,C,Me,ve,v,l),pe=new h3(A,ve,$e),le=new S3($,Ke,$e,Me),ue=new gT($,et,Ke),Ae=new PT($,et,Ke),Ke.programs=me.programs,A.capabilities=$e,A.extensions=et,A.properties=Se,A.renderLists=se,A.shadowMap=pe,A.state=Me,A.info=Ke}M!==hi&&(R=new UT(M,t.width,t.height,o,r,s));const te=new x3(A,$);this.xr=te,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){const b=et.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=et.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(b){b!==void 0&&(ce=b,this.setSize(D,j,!1))},this.getSize=function(b){return b.set(D,j)},this.setSize=function(b,Y,fe=!0){if(te.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}D=b,j=Y,t.width=Math.floor(b*ce),t.height=Math.floor(Y*ce),fe===!0&&(t.style.width=b+"px",t.style.height=Y+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,b,Y)},this.getDrawingBufferSize=function(b){return b.set(D*ce,j*ce).floor()},this.setDrawingBufferSize=function(b,Y,fe){D=b,j=Y,ce=fe,t.width=Math.floor(b*fe),t.height=Math.floor(Y*fe),this.setViewport(0,0,b,Y)},this.setEffects=function(b){if(M===hi){_t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let Y=0;Y<b.length;Y++)if(b[Y].isOutputPass===!0){Qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(Q)},this.getViewport=function(b){return b.copy(F)},this.setViewport=function(b,Y,fe,re){b.isVector4?F.set(b.x,b.y,b.z,b.w):F.set(b,Y,fe,re),Me.viewport(Q.copy(F).multiplyScalar(ht()).round())},this.getScissor=function(b){return b.copy(z)},this.setScissor=function(b,Y,fe,re){b.isVector4?z.set(b.x,b.y,b.z,b.w):z.set(b,Y,fe,re),Me.scissor(ge.copy(z).multiplyScalar(ht()).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(b){Me.setScissorTest(ne=b)},this.setOpaqueSort=function(b){ye=b},this.setTransparentSort=function(b){Oe=b},this.getClearColor=function(b){return b.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(b=!0,Y=!0,fe=!0){let re=0;if(b){let ae=!1;if(B!==null){const Le=B.texture.format;ae=y.has(Le)}if(ae){const Le=B.texture.type,He=p.has(Le),Pe=U.getClearColor(),Fe=U.getClearAlpha(),Xe=Pe.r,je=Pe.g,lt=Pe.b;He?(g[0]=Xe,g[1]=je,g[2]=lt,g[3]=Fe,$.clearBufferuiv($.COLOR,0,g)):(x[0]=Xe,x[1]=je,x[2]=lt,x[3]=Fe,$.clearBufferiv($.COLOR,0,x))}else re|=$.COLOR_BUFFER_BIT}Y&&(re|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),fe&&(re|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),re!==0&&$.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),P=b},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),U.dispose(),se.dispose(),ee.dispose(),Ie.dispose(),Se.dispose(),C.dispose(),ve.dispose(),J.dispose(),H.dispose(),le.dispose(),me.dispose(),te.dispose(),te.removeEventListener("sessionstart",ur),te.removeEventListener("sessionend",Qi),Jt.stop()};function we(b){b.preventDefault(),Iu("WebGLRenderer: Context Lost."),I=!0}function Be(){Iu("WebGLRenderer: Context Restored."),I=!1;const b=Ke.autoReset,Y=pe.enabled,fe=pe.autoUpdate,re=pe.needsUpdate,ae=pe.type;_e(),Ke.autoReset=b,pe.enabled=Y,pe.autoUpdate=fe,pe.needsUpdate=re,pe.type=ae}function Te(b){_t("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function it(b){const Y=b.target;Y.removeEventListener("dispose",it),Rt(Y)}function Rt(b){Ot(b),Se.remove(b)}function Ot(b){const Y=Se.get(b).programs;Y!==void 0&&(Y.forEach(function(fe){me.releaseProgram(fe)}),b.isShaderMaterial&&me.releaseShaderCache(b))}this.renderBufferDirect=function(b,Y,fe,re,ae,Le){Y===null&&(Y=qe);const He=ae.isMesh&&ae.matrixWorld.determinantAffine()<0,Pe=Px(b,Y,fe,re,ae);Me.setMaterial(re,He);let Fe=fe.index,Xe=1;if(re.wireframe===!0){if(Fe=J.getWireframeAttribute(fe),Fe===void 0)return;Xe=2}const je=fe.drawRange,lt=fe.attributes.position;let Ge=je.start*Xe,ct=(je.start+je.count)*Xe;Le!==null&&(Ge=Math.max(Ge,Le.start*Xe),ct=Math.min(ct,(Le.start+Le.count)*Xe)),Fe!==null?(Ge=Math.max(Ge,0),ct=Math.min(ct,Fe.count)):lt!=null&&(Ge=Math.max(Ge,0),ct=Math.min(ct,lt.count));const jt=ct-Ge;if(jt<0||jt===1/0)return;H.setup(ae,re,Pe,fe,Fe);let Ct,At=ue;if(Fe!==null&&(Ct=T.get(Fe),At=Ae,At.setIndex(Ct)),ae.isMesh)re.wireframe===!0?(Me.setLineWidth(re.wireframeLinewidth*ht()),At.setMode($.LINES)):At.setMode($.TRIANGLES);else if(ae.isLine){let Mn=re.linewidth;Mn===void 0&&(Mn=1),Me.setLineWidth(Mn*ht()),ae.isLineSegments?At.setMode($.LINES):ae.isLineLoop?At.setMode($.LINE_LOOP):At.setMode($.LINE_STRIP)}else ae.isPoints?At.setMode($.POINTS):ae.isSprite&&At.setMode($.TRIANGLES);if(ae.isBatchedMesh)if(et.get("WEBGL_multi_draw"))At.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{const Mn=ae._multiDrawStarts,Ve=ae._multiDrawCounts,zn=ae._multiDrawCount,Mt=Fe?T.get(Fe).bytesPerElement:1,ps=Se.get(re).currentProgram.getUniforms();for(let Sn=0;Sn<zn;Sn++)ps.setValue($,"_gl_DrawID",Sn),At.render(Mn[Sn]/Mt,Ve[Sn])}else if(ae.isInstancedMesh)At.renderInstances(Ge,jt,ae.count);else if(fe.isInstancedBufferGeometry){const Mn=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,Ve=Math.min(fe.instanceCount,Mn);At.renderInstances(Ge,jt,Ve)}else At.render(Ge,jt)};function Qt(b,Y,fe,re){P!==null&&b.isNodeMaterial&&P.setObject(re,b),Re===!0&&oe.setState(b,fe,!1),b.transparent===!0&&b.side===Jn&&b.forceSinglePass===!1?(b.side=Nn,b.needsUpdate=!0,ro(b,Y,re),b.side=Fs,b.needsUpdate=!0,ro(b,Y,re),b.side=Jn):ro(b,Y,re)}this.compile=function(b,Y,fe=null){fe===null&&(fe=b),P!==null&&P.renderStart(b,Y,fe),E=ee.get(fe),E.init(Y),S.push(E),fe.traverseVisible(function(ae){ae.isLight&&ae.layers.test(Y.layers)&&(E.pushLight(ae),ae.castShadow&&E.pushShadow(ae))}),b!==fe&&b.traverseVisible(function(ae){ae.isLight&&ae.layers.test(Y.layers)&&(E.pushLight(ae),ae.castShadow&&E.pushShadow(ae))}),E.setupLights(),P!==null&&P.updateLights(E.state.lightsArray),Ce=this.localClippingEnabled,Re=oe.init(this.clippingPlanes,Ce),Re===!0&&oe.setGlobalState(this.clippingPlanes,Y),P!==null&&pe.render(E.state.shadowsArray,fe,Y);const re=new Set;return b.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;const Le=ae.material;if(Le)if(Array.isArray(Le))for(let He=0;He<Le.length;He++){const Pe=Le[He];Qt(Pe,fe,Y,ae),re.add(Pe)}else Qt(Le,fe,Y,ae),re.add(Le)}),E=S.pop(),P!==null&&P.renderEnd(),re},this.compileAsync=function(b,Y,fe=null){const re=this.compile(b,Y,fe);return new Promise(ae=>{function Le(){if(re.forEach(function(He){const Fe=Se.get(He).currentProgram;(Fe===void 0||Fe.isReady())&&re.delete(He)}),re.size===0){ae(b);return}setTimeout(Le,10)}et.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let On=null;function ri(b){On&&On(b)}function ur(){Jt.stop()}function Qi(){Jt.start()}const Jt=new px;Jt.setAnimationLoop(ri),typeof self<"u"&&Jt.setContext(self),this.setAnimationLoop=function(b){On=b,te.setAnimationLoop(b),b===null?Jt.stop():Jt.start()},te.addEventListener("sessionstart",ur),te.addEventListener("sessionend",Qi),this.render=function(b,Y){if(Y!==void 0&&Y.isCamera!==!0){_t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;P!==null&&P.renderStart(b,Y);const fe=te.enabled===!0&&te.isPresenting===!0,re=R!==null&&(B===null||fe)&&R.begin(A,B);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(Y),Y=te.getCamera()),b.isScene===!0&&b.onBeforeRender(A,b,Y,B),E=ee.get(b,S.length),E.init(Y),E.state.textureUnits=Ie.getTextureUnits(),S.push(E),ze.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?de.setFromArrayCamera(Y):ie.setFromProjectionMatrix(ze,Wi,Y.reversedDepth),Ce=this.localClippingEnabled,Re=oe.init(this.clippingPlanes,Ce),w=se.get(b,_.length),w.init(),_.push(w),this.info.render.frame++,te.enabled===!0&&te.isPresenting===!0){const He=A.xr.getDepthSensingMesh();He!==null&&si(He,Y,-1/0,A.sortObjects)}si(b,Y,0,A.sortObjects),w.finish(),P!==null&&P.updateLights(E.state.lightsArray),A.sortObjects===!0&&w.sort(ye,Oe),yt=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,yt&&U.addToRenderList(w,b),this.info.autoReset===!0&&this.info.reset(),Re===!0&&oe.beginShadows();const ae=E.state.shadowsArray;if(pe.render(ae,b,Y),Re===!0&&oe.endShadows(),(re&&R.hasRenderPass())===!1){const He=w.opaque,Pe=w.transmissive;if(E.setupLights(),Y.isArrayCamera){const Fe=Y.cameras;if(Pe.length>0)for(let Xe=0,je=Fe.length;Xe<je;Xe++){const lt=Fe[Xe];Mi(He,Pe,b,lt)}yt&&U.render(b);for(let Xe=0,je=Fe.length;Xe<je;Xe++){const lt=Fe[Xe];Ii(w,b,lt,lt.viewport)}}else Pe.length>0&&Mi(He,Pe,b,Y),yt&&U.render(b),Ii(w,b,Y)}B!==null&&L===0&&(Ie.updateMultisampleRenderTarget(B),Ie.updateRenderTargetMipmap(B)),re&&R.end(A),b.isScene===!0&&b.onAfterRender(A,b,Y),H.resetDefaultState(),G=-1,Z=null,S.pop(),S.length>0?(E=S[S.length-1],Ie.setTextureUnits(E.state.textureUnits),Re===!0&&oe.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,P!==null&&P.renderEnd()};function si(b,Y,fe,re){if(b.visible===!1)return;if(b.layers.test(Y.layers)){if(b.isGroup)fe=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(Y);else if(b.isLight)E.pushLight(b),b.castShadow&&E.pushShadow(b);else if(b.isSprite){const He=Y.isArrayCamera?de:ie;if(!b.frustumCulled||b.intersectsFrustum(He)){re&&Ye.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ze);const Pe=ve.update(b),Fe=b.material;Fe.visible&&w.push(b,Pe,Fe,fe,Ye.z,null,Y)}}else if(b.isMesh||b.isLine||b.isPoints){const He=Y.isArrayCamera?de:ie;if(!b.frustumCulled||b.intersectsFrustum(He)){const Pe=ve.update(b),Fe=b.material;if(re&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ye.copy(b.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Ye.copy(Pe.boundingSphere.center)),Ye.applyMatrix4(b.matrixWorld).applyMatrix4(ze)),Array.isArray(Fe)){const Xe=Pe.groups;for(let je=0,lt=Xe.length;je<lt;je++){const Ge=Xe[je],ct=Fe[Ge.materialIndex];ct&&ct.visible&&w.push(b,Pe,ct,fe,Ye.z,Ge,Y)}}else Fe.visible&&w.push(b,Pe,Fe,fe,Ye.z,null,Y)}}}const Le=b.children;for(let He=0,Pe=Le.length;He<Pe;He++)si(Le[He],Y,fe,re)}function Ii(b,Y,fe,re){const{opaque:ae,transmissive:Le,transparent:He}=b;E.setupLightsView(fe),Re===!0&&oe.setGlobalState(A.clippingPlanes,fe),re&&Me.viewport(Q.copy(re)),ae.length>0&&Di(ae,Y,fe),Le.length>0&&Di(Le,Y,fe),He.length>0&&Di(He,Y,fe),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Mi(b,Y,fe,re){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[re.id]===void 0){const Ge=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[re.id]=new Yn(1,1,{generateMipmaps:!0,type:Ge?Xn:hi,minFilter:Zr,samples:Math.max(4,$e.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}const Le=E.state.transmissionRenderTarget[re.id],He=re.viewport||Q;Le.setSize(He.z*A.transmissionResolutionScale,He.w*A.transmissionResolutionScale);const Pe=A.getRenderTarget(),Fe=A.getActiveCubeFace(),Xe=A.getActiveMipmapLevel();A.setRenderTarget(Le),A.getClearColor(q),X=A.getClearAlpha(),X<1&&A.setClearColor(16777215,.5),A.clear(),yt&&U.render(fe);const je=A.toneMapping;A.toneMapping=wr;const lt=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),E.setupLightsView(re),Re===!0&&oe.setGlobalState(A.clippingPlanes,re),Di(b,fe,re),Ie.updateMultisampleRenderTarget(Le),Ie.updateRenderTargetMipmap(Le),et.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let ct=0,jt=Y.length;ct<jt;ct++){const Ct=Y[ct],{object:At,geometry:Mn,material:Ve,group:zn}=Ct;if(Ve.side===Jn&&At.layers.test(re.layers)){const Mt=Ve.side;Ve.side=Nn,Ve.needsUpdate=!0,D0(At,fe,re,Mn,Ve,zn),Ve.side=Mt,Ve.needsUpdate=!0,Ge=!0}}Ge===!0&&(Ie.updateMultisampleRenderTarget(Le),Ie.updateRenderTargetMipmap(Le))}A.setRenderTarget(Pe,Fe,Xe),A.setClearColor(q,X),lt!==void 0&&(re.viewport=lt),A.toneMapping=je}function Di(b,Y,fe){const re=Y.isScene===!0?Y.overrideMaterial:null;for(let ae=0,Le=b.length;ae<Le;ae++){const He=b[ae],{object:Pe,geometry:Fe,group:Xe}=He;let je=He.material;je.allowOverride===!0&&re!==null&&(je=re),Pe.layers.test(fe.layers)&&D0(Pe,Y,fe,Fe,je,Xe)}}function D0(b,Y,fe,re,ae,Le){P!==null&&ae.isNodeMaterial&&P.setObject(b,ae),b.onBeforeRender(A,Y,fe,re,ae,Le),b.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),ae.onBeforeRender(A,Y,fe,re,b,Le),ae.transparent===!0&&ae.side===Jn&&ae.forceSinglePass===!1?(ae.side=Nn,ae.needsUpdate=!0,A.renderBufferDirect(fe,Y,re,ae,b,Le),ae.side=Fs,ae.needsUpdate=!0,A.renderBufferDirect(fe,Y,re,ae,b,Le),ae.side=Jn):A.renderBufferDirect(fe,Y,re,ae,b,Le),b.onAfterRender(A,Y,fe,re,ae,Le)}function N0(b){let Y=0;for(const fe of b)fe.texture!==null&&Y++;return Y}function ro(b,Y,fe){Y.isScene!==!0&&(Y=qe);const re=Se.get(b),ae=E.state.lights,Le=E.state.shadowsArray,He=ae.state.version,Pe=me.getParameters(b,ae.state,Le,Y,fe,E.state.lightProbeGridArray),Fe=me.getProgramCacheKey(Pe);let Xe=re.programs;re.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?Y.environment:null,re.fog=Y.fog;const je=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;re.envMap=C.get(b.envMap||re.environment,je),re.envMapRotation=re.environment!==null&&b.envMap===null?Y.environmentRotation:b.envMapRotation,Xe===void 0&&(b.addEventListener("dispose",it),Xe=new Map,re.programs=Xe,re.programVariants=new Map);let lt=Xe.get(Fe);if(lt!==void 0){if(re.currentProgram===lt&&re.lightsStateVersion===He)return F0(b,Pe),lt}else Pe.uniforms=me.getUniforms(b),P!==null&&b.isNodeMaterial&&P.build(b,fe,Pe),b.onBeforeCompile(Pe,A),lt=me.acquireProgram(Pe,Fe),Xe.set(Fe,lt),re.uniforms=Pe.uniforms;const Ge=re.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ge.clippingPlanes=oe.uniform),F0(b,Pe),re.needsLights=Ix(b),re.lightsStateVersion=He,re.needsLights&&(Ge.ambientLightColor.value=ae.state.ambient,Ge.lightProbe.value=ae.state.probe,Ge.sunLights.value=ae.state.sun,Ge.sunLightShadows.value=ae.state.sunShadow,Ge.directionalLights.value=ae.state.directional,Ge.directionalLightShadows.value=ae.state.directionalShadow,Ge.spotLights.value=ae.state.spot,Ge.spotLightShadows.value=ae.state.spotShadow,Ge.rectAreaLights.value=ae.state.rectArea,Ge.ltc_1.value=ae.state.rectAreaLTC1,Ge.ltc_2.value=ae.state.rectAreaLTC2,Ge.pointLights.value=ae.state.point,Ge.pointLightShadows.value=ae.state.pointShadow,Ge.hemisphereLights.value=ae.state.hemi,Ge.sunShadowMatrix.value=ae.state.sunShadowMatrix,Ge.sunShadowCascade.value=ae.state.sunShadowCascade,Ge.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,Ge.spotLightMatrix.value=ae.state.spotLightMatrix,Ge.spotLightMap.value=ae.state.spotLightMap,Ge.pointShadowMatrix.value=ae.state.pointShadowMatrix),re.numLightProbeGrids=N0(E.state.lightProbeGridArray),re.currentProgram=lt,re.uniformsList=null,lt}function Cx(b,Y,fe,re,ae){const Le=Se.get(b),He=Le.currentProgram.id+","+re+","+ae;let Pe=Le.programVariants.get(He);return Pe===void 0?(Pe=ro(b,Y,fe),Le.programVariants.set(He,Pe)):(Le.currentProgram=Pe,Le.uniformsList=null,Le.outputColorSpace=re,Le.toneMapping=ae),Pe}function U0(b){if(b.uniformsList===null){const Y=b.currentProgram.getUniforms();b.uniformsList=tu.seqWithValue(Y.seq,b.uniforms)}return b.uniformsList}function F0(b,Y){const fe=Se.get(b);fe.outputColorSpace=Y.outputColorSpace,fe.batching=Y.batching,fe.batchingColor=Y.batchingColor,fe.instancing=Y.instancing,fe.instancingColor=Y.instancingColor,fe.instancingMorph=Y.instancingMorph,fe.skinning=Y.skinning,fe.morphTargets=Y.morphTargets,fe.morphNormals=Y.morphNormals,fe.morphColors=Y.morphColors,fe.morphTargetsCount=Y.morphTargetsCount,fe.numClippingPlanes=Y.numClippingPlanes,fe.numIntersection=Y.numClipIntersection,fe.vertexAlphas=Y.vertexAlphas,fe.vertexTangents=Y.vertexTangents,fe.toneMapping=Y.toneMapping}function Px(b,Y,fe,re,ae){Y.isScene!==!0&&(Y=qe),Ie.resetTextureUnits();const Le=Y.fog,He=re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial?Y.environment:null,Pe=B===null?A.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:ft.workingColorSpace,Fe=re.isMeshStandardMaterial||re.isMeshLambertMaterial&&!re.envMap||re.isMeshPhongMaterial&&!re.envMap,Xe=C.get(re.envMap||He,Fe),je=re.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,lt=!!fe.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),Ge=!!fe.morphAttributes.position,ct=!!fe.morphAttributes.normal,jt=!!fe.morphAttributes.color;let Ct=wr;re.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Ct=A.toneMapping);const At=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,Mn=At!==void 0?At.length:0,Ve=Se.get(re),zn=E.state.lights;if(Re===!0&&(Ce===!0||b!==Z)){const Ht=b===Z&&re.id===G;oe.setState(re,b,Ht)}let Mt=!1,ps=!1;re.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==zn.state.version||ae.isBatchedMesh&&Ve.batching===!1||!ae.isBatchedMesh&&Ve.batching===!0||ae.isBatchedMesh&&Ve.batchingColor===!0&&ae._colorsTexture===null||ae.isBatchedMesh&&Ve.batchingColor===!1&&ae._colorsTexture!==null||ae.isInstancedMesh&&Ve.instancing===!1||!ae.isInstancedMesh&&Ve.instancing===!0||ae.isSkinnedMesh&&Ve.skinning===!1||!ae.isSkinnedMesh&&Ve.skinning===!0||ae.isInstancedMesh&&Ve.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&Ve.instancingColor===!1&&ae.instanceColor!==null||ae.isInstancedMesh&&Ve.instancingMorph===!0&&ae.morphTexture===null||ae.isInstancedMesh&&Ve.instancingMorph===!1&&ae.morphTexture!==null||Ve.envMap!==Xe||re.fog===!0&&Ve.fog!==Le||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==oe.numPlanes||Ve.numIntersection!==oe.numIntersection)||Ve.vertexAlphas!==je||Ve.vertexTangents!==lt||Ve.morphTargets!==Ge||Ve.morphNormals!==ct||Ve.morphColors!==jt||Ve.morphTargetsCount!==Mn||Ve.numLightProbeGrids!==N0(E.state.lightProbeGridArray)?Mt=!0:(Ve.outputColorSpace!==Pe||Ve.toneMapping!==Ct)&&(ps=!0):(Mt=!0,Ve.__version=re.version);let Sn=Ve.currentProgram;(Mt===!0||ps===!0)&&(Sn=ps===!0?Cx(re,Y,ae,Pe,Ct):ro(re,Y,ae),P&&re.isNodeMaterial&&P.onUpdateProgram(re,Sn,Ve));let Nl=!1,Dr=!1,ms=!1;const pt=Sn.getUniforms(),pn=Ve.uniforms;if(Me.useProgram(Sn.program)&&(Nl=!0,Dr=!0,ms=!0),re.id!==G&&(G=re.id,Dr=!0),Nl||Z!==b){Me.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),pt.setValue($,"projectionMatrix",b.projectionMatrix),pt.setValue($,"viewMatrix",b.matrixWorldInverse);const ln=pt.map.cameraPosition;ln!==void 0&&ln.setValue($,Ue.setFromMatrixPosition(b.matrixWorld)),$e.logarithmicDepthBuffer&&pt.setValue($,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&pt.setValue($,"isOrthographic",b.isOrthographicCamera===!0),Z!==b&&(Z=b,Dr=!0,ms=!0)}if(Ve.needsLights&&(zn.state.sunShadowMap.length>0&&pt.setValue($,"sunShadowMap",zn.state.sunShadowMap,Ie),zn.state.directionalShadowMap.length>0&&pt.setValue($,"directionalShadowMap",zn.state.directionalShadowMap,Ie),zn.state.spotShadowMap.length>0&&pt.setValue($,"spotShadowMap",zn.state.spotShadowMap,Ie),zn.state.pointShadowMap.length>0&&pt.setValue($,"pointShadowMap",zn.state.pointShadowMap,Ie)),ae.isSkinnedMesh){pt.setOptional($,ae,"bindMatrix"),pt.setOptional($,ae,"bindMatrixInverse");const Ht=ae.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),pt.setValue($,"boneTexture",Ht.boneTexture,Ie))}ae.isBatchedMesh&&(pt.setOptional($,ae,"batchingTexture"),pt.setValue($,"batchingTexture",ae._matricesTexture,Ie),pt.setOptional($,ae,"batchingIdTexture"),pt.setValue($,"batchingIdTexture",ae._indirectTexture,Ie),pt.setOptional($,ae,"batchingColorTexture"),ae._colorsTexture!==null&&pt.setValue($,"batchingColorTexture",ae._colorsTexture,Ie));const Ni=fe.morphAttributes;if((Ni.position!==void 0||Ni.normal!==void 0||Ni.color!==void 0)&&he.update(ae,fe,Sn),(Dr||Ve.receiveShadow!==ae.receiveShadow)&&(Ve.receiveShadow=ae.receiveShadow,pt.setValue($,"receiveShadow",ae.receiveShadow)),(re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial)&&re.envMap===null&&Y.environment!==null&&(pn.envMapIntensity.value=Y.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=E3()),Dr){if(pt.setValue($,"toneMappingExposure",A.toneMappingExposure),Ve.needsLights&&Lx(pn,ms),Le&&re.fog===!0&&W.refreshFogUniforms(pn,Le),W.refreshMaterialUniforms(pn,re,ce,j,E.state.transmissionRenderTarget[b.id]),Ve.needsLights&&Ve.numLightProbeGrids>0){const Ht=u;let ln=0;for(const fr of E.state.lightProbeGridArray)fr.texture!==null&&(Ht.textures[ln]=fr.texture,Ht.min[ln]=fr.boundingBox.min,Ht.max[ln]=fr.boundingBox.max,Ht.resolution[ln]=fr.resolution,ln++);for(const fr in Ht)Ht[fr].length=ln;pn.probesSH.value=Ht.textures,pn.probesMin.value=Ht.min,pn.probesMax.value=Ht.max,pn.probesResolution.value=Ht.resolution}tu.upload($,U0(Ve),pn,Ie)}if(re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(tu.upload($,U0(Ve),pn,Ie),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&pt.setValue($,"center",ae.center),pt.setValue($,"modelViewMatrix",ae.modelViewMatrix),pt.setValue($,"normalMatrix",ae.normalMatrix),pt.setValue($,"modelMatrix",ae.matrixWorld),re.uniformsGroups!==void 0){const Ht=re.uniformsGroups;for(let ln=0,fr=Ht.length;ln<fr;ln++){const z0=Ht[ln];le.update(z0,Sn),le.bind(z0,Sn)}}return Sn}function Lx(b,Y){b.ambientLightColor.needsUpdate=Y,b.lightProbe.needsUpdate=Y,b.sunLights.needsUpdate=Y,b.sunLightShadows.needsUpdate=Y,b.directionalLights.needsUpdate=Y,b.directionalLightShadows.needsUpdate=Y,b.pointLights.needsUpdate=Y,b.pointLightShadows.needsUpdate=Y,b.spotLights.needsUpdate=Y,b.spotLightShadows.needsUpdate=Y,b.rectAreaLights.needsUpdate=Y,b.hemisphereLights.needsUpdate=Y}function Ix(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(b,Y,fe){const re=Se.get(b);re.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),Se.get(b.texture).__webglTexture=Y,Se.get(b.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:fe,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,Y){const fe=Se.get(b);fe.__webglFramebuffer=Y,fe.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(b,Y=0,fe=0){B=b,k=Y,L=fe;let re=null,ae=!1,Le=!1;if(b){const Pe=Se.get(b);if(Pe.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer($.FRAMEBUFFER,Pe.__webglFramebuffer),Q.copy(b.viewport),ge.copy(b.scissor),xe=b.scissorTest,Me.viewport(Q),Me.scissor(ge),Me.setScissorTest(xe),G=-1;return}else if(Pe.__webglFramebuffer===void 0)Ie.setupRenderTarget(b);else if(Pe.__hasExternalTextures)Ie.rebindTextures(b,Se.get(b.texture).__webglTexture,Se.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const je=b.depthTexture;if(Pe.__boundDepthTexture!==je){if(je!==null&&Se.has(je)&&(b.width!==je.image.width||b.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ie.setupDepthRenderbuffer(b)}}const Fe=b.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Le=!0);const Xe=Se.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Xe[Y])?re=Xe[Y][fe]:re=Xe[Y],ae=!0):b.samples>0&&Ie.useMultisampledRTT(b)===!1?re=Se.get(b).__webglMultisampledFramebuffer:Array.isArray(Xe)?re=Xe[fe]:re=Xe,Q.copy(b.viewport),ge.copy(b.scissor),xe=b.scissorTest}else Q.copy(F).multiplyScalar(ce).floor(),ge.copy(z).multiplyScalar(ce).floor(),xe=ne;if(fe!==0&&(re=O),Me.bindFramebuffer($.FRAMEBUFFER,re)&&Me.drawBuffers(b,re),Me.viewport(Q),Me.scissor(ge),Me.setScissorTest(xe),ae){const Pe=Se.get(b.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Pe.__webglTexture,fe)}else if(Le){const Pe=Y;for(let Fe=0;Fe<b.textures.length;Fe++){const Xe=Se.get(b.textures[Fe]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+Fe,Xe.__webglTexture,fe,Pe)}}else if(b!==null&&fe!==0){const Pe=Se.get(b.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Pe.__webglTexture,fe)}G=-1};function O0(b){const Y=Se.get(b);return(Y.__readFormat!==b.format||Y.__readType!==b.type)&&(Y.__readFormat=b.format,Y.__readType=b.type,Y.__formatReadable=$e.textureFormatReadable(b.format),Y.__typeReadable=$e.textureTypeReadable(b.type)),Y}this.readRenderTargetPixels=function(b,Y,fe,re,ae,Le,He,Pe=0){if(!(b&&b.isWebGLRenderTarget)){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Se.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&He!==void 0&&(Fe=Fe[He],Array.isArray(Fe)&&(Fe=Fe[0])),Fe){Me.bindFramebuffer($.FRAMEBUFFER,Fe);try{const Xe=b.textures[Pe],je=Xe.format,lt=Xe.type;b.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Pe);const Ge=O0(Xe);if(Ge.__formatReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ge.__typeReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=b.width-re&&fe>=0&&fe<=b.height-ae&&$.readPixels(Y,fe,re,ae,be.convert(je),be.convert(lt),Le)}finally{const Xe=B!==null?Se.get(B).__webglFramebuffer:null;Me.bindFramebuffer($.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(b,Y,fe,re,ae,Le,He,Pe=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Se.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&He!==void 0&&(Fe=Fe[He],Array.isArray(Fe)&&(Fe=Fe[0])),Fe)if(Y>=0&&Y<=b.width-re&&fe>=0&&fe<=b.height-ae){Me.bindFramebuffer($.FRAMEBUFFER,Fe);const Xe=b.textures[Pe],je=Xe.format,lt=Xe.type;b.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Pe);const Ge=O0(Xe);if(Ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ct=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,ct),$.bufferData($.PIXEL_PACK_BUFFER,Le.byteLength,$.STREAM_READ),$.readPixels(Y,fe,re,ae,be.convert(je),be.convert(lt),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null);const jt=B!==null?Se.get(B).__webglFramebuffer:null;Me.bindFramebuffer($.FRAMEBUFFER,jt);const Ct=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await HS($,Ct,4),$.bindBuffer($.PIXEL_PACK_BUFFER,ct),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,Le),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(ct),$.deleteSync(Ct),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,Y=null,fe=0){const re=Math.pow(2,-fe),ae=Math.floor(b.image.width*re),Le=Math.floor(b.image.height*re),He=Y!==null?Y.x:0,Pe=Y!==null?Y.y:0;Ie.setTexture2D(b,0),$.copyTexSubImage2D($.TEXTURE_2D,fe,0,0,He,Pe,ae,Le),Me.unbindTexture()},this.copyTextureToTexture=function(b,Y,fe=null,re=null,ae=0,Le=0){let He,Pe,Fe,Xe,je,lt,Ge,ct,jt;const Ct=b.isCompressedTexture?b.mipmaps[Le]:b.image;if(fe!==null)He=fe.max.x-fe.min.x,Pe=fe.max.y-fe.min.y,Fe=fe.isBox3?fe.max.z-fe.min.z:1,Xe=fe.min.x,je=fe.min.y,lt=fe.isBox3?fe.min.z:0;else{const pt=Math.pow(2,-ae);He=Math.floor(Ct.width*pt),Pe=Math.floor(Ct.height*pt),b.isDataArrayTexture?Fe=Ct.depth:b.isData3DTexture?Fe=Math.floor(Ct.depth*pt):Fe=1,Xe=0,je=0,lt=0}re!==null?(Ge=re.x,ct=re.y,jt=re.z):(Ge=0,ct=0,jt=0);const At=be.convert(Y.format),Mn=be.convert(Y.type);let Ve;Y.isData3DTexture?(Ie.setTexture3D(Y,0),Ve=$.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Ie.setTexture2DArray(Y,0),Ve=$.TEXTURE_2D_ARRAY):(Ie.setTexture2D(Y,0),Ve=$.TEXTURE_2D),Me.activeTexture($.TEXTURE0),Me.pixelStorei($.UNPACK_FLIP_Y_WEBGL,Y.flipY),Me.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),Me.pixelStorei($.UNPACK_ALIGNMENT,Y.unpackAlignment);const zn=Me.getParameter($.UNPACK_ROW_LENGTH),Mt=Me.getParameter($.UNPACK_IMAGE_HEIGHT),ps=Me.getParameter($.UNPACK_SKIP_PIXELS),Sn=Me.getParameter($.UNPACK_SKIP_ROWS),Nl=Me.getParameter($.UNPACK_SKIP_IMAGES);Me.pixelStorei($.UNPACK_ROW_LENGTH,Ct.width),Me.pixelStorei($.UNPACK_IMAGE_HEIGHT,Ct.height),Me.pixelStorei($.UNPACK_SKIP_PIXELS,Xe),Me.pixelStorei($.UNPACK_SKIP_ROWS,je),Me.pixelStorei($.UNPACK_SKIP_IMAGES,lt);const Dr=b.isDataArrayTexture||b.isData3DTexture,ms=Y.isDataArrayTexture||Y.isData3DTexture;if(b.isDepthTexture){const pt=Se.get(b),pn=Se.get(Y),Ni=Se.get(pt.__renderTarget),Ht=Se.get(pn.__renderTarget);Me.bindFramebuffer($.READ_FRAMEBUFFER,Ni.__webglFramebuffer),Me.bindFramebuffer($.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let ln=0;ln<Fe;ln++)Dr&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Se.get(b).__webglTexture,ae,lt+ln),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Se.get(Y).__webglTexture,Le,jt+ln)),$.blitFramebuffer(Xe,je,Xe+He,je+Pe,Ge,ct,Ge+He,ct+Pe,$.DEPTH_BUFFER_BIT,$.NEAREST);Me.bindFramebuffer($.READ_FRAMEBUFFER,null),Me.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(ae!==0||b.isRenderTargetTexture||Se.has(b)){const pt=Se.get(b),pn=Se.get(Y);Me.bindFramebuffer($.READ_FRAMEBUFFER,N),Me.bindFramebuffer($.DRAW_FRAMEBUFFER,V);for(let Ni=0;Ni<Fe;Ni++)Dr?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,pt.__webglTexture,ae,lt+Ni):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,pt.__webglTexture,ae),ms?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,pn.__webglTexture,Le,jt+Ni):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,pn.__webglTexture,Le),ae!==0?$.blitFramebuffer(Xe,je,Xe+He,je+Pe,Ge,ct,Ge+He,ct+Pe,$.COLOR_BUFFER_BIT,$.NEAREST):ms?$.copyTexSubImage3D(Ve,Le,Ge,ct,jt+Ni,Xe,je,He,Pe):$.copyTexSubImage2D(Ve,Le,Ge,ct,Xe,je,He,Pe);Me.bindFramebuffer($.READ_FRAMEBUFFER,null),Me.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else ms?b.isDataTexture||b.isData3DTexture?$.texSubImage3D(Ve,Le,Ge,ct,jt,He,Pe,Fe,At,Mn,Ct.data):Y.isCompressedArrayTexture?$.compressedTexSubImage3D(Ve,Le,Ge,ct,jt,He,Pe,Fe,At,Ct.data):$.texSubImage3D(Ve,Le,Ge,ct,jt,He,Pe,Fe,At,Mn,Ct):b.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Le,Ge,ct,He,Pe,At,Mn,Ct.data):b.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Le,Ge,ct,Ct.width,Ct.height,At,Ct.data):$.texSubImage2D($.TEXTURE_2D,Le,Ge,ct,He,Pe,At,Mn,Ct);Me.pixelStorei($.UNPACK_ROW_LENGTH,zn),Me.pixelStorei($.UNPACK_IMAGE_HEIGHT,Mt),Me.pixelStorei($.UNPACK_SKIP_PIXELS,ps),Me.pixelStorei($.UNPACK_SKIP_ROWS,Sn),Me.pixelStorei($.UNPACK_SKIP_IMAGES,Nl),Le===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&$.generateMipmap(Ve),Me.unbindTexture()},this.initRenderTarget=function(b){Se.get(b).__webglFramebuffer===void 0&&Ie.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ie.setTextureCube(b,0):b.isData3DTexture?Ie.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ie.setTexture2DArray(b,0):Ie.setTexture2D(b,0),Me.unbindTexture()},this.resetState=function(){k=0,L=0,B=null,Me.reset(),H.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}}const nu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class no{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const b3=new E0(-1,1,1,-1,0,1);class A3 extends Bt{constructor(){super(),this.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new nt([0,2,0,0,2,0],2))}}const R3=new A3;class b0{constructor(e){this._mesh=new at(R3,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,b3)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Tx extends no{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof hn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=El.clone(e.uniforms),this.material=new hn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new b0(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class tv extends no{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class C3 extends no{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class P3{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new We);this._width=i.width,this._height=i.height,t=new Yn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Xn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Tx(nu),this.copyPass.material.blending=Ps,this.timer=new Pw}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}tv!==void 0&&(a instanceof tv?i=!0:a instanceof C3&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new We);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class L3 extends no{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ze}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}}const I3={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ze(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Qa extends no{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new We(e.x,e.y):new We(256,256),this.clearColor=new Ze(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Yn(s,a,{type:Xn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const d=new Yn(s,a,{type:Xn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new Yn(s,a,{type:Xn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),a=Math.round(a/2)}const o=I3;this.highPassUniforms=El.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new hn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new We(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=El.clone(nu.uniforms),this.blendMaterial=new hn({uniforms:this.copyUniforms,vertexShader:nu.vertexShader,fragmentShader:nu.fragmentShader,premultipliedAlpha:!0,blending:Wn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ze,this._oldClearAlpha=1,this._basic=new lr,this._fsQuad=new b0(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new We(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Qa.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Qa.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);const r=[],s=[];for(let a=1;a<e;a+=2){const o=t[a],l=a+1<e?t[a+1]:0,c=o+l;r.push((a*o+(a+1)*l)/c),s.push(c)}return new hn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new We(.5,.5)},direction:{value:new We(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new hn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Qa.BlurDirectionX=new We(1,0);Qa.BlurDirectionY=new We(0,1);const Rc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class D3 extends no{constructor(){super(),this.isOutputPass=!0,this.uniforms=El.clone(Rc.uniforms),this.material=new ux({name:Rc.name,uniforms:this.uniforms,vertexShader:Rc.vertexShader,fragmentShader:Rc.fragmentShader}),this._fsQuad=new b0(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ft.getTransfer(this._outputColorSpace)===wt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===s0?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===a0?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===o0?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===nf?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===c0?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===u0?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===l0&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const N3=110,ut=n=>N3*Math.pow(2,n/12),To=[[-12,0,3,7],[-16,-4,3,8],[-14,-2,2,5],[-17,-5,2,7]],U3=[[12,15,19,24],[8,12,15,20],[10,14,17,22],[7,11,14,19]],tt=-99,F3=[[19,tt,tt,24,tt,22,19,tt,15,tt,tt,tt,17,tt,19,tt],[20,tt,tt,24,tt,20,17,tt,15,tt,tt,12,tt,tt,tt,tt],[17,tt,tt,22,tt,20,17,tt,14,tt,tt,tt,15,tt,17,tt],[19,tt,tt,14,tt,tt,11,tt,14,tt,tt,tt,tt,tt,tt,tt]];function O3(n){const{ctx:e,out:t}=n.audio,i=e.createGain();i.gain.value=.9;const r=e.createDynamicsCompressor();r.threshold.value=-14,r.knee.value=10,r.ratio.value=8,r.attack.value=.004,r.release.value=.22,r.connect(t),i.connect(r);let s=i;const a=Math.floor(e.sampleRate*2.2),o=e.createBuffer(2,a,e.sampleRate);for(let q=0;q<2;q+=1){const X=o.getChannelData(q);for(let D=0;D<a;D+=1)X[D]=(Math.random()*2-1)*Math.pow(1-D/a,3.4)}const l=e.createConvolver();l.buffer=o;const c=e.createGain();c.gain.value=.26,l.connect(c).connect(r);const h=e.createBuffer(1,e.sampleRate*2,e.sampleRate),d=h.getChannelData(0);for(let q=0;q<d.length;q+=1)d[q]=Math.random()*2-1;const f=(q,X,D,j)=>{const ce=e.createBufferSource();ce.buffer=h,ce.loop=!0;const ye=e.createBiquadFilter();ye.type=q,ye.frequency.value=X,ye.Q.value=D;const Oe=e.createGain();return Oe.gain.value=0,ce.connect(ye).connect(Oe).connect(i),j&&Oe.connect(l),ce.start(0,Math.random()),{filter:ye,gain:Oe}},m=f("bandpass",480,.8,!0),v=f("bandpass",900,5,!0),M=f("lowpass",95,.7,!1),y=f("bandpass",520,.5,!1),p=f("bandpass",2350,22,!0),g=e.createBiquadFilter();g.type="lowpass",g.frequency.value=340;const x=e.createGain();x.gain.value=0,g.connect(x).connect(i),x.connect(l);const u=To[0].map(q=>[-6,5].map(X=>{const D=e.createOscillator();return D.type="sawtooth",D.frequency.value=ut(q),D.detune.value=X,D.connect(g),D.start(),D})),w=e.createOscillator();w.type="triangle";const E=e.createGain();E.gain.value=0,w.connect(E).connect(i),w.start();const _=(q,X,D,j,ce,ye,Oe=!1,F=.008)=>{const z=e.createOscillator(),ne=e.createGain();z.type=q,z.frequency.setValueAtTime(X,j),D!==X&&z.frequency.exponentialRampToValueAtTime(Math.max(20,D),j+ce),ne.gain.setValueAtTime(1e-4,j),ne.gain.exponentialRampToValueAtTime(ye,j+F),ne.gain.exponentialRampToValueAtTime(1e-4,j+ce),z.connect(ne).connect(s),Oe&&ne.connect(l),z.start(j),z.stop(j+ce+.05)},S=(q,X,D,j,ce,ye,Oe=!1,F=.01,z=.8)=>{const ne=e.createBufferSource();ne.buffer=h,ne.loop=!0;const ie=e.createBiquadFilter();ie.type=q,ie.Q.value=z,ie.frequency.setValueAtTime(X,j),D!==X&&ie.frequency.exponentialRampToValueAtTime(D,j+ce);const de=e.createGain();de.gain.setValueAtTime(1e-4,j),de.gain.exponentialRampToValueAtTime(ye,j+F),de.gain.exponentialRampToValueAtTime(1e-4,j+ce),ne.connect(ie).connect(de).connect(s),Oe&&de.connect(l),ne.start(j,Math.random()),ne.stop(j+ce+.05)},R=(q,X,D,j)=>{for(const[ce,ye]of[[1,1],[2.76,.6],[5.4,.35],[8.9,.18]])_("sine",X*ce,X*ce,q,j/Math.sqrt(ce),D*ye,!0,.002)},A=(q,X)=>{for(const D of[19,22,26,31])_("triangle",ut(D)*.97,ut(D),q,X,.05,!0,.12),_("sawtooth",ut(D)*.97,ut(D)*1.004,q,X,.012,!0,.12);S("bandpass",2600,2400,q,X,.07,!0,.08,1.5)};let I=0,P=0,O=0,N=0,V=0,k=0,L=0,B=0,G=0,Z=0,Q=0,ge=0;const xe=(q,X,D,j)=>{for(const[ce,ye]of[[1,1],[2.01,.35],[3.02,.12]]){const Oe=e.createOscillator(),F=e.createGain();Oe.type="triangle",Oe.frequency.setValueAtTime(X*ce*.7,q),Oe.frequency.exponentialRampToValueAtTime(X*ce*1.3,q+D*.25),Oe.frequency.setTargetAtTime(X*ce*.92,q+D*.55,D*.2),F.gain.setValueAtTime(1e-4,q),F.gain.exponentialRampToValueAtTime(j*ye,q+D*.2),F.gain.exponentialRampToValueAtTime(1e-4,q+D),Oe.connect(F).connect(l),F.connect(s),Oe.start(q),Oe.stop(q+D+.05)}};return{update(q,X){I+=q;const D=e.currentTime,j=Math.min(1,X.speed/25);if(m.filter.frequency.setTargetAtTime(420+Math.sin(I*.23)*140+X.gust*500,D,.3),m.gain.gain.setTargetAtTime(.05+j*.09+X.gust*.24+X.storm*.09,D,.25),v.filter.frequency.setTargetAtTime(620+Math.sin(I*.9)*120+X.gust*420,D,.2),v.gain.gain.setTargetAtTime(.02+X.gust*.26+X.storm*.05,D,.25),M.gain.gain.setTargetAtTime(j*.5,D,.3),y.gain.gain.setTargetAtTime(Math.max(X.cab*.09*(.4+X.pressure),X.fire*.24),D,.3),g.frequency.setTargetAtTime(300+X.hope*900,D,1),x.gain.setTargetAtTime(.028+X.hope*.016,D,1.2),p.filter.frequency.setTargetAtTime(2100+Math.sin(I*7)*160+X.speed*40,D,.1),p.gain.gain.setTargetAtTime(X.brakes*.5,D,.35),O<D-.5&&(O=D),V<D-.5&&(V=D),k<D-1&&(k=D),Z<D-.5&&(Z=D),X.speed>.6){for(;O<D+.12;){const ce=N%4===0?1:.62;S("bandpass",560,210,O,.15,(.05+.13*X.pressure)*ce*(.5+.5*X.cab),!1,.012,.9),N+=1,O+=Math.max(.085,2.9/X.speed)}for(;V<D+.12;){const ce=X.bridge?150:92;for(const ye of[0,.075,.21,.285])_("sine",ce,48,V+ye,.07,.11*Math.min(1,j*1.6),X.bridge,.003);V+=13/X.speed}}else O=D+.1,V=D+.1;for(;k<D+.15;){const ce=L%16;ce===0&&(P=L/16%To.length,u.forEach((z,ne)=>z.forEach(ie=>ie.frequency.setTargetAtTime(ut(To[P][ne]),k,.9))));const ye=1-Math.min(1,X.danger*1.3),Oe=X.hope>.9||X.hope>.5&&ce%8<6||X.hope>.2&&ce%8===0||ce===0,F=F3[P][ce];if(F!==tt&&Oe&&ye>.1)_("triangle",ut(F),ut(F),k,2.1,.052*ye,!0,.03),_("sine",ut(F+12),ut(F+12),k,.9,.014*ye,!0,.004);else if(Math.random()<.08+X.hope*.2){const z=ut(U3[P][Math.floor(Math.random()*4)]);_("sine",z,z,k,1.7,.022,!0,.02)}if(ce%4===0&&X.hope>.5){const z=ut(To[P][ce%8===0?0:1]-(ce%8===0?0:12));_("sine",z,z,k,1.6,.1*X.hope,!1,.04)}L+=1,k+=.5}for(B<D&&(B=D+.55+X.pressure*3,X.pressure<.24&&X.speed>1&&(_("sine",1180,1180,D,.5,.05,!0,.002),_("sine",1770,1770,D,.25,.02,!0,.002))),G>D&&Math.random()<q*16&&S("bandpass",520+Math.random()*900,480+Math.random()*700,D,.35+Math.random()*.5,.1,!0,.09,7),Q<D-.5&&(Q=D);Q<D+.12;){if(X.danger>.05&&(ge%8===0||ge%8===3||ge%8===6?(_("sine",104,46,Q,.26,.3*X.danger),S("lowpass",420,120,Q,.1,.16*X.danger)):X.danger>.5&&S("highpass",5200,4200,Q,.05,.03*X.danger,!1,.002),ge%16===0)){const ye=ut(To[P][1]-12);_("sawtooth",ye,ye,Q,1.5,.035*X.danger,!0,.05)}ge+=1,Q+=.23-X.danger*.03}for(;Z<D+.1;){const ce=Math.max(X.cab*.6,X.fire);ce>.05&&S("highpass",1800+Math.random()*2600,1800,Z,.04,ce*(.05+Math.random()*.12),!1,.002),Z+=.05+Math.random()*.2}},work(q){const X=e.currentTime;E.gain.setTargetAtTime(q>0?.05:0,X,.04),w.frequency.setTargetAtTime(ut(12)*(1+q),X,.05)},play(q,X=0){const D=e.currentTime+.004;if(Math.abs(X)>.05){const j=e.createStereoPanner();j.pan.value=Math.max(-.85,Math.min(.85,X)),j.connect(i),s=j}else s=i;switch(q){case"scoop":S("bandpass",1400,3200,D,.2,.16,!1,.03,1.2);break;case"fed":S("lowpass",1100,240,D,.5,.42,!1,.02),_("sine",86,44,D,.3,.32),R(D,420,.03,.25);break;case"nofire":case"noflash":_("triangle",150,120,D,.12,.1),S("highpass",3e3,1800,D,.1,.06);break;case"swing":S("bandpass",500,2100,D,.2,.26,!1,.07,1.4);break;case"filled":[0,7,12].forEach((j,ce)=>_("triangle",ut(j+12),ut(j+12),D+ce*.06,.8,.07,!0));break;case"flash":S("bandpass",420,2600,D,.55,.5,!0,.02,.6),_("sine",160,52,D,.4,.34),[12,19,24].forEach(j=>_("triangle",ut(j),ut(j),D,.9,.06,!0));break;case"red":S("highpass",2200,4600,D,.9,.12,!0,.1),_("sawtooth",220,330,D,.5,.05,!0,.1);break;case"coalfall":_("sine",1300,320,D,.85,.035,!0,.05),_("sine",140,60,D+.88,.14,.12);break;case"singed":S("highpass",1800,4200,D,.35,.18),_("sine",140,70,D,.16,.18);break;case"bitten":_("sine",150,42,D,.34,.5),S("bandpass",1500,300,D,.3,.4,!0,.006),_("sawtooth",120,64,D,.35,.16);break;case"robbed":S("bandpass",1800,420,D,.4,.34,!0),[12,8,3].forEach((j,ce)=>_("triangle",ut(j),ut(j-.3),D+ce*.09,.5,.08,!0));break;case"cleared":S("bandpass",900,2600,D,.22,.2,!1,.04),_("triangle",ut(19),ut(24),D,.25,.06,!0);break;case"howl":xe(D,330,2.1,.13),xe(D+.8,392,1.9,.08);break;case"oldhowl":xe(D,165,3.2,.24),xe(D+.5,196,3,.14),xe(D+1.3,131,2.8,.16);break;case"aboard":_("sine",110,50,D,.18,.28),S("lowpass",700,180,D,.16,.24,!0);break;case"oldaboard":_("sine",82,28,D,.8,.7),S("lowpass",900,90,D,.6,.6,!0),R(D,120,.12,1.2);break;case"crouch":_("sawtooth",74,108,D,.42,.17,!1,.1),S("bandpass",260,620,D,.42,.2,!1,.12,3);break;case"dive":_("triangle",1250,620,D,.5,.11,!0,.03),_("triangle",1480,700,D+.16,.6,.1,!0,.03);break;case"struck":R(D,360,.16,.5),S("highpass",2400,5200,D,.4,.34,!0,.002),_("sine",170,46,D,.22,.5);break;case"oldstruck":R(D,230,.2,.9),S("bandpass",1700,420,D,.3,.44,!0,.002),_("sine",120,34,D,.4,.6);break;case"oldgone":xe(D,150,2.6,.2),S("highpass",1800,6200,D,1.6,.42,!0,.004),_("sine",100,26,D,1.1,.75),[0,7,12,16,19,24].forEach((j,ce)=>_("triangle",ut(j),ut(j),D+.5+ce*.12,2.2,.11,!0));break;case"owldown":S("highpass",3200,6e3,D,.3,.26,!0,.002),[12,16,19].forEach((j,ce)=>_("triangle",ut(j),ut(j),D+.04+ce*.05,.6,.08,!0));break;case"packgone":xe(D,300,2.4,.06),xe(D+.6,262,2.4,.05);break;case"valve":S("highpass",2600,5200,D,1.5,.14,!0,.05);break;case"step":S("lowpass",480+Math.random()*200,160,D,.07,.13,!1,.004);break;case"jump":S("bandpass",420,1100,D,.16,.13,!1,.02);break;case"land":_("sine",120,52,D,.14,.3),S("lowpass",520,140,D,.12,.26);break;case"mantle":S("bandpass",700,300,D,.22,.2),_("triangle",190,90,D,.16,.14);break;case"gustwarn":S("bandpass",380,1300,D,1.5,.16,!0,1.1,4);break;case"gust":S("bandpass",1300,420,D,1.3,.3,!0,.08,1.2);break;case"beamwarn":for(const j of[0,.17,.34])R(D+j,880,.07,.3);break;case"dodged":S("bandpass",2200,380,D,.32,.28,!0,.03);break;case"beamhit":_("sine",130,38,D,.45,.6),S("lowpass",900,130,D,.4,.6,!0),R(D,210,.09,.6);break;case"flarewarn":S("lowpass",160,900,D,1.1,.3,!1,.9);break;case"flare":S("bandpass",900,300,D,1.3,.55,!0,.05,.5),_("sine",70,40,D,.9,.35);break;case"burnt":S("highpass",1600,4200,D,.5,.22),_("sawtooth",180,70,D,.3,.14);break;case"lit":S("lowpass",900,200,D,.6,.3,!0,.03),[0,4,7,12].forEach((j,ce)=>_("triangle",ut(j+12),ut(j+12),D+.05+ce*.09,1.7,.09,!0));break;case"blown":S("bandpass",1500,300,D,.5,.24,!0),[10,7,3].forEach((j,ce)=>_("triangle",ut(j+12),ut(j+11.8),D+ce*.13,.7,.08,!0));break;case"uncoupled":R(D,160,.26,1.6),_("sine",90,34,D,.7,.6),S("highpass",2400,5200,D+.1,1.4,.18,!0,.04),[0,7,12,16].forEach((j,ce)=>_("triangle",ut(j),ut(j),D+.35+ce*.12,2,.1,!0));break;case"whistle":A(D,.55),A(D+.75,1.3);break;case"slip":S("bandpass",900,2600,D,.9,.3,!0,.3),_("sine",420,90,D,.9,.12,!0);break;case"win":A(D,1),G=D+7;for(const j of[.2,.75,1.3])R(D+j,740,.1,1.1);[0,4,7,12,16,19,24].forEach((j,ce)=>_("triangle",ut(j),ut(j),D+.4+ce*.16,2.6,.12,!0));break;case"lose":[7,3,0,-5].forEach((j,ce)=>_("triangle",ut(j),ut(j-.4),D+ce*.32,1.7,.15,!0,.03));break}s=i}}}const Fa=1.55,nv=1.62,Fu=3.3,Ko=9.6,op=3,Nt=3.9,Cn=13,A0=1.3,Ou=10.8,z3=["mail","dining","timber","sleeper","tank","guard","burning"],k3={mail:1.55,dining:1.55,timber:1.3,sleeper:1.55,tank:.98,guard:1.55,burning:1.5},B3={mail:Nt,dining:Nt,timber:2.75,sleeper:Nt,tank:3.55,guard:Nt,burning:Nt},Tt=z3.map((n,e)=>{const t=Ou+e*(Cn+A0);return{kind:n,z0:t,z1:t+Cn,half:k3[n],top:B3[n]}}),Dn=Tt[5],zt=Tt[6],ha=zt.z1,bx=[{x0:-1.15,x1:-.35,z0:Tt[0].z0+4,z1:Tt[0].z0+4.8,top:Nt+.55},{x0:.35,x1:1.15,z0:Tt[0].z0+8.4,z1:Tt[0].z0+9.2,top:Nt+.55},{x0:-.7,x1:.7,z0:Tt[1].z0+1.6,z1:Tt[1].z1-1.6,top:Nt+.34},{x0:-1.5,x1:.55,z0:Tt[3].z0+7.6,z1:Tt[3].z0+8.7,top:Nt+.72},{x0:-.85,x1:.85,z0:Dn.z0+5.2,z1:Dn.z0+7.4,top:Nt+.85}],tn=[{x:1.12,y:Nt-.05,z:Tt[1].z0+.8,car:1},{x:-1.12,y:Nt-.05,z:Tt[3].z0+3.2,car:3},{x:1.12,y:Nt-.05,z:Dn.z0+2.4,car:5}],Bi={x:-.55,z:Dn.z1-.35};function Zn(n,e,t){if(e<Ko){if(Math.abs(n)>1.45)return null;if(e<Fu)return Fa;const a=Math.min(1,Math.max(0,(e-Fu-.3)/2.6));return Fa+a*a*(3-2*a)*(op-Fa)}const i=Math.floor((e-Ou)/(Cn+A0));if(i<0||i>=Tt.length)return null;const r=Tt[i];if(e<r.z0||e>r.z1||Math.abs(n)>r.half||r.kind==="burning"&&!t)return null;let s=r.top-(r.kind==="timber"?0:.14*(n/r.half)*(n/r.half));for(const a of bx)n>=a.x0&&n<=a.x1&&e>=a.z0&&e<=a.z1&&(s=Math.max(s,a.top));return s}const gi=2700,cf=190,In=6400,un=5.3;function H3(n,e){const t=[];let i=620;for(;i<In-420;){if(!(i>gi-130&&i<gi+cf+90))if(i>1500&&n()<.3){for(let a=0;a<5;a+=1)t.push({at:i+a*9,kind:"shed"});i+=45}else t.push({at:i,kind:"gantry"});const s=Math.min(1,i/In);i+=(225-s*90+n()*90)*e}for(let r=0;r<4;r+=1)t.push({at:gi+20+r*50,kind:"portal"});return t.sort((r,s)=>r.at-s.at)}const Pt=n=>(Math.random()-.5)*n;class G3{constructor(e,t,i){this.glow=e,this.smoke=t,this.plenty=i}run(e,t,i,r){const{glow:s,smoke:a,plenty:o}=this,l=t.speed,c=.3+t.pressure*.7,h=t.gust*t.gustSide,d=f=>Math.random()<e*f;if(d(46*o)&&a.emit({x:Pt(.4),y:5.3,z:-8.9,vx:Pt(.8)+h*4,vy:7.5+Math.random()*3+c*2,vz:l*.35+Math.random()*3,life:2.4+Math.random()*1.2,size:1,grow:2.6,r:.16+c*.1,g:.13+c*.05,b:.15,alpha:.42}),d(40*c)&&s.emit({x:Pt(.5),y:5.3,z:-8.9,vx:Pt(2.4)+h*5,vy:5+Math.random()*6,vz:l*.45+Math.random()*7,life:1.6+Math.random()*1.8,size:.07+Math.random()*.07,r:2.6,g:.9+Math.random()*.5,b:.2,lift:-2.2,drag:.15}),l>1&&d(16*o)&&a.emit({x:(Math.random()<.5?-1:1)*1.5,y:.8,z:-8.6,vx:Pt(3),vy:1+Math.random(),vz:l*.5,life:1.1,size:.5,grow:2,r:.6,g:.66,b:.78,alpha:.3}),l>3&&d(34*o)){const f=Math.random()<.5?-1:1,m=Math.random()<.4?-10.5:Math.random()*92;a.emit({x:f*1.7,y:.25,z:m,vx:f*(2+Math.random()*3),vy:1+Math.random()*1.6,vz:l*.6,life:1.2,size:.5,grow:1.5,r:.6,g:.68,b:.85,alpha:.22,lift:-1.5})}d(6)&&a.emit({x:.4,y:5,z:Dn.z0+6.3,vx:0,vy:1.6,vz:l*.4,life:1.6,size:.3,grow:1,r:.3,g:.32,b:.38,alpha:.3}),d(9*c)&&s.emit({x:Pt(.4),y:1.95,z:1.25,vx:Pt(1),vy:.6+Math.random(),vz:1+Math.random()*1.6,life:.8,size:.05,r:2.6,g:1,b:.25,lift:.6}),i<300&&this.wagon(e,t,i,l,h),r&&l>2&&d(120*o)&&s.emit({x:Math.random()<.5?-.8:.8,y:.3,z:Math.random()*90,vx:Pt(3),vy:1+Math.random()*2,vz:3+Math.random()*4,life:.5,size:.07,r:2.6,g:1.5,b:.5,lift:-7})}wagon(e,t,i,r,s){const{glow:a,smoke:o,plenty:l}=this,c=(h,d)=>{for(let f=h*e+Math.random();f>=1;f-=1)d()};c((230+(t.flare>0?150:0))*l,()=>a.emit({x:Pt(2.5),y:2.6+Math.random()*1.5,z:zt.z0+.3+Math.random()*12.4+i,vx:Pt(.9)+s*3,vy:3+Math.random()*3.2,vz:2.5+Math.random()*4,life:.5+Math.random()*.55,size:.65+Math.random()*.75,grow:-.6,r:.85,g:.2+Math.random()*.12,b:.03})),c(34*l,()=>a.emit({x:Pt(2.4),y:4,z:zt.z0+Math.random()*12+i,vx:Pt(4),vy:4+Math.random()*6,vz:6+Math.random()*9,life:1.8,size:.1,r:2.6,g:1,b:.2,lift:-2})),c(20*l,()=>o.emit({x:Pt(2),y:5.4,z:zt.z0+2+Math.random()*10+i,vx:Pt(1),vy:5+Math.random()*2,vz:r*.45,life:2.6,size:1.4,grow:2.4,r:.2,g:.09,b:.06,alpha:.4})),t.flare>0&&c(260*l,()=>a.emit({x:Pt(2.6),y:4.9+Math.random()*.9,z:zt.z0+.4,vx:Pt(2),vy:.4+Math.random(),vz:-7-Math.random()*5,life:.42,size:.9,r:1.3,g:.45,b:.08,drag:1}))}lampLit(e,t,i){this.glow.burst(e,t+.9,i,46,4,1.1,.13,2.4,1.3,.4,-2)}lampOut(e,t,i){this.smoke.burst(e,t+1,i,8,1,1.2,.5,.5,.55,.65,.6,.35)}stoke(){this.glow.burst(0,2.15,1.5,22,3.2,.8,.09,2.6,1.1,.25,1.5);for(let e=0;e<14;e+=1)this.glow.emit({x:0,y:5.2,z:-8.9,vx:Pt(2),vy:6+Math.random()*5,vz:6+Math.random()*8,life:1.4+Math.random(),size:.13,r:2.6,g:1,b:.2,lift:-4})}valve(){for(let e=0;e<18;e+=1)this.smoke.emit({x:.25,y:4.1,z:-2.4,vx:Pt(1.5),vy:6+Math.random()*3,vz:3+Math.random()*6,life:1.2,size:.5,grow:2.4,r:.75,g:.8,b:.9,alpha:.4})}landing(e,t,i){this.smoke.burst(e,t+.05,i,9,1.8,.5,.28,.75,.82,.95,0,.45)}footfall(e,t,i){for(let r=0;r<3;r+=1)this.smoke.emit({x:e+Pt(.25),y:t+.06,z:i+Pt(.25),vx:Pt(1),vy:.5+Math.random()*.5,vz:1.8+Math.random(),life:.4,size:.16,grow:.5,r:.7,g:.78,b:.92,alpha:.4})}breath(e,t,i,r,s){for(let a=0;a<4;a+=1)this.smoke.emit({x:e+r*.22,y:t+Pt(.05),z:i+s*.22,vx:r*.6+Pt(.2),vy:.15+Math.random()*.2,vz:s*.6+1.1+Math.random()*.4,life:.7+Math.random()*.4,size:.09,grow:.42,r:.66,g:.74,b:.88,alpha:.28})}struck(e,t,i){this.glow.burst(e,t+1.6,i,12,4,.4,.1,1.6,1.2,.8)}shattered(e,t,i,r){this.glow.burst(e,t+.6,i,r?90:34,r?9:6,.8,.1,.7,1.5,2.4,-9),this.smoke.burst(e,t+.6,i,r?26:10,r?5:3,.8,r?.8:.5,.7,.82,1,0,.55)}flashed(e,t,i){for(let r=0;r<54;r+=1){const s=r/54*Math.PI*2,a=9+Math.random()*6;this.glow.emit({x:e,y:t+1.5,z:i,vx:Math.cos(s)*a,vy:Pt(3),vz:Math.sin(s)*a,life:.5+Math.random()*.4,size:.14,r:2.6,g:1.4,b:.4,drag:2.2,lift:-2})}}drawn(e,t,i,r,s,a){const o=.35+Math.random()*.15;this.glow.emit({x:e+Pt(.5),y:t+Pt(.4),z:i,vx:(r-e)/o,vy:(s-t)/o,vz:(a-i)/o,life:o,size:.11,r:2.6,g:1.2,b:.3})}welcome(e,t,i){this.glow.burst(e,t+2.4+Math.random()*3,i,40,6,1.6,.14,2.4,1.2+Math.random(),.4,-3)}scorched(e,t,i){this.glow.burst(e,t+.9,i,26,4,.7,.16,2.6,.9,.2,2)}cutLoose(){this.glow.burst(0,1.4,zt.z0-.6,60,6,1,.12,2.6,1.6,.6,-5),this.smoke.burst(0,1.4,zt.z0-.6,16,3,1.4,.8,.7,.75,.85,1,.4)}}function iv(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,l=new Bt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){const d=n[h];let f=0,m=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const v in d.attributes){if(!i.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+v+'" attribute exists among all geometries, or in none of them.'),null;s[v]===void 0&&(s[v]=[]),s[v].push(d.attributes[v]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const v in d.morphAttributes){if(!r.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[v].length!==n[0].morphAttributes[v].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+v+'" morph attribute.'),null;a[v]===void 0&&(a[v]=[]),a[v].push(d.morphAttributes[v]),m++}if(m!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let v;if(t)v=d.index.count;else if(d.attributes.position!==void 0)v=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,v,h),c+=v}}if(t){let h=0;const d=[];for(let f=0;f<n.length;++f){const m=n[f].index;for(let v=0;v<m.count;++v)d.push(m.getX(v)+h);h+=n[f].attributes.position.count}l.setIndex(d)}for(const h in s){const d=rv(s[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(const h in a){const d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<d;++f){const m=[];for(let M=0;M<a[h].length;++M)m.push(a[h][M][f]);const v=rv(m);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(v)}}}return l}function rv(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){const h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}const a=new e(s),o=new Zt(a,t,i);let l=0;for(let c=0;c<n.length;++c){const h=n[c];if(h.isInterleavedBufferAttribute){const d=l/t;for(let f=0,m=h.count;f<m;f++)for(let v=0;v<t;v++){const M=h.getComponent(f,v);o.setComponent(f+d,v,M)}}else a.set(h.array,l);l+=h.count*t}return r!==void 0&&(o.gpuType=r),o}const sv=new xt,V3=new qi,W3=new hs,X3=new K,Y3=new K;class St{constructor(){this.parts=new Map}add(e,t,i=0,r=0,s=0,a=0,o=0,l=0,c=1,h=1,d=1){const f=t.index?t.toNonIndexed():t.clone();sv.compose(X3.set(i,r,s),W3.setFromEuler(V3.set(a,o,l)),Y3.set(c,h,d)),f.applyMatrix4(sv);for(const v of["color","uv1","tangent"])f.getAttribute(v)&&f.deleteAttribute(v);const m=this.parts.get(e);return m?m.push(f):this.parts.set(e,[f]),this}box(e,t,i,r,s,a,o,l=1.5,c=0,h=0,d=0){const f=new di(t,i,r),m=f.getAttribute("uv"),v=f.getAttribute("normal");for(let M=0;M<m.count;M+=1){const y=Math.abs(v.getX(M))>.5?r:t,p=Math.abs(v.getY(M))>.5?r:i;m.setXY(M,m.getX(M)*y/l+s*.37,m.getY(M)*p/l+o*.21)}return this.add(e,f,s,a,o,c,h,d)}bar(e,t,i,r,s,a,o,l,c=6){const h=new K(i,r,s),d=new K(a,o,l),f=d.clone().sub(h),m=new vt(t,t,f.length(),c);m.applyQuaternion(new hs().setFromUnitVectors(new K(0,1,0),f.normalize()));const v=h.add(d).multiplyScalar(.5);return this.add(e,m,v.x,v.y,v.z)}weld(e,t=!0){const i=[];for(const[r,s]of this.parts){const a=iv(s,!1),o=new at(a,r);o.castShadow=t,o.receiveShadow=!0,e.add(o),i.push(o);for(const l of s)l.dispose()}return this.parts.clear(),i}one(){const e=[];for(const t of this.parts.values())e.push(...t);return this.parts.clear(),iv(e,!1)}}function Ki(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const qt=(n,e,t)=>Math.max(e,Math.min(t,n)),fi=(n,e,t)=>{const i=qt((t-n)/(e-n),0,1);return i*i*(3-2*i)},Zo=(n,e)=>{let t=(e-n)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t};function Cc(n,e){let t=Math.imul(n|0,374761393)+Math.imul(e|0,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296}function Ri(n,e){const t=Math.floor(n),i=Math.floor(e);let r=n-t,s=e-i;r=r*r*(3-2*r),s=s*s*(3-2*s);const a=Cc(t,i),o=Cc(t+1,i),l=Cc(t,i+1),c=Cc(t+1,i+1);return a+(o-a)*r+(l-a)*s+(a-o-l+c)*r*s}function cr(n,e,t,i){const r=new Float32Array(n*n),s=Ki(i);let a=.5,o=0,l=e;for(let c=0;c<t;c+=1){const h=new Float32Array(l*l);for(let f=0;f<h.length;f+=1)h[f]=s();const d=n/l;for(let f=0;f<n;f+=1){const m=f/d,v=Math.floor(m)%l,M=(v+1)%l;let y=m-Math.floor(m);y=y*y*(3-2*y);for(let p=0;p<n;p+=1){const g=p/d,x=Math.floor(g)%l,u=(x+1)%l;let w=g-Math.floor(g);w=w*w*(3-2*w);const E=h[v*l+x],_=h[v*l+u],S=h[M*l+x],R=h[M*l+u];r[f*n+p]+=a*(E+(_-E)*w+(S-E)*y+(E-_-S+R)*w*y)}}o+=a,a*=.5,l*=2}for(let c=0;c<r.length;c+=1)r[c]/=o;return r}const Kn={chase:4.6,leap:.75,spring:.44,glide:2.3,dive:1.3,owlHeight:1.36},ph=-.95;class $3{constructor(e,t){this.weather=e,this.rand=t,this.wolves=[],this.owls=[],this.nextId=1,this.waits=[]}get old(){return this.wolves.find(e=>e.old&&e.state!=="flung")??null}summon(e){for(let t=0;t<e.wolves;t+=1)this.waits.push({in:t*1.9,what:"wolf"});for(let t=0;t<e.owls;t+=1)this.waits.push({in:t*2.1+(e.wolves>0?7:0),what:"owl"});e.old&&this.waits.push({in:0,what:"old"})}scatter(){this.waits.length=0;for(const e of this.wolves)e.state!=="flung"&&this.fling(e,e.side,.7);for(const e of this.owls)e.state!=="flung"&&(e.state="climb",e.t=0,e.passes=0)}step(e,t){for(const i of this.waits)i.in-=e,!(i.in>0)&&(i.what==="owl"?this.addOwl(t):this.addWolf(t,i.what==="old"));for(let i=this.waits.length-1;i>=0;i-=1)this.waits[i].in<=0&&this.waits.splice(i,1);for(const i of this.wolves)this.stepWolf(i,e,t);for(const i of this.owls)this.stepOwl(i,e,t);this.wolves=this.wolves.filter(i=>!(i.state==="flung"&&i.t>1.5)),this.owls=this.owls.filter(i=>!(i.state==="flung"&&i.t>1.3)&&!(i.state==="climb"&&i.t>2&&i.passes<=0))}addWolf(e,t){if(this.wolves.length>=5)return;const i=[Tt[2],Tt[4],Tt[0]].map(o=>(o.z0+o.z1)/2+(this.rand()-.5)*5),r=i.filter(o=>Math.abs(o-e.z)>10),s=t?Math.abs(i[0]-e.z)>10?i[0]:i[1]:r[Math.floor(this.rand()*r.length)]??i[0],a=this.rand()<.5?-1:1;this.wolves.push({id:this.nextId,old:t,state:"chase",t:0,x:a*9,y:ph,z:s+52,vx:0,vy:0,vz:0,facing:Math.PI,side:a,boardZ:s,lamp:-1,health:t?this.weather.oldHealth:1,rest:.4,spent:!1,struck:0,pace:(t?3.7:4.3)+this.rand()*.6}),this.nextId+=1}turn(e,t,i,r){Math.abs(t)+Math.abs(i)<.01||(e.facing+=Zo(e.facing,Math.atan2(t,i))*Math.min(1,r*12))}become(e,t){e.state=t,e.t=0}fling(e,t,i){this.become(e,"flung"),e.vx=t*8*i,e.vy=5.5*i,e.vz=3,e.struck=1}stepWolf(e,t,i){if(e.t+=t,e.struck=Math.max(0,e.struck-t*3),e.rest=Math.max(0,e.rest-t),e.state==="flung"){e.vy-=16*t,e.vz+=(i.speed-e.vz)*Math.min(1,t*1.6),e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t;return}if(e.state==="chase"){const v=Math.max(.25,Kn.chase-e.t);e.z+=qt((e.boardZ-e.z)/v,-24,24)*t*1.25,e.x+=(e.side*5.2-e.x)*Math.min(1,t*.9),e.t>=Kn.chase&&(e.vx=e.x,e.vz=e.z,this.become(e,"leap"));return}if(e.state==="leap"){const v=Math.min(1,e.t/Kn.leap),M=Zn(0,e.boardZ,!0)??3;e.x=e.vx+(e.side*.35-e.vx)*v,e.z=e.vz+(e.boardZ-e.vz)*v,e.y=ph+(M-ph)*v+Math.sin(v*Math.PI)*1.7,this.turn(e,-e.side,-.4,t),v>=1&&(this.become(e,"prowl"),i.sound(e.old?"oldaboard":"aboard",e.x,e.y,e.z));return}const r=i.x-e.x,s=i.z-e.z,a=Math.abs(s),o=!i.sheltered&&!i.falling&&i.z>Ou-1.4;if(e.state==="recover"){e.z+=e.vz*t,e.vz*=Math.max(0,1-t*5),this.settle(e,t,i),e.t>(e.old?.9:.8)&&(e.rest=e.old?.35:.9,this.become(e,"prowl"));return}if(e.state==="crouch"){if(this.turn(e,r,s,t),e.t>=this.weather.crouch){const v=qt(a+1.1,2.2,e.old?6.2:4.6)*(s>=0?1:-1);e.vz=v/Kn.spring,e.vx=qt(r,-1.4,1.4)/Kn.spring,e.spent=!1,this.become(e,"spring")}return}if(e.state==="spring"){const v=e.z;e.x+=e.vx*t,e.z+=e.vz*t,this.settle(e,t,i),!e.spent&&o&&(Math.abs(s)<.85||(v-i.z)*(e.z-i.z)<0)&&Math.abs(i.x-e.x)<1&&(e.spent=!0,i.y>e.y+.55?i.cleared():i.bitten(e.old,Math.sign(e.vz)*5.4)),e.t>=Kn.spring&&(e.vz*=.25,this.become(e,"recover"));return}if(e.state==="smother"){const v=tn[e.lamp];if(this.turn(e,v.x-e.x,v.z-e.z,t),this.settle(e,t,i),i.lamps[e.lamp]<=0){this.become(e,"prowl");return}i.smother(e.lamp,t*(e.old?.24:.17)),e.old&&o&&a<5&&this.become(e,"prowl");return}let l=-1,c=999;for(let v=0;v<tn.length;v+=1){if(i.lamps[v]<=0)continue;const M=Math.abs(tn[v].z-e.z);M<c&&(c=M,l=v)}const h=o&&(a<(e.old?7.5:5.2)||l<0);let d=0,f=e.z;if(h){if(d=i.x,f=i.z-Math.sign(s)*2.6,this.turn(e,r,s,t),a<(e.old?4.8:3.7)&&Math.abs(i.y-e.y)<1.3&&e.rest<=0&&Zn(e.x,e.z,i.wagonOn)!==null){this.become(e,"crouch"),i.sound("crouch",e.x,e.y,e.z);return}}else if(l>=0){const v=tn[l];if(d=v.x*.62,f=v.z+(e.z>v.z?.55:-.55),Math.abs(e.z-v.z)<.75){e.lamp=l,this.become(e,"smother");return}}const m=qt(f-e.z,-1,1)*e.pace*(1+i.storm*.18);e.vz=m,e.z+=m*t,e.x+=qt(d-e.x,-1,1)*2.4*t,h||this.turn(e,(d-e.x)*.4,f-e.z,t),this.settle(e,t,i)}settle(e,t,i){e.z=qt(e.z,Ou+.5,Dn.z1-(i.wagonOn?4.6:.6));const r=Tt.find(o=>e.z>=o.z0&&e.z<=o.z1);r&&(e.x=qt(e.x,-r.half+.3,r.half-.3));const s=Zn(e.x,e.z,i.wagonOn),a=e.state==="spring"?Math.sin(Math.min(1,e.t/Kn.spring)*Math.PI)*.45:0;s===null?e.y+=(4.35-e.y)*Math.min(1,t*9):e.y+=(s+a-e.y)*Math.min(1,t*18)}addOwl(e){if(this.owls.length>=4)return;const t=this.rand()<.5?-1:1,i=Math.cos(e.facing)>=0?1:-1;this.owls.push({id:this.nextId,state:"glide",t:0,x:t*15,y:e.y+9,z:e.z+i*40,vx:0,vy:0,vz:0,side:t,from:i,passes:this.weather.passes,met:!1,carries:!1}),this.nextId+=1}stepOwl(e,t,i){if(e.t+=t,e.state==="flung"){e.vy-=13*t,e.vz+=(i.speed-e.vz)*Math.min(1,t*2),e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t;return}if(e.state==="glide"){e.t<Kn.glide*.6&&(e.from=Math.cos(i.facing)>=0?1:-1);const r=i.x+e.side*3.2,s=i.y+4,a=i.z+e.from*18,o=Math.min(1,t*1.9);if(e.vx=(r-e.x)*1.9,e.vz=(a-e.z)*1.9,e.vy=(s-e.y)*1.9,e.x+=(r-e.x)*o,e.y+=(s-e.y)*o,e.z+=(a-e.z)*o,e.t>=Kn.glide){if(i.sheltered||i.falling){e.t>Kn.glide+5&&(e.state="climb",e.t=0,e.passes=0);return}e.state="dive",e.t=0,e.met=!1,i.sound("dive",e.x,e.y,e.z)}return}if(e.state==="dive"){const r=Kn.dive-e.t;if(r>.04){const o=r>.3?Math.min(1,t*7):0;e.vx+=((i.x-e.x)/r-e.vx)*o,e.vy+=((i.y+Kn.owlHeight-e.y)/r-e.vy)*Math.min(1,t*9),e.vz=(i.z-e.z)/r}const s=e.z;e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t;const a=(s-i.z)*(e.z-i.z)<=0||Math.abs(e.z-i.z)<.6;if(!e.met&&a){e.met=!0;const o=e.y-i.y;!i.sheltered&&!i.falling&&Math.abs(e.x-i.x)<.9&&o>-.2&&o<i.height?(e.carries=!0,i.robbed()):!i.sheltered&&!i.falling&&i.height<1&&i.slipped()}(e.met||r<=0)&&(e.state="climb",e.t=0,e.passes-=1,e.vz=-e.from*13,e.vy=4.5,e.vx=e.side*-3);return}e.vy+=2*t,e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t,e.t>1.6&&e.passes>0&&(e.state="glide",e.t=.4,e.side=-e.side,e.carries=!1)}nearest(e,t,i,r){let s=null,a=r;for(const o of[...this.wolves.filter(l=>l.state!=="chase"&&l.state!=="flung"),...this.owls.filter(l=>l.state==="dive")]){const l=Math.hypot(o.x-e,(o.y-t)*.6,o.z-i);l<a&&(a=l,s=o)}return s}strike(e,t,i,r,s){const a=[],o=(l,c,h)=>{const d=Math.hypot(l-e,c-i);return d<h&&(d<1.1||Math.abs(Zo(r,Math.atan2(l-e,c-i)))<1.5)};for(const l of this.wolves)l.state==="chase"||l.state==="flung"||s.has(l.id)||Math.abs(l.y-t)>1.7||!o(l.x,l.z,l.old?2.9:2.6)||(s.add(l.id),a.push(this.wound(l,1,e,i)));for(const l of this.owls)l.state!=="dive"||s.has(l.id)||!o(l.x,l.z,3.6)||l.y-t>3||(s.add(l.id),this.drop(l,e),a.push({kind:"owl",x:l.x,y:l.y,z:l.z,carried:l.carries}));return a}drop(e,t){e.state="flung",e.t=0,e.vy=4,e.vx=(e.x>=t?1:-1)*6,e.vz=2}wound(e,t,i,r){return e.health-=t,e.struck=1,e.health<=0?(this.fling(e,Math.abs(e.x-i)>.15?Math.sign(e.x-i):e.side,1),{kind:e.old?"oldgone":"wolf",x:e.x,y:e.y,z:e.z,carried:!1}):(this.become(e,"recover"),e.vz=(e.z>=r?1:-1)*11,{kind:"old",x:e.x,y:e.y,z:e.z,carried:!1})}dazzle(e,t,i,r){const s=[];for(const a of this.wolves)a.state==="chase"||a.state==="flung"||Math.hypot(a.x-e,a.z-i)>r||s.push(this.wound(a,1,e,i));for(const a of this.owls)a.state==="flung"||a.state==="climb"||Math.hypot(a.x-e,a.z-i)>r+5||(this.drop(a,e),s.push({kind:"owl",x:a.x,y:a.y,z:a.z,carried:!1}));return s}burnAt(e,t,i){const r=[];for(const s of this.wolves)s.old||s.state!=="prowl"&&s.state!=="smother"||Math.hypot(s.x-e,s.z-t)>i||r.push(this.wound(s,1,e,t));return r}}function Tr(n,e,t){const i=new xw(n);return e&&(i.wrapS=xl,i.wrapT=xl),t&&(i.colorSpace=ci),i.anisotropy=8,i}const br=n=>n.getContext("2d");function io(n,e,t){const i=n.canvas2d(e,e),r=n.canvas2d(e,e),s=br(i),a=br(r),o=s.createImageData(e,e),l=a.createImageData(e,e),c=[0,0,0,0];for(let h=0;h<e;h+=1)for(let d=0;d<e;d+=1){const f=h*e+d;t(d,h,f,c);for(let m=0;m<3;m+=1)o.data[f*4+m]=Math.min(255,Math.max(0,c[m]*255)),l.data[f*4+m]=Math.min(255,Math.max(0,c[3]*255));o.data[f*4+3]=255,l.data[f*4+3]=255}return s.putImageData(o,0,0),a.putImageData(l,0,0),{map:Tr(i,!0,!0),bump:Tr(r,!0,!1)}}function q3(n){const t=cr(256,4,5,11),i=cr(256,48,2,12);return io(n,256,(r,s,a,o)=>{const l=.5+.5*Math.sin(s/256*Math.PI*6+t[a]*26),c=t[a]*.72+l*.1+i[a]*.18,h=.76+c*.24;o[0]=h*.93,o[1]=h*.965,o[2]=h,o[3]=c})}function K3(n){const t=cr(256,5,5,31),i=cr(256,7,4,32);return io(n,256,(r,s,a,o)=>{const l=r%128,c=s%128,h=Math.min(l,128-l,c,128-c)<1.5?1:0,d=r%16-8,f=Math.min(Math.abs(c-7),Math.abs(c-121)),m=f<4&&d*d+f*f<7?1:0,v=Math.min(1,Math.max(0,(i[a]-.6)*7)),M=(.7+t[a]*.42)*(1-h*.45)+m*.12;o[0]=M*(1-v*.12),o[1]=M*(1-v*.3),o[2]=M*(1-v*.4),o[3]=.5+m*.4-h*.4+t[a]*.12-v*.1})}function Z3(n){const t=cr(256,4,5,51),i=32,r=Ki(52),s=[];for(let a=0;a<8;a+=1)s.push(.75+r()*.4);return io(n,256,(a,o,l,c)=>{const h=Math.floor(a/i),f=a%i<2?1:0,m=t[(Math.floor(o/7)+h*40)%256*256+a*5%256],v=s[h]*(.62+m*.6)*(1-f*.7);c[0]=v*.62,c[1]=v*.46,c[2]=v*.34,c[3]=.65+m*.3-f*.6})}function Q3(n){const t=cr(512,5,5,71),i=cr(512,40,3,72);return io(n,512,(r,s,a,o)=>{const l=s%128<5?1:0,c=Math.min(1,Math.max(0,(t[a]+i[a]*.18-.56)*9)),h=.17+i[a]*.16+l*.07;o[0]=h+(.8-h)*c,o[1]=h*1.02+(.87-h)*c,o[2]=h*1.1+(.96-h)*c,o[3]=.3+i[a]*.25+l*.2+c*.35})}function J3(n){const t=cr(128,4,4,91);return io(n,128,(i,r,s,a)=>{const o=((i>>1)+(r>>1))%2===0?1:0,l=.72+t[s]*.4-o*.1;a[0]=l,a[1]=l,a[2]=l,a[3]=.4+o*.35+t[s]*.25})}function j3(n){const t=cr(256,4,6,111),i=cr(256,9,4,112);return io(n,256,(r,s,a,o)=>{const l=Math.max(0,1-Math.abs(i[a]-.5)*22),c=.24+t[a]*.5-l*.16;o[0]=c*.92,o[1]=c*.96,o[2]=c*1.08,o[3]=t[a]-l*.4})}function Pc(n,e,t,i,r,s){const l=n.canvas2d(1024,192),c=n.canvas2d(1024,192),h=n.canvas2d(1024,192),d=br(l),f=br(c),m=br(h),v=Ki(s);d.fillStyle=e,d.fillRect(0,0,1024,192),f.fillStyle="#808080",f.fillRect(0,0,1024,192),m.fillStyle="#000",m.fillRect(0,0,1024,192);for(let M=0;M<1024;M+=16)d.fillStyle=`rgba(0, 0, 0, ${.04+v()*.12})`,d.fillRect(M,0,16,192),f.fillStyle="#5a5a5a",f.fillRect(M,0,2,192);for(let M=0;M<200;M+=1){const y=v()*1024,p=10+v()*60;d.fillStyle=`rgba(20, 14, 10, ${.05+v()*.12})`,d.fillRect(y,192-p,2+v()*6,p)}if(d.strokeStyle=t,d.lineWidth=2.5,d.strokeRect(8,10,1008,168),d.strokeRect(8,112,1008,66),r!=="none"){const M=r==="many"?11:4,y=964/M;for(let p=0;p<M;p+=1){const g=r==="many"?56:44,x=30+y*(p+.5)-g/2,u=v()<.82;for(const E of[d,f])E.fillStyle=E===d?"#2a1a10":"#c8c8c8",E.fillRect(x-6,24,g+12,78);f.fillStyle="#404040",f.fillRect(x,30,g,66);const w=d.createLinearGradient(0,30,0,96);if(w.addColorStop(0,u?"#ffd58a":"#1b2431"),w.addColorStop(1,u?"#d8792c":"#0d131d"),d.fillStyle=w,d.fillRect(x,30,g,66),u){m.fillStyle=w,m.fillRect(x,30,g,66);for(const E of[d,m])E.fillStyle=E===d?"#7a2c1e":"#341009",E.fillRect(x,30,9,66),E.fillRect(x+g-9,30,9,66),v()<.3&&(E.fillStyle="#1a0e08",E.beginPath(),E.arc(x+g/2,66,9,0,Math.PI*2),E.fill(),E.fillRect(x+g/2-14,74,28,22))}for(const E of[d,m])E.fillStyle="#20130b",E.fillRect(x,50,g,3)}}return i&&(d.fillStyle=t,d.font="700 30px Georgia, serif",d.textAlign="center",d.textBaseline="middle",d.fillText(i,1024/2,r==="none"?66:143)),{map:Tr(l,!1,!0),bump:Tr(c,!1,!1),glow:Tr(h,!1,!0)}}function Dl(n){const t=n.canvas2d(128,128),i=br(t),r=i.createRadialGradient(64,64,0,64,64,64);return r.addColorStop(0,"rgba(255, 255, 255, 1)"),r.addColorStop(.25,"rgba(255, 255, 255, 0.5)"),r.addColorStop(.6,"rgba(255, 255, 255, 0.12)"),r.addColorStop(1,"rgba(255, 255, 255, 0)"),i.fillStyle=r,i.fillRect(0,0,128,128),Tr(t,!1,!0)}function av(n,e){const t=n.canvas2d(512,96),i=br(t);return i.fillStyle="#efe4c8",i.fillRect(0,0,512,96),i.strokeStyle="#1c2230",i.lineWidth=6,i.strokeRect(9,9,494,78),i.fillStyle="#1c2230",i.font="700 50px Georgia, serif",i.textAlign="center",i.textBaseline="middle",i.fillText(e,256,50),Tr(t,!1,!0)}function ov(n){const e=n.canvas2d(96,128),t=br(e),i=t.createRadialGradient(48,84,6,48,74,84);i.addColorStop(0,"#fff0c4"),i.addColorStop(.4,"#ffbe62"),i.addColorStop(1,"#a8521a"),t.fillStyle=i,t.fillRect(0,0,96,128);for(const[r,s]of[[0,0],[96,0],[0,128],[96,128]]){const a=t.createRadialGradient(r,s,0,r,s,34);a.addColorStop(0,"rgba(120, 150, 190, 0.8)"),a.addColorStop(1,"rgba(120, 150, 190, 0)"),t.fillStyle=a,t.fillRect(0,0,96,128)}t.fillStyle="#1d120a";for(const r of[0,45,90])t.fillRect(r,0,6,128);for(const r of[0,40,82,122])t.fillRect(0,r,96,6);return Tr(e,!0,!0)}function eA(n){const e=n.canvas2d(256,256),t=br(e);t.fillStyle="#f4e6c2",t.fillRect(0,0,256,256),t.translate(128,128),t.fillStyle="#1a1510";for(let i=0;i<60;i+=1)t.save(),t.rotate(i/60*Math.PI*2),i%5===0?t.fillRect(-4,-118,8,26):t.fillRect(-1.5,-118,3,10),t.restore();return Tr(e,!1,!0)}const Qo=new Ze(1713984),ws=new K(-.52,.6,-.61).normalize(),tA=`
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
  gl_Position = p.xyww;
}`,nA=`
uniform float uTime;
uniform vec3 uFogColor;
uniform vec3 uMoon;
uniform float uStorm;
varying vec3 vDir;
float hash(vec3 p) { p = fract(p * vec3(443.897, 441.423, 437.195)); p += dot(p, p.yzx + 19.19); return fract((p.x + p.y) * p.z); }
float wave(vec2 p) { return sin(p.x * 1.7 + sin(p.y * 1.3 + uTime * 0.11) * 1.6) * 0.5 + 0.5; }
void main() {
  vec3 d = normalize(vDir);
  float h = clamp(d.y, -0.05, 1.0);
  vec3 zenith = vec3(0.006, 0.012, 0.034);
  vec3 mid = vec3(0.016, 0.034, 0.078);
  vec3 col = mix(uFogColor * 1.05, mid, smoothstep(-0.02, 0.24, h));
  col = mix(col, zenith, smoothstep(0.2, 0.85, h));
  vec3 cell = floor(d * 210.0);
  float star = step(0.9968, hash(cell));
  vec3 off = fract(d * 210.0) - 0.5;
  float tw = 0.65 + 0.35 * sin(uTime * (1.0 + 3.0 * hash(cell + 3.0)) + hash(cell + 7.0) * 6.28);
  col += star * smoothstep(0.45, 0.0, length(off)) * tw * vec3(0.9, 0.95, 1.1) * smoothstep(0.06, 0.35, h) * (0.5 + hash(cell + 11.0));
  // Northern lights: tall folds standing over the hills on the side away from the moon.
  vec2 q = d.xz / max(0.12, d.y + 0.14);
  float fold = q.x * 0.55 + sin(q.y * 0.9 + uTime * 0.07) * 0.7;
  float curtain = pow(wave(vec2(fold * 2.0, q.y * 0.5)), 5.0) + 0.6 * pow(wave(vec2(fold * 3.1 + 2.0, q.y * 0.8 + 4.0)), 7.0);
  float rays = 0.72 + 0.28 * sin(fold * 34.0 + uTime * 0.5);
  float band = smoothstep(0.1, 0.24, h) * smoothstep(0.78, 0.26, h) * smoothstep(-0.55, 0.5, d.x);
  col += curtain * rays * band * mix(vec3(0.05, 0.42, 0.26), vec3(0.24, 0.14, 0.46), smoothstep(0.2, 0.6, h)) * 0.55;
  float m = dot(d, uMoon);
  col += vec3(0.95, 0.97, 1.0) * smoothstep(0.99925, 0.99945, m) * 1.7;
  col += vec3(0.3, 0.4, 0.6) * (pow(max(0.0, m), 700.0) * 0.6 + pow(max(0.0, m), 24.0) * 0.13);
  // A storm closes the sky from the horizon up.
  vec3 murk = uFogColor * (1.05 - 0.35 * h) + vec3(0.04, 0.05, 0.075) * pow(max(0.0, m), 6.0);
  col = mix(col, murk, uStorm * (1.0 - 0.35 * smoothstep(0.3, 1.0, h)));
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,iA=`
attribute float aTail;
attribute float aSeed;
uniform vec3 uShift;
uniform vec3 uSpeed;
uniform vec3 uCentre;
uniform vec3 uBox;
varying float vAlpha;
void main() {
  vec3 fall = uShift * (0.82 + 0.36 * aSeed);
  vec3 p = position * uBox + fall;
  p.x += sin(fall.y * 1.4 + aSeed * 40.0) * 0.35;
  p = mod(p - uCentre + uBox * 0.5, uBox) - uBox * 0.5 + uCentre;
  p -= uSpeed * (0.82 + 0.36 * aSeed) * 0.016 * aTail;
  vec4 mv = viewMatrix * vec4(p, 1.0);
  float far = -mv.z;
  vAlpha = smoothstep(0.6, 3.0, far) * smoothstep(uBox.z * 0.55, uBox.z * 0.2, far) * mix(1.0, 0.25, aTail) * (0.35 + 0.65 * aSeed);
  gl_Position = projectionMatrix * mv;
}`,rA=`
uniform float uAmount;
varying float vAlpha;
void main() {
  gl_FragColor = vec4(vec3(0.72, 0.82, 1.0) * vAlpha * uAmount, 1.0);
  #include <colorspace_fragment>
}`;function sA(n,e){const t=new Et,i={uTime:{value:0},uFogColor:{value:Qo.clone()},uMoon:{value:ws.clone()},uStorm:{value:0}},r=new at(new mt(10,48,24),new hn({vertexShader:tA,fragmentShader:nA,uniforms:i,side:Nn,depthWrite:!1}));r.frustumCulled=!1,r.renderOrder=-10,t.add(r);const s=new Et,a=[],o=(y,p,g,x,u)=>{const E=[],_=[],S=[],R=[];for(let k=0;k<=180;k+=1){const L=k/180*Math.PI*2,B=Math.cos(L)*g,G=Math.sin(L)*g,Z=p*(.25+.85*Ri(B+u,G+u)+.3*Ri(B*4+u,G*4));for(let Q=0;Q<=7;Q+=1){const ge=Q/7,xe=y*(1-(1-ge)*.12)+(Ri(k*.7+Q*3,u+Q)-.5)*y*.05;E.push(Math.sin(L)*xe,-26+(Z+26)*ge,-Math.cos(L)*xe);const q=Math.min(1,.16+ge*.6+.5*Ri(k*.45+Q*1.7,u+Q*2.3)),X=fi(.05,.75,ge);_.push((.2+.72*q)*X,(.23+.72*q)*X,(.3+.7*q)*X),S.push(k*.14,Q*.3)}}for(let k=0;k<180;k+=1)for(let L=0;L<7;L+=1){const B=k*8+L;R.push(B,B+7+1,B+1,B+1,B+7+1,B+7+2)}const I=new Bt;I.setAttribute("position",new nt(E,3)),I.setAttribute("color",new nt(_,3)),I.setAttribute("uv",new nt(S,2)),I.setIndex(R),I.computeVertexNormals();const P=new Ze(.2,.23,.28).multiplyScalar(x),O=Qo.clone().multiplyScalar(1.05),N=new Vt({vertexColors:!0,map:e.rock.map,bumpMap:e.rock.bumpMap,bumpScale:5,color:P,emissive:O,roughness:1,envMapIntensity:.3,fog:!1,side:Jn});a.push({material:N,color:P.clone(),haze:O.clone()});const V=new at(I,N);V.frustumCulled=!1,s.add(V)};o(1150,250,5,.6,21),o(860,135,7,1.1,48),t.add(s);const l=n.quality==="low"?1800:n.quality==="medium"?4500:8e3,c=Ki(9),h=new Float32Array(l*6),d=new Float32Array(l*2),f=new Float32Array(l*2);for(let y=0;y<l;y+=1){const p=c(),g=c(),x=c(),u=c();for(let w=0;w<2;w+=1)h.set([p,g,x],(y*2+w)*3),d[y*2+w]=w,f[y*2+w]=u}const m={uShift:{value:new K},uSpeed:{value:new K},uCentre:{value:new K},uBox:{value:new K(46,26,70)},uAmount:{value:.75}},v=new Bt;v.setAttribute("position",new Zt(h,3)),v.setAttribute("aTail",new Zt(d,1)),v.setAttribute("aSeed",new Zt(f,1));const M=new gw(v,new hn({vertexShader:iA,fragmentShader:rA,uniforms:m,transparent:!0,depthWrite:!1,blending:Wn}));return M.frustumCulled=!1,M.renderOrder=7,t.add(M),{group:t,update(y,p,g,x,u,w){i.uStorm.value=Math.min(.92,w),i.uTime.value=p;for(const E of a)E.material.color.copy(E.color).multiplyScalar(1-Math.min(.9,w)),E.material.emissive.copy(E.haze).lerp(Qo,Math.min(.95,w));s.position.set(g.position.x,0,g.position.z),m.uSpeed.value.set(u,-2.6,x),m.uShift.value.addScaledVector(m.uSpeed.value,y),m.uCentre.value.copy(g.position),m.uAmount.value+=((Math.abs(u)>4?1.5:.75)+w*1.1-m.uAmount.value)*Math.min(1,y*2)}}}const Lc=[8204066,2906698,3491694,7033910,5582927];function aA(n){const e=new Et,t=Ki(5),i=new Vt({map:n.cloth.map,bumpMap:n.cloth.bump,bumpScale:1.6,roughness:.93}),r=new Vt({map:n.cloth.map,bumpMap:n.cloth.bump,bumpScale:.5,color:14393980,roughness:.75}),s=new Vt({map:n.cloth.map,color:4204044,emissive:16753989,emissiveIntensity:4,roughness:.4}),a=Array.from({length:22},(u,w)=>({x:4.1+t()*2.6,z:6+t()*112,tall:.88+t()*.26,beat:t()*6,quick:.8+t()*.5,lantern:w%3===0,color:Lc[w%Lc.length],hat:Lc[(w*3+1)%Lc.length]})),o=(u,w,E)=>{const _=new $r(u,w,E);return _.castShadow=!0,_.receiveShadow=!0,_.frustumCulled=!1,e.add(_),_},l=o(new St().add(i,new pi(.21,.45,4,12),0,.98,0,0,0,0,1.05,1,.8).add(i,new vt(.23,.35,.7,14),0,.52,0,0,0,0,1,1,.85).add(i,new gn(.14,.06,8,16).rotateX(Math.PI/2),0,1.36,0).one(),i,a.length),c=o(new St().add(r,new mt(.135,14,10),0,1.53,0,0,0,0,.95,1.08,1).add(r,new mt(.03,8,6),0,1.52,.135).one(),r,a.length),h=o(new St().add(i,new mt(.155,14,8,0,Math.PI*2,0,Math.PI/2),0,1.57,0).add(i,new gn(.145,.035,8,16).rotateX(Math.PI/2),0,1.58,0).add(i,new mt(.05,8,6),0,1.75,0).one(),i,a.length),d=o(new St().add(i,new pi(.07,.42,4,8),0,-.24,0).add(i,new mt(.075,8,6),0,-.52,0).one(),i,a.length*2),f=a.filter(u=>u.lantern),m=o(new vt(.06,.07,.17,10).translate(0,-.68,0),s,f.length);m.castShadow=!1;const v=o(new vn(1.3,1.3).rotateX(-Math.PI/2),n.shade,a.length);v.castShadow=!1,v.receiveShadow=!1;const M=new Ze,y=new xt().makeScale(1,1,1);a.forEach((u,w)=>{l.setColorAt(w,M.setHex(u.color)),h.setColorAt(w,M.setHex(u.hat)),d.setColorAt(w*2,M.setHex(u.color)),d.setColorAt(w*2+1,M),v.setMatrixAt(w,y.makeTranslation(u.x,1.18,u.z))});const p=new Ft,g=new Ft,x=new xt;return{group:e,update(u,w){let E=0;a.forEach((_,S)=>{const R=u*_.quick+_.beat,A=w?Math.abs(Math.sin(R*5))*.16:Math.max(0,Math.sin(R*2.2))*.025;p.position.set(_.x,1.08+A,_.z),p.rotation.set(0,-Math.PI/2+Math.sin(R*.6)*.35,Math.sin(R*(w?5:1.1))*.035),p.scale.setScalar(_.tall),p.updateMatrix(),l.setMatrixAt(S,p.matrix),c.setMatrixAt(S,p.matrix),h.setMatrixAt(S,p.matrix);for(let I=0;I<2;I+=1){const P=I===0?-1:1,O=I===0?w||_.lantern||Math.sin(R*.5)>.2:w&&S%2===0;g.position.set(P*.25,1.24,0),g.rotation.set(0,0,P*(O?2.5+Math.sin(R*(w?9:4.5))*.32:.16+Math.sin(R)*.04)),g.updateMatrix(),x.multiplyMatrices(p.matrix,g.matrix),d.setMatrixAt(S*2+I,x),I===0&&_.lantern&&(m.setMatrixAt(E,x),E+=1)}});for(const _ of[l,c,h,d,m])_.instanceMatrix.needsUpdate=!0}}}const Br=90,oa=18,bo=230,la=[-190,-150,-118,-92,-72,-57,-45,-36,-29,-23,-18,-14,-11,-8.5,-6.8,-5.4,-4.2,-3.2,-2.2,0,2.2,3.2,4.2,5.4,6.8,8.5,11,14,18,23,29,36,45,57,72,92,118,150,190];function da(n,e){const t=(Ri(n*.03+9,e*.05)-.5)*26,i=Math.abs(e)<6?.2:1,r=gi+6+t*i,s=gi+cf-6+t*i;return fi(r-8,r+26,n)*(1-fi(s-26,s+8,n))}function pa(n,e){const t=Math.abs(n);let i=t<3?0:-.95*fi(3,6.2,t);const r=fi(7,60,t);i+=r*((Ri(n*.016+40,e*.011)-.32)*24+(Ri(n*.05,e*.05+7)-.5)*5),i+=fi(9,19,t)*(Ri(n*.17+3,e*.17)-.5)*1.1;const s=fi(In-230,In-160,e)*(1-fi(20,50,t));i+=(-.95*fi(3,6.2,t)-i)*s;const a=da(e,n);return i-a*(58+Ri(n*.04,e*.05)*14)}function oA(){const n=Ki(17),e=[],t=[],i=[],r=[],s=(d,f)=>{const m=Math.hypot(d.x,d.z)||1,v=Math.hypot(1,d.up);e.push(d.x,d.y,d.z),i.push(d.x/m/v,d.up/v,d.z/m/v),r.push(Math.atan2(d.z,d.x)*.9,d.y*.45);const M=f?[.026,.062,.05]:[.09,.06,.042];t.push(M[0]+(.72-M[0])*d.snow,M[1]+(.8-M[1])*d.snow,M[2]+(.92-M[2])*d.snow)},a=(d,...f)=>{for(const m of f)s(m,d)},o=(d,f,m,v,M,y)=>({x:Math.cos(d/f*Math.PI*2)*m,y:v,z:Math.sin(d/f*Math.PI*2)*m,snow:M,up:y});for(let d=0;d<6;d+=1){const[f,m,v,M]=[o(d,6,.24,-.6,0,.1),o(d+1,6,.24,-.6,0,.1),o(d+1,6,.13,1.9,0,.1),o(d,6,.13,1.9,0,.1)];a(!1,f,v,m,f,M,v)}const l=7,c=16;for(let d=0;d<l;d+=1){const f=1.95*Math.pow(1-d/(l+.7),.9),m=1.05+d*.82,v=1.5-d*.05,M=d*.41,y=[],p=[];for(let x=0;x<c;x+=1){const u=x%2===0,w=f*(u?.94+n()*.2:.62+n()*.1);y.push(o(x+M,c,f*.46,m+v*(u?.5:.4),u?.65+n()*.3:.1+n()*.2,1.1)),p.push(o(x+M,c,w,m-(u?.3*f*(.7+n()*.6):-.12),u?.12+n()*.4:0,u?.7:.25))}const g={x:.001,y:m+v,z:0,snow:d===l-1?1:.35,up:2};for(let x=0;x<c;x+=1){const u=(x+1)%c;a(!0,g,y[u],y[x],y[x],y[u],p[u],y[x],p[u],p[x])}}const h=new Bt;return h.setAttribute("position",new nt(e,3)),h.setAttribute("normal",new nt(i,3)),h.setAttribute("uv",new nt(r,2)),h.setAttribute("color",new nt(t,3)),h}function lA(n,e){const t=new Et,i=new St;i.box(n.rock,5.4,2.2,4.4,0,-.9,0,2);for(let r=0;r<7;r+=1){const s=.42+r*.36;for(const a of[-1,1])i.bar(n.wood,.2,-2.75,s,a*2,2.75,s,a*2,7).bar(n.wood,.2,a*2.5,s+.18,-2.25,a*2.5,s+.18,2.25,7)}i.box(n.darkWood,4.8,2.5,3.9,0,1.5,0,1.2);for(const r of[-1,1]){i.box(n.darkWood,6.2,.12,3,0,3.55,r*1.22,1.5,r*.62),i.box(n.snow,6.3,.3,3,0,3.75,r*1.22,4,r*.62);for(const s of[-1.4,1.4])i.box(e,.95,1.05,.08,s,1.75,r*2.18,1);i.box(e,.08,.95,.9,r*2.72,1.75,0,1)}return i.box(n.darkWood,.95,1.8,.1,0,1.15,2.2,1).box(n.rock,.8,2.6,.8,1.6,4.3,.5,1).box(n.snow,.9,.16,.9,1.6,5.65,.5,2),i.weld(t,!1),t}function cA(n,e){const t=new Et,i=Dl(n),r=e.snow.clone();r.vertexColors=!0;const s=new Vt({vertexColors:!0,roughness:.92,map:e.snow.map,bumpMap:e.snow.bumpMap,bumpScale:2.4,side:Jn}),a=oA(),o=new w0(1,1),l=o.getAttribute("position");for(let z=0;z<l.count;z+=1){const ne=.72+Ri(l.getX(z)*2+5,l.getY(z)*2+l.getZ(z)*3)*.6;l.setXYZ(z,l.getX(z)*ne,l.getY(z)*ne*.75,l.getZ(z)*ne)}o.computeVertexNormals();const c=new St().bar(e.darkWood,.11,0,-1.2,0,0,6.6,0,7).box(e.darkWood,1.7,.1,.1,0,6.1,0).box(e.darkWood,1.3,.1,.1,0,5.6,0).bar(e.darkWood,.04,-.75,6.1,0,-.75,6.3,0).bar(e.darkWood,.04,.75,6.1,0,.75,6.3,0).one(),h=new St;for(const z of[-.75,.75])for(let ne=0;ne<2;ne+=1)for(let ie=0;ie<8;ie+=1){const de=Re=>6.3-4*Re*(1-Re)*.9;h.bar(e.iron,.018,-9.2+z,de(ie/8)-.95,-(ne+ie/8)*45,-9.2+z,de((ie+1)/8)-.95,-(ne+(ie+1)/8)*45,3)}const d=h.one(),f=new Vt({map:ov(n),color:6965802,emissive:16777215,emissiveMap:ov(n),emissiveIntensity:1.15,roughness:.25}),m=lA(e,f),v=new vn(1,1).rotateX(-Math.PI/2).translate(0,0,.34),M=Math.atan2(-ws.x,-ws.z),y=Math.hypot(ws.x,ws.z)/ws.y,p=n.quality==="low"?330:510,g=Math.ceil((p+bo)/Br)+1,x=n.quality==="low"?34:72,u=[],w=la.length,E=[];for(let z=0;z<oa;z+=1)for(let ne=0;ne<w-1;ne+=1){const ie=z*w+ne;E.push(ie,ie+1,ie+w,ie+1,ie+w+1,ie+w)}for(let z=0;z<g;z+=1){const ne=new Et,ie=new Bt,de=(oa+1)*w,Re=new Zt(new Float32Array(de*3),3),Ce=new Zt(new Float32Array(de*3),3),ze=new Zt(new Float32Array(de*3),3),Ue=new Zt(new Float32Array(de*2),2);ie.setAttribute("position",Re),ie.setAttribute("normal",ze),ie.setAttribute("color",Ce),ie.setAttribute("uv",Ue),ie.setIndex(E);const Ye=new at(ie,r);Ye.receiveShadow=!0,Ye.frustumCulled=!1;const qe=new $r(a,s,x),yt=new $r(o,e.rock,12),ht=new $r(c,e.darkWood,2);for(const $e of[qe,yt,ht])$e.frustumCulled=!1,ne.add($e);ht.castShadow=!0;const $=new $r(v,e.shade,x+14);$.frustumCulled=!1,$.renderOrder=1;const It=m.clone();ne.add($,It);const et=new at(d,e.iron);et.frustumCulled=!1,ne.add(Ye,et),t.add(ne),u.push({index:-9999,mesh:Ye,place:Re,tint:Ce,face:ze,uv:Ue,pines:qe,rocks:yt,poles:ht,shades:$,cabin:It,holder:ne})}const _=new Ft,S=new Ft;S.rotation.order="YXZ";const R=new K,A=(z,ne)=>{z.index=ne;const ie=ne*Br,{place:de,tint:Re,face:Ce,uv:ze}=z;for(let $e=0;$e<=oa;$e+=1){const Me=ie+$e/oa*Br;for(let Ke=0;Ke<w;Ke+=1){const Se=la[Ke],Ie=$e*w+Ke,C=pa(Se,Me);de.setXYZ(Ie,Se,C,-(Me-ie));const T=.8;R.set((pa(Se-T,Me)-pa(Se+T,Me))/(2*T),1,(pa(Se,Me+T)-pa(Se,Me-T))/(2*T)).normalize(),Ce.setXYZ(Ie,R.x,R.y,R.z);const J=1-fi(.55,.85,R.y),ve=Math.abs(Se)<3?.62:0,me=Math.max(J,ve),W=Ri(Se*.3,Me*.3)*.14;Re.setXYZ(Ie,.92-me*(.68-W),.95-me*(.69-W),1-me*(.68-W)),ze.setXY(Ie,Se/7,Me/7.5)}}de.needsUpdate=!0,Re.needsUpdate=!0,Ce.needsUpdate=!0,ze.needsUpdate=!0;const Ue=Ki(ne*7919+13);let Ye=0;const qe=($e,Me)=>{let Ke=0;for(;Ke<w-2&&la[Ke+1]<$e;)Ke+=1;const Se=Math.min(1,Math.max(0,($e-la[Ke])/(la[Ke+1]-la[Ke]))),Ie=Math.min(oa-.001,Math.max(0,(Me-ie)/Br*oa)),C=Math.floor(Ie),T=de.getY(C*w+Ke)*(1-Se)+de.getY(C*w+Ke+1)*Se,J=de.getY((C+1)*w+Ke)*(1-Se)+de.getY((C+1)*w+Ke+1)*Se;return T+(J-T)*(Ie-C)},yt=($e,Me,Ke,Se)=>{const Ie=Ke*y,C=qe($e+Math.sin(M)*Ie*.7,Me-Math.cos(M)*Ie*.7)-qe($e,Me);S.position.set($e,qe($e,Me)+.16,-(Me-ie)),S.rotation.set(-Math.atan2(C,Ie*.7),M,0),S.scale.set(Se,1,Ie),S.updateMatrix(),z.shades.setMatrixAt(Ye,S.matrix),Ye+=1},ht=ie+20+Ue()*50,$=(Ue()<.5?-1:1)*(21+Ue()*13),It=ne>1&&Ue()<.42&&ht<In-320&&da(ht-30,$)+da(ht+30,$)<.01;z.cabin.visible=It,It&&(z.cabin.position.set($,qe($,ht)+.25,-(ht-ie)),z.cabin.rotation.y=(Ue()-.5)*.9+($>0?Math.PI/2:-Math.PI/2),yt($,ht,4.4,9));let et=0;for(let $e=0;$e<x;$e+=1){const Me=Ue()<.5?-1:1,Ke=14.5+Math.pow(Ue(),1.4)*104,Se=ie+Ue()*Br,Ie=Me*Ke,C=Ri(Ie*.02+70,Se*.014+3),T=da(Se,Ie)>.02||C<.4||Se>In-180&&Ke<46,J=.75+Ue()*1.15,[ve,me,W,se]=[(Ue()-.5)*.09,Ue()*6,(Ue()-.5)*.09,.9+Ue()*.4];T||It&&Math.abs(Ie-$)<7&&Math.abs(Se-ht)<7||(_.position.set(Ie,qe(Ie,Se)-.1,-(Se-ie)),_.rotation.set(ve,me,W),_.scale.set(J,J*se,J),_.updateMatrix(),z.pines.setMatrixAt(et,_.matrix),et+=1,yt(Ie,Se,J*se*5.6,J*4.4))}z.pines.count=et;for(let $e=0;$e<12;$e+=1){const Me=(Ue()<.5?-1:1)*(10+Ue()*40),Ke=ie+Ue()*Br,Se=Ke>In-180&&Math.abs(Me)<24?0:.5+Ue()*Ue()*3;_.position.set(Me,qe(Me,Ke),-(Ke-ie)),_.rotation.set(Ue()*3,Ue()*6,0),_.scale.setScalar(Se),_.updateMatrix(),z.rocks.setMatrixAt($e,_.matrix),Se>0&&yt(Me,Ke,Se*1.3,Se*3.2)}for(let $e=0;$e<2;$e+=1)_.position.set(-9.2,-.95,-$e*45),_.rotation.set(0,0,0),_.scale.setScalar(da(ie+$e*45,-9.2)>.3?0:1),_.updateMatrix(),z.poles.setMatrixAt($e,_.matrix);z.shades.count=Ye,z.shades.instanceMatrix.needsUpdate=!0,z.pines.instanceMatrix.needsUpdate=!0,z.rocks.instanceMatrix.needsUpdate=!0,z.poles.instanceMatrix.needsUpdate=!0},I=new St;for(const z of[-.75,.75])I.box(e.steel,.07,.13,p+bo,z,.08,(bo-p)/2,4);for(const z of I.weld(t))z.castShadow=!1;const P=.9,O=n.quality==="low"?130:230,N=new $r(new St().box(e.darkWood,2.6,.12,.26,0,0,0).one(),e.darkWood,O);N.receiveShadow=!0,N.frustumCulled=!1;for(let z=0;z<O;z+=1)_.position.set(0,-.02,(z-O*.72)*P),_.rotation.set(0,0,0),_.scale.setScalar(1),_.updateMatrix(),N.setMatrixAt(z,_.matrix);t.add(N);const V=new Et,k=new St,L=cf+10;for(const z of[-1,1]){k.box(e.red,.35,.5,L,z*2.5,-.35,-L/2,3),k.box(e.red,.18,.18,L,z*2.75,1.15,-L/2,3),k.box(e.red,.3,.4,L,z*2.2,-5.2,-L/2,3);for(let ne=0;ne<=40;ne+=1){const ie=-(ne/40)*L;k.box(e.red,.14,1.5,.14,z*2.75,.45,ie),ne<40&&k.bar(e.red,.09,z*2.35,ne%2?-5.1:-.5,ie,z*2.35,ne%2?-.5:-5.1,ie-L/40,5)}}for(let z=0;z<=25;z+=1)k.box(e.iron,5,.22,.3,0,-.32,-(z/25)*L);for(let z=1;z<5;z+=1){const ne=-(z/5)*L;for(const ie of[-1,1])for(const de of[-1,1])k.bar(e.red,.24,ie*2.2,-5.2,ne+de*1.4,ie*6.2,-66,ne+de*3.4,6);for(let ie=0;ie<5;ie+=1){const de=-10-ie*11,Re=2.2+(-5.2-de)/61*4;k.box(e.red,Re*2,.24,.24,0,de,ne),k.bar(e.red,.1,-Re,de,ne,Re+.7,de-11,ne,5),k.bar(e.red,.1,Re,de,ne,-Re-.7,de-11,ne,5)}}for(const z of k.weld(V))z.castShadow=!1,z.frustumCulled=!1;t.add(V);const B=new Vt({color:3803654,emissive:16722452,emissiveIntensity:5}),G=z=>{const ne=new Et,ie=new St,de=z==="portal"?e.red:e.darkWood;if(ie.box(de,.3,un+1.8,.3,-2.75,un/2-.4,0).box(de,.3,un+1.8,.3,2.75,un/2-.4,0),ie.box(de,6,.42,.34,0,un+.21,0),ie.bar(de,.09,-2.7,un-1,0,-1.7,un+.05,0).bar(de,.09,2.7,un-1,0,1.7,un+.05,0),z==="shed"){ie.box(e.darkWood,6.6,.12,9,0,un+.5,0),ie.box(e.snow,6.7,.3,9,0,un+.68,0,5);for(const ze of[-1,1])ie.box(e.darkWood,.1,1.3,9,ze*2.95,2.2,0)}else ie.box(e.snow,5.9,.12,.36,0,un+.47,0);const Re=new Pn(.045,.4,5).rotateX(Math.PI),Ce=Ki(z.length);for(let ze=0;ze<13;ze+=1)ie.add(e.steel,Re,-2.4+ze*.4,un-.1,.1,0,0,0,1,.5+Ce(),1);ie.add(B,new mt(.13,12,8),-2.1,un-.16,.12).add(B,new mt(.13,12,8),2.1,un-.16,.12),ie.weld(ne);for(const ze of[-2.1,2.1]){const Ue=new Sl(new qa({map:i,color:16723992,transparent:!0,opacity:.9,blending:Wn,depthWrite:!1,fog:!1}));Ue.position.set(ze,un-.16,.2),Ue.scale.setScalar(1.7),ne.add(Ue)}return ne.visible=!1,t.add(ne),ne},Z={gantry:[0,1,2,3,4,5].map(()=>G("gantry")),shed:[0,1,2,3,4,5,6,7,8,9].map(()=>G("shed")),portal:[0,1,2,3].map(()=>G("portal"))};let Q=[];const ge=new Et,xe=new St,q=ha+34;xe.box(e.rock,7,1.5,q,5.6,.25,q/2-16,4),xe.box(e.wood,7.1,.1,q,5.6,1.03,q/2-16,2),xe.box(e.snow,3,.1,q,7.7,1.1,q/2-16,6),xe.box(e.rock,6,5.4,34,13,2.2,38,3);for(const z of[-1,1])xe.box(e.snow,4.6,.35,36,13+z*1.9,5.9,38,6,0,0,-z*.55);xe.box(e.rock,5.4,9.5,5.4,13,4.2,16,3),xe.add(e.snow,new Pn(4.6,4,4).rotateY(Math.PI/4),13,10.9,16);for(let z=0;z<6;z+=1){const ne=24+z*6;xe.bar(e.green,.12,6.6,1,ne,6.6,4.9,ne,8),xe.bar(e.green,.08,6.6,4,ne,8.4,4.9,ne,6)}xe.box(e.green,4.6,.16,33,8,5,39,3,0,0,.08),xe.box(e.snow,4.7,.16,33,8,5.14,39,5,0,0,.08),xe.box(e.red,4,.5,.5,0,1.15,-15).box(e.darkWood,.5,2.4,.8,-1.2,.6,-15.4).box(e.darkWood,.5,2.4,.8,1.2,.6,-15.4);for(let z=0;z<9;z+=1)xe.add(f,new vn(1.5,1.9).rotateY(-Math.PI/2),9.95,2.9,23.5+z*3.6).box(e.darkWood,.1,.12,1.8,9.92,1.88,23.5+z*3.6);const X=eA(n),D=new Vt({map:X,emissive:16770222,emissiveMap:X,emissiveIntensity:1.1,roughness:.4});xe.add(D,new Lr(1.3,28).rotateY(-Math.PI/2),10.24,7.4,16),xe.add(e.brass,new gn(1.32,.1,8,32).rotateY(Math.PI/2),10.2,7.4,16),xe.box(e.iron,.06,1,.1,10.16,7.8,16).box(e.iron,.06,.1,.75,10.16,7.4,16.3);const j=new Vt({color:4204556,emissive:16760944,emissiveIntensity:5}),ce=[2,20,40,60,80,100,120];for(const z of ce)xe.bar(e.iron,.07,3.6,1,z,3.6,4.6,z,8).bar(e.iron,.045,3.6,4.5,z,3,4.75,z,6),xe.add(j,new mt(.17,14,10),2.95,4.55,z).add(e.iron,new Pn(.33,.22,14),2.95,4.8,z);xe.weld(ge);const ye=new at(new vn(5.2,1),new Vt({map:av(n,"FAR HARROW"),roughness:.6,emissive:16777215,emissiveMap:av(n,"FAR HARROW"),emissiveIntensity:.35,side:Jn}));ye.position.set(6.55,3.9,60),ye.rotation.y=-Math.PI/2,ge.add(ye);for(const z of ce){const ne=new Sl(new qa({map:i,color:16756832,transparent:!0,opacity:.8,blending:Wn,depthWrite:!1,fog:!1}));ne.position.set(2.95,4.5,z),ne.scale.setScalar(3),ge.add(ne);const ie=new at(new vn(9,14).rotateX(-Math.PI/2),new lr({map:i,color:16752720,transparent:!0,opacity:.35,blending:Wn,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));ie.position.set(5.6,1.17,z),ge.add(ie)}const Oe=aA(e);ge.add(Oe.group),ge.visible=!1,t.add(ge);const F={group:t,gorge:0,setBeams(z){Q=z},update(z,ne){const ie=Math.floor((z-bo)/Br);for(let Re=0;Re<g;Re+=1){const Ce=ie+Re,ze=u[(Ce%g+g)%g];ze.index!==Ce&&A(ze,Ce),ze.holder.position.z=z-Ce*Br}N.position.z=z%P,F.gorge=da(z-40,12),V.position.z=z-(gi-2),V.visible=V.position.z>-p&&V.position.z-L<bo;const de={gantry:0,shed:0,portal:0};for(const Re of[Z.gantry,Z.shed,Z.portal])for(const Ce of Re)Ce.visible=!1;for(const Re of Q){const Ce=z-Re.at;if(Ce>130||Ce<-Math.min(p,420))continue;const ze=Z[Re.kind];if(de[Re.kind]>=ze.length)continue;const Ue=ze[de[Re.kind]];de[Re.kind]+=1,Ue.visible=!0,Ue.position.z=Ce}ge.position.z=z-In,ge.visible=ge.position.z>-p-40,ge.visible&&Oe.update(ne,z>=In-40),B.emissiveIntensity=3.5+Math.sin(ne*8)*2}};return F}const ca=(n,e,t,i)=>{const r=new Et;return r.position.set(e,t,i),n.add(r),r};function uA(n,e,t,i){const r=new Et,s=Dl(n),a=new Vt({color:795184,emissive:9431295,emissiveIntensity:6,roughness:.3}),o=(x,u)=>new Vt({map:e.snow.map,bumpMap:e.rock.bumpMap,bumpScale:2.2,color:x,roughness:.3,metalness:.12,emissive:u,emissiveIntensity:1,flatShading:!0,transparent:!0}),l=(x,u,w,E,_,S)=>{const R=new Sl(new qa({map:s,color:x,blending:Wn,depthWrite:!1,transparent:!0,opacity:.6}));return R.position.set(E,_,S),R.scale.setScalar(u),w.add(R),R},c=x=>{const u=o(x?8368860:4353950,x?1854072:929874),w=Ki(x?77:12),E=new Et;E.scale.setScalar(x?1.55:1.08);const _=new at(new vn(1.1,2).rotateX(-Math.PI/2),e.shade);_.position.y=.03,_.renderOrder=1,E.add(_);const S=ca(E,0,.62,0),R=new St;R.add(u,new mt(.24,12,9),0,.03,.3,0,0,0,.86,1.05,1.25),R.add(u,new pi(.17,.42,4,10).rotateX(Math.PI/2),0,.03,-.08),R.add(u,new mt(.19,12,8),0,.02,-.42,0,0,0,.9,1,1.15),R.add(u,new pi(.13,.22,4,10),0,.2,.52,.85);const A=new Pn(.045,.3,4);for(let L=0;L<16;L+=1){const B=-1.9+L/15*3.8;R.add(u,A,Math.sin(B)*.19,.17+Math.cos(B)*.17,.4-w()*.08,-.95,0,-B*.7,1,.8+w()*.7,1)}for(let L=0;L<11;L+=1)R.add(u,A,(w()-.5)*.1,.24,.28-L*.078,-.75,0,(w()-.5)*.6,.9,.55+w()*.6,.9);R.weld(S);const I=ca(S,0,.36,.66),P=new St;P.add(u,new mt(.145,12,9),0,0,0,0,0,0,.95,.9,1.1),P.add(u,new vt(.05,.095,.26,7).rotateX(Math.PI/2),0,-.03,.2),P.add(u,new vt(.03,.055,.2,6).rotateX(Math.PI/2),0,-.1,.16,.22);for(const L of[-1,1])P.add(u,new Pn(.055,.2,4),L*.085,.16,-.03,-.12,0,-L*.18),P.add(a,new mt(.024,8,6),L*.068,.035,.125),P.add(a,new Pn(.011,.06,4).rotateX(Math.PI),L*.032,-.085,.29);if(x)for(let L=0;L<9;L+=1){const B=-1.3+L/8*2.6;P.add(u,new Pn(.03,.42,5),Math.sin(B)*.13,.13+Math.cos(B)*.12,-.05,-.35,0,-B*.8,1,.7+L%2*.5,1)}P.weld(I);const O=l(7331071,.75,I,0,.03,.2),N=ca(S,0,.08,-.6),V=new St;V.add(u,new Pn(.085,.4,7).rotateX(-Math.PI/2),0,0,-.27).add(u,new Pn(.09,.2,7).rotateX(Math.PI/2),0,0,.02),V.weld(N);const k=[];for(const L of[!0,!1])for(const B of[!0,!1]){const G=ca(S,(B?-1:1)*.13,-.04,L?.34:-.42);new St().add(u,new pi(L?.06:.08,.2,3,7),0,-.13,0).weld(G);const Z=ca(G,0,-.28,0);new St().add(u,new pi(.042,.2,3,6),0,-.13,0).add(u,new mt(.06,7,5),0,-.27,.03,0,0,0,1,.6,1.3).weld(Z),k.push({top:G,low:Z,front:L,left:B})}return E.visible=!1,r.add(E),{root:E,body:S,head:I,tail:N,legs:k,coat:u,shine:O,stride:w()*6,spin:0}},h=()=>{const x=o(15004415,3893132),u=new Et;u.scale.setScalar(1.35);const w=new St;w.add(x,new mt(.17,12,9),0,0,0,0,0,0,.95,.9,1.5),w.add(x,new mt(.14,12,9),0,.06,.25),w.add(x,new Lr(.12,12),-.05,.07,.385,0,-.25).add(x,new Lr(.12,12),.05,.07,.385,0,.25),w.add(a,new mt(.035,8,6),-.055,.085,.385).add(a,new mt(.035,8,6),.055,.085,.385),w.add(e.steel,new Pn(.02,.07,5).rotateX(2.4),0,.03,.4);for(let R=0;R<5;R+=1)w.add(x,new di(.06,.012,.3),(R-2)*.05,0,-.36,0,(R-2)*.13);for(const R of[-1,1])w.add(e.steel,new Pn(.02,.12,5).rotateX(Math.PI-.5),R*.07,-.17,.08);w.weld(u);const E=[-1,1].map(R=>{const A=ca(u,R*.1,.05,.05),I=new St;I.add(x,new pi(.035,.62,3,6).rotateZ(Math.PI/2),R*.36,0,.06);for(let P=0;P<9;P+=1){const O=.12+P*.075;I.add(x,new di(.095,.012,.3+Math.sin(P/8*2.4)*.12),R*O,0,-.12,0,-R*P*.07)}return I.weld(A),A}),_=l(16752704,.7,u,0,-.22,.1),S=l(10479871,.9,u,0,.08,.42);return u.visible=!1,r.add(u),{root:u,wings:E,coat:x,ember:_,shine:S,spin:0}},d=[0,1,2,3].map(()=>c(!1)),f=c(!0),m=[0,1,2,3].map(()=>h()),v=(x,u,w,E,_,S,R,A)=>t.emit({x,y:u,z:w,vx:E,vy:_,vz:S,life:.7,size:R,grow:.9,r:.62,g:.76,b:.95,alpha:A}),M=(x,u,w,E,_)=>{x.root.visible=!0;const S=u.state==="chase";x.root.position.set(u.x,S?pa(u.x,_.s-u.z)+.05:u.y,u.z),x.root.rotation.set(0,u.facing,0);const R=S?1:u.state==="prowl"?Math.min(1,Math.abs(u.vz)/4):0;x.stride+=w*(S?17:4+R*11);const A=x.stride;let I=0,P=Math.sin(A)*.12*R,O=-P*.8,N=0,V=.5-R*.4;u.state==="smother"&&(I=.2,P=.18,O=.35+Math.sin(E*14)*.14,V=-.4),u.state==="crouch"&&(I=.24,P=.16+Math.sin(E*46)*.012,O=-.2,V=-.9),(u.state==="spring"||u.state==="leap")&&(N=1,P=u.state==="leap"?-.35+Math.min(1,u.t/Kn.leap)*.6:-.12),u.state==="recover"&&(O=Math.sin(E*22)*.3,I=.08),x.body.position.y=.62-I+Math.abs(Math.cos(A))*.07*R,x.body.rotation.x=P,x.head.rotation.x=O,x.head.rotation.y=u.state==="recover"?Math.sin(E*26)*.35:0,x.tail.rotation.x=V+Math.sin(E*7)*.1;for(const k of x.legs){const L=A+(k.front?0:2.5)+(k.left?.55:0),B=Math.sin(L)*.95*R;k.top.rotation.x=B+N*(k.front?-1.25:1.1)-I*(k.front?2.6:-1.9)-P,k.low.rotation.x=(k.front?-1:1)*Math.max(0,Math.cos(L))*.9*R+I*(k.front?4.4:-4.2)-N*(k.front?-.25:.3)}u.state==="flung"?(x.spin+=w*9,x.root.rotation.set(x.spin,u.facing,x.spin*.7)):x.spin=0,x.coat.emissiveIntensity=.85+u.struck*7+(u.state==="crouch"?.35+Math.sin(E*30)*.35:0),x.shine.material.opacity=u.state==="crouch"?.75:.45,x.shine.scale.setScalar(u.state==="crouch"?.95:.7),S&&Math.random()<w*26?v(u.x,x.root.position.y+.15,u.z+.4,(Math.random()-.5)*2,1.4,_.speed*.6,.5,.35):u.state==="smother"&&Math.random()<w*34?v(u.x+Math.sin(u.facing)*.8+(Math.random()-.5)*.4,u.y+.6+Math.random()*.6,u.z+Math.cos(u.facing)*.8,(Math.random()-.5)*1.4,.3,1.2,.35,.6):!S&&Math.random()<w*(u.old?22:7)&&v(u.x+(Math.random()-.5)*.4,u.y+.5+Math.random()*.5,u.z,0,.3,3,.35,.3)},y=(x,u,w,E)=>{if(x.root.visible=!0,x.root.position.set(u.x,u.y,u.z),u.state==="flung")x.spin+=w*11,x.root.rotation.set(x.spin,x.spin*.6,x.spin*.3);else{x.spin=0;const S=Math.hypot(u.vx,u.vz);x.root.rotation.set(S>.5?-Math.atan2(u.vy,S)*.7:0,Math.atan2(u.vx,u.vz),0,"YXZ"),u.state==="glide"&&(x.root.rotation.y=Math.atan2(-u.side*.3,-u.from))}const _=u.state==="dive"?.55+Math.sin(E*9)*.06:Math.sin(E*11+u.id)*.65;x.wings.forEach((S,R)=>{const A=R===0?-1:1;S.rotation.z=A*_,S.rotation.y=u.state==="dive"?A*.55:0}),x.ember.visible=u.carries,x.coat.emissiveIntensity=u.state==="flung"?5:1,x.shine.material.opacity=u.state==="dive"?.95:.45,x.shine.scale.setScalar(u.state==="dive"?1.3:.8),u.state==="dive"&&Math.random()<w*40&&v(u.x,u.y,u.z,0,0,0,.3,.4),u.carries&&Math.random()<w*40&&i.emit({x:u.x,y:u.y-.25,z:u.z,vx:0,vy:.4,vz:2,life:.6,size:.1,r:2.6,g:1.1,b:.3})},p=[...d,f,...m].map(x=>({root:x.root,size:x.root.scale.x}));let g=!1;return{group:r,warm(x){g=!0;for(const{root:u}of p)u.visible=!0,u.position.copy(x),u.scale.setScalar(.001)},update(x,u,w,E){if(g){g=!1;for(const{root:S,size:R}of p)S.scale.setScalar(R)}for(const S of d)S.root.visible=!1;for(const S of m)S.root.visible=!1;f.root.visible=!1;let _=0;for(const S of w.pack.wolves){const R=S.old?f:_<d.length?d[_]:null;if(S.old||(_+=1),!R)continue;M(R,S,x,u,w);const A=R.root.position.distanceTo(E);R.coat.opacity=Math.max(.3,Math.min(1,(A-(S.old?2.8:1.5))/1.8))}w.pack.owls.forEach((S,R)=>{R<m.length&&y(m[R],S,x,u)})}}}function fA(n){const e=(k,L=.92)=>new Vt({map:n.cloth.map,bumpMap:n.cloth.bump,bumpScale:1.5,color:k,roughness:L}),t=e(3099256),i=e(3814704),r=e(4860954,.55),s=e(12729122),a=e(14195314,.7),o=e(9143160);for(const k of[t,s,a])k.emissive.copy(k.color),k.emissiveIntensity=.06;const l=new Et,c=new Et;l.add(c);const h=(k,L,B,G)=>{const Z=new Et;return Z.position.set(L,B,G),k.add(Z),Z},d=h(c,0,.82,0),f=h(d,0,0,0),m=new St;m.add(t,new pi(.235,.3,6,16),0,.33,0,0,0,0,1.08,1,.82),m.add(t,new vt(.245,.36,.42,18,1,!1),0,-.03,0,0,0,0,1,1,.85),m.add(r,new gn(.25,.035,8,24).rotateX(Math.PI/2),0,.16,0,0,0,0,1.04,1.3,.86),m.add(n.brass,new di(.09,.07,.03),0,.16,.225);for(let k=0;k<3;k+=1)for(const L of[-1,1])m.add(n.brass,new mt(.02,8,6),L*.075,.27+k*.1,.19);m.add(t,new gn(.14,.06,8,18).rotateX(Math.PI/2),0,.59,0),m.add(s,new gn(.135,.055,8,18).rotateX(Math.PI/2),0,.63,0,.15),m.weld(f);const v=h(f,0,.74,.01),M=new St;M.add(a,new mt(.15,20,14),0,.03,0,0,0,0,.95,1.08,1),M.add(a,new mt(.035,10,8),0,.02,.15),M.add(o,new mt(.13,14,10),0,-.055,.055,0,0,0,.95,.75,.9),M.add(o,new mt(.152,16,10),0,.035,-.02,0,0,0,1,1,1),M.add(t,new vt(.185,.16,.1,20),0,.17,-.01),M.add(r,new vt(.163,.163,.045,20),0,.115,0),M.add(r,new vt(.16,.16,.02,20,1,!1,-1.1,2.2),0,.1,.055,.18,0,0,1,1,1.25);for(const k of[-1,1])M.add(n.brass,new gn(.045,.013,8,16),k*.055,.17,.165),M.add(n.steel,new Lr(.043,14),k*.055,.17,.167);M.weld(v);const y=(k,L,B,G,Z,Q,ge,xe,q)=>{const X=h(k,L,B,0);new St().add(G,new pi(ge,xe-ge,4,12),0,-xe/2,0).weld(X);const D=h(X,0,-xe,0),j=new St().add(Z,new pi(ge*.88,xe-ge,4,12),0,-xe/2,0);return q?j.add(Q,new pi(.075,.13,4,10).rotateX(Math.PI/2),0,-xe+.02,.05).add(Q,new vt(.095,.085,.2,12),0,-xe+.14,0):j.add(Q,new mt(.075,12,8),0,-xe+.02,0).add(Q,new vt(.085,.075,.09,12),0,-xe+.09,0),j.weld(D),{top:X,mid:D}},p=[y(d,-.12,0,i,i,r,.1,.39,!0),y(d,.12,0,i,i,r,.1,.39,!0)],g=[y(f,-.29,.52,t,t,r,.078,.29,!1),y(f,.29,.52,t,t,r,.078,.29,!1)],x=[];let u=h(f,.05,.62,-.13);for(let k=0;k<6;k+=1){const L=h(u,0,0,k===0?0:-.13);new St().add(s,new di(.13-k*.004,.025,.14),0,0,-.065).weld(L),x.push(L),u=L}const w=h(d,-.3,.1,.08);new St().add(n.brass,new vt(.055,.065,.03,12),0,-.2,0).add(n.brass,new Pn(.065,.06,12),0,-.03,0).add(n.brass,new gn(.04,.008,6,12),0,.02,0).weld(w);const E=new Vt({color:4204044,emissive:16753989,emissiveIntensity:5}),_=new at(new vt(.045,.045,.13,12),E);_.position.y=-.12,w.add(_);const S=new Et;new St().bar(n.wood,.022,0,0,0,0,0,.85,8).add(n.steel,new di(.26,.02,.3),0,-.01,.98).add(n.steel,new di(.02,.06,.3),.13,.02,.98).add(n.steel,new di(.02,.06,.3),-.13,.02,.98).bar(n.wood,.02,-.08,0,0,.08,0,0,6).weld(S),f.add(S);const R=new at(new Ll(.13,0),n.coal);R.position.set(0,.07,.98),S.add(R);let A=0,I=0,P=0,O=0,N=0;const V=(k,L,B,G)=>k+(L-k)*(1-Math.exp(-B*G));return{group:l,lantern:w,update(k,L){A+=k*(L.grounded?2.6+L.speed*9.5:3),I=V(I,L.ducked?1:0,k,16),O=V(O,L.grounded?0:1,k,14);const B=L.speed*(1-O)*(1-I*.6),G=Math.sin(A),Z=Math.sin(L.time*2.1)*.012,Q=L.gust*Math.cos(L.facing);P=V(P,Q*.3,k,8),c.rotation.z=P+(L.stunned?Math.sin(L.time*25)*.08:0),c.rotation.x=L.falling?c.rotation.x+k*5:V(c.rotation.x,B*.2+(L.stunned?-.45:0),k,12);const ge=Math.sin(L.time*2)*.004;d.position.y=.82-I*.43+Math.abs(Math.cos(A))*.06*B-(L.working!=="none"?.06:0)+ge,f.rotation.x=I*1.05+O*(L.climb>0?.1:.25),f.rotation.y=G*.12*B,f.scale.y=1+Z,v.rotation.x=-I*.75,v.rotation.y=(1-B)*Math.sin(L.time*.7)*.25*(1-I),p.forEach((X,D)=>{const j=D===0?1:-1,ce=Math.sin(A)*j;X.top.rotation.x=-ce*.95*B-I*1.45-O*(j>0?.9:-.25),X.mid.rotation.x=Math.max(0,Math.cos(A)*j)*1.25*B+.12*B+I*2.1+O*(j>0?1.1:.7)}),N=V(N,L.flash>.25?1:0,k,L.flash>.25?30:9);const xe=L.swing>0;if(L.blow>0){const X=L.blow;f.rotation.y=X<.22?-(X/.22)*1.2:-1.2+Math.min(1,(X-.22)/.42)*2.6,f.rotation.x+=.22,c.rotation.z+=Math.sin(X*Math.PI)*.12}if(g.forEach((X,D)=>{const j=D===0?1:-1;let ye=Math.sin(A)*j*.9*B-.1-I*.4-O*.9,Oe=j*-(.1+O*.75),F=-.35-B*.95-I*.5;if(L.working==="lamp"&&(ye=D===1?-1.35+Math.sin(L.time*11)*.09:-.95,F=-.45,Oe=j*.1),L.working==="fire"&&(ye=D===0?-1.15+Math.sin(L.time*7)*.05:-.5,F=-.35,Oe=j*.12),L.working==="lever"){const z=Math.sin(L.time*6)*.25;ye=-.95+z,F=-.5-z,Oe=j*.18}L.blow>0&&(ye=-1.15,F=-.25,Oe=j*.05),N>.05&&D===0&&(ye=-2.7,F=-.15,Oe=.1),(xe||L.inCab&&L.working!=="fire")&&(ye=-.75-(xe?Math.sin(L.swing*Math.PI)*.45:0)+(D===1?.22:0),F=-.75,Oe=j*.22),X.top.rotation.x=V(X.top.rotation.x,ye,k,20),X.top.rotation.z=V(X.top.rotation.z,Oe,k,20),X.mid.rotation.x=V(X.mid.rotation.x,F,k,20)}),L.inCab&&L.working!=="fire"){S.scale.setScalar(1);const X=L.swing,D=xe?X<.45?-Math.sin(X/.45*Math.PI)*.3:Math.sin((X-.45)/.55*Math.PI)*.45:0;S.position.set(-.06,.12+(xe?Math.sin(X*Math.PI)*.16:0),.12+D),S.rotation.set(.25-D*.4,0,0),f.rotation.y=xe&&X<.45?Math.sin(X/.45*Math.PI)*.75:0,f.rotation.x+=D>0?D*.6:0,R.visible=xe&&X>.2&&X<.62}else L.blow>0?(S.position.set(0,.4,.3),S.rotation.set(-.42,0,.9),S.scale.setScalar(1.15),R.visible=!1):(S.scale.setScalar(1),S.position.set(.22,.72,-.27),S.rotation.set(Math.PI/2+.05,.5,0),R.visible=!1);x.forEach((X,D)=>{const j=Math.sin(L.time*11-D*.9)*(.13+D*.03);X.rotation.x=(D===0?.25-B*.2-f.rotation.x:.03)+j*.8,X.rotation.y=j*.7+L.gust*Math.cos(L.facing)*(D===0?.9:.14)}),w.rotation.x=Math.sin(A)*.35*B-f.rotation.x*.2,w.rotation.z=Math.sin(L.time*3)*.07;const q=L.working==="fire"?.75:0;w.position.set(-.3+q*.1,.1+N*1.15+q*.45,.08+N*.12+q*.62),E.emissiveIntensity=L.fire<.02?.1:1.4+L.fire*4.6+L.flash*9}}}const hA=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,dA=`
uniform sampler2D tDiffuse;
varying vec2 vUv;
ivec2 last;
bool sound(vec3 c) { return c.r >= 0.0 && c.g >= 0.0 && c.b >= 0.0 && c.r < 60000.0 && c.g < 60000.0 && c.b < 60000.0; }
float peak(vec3 c) { return max(c.r, max(c.g, c.b)); }
vec3 beside(ivec2 at, ivec2 off) {
  vec3 c = texelFetch(tDiffuse, clamp(at + off, ivec2(0), last), 0).rgb;
  return sound(c) ? c : vec3(0.0);
}
void main() {
  ivec2 at = ivec2(gl_FragCoord.xy);
  last = textureSize(tDiffuse, 0) - 1;
  vec3 c = texelFetch(tDiffuse, clamp(at, ivec2(0), last), 0).rgb;
  vec3 l = beside(at, ivec2(-2, 0));
  vec3 r = beside(at, ivec2(2, 0));
  vec3 u = beside(at, ivec2(0, 2));
  vec3 d = beside(at, ivec2(0, -2));
  // A lamp is bright all round. A hairline is bright along itself only, and dark to one pair of sides.
  float allowed = 2.6 + 3.0 * min(max(peak(l), peak(r)), max(peak(u), peak(d)));
  if (!sound(c)) c = (l + r + u + d) * 0.25;
  c *= min(1.0, min(allowed, 24.0) / max(peak(c), 0.0001));
  gl_FragColor = vec4(c, 1.0);
}`;function pA(){return new Tx(new hn({uniforms:{tDiffuse:{value:null}},vertexShader:hA,fragmentShader:dA,depthTest:!1,depthWrite:!1}))}function mA(n){const e=new y0,t=new mt(20,24,12),i=t.getAttribute("position"),r=new Float32Array(i.count*3);for(let l=0;l<i.count;l+=1){const c=Math.min(1,Math.max(0,i.getY(l)/20*.5+.5));r[l*3]=.05+c*.09,r[l*3+1]=.07+c*.15,r[l*3+2]=.12+c*.27}t.setAttribute("color",new Zt(r,3)),e.add(new at(t,new lr({side:Nn,vertexColors:!0})));const s=(l,c,h,d,f,m,v)=>{const M=new lr;M.color.setRGB(f,m,v);const y=new at(new mt(d,12,8),M);y.position.set(l,c,h),e.add(y)};s(-9,12,-9,2.6,5,7,10),s(3,3,14,2.6,9,4,1.4);const a=new Tl(n.renderer),o=a.fromScene(e,.04).texture;return a.dispose(),o}function gA(n){const e=K3(n),t=Z3(n),i=Q3(n),r=q3(n),s=j3(n),a=(o,l,c,h,d)=>new Vt({map:o.map,bumpMap:o.bump,bumpScale:d,color:l,roughness:c,metalness:h});return{iron:a(e,3422788,.42,.8,1.4),red:a(e,9380888,.45,.35,1.2),green:a(e,2312506,.4,.45,1.2),brass:a(e,14263361,.28,.95,.6),steel:a(e,10134445,.32,.9,.6),wood:a(t,16777215,.8,0,2),darkWood:a(t,9075312,.85,0,2),charred:a(t,2760989,.95,0,3),roof:a(i,16777215,.82,.05,2.5),coal:a(s,1908774,.62,.1,3),snow:a(r,16777215,.88,0,2.2),rock:a(s,16777215,.9,0,5),cloth:J3(n),shade:new lr({map:Dl(n),color:264466,transparent:!0,opacity:.72,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-8,polygonOffsetUnits:-40})}}const vA={clear:{drain:.0078,lampLife:205,gustGap:14,push:.85,beams:1.15,harm:.72,stormLow:0,stormHigh:.6,more:0,crouch:.75,oldHealth:3,bonus:1,passes:1},frost:{drain:.009,lampLife:170,gustGap:11.5,push:1,beams:.95,harm:.95,stormLow:.12,stormHigh:.85,more:1,crouch:.6,oldHealth:4,bonus:1.5,passes:2},blizzard:{drain:.0104,lampLife:145,gustGap:9,push:1.12,beams:.8,harm:1.2,stormLow:.45,stormHigh:1,more:1,crouch:.48,oldHealth:5,bonus:2.2,passes:2}},_A=n=>n==="frost"||n==="blizzard"?n:"clear",mh=[{at:0,part:"yard"},{at:560,part:"cutting"},{at:1160,part:"pack"},{at:gi-60,part:"gorge"},{at:gi+cf+130,part:"storm"},{at:4650,part:"old"},{at:In-620,part:"harbour"}];function xA(n){const e=(i,r)=>({at:i,wolves:r,owls:0,old:!1}),t=(i,r)=>({at:i,wolves:0,owls:r,old:!1});return[e(1160,1),e(1980,1+n.more),t(3080,1),e(3400,2),t(3780,1+n.more),{at:4180,wolves:1+n.more,owls:1,old:!1},{at:4650,wolves:0,owls:0,old:!0},t(5120,1+n.more),e(5420,2)]}function lv(n,e){const t=fi(3e3,3700,n)*(1-fi(5500,6050,n));return e.stormLow*(1-fi(5500,6100,n))*(1-t)+e.stormHigh*t}const st={runSpeed:6.6,duckSpeed:2.3,jumpSpeed:7.4,gravity:18,swingTime:.68,lampTime:2,leverTime:3.2,standing:1.72,ducking:.85,coal:.085,blowTime:.44,blowFrom:.36,blowTo:.12,lampFire:.28,lampWarmth:.16,flashFire:.3,flashReach:9,red:.9},gh={kind:"none"},Ao=.42,cv=.95,wi={fall:.9,burn:7,reach:.72};class uv{constructor(e,t){this.x=0,this.y=Fa,this.z=2.7,this.vx=0,this.vy=0,this.vz=0,this.facing=Math.PI,this.grounded=!0,this.ducked=!1,this.falling=!1,this.stun=0,this.grip=1,this.pressure=.55,this.speed=21,this.s=0,this.time=0,this.swing=0,this.work=gh,this.working=!1,this.effort=0,this.lamps=[0,0,0],this.wagonOn=!0,this.lantern=.12,this.filling=!1,this.everFilled=!1,this.blow=0,this.flash=0,this.coals=[],this.storm=0,this.part="yard",this.gust=0,this.gustSide=1,this.gustWarn=0,this.beams=[],this.beamIn=99,this.flareWarn=0,this.flare=0,this.score=0,this.progress=0,this.coalFed=0,this.relit=0,this.dodged=0,this.hits=0,this.wolvesDown=0,this.owlsDown=0,this.oldDown=!1,this.blown=0,this.cutAt=0,this.ending=null,this.events=[],this.coyote=0,this.jumpWanted=0,this.gustIn=22,this.gustLeft=0,this.nextBeam=0,this.warnedBeam=-1,this.flareIn=4,this.fallFor=0,this.valve=0,this.everLit=[!1,!1,!1],this.saidBridge=!1,this.saidStation=!1,this.safe=0,this.met=new Set,this.nextComing=0,this.nextPart=1,this.coalIn=2,this.saidRed=!1,this.scattered=!1,this.calm=1,this.usedLast=!1,this.askedUse=!1,this.weather=vA[t],this.rand=Ki(e),this.beams=H3(this.rand,this.weather.beams),this.schedule=xA(this.weather),this.pack=new $3(this.weather,this.rand),this.storm=lv(0,this.weather)}get lit(){return this.lamps.filter(e=>e>0).length}get inCab(){return this.z<Fu+.5}get sheltered(){return this.z<Ko-1}get toBridge(){return Math.max(0,gi-this.s)}get toStation(){return Math.max(0,In-this.s)}get inRed(){return this.pressure>st.red}get byWagon(){return this.wagonOn&&this.z>Dn.z1-3.6&&!this.falling}get height(){return this.ducked?st.ducking:st.standing}say(e){this.events.push(e)}hurt(e){this.grip=Math.max(0,this.grip-e*this.weather.harm),this.stun=.55,this.safe=1.1,this.blow=0,this.effort=0,this.hits+=1}step(e,t){if(this.events.length=0,this.ending)return;this.time+=e,this.safe=Math.max(0,this.safe-e),this.runEngine(e),this.unfold(e),this.gusts(e);const i=this.z;this.walk(e,t),this.passBeams(e,i),this.burn(e),this.carryFire(e),this.fight(e,t),this.pack.step(e,this),this.burningCoal(e),this.labour(e,t);const r=.55*(this.s/In)+.1*this.everLit.filter(Boolean).length+(this.wagonOn?0:.14);this.progress=Math.max(this.progress,Math.min(.99,r)),this.judge()}runEngine(e){const t=1+.45*(this.s/In);this.pressure=Math.max(0,this.pressure-this.weather.drain*t*e);const i=this.s;let r=15.5+this.pressure*9+(this.inRed?2.5:0);this.toStation<260&&(r=Math.min(r,Math.sqrt(2*1.35*this.toStation)+.4)),this.speed+=qt(r-this.speed,-3*e,1.4*e),this.s+=this.speed*e,this.score+=(this.s-i)*(this.inRed?.4:.2),!this.saidBridge&&this.toBridge<700&&(this.saidBridge=!0,this.say({type:"whistle"})),i<gi&&this.s>=gi&&this.say({type:"bridge"}),!this.saidStation&&this.toStation<700&&(this.saidStation=!0,this.say({type:"station"})),this.valve=Math.max(0,this.valve-e);for(let s=0;s<this.lamps.length;s+=1)this.lamps[s]<=0||this.dimLamp(s,e/this.weather.lampLife*(1+this.storm*.35))}dimLamp(e,t){this.toStation<200||(this.lamps[e]=Math.max(0,this.lamps[e]-t),this.lamps[e]<=0&&(this.blown+=1,this.say({type:"blown",lamp:e})))}gusts(e){if(this.gustLeft>0){this.gustLeft-=e,this.gust=Math.min(1,this.gust+e*3),this.gustLeft<=0&&(this.gustIn=this.weather.gustGap*(1-this.storm*.3)+this.rand()*6);return}if(this.gust=Math.max(0,this.gust-e*2),this.gustWarn>0){if(this.gustWarn-=e,this.gustWarn<=0){this.gustWarn=0,this.gustLeft=2.3,this.say({type:"gust"});for(let t=0;t<this.lamps.length;t+=1)this.lamps[t]>0&&this.dimLamp(t,.05)}return}this.gustIn-=e,this.gustIn<=0&&this.toStation>250&&(this.gustWarn=1.5,this.gustSide=this.rand()<.5?-1:1,this.say({type:"gustwarn"}))}walk(e,t){if(this.stun=Math.max(0,this.stun-e),this.jumpWanted=t.jump?.12:Math.max(0,this.jumpWanted-e),this.falling){this.fallFor+=e,this.vy-=st.gravity*e,this.y+=this.vy*e,this.x+=this.vx*e,this.vz+=(this.speed-this.vz)*Math.min(1,e*2.5),this.z+=this.vz*e;return}this.ducked=t.duck&&this.grounded;const i=this.stun<=0,r=(this.ducked?st.duckSpeed:st.runSpeed)*(this.swing>0||this.working?.12:this.blow>0?.7:1);let s=i?t.x*r:0;const a=i?t.z*r:0,o=Zn(this.x,this.z,this.wagonOn);this.grounded&&o!==null&&!this.sheltered&&Zn(this.x+Math.sign(s||1)*.36,this.z,this.wagonOn)===null&&s!==0&&(s*=.3);const l=this.ducked?.25:this.stun>0?.3:2.9;this.sheltered||(s+=this.gust*this.gustSide*l*this.weather.push);const c=1-Math.exp(-e*(this.grounded?13:5));if(this.vx+=(s-this.vx)*c,this.vz+=(a-this.vz)*c,this.jumpWanted>0&&i&&!this.ducked&&(this.grounded||this.coyote>0)&&(this.vy=st.jumpSpeed,this.grounded=!1,this.coyote=0,this.jumpWanted=0,this.say({type:"jump"})),this.moveAxis(this.vx*e,0),this.moveAxis(0,this.vz*e),this.z<nv&&(this.z=nv,this.vz=Math.max(0,this.vz)),this.sheltered){const f=this.z<Fu?1.05:1.15;Math.abs(this.x)>f&&(this.x=Math.sign(this.x)*f,this.vx=0)}const h=Zn(this.x,this.z,this.wagonOn);if(this.grounded)h===null||h<this.y-Ao?(this.grounded=!1,this.coyote=.13,this.vy=0):this.y+=(h-this.y)*Math.min(1,e*22);else if(this.coyote=Math.max(0,this.coyote-e),this.vy-=st.gravity*e,this.y+=this.vy*e,h!==null&&this.vy<=0&&this.y<=h){const f=this.vy<-6;this.y=h,this.vy=0,this.grounded=!0,f&&(this.stun=Math.max(this.stun,.08)),this.say({type:"land"})}if(Math.hypot(s,a)>.6&&i&&!this.working&&this.blow<=0){let m=(Math.atan2(t.x,t.z)-this.facing)%(Math.PI*2);m>Math.PI&&(m-=Math.PI*2),m<-Math.PI&&(m+=Math.PI*2),Math.hypot(t.x,t.z)>.1&&(this.facing+=m*Math.min(1,e*13))}this.y<2.3&&this.vy<0&&!this.grounded&&!this.sheltered&&this.catchEdge()||this.y<2&&!this.sheltered&&(h===null||h>this.y+cv)&&this.letGo()}moveAxis(e,t){if(e===0&&t===0)return;const i=this.x+e,r=this.z+t,s=Zn(i,r,this.wagonOn);if(this.ducked&&this.grounded&&(s===null||s<this.y-Ao)){e!==0?this.vx=0:this.vz=0;return}if(s!==null&&s>this.y+(this.grounded?Ao:.05)){const a=Zn(this.x,this.z,this.wagonOn),o=a!==null&&a>this.y+Ao;if(!this.grounded&&!o&&s-this.y<cv&&this.vy<4){this.y=s,this.vy=0,this.grounded=!0,this.vx*=.35,this.vz*=.35,this.x=i,this.z=r,this.say({type:"mantle"});return}if(!o&&s>this.y+Ao){e!==0?this.vx=0:this.vz=0;return}if(!this.grounded&&!o){e!==0?this.vx=0:this.vz=0;return}}this.x=i,this.z=r}catchEdge(){const e=Zn(qt(this.x,-.7,.7),this.z,this.wagonOn)!==null,t=(e?.5:.28)*this.weather.harm;if(this.grip<=t||Math.abs(this.x)>(e?3:1.3))return!1;if(e)return this.hold(Math.sign(this.x)*.8,this.z,t);let i=0,r=A0;for(const s of Tt)if(!(s.kind==="burning"&&!this.wagonOn))for(const[a,o]of[[s.z0,.4],[s.z1,-.4]]){const l=Math.abs(a-this.z);l<r&&(r=l,i=a+o)}return i===0?!1:this.hold(qt(this.x,-.7,.7),i,t)}hold(e,t,i){return this.x=e,this.z=t,this.y=Zn(e,t,this.wagonOn)??this.y,this.safe=1,this.vx=0,this.vy=0,this.vz=0,this.grounded=!0,this.grip-=i,this.stun=.5,this.say({type:"caught"}),!0}letGo(){this.falling||(this.falling=!0,this.grounded=!1,this.ducked=!1,this.working=!1,this.say({type:"slip"}))}passBeams(e,t){const i=this.speed*e;for(this.beamIn=99;this.nextBeam<this.beams.length&&this.s-this.beams[this.nextBeam].at>zt.z1+20;)this.nextBeam+=1;for(let r=this.nextBeam;r<this.beams.length;r+=1){const s=this.s-this.beams[r].at,a=s-i;if(a>this.z)continue;if(a<=t&&s>this.z&&!this.falling){this.y+this.height>un&&!this.sheltered?(this.hurt(.34),this.ducked=!1,this.vz=5.5,this.vx=(this.x>=0?-1:1)*.8,this.vy=2,this.grounded=!1,this.say({type:"beamhit"})):this.ducked&&(this.dodged+=1,this.score+=40,this.say({type:"dodged"}));continue}if(s>this.z)continue;const o=(this.z-s)/Math.max(1,this.speed);if(o<this.beamIn&&(this.beamIn=o),o<2&&this.warnedBeam<r&&!this.sheltered){const l=this.warnedBeam<0||this.beams[r].at-this.beams[this.warnedBeam].at>12;this.warnedBeam=r,l&&this.say({type:"beamwarn"})}break}}burn(e){if(!this.wagonOn){this.flare=0,this.flareWarn=0;return}this.flare>0?(this.flare=Math.max(0,this.flare-e),this.z>Dn.z1-3.4&&this.safe<=0&&!this.ducked&&!this.falling&&(this.hurt(.26),this.vz=-6,this.vy=2.5,this.grounded=!1,this.say({type:"burnt"})),this.flare<=0&&(this.flareIn=3.6/Math.sqrt(this.weather.harm)+this.rand()*1.6)):this.flareWarn>0?(this.flareWarn-=e,this.flareWarn<=0&&(this.flareWarn=0,this.flare=1.3,this.say({type:"flare"}))):(this.flareIn-=e,this.flareIn<=0&&(this.flareWarn=1.1,this.say({type:"flarewarn"}))),this.z>zt.z0&&this.grounded&&this.stun<=0&&this.safe<.6&&(this.hurt(.2),this.vz=-7,this.vy=3.5,this.grounded=!1,this.say({type:"burnt"}))}reachable(){if(this.falling||!this.grounded)return gh;if(this.inCab)return{kind:"coal"};for(let e=0;e<tn.length;e+=1)if(this.lamps[e]<.72&&Math.hypot(this.x-tn[e].x,this.z-tn[e].z)<2.1)return{kind:"lamp",lamp:e};return this.wagonOn&&Math.hypot(this.x-Bi.x,this.z-Bi.z)<1.9&&this.z<Dn.z1?{kind:"lever"}:gh}labour(e,t){if(this.askedUse=t.use&&!this.usedLast,this.swing>0){const s=this.swing;this.swing=Math.max(0,this.swing-e);const a=st.swingTime*.42;if(s>a&&this.swing<=a){const o=this.pressure;this.pressure=Math.min(1,this.pressure+st.coal),this.coalFed+=1,this.score+=o<.97?10:0,this.say({type:"fed"}),this.pressure>=1&&this.valve<=0&&(this.valve=3,this.say({type:"valve"}))}}const i=this.reachable();if(i.kind===this.work.kind&&(i.kind!=="lamp"||this.work.kind==="lamp"&&this.work.lamp===i.lamp)||(this.effort=0),this.work=i,t.shovel&&this.swing<=0&&this.stun<=0&&this.inCab&&this.grounded&&(this.swing=st.swingTime,this.facing=Math.PI,this.say({type:"scoop"})),this.working=!1,this.filling=!1,i.kind==="coal"&&t.use&&this.swing<=0&&this.stun<=0&&this.lantern<1?(this.filling=!0,this.working=!0,this.facing=Math.PI,this.lantern=Math.min(1,this.lantern+e*.62),this.pressure=Math.max(.02,this.pressure-e*.045),this.effort=this.lantern,this.lantern>=1&&(this.everFilled=!0,this.effort=0,this.say({type:"filled"}))):i.kind==="coal"&&(this.effort=0),i.kind==="lamp"||i.kind==="lever"){const s=i.kind==="lamp"&&this.lantern<this.fireFor(i.lamp);if(t.use&&s&&this.askedUse&&this.say({type:"nofire"}),t.use&&!s&&!this.ducked&&this.stun<=0&&this.blow<=0){this.working=!0;const a=i.kind==="lamp"?tn[i.lamp]:Bi;this.facing=Math.atan2(a.x-this.x,a.z-this.z),this.effort+=e/(i.kind==="lamp"?st.lampTime:st.leverTime),this.effort>=1&&(this.effort=0,this.working=!1,i.kind==="lamp"?this.light(i.lamp):this.uncouple())}else this.effort=Math.max(0,this.effort-e*.12)}this.usedLast=t.use,this.falling||(this.grip=Math.min(1,this.grip+e*(this.inCab?.07:.006)))}fireFor(e){return st.lampFire*(1-this.lamps[e])}light(e){const t=this.lamps[e]<=0;this.lantern=Math.max(0,this.lantern-this.fireFor(e)),this.grip=Math.min(1,this.grip+st.lampWarmth*(1-this.lamps[e])),this.lamps[e]=1,this.relit+=1,this.score+=this.everLit[e]?t?120:50:300,this.everLit[e]=!0,this.say({type:"lit",lamp:e})}uncouple(){this.wagonOn=!1,this.cutAt=this.toBridge,this.score+=500+Math.round(this.toBridge*.2),this.say({type:"uncoupled"})}unfold(e){if(this.storm=lv(this.s,this.weather)*this.calm,this.oldDown&&(this.calm=Math.max(.45,this.calm-e*.08)),this.nextPart<mh.length&&this.s>=mh[this.nextPart].at&&(this.part=mh[this.nextPart].part,this.nextPart+=1,this.say({type:"part",part:this.part})),this.nextComing<this.schedule.length&&this.s>=this.schedule[this.nextComing].at){const t=this.schedule[this.nextComing];this.nextComing+=1,this.pack.summon(t),this.say({type:"coming",what:t})}!this.scattered&&this.toStation<260&&(this.scattered=!0,this.pack.wolves.length+this.pack.owls.length>0&&this.say({type:"packgone"}),this.pack.scatter())}carryFire(e){if(this.flash=Math.max(0,this.flash-e*1.8),this.falling)return;if(this.byWagon){const i=this.lantern;this.lantern=Math.min(1,this.lantern+e*.24),i<1&&this.lantern>=1&&this.say({type:"filled"});return}if(this.sheltered)return;const t=this.ducked?0:.0022*(1+this.storm)+this.gust*.045;this.lantern=Math.max(0,this.lantern-t*e)}fight(e,t){const i=this.blow;if(this.blow=Math.max(0,this.blow-e),t.shovel&&!this.inCab&&this.blow<=0&&i<=0&&this.stun<=0&&!this.falling&&!this.ducked&&!this.working){this.blow=st.blowTime,this.met.clear();const r=this.pack.nearest(this.x,this.y,this.z,4.6);r&&(this.facing=Math.atan2(r.x-this.x,r.z-this.z)),this.say({type:"swing"})}this.blow>0&&this.blow<=st.blowFrom&&this.blow>=st.blowTo&&this.tally(this.pack.strike(this.x,this.y,this.z,this.facing,this.met)),t.flash&&!this.falling&&this.stun<=0&&(this.lantern>=st.flashFire&&this.flash<=.3?(this.lantern-=st.flashFire,this.flash=1,this.say({type:"flash"}),this.tally(this.pack.dazzle(this.x,this.y,this.z,st.flashReach))):this.lantern<st.flashFire&&this.say({type:"noflash"}))}tally(e){for(const t of e)t.kind==="owl"?(this.owlsDown+=1,this.score+=90,this.lantern=Math.min(1,this.lantern+(this.flash>.9?0:t.carried?.4:.2))):t.kind==="wolf"?(this.wolvesDown+=1,this.score+=120):t.kind==="old"?this.score+=100:(this.oldDown=!0,this.wolvesDown+=1,this.score+=800,this.pack.scatter()),this.say({type:"struck",blow:t})}bitten(e,t){this.safe>0||(this.hurt(e?.28:.2),this.vz=t,this.vy=2.4,this.grounded=!1,this.say({type:"bitten"}))}robbed(){this.safe>0||(this.hurt(.08),this.lantern=Math.max(0,this.lantern-.32),this.say({type:"robbed"}))}cleared(){this.score+=60,this.say({type:"cleared"})}slipped(){this.dodged+=1,this.score+=40,this.say({type:"dodged"})}smother(e,t){this.dimLamp(e,t)}sound(e,t,i,r){this.say({type:e,x:t,y:i,z:r})}burningCoal(e){if(this.inRed&&this.toStation>300&&(this.saidRed||(this.saidRed=!0,this.say({type:"red"})),this.coalIn-=e,this.coalIn<=0&&this.coals.length<6)){this.coalIn=1.5+this.rand()*1.1;const t=Tt[0].z0+1+this.rand()*(Tt[3].z1-Tt[0].z0-2),i=(this.rand()-.5)*2,r=Zn(i,t,!0);r!==null&&tn.every(s=>Math.abs(s.z-t)>2)&&(this.coals.push({x:i,y:r,z:t,age:0,hit:!1}),this.say({type:"coalfall",x:i,y:r,z:t}))}for(const t of this.coals)t.age+=e,!(t.age<wi.fall||t.hit)&&(this.grounded&&this.safe<=0&&!this.falling&&Math.hypot(t.x-this.x,t.z-this.z)<wi.reach&&(t.hit=!0,t.age=Math.max(t.age,wi.fall+wi.burn-.6),this.hurt(.1),this.stun=.2,this.vy=3.4,this.grounded=!1,this.say({type:"singed"})),this.tally(this.pack.burnAt(t.x,t.z,wi.reach)));this.coals=this.coals.filter(t=>t.age<wi.fall+wi.burn)}judge(){if(this.grip<=0&&!this.falling&&(this.vx=this.x>=0?4:-4,this.vy=3,this.letGo()),this.falling){this.fallFor>1.05&&(this.ending=this.grip<=0?"grip":"fell");return}if(this.pressure<=0){this.ending="pressure";return}if(this.wagonOn&&this.s>=gi){this.ending="bridge";return}(this.toStation<=.6||this.toStation<6&&this.speed<.7)&&(this.lit===tn.length?(this.score+=Math.round((1e3+this.grip*300+this.lamps.reduce((e,t)=>e+t,0)*100)*this.weather.bonus),this.progress=1,this.ending="arrived"):this.ending="dark")}}const Oa="#f6ecd9",yA="#b9c4d8",MA="rgba(8, 13, 24, 0.72)",Jo="#ffb24a",As="#ff7a4a",SA="#a9b7cf",jo="#8fe0ff",Ax="ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif",Rx=`600 12px ${Ax}`,wA=`800 20px ${Ax}`,ua=-10.6,Rn=new K;function EA(n){const e=n.getContext("2d");e&&e.clearRect(0,0,n.width,n.height)}function TA(n){const{width:e,inset:t,free:i}=n,r=(n.objective?n.objective.right:t.left)+20;let s=e-t.right-20;for(const l of[n.pause,n.counters])l&&l.top+l.bottom<n.height&&l.left>r&&(s=Math.min(s,l.left-16));if(n.shape!=="upright"&&s-r>=240){const l=Math.min(s-r,430);return{l:s-l,t:t.top+12,r:s,b:t.top+64}}const a=n.shape==="upright"?12:16,o=Math.min(i.right-i.left-a*2,430);return{l:i.left+a,t:i.top+8,r:i.left+a+o,b:i.top+60}}function lp(n,e){n.fillStyle=MA,n.beginPath(),n.roundRect(e.l,e.t,e.r-e.l,e.b-e.t,8),n.fill()}const fv=n=>n>=1e3?`${(n/1e3).toFixed(1)} km`:`${Math.ceil(n/10)*10} m`;function hv(n,e,t,i){n.beginPath(),n.moveTo(e,t-i),n.quadraticCurveTo(e+i*.85,t,e,t+i*.55),n.quadraticCurveTo(e-i*.85,t,e,t-i),n.fill()}function bA(n,e,t){const{sim:i}=t;lp(n,e);const r=e.l+12,s=e.r-12,a=e.t+19,o=ha-ua,l=m=>s-(m-ua)/o*(s-r),c=(m,v,M,y)=>n.fillRect(l(v),M,l(m)-l(v),y);n.fillStyle="#8f9db6",c(ua,-.5,a+1,7),c(.6,Tt[0].z0-1.2,a-1,9),n.fillRect(l(-7.6),a-5,3,7),n.fillStyle=i.pressure<.25?As:Jo,c(-.4,2.6,a+8-9*i.pressure,9*i.pressure);for(const m of Tt){if(m.kind==="burning"&&!i.wagonOn)continue;n.fillStyle=m.kind==="burning"?As:"#5d6b86";const v=m.kind==="timber"?3:m.kind==="tank"?1:0;c(m.z0,m.z1,a-1+v,9-v)}i.wagonOn&&(n.fillStyle="#ffd08a",hv(n,l((Tt[6].z0+Tt[6].z1)/2),a-3,6)),tn.forEach((m,v)=>{const M=l(m.z),y=i.lamps[v];y>0?(n.fillStyle=y<.3?As:Jo,hv(n,M,a-6,4+y*4)):(n.strokeStyle=SA,n.lineWidth=1.5,n.beginPath(),n.arc(M,a-8,3.6,0,Math.PI*2),n.moveTo(M-4,a-4),n.lineTo(M+4,a-12),n.stroke())}),n.fillStyle="#ff5b45";for(const m of t.beams){const v=i.s-m.at;v>ua&&v<ha&&n.fillRect(l(v)-1,a-11,2.5,20)}n.fillStyle=jo;for(const m of i.pack.wolves){if(m.state==="flung")continue;const v=l(Math.max(ua,Math.min(ha,m.z))),M=m.state==="chase"?a+13:a,y=m.old?1.6:1;n.beginPath(),n.moveTo(v-5*y,M-7*y),n.lineTo(v-1.5*y,M-3*y),n.lineTo(v+1.5*y,M-3*y),n.lineTo(v+5*y,M-7*y),n.lineTo(v+3.5*y,M+2),n.lineTo(v-3.5*y,M+2),n.closePath(),n.fill()}n.strokeStyle=jo,n.lineWidth=2;for(const m of i.pack.owls){if(m.state==="flung"||m.z<ua||m.z>ha)continue;const v=l(m.z);n.beginPath(),n.moveTo(v-6,a-14),n.quadraticCurveTo(v-3,a-17,v,a-12),n.quadraticCurveTo(v+3,a-17,v+6,a-14),n.stroke()}const h=l(Math.min(ha,i.z));n.fillStyle=Oa,n.beginPath(),n.moveTo(h,a+1),n.lineTo(h-5,a+13),n.lineTo(h+5,a+13),n.closePath(),n.fill();const d=e.b-11;n.font=Rx,n.textBaseline="middle",n.textAlign="right",n.fillStyle=i.wagonOn&&i.toBridge<900?"#ffb199":Oa,n.fillText(i.toBridge>0?`Bridge ${fv(i.toBridge)}`:`Station ${fv(i.toStation)}`,s,d);const f=s-104;n.fillStyle="rgba(255, 255, 255, 0.2)",n.fillRect(r,d-1.5,f-r,3),n.fillStyle=Oa,n.fillRect(r,d-1.5,(f-r)*Math.min(1,i.s/In),3),n.strokeStyle=i.wagonOn?As:yA,n.lineWidth=2,n.beginPath(),n.arc(r+(f-r)*(gi/In),d+4,5,Math.PI,0),n.stroke()}function AA(n,e,t){const i=n.getContext("2d");if(!i)return;const{sim:r,camera:s}=t,a=n.width,o=n.height;i.clearRect(0,0,a,o);const l=Math.max(0,.45-r.grip)/.45,c=Math.min(.6,l*.35+(t.reducedMotion?0:t.hurt*.4)),h=i.createRadialGradient(a/2,o/2,Math.min(a,o)*.4,a/2,o/2,Math.hypot(a,o)*.56);h.addColorStop(0,"rgba(4, 7, 14, 0)"),h.addColorStop(1,`rgba(${Math.round(4+c*220)}, ${Math.round(7+c*20)}, 14, ${(.42+c*.4).toFixed(3)})`),i.fillStyle=h,i.fillRect(0,0,a,o);const d=TA(e);bA(i,d,t);const f=e.free,m={l:f.left+14,t:Math.max(f.top,d.b)+10,r:f.right-14,b:f.bottom-8};if(m.b-m.t<44||m.r-m.l<120)return;const v=[],M=P=>P.l>=m.l&&P.r<=m.r&&P.t>=m.t&&P.b<=m.b&&v.every(O=>P.r<O.l||P.l>O.r||P.b<O.t||P.t>O.b),y=r.beamIn<1.9&&!r.sheltered&&r.y+st.standing>un,p=(r.flareWarn>0||r.flare>0)&&r.z>Dn.z1-5,g=(r.gustWarn>0||r.gust>.15)&&!r.sheltered,x=r.pack.wolves.find(P=>(P.state==="crouch"||P.state==="spring"&&!P.spent)&&Math.abs(P.z-r.z)<7),u=r.pack.owls.find(P=>P.state==="dive"&&!P.met);let w="",E=-1,_=Oa;if(y?(w="Duck: low beam",_="#ff9d8c",E=r.beamIn/1.9):u?(w="Duck or strike: owl",_=jo,E=1-u.t/Kn.dive):p?(w="Duck: fire",_="#ffb27a",r.flareWarn>0&&(E=r.flareWarn/1.1)):x?(w="Strike or jump: wolf",_=jo,E=x.state==="crouch"?1-x.t/r.weather.crouch:0):g&&(s.getWorldDirection(Rn),w=r.gustSide*(Rn.z<0?1:-1)>0?"Gust: hold left":"Gust: hold right",_="#cfe0ff"),w){i.font=wA;const P=i.measureText(w).width+28;Rn.set(t.player.x,t.player.y+2.5,t.player.z).project(s);const O=Math.max(m.l+P/2,Math.min(m.r-P/2,a/2+(Rn.z<1?Rn.x:0)*(a/2))),N=Math.max(m.t+20,Math.min(m.t+20+(m.b-m.t)*.3,o/2-Rn.y*(o/2))),V={l:O-P/2,t:N-18,r:O+P/2,b:N+18};lp(i,V),i.fillStyle=_,E>=0&&i.fillRect(V.l+8,V.b-5,(P-16)*Math.max(0,Math.min(1,E)),2.5),i.textAlign="center",i.textBaseline="middle",i.fillText(w,O,N),v.push({l:V.l-6,t:V.t-6,r:V.r+6,b:V.b+6})}if((r.work.kind==="lamp"||r.work.kind==="lever"||r.filling)&&r.effort>0){const P=r.work.kind==="lamp"?tn[r.work.lamp]:null;if(r.filling?Rn.set(0,3.7,1.6).project(s):Rn.set(P?P.x:-.5,5.75,P?P.z:Dn.z1-.4).project(s),Rn.z<1){const O=Math.max(m.l+24,Math.min(m.r-24,a/2+Rn.x*(a/2)));let N=Math.max(m.t+24,Math.min(m.b-24,o/2-Rn.y*(o/2)));const V=v[0];V&&O+24>V.l&&O-24<V.r&&N+24>V.t&&N-24<V.b&&(N=Math.min(m.b-24,V.b+26)),v.push({l:O-24,t:N-24,r:O+24,b:N+24}),i.lineWidth=6,i.lineCap="round",i.strokeStyle="rgba(8, 13, 24, 0.8)",i.beginPath(),i.arc(O,N,19,0,Math.PI*2),i.stroke(),i.strokeStyle=Jo,i.beginPath(),i.arc(O,N,19,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,r.effort)),i.stroke()}}const S=[];tn.map((P,O)=>({i:O,away:Math.abs(P.z-r.z)+(r.lamps[O]<=0?0:200)})).filter(({i:P})=>r.lamps[P]<.3&&!r.pack.wolves.some(O=>O.state==="smother"&&O.lamp===P)).sort((P,O)=>P.away-O.away).slice(0,1).forEach(({i:P})=>{const O=tn[P];r.lamps[P]<=0?S.push({x:O.x,y:O.y+1.75,z:O.z,color:Jo,name:"Lamp"}):S.push({x:O.x,y:O.y+1.75,z:O.z,color:As,name:"Lamp low"})}),r.pack.wolves.filter(P=>P.state==="smother"||P.old&&P.state!=="flung"&&P.state!=="chase").slice(0,2).forEach(P=>{S.push({x:P.x,y:P.y+(P.old?2.3:1.7),z:P.z,color:jo,name:P.state==="smother"?"Lamp under attack":"Old Rime"})}),r.wagonOn&&S.push({x:-.55,y:5.7,z:Dn.z1-.3,color:As,name:"Coupling"}),r.pressure<.4?S.push({x:0,y:4.2,z:2.2,color:r.pressure<.25?As:Oa,name:"Coal"}):r.lantern<st.lampFire&&r.lit<tn.length&&!r.inCab&&S.push({x:0,y:4.2,z:2.2,color:Jo,name:"Fire"}),i.font=Rx,i.textAlign="center",i.textBaseline="middle";const A=Math.tan(s.fov*Math.PI/360),I=S.map(P=>{Rn.set(P.x,P.y,P.z).applyMatrix4(s.matrixWorldInverse);const O=-Rn.z,N=Math.max(.1,O)*A;return{marker:P,depth:O,sx:a/2+Rn.x/(N*s.aspect)*(a/2),sy:o/2-Rn.y/N*(o/2),right:Rn.x>0,away:Math.abs(P.z-r.z)}}).sort((P,O)=>P.away-O.away);for(const{marker:P,depth:O,sx:N,sy:V,right:k,away:L}of I){if(L<3.2)continue;const B=`${P.name} ${Math.round(L)} m`,G=i.measureText(B).width/2+8;let Z=Math.max(m.l+G,Math.min(m.r-G,N)),Q=Math.max(m.t+10,Math.min(m.b-26,V));const ge=O<.5;ge&&(Z=k?m.r-G:m.l+G,Q=m.t+(m.b-m.t)*.62);let xe=null;for(let q=0;q<16&&!xe;q+=1)for(const X of q===0?[1]:[-1,1]){const D=Q+X*q*12,j={l:Z-G,t:D-9,r:Z+G,b:D+25};if(M(j)){xe=j,Q=D;break}}if(xe){if(v.push(xe),i.fillStyle=P.color,i.beginPath(),ge){const q=k?1:-1;i.moveTo(Z+9*q,Q),i.lineTo(Z-5*q,Q-7),i.lineTo(Z-5*q,Q+7)}else i.moveTo(Z,Q+7),i.lineTo(Z-7,Q-5),i.lineTo(Z+7,Q-5);i.closePath(),i.fill(),lp(i,{l:Z-G,t:Q+9,r:Z+G,b:Q+25}),i.fillStyle=Oa,i.fillText(B,Z,Q+17.5)}}}const RA=`
attribute float aSize;
attribute vec4 aColor;
uniform float uScale;
uniform float uFog;
varying vec4 vColor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float haze = exp(-uFog * uFog * mv.z * mv.z);
  float near = smoothstep(0.3, 1.8, -mv.z);
  vColor = vec4(aColor.rgb, aColor.a * haze * near);
  gl_PointSize = min(aSize * uScale / max(0.1, -mv.z), uScale * 0.42);
  gl_Position = projectionMatrix * mv;
}`,CA=`
varying vec4 vColor;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  gl_FragColor = vec4(vColor.rgb * a * a * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,PA=`
varying vec4 vColor;
void main() {
  vec2 p = (gl_PointCoord - 0.5) * 2.0;
  float d = length(p);
  float ragged = 0.12 * sin(p.x * 7.0 + vColor.r * 40.0) * sin(p.y * 6.0);
  float a = smoothstep(1.0, 0.1, d + ragged);
  gl_FragColor = vec4(vColor.rgb, a * vColor.a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Ro=17;class dv{constructor(e,t){this.count=0,this.geometry=new Bt,this.uniforms={uScale:{value:600},uFog:{value:.006}},this.capacity=e,this.data=new Float32Array(e*Ro),this.positions=new Float32Array(e*3),this.colors=new Float32Array(e*4),this.sizes=new Float32Array(e),this.place=new Zt(this.positions,3).setUsage(Bf),this.tint=new Zt(this.colors,4).setUsage(Bf),this.width=new Zt(this.sizes,1).setUsage(Bf),this.geometry.setAttribute("position",this.place),this.geometry.setAttribute("aColor",this.tint),this.geometry.setAttribute("aSize",this.width);const i=new hn({vertexShader:RA,fragmentShader:t==="glow"?CA:PA,uniforms:this.uniforms,blending:t==="glow"?Wn:Na,depthWrite:!1,transparent:!0});this.points=new _w(this.geometry,i),this.points.frustumCulled=!1,this.points.renderOrder=t==="glow"?6:5,this.geometry.setDrawRange(0,0)}emit(e){if(this.count>=this.capacity)return;const t=this.count*Ro,i=this.data;i[t]=e.x,i[t+1]=e.y,i[t+2]=e.z,i[t+3]=e.vx,i[t+4]=e.vy,i[t+5]=e.vz,i[t+6]=e.life,i[t+7]=e.life,i[t+8]=e.size,i[t+9]=e.r,i[t+10]=e.g,i[t+11]=e.b,i[t+12]=e.lift??0,i[t+13]=e.drag??0,i[t+14]=e.alpha??1,i[t+15]=e.grow??0,this.count+=1}burst(e,t,i,r,s,a,o,l,c,h,d=0,f=1){for(let m=0;m<r;m+=1){const v=Math.random()*Math.PI*2,M=Math.random()*2-1,y=Math.sqrt(1-M*M),p=s*(.35+Math.random()*.65);this.emit({x:e,y:t,z:i,vx:Math.cos(v)*y*p,vy:M*p*.6+s*.25,vz:Math.sin(v)*y*p,life:a*(.5+Math.random()*.5),size:o*(.6+Math.random()*.8),r:l,g:c,b:h,lift:d,drag:1.6,alpha:f})}}clear(){this.count=0,this.geometry.setDrawRange(0,0)}update(e,t,i,r){const s=this.data;let a=0;for(;a<this.count;){const o=a*Ro;if(s[o+6]-=e,s[o+6]<=0){this.count-=1;const h=this.count*Ro;if(h!==o)for(let d=0;d<Ro;d+=1)s[o+d]=s[h+d];continue}const l=Math.max(0,1-s[o+13]*e);s[o+3]*=l,s[o+4]=s[o+4]*l+s[o+12]*e,s[o+5]*=l,s[o]+=s[o+3]*e,s[o+1]+=s[o+4]*e,s[o+2]+=s[o+5]*e,s[o+8]+=s[o+15]*e;const c=s[o+6]/s[o+7];this.positions[a*3]=s[o],this.positions[a*3+1]=s[o+1],this.positions[a*3+2]=s[o+2],this.colors[a*4]=s[o+9],this.colors[a*4+1]=s[o+10],this.colors[a*4+2]=s[o+11],this.colors[a*4+3]=Math.min(1,c*2)*Math.min(1,(1-c)*8)*s[o+14],this.sizes[a]=s[o+8],a+=1}this.geometry.setDrawRange(0,this.count),this.place.needsUpdate=!0,this.tint.needsUpdate=!0,this.width.needsUpdate=!0,this.uniforms.uScale.value=t/(2*Math.tan(i*Math.PI/360)),this.uniforms.uFog.value=r}}function LA(n,e,t,i){const r=new Et,s=Dl(n),a=(M,y)=>new lr({color:M,transparent:!0,opacity:y,blending:Wn,depthWrite:!1,side:Jn,fog:!1}),o=a(12572927,0),l=new at(new qo(.95,2.15,26,1,Math.PI/2-.75,1.5).rotateX(Math.PI/2),o);l.renderOrder=8;const c=a(16756816,0),h=new at(new qo(.86,1,48).rotateX(-Math.PI/2),c);h.renderOrder=8;const d=new Sl(new qa({map:s,color:16760944,blending:Wn,depthWrite:!1,transparent:!0,opacity:0,fog:!1}));d.renderOrder=8;const f=new Aa(16760944,0,24,1.5);r.add(l,h,d,f);let m=0;const v=[0,1,2,3,4,5].map(M=>{const y=new Et,p=new Vt({map:e.coal.map,bumpMap:e.coal.bumpMap,bumpScale:3,color:3149834,emissive:16734744,emissiveIntensity:4,roughness:1}),g=new at(new Ll(.17,0),p);g.castShadow=!0,g.rotation.set(M,M*2,0);const x=new lr({map:s,color:16738848,transparent:!0,opacity:0,blending:Wn,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),u=new at(new vn(2.6,2.6).rotateX(-Math.PI/2),x),w=a(16742970,0),E=new at(new qo(wi.reach-.08,wi.reach,28).rotateX(-Math.PI/2),w);return E.position.y=.1,u.position.y=.09,y.add(g,u,E),y.visible=!1,r.add(y),{holder:y,lump:g,coat:p,patchMaterial:x,ring:E,ringMaterial:w}});return{group:r,pulse(M,y,p,g,x){x*(n.reducedMotion?.35:1)<m||(f.position.set(M,y,p),f.color.setHex(g),m=x*(n.reducedMotion?.35:1))},update(M,y,p){m=Math.max(0,m-m*M*6-M*4),f.intensity=m;const g=p.blow>0?1-p.blow/st.blowTime:0;if(l.visible=g>.08,l.visible&&(l.position.set(p.x,p.y+.95,p.z),l.rotation.set(.1,p.facing+1.1-g*2.3,.12),o.opacity=Math.sin(Math.min(1,g*1.15)*Math.PI)*.42),h.visible=p.flash>0,d.visible=p.flash>0,p.flash>0){const x=1-p.flash,u=.6+(1-(1-x)*(1-x))*st.flashReach;h.position.set(p.x,p.y+.5,p.z),h.scale.set(u,1,u),c.opacity=p.flash*.75,d.position.set(p.x,p.y+1.8,p.z),d.scale.setScalar(n.reducedMotion?2.5:3+x*5),d.material.opacity=p.flash*p.flash*(n.reducedMotion?.3:.85)}v.forEach((x,u)=>{const w=p.coals[u];if(x.holder.visible=w!==void 0,!w)return;x.holder.position.set(w.x,w.y,w.z);const E=Math.max(0,1-w.age/wi.fall),_=Math.max(0,Math.min(1,wi.fall+wi.burn-w.age));x.lump.position.set(0,.1+E*9,-E*12),x.lump.scale.setScalar(_),x.ring.scale.setScalar(1+E*1.2),x.ringMaterial.opacity=E>0?.8:.22*_;const S=.8+Math.sin(y*19+u*3)*.2;x.patchMaterial.opacity=E>0?(1-E)*.2:.75*S*_,x.coat.emissiveIntensity=4*S,E>0?t.emit({x:w.x,y:w.y+.1+E*9,z:w.z-E*12,vx:0,vy:.5,vz:1,life:.35,size:.22,r:2.4,g:.8,b:.15}):Math.random()<M*38&&t.emit({x:w.x+(Math.random()-.5)*.7,y:w.y+.1,z:w.z+(Math.random()-.5)*.7,vx:0,vy:1.3+Math.random(),vz:1.6,life:.4+Math.random()*.25,size:.42*_,grow:-.6,r:.95,g:.28,b:.04}),E<=0&&Math.random()<M*5&&i.emit({x:w.x,y:w.y+.6,z:w.z,vx:0,vy:1.4,vz:3,life:1,size:.3,grow:1,r:.2,g:.14,b:.14,alpha:.3})})}}}const vh=.15;function IA(n,e){const t=new Et,i=new Et;t.add(i);const r=Dl(n),s=Ki(404),a=[],o=new lr({map:r,color:16751176,transparent:!0,opacity:.2,blending:Wn,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});let l=0;const c=new St,h=(F,z,ne=28)=>new vt(F,F,z,ne).rotateX(Math.PI/2);c.add(e.iron,h(1.02,8.6),0,2.55,-4.3),c.add(e.iron,h(1.1,1.5),0,2.55,-9),c.add(e.iron,new mt(1.1,24,10,0,Math.PI*2,0,Math.PI/2).rotateX(-Math.PI/2),0,2.55,-9.74,0,0,0,1,1,.28),c.add(e.brass,new gn(.3,.04,8,24),0,2.55,-10.02),c.bar(e.brass,.03,-.28,2.55,-10.06,.28,2.55,-10.06).bar(e.brass,.03,0,2.27,-10.06,0,2.83,-10.06);for(const F of[-7.6,-5.6,-3.6,-1.7])c.add(e.brass,new gn(1.035,.035,6,36),0,2.55,F);c.add(e.iron,new vt(.3,.36,1.1,20),0,4,-8.9),c.add(e.iron,new vt(.62,.32,.6,20),0,4.8,-8.9),c.add(e.brass,new gn(.62,.05,8,28).rotateX(Math.PI/2),0,5.1,-8.9),c.add(e.brass,new mt(.46,20,12),0,3.72,-5,0,0,0,1,.95,1),c.add(e.brass,new vt(.46,.52,.4,20),0,3.5,-5),c.add(e.iron,new mt(.4,18,10),0,3.65,-6.8),c.bar(e.brass,.05,.25,3.5,-2.4,.25,4.05,-2.4,8).bar(e.brass,.05,-.2,3.5,-2.4,-.2,3.95,-2.4,8);for(const F of[-1,1]){c.box(e.red,.5,.1,9.4,F*1.2,1.95,-4.9),c.box(e.brass,.03,.05,9.4,F*1.46,1.93,-4.9),c.bar(e.brass,.028,F*1.1,3.05,-9.3,F*1.1,3.05,-.5),c.bar(e.steel,.06,F*.9,3.3,-8.6,F*1.05,2.9,-3),c.add(e.iron,h(.36,1.3,18),F*1.3,.95,-8.1),c.add(e.brass,h(.38,.08,18),F*1.3,.95,-8.75),c.box(e.red,.12,.5,9.8,F*.62,1.2,-4.8);for(let z=0;z<4;z+=1)c.box(e.iron,.1,.5,.1,F*1.2,1.7,-8.5+z*2.4)}c.box(e.red,2.7,.4,.2,0,1.15,-10.3);const d=new vt(1.5,1.7,1.1,3,1,!1,Math.PI).toNonIndexed();c.add(e.iron,d,0,.72,-10.6,0,0,0,1,1,.75),c.add(e.brass,h(.26,.4,20),0,3.95,-9.85),c.box(e.iron,2.7,.12,3.1,0,Fa-.07,1.8),c.box(e.iron,1.9,1.75,.3,0,2.42,1);for(const F of[-1,1])c.box(e.green,.1,1.15,2.6,F*1.42,2.12,1.6),c.box(e.brass,.14,.06,2.6,F*1.42,2.72,1.6),c.bar(e.green,.05,F*1.4,2.7,.45,F*1.4,4.02,.45),c.box(e.wood,.4,.08,.5,F*1.15,2.1,1.35),c.add(e.brass,h(.13,.08,16),F*.45,3.08,1.19);c.add(e.brass,h(.17,.08,18),0,3.1,1.19),c.bar(e.brass,.025,-.8,2.75,1.2,.8,2.75,1.2).bar(e.steel,.03,.62,2.7,1.2,.72,2.3,1.5).bar(e.red,.05,.72,2.3,1.5,.74,2.2,1.56),c.add(e.iron,new gn(.42,.06,8,24),0,2.12,1.17);const f=Ko-3.5;for(const F of[-1,1])c.box(e.green,.1,1.9,f,F*1.42,2.15,3.5+f/2),c.box(e.brass,.13,.05,f,F*1.42,3.11,3.5+f/2);c.box(e.green,2.9,1.7,.1,0,2.05,Ko-.05),c.box(e.iron,2.6,.3,6.6,0,1.1,6.4),c.box(e.iron,2.2,.12,.7,0,Fa-.06,3.4);const m=new Ll(.2,0);for(let F=0;F<150;F+=1){const z=(s()-.5)*2.5,ne=4.1+s()*5.3,ie=Zn(z*.9,ne,!0)??op,de=.6+s()*.9;c.add(e.coal,m,z,ie-.1-s()*.06,ne,s()*6,s()*6,0,de,de*.7,de)}const v=new vn(2.75,6,10,20).rotateX(-Math.PI/2),M=v.getAttribute("position");for(let F=0;F<M.count;F+=1){const z=M.getZ(F)+6.6;M.setXYZ(F,M.getX(F),(Zn(0,Math.min(9.5,z),!0)??op)-.05-s()*.07,z)}v.computeVertexNormals(),c.add(e.coal,v);const y={mail:Pc(n,"#5c1a16","#d9a441","NIGHT MAIL","few",1),dining:Pc(n,"#17382f","#d9b25e","THE EMBERLINE","many",2),timber:null,sleeper:Pc(n,"#1b2c4a","#c9b070","PLATEAU SLEEPER","many",3),tank:null,guard:Pc(n,"#6a2419","#d9a441","GUARD","few",4),burning:null},p=(F,z,ne)=>{const ie=F.x1-F.x0,de=F.z1-F.z0;c.box(ne,ie-.08,F.top-z-.05,de-.08,(F.x0+F.x1)/2,(F.top+z)/2-.03,(F.z0+F.z1)/2,.9),c.box(e.roof,ie+.06,.07,de+.06,(F.x0+F.x1)/2,F.top-.035,(F.z0+F.z1)/2,3)},g=(F,z,ne)=>{const ie=new vn(2,ne-z,14,12).rotateX(-Math.PI/2),de=ie.getAttribute("position"),Re=ie.getAttribute("uv");for(let Ce=0;Ce<de.count;Ce+=1){const ze=de.getX(Ce),Ue=de.getZ(Ce)+(z+ne)/2,Ye=ze*(F+.12),qe=Math.abs(ze)>.93?-.2:0;de.setXYZ(Ce,Ye,Nt-.14*ze*ze+qe,Ue),Re.setXY(Ce,Ye/3.2+z*.13,Ue/3.2)}return ie.computeVertexNormals(),ie},x=(F,z)=>{const ne=(F+z)/2;c.box(e.iron,2.3,.32,z-F-.3,0,1.28,ne),c.box(e.iron,1.5,.5,2.6,0,.9,ne);for(const ie of[F+2.2,z-2.2])c.box(e.iron,.12,.4,2.6,-.95,.72,ie),c.box(e.iron,.12,.4,2.6,.95,.72,ie);for(const ie of[-.75,.75])c.bar(e.steel,.07,ie,1.25,F-.45,ie,1.25,F+.1,8),c.add(e.steel,new vt(.2,.2,.06,16).rotateX(Math.PI/2),ie,1.25,F-.5),c.bar(e.steel,.07,ie,1.25,z-.1,ie,1.25,z+.45,8),c.add(e.steel,new vt(.2,.2,.06,16).rotateX(Math.PI/2),ie,1.25,z+.5)};for(const F of Tt){if(F.kind==="burning")continue;const z=(F.z0+F.z1)/2;x(F.z0,F.z1),c.bar(e.iron,.09,0,1.15,F.z0-1.2,0,1.15,F.z0+.1);const ne=y[F.kind];if(ne){const ie=new Vt({map:ne.map,bumpMap:ne.bump,bumpScale:1.6,emissiveMap:ne.glow,emissive:16777215,emissiveIntensity:1.5,roughness:.42,metalness:.15});for(const Re of[-1,1]){const Ce=new at(new vn(Cn,2.35),ie);Ce.position.set(Re*F.half,2.55,z),Ce.rotation.y=Re*Math.PI/2,Ce.castShadow=!0,Ce.receiveShadow=!0,t.add(Ce);const ze=new at(new vn(1,1),o);ze.position.set(Re*5.1,-.05,z),ze.scale.set(7.6,Cn*1.25,1),ze.rotation.set(-Math.PI/2,0,0),a.push(ze)}const de=F.kind==="guard"||F.kind==="mail"?e.red:e.darkWood;c.box(de,F.half*2,2.35,.1,0,2.55,F.z0+.05).box(de,F.half*2,2.35,.1,0,2.55,F.z1-.05),c.box(e.iron,.8,1.7,.06,0,2.3,F.z0-.02).box(e.iron,.8,1.7,.06,0,2.3,F.z1+.02),c.add(e.roof,g(F.half,F.z0-.05,F.z1+.05)),c.box(e.darkWood,F.half*2,.14,Cn,0,Nt-.2,z);for(const Re of[-1,1])c.box(e.brass,.05,.06,Cn,Re*(F.half+.12),Nt-.33,z);for(const Re of[.75,1.15])c.bar(e.steel,.025,Re,1.4,F.z1+.09,Re,Nt-.1,F.z1+.09);for(let Re=0;Re<6;Re+=1)c.bar(e.steel,.02,.75,1.6+Re*.36,F.z1+.09,1.15,1.6+Re*.36,F.z1+.09)}else if(F.kind==="timber"){c.box(e.darkWood,2.8,.16,Cn,0,1.5,z);for(let de=0;de<5;de+=1)for(const Re of[-1,1])c.bar(e.iron,.05,Re*1.42,1.4,F.z0+.8+de*2.85,Re*1.42,2.95,F.z0+.8+de*2.85);const ie=new vt(.3,.33,Cn-.2,12).rotateX(Math.PI/2);for(let de=0;de<2;de+=1)for(let Re=0;Re<5;Re+=1)c.add(e.wood,ie,-1.08+Re*.54,1.88+de*.55,z+(s()-.5)*.25,0,0,s()*6,1,1,1);for(const de of[F.z0+2.4,F.z1-2.4])c.bar(e.steel,.035,-1.35,2.74,de,1.35,2.74,de);c.box(e.snow,1.7,.05,2.6,.1,2.72,z+1.5,4).box(e.snow,1.2,.05,1.6,-.4,2.72,F.z0+3.4,4)}else{c.add(e.iron,new vt(1.32,1.32,Cn-1.4,30).rotateX(Math.PI/2),0,2.16,z);for(const ie of[-1,1])c.add(e.iron,new mt(1.32,24,12),0,2.16,z+ie*(Cn/2-.7),0,0,0,1,1,.3);for(const ie of[-4.5,-1.5,1.5,4.5])c.add(e.brass,new gn(1.34,.04,6,36),0,2.16,z+ie);c.box(e.wood,F.half*2,.1,Cn,0,F.top-.05,z);for(const ie of[-1,1])c.box(e.brass,.05,.05,Cn,ie*F.half,F.top-.02,z);c.box(e.darkWood,2.6,.14,Cn,0,1.45,z);for(let ie=0;ie<4;ie+=1)c.box(e.iron,1.5,.6,.12,0,3.2,F.z0+1+ie*3.6)}}for(const F of bx)p(F,Nt-.1,F.top>Nt+.7?e.red:F.top>Nt+.5?e.iron:e.darkWood);c.box(e.iron,.5,.12,.3,Bi.x,Nt+.02,Bi.z),c.bar(e.steel,.05,Bi.x,Nt,Bi.z,Bi.x+.12,Nt+1.05,Bi.z-.16,8),c.add(e.red,new mt(.11,12,8),Bi.x+.12,Nt+1.07,Bi.z-.16),c.weld(t);const u=new Et,w=new St;w.box(e.green,2.9,.95,.1,0,3.6,.45),w.box(e.green,.55,1.9,.1,-1.18,2.4,.45).box(e.green,.55,1.9,.1,1.18,2.4,.45);const E=new vt(2.4,2.4,2.1,20,1,!1,-.66,1.32).rotateX(Math.PI/2).rotateZ(Math.PI);w.add(e.iron,E,0,1.75,1.05,0,0,Math.PI),w.weld(u),t.add(u);const _=new Vt({map:e.charred.map,bumpMap:e.charred.bumpMap,bumpScale:3,color:3807756,emissive:16730640,emissiveIntensity:1.1,roughness:.95}),S=(zt.z0+zt.z1)/2;x(zt.z0,zt.z1),c.bar(e.iron,.09,0,1.15,zt.z0-1.2,0,1.15,zt.z0+.1),c.box(e.charred,2.9,.14,Cn,0,1.5,S),c.box(_,2.5,1.5,Cn-.6,0,2.3,S,1.1);for(const F of[-1,1]){for(let z=0;z<26;z+=1){if(s()<.22)continue;const ne=1.2+s()*1.15;c.box(e.charred,.09,ne,.42,F*1.46,1.5+ne/2,zt.z0+.3+z*.49,1.2,0,0,(s()-.5)*.08)}for(let z=0;z<6;z+=1)c.box(e.charred,.16,2.4,.16,F*1.44,2.7,zt.z0+.15+z*2.54)}for(let F=0;F<9;F+=1)c.box(e.charred,3,.14,.16,0,Nt-.08,zt.z0+.2+F*1.57,1.2,0,(s()-.5)*.25,(s()-.5)*.1);c.box(e.charred,2.9,2.3,.12,0,2.6,zt.z0+.06),c.weld(i);const R=(F,z)=>{const ne=new St;ne.add(e.steel,new gn(F-.05,.055,6,26)),ne.add(e.steel,new vt(.13,.13,.16,12).rotateX(Math.PI/2));for(let ie=0;ie<z;ie+=1){const de=ie/z*Math.PI*2;ne.bar(e.steel,.035,0,0,0,Math.cos(de)*(F-.07),Math.sin(de)*(F-.07),0,5)}return ne.one().rotateY(Math.PI/2)},A=[-8.2,-9.6,4.6,6,7.6,9].map(F=>({z:F,wagon:!1}));for(const F of Tt)for(const z of[F.z0+1.3,F.z0+3.1,F.z1-3.1,F.z1-1.3])A.push({z,wagon:F.kind==="burning"});const I=new $r(R(.45,8),e.steel,A.length*2),P=[-2,-4,-6],O=new $r(R(.85,14),e.red,P.length*2);for(const F of[I,O])F.frustumCulled=!1,F.castShadow=F===O,t.add(F);const N=[];for(const F of[-1,1]){const z=new St().box(e.steel,.07,.13,4.3,0,0,0).add(e.brass,new vt(.1,.1,.12,12).rotateZ(Math.PI/2),0,0,0).add(e.brass,new vt(.1,.1,.12,12).rotateZ(Math.PI/2),0,0,2).add(e.brass,new vt(.1,.1,.12,12).rotateZ(Math.PI/2),0,0,-2),ne=new Et;for(const ie of z.weld(ne))N.push(ie);ne.position.x=F*1.02,t.add(ne)}const V=new Ft;let k=0;const L=(F,z,ne,ie,de,Re)=>{const Ce=new Sl(new qa({map:r,color:F,blending:Wn,depthWrite:!1,transparent:!0,fog:!1}));return Ce.position.set(ne,ie,de),Ce.scale.setScalar(z),Re.add(Ce),Ce},B=new Vt({map:e.coal.map,bumpMap:e.coal.bumpMap,bumpScale:4,color:4200456,emissive:16742948,emissiveMap:e.coal.map,emissiveIntensity:6,roughness:1}),G=new at(new Lr(.4,24),B);G.position.set(0,2.12,1.165),t.add(G);const Z=new Aa(16747066,40,13,1.7);Z.position.set(0,2.35,2),t.add(Z);const Q=L(16742954,2.2,0,2.15,1.35,t),ge=new Aa(16741424,26,12,1.8);ge.position.set(0,5.9,-8.7),t.add(ge);const xe=new at(new Lr(.22,20).rotateY(Math.PI),new Vt({color:16773324,emissive:16769708,emissiveIntensity:5}));xe.position.set(0,3.95,-10.06),t.add(xe),L(16768160,2.4,0,3.95,-10.2,t);const q=new Pn(5.5,46,28,1,!0).translate(0,-23,0).rotateX(Math.PI/2),X=new at(q,new hn({transparent:!0,depthWrite:!1,blending:Wn,side:Jn,vertexShader:"varying float vAlong; void main() { vAlong = -position.z / 46.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float vAlong; void main() { float a = pow(1.0 - clamp(vAlong, 0.0, 1.0), 2.2) * 0.075; gl_FragColor = vec4(vec3(1.0, 0.86, 0.62) * a, 1.0); }"}));X.position.set(0,3.95,-10.1),X.rotation.x=-.05,X.frustumCulled=!1,t.add(X);const D=new Aa(16738848,120,26,1.6);D.position.set(0,5.2,zt.z0+3),t.add(D);const j=L(16734744,9,0,4.4,zt.z0+4,i),ce=tn.map(F=>{const z=new Et;z.position.set(F.x,F.y,F.z);const ne=new St;ne.bar(e.iron,.05,0,0,0,0,.55,0,8),ne.add(e.brass,new vt(.2,.24,.1,18),0,.58,0),ne.add(e.brass,new Pn(.24,.2,18),0,1.13,0),ne.add(e.brass,new gn(.1,.02,6,16),0,1.28,0);for(let ze=0;ze<4;ze+=1){const Ue=ze/4*Math.PI*2+.78;ne.bar(e.brass,.018,Math.cos(Ue)*.19,.6,Math.sin(Ue)*.19,Math.cos(Ue)*.19,1.06,Math.sin(Ue)*.19)}ne.weld(z);const ie=new Vt({color:3227978,emissive:16754240,emissiveIntensity:0,roughness:.12,metalness:.1,transparent:!0,opacity:.9}),de=new at(new vt(.155,.155,.44,18),ie);de.position.y=.84,z.add(de);const Re=new Aa(16754248,0,11,1.7);Re.position.y=1,z.add(Re);const Ce=L(16752704,2.6,0,.88,0,z);return t.add(z),{glass:ie,light:Re,shine:Ce,level:0}});for(const F of a)F.renderOrder=2,t.add(F);const ye=(F,z,ne)=>{const ie=new at(new vn(5.6,(z-F)*1.35).rotateX(-Math.PI/2),e.shade);ie.position.set(0,.06,(F+z)/2),ie.renderOrder=1,ne.add(ie)};ye(-10.5,0,t),ye(0,Ko,t);for(const F of Tt)ye(F.z0,F.z1,F.kind==="burning"?i:t);const Oe={group:t,adrift:0,reset(){Oe.adrift=0,l=0,i.visible=!0,i.rotation.set(0,0,0);for(const F of ce)F.level=0},update(F,z,ne){k-=ne.speed*F/.45,ne.wagonOn||(l=Math.min(ne.speed*.8,l+F*3.4),Oe.adrift+=l*F),i.position.z=Oe.adrift,i.visible=Oe.adrift<330,A.forEach((Ue,Ye)=>{for(let qe=0;qe<2;qe+=1)V.position.set(qe===0?-.75:.75,vh+.45,Ue.z+(Ue.wagon?Oe.adrift:0)),V.rotation.set(k,0,0),V.updateMatrix(),I.setMatrixAt(Ye*2+qe,V.matrix)});const ie=k*.45/.85;P.forEach((Ue,Ye)=>{for(let qe=0;qe<2;qe+=1)V.position.set(qe===0?-.8:.8,vh+.85,Ue),V.rotation.set(ie+qe*1.57,0,0),V.updateMatrix(),O.setMatrixAt(Ye*2+qe,V.matrix)}),I.instanceMatrix.needsUpdate=!0,O.instanceMatrix.needsUpdate=!0,N.forEach((Ue,Ye)=>{const qe=ie+(Ye<N.length/2?0:1.57);Ue.position.set(0,vh+.85+Math.sin(qe)*.42,-4+Math.cos(qe)*.42)}),t.position.y=ne.still?0:Math.sin(z*9)*.006,u.visible=!ne.openCab;const de=.86+Math.sin(z*17)*.07+Math.sin(z*31+1)*.07,Re=.25+ne.pressure*.75;B.emissiveIntensity=(2+Re*3.5+ne.stoked*4)*de,Z.intensity=(5+Re*17+ne.stoked*24)*de,Q.material.opacity=(.16+Re*.3+ne.stoked*.25)*de,ge.intensity=(6+Re*26)*de;const Ce=1+ne.flare*1.1+ne.flareWarn*.5,ze=Math.max(0,1-Oe.adrift/300);D.position.z=zt.z0+3+Oe.adrift,D.intensity=110*de*Ce*ze,j.material.opacity=Math.min(1,.5*de*Ce),_.emissiveIntensity=1.4*de*Ce,ce.forEach((Ue,Ye)=>{const qe=ne.lamps[Ye];Ue.level+=((qe>0?.35+qe*.65:0)-Ue.level)*Math.min(1,F*7);const yt=qe>0&&qe<.3?.6+.4*Math.abs(Math.sin(z*9+Ye)):.94+Math.sin(z*13+Ye*2)*.06;Ue.glass.emissiveIntensity=Ue.level*3.4*yt,Ue.light.intensity=Ue.level*10*yt,Ue.shine.material.opacity=Ue.level*.5*yt});for(const Ue of a)Ue.visible=!ne.overBridge}};return Oe}const _h=.0052,DA=6.4,pv=5,mv={arrived:{title:"The line is lit",reason:"Three lamps burning, the fire left behind, and everyone aboard is safe at Far Harrow."},dark:{title:"They never saw you",reason:"The train came into Far Harrow with a lamp out. All three must burn at the platform."},fell:{title:"Lost to the snow",reason:"You fell from the train. Jump the gaps, and duck to hold on in a gust."},grip:{title:"You could not hold on",reason:"One blow too many. Warm your hands in the cab to get your grip back."},pressure:{title:"The boiler went cold",reason:"The pressure fell to nothing and the train stopped on the plateau. Go back and shovel sooner."},bridge:{title:"The bridge is burning",reason:"The wagon was still coupled at the bridge. Pull the coupling at the tail in time."}};function NA(n){const e=new y0,t=new ui(58,16/9,.1,1600);n.renderer.toneMappingExposure=1.25,e.background=Qo;const i=new x0(Qo.getHex(),_h);e.fog=i,e.environment=mA(n),e.environmentIntensity=.7;const r=gA(n),s=cA(n,r),a=IA(n,r),o=sA(n,r),l=fA(r),c=new dv(n.quality==="low"?700:2200,"glow"),h=new dv(n.quality==="low"?260:800,"smoke"),d=new G3(c,h,n.quality==="low"?.45:1),f=uA(n,r,h,c),m=LA(n,r,c,h),v=new at(new vn(1.15,1.15).rotateX(-Math.PI/2),r.shade.clone());v.renderOrder=1,e.add(v,f.group,m.group,s.group,a.group,o.group,l.group,c.points,h.points),e.add(new fx(7311300,2765896,.6));const M=new rp(11126015,1.65);M.castShadow=!0;const y=n.quality==="high"?2048:1024;M.shadow.mapSize.set(y,y),M.shadow.camera.left=-26,M.shadow.camera.right=26,M.shadow.camera.top=26,M.shadow.camera.bottom=-26,M.shadow.camera.near=1,M.shadow.camera.far=110,M.shadow.bias=-6e-4,M.shadow.normalBias=.05,e.add(M,M.target);const p=new Aa(16754002,6,9,1.6);e.add(p);const g=O3(n);let x=0,u=new uv(1,"clear"),w=0,E=0,_=.27,S=0,R=0,A=0,I=0,P=0,O=0,N="",V="keyboard",k=0,L=0,B=0,G=0,Z=0,Q=!1,ge=0,xe=3;const q=new Set;let X=!1,D=!1,j=0,ce=0;const ye=new K(0,2.9,2.7),Oe=new K,F=new K,z=new K,ne=new We,ie=(W,se)=>{u.falling?Oe.copy(ye):Oe.set(u.x*.8,u.y+(u.ducked?1:1.35),u.z),se?ye.copy(Oe):(ye.x+=(Oe.x-ye.x)*(1-Math.exp(-W*12)),ye.z+=(Oe.z-ye.z)*(1-Math.exp(-W*16)),ye.y+=(Oe.y-ye.y)*(1-Math.exp(-W*(u.grounded?9:5))));const ee=DA*(t.aspect<.8?1.25:1)*(1+B*.16),oe=Math.cos(_)*ee;t.position.set(ye.x+Math.sin(E)*oe,ye.y+Math.sin(_)*ee,ye.z+Math.cos(E)*oe);const pe=Math.abs(t.position.x)<1.9?4.75:1.2,U=Math.min(ye.z,t.position.z)-u.speed*.45,he=Math.max(ye.z,t.position.z)+1,ue=u.beams.some(Ae=>Ae.kind==="shed"&&u.s-Ae.at+4.6>U&&u.s-Ae.at-4.6<he);ce=se?ue?1:0:ce+((ue?1:0)-ce)*(1-Math.exp(-W*9)),t.position.y>pv&&(t.position.y+=(pv-t.position.y)*ce),t.position.y<pe&&!(u.inCab&&Math.abs(Zo(0,E))<1.2)&&(t.position.y=pe),R>.001&&(t.position.x+=(Math.random()-.5)*R,t.position.y+=(Math.random()-.5)*R,R*=Math.max(0,1-W*6)),t.lookAt(ye.x,ye.y+(t.aspect<.8?-.75:.55)*(1-ce*.7),ye.z),t.updateMatrixWorld()},de=(W,se,ee=1)=>{G>0&&ee<Z||(n.hud.say(W,se),G=se,Z=ee)},Re=(W,se,ee)=>q.has(W)?!1:(q.add(W),de(se,ee,3),!0),Ce=(W,se,ee)=>V==="touch"?se:V==="gamepad"?ee:W,ze=()=>Ce("F or left mouse","Shovel","Right trigger"),Ue=()=>Ce("Shift","Flash","B"),Ye=W=>{n.reducedMotion||(R=Math.max(R,W))},qe=(W,se)=>{k=Math.max(k,W),n.reducedMotion||(L=se)},yt=W=>{switch(W){case"cutting":de("The pines close in. Duck when the bell rings.",4,2);break;case"storm":de("The storm comes down. Gusts are harder and lamps burn faster.",4.5,2);break;case"harbour":de("The storm is lifting. Trim the lamps for the platform.",4.5,2);break}},ht=(W,se)=>{const ee=W-ye.x,oe=se-ye.z;return(ee*Math.cos(E)-oe*Math.sin(E))/(4+Math.hypot(ee,oe))},$=W=>{const{x:se,y:ee,z:oe}=u;switch(W.type){case"lit":{const pe=tn[W.lamp],U=tn.length-u.lit;g.play("lit"),d.lampLit(pe.x,pe.y,pe.z),m.pulse(pe.x,pe.y+1.4,pe.z,16756816,60),u.pack.old===null&&de(U>0?`Lamp lit. ${U} still dark.`:u.wagonOn?"All three lamps burn. Now the wagon.":"All three lamps burn. Keep them lit.",3);break}case"blown":{const pe=tn[W.lamp];g.play("blown"),d.lampOut(pe.x,pe.y,pe.z),de(u.pack.wolves.some(U=>U.state==="smother"&&U.lamp===W.lamp)?"A wolf has smothered a lamp.":"The wind has put a lamp out.",3,2);break}case"fed":g.play("fed"),I=1,d.stoke();break;case"valve":g.play("valve"),d.valve(),de("Full pressure. The boiler can take no more.",2.5);break;case"jump":g.play("jump"),d.landing(se,ee,oe);break;case"land":g.play("land"),d.landing(se,ee,oe);break;case"mantle":g.play("mantle"),Ye(.05);break;case"caught":g.play("mantle"),A=.6,Ye(.2),qe(.05,-2),de("You caught the edge. Your grip will not take many of those.",3,2);break;case"gust":g.play("gust",-u.gustSide*Math.cos(E)*.6),Ye(.08);break;case"dodged":g.play("dodged"),Ye(.05);break;case"beamhit":g.play("beamhit"),A=1,Ye(.45),d.struck(se,ee,oe),qe(.07,4),m.pulse(se,ee+1.7,oe,16769200,40),de("Struck by a beam. Duck when the bell rings.",3,2);break;case"flarewarn":oe>Dn.z0&&g.play("flarewarn");break;case"flare":oe>Dn.z0-14&&(g.play("flare"),Ye(.07));break;case"burnt":g.play("burnt"),A=1,Ye(.3),d.scorched(se,ee,oe),qe(.06,4),m.pulse(se,ee+1,oe,16742954,70),de("The fire caught you. Duck when it roars.",3,2);break;case"uncoupled":g.play("uncoupled",ht(0,Dn.z1)*.5),Ye(.3),d.cutLoose(),qe(.08,5),m.pulse(0,3.4,Dn.z1+.6,16760944,110),de(u.lit===3?"The wagon is away. From here, lantern fire comes only from the firebox.":"The wagon is away. Now the lamps.",4.5,2);break;case"whistle":g.play("whistle"),u.wagonOn&&de("The bridge is close. Pull the coupling at the tail.",4.5,4);break;case"bridge":de("Over the gorge. The girders are low.",3,2);break;case"station":g.play("whistle"),de(u.lit===3?"Far Harrow ahead. Three lamps burning.":"Far Harrow ahead, and a lamp is out.",4.5,3);break;case"nofire":g.play("nofire"),de(u.wagonOn?"The lantern is too low. Take fire from the firebox or the burning wagon.":"The lantern is too low. Take fire from the firebox.",3,2);break;case"filled":g.play("filled"),m.pulse(se,ee+1.2,oe,16756816,26),de(u.byWagon?"The wagon fire has filled your lantern.":"The lantern is full. Carry it to the lamps.",2.6);break;case"flash":g.play("flash"),d.flashed(se,ee,oe),m.pulse(se,ee+2.2,oe,16759904,190),qe(.05,6),Ye(.12);break;case"noflash":g.play("noflash"),de("The lantern is too low to flash.",2,2);break;case"red":g.play("red"),de("In the red: faster, double score, but burning coal falls on the roofs.",4.5,2);break;case"coalfall":g.play("coalfall",ht(W.x,W.z));break;case"singed":g.play("singed"),A=.5,Ye(.12),d.scorched(se,ee-.6,oe);break;case"bitten":g.play("bitten"),A=1,Ye(.35),qe(.07,4),d.struck(se,ee-.6,oe),m.pulse(se,ee+1,oe,10476799,44),de("Bitten. Strike a wolf as it crouches, or jump its spring.",3,2);break;case"robbed":g.play("robbed"),A=.7,Ye(.2),qe(.05,3),m.pulse(se,ee+1.5,oe,16752704,50),de("An owl took fire from your lantern. Duck under it, or strike it down.",3,2);break;case"cleared":g.play("cleared"),m.pulse(se,ee,oe,12576511,16);break;case"part":yt(W.part);break;case"coming":W.what.old?(g.play("oldhowl"),de(`Old Rime is coming. It takes ${u.weather.oldHealth} blows to break him.`,5,4)):W.what.wolves>0?(g.play("howl"),Re("wolf",`Rime wolves hunt the lamps. ${ze()} to strike them off the roof.`,5.5)||de(W.what.wolves>1?"Wolves beside the train.":"A wolf beside the train.",2.5)):Re("owl",`Rime owls hunt your lantern. Duck under them, or ${ze()} to strike and take their fire.`,5.5);break;case"aboard":g.play("aboard",ht(W.x,W.z)),d.landing(W.x,W.y,W.z);break;case"oldaboard":g.play("oldaboard",ht(W.x,W.z)),Ye(.4),d.shattered(W.x,W.y-.6,W.z,!1),Re("flash",`${Ue()} to flash the lantern: it staggers him, for a third of your fire.`,4.5);break;case"crouch":g.play("crouch",ht(W.x,W.z)),m.pulse(W.x,W.y+1.2,W.z,8379647,5);break;case"dive":g.play("dive",ht(W.x,W.z));break;case"struck":{const{blow:pe}=W,U=pe.kind==="oldgone";g.play(pe.kind==="owl"?"owldown":pe.kind==="old"?"oldstruck":U?"oldgone":"struck"),d.shattered(pe.x,pe.y,pe.z,U),m.pulse(pe.x,pe.y+.8,pe.z,pe.kind==="owl"?16760960:11068159,U?200:55),qe(U?.16:.055,U?7:-2.5),Ye(U?.5:.16),U?de("Old Rime is broken. The storm loses its heart.",4.5,4):pe.kind==="owl"&&u.flash<=.9&&de("Struck down. Its fire is yours.",2);break}case"packgone":g.play("packgone"),de("The frost turns back from the lights.",3,2);break;default:g.play(W.type)}},It=(W,se)=>{w+=W,A=Math.max(0,A-W*2.2),I=Math.max(0,I-W*2),z.set(u.x,u.y,u.z),G=Math.max(0,G-W),l.group.position.copy(z),l.group.rotation.y=u.facing;const ee=se?Math.min(1,Math.hypot(u.vx,u.vz)/st.runSpeed):0;l.update(W,{time:w,speed:ee,grounded:u.grounded,climb:u.vy,ducked:u.ducked,falling:u.falling,stunned:u.stun>.1,working:u.filling?"fire":u.working&&u.work.kind==="lamp"?"lamp":u.working&&u.work.kind==="lever"?"lever":"none",swing:u.swing>0?1-u.swing/st.swingTime:0,inCab:u.inCab&&ee<.45,gust:u.sheltered?0:u.gust*u.gustSide,facing:u.facing,blow:u.blow>0?1-u.blow/st.blowTime:0,flash:u.flash,fire:u.lantern}),l.group.updateMatrixWorld(!0),l.lantern.getWorldPosition(F),p.position.set(F.x+Math.sin(u.facing)*.5,F.y+.6,F.z+Math.cos(u.facing)*.5);const oe=u.lantern>.02&&u.lantern<.28?.7+.3*Math.abs(Math.sin(w*8)):1;p.intensity=(1.2+u.lantern*9)*oe*(.93+Math.sin(w*15)*.07),p.distance=6+u.lantern*5,se&&u.filling&&Math.random()<W*60&&d.drawn(0,2.1,1.3,F.x,F.y,F.z),se&&u.byWagon&&u.lantern<1&&Math.random()<W*60&&d.drawn(0,4.4,zt.z0+.3,F.x,F.y,F.z),xe>0?(xe-=1,f.warm(Oe.set(0,0,-20).applyMatrix4(t.matrixWorld))):f.update(W,w,u,t.position),m.update(W,w,u);const pe=_h*(1+u.storm*1.35);i.density+=(pe-i.density)*Math.min(1,W*1.5),Math.abs(L)>.01&&(L*=Math.max(0,1-W*9),t.fov=58+L,t.updateProjectionMatrix()),u.grounded&&!u.falling&&ee>.25&&(P+=W*(2.6+ee*9.5),P>Math.PI&&(P-=Math.PI,g.play("step"),u.sheltered||d.footfall(u.x,u.y,u.z))),O-=W*(1+ee),O<=0&&!u.falling&&(O=2.3,se&&d.breath(u.x,u.y+(u.ducked?.75:1.55),u.z,Math.sin(u.facing),Math.cos(u.facing)));const U=u.falling?null:Zn(u.x,u.z,u.wagonOn);if(v.visible=U!==null,U!==null){const he=qt((u.y-U)/2.4,0,1);v.position.set(u.x,U+.035,u.z),v.scale.setScalar(1-he*.45),v.material.opacity=.8-he*.35}a.update(W,w,{speed:u.speed,pressure:u.pressure,lamps:u.lamps,wagonOn:u.wagonOn,flare:u.flare,flareWarn:u.flareWarn,stoked:I,openCab:t.position.z<1.6&&u.z<9&&X,overBridge:s.gorge>.1,still:n.reducedMotion}),s.update(u.s,w),o.update(W,w,t,u.speed,1.2+u.gust*u.gustSide*15+u.storm*5*u.gustSide,u.storm),M.target.position.set(0,2,Math.round(qt(u.z,-4,96)/4)*4),M.position.copy(M.target.position).addScaledVector(ws,55),d.run(W,u,a.adrift,X&&u.toStation<170),n.renderer.getDrawingBufferSize(ne),c.update(W,ne.y,t.fov,i.density),h.update(W,ne.y,t.fov,i.density)},et=W=>g.update(W,{speed:u.speed,pressure:u.pressure,cab:qt(1-(u.z-2)/40,0,1),fire:u.wagonOn?qt(1-(zt.z0-u.z)/45,0,1):qt(.6-a.adrift/90,0,1),gust:u.sheltered?u.gust*.4:u.gust,hope:u.lit/3,bridge:s.gorge>.1,danger:B,storm:u.storm,brakes:X&&u.toStation<230&&!D?qt(u.speed/16,0,1)*qt((230-u.toStation)/60,0,1):0}),$e=()=>{if(u.coalFed<2&&u.time<20)return"Shovel coal into the firebox";if(u.pressure<.24)return"Pressure is failing: back to the cab";const W=tn.length-u.lit;return u.lit===0&&!u.everFilled&&u.lantern<.9&&u.relit===0?"Fill your lantern at the firebox":u.pack.old?W>0?`Break Old Rime. Lamps lit: ${u.lit} of 3`:"Break Old Rime before he smothers the lamps":u.wagonOn&&(W===0||u.toBridge<900)?"Uncouple the burning wagon at the tail":W>0&&u.lantern<st.lampFire?u.wagonOn?"Fetch fire: the firebox or the burning wagon":"Fetch fire from the firebox":W>0?`Relight the signal lamps: ${u.lit} of 3`:"Keep the lamps lit to Far Harrow"},Me=W=>{const se=u.work.kind==="coal"&&u.coalFed>=2&&u.lantern<.9,ee=u.work.kind==="lamp"?`lamp${u.work.lamp}`:se?"fire":u.work.kind;if(ee===N||(N=ee,ee==="coal"&&Q&&u.pressure>.6))return;const oe=W.device==="touch"?"Hold Use":W.device==="gamepad"?"Hold X":"Hold E";if(u.work.kind==="lamp")u.lantern>=u.fireFor(u.work.lamp)?de(u.lamps[u.work.lamp]>0?`${oe} to trim the lamp`:`${oe} to light the lamp`,2.5):de("The lantern is too low for this lamp",2.5);else if(u.work.kind==="lever")de(`${oe} to pull the coupling. Duck when the fire roars.`,4,2);else if(se)Q=!0,de(`${oe} to take fire into your lantern`,4);else if(u.work.kind==="coal"&&u.pressure<.9){const pe=W.device==="touch"?"Hold Shovel":W.device==="gamepad"?"Hold right trigger":"Hold left mouse or F";de(`${pe} to feed the fire`,u.time<1?6:2.5)}},Ke=()=>{const W=(u.oldDown?1:0)+(u.grip>=.5?1:0)+(u.blown<=4?1:0);return W===3?"Master of the line":W===2?"Driver":W===1?"Fireman":"Stoker"},Se=W=>{D=!0;const se=W==="arrived";g.play(se?"win":"lose"),g.work(0),n.end({won:se,title:mv[W].title,reason:mv[W].reason,results:[{label:"Time",value:`${Math.floor(u.time/60)}:${String(Math.floor(u.time%60)).padStart(2,"0")}`},se?{label:"Rating",value:Ke()}:{label:"Line run",value:`${(u.s/1e3).toFixed(1)} of ${(In/1e3).toFixed(1)} km`},{label:"Lamps burning",value:`${u.lit} of 3`},{label:"Burning wagon",value:u.wagonOn?"Still coupled":`Cut ${Math.round(u.cutAt/10)*10} m early`},{label:"Wolves and owls beaten",value:String(u.wolvesDown+u.owlsDown)},{label:"Old Rime",value:u.oldDown?"Broken":u.s<4650?"Not met":"Escaped"}]})};let Ie=null,C="";const T=new We,J=W=>{if(n.quality==="low"){W.render(e,t);return}if(W.getDrawingBufferSize(T),!Ie){const ee=new Yn(T.x,T.y,{type:Xn,samples:n.quality==="high"?4:0});Ie=new P3(W,ee),Ie.addPass(new L3(e,t)),Ie.addPass(pA()),Ie.addPass(new Qa(new We(T.x/2,T.y/2),.55,.65,1)),Ie.addPass(new D3)}const se=`${T.x}x${T.y}`;se!==C&&(C=se,Ie.setSize(T.x,T.y)),Ie.render()},ve={x:0,z:0,jump:!1,duck:!1,use:!1,shovel:!1,flash:!1},me={scene:e,camera:t,render:J,start(W){x+=1,u=new uv(x*97+Math.floor(Math.random()*1e6),_A(W.difficulty)),s.setBeams(u.beams),a.reset(),c.clear(),h.clear(),E=0,_=.27,R=0,A=0,I=0,N="",S=0,k=0,L=0,B=0,G=0,Q=!1,ge=0,q.clear(),t.fov=58,t.updateProjectionMatrix(),i.density=_h*(1+u.storm*1.35),X=!0,D=!1,g.work(0),ie(0,!0)},update(W,se){if(D)return;if(V=se.device,E-=se.look.x,_=qt(_-se.look.y,.02,1.2),S=Math.abs(se.look.x)>5e-4?0:S+W,S>.35&&se.move.y>.5){const he=Math.abs(Zo(E,Math.PI))<Math.PI/2?Math.PI:0,ue=Zo(E,he);Math.abs(ue)<.65&&(E+=ue*Math.min(1,W*2.2))}ve.x=-Math.sin(E)*se.move.y+Math.cos(E)*se.move.x,ve.z=-Math.cos(E)*se.move.y-Math.sin(E)*se.move.x,ve.jump=se.pressed("jump"),ve.duck=se.held("secondary"),ve.use=se.held("use"),ve.shovel=se.held("primary"),ve.flash=se.pressed("dash"),k=Math.max(0,k-W);const ee=k>0?W*.15:W;u.step(ee,ve);for(const he of u.events)$(he);const oe=u.pack.wolves.filter(he=>he.state!=="flung").length+u.pack.owls.length;B+=(qt((u.pack.old?.65:0)+oe*.4,0,1)-B)*Math.min(1,W*1.5),g.work(u.working?Math.max(.01,u.effort):0),ie(W,!1),It(ee,!0),et(W),Me(se);const pe=n.hud;pe.objective($e()),pe.meter("pressure","Boiler pressure",u.pressure),pe.meter("lantern","Lantern fire",u.lantern),pe.meter("grip","Grip",u.grip);const{old:U}=u.pack;pe.meter("old","Old Rime",U&&U.state!=="chase"?U.health/u.weather.oldHealth:null),pe.counter("lamps","Lamps",`${u.lit} / 3`),pe.counter("line","Far Harrow",`${(u.toStation/1e3).toFixed(1)} km`),pe.counter("score","Score",String(Math.floor(u.score))),AA(pe.canvas,pe.layout(),{camera:t,sim:u,beams:u.beams,hurt:A,reducedMotion:n.reducedMotion,player:z}),u.ending&&Se(u.ending)},idle(W){if(EA(n.hud.canvas),X){const se=u.ending==="fell"||u.ending==="grip",ee=se?18:0;u.speed+=qt(ee-u.speed,-4*W,4*W),u.ending!=="arrived"&&u.ending!=="dark"&&(u.s+=u.speed*W),se?u.z+=u.speed*W:E+=W*(n.reducedMotion?0:.1),ie(W,!1),u.ending==="arrived"&&(ge-=W,ge<=0&&(ge=n.reducedMotion?1.6:.55,d.welcome(4+Math.random()*3,2,u.z-12+Math.random()*24)))}else{j+=W*(n.reducedMotion?0:.08),u.s=(u.s+u.speed*W)%2200;const se=t.aspect<.8;t.position.set(se?9:8.2+Math.sin(j)*.8,se?7:4.4,(se?-30:-21)+Math.sin(j*.7)*1.5),t.lookAt(se?0:5.6,se?-9:3.3,se?-6:4),t.updateMatrixWorld()}B*=Math.max(0,1-W),It(W,!1),et(W),g.work(0)},snapshot(){return{score:Math.max(0,Math.floor(u.score)),progress:u.progress,health:u.falling?0:u.grip,stats:{moveSpeed:st.runSpeed,jumpHeight:Number((st.jumpSpeed*st.jumpSpeed/(2*st.gravity)).toFixed(2)),coalPerSwing:st.coal,boilerPressure:Number(u.pressure.toFixed(3)),trainSpeed:Number(u.speed.toFixed(1)),lampsLit:u.lit,wagonCoupled:u.wagonOn?1:0,roofPosition:Number(u.z.toFixed(1)),lanternFire:Number(u.lantern.toFixed(3)),flashCost:st.flashFire,flashReach:st.flashReach,wolvesNear:u.pack.wolves.length,owlsNear:u.pack.owls.length,storm:Number(u.storm.toFixed(2))}}}};return u.lamps=[.8,0,.9],u.lantern=.8,me}const UA={title:"Emberline",tagline:"Keep the fire in. Bring the night train home.",briefing:"Your night train is crossing a frozen plateau with its signal lamps blown out and its last wagon on fire. Keep coal on the boiler, carry fire along the roofs to all three lamps, and uncouple the wagon before the bridge. Reach Far Harrow with every lamp lit, and watch for the frost that hunts the light.",theme:{accent:"#ffb24a",ink:"#f6ecd9",surface:"#0b1220"},actions:{primary:"Shovel",secondary:"Duck",jump:"Jump",use:"Use",dash:"Flash"},options:[{id:"difficulty",label:"Difficulty",choices:[{id:"clear",label:"Clear night"},{id:"frost",label:"Hard frost"},{id:"blizzard",label:"Blizzard"}]}],setup:NA},FA=["primary","secondary","jump","dash","use"],gv=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],vv={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},Ic={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},OA={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},xh=56,zA=.16;class kA{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,a=r.clientY-this.stickOrigin.y,o=Math.hypot(s,a)||1,l=Math.min(o,xh);this.stickVector={x:s/o*(l/xh),y:-a/o*(l/xh)};const c=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-c.left,y:this.stickOrigin.y-c.top,dx:s/o*l,dy:a/o*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var f,m;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,a=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const o=new Set(this.touchHeld);for(const v of t)Ic[v]&&o.add(Ic[v]);for(const v of this.tapped)Ic[v]&&o.add(Ic[v]);this.tapped.clear(),this.mouseButtons.has(0)&&o.add("primary"),this.mouseButtons.has(2)&&o.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let c=!1;for(const v of l){if(!v||!v.connected)continue;const M=w=>Math.abs(v.axes[w]??0)>zA?v.axes[w]:0,y=M(0),p=M(1),g=M(2),x=M(3);let u=y!==0||p!==0||g!==0||x!==0;i+=y,r-=p,s+=g*2.6*e,a-=x*1.8*e;for(const[w,E]of Object.entries(OA))(f=v.buttons[Number(w)])!=null&&f.pressed&&(o.add(E),u=!0);(m=v.buttons[9])!=null&&m.pressed&&(c=!0),u&&(this.device="gamepad")}c&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=c;const h=Math.hypot(i,r);h>1&&(i/=h,r/=h);const d=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*d,y:a*d*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=o}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const BA=[],yh={items:BA},_v=yh==null?void 0:yh.items,R0=(Array.isArray(_v)?_v:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),HA=new Set(R0.map(n=>n.id)),xv=R0.some(n=>n.kind==="coin"),Dc={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},GA={low:1,medium:1.5,high:2},VA={low:1e6,medium:16e5,high:16e5},cp=new Set,Bn=n=>(n&&cp.size<4e3&&cp.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...cp],writable:!1,configurable:!1});function De(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function WA(n,e){var be;await ny();let t={...Dc},i={},r=0;try{const H=JSON.parse(wn.loadSaved()||"{}");if(H&&typeof H=="object"){const le=H.settings||{};t={volume:typeof le.volume=="number"?Math.min(1,Math.max(0,le.volume)):Dc.volume,sensitivity:typeof le.sensitivity=="number"?Math.min(3,Math.max(.2,le.sensitivity)):Dc.sensitivity,invertY:le.invertY===!0,quality:["low","medium","high"].includes(le.quality)?le.quality:Dc.quality,reducedMotion:typeof le.reducedMotion=="boolean"?le.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},H.store&&typeof H.store=="object"&&(i=H.store),typeof H.best=="number"&&Number.isFinite(H.best)&&(r=Math.max(0,Math.floor(H.best)))}}catch{}const s=()=>wn.save(JSON.stringify({settings:t,store:i,best:r})),a=new URLSearchParams(window.location.search),o=a.has("preview"),l=a.has("still"),c=De("canvas",{id:"toki-view",tabindex:0}),h=De("canvas",{id:"toki-hud-canvas"}),d=De("div",{class:"toki-objective"}),f=De("div",{class:"toki-meters"}),m=De("div",{class:"toki-counters"}),v=De("div",{class:"toki-say",role:"status"}),M=De("div",{class:"toki-crosshair",hidden:!0}),y=De("div",{class:"toki-say-room"},[v]),p=De("div",{id:"toki-hud"},[d,f,m,y,M]),g=De("div",{class:"toki-safe"}),x=De("div",{class:"toki-stick",hidden:!0},[De("div",{class:"toki-knob"})]),u=De("div",{class:"toki-touch-buttons",hidden:!0}),w=De("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>yt()}),E=De("div",{id:"toki-screen",hidden:!0}),_=De("div",{id:"toki-shell"},[c,h,p,x,u,w,E,g]);_.style.setProperty("--accent",n.theme.accent),_.style.setProperty("--ink",n.theme.ink),_.style.setProperty("--surface",n.theme.surface),e.replaceChildren(_),document.title=n.title;const S=new T3({canvas:c,antialias:t.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=t.quality!=="low",S.shadowMap.type=F1,S.toneMapping=nf,S.info.autoReset=!1;let R=1,A=0,I=!1;const P=()=>{const H=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),le=Math.sqrt(VA[t.quality]/H),_e=Math.min(window.devicePixelRatio||1,GA[t.quality],le)*R;Math.abs(_e-S.getPixelRatio())>.01&&S.setPixelRatio(_e)};P();const O=new AudioContext,N=O.createGain(),V=O.createAnalyser();V.fftSize=512,N.gain.value=t.volume,N.connect(V),V.connect(O.destination);const k=new Float32Array(V.fftSize);let L=0;const B=new Map,G=new Map;let Z=0,Q=null,ge=!1;const xe=[],q=()=>{const H=_.getBoundingClientRect(),le=e.clientWidth||1,_e=e.clientHeight||1,te=Mi=>{const Di=Mi.getBoundingClientRect();return Di.width<1||Di.height<1?null:Object.freeze({left:Math.floor(Di.left-H.left),top:Math.floor(Di.top-H.top),right:Math.ceil(Di.right-H.left),bottom:Math.ceil(Di.bottom-H.top)})},we=window.getComputedStyle(g),Be=Mi=>Math.max(0,Math.round(parseFloat(Mi)||0)),Te=Object.freeze({top:Be(we.paddingTop),right:Be(we.paddingRight),bottom:Be(we.paddingBottom),left:Be(we.paddingLeft)}),it=window.getComputedStyle(_).getPropertyValue("--toki-shape").trim(),Rt=te(d),Ot=te(f),Qt=te(m),On=te(y),ri=te(u),ur=te(w);let Qi=Te.left,Jt=Te.top,si=le-Te.right,Ii=_e-Te.bottom;for(const Mi of[Rt,ur,Qt,Ot,On])Mi&&(Mi.top+Mi.bottom<_e?Jt=Math.max(Jt,Mi.bottom):Ii=Math.min(Ii,Mi.top));return ri&&ri.top<Ii&&ri.bottom>Jt&&((ri.left-Qi)*(Ii-Jt)>=(si-Qi)*(ri.top-Jt)?si=Math.min(si,ri.left):Ii=ri.top),si=Math.max(Qi,si),Ii=Math.max(Jt,Ii),Object.freeze({width:le,height:_e,shape:it==="upright"||it==="short"?it:"wide",touch:!w.hidden,inset:Te,objective:Rt,meters:Ot,counters:Qt,say:On,actions:ri,pause:ur,free:Object.freeze({left:Qi,top:Jt,right:si,bottom:Ii})})},X={layout(){return Q??(Q=q())},onLayout(H){typeof H=="function"&&xe.length<8&&xe.push(H)},objective(H){d.textContent!==H&&(Q=null),d.textContent=Bn(H),d.hidden=!H},meter(H,le,_e){let te=B.get(H);if(_e===null){te==null||te.row.remove(),B.delete(H),Q=null;return}if(!te){Q=null;const we=De("div",{class:"toki-meter-fill"}),Be=De("div",{class:"toki-meter"},[De("span",{text:Bn(le)}),De("div",{class:"toki-meter-track"},[we])]);f.append(Be),te={row:Be,fill:we},B.set(H,te)}te.fill.style.width=`${Math.round(Math.min(1,Math.max(0,_e))*100)}%`},counter(H,le,_e){let te=G.get(H);if(_e===null){te==null||te.row.remove(),G.delete(H),Q=null;return}if(!te){Q=null;const we=De("strong"),Be=De("div",{class:"toki-counter"},[De("span",{text:Bn(le)}),we]);m.append(Be),te={row:Be,value:we},G.set(H,te)}te.value.textContent!==_e&&((te.value.textContent||"").length!==_e.length&&(Q=null),te.value.textContent=Bn(_e))},say(H,le=4){v.textContent=Bn(H),v.hidden=!H,Q=null,window.clearTimeout(Z),H&&(Z=window.setTimeout(()=>{v.hidden=!0,Q=null},le*1e3))},crosshair(H){M.hidden=!H},canvas:h},D=()=>{var H;X.objective("");for(const le of[...B.keys()])X.meter(le,"",null);for(const le of[...G.keys()])X.counter(le,"",null);X.say(""),X.crosshair(!1),(H=h.getContext("2d"))==null||H.clearRect(0,0,h.width,h.height)};let j=o?"preview":"title",ce=!1,ye={title:"",reason:"",results:[],newBest:!1};const Oe=(H,le)=>typeof H=="string"||typeof H=="number"?String(H).replace(/\s+/g," ").trim().slice(0,le):"",F={renderer:S,audio:{ctx:O,out:N},hud:X,owns:H=>HA.has(H)&&wn.owns(H),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(H,le){const _e=document.createElement("canvas");return _e.width=Math.max(1,Math.min(4096,Math.floor(H))),_e.height=Math.max(1,Math.min(4096,Math.floor(le))),_e},end(H){if(j!=="playing")return;j="ended",ce=!!(H!=null&&H.won),ne.releaseAll(),Re();const le=Math.max(0,Math.floor(Ce.snapshot().score||0)),_e=(Array.isArray(H==null?void 0:H.results)?H.results:[]).slice(0,6).map(we=>({label:Oe(we==null?void 0:we.label,24),value:Oe(we==null?void 0:we.value,24)})).filter(we=>we.label&&we.value),te=le>r;te&&(r=le,s()),ye={title:Oe(H==null?void 0:H.title,40),reason:Oe(H==null?void 0:H.reason,160),results:_e,newBest:te},wn.gameOver(le,ce),ve("ended")},store:{get:H=>i[H],set(H,le){H.length>32||Object.keys(i).length>=16&&!(H in i)||(i[H]=typeof le=="string"?le.slice(0,120):le,s())}}};if(o){const H=(a.get("preview")||"").split(",").filter(Boolean);wn.setOwnedForPreview(H),p.hidden=!0;const le=new y0;le.background=new Ze(1645345),le.add(new fx(14673663,2105898,1.1));const _e=new rp(16777215,2.4);_e.position.set(3,5,4),_e.castShadow=!0,le.add(_e);const te=new rp(10467327,1.2);te.position.set(-4,2,-3),le.add(te);const we=new at(new Lr(1.6,48),new Vt({color:2369070,roughness:.9}));we.rotation.x=-Math.PI/2,we.receiveShadow=!0,le.add(we);const Be=n.preview?n.preview(F,H):new Et,Te=new ds().setFromObject(Be),it=Te.getSize(new K),Rt=Te.getCenter(new K),Ot=1.5/Math.max(it.x,it.y,it.z,.001),Qt=new Et;Be.position.sub(Rt),Qt.add(Be),Qt.scale.setScalar(Ot),Qt.position.y=it.y*Ot/2+.02,le.add(Qt);const On=new ui(38,1,.1,50);On.position.set(2.1,1.5,2.6),On.lookAt(0,.7,0);const ri=()=>{const Jt=e.clientWidth||1,si=e.clientHeight||1;S.setSize(Jt,si,!1),On.aspect=Jt/si,On.updateProjectionMatrix()};new ResizeObserver(ri).observe(e),ri();let ur=0;const Qi=Jt=>{l||(Qt.rotation.y=Jt*6e-4),S.info.reset(),S.render(le,On),ur+=1,wn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:ur,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,look:Fc,audioPeak:0,camera:[On.position.x,On.position.y,On.position.z],yaw:0,pitch:0,device:"keyboard"}),ur===3&&wn.ready(),window.requestAnimationFrame(Qi)};window.requestAnimationFrame(Qi);return}const z=FA.filter(H=>typeof n.actions[H]=="string"),ne=new kA({surface:c,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{j==="playing"?yt():j==="paused"&&et==="pause"&&ht()},onTouch:()=>{$e=!0,Me()},onStick:H=>{x.hidden=!H,H&&(x.style.left=`${H.x}px`,x.style.top=`${H.y}px`,x.firstElementChild.style.transform=`translate(${H.dx}px, ${H.dy}px)`)}});for(const H of z){const le=De("button",{type:"button",class:`toki-touch toki-touch-${H}`,text:Bn(n.actions[H])}),_e=te=>we=>{we.preventDefault(),ne.setTouchAction(H,te)};le.addEventListener("pointerdown",_e(!0));for(const te of["pointerup","pointercancel","pointerleave"])le.addEventListener(te,_e(!1));u.append(le)}let ie=!1;const de=()=>{var H;if(ne.device==="keyboard")try{const le=c.requestPointerLock();(H=le==null?void 0:le.catch)==null||H.call(le,()=>{})}catch{}},Re=()=>{document.pointerLockElement&&document.exitPointerLock(),ie=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===c?ie=!0:ie&&j==="playing"&&(ie=!1,yt())}),document.addEventListener("visibilitychange",()=>{document.hidden&&j==="playing"&&yt()}),c.addEventListener("pointerdown",H=>{window.focus(),j==="playing"&&H.pointerType==="mouse"&&de()});const Ce=n.setup(F),ze={};for(const H of n.options||[])ze[H.id]=((be=H.choices[0])==null?void 0:be.id)??"";let Ue=0,Ye=0;const qe=()=>{D(),ne.releaseAll(),Ce.start({...ze}),Ue=0,Ye=0,L=0,j="playing",ve(null),O.resume(),wn.gameplayStart(),de(),I=!1,A=0},yt=()=>{j==="playing"&&(j="paused",ne.releaseAll(),Re(),O.suspend(),ve("pause"))},ht=()=>{j==="paused"&&(j="playing",ve(null),O.resume(),de())},$=()=>{D(),j="title",O.resume(),ve("title")};wn.onPause(()=>yt()),wn.onContinue(()=>{j!=="ended"||ce||!xv||!Ce.resume||(ne.releaseAll(),Ce.resume(),j="playing",ve(null),O.resume())}),window.addEventListener("keydown",H=>{H.code!=="Enter"||H.repeat||et!=="title"&&et!=="ended"&&et!=="pause"||(H.preventDefault(),et==="pause"?ht():qe())});const It=H=>{var le;H&&(window.parent===window||(le=navigator.userActivation)!=null&&le.hasBeenActive)&&H.focus({preventScroll:!0})};let et=null,$e=!1;function Me(){const H=$e&&et===null;u.hidden===H&&(Q=null,ge=!0),u.hidden=!H,w.hidden=!H}let Ke="title";const Se=(H,le,_e,te=!1)=>De("button",{id:H,type:"button",class:te?"toki-button toki-primary":"toki-button",text:le,onclick:_e}),Ie=(H,le,_e,te)=>De("div",{class:"toki-field"},[De("span",{class:"toki-label",text:H}),De("div",{class:"toki-segmented",role:"group","aria-label":H},le.map(we=>De("button",{type:"button",class:"toki-segment","aria-pressed":String(_e()===we.id),text:we.label,onclick:()=>{te(we.id),ve(et)}})))]),C=(H,le,_e,te,we,Be)=>{const Te=De("input",{type:"range",min:le,max:_e,step:te,value:we,"aria-label":H,oninput:()=>{Be(Number(Te.value)),s()}});return De("label",{class:"toki-field"},[De("span",{class:"toki-label",text:H}),Te])},T=(H,le,_e)=>{const te=De("input",{type:"checkbox","aria-label":H,oninput:()=>{_e(te.checked),s()}});return te.checked=le,De("label",{class:"toki-field toki-toggle"},[De("span",{class:"toki-label",text:H}),te])},J=()=>R0.length>0&&wn.hasStore()?Se("toki-store","Store",()=>wn.openStore()):null;function ve(H){if(et=H,Me(),E.hidden=H===null,E.dataset.screen=H??"",p.hidden=j!=="playing"&&j!=="paused",Q=null,H===null){E.replaceChildren(),It(c);return}let le;if(H==="title")le=De("div",{class:"toki-panel toki-title"},[De("h1",{text:Bn(n.title)}),De("p",{class:"toki-tagline",text:Bn(n.tagline)}),De("p",{class:"toki-briefing",text:Bn(n.briefing)}),...(n.options||[]).map(_e=>Ie(Bn(_e.label),_e.choices.map(te=>({id:te.id,label:Bn(te.label)})),()=>ze[_e.id],te=>{ze[_e.id]=te})),De("div",{class:"toki-row"},[Se("toki-play","Play",qe,!0),J(),Se("toki-settings","Settings",()=>{Ke="title",ve("settings")}),Se("toki-controls","Controls",()=>{Ke="title",ve("controls")})])]);else if(H==="pause")le=De("div",{class:"toki-panel"},[De("h2",{text:"Paused"}),De("div",{class:"toki-column"},[Se("toki-resume","Resume",ht,!0),J(),Se("toki-settings","Settings",()=>{Ke="pause",ve("settings")}),Se("toki-controls","Controls",()=>{Ke="pause",ve("controls")}),Se("toki-restart","Restart",qe),Se("toki-title","Quit to title",$)])]);else if(H==="ended"){const _e=Math.max(0,Math.floor(Ce.snapshot().score||0)),te=we=>we.toLocaleString("en-US");le=De("div",{class:`toki-panel toki-ended ${ce?"toki-won":"toki-lost"}`},[De("p",{class:"toki-tagline",text:ce?"Run complete":"Run over"}),De("h2",{text:Bn(ye.title)||(ce?"You made it":"Not this time")}),ye.reason?De("p",{class:"toki-briefing",text:Bn(ye.reason)}):null,De("div",{class:"toki-scoreline"},[De("div",{class:"toki-score"},[De("span",{class:"toki-label",text:"Score"}),De("strong",{text:te(_e)})]),De("div",{class:"toki-score toki-best"},[De("span",{class:"toki-label",text:ye.newBest?"New best":"Best"}),De("strong",{text:te(Math.max(r,_e))})])]),ye.results.length?De("dl",{class:"toki-results"},ye.results.flatMap(we=>[De("dt",{text:Bn(we.label)}),De("dd",{text:Bn(we.value)})])):null,De("div",{class:"toki-row"},[Se("toki-again","Play again",qe,!0),!ce&&xv&&Ce.resume&&wn.hasContinue()?Se("toki-continue","Continue",()=>wn.offerContinue()):null,J(),Se("toki-title","Title",$)])])}else if(H==="settings")le=De("div",{class:"toki-panel"},[De("h2",{text:"Settings"}),C("Volume",0,1,.05,t.volume,_e=>{t.volume=_e,N.gain.value=_e}),C("Look sensitivity",.2,3,.1,t.sensitivity,_e=>{t.sensitivity=_e}),T("Invert look up and down",t.invertY,_e=>{t.invertY=_e}),Ie("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,_e=>{t.quality=_e,S.shadowMap.enabled=_e!=="low",R=1,I=!1,A=0,P(),s()}),T("Reduce motion",t.reducedMotion,_e=>{t.reducedMotion=_e}),De("div",{class:"toki-row"},[Se("toki-back","Back",()=>ve(Ke),!0)])]);else{const _e=[["Move",gv[0][1],"Left stick"],["Look",gv[1][1],"Right stick"],...z.map(te=>[n.actions[te],vv[te].keyboard,vv[te].controller]),["Pause","Esc or P","Start"]];le=De("div",{class:"toki-panel"},[De("h2",{text:"Controls"}),De("table",{class:"toki-table"},[De("thead",{},[De("tr",{},[De("th",{text:""}),De("th",{text:"Keyboard and mouse"}),De("th",{text:"Controller"})])]),De("tbody",{},_e.map(([te,we,Be])=>De("tr",{},[De("th",{text:te}),De("td",{text:we}),De("td",{text:Be})])))]),De("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),De("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),De("div",{class:"toki-row"},[Se("toki-back","Back",()=>ve(Ke),!0)])])}E.replaceChildren(le),E.scrollTop=0,It(le.querySelector(".toki-primary"))}const me=()=>{var _e;const H=e.clientWidth||1,le=e.clientHeight||1;P(),S.setSize(H,le,!1),Ce.camera.aspect=H/le,Ce.camera.updateProjectionMatrix(),h.width=H,h.height=le,Q=null,ge=!0,(_e=Ce.resize)==null||_e.call(Ce,H,le)};new ResizeObserver(me).observe(e),me();const W=new K,se=new K;let ee=Fc;const oe=()=>{const H=Ce.scene,le={...Fc,environment:H.environment!==null,fog:H.fog!==null,post:typeof Ce.render=="function"};return H.traverseVisible(_e=>{if(_e instanceof af){le.lights+=1,_e.castShadow&&(le.shadowLights+=1);return}if(!(_e instanceof at))return;le.meshes+=1,_e.castShadow&&(le.casters+=1);const te=Array.isArray(_e.material)?_e.material[0]:_e.material;te&&(te instanceof Vt?(le.lit+=1,(te.map||te.bumpMap||te.normalMap||te.roughnessMap)&&(le.textured+=1),(te.bumpMap||te.normalMap)&&(le.relief+=1),(le.environment||te.envMap)&&(le.reflecting+=1)):te instanceof Ew||te instanceof ww||te instanceof Rg?(le.lit+=1,(te.map||te.bumpMap||te.normalMap)&&(le.textured+=1),(te.bumpMap||te.normalMap)&&(le.relief+=1),!(te instanceof Rg)&&te.envMap&&(le.reflecting+=1)):te instanceof lr?le.unlit+=1:le.custom+=1)}),le},pe=[];let U=performance.now(),he=0,ue=0;const Ae=H=>{var Rt;const le=(H-U)/1e3;U=H;const _e=Math.min(Math.max(le,0),1/20);if(ue+=1,ge){ge=!1;const Ot=X.layout();for(const Qt of xe)Qt(Ot)}j==="playing"?(ne.beginFrame(_e),Ce.update(_e,ne),Ue+=1,Ye+=_e):(j==="title"||j==="ended")&&((Rt=Ce.idle)==null||Rt.call(Ce,_e)),S.info.reset(),Ce.render?Ce.render(S):S.render(Ce.scene,Ce.camera);const te=le>.25;j!=="paused"&&!te&&(pe.push(le),pe.length>90&&pe.shift());const we=pe.reduce((Ot,Qt)=>Ot+Qt,0)/Math.max(1,pe.length),Be=we>0?1/we:0;if(ue%6===0&&O.state==="running"){V.getFloatTimeDomainData(k);let Ot=0;for(let Qt=0;Qt<k.length;Qt+=1)Ot+=k[Qt]*k[Qt];L=Math.max(L,Math.sqrt(Ot/k.length))}if(te)he=0;else if(j!=="paused"&&pe.length>=45&&!I){if(A>0)Be<A*1.1&&(I=!0,R=1,P(),pe.length=0),A=0,he=0;else if(he=Be<50?he+le:0,he>1.5&&R>.5){const Ot=R===1;Ot&&(A=Be),R=Math.max(.5,R*(Ot?.7:.85)),P(),he=0,pe.length=0}}(ue===2||ue%60===0)&&(ee=oe());const Te=Ce.snapshot();Ce.camera.getWorldPosition(se),Ce.camera.getWorldDirection(W);const it={phase:j,score:Math.max(0,Math.floor(Te.score||0)),progress:Math.min(1,Math.max(0,Te.progress||0)),health:Math.min(1,Math.max(0,Te.health??1)),stats:Te.stats||{},tick:Ue,runSeconds:Ye,fps:Be,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,look:ee,audioPeak:L,camera:[se.x,se.y,se.z],yaw:Math.atan2(W.x,W.z),pitch:Math.asin(Math.max(-1,Math.min(1,W.y))),device:ne.device};wn.report(it),ue===2&&wn.ready(),window.requestAnimationFrame(Ae)};ve("title"),window.requestAnimationFrame(Ae)}function XA(){const n=Oo.useRef(null),e=Oo.useRef(!1);return Oo.useEffect(()=>{e.current||!n.current||(e.current=!0,WA(UA,n.current))},[]),Lv.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}U1(document.getElementById("root")).render(Lv.jsx(XA,{}));
