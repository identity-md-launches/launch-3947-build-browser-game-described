(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var mv={exports:{}},Nc={},gv={exports:{}},tt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xl=Symbol.for("react.element"),P1=Symbol.for("react.portal"),L1=Symbol.for("react.fragment"),I1=Symbol.for("react.strict_mode"),D1=Symbol.for("react.profiler"),N1=Symbol.for("react.provider"),U1=Symbol.for("react.context"),F1=Symbol.for("react.forward_ref"),O1=Symbol.for("react.suspense"),z1=Symbol.for("react.memo"),k1=Symbol.for("react.lazy"),U0=Symbol.iterator;function B1(n){return n===null||typeof n!="object"?null:(n=U0&&n[U0]||n["@@iterator"],typeof n=="function"?n:null)}var vv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_v=Object.assign,xv={};function qa(n,e,t){this.props=n,this.context=e,this.refs=xv,this.updater=t||vv}qa.prototype.isReactComponent={};qa.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};qa.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function yv(){}yv.prototype=qa.prototype;function ap(n,e,t){this.props=n,this.context=e,this.refs=xv,this.updater=t||vv}var op=ap.prototype=new yv;op.constructor=ap;_v(op,qa.prototype);op.isPureReactComponent=!0;var F0=Array.isArray,Mv=Object.prototype.hasOwnProperty,lp={current:null},Sv={key:!0,ref:!0,__self:!0,__source:!0};function wv(n,e,t){var i,r={},s=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(s=""+e.key),e)Mv.call(e,i)&&!Sv.hasOwnProperty(i)&&(r[i]=e[i]);var o=arguments.length-2;if(o===1)r.children=t;else if(1<o){for(var l=Array(o),u=0;u<o;u++)l[u]=arguments[u+2];r.children=l}if(n&&n.defaultProps)for(i in o=n.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return{$$typeof:xl,type:n,key:s,ref:a,props:r,_owner:lp.current}}function H1(n,e){return{$$typeof:xl,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function up(n){return typeof n=="object"&&n!==null&&n.$$typeof===xl}function G1(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var O0=/\/+/g;function af(n,e){return typeof n=="object"&&n!==null&&n.key!=null?G1(""+n.key):e.toString(36)}function Au(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var a=!1;if(n===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(n.$$typeof){case xl:case P1:a=!0}}if(a)return a=n,r=r(a),n=i===""?"."+af(a,0):i,F0(r)?(t="",n!=null&&(t=n.replace(O0,"$&/")+"/"),Au(r,e,t,"",function(u){return u})):r!=null&&(up(r)&&(r=H1(r,t+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(O0,"$&/")+"/")+n)),e.push(r)),1;if(a=0,i=i===""?".":i+":",F0(n))for(var o=0;o<n.length;o++){s=n[o];var l=i+af(s,o);a+=Au(s,e,t,l,r)}else if(l=B1(n),typeof l=="function")for(n=l.call(n),o=0;!(s=n.next()).done;)s=s.value,l=i+af(s,o++),a+=Au(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function Al(n,e,t){if(n==null)return n;var i=[],r=0;return Au(n,i,"","",function(s){return e.call(t,s,r++)}),i}function V1(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var Wn={current:null},Ru={transition:null},W1={ReactCurrentDispatcher:Wn,ReactCurrentBatchConfig:Ru,ReactCurrentOwner:lp};function Ev(){throw Error("act(...) is not supported in production builds of React.")}tt.Children={map:Al,forEach:function(n,e,t){Al(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return Al(n,function(){e++}),e},toArray:function(n){return Al(n,function(e){return e})||[]},only:function(n){if(!up(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};tt.Component=qa;tt.Fragment=L1;tt.Profiler=D1;tt.PureComponent=ap;tt.StrictMode=I1;tt.Suspense=O1;tt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=W1;tt.act=Ev;tt.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=_v({},n.props),r=n.key,s=n.ref,a=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,a=lp.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var o=n.type.defaultProps;for(l in e)Mv.call(e,l)&&!Sv.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&o!==void 0?o[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){o=Array(l);for(var u=0;u<l;u++)o[u]=arguments[u+2];i.children=o}return{$$typeof:xl,type:n.type,key:r,ref:s,props:i,_owner:a}};tt.createContext=function(n){return n={$$typeof:U1,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:N1,_context:n},n.Consumer=n};tt.createElement=wv;tt.createFactory=function(n){var e=wv.bind(null,n);return e.type=n,e};tt.createRef=function(){return{current:null}};tt.forwardRef=function(n){return{$$typeof:F1,render:n}};tt.isValidElement=up;tt.lazy=function(n){return{$$typeof:k1,_payload:{_status:-1,_result:n},_init:V1}};tt.memo=function(n,e){return{$$typeof:z1,type:n,compare:e===void 0?null:e}};tt.startTransition=function(n){var e=Ru.transition;Ru.transition={};try{n()}finally{Ru.transition=e}};tt.unstable_act=Ev;tt.useCallback=function(n,e){return Wn.current.useCallback(n,e)};tt.useContext=function(n){return Wn.current.useContext(n)};tt.useDebugValue=function(){};tt.useDeferredValue=function(n){return Wn.current.useDeferredValue(n)};tt.useEffect=function(n,e){return Wn.current.useEffect(n,e)};tt.useId=function(){return Wn.current.useId()};tt.useImperativeHandle=function(n,e,t){return Wn.current.useImperativeHandle(n,e,t)};tt.useInsertionEffect=function(n,e){return Wn.current.useInsertionEffect(n,e)};tt.useLayoutEffect=function(n,e){return Wn.current.useLayoutEffect(n,e)};tt.useMemo=function(n,e){return Wn.current.useMemo(n,e)};tt.useReducer=function(n,e,t){return Wn.current.useReducer(n,e,t)};tt.useRef=function(n){return Wn.current.useRef(n)};tt.useState=function(n){return Wn.current.useState(n)};tt.useSyncExternalStore=function(n,e,t){return Wn.current.useSyncExternalStore(n,e,t)};tt.useTransition=function(){return Wn.current.useTransition()};tt.version="18.3.1";gv.exports=tt;var Io=gv.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var X1=Io,Y1=Symbol.for("react.element"),$1=Symbol.for("react.fragment"),q1=Object.prototype.hasOwnProperty,K1=X1.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Z1={key:!0,ref:!0,__self:!0,__source:!0};function Tv(n,e,t){var i,r={},s=null,a=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)q1.call(e,i)&&!Z1.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:Y1,type:n,key:s,ref:a,props:r,_owner:K1.current}}Nc.Fragment=$1;Nc.jsx=Tv;Nc.jsxs=Tv;mv.exports=Nc;var bv=mv.exports;const Cu={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},Q1="arcade-sdk",J1="arcade-host",Av=2,vh=/^[a-z][a-z0-9-]{1,23}$/,Rv=4096;let Pu={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:Cu,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},z0=!1,_h=new Set,xh="",yh=null,Do=!1,Mh=null,Eo=!1,Lu="",To=null;function vs(n){window.parent!==window&&window.parent.postMessage({ns:Q1,v:Av,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==J1||e.v!==Av||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(_h=new Set(e.owned.filter(t=>typeof t=="string"&&vh.test(t))),typeof e.saved=="string"&&e.saved.length<=Rv&&(xh=e.saved),Eo=e.store===!0,Lu=typeof e.coin=="string"&&vh.test(e.coin)?e.coin:"",To==null||To(),To=null):e.type==="continue"&&Do&&yh?(Do=!1,yh()):e.type==="pause"&&Mh&&Mh())});function j1(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);To=()=>{window.clearTimeout(t),e()},vs({type:"hello"})})}const Mn={ready(){z0||(z0=!0,vs({type:"ready"}))},gameplayStart(){Do=!1,vs({type:"gameplayStart"})},gameOver(n,e){Do=!e,vs({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){Pu=n},owns(n){return _h.has(n)},setOwnedForPreview(n){_h=new Set(n.filter(e=>vh.test(e)))},onContinue(n){yh=n},onPause(n){Mh=n},hasStore(){return Eo},hasContinue(){return Eo&&Lu!==""},openStore(){Eo&&vs({type:"store"})},offerContinue(){Eo&&Lu&&Do&&vs({type:"store",item:Lu})},loadSaved(){return xh},save(n){n.length>Rv||(xh=n,vs({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...Pu,stats:{...Pu.stats},camera:[...Pu.camera]}),writable:!1,configurable:!1});var Cv={exports:{}},gi={},Pv={exports:{}},Lv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(W,F){var R=W.length;W.push(F);e:for(;0<R;){var U=R-1>>>1,re=W[U];if(0<r(re,F))W[U]=F,W[R]=re,R=U;else break e}}function t(W){return W.length===0?null:W[0]}function i(W){if(W.length===0)return null;var F=W[0],R=W.pop();if(R!==F){W[0]=R;e:for(var U=0,re=W.length,pe=re>>>1;U<pe;){var Z=2*(U+1)-1,z=W[Z],K=Z+1,Q=W[K];if(0>r(z,R))K<re&&0>r(Q,z)?(W[U]=Q,W[K]=R,U=K):(W[U]=z,W[Z]=R,U=Z);else if(K<re&&0>r(Q,R))W[U]=Q,W[K]=R,U=K;else break e}}return F}function r(W,F){var R=W.sortIndex-F.sortIndex;return R!==0?R:W.id-F.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var a=Date,o=a.now();n.unstable_now=function(){return a.now()-o}}var l=[],u=[],d=1,p=null,f=3,m=!1,g=!1,M=!1,x=typeof setTimeout=="function"?setTimeout:null,c=typeof clearTimeout=="function"?clearTimeout:null,v=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function h(W){for(var F=t(u);F!==null;){if(F.callback===null)i(u);else if(F.startTime<=W)i(u),F.sortIndex=F.expirationTime,e(l,F);else break;F=t(u)}}function _(W){if(M=!1,h(W),!g)if(t(l)!==null)g=!0,O(E);else{var F=t(u);F!==null&&D(_,F.startTime-W)}}function E(W,F){g=!1,M&&(M=!1,c(S),S=-1),m=!0;var R=f;try{for(h(F),p=t(l);p!==null&&(!(p.expirationTime>F)||W&&!I());){var U=p.callback;if(typeof U=="function"){p.callback=null,f=p.priorityLevel;var re=U(p.expirationTime<=F);F=n.unstable_now(),typeof re=="function"?p.callback=re:p===t(l)&&i(l),h(F)}else i(l);p=t(l)}if(p!==null)var pe=!0;else{var Z=t(u);Z!==null&&D(_,Z.startTime-F),pe=!1}return pe}finally{p=null,f=R,m=!1}}var T=!1,y=null,S=-1,C=5,A=-1;function I(){return!(n.unstable_now()-A<C)}function P(){if(y!==null){var W=n.unstable_now();A=W;var F=!0;try{F=y(!0,W)}finally{F?k():(T=!1,y=null)}}else T=!1}var k;if(typeof v=="function")k=function(){v(P)};else if(typeof MessageChannel<"u"){var N=new MessageChannel,V=N.port2;N.port1.onmessage=P,k=function(){V.postMessage(null)}}else k=function(){x(P,0)};function O(W){y=W,T||(T=!0,k())}function D(W,F){S=x(function(){W(n.unstable_now())},F)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(W){W.callback=null},n.unstable_continueExecution=function(){g||m||(g=!0,O(E))},n.unstable_forceFrameRate=function(W){0>W||125<W?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):C=0<W?Math.floor(1e3/W):5},n.unstable_getCurrentPriorityLevel=function(){return f},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(W){switch(f){case 1:case 2:case 3:var F=3;break;default:F=f}var R=f;f=F;try{return W()}finally{f=R}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(W,F){switch(W){case 1:case 2:case 3:case 4:case 5:break;default:W=3}var R=f;f=W;try{return F()}finally{f=R}},n.unstable_scheduleCallback=function(W,F,R){var U=n.unstable_now();switch(typeof R=="object"&&R!==null?(R=R.delay,R=typeof R=="number"&&0<R?U+R:U):R=U,W){case 1:var re=-1;break;case 2:re=250;break;case 5:re=1073741823;break;case 4:re=1e4;break;default:re=5e3}return re=R+re,W={id:d++,callback:F,priorityLevel:W,startTime:R,expirationTime:re,sortIndex:-1},R>U?(W.sortIndex=R,e(u,W),t(l)===null&&W===t(u)&&(M?(c(S),S=-1):M=!0,D(_,R-U))):(W.sortIndex=re,e(l,W),g||m||(g=!0,O(E))),W},n.unstable_shouldYield=I,n.unstable_wrapCallback=function(W){var F=f;return function(){var R=f;f=F;try{return W.apply(this,arguments)}finally{f=R}}}})(Lv);Pv.exports=Lv;var ey=Pv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ty=Io,mi=ey;function Me(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Iv=new Set,$o={};function Fs(n,e){Na(n,e),Na(n+"Capture",e)}function Na(n,e){for($o[n]=e,n=0;n<e.length;n++)Iv.add(e[n])}var Er=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Sh=Object.prototype.hasOwnProperty,ny=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,k0={},B0={};function iy(n){return Sh.call(B0,n)?!0:Sh.call(k0,n)?!1:ny.test(n)?B0[n]=!0:(k0[n]=!0,!1)}function ry(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function sy(n,e,t,i){if(e===null||typeof e>"u"||ry(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Xn(n,e,t,i,r,s,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=a}var _n={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){_n[n]=new Xn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];_n[e]=new Xn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){_n[n]=new Xn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){_n[n]=new Xn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){_n[n]=new Xn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){_n[n]=new Xn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){_n[n]=new Xn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){_n[n]=new Xn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){_n[n]=new Xn(n,5,!1,n.toLowerCase(),null,!1,!1)});var cp=/[\-:]([a-z])/g;function fp(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(cp,fp);_n[e]=new Xn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(cp,fp);_n[e]=new Xn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(cp,fp);_n[e]=new Xn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){_n[n]=new Xn(n,1,!1,n.toLowerCase(),null,!1,!1)});_n.xlinkHref=new Xn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){_n[n]=new Xn(n,1,!1,n.toLowerCase(),null,!0,!0)});function hp(n,e,t,i){var r=_n.hasOwnProperty(e)?_n[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(sy(e,t,r,i)&&(t=null),i||r===null?iy(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var Rr=ty.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Rl=Symbol.for("react.element"),ua=Symbol.for("react.portal"),ca=Symbol.for("react.fragment"),dp=Symbol.for("react.strict_mode"),wh=Symbol.for("react.profiler"),Dv=Symbol.for("react.provider"),Nv=Symbol.for("react.context"),pp=Symbol.for("react.forward_ref"),Eh=Symbol.for("react.suspense"),Th=Symbol.for("react.suspense_list"),mp=Symbol.for("react.memo"),Or=Symbol.for("react.lazy"),Uv=Symbol.for("react.offscreen"),H0=Symbol.iterator;function to(n){return n===null||typeof n!="object"?null:(n=H0&&n[H0]||n["@@iterator"],typeof n=="function"?n:null)}var Ht=Object.assign,of;function bo(n){if(of===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);of=e&&e[1]||""}return`
`+of+n}var lf=!1;function uf(n,e){if(!n||lf)return"";lf=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(n,[],e)}else{try{e.call()}catch(u){i=u}n.call(e.prototype)}else{try{throw Error()}catch(u){i=u}n()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),a=r.length-1,o=s.length-1;1<=a&&0<=o&&r[a]!==s[o];)o--;for(;1<=a&&0<=o;a--,o--)if(r[a]!==s[o]){if(a!==1||o!==1)do if(a--,o--,0>o||r[a]!==s[o]){var l=`
`+r[a].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=a&&0<=o);break}}}finally{lf=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?bo(n):""}function ay(n){switch(n.tag){case 5:return bo(n.type);case 16:return bo("Lazy");case 13:return bo("Suspense");case 19:return bo("SuspenseList");case 0:case 2:case 15:return n=uf(n.type,!1),n;case 11:return n=uf(n.type.render,!1),n;case 1:return n=uf(n.type,!0),n;default:return""}}function bh(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case ca:return"Fragment";case ua:return"Portal";case wh:return"Profiler";case dp:return"StrictMode";case Eh:return"Suspense";case Th:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case Nv:return(n.displayName||"Context")+".Consumer";case Dv:return(n._context.displayName||"Context")+".Provider";case pp:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case mp:return e=n.displayName||null,e!==null?e:bh(n.type)||"Memo";case Or:e=n._payload,n=n._init;try{return bh(n(e))}catch{}}return null}function oy(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return bh(e);case 8:return e===dp?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function ts(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Fv(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function ly(n){var e=Fv(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function Cl(n){n._valueTracker||(n._valueTracker=ly(n))}function Ov(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=Fv(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function Qu(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Ah(n,e){var t=e.checked;return Ht({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function G0(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=ts(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function zv(n,e){e=e.checked,e!=null&&hp(n,"checked",e,!1)}function Rh(n,e){zv(n,e);var t=ts(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?Ch(n,e.type,t):e.hasOwnProperty("defaultValue")&&Ch(n,e.type,ts(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function V0(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function Ch(n,e,t){(e!=="number"||Qu(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var Ao=Array.isArray;function Ea(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+ts(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function Ph(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(Me(91));return Ht({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function W0(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(Me(92));if(Ao(t)){if(1<t.length)throw Error(Me(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:ts(t)}}function kv(n,e){var t=ts(e.value),i=ts(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function X0(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function Bv(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Lh(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?Bv(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Pl,Hv=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(Pl=Pl||document.createElement("div"),Pl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Pl.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function qo(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var No={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},uy=["Webkit","ms","Moz","O"];Object.keys(No).forEach(function(n){uy.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),No[e]=No[n]})});function Gv(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||No.hasOwnProperty(n)&&No[n]?(""+e).trim():e+"px"}function Vv(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=Gv(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var cy=Ht({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Ih(n,e){if(e){if(cy[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(Me(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(Me(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(Me(61))}if(e.style!=null&&typeof e.style!="object")throw Error(Me(62))}}function Dh(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Nh=null;function gp(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Uh=null,Ta=null,ba=null;function Y0(n){if(n=Sl(n)){if(typeof Uh!="function")throw Error(Me(280));var e=n.stateNode;e&&(e=kc(e),Uh(n.stateNode,n.type,e))}}function Wv(n){Ta?ba?ba.push(n):ba=[n]:Ta=n}function Xv(){if(Ta){var n=Ta,e=ba;if(ba=Ta=null,Y0(n),e)for(n=0;n<e.length;n++)Y0(e[n])}}function Yv(n,e){return n(e)}function $v(){}var cf=!1;function qv(n,e,t){if(cf)return n(e,t);cf=!0;try{return Yv(n,e,t)}finally{cf=!1,(Ta!==null||ba!==null)&&($v(),Xv())}}function Ko(n,e){var t=n.stateNode;if(t===null)return null;var i=kc(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(Me(231,e,typeof t));return t}var Fh=!1;if(Er)try{var no={};Object.defineProperty(no,"passive",{get:function(){Fh=!0}}),window.addEventListener("test",no,no),window.removeEventListener("test",no,no)}catch{Fh=!1}function fy(n,e,t,i,r,s,a,o,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(t,u)}catch(d){this.onError(d)}}var Uo=!1,Ju=null,ju=!1,Oh=null,hy={onError:function(n){Uo=!0,Ju=n}};function dy(n,e,t,i,r,s,a,o,l){Uo=!1,Ju=null,fy.apply(hy,arguments)}function py(n,e,t,i,r,s,a,o,l){if(dy.apply(this,arguments),Uo){if(Uo){var u=Ju;Uo=!1,Ju=null}else throw Error(Me(198));ju||(ju=!0,Oh=u)}}function Os(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function Kv(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function $0(n){if(Os(n)!==n)throw Error(Me(188))}function my(n){var e=n.alternate;if(!e){if(e=Os(n),e===null)throw Error(Me(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return $0(r),n;if(s===i)return $0(r),e;s=s.sibling}throw Error(Me(188))}if(t.return!==i.return)t=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===t){a=!0,t=r,i=s;break}if(o===i){a=!0,i=r,t=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===t){a=!0,t=s,i=r;break}if(o===i){a=!0,i=s,t=r;break}o=o.sibling}if(!a)throw Error(Me(189))}}if(t.alternate!==i)throw Error(Me(190))}if(t.tag!==3)throw Error(Me(188));return t.stateNode.current===t?n:e}function Zv(n){return n=my(n),n!==null?Qv(n):null}function Qv(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=Qv(n);if(e!==null)return e;n=n.sibling}return null}var Jv=mi.unstable_scheduleCallback,q0=mi.unstable_cancelCallback,gy=mi.unstable_shouldYield,vy=mi.unstable_requestPaint,Xt=mi.unstable_now,_y=mi.unstable_getCurrentPriorityLevel,vp=mi.unstable_ImmediatePriority,jv=mi.unstable_UserBlockingPriority,ec=mi.unstable_NormalPriority,xy=mi.unstable_LowPriority,e_=mi.unstable_IdlePriority,Uc=null,ir=null;function yy(n){if(ir&&typeof ir.onCommitFiberRoot=="function")try{ir.onCommitFiberRoot(Uc,n,void 0,(n.current.flags&128)===128)}catch{}}var Wi=Math.clz32?Math.clz32:wy,My=Math.log,Sy=Math.LN2;function wy(n){return n>>>=0,n===0?32:31-(My(n)/Sy|0)|0}var Ll=64,Il=4194304;function Ro(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function tc(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,a=t&268435455;if(a!==0){var o=a&~r;o!==0?i=Ro(o):(s&=a,s!==0&&(i=Ro(s)))}else a=t&~r,a!==0?i=Ro(a):s!==0&&(i=Ro(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Wi(e),r=1<<t,i|=n[t],e&=~r;return i}function Ey(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ty(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var a=31-Wi(s),o=1<<a,l=r[a];l===-1?(!(o&t)||o&i)&&(r[a]=Ey(o,e)):l<=e&&(n.expiredLanes|=o),s&=~o}}function zh(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function t_(){var n=Ll;return Ll<<=1,!(Ll&4194240)&&(Ll=64),n}function ff(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function yl(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Wi(e),n[e]=t}function by(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Wi(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function _p(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Wi(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var yt=0;function n_(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var i_,xp,r_,s_,a_,kh=!1,Dl=[],$r=null,qr=null,Kr=null,Zo=new Map,Qo=new Map,Br=[],Ay="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function K0(n,e){switch(n){case"focusin":case"focusout":$r=null;break;case"dragenter":case"dragleave":qr=null;break;case"mouseover":case"mouseout":Kr=null;break;case"pointerover":case"pointerout":Zo.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Qo.delete(e.pointerId)}}function io(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Sl(e),e!==null&&xp(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function Ry(n,e,t,i,r){switch(e){case"focusin":return $r=io($r,n,e,t,i,r),!0;case"dragenter":return qr=io(qr,n,e,t,i,r),!0;case"mouseover":return Kr=io(Kr,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return Zo.set(s,io(Zo.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Qo.set(s,io(Qo.get(s)||null,n,e,t,i,r)),!0}return!1}function o_(n){var e=ys(n.target);if(e!==null){var t=Os(e);if(t!==null){if(e=t.tag,e===13){if(e=Kv(t),e!==null){n.blockedOn=e,a_(n.priority,function(){r_(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Iu(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=Bh(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);Nh=i,t.target.dispatchEvent(i),Nh=null}else return e=Sl(t),e!==null&&xp(e),n.blockedOn=t,!1;e.shift()}return!0}function Z0(n,e,t){Iu(n)&&t.delete(e)}function Cy(){kh=!1,$r!==null&&Iu($r)&&($r=null),qr!==null&&Iu(qr)&&(qr=null),Kr!==null&&Iu(Kr)&&(Kr=null),Zo.forEach(Z0),Qo.forEach(Z0)}function ro(n,e){n.blockedOn===e&&(n.blockedOn=null,kh||(kh=!0,mi.unstable_scheduleCallback(mi.unstable_NormalPriority,Cy)))}function Jo(n){function e(r){return ro(r,n)}if(0<Dl.length){ro(Dl[0],n);for(var t=1;t<Dl.length;t++){var i=Dl[t];i.blockedOn===n&&(i.blockedOn=null)}}for($r!==null&&ro($r,n),qr!==null&&ro(qr,n),Kr!==null&&ro(Kr,n),Zo.forEach(e),Qo.forEach(e),t=0;t<Br.length;t++)i=Br[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Br.length&&(t=Br[0],t.blockedOn===null);)o_(t),t.blockedOn===null&&Br.shift()}var Aa=Rr.ReactCurrentBatchConfig,nc=!0;function Py(n,e,t,i){var r=yt,s=Aa.transition;Aa.transition=null;try{yt=1,yp(n,e,t,i)}finally{yt=r,Aa.transition=s}}function Ly(n,e,t,i){var r=yt,s=Aa.transition;Aa.transition=null;try{yt=4,yp(n,e,t,i)}finally{yt=r,Aa.transition=s}}function yp(n,e,t,i){if(nc){var r=Bh(n,e,t,i);if(r===null)Mf(n,e,i,ic,t),K0(n,i);else if(Ry(r,n,e,t,i))i.stopPropagation();else if(K0(n,i),e&4&&-1<Ay.indexOf(n)){for(;r!==null;){var s=Sl(r);if(s!==null&&i_(s),s=Bh(n,e,t,i),s===null&&Mf(n,e,i,ic,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else Mf(n,e,i,null,t)}}var ic=null;function Bh(n,e,t,i){if(ic=null,n=gp(i),n=ys(n),n!==null)if(e=Os(n),e===null)n=null;else if(t=e.tag,t===13){if(n=Kv(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return ic=n,null}function l_(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(_y()){case vp:return 1;case jv:return 4;case ec:case xy:return 16;case e_:return 536870912;default:return 16}default:return 16}}var Vr=null,Mp=null,Du=null;function u_(){if(Du)return Du;var n,e=Mp,t=e.length,i,r="value"in Vr?Vr.value:Vr.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var a=t-n;for(i=1;i<=a&&e[t-i]===r[s-i];i++);return Du=r.slice(n,1<i?1-i:void 0)}function Nu(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function Nl(){return!0}function Q0(){return!1}function vi(n){function e(t,i,r,s,a){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in n)n.hasOwnProperty(o)&&(t=n[o],this[o]=t?t(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Nl:Q0,this.isPropagationStopped=Q0,this}return Ht(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Nl)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Nl)},persist:function(){},isPersistent:Nl}),e}var Ka={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Sp=vi(Ka),Ml=Ht({},Ka,{view:0,detail:0}),Iy=vi(Ml),hf,df,so,Fc=Ht({},Ml,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:wp,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==so&&(so&&n.type==="mousemove"?(hf=n.screenX-so.screenX,df=n.screenY-so.screenY):df=hf=0,so=n),hf)},movementY:function(n){return"movementY"in n?n.movementY:df}}),J0=vi(Fc),Dy=Ht({},Fc,{dataTransfer:0}),Ny=vi(Dy),Uy=Ht({},Ml,{relatedTarget:0}),pf=vi(Uy),Fy=Ht({},Ka,{animationName:0,elapsedTime:0,pseudoElement:0}),Oy=vi(Fy),zy=Ht({},Ka,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),ky=vi(zy),By=Ht({},Ka,{data:0}),j0=vi(By),Hy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Gy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Vy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Wy(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=Vy[n])?!!e[n]:!1}function wp(){return Wy}var Xy=Ht({},Ml,{key:function(n){if(n.key){var e=Hy[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=Nu(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?Gy[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:wp,charCode:function(n){return n.type==="keypress"?Nu(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Nu(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Yy=vi(Xy),$y=Ht({},Fc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),em=vi($y),qy=Ht({},Ml,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:wp}),Ky=vi(qy),Zy=Ht({},Ka,{propertyName:0,elapsedTime:0,pseudoElement:0}),Qy=vi(Zy),Jy=Ht({},Fc,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),jy=vi(Jy),eM=[9,13,27,32],Ep=Er&&"CompositionEvent"in window,Fo=null;Er&&"documentMode"in document&&(Fo=document.documentMode);var tM=Er&&"TextEvent"in window&&!Fo,c_=Er&&(!Ep||Fo&&8<Fo&&11>=Fo),tm=" ",nm=!1;function f_(n,e){switch(n){case"keyup":return eM.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function h_(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var fa=!1;function nM(n,e){switch(n){case"compositionend":return h_(e);case"keypress":return e.which!==32?null:(nm=!0,tm);case"textInput":return n=e.data,n===tm&&nm?null:n;default:return null}}function iM(n,e){if(fa)return n==="compositionend"||!Ep&&f_(n,e)?(n=u_(),Du=Mp=Vr=null,fa=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return c_&&e.locale!=="ko"?null:e.data;default:return null}}var rM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function im(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!rM[n.type]:e==="textarea"}function d_(n,e,t,i){Wv(i),e=rc(e,"onChange"),0<e.length&&(t=new Sp("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var Oo=null,jo=null;function sM(n){E_(n,0)}function Oc(n){var e=pa(n);if(Ov(e))return n}function aM(n,e){if(n==="change")return e}var p_=!1;if(Er){var mf;if(Er){var gf="oninput"in document;if(!gf){var rm=document.createElement("div");rm.setAttribute("oninput","return;"),gf=typeof rm.oninput=="function"}mf=gf}else mf=!1;p_=mf&&(!document.documentMode||9<document.documentMode)}function sm(){Oo&&(Oo.detachEvent("onpropertychange",m_),jo=Oo=null)}function m_(n){if(n.propertyName==="value"&&Oc(jo)){var e=[];d_(e,jo,n,gp(n)),qv(sM,e)}}function oM(n,e,t){n==="focusin"?(sm(),Oo=e,jo=t,Oo.attachEvent("onpropertychange",m_)):n==="focusout"&&sm()}function lM(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Oc(jo)}function uM(n,e){if(n==="click")return Oc(e)}function cM(n,e){if(n==="input"||n==="change")return Oc(e)}function fM(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Yi=typeof Object.is=="function"?Object.is:fM;function el(n,e){if(Yi(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!Sh.call(e,r)||!Yi(n[r],e[r]))return!1}return!0}function am(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function om(n,e){var t=am(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=am(t)}}function g_(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?g_(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function v_(){for(var n=window,e=Qu();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=Qu(n.document)}return e}function Tp(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function hM(n){var e=v_(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&g_(t.ownerDocument.documentElement,t)){if(i!==null&&Tp(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=om(t,s);var a=om(t,i);r&&a&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==a.node||n.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var dM=Er&&"documentMode"in document&&11>=document.documentMode,ha=null,Hh=null,zo=null,Gh=!1;function lm(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Gh||ha==null||ha!==Qu(i)||(i=ha,"selectionStart"in i&&Tp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),zo&&el(zo,i)||(zo=i,i=rc(Hh,"onSelect"),0<i.length&&(e=new Sp("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=ha)))}function Ul(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var da={animationend:Ul("Animation","AnimationEnd"),animationiteration:Ul("Animation","AnimationIteration"),animationstart:Ul("Animation","AnimationStart"),transitionend:Ul("Transition","TransitionEnd")},vf={},__={};Er&&(__=document.createElement("div").style,"AnimationEvent"in window||(delete da.animationend.animation,delete da.animationiteration.animation,delete da.animationstart.animation),"TransitionEvent"in window||delete da.transitionend.transition);function zc(n){if(vf[n])return vf[n];if(!da[n])return n;var e=da[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in __)return vf[n]=e[t];return n}var x_=zc("animationend"),y_=zc("animationiteration"),M_=zc("animationstart"),S_=zc("transitionend"),w_=new Map,um="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function ss(n,e){w_.set(n,e),Fs(e,[n])}for(var _f=0;_f<um.length;_f++){var xf=um[_f],pM=xf.toLowerCase(),mM=xf[0].toUpperCase()+xf.slice(1);ss(pM,"on"+mM)}ss(x_,"onAnimationEnd");ss(y_,"onAnimationIteration");ss(M_,"onAnimationStart");ss("dblclick","onDoubleClick");ss("focusin","onFocus");ss("focusout","onBlur");ss(S_,"onTransitionEnd");Na("onMouseEnter",["mouseout","mouseover"]);Na("onMouseLeave",["mouseout","mouseover"]);Na("onPointerEnter",["pointerout","pointerover"]);Na("onPointerLeave",["pointerout","pointerover"]);Fs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Fs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Fs("onBeforeInput",["compositionend","keypress","textInput","paste"]);Fs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Fs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Fs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Co="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),gM=new Set("cancel close invalid load scroll toggle".split(" ").concat(Co));function cm(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,py(i,e,void 0,n),n.currentTarget=null}function E_(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],l=o.instance,u=o.currentTarget;if(o=o.listener,l!==s&&r.isPropagationStopped())break e;cm(r,o,u),s=l}else for(a=0;a<i.length;a++){if(o=i[a],l=o.instance,u=o.currentTarget,o=o.listener,l!==s&&r.isPropagationStopped())break e;cm(r,o,u),s=l}}}if(ju)throw n=Oh,ju=!1,Oh=null,n}function Ct(n,e){var t=e[$h];t===void 0&&(t=e[$h]=new Set);var i=n+"__bubble";t.has(i)||(T_(e,n,2,!1),t.add(i))}function yf(n,e,t){var i=0;e&&(i|=4),T_(t,n,i,e)}var Fl="_reactListening"+Math.random().toString(36).slice(2);function tl(n){if(!n[Fl]){n[Fl]=!0,Iv.forEach(function(t){t!=="selectionchange"&&(gM.has(t)||yf(t,!1,n),yf(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Fl]||(e[Fl]=!0,yf("selectionchange",!1,e))}}function T_(n,e,t,i){switch(l_(e)){case 1:var r=Py;break;case 4:r=Ly;break;default:r=yp}t=r.bind(null,e,t,n),r=void 0,!Fh||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function Mf(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var l=a.tag;if((l===3||l===4)&&(l=a.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;a=a.return}for(;o!==null;){if(a=ys(o),a===null)return;if(l=a.tag,l===5||l===6){i=s=a;continue e}o=o.parentNode}}i=i.return}qv(function(){var u=s,d=gp(t),p=[];e:{var f=w_.get(n);if(f!==void 0){var m=Sp,g=n;switch(n){case"keypress":if(Nu(t)===0)break e;case"keydown":case"keyup":m=Yy;break;case"focusin":g="focus",m=pf;break;case"focusout":g="blur",m=pf;break;case"beforeblur":case"afterblur":m=pf;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=J0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=Ny;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=Ky;break;case x_:case y_:case M_:m=Oy;break;case S_:m=Qy;break;case"scroll":m=Iy;break;case"wheel":m=jy;break;case"copy":case"cut":case"paste":m=ky;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=em}var M=(e&4)!==0,x=!M&&n==="scroll",c=M?f!==null?f+"Capture":null:f;M=[];for(var v=u,h;v!==null;){h=v;var _=h.stateNode;if(h.tag===5&&_!==null&&(h=_,c!==null&&(_=Ko(v,c),_!=null&&M.push(nl(v,_,h)))),x)break;v=v.return}0<M.length&&(f=new m(f,g,null,t,d),p.push({event:f,listeners:M}))}}if(!(e&7)){e:{if(f=n==="mouseover"||n==="pointerover",m=n==="mouseout"||n==="pointerout",f&&t!==Nh&&(g=t.relatedTarget||t.fromElement)&&(ys(g)||g[Tr]))break e;if((m||f)&&(f=d.window===d?d:(f=d.ownerDocument)?f.defaultView||f.parentWindow:window,m?(g=t.relatedTarget||t.toElement,m=u,g=g?ys(g):null,g!==null&&(x=Os(g),g!==x||g.tag!==5&&g.tag!==6)&&(g=null)):(m=null,g=u),m!==g)){if(M=J0,_="onMouseLeave",c="onMouseEnter",v="mouse",(n==="pointerout"||n==="pointerover")&&(M=em,_="onPointerLeave",c="onPointerEnter",v="pointer"),x=m==null?f:pa(m),h=g==null?f:pa(g),f=new M(_,v+"leave",m,t,d),f.target=x,f.relatedTarget=h,_=null,ys(d)===u&&(M=new M(c,v+"enter",g,t,d),M.target=h,M.relatedTarget=x,_=M),x=_,m&&g)t:{for(M=m,c=g,v=0,h=M;h;h=Hs(h))v++;for(h=0,_=c;_;_=Hs(_))h++;for(;0<v-h;)M=Hs(M),v--;for(;0<h-v;)c=Hs(c),h--;for(;v--;){if(M===c||c!==null&&M===c.alternate)break t;M=Hs(M),c=Hs(c)}M=null}else M=null;m!==null&&fm(p,f,m,M,!1),g!==null&&x!==null&&fm(p,x,g,M,!0)}}e:{if(f=u?pa(u):window,m=f.nodeName&&f.nodeName.toLowerCase(),m==="select"||m==="input"&&f.type==="file")var E=aM;else if(im(f))if(p_)E=cM;else{E=lM;var T=oM}else(m=f.nodeName)&&m.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(E=uM);if(E&&(E=E(n,u))){d_(p,E,t,d);break e}T&&T(n,f,u),n==="focusout"&&(T=f._wrapperState)&&T.controlled&&f.type==="number"&&Ch(f,"number",f.value)}switch(T=u?pa(u):window,n){case"focusin":(im(T)||T.contentEditable==="true")&&(ha=T,Hh=u,zo=null);break;case"focusout":zo=Hh=ha=null;break;case"mousedown":Gh=!0;break;case"contextmenu":case"mouseup":case"dragend":Gh=!1,lm(p,t,d);break;case"selectionchange":if(dM)break;case"keydown":case"keyup":lm(p,t,d)}var y;if(Ep)e:{switch(n){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else fa?f_(n,t)&&(S="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(S="onCompositionStart");S&&(c_&&t.locale!=="ko"&&(fa||S!=="onCompositionStart"?S==="onCompositionEnd"&&fa&&(y=u_()):(Vr=d,Mp="value"in Vr?Vr.value:Vr.textContent,fa=!0)),T=rc(u,S),0<T.length&&(S=new j0(S,n,null,t,d),p.push({event:S,listeners:T}),y?S.data=y:(y=h_(t),y!==null&&(S.data=y)))),(y=tM?nM(n,t):iM(n,t))&&(u=rc(u,"onBeforeInput"),0<u.length&&(d=new j0("onBeforeInput","beforeinput",null,t,d),p.push({event:d,listeners:u}),d.data=y))}E_(p,e)})}function nl(n,e,t){return{instance:n,listener:e,currentTarget:t}}function rc(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Ko(n,t),s!=null&&i.unshift(nl(n,s,r)),s=Ko(n,e),s!=null&&i.push(nl(n,s,r))),n=n.return}return i}function Hs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function fm(n,e,t,i,r){for(var s=e._reactName,a=[];t!==null&&t!==i;){var o=t,l=o.alternate,u=o.stateNode;if(l!==null&&l===i)break;o.tag===5&&u!==null&&(o=u,r?(l=Ko(t,s),l!=null&&a.unshift(nl(t,l,o))):r||(l=Ko(t,s),l!=null&&a.push(nl(t,l,o)))),t=t.return}a.length!==0&&n.push({event:e,listeners:a})}var vM=/\r\n?/g,_M=/\u0000|\uFFFD/g;function hm(n){return(typeof n=="string"?n:""+n).replace(vM,`
`).replace(_M,"")}function Ol(n,e,t){if(e=hm(e),hm(n)!==e&&t)throw Error(Me(425))}function sc(){}var Vh=null,Wh=null;function Xh(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Yh=typeof setTimeout=="function"?setTimeout:void 0,xM=typeof clearTimeout=="function"?clearTimeout:void 0,dm=typeof Promise=="function"?Promise:void 0,yM=typeof queueMicrotask=="function"?queueMicrotask:typeof dm<"u"?function(n){return dm.resolve(null).then(n).catch(MM)}:Yh;function MM(n){setTimeout(function(){throw n})}function Sf(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),Jo(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);Jo(e)}function Zr(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function pm(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var Za=Math.random().toString(36).slice(2),tr="__reactFiber$"+Za,il="__reactProps$"+Za,Tr="__reactContainer$"+Za,$h="__reactEvents$"+Za,SM="__reactListeners$"+Za,wM="__reactHandles$"+Za;function ys(n){var e=n[tr];if(e)return e;for(var t=n.parentNode;t;){if(e=t[Tr]||t[tr]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=pm(n);n!==null;){if(t=n[tr])return t;n=pm(n)}return e}n=t,t=n.parentNode}return null}function Sl(n){return n=n[tr]||n[Tr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function pa(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(Me(33))}function kc(n){return n[il]||null}var qh=[],ma=-1;function as(n){return{current:n}}function It(n){0>ma||(n.current=qh[ma],qh[ma]=null,ma--)}function At(n,e){ma++,qh[ma]=n.current,n.current=e}var ns={},Ln=as(ns),Zn=as(!1),Cs=ns;function Ua(n,e){var t=n.type.contextTypes;if(!t)return ns;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function Qn(n){return n=n.childContextTypes,n!=null}function ac(){It(Zn),It(Ln)}function mm(n,e,t){if(Ln.current!==ns)throw Error(Me(168));At(Ln,e),At(Zn,t)}function b_(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(Me(108,oy(n)||"Unknown",r));return Ht({},t,i)}function oc(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||ns,Cs=Ln.current,At(Ln,n),At(Zn,Zn.current),!0}function gm(n,e,t){var i=n.stateNode;if(!i)throw Error(Me(169));t?(n=b_(n,e,Cs),i.__reactInternalMemoizedMergedChildContext=n,It(Zn),It(Ln),At(Ln,n)):It(Zn),At(Zn,t)}var vr=null,Bc=!1,wf=!1;function A_(n){vr===null?vr=[n]:vr.push(n)}function EM(n){Bc=!0,A_(n)}function os(){if(!wf&&vr!==null){wf=!0;var n=0,e=yt;try{var t=vr;for(yt=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}vr=null,Bc=!1}catch(r){throw vr!==null&&(vr=vr.slice(n+1)),Jv(vp,os),r}finally{yt=e,wf=!1}}return null}var ga=[],va=0,lc=null,uc=0,Mi=[],Si=0,Ps=null,_r=1,xr="";function _s(n,e){ga[va++]=uc,ga[va++]=lc,lc=n,uc=e}function R_(n,e,t){Mi[Si++]=_r,Mi[Si++]=xr,Mi[Si++]=Ps,Ps=n;var i=_r;n=xr;var r=32-Wi(i)-1;i&=~(1<<r),t+=1;var s=32-Wi(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,_r=1<<32-Wi(e)+r|t<<r|i,xr=s+n}else _r=1<<s|t<<r|i,xr=n}function bp(n){n.return!==null&&(_s(n,1),R_(n,1,0))}function Ap(n){for(;n===lc;)lc=ga[--va],ga[va]=null,uc=ga[--va],ga[va]=null;for(;n===Ps;)Ps=Mi[--Si],Mi[Si]=null,xr=Mi[--Si],Mi[Si]=null,_r=Mi[--Si],Mi[Si]=null}var pi=null,fi=null,Ft=!1,Bi=null;function C_(n,e){var t=bi(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function vm(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,pi=n,fi=Zr(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,pi=n,fi=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=Ps!==null?{id:_r,overflow:xr}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=bi(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,pi=n,fi=null,!0):!1;default:return!1}}function Kh(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Zh(n){if(Ft){var e=fi;if(e){var t=e;if(!vm(n,e)){if(Kh(n))throw Error(Me(418));e=Zr(t.nextSibling);var i=pi;e&&vm(n,e)?C_(i,t):(n.flags=n.flags&-4097|2,Ft=!1,pi=n)}}else{if(Kh(n))throw Error(Me(418));n.flags=n.flags&-4097|2,Ft=!1,pi=n}}}function _m(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;pi=n}function zl(n){if(n!==pi)return!1;if(!Ft)return _m(n),Ft=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!Xh(n.type,n.memoizedProps)),e&&(e=fi)){if(Kh(n))throw P_(),Error(Me(418));for(;e;)C_(n,e),e=Zr(e.nextSibling)}if(_m(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(Me(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){fi=Zr(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}fi=null}}else fi=pi?Zr(n.stateNode.nextSibling):null;return!0}function P_(){for(var n=fi;n;)n=Zr(n.nextSibling)}function Fa(){fi=pi=null,Ft=!1}function Rp(n){Bi===null?Bi=[n]:Bi.push(n)}var TM=Rr.ReactCurrentBatchConfig;function ao(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(Me(309));var i=t.stateNode}if(!i)throw Error(Me(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(a){var o=r.refs;a===null?delete o[s]:o[s]=a},e._stringRef=s,e)}if(typeof n!="string")throw Error(Me(284));if(!t._owner)throw Error(Me(290,n))}return n}function kl(n,e){throw n=Object.prototype.toString.call(e),Error(Me(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function xm(n){var e=n._init;return e(n._payload)}function L_(n){function e(c,v){if(n){var h=c.deletions;h===null?(c.deletions=[v],c.flags|=16):h.push(v)}}function t(c,v){if(!n)return null;for(;v!==null;)e(c,v),v=v.sibling;return null}function i(c,v){for(c=new Map;v!==null;)v.key!==null?c.set(v.key,v):c.set(v.index,v),v=v.sibling;return c}function r(c,v){return c=es(c,v),c.index=0,c.sibling=null,c}function s(c,v,h){return c.index=h,n?(h=c.alternate,h!==null?(h=h.index,h<v?(c.flags|=2,v):h):(c.flags|=2,v)):(c.flags|=1048576,v)}function a(c){return n&&c.alternate===null&&(c.flags|=2),c}function o(c,v,h,_){return v===null||v.tag!==6?(v=Pf(h,c.mode,_),v.return=c,v):(v=r(v,h),v.return=c,v)}function l(c,v,h,_){var E=h.type;return E===ca?d(c,v,h.props.children,_,h.key):v!==null&&(v.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Or&&xm(E)===v.type)?(_=r(v,h.props),_.ref=ao(c,v,h),_.return=c,_):(_=Hu(h.type,h.key,h.props,null,c.mode,_),_.ref=ao(c,v,h),_.return=c,_)}function u(c,v,h,_){return v===null||v.tag!==4||v.stateNode.containerInfo!==h.containerInfo||v.stateNode.implementation!==h.implementation?(v=Lf(h,c.mode,_),v.return=c,v):(v=r(v,h.children||[]),v.return=c,v)}function d(c,v,h,_,E){return v===null||v.tag!==7?(v=Ts(h,c.mode,_,E),v.return=c,v):(v=r(v,h),v.return=c,v)}function p(c,v,h){if(typeof v=="string"&&v!==""||typeof v=="number")return v=Pf(""+v,c.mode,h),v.return=c,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Rl:return h=Hu(v.type,v.key,v.props,null,c.mode,h),h.ref=ao(c,null,v),h.return=c,h;case ua:return v=Lf(v,c.mode,h),v.return=c,v;case Or:var _=v._init;return p(c,_(v._payload),h)}if(Ao(v)||to(v))return v=Ts(v,c.mode,h,null),v.return=c,v;kl(c,v)}return null}function f(c,v,h,_){var E=v!==null?v.key:null;if(typeof h=="string"&&h!==""||typeof h=="number")return E!==null?null:o(c,v,""+h,_);if(typeof h=="object"&&h!==null){switch(h.$$typeof){case Rl:return h.key===E?l(c,v,h,_):null;case ua:return h.key===E?u(c,v,h,_):null;case Or:return E=h._init,f(c,v,E(h._payload),_)}if(Ao(h)||to(h))return E!==null?null:d(c,v,h,_,null);kl(c,h)}return null}function m(c,v,h,_,E){if(typeof _=="string"&&_!==""||typeof _=="number")return c=c.get(h)||null,o(v,c,""+_,E);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case Rl:return c=c.get(_.key===null?h:_.key)||null,l(v,c,_,E);case ua:return c=c.get(_.key===null?h:_.key)||null,u(v,c,_,E);case Or:var T=_._init;return m(c,v,h,T(_._payload),E)}if(Ao(_)||to(_))return c=c.get(h)||null,d(v,c,_,E,null);kl(v,_)}return null}function g(c,v,h,_){for(var E=null,T=null,y=v,S=v=0,C=null;y!==null&&S<h.length;S++){y.index>S?(C=y,y=null):C=y.sibling;var A=f(c,y,h[S],_);if(A===null){y===null&&(y=C);break}n&&y&&A.alternate===null&&e(c,y),v=s(A,v,S),T===null?E=A:T.sibling=A,T=A,y=C}if(S===h.length)return t(c,y),Ft&&_s(c,S),E;if(y===null){for(;S<h.length;S++)y=p(c,h[S],_),y!==null&&(v=s(y,v,S),T===null?E=y:T.sibling=y,T=y);return Ft&&_s(c,S),E}for(y=i(c,y);S<h.length;S++)C=m(y,c,S,h[S],_),C!==null&&(n&&C.alternate!==null&&y.delete(C.key===null?S:C.key),v=s(C,v,S),T===null?E=C:T.sibling=C,T=C);return n&&y.forEach(function(I){return e(c,I)}),Ft&&_s(c,S),E}function M(c,v,h,_){var E=to(h);if(typeof E!="function")throw Error(Me(150));if(h=E.call(h),h==null)throw Error(Me(151));for(var T=E=null,y=v,S=v=0,C=null,A=h.next();y!==null&&!A.done;S++,A=h.next()){y.index>S?(C=y,y=null):C=y.sibling;var I=f(c,y,A.value,_);if(I===null){y===null&&(y=C);break}n&&y&&I.alternate===null&&e(c,y),v=s(I,v,S),T===null?E=I:T.sibling=I,T=I,y=C}if(A.done)return t(c,y),Ft&&_s(c,S),E;if(y===null){for(;!A.done;S++,A=h.next())A=p(c,A.value,_),A!==null&&(v=s(A,v,S),T===null?E=A:T.sibling=A,T=A);return Ft&&_s(c,S),E}for(y=i(c,y);!A.done;S++,A=h.next())A=m(y,c,S,A.value,_),A!==null&&(n&&A.alternate!==null&&y.delete(A.key===null?S:A.key),v=s(A,v,S),T===null?E=A:T.sibling=A,T=A);return n&&y.forEach(function(P){return e(c,P)}),Ft&&_s(c,S),E}function x(c,v,h,_){if(typeof h=="object"&&h!==null&&h.type===ca&&h.key===null&&(h=h.props.children),typeof h=="object"&&h!==null){switch(h.$$typeof){case Rl:e:{for(var E=h.key,T=v;T!==null;){if(T.key===E){if(E=h.type,E===ca){if(T.tag===7){t(c,T.sibling),v=r(T,h.props.children),v.return=c,c=v;break e}}else if(T.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Or&&xm(E)===T.type){t(c,T.sibling),v=r(T,h.props),v.ref=ao(c,T,h),v.return=c,c=v;break e}t(c,T);break}else e(c,T);T=T.sibling}h.type===ca?(v=Ts(h.props.children,c.mode,_,h.key),v.return=c,c=v):(_=Hu(h.type,h.key,h.props,null,c.mode,_),_.ref=ao(c,v,h),_.return=c,c=_)}return a(c);case ua:e:{for(T=h.key;v!==null;){if(v.key===T)if(v.tag===4&&v.stateNode.containerInfo===h.containerInfo&&v.stateNode.implementation===h.implementation){t(c,v.sibling),v=r(v,h.children||[]),v.return=c,c=v;break e}else{t(c,v);break}else e(c,v);v=v.sibling}v=Lf(h,c.mode,_),v.return=c,c=v}return a(c);case Or:return T=h._init,x(c,v,T(h._payload),_)}if(Ao(h))return g(c,v,h,_);if(to(h))return M(c,v,h,_);kl(c,h)}return typeof h=="string"&&h!==""||typeof h=="number"?(h=""+h,v!==null&&v.tag===6?(t(c,v.sibling),v=r(v,h),v.return=c,c=v):(t(c,v),v=Pf(h,c.mode,_),v.return=c,c=v),a(c)):t(c,v)}return x}var Oa=L_(!0),I_=L_(!1),cc=as(null),fc=null,_a=null,Cp=null;function Pp(){Cp=_a=fc=null}function Lp(n){var e=cc.current;It(cc),n._currentValue=e}function Qh(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function Ra(n,e){fc=n,Cp=_a=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(qn=!0),n.firstContext=null)}function Ri(n){var e=n._currentValue;if(Cp!==n)if(n={context:n,memoizedValue:e,next:null},_a===null){if(fc===null)throw Error(Me(308));_a=n,fc.dependencies={lanes:0,firstContext:n}}else _a=_a.next=n;return e}var Ms=null;function Ip(n){Ms===null?Ms=[n]:Ms.push(n)}function D_(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,Ip(e)):(t.next=r.next,r.next=t),e.interleaved=t,br(n,i)}function br(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var zr=!1;function Dp(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function N_(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Mr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function Qr(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,dt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,br(n,t)}return r=i.interleaved,r===null?(e.next=e,Ip(i)):(e.next=r.next,r.next=e),i.interleaved=e,br(n,t)}function Uu(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,_p(n,t)}}function ym(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var a={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=a:s=s.next=a,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function hc(n,e,t,i){var r=n.updateQueue;zr=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var l=o,u=l.next;l.next=null,a===null?s=u:a.next=u,a=l;var d=n.alternate;d!==null&&(d=d.updateQueue,o=d.lastBaseUpdate,o!==a&&(o===null?d.firstBaseUpdate=u:o.next=u,d.lastBaseUpdate=l))}if(s!==null){var p=r.baseState;a=0,d=u=l=null,o=s;do{var f=o.lane,m=o.eventTime;if((i&f)===f){d!==null&&(d=d.next={eventTime:m,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var g=n,M=o;switch(f=e,m=t,M.tag){case 1:if(g=M.payload,typeof g=="function"){p=g.call(m,p,f);break e}p=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=M.payload,f=typeof g=="function"?g.call(m,p,f):g,f==null)break e;p=Ht({},p,f);break e;case 2:zr=!0}}o.callback!==null&&o.lane!==0&&(n.flags|=64,f=r.effects,f===null?r.effects=[o]:f.push(o))}else m={eventTime:m,lane:f,tag:o.tag,payload:o.payload,callback:o.callback,next:null},d===null?(u=d=m,l=p):d=d.next=m,a|=f;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;f=o,o=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(d===null&&(l=p),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=d,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Is|=a,n.lanes=a,n.memoizedState=p}}function Mm(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(Me(191,r));r.call(i)}}}var wl={},rr=as(wl),rl=as(wl),sl=as(wl);function Ss(n){if(n===wl)throw Error(Me(174));return n}function Np(n,e){switch(At(sl,e),At(rl,n),At(rr,wl),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Lh(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=Lh(e,n)}It(rr),At(rr,e)}function za(){It(rr),It(rl),It(sl)}function U_(n){Ss(sl.current);var e=Ss(rr.current),t=Lh(e,n.type);e!==t&&(At(rl,n),At(rr,t))}function Up(n){rl.current===n&&(It(rr),It(rl))}var zt=as(0);function dc(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Ef=[];function Fp(){for(var n=0;n<Ef.length;n++)Ef[n]._workInProgressVersionPrimary=null;Ef.length=0}var Fu=Rr.ReactCurrentDispatcher,Tf=Rr.ReactCurrentBatchConfig,Ls=0,Bt=null,jt=null,ln=null,pc=!1,ko=!1,al=0,bM=0;function Sn(){throw Error(Me(321))}function Op(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Yi(n[t],e[t]))return!1;return!0}function zp(n,e,t,i,r,s){if(Ls=s,Bt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Fu.current=n===null||n.memoizedState===null?PM:LM,n=t(i,r),ko){s=0;do{if(ko=!1,al=0,25<=s)throw Error(Me(301));s+=1,ln=jt=null,e.updateQueue=null,Fu.current=IM,n=t(i,r)}while(ko)}if(Fu.current=mc,e=jt!==null&&jt.next!==null,Ls=0,ln=jt=Bt=null,pc=!1,e)throw Error(Me(300));return n}function kp(){var n=al!==0;return al=0,n}function ji(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ln===null?Bt.memoizedState=ln=n:ln=ln.next=n,ln}function Ci(){if(jt===null){var n=Bt.alternate;n=n!==null?n.memoizedState:null}else n=jt.next;var e=ln===null?Bt.memoizedState:ln.next;if(e!==null)ln=e,jt=n;else{if(n===null)throw Error(Me(310));jt=n,n={memoizedState:jt.memoizedState,baseState:jt.baseState,baseQueue:jt.baseQueue,queue:jt.queue,next:null},ln===null?Bt.memoizedState=ln=n:ln=ln.next=n}return ln}function ol(n,e){return typeof e=="function"?e(n):e}function bf(n){var e=Ci(),t=e.queue;if(t===null)throw Error(Me(311));t.lastRenderedReducer=n;var i=jt,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var o=a=null,l=null,u=s;do{var d=u.lane;if((Ls&d)===d)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:n(i,u.action);else{var p={lane:d,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(o=l=p,a=i):l=l.next=p,Bt.lanes|=d,Is|=d}u=u.next}while(u!==null&&u!==s);l===null?a=i:l.next=o,Yi(i,e.memoizedState)||(qn=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Bt.lanes|=s,Is|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function Af(n){var e=Ci(),t=e.queue;if(t===null)throw Error(Me(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var a=r=r.next;do s=n(s,a.action),a=a.next;while(a!==r);Yi(s,e.memoizedState)||(qn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function F_(){}function O_(n,e){var t=Bt,i=Ci(),r=e(),s=!Yi(i.memoizedState,r);if(s&&(i.memoizedState=r,qn=!0),i=i.queue,Bp(B_.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||ln!==null&&ln.memoizedState.tag&1){if(t.flags|=2048,ll(9,k_.bind(null,t,i,r,e),void 0,null),cn===null)throw Error(Me(349));Ls&30||z_(t,e,r)}return r}function z_(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Bt.updateQueue,e===null?(e={lastEffect:null,stores:null},Bt.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function k_(n,e,t,i){e.value=t,e.getSnapshot=i,H_(e)&&G_(n)}function B_(n,e,t){return t(function(){H_(e)&&G_(n)})}function H_(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Yi(n,t)}catch{return!0}}function G_(n){var e=br(n,1);e!==null&&Xi(e,n,1,-1)}function Sm(n){var e=ji();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ol,lastRenderedState:n},e.queue=n,n=n.dispatch=CM.bind(null,Bt,n),[e.memoizedState,n]}function ll(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Bt.updateQueue,e===null?(e={lastEffect:null,stores:null},Bt.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function V_(){return Ci().memoizedState}function Ou(n,e,t,i){var r=ji();Bt.flags|=n,r.memoizedState=ll(1|e,t,void 0,i===void 0?null:i)}function Hc(n,e,t,i){var r=Ci();i=i===void 0?null:i;var s=void 0;if(jt!==null){var a=jt.memoizedState;if(s=a.destroy,i!==null&&Op(i,a.deps)){r.memoizedState=ll(e,t,s,i);return}}Bt.flags|=n,r.memoizedState=ll(1|e,t,s,i)}function wm(n,e){return Ou(8390656,8,n,e)}function Bp(n,e){return Hc(2048,8,n,e)}function W_(n,e){return Hc(4,2,n,e)}function X_(n,e){return Hc(4,4,n,e)}function Y_(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function $_(n,e,t){return t=t!=null?t.concat([n]):null,Hc(4,4,Y_.bind(null,e,n),t)}function Hp(){}function q_(n,e){var t=Ci();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Op(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function K_(n,e){var t=Ci();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Op(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function Z_(n,e,t){return Ls&21?(Yi(t,e)||(t=t_(),Bt.lanes|=t,Is|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,qn=!0),n.memoizedState=t)}function AM(n,e){var t=yt;yt=t!==0&&4>t?t:4,n(!0);var i=Tf.transition;Tf.transition={};try{n(!1),e()}finally{yt=t,Tf.transition=i}}function Q_(){return Ci().memoizedState}function RM(n,e,t){var i=jr(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},J_(n))j_(e,t);else if(t=D_(n,e,t,i),t!==null){var r=kn();Xi(t,n,i,r),ex(t,e,i)}}function CM(n,e,t){var i=jr(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(J_(n))j_(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,o=s(a,t);if(r.hasEagerState=!0,r.eagerState=o,Yi(o,a)){var l=e.interleaved;l===null?(r.next=r,Ip(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=D_(n,e,r,i),t!==null&&(r=kn(),Xi(t,n,i,r),ex(t,e,i))}}function J_(n){var e=n.alternate;return n===Bt||e!==null&&e===Bt}function j_(n,e){ko=pc=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function ex(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,_p(n,t)}}var mc={readContext:Ri,useCallback:Sn,useContext:Sn,useEffect:Sn,useImperativeHandle:Sn,useInsertionEffect:Sn,useLayoutEffect:Sn,useMemo:Sn,useReducer:Sn,useRef:Sn,useState:Sn,useDebugValue:Sn,useDeferredValue:Sn,useTransition:Sn,useMutableSource:Sn,useSyncExternalStore:Sn,useId:Sn,unstable_isNewReconciler:!1},PM={readContext:Ri,useCallback:function(n,e){return ji().memoizedState=[n,e===void 0?null:e],n},useContext:Ri,useEffect:wm,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,Ou(4194308,4,Y_.bind(null,e,n),t)},useLayoutEffect:function(n,e){return Ou(4194308,4,n,e)},useInsertionEffect:function(n,e){return Ou(4,2,n,e)},useMemo:function(n,e){var t=ji();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=ji();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=RM.bind(null,Bt,n),[i.memoizedState,n]},useRef:function(n){var e=ji();return n={current:n},e.memoizedState=n},useState:Sm,useDebugValue:Hp,useDeferredValue:function(n){return ji().memoizedState=n},useTransition:function(){var n=Sm(!1),e=n[0];return n=AM.bind(null,n[1]),ji().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Bt,r=ji();if(Ft){if(t===void 0)throw Error(Me(407));t=t()}else{if(t=e(),cn===null)throw Error(Me(349));Ls&30||z_(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,wm(B_.bind(null,i,s,n),[n]),i.flags|=2048,ll(9,k_.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=ji(),e=cn.identifierPrefix;if(Ft){var t=xr,i=_r;t=(i&~(1<<32-Wi(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=al++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=bM++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},LM={readContext:Ri,useCallback:q_,useContext:Ri,useEffect:Bp,useImperativeHandle:$_,useInsertionEffect:W_,useLayoutEffect:X_,useMemo:K_,useReducer:bf,useRef:V_,useState:function(){return bf(ol)},useDebugValue:Hp,useDeferredValue:function(n){var e=Ci();return Z_(e,jt.memoizedState,n)},useTransition:function(){var n=bf(ol)[0],e=Ci().memoizedState;return[n,e]},useMutableSource:F_,useSyncExternalStore:O_,useId:Q_,unstable_isNewReconciler:!1},IM={readContext:Ri,useCallback:q_,useContext:Ri,useEffect:Bp,useImperativeHandle:$_,useInsertionEffect:W_,useLayoutEffect:X_,useMemo:K_,useReducer:Af,useRef:V_,useState:function(){return Af(ol)},useDebugValue:Hp,useDeferredValue:function(n){var e=Ci();return jt===null?e.memoizedState=n:Z_(e,jt.memoizedState,n)},useTransition:function(){var n=Af(ol)[0],e=Ci().memoizedState;return[n,e]},useMutableSource:F_,useSyncExternalStore:O_,useId:Q_,unstable_isNewReconciler:!1};function Oi(n,e){if(n&&n.defaultProps){e=Ht({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function Jh(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Ht({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Gc={isMounted:function(n){return(n=n._reactInternals)?Os(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=kn(),r=jr(n),s=Mr(i,r);s.payload=e,t!=null&&(s.callback=t),e=Qr(n,s,r),e!==null&&(Xi(e,n,r,i),Uu(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=kn(),r=jr(n),s=Mr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=Qr(n,s,r),e!==null&&(Xi(e,n,r,i),Uu(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=kn(),i=jr(n),r=Mr(t,i);r.tag=2,e!=null&&(r.callback=e),e=Qr(n,r,i),e!==null&&(Xi(e,n,i,t),Uu(e,n,i))}};function Em(n,e,t,i,r,s,a){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!el(t,i)||!el(r,s):!0}function tx(n,e,t){var i=!1,r=ns,s=e.contextType;return typeof s=="object"&&s!==null?s=Ri(s):(r=Qn(e)?Cs:Ln.current,i=e.contextTypes,s=(i=i!=null)?Ua(n,r):ns),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Gc,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function Tm(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&Gc.enqueueReplaceState(e,e.state,null)}function jh(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},Dp(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Ri(s):(s=Qn(e)?Cs:Ln.current,r.context=Ua(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Jh(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Gc.enqueueReplaceState(r,r.state,null),hc(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function ka(n,e){try{var t="",i=e;do t+=ay(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function Rf(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function ed(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var DM=typeof WeakMap=="function"?WeakMap:Map;function nx(n,e,t){t=Mr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){vc||(vc=!0,cd=i),ed(n,e)},t}function ix(n,e,t){t=Mr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){ed(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){ed(n,e),typeof i!="function"&&(Jr===null?Jr=new Set([this]):Jr.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),t}function bm(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new DM;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=$M.bind(null,n,e,t),e.then(n,n))}function Am(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function Rm(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=Mr(-1,1),e.tag=2,Qr(t,e,1))),t.lanes|=1),n)}var NM=Rr.ReactCurrentOwner,qn=!1;function On(n,e,t,i){e.child=n===null?I_(e,null,t,i):Oa(e,n.child,t,i)}function Cm(n,e,t,i,r){t=t.render;var s=e.ref;return Ra(e,r),i=zp(n,e,t,i,s,r),t=kp(),n!==null&&!qn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Ar(n,e,r)):(Ft&&t&&bp(e),e.flags|=1,On(n,e,i,r),e.child)}function Pm(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!Kp(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,rx(n,e,s,i,r)):(n=Hu(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var a=s.memoizedProps;if(t=t.compare,t=t!==null?t:el,t(a,i)&&n.ref===e.ref)return Ar(n,e,r)}return e.flags|=1,n=es(s,i),n.ref=e.ref,n.return=e,e.child=n}function rx(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(el(s,i)&&n.ref===e.ref)if(qn=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(qn=!0);else return e.lanes=n.lanes,Ar(n,e,r)}return td(n,e,t,i,r)}function sx(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},At(ya,ri),ri|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,At(ya,ri),ri|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,At(ya,ri),ri|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,At(ya,ri),ri|=i;return On(n,e,r,t),e.child}function ax(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function td(n,e,t,i,r){var s=Qn(t)?Cs:Ln.current;return s=Ua(e,s),Ra(e,r),t=zp(n,e,t,i,s,r),i=kp(),n!==null&&!qn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Ar(n,e,r)):(Ft&&i&&bp(e),e.flags|=1,On(n,e,t,r),e.child)}function Lm(n,e,t,i,r){if(Qn(t)){var s=!0;oc(e)}else s=!1;if(Ra(e,r),e.stateNode===null)zu(n,e),tx(e,t,i),jh(e,t,i,r),i=!0;else if(n===null){var a=e.stateNode,o=e.memoizedProps;a.props=o;var l=a.context,u=t.contextType;typeof u=="object"&&u!==null?u=Ri(u):(u=Qn(t)?Cs:Ln.current,u=Ua(e,u));var d=t.getDerivedStateFromProps,p=typeof d=="function"||typeof a.getSnapshotBeforeUpdate=="function";p||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==i||l!==u)&&Tm(e,a,i,u),zr=!1;var f=e.memoizedState;a.state=f,hc(e,i,a,r),l=e.memoizedState,o!==i||f!==l||Zn.current||zr?(typeof d=="function"&&(Jh(e,t,d,i),l=e.memoizedState),(o=zr||Em(e,t,o,i,f,l,u))?(p||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),a.props=i,a.state=l,a.context=u,i=o):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,N_(n,e),o=e.memoizedProps,u=e.type===e.elementType?o:Oi(e.type,o),a.props=u,p=e.pendingProps,f=a.context,l=t.contextType,typeof l=="object"&&l!==null?l=Ri(l):(l=Qn(t)?Cs:Ln.current,l=Ua(e,l));var m=t.getDerivedStateFromProps;(d=typeof m=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==p||f!==l)&&Tm(e,a,i,l),zr=!1,f=e.memoizedState,a.state=f,hc(e,i,a,r);var g=e.memoizedState;o!==p||f!==g||Zn.current||zr?(typeof m=="function"&&(Jh(e,t,m,i),g=e.memoizedState),(u=zr||Em(e,t,u,i,f,g,l)||!1)?(d||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,g,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,g,l)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=g),a.props=i,a.state=g,a.context=l,i=u):(typeof a.componentDidUpdate!="function"||o===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),i=!1)}return nd(n,e,t,i,s,r)}function nd(n,e,t,i,r,s){ax(n,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&gm(e,t,!1),Ar(n,e,s);i=e.stateNode,NM.current=e;var o=a&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&a?(e.child=Oa(e,n.child,null,s),e.child=Oa(e,null,o,s)):On(n,e,o,s),e.memoizedState=i.state,r&&gm(e,t,!0),e.child}function ox(n){var e=n.stateNode;e.pendingContext?mm(n,e.pendingContext,e.pendingContext!==e.context):e.context&&mm(n,e.context,!1),Np(n,e.containerInfo)}function Im(n,e,t,i,r){return Fa(),Rp(r),e.flags|=256,On(n,e,t,i),e.child}var id={dehydrated:null,treeContext:null,retryLane:0};function rd(n){return{baseLanes:n,cachePool:null,transitions:null}}function lx(n,e,t){var i=e.pendingProps,r=zt.current,s=!1,a=(e.flags&128)!==0,o;if((o=a)||(o=n!==null&&n.memoizedState===null?!1:(r&2)!==0),o?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),At(zt,r&1),n===null)return Zh(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,n=i.fallback,s?(i=e.mode,s=e.child,a={mode:"hidden",children:a},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=a):s=Xc(a,i,0,null),n=Ts(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=rd(t),e.memoizedState=id,n):Gp(e,a));if(r=n.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return UM(n,e,a,i,o,r,t);if(s){s=i.fallback,a=e.mode,r=n.child,o=r.sibling;var l={mode:"hidden",children:i.children};return!(a&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=es(r,l),i.subtreeFlags=r.subtreeFlags&14680064),o!==null?s=es(o,s):(s=Ts(s,a,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,a=n.child.memoizedState,a=a===null?rd(t):{baseLanes:a.baseLanes|t,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=n.childLanes&~t,e.memoizedState=id,i}return s=n.child,n=s.sibling,i=es(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function Gp(n,e){return e=Xc({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function Bl(n,e,t,i){return i!==null&&Rp(i),Oa(e,n.child,null,t),n=Gp(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function UM(n,e,t,i,r,s,a){if(t)return e.flags&256?(e.flags&=-257,i=Rf(Error(Me(422))),Bl(n,e,a,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Xc({mode:"visible",children:i.children},r,0,null),s=Ts(s,r,a,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&Oa(e,n.child,null,a),e.child.memoizedState=rd(a),e.memoizedState=id,s);if(!(e.mode&1))return Bl(n,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var o=i.dgst;return i=o,s=Error(Me(419)),i=Rf(s,i,void 0),Bl(n,e,a,i)}if(o=(a&n.childLanes)!==0,qn||o){if(i=cn,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|a)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,br(n,r),Xi(i,n,r,-1))}return qp(),i=Rf(Error(Me(421))),Bl(n,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=qM.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,fi=Zr(r.nextSibling),pi=e,Ft=!0,Bi=null,n!==null&&(Mi[Si++]=_r,Mi[Si++]=xr,Mi[Si++]=Ps,_r=n.id,xr=n.overflow,Ps=e),e=Gp(e,i.children),e.flags|=4096,e)}function Dm(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),Qh(n.return,e,t)}function Cf(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function ux(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(On(n,e,i.children,t),i=zt.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Dm(n,t,e);else if(n.tag===19)Dm(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(At(zt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&dc(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),Cf(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&dc(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}Cf(e,!0,t,null,s);break;case"together":Cf(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function zu(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function Ar(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),Is|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(Me(153));if(e.child!==null){for(n=e.child,t=es(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=es(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function FM(n,e,t){switch(e.tag){case 3:ox(e),Fa();break;case 5:U_(e);break;case 1:Qn(e.type)&&oc(e);break;case 4:Np(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;At(cc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(At(zt,zt.current&1),e.flags|=128,null):t&e.child.childLanes?lx(n,e,t):(At(zt,zt.current&1),n=Ar(n,e,t),n!==null?n.sibling:null);At(zt,zt.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return ux(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),At(zt,zt.current),i)break;return null;case 22:case 23:return e.lanes=0,sx(n,e,t)}return Ar(n,e,t)}var cx,sd,fx,hx;cx=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};sd=function(){};fx=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,Ss(rr.current);var s=null;switch(t){case"input":r=Ah(n,r),i=Ah(n,i),s=[];break;case"select":r=Ht({},r,{value:void 0}),i=Ht({},i,{value:void 0}),s=[];break;case"textarea":r=Ph(n,r),i=Ph(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=sc)}Ih(t,i);var a;t=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var o=r[u];for(a in o)o.hasOwnProperty(a)&&(t||(t={}),t[a]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&($o.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(o=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==o&&(l!=null||o!=null))if(u==="style")if(o){for(a in o)!o.hasOwnProperty(a)||l&&l.hasOwnProperty(a)||(t||(t={}),t[a]="");for(a in l)l.hasOwnProperty(a)&&o[a]!==l[a]&&(t||(t={}),t[a]=l[a])}else t||(s||(s=[]),s.push(u,t)),t=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,o=o?o.__html:void 0,l!=null&&o!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&($o.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&Ct("scroll",n),s||o===l||(s=[])):(s=s||[]).push(u,l))}t&&(s=s||[]).push("style",t);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};hx=function(n,e,t,i){t!==i&&(e.flags|=4)};function oo(n,e){if(!Ft)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function wn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function OM(n,e,t){var i=e.pendingProps;switch(Ap(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return wn(e),null;case 1:return Qn(e.type)&&ac(),wn(e),null;case 3:return i=e.stateNode,za(),It(Zn),It(Ln),Fp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(zl(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Bi!==null&&(dd(Bi),Bi=null))),sd(n,e),wn(e),null;case 5:Up(e);var r=Ss(sl.current);if(t=e.type,n!==null&&e.stateNode!=null)fx(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(Me(166));return wn(e),null}if(n=Ss(rr.current),zl(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[tr]=e,i[il]=s,n=(e.mode&1)!==0,t){case"dialog":Ct("cancel",i),Ct("close",i);break;case"iframe":case"object":case"embed":Ct("load",i);break;case"video":case"audio":for(r=0;r<Co.length;r++)Ct(Co[r],i);break;case"source":Ct("error",i);break;case"img":case"image":case"link":Ct("error",i),Ct("load",i);break;case"details":Ct("toggle",i);break;case"input":G0(i,s),Ct("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Ct("invalid",i);break;case"textarea":W0(i,s),Ct("invalid",i)}Ih(t,s),r=null;for(var a in s)if(s.hasOwnProperty(a)){var o=s[a];a==="children"?typeof o=="string"?i.textContent!==o&&(s.suppressHydrationWarning!==!0&&Ol(i.textContent,o,n),r=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(s.suppressHydrationWarning!==!0&&Ol(i.textContent,o,n),r=["children",""+o]):$o.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&Ct("scroll",i)}switch(t){case"input":Cl(i),V0(i,s,!0);break;case"textarea":Cl(i),X0(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=sc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Bv(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=a.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=a.createElement(t,{is:i.is}):(n=a.createElement(t),t==="select"&&(a=n,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):n=a.createElementNS(n,t),n[tr]=e,n[il]=i,cx(n,e,!1,!1),e.stateNode=n;e:{switch(a=Dh(t,i),t){case"dialog":Ct("cancel",n),Ct("close",n),r=i;break;case"iframe":case"object":case"embed":Ct("load",n),r=i;break;case"video":case"audio":for(r=0;r<Co.length;r++)Ct(Co[r],n);r=i;break;case"source":Ct("error",n),r=i;break;case"img":case"image":case"link":Ct("error",n),Ct("load",n),r=i;break;case"details":Ct("toggle",n),r=i;break;case"input":G0(n,i),r=Ah(n,i),Ct("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=Ht({},i,{value:void 0}),Ct("invalid",n);break;case"textarea":W0(n,i),r=Ph(n,i),Ct("invalid",n);break;default:r=i}Ih(t,r),o=r;for(s in o)if(o.hasOwnProperty(s)){var l=o[s];s==="style"?Vv(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Hv(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&qo(n,l):typeof l=="number"&&qo(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&($o.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Ct("scroll",n):l!=null&&hp(n,s,l,a))}switch(t){case"input":Cl(n),V0(n,i,!1);break;case"textarea":Cl(n),X0(n);break;case"option":i.value!=null&&n.setAttribute("value",""+ts(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?Ea(n,!!i.multiple,s,!1):i.defaultValue!=null&&Ea(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=sc)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return wn(e),null;case 6:if(n&&e.stateNode!=null)hx(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Me(166));if(t=Ss(sl.current),Ss(rr.current),zl(e)){if(i=e.stateNode,t=e.memoizedProps,i[tr]=e,(s=i.nodeValue!==t)&&(n=pi,n!==null))switch(n.tag){case 3:Ol(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Ol(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[tr]=e,e.stateNode=i}return wn(e),null;case 13:if(It(zt),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Ft&&fi!==null&&e.mode&1&&!(e.flags&128))P_(),Fa(),e.flags|=98560,s=!1;else if(s=zl(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(Me(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(Me(317));s[tr]=e}else Fa(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;wn(e),s=!1}else Bi!==null&&(dd(Bi),Bi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||zt.current&1?tn===0&&(tn=3):qp())),e.updateQueue!==null&&(e.flags|=4),wn(e),null);case 4:return za(),sd(n,e),n===null&&tl(e.stateNode.containerInfo),wn(e),null;case 10:return Lp(e.type._context),wn(e),null;case 17:return Qn(e.type)&&ac(),wn(e),null;case 19:if(It(zt),s=e.memoizedState,s===null)return wn(e),null;if(i=(e.flags&128)!==0,a=s.rendering,a===null)if(i)oo(s,!1);else{if(tn!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(a=dc(n),a!==null){for(e.flags|=128,oo(s,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,n=a.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return At(zt,zt.current&1|2),e.child}n=n.sibling}s.tail!==null&&Xt()>Ba&&(e.flags|=128,i=!0,oo(s,!1),e.lanes=4194304)}else{if(!i)if(n=dc(a),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),oo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!Ft)return wn(e),null}else 2*Xt()-s.renderingStartTime>Ba&&t!==1073741824&&(e.flags|=128,i=!0,oo(s,!1),e.lanes=4194304);s.isBackwards?(a.sibling=e.child,e.child=a):(t=s.last,t!==null?t.sibling=a:e.child=a,s.last=a)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Xt(),e.sibling=null,t=zt.current,At(zt,i?t&1|2:t&1),e):(wn(e),null);case 22:case 23:return $p(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?ri&1073741824&&(wn(e),e.subtreeFlags&6&&(e.flags|=8192)):wn(e),null;case 24:return null;case 25:return null}throw Error(Me(156,e.tag))}function zM(n,e){switch(Ap(e),e.tag){case 1:return Qn(e.type)&&ac(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return za(),It(Zn),It(Ln),Fp(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return Up(e),null;case 13:if(It(zt),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(Me(340));Fa()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return It(zt),null;case 4:return za(),null;case 10:return Lp(e.type._context),null;case 22:case 23:return $p(),null;case 24:return null;default:return null}}var Hl=!1,Rn=!1,kM=typeof WeakSet=="function"?WeakSet:Set,Oe=null;function xa(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){Gt(n,e,i)}else t.current=null}function ad(n,e,t){try{t()}catch(i){Gt(n,e,i)}}var Nm=!1;function BM(n,e){if(Vh=nc,n=v_(),Tp(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var a=0,o=-1,l=-1,u=0,d=0,p=n,f=null;t:for(;;){for(var m;p!==t||r!==0&&p.nodeType!==3||(o=a+r),p!==s||i!==0&&p.nodeType!==3||(l=a+i),p.nodeType===3&&(a+=p.nodeValue.length),(m=p.firstChild)!==null;)f=p,p=m;for(;;){if(p===n)break t;if(f===t&&++u===r&&(o=a),f===s&&++d===i&&(l=a),(m=p.nextSibling)!==null)break;p=f,f=p.parentNode}p=m}t=o===-1||l===-1?null:{start:o,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(Wh={focusedElem:n,selectionRange:t},nc=!1,Oe=e;Oe!==null;)if(e=Oe,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,Oe=n;else for(;Oe!==null;){e=Oe;try{var g=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(g!==null){var M=g.memoizedProps,x=g.memoizedState,c=e.stateNode,v=c.getSnapshotBeforeUpdate(e.elementType===e.type?M:Oi(e.type,M),x);c.__reactInternalSnapshotBeforeUpdate=v}break;case 3:var h=e.stateNode.containerInfo;h.nodeType===1?h.textContent="":h.nodeType===9&&h.documentElement&&h.removeChild(h.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Me(163))}}catch(_){Gt(e,e.return,_)}if(n=e.sibling,n!==null){n.return=e.return,Oe=n;break}Oe=e.return}return g=Nm,Nm=!1,g}function Bo(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&ad(e,t,s)}r=r.next}while(r!==i)}}function Vc(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function od(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function dx(n){var e=n.alternate;e!==null&&(n.alternate=null,dx(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[tr],delete e[il],delete e[$h],delete e[SM],delete e[wM])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function px(n){return n.tag===5||n.tag===3||n.tag===4}function Um(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||px(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function ld(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=sc));else if(i!==4&&(n=n.child,n!==null))for(ld(n,e,t),n=n.sibling;n!==null;)ld(n,e,t),n=n.sibling}function ud(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(ud(n,e,t),n=n.sibling;n!==null;)ud(n,e,t),n=n.sibling}var dn=null,ki=!1;function Pr(n,e,t){for(t=t.child;t!==null;)mx(n,e,t),t=t.sibling}function mx(n,e,t){if(ir&&typeof ir.onCommitFiberUnmount=="function")try{ir.onCommitFiberUnmount(Uc,t)}catch{}switch(t.tag){case 5:Rn||xa(t,e);case 6:var i=dn,r=ki;dn=null,Pr(n,e,t),dn=i,ki=r,dn!==null&&(ki?(n=dn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):dn.removeChild(t.stateNode));break;case 18:dn!==null&&(ki?(n=dn,t=t.stateNode,n.nodeType===8?Sf(n.parentNode,t):n.nodeType===1&&Sf(n,t),Jo(n)):Sf(dn,t.stateNode));break;case 4:i=dn,r=ki,dn=t.stateNode.containerInfo,ki=!0,Pr(n,e,t),dn=i,ki=r;break;case 0:case 11:case 14:case 15:if(!Rn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,a=s.destroy;s=s.tag,a!==void 0&&(s&2||s&4)&&ad(t,e,a),r=r.next}while(r!==i)}Pr(n,e,t);break;case 1:if(!Rn&&(xa(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(o){Gt(t,e,o)}Pr(n,e,t);break;case 21:Pr(n,e,t);break;case 22:t.mode&1?(Rn=(i=Rn)||t.memoizedState!==null,Pr(n,e,t),Rn=i):Pr(n,e,t);break;default:Pr(n,e,t)}}function Fm(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new kM),e.forEach(function(i){var r=KM.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function Di(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 5:dn=o.stateNode,ki=!1;break e;case 3:dn=o.stateNode.containerInfo,ki=!0;break e;case 4:dn=o.stateNode.containerInfo,ki=!0;break e}o=o.return}if(dn===null)throw Error(Me(160));mx(s,a,r),dn=null,ki=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){Gt(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)gx(e,n),e=e.sibling}function gx(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Di(e,n),Zi(n),i&4){try{Bo(3,n,n.return),Vc(3,n)}catch(M){Gt(n,n.return,M)}try{Bo(5,n,n.return)}catch(M){Gt(n,n.return,M)}}break;case 1:Di(e,n),Zi(n),i&512&&t!==null&&xa(t,t.return);break;case 5:if(Di(e,n),Zi(n),i&512&&t!==null&&xa(t,t.return),n.flags&32){var r=n.stateNode;try{qo(r,"")}catch(M){Gt(n,n.return,M)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,a=t!==null?t.memoizedProps:s,o=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{o==="input"&&s.type==="radio"&&s.name!=null&&zv(r,s),Dh(o,a);var u=Dh(o,s);for(a=0;a<l.length;a+=2){var d=l[a],p=l[a+1];d==="style"?Vv(r,p):d==="dangerouslySetInnerHTML"?Hv(r,p):d==="children"?qo(r,p):hp(r,d,p,u)}switch(o){case"input":Rh(r,s);break;case"textarea":kv(r,s);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var m=s.value;m!=null?Ea(r,!!s.multiple,m,!1):f!==!!s.multiple&&(s.defaultValue!=null?Ea(r,!!s.multiple,s.defaultValue,!0):Ea(r,!!s.multiple,s.multiple?[]:"",!1))}r[il]=s}catch(M){Gt(n,n.return,M)}}break;case 6:if(Di(e,n),Zi(n),i&4){if(n.stateNode===null)throw Error(Me(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(M){Gt(n,n.return,M)}}break;case 3:if(Di(e,n),Zi(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{Jo(e.containerInfo)}catch(M){Gt(n,n.return,M)}break;case 4:Di(e,n),Zi(n);break;case 13:Di(e,n),Zi(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Xp=Xt())),i&4&&Fm(n);break;case 22:if(d=t!==null&&t.memoizedState!==null,n.mode&1?(Rn=(u=Rn)||d,Di(e,n),Rn=u):Di(e,n),Zi(n),i&8192){if(u=n.memoizedState!==null,(n.stateNode.isHidden=u)&&!d&&n.mode&1)for(Oe=n,d=n.child;d!==null;){for(p=Oe=d;Oe!==null;){switch(f=Oe,m=f.child,f.tag){case 0:case 11:case 14:case 15:Bo(4,f,f.return);break;case 1:xa(f,f.return);var g=f.stateNode;if(typeof g.componentWillUnmount=="function"){i=f,t=f.return;try{e=i,g.props=e.memoizedProps,g.state=e.memoizedState,g.componentWillUnmount()}catch(M){Gt(i,t,M)}}break;case 5:xa(f,f.return);break;case 22:if(f.memoizedState!==null){zm(p);continue}}m!==null?(m.return=f,Oe=m):zm(p)}d=d.sibling}e:for(d=null,p=n;;){if(p.tag===5){if(d===null){d=p;try{r=p.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(o=p.stateNode,l=p.memoizedProps.style,a=l!=null&&l.hasOwnProperty("display")?l.display:null,o.style.display=Gv("display",a))}catch(M){Gt(n,n.return,M)}}}else if(p.tag===6){if(d===null)try{p.stateNode.nodeValue=u?"":p.memoizedProps}catch(M){Gt(n,n.return,M)}}else if((p.tag!==22&&p.tag!==23||p.memoizedState===null||p===n)&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===n)break e;for(;p.sibling===null;){if(p.return===null||p.return===n)break e;d===p&&(d=null),p=p.return}d===p&&(d=null),p.sibling.return=p.return,p=p.sibling}}break;case 19:Di(e,n),Zi(n),i&4&&Fm(n);break;case 21:break;default:Di(e,n),Zi(n)}}function Zi(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(px(t)){var i=t;break e}t=t.return}throw Error(Me(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(qo(r,""),i.flags&=-33);var s=Um(n);ud(n,s,r);break;case 3:case 4:var a=i.stateNode.containerInfo,o=Um(n);ld(n,o,a);break;default:throw Error(Me(161))}}catch(l){Gt(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function HM(n,e,t){Oe=n,vx(n)}function vx(n,e,t){for(var i=(n.mode&1)!==0;Oe!==null;){var r=Oe,s=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||Hl;if(!a){var o=r.alternate,l=o!==null&&o.memoizedState!==null||Rn;o=Hl;var u=Rn;if(Hl=a,(Rn=l)&&!u)for(Oe=r;Oe!==null;)a=Oe,l=a.child,a.tag===22&&a.memoizedState!==null?km(r):l!==null?(l.return=a,Oe=l):km(r);for(;s!==null;)Oe=s,vx(s),s=s.sibling;Oe=r,Hl=o,Rn=u}Om(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Oe=s):Om(n)}}function Om(n){for(;Oe!==null;){var e=Oe;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Rn||Vc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Rn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:Oi(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Mm(e,s,i);break;case 3:var a=e.updateQueue;if(a!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}Mm(e,a,t)}break;case 5:var o=e.stateNode;if(t===null&&e.flags&4){t=o;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var d=u.memoizedState;if(d!==null){var p=d.dehydrated;p!==null&&Jo(p)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Me(163))}Rn||e.flags&512&&od(e)}catch(f){Gt(e,e.return,f)}}if(e===n){Oe=null;break}if(t=e.sibling,t!==null){t.return=e.return,Oe=t;break}Oe=e.return}}function zm(n){for(;Oe!==null;){var e=Oe;if(e===n){Oe=null;break}var t=e.sibling;if(t!==null){t.return=e.return,Oe=t;break}Oe=e.return}}function km(n){for(;Oe!==null;){var e=Oe;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{Vc(4,e)}catch(l){Gt(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Gt(e,r,l)}}var s=e.return;try{od(e)}catch(l){Gt(e,s,l)}break;case 5:var a=e.return;try{od(e)}catch(l){Gt(e,a,l)}}}catch(l){Gt(e,e.return,l)}if(e===n){Oe=null;break}var o=e.sibling;if(o!==null){o.return=e.return,Oe=o;break}Oe=e.return}}var GM=Math.ceil,gc=Rr.ReactCurrentDispatcher,Vp=Rr.ReactCurrentOwner,Ai=Rr.ReactCurrentBatchConfig,dt=0,cn=null,Jt=null,vn=0,ri=0,ya=as(0),tn=0,ul=null,Is=0,Wc=0,Wp=0,Ho=null,$n=null,Xp=0,Ba=1/0,gr=null,vc=!1,cd=null,Jr=null,Gl=!1,Wr=null,_c=0,Go=0,fd=null,ku=-1,Bu=0;function kn(){return dt&6?Xt():ku!==-1?ku:ku=Xt()}function jr(n){return n.mode&1?dt&2&&vn!==0?vn&-vn:TM.transition!==null?(Bu===0&&(Bu=t_()),Bu):(n=yt,n!==0||(n=window.event,n=n===void 0?16:l_(n.type)),n):1}function Xi(n,e,t,i){if(50<Go)throw Go=0,fd=null,Error(Me(185));yl(n,t,i),(!(dt&2)||n!==cn)&&(n===cn&&(!(dt&2)&&(Wc|=t),tn===4&&Hr(n,vn)),Jn(n,i),t===1&&dt===0&&!(e.mode&1)&&(Ba=Xt()+500,Bc&&os()))}function Jn(n,e){var t=n.callbackNode;Ty(n,e);var i=tc(n,n===cn?vn:0);if(i===0)t!==null&&q0(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&q0(t),e===1)n.tag===0?EM(Bm.bind(null,n)):A_(Bm.bind(null,n)),yM(function(){!(dt&6)&&os()}),t=null;else{switch(n_(i)){case 1:t=vp;break;case 4:t=jv;break;case 16:t=ec;break;case 536870912:t=e_;break;default:t=ec}t=Tx(t,_x.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function _x(n,e){if(ku=-1,Bu=0,dt&6)throw Error(Me(327));var t=n.callbackNode;if(Ca()&&n.callbackNode!==t)return null;var i=tc(n,n===cn?vn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=xc(n,i);else{e=i;var r=dt;dt|=2;var s=yx();(cn!==n||vn!==e)&&(gr=null,Ba=Xt()+500,Es(n,e));do try{XM();break}catch(o){xx(n,o)}while(!0);Pp(),gc.current=s,dt=r,Jt!==null?e=0:(cn=null,vn=0,e=tn)}if(e!==0){if(e===2&&(r=zh(n),r!==0&&(i=r,e=hd(n,r))),e===1)throw t=ul,Es(n,0),Hr(n,i),Jn(n,Xt()),t;if(e===6)Hr(n,i);else{if(r=n.current.alternate,!(i&30)&&!VM(r)&&(e=xc(n,i),e===2&&(s=zh(n),s!==0&&(i=s,e=hd(n,s))),e===1))throw t=ul,Es(n,0),Hr(n,i),Jn(n,Xt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(Me(345));case 2:xs(n,$n,gr);break;case 3:if(Hr(n,i),(i&130023424)===i&&(e=Xp+500-Xt(),10<e)){if(tc(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){kn(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=Yh(xs.bind(null,n,$n,gr),e);break}xs(n,$n,gr);break;case 4:if(Hr(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var a=31-Wi(i);s=1<<a,a=e[a],a>r&&(r=a),i&=~s}if(i=r,i=Xt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*GM(i/1960))-i,10<i){n.timeoutHandle=Yh(xs.bind(null,n,$n,gr),i);break}xs(n,$n,gr);break;case 5:xs(n,$n,gr);break;default:throw Error(Me(329))}}}return Jn(n,Xt()),n.callbackNode===t?_x.bind(null,n):null}function hd(n,e){var t=Ho;return n.current.memoizedState.isDehydrated&&(Es(n,e).flags|=256),n=xc(n,e),n!==2&&(e=$n,$n=t,e!==null&&dd(e)),n}function dd(n){$n===null?$n=n:$n.push.apply($n,n)}function VM(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Yi(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Hr(n,e){for(e&=~Wp,e&=~Wc,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Wi(e),i=1<<t;n[t]=-1,e&=~i}}function Bm(n){if(dt&6)throw Error(Me(327));Ca();var e=tc(n,0);if(!(e&1))return Jn(n,Xt()),null;var t=xc(n,e);if(n.tag!==0&&t===2){var i=zh(n);i!==0&&(e=i,t=hd(n,i))}if(t===1)throw t=ul,Es(n,0),Hr(n,e),Jn(n,Xt()),t;if(t===6)throw Error(Me(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,xs(n,$n,gr),Jn(n,Xt()),null}function Yp(n,e){var t=dt;dt|=1;try{return n(e)}finally{dt=t,dt===0&&(Ba=Xt()+500,Bc&&os())}}function Ds(n){Wr!==null&&Wr.tag===0&&!(dt&6)&&Ca();var e=dt;dt|=1;var t=Ai.transition,i=yt;try{if(Ai.transition=null,yt=1,n)return n()}finally{yt=i,Ai.transition=t,dt=e,!(dt&6)&&os()}}function $p(){ri=ya.current,It(ya)}function Es(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,xM(t)),Jt!==null)for(t=Jt.return;t!==null;){var i=t;switch(Ap(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&ac();break;case 3:za(),It(Zn),It(Ln),Fp();break;case 5:Up(i);break;case 4:za();break;case 13:It(zt);break;case 19:It(zt);break;case 10:Lp(i.type._context);break;case 22:case 23:$p()}t=t.return}if(cn=n,Jt=n=es(n.current,null),vn=ri=e,tn=0,ul=null,Wp=Wc=Is=0,$n=Ho=null,Ms!==null){for(e=0;e<Ms.length;e++)if(t=Ms[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var a=s.next;s.next=r,i.next=a}t.pending=i}Ms=null}return n}function xx(n,e){do{var t=Jt;try{if(Pp(),Fu.current=mc,pc){for(var i=Bt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}pc=!1}if(Ls=0,ln=jt=Bt=null,ko=!1,al=0,Vp.current=null,t===null||t.return===null){tn=1,ul=e,Jt=null;break}e:{var s=n,a=t.return,o=t,l=e;if(e=vn,o.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,d=o,p=d.tag;if(!(d.mode&1)&&(p===0||p===11||p===15)){var f=d.alternate;f?(d.updateQueue=f.updateQueue,d.memoizedState=f.memoizedState,d.lanes=f.lanes):(d.updateQueue=null,d.memoizedState=null)}var m=Am(a);if(m!==null){m.flags&=-257,Rm(m,a,o,s,e),m.mode&1&&bm(s,u,e),e=m,l=u;var g=e.updateQueue;if(g===null){var M=new Set;M.add(l),e.updateQueue=M}else g.add(l);break e}else{if(!(e&1)){bm(s,u,e),qp();break e}l=Error(Me(426))}}else if(Ft&&o.mode&1){var x=Am(a);if(x!==null){!(x.flags&65536)&&(x.flags|=256),Rm(x,a,o,s,e),Rp(ka(l,o));break e}}s=l=ka(l,o),tn!==4&&(tn=2),Ho===null?Ho=[s]:Ho.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var c=nx(s,l,e);ym(s,c);break e;case 1:o=l;var v=s.type,h=s.stateNode;if(!(s.flags&128)&&(typeof v.getDerivedStateFromError=="function"||h!==null&&typeof h.componentDidCatch=="function"&&(Jr===null||!Jr.has(h)))){s.flags|=65536,e&=-e,s.lanes|=e;var _=ix(s,o,e);ym(s,_);break e}}s=s.return}while(s!==null)}Sx(t)}catch(E){e=E,Jt===t&&t!==null&&(Jt=t=t.return);continue}break}while(!0)}function yx(){var n=gc.current;return gc.current=mc,n===null?mc:n}function qp(){(tn===0||tn===3||tn===2)&&(tn=4),cn===null||!(Is&268435455)&&!(Wc&268435455)||Hr(cn,vn)}function xc(n,e){var t=dt;dt|=2;var i=yx();(cn!==n||vn!==e)&&(gr=null,Es(n,e));do try{WM();break}catch(r){xx(n,r)}while(!0);if(Pp(),dt=t,gc.current=i,Jt!==null)throw Error(Me(261));return cn=null,vn=0,tn}function WM(){for(;Jt!==null;)Mx(Jt)}function XM(){for(;Jt!==null&&!gy();)Mx(Jt)}function Mx(n){var e=Ex(n.alternate,n,ri);n.memoizedProps=n.pendingProps,e===null?Sx(n):Jt=e,Vp.current=null}function Sx(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=zM(t,e),t!==null){t.flags&=32767,Jt=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{tn=6,Jt=null;return}}else if(t=OM(t,e,ri),t!==null){Jt=t;return}if(e=e.sibling,e!==null){Jt=e;return}Jt=e=n}while(e!==null);tn===0&&(tn=5)}function xs(n,e,t){var i=yt,r=Ai.transition;try{Ai.transition=null,yt=1,YM(n,e,t,i)}finally{Ai.transition=r,yt=i}return null}function YM(n,e,t,i){do Ca();while(Wr!==null);if(dt&6)throw Error(Me(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(Me(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(by(n,s),n===cn&&(Jt=cn=null,vn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Gl||(Gl=!0,Tx(ec,function(){return Ca(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=Ai.transition,Ai.transition=null;var a=yt;yt=1;var o=dt;dt|=4,Vp.current=null,BM(n,t),gx(t,n),hM(Wh),nc=!!Vh,Wh=Vh=null,n.current=t,HM(t),vy(),dt=o,yt=a,Ai.transition=s}else n.current=t;if(Gl&&(Gl=!1,Wr=n,_c=r),s=n.pendingLanes,s===0&&(Jr=null),yy(t.stateNode),Jn(n,Xt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(vc)throw vc=!1,n=cd,cd=null,n;return _c&1&&n.tag!==0&&Ca(),s=n.pendingLanes,s&1?n===fd?Go++:(Go=0,fd=n):Go=0,os(),null}function Ca(){if(Wr!==null){var n=n_(_c),e=Ai.transition,t=yt;try{if(Ai.transition=null,yt=16>n?16:n,Wr===null)var i=!1;else{if(n=Wr,Wr=null,_c=0,dt&6)throw Error(Me(331));var r=dt;for(dt|=4,Oe=n.current;Oe!==null;){var s=Oe,a=s.child;if(Oe.flags&16){var o=s.deletions;if(o!==null){for(var l=0;l<o.length;l++){var u=o[l];for(Oe=u;Oe!==null;){var d=Oe;switch(d.tag){case 0:case 11:case 15:Bo(8,d,s)}var p=d.child;if(p!==null)p.return=d,Oe=p;else for(;Oe!==null;){d=Oe;var f=d.sibling,m=d.return;if(dx(d),d===u){Oe=null;break}if(f!==null){f.return=m,Oe=f;break}Oe=m}}}var g=s.alternate;if(g!==null){var M=g.child;if(M!==null){g.child=null;do{var x=M.sibling;M.sibling=null,M=x}while(M!==null)}}Oe=s}}if(s.subtreeFlags&2064&&a!==null)a.return=s,Oe=a;else e:for(;Oe!==null;){if(s=Oe,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Bo(9,s,s.return)}var c=s.sibling;if(c!==null){c.return=s.return,Oe=c;break e}Oe=s.return}}var v=n.current;for(Oe=v;Oe!==null;){a=Oe;var h=a.child;if(a.subtreeFlags&2064&&h!==null)h.return=a,Oe=h;else e:for(a=v;Oe!==null;){if(o=Oe,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:Vc(9,o)}}catch(E){Gt(o,o.return,E)}if(o===a){Oe=null;break e}var _=o.sibling;if(_!==null){_.return=o.return,Oe=_;break e}Oe=o.return}}if(dt=r,os(),ir&&typeof ir.onPostCommitFiberRoot=="function")try{ir.onPostCommitFiberRoot(Uc,n)}catch{}i=!0}return i}finally{yt=t,Ai.transition=e}}return!1}function Hm(n,e,t){e=ka(t,e),e=nx(n,e,1),n=Qr(n,e,1),e=kn(),n!==null&&(yl(n,1,e),Jn(n,e))}function Gt(n,e,t){if(n.tag===3)Hm(n,n,t);else for(;e!==null;){if(e.tag===3){Hm(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Jr===null||!Jr.has(i))){n=ka(t,n),n=ix(e,n,1),e=Qr(e,n,1),n=kn(),e!==null&&(yl(e,1,n),Jn(e,n));break}}e=e.return}}function $M(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=kn(),n.pingedLanes|=n.suspendedLanes&t,cn===n&&(vn&t)===t&&(tn===4||tn===3&&(vn&130023424)===vn&&500>Xt()-Xp?Es(n,0):Wp|=t),Jn(n,e)}function wx(n,e){e===0&&(n.mode&1?(e=Il,Il<<=1,!(Il&130023424)&&(Il=4194304)):e=1);var t=kn();n=br(n,e),n!==null&&(yl(n,e,t),Jn(n,t))}function qM(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),wx(n,t)}function KM(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(Me(314))}i!==null&&i.delete(e),wx(n,t)}var Ex;Ex=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||Zn.current)qn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return qn=!1,FM(n,e,t);qn=!!(n.flags&131072)}else qn=!1,Ft&&e.flags&1048576&&R_(e,uc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;zu(n,e),n=e.pendingProps;var r=Ua(e,Ln.current);Ra(e,t),r=zp(null,e,i,n,r,t);var s=kp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Qn(i)?(s=!0,oc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Dp(e),r.updater=Gc,e.stateNode=r,r._reactInternals=e,jh(e,i,n,t),e=nd(null,e,i,!0,s,t)):(e.tag=0,Ft&&s&&bp(e),On(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(zu(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=QM(i),n=Oi(i,n),r){case 0:e=td(null,e,i,n,t);break e;case 1:e=Lm(null,e,i,n,t);break e;case 11:e=Cm(null,e,i,n,t);break e;case 14:e=Pm(null,e,i,Oi(i.type,n),t);break e}throw Error(Me(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Oi(i,r),td(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Oi(i,r),Lm(n,e,i,r,t);case 3:e:{if(ox(e),n===null)throw Error(Me(387));i=e.pendingProps,s=e.memoizedState,r=s.element,N_(n,e),hc(e,i,null,t);var a=e.memoizedState;if(i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=ka(Error(Me(423)),e),e=Im(n,e,i,t,r);break e}else if(i!==r){r=ka(Error(Me(424)),e),e=Im(n,e,i,t,r);break e}else for(fi=Zr(e.stateNode.containerInfo.firstChild),pi=e,Ft=!0,Bi=null,t=I_(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Fa(),i===r){e=Ar(n,e,t);break e}On(n,e,i,t)}e=e.child}return e;case 5:return U_(e),n===null&&Zh(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,a=r.children,Xh(i,r)?a=null:s!==null&&Xh(i,s)&&(e.flags|=32),ax(n,e),On(n,e,a,t),e.child;case 6:return n===null&&Zh(e),null;case 13:return lx(n,e,t);case 4:return Np(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=Oa(e,null,i,t):On(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Oi(i,r),Cm(n,e,i,r,t);case 7:return On(n,e,e.pendingProps,t),e.child;case 8:return On(n,e,e.pendingProps.children,t),e.child;case 12:return On(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,a=r.value,At(cc,i._currentValue),i._currentValue=a,s!==null)if(Yi(s.value,a)){if(s.children===r.children&&!Zn.current){e=Ar(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var o=s.dependencies;if(o!==null){a=s.child;for(var l=o.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Mr(-1,t&-t),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var d=u.pending;d===null?l.next=l:(l.next=d.next,d.next=l),u.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),Qh(s.return,t,e),o.lanes|=t;break}l=l.next}}else if(s.tag===10)a=s.type===e.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(Me(341));a.lanes|=t,o=a.alternate,o!==null&&(o.lanes|=t),Qh(a,t,e),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}On(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Ra(e,t),r=Ri(r),i=i(r),e.flags|=1,On(n,e,i,t),e.child;case 14:return i=e.type,r=Oi(i,e.pendingProps),r=Oi(i.type,r),Pm(n,e,i,r,t);case 15:return rx(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Oi(i,r),zu(n,e),e.tag=1,Qn(i)?(n=!0,oc(e)):n=!1,Ra(e,t),tx(e,i,r),jh(e,i,r,t),nd(null,e,i,!0,n,t);case 19:return ux(n,e,t);case 22:return sx(n,e,t)}throw Error(Me(156,e.tag))};function Tx(n,e){return Jv(n,e)}function ZM(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function bi(n,e,t,i){return new ZM(n,e,t,i)}function Kp(n){return n=n.prototype,!(!n||!n.isReactComponent)}function QM(n){if(typeof n=="function")return Kp(n)?1:0;if(n!=null){if(n=n.$$typeof,n===pp)return 11;if(n===mp)return 14}return 2}function es(n,e){var t=n.alternate;return t===null?(t=bi(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function Hu(n,e,t,i,r,s){var a=2;if(i=n,typeof n=="function")Kp(n)&&(a=1);else if(typeof n=="string")a=5;else e:switch(n){case ca:return Ts(t.children,r,s,e);case dp:a=8,r|=8;break;case wh:return n=bi(12,t,e,r|2),n.elementType=wh,n.lanes=s,n;case Eh:return n=bi(13,t,e,r),n.elementType=Eh,n.lanes=s,n;case Th:return n=bi(19,t,e,r),n.elementType=Th,n.lanes=s,n;case Uv:return Xc(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case Dv:a=10;break e;case Nv:a=9;break e;case pp:a=11;break e;case mp:a=14;break e;case Or:a=16,i=null;break e}throw Error(Me(130,n==null?n:typeof n,""))}return e=bi(a,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function Ts(n,e,t,i){return n=bi(7,n,i,e),n.lanes=t,n}function Xc(n,e,t,i){return n=bi(22,n,i,e),n.elementType=Uv,n.lanes=t,n.stateNode={isHidden:!1},n}function Pf(n,e,t){return n=bi(6,n,null,e),n.lanes=t,n}function Lf(n,e,t){return e=bi(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function JM(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ff(0),this.expirationTimes=ff(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ff(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Zp(n,e,t,i,r,s,a,o,l){return n=new JM(n,e,t,o,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=bi(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Dp(s),n}function jM(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ua,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function bx(n){if(!n)return ns;n=n._reactInternals;e:{if(Os(n)!==n||n.tag!==1)throw Error(Me(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Qn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(Me(171))}if(n.tag===1){var t=n.type;if(Qn(t))return b_(n,t,e)}return e}function Ax(n,e,t,i,r,s,a,o,l){return n=Zp(t,i,!0,n,r,s,a,o,l),n.context=bx(null),t=n.current,i=kn(),r=jr(t),s=Mr(i,r),s.callback=e??null,Qr(t,s,r),n.current.lanes=r,yl(n,r,i),Jn(n,i),n}function Yc(n,e,t,i){var r=e.current,s=kn(),a=jr(r);return t=bx(t),e.context===null?e.context=t:e.pendingContext=t,e=Mr(s,a),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=Qr(r,e,a),n!==null&&(Xi(n,r,a,s),Uu(n,r,a)),a}function yc(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Gm(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function Qp(n,e){Gm(n,e),(n=n.alternate)&&Gm(n,e)}function eS(){return null}var Rx=typeof reportError=="function"?reportError:function(n){console.error(n)};function Jp(n){this._internalRoot=n}$c.prototype.render=Jp.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(Me(409));Yc(n,e,null,null)};$c.prototype.unmount=Jp.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;Ds(function(){Yc(null,n,null,null)}),e[Tr]=null}};function $c(n){this._internalRoot=n}$c.prototype.unstable_scheduleHydration=function(n){if(n){var e=s_();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Br.length&&e!==0&&e<Br[t].priority;t++);Br.splice(t,0,n),t===0&&o_(n)}};function jp(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function qc(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Vm(){}function tS(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=yc(a);s.call(u)}}var a=Ax(e,i,n,0,null,!1,!1,"",Vm);return n._reactRootContainer=a,n[Tr]=a.current,tl(n.nodeType===8?n.parentNode:n),Ds(),a}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var o=i;i=function(){var u=yc(l);o.call(u)}}var l=Zp(n,0,!1,null,null,!1,!1,"",Vm);return n._reactRootContainer=l,n[Tr]=l.current,tl(n.nodeType===8?n.parentNode:n),Ds(function(){Yc(e,l,t,i)}),l}function Kc(n,e,t,i,r){var s=t._reactRootContainer;if(s){var a=s;if(typeof r=="function"){var o=r;r=function(){var l=yc(a);o.call(l)}}Yc(e,a,n,r)}else a=tS(t,e,n,r,i);return yc(a)}i_=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=Ro(e.pendingLanes);t!==0&&(_p(e,t|1),Jn(e,Xt()),!(dt&6)&&(Ba=Xt()+500,os()))}break;case 13:Ds(function(){var i=br(n,1);if(i!==null){var r=kn();Xi(i,n,1,r)}}),Qp(n,1)}};xp=function(n){if(n.tag===13){var e=br(n,134217728);if(e!==null){var t=kn();Xi(e,n,134217728,t)}Qp(n,134217728)}};r_=function(n){if(n.tag===13){var e=jr(n),t=br(n,e);if(t!==null){var i=kn();Xi(t,n,e,i)}Qp(n,e)}};s_=function(){return yt};a_=function(n,e){var t=yt;try{return yt=n,e()}finally{yt=t}};Uh=function(n,e,t){switch(e){case"input":if(Rh(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=kc(i);if(!r)throw Error(Me(90));Ov(i),Rh(i,r)}}}break;case"textarea":kv(n,t);break;case"select":e=t.value,e!=null&&Ea(n,!!t.multiple,e,!1)}};Yv=Yp;$v=Ds;var nS={usingClientEntryPoint:!1,Events:[Sl,pa,kc,Wv,Xv,Yp]},lo={findFiberByHostInstance:ys,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},iS={bundleType:lo.bundleType,version:lo.version,rendererPackageName:lo.rendererPackageName,rendererConfig:lo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Rr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Zv(n),n===null?null:n.stateNode},findFiberByHostInstance:lo.findFiberByHostInstance||eS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Vl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Vl.isDisabled&&Vl.supportsFiber)try{Uc=Vl.inject(iS),ir=Vl}catch{}}gi.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=nS;gi.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!jp(e))throw Error(Me(200));return jM(n,e,null,t)};gi.createRoot=function(n,e){if(!jp(n))throw Error(Me(299));var t=!1,i="",r=Rx;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Zp(n,1,!1,null,null,t,!1,i,r),n[Tr]=e.current,tl(n.nodeType===8?n.parentNode:n),new Jp(e)};gi.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(Me(188)):(n=Object.keys(n).join(","),Error(Me(268,n)));return n=Zv(e),n=n===null?null:n.stateNode,n};gi.flushSync=function(n){return Ds(n)};gi.hydrate=function(n,e,t){if(!qc(e))throw Error(Me(200));return Kc(null,n,e,!0,t)};gi.hydrateRoot=function(n,e,t){if(!jp(n))throw Error(Me(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",a=Rx;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(a=t.onRecoverableError)),e=Ax(e,null,n,1,t??null,r,!1,s,a),n[Tr]=e.current,tl(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new $c(e)};gi.render=function(n,e,t){if(!qc(e))throw Error(Me(200));return Kc(null,n,e,!1,t)};gi.unmountComponentAtNode=function(n){if(!qc(n))throw Error(Me(40));return n._reactRootContainer?(Ds(function(){Kc(null,null,n,!1,function(){n._reactRootContainer=null,n[Tr]=null})}),!0):!1};gi.unstable_batchedUpdates=Yp;gi.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!qc(t))throw Error(Me(200));if(n==null||n._reactInternals===void 0)throw Error(Me(38));return Kc(n,e,t,!1,i)};gi.version="18.3.1-next-f1338f8080-20240426";function Cx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Cx)}catch(n){console.error(n)}}Cx(),Cv.exports=gi;var rS=Cv.exports,Px,Wm=rS;Px=Wm.createRoot,Wm.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const e0="187",sS=0,Xm=1,aS=2,Gu=1,Lx=2,Po=3,Ns=0,Cn=1,li=2,bs=0,Pa=1,Bn=2,Ym=3,$m=4,oS=5,oa=100,lS=101,uS=102,cS=103,fS=104,hS=200,dS=201,pS=202,mS=203,Ix=204,Dx=205,gS=206,vS=207,_S=208,xS=209,yS=210,MS=211,SS=212,wS=213,ES=214,pd=0,md=1,gd=2,cl=3,vd=4,_d=5,xd=6,yd=7,Zc=0,TS=1,bS=2,Sr=0,t0=1,n0=2,i0=3,Qc=4,r0=5,s0=6,a0=7,Nx=300,Ha=301,fl=302,If=303,Df=304,hl=1e3,yr=1001,Md=1002,mn=1003,AS=1004,Wl=1005,Kn=1006,Nf=1007,Xr=1008,ui=1009,Ux=1010,Fx=1011,dl=1012,o0=1013,ar=1014,Hi=1015,Hn=1016,l0=1017,u0=1018,Ga=1020,Ox=35902,zx=35899,kx=1021,Bx=1022,nr=1023,is=1026,Yr=1027,c0=1028,f0=1029,Us=1030,h0=1031,d0=1033,Vu=33776,Wu=33777,Xu=33778,Yu=33779,Sd=35840,wd=35841,Ed=35842,Td=35843,bd=36196,Ad=37492,Rd=37496,Cd=37488,Pd=37489,Mc=37490,Ld=37491,Id=37808,Dd=37809,Nd=37810,Ud=37811,Fd=37812,Od=37813,zd=37814,kd=37815,Bd=37816,Hd=37817,Gd=37818,Vd=37819,Wd=37820,Xd=37821,Yd=36492,$d=36494,qd=36495,Kd=36283,Zd=36284,Sc=36285,Qd=36286,RS=3200,Va=0,CS=1,Gr="",ai="srgb",wc="srgb-linear",Ec="linear",vt="srgb",Uf=7680,PS=519,LS=512,IS=513,DS=514,Hx=515,NS=516,US=517,Gx=518,Vx=519,Wx=35044,Ff=35048,qm="300 es",Gi=2e3,pl=2001;function FS(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Tc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function OS(){const n=Tc("canvas");return n.style.display="block",n}const Km={};function bc(...n){const e="THREE."+n.shift();console.log(e,...n)}function Xx(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function $e(...n){n=Xx(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function pt(...n){n=Xx(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function $u(...n){const e=n.join(" ");e in Km||(Km[e]=!0,$e(...n))}function zS(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const kS={[pd]:pd,[gd]:xd,[vd]:vd,[cl]:_d,[md]:md,[xd]:gd,[yd]:yd,[_d]:cl};class zs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Of=Math.PI/180,Jd=180/Math.PI;function ks(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]).toLowerCase()}function lt(n,e,t){return Math.max(e,Math.min(t,n))}function BS(n,e){return(n%e+e)%e}function zf(n,e,t){return(1-t)*n+t*e}function HS(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Jc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yx(n,e){if(e.constructor===Float32Array)return n;const t=Jc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function $x(n,e){if(e.constructor===Float32Array)return n;const t=Jc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const T0=class T0{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};T0.prototype.isVector2=!0;let Ge=T0;class ls{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],u=i[r+1],d=i[r+2],p=i[r+3],f=s[a+0],m=s[a+1],g=s[a+2],M=s[a+3];if(p!==M||l!==f||u!==m||d!==g){let x=l*f+u*m+d*g+p*M;x<0&&(f=-f,m=-m,g=-g,M=-M,x=-x);let c=1-o;if(x<.9995){const v=Math.acos(x),h=Math.sin(v);c=Math.sin(c*v)/h,o=Math.sin(o*v)/h,l=l*c+f*o,u=u*c+m*o,d=d*c+g*o,p=p*c+M*o}else{l=l*c+f*o,u=u*c+m*o,d=d*c+g*o,p=p*c+M*o;const v=1/Math.sqrt(l*l+u*u+d*d+p*p);l*=v,u*=v,d*=v,p*=v}}e[t]=l,e[t+1]=u,e[t+2]=d,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],l=i[r+1],u=i[r+2],d=i[r+3],p=s[a],f=s[a+1],m=s[a+2],g=s[a+3];return e[t]=o*g+d*p+l*m-u*f,e[t+1]=l*g+d*f+u*p-o*m,e[t+2]=u*g+d*m+o*f-l*p,e[t+3]=d*g-o*p-l*f-u*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,u=o(i/2),d=o(r/2),p=o(s/2),f=l(i/2),m=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=f*d*p+u*m*g,this._y=u*m*p-f*d*g,this._z=u*d*g+f*m*p,this._w=u*d*p-f*m*g;break;case"YXZ":this._x=f*d*p+u*m*g,this._y=u*m*p-f*d*g,this._z=u*d*g-f*m*p,this._w=u*d*p+f*m*g;break;case"ZXY":this._x=f*d*p-u*m*g,this._y=u*m*p+f*d*g,this._z=u*d*g+f*m*p,this._w=u*d*p-f*m*g;break;case"ZYX":this._x=f*d*p-u*m*g,this._y=u*m*p+f*d*g,this._z=u*d*g-f*m*p,this._w=u*d*p+f*m*g;break;case"YZX":this._x=f*d*p+u*m*g,this._y=u*m*p+f*d*g,this._z=u*d*g-f*m*p,this._w=u*d*p-f*m*g;break;case"XZY":this._x=f*d*p-u*m*g,this._y=u*m*p-f*d*g,this._z=u*d*g+f*m*p,this._w=u*d*p+f*m*g;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],u=t[2],d=t[6],p=t[10],f=i+o+p;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(d-l)*m,this._y=(s-u)*m,this._z=(a-r)*m}else if(i>o&&i>p){const m=2*Math.sqrt(1+i-o-p);this._w=(d-l)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+u)/m}else if(o>p){const m=2*Math.sqrt(1+o-i-p);this._w=(s-u)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(l+d)/m}else{const m=2*Math.sqrt(1+p-i-o);this._w=(a-r)/m,this._x=(s+u)/m,this._y=(l+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,u=t._z,d=t._w;return this._x=i*d+a*o+r*u-s*l,this._y=r*d+a*l+s*o-i*u,this._z=s*d+a*u+i*l-r*o,this._w=a*d-i*o-r*l-s*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const u=Math.acos(o),d=Math.sin(u);l=Math.sin(l*u)/d,t=Math.sin(t*u)/d,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const b0=class b0{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zm.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,u=2*(a*r-o*i),d=2*(o*t-s*r),p=2*(s*i-a*t);return this.x=t+l*u+a*p-o*d,this.y=i+l*d+o*u-s*p,this.z=r+l*p+s*d-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return kf.copy(this).projectOnVector(e),this.sub(kf)}reflect(e){return this.sub(kf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};b0.prototype.isVector3=!0;let $=b0;const kf=new $,Zm=new ls,A0=class A0{constructor(e,t,i,r,s,a,o,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,u)}set(e,t,i,r,s,a,o,l,u){const d=this.elements;return d[0]=e,d[1]=r,d[2]=o,d[3]=t,d[4]=s,d[5]=l,d[6]=i,d[7]=a,d[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],u=i[1],d=i[4],p=i[7],f=i[2],m=i[5],g=i[8],M=r[0],x=r[3],c=r[6],v=r[1],h=r[4],_=r[7],E=r[2],T=r[5],y=r[8];return s[0]=a*M+o*v+l*E,s[3]=a*x+o*h+l*T,s[6]=a*c+o*_+l*y,s[1]=u*M+d*v+p*E,s[4]=u*x+d*h+p*T,s[7]=u*c+d*_+p*y,s[2]=f*M+m*v+g*E,s[5]=f*x+m*h+g*T,s[8]=f*c+m*_+g*y,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],d=e[8];return t*a*d-t*o*u-i*s*d+i*o*l+r*s*u-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],d=e[8],p=d*a-o*u,f=o*l-d*s,m=u*s-a*l,g=t*p+i*f+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/g;return e[0]=p*M,e[1]=(r*u-d*i)*M,e[2]=(o*i-r*a)*M,e[3]=f*M,e[4]=(d*t-r*l)*M,e[5]=(r*s-o*t)*M,e[6]=m*M,e[7]=(i*l-u*t)*M,e[8]=(a*t-i*s)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*a+u*o)+a+e,-r*u,r*l,-r*(-u*a+l*o)+o+t,0,0,1),this}scale(e,t){return $u("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bf.makeScale(e,t)),this}rotate(e){return $u("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bf.makeRotation(-e)),this}translate(e,t){return $u("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};A0.prototype.isMatrix3=!0;let qe=A0;const Bf=new qe,Qm=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jm=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function GS(){const n={enabled:!0,workingColorSpace:wc,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===vt&&(r.r=wr(r.r),r.g=wr(r.g),r.b=wr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===vt&&(r.r=La(r.r),r.g=La(r.g),r.b=La(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Gr?Ec:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[wc]:{primaries:e,whitePoint:i,transfer:Ec,toXYZ:Qm,fromXYZ:Jm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ai},outputColorSpaceConfig:{drawingBufferColorSpace:ai}},[ai]:{primaries:e,whitePoint:i,transfer:vt,toXYZ:Qm,fromXYZ:Jm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ai}}}),n}const st=GS();function wr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function La(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Gs;class VS{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Gs===void 0&&(Gs=Tc("canvas")),Gs.width=e.width,Gs.height=e.height;const r=Gs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Gs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Tc("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=wr(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(wr(t[i]/255)*255):t[i]=wr(t[i]);return{data:t,width:e.width,height:e.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let WS=0;class p0{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:WS++}),this.uuid=ks(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Hf(r[a].image)):s.push(Hf(r[a]))}else s=Hf(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Hf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?VS.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}let XS=0;const Gf=new $;class Pn extends zs{constructor(e=Pn.DEFAULT_IMAGE,t=Pn.DEFAULT_MAPPING,i=yr,r=yr,s=Kn,a=Xr,o=nr,l=ui,u=Pn.DEFAULT_ANISOTROPY,d=Gr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:XS++}),this.uuid=ks(),this.name="",this.source=new p0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gf).x}get height(){return this.source.getSize(Gf).y}get depth(){return this.source.getSize(Gf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){$e(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){$e(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hl:e.x=e.x-Math.floor(e.x);break;case yr:e.x=e.x<0?0:1;break;case Md:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hl:e.y=e.y-Math.floor(e.y);break;case yr:e.y=e.y<0?0:1;break;case Md:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=Nx;Pn.DEFAULT_ANISOTROPY=1;const R0=class R0{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,u=l[0],d=l[4],p=l[8],f=l[1],m=l[5],g=l[9],M=l[2],x=l[6],c=l[10];if(Math.abs(d-f)<.01&&Math.abs(p-M)<.01&&Math.abs(g-x)<.01){if(Math.abs(d+f)<.1&&Math.abs(p+M)<.1&&Math.abs(g+x)<.1&&Math.abs(u+m+c-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const h=(u+1)/2,_=(m+1)/2,E=(c+1)/2,T=(d+f)/4,y=(p+M)/4,S=(g+x)/4;return h>_&&h>E?h<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(h),r=T/i,s=y/i):_>E?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=T/r,s=S/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=y/s,r=S/s),this.set(i,r,s,t),this}let v=Math.sqrt((x-g)*(x-g)+(p-M)*(p-M)+(f-d)*(f-d));return Math.abs(v)<.001&&(v=1),this.x=(x-g)/v,this.y=(p-M)/v,this.z=(f-d)/v,this.w=Math.acos((u+m+c-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};R0.prototype.isVector4=!0;let kt=R0;class YS extends zs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Pn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Kn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new p0(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Gn extends YS{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class qx extends Pn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=mn,this.minFilter=mn,this.wrapR=yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class $S extends Pn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=mn,this.minFilter=mn,this.wrapR=yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Dc=class Dc{constructor(e,t,i,r,s,a,o,l,u,d,p,f,m,g,M,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,u,d,p,f,m,g,M,x)}set(e,t,i,r,s,a,o,l,u,d,p,f,m,g,M,x){const c=this.elements;return c[0]=e,c[4]=t,c[8]=i,c[12]=r,c[1]=s,c[5]=a,c[9]=o,c[13]=l,c[2]=u,c[6]=d,c[10]=p,c[14]=f,c[3]=m,c[7]=g,c[11]=M,c[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Dc().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Vs.setFromMatrixColumn(e,0).length(),s=1/Vs.setFromMatrixColumn(e,1).length(),a=1/Vs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),u=Math.sin(r),d=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){const f=a*d,m=a*p,g=o*d,M=o*p;t[0]=l*d,t[4]=-l*p,t[8]=u,t[1]=m+g*u,t[5]=f-M*u,t[9]=-o*l,t[2]=M-f*u,t[6]=g+m*u,t[10]=a*l}else if(e.order==="YXZ"){const f=l*d,m=l*p,g=u*d,M=u*p;t[0]=f+M*o,t[4]=g*o-m,t[8]=a*u,t[1]=a*p,t[5]=a*d,t[9]=-o,t[2]=m*o-g,t[6]=M+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*d,m=l*p,g=u*d,M=u*p;t[0]=f-M*o,t[4]=-a*p,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*d,t[9]=M-f*o,t[2]=-a*u,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*d,m=a*p,g=o*d,M=o*p;t[0]=l*d,t[4]=g*u-m,t[8]=f*u+M,t[1]=l*p,t[5]=M*u+f,t[9]=m*u-g,t[2]=-u,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,m=a*u,g=o*l,M=o*u;t[0]=l*d,t[4]=M-f*p,t[8]=g*p+m,t[1]=p,t[5]=a*d,t[9]=-o*d,t[2]=-u*d,t[6]=m*p+g,t[10]=f-M*p}else if(e.order==="XZY"){const f=a*l,m=a*u,g=o*l,M=o*u;t[0]=l*d,t[4]=-p,t[8]=u*d,t[1]=f*p+M,t[5]=a*d,t[9]=m*p-g,t[2]=g*p-m,t[6]=o*d,t[10]=M*p+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qS,e,KS)}lookAt(e,t,i){const r=this.elements;return ni.subVectors(e,t),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),Lr.crossVectors(i,ni),Lr.lengthSq()===0&&(Math.abs(i.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),Lr.crossVectors(i,ni)),Lr.normalize(),Xl.crossVectors(ni,Lr),r[0]=Lr.x,r[4]=Xl.x,r[8]=ni.x,r[1]=Lr.y,r[5]=Xl.y,r[9]=ni.y,r[2]=Lr.z,r[6]=Xl.z,r[10]=ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],u=i[12],d=i[1],p=i[5],f=i[9],m=i[13],g=i[2],M=i[6],x=i[10],c=i[14],v=i[3],h=i[7],_=i[11],E=i[15],T=r[0],y=r[4],S=r[8],C=r[12],A=r[1],I=r[5],P=r[9],k=r[13],N=r[2],V=r[6],O=r[10],D=r[14],W=r[3],F=r[7],R=r[11],U=r[15];return s[0]=a*T+o*A+l*N+u*W,s[4]=a*y+o*I+l*V+u*F,s[8]=a*S+o*P+l*O+u*R,s[12]=a*C+o*k+l*D+u*U,s[1]=d*T+p*A+f*N+m*W,s[5]=d*y+p*I+f*V+m*F,s[9]=d*S+p*P+f*O+m*R,s[13]=d*C+p*k+f*D+m*U,s[2]=g*T+M*A+x*N+c*W,s[6]=g*y+M*I+x*V+c*F,s[10]=g*S+M*P+x*O+c*R,s[14]=g*C+M*k+x*D+c*U,s[3]=v*T+h*A+_*N+E*W,s[7]=v*y+h*I+_*V+E*F,s[11]=v*S+h*P+_*O+E*R,s[15]=v*C+h*k+_*D+E*U,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],u=e[13],d=e[2],p=e[6],f=e[10],m=e[14],g=e[3],M=e[7],x=e[11],c=e[15],v=l*m-u*f,h=o*m-u*p,_=o*f-l*p,E=a*m-u*d,T=a*f-l*d,y=a*p-o*d;return t*(M*v-x*h+c*_)-i*(g*v-x*E+c*T)+r*(g*h-M*E+c*y)-s*(g*_-M*T+x*y)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],u=e[6],d=e[10];return t*(a*d-o*u)-i*(s*d-o*l)+r*(s*u-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],d=e[8],p=e[9],f=e[10],m=e[11],g=e[12],M=e[13],x=e[14],c=e[15],v=t*o-i*a,h=t*l-r*a,_=t*u-s*a,E=i*l-r*o,T=i*u-s*o,y=r*u-s*l,S=d*M-p*g,C=d*x-f*g,A=d*c-m*g,I=p*x-f*M,P=p*c-m*M,k=f*c-m*x,N=v*k-h*P+_*I+E*A-T*C+y*S;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/N;return e[0]=(o*k-l*P+u*I)*V,e[1]=(r*P-i*k-s*I)*V,e[2]=(M*y-x*T+c*E)*V,e[3]=(f*T-p*y-m*E)*V,e[4]=(l*A-a*k-u*C)*V,e[5]=(t*k-r*A+s*C)*V,e[6]=(x*_-g*y-c*h)*V,e[7]=(d*y-f*_+m*h)*V,e[8]=(a*P-o*A+u*S)*V,e[9]=(i*A-t*P-s*S)*V,e[10]=(g*T-M*_+c*v)*V,e[11]=(p*_-d*T-m*v)*V,e[12]=(o*C-a*I-l*S)*V,e[13]=(t*I-i*C+r*S)*V,e[14]=(M*h-g*E-x*v)*V,e[15]=(d*E-p*h+f*v)*V,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,u=s*a,d=s*o;return this.set(u*a+i,u*o-r*l,u*l+r*o,0,u*o+r*l,d*o+i,d*l-r*a,0,u*l-r*o,d*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,u=s+s,d=a+a,p=o+o,f=s*u,m=s*d,g=s*p,M=a*d,x=a*p,c=o*p,v=l*u,h=l*d,_=l*p,E=i.x,T=i.y,y=i.z;return r[0]=(1-(M+c))*E,r[1]=(m+_)*E,r[2]=(g-h)*E,r[3]=0,r[4]=(m-_)*T,r[5]=(1-(f+c))*T,r[6]=(x+v)*T,r[7]=0,r[8]=(g+h)*y,r[9]=(x-v)*y,r[10]=(1-(f+M))*y,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=Vs.set(r[0],r[1],r[2]).length();const o=Vs.set(r[4],r[5],r[6]).length(),l=Vs.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Ni.copy(this);const u=1/a,d=1/o,p=1/l;return Ni.elements[0]*=u,Ni.elements[1]*=u,Ni.elements[2]*=u,Ni.elements[4]*=d,Ni.elements[5]*=d,Ni.elements[6]*=d,Ni.elements[8]*=p,Ni.elements[9]*=p,Ni.elements[10]*=p,t.setFromRotationMatrix(Ni),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=Gi,l=!1){const u=this.elements,d=2*s/(t-e),p=2*s/(i-r),f=(t+e)/(t-e),m=(i+r)/(i-r);let g,M;if(l)g=s/(a-s),M=a*s/(a-s);else if(o===Gi)g=-(a+s)/(a-s),M=-2*a*s/(a-s);else if(o===pl)g=-a/(a-s),M=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=d,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=p,u[9]=m,u[13]=0,u[2]=0,u[6]=0,u[10]=g,u[14]=M,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Gi,l=!1){const u=this.elements,d=2/(t-e),p=2/(i-r),f=-(t+e)/(t-e),m=-(i+r)/(i-r);let g,M;if(l)g=1/(a-s),M=a/(a-s);else if(o===Gi)g=-2/(a-s),M=-(a+s)/(a-s);else if(o===pl)g=-1/(a-s),M=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=d,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=p,u[9]=0,u[13]=m,u[2]=0,u[6]=0,u[10]=g,u[14]=M,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Dc.prototype.isMatrix4=!0;let _t=Dc;const Vs=new $,Ni=new _t,qS=new $(0,0,0),KS=new $(1,1,1),Lr=new $,Xl=new $,ni=new $,jm=new _t,eg=new ls;class $i{constructor(e=0,t=0,i=0,r=$i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],u=r[5],d=r[9],p=r[2],f=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-lt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,u),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,m),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return jm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(jm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return eg.setFromEuler(this),this.setFromQuaternion(eg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$i.DEFAULT_ORDER="XYZ";class Kx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ZS=0;const tg=new $,Ws=new ls,fr=new _t,Yl=new $,uo=new $,QS=new $,JS=new ls,ng=new $(1,0,0),ig=new $(0,1,0),rg=new $(0,0,1),sg={type:"added"},jS={type:"removed"},Xs={type:"childadded",child:null},Vf={type:"childremoved",child:null};class Vt extends zs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ZS++}),this.uuid=ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Vt.DEFAULT_UP.clone();const e=new $,t=new $i,i=new ls,r=new $(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new _t},normalMatrix:{value:new qe}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=Vt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.premultiply(Ws),this}rotateX(e){return this.rotateOnAxis(ng,e)}rotateY(e){return this.rotateOnAxis(ig,e)}rotateZ(e){return this.rotateOnAxis(rg,e)}translateOnAxis(e,t){return tg.copy(e).applyQuaternion(this.quaternion),this.position.add(tg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ng,e)}translateY(e){return this.translateOnAxis(ig,e)}translateZ(e){return this.translateOnAxis(rg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Yl.copy(e):Yl.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fr.lookAt(uo,Yl,this.up):fr.lookAt(Yl,uo,this.up),this.quaternion.setFromRotationMatrix(fr),r&&(fr.extractRotation(r.matrixWorld),Ws.setFromRotationMatrix(fr),this.quaternion.premultiply(Ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sg),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null):pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jS),Vf.child=e,this.dispatchEvent(Vf),Vf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fr.multiply(e.parent.matrixWorld)),e.applyMatrix4(fr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sg),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,e,QS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,JS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let u=0,d=l.length;u<d;u++){const p=l[u];s(e.shapes,p)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),u=a(e.textures),d=a(e.images),p=a(e.shapes),f=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),d.length>0&&(i.images=d),p.length>0&&(i.shapes=p),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){const l=[];for(const u in o){const d=o[u];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Vt.DEFAULT_UP=new $(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class wt extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ew={type:"move"};class Wf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(const M of e.hand.values()){const x=t.getJointPose(M,i),c=this._getHandJoint(u,M);x!==null&&(c.matrix.fromArray(x.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,c.jointRadius=x.radius),c.visible=x!==null}const d=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],f=d.position.distanceTo(p.position),m=.02,g=.005;u.inputState.pinching&&f>m+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=m-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ew)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new wt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Zx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ir={h:0,s:0,l:0},$l={h:0,s:0,l:0};function Xf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ye{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ai){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=st.workingColorSpace){if(e=BS(e,1),t=lt(t,0,1),i=lt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Xf(a,s,e+1/3),this.g=Xf(a,s,e),this.b=Xf(a,s,e-1/3)}return st.colorSpaceToWorking(this,r),this}setStyle(e,t=ai){function i(s){s!==void 0&&parseFloat(s)<1&&$e("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:$e("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);$e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ai){const i=Zx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):$e("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wr(e.r),this.g=wr(e.g),this.b=wr(e.b),this}copyLinearToSRGB(e){return this.r=La(e.r),this.g=La(e.g),this.b=La(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ai){return st.workingToColorSpace(Tn.copy(this),e),Math.round(lt(Tn.r*255,0,255))*65536+Math.round(lt(Tn.g*255,0,255))*256+Math.round(lt(Tn.b*255,0,255))}getHexString(e=ai){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Tn.copy(this),t);const i=Tn.r,r=Tn.g,s=Tn.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,u;const d=(o+a)/2;if(o===a)l=0,u=0;else{const p=a-o;switch(u=d<=.5?p/(a+o):p/(2-a-o),a){case i:l=(r-s)/p+(r<s?6:0);break;case r:l=(s-i)/p+2;break;case s:l=(i-r)/p+4;break}l/=6}return e.h=l,e.s=u,e.l=d,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=ai){st.workingToColorSpace(Tn.copy(this),e);const t=Tn.r,i=Tn.g,r=Tn.b;return e!==ai?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ir),this.setHSL(Ir.h+e,Ir.s+t,Ir.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ir),e.getHSL($l);const i=zf(Ir.h,$l.h,t),r=zf(Ir.s,$l.s,t),s=zf(Ir.l,$l.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Tn=new Ye;Ye.NAMES=Zx;class m0{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ye(e),this.density=t}clone(){return new m0(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class g0 extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $i,this.environmentIntensity=1,this.environmentRotation=new $i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ui=new $,hr=new $,Yf=new $,dr=new $,Ys=new $,$s=new $,ag=new $,$f=new $,qf=new $,Kf=new $,Zf=new kt,Qf=new kt,Jf=new kt;class Ei{constructor(e=new $,t=new $,i=new $){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ui.subVectors(e,t),r.cross(Ui);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Ui.subVectors(r,t),hr.subVectors(i,t),Yf.subVectors(e,t);const a=Ui.dot(Ui),o=Ui.dot(hr),l=Ui.dot(Yf),u=hr.dot(hr),d=hr.dot(Yf),p=a*u-o*o;if(p===0)return s.set(0,0,0),null;const f=1/p,m=(u*l-o*d)*f,g=(a*d-o*l)*f;return s.set(1-m-g,g,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,dr)===null?!1:dr.x>=0&&dr.y>=0&&dr.x+dr.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,dr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,dr.x),l.addScaledVector(a,dr.y),l.addScaledVector(o,dr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return Zf.setScalar(0),Qf.setScalar(0),Jf.setScalar(0),Zf.fromBufferAttribute(e,t),Qf.fromBufferAttribute(e,i),Jf.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Zf,s.x),a.addScaledVector(Qf,s.y),a.addScaledVector(Jf,s.z),a}static isFrontFacing(e,t,i,r){return Ui.subVectors(i,t),hr.subVectors(e,t),Ui.cross(hr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ui.subVectors(this.c,this.b),hr.subVectors(this.a,this.b),Ui.cross(hr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ei.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ei.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Ei.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Ei.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ei.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;Ys.subVectors(r,i),$s.subVectors(s,i),$f.subVectors(e,i);const l=Ys.dot($f),u=$s.dot($f);if(l<=0&&u<=0)return t.copy(i);qf.subVectors(e,r);const d=Ys.dot(qf),p=$s.dot(qf);if(d>=0&&p<=d)return t.copy(r);const f=l*p-d*u;if(f<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),t.copy(i).addScaledVector(Ys,a);Kf.subVectors(e,s);const m=Ys.dot(Kf),g=$s.dot(Kf);if(g>=0&&m<=g)return t.copy(s);const M=m*u-l*g;if(M<=0&&u>=0&&g<=0)return o=u/(u-g),t.copy(i).addScaledVector($s,o);const x=d*g-m*p;if(x<=0&&p-d>=0&&m-g>=0)return ag.subVectors(s,r),o=(p-d)/(p-d+(m-g)),t.copy(r).addScaledVector(ag,o);const c=1/(x+M+f);return a=M*c,o=f*c,t.copy(i).addScaledVector(Ys,a).addScaledVector($s,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class us{constructor(e=new $(1/0,1/0,1/0),t=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Fi):Fi.fromBufferAttribute(s,a),Fi.applyMatrix4(e.matrixWorld),this.expandByPoint(Fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ql.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ql.copy(i.boundingBox)),ql.applyMatrix4(e.matrixWorld),this.union(ql)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fi),Fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(co),Kl.subVectors(this.max,co),qs.subVectors(e.a,co),Ks.subVectors(e.b,co),Zs.subVectors(e.c,co),Dr.subVectors(Ks,qs),Nr.subVectors(Zs,Ks),hs.subVectors(qs,Zs);let t=[0,-Dr.z,Dr.y,0,-Nr.z,Nr.y,0,-hs.z,hs.y,Dr.z,0,-Dr.x,Nr.z,0,-Nr.x,hs.z,0,-hs.x,-Dr.y,Dr.x,0,-Nr.y,Nr.x,0,-hs.y,hs.x,0];return!jf(t,qs,Ks,Zs,Kl)||(t=[1,0,0,0,1,0,0,0,1],!jf(t,qs,Ks,Zs,Kl))?!1:(Zl.crossVectors(Dr,Nr),t=[Zl.x,Zl.y,Zl.z],jf(t,qs,Ks,Zs,Kl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const pr=[new $,new $,new $,new $,new $,new $,new $,new $],Fi=new $,ql=new us,qs=new $,Ks=new $,Zs=new $,Dr=new $,Nr=new $,hs=new $,co=new $,Kl=new $,Zl=new $,ds=new $;function jf(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){ds.fromArray(n,s);const o=r.x*Math.abs(ds.x)+r.y*Math.abs(ds.y)+r.z*Math.abs(ds.z),l=e.dot(ds),u=t.dot(ds),d=i.dot(ds);if(Math.max(-Math.max(l,u,d),Math.min(l,u,d))>o)return!1}return!0}const Zt=new $,Ql=new Ge;let tw=0;class Yt extends zs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tw++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Wx,this.updateRanges=[],this.gpuType=Hi,this.version=0,this._normalizationScale=e!==void 0?Jc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ql.fromBufferAttribute(this,t),Ql.applyMatrix3(e),this.setXY(t,Ql.x,Ql.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Yx(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):$x(e,this.array)}}class Qx extends Yt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Jx extends Yt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Qe extends Yt{constructor(e,t,i){super(new Float32Array(e),t,i)}}const nw=new us,fo=new $,eh=new $;class Bs{constructor(e=new $,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):nw.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fo.subVectors(e,this.center);const t=fo.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(fo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(eh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fo.copy(e.center).add(eh)),this.expandByPoint(fo.copy(e.center).sub(eh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let iw=0;const xi=new _t,th=new Vt,Qs=new $,ii=new us,ho=new us,an=new $;class Dt extends zs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:iw++}),this.uuid=ks(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(FS(e)?Jx:Qx)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new qe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return xi.makeRotationFromQuaternion(e),this.applyMatrix4(xi),this}rotateX(e){return xi.makeRotationX(e),this.applyMatrix4(xi),this}rotateY(e){return xi.makeRotationY(e),this.applyMatrix4(xi),this}rotateZ(e){return xi.makeRotationZ(e),this.applyMatrix4(xi),this}translate(e,t,i){return xi.makeTranslation(e,t,i),this.applyMatrix4(xi),this}scale(e,t,i){return xi.makeScale(e,t,i),this.applyMatrix4(xi),this}lookAt(e){return th.lookAt(e),th.updateMatrix(),this.applyMatrix4(th.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qe(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new us);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];ii.setFromBufferAttribute(s),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){const i=this.boundingSphere.center;if(ii.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];ho.setFromBufferAttribute(o),this.morphTargetsRelative?(an.addVectors(ii.min,ho.min),ii.expandByPoint(an),an.addVectors(ii.max,ho.max),ii.expandByPoint(an)):(ii.expandByPoint(ho.min),ii.expandByPoint(ho.max))}ii.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)an.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(an));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let u=0,d=o.count;u<d;u++)an.fromBufferAttribute(o,u),l&&(Qs.fromBufferAttribute(e,u),an.add(Qs)),r=Math.max(r,i.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Yt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],u=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new $,l[C]=new $;const d=new $,p=new $,f=new $,m=new Ge,g=new Ge,M=new Ge,x=new $,c=new $;function v(C,A,I){u[C]=u[A]=u[I]=1,d.fromBufferAttribute(i,C),p.fromBufferAttribute(i,A),f.fromBufferAttribute(i,I),m.fromBufferAttribute(s,C),g.fromBufferAttribute(s,A),M.fromBufferAttribute(s,I),p.sub(d),f.sub(d),g.sub(m),M.sub(m);const P=1/(g.x*M.y-M.x*g.y);isFinite(P)&&(x.copy(p).multiplyScalar(M.y).addScaledVector(f,-g.y).multiplyScalar(P),c.copy(f).multiplyScalar(g.x).addScaledVector(p,-M.x).multiplyScalar(P),o[C].add(x),o[A].add(x),o[I].add(x),l[C].add(c),l[A].add(c),l[I].add(c))}let h=this.groups;h.length===0&&(h=[{start:0,count:e.count}]);for(let C=0,A=h.length;C<A;++C){const I=h[C],P=I.start,k=I.count;for(let N=P,V=P+k;N<V;N+=3)v(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const _=new $,E=new $,T=new $,y=new $;function S(C){T.fromBufferAttribute(r,C),y.copy(T);const A=o[C];_.copy(A),_.sub(T.multiplyScalar(T.dot(A))).normalize(),E.crossVectors(y,A);const P=E.dot(l[C])<0?-1:1;a.setXYZW(C,_.x,_.y,_.z,P)}for(let C=0,A=i.count;C<A;++C)u[C]&&S(C);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Yt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);const r=new $,s=new $,a=new $,o=new $,l=new $,u=new $,d=new $,p=new $;if(e)for(let f=0,m=e.count;f<m;f+=3){const g=e.getX(f+0),M=e.getX(f+1),x=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,M),a.fromBufferAttribute(t,x),d.subVectors(a,s),p.subVectors(r,s),d.cross(p),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,M),u.fromBufferAttribute(i,x),o.add(d),l.add(d),u.add(d),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(x,u.x,u.y,u.z)}else for(let f=0,m=t.count;f<m;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),d.subVectors(a,s),p.subVectors(r,s),d.cross(p),i.setXYZ(f+0,d.x,d.y,d.z),i.setXYZ(f+1,d.x,d.y,d.z),i.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(o,l){const u=o.array,d=o.itemSize,p=o.normalized,f=new u.constructor(l.length*d);let m=0,g=0;for(let M=0,x=l.length;M<x;M++){o.isInterleavedBufferAttribute?m=l[M]*o.data.stride+o.offset:m=l[M]*d;for(let c=0;c<d;c++)f[g++]=u[m++]}return new Yt(f,d,p)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Dt,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],u=e(l,i);t.setAttribute(o,u)}const s=this.morphAttributes;for(const o in s){const l=[],u=s[o];for(let d=0,p=u.length;d<p;d++){const f=u[d],m=e(f,i);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],d=[];for(let p=0,f=u.length;p<f;p++){const m=u[p];d.push(m.toJSON(e.data))}d.length>0&&(r[l]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const d=r[u];this.setAttribute(u,d.clone(t))}const s=e.morphAttributes;for(const u in s){const d=[],p=s[u];for(let f=0,m=p.length;f<m;f++)d.push(p[f].clone(t));this.morphAttributes[u]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let u=0,d=a.length;u<d;u++){const p=a[u];this.addGroup(p.start,p.count,p.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class rw{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Wx,this.updateRanges=[],this.version=0,this.uuid=ks()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=og(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=og(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function og(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ks()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const Nn=new $;class Ac{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?Jc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix4(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Nn.fromBufferAttribute(this,t),Nn.applyNormalMatrix(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Nn.fromBufferAttribute(this,t),Nn.transformDirection(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){bc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Yt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ac(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){bc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Yx(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):$x(e,this.data.array)}}const nh=new $,sw=new $,aw=new qe;class kr{constructor(e=new $(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=nh.subVectors(i,t).cross(sw.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(nh),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||aw.getNormalMatrix(e),r=this.coplanarPoint(nh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let ow=0;class qi extends zs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ow++}),this.uuid=ks(),this.name="",this.type="Material",this.blending=Pa,this.side=Ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ix,this.blendDst=Dx,this.blendEquation=oa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=cl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=PS,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Uf,this.stencilZFail=Uf,this.stencilZPass=Uf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){$e(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){$e(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new kr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ge().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Wa extends qi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Js;const po=new $,js=new $,ea=new $,ta=new Ge,mo=new Ge,jx=new _t,Jl=new $,go=new $,jl=new $,lg=new Ge,ih=new Ge,ug=new Ge;class ml extends Vt{constructor(e=new Wa){if(super(),this.isSprite=!0,this.type="Sprite",Js===void 0){Js=new Dt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new rw(t,5);Js.setIndex([0,1,2,0,2,3]),Js.setAttribute("position",new Ac(i,3,0,!1)),Js.setAttribute("uv",new Ac(i,2,3,!1))}this.geometry=Js,this.material=e,this.center=new Ge(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&pt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),js.setFromMatrixScale(this.matrixWorld),jx.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ea.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&js.multiplyScalar(-ea.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const a=this.center;eu(Jl.set(-.5,-.5,0),ea,a,js,r,s),eu(go.set(.5,-.5,0),ea,a,js,r,s),eu(jl.set(.5,.5,0),ea,a,js,r,s),lg.set(0,0),ih.set(1,0),ug.set(1,1);let o=e.ray.intersectTriangle(Jl,go,jl,!1,po);if(o===null&&(eu(go.set(-.5,.5,0),ea,a,js,r,s),ih.set(0,1),o=e.ray.intersectTriangle(Jl,jl,go,!1,po),o===null))return;const l=e.ray.origin.distanceTo(po);l<e.near||l>e.far||t.push({distance:l,point:po.clone(),uv:Ei.getInterpolation(po,Jl,go,jl,lg,ih,ug,new Ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function eu(n,e,t,i,r,s){ta.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(mo.x=s*ta.x-r*ta.y,mo.y=r*ta.x+s*ta.y):mo.copy(ta),n.copy(e),n.x+=mo.x,n.y+=mo.y,n.applyMatrix4(jx)}const mr=new $,rh=new $,tu=new $,nu=new $;class v0{constructor(e=new $,t=new $(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=mr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mr.copy(this.origin).addScaledVector(this.direction,t),mr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){rh.copy(e).add(t).multiplyScalar(.5),tu.copy(t).sub(e).normalize(),nu.copy(this.origin).sub(rh);const s=e.distanceTo(t)*.5,a=-this.direction.dot(tu),o=nu.dot(this.direction),l=-nu.dot(tu),u=nu.lengthSq(),d=Math.abs(1-a*a);let p,f,m,g;if(d>0)if(p=a*l-o,f=a*o-l,g=s*d,p>=0)if(f>=-g)if(f<=g){const M=1/d;p*=M,f*=M,m=p*(p+a*f+2*o)+f*(a*p+f+2*l)+u}else f=s,p=Math.max(0,-(a*f+o)),m=-p*p+f*(f+2*l)+u;else f=-s,p=Math.max(0,-(a*f+o)),m=-p*p+f*(f+2*l)+u;else f<=-g?(p=Math.max(0,-(-a*s+o)),f=p>0?-s:Math.min(Math.max(-s,-l),s),m=-p*p+f*(f+2*l)+u):f<=g?(p=0,f=Math.min(Math.max(-s,-l),s),m=f*(f+2*l)+u):(p=Math.max(0,-(a*s+o)),f=p>0?s:Math.min(Math.max(-s,-l),s),m=-p*p+f*(f+2*l)+u);else f=a>0?-s:s,p=Math.max(0,-(a*f+o)),m=-p*p+f*(f+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(rh).addScaledVector(tu,f),m}intersectSphere(e,t){if(e.radius<0)return null;mr.subVectors(e.center,this.origin);const i=mr.dot(this.direction),r=mr.dot(mr)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l;const u=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,f=this.origin;return u>=0?(i=(e.min.x-f.x)*u,r=(e.max.x-f.x)*u):(i=(e.max.x-f.x)*u,r=(e.min.x-f.x)*u),d>=0?(s=(e.min.y-f.y)*d,a=(e.max.y-f.y)*d):(s=(e.max.y-f.y)*d,a=(e.min.y-f.y)*d),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),p>=0?(o=(e.min.z-f.z)*p,l=(e.max.z-f.z)*p):(o=(e.max.z-f.z)*p,l=(e.min.z-f.z)*p),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,mr)!==null}intersectTriangle(e,t,i,r,s){const a=this.origin,o=this.direction,l=o.x,u=o.y,d=o.z,p=e.x-a.x,f=e.y-a.y,m=e.z-a.z,g=t.x-a.x,M=t.y-a.y,x=t.z-a.z,c=i.x-a.x,v=i.y-a.y,h=i.z-a.z,_=Math.abs(l),E=Math.abs(u),T=Math.abs(d);let y,S,C,A,I,P,k,N,V,O,D,W;if(_>=E&&_>=T?(C=l,P=p,V=g,W=c,l>=0?(y=u,S=d,A=f,I=m,k=M,N=x,O=v,D=h):(y=d,S=u,A=m,I=f,k=x,N=M,O=h,D=v)):E>=T?(C=u,P=f,V=M,W=v,u>=0?(y=d,S=l,A=m,I=p,k=x,N=g,O=h,D=c):(y=l,S=d,A=p,I=m,k=g,N=x,O=c,D=h)):(C=d,P=m,V=x,W=h,d>=0?(y=l,S=u,A=p,I=f,k=g,N=M,O=c,D=v):(y=u,S=l,A=f,I=p,k=M,N=g,O=v,D=c)),C===0)return null;const F=y/C,R=S/C,U=1/C,re=A-F*P,pe=I-R*P,Z=k-F*V,z=N-R*V,K=O-F*W,Q=D-R*W,le=K*z-Q*Z,ve=re*Q-pe*K,Y=Z*pe-z*re;if(r){if(le<0||ve<0||Y<0)return null}else if((le<0||ve<0||Y<0)&&(le>0||ve>0||Y>0))return null;const ne=le+ve+Y;if(ne===0)return null;const ae=U*(le*P+ve*V+Y*W);return(ne>0?ae<0:ae>0)?null:this.at(ae/ne,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class or extends qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=Zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const cg=new _t,ps=new v0,iu=new Bs,fg=new $,ru=new $,su=new $,au=new $,sh=new $,ou=new $,hg=new $,lu=new $;class ht extends Vt{constructor(e=new Dt,t=new or){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){ou.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const d=o[l],p=s[l];d!==0&&(sh.fromBufferAttribute(p,e),a?ou.addScaledVector(sh,d):ou.addScaledVector(sh.sub(t),d))}t.add(ou)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),iu.copy(i.boundingSphere),iu.applyMatrix4(s),ps.copy(e.ray).recast(e.near),!(iu.containsPoint(ps.origin)===!1&&(ps.intersectSphere(iu,fg)===null||ps.origin.distanceToSquared(fg)>(e.far-e.near)**2))&&(cg.copy(s).invert(),ps.copy(e.ray).applyMatrix4(cg),!(i.boundingBox!==null&&ps.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ps)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,u=s.attributes.uv,d=s.attributes.uv1,p=s.attributes.normal,f=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,M=f.length;g<M;g++){const x=f[g],c=a[x.materialIndex],v=Math.max(x.start,m.start),h=Math.min(o.count,Math.min(x.start+x.count,m.start+m.count));for(let _=v,E=h;_<E;_+=3){const T=o.getX(_),y=o.getX(_+1),S=o.getX(_+2);r=uu(this,c,e,i,u,d,p,T,y,S),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{const g=Math.max(0,m.start),M=Math.min(o.count,m.start+m.count);for(let x=g,c=M;x<c;x+=3){const v=o.getX(x),h=o.getX(x+1),_=o.getX(x+2);r=uu(this,a,e,i,u,d,p,v,h,_),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,M=f.length;g<M;g++){const x=f[g],c=a[x.materialIndex],v=Math.max(x.start,m.start),h=Math.min(l.count,Math.min(x.start+x.count,m.start+m.count));for(let _=v,E=h;_<E;_+=3){const T=_,y=_+1,S=_+2;r=uu(this,c,e,i,u,d,p,T,y,S),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{const g=Math.max(0,m.start),M=Math.min(l.count,m.start+m.count);for(let x=g,c=M;x<c;x+=3){const v=x,h=x+1,_=x+2;r=uu(this,a,e,i,u,d,p,v,h,_),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}}}function lw(n,e,t,i,r,s,a,o){let l;if(e.side===Cn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Ns,o),l===null)return null;lu.copy(o),lu.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(lu);return u<t.near||u>t.far?null:{distance:u,point:lu.clone(),object:n}}function uu(n,e,t,i,r,s,a,o,l,u){n.getVertexPosition(o,ru),n.getVertexPosition(l,su),n.getVertexPosition(u,au);const d=lw(n,e,t,i,ru,su,au,hg);if(d){const p=new $;Ei.getBarycoord(hg,ru,su,au,p),r&&(d.uv=Ei.getInterpolatedAttribute(r,o,l,u,p,new Ge)),s&&(d.uv1=Ei.getInterpolatedAttribute(s,o,l,u,p,new Ge)),a&&(d.normal=Ei.getInterpolatedAttribute(a,o,l,u,p,new $),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const f={a:o,b:l,c:u,normal:new $,materialIndex:0};Ei.getNormal(ru,su,au,f.normal),d.face=f,d.barycoord=p}return d}class e1 extends Pn{constructor(e=null,t=1,i=1,r,s,a,o,l,u=mn,d=mn,p,f){super(null,a,o,l,u,d,r,s,p,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class dg extends Yt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const na=new _t,pg=new _t,cu=[],mg=new us,uw=new _t,vo=new ht,_o=new Bs;class Ma extends ht{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new dg(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,uw)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new us),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,na),mg.copy(e.boundingBox).applyMatrix4(na),this.boundingBox.union(mg)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,na),_o.copy(e.boundingSphere).applyMatrix4(na),this.boundingSphere.union(_o)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(vo.geometry=this.geometry,vo.material=this.material,vo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_o.copy(this.boundingSphere),_o.applyMatrix4(i),e.ray.intersectsSphere(_o)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,na),pg.multiplyMatrices(i,na),vo.matrixWorld=pg,vo.raycast(e,cu);for(let a=0,o=cu.length;a<o;a++){const l=cu[a];l.instanceId=s,l.object=this,t.push(l)}cu.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new dg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new e1(new Float32Array(r*this.count),r,this.count,c0,Hi));const s=this.morphTexture.source.data.data;let a=0;for(let u=0;u<i.length;u++)a+=i[u];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ms=new Bs,cw=new Ge(.5,.5),fu=new $;class gl{constructor(e=new kr,t=new kr,i=new kr,r=new kr,s=new kr,a=new kr){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Gi,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],u=s[3],d=s[4],p=s[5],f=s[6],m=s[7],g=s[8],M=s[9],x=s[10],c=s[11],v=s[12],h=s[13],_=s[14],E=s[15];if(r[0].setComponents(u-a,m-d,c-g,E-v).normalize(),r[1].setComponents(u+a,m+d,c+g,E+v).normalize(),r[2].setComponents(u+o,m+p,c+M,E+h).normalize(),r[3].setComponents(u-o,m-p,c-M,E-h).normalize(),i)r[4].setComponents(l,f,x,_).normalize(),r[5].setComponents(u-l,m-f,c-x,E-_).normalize();else if(r[4].setComponents(u-l,m-f,c-x,E-_).normalize(),t===Gi)r[5].setComponents(u+l,m+f,c+x,E+_).normalize();else if(t===pl)r[5].setComponents(l,f,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(e){ms.center.set(0,0,0);const t=cw.distanceTo(e.center);return ms.radius=.7071067811865476+t,ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(fu.x=r.normal.x>0?e.max.x:e.min.x,fu.y=r.normal.y>0?e.max.y:e.min.y,fu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(fu)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const gg=new _t;class _0{constructor(){this.coordinateSystem=Gi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];gg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new gl),i[r].setFromProjectionMatrix(gg,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new gl),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new _0().copy(this)}}class t1 extends qi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Rc=new $,Cc=new $,vg=new _t,xo=new v0,hu=new Bs,ah=new $,_g=new $;class fw extends Vt{constructor(e=new Dt,t=new t1){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Rc.fromBufferAttribute(t,r-1),Cc.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Rc.distanceTo(Cc);e.setAttribute("lineDistance",new Qe(i,1))}else $e("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),hu.copy(i.boundingSphere),hu.applyMatrix4(r),hu.radius+=s,e.ray.intersectsSphere(hu)===!1)return;vg.copy(r).invert(),xo.copy(e.ray).applyMatrix4(vg);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=this.isLineSegments?2:1,d=i.index,f=i.attributes.position;if(d!==null){const m=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let M=m,x=g-1;M<x;M+=u){const c=d.getX(M),v=d.getX(M+1),h=du(this,e,xo,l,c,v,M);h&&t.push(h)}if(this.isLineLoop){const M=d.getX(g-1),x=d.getX(m),c=du(this,e,xo,l,M,x,g-1);c&&t.push(c)}}else{const m=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let M=m,x=g-1;M<x;M+=u){const c=du(this,e,xo,l,M,M+1,M);c&&t.push(c)}if(this.isLineLoop){const M=du(this,e,xo,l,g-1,m,g-1);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function du(n,e,t,i,r,s,a){const o=n.geometry.attributes.position;if(Rc.fromBufferAttribute(o,r),Cc.fromBufferAttribute(o,s),t.distanceSqToSegment(Rc,Cc,ah,_g)>i)return;ah.applyMatrix4(n.matrixWorld);const u=e.ray.origin.distanceTo(ah);if(!(u<e.near||u>e.far))return{distance:u,point:_g.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const xg=new $,yg=new $;class n1 extends fw{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)xg.fromBufferAttribute(t,r),yg.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+xg.distanceTo(yg);e.setAttribute("lineDistance",new Qe(i,1))}else $e("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class hw extends qi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Mg=new _t,jd=new v0,pu=new Bs,mu=new $;class dw extends Vt{constructor(e=new Dt,t=new hw){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pu.copy(i.boundingSphere),pu.applyMatrix4(r),pu.radius+=s,e.ray.intersectsSphere(pu)===!1)return;Mg.copy(r).invert(),jd.copy(e.ray).applyMatrix4(Mg);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=i.index,p=i.attributes.position;if(u!==null){const f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let g=f,M=m;g<M;g++){const x=u.getX(g);mu.fromBufferAttribute(p,x),Sg(mu,x,l,r,e,t,this)}}else{const f=Math.max(0,a.start),m=Math.min(p.count,a.start+a.count);for(let g=f,M=m;g<M;g++)mu.fromBufferAttribute(p,g),Sg(mu,g,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Sg(n,e,t,i,r,s,a){const o=jd.distanceSqToPoint(n);if(o<t){const l=new $;jd.closestPointToPoint(n,l),l.applyMatrix4(i);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class i1 extends Pn{constructor(e=[],t=Ha,i,r,s,a,o,l,u,d){super(e,t,i,r,s,a,o,l,u,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class pw extends Pn{constructor(e,t,i,r,s,a,o,l,u){super(e,t,i,r,s,a,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Xa extends Pn{constructor(e,t,i=ar,r,s,a,o=mn,l=mn,u,d=is,p=1){if(d!==is&&d!==Yr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:p};super(f,r,s,a,o,l,d,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new p0(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class r1 extends Xa{constructor(e,t=ar,i=Ha,r,s,a=mn,o=mn,l,u=is){const d={width:e,height:e,depth:1},p=[d,d,d,d,d,d];super(e,e,t,i,r,s,a,o,l,u),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class s1 extends Pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ci extends Dt{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],u=[],d=[],p=[];let f=0,m=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Qe(u,3)),this.setAttribute("normal",new Qe(d,3)),this.setAttribute("uv",new Qe(p,2));function g(M,x,c,v,h,_,E,T,y,S,C){const A=_/y,I=E/S,P=_/2,k=E/2,N=T/2,V=y+1,O=S+1;let D=0,W=0;const F=new $;for(let R=0;R<O;R++){const U=R*I-k;for(let re=0;re<V;re++){const pe=re*A-P;F[M]=pe*v,F[x]=U*h,F[c]=N,u.push(F.x,F.y,F.z),F[M]=0,F[x]=0,F[c]=T>0?1:-1,d.push(F.x,F.y,F.z),p.push(re/y),p.push(1-R/S),D+=1}}for(let R=0;R<S;R++)for(let U=0;U<y;U++){const re=f+U+V*R,pe=f+U+V*(R+1),Z=f+(U+1)+V*(R+1),z=f+(U+1)+V*R;l.push(re,pe,z),l.push(pe,Z,z),W+=6}o.addGroup(m,W,C),m+=W,f+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ci(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ti extends Dt{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const a=[],o=[],l=[],u=[],d=t/2,p=Math.PI/2*e,f=t,m=2*p+f,g=i*2+s,M=r+1,x=new $,c=new $;for(let v=0;v<=g;v++){let h=0,_=0,E=0,T=0;if(v<=i){const C=v/i,A=C*Math.PI/2;_=-d-e*Math.cos(A),E=e*Math.sin(A),T=-e*Math.cos(A),h=C*p}else if(v<=i+s){const C=(v-i)/s;_=-d+C*t,E=e,T=0,h=p+C*f}else{const C=(v-i-s)/i,A=C*Math.PI/2;_=d+e*Math.sin(A),E=e*Math.cos(A),T=e*Math.sin(A),h=p+f+C*p}const y=Math.max(0,Math.min(1,h/m));let S=0;v===0?S=.5/r:v===g&&(S=-.5/r);for(let C=0;C<=r;C++){const A=C/r,I=A*Math.PI*2,P=Math.sin(I),k=Math.cos(I);c.x=-E*k,c.y=_,c.z=E*P,o.push(c.x,c.y,c.z),x.set(-E*k,T,E*P),x.normalize(),l.push(x.x,x.y,x.z),u.push(A+S,y)}if(v>0){const C=(v-1)*M;for(let A=0;A<r;A++){const I=C+A,P=C+A+1,k=v*M+A,N=v*M+A+1;a.push(I,P,k),a.push(P,N,k)}}}this.setIndex(a),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(l,3)),this.setAttribute("uv",new Qe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ti(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class rs extends Dt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],a=[],o=[],l=[],u=new $,d=new Ge;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,f=3;p<=t;p++,f+=3){const m=i+p/t*r;u.x=e*Math.cos(m),u.y=e*Math.sin(m),a.push(u.x,u.y,u.z),o.push(0,0,1),d.x=(a[f]/e+1)/2,d.y=(a[f+1]/e+1)/2,l.push(d.x,d.y)}for(let p=1;p<=t;p++)s.push(p,p+1,0);this.setIndex(s),this.setAttribute("position",new Qe(a,3)),this.setAttribute("normal",new Qe(o,3)),this.setAttribute("uv",new Qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rs(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ft extends Dt{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const d=[],p=[],f=[],m=[];let g=0;const M=[],x=i/2;let c=0;v(),a===!1&&(e>0&&h(!0),t>0&&h(!1)),this.setIndex(d),this.setAttribute("position",new Qe(p,3)),this.setAttribute("normal",new Qe(f,3)),this.setAttribute("uv",new Qe(m,2));function v(){const _=new $,E=new $;let T=0;const y=(t-e)/i;for(let S=0;S<=s;S++){const C=[],A=S/s,I=A*(t-e)+e;for(let P=0;P<=r;P++){const k=P/r,N=k*l+o,V=Math.sin(N),O=Math.cos(N);E.x=I*V,E.y=-A*i+x,E.z=I*O,p.push(E.x,E.y,E.z),_.set(V,y,O).normalize(),f.push(_.x,_.y,_.z),m.push(k,1-A),C.push(g++)}M.push(C)}for(let S=0;S<r;S++)for(let C=0;C<s;C++){const A=M[C][S],I=M[C+1][S],P=M[C+1][S+1],k=M[C][S+1];(e>0||C!==0)&&(d.push(A,I,k),T+=3),(t>0||C!==s-1)&&(d.push(I,P,k),T+=3)}u.addGroup(c,T,0),c+=T}function h(_){const E=g,T=new Ge,y=new $;let S=0;const C=_===!0?e:t,A=_===!0?1:-1;for(let P=1;P<=r;P++)p.push(0,x*A,0),f.push(0,A,0),m.push(.5,.5),g++;const I=g;for(let P=0;P<=r;P++){const N=P/r*l+o,V=Math.cos(N),O=Math.sin(N);y.x=C*O,y.y=x*A,y.z=C*V,p.push(y.x,y.y,y.z),f.push(0,A,0),T.x=V*.5+.5,T.y=O*.5*A+.5,m.push(T.x,T.y),g++}for(let P=0;P<r;P++){const k=E+P,N=I+P;_===!0?d.push(N,N+1,k):d.push(N+1,N,k),S+=3}u.addGroup(c,S,_===!0?1:2),c+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ft(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class pn extends ft{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new pn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class jc extends Dt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],a=[];o(r),u(i),d(),this.setAttribute("position",new Qe(s,3)),this.setAttribute("normal",new Qe(s.slice(),3)),this.setAttribute("uv",new Qe(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const h=new $,_=new $,E=new $;for(let T=0;T<t.length;T+=3)m(t[T+0],h),m(t[T+1],_),m(t[T+2],E),l(h,_,E,v)}function l(v,h,_,E){const T=E+1,y=[];for(let S=0;S<=T;S++){y[S]=[];const C=v.clone().lerp(_,S/T),A=h.clone().lerp(_,S/T),I=T-S;for(let P=0;P<=I;P++)P===0&&S===T?y[S][P]=C:y[S][P]=C.clone().lerp(A,P/I)}for(let S=0;S<T;S++)for(let C=0;C<2*(T-S)-1;C++){const A=Math.floor(C/2);C%2===0?(f(y[S][A+1]),f(y[S+1][A]),f(y[S][A])):(f(y[S][A+1]),f(y[S+1][A+1]),f(y[S+1][A]))}}function u(v){const h=new $;for(let _=0;_<s.length;_+=3)h.x=s[_+0],h.y=s[_+1],h.z=s[_+2],h.normalize().multiplyScalar(v),s[_+0]=h.x,s[_+1]=h.y,s[_+2]=h.z}function d(){const v=new $;for(let h=0;h<s.length;h+=3){v.x=s[h+0],v.y=s[h+1],v.z=s[h+2];const _=x(v)/2/Math.PI+.5,E=c(v)/Math.PI+.5;a.push(_,1-E)}g(),p()}function p(){for(let v=0;v<a.length;v+=6){const h=a[v+0],_=a[v+2],E=a[v+4],T=Math.max(h,_,E),y=Math.min(h,_,E);T>.9&&y<.1&&(h<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function f(v){s.push(v.x,v.y,v.z)}function m(v,h){const _=v*3;h.x=e[_+0],h.y=e[_+1],h.z=e[_+2]}function g(){const v=new $,h=new $,_=new $,E=new $,T=new Ge,y=new Ge,S=new Ge;for(let C=0,A=0;C<s.length;C+=9,A+=6){v.set(s[C+0],s[C+1],s[C+2]),h.set(s[C+3],s[C+4],s[C+5]),_.set(s[C+6],s[C+7],s[C+8]),T.set(a[A+0],a[A+1]),y.set(a[A+2],a[A+3]),S.set(a[A+4],a[A+5]),E.copy(v).add(h).add(_).divideScalar(3);const I=x(E);M(T,A+0,v,I),M(y,A+2,h,I),M(S,A+4,_,I)}}function M(v,h,_,E){E<0&&v.x===1&&(a[h]=v.x-1),_.x===0&&_.z===0&&(a[h]=E/2/Math.PI+.5)}function x(v){return Math.atan2(v.z,-v.x)}function c(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jc(e.vertices,e.indices,e.radius,e.detail)}}class El extends jc{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new El(e.radius,e.detail)}}class x0 extends jc{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new x0(e.radius,e.detail)}}class Vi extends Dt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),u=o+1,d=l+1,p=e/o,f=t/l,m=[],g=[],M=[],x=[];for(let c=0;c<d;c++){const v=c*f-a;for(let h=0;h<u;h++){const _=h*p-s;g.push(_,-v,0),M.push(0,0,1),x.push(h/o),x.push(1-c/l)}}for(let c=0;c<l;c++)for(let v=0;v<o;v++){const h=v+u*c,_=v+u*(c+1),E=v+1+u*(c+1),T=v+1+u*c;m.push(h,_,T),m.push(_,E,T)}this.setIndex(m),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(M,3)),this.setAttribute("uv",new Qe(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vi(e.width,e.height,e.widthSegments,e.heightSegments)}}class Vo extends Dt{constructor(e=.5,t=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);const o=[],l=[],u=[],d=[];let p=e;const f=(t-e)/r,m=new $,g=new Ge;for(let M=0;M<=r;M++){for(let x=0;x<=i;x++){const c=s+x/i*a;m.x=p*Math.cos(c),m.y=p*Math.sin(c),l.push(m.x,m.y,m.z),u.push(0,0,1),g.x=(m.x/t+1)/2,g.y=(m.y/t+1)/2,d.push(g.x,g.y)}p+=f}for(let M=0;M<r;M++){const x=M*(i+1);for(let c=0;c<i;c++){const v=c+x,h=v,_=v+i+1,E=v+i+2,T=v+1;o.push(h,_,T),o.push(_,E,T)}}this.setIndex(o),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(u,3)),this.setAttribute("uv",new Qe(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vo(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class xt extends Dt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let u=0;const d=[],p=new $,f=new $,m=[],g=[],M=[],x=[];for(let c=0;c<=i;c++){const v=[],h=c/i,_=a+h*o,E=e*Math.cos(_),T=Math.sqrt(e*e-E*E);let y=0;c===0&&a===0?y=.5/t:c===i&&l===Math.PI&&(y=-.5/t);for(let S=0;S<=t;S++){const C=S/t,A=r+C*s;p.x=-T*Math.cos(A),p.y=E,p.z=T*Math.sin(A),g.push(p.x,p.y,p.z),f.copy(p).normalize(),M.push(f.x,f.y,f.z),x.push(C+y,1-h),v.push(u++)}d.push(v)}for(let c=0;c<i;c++)for(let v=0;v<t;v++){const h=d[c][v+1],_=d[c][v],E=d[c+1][v],T=d[c+1][v+1];(c!==0||a>0)&&m.push(h,_,T),(c!==i-1||l<Math.PI)&&m.push(_,E,T)}this.setIndex(m),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(M,3)),this.setAttribute("uv",new Qe(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class zn extends Dt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],d=[],p=[],f=new $,m=new $,g=new $;for(let M=0;M<=i;M++){const x=a+M/i*o;for(let c=0;c<=r;c++){const v=c/r*s;m.x=(e+t*Math.cos(x))*Math.cos(v),m.y=(e+t*Math.cos(x))*Math.sin(v),m.z=t*Math.sin(x),u.push(m.x,m.y,m.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),g.subVectors(m,f).normalize(),d.push(g.x,g.y,g.z),p.push(c/r),p.push(M/i)}}for(let M=1;M<=i;M++)for(let x=1;x<=r;x++){const c=(r+1)*M+x-1,v=(r+1)*(M-1)+x-1,h=(r+1)*(M-1)+x,_=(r+1)*M+x;l.push(c,v,_),l.push(v,h,_)}this.setIndex(l),this.setAttribute("position",new Qe(u,3)),this.setAttribute("normal",new Qe(d,3)),this.setAttribute("uv",new Qe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Ya(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(wg(r))r.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(wg(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Fn(n){const e={};for(let t=0;t<n.length;t++){const i=Ya(n[t]);for(const r in i)e[r]=i[r]}return e}function wg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function mw(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function a1(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const vl={clone:Ya,merge:Fn};var gw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class gn extends qi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gw,this.fragmentShader=vw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ya(e.uniforms),this.uniformsGroups=mw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ye().setHex(r.value);break;case"v2":this.uniforms[i].value=new Ge().fromArray(r.value);break;case"v3":this.uniforms[i].value=new $().fromArray(r.value);break;case"v4":this.uniforms[i].value=new kt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new qe().fromArray(r.value);break;case"m4":this.uniforms[i].value=new _t().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class o1 extends gn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class en extends qi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Va,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class _w extends qi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ye(16777215),this.specular=new Ye(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Va,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=Zc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Eg extends qi{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ye(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Va,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class xw extends qi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Va,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=Zc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class yw extends qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=RS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Mw extends qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class ef extends Vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class l1 extends ef{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const oh=new _t,Tg=new $,bg=new $;class u1{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ge(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gl,this._frameExtents=new Ge(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Tg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tg),bg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){oh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(oh,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===pl||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,.5,.5,0,0,0,1),t.multiply(oh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const gu=new $,vu=new ls,Qi=new $;class c1 extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=Gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(gu,vu,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gu,vu,Qi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(gu,vu,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gu,vu,Qi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ur=new $,Ag=new Ge,Rg=new Ge;class oi extends c1{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Jd*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Of*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Jd*2*Math.atan(Math.tan(Of*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ur.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ur.x,Ur.y).multiplyScalar(-e/Ur.z),Ur.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ur.x,Ur.y).multiplyScalar(-e/Ur.z)}getViewSize(e,t){return this.getViewBounds(e,Ag,Rg),t.subVectors(Rg,Ag)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Of*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,u=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/u,r*=a.width/l,i*=a.height/u}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Sw extends u1{constructor(){super(new oi(90,1,.5,500)),this.isPointLightShadow=!0}}class Sa extends ef{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Sw}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class y0 extends c1{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,a=s+u*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class ww extends u1{constructor(){super(new y0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ep extends ef{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new ww}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const ia=-90,ra=1;class tp extends Vt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new oi(ia,ra,e,t);r.layers=this.layers,this.add(r);const s=new oi(ia,ra,e,t);s.layers=this.layers,this.add(s);const a=new oi(ia,ra,e,t);a.layers=this.layers,this.add(a);const o=new oi(ia,ra,e,t);o.layers=this.layers,this.add(o);const l=new oi(ia,ra,e,t);l.layers=this.layers,this.add(l);const u=new oi(ia,ra,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(const u of t)this.remove(u);if(e===Gi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===pl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,u,d]=this.children,p=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(p,f,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Ew extends oi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Tw{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=bw.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function bw(){this._document.hidden===!1&&this.reset()}function Cg(n,e,t,i){const r=Aw(i);switch(t){case kx:return n*e;case c0:return n*e/r.components*r.byteLength;case f0:return n*e/r.components*r.byteLength;case Us:return n*e*2/r.components*r.byteLength;case h0:return n*e*2/r.components*r.byteLength;case Bx:return n*e*3/r.components*r.byteLength;case nr:return n*e*4/r.components*r.byteLength;case d0:return n*e*4/r.components*r.byteLength;case Vu:case Wu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Xu:case Yu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wd:case Td:return Math.max(n,16)*Math.max(e,8)/4;case Sd:case Ed:return Math.max(n,8)*Math.max(e,8)/2;case bd:case Ad:case Cd:case Pd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Rd:case Mc:case Ld:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Id:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Dd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Nd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ud:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Fd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Od:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case zd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case kd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Bd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Hd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Gd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Vd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Wd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Xd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Yd:case $d:case qd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Kd:case Zd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Sc:case Qd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Aw(n){switch(n){case ui:case Ux:return{byteLength:1,components:1};case dl:case Fx:case Hn:return{byteLength:2,components:1};case l0:case u0:return{byteLength:2,components:4};case ar:case o0:case Hi:return{byteLength:4,components:1};case Ox:case zx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:e0}}));typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=e0);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function f1(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Rw(n){const e=new WeakMap;function t(o,l){const u=o.array,d=o.usage,p=u.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,u,d),o.onUploadCallback();let m;if(u instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=n.HALF_FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=n.SHORT;else if(u instanceof Uint32Array)m=n.UNSIGNED_INT;else if(u instanceof Int32Array)m=n.INT;else if(u instanceof Int8Array)m=n.BYTE;else if(u instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,u){const d=l.array,p=l.updateRanges;if(n.bindBuffer(u,o),p.length===0)n.bufferSubData(u,0,d);else{p.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<p.length;m++){const g=p[f],M=p[m];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++f,p[f]=M)}p.length=f+1;for(let m=0,g=p.length;m<g;m++){const M=p[m];n.bufferSubData(u,M.start*d.BYTES_PER_ELEMENT,d,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const u=e.get(o);if(u===void 0)e.set(o,t(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,o,l),u.version=o.version}}return{get:r,remove:s,update:a}}var Cw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pw=`#ifdef USE_ALPHAHASH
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
#endif`,Lw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Iw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Uw=`#ifdef USE_AOMAP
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
#endif`,Fw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ow=`#ifdef USE_BATCHING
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
#endif`,zw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gw=`#ifdef USE_IRIDESCENCE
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
#endif`,Vw=`#ifdef USE_BUMPMAP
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
#endif`,Ww=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$w=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Kw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jw=`#define PI 3.141592653589793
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
} // validated`,jw=`vec3 transformedNormal = objectNormal;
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
#endif`,eE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,iE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rE="gl_FragColor = linearToOutputTexel( gl_FragColor );",sE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,aE=`#ifdef USE_ENVMAP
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
#endif`,oE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,lE=`#ifdef USE_ENVMAP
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
#endif`,uE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cE=`#ifdef USE_ENVMAP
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
#endif`,fE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mE=`#ifdef USE_GRADIENTMAP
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
}`,gE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_E=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xE=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,yE=`#ifdef USE_ENVMAP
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
#endif`,ME=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,SE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,EE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,TE=`PhysicalMaterial material;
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
#endif`,bE=`uniform sampler2D dfgLUT;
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
}`,AE=`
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
#endif`,RE=`#if defined( RE_IndirectDiffuse )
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
#endif`,CE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,PE=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,LE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,IE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,DE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,NE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,UE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,FE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,OE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zE=`#if defined( USE_POINTS_UV )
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
#endif`,kE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,BE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,HE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,GE=`#if defined( USE_MORPHCOLORS )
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
#endif`,VE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,WE=`#ifdef USE_MORPHTARGETS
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
#endif`,XE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,YE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$E=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,KE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ZE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,QE=`#ifdef USE_NORMALMAP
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
#endif`,JE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,t2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,n2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,i2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,s2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,a2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,o2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,u2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,c2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,d2=`float getShadowMask() {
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
}`,p2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,m2=`#ifdef USE_SKINNING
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
#endif`,g2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v2=`#ifdef USE_SKINNING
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
#endif`,_2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,x2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,y2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S2=`#ifdef USE_TRANSMISSION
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
#endif`,w2=`#ifdef USE_TRANSMISSION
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
#endif`,E2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const R2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,C2=`uniform sampler2D t2D;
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
}`,P2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L2=`uniform float backgroundBlurriness;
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
}`,I2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N2=`#include <common>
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
}`,U2=`#if DEPTH_PACKING == 3200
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
}`,F2=`#define DISTANCE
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
}`,O2=`#define DISTANCE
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
}`,z2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,k2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B2=`uniform float scale;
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
}`,H2=`uniform vec3 diffuse;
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
}`,G2=`#include <common>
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
}`,V2=`uniform vec3 diffuse;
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
}`,W2=`#define LAMBERT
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
}`,X2=`#define LAMBERT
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
}`,Y2=`#define MATCAP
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
}`,$2=`#define MATCAP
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
}`,q2=`#define NORMAL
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
}`,K2=`#define NORMAL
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
}`,Z2=`#define PHONG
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
}`,Q2=`#define PHONG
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
}`,J2=`#define STANDARD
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
}`,j2=`#define STANDARD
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
}`,eT=`#define TOON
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
}`,tT=`#define TOON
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
}`,nT=`uniform float size;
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
}`,iT=`uniform vec3 diffuse;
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
}`,rT=`#include <common>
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
}`,sT=`uniform vec3 color;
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
}`,aT=`uniform float rotation;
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
}`,oT=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Cw,alphahash_pars_fragment:Pw,alphamap_fragment:Lw,alphamap_pars_fragment:Iw,alphatest_fragment:Dw,alphatest_pars_fragment:Nw,aomap_fragment:Uw,aomap_pars_fragment:Fw,batching_pars_vertex:Ow,batching_vertex:zw,begin_vertex:kw,beginnormal_vertex:Bw,bsdfs:Hw,iridescence_fragment:Gw,bumpmap_pars_fragment:Vw,clipping_planes_fragment:Ww,clipping_planes_pars_fragment:Xw,clipping_planes_pars_vertex:Yw,clipping_planes_vertex:$w,color_fragment:qw,color_pars_fragment:Kw,color_pars_vertex:Zw,color_vertex:Qw,common:Jw,defaultnormal_vertex:jw,displacementmap_pars_vertex:eE,displacementmap_vertex:tE,emissivemap_fragment:nE,emissivemap_pars_fragment:iE,colorspace_fragment:rE,colorspace_pars_fragment:sE,envmap_fragment:aE,envmap_common_pars_fragment:oE,envmap_pars_fragment:lE,envmap_pars_vertex:uE,envmap_physical_pars_fragment:yE,envmap_vertex:cE,fog_vertex:fE,fog_pars_vertex:hE,fog_fragment:dE,fog_pars_fragment:pE,gradientmap_pars_fragment:mE,lightmap_pars_fragment:gE,lights_lambert_fragment:vE,lights_lambert_pars_fragment:_E,lights_pars_begin:xE,lights_toon_fragment:ME,lights_toon_pars_fragment:SE,lights_phong_fragment:wE,lights_phong_pars_fragment:EE,lights_physical_fragment:TE,lights_physical_pars_fragment:bE,lights_fragment_begin:AE,lights_fragment_maps:RE,lights_fragment_end:CE,lightprobes_pars_fragment:PE,logdepthbuf_fragment:LE,logdepthbuf_pars_fragment:IE,logdepthbuf_pars_vertex:DE,logdepthbuf_vertex:NE,map_fragment:UE,map_pars_fragment:FE,map_particle_fragment:OE,map_particle_pars_fragment:zE,metalnessmap_fragment:kE,metalnessmap_pars_fragment:BE,morphinstance_vertex:HE,morphcolor_vertex:GE,morphnormal_vertex:VE,morphtarget_pars_vertex:WE,morphtarget_vertex:XE,normal_fragment_begin:YE,normal_fragment_maps:$E,normal_pars_fragment:qE,normal_pars_vertex:KE,normal_vertex:ZE,normalmap_pars_fragment:QE,clearcoat_normal_fragment_begin:JE,clearcoat_normal_fragment_maps:jE,clearcoat_pars_fragment:e2,iridescence_pars_fragment:t2,opaque_fragment:n2,packing:i2,premultiplied_alpha_fragment:r2,project_vertex:s2,dithering_fragment:a2,dithering_pars_fragment:o2,roughnessmap_fragment:l2,roughnessmap_pars_fragment:u2,shadowmap_pars_fragment:c2,shadowmap_pars_vertex:f2,shadowmap_vertex:h2,shadowmask_pars_fragment:d2,skinbase_vertex:p2,skinning_pars_vertex:m2,skinning_vertex:g2,skinnormal_vertex:v2,specularmap_fragment:_2,specularmap_pars_fragment:x2,tonemapping_fragment:y2,tonemapping_pars_fragment:M2,transmission_fragment:S2,transmission_pars_fragment:w2,uv_pars_fragment:E2,uv_pars_vertex:T2,uv_vertex:b2,worldpos_vertex:A2,background_vert:R2,background_frag:C2,backgroundCube_vert:P2,backgroundCube_frag:L2,cube_vert:I2,cube_frag:D2,depth_vert:N2,depth_frag:U2,distance_vert:F2,distance_frag:O2,equirect_vert:z2,equirect_frag:k2,linedashed_vert:B2,linedashed_frag:H2,meshbasic_vert:G2,meshbasic_frag:V2,meshlambert_vert:W2,meshlambert_frag:X2,meshmatcap_vert:Y2,meshmatcap_frag:$2,meshnormal_vert:q2,meshnormal_frag:K2,meshphong_vert:Z2,meshphong_frag:Q2,meshphysical_vert:J2,meshphysical_frag:j2,meshtoon_vert:eT,meshtoon_frag:tT,points_vert:nT,points_frag:iT,shadow_vert:rT,shadow_frag:sT,sprite_vert:aT,sprite_frag:oT},Le={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},er={basic:{uniforms:Fn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Fn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Fn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Fn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Fn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Ye(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Fn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Fn([Le.points,Le.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Fn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Fn([Le.common,Le.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Fn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Fn([Le.sprite,Le.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:Fn([Le.common,Le.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:Fn([Le.lights,Le.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};er.physical={uniforms:Fn([er.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const _u={r:0,b:0,g:0},lT=new _t,h1=new qe;h1.set(-1,0,0,0,1,0,0,0,1);function uT(n,e,t,i,r,s){const a=new Ye(0);let o=r===!0?0:1,l,u,d=null,p=0,f=null;function m(v){let h=v.isScene===!0?v.background:null;if(h&&h.isTexture){const _=v.backgroundBlurriness>0;h=e.get(h,_)}return h}function g(v){let h=!1;const _=m(v);_===null?x(a,o):_&&_.isColor&&(x(_,1),h=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||h)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(v,h){const _=m(h);_&&_.isCubeTexture?(u===void 0&&(u=new ht(new ci(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:Ya(er.backgroundCube.uniforms),vertexShader:er.backgroundCube.vertexShader,fragmentShader:er.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,T,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=_,u.material.uniforms.backgroundBlurriness.value=h.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=h.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(lT.makeRotationFromEuler(h.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(h1),u.material.toneMapped=st.getTransfer(_.colorSpace)!==vt,(d!==_||p!==_.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,d=_,p=_.version,f=n.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ht(new Vi(2,2),new gn({name:"BackgroundMaterial",uniforms:Ya(er.background.uniforms),vertexShader:er.background.vertexShader,fragmentShader:er.background.fragmentShader,side:Ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=h.backgroundIntensity,l.material.toneMapped=st.getTransfer(_.colorSpace)!==vt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||p!==_.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,d=_,p=_.version,f=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function x(v,h){v.getRGB(_u,a1(n)),t.buffers.color.setClear(_u.r,_u.g,_u.b,h,s)}function c(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,h=1){a.set(v),o=h,x(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,x(a,o)},render:g,addToRenderList:M,dispose:c}}function cT(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,a=!1;function o(I,P,k,N,V){let O=!1;const D=p(I,N,k,P);s!==D&&(s=D,u(s.object)),O=m(I,N,k,V),O&&g(I,N,k,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,_(I,P,k,N),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return n.createVertexArray()}function u(I){return n.bindVertexArray(I)}function d(I){return n.deleteVertexArray(I)}function p(I,P,k,N){const V=N.wireframe===!0;let O=i[P.id];O===void 0&&(O={},i[P.id]=O);const D=I.isInstancedMesh===!0?I.id:0;let W=O[D];W===void 0&&(W={},O[D]=W);let F=W[k.id];F===void 0&&(F={},W[k.id]=F);let R=F[V];return R===void 0&&(R=f(l()),F[V]=R),R}function f(I){const P=[],k=[],N=[];for(let V=0;V<t;V++)P[V]=0,k[V]=0,N[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:k,attributeDivisors:N,object:I,attributes:{},index:null}}function m(I,P,k,N){const V=s.attributes,O=P.attributes;let D=0;const W=k.getAttributes();for(const F in W)if(W[F].location>=0){const U=V[F];let re=O[F];if(re===void 0&&(F==="instanceMatrix"&&I.instanceMatrix&&(re=I.instanceMatrix),F==="instanceColor"&&I.instanceColor&&(re=I.instanceColor)),U===void 0||U.attribute!==re||re&&U.data!==re.data)return!0;D++}return s.attributesNum!==D||s.index!==N}function g(I,P,k,N){const V={},O=P.attributes;let D=0;const W=k.getAttributes();for(const F in W)if(W[F].location>=0){let U=O[F];U===void 0&&(F==="instanceMatrix"&&I.instanceMatrix&&(U=I.instanceMatrix),F==="instanceColor"&&I.instanceColor&&(U=I.instanceColor));const re={};re.attribute=U,U&&U.data&&(re.data=U.data),V[F]=re,D++}s.attributes=V,s.attributesNum=D,s.index=N}function M(){const I=s.newAttributes;for(let P=0,k=I.length;P<k;P++)I[P]=0}function x(I){c(I,0)}function c(I,P){const k=s.newAttributes,N=s.enabledAttributes,V=s.attributeDivisors;k[I]=1,N[I]===0&&(n.enableVertexAttribArray(I),N[I]=1),V[I]!==P&&(n.vertexAttribDivisor(I,P),V[I]=P)}function v(){const I=s.newAttributes,P=s.enabledAttributes;for(let k=0,N=P.length;k<N;k++)P[k]!==I[k]&&(n.disableVertexAttribArray(k),P[k]=0)}function h(I,P,k,N,V,O,D){D===!0?n.vertexAttribIPointer(I,P,k,V,O):n.vertexAttribPointer(I,P,k,N,V,O)}function _(I,P,k,N){M();const V=N.attributes,O=k.getAttributes(),D=P.defaultAttributeValues;for(const W in O){const F=O[W];if(F.location>=0){let R=V[W];if(R===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(R=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(R=I.instanceColor)),R!==void 0){const U=R.normalized,re=R.itemSize,pe=e.get(R);if(pe===void 0)continue;const Z=pe.buffer,z=pe.type,K=pe.bytesPerElement,Q=z===n.INT||z===n.UNSIGNED_INT||R.gpuType===o0;if(R.isInterleavedBufferAttribute){const le=R.data,ve=le.isInterleavedBuffer===!0?le.stride:le.itemSize,Y=R.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let ne=0;ne<F.locationSize;ne++)c(F.location+ne,le.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let ne=0;ne<F.locationSize;ne++)x(F.location+ne);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let ne=0;ne<F.locationSize;ne++)h(F.location+ne,re/F.locationSize,z,U,ve*K,(Y+re/F.locationSize*ne)*K,Q)}else{if(R.isInstancedBufferAttribute){for(let le=0;le<F.locationSize;le++)c(F.location+le,R.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=R.meshPerAttribute*R.count)}else for(let le=0;le<F.locationSize;le++)x(F.location+le);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let le=0;le<F.locationSize;le++)h(F.location+le,re/F.locationSize,z,U,re*K,re/F.locationSize*le*K,Q)}}else if(D!==void 0){const U=D[W];if(U!==void 0)switch(U.length){case 2:n.vertexAttrib2fv(F.location,U);break;case 3:n.vertexAttrib3fv(F.location,U);break;case 4:n.vertexAttrib4fv(F.location,U);break;default:n.vertexAttrib1fv(F.location,U)}}}}v()}function E(){C();for(const I in i){const P=i[I];for(const k in P){const N=P[k];for(const V in N){const O=N[V];for(const D in O)d(O[D].object),delete O[D];delete N[V]}}delete i[I]}}function T(I){if(i[I.id]===void 0)return;const P=i[I.id];for(const k in P){const N=P[k];for(const V in N){const O=N[V];for(const D in O)d(O[D].object),delete O[D];delete N[V]}}delete i[I.id]}function y(I){for(const P in i){const k=i[P];for(const N in k){const V=k[N];if(V[I.id]===void 0)continue;const O=V[I.id];for(const D in O)d(O[D].object),delete O[D];delete V[I.id]}}}function S(I){for(const P in i){const k=i[P],N=I.isInstancedMesh===!0?I.id:0,V=k[N];if(V!==void 0){for(const O in V){const D=V[O];for(const W in D)d(D[W].object),delete D[W];delete V[O]}delete k[N],Object.keys(k).length===0&&delete i[P]}}}function C(){A(),a=!0,s!==r&&(s=r,u(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:M,enableAttribute:x,disableUnusedAttributes:v}}function fT(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function a(l,u,d){d!==0&&(n.drawArraysInstanced(i,l,u,d),t.update(u,i,d))}function o(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,d);let f=0;for(let m=0;m<d;m++)f+=u[m];t.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function hT(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const y=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(y){return!(y!==nr&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){const S=y===Hn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==ui&&y!==Hi&&!S&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const d=l(u);d!==u&&($e("WebGLRenderer:",u,"not supported, using",d,"instead."),u=d);const p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&$e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),c=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),h=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:x,maxAttributes:c,maxVertexUniforms:v,maxVaryings:h,maxFragmentUniforms:_,maxSamples:E,samples:T}}function dT(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new kr,o=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){const m=p.length!==0||f||i!==0||r;return r=f,i=p.length,m},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,f){t=d(p,f,0)},this.setState=function(p,f,m){const g=p.clippingPlanes,M=p.clipIntersection,x=p.clipShadows,c=n.get(p);if(!r||g===null||g.length===0||s&&!x)s?d(null):u();else{const v=s?0:i,h=v*4;let _=c.clippingState||null;l.value=_,_=d(g,f,h,m);for(let E=0;E!==h;++E)_[E]=t[E];c.clippingState=_,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=v}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(p,f,m,g){const M=p!==null?p.length:0;let x=null;if(M!==0){if(x=l.value,g!==!0||x===null){const c=m+M*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(x===null||x.length<c)&&(x=new Float32Array(c));for(let h=0,_=m;h!==M;++h,_+=4)a.copy(p[h]).applyMatrix4(v,o),a.normal.toArray(x,_),x[_+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,x}}class M0 extends Gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new i1(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ci(5,5,5),s=new gn({name:"CubemapFromEquirect",uniforms:Ya(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Cn,blending:bs});s.uniforms.tEquirect.value=t;const a=new ht(r,s),o=t.minFilter;return t.minFilter===Xr&&(t.minFilter=Kn),new tp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}const Pg=256,pT=3,mT=20,d1=256,p1=16,gT=3,vT=new $,_T=new Ye;class _l{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new tp(1,10,null),this._boxMesh=new ht(new ci(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=vT}=s,l=this._renderer;this._setSize(a);const u=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);const p=l.autoClear,f=l.autoClearColor,m=l.autoClearDepth,g=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(_T));const x=new tp(i,r,d);return x.position.copy(o),x.update(l,e),l.autoClear=p,l.autoClearColor=f,l.autoClearDepth=m,l.autoClearStencil=g,e.background=M,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ig(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Pg,HS(e))}_fromTexture(e,t){e.mapping===Ha||e.mapping===fl?this._setSize(e.image.length===0?Pg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Lg(e,!1,!1),i=Math.log2(e)-pT;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Lg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ha||e.mapping===fl?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ig()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=xT(),this._integrationMaterial=yT());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/p1);for(let a=0;a<=i;a++){const o=_l.lodToRoughness(a,i);if(a>i-gT)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(d1*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=MT());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function Lg(n,e,t){return new M0(n,{minFilter:Xr,generateMipmaps:e,type:Hn,colorSpace:wc,depthBuffer:t})}function Tl(n,e,t){return new gn({name:n,uniforms:e,vertexShader:je.cube_vert,fragmentShader:t,side:Cn,blending:bs,depthTest:!1,depthWrite:!1})}function xT(){return Tl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${d1}u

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
	`)}function yT(){return Tl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:p1}},`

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
	`)}function MT(){return Tl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mT}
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
	`)}function Ig(){return Tl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Dg(){return Tl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ST(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,m=!1){return f==null?null:m?a(f):s(f)}function s(f){if(f&&f.isTexture){const m=f.mapping;if(m===If||m===Df)if(e.has(f)){const g=e.get(f).texture;return o(g,f.mapping)}else{const g=f.image;if(g&&g.height>0){const M=new M0(g.height);return M.fromEquirectangularTexture(n,f),e.set(f,M),f.addEventListener("dispose",u),o(M.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const m=f.mapping,g=m===If||m===Df,M=m===Ha||m===fl;if(g||M){let x=t.get(f);const c=x!==void 0?x.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==c)return i===null&&(i=new _l(n)),x=g?i.fromEquirectangular(f,x):i.fromCubemap(f,x),x.texture.pmremVersion=f.pmremVersion,t.set(f,x),x.texture;if(x!==void 0)return x.texture;{const v=f.image;return g&&v&&v.height>0||M&&v&&l(v)?(i===null&&(i=new _l(n)),x=g?i.fromEquirectangular(f):i.fromCubemap(f),x.texture.pmremVersion=f.pmremVersion,t.set(f,x),f.addEventListener("dispose",d),x.texture):null}}}return f}function o(f,m){return m===If?f.mapping=Ha:m===Df&&(f.mapping=fl),f}function l(f){let m=0;const g=6;for(let M=0;M<g;M++)f[M]!==void 0&&m++;return m===g}function u(f){const m=f.target;m.removeEventListener("dispose",u);const g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function d(f){const m=f.target;m.removeEventListener("dispose",d);const g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:p}}function wT(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&$u("WebGLRenderer: "+i+" extension not supported."),r}}}function ET(n,e,t,i){const r={},s=new WeakMap,a=new FinalizationRegistry(g=>delete r[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const x in g.attributes)e.remove(g.attributes[x]);g.removeEventListener("dispose",o),delete r[g.id],a.unregister(g);const M=s.get(g);M&&(e.remove(M),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function u(g,M){return r[M.id]!==void 0||(M.addEventListener("dispose",o),r[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function d(g){const M=g.attributes;for(const x in M)e.update(M[x],n.ARRAY_BUFFER)}function p(g){const M=g.index,x=g.attributes.position;let c=0;if(x===void 0)return;const v=M!==null?M.array.length:x.array.length/3-1,h=x.count>=65535?Jx:Qx,_=new h(Math.ceil(v/3)*6,1),E=_.array;if(M!==null){const y=M.array;c=M.version;for(let S=0,C=0;S<v;S+=3){const A=y[S+0],I=y[S+1],P=y[S+2];E[C++]=A,E[C++]=I,E[C++]=I,E[C++]=P,E[C++]=P,E[C++]=A}}else{c=x.version;for(let y=0,S=0;y<v;y+=3){const C=y+0,A=y+1,I=y+2;E[S++]=C,E[S++]=A,E[S++]=A,E[S++]=I,E[S++]=I,E[S++]=C}}_.version=c;const T=s.get(g);T&&e.remove(T),s.set(g,_)}function f(g){const M=s.get(g);if(M){const x=g.index;x!==null&&M.version<x.version&&p(g)}else p(g);return s.get(g)}function m(){for(const g in r){const M=r[g].deref();M!==void 0&&l(M)}}return{get:u,update:d,getWireframeAttribute:f,dispose:m}}function TT(n,e,t){let i;function r(p){i=p}let s,a;function o(p){s=p.type,a=p.bytesPerElement}function l(p,f){n.drawElements(i,f,s,p*a),t.update(f,i,1)}function u(p,f,m){m!==0&&(n.drawElementsInstanced(i,f,s,p*a,m),t.update(f,i,m))}function d(p,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,p,0,m);let M=0;for(let x=0;x<m;x++)M+=f[x];t.update(M,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=d}function bT(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:pt("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function AT(n,e,t){const i=new WeakMap,r=new kt;function s(a,o,l){const u=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=d!==void 0?d.length:0;let f=i.get(o);if(f===void 0||f.count!==p){let A=function(){S.dispose(),i.delete(o),o.removeEventListener("dispose",A)};var m=A;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,M=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,c=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],h=o.morphAttributes.color||[];let _=0;g===!0&&(_=1),M===!0&&(_=2),x===!0&&(_=3);let E=o.attributes.position.count*_,T=1;E>e.maxTextureSize&&(T=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const y=new Float32Array(E*T*4*p),S=new qx(y,E,T,p);S.type=Hi,S.needsUpdate=!0;const C=_*4;for(let I=0;I<p;I++){const P=c[I],k=v[I],N=h[I],V=E*T*4*I;for(let O=0;O<P.count;O++){const D=O*C;g===!0&&(r.fromBufferAttribute(P,O),y[V+D+0]=r.x,y[V+D+1]=r.y,y[V+D+2]=r.z,y[V+D+3]=0),M===!0&&(r.fromBufferAttribute(k,O),y[V+D+4]=r.x,y[V+D+5]=r.y,y[V+D+6]=r.z,y[V+D+7]=0),x===!0&&(r.fromBufferAttribute(N,O),y[V+D+8]=r.x,y[V+D+9]=r.y,y[V+D+10]=r.z,y[V+D+11]=N.itemSize===4?r.w:1)}}f={count:p,texture:S,size:new Ge(E,T)},i.set(o,f),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let x=0;x<u.length;x++)g+=u[x];const M=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",M),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function RT(n,e,t,i,r){let s=new WeakMap;function a(u){const d=r.render.frame,p=u.geometry,f=e.get(u,p);if(s.get(f)!==d&&(e.update(f),s.set(f,d)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==d&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),s.set(u,d))),u.isSkinnedMesh){const m=u.skeleton;s.get(m)!==d&&(m.update(),s.set(m,d))}return f}function o(){s=new WeakMap}function l(u){const d=u.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}const CT={[t0]:"LINEAR_TONE_MAPPING",[n0]:"REINHARD_TONE_MAPPING",[i0]:"CINEON_TONE_MAPPING",[Qc]:"ACES_FILMIC_TONE_MAPPING",[s0]:"AGX_TONE_MAPPING",[a0]:"NEUTRAL_TONE_MAPPING",[r0]:"CUSTOM_TONE_MAPPING"};function PT(n,e,t,i,r,s){const a=new Gn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,u=null;const d=new Dt;d.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Qe([0,2,0,0,2,0],2));const p=new o1({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ht(d,p),m=new y0(-1,1,1,-1,0,1);let g=null,M=null,x=!1,c,v=null,h=[],_=!1;this.setSize=function(E,T){a.setSize(E,T),o!==null&&o.setSize(E,T),l!==null&&l.setSize(E,T);for(let y=0;y<h.length;y++){const S=h[y];S.setSize&&S.setSize(E,T)}},this.setEffects=function(E){h=E,_=h.length>0&&h[0].isRenderPass===!0;const T=a.width,y=a.height;h.length>0&&o===null&&(o=new Gn(T,y,{type:Hn,depthBuffer:!1,stencilBuffer:!1}),l=new Gn(T,y,{type:Hn,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&h.some(C=>C.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&u===null&&(u=new Xa(T,y),s===!0&&(u.format=Yr,u.type=Ga)),a.dispose(),a.depthTexture=S?u:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let C=0;C<h.length;C++){const A=h[C];A.setSize&&A.setSize(T,y),S&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(u)}},this.begin=function(E,T){if(x||E.toneMapping===Sr&&h.length===0)return!1;if(v=T,T!==null){const y=T.width,S=T.height;(a.width!==y||a.height!==S)&&this.setSize(y,S)}return _===!1&&E.setRenderTarget(a),c=E.toneMapping,E.toneMapping=Sr,!0},this.hasRenderPass=function(){return _},this.end=function(E,T){E.toneMapping=c,x=!0;let y=a,S=o;for(let C=0;C<h.length;C++){const A=h[C];A.enabled!==!1&&(A.render(E,S,y,T),A.needsSwap!==!1&&(y=S,S=S===o?l:o))}if(g!==E.outputColorSpace||M!==E.toneMapping){g=E.outputColorSpace,M=E.toneMapping,p.defines={},st.getTransfer(g)===vt&&(p.defines.SRGB_TRANSFER="");const C=CT[M];C&&(p.defines[C]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=y.texture,E.setRenderTarget(v),E.render(f,m),v=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),d.dispose(),p.dispose()}}const m1=new Pn,g1=new Xa(1,1),v1=new r1(1),_1=new qx,x1=new $S,y1=new i1,Ng=[],Ug=[],Fg=new Float32Array(16),Og=new Float32Array(9),zg=new Float32Array(4);function Qa(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Ng[r];if(s===void 0&&(s=new Float32Array(r),Ng[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function nn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function rn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function tf(n,e){let t=Ug[e];t===void 0&&(t=new Int32Array(e),Ug[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function LT(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function IT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2fv(this.addr,e),rn(t,e)}}function DT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;n.uniform3fv(this.addr,e),rn(t,e)}}function NT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4fv(this.addr,e),rn(t,e)}}function UT(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,i))return;zg.set(i),n.uniformMatrix2fv(this.addr,!1,zg),rn(t,i)}}function FT(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,i))return;Og.set(i),n.uniformMatrix3fv(this.addr,!1,Og),rn(t,i)}}function OT(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,i))return;Fg.set(i),n.uniformMatrix4fv(this.addr,!1,Fg),rn(t,i)}}function zT(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function kT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2iv(this.addr,e),rn(t,e)}}function BT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;n.uniform3iv(this.addr,e),rn(t,e)}}function HT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4iv(this.addr,e),rn(t,e)}}function GT(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function VT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2uiv(this.addr,e),rn(t,e)}}function WT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;n.uniform3uiv(this.addr,e),rn(t,e)}}function XT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4uiv(this.addr,e),rn(t,e)}}function nf(n){return n.version===0&&(n.compareFunction=Vx,n.needsUpdate=!0),n}function YT(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=nf(g1):s=m1,t.setTexture2D(e||s,r)}function $T(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||x1,r)}function qT(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=nf(v1):s=y1,t.setTextureCube(e||s,r)}function KT(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||_1,r)}function ZT(n){switch(n){case 5126:return LT;case 35664:return IT;case 35665:return DT;case 35666:return NT;case 35674:return UT;case 35675:return FT;case 35676:return OT;case 5124:case 35670:return zT;case 35667:case 35671:return kT;case 35668:case 35672:return BT;case 35669:case 35673:return HT;case 5125:return GT;case 36294:return VT;case 36295:return WT;case 36296:return XT;case 35678:case 36198:case 36298:case 36306:case 35682:return YT;case 35679:case 36299:case 36307:return $T;case 35680:case 36300:case 36308:case 36293:return qT;case 36289:case 36303:case 36311:case 36292:return KT}}function QT(n,e){n.uniform1fv(this.addr,e)}function JT(n,e){const t=Qa(e,this.size,2);n.uniform2fv(this.addr,t)}function jT(n,e){const t=Qa(e,this.size,3);n.uniform3fv(this.addr,t)}function eb(n,e){const t=Qa(e,this.size,4);n.uniform4fv(this.addr,t)}function tb(n,e){const t=Qa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function nb(n,e){const t=Qa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function ib(n,e){const t=Qa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function rb(n,e){n.uniform1iv(this.addr,e)}function sb(n,e){n.uniform2iv(this.addr,e)}function ab(n,e){n.uniform3iv(this.addr,e)}function ob(n,e){n.uniform4iv(this.addr,e)}function lb(n,e){n.uniform1uiv(this.addr,e)}function ub(n,e){n.uniform2uiv(this.addr,e)}function cb(n,e){n.uniform3uiv(this.addr,e)}function fb(n,e){n.uniform4uiv(this.addr,e)}function hb(n,e,t){const i=this.cache,r=e.length,s=tf(t,r);nn(i,s)||(n.uniform1iv(this.addr,s),rn(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=nf(g1):a=m1;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function db(n,e,t){const i=this.cache,r=e.length,s=tf(t,r);nn(i,s)||(n.uniform1iv(this.addr,s),rn(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||x1,s[a])}function pb(n,e,t){const i=this.cache,r=e.length,s=tf(t,r);nn(i,s)||(n.uniform1iv(this.addr,s),rn(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=nf(v1):a=y1;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function mb(n,e,t){const i=this.cache,r=e.length,s=tf(t,r);nn(i,s)||(n.uniform1iv(this.addr,s),rn(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||_1,s[a])}function gb(n){switch(n){case 5126:return QT;case 35664:return JT;case 35665:return jT;case 35666:return eb;case 35674:return tb;case 35675:return nb;case 35676:return ib;case 5124:case 35670:return rb;case 35667:case 35671:return sb;case 35668:case 35672:return ab;case 35669:case 35673:return ob;case 5125:return lb;case 36294:return ub;case 36295:return cb;case 36296:return fb;case 35678:case 36198:case 36298:case 36306:case 35682:return hb;case 35679:case 36299:case 36307:return db;case 35680:case 36300:case 36308:case 36293:return pb;case 36289:case 36303:case 36311:case 36292:return mb}}class vb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=ZT(t.type)}}class _b{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gb(t.type)}}class xb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const lh=/(\w+)(\])?(\[|\.)?/g;function kg(n,e){n.seq.push(e),n.map[e.id]=e}function yb(n,e,t){const i=n.name,r=i.length;for(lh.lastIndex=0;;){const s=lh.exec(i),a=lh.lastIndex;let o=s[1];const l=s[2]==="]",u=s[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===r){kg(t,u===void 0?new vb(o,n,e):new _b(o,n,e));break}else{let p=t.map[o];p===void 0&&(p=new xb(o),kg(t,p)),t=p}}}class qu{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);yb(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function Bg(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Mb=37297;let Sb=0;function wb(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Hg=new qe;function Eb(n){st._getMatrix(Hg,st.workingColorSpace,n);const e=`mat3( ${Hg.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case Ec:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Gg(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+wb(n.getShaderSource(e),o)}else return s}function Tb(n,e){const t=Eb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const bb={[t0]:"Linear",[n0]:"Reinhard",[i0]:"Cineon",[Qc]:"ACESFilmic",[s0]:"AgX",[a0]:"Neutral",[r0]:"Custom"};function Ab(n,e){const t=bb[e];return t===void 0?($e("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const xu=new $;function Rb(){st.getLuminanceCoefficients(xu);const n=xu.x.toFixed(4),e=xu.y.toFixed(4),t=xu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lo).join(`
`)}function Pb(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Lb(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Lo(n){return n!==""}function Vg(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Wg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ib=/^[ \t]*#include +<([\w\d./]+)>/gm;function np(n){return n.replace(Ib,Db)}function Db(n,e){const t=je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return np(t)}const Nb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xg(n){return n.replace(Nb,Ub)}function Ub(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Yg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const Fb={[Gu]:"SHADOWMAP_TYPE_PCF",[Po]:"SHADOWMAP_TYPE_VSM"};function Ob(n){return Fb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const zb={[fl]:"ENVMAP_MODE_REFRACTION"};function kb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":zb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Bb={[Zc]:"ENVMAP_BLENDING_MULTIPLY",[TS]:"ENVMAP_BLENDING_MIX",[bS]:"ENVMAP_BLENDING_ADD"};function Hb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Bb[n.combine]||"ENVMAP_BLENDING_NONE"}function Gb(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Ob(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=kb(t),p=Hb(t),f=Cb(t),m=Pb(s),g=r.createProgram();let M,x,c=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Lo).join(`
`),M.length>0&&(M+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Lo).join(`
`),x.length>0&&(x+=`
`)):(M=[Yg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lo).join(`
`),x=[Yg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Sr?"#define TONE_MAPPING":"",t.toneMapping!==Sr?je.tonemapping_pars_fragment:"",t.toneMapping!==Sr?Ab("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Tb("linearToOutputTexel",t.outputColorSpace),Rb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Lo).join(`
`)),a=np(a),a=Vg(a,t),a=Wg(a,t),o=np(o),o=Vg(o,t),o=Wg(o,t),a=Xg(a),o=Xg(o),t.isRawShaderMaterial!==!0&&(c=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,x=["#define varying in",t.glslVersion===qm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===qm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const v=c+M+a,h=c+x+o,_=Bg(r,r.VERTEX_SHADER,v),E=Bg(r,r.FRAGMENT_SHADER,h);r.attachShader(g,_),r.attachShader(g,E),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function T(A){if(n.debug.checkShaderErrors){const I=r.getProgramInfoLog(g)||"",P=r.getShaderInfoLog(_)||"",k=r.getShaderInfoLog(E)||"",N=I.trim(),V=P.trim(),O=k.trim();let D=!0,W=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,_,E);else{const F=Gg(r,_,"vertex"),R=Gg(r,E,"fragment");pt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+N+`
`+F+`
`+R)}else N!==""?$e("WebGLProgram: Program Info Log:",N):(V===""||O==="")&&(W=!1);W&&(A.diagnostics={runnable:D,programLog:N,vertexShader:{log:V,prefix:M},fragmentShader:{log:O,prefix:x}})}r.deleteShader(_),r.deleteShader(E),y=new qu(r,g),S=Lb(r,g)}let y;this.getUniforms=function(){return y===void 0&&T(this),y};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(g,Mb)),C},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Sb++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=E,this}let Vb=0;class Wb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Xb(e),t.set(e,i)),i}}class Xb{constructor(e){this.id=Vb++,this.code=e,this.usedTimes=0}}function Yb(n){return n===Us||n===Mc||n===Sc}function $b(n,e,t,i,r,s){const a=new Kx,o=new Wb,l=new Set,u=[],d=new Map,p=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,S,C,A,I,P){const k=A.fog,N=I.geometry,V=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,O=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,D=e.get(y.envMap||V,O),W=f[y.type];let F=i.precision;y.precision!==null&&(F=i.getMaxPrecision(y.precision),F!==y.precision&&$e("WebGLProgram.getParameters:",y.precision,"not supported, using",F,"instead."));const R=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,U=R!==void 0?R.length:0;let re=0;N.morphAttributes.position!==void 0&&(re=1),N.morphAttributes.normal!==void 0&&(re=2),N.morphAttributes.color!==void 0&&(re=3);let pe,Z,z,K;if(W){const we=er[W];pe=we.vertexShader,Z=we.fragmentShader}else{pe=y.vertexShader,Z=y.fragmentShader;const we=o.getVertexShaderStage(y),Je=o.getFragmentShaderStage(y);o.update(y,we,Je),z=we.id,K=Je.id}const Q=n.getRenderTarget(),le=n.state.buffers.depth.getReversed(),ve=I.isInstancedMesh===!0,Y=I.isBatchedMesh===!0,ne=!!y.map,ae=!!y.matcap,ge=!!D,_e=ge&&D.isPMREMTexture===!0,Ie=!!y.aoMap,Ne=!!y.lightMap,Ae=!!y.bumpMap&&y.wireframe===!1,Ue=!!y.normalMap,Ze=!!y.displacementMap,Xe=!!y.emissiveMap,ut=!!y.metalnessMap,Mt=!!y.roughnessMap,Rt=y.anisotropy>0,q=y.clearcoat>0,fn=y.diffuseRoughness>0,at=y.dispersion>0,ot=y.retroreflectivity>0,be=y.iridescence>0,nt=y.sheen>0,Fe=y.transmission>0,We=Rt&&!!y.anisotropyMap,L=q&&!!y.clearcoatMap,w=q&&!!y.clearcoatNormalMap,B=q&&!!y.clearcoatRoughnessMap,ie=fn&&!!y.diffuseRoughnessMap,se=be&&!!y.iridescenceMap,fe=be&&!!y.iridescenceThicknessMap,xe=nt&&!!y.sheenColorMap,ce=nt&&!!y.sheenRoughnessMap,he=!!y.specularMap,Se=!!y.specularColorMap,H=!!y.specularIntensityMap,de=Fe&&!!y.transmissionMap,ue=Fe&&!!y.thicknessMap,Te=!!y.gradientMap,Ee=!!y.alphaMap,G=y.alphaTest>0,te=!!y.alphaHash,me=!!y.extensions;let J=Sr;y.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(J=n.toneMapping);const ye=_e?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,ze={shaderID:W,shaderType:y.type,shaderName:y.name,vertexShader:pe,fragmentShader:Z,defines:y.defines,customVertexShaderID:z,customFragmentShaderID:K,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:F,batching:Y,batchingColor:Y&&I._colorsTexture!==null,instancing:ve,instancingColor:ve&&I.instanceColor!==null,instancingMorph:ve&&I.morphTexture!==null,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:ne,matcap:ae,envMap:ge,envMapMode:ge&&D.mapping,envMapPMREM:_e,envMapMaxLod:_e?ye.length-1:null,envMapSize:_e?ye[0].width:null,aoMap:Ie,lightMap:Ne,bumpMap:Ae,normalMap:Ue,displacementMap:Ze,emissiveMap:Xe,normalMapObjectSpace:Ue&&y.normalMapType===CS,normalMapTangentSpace:Ue&&y.normalMapType===Va,packedNormalMap:Ue&&y.normalMapType===Va&&Yb(y.normalMap.format),metalnessMap:ut,roughnessMap:Mt,anisotropy:Rt,anisotropyMap:We,clearcoat:q,clearcoatMap:L,clearcoatNormalMap:w,clearcoatRoughnessMap:B,diffuseRoughness:fn,diffuseRoughnessMap:ie,dispersion:at,retroreflection:ot,iridescence:be,iridescenceMap:se,iridescenceThicknessMap:fe,sheen:nt,sheenColorMap:xe,sheenRoughnessMap:ce,specularMap:he,specularColorMap:Se,specularIntensityMap:H,transmission:Fe,transmissionMap:de,thicknessMap:ue,gradientMap:Te,opaque:y.transparent===!1&&y.blending===Pa&&y.alphaToCoverage===!1,alphaMap:Ee,alphaTest:G,alphaHash:te,combine:y.combine,mapUv:ne&&m(y.map.channel),aoMapUv:Ie&&m(y.aoMap.channel),lightMapUv:Ne&&m(y.lightMap.channel),bumpMapUv:Ae&&m(y.bumpMap.channel),normalMapUv:Ue&&m(y.normalMap.channel),displacementMapUv:Ze&&m(y.displacementMap.channel),emissiveMapUv:Xe&&m(y.emissiveMap.channel),metalnessMapUv:ut&&m(y.metalnessMap.channel),roughnessMapUv:Mt&&m(y.roughnessMap.channel),anisotropyMapUv:We&&m(y.anisotropyMap.channel),clearcoatMapUv:L&&m(y.clearcoatMap.channel),clearcoatNormalMapUv:w&&m(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&m(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&m(y.diffuseRoughnessMap.channel),iridescenceMapUv:se&&m(y.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&m(y.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&m(y.sheenColorMap.channel),sheenRoughnessMapUv:ce&&m(y.sheenRoughnessMap.channel),specularMapUv:he&&m(y.specularMap.channel),specularColorMapUv:Se&&m(y.specularColorMap.channel),specularIntensityMapUv:H&&m(y.specularIntensityMap.channel),transmissionMapUv:de&&m(y.transmissionMap.channel),thicknessMapUv:ue&&m(y.thicknessMap.channel),alphaMapUv:Ee&&m(y.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Ue||Rt),vertexNormals:!!N.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!N.attributes.uv&&(ne||Ee),fog:!!k,useFog:y.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||N.attributes.normal===void 0&&Ue===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:le,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:re,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:P.filter(we=>we.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:J,decodeVideoTexture:ne&&y.map.isVideoTexture===!0&&st.getTransfer(y.map.colorSpace)===vt,decodeVideoTextureEmissive:Xe&&y.emissiveMap.isVideoTexture===!0&&st.getTransfer(y.emissiveMap.colorSpace)===vt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===li,flipSided:y.side===Cn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:me&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&y.extensions.multiDraw===!0||Y)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function M(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const C in y.defines)S.push(C),S.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(x(S,y),c(S,y),S.push(n.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function x(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function c(y,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function v(y){const S=f[y.type];let C;if(S){const A=er[S];C=vl.clone(A.uniforms)}else C=y.uniforms;return C}function h(y,S){let C=d.get(S);return C!==void 0?++C.usedTimes:(C=new Gb(n,S,y,r),u.push(C),d.set(S,C)),C}function _(y){if(--y.usedTimes===0){const S=u.indexOf(y);u[S]=u[u.length-1],u.pop(),d.delete(y.cacheKey),y.destroy()}}function E(y){o.remove(y)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:v,acquireProgram:h,releaseProgram:_,releaseShaderCache:E,programs:u,dispose:T}}function qb(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Kb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function $g(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function qg(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(f){let m=0;return f.isInstancedMesh&&(m+=2),f.isSkinnedMesh&&(m+=1),m}function o(f,m,g,M,x,c){let v=n[e];return v===void 0?(v={id:f.id,object:f,geometry:m,material:g,materialVariant:a(f),groupOrder:M,renderOrder:f.renderOrder,z:x,group:c},n[e]=v):(v.id=f.id,v.object=f,v.geometry=m,v.material=g,v.materialVariant=a(f),v.groupOrder=M,v.renderOrder=f.renderOrder,v.z=x,v.group=c),e++,v}function l(f,m,g,M,x,c,v){v.reversedDepth===!0&&(x=-x);const h=o(f,m,g,M,x,c);g.transmission>0?i.push(h):g.transparent===!0?r.push(h):t.push(h)}function u(f,m,g,M,x,c){const v=o(f,m,g,M,x,c);g.transmission>0?i.unshift(v):g.transparent===!0?r.unshift(v):t.unshift(v)}function d(f,m){t.length>1&&t.sort(f||Kb),i.length>1&&i.sort(m||$g),r.length>1&&r.sort(m||$g)}function p(){for(let f=e,m=n.length;f<m;f++){const g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:p,sort:d}}function Zb(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new qg,n.set(i,[a])):r>=s.length?(a=new qg,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Qb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new $,color:new Ye};break;case"SpotLight":t={position:new $,direction:new $,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new $,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new $,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new $,halfWidth:new $,halfHeight:new $};break}return n[e.id]=t,t}}}function Jb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let jb=0;function eA(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function tA(n){const e=new Qb,t=Jb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new $);const r=new $,s=new _t,a=new _t;function o(u){let d=0,p=0,f=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let m=0,g=0,M=0,x=0,c=0,v=0,h=0,_=0,E=0,T=0,y=0,S=0,C=0,A=0;u.sort(eA);for(let P=0,k=u.length;P<k;P++){const N=u[P],V=N.color,O=N.intensity,D=N.distance;let W=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Us?W=N.shadow.map.texture:W=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)d+=V.r*O,p+=V.g*O,f+=V.b*O;else if(N.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(N.sh.coefficients[F],O);A++}else if(N.isSunLight){const F=e.get(N);if(F.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const R=N.shadow,U=t.get(N);U.shadowIntensity=R.intensity,U.shadowBias=R.bias,U.shadowNormalBias=R.normalBias,U.shadowRadius=R.radius,U.shadowMapSize.copy(R.mapSize).multiply(R.getFrameExtents()),i.sunShadow[g]=U,i.sunShadowMap[g]=W;const re=R.getViewportCount();for(let pe=0;pe<re;pe++)i.sunShadowMatrix[M+pe]=R.getMatrix(pe),i.sunShadowCascade[M+pe]=R._cascadeData[pe];M+=re,g++}i.sun[m]=F,m++}else if(N.isDirectionalLight){const F=e.get(N);if(F.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const R=N.shadow,U=t.get(N);U.shadowIntensity=R.intensity,U.shadowBias=R.bias,U.shadowNormalBias=R.normalBias,U.shadowRadius=R.radius,U.shadowMapSize=R.mapSize,i.directionalShadow[x]=U,i.directionalShadowMap[x]=W,i.directionalShadowMatrix[x]=N.shadow.matrix,E++}i.directional[x]=F,x++}else if(N.isSpotLight){const F=e.get(N);F.position.setFromMatrixPosition(N.matrixWorld),F.color.copy(V).multiplyScalar(O),F.distance=D,F.coneCos=Math.cos(N.angle),F.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),F.decay=N.decay,i.spot[v]=F;const R=N.shadow;if(N.map&&(i.spotLightMap[S]=N.map,S++,R.updateMatrices(N),N.castShadow&&C++),i.spotLightMatrix[v]=R.matrix,N.castShadow){const U=t.get(N);U.shadowIntensity=R.intensity,U.shadowBias=R.bias,U.shadowNormalBias=R.normalBias,U.shadowRadius=R.radius,U.shadowMapSize=R.mapSize,i.spotShadow[v]=U,i.spotShadowMap[v]=W,y++}v++}else if(N.isRectAreaLight){const F=e.get(N);F.color.copy(V).multiplyScalar(O),F.halfWidth.set(N.width*.5,0,0),F.halfHeight.set(0,N.height*.5,0),i.rectArea[h]=F,h++}else if(N.isPointLight){const F=e.get(N);if(F.color.copy(N.color).multiplyScalar(N.intensity),F.distance=N.distance,F.decay=N.decay,N.castShadow){const R=N.shadow,U=t.get(N);U.shadowIntensity=R.intensity,U.shadowBias=R.bias,U.shadowNormalBias=R.normalBias,U.shadowRadius=R.radius,U.shadowMapSize=R.mapSize,U.shadowCameraNear=R.camera.near,U.shadowCameraFar=R.camera.far,i.pointShadow[c]=U,i.pointShadowMap[c]=W,i.pointShadowMatrix[c]=N.shadow.matrix,T++}i.point[c]=F,c++}else if(N.isHemisphereLight){const F=e.get(N);F.skyColor.copy(N.color).multiplyScalar(O),F.groundColor.copy(N.groundColor).multiplyScalar(O),i.hemi[_]=F,_++}}h>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Le.LTC_FLOAT_1,i.rectAreaLTC2=Le.LTC_FLOAT_2):(i.rectAreaLTC1=Le.LTC_HALF_1,i.rectAreaLTC2=Le.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=p,i.ambient[2]=f;const I=i.hash;(I.sunLength!==m||I.directionalLength!==x||I.pointLength!==c||I.spotLength!==v||I.rectAreaLength!==h||I.hemiLength!==_||I.numSunShadows!==g||I.numDirectionalShadows!==E||I.numPointShadows!==T||I.numSpotShadows!==y||I.numSpotMaps!==S||I.numLightProbes!==A)&&(i.sun.length=m,i.directional.length=x,i.spot.length=v,i.rectArea.length=h,i.point.length=c,i.hemi.length=_,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+S-C,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=A,I.sunLength=m,I.directionalLength=x,I.pointLength=c,I.spotLength=v,I.rectAreaLength=h,I.hemiLength=_,I.numSunShadows=g,I.numDirectionalShadows=E,I.numPointShadows=T,I.numSpotShadows=y,I.numSpotMaps=S,I.numLightProbes=A,i.version=jb++)}function l(u,d){let p=0,f=0,m=0,g=0,M=0,x=0;const c=d.matrixWorldInverse;for(let v=0,h=u.length;v<h;v++){const _=u[v];if(_.isSunLight){const E=i.sun[p];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(c),p++}else if(_.isDirectionalLight){const E=i.directional[f];E.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(c),f++}else if(_.isSpotLight){const E=i.spot[g];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(c),E.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(c),g++}else if(_.isRectAreaLight){const E=i.rectArea[M];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(c),a.identity(),s.copy(_.matrixWorld),s.premultiply(c),a.extractRotation(s),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),M++}else if(_.isPointLight){const E=i.point[m];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(c),m++}else if(_.isHemisphereLight){const E=i.hemi[x];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(c),x++}}}return{setup:o,setupView:l,state:i}}function Kg(n){const e=new tA(n),t=[],i=[],r=[];function s(p){d.camera=p,t.length=0,i.length=0,r.length=0}function a(p){p.isLightProbeGrid?r.push(p):t.push(p)}function o(p){i.push(p)}function l(){e.setup(t),r.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function u(p){e.setupView(t,p)}const d={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:l,setupLightsView:u,pushLight:a,pushShadow:o}}function nA(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Kg(n),e.set(r,[o])):s>=a.length?(o=new Kg(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const iA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rA=`uniform sampler2D shadow_pass;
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
}`,sA=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],aA=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],Zg=new _t,yo=new $,uh=new $;function oA(n,e,t){let i=new gl;const r=new Ge,s=new Ge,a=new kt,o=new yw,l=new Mw,u={},d=t.maxTextureSize,p={[Ns]:Cn,[Cn]:Ns,[li]:li},f=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:iA,fragmentShader:rA}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const g=new Dt;g.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new ht(g,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gu;let c=this.type;this.render=function(T,y,S){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||T.length===0)return;this.type===Lx&&($e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gu);const C=n.getRenderTarget(),A=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),P=n.state;P.setBlending(bs),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const k=c!==this.type;k&&y.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(V=>V.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,V=T.length;N<V;N++){const O=T[N],D=O.shadow;if(D===void 0){$e("WebGLShadowMap:",O,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;r.copy(D.mapSize);const W=D.getFrameExtents();r.multiply(W),s.copy(D.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/W.x),r.x=s.x*W.x,D.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/W.y),r.y=s.y*W.y,D.mapSize.y=s.y));const F=n.state.buffers.depth.getReversed();if(D.camera._reversedDepth=F,D.map===null||k===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Po){if(O.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new Gn(r.x,r.y,{format:Us,type:Hn,minFilter:Kn,magFilter:Kn,generateMipmaps:!1}),D.map.texture.name=O.name+".shadowMap",D.map.depthTexture=new Xa(r.x,r.y,Hi),D.map.depthTexture.name=O.name+".shadowMapDepth",D.map.depthTexture.format=is,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=mn,D.map.depthTexture.magFilter=mn}else O.isPointLight?(D.map=new M0(r.x),D.map.depthTexture=new r1(r.x,ar)):(D.map=new Gn(r.x,r.y),D.map.depthTexture=new Xa(r.x,r.y,ar)),D.map.depthTexture.name=O.name+".shadowMap",D.map.depthTexture.format=is,this.type===Gu?(D.map.depthTexture.compareFunction=F?Gx:Hx,D.map.depthTexture.minFilter=Kn,D.map.depthTexture.magFilter=Kn):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=mn,D.map.depthTexture.magFilter=mn);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==r.x||D.map.height!==r.y)&&D.map.setSize(r.x,r.y);const R=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();O.isPointLight!==!0&&D.updateMatrices(O,S);const U=D.camera.layers.mask&4294967294?D.camera.layers:S.layers;for(let re=0;re<R;re++){const pe=D.getCamera(re);if(O.isPointLight){const Z=D.camera,z=D.matrix,K=O.distance||Z.far;K!==Z.far&&(Z.far=K,Z.updateProjectionMatrix()),yo.setFromMatrixPosition(O.matrixWorld),Z.position.copy(yo),uh.copy(Z.position),uh.add(sA[re]),Z.up.copy(aA[re]),Z.lookAt(uh),Z.updateMatrixWorld(),z.makeTranslation(-yo.x,-yo.y,-yo.z),Zg.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Zg,Z.coordinateSystem,Z.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)n.setRenderTarget(D.map,re),n.clear();else{re===0&&(n.setRenderTarget(D.map),n.clear());const Z=D.getViewport(re);a.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),P.viewport(a)}i=D.getFrustum(re),_(y,S,pe,O,U,this.type)}D.isPointLightShadow!==!0&&this.type===Po&&v(D,S),D.needsUpdate=!1}c=this.type,x.needsUpdate=!1,n.setRenderTarget(C,A,I)};function v(T,y){const S=e.update(M);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null?T.mapPass=new Gn(r.x,r.y,{format:Us,type:Hn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(y,null,S,f,M,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value.set(T.map.width,T.map.height),m.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(y,null,S,m,M,null)}function h(T,y,S,C){let A=null;const I=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)A=I;else if(A=S.isPointLight===!0?l:o,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){const P=A.uuid,k=y.uuid;let N=u[P];N===void 0&&(N={},u[P]=N);let V=N[k];V===void 0&&(V=A.clone(),N[k]=V,y.addEventListener("dispose",E)),A=V}if(A.visible=y.visible,A.wireframe=y.wireframe,C===Po?A.side=y.shadowSide!==null?y.shadowSide:y.side:A.side=y.shadowSide!==null?y.shadowSide:p[y.side],A.alphaMap=y.alphaMap,A.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,A.map=y.map,A.clipShadows=y.clipShadows,A.clippingPlanes=y.clippingPlanes,A.clipIntersection=y.clipIntersection,A.displacementMap=y.displacementMap,A.displacementScale=y.displacementScale,A.displacementBias=y.displacementBias,A.wireframeLinewidth=y.wireframeLinewidth,A.linewidth=y.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const P=n.properties.get(A);P.light=S}return A}function _(T,y,S,C,A,I){if(T.visible===!1)return;if(T.layers.test(A)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&I===Po)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);const N=e.update(T),V=T.material;if(Array.isArray(V)){const O=N.groups;for(let D=0,W=O.length;D<W;D++){const F=O[D],R=V[F.materialIndex];if(R&&R.visible){const U=h(T,R,C,I);T.onBeforeShadow(n,T,y,S,N,U,F),n.renderBufferDirect(S,null,N,U,T,F),T.onAfterShadow(n,T,y,S,N,U,F)}}}else if(V.visible){const O=h(T,V,C,I);T.onBeforeShadow(n,T,y,S,N,O,null),n.renderBufferDirect(S,null,N,O,T,null),T.onAfterShadow(n,T,y,S,N,O,null)}}const k=T.children;for(let N=0,V=k.length;N<V;N++)_(k[N],y,S,C,A,I)}function E(T){T.target.removeEventListener("dispose",E);for(const S in u){const C=u[S],A=T.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function lA(n,e){function t(){let H=!1;const de=new kt;let ue=null;const Te=new kt(0,0,0,0);return{setMask:function(Ee){ue!==Ee&&!H&&(n.colorMask(Ee,Ee,Ee,Ee),ue=Ee)},setLocked:function(Ee){H=Ee},setClear:function(Ee,G,te,me,J){J===!0&&(Ee*=me,G*=me,te*=me),de.set(Ee,G,te,me),Te.equals(de)===!1&&(n.clearColor(Ee,G,te,me),Te.copy(de))},reset:function(){H=!1,ue=null,Te.set(-1,0,0,0)}}}function i(){let H=!1,de=!1,ue=null,Te=null,Ee=null;return{setReversed:function(G){if(de!==G){const te=e.get("EXT_clip_control");G?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),de=G;const me=Ee;Ee=null,this.setClear(me)}},getReversed:function(){return de},setTest:function(G){G?le(n.DEPTH_TEST):ve(n.DEPTH_TEST)},setMask:function(G){ue!==G&&!H&&(n.depthMask(G),ue=G)},setFunc:function(G){if(de&&(G=kS[G]),Te!==G){switch(G){case pd:n.depthFunc(n.NEVER);break;case md:n.depthFunc(n.ALWAYS);break;case gd:n.depthFunc(n.LESS);break;case cl:n.depthFunc(n.LEQUAL);break;case vd:n.depthFunc(n.EQUAL);break;case _d:n.depthFunc(n.GEQUAL);break;case xd:n.depthFunc(n.GREATER);break;case yd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Te=G}},setLocked:function(G){H=G},setClear:function(G){Ee!==G&&(Ee=G,de&&(G=1-G),n.clearDepth(G))},reset:function(){H=!1,ue=null,Te=null,Ee=null,de=!1}}}function r(){let H=!1,de=null,ue=null,Te=null,Ee=null,G=null,te=null,me=null,J=null;return{setTest:function(ye){H||(ye?le(n.STENCIL_TEST):ve(n.STENCIL_TEST))},setMask:function(ye){de!==ye&&!H&&(n.stencilMask(ye),de=ye)},setFunc:function(ye,ze,we){(ue!==ye||Te!==ze||Ee!==we)&&(n.stencilFunc(ye,ze,we),ue=ye,Te=ze,Ee=we)},setOp:function(ye,ze,we){(G!==ye||te!==ze||me!==we)&&(n.stencilOp(ye,ze,we),G=ye,te=ze,me=we)},setLocked:function(ye){H=ye},setClear:function(ye){J!==ye&&(n.clearStencil(ye),J=ye)},reset:function(){H=!1,de=null,ue=null,Te=null,Ee=null,G=null,te=null,me=null,J=null}}}const s=new t,a=new i,o=new r;let l={};const u=new WeakMap;let d={},p={},f={},m=new WeakMap,g=[],M=null,x=!1,c=null,v=null,h=null,_=null,E=null,T=null,y=null,S=new Ye(0,0,0),C=0,A=!1,I=null,P=null,k=null,N=null,V=null;const O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,W=0;const F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(F)[1]),D=W>=1):F.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),D=W>=2);let R=null,U={};const re=n.getParameter(n.SCISSOR_BOX),pe=n.getParameter(n.VIEWPORT),Z=new kt().fromArray(re),z=new kt().fromArray(pe);function K(H,de,ue,Te){const Ee=new Uint8Array(4),G=n.createTexture();n.bindTexture(H,G),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let te=0;te<ue;te++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(de,0,n.RGBA,1,1,Te,0,n.RGBA,n.UNSIGNED_BYTE,Ee):n.texImage2D(de+te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ee);return G}const Q={};Q[n.TEXTURE_2D]=K(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=K(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[n.TEXTURE_2D_ARRAY]=K(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=K(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(n.DEPTH_TEST),a.setFunc(cl),Ae(!1),Ue(Xm),le(n.CULL_FACE),Ie(bs);function le(H){d[H]!==!0&&(n.enable(H),d[H]=!0)}function ve(H){d[H]!==!1&&(n.disable(H),d[H]=!1)}function Y(H,de){return f[H]!==de?(n.bindFramebuffer(H,de),f[H]=de,H===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=de),H===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=de),!0):!1}function ne(H,de){let ue=g,Te=!1;if(H){ue=m.get(de),ue===void 0&&(ue=[],m.set(de,ue));const Ee=H.textures;if(ue.length!==Ee.length||ue[0]!==n.COLOR_ATTACHMENT0){for(let G=0,te=Ee.length;G<te;G++)ue[G]=n.COLOR_ATTACHMENT0+G;ue.length=Ee.length,Te=!0}}else ue[0]!==n.BACK&&(ue[0]=n.BACK,Te=!0);Te&&n.drawBuffers(ue)}function ae(H){return M!==H?(n.useProgram(H),M=H,!0):!1}const ge={[oa]:n.FUNC_ADD,[lS]:n.FUNC_SUBTRACT,[uS]:n.FUNC_REVERSE_SUBTRACT};ge[cS]=n.MIN,ge[fS]=n.MAX;const _e={[hS]:n.ZERO,[dS]:n.ONE,[pS]:n.SRC_COLOR,[Ix]:n.SRC_ALPHA,[yS]:n.SRC_ALPHA_SATURATE,[_S]:n.DST_COLOR,[gS]:n.DST_ALPHA,[mS]:n.ONE_MINUS_SRC_COLOR,[Dx]:n.ONE_MINUS_SRC_ALPHA,[xS]:n.ONE_MINUS_DST_COLOR,[vS]:n.ONE_MINUS_DST_ALPHA,[MS]:n.CONSTANT_COLOR,[SS]:n.ONE_MINUS_CONSTANT_COLOR,[wS]:n.CONSTANT_ALPHA,[ES]:n.ONE_MINUS_CONSTANT_ALPHA};function Ie(H,de,ue,Te,Ee,G,te,me,J,ye){if(H===bs){x===!0&&(ve(n.BLEND),x=!1);return}if(x===!1&&(le(n.BLEND),x=!0),H!==oS){if(H!==c||ye!==A){if((v!==oa||E!==oa)&&(n.blendEquation(n.FUNC_ADD),v=oa,E=oa),ye)switch(H){case Pa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bn:n.blendFunc(n.ONE,n.ONE);break;case Ym:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case $m:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:pt("WebGLState: Invalid blending: ",H);break}else switch(H){case Pa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ym:pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $m:pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pt("WebGLState: Invalid blending: ",H);break}h=null,_=null,T=null,y=null,S.set(0,0,0),C=0,c=H,A=ye}return}Ee=Ee||de,G=G||ue,te=te||Te,(de!==v||Ee!==E)&&(n.blendEquationSeparate(ge[de],ge[Ee]),v=de,E=Ee),(ue!==h||Te!==_||G!==T||te!==y)&&(n.blendFuncSeparate(_e[ue],_e[Te],_e[G],_e[te]),h=ue,_=Te,T=G,y=te),(me.equals(S)===!1||J!==C)&&(n.blendColor(me.r,me.g,me.b,J),S.copy(me),C=J),c=H,A=!1}function Ne(H,de){H.side===li?ve(n.CULL_FACE):le(n.CULL_FACE);let ue=H.side===Cn;de&&(ue=!ue),Ae(ue),H.blending===Pa&&H.transparent===!1?Ie(bs):Ie(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),s.setMask(H.colorWrite);const Te=H.stencilWrite;o.setTest(Te),Te&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Xe(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?le(n.SAMPLE_ALPHA_TO_COVERAGE):ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(H){I!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),I=H)}function Ue(H){H!==sS?(le(n.CULL_FACE),H!==P&&(H===Xm?n.cullFace(n.BACK):H===aS?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ve(n.CULL_FACE),P=H}function Ze(H){H!==k&&(D&&n.lineWidth(H),k=H)}function Xe(H,de,ue){H?(le(n.POLYGON_OFFSET_FILL),(N!==de||V!==ue)&&(N=de,V=ue,a.getReversed()&&(de=-de,ue=-ue),n.polygonOffset(de,ue))):ve(n.POLYGON_OFFSET_FILL)}function ut(H){H?le(n.SCISSOR_TEST):ve(n.SCISSOR_TEST)}function Mt(H){H===void 0&&(H=n.TEXTURE0+O-1),R!==H&&(n.activeTexture(H),R=H)}function Rt(H,de,ue){ue===void 0&&(R===null?ue=n.TEXTURE0+O-1:ue=R);let Te=U[ue];Te===void 0&&(Te={type:void 0,texture:void 0},U[ue]=Te),(Te.type!==H||Te.texture!==de)&&(R!==ue&&(n.activeTexture(ue),R=ue),n.bindTexture(H,de||Q[H]),Te.type=H,Te.texture=de)}function q(){const H=U[R];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function fn(){try{n.compressedTexImage2D(...arguments)}catch(H){pt("WebGLState:",H)}}function at(){try{n.compressedTexImage3D(...arguments)}catch(H){pt("WebGLState:",H)}}function ot(){try{n.texSubImage2D(...arguments)}catch(H){pt("WebGLState:",H)}}function be(){try{n.texSubImage3D(...arguments)}catch(H){pt("WebGLState:",H)}}function nt(){try{n.compressedTexSubImage2D(...arguments)}catch(H){pt("WebGLState:",H)}}function Fe(){try{n.compressedTexSubImage3D(...arguments)}catch(H){pt("WebGLState:",H)}}function We(){try{n.texStorage2D(...arguments)}catch(H){pt("WebGLState:",H)}}function L(){try{n.texStorage3D(...arguments)}catch(H){pt("WebGLState:",H)}}function w(){try{n.texImage2D(...arguments)}catch(H){pt("WebGLState:",H)}}function B(){try{n.texImage3D(...arguments)}catch(H){pt("WebGLState:",H)}}function ie(H){return p[H]!==void 0?p[H]:n.getParameter(H)}function se(H,de){p[H]!==de&&(n.pixelStorei(H,de),p[H]=de)}function fe(H){Z.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),Z.copy(H))}function xe(H){z.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),z.copy(H))}function ce(H,de){let ue=u.get(de);ue===void 0&&(ue=new WeakMap,u.set(de,ue));let Te=ue.get(H);Te===void 0&&(Te=n.getUniformBlockIndex(de,H.name),n.uniformBlockBinding(de,Te,Te),ue.set(H,Te))}function he(H,de,ue){const Ee=u.get(de).get(H);l[Ee]!==ue&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ee,ue),l[Ee]=ue)}function Se(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},p={},R=null,U={},f={},l={},m=new WeakMap,g=[],M=null,x=!1,c=null,v=null,h=null,_=null,E=null,T=null,y=null,S=new Ye(0,0,0),C=0,A=!1,I=null,P=null,k=null,N=null,V=null,Z.set(0,0,n.canvas.width,n.canvas.height),z.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:le,disable:ve,bindFramebuffer:Y,drawBuffers:ne,useProgram:ae,setBlending:Ie,setMaterial:Ne,setFlipSided:Ae,setCullFace:Ue,setLineWidth:Ze,setPolygonOffset:Xe,setScissorTest:ut,activeTexture:Mt,bindTexture:Rt,unbindTexture:q,compressedTexImage2D:fn,compressedTexImage3D:at,texImage2D:w,texImage3D:B,pixelStorei:se,getParameter:ie,updateUBOMapping:ce,uniformBlockBinding:he,texStorage2D:We,texStorage3D:L,texSubImage2D:ot,texSubImage3D:be,compressedTexSubImage2D:nt,compressedTexSubImage3D:Fe,scissor:fe,viewport:xe,reset:Se}}function uA(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ge,d=new WeakMap,p=new Set;let f;const m=new WeakMap,g=new Set,M=new FinalizationRegistry(L=>g.delete(L));let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function c(L,w){return x?new OffscreenCanvas(L,w):Tc("canvas")}function v(L,w,B){let ie=1;const se=We(L);if((se.width>B||se.height>B)&&(ie=B/Math.max(se.width,se.height)),ie<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const fe=Math.floor(ie*se.width),xe=Math.floor(ie*se.height);f===void 0&&(f=c(fe,xe));const ce=w?c(fe,xe):f;return ce.width=fe,ce.height=xe,ce.getContext("2d").drawImage(L,0,0,fe,xe),$e("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+fe+"x"+xe+")."),ce}else return"data"in L&&$e("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),L;return L}function h(L){return L.generateMipmaps}function _(L){n.generateMipmap(L)}function E(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(L,w,B,ie,se,fe=!1){if(L!==null){if(n[L]!==void 0)return n[L];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let xe;ie&&(xe=e.get("EXT_texture_norm16"),xe||$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ce=w;if(w===n.RED&&(B===n.FLOAT&&(ce=n.R32F),B===n.HALF_FLOAT&&(ce=n.R16F),B===n.UNSIGNED_BYTE&&(ce=n.R8),B===n.UNSIGNED_SHORT&&xe&&(ce=xe.R16_EXT),B===n.SHORT&&xe&&(ce=xe.R16_SNORM_EXT)),w===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(ce=n.R8UI),B===n.UNSIGNED_SHORT&&(ce=n.R16UI),B===n.UNSIGNED_INT&&(ce=n.R32UI),B===n.BYTE&&(ce=n.R8I),B===n.SHORT&&(ce=n.R16I),B===n.INT&&(ce=n.R32I)),w===n.RG&&(B===n.FLOAT&&(ce=n.RG32F),B===n.HALF_FLOAT&&(ce=n.RG16F),B===n.UNSIGNED_BYTE&&(ce=n.RG8),B===n.UNSIGNED_SHORT&&xe&&(ce=xe.RG16_EXT),B===n.SHORT&&xe&&(ce=xe.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(ce=n.RG8UI),B===n.UNSIGNED_SHORT&&(ce=n.RG16UI),B===n.UNSIGNED_INT&&(ce=n.RG32UI),B===n.BYTE&&(ce=n.RG8I),B===n.SHORT&&(ce=n.RG16I),B===n.INT&&(ce=n.RG32I)),w===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(ce=n.RGB8UI),B===n.UNSIGNED_SHORT&&(ce=n.RGB16UI),B===n.UNSIGNED_INT&&(ce=n.RGB32UI),B===n.BYTE&&(ce=n.RGB8I),B===n.SHORT&&(ce=n.RGB16I),B===n.INT&&(ce=n.RGB32I)),w===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(ce=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(ce=n.RGBA16UI),B===n.UNSIGNED_INT&&(ce=n.RGBA32UI),B===n.BYTE&&(ce=n.RGBA8I),B===n.SHORT&&(ce=n.RGBA16I),B===n.INT&&(ce=n.RGBA32I)),w===n.RGB&&(B===n.UNSIGNED_SHORT&&xe&&(ce=xe.RGB16_EXT),B===n.SHORT&&xe&&(ce=xe.RGB16_SNORM_EXT),B===n.UNSIGNED_INT_5_9_9_9_REV&&(ce=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(ce=n.R11F_G11F_B10F)),w===n.RGBA){const he=fe?Ec:st.getTransfer(se);B===n.FLOAT&&(ce=n.RGBA32F),B===n.HALF_FLOAT&&(ce=n.RGBA16F),B===n.UNSIGNED_BYTE&&(ce=he===vt?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT&&xe&&(ce=xe.RGBA16_EXT),B===n.SHORT&&xe&&(ce=xe.RGBA16_SNORM_EXT),B===n.UNSIGNED_SHORT_4_4_4_4&&(ce=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(ce=n.RGB5_A1)}return(ce===n.R16F||ce===n.R32F||ce===n.RG16F||ce===n.RG32F||ce===n.RGBA16F||ce===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function y(L,w){let B;return L?w===null||w===ar||w===Ga?B=n.DEPTH24_STENCIL8:w===Hi?B=n.DEPTH32F_STENCIL8:w===dl&&(B=n.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ar||w===Ga?B=n.DEPTH_COMPONENT24:w===Hi?B=n.DEPTH_COMPONENT32F:w===dl&&(B=n.DEPTH_COMPONENT16),B}function S(L,w){return h(L)===!0||L.isFramebufferTexture&&L.minFilter!==mn&&L.minFilter!==Kn?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function C(L){const w=new WeakRef(L);i.get(L).__ref=w,g.add(w),M.register(L,w,w)}function A(L){const w=i.get(L).__ref;w!==void 0&&(g.delete(w),M.unregister(w))}function I(L){k(L.target)}function P(L){N(L.target)}function k(L){L.removeEventListener("dispose",I),A(L),O(L),L.isVideoTexture&&d.delete(L),L.isHTMLTexture&&p.delete(L)}function N(L){L.removeEventListener("dispose",P),A(L),W(L)}function V(){for(const L of g){const w=L.deref();w!==void 0&&(w.isRenderTarget===!0?N(w):k(w))}g.clear(),p.clear()}function O(L){const w=i.get(L);if(w.__webglInit===void 0)return;const B=L.source,ie=m.get(B);if(ie){const se=ie[w.__cacheKey];se.usedTimes--,se.usedTimes===0&&D(L),Object.keys(ie).length===0&&m.delete(B)}i.remove(L)}function D(L){const w=i.get(L);n.deleteTexture(w.__webglTexture);const B=L.source,ie=m.get(B);delete ie[w.__cacheKey],a.memory.textures--}function W(L){const w=i.get(L);w.__depthDisposeCallback&&w.__depthDisposeCallback();const B=L.depthTexture;if(B&&B.renderTarget===L&&k(B),L.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(w.__webglFramebuffer[se]))for(let fe=0;fe<w.__webglFramebuffer[se].length;fe++)n.deleteFramebuffer(w.__webglFramebuffer[se][fe]);else n.deleteFramebuffer(w.__webglFramebuffer[se]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[se])}else{if(Array.isArray(w.__webglFramebuffer))for(let se=0;se<w.__webglFramebuffer.length;se++)n.deleteFramebuffer(w.__webglFramebuffer[se]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let se=0;se<w.__webglColorRenderbuffer.length;se++)w.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[se]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const ie=L.textures;for(let se=0,fe=ie.length;se<fe;se++){const xe=i.get(ie[se]);xe.__webglTexture&&(n.deleteTexture(xe.__webglTexture),a.memory.textures--),i.remove(ie[se])}i.remove(L)}let F=0;function R(){F=0}function U(){return F}function re(L){F=L}function pe(){const L=F;return L>=r.maxTextures&&$e("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+r.maxTextures),F+=1,L}function Z(L){const w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.mipmapsAutoUpdate),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function z(L,w){const B=i.get(L);if(L.isVideoTexture&&nt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&B.__version!==L.version){const ie=L.image;if(ie===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{Ne(B,L,w);return}}else L.isExternalTexture&&(B.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+w)}function K(L,w){const B=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&B.__version!==L.version){Ne(B,L,w);return}else L.isExternalTexture&&(B.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+w)}function Q(L,w){const B=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&B.__version!==L.version){Ne(B,L,w);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+w)}function le(L,w){const B=i.get(L);if(L.version>0&&B.__version!==L.version){Ae(B,L,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+w)}const ve={[hl]:n.REPEAT,[yr]:n.CLAMP_TO_EDGE,[Md]:n.MIRRORED_REPEAT},Y={[mn]:n.NEAREST,[AS]:n.NEAREST_MIPMAP_NEAREST,[Wl]:n.NEAREST_MIPMAP_LINEAR,[Kn]:n.LINEAR,[Nf]:n.LINEAR_MIPMAP_NEAREST,[Xr]:n.LINEAR_MIPMAP_LINEAR},ne={[LS]:n.NEVER,[Vx]:n.ALWAYS,[IS]:n.LESS,[Hx]:n.LEQUAL,[DS]:n.EQUAL,[Gx]:n.GEQUAL,[NS]:n.GREATER,[US]:n.NOTEQUAL};function ae(L,w){if(w.type===Hi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Kn||w.magFilter===Nf||w.magFilter===Wl||w.magFilter===Xr||w.minFilter===Kn||w.minFilter===Nf||w.minFilter===Wl||w.minFilter===Xr)&&$e("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,ve[w.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,ve[w.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,ve[w.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,Y[w.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,Y[w.minFilter]),w.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,ne[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===mn||w.minFilter!==Wl&&w.minFilter!==Xr||w.type===Hi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const B=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function ge(L,w){let B=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",I),C(w));const ie=w.source;let se=m.get(ie);se===void 0&&(se={},m.set(ie,se));const fe=Z(w);if(fe!==L.__cacheKey){se[fe]===void 0&&(se[fe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,B=!0),se[fe].usedTimes++;const xe=se[L.__cacheKey];xe!==void 0&&(se[L.__cacheKey].usedTimes--,xe.usedTimes===0&&D(w)),L.__cacheKey=fe,L.__webglTexture=se[fe].texture}return B}function _e(L,w,B){return Math.floor(Math.floor(L/B)/w)}function Ie(L,w,B,ie){const fe=L.updateRanges;if(fe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,B,ie,w.data);else{fe.sort((H,de)=>H.start-de.start);let xe=0;for(let H=1;H<fe.length;H++){const de=fe[xe],ue=fe[H],Te=de.start+de.count,Ee=_e(ue.start,w.width,4),G=_e(de.start,w.width,4);ue.start<=Te+1&&Ee===G&&_e(ue.start+ue.count-1,w.width,4)===Ee?de.count=Math.max(de.count,ue.start+ue.count-de.start):(++xe,fe[xe]=ue)}fe.length=xe+1;const ce=t.getParameter(n.UNPACK_ROW_LENGTH),he=t.getParameter(n.UNPACK_SKIP_PIXELS),Se=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let H=0,de=fe.length;H<de;H++){const ue=fe[H],Te=Math.floor(ue.start/4),Ee=Math.ceil(ue.count/4),G=Te%w.width,te=Math.floor(Te/w.width),me=Ee,J=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,G),t.pixelStorei(n.UNPACK_SKIP_ROWS,te),t.texSubImage2D(n.TEXTURE_2D,0,G,te,me,J,B,ie,w.data)}L.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ce),t.pixelStorei(n.UNPACK_SKIP_PIXELS,he),t.pixelStorei(n.UNPACK_SKIP_ROWS,Se)}}function Ne(L,w,B){let ie=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ie=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ie=n.TEXTURE_3D);const se=ge(L,w),fe=w.source;t.bindTexture(ie,L.__webglTexture,n.TEXTURE0+B);const xe=i.get(fe);if(fe.version!==xe.__version||se===!0){if(t.activeTexture(n.TEXTURE0+B),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const J=st.getPrimaries(st.workingColorSpace),ye=w.colorSpace===Gr?null:st.getPrimaries(w.colorSpace),ze=w.colorSpace===Gr||J===ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let he=v(w.image,!1,r.maxTextureSize);he=Fe(w,he);const Se=s.convert(w.format,w.colorSpace),H=s.convert(w.type);let de=T(w.internalFormat,Se,H,w.normalized,w.colorSpace,w.isVideoTexture);ae(ie,w);let ue;const Te=w.mipmaps,Ee=w.isVideoTexture!==!0,G=xe.__version===void 0||se===!0,te=fe.dataReady,me=S(w,he);if(w.isDepthTexture)de=y(w.format===Yr,w.type),G&&(Ee?t.texStorage2D(n.TEXTURE_2D,1,de,he.width,he.height):t.texImage2D(n.TEXTURE_2D,0,de,he.width,he.height,0,Se,H,null));else if(w.isDataTexture)if(Te.length>0){Ee&&G&&t.texStorage2D(n.TEXTURE_2D,me,de,Te[0].width,Te[0].height);for(let J=0,ye=Te.length;J<ye;J++)ue=Te[J],Ee?te&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,ue.width,ue.height,Se,H,ue.data):t.texImage2D(n.TEXTURE_2D,J,de,ue.width,ue.height,0,Se,H,ue.data);w.generateMipmaps=!1}else Ee?(G&&t.texStorage2D(n.TEXTURE_2D,me,de,he.width,he.height),te&&Ie(w,he,Se,H)):t.texImage2D(n.TEXTURE_2D,0,de,he.width,he.height,0,Se,H,he.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ee&&G&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,de,Te[0].width,Te[0].height,he.depth);for(let J=0,ye=Te.length;J<ye;J++)if(ue=Te[J],w.format!==nr)if(Se!==null)if(Ee){if(te)if(w.layerUpdates.size>0){const ze=Cg(ue.width,ue.height,w.format,w.type);for(const we of w.layerUpdates){const Je=ue.data.subarray(we*ze/ue.data.BYTES_PER_ELEMENT,(we+1)*ze/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,we,ue.width,ue.height,1,Se,Je)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,ue.width,ue.height,he.depth,Se,ue.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,J,de,ue.width,ue.height,he.depth,0,ue.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?te&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,ue.width,ue.height,he.depth,Se,H,ue.data):t.texImage3D(n.TEXTURE_2D_ARRAY,J,de,ue.width,ue.height,he.depth,0,Se,H,ue.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Ee&&G&&t.texStorage2D(n.TEXTURE_2D,me,de,Te[0].width,Te[0].height);for(let J=0,ye=Te.length;J<ye;J++)ue=Te[J],w.format!==nr?Se!==null?Ee?te&&t.compressedTexSubImage2D(n.TEXTURE_2D,J,0,0,ue.width,ue.height,Se,ue.data):t.compressedTexImage2D(n.TEXTURE_2D,J,de,ue.width,ue.height,0,ue.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?te&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,ue.width,ue.height,Se,H,ue.data):t.texImage2D(n.TEXTURE_2D,J,de,ue.width,ue.height,0,Se,H,ue.data)}else if(w.isDataArrayTexture)if(Ee){if(G&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,de,he.width,he.height,he.depth),te)if(w.layerUpdates.size>0){const J=Cg(he.width,he.height,w.format,w.type);for(const ye of w.layerUpdates){const ze=he.data.subarray(ye*J/he.data.BYTES_PER_ELEMENT,(ye+1)*J/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ye,he.width,he.height,1,Se,H,ze)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Se,H,he.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,de,he.width,he.height,he.depth,0,Se,H,he.data);else if(w.isData3DTexture)Ee?(G&&t.texStorage3D(n.TEXTURE_3D,me,de,he.width,he.height,he.depth),te&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Se,H,he.data)):t.texImage3D(n.TEXTURE_3D,0,de,he.width,he.height,he.depth,0,Se,H,he.data);else if(w.isFramebufferTexture){if(G)if(Ee)t.texStorage2D(n.TEXTURE_2D,me,de,he.width,he.height);else{let J=he.width,ye=he.height;for(let ze=0;ze<me;ze++)t.texImage2D(n.TEXTURE_2D,ze,de,J,ye,0,Se,H,null),J>>=1,ye>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in n){const J=n.canvas;if(J.hasAttribute("layoutsubtree")||J.setAttribute("layoutsubtree","true"),he.parentNode!==J){J.appendChild(he),p.add(w),J.onpaint=ye=>{const ze=ye.changedElements;for(const we of p)ze.includes(we.image)&&(we.needsUpdate=!0)},J.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,he);else{const ze=n.RGBA,we=n.RGBA,Je=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ze,we,Je,he)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Te.length>0){if(Ee&&G){const J=We(Te[0]);t.texStorage2D(n.TEXTURE_2D,me,de,J.width,J.height)}for(let J=0,ye=Te.length;J<ye;J++)ue=Te[J],Ee?te&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,Se,H,ue):t.texImage2D(n.TEXTURE_2D,J,de,Se,H,ue);w.generateMipmaps=!1}else if(Ee){if(G){const J=We(he);t.texStorage2D(n.TEXTURE_2D,me,de,J.width,J.height)}te&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Se,H,he)}else t.texImage2D(n.TEXTURE_2D,0,de,Se,H,he);h(w)&&w.mipmapsAutoUpdate===!0&&_(ie),xe.__version=fe.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function Ae(L,w,B){if(w.image.length!==6)return;const ie=ge(L,w),se=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+B);const fe=i.get(se);if(se.version!==fe.__version||ie===!0){t.activeTexture(n.TEXTURE0+B);const xe=st.getPrimaries(st.workingColorSpace),ce=w.colorSpace===Gr?null:st.getPrimaries(w.colorSpace),he=w.colorSpace===Gr||xe===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);const Se=w.isCompressedTexture||w.image[0].isCompressedTexture,H=w.image[0]&&w.image[0].isDataTexture,de=[];for(let we=0;we<6;we++)!Se&&!H?de[we]=v(w.image[we],!0,r.maxCubemapSize):de[we]=H?w.image[we].image:w.image[we],de[we]=Fe(w,de[we]);const ue=de[0],Te=s.convert(w.format,w.colorSpace),Ee=s.convert(w.type);let G=T(w.internalFormat,Te,Ee,w.normalized,w.colorSpace);const te=w.isVideoTexture!==!0,me=fe.__version===void 0||ie===!0,J=se.dataReady;let ye=S(w,ue);ae(n.TEXTURE_CUBE_MAP,w);let ze;if(w.isDepthTexture){if(G=y(w.format===Yr,w.type),me)if(te)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,G,ue.width,ue.height);else for(let we=0;we<6;we++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,G,ue.width,ue.height,0,Te,Ee,null)}else if(Se){te&&me&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ye,G,ue.width,ue.height);for(let we=0;we<6;we++){ze=de[we].mipmaps;for(let Je=0;Je<ze.length;Je++){const Tt=ze[Je];w.format!==nr?Te!==null?te?J&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Je,0,0,Tt.width,Tt.height,Te,Tt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Je,G,Tt.width,Tt.height,0,Tt.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):te?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Je,0,0,Tt.width,Tt.height,Te,Ee,Tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Je,G,Tt.width,Tt.height,0,Te,Ee,Tt.data)}}}else{if(ze=w.mipmaps,te&&me){ze.length>0&&ye++;const we=We(de[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ye,G,we.width,we.height)}for(let we=0;we<6;we++)if(H){te?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,de[we].width,de[we].height,Te,Ee,de[we].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,G,de[we].width,de[we].height,0,Te,Ee,de[we].data);for(let Je=0;Je<ze.length;Je++){const Nt=ze[Je].image[we].image;te?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Je+1,0,0,Nt.width,Nt.height,Te,Ee,Nt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Je+1,G,Nt.width,Nt.height,0,Te,Ee,Nt.data)}}else{te?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,Te,Ee,de[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,G,Te,Ee,de[we]);for(let Je=0;Je<ze.length;Je++){const Tt=ze[Je];te?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Je+1,0,0,Te,Ee,Tt.image[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Je+1,G,Te,Ee,Tt.image[we])}}}h(w)&&w.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),fe.__version=se.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function Ue(L,w,B,ie,se,fe){const xe=s.convert(B.format,B.colorSpace),ce=s.convert(B.type),he=T(B.internalFormat,xe,ce,B.normalized,B.colorSpace),Se=i.get(w),H=i.get(B);if(H.__renderTarget=w,!Se.__hasExternalTextures){const de=Math.max(1,w.width>>fe),ue=Math.max(1,w.height>>fe);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,fe,he,de,ue,w.depth,0,xe,ce,null):t.texImage2D(se,fe,he,de,ue,0,xe,ce,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),be(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,se,H.__webglTexture,0,ot(w)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ie,se,H.__webglTexture,fe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ze(L,w,B){if(n.bindRenderbuffer(n.RENDERBUFFER,L),w.depthBuffer){const ie=w.depthTexture,se=ie&&ie.isDepthTexture?ie.type:null,fe=y(w.stencilBuffer,se),xe=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;be(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ot(w),fe,w.width,w.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,ot(w),fe,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,fe,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xe,n.RENDERBUFFER,L)}else{const ie=w.textures;for(let se=0;se<ie.length;se++){const fe=ie[se],xe=s.convert(fe.format,fe.colorSpace),ce=s.convert(fe.type),he=T(fe.internalFormat,xe,ce,fe.normalized,fe.colorSpace);be(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ot(w),he,w.width,w.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,ot(w),he,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,he,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Xe(L,w,B){const ie=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const se=i.get(w.depthTexture);se.__renderTarget=w;const fe=ie?w.depthTexture.image[0]:w.depthTexture.image;(!se.__webglTexture||fe.width!==w.width||fe.height!==w.height)&&(fe.width=w.width,fe.height=w.height,w.depthTexture.needsUpdate=!0),ie?le(w.depthTexture,0):z(w.depthTexture,0);const xe=se.__webglTexture,ce=ot(w),he=ie?n.TEXTURE_CUBE_MAP_POSITIVE_X+B:n.TEXTURE_2D,Se=w.depthTexture.format===Yr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===is)be(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Se,he,xe,0,ce):n.framebufferTexture2D(n.FRAMEBUFFER,Se,he,xe,0);else if(w.depthTexture.format===Yr)be(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Se,he,xe,0,ce):n.framebufferTexture2D(n.FRAMEBUFFER,Se,he,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ut(L){const w=i.get(L),B=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){const ie=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ie){const se=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ie.removeEventListener("dispose",se)};ie.addEventListener("dispose",se),w.__depthDisposeCallback=se}w.__boundDepthTexture=ie}if(L.depthTexture&&!w.__autoAllocateDepthBuffer)if(B)for(let ie=0;ie<6;ie++)Xe(w.__webglFramebuffer[ie],L,ie);else L.texture.mipmaps.length>0?Xe(w.__webglFramebuffer[0],L,0):Xe(w.__webglFramebuffer,L,0);else if(B){w.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[ie]),w.__webglDepthbuffer[ie]===void 0)w.__webglDepthbuffer[ie]=n.createRenderbuffer(),Ze(w.__webglDepthbuffer[ie],L,!1);else{const se=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=w.__webglDepthbuffer[ie];n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,fe)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Ze(w.__webglDepthbuffer,L,!1);else{const se=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,fe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Mt(L,w,B){const ie=i.get(L);w!==void 0&&Ue(ie.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&ut(L)}function Rt(L){const w=L.texture,B=i.get(L),ie=i.get(w);L.addEventListener("dispose",P),C(L);const se=L.textures,fe=L.isWebGLCubeRenderTarget===!0,xe=se.length>1;if(xe||(ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture()),ie.__version=w.version,a.memory.textures++),fe){B.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(w.mipmaps.length>0){B.__webglFramebuffer[ce]=[];for(let he=0;he<w.mipmaps.length;he++)B.__webglFramebuffer[ce][he]=n.createFramebuffer()}else B.__webglFramebuffer[ce]=n.createFramebuffer()}else{if(w.mipmaps.length>0){B.__webglFramebuffer=[];for(let ce=0;ce<w.mipmaps.length;ce++)B.__webglFramebuffer[ce]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(xe)for(let ce=0,he=se.length;ce<he;ce++){const Se=i.get(se[ce]);Se.__webglTexture===void 0&&(Se.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&be(L)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ce=0;ce<se.length;ce++){const he=se[ce];B.__webglColorRenderbuffer[ce]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[ce]);const Se=s.convert(he.format,he.colorSpace),H=s.convert(he.type),de=T(he.internalFormat,Se,H,he.normalized,he.colorSpace,L.isXRRenderTarget===!0),ue=ot(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,de,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,B.__webglColorRenderbuffer[ce])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),Ze(B.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(fe){t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),ae(n.TEXTURE_CUBE_MAP,w);for(let ce=0;ce<6;ce++)if(w.mipmaps.length>0)for(let he=0;he<w.mipmaps.length;he++)Ue(B.__webglFramebuffer[ce][he],L,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,he);else Ue(B.__webglFramebuffer[ce],L,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);h(w)?_(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let ce=0,he=se.length;ce<he;ce++){const Se=se[ce],H=i.get(Se);let de=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(de=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,H.__webglTexture),ae(de,Se),Ue(B.__webglFramebuffer,L,Se,n.COLOR_ATTACHMENT0+ce,de,0),h(Se)&&_(de)}t.unbindTexture()}else{let ce=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ce=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ce,ie.__webglTexture),ae(ce,w),w.mipmaps.length>0)for(let he=0;he<w.mipmaps.length;he++)Ue(B.__webglFramebuffer[he],L,w,n.COLOR_ATTACHMENT0,ce,he);else Ue(B.__webglFramebuffer,L,w,n.COLOR_ATTACHMENT0,ce,0);h(w)?_(ce):w.mipmaps.length>0&&n.texParameteri(ce,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&ut(L)}function q(L){const w=L.textures;for(let B=0,ie=w.length;B<ie;B++){const se=w[B];if(h(se)&&se.mipmapsAutoUpdate===!0){const fe=E(L),xe=i.get(se).__webglTexture;t.bindTexture(fe,xe),_(fe),t.unbindTexture()}}}const fn=[];function at(L){if(L.samples>0){if(be(L)===!1){const w=L.textures,B=L.width,ie=L.height;let se=n.COLOR_BUFFER_BIT;const fe=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=i.get(L),ce=w.length>1;if(ce)for(let Se=0;Se<w.length;Se++)t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let Se=0;Se<w.length;Se++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),ce){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xe.__webglColorRenderbuffer[Se]);const H=i.get(w[Se]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,H,0)}n.blitFramebuffer(0,0,B,ie,0,0,B,ie,se,n.NEAREST),l===!0&&(fn.length=0,fn.push(n.COLOR_ATTACHMENT0+Se),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&fn.push(fe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,fn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ce)for(let Se=0;Se<w.length;Se++){t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,xe.__webglColorRenderbuffer[Se]);const H=i.get(w[Se]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,H,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){const w=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function ot(L){return Math.min(r.maxSamples,L.samples)}function be(L){const w=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function nt(L){const w=a.render.frame;d.get(L)!==w&&(d.set(L,w),L.update())}function Fe(L,w){const B=L.colorSpace,ie=L.format,se=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||B!==wc&&B!==Gr&&(st.getTransfer(B)===vt?(ie!==nr||se!==ui)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pt("WebGLTextures: Unsupported texture color space:",B)),w}function We(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(u.width=L.naturalWidth||L.width,u.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(u.width=L.displayWidth,u.height=L.displayHeight):(u.width=L.width,u.height=L.height),u}this.allocateTextureUnit=pe,this.resetTextureUnits=R,this.getTextureUnits=U,this.setTextureUnits=re,this.setTexture2D=z,this.setTexture2DArray=K,this.setTexture3D=Q,this.setTextureCube=le,this.rebindTextures=Mt,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=ut,this.setupFrameBufferTexture=Ue,this.useMultisampledRTT=be,this.dispose=V}function cA(n,e){function t(i,r=Gr){let s;const a=st.getTransfer(r);if(i===ui)return n.UNSIGNED_BYTE;if(i===l0)return n.UNSIGNED_SHORT_4_4_4_4;if(i===u0)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ox)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===zx)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ux)return n.BYTE;if(i===Fx)return n.SHORT;if(i===dl)return n.UNSIGNED_SHORT;if(i===o0)return n.INT;if(i===ar)return n.UNSIGNED_INT;if(i===Hi)return n.FLOAT;if(i===Hn)return n.HALF_FLOAT;if(i===kx)return n.ALPHA;if(i===Bx)return n.RGB;if(i===nr)return n.RGBA;if(i===is)return n.DEPTH_COMPONENT;if(i===Yr)return n.DEPTH_STENCIL;if(i===c0)return n.RED;if(i===f0)return n.RED_INTEGER;if(i===Us)return n.RG;if(i===h0)return n.RG_INTEGER;if(i===d0)return n.RGBA_INTEGER;if(i===Vu||i===Wu||i===Xu||i===Yu)if(a===vt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Vu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Wu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Xu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Yu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Vu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Wu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Xu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Yu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Sd||i===wd||i===Ed||i===Td)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Sd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===wd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ed)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Td)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bd||i===Ad||i===Rd||i===Cd||i===Pd||i===Mc||i===Ld)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===bd||i===Ad)return a===vt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Rd)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Cd)return s.COMPRESSED_R11_EAC;if(i===Pd)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Mc)return s.COMPRESSED_RG11_EAC;if(i===Ld)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Id||i===Dd||i===Nd||i===Ud||i===Fd||i===Od||i===zd||i===kd||i===Bd||i===Hd||i===Gd||i===Vd||i===Wd||i===Xd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Id)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Dd)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Nd)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ud)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Fd)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Od)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===zd)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===kd)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Bd)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Hd)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Gd)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Vd)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Wd)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Xd)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Yd||i===$d||i===qd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Yd)return a===vt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$d)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===qd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Kd||i===Zd||i===Sc||i===Qd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Kd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Zd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Sc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Qd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ga?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const fA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hA=`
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

}`;class dA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new s1(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new gn({vertexShader:fA,fragmentShader:hA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new Vi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class pA extends zs{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,u=null,d=null,p=null,f=null,m=null,g=null;const M=typeof XRWebGLBinding<"u",x=new dA,c={},v=t.getContextAttributes();let h=null,_=null;const E=[],T=[],y=new Ge;let S=null,C=null;const A=new oi;A.viewport=new kt;const I=new oi;I.viewport=new kt;const P=[A,I],k=new Ew;let N=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let z=E[Z];return z===void 0&&(z=new Wf,E[Z]=z),z.getTargetRaySpace()},this.getControllerGrip=function(Z){let z=E[Z];return z===void 0&&(z=new Wf,E[Z]=z),z.getGripSpace()},this.getHand=function(Z){let z=E[Z];return z===void 0&&(z=new Wf,E[Z]=z),z.getHandSpace()};function O(Z){const z=T.indexOf(Z.inputSource);if(z===-1)return;const K=E[z];K!==void 0&&(K.update(Z.inputSource,Z.frame,u||a),K.dispatchEvent({type:Z.type,data:Z.inputSource}))}function D(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",D),r.removeEventListener("inputsourceschange",W);for(let Z=0;Z<E.length;Z++){const z=T[Z];z!==null&&(T[Z]=null,E[Z].disconnect(z))}N=null,V=null,x.reset();for(const Z in c)delete c[Z];if(e.setRenderTarget(h),m=null,f=null,p=null,r=null,_=null,pe.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(y.width,y.height,!1),C!==null){const Z=C.camera;Z.fov=C.fov,Z.zoom=C.zoom,Z.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(Z){u=Z},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return p===null&&M&&(p=new XRWebGLBinding(r,t)),p},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(h=e.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",D),r.addEventListener("inputsourceschange",W),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(y),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,Q=null,le=null;v.depth&&(le=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=v.stencil?Yr:is,Q=v.stencil?Ga:ar);const ve={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:s};p=this.getBinding(),f=p.createProjectionLayer(ve),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Gn(f.textureWidth,f.textureHeight,{format:nr,type:ui,depthTexture:new Xa(f.textureWidth,f.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const K={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,K),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),_=new Gn(m.framebufferWidth,m.framebufferHeight,{format:nr,type:ui,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await r.requestReferenceSpace(o),pe.setContext(r),pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function W(Z){for(let z=0;z<Z.removed.length;z++){const K=Z.removed[z],Q=T.indexOf(K);Q>=0&&(T[Q]=null,E[Q].disconnect(K))}for(let z=0;z<Z.added.length;z++){const K=Z.added[z];let Q=T.indexOf(K);if(Q===-1){for(let ve=0;ve<E.length;ve++)if(ve>=T.length){T.push(K),Q=ve;break}else if(T[ve]===null){T[ve]=K,Q=ve;break}if(Q===-1)break}const le=E[Q];le&&le.connect(K)}}function F(Z,z){z===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(z.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let z=Z.near,K=Z.far;x.texture!==null&&(x.depthNear>0&&(z=x.depthNear),x.depthFar>0&&(K=x.depthFar)),k.near=I.near=A.near=z,k.far=I.far=A.far=K,(N!==k.near||V!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),N=k.near,V=k.far),k.layers.mask=Z.layers.mask|6,A.layers.mask=k.layers.mask&-5,I.layers.mask=k.layers.mask&-3;const Q=Z.parent,le=k.cameras;F(k,Q);for(let ve=0;ve<le.length;ve++)F(le[ve],Q);k.projectionMatrix.copy(A.projectionMatrix),k.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&Z.isPerspectiveCamera&&(C={camera:Z,fov:Z.fov,zoom:Z.zoom}),R(Z,k,Q)};function R(Z,z,K){K===null?Z.matrix.copy(z.matrixWorld):(Z.matrix.copy(K.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(z.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(z.projectionMatrix),Z.projectionMatrixInverse.copy(z.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Jd*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(k)},this.getCameraTexture=function(Z){return c[Z]};let U=null;function re(Z,z){if(d=z.getViewerPose(u||a),g=z,d!==null){const K=d.views;m!==null&&(e.setRenderTargetFramebuffer(_,m.framebuffer),e.setRenderTarget(_));let Q=!1;K.length!==k.cameras.length&&(k.cameras.length=0,Q=!0);for(let ne=0;ne<K.length;ne++){const ae=K[ne];let ge=null;if(m!==null)ge=m.getViewport(ae);else{const Ie=p.getViewSubImage(f,ae);ge=Ie.viewport,ne===0&&(e.setRenderTargetTextures(_,Ie.colorTexture,Ie.depthStencilTexture),e.setRenderTarget(_))}let _e=P[ne];_e===void 0&&(_e=new oi,_e.layers.enable(ne),_e.viewport=new kt,P[ne]=_e),_e.matrix.fromArray(ae.transform.matrix),_e.matrix.decompose(_e.position,_e.quaternion,_e.scale),_e.projectionMatrix.fromArray(ae.projectionMatrix),_e.projectionMatrixInverse.copy(_e.projectionMatrix).invert(),_e.viewport.set(ge.x,ge.y,ge.width,ge.height),ne===0&&(k.matrix.copy(_e.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Q===!0&&k.cameras.push(_e)}const le=r.enabledFeatures;if(le&&le.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){p=i.getBinding();const ne=p.getDepthInformation(K[0]);ne&&ne.isValid&&ne.texture&&x.init(ne,r.renderState)}if(le&&le.includes("camera-access")&&M){e.state.unbindTexture(),p=i.getBinding();for(let ne=0;ne<K.length;ne++){const ae=K[ne].camera;if(ae){let ge=c[ae];ge||(ge=new s1,c[ae]=ge);const _e=p.getCameraImage(ae);ge.sourceTexture=_e}}}}for(let K=0;K<E.length;K++){const Q=T[K],le=E[K];Q!==null&&le!==void 0&&le.update(Q,z,u||a)}U&&U(Z,z),z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:z}),g=null}const pe=new f1;pe.setAnimationLoop(re),this.setAnimationLoop=function(Z){U=Z},this.dispose=function(){}}}const mA=new _t,M1=new qe;M1.set(-1,0,0,0,1,0,0,0,1);function gA(n,e){function t(x,c){x.matrixAutoUpdate===!0&&x.updateMatrix(),c.value.copy(x.matrix)}function i(x,c){c.color.getRGB(x.fogColor.value,a1(n)),c.isFog?(x.fogNear.value=c.near,x.fogFar.value=c.far):c.isFogExp2&&(x.fogDensity.value=c.density)}function r(x,c,v,h,_){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?s(x,c):c.isMeshLambertMaterial?(s(x,c),c.envMap&&(x.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(s(x,c),p(x,c)):c.isMeshPhongMaterial?(s(x,c),d(x,c),c.envMap&&(x.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(s(x,c),f(x,c),c.isMeshPhysicalMaterial&&m(x,c,_)):c.isMeshMatcapMaterial?(s(x,c),g(x,c)):c.isMeshDepthMaterial?s(x,c):c.isMeshDistanceMaterial?(s(x,c),M(x,c)):c.isMeshNormalMaterial?s(x,c):c.isLineBasicMaterial?(a(x,c),c.isLineDashedMaterial&&o(x,c)):c.isPointsMaterial?l(x,c,v,h):c.isSpriteMaterial?u(x,c):c.isShadowMaterial?(x.color.value.copy(c.color),x.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function s(x,c){x.opacity.value=c.opacity,c.color&&x.diffuse.value.copy(c.color),c.emissive&&x.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(x.map.value=c.map,t(c.map,x.mapTransform)),c.alphaMap&&(x.alphaMap.value=c.alphaMap,t(c.alphaMap,x.alphaMapTransform)),c.bumpMap&&(x.bumpMap.value=c.bumpMap,t(c.bumpMap,x.bumpMapTransform),x.bumpScale.value=c.bumpScale,c.side===Cn&&(x.bumpScale.value*=-1)),c.normalMap&&(x.normalMap.value=c.normalMap,t(c.normalMap,x.normalMapTransform),x.normalScale.value.copy(c.normalScale),c.side===Cn&&x.normalScale.value.negate()),c.displacementMap&&(x.displacementMap.value=c.displacementMap,t(c.displacementMap,x.displacementMapTransform),x.displacementScale.value=c.displacementScale,x.displacementBias.value=c.displacementBias),c.emissiveMap&&(x.emissiveMap.value=c.emissiveMap,t(c.emissiveMap,x.emissiveMapTransform)),c.specularMap&&(x.specularMap.value=c.specularMap,t(c.specularMap,x.specularMapTransform)),c.alphaTest>0&&(x.alphaTest.value=c.alphaTest);const v=e.get(c),h=v.envMap,_=v.envMapRotation;h&&(x.envMap.value=h,x.envMapRotation.value.setFromMatrix4(mA.makeRotationFromEuler(_)).transpose(),h.isCubeTexture&&h.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(M1),x.reflectivity.value=c.reflectivity,x.ior.value=c.ior,x.refractionRatio.value=c.refractionRatio),c.lightMap&&(x.lightMap.value=c.lightMap,x.lightMapIntensity.value=c.lightMapIntensity,t(c.lightMap,x.lightMapTransform)),c.aoMap&&(x.aoMap.value=c.aoMap,x.aoMapIntensity.value=c.aoMapIntensity,t(c.aoMap,x.aoMapTransform))}function a(x,c){x.diffuse.value.copy(c.color),x.opacity.value=c.opacity,c.map&&(x.map.value=c.map,t(c.map,x.mapTransform))}function o(x,c){x.dashSize.value=c.dashSize,x.totalSize.value=c.dashSize+c.gapSize,x.scale.value=c.scale}function l(x,c,v,h){x.diffuse.value.copy(c.color),x.opacity.value=c.opacity,x.size.value=c.size*v,x.scale.value=h*.5,c.map&&(x.map.value=c.map,t(c.map,x.uvTransform)),c.alphaMap&&(x.alphaMap.value=c.alphaMap,t(c.alphaMap,x.alphaMapTransform)),c.alphaTest>0&&(x.alphaTest.value=c.alphaTest)}function u(x,c){x.diffuse.value.copy(c.color),x.opacity.value=c.opacity,x.rotation.value=c.rotation,c.map&&(x.map.value=c.map,t(c.map,x.mapTransform)),c.alphaMap&&(x.alphaMap.value=c.alphaMap,t(c.alphaMap,x.alphaMapTransform)),c.alphaTest>0&&(x.alphaTest.value=c.alphaTest)}function d(x,c){x.specular.value.copy(c.specular),x.shininess.value=Math.max(c.shininess,1e-4)}function p(x,c){c.gradientMap&&(x.gradientMap.value=c.gradientMap)}function f(x,c){x.metalness.value=c.metalness,c.metalnessMap&&(x.metalnessMap.value=c.metalnessMap,t(c.metalnessMap,x.metalnessMapTransform)),x.roughness.value=c.roughness,c.roughnessMap&&(x.roughnessMap.value=c.roughnessMap,t(c.roughnessMap,x.roughnessMapTransform)),c.envMap&&(x.envMapIntensity.value=c.envMapIntensity)}function m(x,c,v){x.ior.value=c.ior,c.diffuseRoughness>0&&(x.diffuseRoughness.value=c.diffuseRoughness,c.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=c.diffuseRoughnessMap,t(c.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),c.sheen>0&&(x.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),x.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(x.sheenColorMap.value=c.sheenColorMap,t(c.sheenColorMap,x.sheenColorMapTransform)),c.sheenRoughnessMap&&(x.sheenRoughnessMap.value=c.sheenRoughnessMap,t(c.sheenRoughnessMap,x.sheenRoughnessMapTransform))),c.clearcoat>0&&(x.clearcoat.value=c.clearcoat,x.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(x.clearcoatMap.value=c.clearcoatMap,t(c.clearcoatMap,x.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,t(c.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(x.clearcoatNormalMap.value=c.clearcoatNormalMap,t(c.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===Cn&&x.clearcoatNormalScale.value.negate())),c.dispersion>0&&(x.dispersion.value=c.dispersion),c.retroreflectivity>0&&(x.retroreflectivity.value=c.retroreflectivity),c.iridescence>0&&(x.iridescence.value=c.iridescence,x.iridescenceIOR.value=c.iridescenceIOR,x.iridescenceThicknessMinimum.value=c.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=c.iridescenceThicknessMaximum,c.iridescenceMap&&(x.iridescenceMap.value=c.iridescenceMap,t(c.iridescenceMap,x.iridescenceMapTransform)),c.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=c.iridescenceThicknessMap,t(c.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),c.transmission>0&&(x.transmission.value=c.transmission,x.transmissionSamplerMap.value=v.texture,x.transmissionSamplerSize.value.set(v.width,v.height),c.transmissionMap&&(x.transmissionMap.value=c.transmissionMap,t(c.transmissionMap,x.transmissionMapTransform)),x.thickness.value=c.thickness,c.thicknessMap&&(x.thicknessMap.value=c.thicknessMap,t(c.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=c.attenuationDistance,x.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(x.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(x.anisotropyMap.value=c.anisotropyMap,t(c.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=c.specularIntensity,x.specularColor.value.copy(c.specularColor),c.specularColorMap&&(x.specularColorMap.value=c.specularColorMap,t(c.specularColorMap,x.specularColorMapTransform)),c.specularIntensityMap&&(x.specularIntensityMap.value=c.specularIntensityMap,t(c.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,c){c.matcap&&(x.matcap.value=c.matcap)}function M(x,c){const v=e.get(c).light;x.referencePosition.value.setFromMatrixPosition(v.matrixWorld),x.nearDistance.value=v.shadow.camera.near,x.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function vA(n,e,t,i){let r={},s={};function a(v,h){const _=h.program;i.uniformBlockBinding(v,_,r[v.id])}function o(v,h){let _=r[v.id];_===void 0&&(g(v),_=l(v),r[v.id]=_,v.addEventListener("dispose",x));const E=h.program;i.updateUBOMapping(v,E);const T=e.render.frame;s[v.id]!==T&&(u(v),s[v.id]=T)}function l(v){const h=n.createBuffer(),_=v.__size,E=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,h),n.bufferData(n.UNIFORM_BUFFER,_,E),n.bindBuffer(n.UNIFORM_BUFFER,null),h}function u(v){const h=r[v.id],_=v.uniforms,E=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,h);for(let T=0,y=_.length;T<y;T++){const S=_[T];if(Array.isArray(S))for(let C=0,A=S.length;C<A;C++)d(S[C],T,C,E);else d(S,T,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(v,h,_,E){if(f(v,h,_,E)===!0){const T=v.__offset,y=v.value;if(Array.isArray(y)){let S=0;for(let C=0;C<y.length;C++){const A=y[C],I=M(A,!0);p(A,v.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else p(y,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,v.__data)}}function p(v,h,_){typeof v=="number"||typeof v=="boolean"?h[_]=v:v.isMatrix3?(h[_]=v.elements[0],h[_+1]=v.elements[1],h[_+2]=v.elements[2],h[_+3]=0,h[_+4]=v.elements[3],h[_+5]=v.elements[4],h[_+6]=v.elements[5],h[_+7]=0,h[_+8]=v.elements[6],h[_+9]=v.elements[7],h[_+10]=v.elements[8],h[_+11]=0):ArrayBuffer.isView(v)?h.set(v.subarray(0,h.length-_),_):v.toArray(h,_)}function f(v,h,_,E){const T=v.value,y=h+"_"+_;if(Array.isArray(T)){E[y]===void 0&&(E[y]=[]);const S=E[y];let C=!1;for(let A=0;A<T.length;A++)m(T[A],S,A)===!0&&(C=!0);return C}return m(T,E,y)}function m(v,h,_){if(h[_]===void 0)return typeof v=="number"||typeof v=="boolean"?h[_]=v:ArrayBuffer.isView(v)?h[_]=v.slice():h[_]=v.clone(),!0;{const E=h[_];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return h[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function g(v){const h=v.uniforms;let _=0;const E=16;for(let y=0,S=h.length;y<S;y++){const C=Array.isArray(h[y])?h[y]:[h[y]];for(let A=0,I=C.length;A<I;A++){const P=C[A],k=Array.isArray(P.value)?P.value:[P.value],N=Array.isArray(h[y])||Array.isArray(P.value);let V=_;for(let D=0,W=k.length;D<W;D++){const F=k[D],R=M(F,N),U=_%E,re=U%R.boundary,pe=U+re;_+=re,pe!==0&&E-pe<R.storage&&(_+=E-pe),D===0&&(V=_),_+=R.storage}const O=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new O((_-V)/Float32Array.BYTES_PER_ELEMENT),P.__offset=V}}const T=_%E;return T>0&&(_+=E-T),v.__size=_,v.__cache={},this}function M(v,h){const _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):$e("WebGLRenderer: Unsupported uniform value type.",v),h===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function x(v){const h=v.target;h.removeEventListener("dispose",x),n.deleteBuffer(r[h.id]),delete r[h.id],delete s[h.id]}function c(){for(const v in r)n.deleteBuffer(r[v]);r={},s={}}return{bind:a,update:o,dispose:c}}const _A=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ji=null;function xA(){return Ji===null&&(Ji=new e1(_A,16,16,Us,Hn),Ji.name="DFG_LUT",Ji.minFilter=Kn,Ji.magFilter=Kn,Ji.wrapS=yr,Ji.wrapT=yr,Ji.generateMipmaps=!1,Ji.needsUpdate=!0),Ji}class yA{constructor(e={}){const{canvas:t=OS(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:m=ui}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const M=m,x=new Set([d0,h0,f0]),c=new Set([ui,ar,dl,Ga,l0,u0]),v=new Uint32Array(4),h=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]};let E=null,T=null;const y=[],S=[];let C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Sr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let I=!1,P=null,k=null,N=null,V=null;this._outputColorSpace=ai;let O=0,D=0,W=null,F=-1,R=null;const U=new kt,re=new kt;let pe=null;const Z=new Ye(0);let z=0,K=t.width,Q=t.height,le=1,ve=null,Y=null;const ne=new kt(0,0,K,Q),ae=new kt(0,0,K,Q);let ge=!1;const _e=new gl,Ie=new _0;let Ne=!1,Ae=!1;const Ue=new _t,Ze=new $,Xe=new kt,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Mt=!1;function Rt(){return W===null?le:1}let q=i;function fn(b,X){return t.getContext(b,X)}let at,ot,be,nt,Fe,We,L,w,B,ie,se,fe,xe,ce,he,Se,H,de,ue,Te,Ee,G,te;try{const b={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${e0}`),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",we,!1),q===null){const X="webgl2";if(q=fn(X,b),q===null)throw fn(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}me()}catch(b){throw t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",we,!1),pt("WebGLRenderer: "+b.message),b}function me(){at=new wT(q),at.init(),Ee=new cA(q,at),ot=new hT(q,at,e,Ee),be=new lA(q,at),ot.reversedDepthBuffer&&f&&be.buffers.depth.setReversed(!0),k=q.createFramebuffer(),N=q.createFramebuffer(),V=q.createFramebuffer(),nt=new bT(q),Fe=new qb,We=new uA(q,at,be,Fe,ot,Ee,nt),L=new ST(A),w=new Rw(q),G=new cT(q,w),B=new ET(q,w,nt,G),ie=new RT(q,B,w,G,nt),de=new AT(q,ot,We),he=new dT(Fe),se=new $b(A,L,at,ot,G,he),fe=new gA(A,Fe),xe=new Zb,ce=new nA(at),H=new uT(A,L,be,ie,g,l),Se=new oA(A,ie,ot),te=new vA(q,nt,ot,be),ue=new fT(q,at,nt),Te=new TT(q,at,nt),nt.programs=se.programs,A.capabilities=ot,A.extensions=at,A.properties=Fe,A.renderLists=xe,A.shadowMap=Se,A.state=be,A.info=nt}M!==ui&&(C=new PT(M,t.width,t.height,o,r,s));const J=new pA(A,q);this.xr=J,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){const b=at.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=at.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(b){b!==void 0&&(le=b,this.setSize(K,Q,!1))},this.getSize=function(b){return b.set(K,Q)},this.setSize=function(b,X,oe=!0){if(J.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}K=b,Q=X,t.width=Math.floor(b*le),t.height=Math.floor(X*le),oe===!0&&(t.style.width=b+"px",t.style.height=X+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,b,X)},this.getDrawingBufferSize=function(b){return b.set(K*le,Q*le).floor()},this.setDrawingBufferSize=function(b,X,oe){K=b,Q=X,le=oe,t.width=Math.floor(b*oe),t.height=Math.floor(X*oe),this.setViewport(0,0,b,X)},this.setEffects=function(b){if(M===ui){pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let X=0;X<b.length;X++)if(b[X].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(U)},this.getViewport=function(b){return b.copy(ne)},this.setViewport=function(b,X,oe,j){b.isVector4?ne.set(b.x,b.y,b.z,b.w):ne.set(b,X,oe,j),be.viewport(U.copy(ne).multiplyScalar(Rt()).round())},this.getScissor=function(b){return b.copy(ae)},this.setScissor=function(b,X,oe,j){b.isVector4?ae.set(b.x,b.y,b.z,b.w):ae.set(b,X,oe,j),be.scissor(re.copy(ae).multiplyScalar(Rt()).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(b){be.setScissorTest(ge=b)},this.setOpaqueSort=function(b){ve=b},this.setTransparentSort=function(b){Y=b},this.getClearColor=function(b){return b.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(b=!0,X=!0,oe=!0){let j=0;if(b){let ee=!1;if(W!==null){const Ce=W.texture.format;ee=x.has(Ce)}if(ee){const Ce=W.texture.type,ke=c.has(Ce),Re=H.getClearColor(),De=H.getClearAlpha(),Ve=Re.r,Ke=Re.g,it=Re.b;ke?(v[0]=Ve,v[1]=Ke,v[2]=it,v[3]=De,q.clearBufferuiv(q.COLOR,0,v)):(h[0]=Ve,h[1]=Ke,h[2]=it,h[3]=De,q.clearBufferiv(q.COLOR,0,h))}else j|=q.COLOR_BUFFER_BIT}X&&(j|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),oe&&(j|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&q.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),P=b},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",we,!1),H.dispose(),xe.dispose(),ce.dispose(),We.dispose(),Fe.dispose(),L.dispose(),ie.dispose(),B.dispose(),G.dispose(),te.dispose(),se.dispose(),J.dispose(),J.removeEventListener("sessionstart",ur),J.removeEventListener("sessionend",Ki),qt.stop()};function ye(b){b.preventDefault(),bc("WebGLRenderer: Context Lost."),I=!0}function ze(){bc("WebGLRenderer: Context Restored."),I=!1;const b=nt.autoReset,X=Se.enabled,oe=Se.autoUpdate,j=Se.needsUpdate,ee=Se.type;me(),nt.autoReset=b,Se.enabled=X,Se.autoUpdate=oe,Se.needsUpdate=j,Se.type=ee}function we(b){pt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Je(b){const X=b.target;X.removeEventListener("dispose",Je),Tt(X)}function Tt(b){Nt(b),Fe.remove(b)}function Nt(b){const X=Fe.get(b).programs;X!==void 0&&(X.forEach(function(oe){se.releaseProgram(oe)}),b.isShaderMaterial&&se.releaseShaderCache(b))}this.renderBufferDirect=function(b,X,oe,j,ee,Ce){X===null&&(X=ut);const ke=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Re=A1(b,X,oe,j,ee);be.setMaterial(j,ke);let De=oe.index,Ve=1;if(j.wireframe===!0){if(De=B.getWireframeAttribute(oe),De===void 0)return;Ve=2}const Ke=oe.drawRange,it=oe.attributes.position;let Be=Ke.start*Ve,rt=(Ke.start+Ke.count)*Ve;Ce!==null&&(Be=Math.max(Be,Ce.start*Ve),rt=Math.min(rt,(Ce.start+Ce.count)*Ve)),De!==null?(Be=Math.max(Be,0),rt=Math.min(rt,De.count)):it!=null&&(Be=Math.max(Be,0),rt=Math.min(rt,it.count));const Kt=rt-Be;if(Kt<0||Kt===1/0)return;G.setup(ee,j,Re,oe,De);let bt,Et=ue;if(De!==null&&(bt=w.get(De),Et=Te,Et.setIndex(bt)),ee.isMesh)j.wireframe===!0?(be.setLineWidth(j.wireframeLinewidth*Rt()),Et.setMode(q.LINES)):Et.setMode(q.TRIANGLES);else if(ee.isLine){let xn=j.linewidth;xn===void 0&&(xn=1),be.setLineWidth(xn*Rt()),ee.isLineSegments?Et.setMode(q.LINES):ee.isLineLoop?Et.setMode(q.LINE_LOOP):Et.setMode(q.LINE_STRIP)}else ee.isPoints?Et.setMode(q.POINTS):ee.isSprite&&Et.setMode(q.TRIANGLES);if(ee.isBatchedMesh)if(at.get("WEBGL_multi_draw"))Et.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{const xn=ee._multiDrawStarts,He=ee._multiDrawCounts,Dn=ee._multiDrawCount,mt=De?w.get(De).bytesPerElement:1,cs=Fe.get(j).currentProgram.getUniforms();for(let yn=0;yn<Dn;yn++)cs.setValue(q,"_gl_DrawID",yn),Et.render(xn[yn]/mt,He[yn])}else if(ee.isInstancedMesh)Et.renderInstances(Be,Kt,ee.count);else if(oe.isInstancedBufferGeometry){const xn=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,He=Math.min(oe.instanceCount,xn);Et.renderInstances(Be,Kt,He)}else Et.render(Be,Kt)};function $t(b,X,oe,j){P!==null&&b.isNodeMaterial&&P.setObject(j,b),Ne===!0&&he.setState(b,oe,!1),b.transparent===!0&&b.side===li&&b.forceSinglePass===!1?(b.side=Cn,b.needsUpdate=!0,eo(b,X,j),b.side=Ns,b.needsUpdate=!0,eo(b,X,j),b.side=li):eo(b,X,j)}this.compile=function(b,X,oe=null){oe===null&&(oe=b),P!==null&&P.renderStart(b,X,oe),T=ce.get(oe),T.init(X),S.push(T),oe.traverseVisible(function(ee){ee.isLight&&ee.layers.test(X.layers)&&(T.pushLight(ee),ee.castShadow&&T.pushShadow(ee))}),b!==oe&&b.traverseVisible(function(ee){ee.isLight&&ee.layers.test(X.layers)&&(T.pushLight(ee),ee.castShadow&&T.pushShadow(ee))}),T.setupLights(),P!==null&&P.updateLights(T.state.lightsArray),Ae=this.localClippingEnabled,Ne=he.init(this.clippingPlanes,Ae),Ne===!0&&he.setGlobalState(this.clippingPlanes,X),P!==null&&Se.render(T.state.shadowsArray,oe,X);const j=new Set;return b.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;const Ce=ee.material;if(Ce)if(Array.isArray(Ce))for(let ke=0;ke<Ce.length;ke++){const Re=Ce[ke];$t(Re,oe,X,ee),j.add(Re)}else $t(Ce,oe,X,ee),j.add(Ce)}),T=S.pop(),P!==null&&P.renderEnd(),j},this.compileAsync=function(b,X,oe=null){const j=this.compile(b,X,oe);return new Promise(ee=>{function Ce(){if(j.forEach(function(ke){const De=Fe.get(ke).currentProgram;(De===void 0||De.isReady())&&j.delete(ke)}),j.size===0){ee(b);return}setTimeout(Ce,10)}at.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let In=null;function ei(b){In&&In(b)}function ur(){qt.stop()}function Ki(){qt.start()}const qt=new f1;qt.setAnimationLoop(ei),typeof self<"u"&&qt.setContext(self),this.setAnimationLoop=function(b){In=b,J.setAnimationLoop(b),b===null?qt.stop():qt.start()},J.addEventListener("sessionstart",ur),J.addEventListener("sessionend",Ki),this.render=function(b,X){if(X!==void 0&&X.isCamera!==!0){pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;P!==null&&P.renderStart(b,X);const oe=J.enabled===!0&&J.isPresenting===!0,j=C!==null&&(W===null||oe)&&C.begin(A,W);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(J.cameraAutoUpdate===!0&&J.updateCamera(X),X=J.getCamera()),b.isScene===!0&&b.onBeforeRender(A,b,X,W),T=ce.get(b,S.length),T.init(X),T.state.textureUnits=We.getTextureUnits(),S.push(T),Ue.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?Ie.setFromArrayCamera(X):_e.setFromProjectionMatrix(Ue,Gi,X.reversedDepth),Ae=this.localClippingEnabled,Ne=he.init(this.clippingPlanes,Ae),E=xe.get(b,y.length),E.init(),y.push(E),this.info.render.frame++,J.enabled===!0&&J.isPresenting===!0){const ke=A.xr.getDepthSensingMesh();ke!==null&&ti(ke,X,-1/0,A.sortObjects)}ti(b,X,0,A.sortObjects),E.finish(),P!==null&&P.updateLights(T.state.lightsArray),A.sortObjects===!0&&E.sort(ve,Y),Mt=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,Mt&&H.addToRenderList(E,b),this.info.autoReset===!0&&this.info.reset(),Ne===!0&&he.beginShadows();const ee=T.state.shadowsArray;if(Se.render(ee,b,X),Ne===!0&&he.endShadows(),(j&&C.hasRenderPass())===!1){const ke=E.opaque,Re=E.transmissive;if(T.setupLights(),X.isArrayCamera){const De=X.cameras;if(Re.length>0)for(let Ve=0,Ke=De.length;Ve<Ke;Ve++){const it=De[Ve];_i(ke,Re,b,it)}Mt&&H.render(b);for(let Ve=0,Ke=De.length;Ve<Ke;Ve++){const it=De[Ve];Pi(E,b,it,it.viewport)}}else Re.length>0&&_i(ke,Re,b,X),Mt&&H.render(b),Pi(E,b,X)}W!==null&&D===0&&(We.updateMultisampleRenderTarget(W),We.updateRenderTargetMipmap(W)),j&&C.end(A),b.isScene===!0&&b.onAfterRender(A,b,X),G.resetDefaultState(),F=-1,R=null,S.pop(),S.length>0?(T=S[S.length-1],We.setTextureUnits(T.state.textureUnits),Ne===!0&&he.setGlobalState(A.clippingPlanes,T.state.camera)):T=null,y.pop(),y.length>0?E=y[y.length-1]:E=null,P!==null&&P.renderEnd()};function ti(b,X,oe,j){if(b.visible===!1)return;if(b.layers.test(X.layers)){if(b.isGroup)oe=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(X);else if(b.isLight)T.pushLight(b),b.castShadow&&T.pushShadow(b);else if(b.isSprite){const ke=X.isArrayCamera?Ie:_e;if(!b.frustumCulled||b.intersectsFrustum(ke)){j&&Xe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ue);const Re=ie.update(b),De=b.material;De.visible&&E.push(b,Re,De,oe,Xe.z,null,X)}}else if(b.isMesh||b.isLine||b.isPoints){const ke=X.isArrayCamera?Ie:_e;if(!b.frustumCulled||b.intersectsFrustum(ke)){const Re=ie.update(b),De=b.material;if(j&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Xe.copy(b.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Xe.copy(Re.boundingSphere.center)),Xe.applyMatrix4(b.matrixWorld).applyMatrix4(Ue)),Array.isArray(De)){const Ve=Re.groups;for(let Ke=0,it=Ve.length;Ke<it;Ke++){const Be=Ve[Ke],rt=De[Be.materialIndex];rt&&rt.visible&&E.push(b,Re,rt,oe,Xe.z,Be,X)}}else De.visible&&E.push(b,Re,De,oe,Xe.z,null,X)}}}const Ce=b.children;for(let ke=0,Re=Ce.length;ke<Re;ke++)ti(Ce[ke],X,oe,j)}function Pi(b,X,oe,j){const{opaque:ee,transmissive:Ce,transparent:ke}=b;T.setupLightsView(oe),Ne===!0&&he.setGlobalState(A.clippingPlanes,oe),j&&be.viewport(U.copy(j)),ee.length>0&&Li(ee,X,oe),Ce.length>0&&Li(Ce,X,oe),ke.length>0&&Li(ke,X,oe),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function _i(b,X,oe,j){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[j.id]===void 0){const Be=at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[j.id]=new Gn(1,1,{generateMipmaps:!0,type:Be?Hn:ui,minFilter:Xr,samples:Math.max(4,ot.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}const Ce=T.state.transmissionRenderTarget[j.id],ke=j.viewport||U;Ce.setSize(ke.z*A.transmissionResolutionScale,ke.w*A.transmissionResolutionScale);const Re=A.getRenderTarget(),De=A.getActiveCubeFace(),Ve=A.getActiveMipmapLevel();A.setRenderTarget(Ce),A.getClearColor(Z),z=A.getClearAlpha(),z<1&&A.setClearColor(16777215,.5),A.clear(),Mt&&H.render(oe);const Ke=A.toneMapping;A.toneMapping=Sr;const it=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),T.setupLightsView(j),Ne===!0&&he.setGlobalState(A.clippingPlanes,j),Li(b,oe,j),We.updateMultisampleRenderTarget(Ce),We.updateRenderTargetMipmap(Ce),at.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let rt=0,Kt=X.length;rt<Kt;rt++){const bt=X[rt],{object:Et,geometry:xn,material:He,group:Dn}=bt;if(He.side===li&&Et.layers.test(j.layers)){const mt=He.side;He.side=Cn,He.needsUpdate=!0,C0(Et,oe,j,xn,He,Dn),He.side=mt,He.needsUpdate=!0,Be=!0}}Be===!0&&(We.updateMultisampleRenderTarget(Ce),We.updateRenderTargetMipmap(Ce))}A.setRenderTarget(Re,De,Ve),A.setClearColor(Z,z),it!==void 0&&(j.viewport=it),A.toneMapping=Ke}function Li(b,X,oe){const j=X.isScene===!0?X.overrideMaterial:null;for(let ee=0,Ce=b.length;ee<Ce;ee++){const ke=b[ee],{object:Re,geometry:De,group:Ve}=ke;let Ke=ke.material;Ke.allowOverride===!0&&j!==null&&(Ke=j),Re.layers.test(oe.layers)&&C0(Re,X,oe,De,Ke,Ve)}}function C0(b,X,oe,j,ee,Ce){P!==null&&ee.isNodeMaterial&&P.setObject(b,ee),b.onBeforeRender(A,X,oe,j,ee,Ce),b.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),ee.onBeforeRender(A,X,oe,j,b,Ce),ee.transparent===!0&&ee.side===li&&ee.forceSinglePass===!1?(ee.side=Cn,ee.needsUpdate=!0,A.renderBufferDirect(oe,X,j,ee,b,Ce),ee.side=Ns,ee.needsUpdate=!0,A.renderBufferDirect(oe,X,j,ee,b,Ce),ee.side=li):A.renderBufferDirect(oe,X,j,ee,b,Ce),b.onAfterRender(A,X,oe,j,ee,Ce)}function P0(b){let X=0;for(const oe of b)oe.texture!==null&&X++;return X}function eo(b,X,oe){X.isScene!==!0&&(X=ut);const j=Fe.get(b),ee=T.state.lights,Ce=T.state.shadowsArray,ke=ee.state.version,Re=se.getParameters(b,ee.state,Ce,X,oe,T.state.lightProbeGridArray),De=se.getProgramCacheKey(Re);let Ve=j.programs;j.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?X.environment:null,j.fog=X.fog;const Ke=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;j.envMap=L.get(b.envMap||j.environment,Ke),j.envMapRotation=j.environment!==null&&b.envMap===null?X.environmentRotation:b.envMapRotation,Ve===void 0&&(b.addEventListener("dispose",Je),Ve=new Map,j.programs=Ve,j.programVariants=new Map);let it=Ve.get(De);if(it!==void 0){if(j.currentProgram===it&&j.lightsStateVersion===ke)return I0(b,Re),it}else Re.uniforms=se.getUniforms(b),P!==null&&b.isNodeMaterial&&P.build(b,oe,Re),b.onBeforeCompile(Re,A),it=se.acquireProgram(Re,De),Ve.set(De,it),j.uniforms=Re.uniforms;const Be=j.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Be.clippingPlanes=he.uniform),I0(b,Re),j.needsLights=C1(b),j.lightsStateVersion=ke,j.needsLights&&(Be.ambientLightColor.value=ee.state.ambient,Be.lightProbe.value=ee.state.probe,Be.sunLights.value=ee.state.sun,Be.sunLightShadows.value=ee.state.sunShadow,Be.directionalLights.value=ee.state.directional,Be.directionalLightShadows.value=ee.state.directionalShadow,Be.spotLights.value=ee.state.spot,Be.spotLightShadows.value=ee.state.spotShadow,Be.rectAreaLights.value=ee.state.rectArea,Be.ltc_1.value=ee.state.rectAreaLTC1,Be.ltc_2.value=ee.state.rectAreaLTC2,Be.pointLights.value=ee.state.point,Be.pointLightShadows.value=ee.state.pointShadow,Be.hemisphereLights.value=ee.state.hemi,Be.sunShadowMatrix.value=ee.state.sunShadowMatrix,Be.sunShadowCascade.value=ee.state.sunShadowCascade,Be.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Be.spotLightMatrix.value=ee.state.spotLightMatrix,Be.spotLightMap.value=ee.state.spotLightMap,Be.pointShadowMatrix.value=ee.state.pointShadowMatrix),j.numLightProbeGrids=P0(T.state.lightProbeGridArray),j.currentProgram=it,j.uniformsList=null,it}function b1(b,X,oe,j,ee){const Ce=Fe.get(b),ke=Ce.currentProgram.id+","+j+","+ee;let Re=Ce.programVariants.get(ke);return Re===void 0?(Re=eo(b,X,oe),Ce.programVariants.set(ke,Re)):(Ce.currentProgram=Re,Ce.uniformsList=null,Ce.outputColorSpace=j,Ce.toneMapping=ee),Re}function L0(b){if(b.uniformsList===null){const X=b.currentProgram.getUniforms();b.uniformsList=qu.seqWithValue(X.seq,b.uniforms)}return b.uniformsList}function I0(b,X){const oe=Fe.get(b);oe.outputColorSpace=X.outputColorSpace,oe.batching=X.batching,oe.batchingColor=X.batchingColor,oe.instancing=X.instancing,oe.instancingColor=X.instancingColor,oe.instancingMorph=X.instancingMorph,oe.skinning=X.skinning,oe.morphTargets=X.morphTargets,oe.morphNormals=X.morphNormals,oe.morphColors=X.morphColors,oe.morphTargetsCount=X.morphTargetsCount,oe.numClippingPlanes=X.numClippingPlanes,oe.numIntersection=X.numClipIntersection,oe.vertexAlphas=X.vertexAlphas,oe.vertexTangents=X.vertexTangents,oe.toneMapping=X.toneMapping}function A1(b,X,oe,j,ee){X.isScene!==!0&&(X=ut),We.resetTextureUnits();const Ce=X.fog,ke=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?X.environment:null,Re=W===null?A.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:st.workingColorSpace,De=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Ve=L.get(j.envMap||ke,De),Ke=j.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,it=!!oe.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Be=!!oe.morphAttributes.position,rt=!!oe.morphAttributes.normal,Kt=!!oe.morphAttributes.color;let bt=Sr;j.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(bt=A.toneMapping);const Et=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,xn=Et!==void 0?Et.length:0,He=Fe.get(j),Dn=T.state.lights;if(Ne===!0&&(Ae===!0||b!==R)){const Ot=b===R&&j.id===F;he.setState(j,b,Ot)}let mt=!1,cs=!1;j.version===He.__version?He.needsLights&&He.lightsStateVersion!==Dn.state.version||ee.isBatchedMesh&&He.batching===!1||!ee.isBatchedMesh&&He.batching===!0||ee.isBatchedMesh&&He.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&He.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&He.instancing===!1||!ee.isInstancedMesh&&He.instancing===!0||ee.isSkinnedMesh&&He.skinning===!1||!ee.isSkinnedMesh&&He.skinning===!0||ee.isInstancedMesh&&He.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&He.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&He.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&He.instancingMorph===!1&&ee.morphTexture!==null||He.envMap!==Ve||j.fog===!0&&He.fog!==Ce||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==he.numPlanes||He.numIntersection!==he.numIntersection)||He.vertexAlphas!==Ke||He.vertexTangents!==it||He.morphTargets!==Be||He.morphNormals!==rt||He.morphColors!==Kt||He.morphTargetsCount!==xn||He.numLightProbeGrids!==P0(T.state.lightProbeGridArray)?mt=!0:(He.outputColorSpace!==Re||He.toneMapping!==bt)&&(cs=!0):(mt=!0,He.__version=j.version);let yn=He.currentProgram;(mt===!0||cs===!0)&&(yn=cs===!0?b1(j,X,ee,Re,bt):eo(j,X,ee),P&&j.isNodeMaterial&&P.onUpdateProgram(j,yn,He));let bl=!1,Cr=!1,fs=!1;const ct=yn.getUniforms(),hn=He.uniforms;if(be.useProgram(yn.program)&&(bl=!0,Cr=!0,fs=!0),j.id!==F&&(F=j.id,Cr=!0),bl||R!==b){be.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ct.setValue(q,"projectionMatrix",b.projectionMatrix),ct.setValue(q,"viewMatrix",b.matrixWorldInverse);const sn=ct.map.cameraPosition;sn!==void 0&&sn.setValue(q,Ze.setFromMatrixPosition(b.matrixWorld)),ot.logarithmicDepthBuffer&&ct.setValue(q,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&ct.setValue(q,"isOrthographic",b.isOrthographicCamera===!0),R!==b&&(R=b,Cr=!0,fs=!0)}if(He.needsLights&&(Dn.state.sunShadowMap.length>0&&ct.setValue(q,"sunShadowMap",Dn.state.sunShadowMap,We),Dn.state.directionalShadowMap.length>0&&ct.setValue(q,"directionalShadowMap",Dn.state.directionalShadowMap,We),Dn.state.spotShadowMap.length>0&&ct.setValue(q,"spotShadowMap",Dn.state.spotShadowMap,We),Dn.state.pointShadowMap.length>0&&ct.setValue(q,"pointShadowMap",Dn.state.pointShadowMap,We)),ee.isSkinnedMesh){ct.setOptional(q,ee,"bindMatrix"),ct.setOptional(q,ee,"bindMatrixInverse");const Ot=ee.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),ct.setValue(q,"boneTexture",Ot.boneTexture,We))}ee.isBatchedMesh&&(ct.setOptional(q,ee,"batchingTexture"),ct.setValue(q,"batchingTexture",ee._matricesTexture,We),ct.setOptional(q,ee,"batchingIdTexture"),ct.setValue(q,"batchingIdTexture",ee._indirectTexture,We),ct.setOptional(q,ee,"batchingColorTexture"),ee._colorsTexture!==null&&ct.setValue(q,"batchingColorTexture",ee._colorsTexture,We));const Ii=oe.morphAttributes;if((Ii.position!==void 0||Ii.normal!==void 0||Ii.color!==void 0)&&de.update(ee,oe,yn),(Cr||He.receiveShadow!==ee.receiveShadow)&&(He.receiveShadow=ee.receiveShadow,ct.setValue(q,"receiveShadow",ee.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&X.environment!==null&&(hn.envMapIntensity.value=X.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=xA()),Cr){if(ct.setValue(q,"toneMappingExposure",A.toneMappingExposure),He.needsLights&&R1(hn,fs),Ce&&j.fog===!0&&fe.refreshFogUniforms(hn,Ce),fe.refreshMaterialUniforms(hn,j,le,Q,T.state.transmissionRenderTarget[b.id]),He.needsLights&&He.numLightProbeGrids>0){const Ot=_;let sn=0;for(const cr of T.state.lightProbeGridArray)cr.texture!==null&&(Ot.textures[sn]=cr.texture,Ot.min[sn]=cr.boundingBox.min,Ot.max[sn]=cr.boundingBox.max,Ot.resolution[sn]=cr.resolution,sn++);for(const cr in Ot)Ot[cr].length=sn;hn.probesSH.value=Ot.textures,hn.probesMin.value=Ot.min,hn.probesMax.value=Ot.max,hn.probesResolution.value=Ot.resolution}qu.upload(q,L0(He),hn,We)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(qu.upload(q,L0(He),hn,We),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&ct.setValue(q,"center",ee.center),ct.setValue(q,"modelViewMatrix",ee.modelViewMatrix),ct.setValue(q,"normalMatrix",ee.normalMatrix),ct.setValue(q,"modelMatrix",ee.matrixWorld),j.uniformsGroups!==void 0){const Ot=j.uniformsGroups;for(let sn=0,cr=Ot.length;sn<cr;sn++){const N0=Ot[sn];te.update(N0,yn),te.bind(N0,yn)}}return yn}function R1(b,X){b.ambientLightColor.needsUpdate=X,b.lightProbe.needsUpdate=X,b.sunLights.needsUpdate=X,b.sunLightShadows.needsUpdate=X,b.directionalLights.needsUpdate=X,b.directionalLightShadows.needsUpdate=X,b.pointLights.needsUpdate=X,b.pointLightShadows.needsUpdate=X,b.spotLights.needsUpdate=X,b.spotLightShadows.needsUpdate=X,b.rectAreaLights.needsUpdate=X,b.hemisphereLights.needsUpdate=X}function C1(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(b,X,oe){const j=Fe.get(b);j.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Fe.get(b.texture).__webglTexture=X,Fe.get(b.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:oe,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,X){const oe=Fe.get(b);oe.__webglFramebuffer=X,oe.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(b,X=0,oe=0){W=b,O=X,D=oe;let j=null,ee=!1,Ce=!1;if(b){const Re=Fe.get(b);if(Re.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(q.FRAMEBUFFER,Re.__webglFramebuffer),U.copy(b.viewport),re.copy(b.scissor),pe=b.scissorTest,be.viewport(U),be.scissor(re),be.setScissorTest(pe),F=-1;return}else if(Re.__webglFramebuffer===void 0)We.setupRenderTarget(b);else if(Re.__hasExternalTextures)We.rebindTextures(b,Fe.get(b.texture).__webglTexture,Fe.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Ke=b.depthTexture;if(Re.__boundDepthTexture!==Ke){if(Ke!==null&&Fe.has(Ke)&&(b.width!==Ke.image.width||b.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(b)}}const De=b.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Ce=!0);const Ve=Fe.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ve[X])?j=Ve[X][oe]:j=Ve[X],ee=!0):b.samples>0&&We.useMultisampledRTT(b)===!1?j=Fe.get(b).__webglMultisampledFramebuffer:Array.isArray(Ve)?j=Ve[oe]:j=Ve,U.copy(b.viewport),re.copy(b.scissor),pe=b.scissorTest}else U.copy(ne).multiplyScalar(le).floor(),re.copy(ae).multiplyScalar(le).floor(),pe=ge;if(oe!==0&&(j=k),be.bindFramebuffer(q.FRAMEBUFFER,j)&&be.drawBuffers(b,j),be.viewport(U),be.scissor(re),be.setScissorTest(pe),ee){const Re=Fe.get(b.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+X,Re.__webglTexture,oe)}else if(Ce){const Re=X;for(let De=0;De<b.textures.length;De++){const Ve=Fe.get(b.textures[De]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+De,Ve.__webglTexture,oe,Re)}}else if(b!==null&&oe!==0){const Re=Fe.get(b.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Re.__webglTexture,oe)}F=-1};function D0(b){const X=Fe.get(b);return(X.__readFormat!==b.format||X.__readType!==b.type)&&(X.__readFormat=b.format,X.__readType=b.type,X.__formatReadable=ot.textureFormatReadable(b.format),X.__typeReadable=ot.textureTypeReadable(b.type)),X}this.readRenderTargetPixels=function(b,X,oe,j,ee,Ce,ke,Re=0){if(!(b&&b.isWebGLRenderTarget)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Fe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ke!==void 0&&(De=De[ke],Array.isArray(De)&&(De=De[0])),De){be.bindFramebuffer(q.FRAMEBUFFER,De);try{const Ve=b.textures[Re],Ke=Ve.format,it=Ve.type;b.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Re);const Be=D0(Ve);if(Be.__formatReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Be.__typeReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=b.width-j&&oe>=0&&oe<=b.height-ee&&q.readPixels(X,oe,j,ee,Ee.convert(Ke),Ee.convert(it),Ce)}finally{const Ve=W!==null?Fe.get(W).__webglFramebuffer:null;be.bindFramebuffer(q.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(b,X,oe,j,ee,Ce,ke,Re=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Fe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ke!==void 0&&(De=De[ke],Array.isArray(De)&&(De=De[0])),De)if(X>=0&&X<=b.width-j&&oe>=0&&oe<=b.height-ee){be.bindFramebuffer(q.FRAMEBUFFER,De);const Ve=b.textures[Re],Ke=Ve.format,it=Ve.type;b.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Re);const Be=D0(Ve);if(Be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const rt=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,rt),q.bufferData(q.PIXEL_PACK_BUFFER,Ce.byteLength,q.STREAM_READ),q.readPixels(X,oe,j,ee,Ee.convert(Ke),Ee.convert(it),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);const Kt=W!==null?Fe.get(W).__webglFramebuffer:null;be.bindFramebuffer(q.FRAMEBUFFER,Kt);const bt=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await zS(q,bt,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,rt),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Ce),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(rt),q.deleteSync(bt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,X=null,oe=0){const j=Math.pow(2,-oe),ee=Math.floor(b.image.width*j),Ce=Math.floor(b.image.height*j),ke=X!==null?X.x:0,Re=X!==null?X.y:0;We.setTexture2D(b,0),q.copyTexSubImage2D(q.TEXTURE_2D,oe,0,0,ke,Re,ee,Ce),be.unbindTexture()},this.copyTextureToTexture=function(b,X,oe=null,j=null,ee=0,Ce=0){let ke,Re,De,Ve,Ke,it,Be,rt,Kt;const bt=b.isCompressedTexture?b.mipmaps[Ce]:b.image;if(oe!==null)ke=oe.max.x-oe.min.x,Re=oe.max.y-oe.min.y,De=oe.isBox3?oe.max.z-oe.min.z:1,Ve=oe.min.x,Ke=oe.min.y,it=oe.isBox3?oe.min.z:0;else{const ct=Math.pow(2,-ee);ke=Math.floor(bt.width*ct),Re=Math.floor(bt.height*ct),b.isDataArrayTexture?De=bt.depth:b.isData3DTexture?De=Math.floor(bt.depth*ct):De=1,Ve=0,Ke=0,it=0}j!==null?(Be=j.x,rt=j.y,Kt=j.z):(Be=0,rt=0,Kt=0);const Et=Ee.convert(X.format),xn=Ee.convert(X.type);let He;X.isData3DTexture?(We.setTexture3D(X,0),He=q.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(We.setTexture2DArray(X,0),He=q.TEXTURE_2D_ARRAY):(We.setTexture2D(X,0),He=q.TEXTURE_2D),be.activeTexture(q.TEXTURE0),be.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,X.flipY),be.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),be.pixelStorei(q.UNPACK_ALIGNMENT,X.unpackAlignment);const Dn=be.getParameter(q.UNPACK_ROW_LENGTH),mt=be.getParameter(q.UNPACK_IMAGE_HEIGHT),cs=be.getParameter(q.UNPACK_SKIP_PIXELS),yn=be.getParameter(q.UNPACK_SKIP_ROWS),bl=be.getParameter(q.UNPACK_SKIP_IMAGES);be.pixelStorei(q.UNPACK_ROW_LENGTH,bt.width),be.pixelStorei(q.UNPACK_IMAGE_HEIGHT,bt.height),be.pixelStorei(q.UNPACK_SKIP_PIXELS,Ve),be.pixelStorei(q.UNPACK_SKIP_ROWS,Ke),be.pixelStorei(q.UNPACK_SKIP_IMAGES,it);const Cr=b.isDataArrayTexture||b.isData3DTexture,fs=X.isDataArrayTexture||X.isData3DTexture;if(b.isDepthTexture){const ct=Fe.get(b),hn=Fe.get(X),Ii=Fe.get(ct.__renderTarget),Ot=Fe.get(hn.__renderTarget);be.bindFramebuffer(q.READ_FRAMEBUFFER,Ii.__webglFramebuffer),be.bindFramebuffer(q.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let sn=0;sn<De;sn++)Cr&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Fe.get(b).__webglTexture,ee,it+sn),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Fe.get(X).__webglTexture,Ce,Kt+sn)),q.blitFramebuffer(Ve,Ke,Ve+ke,Ke+Re,Be,rt,Be+ke,rt+Re,q.DEPTH_BUFFER_BIT,q.NEAREST);be.bindFramebuffer(q.READ_FRAMEBUFFER,null),be.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(ee!==0||b.isRenderTargetTexture||Fe.has(b)){const ct=Fe.get(b),hn=Fe.get(X);be.bindFramebuffer(q.READ_FRAMEBUFFER,N),be.bindFramebuffer(q.DRAW_FRAMEBUFFER,V);for(let Ii=0;Ii<De;Ii++)Cr?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,ct.__webglTexture,ee,it+Ii):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,ct.__webglTexture,ee),fs?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,hn.__webglTexture,Ce,Kt+Ii):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,hn.__webglTexture,Ce),ee!==0?q.blitFramebuffer(Ve,Ke,Ve+ke,Ke+Re,Be,rt,Be+ke,rt+Re,q.COLOR_BUFFER_BIT,q.NEAREST):fs?q.copyTexSubImage3D(He,Ce,Be,rt,Kt+Ii,Ve,Ke,ke,Re):q.copyTexSubImage2D(He,Ce,Be,rt,Ve,Ke,ke,Re);be.bindFramebuffer(q.READ_FRAMEBUFFER,null),be.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else fs?b.isDataTexture||b.isData3DTexture?q.texSubImage3D(He,Ce,Be,rt,Kt,ke,Re,De,Et,xn,bt.data):X.isCompressedArrayTexture?q.compressedTexSubImage3D(He,Ce,Be,rt,Kt,ke,Re,De,Et,bt.data):q.texSubImage3D(He,Ce,Be,rt,Kt,ke,Re,De,Et,xn,bt):b.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Ce,Be,rt,ke,Re,Et,xn,bt.data):b.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Ce,Be,rt,bt.width,bt.height,Et,bt.data):q.texSubImage2D(q.TEXTURE_2D,Ce,Be,rt,ke,Re,Et,xn,bt);be.pixelStorei(q.UNPACK_ROW_LENGTH,Dn),be.pixelStorei(q.UNPACK_IMAGE_HEIGHT,mt),be.pixelStorei(q.UNPACK_SKIP_PIXELS,cs),be.pixelStorei(q.UNPACK_SKIP_ROWS,yn),be.pixelStorei(q.UNPACK_SKIP_IMAGES,bl),Ce===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&q.generateMipmap(He),be.unbindTexture()},this.initRenderTarget=function(b){Fe.get(b).__webglFramebuffer===void 0&&We.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?We.setTextureCube(b,0):b.isData3DTexture?We.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?We.setTexture2DArray(b,0):We.setTexture2D(b,0),be.unbindTexture()},this.resetState=function(){O=0,D=0,W=null,be.reset(),G.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}const Ku={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ja{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const MA=new y0(-1,1,1,-1,0,1);class SA extends Dt{constructor(){super(),this.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Qe([0,2,0,0,2,0],2))}}const wA=new SA;class S0{constructor(e){this._mesh=new ht(wA,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,MA)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class EA extends Ja{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof gn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=vl.clone(e.uniforms),this.material=new gn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new S0(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Qg extends Ja{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class TA extends Ja{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class bA{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Ge);this._width=i.width,this._height=i.height,t=new Gn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Hn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new EA(Ku),this.copyPass.material.blending=bs,this.timer=new Tw}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Qg!==void 0&&(a instanceof Qg?i=!0:a instanceof TA&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ge);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class AA extends Ja{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ye}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}}const RA={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ye(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class $a extends Ja{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Ge(e.x,e.y):new Ge(256,256),this.clearColor=new Ye(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Gn(s,a,{type:Hn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const p=new Gn(s,a,{type:Hn,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+d,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);const f=new Gn(s,a,{type:Hn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),a=Math.round(a/2)}const o=RA;this.highPassUniforms=vl.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new gn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new Ge(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=vl.clone(Ku.uniforms),this.blendMaterial=new gn({uniforms:this.copyUniforms,vertexShader:Ku.vertexShader,fragmentShader:Ku.fragmentShader,premultipliedAlpha:!0,blending:Bn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ye,this._oldClearAlpha=1,this._basic=new or,this._fsQuad=new S0(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Ge(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=$a.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=$a.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);const r=[],s=[];for(let a=1;a<e;a+=2){const o=t[a],l=a+1<e?t[a+1]:0,u=o+l;r.push((a*o+(a+1)*l)/u),s.push(u)}return new gn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ge(.5,.5)},direction:{value:new Ge(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}}$a.BlurDirectionX=new Ge(1,0);$a.BlurDirectionY=new Ge(0,1);const yu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class CA extends Ja{constructor(){super(),this.isOutputPass=!0,this.uniforms=vl.clone(yu.uniforms),this.material=new o1({name:yu.name,uniforms:this.uniforms,vertexShader:yu.vertexShader,fragmentShader:yu.fragmentShader}),this._fsQuad=new S0(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},st.getTransfer(this._outputColorSpace)===vt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===t0?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===n0?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===i0?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Qc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===s0?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===a0?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===r0&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const PA=110,gt=n=>PA*Math.pow(2,n/12),Mu=[[-12,0,3,7],[-16,-4,3,8],[-14,-2,2,5],[-17,-5,2,7]],LA=[[12,15,19,24],[8,12,15,20],[10,14,17,22],[7,11,14,19]];function IA(n){const{ctx:e,out:t}=n.audio,i=e.createGain();i.gain.value=.9,i.connect(t);const r=Math.floor(e.sampleRate*2.2),s=e.createBuffer(2,r,e.sampleRate);for(let F=0;F<2;F+=1){const R=s.getChannelData(F);for(let U=0;U<r;U+=1)R[U]=(Math.random()*2-1)*Math.pow(1-U/r,3.4)}const a=e.createConvolver();a.buffer=s;const o=e.createGain();o.gain.value=.26,a.connect(o).connect(t);const l=e.createBuffer(1,e.sampleRate*2,e.sampleRate),u=l.getChannelData(0);for(let F=0;F<u.length;F+=1)u[F]=Math.random()*2-1;const d=(F,R,U,re)=>{const pe=e.createBufferSource();pe.buffer=l,pe.loop=!0;const Z=e.createBiquadFilter();Z.type=F,Z.frequency.value=R,Z.Q.value=U;const z=e.createGain();return z.gain.value=0,pe.connect(Z).connect(z).connect(i),re&&z.connect(a),pe.start(0,Math.random()),{filter:Z,gain:z}},p=d("bandpass",480,.8,!0),f=d("bandpass",900,5,!0),m=d("lowpass",95,.7,!1),g=d("bandpass",520,.5,!1),M=e.createBiquadFilter();M.type="lowpass",M.frequency.value=340;const x=e.createGain();x.gain.value=0,M.connect(x).connect(i),x.connect(a);const c=Mu[0].map(F=>[-6,5].map(R=>{const U=e.createOscillator();return U.type="sawtooth",U.frequency.value=gt(F),U.detune.value=R,U.connect(M),U.start(),U})),v=e.createOscillator();v.type="triangle";const h=e.createGain();h.gain.value=0,v.connect(h).connect(i),v.start();const _=(F,R,U,re,pe,Z,z=!1,K=.008)=>{const Q=e.createOscillator(),le=e.createGain();Q.type=F,Q.frequency.setValueAtTime(R,re),U!==R&&Q.frequency.exponentialRampToValueAtTime(Math.max(20,U),re+pe),le.gain.setValueAtTime(1e-4,re),le.gain.exponentialRampToValueAtTime(Z,re+K),le.gain.exponentialRampToValueAtTime(1e-4,re+pe),Q.connect(le).connect(i),z&&le.connect(a),Q.start(re),Q.stop(re+pe+.05)},E=(F,R,U,re,pe,Z,z=!1,K=.01,Q=.8)=>{const le=e.createBufferSource();le.buffer=l,le.loop=!0;const ve=e.createBiquadFilter();ve.type=F,ve.Q.value=Q,ve.frequency.setValueAtTime(R,re),U!==R&&ve.frequency.exponentialRampToValueAtTime(U,re+pe);const Y=e.createGain();Y.gain.setValueAtTime(1e-4,re),Y.gain.exponentialRampToValueAtTime(Z,re+K),Y.gain.exponentialRampToValueAtTime(1e-4,re+pe),le.connect(ve).connect(Y).connect(i),z&&Y.connect(a),le.start(re,Math.random()),le.stop(re+pe+.05)},T=(F,R,U,re)=>{for(const[pe,Z]of[[1,1],[2.76,.6],[5.4,.35],[8.9,.18]])_("sine",R*pe,R*pe,F,re/Math.sqrt(pe),U*Z,!0,.002)},y=(F,R)=>{for(const U of[19,22,26,31])_("triangle",gt(U)*.97,gt(U),F,R,.05,!0,.12),_("sawtooth",gt(U)*.97,gt(U)*1.004,F,R,.012,!0,.12);E("bandpass",2600,2400,F,R,.07,!0,.08,1.5)};let S=0,C=0,A=0,I=0,P=0,k=0,N=0,V=0,O=0,D=0;const W=(F,R,U,re)=>{for(const[pe,Z]of[[1,1],[2.01,.35],[3.02,.12]]){const z=e.createOscillator(),K=e.createGain();z.type="triangle",z.frequency.setValueAtTime(R*pe*.7,F),z.frequency.exponentialRampToValueAtTime(R*pe*1.3,F+U*.25),z.frequency.setTargetAtTime(R*pe*.92,F+U*.55,U*.2),K.gain.setValueAtTime(1e-4,F),K.gain.exponentialRampToValueAtTime(re*Z,F+U*.2),K.gain.exponentialRampToValueAtTime(1e-4,F+U),z.connect(K).connect(a),K.connect(i),z.start(F),z.stop(F+U+.05)}};return{update(F,R){S+=F;const U=e.currentTime,re=Math.min(1,R.speed/25);if(p.filter.frequency.setTargetAtTime(420+Math.sin(S*.23)*140+R.gust*500,U,.3),p.gain.gain.setTargetAtTime(.05+re*.09+R.gust*.24+R.storm*.09,U,.25),f.filter.frequency.setTargetAtTime(620+Math.sin(S*.9)*120+R.gust*420,U,.2),f.gain.gain.setTargetAtTime(.02+R.gust*.26+R.storm*.05,U,.25),m.gain.gain.setTargetAtTime(re*.5,U,.3),g.gain.gain.setTargetAtTime(Math.max(R.cab*.09*(.4+R.pressure),R.fire*.24),U,.3),M.frequency.setTargetAtTime(300+R.hope*900,U,1),x.gain.setTargetAtTime(.028+R.hope*.016,U,1.2),U>=A&&(A=U+8,C=(C+1)%Mu.length,c.forEach((pe,Z)=>pe.forEach(z=>z.frequency.setTargetAtTime(gt(Mu[C][Z]),U,1.2)))),I<U-.5&&(I=U),k<U-.5&&(k=U),N<U-1&&(N=U),V<U-.5&&(V=U),R.speed>.6){for(;I<U+.12;){const pe=P%4===0?1:.62;E("bandpass",560,210,I,.15,(.05+.13*R.pressure)*pe*(.5+.5*R.cab),!1,.012,.9),P+=1,I+=Math.max(.085,2.9/R.speed)}for(;k<U+.12;){const pe=R.bridge?150:92;for(const Z of[0,.075,.21,.285])_("sine",pe,48,k+Z,.07,.11*Math.min(1,re*1.6),R.bridge,.003);k+=13/R.speed}}else I=U+.1,k=U+.1;for(;N<U+.15;){if(Math.random()<.1+R.hope*.55){const pe=gt(LA[C][Math.floor(Math.random()*4)]);_("triangle",pe,pe,N,1.7,.03,!0)}N+=.5}for(O<U-.5&&(O=U);O<U+.12;){if(R.danger>.05&&(D%8===0||D%8===3||D%8===6?(_("sine",104,46,O,.26,.3*R.danger),E("lowpass",420,120,O,.1,.16*R.danger)):R.danger>.5&&E("highpass",5200,4200,O,.05,.03*R.danger,!1,.002),D%16===0)){const Z=gt(Mu[C][1]-12);_("sawtooth",Z,Z,O,1.5,.035*R.danger,!0,.05)}D+=1,O+=.23-R.danger*.03}for(;V<U+.1;){const pe=Math.max(R.cab*.6,R.fire);pe>.05&&E("highpass",1800+Math.random()*2600,1800,V,.04,pe*(.05+Math.random()*.12),!1,.002),V+=.05+Math.random()*.2}},work(F){const R=e.currentTime;h.gain.setTargetAtTime(F>0?.05:0,R,.04),v.frequency.setTargetAtTime(gt(12)*(1+F),R,.05)},play(F){const R=e.currentTime+.004;switch(F){case"scoop":E("bandpass",1400,3200,R,.2,.16,!1,.03,1.2);break;case"fed":E("lowpass",1100,240,R,.5,.42,!1,.02),_("sine",86,44,R,.3,.32),T(R,420,.03,.25);break;case"nofire":case"noflash":_("triangle",150,120,R,.12,.1),E("highpass",3e3,1800,R,.1,.06);break;case"swing":E("bandpass",500,2100,R,.2,.26,!1,.07,1.4);break;case"filled":[0,7,12].forEach((U,re)=>_("triangle",gt(U+12),gt(U+12),R+re*.06,.8,.07,!0));break;case"flash":E("bandpass",420,2600,R,.55,.5,!0,.02,.6),_("sine",160,52,R,.4,.34),[12,19,24].forEach(U=>_("triangle",gt(U),gt(U),R,.9,.06,!0));break;case"red":E("highpass",2200,4600,R,.9,.12,!0,.1),_("sawtooth",220,330,R,.5,.05,!0,.1);break;case"coalfall":_("sine",1300,320,R,.85,.035,!0,.05),_("sine",140,60,R+.88,.14,.12);break;case"singed":E("highpass",1800,4200,R,.35,.18),_("sine",140,70,R,.16,.18);break;case"bitten":_("sine",150,42,R,.34,.5),E("bandpass",1500,300,R,.3,.4,!0,.006),_("sawtooth",120,64,R,.35,.16);break;case"robbed":E("bandpass",1800,420,R,.4,.34,!0),[12,8,3].forEach((U,re)=>_("triangle",gt(U),gt(U-.3),R+re*.09,.5,.08,!0));break;case"cleared":E("bandpass",900,2600,R,.22,.2,!1,.04),_("triangle",gt(19),gt(24),R,.25,.06,!0);break;case"howl":W(R,330,2.1,.13),W(R+.8,392,1.9,.08);break;case"oldhowl":W(R,165,3.2,.24),W(R+.5,196,3,.14),W(R+1.3,131,2.8,.16);break;case"aboard":_("sine",110,50,R,.18,.28),E("lowpass",700,180,R,.16,.24,!0);break;case"oldaboard":_("sine",82,28,R,.8,.7),E("lowpass",900,90,R,.6,.6,!0),T(R,120,.12,1.2);break;case"crouch":_("sawtooth",74,108,R,.42,.17,!1,.1),E("bandpass",260,620,R,.42,.2,!1,.12,3);break;case"dive":_("triangle",1250,620,R,.5,.11,!0,.03),_("triangle",1480,700,R+.16,.6,.1,!0,.03);break;case"struck":T(R,360,.16,.5),E("highpass",2400,5200,R,.4,.34,!0,.002),_("sine",170,46,R,.22,.5);break;case"oldstruck":T(R,230,.2,.9),E("bandpass",1700,420,R,.3,.44,!0,.002),_("sine",120,34,R,.4,.6);break;case"oldgone":W(R,150,2.6,.2),E("highpass",1800,6200,R,1.6,.42,!0,.004),_("sine",100,26,R,1.1,.75),[0,7,12,16,19,24].forEach((U,re)=>_("triangle",gt(U),gt(U),R+.5+re*.12,2.2,.11,!0));break;case"owldown":E("highpass",3200,6e3,R,.3,.26,!0,.002),[12,16,19].forEach((U,re)=>_("triangle",gt(U),gt(U),R+.04+re*.05,.6,.08,!0));break;case"packgone":W(R,300,2.4,.06),W(R+.6,262,2.4,.05);break;case"valve":E("highpass",2600,5200,R,1.5,.14,!0,.05);break;case"step":E("lowpass",480+Math.random()*200,160,R,.07,.13,!1,.004);break;case"jump":E("bandpass",420,1100,R,.16,.13,!1,.02);break;case"land":_("sine",120,52,R,.14,.3),E("lowpass",520,140,R,.12,.26);break;case"mantle":E("bandpass",700,300,R,.22,.2),_("triangle",190,90,R,.16,.14);break;case"gustwarn":E("bandpass",380,1300,R,1.5,.16,!0,1.1,4);break;case"gust":E("bandpass",1300,420,R,1.3,.3,!0,.08,1.2);break;case"beamwarn":for(const U of[0,.17,.34])T(R+U,880,.07,.3);break;case"dodged":E("bandpass",2200,380,R,.32,.28,!0,.03);break;case"beamhit":_("sine",130,38,R,.45,.6),E("lowpass",900,130,R,.4,.6,!0),T(R,210,.09,.6);break;case"flarewarn":E("lowpass",160,900,R,1.1,.3,!1,.9);break;case"flare":E("bandpass",900,300,R,1.3,.55,!0,.05,.5),_("sine",70,40,R,.9,.35);break;case"burnt":E("highpass",1600,4200,R,.5,.22),_("sawtooth",180,70,R,.3,.14);break;case"lit":E("lowpass",900,200,R,.6,.3,!0,.03),[0,4,7,12].forEach((U,re)=>_("triangle",gt(U+12),gt(U+12),R+.05+re*.09,1.7,.09,!0));break;case"blown":E("bandpass",1500,300,R,.5,.24,!0),[10,7,3].forEach((U,re)=>_("triangle",gt(U+12),gt(U+11.8),R+re*.13,.7,.08,!0));break;case"uncoupled":T(R,160,.26,1.6),_("sine",90,34,R,.7,.6),E("highpass",2400,5200,R+.1,1.4,.18,!0,.04),[0,7,12,16].forEach((U,re)=>_("triangle",gt(U),gt(U),R+.35+re*.12,2,.1,!0));break;case"whistle":y(R,.55),y(R+.75,1.3);break;case"slip":E("bandpass",900,2600,R,.9,.3,!0,.3),_("sine",420,90,R,.9,.12,!0);break;case"win":y(R,1),[0,4,7,12,16,19,24].forEach((U,re)=>_("triangle",gt(U),gt(U),R+.4+re*.16,2.6,.12,!0));break;case"lose":[7,3,0,-5].forEach((U,re)=>_("triangle",gt(U),gt(U-.4),R+re*.32,1.7,.15,!0,.03));break}}}}const Ia=1.55,Jg=1.62,Pc=3.3,Lc=9.6,ip=3,Pt=3.9,An=13,w0=1.3,Ic=10.8,DA=["mail","dining","timber","sleeper","tank","guard","burning"],NA={mail:1.55,dining:1.55,timber:1.3,sleeper:1.55,tank:.98,guard:1.55,burning:1.5},UA={mail:Pt,dining:Pt,timber:2.75,sleeper:Pt,tank:3.55,guard:Pt,burning:Pt},St=DA.map((n,e)=>{const t=Ic+e*(An+w0);return{kind:n,z0:t,z1:t+An,half:NA[n],top:UA[n]}}),Vn=St[5],Ut=St[6],la=Ut.z1,S1=[{x0:-1.15,x1:-.35,z0:St[0].z0+4,z1:St[0].z0+4.8,top:Pt+.55},{x0:.35,x1:1.15,z0:St[0].z0+8.4,z1:St[0].z0+9.2,top:Pt+.55},{x0:-.7,x1:.7,z0:St[1].z0+1.6,z1:St[1].z1-1.6,top:Pt+.34},{x0:-1.5,x1:.55,z0:St[3].z0+7.6,z1:St[3].z0+8.7,top:Pt+.72},{x0:-.85,x1:.85,z0:Vn.z0+5.2,z1:Vn.z0+7.4,top:Pt+.85}],Qt=[{x:1.12,y:Pt-.05,z:St[1].z0+.8,car:1},{x:-1.12,y:Pt-.05,z:St[3].z0+3.2,car:3},{x:1.12,y:Pt-.05,z:Vn.z0+2.4,car:5}],zi={x:-.55,z:Vn.z1-.35};function si(n,e,t){if(e<Lc){if(Math.abs(n)>1.45)return null;if(e<Pc)return Ia;const a=Math.min(1,Math.max(0,(e-Pc-.3)/2.6));return Ia+a*a*(3-2*a)*(ip-Ia)}const i=Math.floor((e-Ic)/(An+w0));if(i<0||i>=St.length)return null;const r=St[i];if(e<r.z0||e>r.z1||Math.abs(n)>r.half||r.kind==="burning"&&!t)return null;let s=r.top-(r.kind==="timber"?0:.14*(n/r.half)*(n/r.half));for(const a of S1)n>=a.x0&&n<=a.x1&&e>=a.z0&&e<=a.z1&&(s=Math.max(s,a.top));return s}const hi=2700,rf=190,jn=6400,on=5.3;function FA(n,e){const t=[];let i=620;for(;i<jn-420;){if(!(i>hi-130&&i<hi+rf+90))if(i>1500&&n()<.3){for(let a=0;a<5;a+=1)t.push({at:i+a*9,kind:"shed"});i+=45}else t.push({at:i,kind:"gantry"});const s=Math.min(1,i/jn);i+=(225-s*90+n()*90)*e}for(let r=0;r<4;r+=1)t.push({at:hi+20+r*50,kind:"portal"});return t.sort((r,s)=>r.at-s.at)}const Wt=n=>(Math.random()-.5)*n;class OA{constructor(e,t,i){this.glow=e,this.smoke=t,this.plenty=i}run(e,t,i,r){const{glow:s,smoke:a,plenty:o}=this,l=t.speed,u=.3+t.pressure*.7,d=t.gust*t.gustSide,p=f=>Math.random()<e*f;if(p(46*o)&&a.emit({x:Wt(.4),y:5.3,z:-8.9,vx:Wt(.8)+d*4,vy:7.5+Math.random()*3+u*2,vz:l*.35+Math.random()*3,life:2.4+Math.random()*1.2,size:1,grow:2.6,r:.16+u*.1,g:.13+u*.05,b:.15,alpha:.42}),p(40*u)&&s.emit({x:Wt(.5),y:5.3,z:-8.9,vx:Wt(2.4)+d*5,vy:5+Math.random()*6,vz:l*.45+Math.random()*7,life:1.6+Math.random()*1.8,size:.07+Math.random()*.07,r:2.6,g:.9+Math.random()*.5,b:.2,lift:-2.2,drag:.15}),l>1&&p(16*o)&&a.emit({x:(Math.random()<.5?-1:1)*1.5,y:.8,z:-8.6,vx:Wt(3),vy:1+Math.random(),vz:l*.5,life:1.1,size:.5,grow:2,r:.6,g:.66,b:.78,alpha:.3}),l>3&&p(34*o)){const f=Math.random()<.5?-1:1,m=Math.random()<.4?-10.5:Math.random()*92;a.emit({x:f*1.7,y:.25,z:m,vx:f*(2+Math.random()*3),vy:1+Math.random()*1.6,vz:l*.6,life:1.2,size:.5,grow:1.5,r:.6,g:.68,b:.85,alpha:.22,lift:-1.5})}p(6)&&a.emit({x:.4,y:5,z:Vn.z0+6.3,vx:0,vy:1.6,vz:l*.4,life:1.6,size:.3,grow:1,r:.3,g:.32,b:.38,alpha:.3}),p(9*u)&&s.emit({x:Wt(.4),y:1.95,z:1.25,vx:Wt(1),vy:.6+Math.random(),vz:1+Math.random()*1.6,life:.8,size:.05,r:2.6,g:1,b:.25,lift:.6}),i<300&&this.wagon(e,t,i,l,d),r&&l>2&&p(120*o)&&s.emit({x:Math.random()<.5?-.8:.8,y:.3,z:Math.random()*90,vx:Wt(3),vy:1+Math.random()*2,vz:3+Math.random()*4,life:.5,size:.07,r:2.6,g:1.5,b:.5,lift:-7})}wagon(e,t,i,r,s){const{glow:a,smoke:o,plenty:l}=this,u=(d,p)=>{for(let f=d*e+Math.random();f>=1;f-=1)p()};u((230+(t.flare>0?150:0))*l,()=>a.emit({x:Wt(2.5),y:2.6+Math.random()*1.5,z:Ut.z0+.3+Math.random()*12.4+i,vx:Wt(.9)+s*3,vy:3+Math.random()*3.2,vz:2.5+Math.random()*4,life:.5+Math.random()*.55,size:.65+Math.random()*.75,grow:-.6,r:.85,g:.2+Math.random()*.12,b:.03})),u(34*l,()=>a.emit({x:Wt(2.4),y:4,z:Ut.z0+Math.random()*12+i,vx:Wt(4),vy:4+Math.random()*6,vz:6+Math.random()*9,life:1.8,size:.1,r:2.6,g:1,b:.2,lift:-2})),u(20*l,()=>o.emit({x:Wt(2),y:5.4,z:Ut.z0+2+Math.random()*10+i,vx:Wt(1),vy:5+Math.random()*2,vz:r*.45,life:2.6,size:1.4,grow:2.4,r:.2,g:.09,b:.06,alpha:.4})),t.flare>0&&u(260*l,()=>a.emit({x:Wt(2.6),y:4.9+Math.random()*.9,z:Ut.z0+.4,vx:Wt(2),vy:.4+Math.random(),vz:-7-Math.random()*5,life:.42,size:.9,r:1.3,g:.45,b:.08,drag:1}))}lampLit(e,t,i){this.glow.burst(e,t+.9,i,46,4,1.1,.13,2.4,1.3,.4,-2)}lampOut(e,t,i){this.smoke.burst(e,t+1,i,8,1,1.2,.5,.5,.55,.65,.6,.35)}stoke(){this.glow.burst(0,2.15,1.5,22,3.2,.8,.09,2.6,1.1,.25,1.5);for(let e=0;e<14;e+=1)this.glow.emit({x:0,y:5.2,z:-8.9,vx:Wt(2),vy:6+Math.random()*5,vz:6+Math.random()*8,life:1.4+Math.random(),size:.13,r:2.6,g:1,b:.2,lift:-4})}valve(){for(let e=0;e<18;e+=1)this.smoke.emit({x:.25,y:4.1,z:-2.4,vx:Wt(1.5),vy:6+Math.random()*3,vz:3+Math.random()*6,life:1.2,size:.5,grow:2.4,r:.75,g:.8,b:.9,alpha:.4})}landing(e,t,i){this.smoke.burst(e,t+.05,i,9,1.8,.5,.28,.75,.82,.95,0,.45)}struck(e,t,i){this.glow.burst(e,t+1.6,i,12,4,.4,.1,1.6,1.2,.8)}shattered(e,t,i,r){this.glow.burst(e,t+.6,i,r?90:34,r?9:6,.8,.1,.7,1.5,2.4,-9),this.smoke.burst(e,t+.6,i,r?26:10,r?5:3,.8,r?.8:.5,.7,.82,1,0,.55)}flashed(e,t,i){for(let r=0;r<54;r+=1){const s=r/54*Math.PI*2,a=9+Math.random()*6;this.glow.emit({x:e,y:t+1.5,z:i,vx:Math.cos(s)*a,vy:Wt(3),vz:Math.sin(s)*a,life:.5+Math.random()*.4,size:.14,r:2.6,g:1.4,b:.4,drag:2.2,lift:-2})}}drawn(e,t,i,r,s,a){const o=.35+Math.random()*.15;this.glow.emit({x:e+Wt(.5),y:t+Wt(.4),z:i,vx:(r-e)/o,vy:(s-t)/o,vz:(a-i)/o,life:o,size:.11,r:2.6,g:1.2,b:.3})}welcome(e,t,i){this.glow.burst(e,t+2.4+Math.random()*3,i,40,6,1.6,.14,2.4,1.2+Math.random(),.4,-3)}scorched(e,t,i){this.glow.burst(e,t+.9,i,26,4,.7,.16,2.6,.9,.2,2)}cutLoose(){this.glow.burst(0,1.4,Ut.z0-.6,60,6,1,.12,2.6,1.6,.6,-5),this.smoke.burst(0,1.4,Ut.z0-.6,16,3,1.4,.8,.7,.75,.85,1,.4)}}function jg(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,l=new Dt;l.morphTargetsRelative=o;let u=0;for(let d=0;d<n.length;++d){const p=n[d];let f=0,m=0;if(t!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in p.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(p.attributes[g]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(o!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in p.morphAttributes){if(!r.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(p.morphAttributes[g]),m++}if(m!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=p.index.count;else if(p.attributes.position!==void 0)g=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,g,d),u+=g}}if(t){let d=0;const p=[];for(let f=0;f<n.length;++f){const m=n[f].index;for(let g=0;g<m.count;++g)p.push(m.getX(g)+d);d+=n[f].attributes.position.count}l.setIndex(p)}for(const d in s){const p=ev(s[d]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,p)}for(const d in a){const p=a[d][0].length;if(p!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let f=0;f<p;++f){const m=[];for(let M=0;M<a[d].length;++M)m.push(a[d][M][f]);const g=ev(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(g)}}}return l}function ev(n){let e,t,i,r=-1,s=0;for(let u=0;u<n.length;++u){const d=n[u];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=d.normalized),i!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=d.gpuType),r!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=d.count*t}const a=new e(s),o=new Yt(a,t,i);let l=0;for(let u=0;u<n.length;++u){const d=n[u];if(d.isInterleavedBufferAttribute){const p=l/t;for(let f=0,m=d.count;f<m;f++)for(let g=0;g<t;g++){const M=d.getComponent(f,g);o.setComponent(f+p,g,M)}}else a.set(d.array,l);l+=d.count*t}return r!==void 0&&(o.gpuType=r),o}const tv=new _t,zA=new $i,kA=new ls,BA=new $,HA=new $;class Lt{constructor(){this.parts=new Map}add(e,t,i=0,r=0,s=0,a=0,o=0,l=0,u=1,d=1,p=1){const f=t.index?t.toNonIndexed():t.clone();tv.compose(BA.set(i,r,s),kA.setFromEuler(zA.set(a,o,l)),HA.set(u,d,p)),f.applyMatrix4(tv);for(const g of["color","uv1","tangent"])f.getAttribute(g)&&f.deleteAttribute(g);const m=this.parts.get(e);return m?m.push(f):this.parts.set(e,[f]),this}box(e,t,i,r,s,a,o,l=1.5,u=0,d=0,p=0){const f=new ci(t,i,r),m=f.getAttribute("uv"),g=f.getAttribute("normal");for(let M=0;M<m.count;M+=1){const x=Math.abs(g.getX(M))>.5?r:t,c=Math.abs(g.getY(M))>.5?r:i;m.setXY(M,m.getX(M)*x/l+s*.37,m.getY(M)*c/l+o*.21)}return this.add(e,f,s,a,o,u,d,p)}bar(e,t,i,r,s,a,o,l,u=6){const d=new $(i,r,s),p=new $(a,o,l),f=p.clone().sub(d),m=new ft(t,t,f.length(),u);m.applyQuaternion(new ls().setFromUnitVectors(new $(0,1,0),f.normalize()));const g=d.add(p).multiplyScalar(.5);return this.add(e,m,g.x,g.y,g.z)}weld(e,t=!0){const i=[];for(const[r,s]of this.parts){const a=jg(s,!1),o=new ht(a,r);o.castShadow=t,o.receiveShadow=!0,e.add(o),i.push(o);for(const l of s)l.dispose()}return this.parts.clear(),i}one(){const e=[];for(const t of this.parts.values())e.push(...t);return this.parts.clear(),jg(e,!1)}}function sr(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const un=(n,e,t)=>Math.max(e,Math.min(t,n)),wi=(n,e,t)=>{const i=un((t-n)/(e-n),0,1);return i*i*(3-2*i)},Wo=(n,e)=>{let t=(e-n)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t};function Su(n,e){let t=Math.imul(n|0,374761393)+Math.imul(e|0,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296}function di(n,e){const t=Math.floor(n),i=Math.floor(e);let r=n-t,s=e-i;r=r*r*(3-2*r),s=s*s*(3-2*s);const a=Su(t,i),o=Su(t+1,i),l=Su(t,i+1),u=Su(t+1,i+1);return a+(o-a)*r+(l-a)*s+(a-o-l+u)*r*s}function lr(n,e,t,i){const r=new Float32Array(n*n),s=sr(i);let a=.5,o=0,l=e;for(let u=0;u<t;u+=1){const d=new Float32Array(l*l);for(let f=0;f<d.length;f+=1)d[f]=s();const p=n/l;for(let f=0;f<n;f+=1){const m=f/p,g=Math.floor(m)%l,M=(g+1)%l;let x=m-Math.floor(m);x=x*x*(3-2*x);for(let c=0;c<n;c+=1){const v=c/p,h=Math.floor(v)%l,_=(h+1)%l;let E=v-Math.floor(v);E=E*E*(3-2*E);const T=d[g*l+h],y=d[g*l+_],S=d[M*l+h],C=d[M*l+_];r[f*n+c]+=a*(T+(y-T)*E+(S-T)*x+(T-y-S+C)*E*x)}}o+=a,a*=.5,l*=2}for(let u=0;u<r.length;u+=1)r[u]/=o;return r}const Yn={chase:4.6,leap:.75,spring:.44,glide:2.3,dive:1.3,owlHeight:1.36},ch=-.95;class GA{constructor(e,t){this.weather=e,this.rand=t,this.wolves=[],this.owls=[],this.nextId=1,this.waits=[]}get old(){return this.wolves.find(e=>e.old&&e.state!=="flung")??null}summon(e){for(let t=0;t<e.wolves;t+=1)this.waits.push({in:t*1.9,what:"wolf"});for(let t=0;t<e.owls;t+=1)this.waits.push({in:t*2.1+(e.wolves>0?7:0),what:"owl"});e.old&&this.waits.push({in:0,what:"old"})}scatter(){this.waits.length=0;for(const e of this.wolves)e.state!=="flung"&&this.fling(e,e.side,.7);for(const e of this.owls)e.state!=="flung"&&(e.state="climb",e.t=0,e.passes=0)}step(e,t){for(const i of this.waits)i.in-=e,!(i.in>0)&&(i.what==="owl"?this.addOwl(t):this.addWolf(t,i.what==="old"));for(let i=this.waits.length-1;i>=0;i-=1)this.waits[i].in<=0&&this.waits.splice(i,1);for(const i of this.wolves)this.stepWolf(i,e,t);for(const i of this.owls)this.stepOwl(i,e,t);this.wolves=this.wolves.filter(i=>!(i.state==="flung"&&i.t>1.5)),this.owls=this.owls.filter(i=>!(i.state==="flung"&&i.t>1.3)&&!(i.state==="climb"&&i.t>2&&i.passes<=0))}addWolf(e,t){if(this.wolves.length>=5)return;const i=[St[2],St[4],St[0]].map(o=>(o.z0+o.z1)/2+(this.rand()-.5)*5),r=i.filter(o=>Math.abs(o-e.z)>10),s=t?Math.abs(i[0]-e.z)>10?i[0]:i[1]:r[Math.floor(this.rand()*r.length)]??i[0],a=this.rand()<.5?-1:1;this.wolves.push({id:this.nextId,old:t,state:"chase",t:0,x:a*9,y:ch,z:s+52,vx:0,vy:0,vz:0,facing:Math.PI,side:a,boardZ:s,lamp:-1,health:t?this.weather.oldHealth:1,rest:.4,spent:!1,struck:0,pace:(t?3.7:4.3)+this.rand()*.6}),this.nextId+=1}turn(e,t,i,r){Math.abs(t)+Math.abs(i)<.01||(e.facing+=Wo(e.facing,Math.atan2(t,i))*Math.min(1,r*12))}become(e,t){e.state=t,e.t=0}fling(e,t,i){this.become(e,"flung"),e.vx=t*8*i,e.vy=5.5*i,e.vz=3,e.struck=1}stepWolf(e,t,i){if(e.t+=t,e.struck=Math.max(0,e.struck-t*3),e.rest=Math.max(0,e.rest-t),e.state==="flung"){e.vy-=16*t,e.vz+=(i.speed-e.vz)*Math.min(1,t*1.6),e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t;return}if(e.state==="chase"){const g=Math.max(.25,Yn.chase-e.t);e.z+=un((e.boardZ-e.z)/g,-24,24)*t*1.25,e.x+=(e.side*5.2-e.x)*Math.min(1,t*.9),e.t>=Yn.chase&&(e.vx=e.x,e.vz=e.z,this.become(e,"leap"));return}if(e.state==="leap"){const g=Math.min(1,e.t/Yn.leap),M=si(0,e.boardZ,!0)??3;e.x=e.vx+(e.side*.35-e.vx)*g,e.z=e.vz+(e.boardZ-e.vz)*g,e.y=ch+(M-ch)*g+Math.sin(g*Math.PI)*1.7,this.turn(e,-e.side,-.4,t),g>=1&&(this.become(e,"prowl"),i.sound(e.old?"oldaboard":"aboard",e.x,e.y,e.z));return}const r=i.x-e.x,s=i.z-e.z,a=Math.abs(s),o=!i.sheltered&&!i.falling&&i.z>Ic-1.4;if(e.state==="recover"){e.z+=e.vz*t,e.vz*=Math.max(0,1-t*5),this.settle(e,t,i),e.t>(e.old?.9:.8)&&(e.rest=e.old?.35:.9,this.become(e,"prowl"));return}if(e.state==="crouch"){if(this.turn(e,r,s,t),e.t>=this.weather.crouch){const g=un(a+1.1,2.2,e.old?6.2:4.6)*(s>=0?1:-1);e.vz=g/Yn.spring,e.vx=un(r,-1.4,1.4)/Yn.spring,e.spent=!1,this.become(e,"spring")}return}if(e.state==="spring"){const g=e.z;e.x+=e.vx*t,e.z+=e.vz*t,this.settle(e,t,i),!e.spent&&o&&(Math.abs(s)<.85||(g-i.z)*(e.z-i.z)<0)&&Math.abs(i.x-e.x)<1&&(e.spent=!0,i.y>e.y+.55?i.cleared():i.bitten(e.old,Math.sign(e.vz)*5.4)),e.t>=Yn.spring&&(e.vz*=.25,this.become(e,"recover"));return}if(e.state==="smother"){const g=Qt[e.lamp];if(this.turn(e,g.x-e.x,g.z-e.z,t),this.settle(e,t,i),i.lamps[e.lamp]<=0){this.become(e,"prowl");return}i.smother(e.lamp,t*(e.old?.24:.17)),e.old&&o&&a<5&&this.become(e,"prowl");return}let l=-1,u=999;for(let g=0;g<Qt.length;g+=1){if(i.lamps[g]<=0)continue;const M=Math.abs(Qt[g].z-e.z);M<u&&(u=M,l=g)}const d=o&&(a<(e.old?7.5:5.2)||l<0);let p=0,f=e.z;if(d){if(p=i.x,f=i.z-Math.sign(s)*2.6,this.turn(e,r,s,t),a<(e.old?4.8:3.7)&&Math.abs(i.y-e.y)<1.3&&e.rest<=0&&si(e.x,e.z,i.wagonOn)!==null){this.become(e,"crouch"),i.sound("crouch",e.x,e.y,e.z);return}}else if(l>=0){const g=Qt[l];if(p=g.x*.62,f=g.z+(e.z>g.z?.55:-.55),Math.abs(e.z-g.z)<.75){e.lamp=l,this.become(e,"smother");return}}const m=un(f-e.z,-1,1)*e.pace*(1+i.storm*.18);e.vz=m,e.z+=m*t,e.x+=un(p-e.x,-1,1)*2.4*t,d||this.turn(e,(p-e.x)*.4,f-e.z,t),this.settle(e,t,i)}settle(e,t,i){e.z=un(e.z,Ic+.5,Vn.z1-(i.wagonOn?4.6:.6));const r=St.find(o=>e.z>=o.z0&&e.z<=o.z1);r&&(e.x=un(e.x,-r.half+.3,r.half-.3));const s=si(e.x,e.z,i.wagonOn),a=e.state==="spring"?Math.sin(Math.min(1,e.t/Yn.spring)*Math.PI)*.45:0;s===null?e.y+=(4.35-e.y)*Math.min(1,t*9):e.y+=(s+a-e.y)*Math.min(1,t*18)}addOwl(e){if(this.owls.length>=4)return;const t=this.rand()<.5?-1:1,i=Math.cos(e.facing)>=0?1:-1;this.owls.push({id:this.nextId,state:"glide",t:0,x:t*15,y:e.y+9,z:e.z+i*40,vx:0,vy:0,vz:0,side:t,from:i,passes:this.weather.passes,met:!1,carries:!1}),this.nextId+=1}stepOwl(e,t,i){if(e.t+=t,e.state==="flung"){e.vy-=13*t,e.vz+=(i.speed-e.vz)*Math.min(1,t*2),e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t;return}if(e.state==="glide"){e.t<Yn.glide*.6&&(e.from=Math.cos(i.facing)>=0?1:-1);const r=i.x+e.side*3.2,s=i.y+4,a=i.z+e.from*18,o=Math.min(1,t*1.9);if(e.vx=(r-e.x)*1.9,e.vz=(a-e.z)*1.9,e.vy=(s-e.y)*1.9,e.x+=(r-e.x)*o,e.y+=(s-e.y)*o,e.z+=(a-e.z)*o,e.t>=Yn.glide){if(i.sheltered||i.falling){e.t>Yn.glide+5&&(e.state="climb",e.t=0,e.passes=0);return}e.state="dive",e.t=0,e.met=!1,i.sound("dive",e.x,e.y,e.z)}return}if(e.state==="dive"){const r=Yn.dive-e.t;if(r>.04){const o=r>.3?Math.min(1,t*7):0;e.vx+=((i.x-e.x)/r-e.vx)*o,e.vy+=((i.y+Yn.owlHeight-e.y)/r-e.vy)*Math.min(1,t*9),e.vz=(i.z-e.z)/r}const s=e.z;e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t;const a=(s-i.z)*(e.z-i.z)<=0||Math.abs(e.z-i.z)<.6;if(!e.met&&a){e.met=!0;const o=e.y-i.y;!i.sheltered&&!i.falling&&Math.abs(e.x-i.x)<.9&&o>-.2&&o<i.height?(e.carries=!0,i.robbed()):!i.sheltered&&!i.falling&&i.height<1&&i.slipped()}(e.met||r<=0)&&(e.state="climb",e.t=0,e.passes-=1,e.vz=-e.from*13,e.vy=4.5,e.vx=e.side*-3);return}e.vy+=2*t,e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t,e.t>1.6&&e.passes>0&&(e.state="glide",e.t=.4,e.side=-e.side,e.carries=!1)}nearest(e,t,i,r){let s=null,a=r;for(const o of[...this.wolves.filter(l=>l.state!=="chase"&&l.state!=="flung"),...this.owls.filter(l=>l.state==="dive")]){const l=Math.hypot(o.x-e,(o.y-t)*.6,o.z-i);l<a&&(a=l,s=o)}return s}strike(e,t,i,r,s){const a=[],o=(l,u,d)=>{const p=Math.hypot(l-e,u-i);return p<d&&(p<1.1||Math.abs(Wo(r,Math.atan2(l-e,u-i)))<1.5)};for(const l of this.wolves)l.state==="chase"||l.state==="flung"||s.has(l.id)||Math.abs(l.y-t)>1.7||!o(l.x,l.z,l.old?2.9:2.6)||(s.add(l.id),a.push(this.wound(l,1,e,i)));for(const l of this.owls)l.state!=="dive"||s.has(l.id)||!o(l.x,l.z,3.6)||l.y-t>3||(s.add(l.id),this.drop(l,e),a.push({kind:"owl",x:l.x,y:l.y,z:l.z,carried:l.carries}));return a}drop(e,t){e.state="flung",e.t=0,e.vy=4,e.vx=(e.x>=t?1:-1)*6,e.vz=2}wound(e,t,i,r){return e.health-=t,e.struck=1,e.health<=0?(this.fling(e,Math.abs(e.x-i)>.15?Math.sign(e.x-i):e.side,1),{kind:e.old?"oldgone":"wolf",x:e.x,y:e.y,z:e.z,carried:!1}):(this.become(e,"recover"),e.vz=(e.z>=r?1:-1)*11,{kind:"old",x:e.x,y:e.y,z:e.z,carried:!1})}dazzle(e,t,i,r){const s=[];for(const a of this.wolves)a.state==="chase"||a.state==="flung"||Math.hypot(a.x-e,a.z-i)>r||s.push(this.wound(a,1,e,i));for(const a of this.owls)a.state==="flung"||a.state==="climb"||Math.hypot(a.x-e,a.z-i)>r+5||(this.drop(a,e),s.push({kind:"owl",x:a.x,y:a.y,z:a.z,carried:!1}));return s}burnAt(e,t,i){const r=[];for(const s of this.wolves)s.old||s.state!=="prowl"&&s.state!=="smother"||Math.hypot(s.x-e,s.z-t)>i||r.push(this.wound(s,1,e,t));return r}}function As(n,e,t){const i=new pw(n);return e&&(i.wrapS=hl,i.wrapT=hl),t&&(i.colorSpace=ai),i.anisotropy=8,i}const Rs=n=>n.getContext("2d");function ja(n,e,t){const i=n.canvas2d(e,e),r=n.canvas2d(e,e),s=Rs(i),a=Rs(r),o=s.createImageData(e,e),l=a.createImageData(e,e),u=[0,0,0,0];for(let d=0;d<e;d+=1)for(let p=0;p<e;p+=1){const f=d*e+p;t(p,d,f,u);for(let m=0;m<3;m+=1)o.data[f*4+m]=Math.min(255,Math.max(0,u[m]*255)),l.data[f*4+m]=Math.min(255,Math.max(0,u[3]*255));o.data[f*4+3]=255,l.data[f*4+3]=255}return s.putImageData(o,0,0),a.putImageData(l,0,0),{map:As(i,!0,!0),bump:As(r,!0,!1)}}function VA(n){const t=lr(256,4,5,11),i=lr(256,48,2,12);return ja(n,256,(r,s,a,o)=>{const l=.5+.5*Math.sin(s/256*Math.PI*6+t[a]*26),u=t[a]*.72+l*.1+i[a]*.18,d=.76+u*.24;o[0]=d*.93,o[1]=d*.965,o[2]=d,o[3]=u})}function WA(n){const t=lr(256,5,5,31),i=lr(256,7,4,32);return ja(n,256,(r,s,a,o)=>{const l=r%128,u=s%128,d=Math.min(l,128-l,u,128-u)<1.5?1:0,p=r%16-8,f=Math.min(Math.abs(u-7),Math.abs(u-121)),m=f<4&&p*p+f*f<7?1:0,g=Math.min(1,Math.max(0,(i[a]-.6)*7)),M=(.7+t[a]*.42)*(1-d*.45)+m*.12;o[0]=M*(1-g*.12),o[1]=M*(1-g*.3),o[2]=M*(1-g*.4),o[3]=.5+m*.4-d*.4+t[a]*.12-g*.1})}function XA(n){const t=lr(256,4,5,51),i=32,r=sr(52),s=[];for(let a=0;a<8;a+=1)s.push(.75+r()*.4);return ja(n,256,(a,o,l,u)=>{const d=Math.floor(a/i),f=a%i<2?1:0,m=t[(Math.floor(o/7)+d*40)%256*256+a*5%256],g=s[d]*(.62+m*.6)*(1-f*.7);u[0]=g*.62,u[1]=g*.46,u[2]=g*.34,u[3]=.65+m*.3-f*.6})}function YA(n){const t=lr(512,5,5,71),i=lr(512,40,3,72);return ja(n,512,(r,s,a,o)=>{const l=s%128<5?1:0,u=Math.min(1,Math.max(0,(t[a]+i[a]*.18-.56)*9)),d=.17+i[a]*.16+l*.07;o[0]=d+(.8-d)*u,o[1]=d*1.02+(.87-d)*u,o[2]=d*1.1+(.96-d)*u,o[3]=.3+i[a]*.25+l*.2+u*.35})}function $A(n){const t=lr(128,4,4,91);return ja(n,128,(i,r,s,a)=>{const o=((i>>1)+(r>>1))%2===0?1:0,l=.72+t[s]*.4-o*.1;a[0]=l,a[1]=l,a[2]=l,a[3]=.4+o*.35+t[s]*.25})}function qA(n){const t=lr(256,4,6,111),i=lr(256,9,4,112);return ja(n,256,(r,s,a,o)=>{const l=Math.max(0,1-Math.abs(i[a]-.5)*22),u=.24+t[a]*.5-l*.16;o[0]=u*.92,o[1]=u*.96,o[2]=u*1.08,o[3]=t[a]-l*.4})}function wu(n,e,t,i,r,s){const l=n.canvas2d(1024,192),u=n.canvas2d(1024,192),d=n.canvas2d(1024,192),p=Rs(l),f=Rs(u),m=Rs(d),g=sr(s);p.fillStyle=e,p.fillRect(0,0,1024,192),f.fillStyle="#808080",f.fillRect(0,0,1024,192),m.fillStyle="#000",m.fillRect(0,0,1024,192);for(let M=0;M<1024;M+=16)p.fillStyle=`rgba(0, 0, 0, ${.04+g()*.12})`,p.fillRect(M,0,16,192),f.fillStyle="#5a5a5a",f.fillRect(M,0,2,192);for(let M=0;M<200;M+=1){const x=g()*1024,c=10+g()*60;p.fillStyle=`rgba(20, 14, 10, ${.05+g()*.12})`,p.fillRect(x,192-c,2+g()*6,c)}if(p.strokeStyle=t,p.lineWidth=2.5,p.strokeRect(8,10,1008,168),p.strokeRect(8,112,1008,66),r!=="none"){const M=r==="many"?11:4,x=964/M;for(let c=0;c<M;c+=1){const v=r==="many"?56:44,h=30+x*(c+.5)-v/2,_=g()<.82;for(const T of[p,f])T.fillStyle=T===p?"#2a1a10":"#c8c8c8",T.fillRect(h-6,24,v+12,78);f.fillStyle="#404040",f.fillRect(h,30,v,66);const E=p.createLinearGradient(0,30,0,96);if(E.addColorStop(0,_?"#ffd58a":"#1b2431"),E.addColorStop(1,_?"#d8792c":"#0d131d"),p.fillStyle=E,p.fillRect(h,30,v,66),_){m.fillStyle=E,m.fillRect(h,30,v,66);for(const T of[p,m])T.fillStyle=T===p?"#7a2c1e":"#341009",T.fillRect(h,30,9,66),T.fillRect(h+v-9,30,9,66),g()<.3&&(T.fillStyle="#1a0e08",T.beginPath(),T.arc(h+v/2,66,9,0,Math.PI*2),T.fill(),T.fillRect(h+v/2-14,74,28,22))}for(const T of[p,m])T.fillStyle="#20130b",T.fillRect(h,50,v,3)}}return i&&(p.fillStyle=t,p.font="700 30px Georgia, serif",p.textAlign="center",p.textBaseline="middle",p.fillText(i,1024/2,r==="none"?66:143)),{map:As(l,!1,!0),bump:As(u,!1,!1),glow:As(d,!1,!0)}}function sf(n){const t=n.canvas2d(128,128),i=Rs(t),r=i.createRadialGradient(64,64,0,64,64,64);return r.addColorStop(0,"rgba(255, 255, 255, 1)"),r.addColorStop(.25,"rgba(255, 255, 255, 0.5)"),r.addColorStop(.6,"rgba(255, 255, 255, 0.12)"),r.addColorStop(1,"rgba(255, 255, 255, 0)"),i.fillStyle=r,i.fillRect(0,0,128,128),As(t,!1,!0)}function nv(n,e){const t=n.canvas2d(512,96),i=Rs(t);return i.fillStyle="#efe4c8",i.fillRect(0,0,512,96),i.strokeStyle="#1c2230",i.lineWidth=6,i.strokeRect(9,9,494,78),i.fillStyle="#1c2230",i.font="700 50px Georgia, serif",i.textAlign="center",i.textBaseline="middle",i.fillText(e,256,50),As(t,!1,!0)}const gs=90,Eu=18,Mo=230,iv=[-190,-150,-118,-92,-72,-57,-45,-36,-29,-23,-18,-14,-11,-8.5,-6.8,-5.4,-4.2,-3.2,-2.2,0,2.2,3.2,4.2,5.4,6.8,8.5,11,14,18,23,29,36,45,57,72,92,118,150,190];function Zu(n,e){const t=(di(n*.03+9,e*.05)-.5)*26,i=Math.abs(e)<6?.2:1,r=hi+6+t*i,s=hi+rf-6+t*i;return wi(r-8,r+26,n)*(1-wi(s-26,s+8,n))}function Fr(n,e){const t=Math.abs(n);let i=t<3?0:-.95*wi(3,6.2,t);const r=wi(7,60,t);i+=r*((di(n*.016+40,e*.011)-.32)*24+(di(n*.05,e*.05+7)-.5)*5),i+=wi(6,14,t)*(di(n*.17+3,e*.17)-.5)*1.1;const s=wi(jn-230,jn-160,e)*(1-wi(20,50,t));i+=(-.95*wi(3,6.2,t)-i)*s;const a=Zu(e,n);return i-a*(58+di(n*.04,e*.05)*14)}function KA(){const n=[[new ft(.14,.22,1.6,6).translate(0,.7,0),0]];for(let a=0;a<5;a+=1)n.push([new pn(1.75-a*.3,1.75,9,2).rotateY(a*.9).translate(0,1.9+a*1.02,0),1]);const e=[],t=[],i=[],r=[];for(const[a,o]of n){const l=a.toNonIndexed(),u=l.getAttribute("position"),d=l.getAttribute("normal"),p=l.getAttribute("uv");for(let f=0;f<u.count;f+=1){const m=di(u.getX(f)*9+31,u.getY(f)*7+u.getZ(f)*11),g=o?(m-.5)*.22:0;e.push(u.getX(f)+g,u.getY(f)+g,u.getZ(f)-g),i.push(d.getX(f),d.getY(f),d.getZ(f)),r.push(p.getX(f)*3,p.getY(f)*2);const M=p.getY(f),x=o?Math.min(1,Math.max(0,M*1.1-.12+m*.35)):0,c=o?[.05,.1,.085]:[.1,.07,.05];t.push(c[0]+(.66-c[0])*x,c[1]+(.75-c[1])*x,c[2]+(.88-c[2])*x)}}const s=new Dt;return s.setAttribute("position",new Qe(e,3)),s.setAttribute("normal",new Qe(i,3)),s.setAttribute("uv",new Qe(r,2)),s.setAttribute("color",new Qe(t,3)),s}function ZA(n,e){const t=new wt,i=sf(n),r=e.snow.clone();r.vertexColors=!0;const s=new en({vertexColors:!0,roughness:.95,bumpMap:e.snow.bumpMap,bumpScale:1.6}),a=KA(),o=new x0(1,1),l=o.getAttribute("position");for(let z=0;z<l.count;z+=1){const K=.72+di(l.getX(z)*2+5,l.getY(z)*2+l.getZ(z)*3)*.6;l.setXYZ(z,l.getX(z)*K,l.getY(z)*K*.75,l.getZ(z)*K)}o.computeVertexNormals();const u=new Lt().bar(e.darkWood,.11,0,-1.2,0,0,6.6,0,7).box(e.darkWood,1.7,.1,.1,0,6.1,0).box(e.darkWood,1.3,.1,.1,0,5.6,0).bar(e.darkWood,.04,-.75,6.1,0,-.75,6.3,0).bar(e.darkWood,.04,.75,6.1,0,.75,6.3,0).one(),d=new t1({color:658966,transparent:!0,opacity:.75}),p=n.quality==="low"?330:510,f=Math.ceil((p+Mo)/gs)+1,m=n.quality==="low"?34:72,g=[],M=iv.length,x=[];for(let z=0;z<Eu;z+=1)for(let K=0;K<M-1;K+=1){const Q=z*M+K;x.push(Q,Q+1,Q+M,Q+1,Q+M+1,Q+M)}for(let z=0;z<f;z+=1){const K=new wt,Q=new Dt,le=(Eu+1)*M,ve=new Yt(new Float32Array(le*3),3),Y=new Yt(new Float32Array(le*3),3),ne=new Yt(new Float32Array(le*3),3),ae=new Yt(new Float32Array(le*2),2);Q.setAttribute("position",ve),Q.setAttribute("normal",ne),Q.setAttribute("color",Y),Q.setAttribute("uv",ae),Q.setIndex(x);const ge=new ht(Q,r);ge.receiveShadow=!0,ge.frustumCulled=!1;const _e=new Ma(a,s,m),Ie=new Ma(o,e.rock,12),Ne=new Ma(u,e.darkWood,2);for(const Ze of[_e,Ie,Ne])Ze.frustumCulled=!1,K.add(Ze);Ne.castShadow=!0;const Ae=[];for(const Ze of[-.75,.75])for(let Xe=0;Xe<2;Xe+=1)for(let ut=0;ut<8;ut+=1){const Mt=Rt=>6.3-4*Rt*(1-Rt)*.9;Ae.push(-9.2+Ze,Mt(ut/8)-.95,-(Xe+ut/8)*45,-9.2+Ze,Mt((ut+1)/8)-.95,-(Xe+(ut+1)/8)*45)}const Ue=new n1(new Dt().setAttribute("position",new Qe(Ae,3)),d);Ue.frustumCulled=!1,K.add(ge,Ue),t.add(K),g.push({index:-9999,mesh:ge,place:ve,tint:Y,face:ne,uv:ae,pines:_e,rocks:Ie,poles:Ne,holder:K})}const c=new Vt,v=new $,h=(z,K)=>{z.index=K;const Q=K*gs,{place:le,tint:ve,face:Y,uv:ne}=z;for(let ge=0;ge<=Eu;ge+=1){const _e=Q+ge/Eu*gs;for(let Ie=0;Ie<M;Ie+=1){const Ne=iv[Ie],Ae=ge*M+Ie,Ue=Fr(Ne,_e);le.setXYZ(Ae,Ne,Ue,-(_e-Q));const Ze=.8;v.set((Fr(Ne-Ze,_e)-Fr(Ne+Ze,_e))/(2*Ze),1,(Fr(Ne,_e+Ze)-Fr(Ne,_e-Ze))/(2*Ze)).normalize(),Y.setXYZ(Ae,v.x,v.y,v.z);const Xe=1-wi(.55,.85,v.y),ut=Math.abs(Ne)<3?.62:0,Mt=Math.max(Xe,ut),Rt=di(Ne*.3,_e*.3)*.14;ve.setXYZ(Ae,.92-Mt*(.68-Rt),.95-Mt*(.69-Rt),1-Mt*(.68-Rt)),ne.setXY(Ae,Ne/7,_e/7.5)}}le.needsUpdate=!0,ve.needsUpdate=!0,Y.needsUpdate=!0,ne.needsUpdate=!0;const ae=sr(K*7919+13);for(let ge=0;ge<m;ge+=1){const _e=ae()<.5?-1:1,Ie=13+Math.pow(ae(),1.5)*105,Ne=Q+ae()*gs,Ae=_e*Ie,Ue=di(Ae*.02+70,Ne*.014+3),Xe=Zu(Ne,Ae)>.02||Ue<.4||Ne>jn-180&&Ie<46?0:.75+ae()*1.15;c.position.set(Ae,Fr(Ae,Ne)-.25,-(Ne-Q)),c.rotation.set((ae()-.5)*.09,ae()*6,(ae()-.5)*.09),c.scale.set(Xe,Xe*(.9+ae()*.4),Xe),c.updateMatrix(),z.pines.setMatrixAt(ge,c.matrix)}for(let ge=0;ge<12;ge+=1){const _e=(ae()<.5?-1:1)*(10+ae()*40),Ie=Q+ae()*gs,Ne=Ie>jn-180&&Math.abs(_e)<24?0:.5+ae()*ae()*3;c.position.set(_e,Fr(_e,Ie),-(Ie-Q)),c.rotation.set(ae()*3,ae()*6,0),c.scale.setScalar(Ne),c.updateMatrix(),z.rocks.setMatrixAt(ge,c.matrix)}for(let ge=0;ge<2;ge+=1)c.position.set(-9.2,-.95,-ge*45),c.rotation.set(0,0,0),c.scale.setScalar(Zu(Q+ge*45,-9.2)>.3?0:1),c.updateMatrix(),z.poles.setMatrixAt(ge,c.matrix);z.pines.instanceMatrix.needsUpdate=!0,z.rocks.instanceMatrix.needsUpdate=!0,z.poles.instanceMatrix.needsUpdate=!0},_=new Lt;for(const z of[-.75,.75])_.box(e.steel,.07,.13,p+Mo,z,.08,(Mo-p)/2,4);for(const z of _.weld(t))z.castShadow=!1;const E=.9,T=n.quality==="low"?130:230,y=new Ma(new Lt().box(e.darkWood,2.6,.12,.26,0,0,0).one(),e.darkWood,T);y.receiveShadow=!0,y.frustumCulled=!1;for(let z=0;z<T;z+=1)c.position.set(0,-.02,(z-T*.72)*E),c.rotation.set(0,0,0),c.scale.setScalar(1),c.updateMatrix(),y.setMatrixAt(z,c.matrix);t.add(y);const S=new wt,C=new Lt,A=rf+10;for(const z of[-1,1]){C.box(e.red,.35,.5,A,z*2.5,-.35,-A/2,3),C.box(e.red,.18,.18,A,z*2.75,1.15,-A/2,3),C.box(e.red,.3,.4,A,z*2.2,-5.2,-A/2,3);for(let K=0;K<=40;K+=1){const Q=-(K/40)*A;C.box(e.red,.14,1.5,.14,z*2.75,.45,Q),K<40&&C.bar(e.red,.09,z*2.35,K%2?-5.1:-.5,Q,z*2.35,K%2?-.5:-5.1,Q-A/40,5)}}for(let z=0;z<=25;z+=1)C.box(e.iron,5,.22,.3,0,-.32,-(z/25)*A);for(let z=1;z<5;z+=1){const K=-(z/5)*A;for(const Q of[-1,1])for(const le of[-1,1])C.bar(e.red,.24,Q*2.2,-5.2,K+le*1.4,Q*6.2,-66,K+le*3.4,6);for(let Q=0;Q<5;Q+=1){const le=-10-Q*11,ve=2.2+(-5.2-le)/61*4;C.box(e.red,ve*2,.24,.24,0,le,K),C.bar(e.red,.1,-ve,le,K,ve+.7,le-11,K,5),C.bar(e.red,.1,ve,le,K,-ve-.7,le-11,K,5)}}for(const z of C.weld(S))z.castShadow=!1,z.frustumCulled=!1;t.add(S);const I=new en({color:3803654,emissive:16722452,emissiveIntensity:5}),P=z=>{const K=new wt,Q=new Lt,le=z==="portal"?e.red:e.darkWood;if(Q.box(le,.3,on+1.8,.3,-2.75,on/2-.4,0).box(le,.3,on+1.8,.3,2.75,on/2-.4,0),Q.box(le,6,.42,.34,0,on+.21,0),Q.bar(le,.09,-2.7,on-1,0,-1.7,on+.05,0).bar(le,.09,2.7,on-1,0,1.7,on+.05,0),z==="shed"){Q.box(e.darkWood,6.6,.12,9,0,on+.5,0),Q.box(e.snow,6.7,.3,9,0,on+.68,0,5);for(const ne of[-1,1])Q.box(e.darkWood,.1,1.3,9,ne*2.95,2.2,0)}else Q.box(e.snow,5.9,.12,.36,0,on+.47,0);const ve=new pn(.045,.4,5).rotateX(Math.PI),Y=sr(z.length);for(let ne=0;ne<13;ne+=1)Q.add(e.steel,ve,-2.4+ne*.4,on-.1,.1,0,0,0,1,.5+Y(),1);Q.add(I,new xt(.13,12,8),-2.1,on-.16,.12).add(I,new xt(.13,12,8),2.1,on-.16,.12),Q.weld(K);for(const ne of[-2.1,2.1]){const ae=new ml(new Wa({map:i,color:16723992,transparent:!0,opacity:.9,blending:Bn,depthWrite:!1,fog:!1}));ae.position.set(ne,on-.16,.2),ae.scale.setScalar(1.7),K.add(ae)}return K.visible=!1,t.add(K),K},k={gantry:[0,1,2,3,4,5].map(()=>P("gantry")),shed:[0,1,2,3,4,5,6,7,8,9].map(()=>P("shed")),portal:[0,1,2,3].map(()=>P("portal"))};let N=[];const V=new wt,O=new Lt,D=la+34;O.box(e.rock,7,1.5,D,5.6,.25,D/2-16,4),O.box(e.wood,7.1,.1,D,5.6,1.03,D/2-16,2),O.box(e.snow,3,.1,D,7.7,1.1,D/2-16,6),O.box(e.rock,6,5.4,34,13,2.2,38,3);for(const z of[-1,1])O.box(e.snow,4.6,.35,36,13+z*1.9,5.9,38,6,0,0,-z*.55);O.box(e.rock,5.4,9.5,5.4,13,4.2,16,3),O.add(e.snow,new pn(4.6,4,4).rotateY(Math.PI/4),13,10.9,16);for(let z=0;z<6;z+=1){const K=24+z*6;O.bar(e.green,.12,6.6,1,K,6.6,4.9,K,8),O.bar(e.green,.08,6.6,4,K,8.4,4.9,K,6)}O.box(e.green,4.6,.16,33,8,5,39,3,0,0,.08),O.box(e.snow,4.7,.16,33,8,5.14,39,5,0,0,.08),O.box(e.red,4,.5,.5,0,1.15,-15).box(e.darkWood,.5,2.4,.8,-1.2,.6,-15.4).box(e.darkWood,.5,2.4,.8,1.2,.6,-15.4);const W=new en({color:3810320,emissive:16753736,emissiveIntensity:.85,roughness:.3});for(let z=0;z<9;z+=1)O.box(W,.08,1.9,1.5,9.97,2.9,23.5+z*3.6);const F=new en({color:16773840,emissive:16770222,emissiveIntensity:1.6});O.add(F,new ft(1.3,1.3,.1,28).rotateZ(Math.PI/2),10.26,7.4,16),O.add(e.brass,new zn(1.32,.1,8,32).rotateY(Math.PI/2),10.2,7.4,16),O.box(e.iron,.06,1,.1,10.16,7.8,16).box(e.iron,.06,.1,.75,10.16,7.4,16.3);const R=new en({color:4204556,emissive:16760944,emissiveIntensity:5}),U=[2,20,40,60,80,100,120];for(const z of U)O.bar(e.iron,.07,3.6,1,z,3.6,4.6,z,8).bar(e.iron,.045,3.6,4.5,z,3,4.75,z,6),O.add(R,new xt(.17,14,10),2.95,4.55,z).add(e.iron,new pn(.33,.22,14),2.95,4.8,z);const re=sr(5);for(let z=0;z<16;z+=1){const K=8+re()*100,Q=4.6+re()*2.6,le=z%3===0?e.red:z%3===1?e.green:e.darkWood,ve=.9+re()*.25;O.add(le,new Ti(.24,.75,4,10),Q,1.08+.62*ve,K,0,0,0,1,ve,.8),O.add(e.wood,new xt(.15,12,8),Q,1.08+1.38*ve,K),O.add(le,new ft(.17,.2,.12,12),Q,1.08+1.5*ve,K)}O.weld(V);const pe=new ht(new Vi(5.2,1),new en({map:nv(n,"FAR HARROW"),roughness:.6,emissive:16777215,emissiveMap:nv(n,"FAR HARROW"),emissiveIntensity:.35,side:li}));pe.position.set(6.55,3.9,60),pe.rotation.y=-Math.PI/2,V.add(pe);for(const z of U){const K=new ml(new Wa({map:i,color:16756832,transparent:!0,opacity:.8,blending:Bn,depthWrite:!1,fog:!1}));K.position.set(2.95,4.5,z),K.scale.setScalar(3),V.add(K);const Q=new ht(new Vi(9,14).rotateX(-Math.PI/2),new or({map:i,color:16752720,transparent:!0,opacity:.35,blending:Bn,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));Q.position.set(5.6,1.17,z),V.add(Q)}V.visible=!1,t.add(V);const Z={group:t,gorge:0,setBeams(z){N=z},update(z,K){const Q=Math.floor((z-Mo)/gs);for(let ve=0;ve<f;ve+=1){const Y=Q+ve,ne=g[(Y%f+f)%f];ne.index!==Y&&h(ne,Y),ne.holder.position.z=z-Y*gs}y.position.z=z%E,Z.gorge=Zu(z-40,12),S.position.z=z-(hi-2),S.visible=S.position.z>-p&&S.position.z-A<Mo;const le={gantry:0,shed:0,portal:0};for(const ve of[k.gantry,k.shed,k.portal])for(const Y of ve)Y.visible=!1;for(const ve of N){const Y=z-ve.at;if(Y>130||Y<-Math.min(p,420))continue;const ne=k[ve.kind];if(le[ve.kind]>=ne.length)continue;const ae=ne[le[ve.kind]];le[ve.kind]+=1,ae.visible=!0,ae.position.z=Y}V.position.z=z-jn,V.visible=V.position.z>-p-40,I.emissiveIntensity=3.5+Math.sin(K*8)*2}};return Z}const sa=(n,e,t,i)=>{const r=new wt;return r.position.set(e,t,i),n.add(r),r};function QA(n,e,t,i){const r=new wt,s=sf(n),a=new en({color:795184,emissive:9431295,emissiveIntensity:6,roughness:.3}),o=(h,_)=>new en({map:e.snow.map,bumpMap:e.rock.bumpMap,bumpScale:2.2,color:h,roughness:.3,metalness:.12,emissive:_,emissiveIntensity:1,flatShading:!0,transparent:!0}),l=(h,_,E,T,y,S)=>{const C=new ml(new Wa({map:s,color:h,blending:Bn,depthWrite:!1,transparent:!0,opacity:.6}));return C.position.set(T,y,S),C.scale.setScalar(_),E.add(C),C},u=h=>{const _=o(h?14085375:10405610,h?2906758:1918056),E=sr(h?77:12),T=new wt;T.scale.setScalar(h?1.55:1.08);const y=sa(T,0,.62,0),S=new Lt;S.add(_,new xt(.24,12,9),0,.03,.3,0,0,0,.86,1.05,1.25),S.add(_,new Ti(.17,.42,4,10).rotateX(Math.PI/2),0,.03,-.08),S.add(_,new xt(.19,12,8),0,.02,-.42,0,0,0,.9,1,1.15),S.add(_,new Ti(.13,.22,4,10),0,.2,.52,.85);const C=new pn(.045,.3,4);for(let O=0;O<16;O+=1){const D=-1.9+O/15*3.8;S.add(_,C,Math.sin(D)*.19,.17+Math.cos(D)*.17,.4-E()*.08,-.95,0,-D*.7,1,.8+E()*.7,1)}for(let O=0;O<11;O+=1)S.add(_,C,(E()-.5)*.1,.24,.28-O*.078,-.75,0,(E()-.5)*.6,.9,.55+E()*.6,.9);S.weld(y);const A=sa(y,0,.36,.66),I=new Lt;I.add(_,new xt(.145,12,9),0,0,0,0,0,0,.95,.9,1.1),I.add(_,new ft(.05,.095,.26,7).rotateX(Math.PI/2),0,-.03,.2),I.add(_,new ft(.03,.055,.2,6).rotateX(Math.PI/2),0,-.1,.16,.22);for(const O of[-1,1])I.add(_,new pn(.055,.2,4),O*.085,.16,-.03,-.12,0,-O*.18),I.add(a,new xt(.024,8,6),O*.068,.035,.125),I.add(a,new pn(.011,.06,4).rotateX(Math.PI),O*.032,-.085,.29);if(h)for(let O=0;O<9;O+=1){const D=-1.3+O/8*2.6;I.add(_,new pn(.03,.42,5),Math.sin(D)*.13,.13+Math.cos(D)*.12,-.05,-.35,0,-D*.8,1,.7+O%2*.5,1)}I.weld(A);const P=l(7331071,.75,A,0,.03,.2),k=sa(y,0,.08,-.6),N=new Lt;N.add(_,new pn(.085,.4,7).rotateX(-Math.PI/2),0,0,-.27).add(_,new pn(.09,.2,7).rotateX(Math.PI/2),0,0,.02),N.weld(k);const V=[];for(const O of[!0,!1])for(const D of[!0,!1]){const W=sa(y,(D?-1:1)*.13,-.04,O?.34:-.42);new Lt().add(_,new Ti(O?.06:.08,.2,3,7),0,-.13,0).weld(W);const F=sa(W,0,-.28,0);new Lt().add(_,new Ti(.042,.2,3,6),0,-.13,0).add(_,new xt(.06,7,5),0,-.27,.03,0,0,0,1,.6,1.3).weld(F),V.push({top:W,low:F,front:O,left:D})}return T.visible=!1,r.add(T),{root:T,body:y,head:A,tail:k,legs:V,coat:_,shine:P,stride:E()*6,spin:0}},d=()=>{const h=o(15004415,3893132),_=new wt;_.scale.setScalar(1.35);const E=new Lt;E.add(h,new xt(.17,12,9),0,0,0,0,0,0,.95,.9,1.5),E.add(h,new xt(.14,12,9),0,.06,.25),E.add(h,new rs(.12,12),-.05,.07,.385,0,-.25).add(h,new rs(.12,12),.05,.07,.385,0,.25),E.add(a,new xt(.035,8,6),-.055,.085,.385).add(a,new xt(.035,8,6),.055,.085,.385),E.add(e.steel,new pn(.02,.07,5).rotateX(2.4),0,.03,.4);for(let C=0;C<5;C+=1)E.add(h,new ci(.06,.012,.3),(C-2)*.05,0,-.36,0,(C-2)*.13);for(const C of[-1,1])E.add(e.steel,new pn(.02,.12,5).rotateX(Math.PI-.5),C*.07,-.17,.08);E.weld(_);const T=[-1,1].map(C=>{const A=sa(_,C*.1,.05,.05),I=new Lt;I.add(h,new Ti(.035,.62,3,6).rotateZ(Math.PI/2),C*.36,0,.06);for(let P=0;P<9;P+=1){const k=.12+P*.075;I.add(h,new ci(.095,.012,.3+Math.sin(P/8*2.4)*.12),C*k,0,-.12,0,-C*P*.07)}return I.weld(A),A}),y=l(16752704,.7,_,0,-.22,.1),S=l(10479871,.9,_,0,.08,.42);return _.visible=!1,r.add(_),{root:_,wings:T,coat:h,ember:y,shine:S,spin:0}},p=[0,1,2,3].map(()=>u(!1)),f=u(!0),m=[0,1,2,3].map(()=>d()),g=(h,_,E,T,y,S,C,A)=>t.emit({x:h,y:_,z:E,vx:T,vy:y,vz:S,life:.7,size:C,grow:.9,r:.62,g:.76,b:.95,alpha:A}),M=(h,_,E,T,y)=>{h.root.visible=!0;const S=_.state==="chase";h.root.position.set(_.x,S?Fr(_.x,y.s-_.z)+.05:_.y,_.z),h.root.rotation.set(0,_.facing,0);const C=S?1:_.state==="prowl"?Math.min(1,Math.abs(_.vz)/4):0;h.stride+=E*(S?17:4+C*11);const A=h.stride;let I=0,P=Math.sin(A)*.12*C,k=-P*.8,N=0,V=.5-C*.4;_.state==="smother"&&(I=.2,P=.18,k=.35+Math.sin(T*14)*.14,V=-.4),_.state==="crouch"&&(I=.24,P=.16+Math.sin(T*46)*.012,k=-.2,V=-.9),(_.state==="spring"||_.state==="leap")&&(N=1,P=_.state==="leap"?-.35+Math.min(1,_.t/Yn.leap)*.6:-.12),_.state==="recover"&&(k=Math.sin(T*22)*.3,I=.08),h.body.position.y=.62-I+Math.abs(Math.cos(A))*.07*C,h.body.rotation.x=P,h.head.rotation.x=k,h.head.rotation.y=_.state==="recover"?Math.sin(T*26)*.35:0,h.tail.rotation.x=V+Math.sin(T*7)*.1;for(const O of h.legs){const D=A+(O.front?0:2.5)+(O.left?.55:0),W=Math.sin(D)*.95*C;O.top.rotation.x=W+N*(O.front?-1.25:1.1)-I*(O.front?2.6:-1.9)-P,O.low.rotation.x=(O.front?-1:1)*Math.max(0,Math.cos(D))*.9*C+I*(O.front?4.4:-4.2)-N*(O.front?-.25:.3)}_.state==="flung"?(h.spin+=E*9,h.root.rotation.set(h.spin,_.facing,h.spin*.7)):h.spin=0,h.coat.emissiveIntensity=.85+_.struck*7+(_.state==="crouch"?.7+Math.sin(T*30)*.5:0),h.shine.material.opacity=_.state==="crouch"?1:.5,h.shine.scale.setScalar(_.state==="crouch"?1.5:.75),S&&Math.random()<E*26?g(_.x,h.root.position.y+.15,_.z+.4,(Math.random()-.5)*2,1.4,y.speed*.6,.5,.35):_.state==="smother"&&Math.random()<E*34?g(_.x+Math.sin(_.facing)*.8+(Math.random()-.5)*.4,_.y+.6+Math.random()*.6,_.z+Math.cos(_.facing)*.8,(Math.random()-.5)*1.4,.3,1.2,.35,.6):!S&&Math.random()<E*(_.old?22:7)&&g(_.x+(Math.random()-.5)*.4,_.y+.5+Math.random()*.5,_.z,0,.3,3,.35,.3)},x=(h,_,E,T)=>{if(h.root.visible=!0,h.root.position.set(_.x,_.y,_.z),_.state==="flung")h.spin+=E*11,h.root.rotation.set(h.spin,h.spin*.6,h.spin*.3);else{h.spin=0;const S=Math.hypot(_.vx,_.vz);h.root.rotation.set(S>.5?-Math.atan2(_.vy,S)*.7:0,Math.atan2(_.vx,_.vz),0,"YXZ"),_.state==="glide"&&(h.root.rotation.y=Math.atan2(-_.side*.3,-_.from))}const y=_.state==="dive"?.55+Math.sin(T*9)*.06:Math.sin(T*11+_.id)*.65;h.wings.forEach((S,C)=>{const A=C===0?-1:1;S.rotation.z=A*y,S.rotation.y=_.state==="dive"?A*.55:0}),h.ember.visible=_.carries,h.coat.emissiveIntensity=_.state==="flung"?5:1,h.shine.material.opacity=_.state==="dive"?.95:.45,h.shine.scale.setScalar(_.state==="dive"?1.3:.8),_.state==="dive"&&Math.random()<E*40&&g(_.x,_.y,_.z,0,0,0,.3,.4),_.carries&&Math.random()<E*40&&i.emit({x:_.x,y:_.y-.25,z:_.z,vx:0,vy:.4,vz:2,life:.6,size:.1,r:2.6,g:1.1,b:.3})},c=[...p,f,...m].map(h=>({root:h.root,size:h.root.scale.x}));let v=!1;return{group:r,warm(h){v=!0;for(const{root:_}of c)_.visible=!0,_.position.copy(h),_.scale.setScalar(.001)},update(h,_,E,T){if(v){v=!1;for(const{root:S,size:C}of c)S.scale.setScalar(C)}for(const S of p)S.root.visible=!1;for(const S of m)S.root.visible=!1;f.root.visible=!1;let y=0;for(const S of E.pack.wolves){const C=S.old?f:y<p.length?p[y]:null;if(S.old||(y+=1),!C)continue;M(C,S,h,_,E);const A=C.root.position.distanceTo(T);C.coat.opacity=Math.max(.3,Math.min(1,(A-(S.old?3.4:2.2))/2.6))}E.pack.owls.forEach((S,C)=>{C<m.length&&x(m[C],S,h,_)})}}}function JA(n){const e=(O,D=.92)=>new en({map:n.cloth.map,bumpMap:n.cloth.bump,bumpScale:1.5,color:O,roughness:D}),t=e(3099256),i=e(3814704),r=e(4860954,.55),s=e(12729122),a=e(14195314,.7),o=e(9143160);for(const O of[t,s,a])O.emissive.copy(O.color),O.emissiveIntensity=.06;const l=new wt,u=new wt;l.add(u);const d=(O,D,W,F)=>{const R=new wt;return R.position.set(D,W,F),O.add(R),R},p=d(u,0,.82,0),f=d(p,0,0,0),m=new Lt;m.add(t,new Ti(.235,.3,6,16),0,.33,0,0,0,0,1.08,1,.82),m.add(t,new ft(.245,.36,.42,18,1,!1),0,-.03,0,0,0,0,1,1,.85),m.add(r,new zn(.25,.035,8,24).rotateX(Math.PI/2),0,.16,0,0,0,0,1.04,1.3,.86),m.add(n.brass,new ci(.09,.07,.03),0,.16,.225);for(let O=0;O<3;O+=1)for(const D of[-1,1])m.add(n.brass,new xt(.02,8,6),D*.075,.27+O*.1,.19);m.add(t,new zn(.14,.06,8,18).rotateX(Math.PI/2),0,.59,0),m.add(s,new zn(.135,.055,8,18).rotateX(Math.PI/2),0,.63,0,.15),m.weld(f);const g=d(f,0,.74,.01),M=new Lt;M.add(a,new xt(.15,20,14),0,.03,0,0,0,0,.95,1.08,1),M.add(a,new xt(.035,10,8),0,.02,.15),M.add(o,new xt(.13,14,10),0,-.055,.055,0,0,0,.95,.75,.9),M.add(o,new xt(.152,16,10),0,.035,-.02,0,0,0,1,1,1),M.add(t,new ft(.185,.16,.1,20),0,.17,-.01),M.add(r,new ft(.163,.163,.045,20),0,.115,0),M.add(r,new ft(.16,.16,.02,20,1,!1,-1.1,2.2),0,.1,.055,.18,0,0,1,1,1.25);for(const O of[-1,1])M.add(n.brass,new zn(.045,.013,8,16),O*.055,.17,.165),M.add(n.steel,new rs(.043,14),O*.055,.17,.167);M.weld(g);const x=(O,D,W,F,R,U,re,pe,Z)=>{const z=d(O,D,W,0);new Lt().add(F,new Ti(re,pe-re,4,12),0,-pe/2,0).weld(z);const K=d(z,0,-pe,0),Q=new Lt().add(R,new Ti(re*.88,pe-re,4,12),0,-pe/2,0);return Z?Q.add(U,new Ti(.075,.13,4,10).rotateX(Math.PI/2),0,-pe+.02,.05).add(U,new ft(.095,.085,.2,12),0,-pe+.14,0):Q.add(U,new xt(.075,12,8),0,-pe+.02,0).add(U,new ft(.085,.075,.09,12),0,-pe+.09,0),Q.weld(K),{top:z,mid:K}},c=[x(p,-.12,0,i,i,r,.1,.39,!0),x(p,.12,0,i,i,r,.1,.39,!0)],v=[x(f,-.29,.52,t,t,r,.078,.29,!1),x(f,.29,.52,t,t,r,.078,.29,!1)],h=[];let _=d(f,.05,.62,-.13);for(let O=0;O<6;O+=1){const D=d(_,0,0,O===0?0:-.13);new Lt().add(s,new ci(.13-O*.004,.025,.14),0,0,-.065).weld(D),h.push(D),_=D}const E=d(p,-.3,.1,.08);new Lt().add(n.brass,new ft(.055,.065,.03,12),0,-.2,0).add(n.brass,new pn(.065,.06,12),0,-.03,0).add(n.brass,new zn(.04,.008,6,12),0,.02,0).weld(E);const T=new en({color:4204044,emissive:16753989,emissiveIntensity:5}),y=new ht(new ft(.045,.045,.13,12),T);y.position.y=-.12,E.add(y);const S=new wt;new Lt().bar(n.wood,.022,0,0,0,0,0,.85,8).add(n.steel,new ci(.26,.02,.3),0,-.01,.98).add(n.steel,new ci(.02,.06,.3),.13,.02,.98).add(n.steel,new ci(.02,.06,.3),-.13,.02,.98).bar(n.wood,.02,-.08,0,0,.08,0,0,6).weld(S),f.add(S);const C=new ht(new El(.13,0),n.coal);C.position.set(0,.07,.98),S.add(C);let A=0,I=0,P=0,k=0,N=0;const V=(O,D,W,F)=>O+(D-O)*(1-Math.exp(-W*F));return{group:l,lantern:E,update(O,D){A+=O*(D.grounded?2.6+D.speed*9.5:3),I=V(I,D.ducked?1:0,O,16),k=V(k,D.grounded?0:1,O,14);const W=D.speed*(1-k)*(1-I*.6),F=Math.sin(A),R=Math.sin(D.time*2.1)*.012,U=D.gust*Math.cos(D.facing);P=V(P,U*.3,O,8),u.rotation.z=P+(D.stunned?Math.sin(D.time*25)*.08:0),u.rotation.x=D.falling?u.rotation.x+O*5:V(u.rotation.x,W*.2+(D.stunned?-.45:0),O,12);const re=Math.sin(D.time*2)*.004;p.position.y=.82-I*.43+Math.abs(Math.cos(A))*.06*W-(D.working!=="none"?.06:0)+re,f.rotation.x=I*1.05+k*(D.climb>0?.1:.25),f.rotation.y=F*.12*W,f.scale.y=1+R,g.rotation.x=-I*.75,g.rotation.y=(1-W)*Math.sin(D.time*.7)*.25*(1-I),c.forEach((z,K)=>{const Q=K===0?1:-1,le=Math.sin(A)*Q;z.top.rotation.x=-le*.95*W-I*1.45-k*(Q>0?.9:-.25),z.mid.rotation.x=Math.max(0,Math.cos(A)*Q)*1.25*W+.12*W+I*2.1+k*(Q>0?1.1:.7)}),N=V(N,D.flash>.25?1:0,O,D.flash>.25?30:9);const pe=D.swing>0;if(D.blow>0){const z=D.blow;f.rotation.y=z<.22?-(z/.22)*1.2:-1.2+Math.min(1,(z-.22)/.42)*2.6,f.rotation.x+=.22,u.rotation.z+=Math.sin(z*Math.PI)*.12}if(v.forEach((z,K)=>{const Q=K===0?1:-1;let ve=Math.sin(A)*Q*.9*W-.1-I*.4-k*.9,Y=Q*-(.1+k*.75),ne=-.35-W*.95-I*.5;if(D.working==="lamp"&&(ve=K===1?-1.35+Math.sin(D.time*11)*.09:-.95,ne=-.45,Y=Q*.1),D.working==="fire"&&(ve=K===0?-1.15+Math.sin(D.time*7)*.05:-.5,ne=-.35,Y=Q*.12),D.working==="lever"){const ae=Math.sin(D.time*6)*.25;ve=-.95+ae,ne=-.5-ae,Y=Q*.18}D.blow>0&&(ve=-1.15,ne=-.25,Y=Q*.05),N>.05&&K===0&&(ve=-2.7,ne=-.15,Y=.1),(pe||D.inCab&&D.working!=="fire")&&(ve=-.75-(pe?Math.sin(D.swing*Math.PI)*.45:0)+(K===1?.22:0),ne=-.75,Y=Q*.22),z.top.rotation.x=V(z.top.rotation.x,ve,O,20),z.top.rotation.z=V(z.top.rotation.z,Y,O,20),z.mid.rotation.x=V(z.mid.rotation.x,ne,O,20)}),D.inCab&&D.working!=="fire"){S.scale.setScalar(1);const z=D.swing,K=pe?z<.45?-Math.sin(z/.45*Math.PI)*.3:Math.sin((z-.45)/.55*Math.PI)*.45:0;S.position.set(-.06,.12+(pe?Math.sin(z*Math.PI)*.16:0),.12+K),S.rotation.set(.25-K*.4,0,0),f.rotation.y=pe&&z<.45?Math.sin(z/.45*Math.PI)*.75:0,f.rotation.x+=K>0?K*.6:0,C.visible=pe&&z>.2&&z<.62}else D.blow>0?(S.position.set(0,.4,.3),S.rotation.set(-.42,0,.9),S.scale.setScalar(1.15),C.visible=!1):(S.scale.setScalar(1),S.position.set(.22,.72,-.27),S.rotation.set(Math.PI/2+.05,.5,0),C.visible=!1);h.forEach((z,K)=>{const Q=Math.sin(D.time*11-K*.9)*(.13+K*.03);z.rotation.x=(K===0?.25-W*.2-f.rotation.x:.03)+Q*.8,z.rotation.y=Q*.7+D.gust*Math.cos(D.facing)*(K===0?.9:.14)}),E.rotation.x=Math.sin(A)*.35*W-f.rotation.x*.2,E.rotation.z=Math.sin(D.time*3)*.07;const Z=D.working==="fire"?.75:0;E.position.set(-.3+Z*.1,.1+N*1.15+Z*.45,.08+N*.12+Z*.62),T.emissiveIntensity=D.fire<.02?.1:1.4+D.fire*4.6+D.flash*9}}}function jA(n){const e=new g0,t=new xt(20,24,12),i=t.getAttribute("position"),r=new Float32Array(i.count*3);for(let l=0;l<i.count;l+=1){const u=Math.min(1,Math.max(0,i.getY(l)/20*.5+.5));r[l*3]=.05+u*.09,r[l*3+1]=.07+u*.15,r[l*3+2]=.12+u*.27}t.setAttribute("color",new Yt(r,3)),e.add(new ht(t,new or({side:Cn,vertexColors:!0})));const s=(l,u,d,p,f,m,g)=>{const M=new or;M.color.setRGB(f,m,g);const x=new ht(new xt(p,12,8),M);x.position.set(l,u,d),e.add(x)};s(-9,12,-9,2.6,5,7,10),s(3,3,14,2.6,9,4,1.4);const a=new _l(n.renderer),o=a.fromScene(e,.04).texture;return a.dispose(),o}function e3(n){const e=WA(n),t=XA(n),i=YA(n),r=VA(n),s=qA(n),a=(o,l,u,d,p)=>new en({map:o.map,bumpMap:o.bump,bumpScale:p,color:l,roughness:u,metalness:d});return{iron:a(e,3422788,.42,.8,1.4),red:a(e,9380888,.45,.35,1.2),green:a(e,2312506,.4,.45,1.2),brass:a(e,14263361,.28,.95,.6),steel:a(e,10134445,.32,.9,.6),wood:a(t,16777215,.8,0,2),darkWood:a(t,9075312,.85,0,2),charred:a(t,2760989,.95,0,3),roof:a(i,16777215,.82,.05,2.5),coal:a(s,1908774,.62,.1,3),snow:a(r,16777215,.88,0,2.2),rock:a(s,16777215,.9,0,5),cloth:$A(n)}}const t3={clear:{drain:.0078,lampLife:205,gustGap:14,push:.85,beams:1.15,harm:.72,stormLow:0,stormHigh:.6,more:0,crouch:.75,oldHealth:3,bonus:1,passes:1},frost:{drain:.009,lampLife:170,gustGap:11.5,push:1,beams:.95,harm:.95,stormLow:.12,stormHigh:.85,more:1,crouch:.6,oldHealth:4,bonus:1.5,passes:2},blizzard:{drain:.0104,lampLife:145,gustGap:9,push:1.12,beams:.8,harm:1.2,stormLow:.45,stormHigh:1,more:1,crouch:.48,oldHealth:5,bonus:2.2,passes:2}},n3=n=>n==="frost"||n==="blizzard"?n:"clear",fh=[{at:0,part:"yard"},{at:560,part:"cutting"},{at:1160,part:"pack"},{at:hi-60,part:"gorge"},{at:hi+rf+130,part:"storm"},{at:4650,part:"old"},{at:jn-620,part:"harbour"}];function i3(n){const e=(i,r)=>({at:i,wolves:r,owls:0,old:!1}),t=(i,r)=>({at:i,wolves:0,owls:r,old:!1});return[e(1160,1),e(1980,1+n.more),t(3080,1),e(3400,2),t(3780,1+n.more),{at:4180,wolves:1+n.more,owls:1,old:!1},{at:4650,wolves:0,owls:0,old:!0},t(5120,1+n.more),e(5420,2)]}function rv(n,e){const t=wi(3e3,3700,n)*(1-wi(5500,6050,n));return e.stormLow*(1-wi(5500,6100,n))*(1-t)+e.stormHigh*t}const et={runSpeed:6.6,duckSpeed:2.3,jumpSpeed:7.4,gravity:18,swingTime:.68,lampTime:2,leverTime:3.2,standing:1.72,ducking:.85,coal:.085,blowTime:.44,blowFrom:.36,blowTo:.12,lampFire:.28,lampWarmth:.16,flashFire:.3,flashReach:9,red:.9},hh={kind:"none"},So=.42,sv=.95,yi={fall:.9,burn:7,reach:.72};class av{constructor(e,t){this.x=0,this.y=Ia,this.z=2.7,this.vx=0,this.vy=0,this.vz=0,this.facing=Math.PI,this.grounded=!0,this.ducked=!1,this.falling=!1,this.stun=0,this.grip=1,this.pressure=.55,this.speed=21,this.s=0,this.time=0,this.swing=0,this.work=hh,this.working=!1,this.effort=0,this.lamps=[0,0,0],this.wagonOn=!0,this.lantern=.12,this.filling=!1,this.everFilled=!1,this.blow=0,this.flash=0,this.coals=[],this.storm=0,this.part="yard",this.gust=0,this.gustSide=1,this.gustWarn=0,this.beams=[],this.beamIn=99,this.flareWarn=0,this.flare=0,this.score=0,this.progress=0,this.coalFed=0,this.relit=0,this.dodged=0,this.hits=0,this.wolvesDown=0,this.owlsDown=0,this.oldDown=!1,this.blown=0,this.cutAt=0,this.ending=null,this.events=[],this.coyote=0,this.jumpWanted=0,this.gustIn=16,this.gustLeft=0,this.nextBeam=0,this.warnedBeam=-1,this.flareIn=4,this.fallFor=0,this.valve=0,this.everLit=[!1,!1,!1],this.saidBridge=!1,this.saidStation=!1,this.safe=0,this.met=new Set,this.nextComing=0,this.nextPart=1,this.coalIn=2,this.saidRed=!1,this.scattered=!1,this.calm=1,this.usedLast=!1,this.askedUse=!1,this.weather=t3[t],this.rand=sr(e),this.beams=FA(this.rand,this.weather.beams),this.schedule=i3(this.weather),this.pack=new GA(this.weather,this.rand),this.storm=rv(0,this.weather)}get lit(){return this.lamps.filter(e=>e>0).length}get inCab(){return this.z<Pc+.5}get sheltered(){return this.z<Lc-1}get toBridge(){return Math.max(0,hi-this.s)}get toStation(){return Math.max(0,jn-this.s)}get inRed(){return this.pressure>et.red}get byWagon(){return this.wagonOn&&this.z>Vn.z1-3.6&&!this.falling}get height(){return this.ducked?et.ducking:et.standing}say(e){this.events.push(e)}hurt(e){this.grip=Math.max(0,this.grip-e*this.weather.harm),this.stun=.55,this.safe=1.1,this.blow=0,this.effort=0,this.hits+=1}step(e,t){if(this.events.length=0,this.ending)return;this.time+=e,this.safe=Math.max(0,this.safe-e),this.runEngine(e),this.unfold(e),this.gusts(e);const i=this.z;this.walk(e,t),this.passBeams(e,i),this.burn(e),this.carryFire(e),this.fight(e,t),this.pack.step(e,this),this.burningCoal(e),this.labour(e,t);const r=.55*(this.s/jn)+.1*this.everLit.filter(Boolean).length+(this.wagonOn?0:.14);this.progress=Math.max(this.progress,Math.min(.99,r)),this.judge()}runEngine(e){const t=1+.45*(this.s/jn);this.pressure=Math.max(0,this.pressure-this.weather.drain*t*e);const i=this.s;let r=15.5+this.pressure*9+(this.inRed?2.5:0);this.toStation<260&&(r=Math.min(r,Math.sqrt(2*1.35*this.toStation)+.4)),this.speed+=un(r-this.speed,-3*e,1.4*e),this.s+=this.speed*e,this.score+=(this.s-i)*(this.inRed?.4:.2),!this.saidBridge&&this.toBridge<700&&(this.saidBridge=!0,this.say({type:"whistle"})),i<hi&&this.s>=hi&&this.say({type:"bridge"}),!this.saidStation&&this.toStation<700&&(this.saidStation=!0,this.say({type:"station"})),this.valve=Math.max(0,this.valve-e);for(let s=0;s<this.lamps.length;s+=1)this.lamps[s]<=0||this.dimLamp(s,e/this.weather.lampLife*(1+this.storm*.35))}dimLamp(e,t){this.toStation<200||(this.lamps[e]=Math.max(0,this.lamps[e]-t),this.lamps[e]<=0&&(this.blown+=1,this.say({type:"blown",lamp:e})))}gusts(e){if(this.gustLeft>0){this.gustLeft-=e,this.gust=Math.min(1,this.gust+e*3),this.gustLeft<=0&&(this.gustIn=this.weather.gustGap*(1-this.storm*.3)+this.rand()*6);return}if(this.gust=Math.max(0,this.gust-e*2),this.gustWarn>0){if(this.gustWarn-=e,this.gustWarn<=0){this.gustWarn=0,this.gustLeft=2.3,this.say({type:"gust"});for(let t=0;t<this.lamps.length;t+=1)this.lamps[t]>0&&this.dimLamp(t,.05)}return}this.gustIn-=e,this.gustIn<=0&&this.toStation>250&&(this.gustWarn=1.5,this.gustSide=this.rand()<.5?-1:1,this.say({type:"gustwarn"}))}walk(e,t){if(this.stun=Math.max(0,this.stun-e),this.jumpWanted=t.jump?.12:Math.max(0,this.jumpWanted-e),this.falling){this.fallFor+=e,this.vy-=et.gravity*e,this.y+=this.vy*e,this.x+=this.vx*e,this.vz+=(this.speed-this.vz)*Math.min(1,e*2.5),this.z+=this.vz*e;return}this.ducked=t.duck&&this.grounded;const i=this.stun<=0,r=(this.ducked?et.duckSpeed:et.runSpeed)*(this.swing>0||this.working?.12:this.blow>0?.7:1);let s=i?t.x*r:0;const a=i?t.z*r:0,o=si(this.x,this.z,this.wagonOn);this.grounded&&o!==null&&!this.sheltered&&si(this.x+Math.sign(s||1)*.36,this.z,this.wagonOn)===null&&s!==0&&(s*=.3),this.sheltered||(s+=this.gust*this.gustSide*(this.ducked?.25:2.9)*this.weather.push);const l=1-Math.exp(-e*(this.grounded?13:5));if(this.vx+=(s-this.vx)*l,this.vz+=(a-this.vz)*l,this.jumpWanted>0&&i&&!this.ducked&&(this.grounded||this.coyote>0)&&(this.vy=et.jumpSpeed,this.grounded=!1,this.coyote=0,this.jumpWanted=0,this.say({type:"jump"})),this.moveAxis(this.vx*e,0),this.moveAxis(0,this.vz*e),this.z<Jg&&(this.z=Jg,this.vz=Math.max(0,this.vz)),this.sheltered){const p=this.z<Pc?1.05:1.15;Math.abs(this.x)>p&&(this.x=Math.sign(this.x)*p,this.vx=0)}const u=si(this.x,this.z,this.wagonOn);if(this.grounded)u===null||u<this.y-So?(this.grounded=!1,this.coyote=.13,this.vy=0):this.y+=(u-this.y)*Math.min(1,e*22);else if(this.coyote=Math.max(0,this.coyote-e),this.vy-=et.gravity*e,this.y+=this.vy*e,u!==null&&this.vy<=0&&this.y<=u){const p=this.vy<-6;this.y=u,this.vy=0,this.grounded=!0,p&&(this.stun=Math.max(this.stun,.08)),this.say({type:"land"})}if(Math.hypot(s,a)>.6&&i&&!this.working&&this.blow<=0){let f=(Math.atan2(t.x,t.z)-this.facing)%(Math.PI*2);f>Math.PI&&(f-=Math.PI*2),f<-Math.PI&&(f+=Math.PI*2),Math.hypot(t.x,t.z)>.1&&(this.facing+=f*Math.min(1,e*13))}this.y<2.3&&this.vy<0&&!this.grounded&&!this.sheltered&&this.catchEdge()||this.y<2&&!this.sheltered&&(u===null||u>this.y+sv)&&this.letGo()}moveAxis(e,t){if(e===0&&t===0)return;const i=this.x+e,r=this.z+t,s=si(i,r,this.wagonOn);if(this.ducked&&this.grounded&&(s===null||s<this.y-So)){e!==0?this.vx=0:this.vz=0;return}if(s!==null&&s>this.y+(this.grounded?So:.05)){const a=si(this.x,this.z,this.wagonOn),o=a!==null&&a>this.y+So;if(!this.grounded&&!o&&s-this.y<sv&&this.vy<4){this.y=s,this.vy=0,this.grounded=!0,this.vx*=.35,this.vz*=.35,this.x=i,this.z=r,this.say({type:"mantle"});return}if(!o&&s>this.y+So){e!==0?this.vx=0:this.vz=0;return}if(!this.grounded&&!o){e!==0?this.vx=0:this.vz=0;return}}this.x=i,this.z=r}catchEdge(){const e=si(un(this.x,-.7,.7),this.z,this.wagonOn)!==null,t=(e?.5:.28)*this.weather.harm;if(this.grip<=t||Math.abs(this.x)>(e?3:1.3))return!1;if(e)return this.hold(Math.sign(this.x)*.8,this.z,t);let i=0,r=w0;for(const s of St)if(!(s.kind==="burning"&&!this.wagonOn))for(const[a,o]of[[s.z0,.4],[s.z1,-.4]]){const l=Math.abs(a-this.z);l<r&&(r=l,i=a+o)}return i===0?!1:this.hold(un(this.x,-.7,.7),i,t)}hold(e,t,i){return this.x=e,this.z=t,this.y=si(e,t,this.wagonOn)??this.y,this.safe=1,this.vx=0,this.vy=0,this.vz=0,this.grounded=!0,this.grip-=i,this.stun=.5,this.say({type:"caught"}),!0}letGo(){this.falling||(this.falling=!0,this.grounded=!1,this.ducked=!1,this.working=!1,this.say({type:"slip"}))}passBeams(e,t){const i=this.speed*e;for(this.beamIn=99;this.nextBeam<this.beams.length&&this.s-this.beams[this.nextBeam].at>Ut.z1+20;)this.nextBeam+=1;for(let r=this.nextBeam;r<this.beams.length;r+=1){const s=this.s-this.beams[r].at,a=s-i;if(a>this.z)continue;if(a<=t&&s>this.z&&!this.falling){this.y+this.height>on&&!this.sheltered?(this.hurt(.34),this.ducked=!1,this.vz=5.5,this.vx=(this.x>=0?-1:1)*.8,this.vy=2,this.grounded=!1,this.say({type:"beamhit"})):this.ducked&&(this.dodged+=1,this.score+=40,this.say({type:"dodged"}));continue}if(s>this.z)continue;const o=(this.z-s)/Math.max(1,this.speed);if(o<this.beamIn&&(this.beamIn=o),o<2&&this.warnedBeam<r&&!this.sheltered){const l=this.warnedBeam<0||this.beams[r].at-this.beams[this.warnedBeam].at>12;this.warnedBeam=r,l&&this.say({type:"beamwarn"})}break}}burn(e){if(!this.wagonOn){this.flare=0,this.flareWarn=0;return}this.flare>0?(this.flare=Math.max(0,this.flare-e),this.z>Vn.z1-3.4&&this.safe<=0&&!this.ducked&&!this.falling&&(this.hurt(.26),this.vz=-6,this.vy=2.5,this.grounded=!1,this.say({type:"burnt"})),this.flare<=0&&(this.flareIn=3.6/Math.sqrt(this.weather.harm)+this.rand()*1.6)):this.flareWarn>0?(this.flareWarn-=e,this.flareWarn<=0&&(this.flareWarn=0,this.flare=1.3,this.say({type:"flare"}))):(this.flareIn-=e,this.flareIn<=0&&(this.flareWarn=1.1,this.say({type:"flarewarn"}))),this.z>Ut.z0&&this.grounded&&this.stun<=0&&this.safe<.6&&(this.hurt(.2),this.vz=-7,this.vy=3.5,this.grounded=!1,this.say({type:"burnt"}))}reachable(){if(this.falling||!this.grounded)return hh;if(this.inCab)return{kind:"coal"};for(let e=0;e<Qt.length;e+=1)if(this.lamps[e]<.72&&Math.hypot(this.x-Qt[e].x,this.z-Qt[e].z)<2.1)return{kind:"lamp",lamp:e};return this.wagonOn&&Math.hypot(this.x-zi.x,this.z-zi.z)<1.9&&this.z<Vn.z1?{kind:"lever"}:hh}labour(e,t){if(this.askedUse=t.use&&!this.usedLast,this.swing>0){const s=this.swing;this.swing=Math.max(0,this.swing-e);const a=et.swingTime*.42;if(s>a&&this.swing<=a){const o=this.pressure;this.pressure=Math.min(1,this.pressure+et.coal),this.coalFed+=1,this.score+=o<.97?10:0,this.say({type:"fed"}),this.pressure>=1&&this.valve<=0&&(this.valve=3,this.say({type:"valve"}))}}const i=this.reachable();if(i.kind===this.work.kind&&(i.kind!=="lamp"||this.work.kind==="lamp"&&this.work.lamp===i.lamp)||(this.effort=0),this.work=i,t.shovel&&this.swing<=0&&this.stun<=0&&this.inCab&&this.grounded&&(this.swing=et.swingTime,this.facing=Math.PI,this.say({type:"scoop"})),this.working=!1,this.filling=!1,i.kind==="coal"&&t.use&&this.swing<=0&&this.stun<=0&&this.lantern<1?(this.filling=!0,this.working=!0,this.facing=Math.PI,this.lantern=Math.min(1,this.lantern+e*.62),this.pressure=Math.max(.02,this.pressure-e*.045),this.effort=this.lantern,this.lantern>=1&&(this.everFilled=!0,this.effort=0,this.say({type:"filled"}))):i.kind==="coal"&&(this.effort=0),i.kind==="lamp"||i.kind==="lever"){const s=i.kind==="lamp"&&this.lantern<this.fireFor(i.lamp);if(t.use&&s&&this.askedUse&&this.say({type:"nofire"}),t.use&&!s&&!this.ducked&&this.stun<=0&&this.blow<=0){this.working=!0;const a=i.kind==="lamp"?Qt[i.lamp]:zi;this.facing=Math.atan2(a.x-this.x,a.z-this.z),this.effort+=e/(i.kind==="lamp"?et.lampTime:et.leverTime),this.effort>=1&&(this.effort=0,this.working=!1,i.kind==="lamp"?this.light(i.lamp):this.uncouple())}else this.effort=Math.max(0,this.effort-e*.12)}this.usedLast=t.use,this.falling||(this.grip=Math.min(1,this.grip+e*(this.inCab?.07:.006)))}fireFor(e){return et.lampFire*(1-this.lamps[e])}light(e){const t=this.lamps[e]<=0;this.lantern=Math.max(0,this.lantern-this.fireFor(e)),this.grip=Math.min(1,this.grip+et.lampWarmth*(1-this.lamps[e])),this.lamps[e]=1,this.relit+=1,this.score+=this.everLit[e]?t?120:50:300,this.everLit[e]=!0,this.say({type:"lit",lamp:e})}uncouple(){this.wagonOn=!1,this.cutAt=this.toBridge,this.score+=500+Math.round(this.toBridge*.2),this.say({type:"uncoupled"})}unfold(e){if(this.storm=rv(this.s,this.weather)*this.calm,this.oldDown&&(this.calm=Math.max(.45,this.calm-e*.08)),this.nextPart<fh.length&&this.s>=fh[this.nextPart].at&&(this.part=fh[this.nextPart].part,this.nextPart+=1,this.say({type:"part",part:this.part})),this.nextComing<this.schedule.length&&this.s>=this.schedule[this.nextComing].at){const t=this.schedule[this.nextComing];this.nextComing+=1,this.pack.summon(t),this.say({type:"coming",what:t})}!this.scattered&&this.toStation<260&&(this.scattered=!0,this.pack.wolves.length+this.pack.owls.length>0&&this.say({type:"packgone"}),this.pack.scatter())}carryFire(e){if(this.flash=Math.max(0,this.flash-e*1.8),this.falling)return;if(this.byWagon){const i=this.lantern;this.lantern=Math.min(1,this.lantern+e*.24),i<1&&this.lantern>=1&&this.say({type:"filled"});return}if(this.sheltered)return;const t=this.ducked?0:.0022*(1+this.storm)+this.gust*.045;this.lantern=Math.max(0,this.lantern-t*e)}fight(e,t){const i=this.blow;if(this.blow=Math.max(0,this.blow-e),t.shovel&&!this.inCab&&this.blow<=0&&i<=0&&this.stun<=0&&!this.falling&&!this.ducked&&!this.working){this.blow=et.blowTime,this.met.clear();const r=this.pack.nearest(this.x,this.y,this.z,4.6);r&&(this.facing=Math.atan2(r.x-this.x,r.z-this.z)),this.say({type:"swing"})}this.blow>0&&this.blow<=et.blowFrom&&this.blow>=et.blowTo&&this.tally(this.pack.strike(this.x,this.y,this.z,this.facing,this.met)),t.flash&&!this.falling&&this.stun<=0&&(this.lantern>=et.flashFire&&this.flash<=.3?(this.lantern-=et.flashFire,this.flash=1,this.say({type:"flash"}),this.tally(this.pack.dazzle(this.x,this.y,this.z,et.flashReach))):this.lantern<et.flashFire&&this.say({type:"noflash"}))}tally(e){for(const t of e)t.kind==="owl"?(this.owlsDown+=1,this.score+=90,this.lantern=Math.min(1,this.lantern+(this.flash>.9?0:t.carried?.4:.2))):t.kind==="wolf"?(this.wolvesDown+=1,this.score+=120):t.kind==="old"?this.score+=100:(this.oldDown=!0,this.wolvesDown+=1,this.score+=800,this.pack.scatter()),this.say({type:"struck",blow:t})}bitten(e,t){this.safe>0||(this.hurt(e?.28:.2),this.vz=t,this.vy=2.4,this.grounded=!1,this.say({type:"bitten"}))}robbed(){this.safe>0||(this.hurt(.08),this.lantern=Math.max(0,this.lantern-.32),this.say({type:"robbed"}))}cleared(){this.score+=60,this.say({type:"cleared"})}slipped(){this.dodged+=1,this.score+=40,this.say({type:"dodged"})}smother(e,t){this.dimLamp(e,t)}sound(e,t,i,r){this.say({type:e,x:t,y:i,z:r})}burningCoal(e){if(this.inRed&&this.toStation>300&&(this.saidRed||(this.saidRed=!0,this.say({type:"red"})),this.coalIn-=e,this.coalIn<=0&&this.coals.length<6)){this.coalIn=1.5+this.rand()*1.1;const t=St[0].z0+1+this.rand()*(St[3].z1-St[0].z0-2),i=(this.rand()-.5)*2,r=si(i,t,!0);r!==null&&Qt.every(s=>Math.abs(s.z-t)>2)&&(this.coals.push({x:i,y:r,z:t,age:0,hit:!1}),this.say({type:"coalfall",x:i,y:r,z:t}))}for(const t of this.coals)t.age+=e,!(t.age<yi.fall||t.hit)&&(this.grounded&&this.safe<=0&&!this.falling&&Math.hypot(t.x-this.x,t.z-this.z)<yi.reach&&(t.hit=!0,t.age=Math.max(t.age,yi.fall+yi.burn-.6),this.hurt(.1),this.stun=.2,this.vy=3.4,this.grounded=!1,this.say({type:"singed"})),this.tally(this.pack.burnAt(t.x,t.z,yi.reach)));this.coals=this.coals.filter(t=>t.age<yi.fall+yi.burn)}judge(){if(this.grip<=0&&!this.falling&&(this.vx=this.x>=0?4:-4,this.vy=3,this.letGo()),this.falling){this.fallFor>1.05&&(this.ending=this.grip<=0?"grip":"fell");return}if(this.pressure<=0){this.ending="pressure";return}if(this.wagonOn&&this.s>=hi){this.ending="bridge";return}(this.toStation<=.6||this.toStation<6&&this.speed<.7)&&(this.lit===Qt.length?(this.score+=Math.round((1e3+this.grip*300+this.lamps.reduce((e,t)=>e+t,0)*100)*this.weather.bonus),this.progress=1,this.ending="arrived"):this.ending="dark")}}const Da="#f6ecd9",r3="#b9c4d8",s3="rgba(8, 13, 24, 0.72)",Xo="#ffb24a",ws="#ff7a4a",a3="#a9b7cf",Yo="#8fe0ff",w1="ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif",E1=`600 12px ${w1}`,o3=`800 20px ${w1}`,aa=-10.6,bn=new $;function l3(n){const e=n.getContext("2d");e&&e.clearRect(0,0,n.width,n.height)}function u3(n){const{width:e,inset:t,free:i}=n,r=(n.objective?n.objective.right:t.left)+20;let s=e-t.right-20;for(const l of[n.pause,n.counters])l&&l.top+l.bottom<n.height&&l.left>r&&(s=Math.min(s,l.left-16));if(n.shape!=="upright"&&s-r>=240){const l=Math.min(s-r,430);return{l:s-l,t:t.top+12,r:s,b:t.top+64}}const a=n.shape==="upright"?12:16,o=Math.min(i.right-i.left-a*2,430);return{l:i.left+a,t:i.top+8,r:i.left+a+o,b:i.top+60}}function rp(n,e){n.fillStyle=s3,n.beginPath(),n.roundRect(e.l,e.t,e.r-e.l,e.b-e.t,8),n.fill()}const ov=n=>n>=1e3?`${(n/1e3).toFixed(1)} km`:`${Math.ceil(n/10)*10} m`;function lv(n,e,t,i){n.beginPath(),n.moveTo(e,t-i),n.quadraticCurveTo(e+i*.85,t,e,t+i*.55),n.quadraticCurveTo(e-i*.85,t,e,t-i),n.fill()}function c3(n,e,t){const{sim:i}=t;rp(n,e);const r=e.l+12,s=e.r-12,a=e.t+19,o=la-aa,l=m=>s-(m-aa)/o*(s-r),u=(m,g,M,x)=>n.fillRect(l(g),M,l(m)-l(g),x);n.fillStyle="#8f9db6",u(aa,-.5,a+1,7),u(.6,St[0].z0-1.2,a-1,9),n.fillRect(l(-7.6),a-5,3,7),n.fillStyle=i.pressure<.25?ws:Xo,u(-.4,2.6,a+8-9*i.pressure,9*i.pressure);for(const m of St){if(m.kind==="burning"&&!i.wagonOn)continue;n.fillStyle=m.kind==="burning"?ws:"#5d6b86";const g=m.kind==="timber"?3:m.kind==="tank"?1:0;u(m.z0,m.z1,a-1+g,9-g)}i.wagonOn&&(n.fillStyle="#ffd08a",lv(n,l((St[6].z0+St[6].z1)/2),a-3,6)),Qt.forEach((m,g)=>{const M=l(m.z),x=i.lamps[g];x>0?(n.fillStyle=x<.3?ws:Xo,lv(n,M,a-6,4+x*4)):(n.strokeStyle=a3,n.lineWidth=1.5,n.beginPath(),n.arc(M,a-8,3.6,0,Math.PI*2),n.moveTo(M-4,a-4),n.lineTo(M+4,a-12),n.stroke())}),n.fillStyle="#ff5b45";for(const m of t.beams){const g=i.s-m.at;g>aa&&g<la&&n.fillRect(l(g)-1,a-11,2.5,20)}n.fillStyle=Yo;for(const m of i.pack.wolves){if(m.state==="flung")continue;const g=l(Math.max(aa,Math.min(la,m.z))),M=m.state==="chase"?a+13:a,x=m.old?1.6:1;n.beginPath(),n.moveTo(g-5*x,M-7*x),n.lineTo(g-1.5*x,M-3*x),n.lineTo(g+1.5*x,M-3*x),n.lineTo(g+5*x,M-7*x),n.lineTo(g+3.5*x,M+2),n.lineTo(g-3.5*x,M+2),n.closePath(),n.fill()}n.strokeStyle=Yo,n.lineWidth=2;for(const m of i.pack.owls){if(m.state==="flung"||m.z<aa||m.z>la)continue;const g=l(m.z);n.beginPath(),n.moveTo(g-6,a-14),n.quadraticCurveTo(g-3,a-17,g,a-12),n.quadraticCurveTo(g+3,a-17,g+6,a-14),n.stroke()}const d=l(Math.min(la,i.z));n.fillStyle=Da,n.beginPath(),n.moveTo(d,a+1),n.lineTo(d-5,a+13),n.lineTo(d+5,a+13),n.closePath(),n.fill();const p=e.b-11;n.font=E1,n.textBaseline="middle",n.textAlign="right",n.fillStyle=i.wagonOn&&i.toBridge<900?"#ffb199":Da,n.fillText(i.toBridge>0?`Bridge ${ov(i.toBridge)}`:`Station ${ov(i.toStation)}`,s,p);const f=s-104;n.fillStyle="rgba(255, 255, 255, 0.2)",n.fillRect(r,p-1.5,f-r,3),n.fillStyle=Da,n.fillRect(r,p-1.5,(f-r)*Math.min(1,i.s/jn),3),n.strokeStyle=i.wagonOn?ws:r3,n.lineWidth=2,n.beginPath(),n.arc(r+(f-r)*(hi/jn),p+4,5,Math.PI,0),n.stroke()}function f3(n,e,t){const i=n.getContext("2d");if(!i)return;const{sim:r,camera:s}=t,a=n.width,o=n.height;i.clearRect(0,0,a,o);const l=Math.max(0,.45-r.grip)/.45,u=Math.min(.6,l*.35+(t.reducedMotion?0:t.hurt*.4)),d=i.createRadialGradient(a/2,o/2,Math.min(a,o)*.4,a/2,o/2,Math.hypot(a,o)*.56);d.addColorStop(0,"rgba(4, 7, 14, 0)"),d.addColorStop(1,`rgba(${Math.round(4+u*220)}, ${Math.round(7+u*20)}, 14, ${(.42+u*.4).toFixed(3)})`),i.fillStyle=d,i.fillRect(0,0,a,o);const p=u3(e);c3(i,p,t);const f=e.free,m={l:f.left+14,t:Math.max(f.top,p.b)+10,r:f.right-14,b:f.bottom-8};if(m.b-m.t<44||m.r-m.l<120)return;const g=[],M=P=>P.l>=m.l&&P.r<=m.r&&P.t>=m.t&&P.b<=m.b&&g.every(k=>P.r<k.l||P.l>k.r||P.b<k.t||P.t>k.b),x=r.beamIn<1.9&&!r.sheltered&&r.y+et.standing>on,c=(r.flareWarn>0||r.flare>0)&&r.z>Vn.z1-5,v=(r.gustWarn>0||r.gust>.15)&&!r.sheltered,h=r.pack.wolves.find(P=>(P.state==="crouch"||P.state==="spring"&&!P.spent)&&Math.abs(P.z-r.z)<7),_=r.pack.owls.find(P=>P.state==="dive"&&!P.met);let E="",T=-1,y=Da;if(x?(E="Duck: low beam",y="#ff9d8c",T=r.beamIn/1.9):_?(E="Duck or strike: owl",y=Yo,T=1-_.t/Yn.dive):c?(E="Duck: fire",y="#ffb27a",r.flareWarn>0&&(T=r.flareWarn/1.1)):h?(E="Strike or jump: wolf",y=Yo,T=h.state==="crouch"?1-h.t/r.weather.crouch:0):v&&(s.getWorldDirection(bn),E=r.gustSide*(bn.z<0?1:-1)>0?"Gust: hold left":"Gust: hold right",y="#cfe0ff"),E){i.font=o3;const P=i.measureText(E).width+28;bn.set(t.player.x,t.player.y+2.5,t.player.z).project(s);const k=Math.max(m.l+P/2,Math.min(m.r-P/2,a/2+(bn.z<1?bn.x:0)*(a/2))),N=Math.max(m.t+20,Math.min(m.t+20+(m.b-m.t)*.3,o/2-bn.y*(o/2))),V={l:k-P/2,t:N-18,r:k+P/2,b:N+18};rp(i,V),i.fillStyle=y,T>=0&&i.fillRect(V.l+8,V.b-5,(P-16)*Math.max(0,Math.min(1,T)),2.5),i.textAlign="center",i.textBaseline="middle",i.fillText(E,k,N),g.push({l:V.l-6,t:V.t-6,r:V.r+6,b:V.b+6})}const S=[];Qt.map((P,k)=>({i:k,away:Math.abs(P.z-r.z)+(r.lamps[k]<=0?0:200)})).filter(({i:P})=>r.lamps[P]<.3&&!r.pack.wolves.some(k=>k.state==="smother"&&k.lamp===P)).sort((P,k)=>P.away-k.away).slice(0,1).forEach(({i:P})=>{const k=Qt[P];r.lamps[P]<=0?S.push({x:k.x,y:k.y+1.75,z:k.z,color:Xo,name:"Lamp"}):S.push({x:k.x,y:k.y+1.75,z:k.z,color:ws,name:"Lamp low"})}),r.pack.wolves.filter(P=>P.state==="smother"||P.old&&P.state!=="flung"&&P.state!=="chase").slice(0,2).forEach(P=>{S.push({x:P.x,y:P.y+(P.old?2.3:1.7),z:P.z,color:Yo,name:P.state==="smother"?"Lamp under attack":"Old Rime"})}),r.wagonOn&&S.push({x:-.55,y:5.7,z:Vn.z1-.3,color:ws,name:"Coupling"}),r.pressure<.4?S.push({x:0,y:4.2,z:2.2,color:r.pressure<.25?ws:Da,name:"Coal"}):r.lantern<et.lampFire&&r.lit<Qt.length&&!r.inCab&&S.push({x:0,y:4.2,z:2.2,color:Xo,name:"Fire"}),i.font=E1,i.textAlign="center",i.textBaseline="middle";const A=Math.tan(s.fov*Math.PI/360),I=S.map(P=>{bn.set(P.x,P.y,P.z).applyMatrix4(s.matrixWorldInverse);const k=-bn.z,N=Math.max(.1,k)*A;return{marker:P,depth:k,sx:a/2+bn.x/(N*s.aspect)*(a/2),sy:o/2-bn.y/N*(o/2),right:bn.x>0,away:Math.abs(P.z-r.z)}}).sort((P,k)=>P.away-k.away);for(const{marker:P,depth:k,sx:N,sy:V,right:O,away:D}of I){if(D<3.2)continue;const W=`${P.name} ${Math.round(D)} m`,F=i.measureText(W).width/2+8;let R=Math.max(m.l+F,Math.min(m.r-F,N)),U=Math.max(m.t+10,Math.min(m.b-26,V));const re=k<.5;re&&(R=O?m.r-F:m.l+F,U=m.t+(m.b-m.t)*.62);let pe=null;for(let Z=0;Z<16&&!pe;Z+=1)for(const z of Z===0?[1]:[-1,1]){const K=U+z*Z*12,Q={l:R-F,t:K-9,r:R+F,b:K+25};if(M(Q)){pe=Q,U=K;break}}if(pe){if(g.push(pe),i.fillStyle=P.color,i.beginPath(),re){const Z=O?1:-1;i.moveTo(R+9*Z,U),i.lineTo(R-5*Z,U-7),i.lineTo(R-5*Z,U+7)}else i.moveTo(R,U+7),i.lineTo(R-7,U-5),i.lineTo(R+7,U-5);i.closePath(),i.fill(),rp(i,{l:R-F,t:U+9,r:R+F,b:U+25}),i.fillStyle=Da,i.fillText(W,R,U+17.5)}}if((r.work.kind==="lamp"||r.work.kind==="lever"||r.filling)&&r.effort>0){const P=r.work.kind==="lamp"?Qt[r.work.lamp]:null;if(r.filling?bn.set(0,3.7,1.6).project(s):bn.set(P?P.x:-.5,5.75,P?P.z:Vn.z1-.4).project(s),bn.z<1){const k=Math.max(m.l+24,Math.min(m.r-24,a/2+bn.x*(a/2))),N=Math.max(m.t+24,Math.min(m.b-24,o/2-bn.y*(o/2)));i.lineWidth=6,i.lineCap="round",i.strokeStyle="rgba(8, 13, 24, 0.8)",i.beginPath(),i.arc(k,N,19,0,Math.PI*2),i.stroke(),i.strokeStyle=Xo,i.beginPath(),i.arc(k,N,19,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,r.effort)),i.stroke()}}}const h3=`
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
}`,d3=`
varying vec4 vColor;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  gl_FragColor = vec4(vColor.rgb * a * a * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,p3=`
varying vec4 vColor;
void main() {
  vec2 p = (gl_PointCoord - 0.5) * 2.0;
  float d = length(p);
  float ragged = 0.12 * sin(p.x * 7.0 + vColor.r * 40.0) * sin(p.y * 6.0);
  float a = smoothstep(1.0, 0.1, d + ragged);
  gl_FragColor = vec4(vColor.rgb, a * vColor.a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,wo=17;class uv{constructor(e,t){this.count=0,this.geometry=new Dt,this.uniforms={uScale:{value:600},uFog:{value:.006}},this.capacity=e,this.data=new Float32Array(e*wo),this.positions=new Float32Array(e*3),this.colors=new Float32Array(e*4),this.sizes=new Float32Array(e),this.place=new Yt(this.positions,3).setUsage(Ff),this.tint=new Yt(this.colors,4).setUsage(Ff),this.width=new Yt(this.sizes,1).setUsage(Ff),this.geometry.setAttribute("position",this.place),this.geometry.setAttribute("aColor",this.tint),this.geometry.setAttribute("aSize",this.width);const i=new gn({vertexShader:h3,fragmentShader:t==="glow"?d3:p3,uniforms:this.uniforms,blending:t==="glow"?Bn:Pa,depthWrite:!1,transparent:!0});this.points=new dw(this.geometry,i),this.points.frustumCulled=!1,this.points.renderOrder=t==="glow"?6:5,this.geometry.setDrawRange(0,0)}emit(e){if(this.count>=this.capacity)return;const t=this.count*wo,i=this.data;i[t]=e.x,i[t+1]=e.y,i[t+2]=e.z,i[t+3]=e.vx,i[t+4]=e.vy,i[t+5]=e.vz,i[t+6]=e.life,i[t+7]=e.life,i[t+8]=e.size,i[t+9]=e.r,i[t+10]=e.g,i[t+11]=e.b,i[t+12]=e.lift??0,i[t+13]=e.drag??0,i[t+14]=e.alpha??1,i[t+15]=e.grow??0,this.count+=1}burst(e,t,i,r,s,a,o,l,u,d,p=0,f=1){for(let m=0;m<r;m+=1){const g=Math.random()*Math.PI*2,M=Math.random()*2-1,x=Math.sqrt(1-M*M),c=s*(.35+Math.random()*.65);this.emit({x:e,y:t,z:i,vx:Math.cos(g)*x*c,vy:M*c*.6+s*.25,vz:Math.sin(g)*x*c,life:a*(.5+Math.random()*.5),size:o*(.6+Math.random()*.8),r:l,g:u,b:d,lift:p,drag:1.6,alpha:f})}}clear(){this.count=0,this.geometry.setDrawRange(0,0)}update(e,t,i,r){const s=this.data;let a=0;for(;a<this.count;){const o=a*wo;if(s[o+6]-=e,s[o+6]<=0){this.count-=1;const d=this.count*wo;if(d!==o)for(let p=0;p<wo;p+=1)s[o+p]=s[d+p];continue}const l=Math.max(0,1-s[o+13]*e);s[o+3]*=l,s[o+4]=s[o+4]*l+s[o+12]*e,s[o+5]*=l,s[o]+=s[o+3]*e,s[o+1]+=s[o+4]*e,s[o+2]+=s[o+5]*e,s[o+8]+=s[o+15]*e;const u=s[o+6]/s[o+7];this.positions[a*3]=s[o],this.positions[a*3+1]=s[o+1],this.positions[a*3+2]=s[o+2],this.colors[a*4]=s[o+9],this.colors[a*4+1]=s[o+10],this.colors[a*4+2]=s[o+11],this.colors[a*4+3]=Math.min(1,u*2)*Math.min(1,(1-u)*8)*s[o+14],this.sizes[a]=s[o+8],a+=1}this.geometry.setDrawRange(0,this.count),this.place.needsUpdate=!0,this.tint.needsUpdate=!0,this.width.needsUpdate=!0,this.uniforms.uScale.value=t/(2*Math.tan(i*Math.PI/360)),this.uniforms.uFog.value=r}}function m3(n,e,t,i){const r=new wt,s=sf(n),a=(M,x)=>new or({color:M,transparent:!0,opacity:x,blending:Bn,depthWrite:!1,side:li,fog:!1}),o=a(12572927,0),l=new ht(new Vo(.95,2.15,26,1,Math.PI/2-.75,1.5).rotateX(Math.PI/2),o);l.renderOrder=8;const u=a(16756816,0),d=new ht(new Vo(.86,1,48).rotateX(-Math.PI/2),u);d.renderOrder=8;const p=new ml(new Wa({map:s,color:16760944,blending:Bn,depthWrite:!1,transparent:!0,opacity:0,fog:!1}));p.renderOrder=8;const f=new Sa(16760944,0,24,1.5);r.add(l,d,p,f);let m=0;const g=[0,1,2,3,4,5].map(M=>{const x=new wt,c=new en({map:e.coal.map,bumpMap:e.coal.bumpMap,bumpScale:3,color:3149834,emissive:16734744,emissiveIntensity:4,roughness:1}),v=new ht(new El(.17,0),c);v.castShadow=!0,v.rotation.set(M,M*2,0);const h=new or({map:s,color:16738848,transparent:!0,opacity:0,blending:Bn,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),_=new ht(new Vi(2.6,2.6).rotateX(-Math.PI/2),h),E=a(16742970,0),T=new ht(new Vo(yi.reach-.08,yi.reach,28).rotateX(-Math.PI/2),E);return T.position.y=.1,_.position.y=.09,x.add(v,_,T),x.visible=!1,r.add(x),{holder:x,lump:v,coat:c,patchMaterial:h,ring:T,ringMaterial:E}});return{group:r,pulse(M,x,c,v,h){h*(n.reducedMotion?.35:1)<m||(f.position.set(M,x,c),f.color.setHex(v),m=h*(n.reducedMotion?.35:1))},update(M,x,c){m=Math.max(0,m-m*M*6-M*4),f.intensity=m;const v=c.blow>0?1-c.blow/et.blowTime:0;if(l.visible=v>.08,l.visible&&(l.position.set(c.x,c.y+.95,c.z),l.rotation.set(.1,c.facing+1.1-v*2.3,.12),o.opacity=Math.sin(Math.min(1,v*1.15)*Math.PI)*.42),d.visible=c.flash>0,p.visible=c.flash>0,c.flash>0){const h=1-c.flash,_=.6+(1-(1-h)*(1-h))*et.flashReach;d.position.set(c.x,c.y+.5,c.z),d.scale.set(_,1,_),u.opacity=c.flash*.75,p.position.set(c.x,c.y+1.8,c.z),p.scale.setScalar(n.reducedMotion?2.5:3+h*5),p.material.opacity=c.flash*c.flash*(n.reducedMotion?.3:.85)}g.forEach((h,_)=>{const E=c.coals[_];if(h.holder.visible=E!==void 0,!E)return;h.holder.position.set(E.x,E.y,E.z);const T=Math.max(0,1-E.age/yi.fall),y=Math.max(0,Math.min(1,yi.fall+yi.burn-E.age));h.lump.position.set(0,.1+T*9,-T*12),h.lump.scale.setScalar(y),h.ring.scale.setScalar(1+T*1.2),h.ringMaterial.opacity=T>0?.8:.22*y;const S=.8+Math.sin(x*19+_*3)*.2;h.patchMaterial.opacity=T>0?(1-T)*.2:.75*S*y,h.coat.emissiveIntensity=4*S,T>0?t.emit({x:E.x,y:E.y+.1+T*9,z:E.z-T*12,vx:0,vy:.5,vz:1,life:.35,size:.22,r:2.4,g:.8,b:.15}):Math.random()<M*38&&t.emit({x:E.x+(Math.random()-.5)*.7,y:E.y+.1,z:E.z+(Math.random()-.5)*.7,vx:0,vy:1.3+Math.random(),vz:1.6,life:.4+Math.random()*.25,size:.42*y,grow:-.6,r:.95,g:.28,b:.04}),T<=0&&Math.random()<M*5&&i.emit({x:E.x,y:E.y+.6,z:E.z,vx:0,vy:1.4,vz:3,life:1,size:.3,grow:1,r:.2,g:.14,b:.14,alpha:.3})})}}}const wa=new Ye(1713984),T1=new $(-.52,.6,-.61).normalize(),g3=`
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
  gl_Position = p.xyww;
}`,v3=`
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
}`,_3=`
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
}`,x3=`
uniform float uAmount;
varying float vAlpha;
void main() {
  gl_FragColor = vec4(vec3(0.72, 0.82, 1.0) * vAlpha * uAmount, 1.0);
  #include <colorspace_fragment>
}`;function y3(n){const e=new wt,t={uTime:{value:0},uFogColor:{value:wa.clone()},uMoon:{value:T1.clone()},uStorm:{value:0}},i=new ht(new xt(10,48,24),new gn({vertexShader:g3,fragmentShader:v3,uniforms:t,side:Cn,depthWrite:!1}));i.frustumCulled=!1,i.renderOrder=-10,e.add(i);const r=new wt,s=(g,M,x,c,v)=>{const _=[],E=[],T=[];for(let A=0;A<=180;A+=1){const I=A/180*Math.PI*2,P=Math.cos(I)*x,k=Math.sin(I)*x,N=M*(.25+.85*di(P+v,k+v)+.3*di(P*4+v,k*4));for(let V=0;V<=5;V+=1){const O=V/5,D=g*(1-(1-O)*.12)+(di(A*.7+V*3,v+V)-.5)*g*.05;_.push(Math.sin(I)*D,-26+(N+26)*O,-Math.cos(I)*D);const W=.55+.45*di(A*.45+V*1.7,v+V*2.3),F=(.35+.65*O)*W*c;E.push(wa.r+F*.06,wa.g+F*.085,wa.b+F*.13)}}for(let A=0;A<180;A+=1)for(let I=0;I<5;I+=1){const P=A*6+I;T.push(P,P+5+1,P+1,P+1,P+5+1,P+5+2)}const S=new Dt;S.setAttribute("position",new Qe(_,3)),S.setAttribute("color",new Qe(E,3)),S.setIndex(T);const C=new ht(S,new or({vertexColors:!0,fog:!1,side:li}));C.frustumCulled=!1,r.add(C)};s(1150,250,5,.6,21),s(860,135,7,1.1,48),e.add(r);const a=n.quality==="low"?1800:n.quality==="medium"?4500:8e3,o=sr(9),l=new Float32Array(a*6),u=new Float32Array(a*2),d=new Float32Array(a*2);for(let g=0;g<a;g+=1){const M=o(),x=o(),c=o(),v=o();for(let h=0;h<2;h+=1)l.set([M,x,c],(g*2+h)*3),u[g*2+h]=h,d[g*2+h]=v}const p={uShift:{value:new $},uSpeed:{value:new $},uCentre:{value:new $},uBox:{value:new $(46,26,70)},uAmount:{value:.75}},f=new Dt;f.setAttribute("position",new Yt(l,3)),f.setAttribute("aTail",new Yt(u,1)),f.setAttribute("aSeed",new Yt(d,1));const m=new n1(f,new gn({vertexShader:_3,fragmentShader:x3,uniforms:p,transparent:!0,depthWrite:!1,blending:Bn}));return m.frustumCulled=!1,m.renderOrder=7,e.add(m),{group:e,update(g,M,x,c,v,h){t.uStorm.value=Math.min(.92,h),t.uTime.value=M,r.position.set(x.position.x,0,x.position.z),p.uSpeed.value.set(v,-2.6,c),p.uShift.value.addScaledVector(p.uSpeed.value,g),p.uCentre.value.copy(x.position),p.uAmount.value+=((Math.abs(v)>4?1.5:.75)+h*1.1-p.uAmount.value)*Math.min(1,g*2)}}}const dh=.15;function M3(n,e){const t=new wt,i=new wt;t.add(i);const r=sf(n),s=sr(404),a=[],o=new or({map:r,color:16751176,transparent:!0,opacity:.2,blending:Bn,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});let l=0;const u=new Lt,d=(Y,ne,ae=28)=>new ft(Y,Y,ne,ae).rotateX(Math.PI/2);u.add(e.iron,d(1.02,8.6),0,2.55,-4.3),u.add(e.iron,d(1.1,1.5),0,2.55,-9),u.add(e.iron,new xt(1.1,24,10,0,Math.PI*2,0,Math.PI/2).rotateX(-Math.PI/2),0,2.55,-9.74,0,0,0,1,1,.28),u.add(e.brass,new zn(.3,.04,8,24),0,2.55,-10.02),u.bar(e.brass,.03,-.28,2.55,-10.06,.28,2.55,-10.06).bar(e.brass,.03,0,2.27,-10.06,0,2.83,-10.06);for(const Y of[-7.6,-5.6,-3.6,-1.7])u.add(e.brass,new zn(1.035,.035,6,36),0,2.55,Y);u.add(e.iron,new ft(.3,.36,1.1,20),0,4,-8.9),u.add(e.iron,new ft(.62,.32,.6,20),0,4.8,-8.9),u.add(e.brass,new zn(.62,.05,8,28).rotateX(Math.PI/2),0,5.1,-8.9),u.add(e.brass,new xt(.46,20,12),0,3.72,-5,0,0,0,1,.95,1),u.add(e.brass,new ft(.46,.52,.4,20),0,3.5,-5),u.add(e.iron,new xt(.4,18,10),0,3.65,-6.8),u.bar(e.brass,.05,.25,3.5,-2.4,.25,4.05,-2.4,8).bar(e.brass,.05,-.2,3.5,-2.4,-.2,3.95,-2.4,8);for(const Y of[-1,1]){u.box(e.red,.5,.1,9.4,Y*1.2,1.95,-4.9),u.box(e.brass,.03,.05,9.4,Y*1.46,1.93,-4.9),u.bar(e.brass,.028,Y*1.1,3.05,-9.3,Y*1.1,3.05,-.5),u.bar(e.steel,.06,Y*.9,3.3,-8.6,Y*1.05,2.9,-3),u.add(e.iron,d(.36,1.3,18),Y*1.3,.95,-8.1),u.add(e.brass,d(.38,.08,18),Y*1.3,.95,-8.75),u.box(e.red,.12,.5,9.8,Y*.62,1.2,-4.8);for(let ne=0;ne<4;ne+=1)u.box(e.iron,.1,.5,.1,Y*1.2,1.7,-8.5+ne*2.4)}u.box(e.red,2.7,.4,.2,0,1.15,-10.3);const p=new ft(1.5,1.7,1.1,3,1,!1,Math.PI).toNonIndexed();u.add(e.iron,p,0,.72,-10.6,0,0,0,1,1,.75),u.add(e.brass,d(.26,.4,20),0,3.95,-9.85),u.box(e.iron,2.7,.12,3.1,0,Ia-.07,1.8),u.box(e.iron,1.9,1.75,.3,0,2.42,1);for(const Y of[-1,1])u.box(e.green,.1,1.15,2.6,Y*1.42,2.12,1.6),u.box(e.brass,.14,.06,2.6,Y*1.42,2.72,1.6),u.bar(e.green,.05,Y*1.4,2.7,.45,Y*1.4,4.02,.45),u.box(e.wood,.4,.08,.5,Y*1.15,2.1,1.35),u.add(e.brass,d(.13,.08,16),Y*.45,3.08,1.19);u.add(e.brass,d(.17,.08,18),0,3.1,1.19),u.bar(e.brass,.025,-.8,2.75,1.2,.8,2.75,1.2).bar(e.steel,.03,.62,2.7,1.2,.72,2.3,1.5).bar(e.red,.05,.72,2.3,1.5,.74,2.2,1.56),u.add(e.iron,new zn(.42,.06,8,24),0,2.12,1.17);const f=Lc-3.5;for(const Y of[-1,1])u.box(e.green,.1,1.9,f,Y*1.42,2.15,3.5+f/2),u.box(e.brass,.13,.05,f,Y*1.42,3.11,3.5+f/2);u.box(e.green,2.9,1.7,.1,0,2.05,Lc-.05),u.box(e.iron,2.6,.3,6.6,0,1.1,6.4),u.box(e.iron,2.2,.12,.7,0,Ia-.06,3.4);const m=new El(.2,0);for(let Y=0;Y<150;Y+=1){const ne=(s()-.5)*2.5,ae=4.1+s()*5.3,ge=si(ne*.9,ae,!0)??ip,_e=.6+s()*.9;u.add(e.coal,m,ne,ge-.1-s()*.06,ae,s()*6,s()*6,0,_e,_e*.7,_e)}const g=new Vi(2.75,6,10,20).rotateX(-Math.PI/2),M=g.getAttribute("position");for(let Y=0;Y<M.count;Y+=1){const ne=M.getZ(Y)+6.6;M.setXYZ(Y,M.getX(Y),(si(0,Math.min(9.5,ne),!0)??ip)-.05-s()*.07,ne)}g.computeVertexNormals(),u.add(e.coal,g);const x={mail:wu(n,"#5c1a16","#d9a441","NIGHT MAIL","few",1),dining:wu(n,"#17382f","#d9b25e","THE EMBERLINE","many",2),timber:null,sleeper:wu(n,"#1b2c4a","#c9b070","PLATEAU SLEEPER","many",3),tank:null,guard:wu(n,"#6a2419","#d9a441","GUARD","few",4),burning:null},c=(Y,ne,ae)=>{const ge=Y.x1-Y.x0,_e=Y.z1-Y.z0;u.box(ae,ge-.08,Y.top-ne-.05,_e-.08,(Y.x0+Y.x1)/2,(Y.top+ne)/2-.03,(Y.z0+Y.z1)/2,.9),u.box(e.roof,ge+.06,.07,_e+.06,(Y.x0+Y.x1)/2,Y.top-.035,(Y.z0+Y.z1)/2,3)},v=(Y,ne,ae)=>{const ge=new Vi(2,ae-ne,14,12).rotateX(-Math.PI/2),_e=ge.getAttribute("position"),Ie=ge.getAttribute("uv");for(let Ne=0;Ne<_e.count;Ne+=1){const Ae=_e.getX(Ne),Ue=_e.getZ(Ne)+(ne+ae)/2,Ze=Ae*(Y+.12),Xe=Math.abs(Ae)>.93?-.2:0;_e.setXYZ(Ne,Ze,Pt-.14*Ae*Ae+Xe,Ue),Ie.setXY(Ne,Ze/3.2+ne*.13,Ue/3.2)}return ge.computeVertexNormals(),ge},h=(Y,ne)=>{const ae=(Y+ne)/2;u.box(e.iron,2.3,.32,ne-Y-.3,0,1.28,ae),u.box(e.iron,1.5,.5,2.6,0,.9,ae);for(const ge of[Y+2.2,ne-2.2])u.box(e.iron,.12,.4,2.6,-.95,.72,ge),u.box(e.iron,.12,.4,2.6,.95,.72,ge);for(const ge of[-.75,.75])u.bar(e.steel,.07,ge,1.25,Y-.45,ge,1.25,Y+.1,8),u.add(e.steel,new ft(.2,.2,.06,16).rotateX(Math.PI/2),ge,1.25,Y-.5),u.bar(e.steel,.07,ge,1.25,ne-.1,ge,1.25,ne+.45,8),u.add(e.steel,new ft(.2,.2,.06,16).rotateX(Math.PI/2),ge,1.25,ne+.5)};for(const Y of St){if(Y.kind==="burning")continue;const ne=(Y.z0+Y.z1)/2;h(Y.z0,Y.z1),u.bar(e.iron,.09,0,1.15,Y.z0-1.2,0,1.15,Y.z0+.1);const ae=x[Y.kind];if(ae){const ge=new en({map:ae.map,bumpMap:ae.bump,bumpScale:1.6,emissiveMap:ae.glow,emissive:16777215,emissiveIntensity:1.5,roughness:.42,metalness:.15});for(const Ie of[-1,1]){const Ne=new ht(new Vi(An,2.35),ge);Ne.position.set(Ie*Y.half,2.55,ne),Ne.rotation.y=Ie*Math.PI/2,Ne.castShadow=!0,Ne.receiveShadow=!0,t.add(Ne);const Ae=new ht(new Vi(1,1),o);Ae.position.set(Ie*5.1,-.05,ne),Ae.scale.set(7.6,An*1.25,1),Ae.rotation.set(-Math.PI/2,0,0),a.push(Ae)}const _e=Y.kind==="guard"||Y.kind==="mail"?e.red:e.darkWood;u.box(_e,Y.half*2,2.35,.1,0,2.55,Y.z0+.05).box(_e,Y.half*2,2.35,.1,0,2.55,Y.z1-.05),u.box(e.iron,.8,1.7,.06,0,2.3,Y.z0-.02).box(e.iron,.8,1.7,.06,0,2.3,Y.z1+.02),u.add(e.roof,v(Y.half,Y.z0-.05,Y.z1+.05)),u.box(e.darkWood,Y.half*2,.14,An,0,Pt-.2,ne);for(const Ie of[-1,1])u.box(e.brass,.05,.06,An,Ie*(Y.half+.12),Pt-.33,ne);for(const Ie of[.75,1.15])u.bar(e.steel,.025,Ie,1.4,Y.z1+.09,Ie,Pt-.1,Y.z1+.09);for(let Ie=0;Ie<6;Ie+=1)u.bar(e.steel,.02,.75,1.6+Ie*.36,Y.z1+.09,1.15,1.6+Ie*.36,Y.z1+.09)}else if(Y.kind==="timber"){u.box(e.darkWood,2.8,.16,An,0,1.5,ne);for(let _e=0;_e<5;_e+=1)for(const Ie of[-1,1])u.bar(e.iron,.05,Ie*1.42,1.4,Y.z0+.8+_e*2.85,Ie*1.42,2.95,Y.z0+.8+_e*2.85);const ge=new ft(.3,.33,An-.2,12).rotateX(Math.PI/2);for(let _e=0;_e<2;_e+=1)for(let Ie=0;Ie<5;Ie+=1)u.add(e.wood,ge,-1.08+Ie*.54,1.88+_e*.55,ne+(s()-.5)*.25,0,0,s()*6,1,1,1);for(const _e of[Y.z0+2.4,Y.z1-2.4])u.bar(e.steel,.035,-1.35,2.74,_e,1.35,2.74,_e);u.box(e.snow,1.7,.05,2.6,.1,2.72,ne+1.5,4).box(e.snow,1.2,.05,1.6,-.4,2.72,Y.z0+3.4,4)}else{u.add(e.iron,new ft(1.32,1.32,An-1.4,30).rotateX(Math.PI/2),0,2.16,ne);for(const ge of[-1,1])u.add(e.iron,new xt(1.32,24,12),0,2.16,ne+ge*(An/2-.7),0,0,0,1,1,.3);for(const ge of[-4.5,-1.5,1.5,4.5])u.add(e.brass,new zn(1.34,.04,6,36),0,2.16,ne+ge);u.box(e.wood,Y.half*2,.1,An,0,Y.top-.05,ne);for(const ge of[-1,1])u.box(e.brass,.05,.05,An,ge*Y.half,Y.top-.02,ne);u.box(e.darkWood,2.6,.14,An,0,1.45,ne);for(let ge=0;ge<4;ge+=1)u.box(e.iron,1.5,.6,.12,0,3.2,Y.z0+1+ge*3.6)}}for(const Y of S1)c(Y,Pt-.1,Y.top>Pt+.7?e.red:Y.top>Pt+.5?e.iron:e.darkWood);u.box(e.iron,.5,.12,.3,zi.x,Pt+.02,zi.z),u.bar(e.steel,.05,zi.x,Pt,zi.z,zi.x+.12,Pt+1.05,zi.z-.16,8),u.add(e.red,new xt(.11,12,8),zi.x+.12,Pt+1.07,zi.z-.16),u.weld(t);const _=new wt,E=new Lt;E.box(e.green,2.9,.95,.1,0,3.6,.45),E.box(e.green,.55,1.9,.1,-1.18,2.4,.45).box(e.green,.55,1.9,.1,1.18,2.4,.45);const T=new ft(2.4,2.4,2.1,20,1,!1,-.66,1.32).rotateX(Math.PI/2).rotateZ(Math.PI);E.add(e.iron,T,0,1.75,1.05,0,0,Math.PI),E.weld(_),t.add(_);const y=new en({map:e.charred.map,bumpMap:e.charred.bumpMap,bumpScale:3,color:3807756,emissive:16730640,emissiveIntensity:1.1,roughness:.95}),S=(Ut.z0+Ut.z1)/2;h(Ut.z0,Ut.z1),u.bar(e.iron,.09,0,1.15,Ut.z0-1.2,0,1.15,Ut.z0+.1),u.box(e.charred,2.9,.14,An,0,1.5,S),u.box(y,2.5,1.5,An-.6,0,2.3,S,1.1);for(const Y of[-1,1]){for(let ne=0;ne<26;ne+=1){if(s()<.22)continue;const ae=1.2+s()*1.15;u.box(e.charred,.09,ae,.42,Y*1.46,1.5+ae/2,Ut.z0+.3+ne*.49,1.2,0,0,(s()-.5)*.08)}for(let ne=0;ne<6;ne+=1)u.box(e.charred,.16,2.4,.16,Y*1.44,2.7,Ut.z0+.15+ne*2.54)}for(let Y=0;Y<9;Y+=1)u.box(e.charred,3,.14,.16,0,Pt-.08,Ut.z0+.2+Y*1.57,1.2,0,(s()-.5)*.25,(s()-.5)*.1);u.box(e.charred,2.9,2.3,.12,0,2.6,Ut.z0+.06),u.weld(i);const C=(Y,ne)=>{const ae=new Lt;ae.add(e.steel,new zn(Y-.05,.055,6,26)),ae.add(e.steel,new ft(.13,.13,.16,12).rotateX(Math.PI/2));for(let ge=0;ge<ne;ge+=1){const _e=ge/ne*Math.PI*2;ae.bar(e.steel,.035,0,0,0,Math.cos(_e)*(Y-.07),Math.sin(_e)*(Y-.07),0,5)}return ae.one().rotateY(Math.PI/2)},A=[-8.2,-9.6,4.6,6,7.6,9].map(Y=>({z:Y,wagon:!1}));for(const Y of St)for(const ne of[Y.z0+1.3,Y.z0+3.1,Y.z1-3.1,Y.z1-1.3])A.push({z:ne,wagon:Y.kind==="burning"});const I=new Ma(C(.45,8),e.steel,A.length*2),P=[-2,-4,-6],k=new Ma(C(.85,14),e.red,P.length*2);for(const Y of[I,k])Y.frustumCulled=!1,Y.castShadow=Y===k,t.add(Y);const N=[];for(const Y of[-1,1]){const ne=new Lt().box(e.steel,.07,.13,4.3,0,0,0).add(e.brass,new ft(.1,.1,.12,12).rotateZ(Math.PI/2),0,0,0).add(e.brass,new ft(.1,.1,.12,12).rotateZ(Math.PI/2),0,0,2).add(e.brass,new ft(.1,.1,.12,12).rotateZ(Math.PI/2),0,0,-2),ae=new wt;for(const ge of ne.weld(ae))N.push(ge);ae.position.x=Y*1.02,t.add(ae)}const V=new Vt;let O=0;const D=(Y,ne,ae,ge,_e,Ie)=>{const Ne=new ml(new Wa({map:r,color:Y,blending:Bn,depthWrite:!1,transparent:!0,fog:!1}));return Ne.position.set(ae,ge,_e),Ne.scale.setScalar(ne),Ie.add(Ne),Ne},W=new en({map:e.coal.map,bumpMap:e.coal.bumpMap,bumpScale:4,color:4200456,emissive:16742948,emissiveMap:e.coal.map,emissiveIntensity:6,roughness:1}),F=new ht(new rs(.4,24),W);F.position.set(0,2.12,1.165),t.add(F);const R=new Sa(16747066,40,13,1.7);R.position.set(0,2.35,2),t.add(R);const U=D(16742954,2.2,0,2.15,1.35,t),re=new Sa(16741424,26,12,1.8);re.position.set(0,5.9,-8.7),t.add(re);const pe=new ht(new rs(.22,20).rotateY(Math.PI),new en({color:16773324,emissive:16769708,emissiveIntensity:5}));pe.position.set(0,3.95,-10.06),t.add(pe),D(16768160,2.4,0,3.95,-10.2,t);const Z=new pn(5.5,46,28,1,!0).translate(0,-23,0).rotateX(Math.PI/2),z=new ht(Z,new gn({transparent:!0,depthWrite:!1,blending:Bn,side:li,vertexShader:"varying float vAlong; void main() { vAlong = -position.z / 46.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float vAlong; void main() { float a = pow(1.0 - clamp(vAlong, 0.0, 1.0), 2.2) * 0.075; gl_FragColor = vec4(vec3(1.0, 0.86, 0.62) * a, 1.0); }"}));z.position.set(0,3.95,-10.1),z.rotation.x=-.05,z.frustumCulled=!1,t.add(z);const K=new Sa(16738848,120,26,1.6);K.position.set(0,5.2,Ut.z0+3),t.add(K);const Q=D(16734744,9,0,4.4,Ut.z0+4,i),le=Qt.map(Y=>{const ne=new wt;ne.position.set(Y.x,Y.y,Y.z);const ae=new Lt;ae.bar(e.iron,.05,0,0,0,0,.55,0,8),ae.add(e.brass,new ft(.2,.24,.1,18),0,.58,0),ae.add(e.brass,new pn(.24,.2,18),0,1.13,0),ae.add(e.brass,new zn(.1,.02,6,16),0,1.28,0);for(let Ae=0;Ae<4;Ae+=1){const Ue=Ae/4*Math.PI*2+.78;ae.bar(e.brass,.018,Math.cos(Ue)*.19,.6,Math.sin(Ue)*.19,Math.cos(Ue)*.19,1.06,Math.sin(Ue)*.19)}ae.weld(ne);const ge=new en({color:3227978,emissive:16754240,emissiveIntensity:0,roughness:.12,metalness:.1,transparent:!0,opacity:.9}),_e=new ht(new ft(.155,.155,.44,18),ge);_e.position.y=.84,ne.add(_e);const Ie=new Sa(16754248,0,11,1.7);Ie.position.y=1,ne.add(Ie);const Ne=D(16752704,2.6,0,.88,0,ne);return t.add(ne),{glass:ge,light:Ie,shine:Ne,level:0}});for(const Y of a)Y.renderOrder=2,t.add(Y);const ve={group:t,adrift:0,reset(){ve.adrift=0,l=0,i.visible=!0,i.rotation.set(0,0,0);for(const Y of le)Y.level=0},update(Y,ne,ae){O-=ae.speed*Y/.45,ae.wagonOn||(l=Math.min(ae.speed*.8,l+Y*3.4),ve.adrift+=l*Y),i.position.z=ve.adrift,i.visible=ve.adrift<330,A.forEach((Ue,Ze)=>{for(let Xe=0;Xe<2;Xe+=1)V.position.set(Xe===0?-.75:.75,dh+.45,Ue.z+(Ue.wagon?ve.adrift:0)),V.rotation.set(O,0,0),V.updateMatrix(),I.setMatrixAt(Ze*2+Xe,V.matrix)});const ge=O*.45/.85;P.forEach((Ue,Ze)=>{for(let Xe=0;Xe<2;Xe+=1)V.position.set(Xe===0?-.8:.8,dh+.85,Ue),V.rotation.set(ge+Xe*1.57,0,0),V.updateMatrix(),k.setMatrixAt(Ze*2+Xe,V.matrix)}),I.instanceMatrix.needsUpdate=!0,k.instanceMatrix.needsUpdate=!0,N.forEach((Ue,Ze)=>{const Xe=ge+(Ze<N.length/2?0:1.57);Ue.position.set(0,dh+.85+Math.sin(Xe)*.42,-4+Math.cos(Xe)*.42)}),t.position.y=ae.still?0:Math.sin(ne*9)*.006,_.visible=!ae.openCab;const _e=.86+Math.sin(ne*17)*.07+Math.sin(ne*31+1)*.07,Ie=.25+ae.pressure*.75;W.emissiveIntensity=(2+Ie*3.5+ae.stoked*4)*_e,R.intensity=(5+Ie*17+ae.stoked*24)*_e,U.material.opacity=(.16+Ie*.3+ae.stoked*.25)*_e,re.intensity=(6+Ie*26)*_e;const Ne=1+ae.flare*1.1+ae.flareWarn*.5,Ae=Math.max(0,1-ve.adrift/300);K.position.z=Ut.z0+3+ve.adrift,K.intensity=110*_e*Ne*Ae,Q.material.opacity=Math.min(1,.5*_e*Ne),y.emissiveIntensity=1.4*_e*Ne,le.forEach((Ue,Ze)=>{const Xe=ae.lamps[Ze];Ue.level+=((Xe>0?.35+Xe*.65:0)-Ue.level)*Math.min(1,Y*7);const ut=Xe>0&&Xe<.3?.6+.4*Math.abs(Math.sin(ne*9+Ze)):.94+Math.sin(ne*13+Ze*2)*.06;Ue.glass.emissiveIntensity=Ue.level*3.4*ut,Ue.light.intensity=Ue.level*10*ut,Ue.shine.material.opacity=Ue.level*.5*ut});for(const Ue of a)Ue.visible=!ae.overBridge}};return ve}const ph=.0052,S3=6.4,cv={arrived:{title:"The line is lit",reason:"Three lamps burning, the fire left behind, and everyone aboard is safe at Far Harrow."},dark:{title:"They never saw you",reason:"The train came into Far Harrow with a lamp out. All three must burn at the platform."},fell:{title:"Lost to the snow",reason:"You fell from the train. Jump the gaps, and duck to hold on in a gust."},grip:{title:"You could not hold on",reason:"One blow too many. Warm your hands in the cab to get your grip back."},pressure:{title:"The boiler went cold",reason:"The pressure fell to nothing and the train stopped on the plateau. Go back and shovel sooner."},bridge:{title:"The bridge is burning",reason:"The wagon was still coupled at the bridge. Pull the coupling at the tail in time."}};function w3(n){const e=new g0,t=new oi(58,16/9,.1,1600);n.renderer.toneMappingExposure=1.25,e.background=wa;const i=new m0(wa.getHex(),ph);e.fog=i,e.environment=jA(n),e.environmentIntensity=.7;const r=e3(n),s=ZA(n,r),a=M3(n,r),o=y3(n),l=JA(r),u=new uv(n.quality==="low"?700:2200,"glow"),d=new uv(n.quality==="low"?260:800,"smoke"),p=new OA(u,d,n.quality==="low"?.45:1),f=QA(n,r,d,u),m=m3(n,r,u,d);e.add(f.group,m.group,s.group,a.group,o.group,l.group,u.points,d.points),e.add(new l1(7311300,2765896,.6));const g=new ep(11126015,1.65);g.castShadow=!0;const M=n.quality==="high"?2048:1024;g.shadow.mapSize.set(M,M),g.shadow.camera.left=-26,g.shadow.camera.right=26,g.shadow.camera.top=26,g.shadow.camera.bottom=-26,g.shadow.camera.near=1,g.shadow.camera.far=110,g.shadow.bias=-6e-4,g.shadow.normalBias=.05,e.add(g,g.target);const x=new Sa(16754002,6,9,1.6);e.add(x);const c=IA(n);let v=0,h=new av(1,"clear"),_=0,E=0,T=.27,y=0,S=0,C=0,A=0,I=0,P="",k="keyboard",N=0,V=0,O=0,D=0,W=0,F=!1,R=0,U=3;const re=new Set;let pe=!1,Z=!1,z=0;const K=new $(0,2.9,2.7),Q=new $,le=new $,ve=new $,Y=new Ge,ne=(w,B)=>{h.falling?Q.copy(K):Q.set(h.x*.8,h.y+(h.ducked?1:1.35),h.z),B?K.copy(Q):(K.x+=(Q.x-K.x)*(1-Math.exp(-w*12)),K.z+=(Q.z-K.z)*(1-Math.exp(-w*16)),K.y+=(Q.y-K.y)*(1-Math.exp(-w*(h.grounded?9:5))));const ie=S3*(t.aspect<.8?1.25:1)*(1+O*.16),se=Math.cos(T)*ie;t.position.set(K.x+Math.sin(E)*se,K.y+Math.sin(T)*ie,K.z+Math.cos(E)*se);const fe=Math.abs(t.position.x)<1.9?4.75:1.2;t.position.y<fe&&!(h.inCab&&Math.abs(Wo(0,E))<1.2)&&(t.position.y=fe),S>.001&&(t.position.x+=(Math.random()-.5)*S,t.position.y+=(Math.random()-.5)*S,S*=Math.max(0,1-w*6)),t.lookAt(K.x,K.y+(t.aspect<.8?-.75:.55),K.z),t.updateMatrixWorld()},ae=(w,B,ie=1)=>{D>0&&ie<W||(n.hud.say(w,B),D=B,W=ie)},ge=(w,B,ie)=>re.has(w)?!1:(re.add(w),ae(B,ie,3),!0),_e=(w,B,ie)=>k==="touch"?B:k==="gamepad"?ie:w,Ie=()=>_e("F or left mouse","Shovel","Right trigger"),Ne=()=>_e("Shift","Flash","B"),Ae=w=>{n.reducedMotion||(S=Math.max(S,w))},Ue=(w,B)=>{N=Math.max(N,w),n.reducedMotion||(V=B)},Ze=w=>{switch(w){case"cutting":ae("The pines close in. Duck when the bell rings.",4,2);break;case"storm":ae("The storm comes down. Gusts are harder and lamps burn faster.",4.5,2);break;case"harbour":ae("The storm is lifting. Trim the lamps for the platform.",4.5,2);break}},Xe=w=>{const{x:B,y:ie,z:se}=h;switch(w.type){case"lit":{const fe=Qt[w.lamp],xe=Qt.length-h.lit;c.play("lit"),p.lampLit(fe.x,fe.y,fe.z),m.pulse(fe.x,fe.y+1.4,fe.z,16756816,60),h.pack.old===null&&ae(xe>0?`Lamp lit. ${xe} still dark.`:h.wagonOn?"All three lamps burn. Now the wagon.":"All three lamps burn. Keep them lit.",3);break}case"blown":{const fe=Qt[w.lamp];c.play("blown"),p.lampOut(fe.x,fe.y,fe.z),ae(h.pack.wolves.some(xe=>xe.state==="smother"&&xe.lamp===w.lamp)?"A wolf has smothered a lamp.":"The wind has put a lamp out.",3,2);break}case"fed":c.play("fed"),A=1,p.stoke();break;case"valve":c.play("valve"),p.valve(),ae("Full pressure. The boiler can take no more.",2.5);break;case"jump":c.play("jump"),p.landing(B,ie,se);break;case"land":c.play("land"),p.landing(B,ie,se);break;case"mantle":c.play("mantle"),Ae(.05);break;case"caught":c.play("mantle"),C=.6,Ae(.2),Ue(.05,-2),ae("You caught the edge. Your grip will not take many of those.",3,2);break;case"gust":c.play("gust"),Ae(.08);break;case"dodged":c.play("dodged"),Ae(.05);break;case"beamhit":c.play("beamhit"),C=1,Ae(.45),p.struck(B,ie,se),Ue(.07,4),m.pulse(B,ie+1.7,se,16769200,40),ae("Struck by a beam. Duck when the bell rings.",3,2);break;case"flarewarn":se>Vn.z0&&c.play("flarewarn");break;case"flare":se>Vn.z0-14&&(c.play("flare"),Ae(.07));break;case"burnt":c.play("burnt"),C=1,Ae(.3),p.scorched(B,ie,se),Ue(.06,4),m.pulse(B,ie+1,se,16742954,70),ae("The fire caught you. Duck when it roars.",3,2);break;case"uncoupled":c.play("uncoupled"),Ae(.3),p.cutLoose(),Ue(.08,5),m.pulse(0,3.4,Vn.z1+.6,16760944,110),ae(h.lit===3?"The wagon is away. From here, lantern fire comes only from the firebox.":"The wagon is away. Now the lamps.",4.5,2);break;case"whistle":c.play("whistle"),h.wagonOn&&ae("The bridge is close. Pull the coupling at the tail.",4.5,4);break;case"bridge":ae("Over the gorge. The girders are low.",3,2);break;case"station":c.play("whistle"),ae(h.lit===3?"Far Harrow ahead. Three lamps burning.":"Far Harrow ahead, and a lamp is out.",4.5,3);break;case"nofire":c.play("nofire"),ae(h.wagonOn?"The lantern is too low. Take fire from the firebox or the burning wagon.":"The lantern is too low. Take fire from the firebox.",3,2);break;case"filled":c.play("filled"),m.pulse(B,ie+1.2,se,16756816,26),ae(h.byWagon?"The wagon fire has filled your lantern.":"The lantern is full. Carry it to the lamps.",2.6);break;case"flash":c.play("flash"),p.flashed(B,ie,se),m.pulse(B,ie+2.2,se,16759904,190),Ue(.05,6),Ae(.12);break;case"noflash":c.play("noflash"),ae("The lantern is too low to flash.",2,2);break;case"red":c.play("red"),ae("In the red: faster, double score, but burning coal falls on the roofs.",4.5,2);break;case"coalfall":c.play("coalfall");break;case"singed":c.play("singed"),C=.5,Ae(.12),p.scorched(B,ie-.6,se);break;case"bitten":c.play("bitten"),C=1,Ae(.35),Ue(.07,4),p.struck(B,ie-.6,se),m.pulse(B,ie+1,se,10476799,44),ae("Bitten. Strike a wolf as it crouches, or jump its spring.",3,2);break;case"robbed":c.play("robbed"),C=.7,Ae(.2),Ue(.05,3),m.pulse(B,ie+1.5,se,16752704,50),ae("An owl took fire from your lantern. Duck under it, or strike it down.",3,2);break;case"cleared":c.play("cleared"),m.pulse(B,ie,se,12576511,16);break;case"part":Ze(w.part);break;case"coming":w.what.old?(c.play("oldhowl"),ae(`Old Rime is coming. It takes ${h.weather.oldHealth} blows to break him.`,5,4)):w.what.wolves>0?(c.play("howl"),ge("wolf",`Rime wolves hunt the lamps. ${Ie()} to strike them off the roof.`,5.5)||ae(w.what.wolves>1?"Wolves beside the train.":"A wolf beside the train.",2.5)):ge("owl",`Rime owls hunt your lantern. Duck under them, or ${Ie()} to strike and take their fire.`,5.5);break;case"aboard":c.play("aboard"),p.landing(w.x,w.y,w.z);break;case"oldaboard":c.play("oldaboard"),Ae(.4),p.shattered(w.x,w.y-.6,w.z,!1),ge("flash",`${Ne()} to flash the lantern: it staggers him, for a third of your fire.`,4.5);break;case"crouch":c.play("crouch"),m.pulse(w.x,w.y+.9,w.z,8379647,14);break;case"dive":c.play("dive");break;case"struck":{const{blow:fe}=w,xe=fe.kind==="oldgone";c.play(fe.kind==="owl"?"owldown":fe.kind==="old"?"oldstruck":xe?"oldgone":"struck"),p.shattered(fe.x,fe.y,fe.z,xe),m.pulse(fe.x,fe.y+.8,fe.z,fe.kind==="owl"?16760960:11068159,xe?200:55),Ue(xe?.16:.055,xe?7:-2.5),Ae(xe?.5:.16),xe?ae("Old Rime is broken. The storm loses its heart.",4.5,4):fe.kind==="owl"&&h.flash<=.9&&ae("Struck down. Its fire is yours.",2);break}case"packgone":c.play("packgone"),ae("The frost turns back from the lights.",3,2);break;default:c.play(w.type)}},ut=(w,B)=>{_+=w,C=Math.max(0,C-w*2.2),A=Math.max(0,A-w*2),ve.set(h.x,h.y,h.z),D=Math.max(0,D-w),l.group.position.copy(ve),l.group.rotation.y=h.facing;const ie=B?Math.min(1,Math.hypot(h.vx,h.vz)/et.runSpeed):0;l.update(w,{time:_,speed:ie,grounded:h.grounded,climb:h.vy,ducked:h.ducked,falling:h.falling,stunned:h.stun>.1,working:h.filling?"fire":h.working&&h.work.kind==="lamp"?"lamp":h.working&&h.work.kind==="lever"?"lever":"none",swing:h.swing>0?1-h.swing/et.swingTime:0,inCab:h.inCab&&ie<.45,gust:h.sheltered?0:h.gust*h.gustSide,facing:h.facing,blow:h.blow>0?1-h.blow/et.blowTime:0,flash:h.flash,fire:h.lantern}),l.group.updateMatrixWorld(!0),l.lantern.getWorldPosition(le),x.position.set(le.x+Math.sin(h.facing)*.5,le.y+.6,le.z+Math.cos(h.facing)*.5);const se=h.lantern>.02&&h.lantern<.28?.7+.3*Math.abs(Math.sin(_*8)):1;x.intensity=(1.2+h.lantern*9)*se*(.93+Math.sin(_*15)*.07),x.distance=6+h.lantern*5,B&&h.filling&&Math.random()<w*60&&p.drawn(0,2.1,1.3,le.x,le.y,le.z),B&&h.byWagon&&h.lantern<1&&Math.random()<w*60&&p.drawn(0,4.4,Ut.z0+.3,le.x,le.y,le.z),U>0?(U-=1,f.warm(Q.set(0,0,-20).applyMatrix4(t.matrixWorld))):f.update(w,_,h,t.position),m.update(w,_,h);const fe=ph*(1+h.storm*1.35);i.density+=(fe-i.density)*Math.min(1,w*1.5),Math.abs(V)>.01&&(V*=Math.max(0,1-w*9),t.fov=58+V,t.updateProjectionMatrix()),h.grounded&&!h.falling&&ie>.25&&(I+=w*(2.6+ie*9.5),I>Math.PI&&(I-=Math.PI,c.play("step"))),a.update(w,_,{speed:h.speed,pressure:h.pressure,lamps:h.lamps,wagonOn:h.wagonOn,flare:h.flare,flareWarn:h.flareWarn,stoked:A,openCab:t.position.z<1.6&&h.z<9&&pe,overBridge:s.gorge>.1,still:n.reducedMotion}),s.update(h.s,_),o.update(w,_,t,h.speed,1.2+h.gust*h.gustSide*15+h.storm*5*h.gustSide,h.storm),g.target.position.set(0,2,un(h.z,-4,96)),g.position.copy(g.target.position).addScaledVector(T1,55),p.run(w,h,a.adrift,pe&&h.toStation<170),n.renderer.getDrawingBufferSize(Y),u.update(w,Y.y,t.fov,i.density),d.update(w,Y.y,t.fov,i.density)},Mt=w=>c.update(w,{speed:h.speed,pressure:h.pressure,cab:un(1-(h.z-2)/40,0,1),fire:h.wagonOn?un(1-(Ut.z0-h.z)/45,0,1):un(.6-a.adrift/90,0,1),gust:h.sheltered?h.gust*.4:h.gust,hope:h.lit/3,bridge:s.gorge>.1,danger:O,storm:h.storm}),Rt=()=>{if(h.coalFed<2&&h.time<20)return"Shovel coal into the firebox";if(h.pressure<.24)return"Pressure is failing: back to the cab";const w=Qt.length-h.lit;return h.lit===0&&!h.everFilled&&h.lantern<.9&&h.relit===0?"Fill your lantern at the firebox":h.pack.old?w>0?`Break Old Rime. Lamps lit: ${h.lit} of 3`:"Break Old Rime before he smothers the lamps":h.wagonOn&&(w===0||h.toBridge<900)?"Uncouple the burning wagon at the tail":w>0&&h.lantern<et.lampFire?h.wagonOn?"Fetch fire: the firebox or the burning wagon":"Fetch fire from the firebox":w>0?`Relight the signal lamps: ${h.lit} of 3`:"Keep the lamps lit to Far Harrow"},q=w=>{const B=h.work.kind==="coal"&&h.coalFed>=2&&h.lantern<.9,ie=h.work.kind==="lamp"?`lamp${h.work.lamp}`:B?"fire":h.work.kind;if(ie===P||(P=ie,ie==="coal"&&F&&h.pressure>.6))return;const se=w.device==="touch"?"Hold Use":w.device==="gamepad"?"Hold X":"Hold E";if(h.work.kind==="lamp")h.lantern>=h.fireFor(h.work.lamp)?ae(h.lamps[h.work.lamp]>0?`${se} to trim the lamp`:`${se} to light the lamp`,2.5):ae("The lantern is too low for this lamp",2.5);else if(h.work.kind==="lever")ae(`${se} to pull the coupling. Duck when the fire roars.`,4,2);else if(B)F=!0,ae(`${se} to take fire into your lantern`,4);else if(h.work.kind==="coal"&&h.pressure<.9){const fe=w.device==="touch"?"Hold Shovel":w.device==="gamepad"?"Hold right trigger":"Hold left mouse or F";ae(`${fe} to feed the fire`,h.time<1?6:2.5)}},fn=()=>{const w=(h.oldDown?1:0)+(h.grip>=.5?1:0)+(h.blown<=4?1:0);return w===3?"Master of the line":w===2?"Driver":w===1?"Fireman":"Stoker"},at=w=>{Z=!0;const B=w==="arrived";c.play(B?"win":"lose"),c.work(0),n.end({won:B,title:cv[w].title,reason:cv[w].reason,results:[{label:"Time",value:`${Math.floor(h.time/60)}:${String(Math.floor(h.time%60)).padStart(2,"0")}`},B?{label:"Rating",value:fn()}:{label:"Line run",value:`${(h.s/1e3).toFixed(1)} of ${(jn/1e3).toFixed(1)} km`},{label:"Lamps burning",value:`${h.lit} of 3`},{label:"Burning wagon",value:h.wagonOn?"Still coupled":`Cut ${Math.round(h.cutAt/10)*10} m early`},{label:"Wolves and owls beaten",value:String(h.wolvesDown+h.owlsDown)},{label:"Old Rime",value:h.oldDown?"Broken":h.s<4650?"Not met":"Escaped"}]})};let ot=null,be="";const nt=new Ge,Fe=w=>{if(n.quality==="low"){w.render(e,t);return}if(w.getDrawingBufferSize(nt),!ot){const ie=new Gn(nt.x,nt.y,{type:Hn,samples:n.quality==="high"?4:0});ot=new bA(w,ie),ot.addPass(new AA(e,t)),ot.addPass(new $a(new Ge(nt.x/2,nt.y/2),.55,.65,1)),ot.addPass(new CA)}const B=`${nt.x}x${nt.y}`;B!==be&&(be=B,ot.setSize(nt.x,nt.y)),ot.render()},We={x:0,z:0,jump:!1,duck:!1,use:!1,shovel:!1,flash:!1},L={scene:e,camera:t,render:Fe,start(w){v+=1,h=new av(v*97+Math.floor(Math.random()*1e6),n3(w.difficulty)),s.setBeams(h.beams),a.reset(),u.clear(),d.clear(),E=0,T=.27,S=0,C=0,A=0,P="",y=0,N=0,V=0,O=0,D=0,F=!1,R=0,re.clear(),t.fov=58,t.updateProjectionMatrix(),i.density=ph*(1+h.storm*1.35),pe=!0,Z=!1,c.work(0),ne(0,!0)},update(w,B){if(Z)return;if(k=B.device,E-=B.look.x,T=un(T-B.look.y,.02,1.2),y=Math.abs(B.look.x)>5e-4?0:y+w,y>.35&&B.move.y>.5){const ce=Math.abs(Wo(E,Math.PI))<Math.PI/2?Math.PI:0,he=Wo(E,ce);Math.abs(he)<.65&&(E+=he*Math.min(1,w*2.2))}We.x=-Math.sin(E)*B.move.y+Math.cos(E)*B.move.x,We.z=-Math.cos(E)*B.move.y-Math.sin(E)*B.move.x,We.jump=B.pressed("jump"),We.duck=B.held("secondary"),We.use=B.held("use"),We.shovel=B.held("primary"),We.flash=B.pressed("dash"),N=Math.max(0,N-w);const ie=N>0?w*.15:w;h.step(ie,We);for(const ce of h.events)Xe(ce);const se=h.pack.wolves.filter(ce=>ce.state!=="flung").length+h.pack.owls.length;O+=(un((h.pack.old?.65:0)+se*.4,0,1)-O)*Math.min(1,w*1.5),c.work(h.working?Math.max(.01,h.effort):0),ne(w,!1),ut(ie,!0),Mt(w),q(B);const fe=n.hud;fe.objective(Rt()),fe.meter("pressure","Boiler pressure",h.pressure),fe.meter("lantern","Lantern fire",h.lantern),fe.meter("grip","Grip",h.grip);const{old:xe}=h.pack;fe.meter("old","Old Rime",xe&&xe.state!=="chase"?xe.health/h.weather.oldHealth:null),fe.counter("lamps","Lamps",`${h.lit} / 3`),fe.counter("line","Far Harrow",`${(h.toStation/1e3).toFixed(1)} km`),fe.counter("score","Score",String(Math.floor(h.score))),f3(fe.canvas,fe.layout(),{camera:t,sim:h,beams:h.beams,hurt:C,reducedMotion:n.reducedMotion,player:ve}),h.ending&&at(h.ending)},idle(w){if(l3(n.hud.canvas),pe){const B=h.ending==="fell"||h.ending==="grip",ie=B?18:0;h.speed+=un(ie-h.speed,-4*w,4*w),h.ending!=="arrived"&&h.ending!=="dark"&&(h.s+=h.speed*w),B?h.z+=h.speed*w:E+=w*(n.reducedMotion?0:.1),ne(w,!1),h.ending==="arrived"&&(R-=w,R<=0&&(R=n.reducedMotion?1.6:.55,p.welcome(4+Math.random()*3,2,h.z-12+Math.random()*24)))}else{z+=w*(n.reducedMotion?0:.08),h.s=(h.s+h.speed*w)%2200;const B=t.aspect<.8;t.position.set(B?9:8.2+Math.sin(z)*.8,B?7:4.4,(B?-30:-21)+Math.sin(z*.7)*1.5),t.lookAt(B?0:5.6,B?-9:3.3,B?-6:4),t.updateMatrixWorld()}O*=Math.max(0,1-w),ut(w,!1),Mt(w),c.work(0)},snapshot(){return{score:Math.max(0,Math.floor(h.score)),progress:h.progress,health:h.falling?0:h.grip,stats:{moveSpeed:et.runSpeed,jumpHeight:Number((et.jumpSpeed*et.jumpSpeed/(2*et.gravity)).toFixed(2)),coalPerSwing:et.coal,boilerPressure:Number(h.pressure.toFixed(3)),trainSpeed:Number(h.speed.toFixed(1)),lampsLit:h.lit,wagonCoupled:h.wagonOn?1:0,roofPosition:Number(h.z.toFixed(1)),lanternFire:Number(h.lantern.toFixed(3)),flashCost:et.flashFire,flashReach:et.flashReach,wolvesNear:h.pack.wolves.length,owlsNear:h.pack.owls.length,storm:Number(h.storm.toFixed(2))}}}};return h.lamps=[.8,0,.9],h.lantern=.8,L}const E3={title:"Emberline",tagline:"Keep the fire in. Bring the night train home.",briefing:"You drive the night train across a frozen plateau. Shovel coal to hold the boiler pressure, carry fire along the roofs to three signal lamps, and uncouple the burning wagon before the bridge. Wolves and owls of frost hunt the light. Reach Far Harrow with all three lamps lit.",theme:{accent:"#ffb24a",ink:"#f6ecd9",surface:"#0b1220"},actions:{primary:"Shovel",secondary:"Duck",jump:"Jump",use:"Use",dash:"Flash"},options:[{id:"difficulty",label:"Difficulty",choices:[{id:"clear",label:"Clear night"},{id:"frost",label:"Hard frost"},{id:"blizzard",label:"Blizzard"}]}],setup:w3},T3=["primary","secondary","jump","dash","use"],fv=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],hv={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},Tu={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},b3={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},mh=56,A3=.16;class R3{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,a=r.clientY-this.stickOrigin.y,o=Math.hypot(s,a)||1,l=Math.min(o,mh);this.stickVector={x:s/o*(l/mh),y:-a/o*(l/mh)};const u=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/o*l,dy:a/o*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var f,m;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,a=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const o=new Set(this.touchHeld);for(const g of t)Tu[g]&&o.add(Tu[g]);for(const g of this.tapped)Tu[g]&&o.add(Tu[g]);this.tapped.clear(),this.mouseButtons.has(0)&&o.add("primary"),this.mouseButtons.has(2)&&o.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const g of l){if(!g||!g.connected)continue;const M=E=>Math.abs(g.axes[E]??0)>A3?g.axes[E]:0,x=M(0),c=M(1),v=M(2),h=M(3);let _=x!==0||c!==0||v!==0||h!==0;i+=x,r-=c,s+=v*2.6*e,a-=h*1.8*e;for(const[E,T]of Object.entries(b3))(f=g.buttons[Number(E)])!=null&&f.pressed&&(o.add(T),_=!0);(m=g.buttons[9])!=null&&m.pressed&&(u=!0),_&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const d=Math.hypot(i,r);d>1&&(i/=d,r/=d);const p=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*p,y:a*p*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=o}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const C3=[],gh={items:C3},dv=gh==null?void 0:gh.items,E0=(Array.isArray(dv)?dv:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),P3=new Set(E0.map(n=>n.id)),pv=E0.some(n=>n.kind==="coin"),bu={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},L3={low:1,medium:1.5,high:2},I3={low:1e6,medium:16e5,high:16e5},sp=new Set,Un=n=>(n&&sp.size<4e3&&sp.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...sp],writable:!1,configurable:!1});function Pe(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function D3(n,e){var Ee;await j1();let t={...bu},i={},r=0;try{const G=JSON.parse(Mn.loadSaved()||"{}");if(G&&typeof G=="object"){const te=G.settings||{};t={volume:typeof te.volume=="number"?Math.min(1,Math.max(0,te.volume)):bu.volume,sensitivity:typeof te.sensitivity=="number"?Math.min(3,Math.max(.2,te.sensitivity)):bu.sensitivity,invertY:te.invertY===!0,quality:["low","medium","high"].includes(te.quality)?te.quality:bu.quality,reducedMotion:typeof te.reducedMotion=="boolean"?te.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},G.store&&typeof G.store=="object"&&(i=G.store),typeof G.best=="number"&&Number.isFinite(G.best)&&(r=Math.max(0,Math.floor(G.best)))}}catch{}const s=()=>Mn.save(JSON.stringify({settings:t,store:i,best:r})),a=new URLSearchParams(window.location.search),o=a.has("preview"),l=a.has("still"),u=Pe("canvas",{id:"toki-view",tabindex:0}),d=Pe("canvas",{id:"toki-hud-canvas"}),p=Pe("div",{class:"toki-objective"}),f=Pe("div",{class:"toki-meters"}),m=Pe("div",{class:"toki-counters"}),g=Pe("div",{class:"toki-say",role:"status"}),M=Pe("div",{class:"toki-crosshair",hidden:!0}),x=Pe("div",{class:"toki-say-room"},[g]),c=Pe("div",{id:"toki-hud"},[p,f,m,x,M]),v=Pe("div",{class:"toki-safe"}),h=Pe("div",{class:"toki-stick",hidden:!0},[Pe("div",{class:"toki-knob"})]),_=Pe("div",{class:"toki-touch-buttons",hidden:!0}),E=Pe("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>Mt()}),T=Pe("div",{id:"toki-screen",hidden:!0}),y=Pe("div",{id:"toki-shell"},[u,d,c,h,_,E,T,v]);y.style.setProperty("--accent",n.theme.accent),y.style.setProperty("--ink",n.theme.ink),y.style.setProperty("--surface",n.theme.surface),e.replaceChildren(y),document.title=n.title;const S=new yA({canvas:u,antialias:t.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=t.quality!=="low",S.shadowMap.type=Lx,S.toneMapping=Qc,S.info.autoReset=!1;let C=1,A=0,I=!1;const P=()=>{const G=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),te=Math.sqrt(I3[t.quality]/G),me=Math.min(window.devicePixelRatio||1,L3[t.quality],te)*C;Math.abs(me-S.getPixelRatio())>.01&&S.setPixelRatio(me)};P();const k=new AudioContext,N=k.createGain(),V=k.createAnalyser();V.fftSize=512,N.gain.value=t.volume,N.connect(V),V.connect(k.destination);const O=new Float32Array(V.fftSize);let D=0;const W=new Map,F=new Map;let R=0,U=null,re=!1;const pe=[],Z=()=>{const G=y.getBoundingClientRect(),te=e.clientWidth||1,me=e.clientHeight||1,J=_i=>{const Li=_i.getBoundingClientRect();return Li.width<1||Li.height<1?null:Object.freeze({left:Math.floor(Li.left-G.left),top:Math.floor(Li.top-G.top),right:Math.ceil(Li.right-G.left),bottom:Math.ceil(Li.bottom-G.top)})},ye=window.getComputedStyle(v),ze=_i=>Math.max(0,Math.round(parseFloat(_i)||0)),we=Object.freeze({top:ze(ye.paddingTop),right:ze(ye.paddingRight),bottom:ze(ye.paddingBottom),left:ze(ye.paddingLeft)}),Je=window.getComputedStyle(y).getPropertyValue("--toki-shape").trim(),Tt=J(p),Nt=J(f),$t=J(m),In=J(x),ei=J(_),ur=J(E);let Ki=we.left,qt=we.top,ti=te-we.right,Pi=me-we.bottom;for(const _i of[Tt,ur,$t,Nt,In])_i&&(_i.top+_i.bottom<me?qt=Math.max(qt,_i.bottom):Pi=Math.min(Pi,_i.top));return ei&&ei.top<Pi&&ei.bottom>qt&&((ei.left-Ki)*(Pi-qt)>=(ti-Ki)*(ei.top-qt)?ti=Math.min(ti,ei.left):Pi=ei.top),ti=Math.max(Ki,ti),Pi=Math.max(qt,Pi),Object.freeze({width:te,height:me,shape:Je==="upright"||Je==="short"?Je:"wide",touch:!E.hidden,inset:we,objective:Tt,meters:Nt,counters:$t,say:In,actions:ei,pause:ur,free:Object.freeze({left:Ki,top:qt,right:ti,bottom:Pi})})},z={layout(){return U??(U=Z())},onLayout(G){typeof G=="function"&&pe.length<8&&pe.push(G)},objective(G){p.textContent!==G&&(U=null),p.textContent=Un(G),p.hidden=!G},meter(G,te,me){let J=W.get(G);if(me===null){J==null||J.row.remove(),W.delete(G),U=null;return}if(!J){U=null;const ye=Pe("div",{class:"toki-meter-fill"}),ze=Pe("div",{class:"toki-meter"},[Pe("span",{text:Un(te)}),Pe("div",{class:"toki-meter-track"},[ye])]);f.append(ze),J={row:ze,fill:ye},W.set(G,J)}J.fill.style.width=`${Math.round(Math.min(1,Math.max(0,me))*100)}%`},counter(G,te,me){let J=F.get(G);if(me===null){J==null||J.row.remove(),F.delete(G),U=null;return}if(!J){U=null;const ye=Pe("strong"),ze=Pe("div",{class:"toki-counter"},[Pe("span",{text:Un(te)}),ye]);m.append(ze),J={row:ze,value:ye},F.set(G,J)}J.value.textContent!==me&&((J.value.textContent||"").length!==me.length&&(U=null),J.value.textContent=Un(me))},say(G,te=4){g.textContent=Un(G),g.hidden=!G,U=null,window.clearTimeout(R),G&&(R=window.setTimeout(()=>{g.hidden=!0,U=null},te*1e3))},crosshair(G){M.hidden=!G},canvas:d},K=()=>{var G;z.objective("");for(const te of[...W.keys()])z.meter(te,"",null);for(const te of[...F.keys()])z.counter(te,"",null);z.say(""),z.crosshair(!1),(G=d.getContext("2d"))==null||G.clearRect(0,0,d.width,d.height)};let Q=o?"preview":"title",le=!1,ve={title:"",reason:"",results:[],newBest:!1};const Y=(G,te)=>typeof G=="string"||typeof G=="number"?String(G).replace(/\s+/g," ").trim().slice(0,te):"",ne={renderer:S,audio:{ctx:k,out:N},hud:z,owns:G=>P3.has(G)&&Mn.owns(G),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(G,te){const me=document.createElement("canvas");return me.width=Math.max(1,Math.min(4096,Math.floor(G))),me.height=Math.max(1,Math.min(4096,Math.floor(te))),me},end(G){if(Q!=="playing")return;Q="ended",le=!!(G!=null&&G.won),ge.releaseAll(),Ne();const te=Math.max(0,Math.floor(Ae.snapshot().score||0)),me=(Array.isArray(G==null?void 0:G.results)?G.results:[]).slice(0,6).map(ye=>({label:Y(ye==null?void 0:ye.label,24),value:Y(ye==null?void 0:ye.value,24)})).filter(ye=>ye.label&&ye.value),J=te>r;J&&(r=te,s()),ve={title:Y(G==null?void 0:G.title,40),reason:Y(G==null?void 0:G.reason,160),results:me,newBest:J},Mn.gameOver(te,le),ie("ended")},store:{get:G=>i[G],set(G,te){G.length>32||Object.keys(i).length>=16&&!(G in i)||(i[G]=typeof te=="string"?te.slice(0,120):te,s())}}};if(o){const G=(a.get("preview")||"").split(",").filter(Boolean);Mn.setOwnedForPreview(G),c.hidden=!0;const te=new g0;te.background=new Ye(1645345),te.add(new l1(14673663,2105898,1.1));const me=new ep(16777215,2.4);me.position.set(3,5,4),me.castShadow=!0,te.add(me);const J=new ep(10467327,1.2);J.position.set(-4,2,-3),te.add(J);const ye=new ht(new rs(1.6,48),new en({color:2369070,roughness:.9}));ye.rotation.x=-Math.PI/2,ye.receiveShadow=!0,te.add(ye);const ze=n.preview?n.preview(ne,G):new wt,we=new us().setFromObject(ze),Je=we.getSize(new $),Tt=we.getCenter(new $),Nt=1.5/Math.max(Je.x,Je.y,Je.z,.001),$t=new wt;ze.position.sub(Tt),$t.add(ze),$t.scale.setScalar(Nt),$t.position.y=Je.y*Nt/2+.02,te.add($t);const In=new oi(38,1,.1,50);In.position.set(2.1,1.5,2.6),In.lookAt(0,.7,0);const ei=()=>{const qt=e.clientWidth||1,ti=e.clientHeight||1;S.setSize(qt,ti,!1),In.aspect=qt/ti,In.updateProjectionMatrix()};new ResizeObserver(ei).observe(e),ei();let ur=0;const Ki=qt=>{l||($t.rotation.y=qt*6e-4),S.info.reset(),S.render(te,In),ur+=1,Mn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:ur,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,look:Cu,audioPeak:0,camera:[In.position.x,In.position.y,In.position.z],yaw:0,pitch:0,device:"keyboard"}),ur===3&&Mn.ready(),window.requestAnimationFrame(Ki)};window.requestAnimationFrame(Ki);return}const ae=T3.filter(G=>typeof n.actions[G]=="string"),ge=new R3({surface:u,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{Q==="playing"?Mt():Q==="paused"&&at==="pause"&&Rt()},onTouch:()=>{ot=!0,be()},onStick:G=>{h.hidden=!G,G&&(h.style.left=`${G.x}px`,h.style.top=`${G.y}px`,h.firstElementChild.style.transform=`translate(${G.dx}px, ${G.dy}px)`)}});for(const G of ae){const te=Pe("button",{type:"button",class:`toki-touch toki-touch-${G}`,text:Un(n.actions[G])}),me=J=>ye=>{ye.preventDefault(),ge.setTouchAction(G,J)};te.addEventListener("pointerdown",me(!0));for(const J of["pointerup","pointercancel","pointerleave"])te.addEventListener(J,me(!1));_.append(te)}let _e=!1;const Ie=()=>{var G;if(ge.device==="keyboard")try{const te=u.requestPointerLock();(G=te==null?void 0:te.catch)==null||G.call(te,()=>{})}catch{}},Ne=()=>{document.pointerLockElement&&document.exitPointerLock(),_e=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?_e=!0:_e&&Q==="playing"&&(_e=!1,Mt())}),document.addEventListener("visibilitychange",()=>{document.hidden&&Q==="playing"&&Mt()}),u.addEventListener("pointerdown",G=>{window.focus(),Q==="playing"&&G.pointerType==="mouse"&&Ie()});const Ae=n.setup(ne),Ue={};for(const G of n.options||[])Ue[G.id]=((Ee=G.choices[0])==null?void 0:Ee.id)??"";let Ze=0,Xe=0;const ut=()=>{K(),ge.releaseAll(),Ae.start({...Ue}),Ze=0,Xe=0,D=0,Q="playing",ie(null),k.resume(),Mn.gameplayStart(),Ie(),I=!1,A=0},Mt=()=>{Q==="playing"&&(Q="paused",ge.releaseAll(),Ne(),k.suspend(),ie("pause"))},Rt=()=>{Q==="paused"&&(Q="playing",ie(null),k.resume(),Ie())},q=()=>{K(),Q="title",k.resume(),ie("title")};Mn.onPause(()=>Mt()),Mn.onContinue(()=>{Q!=="ended"||le||!pv||!Ae.resume||(ge.releaseAll(),Ae.resume(),Q="playing",ie(null),k.resume())}),window.addEventListener("keydown",G=>{G.code!=="Enter"||G.repeat||at!=="title"&&at!=="ended"&&at!=="pause"||(G.preventDefault(),at==="pause"?Rt():ut())});const fn=G=>{var te;G&&(window.parent===window||(te=navigator.userActivation)!=null&&te.hasBeenActive)&&G.focus({preventScroll:!0})};let at=null,ot=!1;function be(){const G=ot&&at===null;_.hidden===G&&(U=null,re=!0),_.hidden=!G,E.hidden=!G}let nt="title";const Fe=(G,te,me,J=!1)=>Pe("button",{id:G,type:"button",class:J?"toki-button toki-primary":"toki-button",text:te,onclick:me}),We=(G,te,me,J)=>Pe("div",{class:"toki-field"},[Pe("span",{class:"toki-label",text:G}),Pe("div",{class:"toki-segmented",role:"group","aria-label":G},te.map(ye=>Pe("button",{type:"button",class:"toki-segment","aria-pressed":String(me()===ye.id),text:ye.label,onclick:()=>{J(ye.id),ie(at)}})))]),L=(G,te,me,J,ye,ze)=>{const we=Pe("input",{type:"range",min:te,max:me,step:J,value:ye,"aria-label":G,oninput:()=>{ze(Number(we.value)),s()}});return Pe("label",{class:"toki-field"},[Pe("span",{class:"toki-label",text:G}),we])},w=(G,te,me)=>{const J=Pe("input",{type:"checkbox","aria-label":G,oninput:()=>{me(J.checked),s()}});return J.checked=te,Pe("label",{class:"toki-field toki-toggle"},[Pe("span",{class:"toki-label",text:G}),J])},B=()=>E0.length>0&&Mn.hasStore()?Fe("toki-store","Store",()=>Mn.openStore()):null;function ie(G){if(at=G,be(),T.hidden=G===null,T.dataset.screen=G??"",c.hidden=Q!=="playing"&&Q!=="paused",U=null,G===null){T.replaceChildren(),fn(u);return}let te;if(G==="title")te=Pe("div",{class:"toki-panel toki-title"},[Pe("h1",{text:Un(n.title)}),Pe("p",{class:"toki-tagline",text:Un(n.tagline)}),Pe("p",{class:"toki-briefing",text:Un(n.briefing)}),...(n.options||[]).map(me=>We(Un(me.label),me.choices.map(J=>({id:J.id,label:Un(J.label)})),()=>Ue[me.id],J=>{Ue[me.id]=J})),Pe("div",{class:"toki-row"},[Fe("toki-play","Play",ut,!0),B(),Fe("toki-settings","Settings",()=>{nt="title",ie("settings")}),Fe("toki-controls","Controls",()=>{nt="title",ie("controls")})])]);else if(G==="pause")te=Pe("div",{class:"toki-panel"},[Pe("h2",{text:"Paused"}),Pe("div",{class:"toki-column"},[Fe("toki-resume","Resume",Rt,!0),B(),Fe("toki-settings","Settings",()=>{nt="pause",ie("settings")}),Fe("toki-controls","Controls",()=>{nt="pause",ie("controls")}),Fe("toki-restart","Restart",ut),Fe("toki-title","Quit to title",q)])]);else if(G==="ended"){const me=Math.max(0,Math.floor(Ae.snapshot().score||0)),J=ye=>ye.toLocaleString("en-US");te=Pe("div",{class:`toki-panel toki-ended ${le?"toki-won":"toki-lost"}`},[Pe("p",{class:"toki-tagline",text:le?"Run complete":"Run over"}),Pe("h2",{text:Un(ve.title)||(le?"You made it":"Not this time")}),ve.reason?Pe("p",{class:"toki-briefing",text:Un(ve.reason)}):null,Pe("div",{class:"toki-scoreline"},[Pe("div",{class:"toki-score"},[Pe("span",{class:"toki-label",text:"Score"}),Pe("strong",{text:J(me)})]),Pe("div",{class:"toki-score toki-best"},[Pe("span",{class:"toki-label",text:ve.newBest?"New best":"Best"}),Pe("strong",{text:J(Math.max(r,me))})])]),ve.results.length?Pe("dl",{class:"toki-results"},ve.results.flatMap(ye=>[Pe("dt",{text:Un(ye.label)}),Pe("dd",{text:Un(ye.value)})])):null,Pe("div",{class:"toki-row"},[Fe("toki-again","Play again",ut,!0),!le&&pv&&Ae.resume&&Mn.hasContinue()?Fe("toki-continue","Continue",()=>Mn.offerContinue()):null,B(),Fe("toki-title","Title",q)])])}else if(G==="settings")te=Pe("div",{class:"toki-panel"},[Pe("h2",{text:"Settings"}),L("Volume",0,1,.05,t.volume,me=>{t.volume=me,N.gain.value=me}),L("Look sensitivity",.2,3,.1,t.sensitivity,me=>{t.sensitivity=me}),w("Invert look up and down",t.invertY,me=>{t.invertY=me}),We("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,me=>{t.quality=me,S.shadowMap.enabled=me!=="low",C=1,I=!1,A=0,P(),s()}),w("Reduce motion",t.reducedMotion,me=>{t.reducedMotion=me}),Pe("div",{class:"toki-row"},[Fe("toki-back","Back",()=>ie(nt),!0)])]);else{const me=[["Move",fv[0][1],"Left stick"],["Look",fv[1][1],"Right stick"],...ae.map(J=>[n.actions[J],hv[J].keyboard,hv[J].controller]),["Pause","Esc or P","Start"]];te=Pe("div",{class:"toki-panel"},[Pe("h2",{text:"Controls"}),Pe("table",{class:"toki-table"},[Pe("thead",{},[Pe("tr",{},[Pe("th",{text:""}),Pe("th",{text:"Keyboard and mouse"}),Pe("th",{text:"Controller"})])]),Pe("tbody",{},me.map(([J,ye,ze])=>Pe("tr",{},[Pe("th",{text:J}),Pe("td",{text:ye}),Pe("td",{text:ze})])))]),Pe("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Pe("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Pe("div",{class:"toki-row"},[Fe("toki-back","Back",()=>ie(nt),!0)])])}T.replaceChildren(te),T.scrollTop=0,fn(te.querySelector(".toki-primary"))}const se=()=>{var me;const G=e.clientWidth||1,te=e.clientHeight||1;P(),S.setSize(G,te,!1),Ae.camera.aspect=G/te,Ae.camera.updateProjectionMatrix(),d.width=G,d.height=te,U=null,re=!0,(me=Ae.resize)==null||me.call(Ae,G,te)};new ResizeObserver(se).observe(e),se();const fe=new $,xe=new $;let ce=Cu;const he=()=>{const G=Ae.scene,te={...Cu,environment:G.environment!==null,fog:G.fog!==null,post:typeof Ae.render=="function"};return G.traverseVisible(me=>{if(me instanceof ef){te.lights+=1,me.castShadow&&(te.shadowLights+=1);return}if(!(me instanceof ht))return;te.meshes+=1,me.castShadow&&(te.casters+=1);const J=Array.isArray(me.material)?me.material[0]:me.material;J&&(J instanceof en?(te.lit+=1,(J.map||J.bumpMap||J.normalMap||J.roughnessMap)&&(te.textured+=1),(J.bumpMap||J.normalMap)&&(te.relief+=1),(te.environment||J.envMap)&&(te.reflecting+=1)):J instanceof xw||J instanceof _w||J instanceof Eg?(te.lit+=1,(J.map||J.bumpMap||J.normalMap)&&(te.textured+=1),(J.bumpMap||J.normalMap)&&(te.relief+=1),!(J instanceof Eg)&&J.envMap&&(te.reflecting+=1)):J instanceof or?te.unlit+=1:te.custom+=1)}),te},Se=[];let H=performance.now(),de=0,ue=0;const Te=G=>{var Tt;const te=(G-H)/1e3;H=G;const me=Math.min(Math.max(te,0),1/20);if(ue+=1,re){re=!1;const Nt=z.layout();for(const $t of pe)$t(Nt)}Q==="playing"?(ge.beginFrame(me),Ae.update(me,ge),Ze+=1,Xe+=me):(Q==="title"||Q==="ended")&&((Tt=Ae.idle)==null||Tt.call(Ae,me)),S.info.reset(),Ae.render?Ae.render(S):S.render(Ae.scene,Ae.camera);const J=te>.25;Q!=="paused"&&!J&&(Se.push(te),Se.length>90&&Se.shift());const ye=Se.reduce((Nt,$t)=>Nt+$t,0)/Math.max(1,Se.length),ze=ye>0?1/ye:0;if(ue%6===0&&k.state==="running"){V.getFloatTimeDomainData(O);let Nt=0;for(let $t=0;$t<O.length;$t+=1)Nt+=O[$t]*O[$t];D=Math.max(D,Math.sqrt(Nt/O.length))}if(J)de=0;else if(Q!=="paused"&&Se.length>=45&&!I){if(A>0)ze<A*1.1&&(I=!0,C=1,P(),Se.length=0),A=0,de=0;else if(de=ze<50?de+te:0,de>1.5&&C>.5){const Nt=C===1;Nt&&(A=ze),C=Math.max(.5,C*(Nt?.7:.85)),P(),de=0,Se.length=0}}(ue===2||ue%60===0)&&(ce=he());const we=Ae.snapshot();Ae.camera.getWorldPosition(xe),Ae.camera.getWorldDirection(fe);const Je={phase:Q,score:Math.max(0,Math.floor(we.score||0)),progress:Math.min(1,Math.max(0,we.progress||0)),health:Math.min(1,Math.max(0,we.health??1)),stats:we.stats||{},tick:Ze,runSeconds:Xe,fps:ze,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,look:ce,audioPeak:D,camera:[xe.x,xe.y,xe.z],yaw:Math.atan2(fe.x,fe.z),pitch:Math.asin(Math.max(-1,Math.min(1,fe.y))),device:ge.device};Mn.report(Je),ue===2&&Mn.ready(),window.requestAnimationFrame(Te)};ie("title"),window.requestAnimationFrame(Te)}function N3(){const n=Io.useRef(null),e=Io.useRef(!1);return Io.useEffect(()=>{e.current||!n.current||(e.current=!0,D3(E3,n.current))},[]),bv.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}Px(document.getElementById("root")).render(bv.jsx(N3,{}));
