(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var bv={exports:{}},Vu={},Av={exports:{}},lt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rl=Symbol.for("react.element"),kx=Symbol.for("react.portal"),Bx=Symbol.for("react.fragment"),Hx=Symbol.for("react.strict_mode"),Gx=Symbol.for("react.profiler"),Vx=Symbol.for("react.provider"),Wx=Symbol.for("react.context"),Xx=Symbol.for("react.forward_ref"),Yx=Symbol.for("react.suspense"),$x=Symbol.for("react.memo"),qx=Symbol.for("react.lazy"),W0=Symbol.iterator;function Kx(n){return n===null||typeof n!="object"?null:(n=W0&&n[W0]||n["@@iterator"],typeof n=="function"?n:null)}var Rv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Cv=Object.assign,Pv={};function to(n,e,t){this.props=n,this.context=e,this.refs=Pv,this.updater=t||Rv}to.prototype.isReactComponent={};to.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};to.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function Lv(){}Lv.prototype=to.prototype;function mp(n,e,t){this.props=n,this.context=e,this.refs=Pv,this.updater=t||Rv}var gp=mp.prototype=new Lv;gp.constructor=mp;Cv(gp,to.prototype);gp.isPureReactComponent=!0;var X0=Array.isArray,Iv=Object.prototype.hasOwnProperty,vp={current:null},Dv={key:!0,ref:!0,__self:!0,__source:!0};function Nv(n,e,t){var i,r={},s=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(s=""+e.key),e)Iv.call(e,i)&&!Dv.hasOwnProperty(i)&&(r[i]=e[i]);var o=arguments.length-2;if(o===1)r.children=t;else if(1<o){for(var l=Array(o),c=0;c<o;c++)l[c]=arguments[c+2];r.children=l}if(n&&n.defaultProps)for(i in o=n.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return{$$typeof:Rl,type:n,key:s,ref:a,props:r,_owner:vp.current}}function Zx(n,e){return{$$typeof:Rl,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function _p(n){return typeof n=="object"&&n!==null&&n.$$typeof===Rl}function Qx(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var Y0=/\/+/g;function dh(n,e){return typeof n=="object"&&n!==null&&n.key!=null?Qx(""+n.key):e.toString(36)}function kc(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var a=!1;if(n===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(n.$$typeof){case Rl:case kx:a=!0}}if(a)return a=n,r=r(a),n=i===""?"."+dh(a,0):i,X0(r)?(t="",n!=null&&(t=n.replace(Y0,"$&/")+"/"),kc(r,e,t,"",function(c){return c})):r!=null&&(_p(r)&&(r=Zx(r,t+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(Y0,"$&/")+"/")+n)),e.push(r)),1;if(a=0,i=i===""?".":i+":",X0(n))for(var o=0;o<n.length;o++){s=n[o];var l=i+dh(s,o);a+=kc(s,e,t,l,r)}else if(l=Kx(n),typeof l=="function")for(n=l.call(n),o=0;!(s=n.next()).done;)s=s.value,l=i+dh(s,o++),a+=kc(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function Ol(n,e,t){if(n==null)return n;var i=[],r=0;return kc(n,i,"","",function(s){return e.call(t,s,r++)}),i}function Jx(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var qn={current:null},Bc={transition:null},jx={ReactCurrentDispatcher:qn,ReactCurrentBatchConfig:Bc,ReactCurrentOwner:vp};function Uv(){throw Error("act(...) is not supported in production builds of React.")}lt.Children={map:Ol,forEach:function(n,e,t){Ol(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return Ol(n,function(){e++}),e},toArray:function(n){return Ol(n,function(e){return e})||[]},only:function(n){if(!_p(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};lt.Component=to;lt.Fragment=Bx;lt.Profiler=Gx;lt.PureComponent=mp;lt.StrictMode=Hx;lt.Suspense=Yx;lt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=jx;lt.act=Uv;lt.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=Cv({},n.props),r=n.key,s=n.ref,a=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,a=vp.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var o=n.type.defaultProps;for(l in e)Iv.call(e,l)&&!Dv.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&o!==void 0?o[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){o=Array(l);for(var c=0;c<l;c++)o[c]=arguments[c+2];i.children=o}return{$$typeof:Rl,type:n.type,key:r,ref:s,props:i,_owner:a}};lt.createContext=function(n){return n={$$typeof:Wx,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:Vx,_context:n},n.Consumer=n};lt.createElement=Nv;lt.createFactory=function(n){var e=Nv.bind(null,n);return e.type=n,e};lt.createRef=function(){return{current:null}};lt.forwardRef=function(n){return{$$typeof:Xx,render:n}};lt.isValidElement=_p;lt.lazy=function(n){return{$$typeof:qx,_payload:{_status:-1,_result:n},_init:Jx}};lt.memo=function(n,e){return{$$typeof:$x,type:n,compare:e===void 0?null:e}};lt.startTransition=function(n){var e=Bc.transition;Bc.transition={};try{n()}finally{Bc.transition=e}};lt.unstable_act=Uv;lt.useCallback=function(n,e){return qn.current.useCallback(n,e)};lt.useContext=function(n){return qn.current.useContext(n)};lt.useDebugValue=function(){};lt.useDeferredValue=function(n){return qn.current.useDeferredValue(n)};lt.useEffect=function(n,e){return qn.current.useEffect(n,e)};lt.useId=function(){return qn.current.useId()};lt.useImperativeHandle=function(n,e,t){return qn.current.useImperativeHandle(n,e,t)};lt.useInsertionEffect=function(n,e){return qn.current.useInsertionEffect(n,e)};lt.useLayoutEffect=function(n,e){return qn.current.useLayoutEffect(n,e)};lt.useMemo=function(n,e){return qn.current.useMemo(n,e)};lt.useReducer=function(n,e,t){return qn.current.useReducer(n,e,t)};lt.useRef=function(n){return qn.current.useRef(n)};lt.useState=function(n){return qn.current.useState(n)};lt.useSyncExternalStore=function(n,e,t){return qn.current.useSyncExternalStore(n,e,t)};lt.useTransition=function(){return qn.current.useTransition()};lt.version="18.3.1";Av.exports=lt;var ko=Av.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ey=ko,ty=Symbol.for("react.element"),ny=Symbol.for("react.fragment"),iy=Object.prototype.hasOwnProperty,ry=ey.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,sy={key:!0,ref:!0,__self:!0,__source:!0};function Fv(n,e,t){var i,r={},s=null,a=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)iy.call(e,i)&&!sy.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:ty,type:n,key:s,ref:a,props:r,_owner:ry.current}}Vu.Fragment=ny;Vu.jsx=Fv;Vu.jsxs=Fv;bv.exports=Vu;var Ov=bv.exports;const Hc={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},ay="arcade-sdk",oy="arcade-host",zv=2,bf=/^[a-z][a-z0-9-]{1,23}$/,kv=4096;let Gc={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:Hc,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},$0=!1,Af=new Set,Rf="",Cf=null,Bo=!1,Pf=null,Lo=!1,Vc="",Io=null;function Ms(n){window.parent!==window&&window.parent.postMessage({ns:ay,v:zv,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==oy||e.v!==zv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(Af=new Set(e.owned.filter(t=>typeof t=="string"&&bf.test(t))),typeof e.saved=="string"&&e.saved.length<=kv&&(Rf=e.saved),Lo=e.store===!0,Vc=typeof e.coin=="string"&&bf.test(e.coin)?e.coin:"",Io==null||Io(),Io=null):e.type==="continue"&&Bo&&Cf?(Bo=!1,Cf()):e.type==="pause"&&Pf&&Pf())});function ly(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);Io=()=>{window.clearTimeout(t),e()},Ms({type:"hello"})})}const wn={ready(){$0||($0=!0,Ms({type:"ready"}))},gameplayStart(){Bo=!1,Ms({type:"gameplayStart"})},gameOver(n,e){Bo=!e,Ms({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){Gc=n},owns(n){return Af.has(n)},setOwnedForPreview(n){Af=new Set(n.filter(e=>bf.test(e)))},onContinue(n){Cf=n},onPause(n){Pf=n},hasStore(){return Lo},hasContinue(){return Lo&&Vc!==""},openStore(){Lo&&Ms({type:"store"})},offerContinue(){Lo&&Vc&&Bo&&Ms({type:"store",item:Vc})},loadSaved(){return Rf},save(n){n.length>kv||(Rf=n,Ms({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...Gc,stats:{...Gc.stats},camera:[...Gc.camera]}),writable:!1,configurable:!1});var Bv={exports:{}},xi={},Hv={exports:{}},Gv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(H,B){var K=H.length;H.push(B);e:for(;0<K;){var te=K-1>>>1,ve=H[te];if(0<r(ve,B))H[te]=B,H[K]=ve,K=te;else break e}}function t(H){return H.length===0?null:H[0]}function i(H){if(H.length===0)return null;var B=H[0],K=H.pop();if(K!==B){H[0]=K;e:for(var te=0,ve=H.length,we=ve>>>1;te<we;){var J=2*(te+1)-1,Y=H[J],L=J+1,ee=H[L];if(0>r(Y,K))L<ve&&0>r(ee,Y)?(H[te]=ee,H[L]=K,te=L):(H[te]=Y,H[J]=K,te=J);else if(L<ve&&0>r(ee,K))H[te]=ee,H[L]=K,te=L;else break e}}return B}function r(H,B){var K=H.sortIndex-B.sortIndex;return K!==0?K:H.id-B.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var a=Date,o=a.now();n.unstable_now=function(){return a.now()-o}}var l=[],c=[],h=1,f=null,d=3,p=!1,g=!1,w=!1,M=typeof setTimeout=="function"?setTimeout:null,u=typeof clearTimeout=="function"?clearTimeout:null,_=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function y(H){for(var B=t(c);B!==null;){if(B.callback===null)i(c);else if(B.startTime<=H)i(c),B.sortIndex=B.expirationTime,e(l,B);else break;B=t(c)}}function x(H){if(w=!1,y(H),!g)if(t(l)!==null)g=!0,V(m);else{var B=t(c);B!==null&&D(x,B.startTime-H)}}function m(H,B){g=!1,w&&(w=!1,u(S),S=-1),p=!0;var K=d;try{for(y(B),f=t(l);f!==null&&(!(f.expirationTime>B)||H&&!I());){var te=f.callback;if(typeof te=="function"){f.callback=null,d=f.priorityLevel;var ve=te(f.expirationTime<=B);B=n.unstable_now(),typeof ve=="function"?f.callback=ve:f===t(l)&&i(l),y(B)}else i(l);f=t(l)}if(f!==null)var we=!0;else{var J=t(c);J!==null&&D(x,J.startTime-B),we=!1}return we}finally{f=null,d=K,p=!1}}var E=!1,v=null,S=-1,R=5,A=-1;function I(){return!(n.unstable_now()-A<R)}function C(){if(v!==null){var H=n.unstable_now();A=H;var B=!0;try{B=v(!0,H)}finally{B?z():(E=!1,v=null)}}else E=!1}var z;if(typeof _=="function")z=function(){_(C)};else if(typeof MessageChannel<"u"){var F=new MessageChannel,$=F.port2;F.port1.onmessage=C,z=function(){$.postMessage(null)}}else z=function(){M(C,0)};function V(H){v=H,E||(E=!0,z())}function D(H,B){S=M(function(){H(n.unstable_now())},B)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(H){H.callback=null},n.unstable_continueExecution=function(){g||p||(g=!0,V(m))},n.unstable_forceFrameRate=function(H){0>H||125<H?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<H?Math.floor(1e3/H):5},n.unstable_getCurrentPriorityLevel=function(){return d},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(H){switch(d){case 1:case 2:case 3:var B=3;break;default:B=d}var K=d;d=B;try{return H()}finally{d=K}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(H,B){switch(H){case 1:case 2:case 3:case 4:case 5:break;default:H=3}var K=d;d=H;try{return B()}finally{d=K}},n.unstable_scheduleCallback=function(H,B,K){var te=n.unstable_now();switch(typeof K=="object"&&K!==null?(K=K.delay,K=typeof K=="number"&&0<K?te+K:te):K=te,H){case 1:var ve=-1;break;case 2:ve=250;break;case 5:ve=1073741823;break;case 4:ve=1e4;break;default:ve=5e3}return ve=K+ve,H={id:h++,callback:B,priorityLevel:H,startTime:K,expirationTime:ve,sortIndex:-1},K>te?(H.sortIndex=K,e(c,H),t(l)===null&&H===t(c)&&(w?(u(S),S=-1):w=!0,D(x,K-te))):(H.sortIndex=ve,e(l,H),g||p||(g=!0,V(m))),H},n.unstable_shouldYield=I,n.unstable_wrapCallback=function(H){var B=d;return function(){var K=d;d=B;try{return H.apply(this,arguments)}finally{d=K}}}})(Gv);Hv.exports=Gv;var cy=Hv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var uy=ko,_i=cy;function be(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Vv=new Set,tl={};function ks(n,e){Ha(n,e),Ha(n+"Capture",e)}function Ha(n,e){for(tl[n]=e,n=0;n<e.length;n++)Vv.add(e[n])}var Ar=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Lf=Object.prototype.hasOwnProperty,hy=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,q0={},K0={};function fy(n){return Lf.call(K0,n)?!0:Lf.call(q0,n)?!1:hy.test(n)?K0[n]=!0:(q0[n]=!0,!1)}function dy(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function py(n,e,t,i){if(e===null||typeof e>"u"||dy(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Kn(n,e,t,i,r,s,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=a}var yn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){yn[n]=new Kn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];yn[e]=new Kn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){yn[n]=new Kn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){yn[n]=new Kn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){yn[n]=new Kn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){yn[n]=new Kn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){yn[n]=new Kn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){yn[n]=new Kn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){yn[n]=new Kn(n,5,!1,n.toLowerCase(),null,!1,!1)});var xp=/[\-:]([a-z])/g;function yp(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(xp,yp);yn[e]=new Kn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(xp,yp);yn[e]=new Kn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(xp,yp);yn[e]=new Kn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){yn[n]=new Kn(n,1,!1,n.toLowerCase(),null,!1,!1)});yn.xlinkHref=new Kn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){yn[n]=new Kn(n,1,!1,n.toLowerCase(),null,!0,!0)});function Mp(n,e,t,i){var r=yn.hasOwnProperty(e)?yn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(py(e,t,r,i)&&(t=null),i||r===null?fy(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var Ir=uy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,zl=Symbol.for("react.element"),va=Symbol.for("react.portal"),_a=Symbol.for("react.fragment"),Sp=Symbol.for("react.strict_mode"),If=Symbol.for("react.profiler"),Wv=Symbol.for("react.provider"),Xv=Symbol.for("react.context"),wp=Symbol.for("react.forward_ref"),Df=Symbol.for("react.suspense"),Nf=Symbol.for("react.suspense_list"),Ep=Symbol.for("react.memo"),Gr=Symbol.for("react.lazy"),Yv=Symbol.for("react.offscreen"),Z0=Symbol.iterator;function lo(n){return n===null||typeof n!="object"?null:(n=Z0&&n[Z0]||n["@@iterator"],typeof n=="function"?n:null)}var Yt=Object.assign,ph;function Do(n){if(ph===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);ph=e&&e[1]||""}return`
`+ph+n}var mh=!1;function gh(n,e){if(!n||mh)return"";mh=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(n,[],e)}else{try{e.call()}catch(c){i=c}n.call(e.prototype)}else{try{throw Error()}catch(c){i=c}n()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),a=r.length-1,o=s.length-1;1<=a&&0<=o&&r[a]!==s[o];)o--;for(;1<=a&&0<=o;a--,o--)if(r[a]!==s[o]){if(a!==1||o!==1)do if(a--,o--,0>o||r[a]!==s[o]){var l=`
`+r[a].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=a&&0<=o);break}}}finally{mh=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?Do(n):""}function my(n){switch(n.tag){case 5:return Do(n.type);case 16:return Do("Lazy");case 13:return Do("Suspense");case 19:return Do("SuspenseList");case 0:case 2:case 15:return n=gh(n.type,!1),n;case 11:return n=gh(n.type.render,!1),n;case 1:return n=gh(n.type,!0),n;default:return""}}function Uf(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case _a:return"Fragment";case va:return"Portal";case If:return"Profiler";case Sp:return"StrictMode";case Df:return"Suspense";case Nf:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case Xv:return(n.displayName||"Context")+".Consumer";case Wv:return(n._context.displayName||"Context")+".Provider";case wp:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Ep:return e=n.displayName||null,e!==null?e:Uf(n.type)||"Memo";case Gr:e=n._payload,n=n._init;try{return Uf(n(e))}catch{}}return null}function gy(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Uf(e);case 8:return e===Sp?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function os(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function $v(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function vy(n){var e=$v(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function kl(n){n._valueTracker||(n._valueTracker=vy(n))}function qv(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=$v(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function lu(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Ff(n,e){var t=e.checked;return Yt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function Q0(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=os(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Kv(n,e){e=e.checked,e!=null&&Mp(n,"checked",e,!1)}function Of(n,e){Kv(n,e);var t=os(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?zf(n,e.type,t):e.hasOwnProperty("defaultValue")&&zf(n,e.type,os(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function J0(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function zf(n,e,t){(e!=="number"||lu(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var No=Array.isArray;function La(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+os(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function kf(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(be(91));return Yt({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function j0(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(be(92));if(No(t)){if(1<t.length)throw Error(be(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:os(t)}}function Zv(n,e){var t=os(e.value),i=os(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function em(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function Qv(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Bf(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?Qv(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Bl,Jv=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(Bl=Bl||document.createElement("div"),Bl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Bl.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function nl(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var Ho={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},_y=["Webkit","ms","Moz","O"];Object.keys(Ho).forEach(function(n){_y.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),Ho[e]=Ho[n]})});function jv(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||Ho.hasOwnProperty(n)&&Ho[n]?(""+e).trim():e+"px"}function e1(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=jv(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var xy=Yt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Hf(n,e){if(e){if(xy[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(be(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(be(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(be(61))}if(e.style!=null&&typeof e.style!="object")throw Error(be(62))}}function Gf(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Vf=null;function Tp(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Wf=null,Ia=null,Da=null;function tm(n){if(n=Ll(n)){if(typeof Wf!="function")throw Error(be(280));var e=n.stateNode;e&&(e=qu(e),Wf(n.stateNode,n.type,e))}}function t1(n){Ia?Da?Da.push(n):Da=[n]:Ia=n}function n1(){if(Ia){var n=Ia,e=Da;if(Da=Ia=null,tm(n),e)for(n=0;n<e.length;n++)tm(e[n])}}function i1(n,e){return n(e)}function r1(){}var vh=!1;function s1(n,e,t){if(vh)return n(e,t);vh=!0;try{return i1(n,e,t)}finally{vh=!1,(Ia!==null||Da!==null)&&(r1(),n1())}}function il(n,e){var t=n.stateNode;if(t===null)return null;var i=qu(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(be(231,e,typeof t));return t}var Xf=!1;if(Ar)try{var co={};Object.defineProperty(co,"passive",{get:function(){Xf=!0}}),window.addEventListener("test",co,co),window.removeEventListener("test",co,co)}catch{Xf=!1}function yy(n,e,t,i,r,s,a,o,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(t,c)}catch(h){this.onError(h)}}var Go=!1,cu=null,uu=!1,Yf=null,My={onError:function(n){Go=!0,cu=n}};function Sy(n,e,t,i,r,s,a,o,l){Go=!1,cu=null,yy.apply(My,arguments)}function wy(n,e,t,i,r,s,a,o,l){if(Sy.apply(this,arguments),Go){if(Go){var c=cu;Go=!1,cu=null}else throw Error(be(198));uu||(uu=!0,Yf=c)}}function Bs(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function a1(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function nm(n){if(Bs(n)!==n)throw Error(be(188))}function Ey(n){var e=n.alternate;if(!e){if(e=Bs(n),e===null)throw Error(be(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return nm(r),n;if(s===i)return nm(r),e;s=s.sibling}throw Error(be(188))}if(t.return!==i.return)t=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===t){a=!0,t=r,i=s;break}if(o===i){a=!0,i=r,t=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===t){a=!0,t=s,i=r;break}if(o===i){a=!0,i=s,t=r;break}o=o.sibling}if(!a)throw Error(be(189))}}if(t.alternate!==i)throw Error(be(190))}if(t.tag!==3)throw Error(be(188));return t.stateNode.current===t?n:e}function o1(n){return n=Ey(n),n!==null?l1(n):null}function l1(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=l1(n);if(e!==null)return e;n=n.sibling}return null}var c1=_i.unstable_scheduleCallback,im=_i.unstable_cancelCallback,Ty=_i.unstable_shouldYield,by=_i.unstable_requestPaint,Kt=_i.unstable_now,Ay=_i.unstable_getCurrentPriorityLevel,bp=_i.unstable_ImmediatePriority,u1=_i.unstable_UserBlockingPriority,hu=_i.unstable_NormalPriority,Ry=_i.unstable_LowPriority,h1=_i.unstable_IdlePriority,Wu=null,sr=null;function Cy(n){if(sr&&typeof sr.onCommitFiberRoot=="function")try{sr.onCommitFiberRoot(Wu,n,void 0,(n.current.flags&128)===128)}catch{}}var Xi=Math.clz32?Math.clz32:Iy,Py=Math.log,Ly=Math.LN2;function Iy(n){return n>>>=0,n===0?32:31-(Py(n)/Ly|0)|0}var Hl=64,Gl=4194304;function Uo(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function fu(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,a=t&268435455;if(a!==0){var o=a&~r;o!==0?i=Uo(o):(s&=a,s!==0&&(i=Uo(s)))}else a=t&~r,a!==0?i=Uo(a):s!==0&&(i=Uo(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Xi(e),r=1<<t,i|=n[t],e&=~r;return i}function Dy(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ny(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var a=31-Xi(s),o=1<<a,l=r[a];l===-1?(!(o&t)||o&i)&&(r[a]=Dy(o,e)):l<=e&&(n.expiredLanes|=o),s&=~o}}function $f(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function f1(){var n=Hl;return Hl<<=1,!(Hl&4194240)&&(Hl=64),n}function _h(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function Cl(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Xi(e),n[e]=t}function Uy(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Xi(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function Ap(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Xi(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var bt=0;function d1(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var p1,Rp,m1,g1,v1,qf=!1,Vl=[],jr=null,es=null,ts=null,rl=new Map,sl=new Map,Xr=[],Fy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function rm(n,e){switch(n){case"focusin":case"focusout":jr=null;break;case"dragenter":case"dragleave":es=null;break;case"mouseover":case"mouseout":ts=null;break;case"pointerover":case"pointerout":rl.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":sl.delete(e.pointerId)}}function uo(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Ll(e),e!==null&&Rp(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function Oy(n,e,t,i,r){switch(e){case"focusin":return jr=uo(jr,n,e,t,i,r),!0;case"dragenter":return es=uo(es,n,e,t,i,r),!0;case"mouseover":return ts=uo(ts,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return rl.set(s,uo(rl.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,sl.set(s,uo(sl.get(s)||null,n,e,t,i,r)),!0}return!1}function _1(n){var e=Ts(n.target);if(e!==null){var t=Bs(e);if(t!==null){if(e=t.tag,e===13){if(e=a1(t),e!==null){n.blockedOn=e,v1(n.priority,function(){m1(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Wc(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=Kf(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);Vf=i,t.target.dispatchEvent(i),Vf=null}else return e=Ll(t),e!==null&&Rp(e),n.blockedOn=t,!1;e.shift()}return!0}function sm(n,e,t){Wc(n)&&t.delete(e)}function zy(){qf=!1,jr!==null&&Wc(jr)&&(jr=null),es!==null&&Wc(es)&&(es=null),ts!==null&&Wc(ts)&&(ts=null),rl.forEach(sm),sl.forEach(sm)}function ho(n,e){n.blockedOn===e&&(n.blockedOn=null,qf||(qf=!0,_i.unstable_scheduleCallback(_i.unstable_NormalPriority,zy)))}function al(n){function e(r){return ho(r,n)}if(0<Vl.length){ho(Vl[0],n);for(var t=1;t<Vl.length;t++){var i=Vl[t];i.blockedOn===n&&(i.blockedOn=null)}}for(jr!==null&&ho(jr,n),es!==null&&ho(es,n),ts!==null&&ho(ts,n),rl.forEach(e),sl.forEach(e),t=0;t<Xr.length;t++)i=Xr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Xr.length&&(t=Xr[0],t.blockedOn===null);)_1(t),t.blockedOn===null&&Xr.shift()}var Na=Ir.ReactCurrentBatchConfig,du=!0;function ky(n,e,t,i){var r=bt,s=Na.transition;Na.transition=null;try{bt=1,Cp(n,e,t,i)}finally{bt=r,Na.transition=s}}function By(n,e,t,i){var r=bt,s=Na.transition;Na.transition=null;try{bt=4,Cp(n,e,t,i)}finally{bt=r,Na.transition=s}}function Cp(n,e,t,i){if(du){var r=Kf(n,e,t,i);if(r===null)Rh(n,e,i,pu,t),rm(n,i);else if(Oy(r,n,e,t,i))i.stopPropagation();else if(rm(n,i),e&4&&-1<Fy.indexOf(n)){for(;r!==null;){var s=Ll(r);if(s!==null&&p1(s),s=Kf(n,e,t,i),s===null&&Rh(n,e,i,pu,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else Rh(n,e,i,null,t)}}var pu=null;function Kf(n,e,t,i){if(pu=null,n=Tp(i),n=Ts(n),n!==null)if(e=Bs(n),e===null)n=null;else if(t=e.tag,t===13){if(n=a1(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return pu=n,null}function x1(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Ay()){case bp:return 1;case u1:return 4;case hu:case Ry:return 16;case h1:return 536870912;default:return 16}default:return 16}}var Kr=null,Pp=null,Xc=null;function y1(){if(Xc)return Xc;var n,e=Pp,t=e.length,i,r="value"in Kr?Kr.value:Kr.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var a=t-n;for(i=1;i<=a&&e[t-i]===r[s-i];i++);return Xc=r.slice(n,1<i?1-i:void 0)}function Yc(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function Wl(){return!0}function am(){return!1}function yi(n){function e(t,i,r,s,a){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in n)n.hasOwnProperty(o)&&(t=n[o],this[o]=t?t(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Wl:am,this.isPropagationStopped=am,this}return Yt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Wl)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Wl)},persist:function(){},isPersistent:Wl}),e}var no={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Lp=yi(no),Pl=Yt({},no,{view:0,detail:0}),Hy=yi(Pl),xh,yh,fo,Xu=Yt({},Pl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ip,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==fo&&(fo&&n.type==="mousemove"?(xh=n.screenX-fo.screenX,yh=n.screenY-fo.screenY):yh=xh=0,fo=n),xh)},movementY:function(n){return"movementY"in n?n.movementY:yh}}),om=yi(Xu),Gy=Yt({},Xu,{dataTransfer:0}),Vy=yi(Gy),Wy=Yt({},Pl,{relatedTarget:0}),Mh=yi(Wy),Xy=Yt({},no,{animationName:0,elapsedTime:0,pseudoElement:0}),Yy=yi(Xy),$y=Yt({},no,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),qy=yi($y),Ky=Yt({},no,{data:0}),lm=yi(Ky),Zy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Qy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Jy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function jy(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=Jy[n])?!!e[n]:!1}function Ip(){return jy}var eM=Yt({},Pl,{key:function(n){if(n.key){var e=Zy[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=Yc(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?Qy[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ip,charCode:function(n){return n.type==="keypress"?Yc(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Yc(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),tM=yi(eM),nM=Yt({},Xu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),cm=yi(nM),iM=Yt({},Pl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ip}),rM=yi(iM),sM=Yt({},no,{propertyName:0,elapsedTime:0,pseudoElement:0}),aM=yi(sM),oM=Yt({},Xu,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),lM=yi(oM),cM=[9,13,27,32],Dp=Ar&&"CompositionEvent"in window,Vo=null;Ar&&"documentMode"in document&&(Vo=document.documentMode);var uM=Ar&&"TextEvent"in window&&!Vo,M1=Ar&&(!Dp||Vo&&8<Vo&&11>=Vo),um=" ",hm=!1;function S1(n,e){switch(n){case"keyup":return cM.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function w1(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var xa=!1;function hM(n,e){switch(n){case"compositionend":return w1(e);case"keypress":return e.which!==32?null:(hm=!0,um);case"textInput":return n=e.data,n===um&&hm?null:n;default:return null}}function fM(n,e){if(xa)return n==="compositionend"||!Dp&&S1(n,e)?(n=y1(),Xc=Pp=Kr=null,xa=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return M1&&e.locale!=="ko"?null:e.data;default:return null}}var dM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function fm(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!dM[n.type]:e==="textarea"}function E1(n,e,t,i){t1(i),e=mu(e,"onChange"),0<e.length&&(t=new Lp("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var Wo=null,ol=null;function pM(n){U1(n,0)}function Yu(n){var e=Sa(n);if(qv(e))return n}function mM(n,e){if(n==="change")return e}var T1=!1;if(Ar){var Sh;if(Ar){var wh="oninput"in document;if(!wh){var dm=document.createElement("div");dm.setAttribute("oninput","return;"),wh=typeof dm.oninput=="function"}Sh=wh}else Sh=!1;T1=Sh&&(!document.documentMode||9<document.documentMode)}function pm(){Wo&&(Wo.detachEvent("onpropertychange",b1),ol=Wo=null)}function b1(n){if(n.propertyName==="value"&&Yu(ol)){var e=[];E1(e,ol,n,Tp(n)),s1(pM,e)}}function gM(n,e,t){n==="focusin"?(pm(),Wo=e,ol=t,Wo.attachEvent("onpropertychange",b1)):n==="focusout"&&pm()}function vM(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Yu(ol)}function _M(n,e){if(n==="click")return Yu(e)}function xM(n,e){if(n==="input"||n==="change")return Yu(e)}function yM(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var $i=typeof Object.is=="function"?Object.is:yM;function ll(n,e){if($i(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!Lf.call(e,r)||!$i(n[r],e[r]))return!1}return!0}function mm(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function gm(n,e){var t=mm(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=mm(t)}}function A1(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?A1(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function R1(){for(var n=window,e=lu();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=lu(n.document)}return e}function Np(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function MM(n){var e=R1(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&A1(t.ownerDocument.documentElement,t)){if(i!==null&&Np(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=gm(t,s);var a=gm(t,i);r&&a&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==a.node||n.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var SM=Ar&&"documentMode"in document&&11>=document.documentMode,ya=null,Zf=null,Xo=null,Qf=!1;function vm(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Qf||ya==null||ya!==lu(i)||(i=ya,"selectionStart"in i&&Np(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Xo&&ll(Xo,i)||(Xo=i,i=mu(Zf,"onSelect"),0<i.length&&(e=new Lp("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=ya)))}function Xl(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var Ma={animationend:Xl("Animation","AnimationEnd"),animationiteration:Xl("Animation","AnimationIteration"),animationstart:Xl("Animation","AnimationStart"),transitionend:Xl("Transition","TransitionEnd")},Eh={},C1={};Ar&&(C1=document.createElement("div").style,"AnimationEvent"in window||(delete Ma.animationend.animation,delete Ma.animationiteration.animation,delete Ma.animationstart.animation),"TransitionEvent"in window||delete Ma.transitionend.transition);function $u(n){if(Eh[n])return Eh[n];if(!Ma[n])return n;var e=Ma[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in C1)return Eh[n]=e[t];return n}var P1=$u("animationend"),L1=$u("animationiteration"),I1=$u("animationstart"),D1=$u("transitionend"),N1=new Map,_m="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function us(n,e){N1.set(n,e),ks(e,[n])}for(var Th=0;Th<_m.length;Th++){var bh=_m[Th],wM=bh.toLowerCase(),EM=bh[0].toUpperCase()+bh.slice(1);us(wM,"on"+EM)}us(P1,"onAnimationEnd");us(L1,"onAnimationIteration");us(I1,"onAnimationStart");us("dblclick","onDoubleClick");us("focusin","onFocus");us("focusout","onBlur");us(D1,"onTransitionEnd");Ha("onMouseEnter",["mouseout","mouseover"]);Ha("onMouseLeave",["mouseout","mouseover"]);Ha("onPointerEnter",["pointerout","pointerover"]);Ha("onPointerLeave",["pointerout","pointerover"]);ks("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ks("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ks("onBeforeInput",["compositionend","keypress","textInput","paste"]);ks("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ks("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ks("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Fo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),TM=new Set("cancel close invalid load scroll toggle".split(" ").concat(Fo));function xm(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,wy(i,e,void 0,n),n.currentTarget=null}function U1(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==s&&r.isPropagationStopped())break e;xm(r,o,c),s=l}else for(a=0;a<i.length;a++){if(o=i[a],l=o.instance,c=o.currentTarget,o=o.listener,l!==s&&r.isPropagationStopped())break e;xm(r,o,c),s=l}}}if(uu)throw n=Yf,uu=!1,Yf=null,n}function Dt(n,e){var t=e[nd];t===void 0&&(t=e[nd]=new Set);var i=n+"__bubble";t.has(i)||(F1(e,n,2,!1),t.add(i))}function Ah(n,e,t){var i=0;e&&(i|=4),F1(t,n,i,e)}var Yl="_reactListening"+Math.random().toString(36).slice(2);function cl(n){if(!n[Yl]){n[Yl]=!0,Vv.forEach(function(t){t!=="selectionchange"&&(TM.has(t)||Ah(t,!1,n),Ah(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Yl]||(e[Yl]=!0,Ah("selectionchange",!1,e))}}function F1(n,e,t,i){switch(x1(e)){case 1:var r=ky;break;case 4:r=By;break;default:r=Cp}t=r.bind(null,e,t,n),r=void 0,!Xf||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function Rh(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var l=a.tag;if((l===3||l===4)&&(l=a.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;a=a.return}for(;o!==null;){if(a=Ts(o),a===null)return;if(l=a.tag,l===5||l===6){i=s=a;continue e}o=o.parentNode}}i=i.return}s1(function(){var c=s,h=Tp(t),f=[];e:{var d=N1.get(n);if(d!==void 0){var p=Lp,g=n;switch(n){case"keypress":if(Yc(t)===0)break e;case"keydown":case"keyup":p=tM;break;case"focusin":g="focus",p=Mh;break;case"focusout":g="blur",p=Mh;break;case"beforeblur":case"afterblur":p=Mh;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=om;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=Vy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=rM;break;case P1:case L1:case I1:p=Yy;break;case D1:p=aM;break;case"scroll":p=Hy;break;case"wheel":p=lM;break;case"copy":case"cut":case"paste":p=qy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=cm}var w=(e&4)!==0,M=!w&&n==="scroll",u=w?d!==null?d+"Capture":null:d;w=[];for(var _=c,y;_!==null;){y=_;var x=y.stateNode;if(y.tag===5&&x!==null&&(y=x,u!==null&&(x=il(_,u),x!=null&&w.push(ul(_,x,y)))),M)break;_=_.return}0<w.length&&(d=new p(d,g,null,t,h),f.push({event:d,listeners:w}))}}if(!(e&7)){e:{if(d=n==="mouseover"||n==="pointerover",p=n==="mouseout"||n==="pointerout",d&&t!==Vf&&(g=t.relatedTarget||t.fromElement)&&(Ts(g)||g[Rr]))break e;if((p||d)&&(d=h.window===h?h:(d=h.ownerDocument)?d.defaultView||d.parentWindow:window,p?(g=t.relatedTarget||t.toElement,p=c,g=g?Ts(g):null,g!==null&&(M=Bs(g),g!==M||g.tag!==5&&g.tag!==6)&&(g=null)):(p=null,g=c),p!==g)){if(w=om,x="onMouseLeave",u="onMouseEnter",_="mouse",(n==="pointerout"||n==="pointerover")&&(w=cm,x="onPointerLeave",u="onPointerEnter",_="pointer"),M=p==null?d:Sa(p),y=g==null?d:Sa(g),d=new w(x,_+"leave",p,t,h),d.target=M,d.relatedTarget=y,x=null,Ts(h)===c&&(w=new w(u,_+"enter",g,t,h),w.target=y,w.relatedTarget=M,x=w),M=x,p&&g)t:{for(w=p,u=g,_=0,y=w;y;y=Ws(y))_++;for(y=0,x=u;x;x=Ws(x))y++;for(;0<_-y;)w=Ws(w),_--;for(;0<y-_;)u=Ws(u),y--;for(;_--;){if(w===u||u!==null&&w===u.alternate)break t;w=Ws(w),u=Ws(u)}w=null}else w=null;p!==null&&ym(f,d,p,w,!1),g!==null&&M!==null&&ym(f,M,g,w,!0)}}e:{if(d=c?Sa(c):window,p=d.nodeName&&d.nodeName.toLowerCase(),p==="select"||p==="input"&&d.type==="file")var m=mM;else if(fm(d))if(T1)m=xM;else{m=vM;var E=gM}else(p=d.nodeName)&&p.toLowerCase()==="input"&&(d.type==="checkbox"||d.type==="radio")&&(m=_M);if(m&&(m=m(n,c))){E1(f,m,t,h);break e}E&&E(n,d,c),n==="focusout"&&(E=d._wrapperState)&&E.controlled&&d.type==="number"&&zf(d,"number",d.value)}switch(E=c?Sa(c):window,n){case"focusin":(fm(E)||E.contentEditable==="true")&&(ya=E,Zf=c,Xo=null);break;case"focusout":Xo=Zf=ya=null;break;case"mousedown":Qf=!0;break;case"contextmenu":case"mouseup":case"dragend":Qf=!1,vm(f,t,h);break;case"selectionchange":if(SM)break;case"keydown":case"keyup":vm(f,t,h)}var v;if(Dp)e:{switch(n){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else xa?S1(n,t)&&(S="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(S="onCompositionStart");S&&(M1&&t.locale!=="ko"&&(xa||S!=="onCompositionStart"?S==="onCompositionEnd"&&xa&&(v=y1()):(Kr=h,Pp="value"in Kr?Kr.value:Kr.textContent,xa=!0)),E=mu(c,S),0<E.length&&(S=new lm(S,n,null,t,h),f.push({event:S,listeners:E}),v?S.data=v:(v=w1(t),v!==null&&(S.data=v)))),(v=uM?hM(n,t):fM(n,t))&&(c=mu(c,"onBeforeInput"),0<c.length&&(h=new lm("onBeforeInput","beforeinput",null,t,h),f.push({event:h,listeners:c}),h.data=v))}U1(f,e)})}function ul(n,e,t){return{instance:n,listener:e,currentTarget:t}}function mu(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=il(n,t),s!=null&&i.unshift(ul(n,s,r)),s=il(n,e),s!=null&&i.push(ul(n,s,r))),n=n.return}return i}function Ws(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function ym(n,e,t,i,r){for(var s=e._reactName,a=[];t!==null&&t!==i;){var o=t,l=o.alternate,c=o.stateNode;if(l!==null&&l===i)break;o.tag===5&&c!==null&&(o=c,r?(l=il(t,s),l!=null&&a.unshift(ul(t,l,o))):r||(l=il(t,s),l!=null&&a.push(ul(t,l,o)))),t=t.return}a.length!==0&&n.push({event:e,listeners:a})}var bM=/\r\n?/g,AM=/\u0000|\uFFFD/g;function Mm(n){return(typeof n=="string"?n:""+n).replace(bM,`
`).replace(AM,"")}function $l(n,e,t){if(e=Mm(e),Mm(n)!==e&&t)throw Error(be(425))}function gu(){}var Jf=null,jf=null;function ed(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var td=typeof setTimeout=="function"?setTimeout:void 0,RM=typeof clearTimeout=="function"?clearTimeout:void 0,Sm=typeof Promise=="function"?Promise:void 0,CM=typeof queueMicrotask=="function"?queueMicrotask:typeof Sm<"u"?function(n){return Sm.resolve(null).then(n).catch(PM)}:td;function PM(n){setTimeout(function(){throw n})}function Ch(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),al(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);al(e)}function ns(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function wm(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var io=Math.random().toString(36).slice(2),ir="__reactFiber$"+io,hl="__reactProps$"+io,Rr="__reactContainer$"+io,nd="__reactEvents$"+io,LM="__reactListeners$"+io,IM="__reactHandles$"+io;function Ts(n){var e=n[ir];if(e)return e;for(var t=n.parentNode;t;){if(e=t[Rr]||t[ir]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=wm(n);n!==null;){if(t=n[ir])return t;n=wm(n)}return e}n=t,t=n.parentNode}return null}function Ll(n){return n=n[ir]||n[Rr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Sa(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(be(33))}function qu(n){return n[hl]||null}var id=[],wa=-1;function hs(n){return{current:n}}function Ut(n){0>wa||(n.current=id[wa],id[wa]=null,wa--)}function It(n,e){wa++,id[wa]=n.current,n.current=e}var ls={},Fn=hs(ls),ti=hs(!1),Is=ls;function Ga(n,e){var t=n.type.contextTypes;if(!t)return ls;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function ni(n){return n=n.childContextTypes,n!=null}function vu(){Ut(ti),Ut(Fn)}function Em(n,e,t){if(Fn.current!==ls)throw Error(be(168));It(Fn,e),It(ti,t)}function O1(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(be(108,gy(n)||"Unknown",r));return Yt({},t,i)}function _u(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||ls,Is=Fn.current,It(Fn,n),It(ti,ti.current),!0}function Tm(n,e,t){var i=n.stateNode;if(!i)throw Error(be(169));t?(n=O1(n,e,Is),i.__reactInternalMemoizedMergedChildContext=n,Ut(ti),Ut(Fn),It(Fn,n)):Ut(ti),It(ti,t)}var _r=null,Ku=!1,Ph=!1;function z1(n){_r===null?_r=[n]:_r.push(n)}function DM(n){Ku=!0,z1(n)}function fs(){if(!Ph&&_r!==null){Ph=!0;var n=0,e=bt;try{var t=_r;for(bt=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}_r=null,Ku=!1}catch(r){throw _r!==null&&(_r=_r.slice(n+1)),c1(bp,fs),r}finally{bt=e,Ph=!1}}return null}var Ea=[],Ta=0,xu=null,yu=0,Ei=[],Ti=0,Ds=null,xr=1,yr="";function Ss(n,e){Ea[Ta++]=yu,Ea[Ta++]=xu,xu=n,yu=e}function k1(n,e,t){Ei[Ti++]=xr,Ei[Ti++]=yr,Ei[Ti++]=Ds,Ds=n;var i=xr;n=yr;var r=32-Xi(i)-1;i&=~(1<<r),t+=1;var s=32-Xi(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,xr=1<<32-Xi(e)+r|t<<r|i,yr=s+n}else xr=1<<s|t<<r|i,yr=n}function Up(n){n.return!==null&&(Ss(n,1),k1(n,1,0))}function Fp(n){for(;n===xu;)xu=Ea[--Ta],Ea[Ta]=null,yu=Ea[--Ta],Ea[Ta]=null;for(;n===Ds;)Ds=Ei[--Ti],Ei[Ti]=null,yr=Ei[--Ti],Ei[Ti]=null,xr=Ei[--Ti],Ei[Ti]=null}var vi=null,mi=null,kt=!1,Gi=null;function B1(n,e){var t=Ai(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function bm(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,vi=n,mi=ns(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,vi=n,mi=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=Ds!==null?{id:xr,overflow:yr}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=Ai(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,vi=n,mi=null,!0):!1;default:return!1}}function rd(n){return(n.mode&1)!==0&&(n.flags&128)===0}function sd(n){if(kt){var e=mi;if(e){var t=e;if(!bm(n,e)){if(rd(n))throw Error(be(418));e=ns(t.nextSibling);var i=vi;e&&bm(n,e)?B1(i,t):(n.flags=n.flags&-4097|2,kt=!1,vi=n)}}else{if(rd(n))throw Error(be(418));n.flags=n.flags&-4097|2,kt=!1,vi=n}}}function Am(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;vi=n}function ql(n){if(n!==vi)return!1;if(!kt)return Am(n),kt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!ed(n.type,n.memoizedProps)),e&&(e=mi)){if(rd(n))throw H1(),Error(be(418));for(;e;)B1(n,e),e=ns(e.nextSibling)}if(Am(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(be(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){mi=ns(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}mi=null}}else mi=vi?ns(n.stateNode.nextSibling):null;return!0}function H1(){for(var n=mi;n;)n=ns(n.nextSibling)}function Va(){mi=vi=null,kt=!1}function Op(n){Gi===null?Gi=[n]:Gi.push(n)}var NM=Ir.ReactCurrentBatchConfig;function po(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(be(309));var i=t.stateNode}if(!i)throw Error(be(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(a){var o=r.refs;a===null?delete o[s]:o[s]=a},e._stringRef=s,e)}if(typeof n!="string")throw Error(be(284));if(!t._owner)throw Error(be(290,n))}return n}function Kl(n,e){throw n=Object.prototype.toString.call(e),Error(be(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function Rm(n){var e=n._init;return e(n._payload)}function G1(n){function e(u,_){if(n){var y=u.deletions;y===null?(u.deletions=[_],u.flags|=16):y.push(_)}}function t(u,_){if(!n)return null;for(;_!==null;)e(u,_),_=_.sibling;return null}function i(u,_){for(u=new Map;_!==null;)_.key!==null?u.set(_.key,_):u.set(_.index,_),_=_.sibling;return u}function r(u,_){return u=as(u,_),u.index=0,u.sibling=null,u}function s(u,_,y){return u.index=y,n?(y=u.alternate,y!==null?(y=y.index,y<_?(u.flags|=2,_):y):(u.flags|=2,_)):(u.flags|=1048576,_)}function a(u){return n&&u.alternate===null&&(u.flags|=2),u}function o(u,_,y,x){return _===null||_.tag!==6?(_=Oh(y,u.mode,x),_.return=u,_):(_=r(_,y),_.return=u,_)}function l(u,_,y,x){var m=y.type;return m===_a?h(u,_,y.props.children,x,y.key):_!==null&&(_.elementType===m||typeof m=="object"&&m!==null&&m.$$typeof===Gr&&Rm(m)===_.type)?(x=r(_,y.props),x.ref=po(u,_,y),x.return=u,x):(x=jc(y.type,y.key,y.props,null,u.mode,x),x.ref=po(u,_,y),x.return=u,x)}function c(u,_,y,x){return _===null||_.tag!==4||_.stateNode.containerInfo!==y.containerInfo||_.stateNode.implementation!==y.implementation?(_=zh(y,u.mode,x),_.return=u,_):(_=r(_,y.children||[]),_.return=u,_)}function h(u,_,y,x,m){return _===null||_.tag!==7?(_=Ps(y,u.mode,x,m),_.return=u,_):(_=r(_,y),_.return=u,_)}function f(u,_,y){if(typeof _=="string"&&_!==""||typeof _=="number")return _=Oh(""+_,u.mode,y),_.return=u,_;if(typeof _=="object"&&_!==null){switch(_.$$typeof){case zl:return y=jc(_.type,_.key,_.props,null,u.mode,y),y.ref=po(u,null,_),y.return=u,y;case va:return _=zh(_,u.mode,y),_.return=u,_;case Gr:var x=_._init;return f(u,x(_._payload),y)}if(No(_)||lo(_))return _=Ps(_,u.mode,y,null),_.return=u,_;Kl(u,_)}return null}function d(u,_,y,x){var m=_!==null?_.key:null;if(typeof y=="string"&&y!==""||typeof y=="number")return m!==null?null:o(u,_,""+y,x);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case zl:return y.key===m?l(u,_,y,x):null;case va:return y.key===m?c(u,_,y,x):null;case Gr:return m=y._init,d(u,_,m(y._payload),x)}if(No(y)||lo(y))return m!==null?null:h(u,_,y,x,null);Kl(u,y)}return null}function p(u,_,y,x,m){if(typeof x=="string"&&x!==""||typeof x=="number")return u=u.get(y)||null,o(_,u,""+x,m);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case zl:return u=u.get(x.key===null?y:x.key)||null,l(_,u,x,m);case va:return u=u.get(x.key===null?y:x.key)||null,c(_,u,x,m);case Gr:var E=x._init;return p(u,_,y,E(x._payload),m)}if(No(x)||lo(x))return u=u.get(y)||null,h(_,u,x,m,null);Kl(_,x)}return null}function g(u,_,y,x){for(var m=null,E=null,v=_,S=_=0,R=null;v!==null&&S<y.length;S++){v.index>S?(R=v,v=null):R=v.sibling;var A=d(u,v,y[S],x);if(A===null){v===null&&(v=R);break}n&&v&&A.alternate===null&&e(u,v),_=s(A,_,S),E===null?m=A:E.sibling=A,E=A,v=R}if(S===y.length)return t(u,v),kt&&Ss(u,S),m;if(v===null){for(;S<y.length;S++)v=f(u,y[S],x),v!==null&&(_=s(v,_,S),E===null?m=v:E.sibling=v,E=v);return kt&&Ss(u,S),m}for(v=i(u,v);S<y.length;S++)R=p(v,u,S,y[S],x),R!==null&&(n&&R.alternate!==null&&v.delete(R.key===null?S:R.key),_=s(R,_,S),E===null?m=R:E.sibling=R,E=R);return n&&v.forEach(function(I){return e(u,I)}),kt&&Ss(u,S),m}function w(u,_,y,x){var m=lo(y);if(typeof m!="function")throw Error(be(150));if(y=m.call(y),y==null)throw Error(be(151));for(var E=m=null,v=_,S=_=0,R=null,A=y.next();v!==null&&!A.done;S++,A=y.next()){v.index>S?(R=v,v=null):R=v.sibling;var I=d(u,v,A.value,x);if(I===null){v===null&&(v=R);break}n&&v&&I.alternate===null&&e(u,v),_=s(I,_,S),E===null?m=I:E.sibling=I,E=I,v=R}if(A.done)return t(u,v),kt&&Ss(u,S),m;if(v===null){for(;!A.done;S++,A=y.next())A=f(u,A.value,x),A!==null&&(_=s(A,_,S),E===null?m=A:E.sibling=A,E=A);return kt&&Ss(u,S),m}for(v=i(u,v);!A.done;S++,A=y.next())A=p(v,u,S,A.value,x),A!==null&&(n&&A.alternate!==null&&v.delete(A.key===null?S:A.key),_=s(A,_,S),E===null?m=A:E.sibling=A,E=A);return n&&v.forEach(function(C){return e(u,C)}),kt&&Ss(u,S),m}function M(u,_,y,x){if(typeof y=="object"&&y!==null&&y.type===_a&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case zl:e:{for(var m=y.key,E=_;E!==null;){if(E.key===m){if(m=y.type,m===_a){if(E.tag===7){t(u,E.sibling),_=r(E,y.props.children),_.return=u,u=_;break e}}else if(E.elementType===m||typeof m=="object"&&m!==null&&m.$$typeof===Gr&&Rm(m)===E.type){t(u,E.sibling),_=r(E,y.props),_.ref=po(u,E,y),_.return=u,u=_;break e}t(u,E);break}else e(u,E);E=E.sibling}y.type===_a?(_=Ps(y.props.children,u.mode,x,y.key),_.return=u,u=_):(x=jc(y.type,y.key,y.props,null,u.mode,x),x.ref=po(u,_,y),x.return=u,u=x)}return a(u);case va:e:{for(E=y.key;_!==null;){if(_.key===E)if(_.tag===4&&_.stateNode.containerInfo===y.containerInfo&&_.stateNode.implementation===y.implementation){t(u,_.sibling),_=r(_,y.children||[]),_.return=u,u=_;break e}else{t(u,_);break}else e(u,_);_=_.sibling}_=zh(y,u.mode,x),_.return=u,u=_}return a(u);case Gr:return E=y._init,M(u,_,E(y._payload),x)}if(No(y))return g(u,_,y,x);if(lo(y))return w(u,_,y,x);Kl(u,y)}return typeof y=="string"&&y!==""||typeof y=="number"?(y=""+y,_!==null&&_.tag===6?(t(u,_.sibling),_=r(_,y),_.return=u,u=_):(t(u,_),_=Oh(y,u.mode,x),_.return=u,u=_),a(u)):t(u,_)}return M}var Wa=G1(!0),V1=G1(!1),Mu=hs(null),Su=null,ba=null,zp=null;function kp(){zp=ba=Su=null}function Bp(n){var e=Mu.current;Ut(Mu),n._currentValue=e}function ad(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function Ua(n,e){Su=n,zp=ba=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(jn=!0),n.firstContext=null)}function Pi(n){var e=n._currentValue;if(zp!==n)if(n={context:n,memoizedValue:e,next:null},ba===null){if(Su===null)throw Error(be(308));ba=n,Su.dependencies={lanes:0,firstContext:n}}else ba=ba.next=n;return e}var bs=null;function Hp(n){bs===null?bs=[n]:bs.push(n)}function W1(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,Hp(e)):(t.next=r.next,r.next=t),e.interleaved=t,Cr(n,i)}function Cr(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Vr=!1;function Gp(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function X1(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Sr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function is(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,vt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Cr(n,t)}return r=i.interleaved,r===null?(e.next=e,Hp(i)):(e.next=r.next,r.next=e),i.interleaved=e,Cr(n,t)}function $c(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Ap(n,t)}}function Cm(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var a={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=a:s=s.next=a,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function wu(n,e,t,i){var r=n.updateQueue;Vr=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var l=o,c=l.next;l.next=null,a===null?s=c:a.next=c,a=l;var h=n.alternate;h!==null&&(h=h.updateQueue,o=h.lastBaseUpdate,o!==a&&(o===null?h.firstBaseUpdate=c:o.next=c,h.lastBaseUpdate=l))}if(s!==null){var f=r.baseState;a=0,h=c=l=null,o=s;do{var d=o.lane,p=o.eventTime;if((i&d)===d){h!==null&&(h=h.next={eventTime:p,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var g=n,w=o;switch(d=e,p=t,w.tag){case 1:if(g=w.payload,typeof g=="function"){f=g.call(p,f,d);break e}f=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=w.payload,d=typeof g=="function"?g.call(p,f,d):g,d==null)break e;f=Yt({},f,d);break e;case 2:Vr=!0}}o.callback!==null&&o.lane!==0&&(n.flags|=64,d=r.effects,d===null?r.effects=[o]:d.push(o))}else p={eventTime:p,lane:d,tag:o.tag,payload:o.payload,callback:o.callback,next:null},h===null?(c=h=p,l=f):h=h.next=p,a|=d;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;d=o,o=d.next,d.next=null,r.lastBaseUpdate=d,r.shared.pending=null}}while(!0);if(h===null&&(l=f),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=h,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Us|=a,n.lanes=a,n.memoizedState=f}}function Pm(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(be(191,r));r.call(i)}}}var Il={},ar=hs(Il),fl=hs(Il),dl=hs(Il);function As(n){if(n===Il)throw Error(be(174));return n}function Vp(n,e){switch(It(dl,e),It(fl,n),It(ar,Il),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Bf(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=Bf(e,n)}Ut(ar),It(ar,e)}function Xa(){Ut(ar),Ut(fl),Ut(dl)}function Y1(n){As(dl.current);var e=As(ar.current),t=Bf(e,n.type);e!==t&&(It(fl,n),It(ar,t))}function Wp(n){fl.current===n&&(Ut(ar),Ut(fl))}var Gt=hs(0);function Eu(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Lh=[];function Xp(){for(var n=0;n<Lh.length;n++)Lh[n]._workInProgressVersionPrimary=null;Lh.length=0}var qc=Ir.ReactCurrentDispatcher,Ih=Ir.ReactCurrentBatchConfig,Ns=0,Xt=null,sn=null,hn=null,Tu=!1,Yo=!1,pl=0,UM=0;function En(){throw Error(be(321))}function Yp(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!$i(n[t],e[t]))return!1;return!0}function $p(n,e,t,i,r,s){if(Ns=s,Xt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,qc.current=n===null||n.memoizedState===null?kM:BM,n=t(i,r),Yo){s=0;do{if(Yo=!1,pl=0,25<=s)throw Error(be(301));s+=1,hn=sn=null,e.updateQueue=null,qc.current=HM,n=t(i,r)}while(Yo)}if(qc.current=bu,e=sn!==null&&sn.next!==null,Ns=0,hn=sn=Xt=null,Tu=!1,e)throw Error(be(300));return n}function qp(){var n=pl!==0;return pl=0,n}function tr(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return hn===null?Xt.memoizedState=hn=n:hn=hn.next=n,hn}function Li(){if(sn===null){var n=Xt.alternate;n=n!==null?n.memoizedState:null}else n=sn.next;var e=hn===null?Xt.memoizedState:hn.next;if(e!==null)hn=e,sn=n;else{if(n===null)throw Error(be(310));sn=n,n={memoizedState:sn.memoizedState,baseState:sn.baseState,baseQueue:sn.baseQueue,queue:sn.queue,next:null},hn===null?Xt.memoizedState=hn=n:hn=hn.next=n}return hn}function ml(n,e){return typeof e=="function"?e(n):e}function Dh(n){var e=Li(),t=e.queue;if(t===null)throw Error(be(311));t.lastRenderedReducer=n;var i=sn,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var o=a=null,l=null,c=s;do{var h=c.lane;if((Ns&h)===h)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:n(i,c.action);else{var f={lane:h,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(o=l=f,a=i):l=l.next=f,Xt.lanes|=h,Us|=h}c=c.next}while(c!==null&&c!==s);l===null?a=i:l.next=o,$i(i,e.memoizedState)||(jn=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Xt.lanes|=s,Us|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function Nh(n){var e=Li(),t=e.queue;if(t===null)throw Error(be(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var a=r=r.next;do s=n(s,a.action),a=a.next;while(a!==r);$i(s,e.memoizedState)||(jn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function $1(){}function q1(n,e){var t=Xt,i=Li(),r=e(),s=!$i(i.memoizedState,r);if(s&&(i.memoizedState=r,jn=!0),i=i.queue,Kp(Q1.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||hn!==null&&hn.memoizedState.tag&1){if(t.flags|=2048,gl(9,Z1.bind(null,t,i,r,e),void 0,null),dn===null)throw Error(be(349));Ns&30||K1(t,e,r)}return r}function K1(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Xt.updateQueue,e===null?(e={lastEffect:null,stores:null},Xt.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function Z1(n,e,t,i){e.value=t,e.getSnapshot=i,J1(e)&&j1(n)}function Q1(n,e,t){return t(function(){J1(e)&&j1(n)})}function J1(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!$i(n,t)}catch{return!0}}function j1(n){var e=Cr(n,1);e!==null&&Yi(e,n,1,-1)}function Lm(n){var e=tr();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ml,lastRenderedState:n},e.queue=n,n=n.dispatch=zM.bind(null,Xt,n),[e.memoizedState,n]}function gl(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Xt.updateQueue,e===null?(e={lastEffect:null,stores:null},Xt.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function e_(){return Li().memoizedState}function Kc(n,e,t,i){var r=tr();Xt.flags|=n,r.memoizedState=gl(1|e,t,void 0,i===void 0?null:i)}function Zu(n,e,t,i){var r=Li();i=i===void 0?null:i;var s=void 0;if(sn!==null){var a=sn.memoizedState;if(s=a.destroy,i!==null&&Yp(i,a.deps)){r.memoizedState=gl(e,t,s,i);return}}Xt.flags|=n,r.memoizedState=gl(1|e,t,s,i)}function Im(n,e){return Kc(8390656,8,n,e)}function Kp(n,e){return Zu(2048,8,n,e)}function t_(n,e){return Zu(4,2,n,e)}function n_(n,e){return Zu(4,4,n,e)}function i_(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function r_(n,e,t){return t=t!=null?t.concat([n]):null,Zu(4,4,i_.bind(null,e,n),t)}function Zp(){}function s_(n,e){var t=Li();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Yp(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function a_(n,e){var t=Li();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Yp(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function o_(n,e,t){return Ns&21?($i(t,e)||(t=f1(),Xt.lanes|=t,Us|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,jn=!0),n.memoizedState=t)}function FM(n,e){var t=bt;bt=t!==0&&4>t?t:4,n(!0);var i=Ih.transition;Ih.transition={};try{n(!1),e()}finally{bt=t,Ih.transition=i}}function l_(){return Li().memoizedState}function OM(n,e,t){var i=ss(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},c_(n))u_(e,t);else if(t=W1(n,e,t,i),t!==null){var r=Wn();Yi(t,n,i,r),h_(t,e,i)}}function zM(n,e,t){var i=ss(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(c_(n))u_(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,o=s(a,t);if(r.hasEagerState=!0,r.eagerState=o,$i(o,a)){var l=e.interleaved;l===null?(r.next=r,Hp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=W1(n,e,r,i),t!==null&&(r=Wn(),Yi(t,n,i,r),h_(t,e,i))}}function c_(n){var e=n.alternate;return n===Xt||e!==null&&e===Xt}function u_(n,e){Yo=Tu=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function h_(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Ap(n,t)}}var bu={readContext:Pi,useCallback:En,useContext:En,useEffect:En,useImperativeHandle:En,useInsertionEffect:En,useLayoutEffect:En,useMemo:En,useReducer:En,useRef:En,useState:En,useDebugValue:En,useDeferredValue:En,useTransition:En,useMutableSource:En,useSyncExternalStore:En,useId:En,unstable_isNewReconciler:!1},kM={readContext:Pi,useCallback:function(n,e){return tr().memoizedState=[n,e===void 0?null:e],n},useContext:Pi,useEffect:Im,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,Kc(4194308,4,i_.bind(null,e,n),t)},useLayoutEffect:function(n,e){return Kc(4194308,4,n,e)},useInsertionEffect:function(n,e){return Kc(4,2,n,e)},useMemo:function(n,e){var t=tr();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=tr();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=OM.bind(null,Xt,n),[i.memoizedState,n]},useRef:function(n){var e=tr();return n={current:n},e.memoizedState=n},useState:Lm,useDebugValue:Zp,useDeferredValue:function(n){return tr().memoizedState=n},useTransition:function(){var n=Lm(!1),e=n[0];return n=FM.bind(null,n[1]),tr().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Xt,r=tr();if(kt){if(t===void 0)throw Error(be(407));t=t()}else{if(t=e(),dn===null)throw Error(be(349));Ns&30||K1(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,Im(Q1.bind(null,i,s,n),[n]),i.flags|=2048,gl(9,Z1.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=tr(),e=dn.identifierPrefix;if(kt){var t=yr,i=xr;t=(i&~(1<<32-Xi(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=pl++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=UM++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},BM={readContext:Pi,useCallback:s_,useContext:Pi,useEffect:Kp,useImperativeHandle:r_,useInsertionEffect:t_,useLayoutEffect:n_,useMemo:a_,useReducer:Dh,useRef:e_,useState:function(){return Dh(ml)},useDebugValue:Zp,useDeferredValue:function(n){var e=Li();return o_(e,sn.memoizedState,n)},useTransition:function(){var n=Dh(ml)[0],e=Li().memoizedState;return[n,e]},useMutableSource:$1,useSyncExternalStore:q1,useId:l_,unstable_isNewReconciler:!1},HM={readContext:Pi,useCallback:s_,useContext:Pi,useEffect:Kp,useImperativeHandle:r_,useInsertionEffect:t_,useLayoutEffect:n_,useMemo:a_,useReducer:Nh,useRef:e_,useState:function(){return Nh(ml)},useDebugValue:Zp,useDeferredValue:function(n){var e=Li();return sn===null?e.memoizedState=n:o_(e,sn.memoizedState,n)},useTransition:function(){var n=Nh(ml)[0],e=Li().memoizedState;return[n,e]},useMutableSource:$1,useSyncExternalStore:q1,useId:l_,unstable_isNewReconciler:!1};function ki(n,e){if(n&&n.defaultProps){e=Yt({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function od(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Yt({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Qu={isMounted:function(n){return(n=n._reactInternals)?Bs(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=Wn(),r=ss(n),s=Sr(i,r);s.payload=e,t!=null&&(s.callback=t),e=is(n,s,r),e!==null&&(Yi(e,n,r,i),$c(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=Wn(),r=ss(n),s=Sr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=is(n,s,r),e!==null&&(Yi(e,n,r,i),$c(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=Wn(),i=ss(n),r=Sr(t,i);r.tag=2,e!=null&&(r.callback=e),e=is(n,r,i),e!==null&&(Yi(e,n,i,t),$c(e,n,i))}};function Dm(n,e,t,i,r,s,a){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!ll(t,i)||!ll(r,s):!0}function f_(n,e,t){var i=!1,r=ls,s=e.contextType;return typeof s=="object"&&s!==null?s=Pi(s):(r=ni(e)?Is:Fn.current,i=e.contextTypes,s=(i=i!=null)?Ga(n,r):ls),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Qu,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function Nm(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&Qu.enqueueReplaceState(e,e.state,null)}function ld(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},Gp(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Pi(s):(s=ni(e)?Is:Fn.current,r.context=Ga(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(od(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Qu.enqueueReplaceState(r,r.state,null),wu(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function Ya(n,e){try{var t="",i=e;do t+=my(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function Uh(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function cd(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var GM=typeof WeakMap=="function"?WeakMap:Map;function d_(n,e,t){t=Sr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){Ru||(Ru=!0,xd=i),cd(n,e)},t}function p_(n,e,t){t=Sr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){cd(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){cd(n,e),typeof i!="function"&&(rs===null?rs=new Set([this]):rs.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),t}function Um(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new GM;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=nS.bind(null,n,e,t),e.then(n,n))}function Fm(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function Om(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=Sr(-1,1),e.tag=2,is(t,e,1))),t.lanes|=1),n)}var VM=Ir.ReactCurrentOwner,jn=!1;function Gn(n,e,t,i){e.child=n===null?V1(e,null,t,i):Wa(e,n.child,t,i)}function zm(n,e,t,i,r){t=t.render;var s=e.ref;return Ua(e,r),i=$p(n,e,t,i,s,r),t=qp(),n!==null&&!jn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Pr(n,e,r)):(kt&&t&&Up(e),e.flags|=1,Gn(n,e,i,r),e.child)}function km(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!r0(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,m_(n,e,s,i,r)):(n=jc(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var a=s.memoizedProps;if(t=t.compare,t=t!==null?t:ll,t(a,i)&&n.ref===e.ref)return Pr(n,e,r)}return e.flags|=1,n=as(s,i),n.ref=e.ref,n.return=e,e.child=n}function m_(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(ll(s,i)&&n.ref===e.ref)if(jn=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(jn=!0);else return e.lanes=n.lanes,Pr(n,e,r)}return ud(n,e,t,i,r)}function g_(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},It(Ra,li),li|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,It(Ra,li),li|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,It(Ra,li),li|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,It(Ra,li),li|=i;return Gn(n,e,r,t),e.child}function v_(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function ud(n,e,t,i,r){var s=ni(t)?Is:Fn.current;return s=Ga(e,s),Ua(e,r),t=$p(n,e,t,i,s,r),i=qp(),n!==null&&!jn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Pr(n,e,r)):(kt&&i&&Up(e),e.flags|=1,Gn(n,e,t,r),e.child)}function Bm(n,e,t,i,r){if(ni(t)){var s=!0;_u(e)}else s=!1;if(Ua(e,r),e.stateNode===null)Zc(n,e),f_(e,t,i),ld(e,t,i,r),i=!0;else if(n===null){var a=e.stateNode,o=e.memoizedProps;a.props=o;var l=a.context,c=t.contextType;typeof c=="object"&&c!==null?c=Pi(c):(c=ni(t)?Is:Fn.current,c=Ga(e,c));var h=t.getDerivedStateFromProps,f=typeof h=="function"||typeof a.getSnapshotBeforeUpdate=="function";f||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==i||l!==c)&&Nm(e,a,i,c),Vr=!1;var d=e.memoizedState;a.state=d,wu(e,i,a,r),l=e.memoizedState,o!==i||d!==l||ti.current||Vr?(typeof h=="function"&&(od(e,t,h,i),l=e.memoizedState),(o=Vr||Dm(e,t,o,i,d,l,c))?(f||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),a.props=i,a.state=l,a.context=c,i=o):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,X1(n,e),o=e.memoizedProps,c=e.type===e.elementType?o:ki(e.type,o),a.props=c,f=e.pendingProps,d=a.context,l=t.contextType,typeof l=="object"&&l!==null?l=Pi(l):(l=ni(t)?Is:Fn.current,l=Ga(e,l));var p=t.getDerivedStateFromProps;(h=typeof p=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==f||d!==l)&&Nm(e,a,i,l),Vr=!1,d=e.memoizedState,a.state=d,wu(e,i,a,r);var g=e.memoizedState;o!==f||d!==g||ti.current||Vr?(typeof p=="function"&&(od(e,t,p,i),g=e.memoizedState),(c=Vr||Dm(e,t,c,i,d,g,l)||!1)?(h||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,g,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,g,l)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===n.memoizedProps&&d===n.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===n.memoizedProps&&d===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=g),a.props=i,a.state=g,a.context=l,i=c):(typeof a.componentDidUpdate!="function"||o===n.memoizedProps&&d===n.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===n.memoizedProps&&d===n.memoizedState||(e.flags|=1024),i=!1)}return hd(n,e,t,i,s,r)}function hd(n,e,t,i,r,s){v_(n,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&Tm(e,t,!1),Pr(n,e,s);i=e.stateNode,VM.current=e;var o=a&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&a?(e.child=Wa(e,n.child,null,s),e.child=Wa(e,null,o,s)):Gn(n,e,o,s),e.memoizedState=i.state,r&&Tm(e,t,!0),e.child}function __(n){var e=n.stateNode;e.pendingContext?Em(n,e.pendingContext,e.pendingContext!==e.context):e.context&&Em(n,e.context,!1),Vp(n,e.containerInfo)}function Hm(n,e,t,i,r){return Va(),Op(r),e.flags|=256,Gn(n,e,t,i),e.child}var fd={dehydrated:null,treeContext:null,retryLane:0};function dd(n){return{baseLanes:n,cachePool:null,transitions:null}}function x_(n,e,t){var i=e.pendingProps,r=Gt.current,s=!1,a=(e.flags&128)!==0,o;if((o=a)||(o=n!==null&&n.memoizedState===null?!1:(r&2)!==0),o?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),It(Gt,r&1),n===null)return sd(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,n=i.fallback,s?(i=e.mode,s=e.child,a={mode:"hidden",children:a},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=a):s=eh(a,i,0,null),n=Ps(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=dd(t),e.memoizedState=fd,n):Qp(e,a));if(r=n.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return WM(n,e,a,i,o,r,t);if(s){s=i.fallback,a=e.mode,r=n.child,o=r.sibling;var l={mode:"hidden",children:i.children};return!(a&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=as(r,l),i.subtreeFlags=r.subtreeFlags&14680064),o!==null?s=as(o,s):(s=Ps(s,a,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,a=n.child.memoizedState,a=a===null?dd(t):{baseLanes:a.baseLanes|t,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=n.childLanes&~t,e.memoizedState=fd,i}return s=n.child,n=s.sibling,i=as(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function Qp(n,e){return e=eh({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function Zl(n,e,t,i){return i!==null&&Op(i),Wa(e,n.child,null,t),n=Qp(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function WM(n,e,t,i,r,s,a){if(t)return e.flags&256?(e.flags&=-257,i=Uh(Error(be(422))),Zl(n,e,a,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=eh({mode:"visible",children:i.children},r,0,null),s=Ps(s,r,a,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&Wa(e,n.child,null,a),e.child.memoizedState=dd(a),e.memoizedState=fd,s);if(!(e.mode&1))return Zl(n,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var o=i.dgst;return i=o,s=Error(be(419)),i=Uh(s,i,void 0),Zl(n,e,a,i)}if(o=(a&n.childLanes)!==0,jn||o){if(i=dn,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|a)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Cr(n,r),Yi(i,n,r,-1))}return i0(),i=Uh(Error(be(421))),Zl(n,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=iS.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,mi=ns(r.nextSibling),vi=e,kt=!0,Gi=null,n!==null&&(Ei[Ti++]=xr,Ei[Ti++]=yr,Ei[Ti++]=Ds,xr=n.id,yr=n.overflow,Ds=e),e=Qp(e,i.children),e.flags|=4096,e)}function Gm(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),ad(n.return,e,t)}function Fh(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function y_(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Gn(n,e,i.children,t),i=Gt.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Gm(n,t,e);else if(n.tag===19)Gm(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(It(Gt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&Eu(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),Fh(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&Eu(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}Fh(e,!0,t,null,s);break;case"together":Fh(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Zc(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function Pr(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),Us|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(be(153));if(e.child!==null){for(n=e.child,t=as(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=as(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function XM(n,e,t){switch(e.tag){case 3:__(e),Va();break;case 5:Y1(e);break;case 1:ni(e.type)&&_u(e);break;case 4:Vp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;It(Mu,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(It(Gt,Gt.current&1),e.flags|=128,null):t&e.child.childLanes?x_(n,e,t):(It(Gt,Gt.current&1),n=Pr(n,e,t),n!==null?n.sibling:null);It(Gt,Gt.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return y_(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),It(Gt,Gt.current),i)break;return null;case 22:case 23:return e.lanes=0,g_(n,e,t)}return Pr(n,e,t)}var M_,pd,S_,w_;M_=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};pd=function(){};S_=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,As(ar.current);var s=null;switch(t){case"input":r=Ff(n,r),i=Ff(n,i),s=[];break;case"select":r=Yt({},r,{value:void 0}),i=Yt({},i,{value:void 0}),s=[];break;case"textarea":r=kf(n,r),i=kf(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=gu)}Hf(t,i);var a;t=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var o=r[c];for(a in o)o.hasOwnProperty(a)&&(t||(t={}),t[a]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(tl.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(o=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==o&&(l!=null||o!=null))if(c==="style")if(o){for(a in o)!o.hasOwnProperty(a)||l&&l.hasOwnProperty(a)||(t||(t={}),t[a]="");for(a in l)l.hasOwnProperty(a)&&o[a]!==l[a]&&(t||(t={}),t[a]=l[a])}else t||(s||(s=[]),s.push(c,t)),t=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,o=o?o.__html:void 0,l!=null&&o!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(tl.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&Dt("scroll",n),s||o===l||(s=[])):(s=s||[]).push(c,l))}t&&(s=s||[]).push("style",t);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};w_=function(n,e,t,i){t!==i&&(e.flags|=4)};function mo(n,e){if(!kt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function Tn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function YM(n,e,t){var i=e.pendingProps;switch(Fp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Tn(e),null;case 1:return ni(e.type)&&vu(),Tn(e),null;case 3:return i=e.stateNode,Xa(),Ut(ti),Ut(Fn),Xp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(ql(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Gi!==null&&(Sd(Gi),Gi=null))),pd(n,e),Tn(e),null;case 5:Wp(e);var r=As(dl.current);if(t=e.type,n!==null&&e.stateNode!=null)S_(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(be(166));return Tn(e),null}if(n=As(ar.current),ql(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[ir]=e,i[hl]=s,n=(e.mode&1)!==0,t){case"dialog":Dt("cancel",i),Dt("close",i);break;case"iframe":case"object":case"embed":Dt("load",i);break;case"video":case"audio":for(r=0;r<Fo.length;r++)Dt(Fo[r],i);break;case"source":Dt("error",i);break;case"img":case"image":case"link":Dt("error",i),Dt("load",i);break;case"details":Dt("toggle",i);break;case"input":Q0(i,s),Dt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Dt("invalid",i);break;case"textarea":j0(i,s),Dt("invalid",i)}Hf(t,s),r=null;for(var a in s)if(s.hasOwnProperty(a)){var o=s[a];a==="children"?typeof o=="string"?i.textContent!==o&&(s.suppressHydrationWarning!==!0&&$l(i.textContent,o,n),r=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(s.suppressHydrationWarning!==!0&&$l(i.textContent,o,n),r=["children",""+o]):tl.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&Dt("scroll",i)}switch(t){case"input":kl(i),J0(i,s,!0);break;case"textarea":kl(i),em(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=gu)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Qv(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=a.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=a.createElement(t,{is:i.is}):(n=a.createElement(t),t==="select"&&(a=n,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):n=a.createElementNS(n,t),n[ir]=e,n[hl]=i,M_(n,e,!1,!1),e.stateNode=n;e:{switch(a=Gf(t,i),t){case"dialog":Dt("cancel",n),Dt("close",n),r=i;break;case"iframe":case"object":case"embed":Dt("load",n),r=i;break;case"video":case"audio":for(r=0;r<Fo.length;r++)Dt(Fo[r],n);r=i;break;case"source":Dt("error",n),r=i;break;case"img":case"image":case"link":Dt("error",n),Dt("load",n),r=i;break;case"details":Dt("toggle",n),r=i;break;case"input":Q0(n,i),r=Ff(n,i),Dt("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=Yt({},i,{value:void 0}),Dt("invalid",n);break;case"textarea":j0(n,i),r=kf(n,i),Dt("invalid",n);break;default:r=i}Hf(t,r),o=r;for(s in o)if(o.hasOwnProperty(s)){var l=o[s];s==="style"?e1(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Jv(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&nl(n,l):typeof l=="number"&&nl(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(tl.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Dt("scroll",n):l!=null&&Mp(n,s,l,a))}switch(t){case"input":kl(n),J0(n,i,!1);break;case"textarea":kl(n),em(n);break;case"option":i.value!=null&&n.setAttribute("value",""+os(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?La(n,!!i.multiple,s,!1):i.defaultValue!=null&&La(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=gu)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Tn(e),null;case 6:if(n&&e.stateNode!=null)w_(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(be(166));if(t=As(dl.current),As(ar.current),ql(e)){if(i=e.stateNode,t=e.memoizedProps,i[ir]=e,(s=i.nodeValue!==t)&&(n=vi,n!==null))switch(n.tag){case 3:$l(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&$l(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[ir]=e,e.stateNode=i}return Tn(e),null;case 13:if(Ut(Gt),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(kt&&mi!==null&&e.mode&1&&!(e.flags&128))H1(),Va(),e.flags|=98560,s=!1;else if(s=ql(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(be(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(be(317));s[ir]=e}else Va(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Tn(e),s=!1}else Gi!==null&&(Sd(Gi),Gi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Gt.current&1?an===0&&(an=3):i0())),e.updateQueue!==null&&(e.flags|=4),Tn(e),null);case 4:return Xa(),pd(n,e),n===null&&cl(e.stateNode.containerInfo),Tn(e),null;case 10:return Bp(e.type._context),Tn(e),null;case 17:return ni(e.type)&&vu(),Tn(e),null;case 19:if(Ut(Gt),s=e.memoizedState,s===null)return Tn(e),null;if(i=(e.flags&128)!==0,a=s.rendering,a===null)if(i)mo(s,!1);else{if(an!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(a=Eu(n),a!==null){for(e.flags|=128,mo(s,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,n=a.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return It(Gt,Gt.current&1|2),e.child}n=n.sibling}s.tail!==null&&Kt()>$a&&(e.flags|=128,i=!0,mo(s,!1),e.lanes=4194304)}else{if(!i)if(n=Eu(a),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),mo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!kt)return Tn(e),null}else 2*Kt()-s.renderingStartTime>$a&&t!==1073741824&&(e.flags|=128,i=!0,mo(s,!1),e.lanes=4194304);s.isBackwards?(a.sibling=e.child,e.child=a):(t=s.last,t!==null?t.sibling=a:e.child=a,s.last=a)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Kt(),e.sibling=null,t=Gt.current,It(Gt,i?t&1|2:t&1),e):(Tn(e),null);case 22:case 23:return n0(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?li&1073741824&&(Tn(e),e.subtreeFlags&6&&(e.flags|=8192)):Tn(e),null;case 24:return null;case 25:return null}throw Error(be(156,e.tag))}function $M(n,e){switch(Fp(e),e.tag){case 1:return ni(e.type)&&vu(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return Xa(),Ut(ti),Ut(Fn),Xp(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return Wp(e),null;case 13:if(Ut(Gt),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(be(340));Va()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Ut(Gt),null;case 4:return Xa(),null;case 10:return Bp(e.type._context),null;case 22:case 23:return n0(),null;case 24:return null;default:return null}}var Ql=!1,Ln=!1,qM=typeof WeakSet=="function"?WeakSet:Set,ke=null;function Aa(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){$t(n,e,i)}else t.current=null}function md(n,e,t){try{t()}catch(i){$t(n,e,i)}}var Vm=!1;function KM(n,e){if(Jf=du,n=R1(),Np(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var a=0,o=-1,l=-1,c=0,h=0,f=n,d=null;t:for(;;){for(var p;f!==t||r!==0&&f.nodeType!==3||(o=a+r),f!==s||i!==0&&f.nodeType!==3||(l=a+i),f.nodeType===3&&(a+=f.nodeValue.length),(p=f.firstChild)!==null;)d=f,f=p;for(;;){if(f===n)break t;if(d===t&&++c===r&&(o=a),d===s&&++h===i&&(l=a),(p=f.nextSibling)!==null)break;f=d,d=f.parentNode}f=p}t=o===-1||l===-1?null:{start:o,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(jf={focusedElem:n,selectionRange:t},du=!1,ke=e;ke!==null;)if(e=ke,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,ke=n;else for(;ke!==null;){e=ke;try{var g=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(g!==null){var w=g.memoizedProps,M=g.memoizedState,u=e.stateNode,_=u.getSnapshotBeforeUpdate(e.elementType===e.type?w:ki(e.type,w),M);u.__reactInternalSnapshotBeforeUpdate=_}break;case 3:var y=e.stateNode.containerInfo;y.nodeType===1?y.textContent="":y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(be(163))}}catch(x){$t(e,e.return,x)}if(n=e.sibling,n!==null){n.return=e.return,ke=n;break}ke=e.return}return g=Vm,Vm=!1,g}function $o(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&md(e,t,s)}r=r.next}while(r!==i)}}function Ju(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function gd(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function E_(n){var e=n.alternate;e!==null&&(n.alternate=null,E_(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[ir],delete e[hl],delete e[nd],delete e[LM],delete e[IM])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function T_(n){return n.tag===5||n.tag===3||n.tag===4}function Wm(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||T_(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function vd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=gu));else if(i!==4&&(n=n.child,n!==null))for(vd(n,e,t),n=n.sibling;n!==null;)vd(n,e,t),n=n.sibling}function _d(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(_d(n,e,t),n=n.sibling;n!==null;)_d(n,e,t),n=n.sibling}var mn=null,Hi=!1;function Nr(n,e,t){for(t=t.child;t!==null;)b_(n,e,t),t=t.sibling}function b_(n,e,t){if(sr&&typeof sr.onCommitFiberUnmount=="function")try{sr.onCommitFiberUnmount(Wu,t)}catch{}switch(t.tag){case 5:Ln||Aa(t,e);case 6:var i=mn,r=Hi;mn=null,Nr(n,e,t),mn=i,Hi=r,mn!==null&&(Hi?(n=mn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):mn.removeChild(t.stateNode));break;case 18:mn!==null&&(Hi?(n=mn,t=t.stateNode,n.nodeType===8?Ch(n.parentNode,t):n.nodeType===1&&Ch(n,t),al(n)):Ch(mn,t.stateNode));break;case 4:i=mn,r=Hi,mn=t.stateNode.containerInfo,Hi=!0,Nr(n,e,t),mn=i,Hi=r;break;case 0:case 11:case 14:case 15:if(!Ln&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,a=s.destroy;s=s.tag,a!==void 0&&(s&2||s&4)&&md(t,e,a),r=r.next}while(r!==i)}Nr(n,e,t);break;case 1:if(!Ln&&(Aa(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(o){$t(t,e,o)}Nr(n,e,t);break;case 21:Nr(n,e,t);break;case 22:t.mode&1?(Ln=(i=Ln)||t.memoizedState!==null,Nr(n,e,t),Ln=i):Nr(n,e,t);break;default:Nr(n,e,t)}}function Xm(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new qM),e.forEach(function(i){var r=rS.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function Ui(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 5:mn=o.stateNode,Hi=!1;break e;case 3:mn=o.stateNode.containerInfo,Hi=!0;break e;case 4:mn=o.stateNode.containerInfo,Hi=!0;break e}o=o.return}if(mn===null)throw Error(be(160));b_(s,a,r),mn=null,Hi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){$t(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)A_(e,n),e=e.sibling}function A_(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Ui(e,n),Ji(n),i&4){try{$o(3,n,n.return),Ju(3,n)}catch(w){$t(n,n.return,w)}try{$o(5,n,n.return)}catch(w){$t(n,n.return,w)}}break;case 1:Ui(e,n),Ji(n),i&512&&t!==null&&Aa(t,t.return);break;case 5:if(Ui(e,n),Ji(n),i&512&&t!==null&&Aa(t,t.return),n.flags&32){var r=n.stateNode;try{nl(r,"")}catch(w){$t(n,n.return,w)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,a=t!==null?t.memoizedProps:s,o=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{o==="input"&&s.type==="radio"&&s.name!=null&&Kv(r,s),Gf(o,a);var c=Gf(o,s);for(a=0;a<l.length;a+=2){var h=l[a],f=l[a+1];h==="style"?e1(r,f):h==="dangerouslySetInnerHTML"?Jv(r,f):h==="children"?nl(r,f):Mp(r,h,f,c)}switch(o){case"input":Of(r,s);break;case"textarea":Zv(r,s);break;case"select":var d=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?La(r,!!s.multiple,p,!1):d!==!!s.multiple&&(s.defaultValue!=null?La(r,!!s.multiple,s.defaultValue,!0):La(r,!!s.multiple,s.multiple?[]:"",!1))}r[hl]=s}catch(w){$t(n,n.return,w)}}break;case 6:if(Ui(e,n),Ji(n),i&4){if(n.stateNode===null)throw Error(be(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(w){$t(n,n.return,w)}}break;case 3:if(Ui(e,n),Ji(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{al(e.containerInfo)}catch(w){$t(n,n.return,w)}break;case 4:Ui(e,n),Ji(n);break;case 13:Ui(e,n),Ji(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(e0=Kt())),i&4&&Xm(n);break;case 22:if(h=t!==null&&t.memoizedState!==null,n.mode&1?(Ln=(c=Ln)||h,Ui(e,n),Ln=c):Ui(e,n),Ji(n),i&8192){if(c=n.memoizedState!==null,(n.stateNode.isHidden=c)&&!h&&n.mode&1)for(ke=n,h=n.child;h!==null;){for(f=ke=h;ke!==null;){switch(d=ke,p=d.child,d.tag){case 0:case 11:case 14:case 15:$o(4,d,d.return);break;case 1:Aa(d,d.return);var g=d.stateNode;if(typeof g.componentWillUnmount=="function"){i=d,t=d.return;try{e=i,g.props=e.memoizedProps,g.state=e.memoizedState,g.componentWillUnmount()}catch(w){$t(i,t,w)}}break;case 5:Aa(d,d.return);break;case 22:if(d.memoizedState!==null){$m(f);continue}}p!==null?(p.return=d,ke=p):$m(f)}h=h.sibling}e:for(h=null,f=n;;){if(f.tag===5){if(h===null){h=f;try{r=f.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(o=f.stateNode,l=f.memoizedProps.style,a=l!=null&&l.hasOwnProperty("display")?l.display:null,o.style.display=jv("display",a))}catch(w){$t(n,n.return,w)}}}else if(f.tag===6){if(h===null)try{f.stateNode.nodeValue=c?"":f.memoizedProps}catch(w){$t(n,n.return,w)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===n)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===n)break e;for(;f.sibling===null;){if(f.return===null||f.return===n)break e;h===f&&(h=null),f=f.return}h===f&&(h=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:Ui(e,n),Ji(n),i&4&&Xm(n);break;case 21:break;default:Ui(e,n),Ji(n)}}function Ji(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(T_(t)){var i=t;break e}t=t.return}throw Error(be(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(nl(r,""),i.flags&=-33);var s=Wm(n);_d(n,s,r);break;case 3:case 4:var a=i.stateNode.containerInfo,o=Wm(n);vd(n,o,a);break;default:throw Error(be(161))}}catch(l){$t(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function ZM(n,e,t){ke=n,R_(n)}function R_(n,e,t){for(var i=(n.mode&1)!==0;ke!==null;){var r=ke,s=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||Ql;if(!a){var o=r.alternate,l=o!==null&&o.memoizedState!==null||Ln;o=Ql;var c=Ln;if(Ql=a,(Ln=l)&&!c)for(ke=r;ke!==null;)a=ke,l=a.child,a.tag===22&&a.memoizedState!==null?qm(r):l!==null?(l.return=a,ke=l):qm(r);for(;s!==null;)ke=s,R_(s),s=s.sibling;ke=r,Ql=o,Ln=c}Ym(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,ke=s):Ym(n)}}function Ym(n){for(;ke!==null;){var e=ke;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Ln||Ju(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Ln)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:ki(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Pm(e,s,i);break;case 3:var a=e.updateQueue;if(a!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}Pm(e,a,t)}break;case 5:var o=e.stateNode;if(t===null&&e.flags&4){t=o;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var h=c.memoizedState;if(h!==null){var f=h.dehydrated;f!==null&&al(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(be(163))}Ln||e.flags&512&&gd(e)}catch(d){$t(e,e.return,d)}}if(e===n){ke=null;break}if(t=e.sibling,t!==null){t.return=e.return,ke=t;break}ke=e.return}}function $m(n){for(;ke!==null;){var e=ke;if(e===n){ke=null;break}var t=e.sibling;if(t!==null){t.return=e.return,ke=t;break}ke=e.return}}function qm(n){for(;ke!==null;){var e=ke;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{Ju(4,e)}catch(l){$t(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){$t(e,r,l)}}var s=e.return;try{gd(e)}catch(l){$t(e,s,l)}break;case 5:var a=e.return;try{gd(e)}catch(l){$t(e,a,l)}}}catch(l){$t(e,e.return,l)}if(e===n){ke=null;break}var o=e.sibling;if(o!==null){o.return=e.return,ke=o;break}ke=e.return}}var QM=Math.ceil,Au=Ir.ReactCurrentDispatcher,Jp=Ir.ReactCurrentOwner,Ci=Ir.ReactCurrentBatchConfig,vt=0,dn=null,nn=null,xn=0,li=0,Ra=hs(0),an=0,vl=null,Us=0,ju=0,jp=0,qo=null,Qn=null,e0=0,$a=1/0,vr=null,Ru=!1,xd=null,rs=null,Jl=!1,Zr=null,Cu=0,Ko=0,yd=null,Qc=-1,Jc=0;function Wn(){return vt&6?Kt():Qc!==-1?Qc:Qc=Kt()}function ss(n){return n.mode&1?vt&2&&xn!==0?xn&-xn:NM.transition!==null?(Jc===0&&(Jc=f1()),Jc):(n=bt,n!==0||(n=window.event,n=n===void 0?16:x1(n.type)),n):1}function Yi(n,e,t,i){if(50<Ko)throw Ko=0,yd=null,Error(be(185));Cl(n,t,i),(!(vt&2)||n!==dn)&&(n===dn&&(!(vt&2)&&(ju|=t),an===4&&Yr(n,xn)),ii(n,i),t===1&&vt===0&&!(e.mode&1)&&($a=Kt()+500,Ku&&fs()))}function ii(n,e){var t=n.callbackNode;Ny(n,e);var i=fu(n,n===dn?xn:0);if(i===0)t!==null&&im(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&im(t),e===1)n.tag===0?DM(Km.bind(null,n)):z1(Km.bind(null,n)),CM(function(){!(vt&6)&&fs()}),t=null;else{switch(d1(i)){case 1:t=bp;break;case 4:t=u1;break;case 16:t=hu;break;case 536870912:t=h1;break;default:t=hu}t=F_(t,C_.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function C_(n,e){if(Qc=-1,Jc=0,vt&6)throw Error(be(327));var t=n.callbackNode;if(Fa()&&n.callbackNode!==t)return null;var i=fu(n,n===dn?xn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=Pu(n,i);else{e=i;var r=vt;vt|=2;var s=L_();(dn!==n||xn!==e)&&(vr=null,$a=Kt()+500,Cs(n,e));do try{eS();break}catch(o){P_(n,o)}while(!0);kp(),Au.current=s,vt=r,nn!==null?e=0:(dn=null,xn=0,e=an)}if(e!==0){if(e===2&&(r=$f(n),r!==0&&(i=r,e=Md(n,r))),e===1)throw t=vl,Cs(n,0),Yr(n,i),ii(n,Kt()),t;if(e===6)Yr(n,i);else{if(r=n.current.alternate,!(i&30)&&!JM(r)&&(e=Pu(n,i),e===2&&(s=$f(n),s!==0&&(i=s,e=Md(n,s))),e===1))throw t=vl,Cs(n,0),Yr(n,i),ii(n,Kt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(be(345));case 2:ws(n,Qn,vr);break;case 3:if(Yr(n,i),(i&130023424)===i&&(e=e0+500-Kt(),10<e)){if(fu(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){Wn(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=td(ws.bind(null,n,Qn,vr),e);break}ws(n,Qn,vr);break;case 4:if(Yr(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var a=31-Xi(i);s=1<<a,a=e[a],a>r&&(r=a),i&=~s}if(i=r,i=Kt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*QM(i/1960))-i,10<i){n.timeoutHandle=td(ws.bind(null,n,Qn,vr),i);break}ws(n,Qn,vr);break;case 5:ws(n,Qn,vr);break;default:throw Error(be(329))}}}return ii(n,Kt()),n.callbackNode===t?C_.bind(null,n):null}function Md(n,e){var t=qo;return n.current.memoizedState.isDehydrated&&(Cs(n,e).flags|=256),n=Pu(n,e),n!==2&&(e=Qn,Qn=t,e!==null&&Sd(e)),n}function Sd(n){Qn===null?Qn=n:Qn.push.apply(Qn,n)}function JM(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!$i(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Yr(n,e){for(e&=~jp,e&=~ju,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Xi(e),i=1<<t;n[t]=-1,e&=~i}}function Km(n){if(vt&6)throw Error(be(327));Fa();var e=fu(n,0);if(!(e&1))return ii(n,Kt()),null;var t=Pu(n,e);if(n.tag!==0&&t===2){var i=$f(n);i!==0&&(e=i,t=Md(n,i))}if(t===1)throw t=vl,Cs(n,0),Yr(n,e),ii(n,Kt()),t;if(t===6)throw Error(be(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,ws(n,Qn,vr),ii(n,Kt()),null}function t0(n,e){var t=vt;vt|=1;try{return n(e)}finally{vt=t,vt===0&&($a=Kt()+500,Ku&&fs())}}function Fs(n){Zr!==null&&Zr.tag===0&&!(vt&6)&&Fa();var e=vt;vt|=1;var t=Ci.transition,i=bt;try{if(Ci.transition=null,bt=1,n)return n()}finally{bt=i,Ci.transition=t,vt=e,!(vt&6)&&fs()}}function n0(){li=Ra.current,Ut(Ra)}function Cs(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,RM(t)),nn!==null)for(t=nn.return;t!==null;){var i=t;switch(Fp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&vu();break;case 3:Xa(),Ut(ti),Ut(Fn),Xp();break;case 5:Wp(i);break;case 4:Xa();break;case 13:Ut(Gt);break;case 19:Ut(Gt);break;case 10:Bp(i.type._context);break;case 22:case 23:n0()}t=t.return}if(dn=n,nn=n=as(n.current,null),xn=li=e,an=0,vl=null,jp=ju=Us=0,Qn=qo=null,bs!==null){for(e=0;e<bs.length;e++)if(t=bs[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var a=s.next;s.next=r,i.next=a}t.pending=i}bs=null}return n}function P_(n,e){do{var t=nn;try{if(kp(),qc.current=bu,Tu){for(var i=Xt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Tu=!1}if(Ns=0,hn=sn=Xt=null,Yo=!1,pl=0,Jp.current=null,t===null||t.return===null){an=1,vl=e,nn=null;break}e:{var s=n,a=t.return,o=t,l=e;if(e=xn,o.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,h=o,f=h.tag;if(!(h.mode&1)&&(f===0||f===11||f===15)){var d=h.alternate;d?(h.updateQueue=d.updateQueue,h.memoizedState=d.memoizedState,h.lanes=d.lanes):(h.updateQueue=null,h.memoizedState=null)}var p=Fm(a);if(p!==null){p.flags&=-257,Om(p,a,o,s,e),p.mode&1&&Um(s,c,e),e=p,l=c;var g=e.updateQueue;if(g===null){var w=new Set;w.add(l),e.updateQueue=w}else g.add(l);break e}else{if(!(e&1)){Um(s,c,e),i0();break e}l=Error(be(426))}}else if(kt&&o.mode&1){var M=Fm(a);if(M!==null){!(M.flags&65536)&&(M.flags|=256),Om(M,a,o,s,e),Op(Ya(l,o));break e}}s=l=Ya(l,o),an!==4&&(an=2),qo===null?qo=[s]:qo.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var u=d_(s,l,e);Cm(s,u);break e;case 1:o=l;var _=s.type,y=s.stateNode;if(!(s.flags&128)&&(typeof _.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(rs===null||!rs.has(y)))){s.flags|=65536,e&=-e,s.lanes|=e;var x=p_(s,o,e);Cm(s,x);break e}}s=s.return}while(s!==null)}D_(t)}catch(m){e=m,nn===t&&t!==null&&(nn=t=t.return);continue}break}while(!0)}function L_(){var n=Au.current;return Au.current=bu,n===null?bu:n}function i0(){(an===0||an===3||an===2)&&(an=4),dn===null||!(Us&268435455)&&!(ju&268435455)||Yr(dn,xn)}function Pu(n,e){var t=vt;vt|=2;var i=L_();(dn!==n||xn!==e)&&(vr=null,Cs(n,e));do try{jM();break}catch(r){P_(n,r)}while(!0);if(kp(),vt=t,Au.current=i,nn!==null)throw Error(be(261));return dn=null,xn=0,an}function jM(){for(;nn!==null;)I_(nn)}function eS(){for(;nn!==null&&!Ty();)I_(nn)}function I_(n){var e=U_(n.alternate,n,li);n.memoizedProps=n.pendingProps,e===null?D_(n):nn=e,Jp.current=null}function D_(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=$M(t,e),t!==null){t.flags&=32767,nn=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{an=6,nn=null;return}}else if(t=YM(t,e,li),t!==null){nn=t;return}if(e=e.sibling,e!==null){nn=e;return}nn=e=n}while(e!==null);an===0&&(an=5)}function ws(n,e,t){var i=bt,r=Ci.transition;try{Ci.transition=null,bt=1,tS(n,e,t,i)}finally{Ci.transition=r,bt=i}return null}function tS(n,e,t,i){do Fa();while(Zr!==null);if(vt&6)throw Error(be(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(be(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(Uy(n,s),n===dn&&(nn=dn=null,xn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Jl||(Jl=!0,F_(hu,function(){return Fa(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=Ci.transition,Ci.transition=null;var a=bt;bt=1;var o=vt;vt|=4,Jp.current=null,KM(n,t),A_(t,n),MM(jf),du=!!Jf,jf=Jf=null,n.current=t,ZM(t),by(),vt=o,bt=a,Ci.transition=s}else n.current=t;if(Jl&&(Jl=!1,Zr=n,Cu=r),s=n.pendingLanes,s===0&&(rs=null),Cy(t.stateNode),ii(n,Kt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(Ru)throw Ru=!1,n=xd,xd=null,n;return Cu&1&&n.tag!==0&&Fa(),s=n.pendingLanes,s&1?n===yd?Ko++:(Ko=0,yd=n):Ko=0,fs(),null}function Fa(){if(Zr!==null){var n=d1(Cu),e=Ci.transition,t=bt;try{if(Ci.transition=null,bt=16>n?16:n,Zr===null)var i=!1;else{if(n=Zr,Zr=null,Cu=0,vt&6)throw Error(be(331));var r=vt;for(vt|=4,ke=n.current;ke!==null;){var s=ke,a=s.child;if(ke.flags&16){var o=s.deletions;if(o!==null){for(var l=0;l<o.length;l++){var c=o[l];for(ke=c;ke!==null;){var h=ke;switch(h.tag){case 0:case 11:case 15:$o(8,h,s)}var f=h.child;if(f!==null)f.return=h,ke=f;else for(;ke!==null;){h=ke;var d=h.sibling,p=h.return;if(E_(h),h===c){ke=null;break}if(d!==null){d.return=p,ke=d;break}ke=p}}}var g=s.alternate;if(g!==null){var w=g.child;if(w!==null){g.child=null;do{var M=w.sibling;w.sibling=null,w=M}while(w!==null)}}ke=s}}if(s.subtreeFlags&2064&&a!==null)a.return=s,ke=a;else e:for(;ke!==null;){if(s=ke,s.flags&2048)switch(s.tag){case 0:case 11:case 15:$o(9,s,s.return)}var u=s.sibling;if(u!==null){u.return=s.return,ke=u;break e}ke=s.return}}var _=n.current;for(ke=_;ke!==null;){a=ke;var y=a.child;if(a.subtreeFlags&2064&&y!==null)y.return=a,ke=y;else e:for(a=_;ke!==null;){if(o=ke,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:Ju(9,o)}}catch(m){$t(o,o.return,m)}if(o===a){ke=null;break e}var x=o.sibling;if(x!==null){x.return=o.return,ke=x;break e}ke=o.return}}if(vt=r,fs(),sr&&typeof sr.onPostCommitFiberRoot=="function")try{sr.onPostCommitFiberRoot(Wu,n)}catch{}i=!0}return i}finally{bt=t,Ci.transition=e}}return!1}function Zm(n,e,t){e=Ya(t,e),e=d_(n,e,1),n=is(n,e,1),e=Wn(),n!==null&&(Cl(n,1,e),ii(n,e))}function $t(n,e,t){if(n.tag===3)Zm(n,n,t);else for(;e!==null;){if(e.tag===3){Zm(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(rs===null||!rs.has(i))){n=Ya(t,n),n=p_(e,n,1),e=is(e,n,1),n=Wn(),e!==null&&(Cl(e,1,n),ii(e,n));break}}e=e.return}}function nS(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=Wn(),n.pingedLanes|=n.suspendedLanes&t,dn===n&&(xn&t)===t&&(an===4||an===3&&(xn&130023424)===xn&&500>Kt()-e0?Cs(n,0):jp|=t),ii(n,e)}function N_(n,e){e===0&&(n.mode&1?(e=Gl,Gl<<=1,!(Gl&130023424)&&(Gl=4194304)):e=1);var t=Wn();n=Cr(n,e),n!==null&&(Cl(n,e,t),ii(n,t))}function iS(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),N_(n,t)}function rS(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(be(314))}i!==null&&i.delete(e),N_(n,t)}var U_;U_=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||ti.current)jn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return jn=!1,XM(n,e,t);jn=!!(n.flags&131072)}else jn=!1,kt&&e.flags&1048576&&k1(e,yu,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Zc(n,e),n=e.pendingProps;var r=Ga(e,Fn.current);Ua(e,t),r=$p(null,e,i,n,r,t);var s=qp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,ni(i)?(s=!0,_u(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Gp(e),r.updater=Qu,e.stateNode=r,r._reactInternals=e,ld(e,i,n,t),e=hd(null,e,i,!0,s,t)):(e.tag=0,kt&&s&&Up(e),Gn(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(Zc(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=aS(i),n=ki(i,n),r){case 0:e=ud(null,e,i,n,t);break e;case 1:e=Bm(null,e,i,n,t);break e;case 11:e=zm(null,e,i,n,t);break e;case 14:e=km(null,e,i,ki(i.type,n),t);break e}throw Error(be(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ki(i,r),ud(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ki(i,r),Bm(n,e,i,r,t);case 3:e:{if(__(e),n===null)throw Error(be(387));i=e.pendingProps,s=e.memoizedState,r=s.element,X1(n,e),wu(e,i,null,t);var a=e.memoizedState;if(i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Ya(Error(be(423)),e),e=Hm(n,e,i,t,r);break e}else if(i!==r){r=Ya(Error(be(424)),e),e=Hm(n,e,i,t,r);break e}else for(mi=ns(e.stateNode.containerInfo.firstChild),vi=e,kt=!0,Gi=null,t=V1(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Va(),i===r){e=Pr(n,e,t);break e}Gn(n,e,i,t)}e=e.child}return e;case 5:return Y1(e),n===null&&sd(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,a=r.children,ed(i,r)?a=null:s!==null&&ed(i,s)&&(e.flags|=32),v_(n,e),Gn(n,e,a,t),e.child;case 6:return n===null&&sd(e),null;case 13:return x_(n,e,t);case 4:return Vp(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=Wa(e,null,i,t):Gn(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ki(i,r),zm(n,e,i,r,t);case 7:return Gn(n,e,e.pendingProps,t),e.child;case 8:return Gn(n,e,e.pendingProps.children,t),e.child;case 12:return Gn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,a=r.value,It(Mu,i._currentValue),i._currentValue=a,s!==null)if($i(s.value,a)){if(s.children===r.children&&!ti.current){e=Pr(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var o=s.dependencies;if(o!==null){a=s.child;for(var l=o.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Sr(-1,t&-t),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var h=c.pending;h===null?l.next=l:(l.next=h.next,h.next=l),c.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),ad(s.return,t,e),o.lanes|=t;break}l=l.next}}else if(s.tag===10)a=s.type===e.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(be(341));a.lanes|=t,o=a.alternate,o!==null&&(o.lanes|=t),ad(a,t,e),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}Gn(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Ua(e,t),r=Pi(r),i=i(r),e.flags|=1,Gn(n,e,i,t),e.child;case 14:return i=e.type,r=ki(i,e.pendingProps),r=ki(i.type,r),km(n,e,i,r,t);case 15:return m_(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ki(i,r),Zc(n,e),e.tag=1,ni(i)?(n=!0,_u(e)):n=!1,Ua(e,t),f_(e,i,r),ld(e,i,r,t),hd(null,e,i,!0,n,t);case 19:return y_(n,e,t);case 22:return g_(n,e,t)}throw Error(be(156,e.tag))};function F_(n,e){return c1(n,e)}function sS(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ai(n,e,t,i){return new sS(n,e,t,i)}function r0(n){return n=n.prototype,!(!n||!n.isReactComponent)}function aS(n){if(typeof n=="function")return r0(n)?1:0;if(n!=null){if(n=n.$$typeof,n===wp)return 11;if(n===Ep)return 14}return 2}function as(n,e){var t=n.alternate;return t===null?(t=Ai(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function jc(n,e,t,i,r,s){var a=2;if(i=n,typeof n=="function")r0(n)&&(a=1);else if(typeof n=="string")a=5;else e:switch(n){case _a:return Ps(t.children,r,s,e);case Sp:a=8,r|=8;break;case If:return n=Ai(12,t,e,r|2),n.elementType=If,n.lanes=s,n;case Df:return n=Ai(13,t,e,r),n.elementType=Df,n.lanes=s,n;case Nf:return n=Ai(19,t,e,r),n.elementType=Nf,n.lanes=s,n;case Yv:return eh(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case Wv:a=10;break e;case Xv:a=9;break e;case wp:a=11;break e;case Ep:a=14;break e;case Gr:a=16,i=null;break e}throw Error(be(130,n==null?n:typeof n,""))}return e=Ai(a,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function Ps(n,e,t,i){return n=Ai(7,n,i,e),n.lanes=t,n}function eh(n,e,t,i){return n=Ai(22,n,i,e),n.elementType=Yv,n.lanes=t,n.stateNode={isHidden:!1},n}function Oh(n,e,t){return n=Ai(6,n,null,e),n.lanes=t,n}function zh(n,e,t){return e=Ai(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function oS(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=_h(0),this.expirationTimes=_h(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=_h(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function s0(n,e,t,i,r,s,a,o,l){return n=new oS(n,e,t,o,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Ai(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Gp(s),n}function lS(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:va,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function O_(n){if(!n)return ls;n=n._reactInternals;e:{if(Bs(n)!==n||n.tag!==1)throw Error(be(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(ni(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(be(171))}if(n.tag===1){var t=n.type;if(ni(t))return O1(n,t,e)}return e}function z_(n,e,t,i,r,s,a,o,l){return n=s0(t,i,!0,n,r,s,a,o,l),n.context=O_(null),t=n.current,i=Wn(),r=ss(t),s=Sr(i,r),s.callback=e??null,is(t,s,r),n.current.lanes=r,Cl(n,r,i),ii(n,i),n}function th(n,e,t,i){var r=e.current,s=Wn(),a=ss(r);return t=O_(t),e.context===null?e.context=t:e.pendingContext=t,e=Sr(s,a),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=is(r,e,a),n!==null&&(Yi(n,r,a,s),$c(n,r,a)),a}function Lu(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Qm(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function a0(n,e){Qm(n,e),(n=n.alternate)&&Qm(n,e)}function cS(){return null}var k_=typeof reportError=="function"?reportError:function(n){console.error(n)};function o0(n){this._internalRoot=n}nh.prototype.render=o0.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(be(409));th(n,e,null,null)};nh.prototype.unmount=o0.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;Fs(function(){th(null,n,null,null)}),e[Rr]=null}};function nh(n){this._internalRoot=n}nh.prototype.unstable_scheduleHydration=function(n){if(n){var e=g1();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Xr.length&&e!==0&&e<Xr[t].priority;t++);Xr.splice(t,0,n),t===0&&_1(n)}};function l0(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function ih(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Jm(){}function uS(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=Lu(a);s.call(c)}}var a=z_(e,i,n,0,null,!1,!1,"",Jm);return n._reactRootContainer=a,n[Rr]=a.current,cl(n.nodeType===8?n.parentNode:n),Fs(),a}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var o=i;i=function(){var c=Lu(l);o.call(c)}}var l=s0(n,0,!1,null,null,!1,!1,"",Jm);return n._reactRootContainer=l,n[Rr]=l.current,cl(n.nodeType===8?n.parentNode:n),Fs(function(){th(e,l,t,i)}),l}function rh(n,e,t,i,r){var s=t._reactRootContainer;if(s){var a=s;if(typeof r=="function"){var o=r;r=function(){var l=Lu(a);o.call(l)}}th(e,a,n,r)}else a=uS(t,e,n,r,i);return Lu(a)}p1=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=Uo(e.pendingLanes);t!==0&&(Ap(e,t|1),ii(e,Kt()),!(vt&6)&&($a=Kt()+500,fs()))}break;case 13:Fs(function(){var i=Cr(n,1);if(i!==null){var r=Wn();Yi(i,n,1,r)}}),a0(n,1)}};Rp=function(n){if(n.tag===13){var e=Cr(n,134217728);if(e!==null){var t=Wn();Yi(e,n,134217728,t)}a0(n,134217728)}};m1=function(n){if(n.tag===13){var e=ss(n),t=Cr(n,e);if(t!==null){var i=Wn();Yi(t,n,e,i)}a0(n,e)}};g1=function(){return bt};v1=function(n,e){var t=bt;try{return bt=n,e()}finally{bt=t}};Wf=function(n,e,t){switch(e){case"input":if(Of(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=qu(i);if(!r)throw Error(be(90));qv(i),Of(i,r)}}}break;case"textarea":Zv(n,t);break;case"select":e=t.value,e!=null&&La(n,!!t.multiple,e,!1)}};i1=t0;r1=Fs;var hS={usingClientEntryPoint:!1,Events:[Ll,Sa,qu,t1,n1,t0]},go={findFiberByHostInstance:Ts,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},fS={bundleType:go.bundleType,version:go.version,rendererPackageName:go.rendererPackageName,rendererConfig:go.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Ir.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=o1(n),n===null?null:n.stateNode},findFiberByHostInstance:go.findFiberByHostInstance||cS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var jl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!jl.isDisabled&&jl.supportsFiber)try{Wu=jl.inject(fS),sr=jl}catch{}}xi.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=hS;xi.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!l0(e))throw Error(be(200));return lS(n,e,null,t)};xi.createRoot=function(n,e){if(!l0(n))throw Error(be(299));var t=!1,i="",r=k_;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=s0(n,1,!1,null,null,t,!1,i,r),n[Rr]=e.current,cl(n.nodeType===8?n.parentNode:n),new o0(e)};xi.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(be(188)):(n=Object.keys(n).join(","),Error(be(268,n)));return n=o1(e),n=n===null?null:n.stateNode,n};xi.flushSync=function(n){return Fs(n)};xi.hydrate=function(n,e,t){if(!ih(e))throw Error(be(200));return rh(null,n,e,!0,t)};xi.hydrateRoot=function(n,e,t){if(!l0(n))throw Error(be(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",a=k_;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(a=t.onRecoverableError)),e=z_(e,null,n,1,t??null,r,!1,s,a),n[Rr]=e.current,cl(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new nh(e)};xi.render=function(n,e,t){if(!ih(e))throw Error(be(200));return rh(null,n,e,!1,t)};xi.unmountComponentAtNode=function(n){if(!ih(n))throw Error(be(40));return n._reactRootContainer?(Fs(function(){rh(null,null,n,!1,function(){n._reactRootContainer=null,n[Rr]=null})}),!0):!1};xi.unstable_batchedUpdates=t0;xi.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!ih(t))throw Error(be(200));if(n==null||n._reactInternals===void 0)throw Error(be(38));return rh(n,e,t,!1,i)};xi.version="18.3.1-next-f1338f8080-20240426";function B_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(B_)}catch(n){console.error(n)}}B_(),Bv.exports=xi;var dS=Bv.exports,H_,jm=dS;H_=jm.createRoot,jm.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const c0="187",pS=0,eg=1,mS=2,eu=1,G_=2,Oo=3,Os=0,Nn=1,Jn=2,Ls=0,Oa=1,Xn=2,tg=3,ng=4,gS=5,da=100,vS=101,_S=102,xS=103,yS=104,MS=200,SS=201,wS=202,ES=203,V_=204,W_=205,TS=206,bS=207,AS=208,RS=209,CS=210,PS=211,LS=212,IS=213,DS=214,wd=0,Ed=1,Td=2,_l=3,bd=4,Ad=5,Rd=6,Cd=7,sh=0,NS=1,US=2,wr=0,u0=1,h0=2,f0=3,ah=4,d0=5,p0=6,m0=7,X_=300,qa=301,xl=302,kh=303,Bh=304,yl=1e3,Mr=1001,Pd=1002,_n=1003,FS=1004,ec=1005,ei=1006,Hh=1007,Qr=1008,fi=1009,Y_=1010,$_=1011,Ml=1012,g0=1013,or=1014,Vi=1015,Yn=1016,v0=1017,_0=1018,Ka=1020,q_=35902,K_=35899,Z_=1021,Q_=1022,rr=1023,cs=1026,Jr=1027,x0=1028,y0=1029,zs=1030,M0=1031,S0=1033,tu=33776,nu=33777,iu=33778,ru=33779,Ld=35840,Id=35841,Dd=35842,Nd=35843,Ud=36196,Fd=37492,Od=37496,zd=37488,kd=37489,Iu=37490,Bd=37491,Hd=37808,Gd=37809,Vd=37810,Wd=37811,Xd=37812,Yd=37813,$d=37814,qd=37815,Kd=37816,Zd=37817,Qd=37818,Jd=37819,jd=37820,ep=37821,tp=36492,np=36494,ip=36495,rp=36283,sp=36284,Du=36285,ap=36286,OS=3200,Za=0,zS=1,$r="",ci="srgb",Nu="srgb-linear",Uu="linear",wt="srgb",Gh=7680,kS=519,BS=512,HS=513,GS=514,J_=515,VS=516,WS=517,j_=518,ex=519,tx=35044,Vh=35048,ig="300 es",Wi=2e3,Sl=2001;function XS(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Fu(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function YS(){const n=Fu("canvas");return n.style.display="block",n}const rg={};function Ou(...n){const e="THREE."+n.shift();console.log(e,...n)}function nx(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Qe(...n){n=nx(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function xt(...n){n=nx(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function su(...n){const e=n.join(" ");e in rg||(rg[e]=!0,Qe(...n))}function $S(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const qS={[wd]:wd,[Td]:Rd,[bd]:bd,[_l]:Ad,[Ed]:Ed,[Rd]:Td,[Cd]:Cd,[Ad]:_l};class Hs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wh=Math.PI/180,op=180/Math.PI;function Gs(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]+"-"+bn[e&255]+bn[e>>8&255]+"-"+bn[e>>16&15|64]+bn[e>>24&255]+"-"+bn[t&63|128]+bn[t>>8&255]+"-"+bn[t>>16&255]+bn[t>>24&255]+bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]).toLowerCase()}function pt(n,e,t){return Math.max(e,Math.min(t,n))}function KS(n,e){return(n%e+e)%e}function Xh(n,e,t){return(1-t)*n+t*e}function ZS(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function oh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ix(n,e){if(e.constructor===Float32Array)return n;const t=oh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function rx(n,e){if(e.constructor===Float32Array)return n;const t=oh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const N0=class N0{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};N0.prototype.isVector2=!0;let Xe=N0;class ds{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],h=i[r+2],f=i[r+3],d=s[a+0],p=s[a+1],g=s[a+2],w=s[a+3];if(f!==w||l!==d||c!==p||h!==g){let M=l*d+c*p+h*g+f*w;M<0&&(d=-d,p=-p,g=-g,w=-w,M=-M);let u=1-o;if(M<.9995){const _=Math.acos(M),y=Math.sin(_);u=Math.sin(u*_)/y,o=Math.sin(o*_)/y,l=l*u+d*o,c=c*u+p*o,h=h*u+g*o,f=f*u+w*o}else{l=l*u+d*o,c=c*u+p*o,h=h*u+g*o,f=f*u+w*o;const _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],f=s[a],d=s[a+1],p=s[a+2],g=s[a+3];return e[t]=o*g+h*f+l*p-c*d,e[t+1]=l*g+h*d+c*f-o*p,e[t+2]=c*g+h*p+o*d-l*f,e[t+3]=h*g-o*f-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),f=o(s/2),d=l(i/2),p=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=d*h*f+c*p*g,this._y=c*p*f-d*h*g,this._z=c*h*g+d*p*f,this._w=c*h*f-d*p*g;break;case"YXZ":this._x=d*h*f+c*p*g,this._y=c*p*f-d*h*g,this._z=c*h*g-d*p*f,this._w=c*h*f+d*p*g;break;case"ZXY":this._x=d*h*f-c*p*g,this._y=c*p*f+d*h*g,this._z=c*h*g+d*p*f,this._w=c*h*f-d*p*g;break;case"ZYX":this._x=d*h*f-c*p*g,this._y=c*p*f+d*h*g,this._z=c*h*g-d*p*f,this._w=c*h*f+d*p*g;break;case"YZX":this._x=d*h*f+c*p*g,this._y=c*p*f+d*h*g,this._z=c*h*g-d*p*f,this._w=c*h*f-d*p*g;break;case"XZY":this._x=d*h*f-c*p*g,this._y=c*p*f-d*h*g,this._z=c*h*g+d*p*f,this._w=c*h*f+d*p*g;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],d=i+o+f;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(i>o&&i>f){const p=2*Math.sqrt(1+i-o-f);this._w=(h-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>f){const p=2*Math.sqrt(1+o-i-f);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+f-i-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-r*o,this._w=a*h-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const U0=class U0{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sg.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),h=2*(o*t-s*r),f=2*(s*i-a*t);return this.x=t+l*c+a*f-o*h,this.y=i+l*h+o*c-s*f,this.z=r+l*f+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Yh.copy(this).projectOnVector(e),this.sub(Yh)}reflect(e){return this.sub(Yh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};U0.prototype.isVector3=!0;let Q=U0;const Yh=new Q,sg=new ds,F0=class F0{constructor(e,t,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],d=i[2],p=i[5],g=i[8],w=r[0],M=r[3],u=r[6],_=r[1],y=r[4],x=r[7],m=r[2],E=r[5],v=r[8];return s[0]=a*w+o*_+l*m,s[3]=a*M+o*y+l*E,s[6]=a*u+o*x+l*v,s[1]=c*w+h*_+f*m,s[4]=c*M+h*y+f*E,s[7]=c*u+h*x+f*v,s[2]=d*w+p*_+g*m,s[5]=d*M+p*y+g*E,s[8]=d*u+p*x+g*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*s*h+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,d=o*l-h*s,p=c*s-a*l,g=t*f+i*d+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/g;return e[0]=f*w,e[1]=(r*c-h*i)*w,e[2]=(o*i-r*a)*w,e[3]=d*w,e[4]=(h*t-r*l)*w,e[5]=(r*s-o*t)*w,e[6]=p*w,e[7]=(i*l-c*t)*w,e[8]=(a*t-i*s)*w,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return su("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($h.makeScale(e,t)),this}rotate(e){return su("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($h.makeRotation(-e)),this}translate(e,t){return su("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($h.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};F0.prototype.isMatrix3=!0;let Je=F0;const $h=new Je,ag=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),og=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function QS(){const n={enabled:!0,workingColorSpace:Nu,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===wt&&(r.r=Er(r.r),r.g=Er(r.g),r.b=Er(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===wt&&(r.r=za(r.r),r.g=za(r.g),r.b=za(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===$r?Uu:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Nu]:{primaries:e,whitePoint:i,transfer:Uu,toXYZ:ag,fromXYZ:og,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ci},outputColorSpaceConfig:{drawingBufferColorSpace:ci}},[ci]:{primaries:e,whitePoint:i,transfer:wt,toXYZ:ag,fromXYZ:og,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ci}}}),n}const dt=QS();function Er(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function za(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Xs;class JS{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Xs===void 0&&(Xs=Fu("canvas")),Xs.width=e.width,Xs.height=e.height;const r=Xs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Xs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Fu("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Er(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Er(t[i]/255)*255):t[i]=Er(t[i]);return{data:t,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let jS=0;class w0{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jS++}),this.uuid=Gs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(qh(r[a].image)):s.push(qh(r[a]))}else s=qh(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function qh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?JS.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Qe("Texture: Unable to serialize Texture."),{})}let ew=0;const Kh=new Q;class Un extends Hs{constructor(e=Un.DEFAULT_IMAGE,t=Un.DEFAULT_MAPPING,i=Mr,r=Mr,s=ei,a=Qr,o=rr,l=fi,c=Un.DEFAULT_ANISOTROPY,h=$r){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ew++}),this.uuid=Gs(),this.name="",this.source=new w0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Kh).x}get height(){return this.source.getSize(Kh).y}get depth(){return this.source.getSize(Kh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Qe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==X_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yl:e.x=e.x-Math.floor(e.x);break;case Mr:e.x=e.x<0?0:1;break;case Pd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yl:e.y=e.y-Math.floor(e.y);break;case Mr:e.y=e.y<0?0:1;break;case Pd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=X_;Un.DEFAULT_ANISOTROPY=1;const O0=class O0{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],h=l[4],f=l[8],d=l[1],p=l[5],g=l[9],w=l[2],M=l[6],u=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-w)<.01&&Math.abs(g-M)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+w)<.1&&Math.abs(g+M)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,x=(p+1)/2,m=(u+1)/2,E=(h+d)/4,v=(f+w)/4,S=(g+M)/4;return y>x&&y>m?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=E/i,s=v/i):x>m?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=E/r,s=S/r):m<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(m),i=v/s,r=S/s),this.set(i,r,s,t),this}let _=Math.sqrt((M-g)*(M-g)+(f-w)*(f-w)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(M-g)/_,this.y=(f-w)/_,this.z=(d-h)/_,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};O0.prototype.isVector4=!0;let Wt=O0;class tw extends Hs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Wt(0,0,e,t),this.scissorTest=!1,this.viewport=new Wt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Un({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:ei,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new w0(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $n extends tw{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class sx extends Un{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=_n,this.minFilter=_n,this.wrapR=Mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class nw extends Un{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=_n,this.minFilter=_n,this.wrapR=Mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Gu=class Gu{constructor(e,t,i,r,s,a,o,l,c,h,f,d,p,g,w,M){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,h,f,d,p,g,w,M)}set(e,t,i,r,s,a,o,l,c,h,f,d,p,g,w,M){const u=this.elements;return u[0]=e,u[4]=t,u[8]=i,u[12]=r,u[1]=s,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=f,u[14]=d,u[3]=p,u[7]=g,u[11]=w,u[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gu().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Ys.setFromMatrixColumn(e,0).length(),s=1/Ys.setFromMatrixColumn(e,1).length(),a=1/Ys.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const d=a*h,p=a*f,g=o*h,w=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=p+g*c,t[5]=d-w*c,t[9]=-o*l,t[2]=w-d*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*h,p=l*f,g=c*h,w=c*f;t[0]=d+w*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=w+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*h,p=l*f,g=c*h,w=c*f;t[0]=d-w*o,t[4]=-a*f,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=w-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*h,p=a*f,g=o*h,w=o*f;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+w,t[1]=l*f,t[5]=w*c+d,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,p=a*c,g=o*l,w=o*c;t[0]=l*h,t[4]=w-d*f,t[8]=g*f+p,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*f+g,t[10]=d-w*f}else if(e.order==="XZY"){const d=a*l,p=a*c,g=o*l,w=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=d*f+w,t[5]=a*h,t[9]=p*f-g,t[2]=g*f-p,t[6]=o*h,t[10]=w*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(iw,e,rw)}lookAt(e,t,i){const r=this.elements;return ai.subVectors(e,t),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),Ur.crossVectors(i,ai),Ur.lengthSq()===0&&(Math.abs(i.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),Ur.crossVectors(i,ai)),Ur.normalize(),tc.crossVectors(ai,Ur),r[0]=Ur.x,r[4]=tc.x,r[8]=ai.x,r[1]=Ur.y,r[5]=tc.y,r[9]=ai.y,r[2]=Ur.z,r[6]=tc.z,r[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],d=i[9],p=i[13],g=i[2],w=i[6],M=i[10],u=i[14],_=i[3],y=i[7],x=i[11],m=i[15],E=r[0],v=r[4],S=r[8],R=r[12],A=r[1],I=r[5],C=r[9],z=r[13],F=r[2],$=r[6],V=r[10],D=r[14],H=r[3],B=r[7],K=r[11],te=r[15];return s[0]=a*E+o*A+l*F+c*H,s[4]=a*v+o*I+l*$+c*B,s[8]=a*S+o*C+l*V+c*K,s[12]=a*R+o*z+l*D+c*te,s[1]=h*E+f*A+d*F+p*H,s[5]=h*v+f*I+d*$+p*B,s[9]=h*S+f*C+d*V+p*K,s[13]=h*R+f*z+d*D+p*te,s[2]=g*E+w*A+M*F+u*H,s[6]=g*v+w*I+M*$+u*B,s[10]=g*S+w*C+M*V+u*K,s[14]=g*R+w*z+M*D+u*te,s[3]=_*E+y*A+x*F+m*H,s[7]=_*v+y*I+x*$+m*B,s[11]=_*S+y*C+x*V+m*K,s[15]=_*R+y*z+x*D+m*te,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],d=e[10],p=e[14],g=e[3],w=e[7],M=e[11],u=e[15],_=l*p-c*d,y=o*p-c*f,x=o*d-l*f,m=a*p-c*h,E=a*d-l*h,v=a*f-o*h;return t*(w*_-M*y+u*x)-i*(g*_-M*m+u*E)+r*(g*y-w*m+u*v)-s*(g*x-w*E+M*v)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(s*h-o*l)+r*(s*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],d=e[10],p=e[11],g=e[12],w=e[13],M=e[14],u=e[15],_=t*o-i*a,y=t*l-r*a,x=t*c-s*a,m=i*l-r*o,E=i*c-s*o,v=r*c-s*l,S=h*w-f*g,R=h*M-d*g,A=h*u-p*g,I=f*M-d*w,C=f*u-p*w,z=d*u-p*M,F=_*z-y*C+x*I+m*A-E*R+v*S;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const $=1/F;return e[0]=(o*z-l*C+c*I)*$,e[1]=(r*C-i*z-s*I)*$,e[2]=(w*v-M*E+u*m)*$,e[3]=(d*E-f*v-p*m)*$,e[4]=(l*A-a*z-c*R)*$,e[5]=(t*z-r*A+s*R)*$,e[6]=(M*x-g*v-u*y)*$,e[7]=(h*v-d*x+p*y)*$,e[8]=(a*C-o*A+c*S)*$,e[9]=(i*A-t*C-s*S)*$,e[10]=(g*E-w*x+u*_)*$,e[11]=(f*x-h*E-p*_)*$,e[12]=(o*R-a*I-l*S)*$,e[13]=(t*I-i*R+r*S)*$,e[14]=(w*y-g*m-M*_)*$,e[15]=(h*m-f*y+d*_)*$,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,f=o+o,d=s*c,p=s*h,g=s*f,w=a*h,M=a*f,u=o*f,_=l*c,y=l*h,x=l*f,m=i.x,E=i.y,v=i.z;return r[0]=(1-(w+u))*m,r[1]=(p+x)*m,r[2]=(g-y)*m,r[3]=0,r[4]=(p-x)*E,r[5]=(1-(d+u))*E,r[6]=(M+_)*E,r[7]=0,r[8]=(g+y)*v,r[9]=(M-_)*v,r[10]=(1-(d+w))*v,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=Ys.set(r[0],r[1],r[2]).length();const o=Ys.set(r[4],r[5],r[6]).length(),l=Ys.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Fi.copy(this);const c=1/a,h=1/o,f=1/l;return Fi.elements[0]*=c,Fi.elements[1]*=c,Fi.elements[2]*=c,Fi.elements[4]*=h,Fi.elements[5]*=h,Fi.elements[6]*=h,Fi.elements[8]*=f,Fi.elements[9]*=f,Fi.elements[10]*=f,t.setFromRotationMatrix(Fi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=Wi,l=!1){const c=this.elements,h=2*s/(t-e),f=2*s/(i-r),d=(t+e)/(t-e),p=(i+r)/(i-r);let g,w;if(l)g=s/(a-s),w=a*s/(a-s);else if(o===Wi)g=-(a+s)/(a-s),w=-2*a*s/(a-s);else if(o===Sl)g=-a/(a-s),w=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=w,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Wi,l=!1){const c=this.elements,h=2/(t-e),f=2/(i-r),d=-(t+e)/(t-e),p=-(i+r)/(i-r);let g,w;if(l)g=1/(a-s),w=a/(a-s);else if(o===Wi)g=-2/(a-s),w=-(a+s)/(a-s);else if(o===Sl)g=-1/(a-s),w=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=w,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Gu.prototype.isMatrix4=!0;let yt=Gu;const Ys=new Q,Fi=new yt,iw=new Q(0,0,0),rw=new Q(1,1,1),Ur=new Q,tc=new Q,ai=new Q,lg=new yt,cg=new ds;class qi{constructor(e=0,t=0,i=0,r=qi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],f=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(pt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-pt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return lg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cg.setFromEuler(this),this.setFromQuaternion(cg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qi.DEFAULT_ORDER="XYZ";class ax{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let sw=0;const ug=new Q,$s=new ds,fr=new yt,nc=new Q,vo=new Q,aw=new Q,ow=new ds,hg=new Q(1,0,0),fg=new Q(0,1,0),dg=new Q(0,0,1),pg={type:"added"},lw={type:"removed"},qs={type:"childadded",child:null},Zh={type:"childremoved",child:null};class Ft extends Hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sw++}),this.uuid=Gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ft.DEFAULT_UP.clone();const e=new Q,t=new qi,i=new ds,r=new Q(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new yt},normalMatrix:{value:new Je}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=Ft.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ax,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.multiply($s),this}rotateOnWorldAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.premultiply($s),this}rotateX(e){return this.rotateOnAxis(hg,e)}rotateY(e){return this.rotateOnAxis(fg,e)}rotateZ(e){return this.rotateOnAxis(dg,e)}translateOnAxis(e,t){return ug.copy(e).applyQuaternion(this.quaternion),this.position.add(ug.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hg,e)}translateY(e){return this.translateOnAxis(fg,e)}translateZ(e){return this.translateOnAxis(dg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?nc.copy(e):nc.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fr.lookAt(vo,nc,this.up):fr.lookAt(nc,vo,this.up),this.quaternion.setFromRotationMatrix(fr),r&&(fr.extractRotation(r.matrixWorld),$s.setFromRotationMatrix(fr),this.quaternion.premultiply($s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(xt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pg),qs.child=e,this.dispatchEvent(qs),qs.child=null):xt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lw),Zh.child=e,this.dispatchEvent(Zh),Zh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fr.multiply(e.parent.matrixWorld)),e.applyMatrix4(fr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pg),qs.child=e,this.dispatchEvent(qs),qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,e,aw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,ow,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ft.DEFAULT_UP=new Q(0,1,0);Ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Et extends Ft{constructor(){super(),this.isGroup=!0,this.type="Group"}}const cw={type:"move"};class Qh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const w of e.hand.values()){const M=t.getJointPose(w,i),u=this._getHandJoint(c,w);M!==null&&(u.matrix.fromArray(M.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=M.radius),u.visible=M!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cw)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Et;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const ox={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fr={h:0,s:0,l:0},ic={h:0,s:0,l:0};function Jh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class qe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ci){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,dt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=dt.workingColorSpace){if(e=KS(e,1),t=pt(t,0,1),i=pt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Jh(a,s,e+1/3),this.g=Jh(a,s,e),this.b=Jh(a,s,e-1/3)}return dt.colorSpaceToWorking(this,r),this}setStyle(e,t=ci){function i(s){s!==void 0&&parseFloat(s)<1&&Qe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Qe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ci){const i=ox[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Er(e.r),this.g=Er(e.g),this.b=Er(e.b),this}copyLinearToSRGB(e){return this.r=za(e.r),this.g=za(e.g),this.b=za(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ci){return dt.workingToColorSpace(An.copy(this),e),Math.round(pt(An.r*255,0,255))*65536+Math.round(pt(An.g*255,0,255))*256+Math.round(pt(An.b*255,0,255))}getHexString(e=ci){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(An.copy(this),t);const i=An.r,r=An.g,s=An.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(An.copy(this),t),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=ci){dt.workingToColorSpace(An.copy(this),e);const t=An.r,i=An.g,r=An.b;return e!==ci?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Fr),this.setHSL(Fr.h+e,Fr.s+t,Fr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Fr),e.getHSL(ic);const i=Xh(Fr.h,ic.h,t),r=Xh(Fr.s,ic.s,t),s=Xh(Fr.l,ic.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const An=new qe;qe.NAMES=ox;class E0{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new qe(e),this.density=t}clone(){return new E0(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class T0 extends Ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qi,this.environmentIntensity=1,this.environmentRotation=new qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Oi=new Q,dr=new Q,jh=new Q,pr=new Q,Ks=new Q,Zs=new Q,mg=new Q,ef=new Q,tf=new Q,nf=new Q,rf=new Wt,sf=new Wt,af=new Wt;class bi{constructor(e=new Q,t=new Q,i=new Q){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Oi.subVectors(e,t),r.cross(Oi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Oi.subVectors(r,t),dr.subVectors(i,t),jh.subVectors(e,t);const a=Oi.dot(Oi),o=Oi.dot(dr),l=Oi.dot(jh),c=dr.dot(dr),h=dr.dot(jh),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;const d=1/f,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,pr)===null?!1:pr.x>=0&&pr.y>=0&&pr.x+pr.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,pr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,pr.x),l.addScaledVector(a,pr.y),l.addScaledVector(o,pr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return rf.setScalar(0),sf.setScalar(0),af.setScalar(0),rf.fromBufferAttribute(e,t),sf.fromBufferAttribute(e,i),af.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(rf,s.x),a.addScaledVector(sf,s.y),a.addScaledVector(af,s.z),a}static isFrontFacing(e,t,i,r){return Oi.subVectors(i,t),dr.subVectors(e,t),Oi.cross(dr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Oi.subVectors(this.c,this.b),dr.subVectors(this.a,this.b),Oi.cross(dr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return bi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return bi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return bi.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return bi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return bi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;Ks.subVectors(r,i),Zs.subVectors(s,i),ef.subVectors(e,i);const l=Ks.dot(ef),c=Zs.dot(ef);if(l<=0&&c<=0)return t.copy(i);tf.subVectors(e,r);const h=Ks.dot(tf),f=Zs.dot(tf);if(h>=0&&f<=h)return t.copy(r);const d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(Ks,a);nf.subVectors(e,s);const p=Ks.dot(nf),g=Zs.dot(nf);if(g>=0&&p<=g)return t.copy(s);const w=p*c-l*g;if(w<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Zs,o);const M=h*g-p*f;if(M<=0&&f-h>=0&&p-g>=0)return mg.subVectors(s,r),o=(f-h)/(f-h+(p-g)),t.copy(r).addScaledVector(mg,o);const u=1/(M+w+d);return a=w*u,o=d*u,t.copy(i).addScaledVector(Ks,a).addScaledVector(Zs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ps{constructor(e=new Q(1/0,1/0,1/0),t=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(zi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(zi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=zi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,zi):zi.fromBufferAttribute(s,a),zi.applyMatrix4(e.matrixWorld),this.expandByPoint(zi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),rc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),rc.copy(i.boundingBox)),rc.applyMatrix4(e.matrixWorld),this.union(rc)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zi),zi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_o),sc.subVectors(this.max,_o),Qs.subVectors(e.a,_o),Js.subVectors(e.b,_o),js.subVectors(e.c,_o),Or.subVectors(Js,Qs),zr.subVectors(js,Js),vs.subVectors(Qs,js);let t=[0,-Or.z,Or.y,0,-zr.z,zr.y,0,-vs.z,vs.y,Or.z,0,-Or.x,zr.z,0,-zr.x,vs.z,0,-vs.x,-Or.y,Or.x,0,-zr.y,zr.x,0,-vs.y,vs.x,0];return!of(t,Qs,Js,js,sc)||(t=[1,0,0,0,1,0,0,0,1],!of(t,Qs,Js,js,sc))?!1:(ac.crossVectors(Or,zr),t=[ac.x,ac.y,ac.z],of(t,Qs,Js,js,sc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const mr=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],zi=new Q,rc=new ps,Qs=new Q,Js=new Q,js=new Q,Or=new Q,zr=new Q,vs=new Q,_o=new Q,sc=new Q,ac=new Q,_s=new Q;function of(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){_s.fromArray(n,s);const o=r.x*Math.abs(_s.x)+r.y*Math.abs(_s.y)+r.z*Math.abs(_s.z),l=e.dot(_s),c=t.dot(_s),h=i.dot(_s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const en=new Q,oc=new Xe;let uw=0;class Zt extends Hs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:uw++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=tx,this.updateRanges=[],this.gpuType=Vi,this.version=0,this._normalizationScale=e!==void 0?oh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)oc.fromBufferAttribute(this,t),oc.applyMatrix3(e),this.setXY(t,oc.x,oc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ix(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):rx(e,this.array)}}class lx extends Zt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class cx extends Zt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class nt extends Zt{constructor(e,t,i){super(new Float32Array(e),t,i)}}const hw=new ps,xo=new Q,lf=new Q;class Vs{constructor(e=new Q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):hw.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xo.subVectors(e,this.center);const t=xo.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(xo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xo.copy(e.center).add(lf)),this.expandByPoint(xo.copy(e.center).sub(lf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let fw=0;const Si=new yt,cf=new Ft,ea=new Q,oi=new ps,yo=new ps,un=new Q;class Bt extends Hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fw++}),this.uuid=Gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(XS(e)?cx:lx)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Je().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Si.makeRotationFromQuaternion(e),this.applyMatrix4(Si),this}rotateX(e){return Si.makeRotationX(e),this.applyMatrix4(Si),this}rotateY(e){return Si.makeRotationY(e),this.applyMatrix4(Si),this}rotateZ(e){return Si.makeRotationZ(e),this.applyMatrix4(Si),this}translate(e,t,i){return Si.makeTranslation(e,t,i),this.applyMatrix4(Si),this}scale(e,t,i){return Si.makeScale(e,t,i),this.applyMatrix4(Si),this}lookAt(e){return cf.lookAt(e),cf.updateMatrix(),this.applyMatrix4(cf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ea).negate(),this.translate(ea.x,ea.y,ea.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new nt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ps);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];oi.setFromBufferAttribute(s),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,oi.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(e){const i=this.boundingSphere.center;if(oi.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];yo.setFromBufferAttribute(o),this.morphTargetsRelative?(un.addVectors(oi.min,yo.min),oi.expandByPoint(un),un.addVectors(oi.max,yo.max),oi.expandByPoint(un)):(oi.expandByPoint(yo.min),oi.expandByPoint(yo.max))}oi.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)un.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(un));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)un.fromBufferAttribute(o,c),l&&(ea.fromBufferAttribute(e,c),un.add(ea)),r=Math.max(r,i.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Zt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new Q,l[R]=new Q;const h=new Q,f=new Q,d=new Q,p=new Xe,g=new Xe,w=new Xe,M=new Q,u=new Q;function _(R,A,I){c[R]=c[A]=c[I]=1,h.fromBufferAttribute(i,R),f.fromBufferAttribute(i,A),d.fromBufferAttribute(i,I),p.fromBufferAttribute(s,R),g.fromBufferAttribute(s,A),w.fromBufferAttribute(s,I),f.sub(h),d.sub(h),g.sub(p),w.sub(p);const C=1/(g.x*w.y-w.x*g.y);isFinite(C)&&(M.copy(f).multiplyScalar(w.y).addScaledVector(d,-g.y).multiplyScalar(C),u.copy(d).multiplyScalar(g.x).addScaledVector(f,-w.x).multiplyScalar(C),o[R].add(M),o[A].add(M),o[I].add(M),l[R].add(u),l[A].add(u),l[I].add(u))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,A=y.length;R<A;++R){const I=y[R],C=I.start,z=I.count;for(let F=C,$=C+z;F<$;F+=3)_(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const x=new Q,m=new Q,E=new Q,v=new Q;function S(R){E.fromBufferAttribute(r,R),v.copy(E);const A=o[R];x.copy(A),x.sub(E.multiplyScalar(E.dot(A))).normalize(),m.crossVectors(v,A);const C=m.dot(l[R])<0?-1:1;a.setXYZW(R,x.x,x.y,x.z,C)}for(let R=0,A=i.count;R<A;++R)c[R]&&S(R);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Zt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const r=new Q,s=new Q,a=new Q,o=new Q,l=new Q,c=new Q,h=new Q,f=new Q;if(e)for(let d=0,p=e.count;d<p;d+=3){const g=e.getX(d+0),w=e.getX(d+1),M=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,w),a.fromBufferAttribute(t,M),h.subVectors(a,s),f.subVectors(r,s),h.cross(f),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,w),c.fromBufferAttribute(i,M),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(w,l.x,l.y,l.z),i.setXYZ(M,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),f.subVectors(r,s),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h);let p=0,g=0;for(let w=0,M=l.length;w<M;w++){o.isInterleavedBufferAttribute?p=l[w]*o.data.stride+o.offset:p=l[w]*h;for(let u=0;u<h;u++)d[g++]=c[p++]}return new Zt(d,h,f)}if(this.index===null)return Qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Bt,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,f=c.length;h<f;h++){const d=c[h],p=e(d,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){const p=c[f];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],f=s[c];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class dw{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=tx,this.updateRanges=[],this.version=0,this.uuid=Gs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=gg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=gg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function gg(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Gs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const kn=new Q;class zu{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?oh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)kn.fromBufferAttribute(this,t),kn.applyMatrix4(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)kn.fromBufferAttribute(this,t),kn.applyNormalMatrix(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)kn.fromBufferAttribute(this,t),kn.transformDirection(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Ou("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Zt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new zu(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ou("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ix(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):rx(e,this.data.array)}}const uf=new Q,pw=new Q,mw=new Je;class Wr{constructor(e=new Q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=uf.subVectors(i,t).cross(pw.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(uf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||mw.getNormalMatrix(e),r=this.coplanarPoint(uf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let gw=0;class Zi extends Hs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gw++}),this.uuid=Gs(),this.name="",this.type="Material",this.blending=Oa,this.side=Os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=V_,this.blendDst=W_,this.blendEquation=da,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=_l,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kS,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gh,this.stencilZFail=Gh,this.stencilZPass=Gh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Qe(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Wr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Xe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Qa extends Zi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ta;const Mo=new Q,na=new Q,ia=new Q,ra=new Xe,So=new Xe,ux=new yt,lc=new Q,wo=new Q,cc=new Q,vg=new Xe,hf=new Xe,_g=new Xe;class wl extends Ft{constructor(e=new Qa){if(super(),this.isSprite=!0,this.type="Sprite",ta===void 0){ta=new Bt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new dw(t,5);ta.setIndex([0,1,2,0,2,3]),ta.setAttribute("position",new zu(i,3,0,!1)),ta.setAttribute("uv",new zu(i,2,3,!1))}this.geometry=ta,this.material=e,this.center=new Xe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&xt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),na.setFromMatrixScale(this.matrixWorld),ux.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ia.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&na.multiplyScalar(-ia.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const a=this.center;uc(lc.set(-.5,-.5,0),ia,a,na,r,s),uc(wo.set(.5,-.5,0),ia,a,na,r,s),uc(cc.set(.5,.5,0),ia,a,na,r,s),vg.set(0,0),hf.set(1,0),_g.set(1,1);let o=e.ray.intersectTriangle(lc,wo,cc,!1,Mo);if(o===null&&(uc(wo.set(-.5,.5,0),ia,a,na,r,s),hf.set(0,1),o=e.ray.intersectTriangle(lc,cc,wo,!1,Mo),o===null))return;const l=e.ray.origin.distanceTo(Mo);l<e.near||l>e.far||t.push({distance:l,point:Mo.clone(),uv:bi.getInterpolation(Mo,lc,wo,cc,vg,hf,_g,new Xe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function uc(n,e,t,i,r,s){ra.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(So.x=s*ra.x-r*ra.y,So.y=r*ra.x+s*ra.y):So.copy(ra),n.copy(e),n.x+=So.x,n.y+=So.y,n.applyMatrix4(ux)}const gr=new Q,ff=new Q,hc=new Q,fc=new Q;class b0{constructor(e=new Q,t=new Q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=gr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gr.copy(this.origin).addScaledVector(this.direction,t),gr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){ff.copy(e).add(t).multiplyScalar(.5),hc.copy(t).sub(e).normalize(),fc.copy(this.origin).sub(ff);const s=e.distanceTo(t)*.5,a=-this.direction.dot(hc),o=fc.dot(this.direction),l=-fc.dot(hc),c=fc.lengthSq(),h=Math.abs(1-a*a);let f,d,p,g;if(h>0)if(f=a*l-o,d=a*o-l,g=s*h,f>=0)if(d>=-g)if(d<=g){const w=1/h;f*=w,d*=w,p=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=s,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-a*s+o)),d=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(f=Math.max(0,-(a*s+o)),d=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+c);else d=a>0?-s:s,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(ff).addScaledVector(hc,d),p}intersectSphere(e,t){if(e.radius<0)return null;gr.subVectors(e.center,this.origin);const i=gr.dot(this.direction),r=gr.dot(gr)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,gr)!==null}intersectTriangle(e,t,i,r,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,d=e.y-a.y,p=e.z-a.z,g=t.x-a.x,w=t.y-a.y,M=t.z-a.z,u=i.x-a.x,_=i.y-a.y,y=i.z-a.z,x=Math.abs(l),m=Math.abs(c),E=Math.abs(h);let v,S,R,A,I,C,z,F,$,V,D,H;if(x>=m&&x>=E?(R=l,C=f,$=g,H=u,l>=0?(v=c,S=h,A=d,I=p,z=w,F=M,V=_,D=y):(v=h,S=c,A=p,I=d,z=M,F=w,V=y,D=_)):m>=E?(R=c,C=d,$=w,H=_,c>=0?(v=h,S=l,A=p,I=f,z=M,F=g,V=y,D=u):(v=l,S=h,A=f,I=p,z=g,F=M,V=u,D=y)):(R=h,C=p,$=M,H=y,h>=0?(v=l,S=c,A=f,I=d,z=g,F=w,V=u,D=_):(v=c,S=l,A=d,I=f,z=w,F=g,V=_,D=u)),R===0)return null;const B=v/R,K=S/R,te=1/R,ve=A-B*C,we=I-K*C,J=z-B*$,Y=F-K*$,L=V-B*H,ee=D-K*H,ae=L*Y-ee*J,Ae=ve*ee-we*L,Oe=J*we-Y*ve;if(r){if(ae<0||Ae<0||Oe<0)return null}else if((ae<0||Ae<0||Oe<0)&&(ae>0||Ae>0||Oe>0))return null;const O=ae+Ae+Oe;if(O===0)return null;const he=te*(ae*C+Ae*$+Oe*H);return(O>0?he<0:he>0)?null:this.at(he/O,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class lr extends Zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const xg=new yt,xs=new b0,dc=new Vs,yg=new Q,pc=new Q,mc=new Q,gc=new Q,df=new Q,vc=new Q,Mg=new Q,_c=new Q;class ot extends Ft{constructor(e=new Bt,t=new lr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){vc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],f=s[l];h!==0&&(df.fromBufferAttribute(f,e),a?vc.addScaledVector(df,h):vc.addScaledVector(df.sub(t),h))}t.add(vc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),dc.copy(i.boundingSphere),dc.applyMatrix4(s),xs.copy(e.ray).recast(e.near),!(dc.containsPoint(xs.origin)===!1&&(xs.intersectSphere(dc,yg)===null||xs.origin.distanceToSquared(yg)>(e.far-e.near)**2))&&(xg.copy(s).invert(),xs.copy(e.ray).applyMatrix4(xg),!(i.boundingBox!==null&&xs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,xs)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,w=d.length;g<w;g++){const M=d[g],u=a[M.materialIndex],_=Math.max(M.start,p.start),y=Math.min(o.count,Math.min(M.start+M.count,p.start+p.count));for(let x=_,m=y;x<m;x+=3){const E=o.getX(x),v=o.getX(x+1),S=o.getX(x+2);r=xc(this,u,e,i,c,h,f,E,v,S),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=M.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),w=Math.min(o.count,p.start+p.count);for(let M=g,u=w;M<u;M+=3){const _=o.getX(M),y=o.getX(M+1),x=o.getX(M+2);r=xc(this,a,e,i,c,h,f,_,y,x),r&&(r.faceIndex=Math.floor(M/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,w=d.length;g<w;g++){const M=d[g],u=a[M.materialIndex],_=Math.max(M.start,p.start),y=Math.min(l.count,Math.min(M.start+M.count,p.start+p.count));for(let x=_,m=y;x<m;x+=3){const E=x,v=x+1,S=x+2;r=xc(this,u,e,i,c,h,f,E,v,S),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=M.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),w=Math.min(l.count,p.start+p.count);for(let M=g,u=w;M<u;M+=3){const _=M,y=M+1,x=M+2;r=xc(this,a,e,i,c,h,f,_,y,x),r&&(r.faceIndex=Math.floor(M/3),t.push(r))}}}}function vw(n,e,t,i,r,s,a,o){let l;if(e.side===Nn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Os,o),l===null)return null;_c.copy(o),_c.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(_c);return c<t.near||c>t.far?null:{distance:c,point:_c.clone(),object:n}}function xc(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,pc),n.getVertexPosition(l,mc),n.getVertexPosition(c,gc);const h=vw(n,e,t,i,pc,mc,gc,Mg);if(h){const f=new Q;bi.getBarycoord(Mg,pc,mc,gc,f),r&&(h.uv=bi.getInterpolatedAttribute(r,o,l,c,f,new Xe)),s&&(h.uv1=bi.getInterpolatedAttribute(s,o,l,c,f,new Xe)),a&&(h.normal=bi.getInterpolatedAttribute(a,o,l,c,f,new Q),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new Q,materialIndex:0};bi.getNormal(pc,mc,gc,d.normal),h.face=d,h.barycoord=f}return h}class hx extends Un{constructor(e=null,t=1,i=1,r,s,a,o,l,c=_n,h=_n,f,d){super(null,a,o,l,c,h,r,s,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Sg extends Zt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const sa=new yt,wg=new yt,yc=[],Eg=new ps,_w=new yt,Eo=new ot,To=new Vs;class qr extends ot{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Sg(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,_w)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ps),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,sa),Eg.copy(e.boundingBox).applyMatrix4(sa),this.boundingBox.union(Eg)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,sa),To.copy(e.boundingSphere).applyMatrix4(sa),this.boundingSphere.union(To)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Eo.geometry=this.geometry,Eo.material=this.material,Eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),To.copy(this.boundingSphere),To.applyMatrix4(i),e.ray.intersectsSphere(To)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,sa),wg.multiplyMatrices(i,sa),Eo.matrixWorld=wg,Eo.raycast(e,yc);for(let a=0,o=yc.length;a<o;a++){const l=yc[a];l.instanceId=s,l.object=this,t.push(l)}yc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Sg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new hx(new Float32Array(r*this.count),r,this.count,x0,Vi));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ys=new Vs,xw=new Xe(.5,.5),Mc=new Q;class El{constructor(e=new Wr,t=new Wr,i=new Wr,r=new Wr,s=new Wr,a=new Wr){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Wi,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],f=s[5],d=s[6],p=s[7],g=s[8],w=s[9],M=s[10],u=s[11],_=s[12],y=s[13],x=s[14],m=s[15];if(r[0].setComponents(c-a,p-h,u-g,m-_).normalize(),r[1].setComponents(c+a,p+h,u+g,m+_).normalize(),r[2].setComponents(c+o,p+f,u+w,m+y).normalize(),r[3].setComponents(c-o,p-f,u-w,m-y).normalize(),i)r[4].setComponents(l,d,M,x).normalize(),r[5].setComponents(c-l,p-d,u-M,m-x).normalize();else if(r[4].setComponents(c-l,p-d,u-M,m-x).normalize(),t===Wi)r[5].setComponents(c+l,p+d,u+M,m+x).normalize();else if(t===Sl)r[5].setComponents(l,d,M,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(e){ys.center.set(0,0,0);const t=xw.distanceTo(e.center);return ys.radius=.7071067811865476+t,ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Mc.x=r.normal.x>0?e.max.x:e.min.x,Mc.y=r.normal.y>0?e.max.y:e.min.y,Mc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Mc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Tg=new yt;class A0{constructor(){this.coordinateSystem=Wi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];Tg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new El),i[r].setFromProjectionMatrix(Tg,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new El),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new A0().copy(this)}}class yw extends Zi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ku=new Q,Bu=new Q,bg=new yt,bo=new b0,Sc=new Vs,pf=new Q,Ag=new Q;class Mw extends Ft{constructor(e=new Bt,t=new yw){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)ku.fromBufferAttribute(t,r-1),Bu.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=ku.distanceTo(Bu);e.setAttribute("lineDistance",new nt(i,1))}else Qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Sc.copy(i.boundingSphere),Sc.applyMatrix4(r),Sc.radius+=s,e.ray.intersectsSphere(Sc)===!1)return;bg.copy(r).invert(),bo.copy(e.ray).applyMatrix4(bg);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let w=p,M=g-1;w<M;w+=c){const u=h.getX(w),_=h.getX(w+1),y=wc(this,e,bo,l,u,_,w);y&&t.push(y)}if(this.isLineLoop){const w=h.getX(g-1),M=h.getX(p),u=wc(this,e,bo,l,w,M,g-1);u&&t.push(u)}}else{const p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let w=p,M=g-1;w<M;w+=c){const u=wc(this,e,bo,l,w,w+1,w);u&&t.push(u)}if(this.isLineLoop){const w=wc(this,e,bo,l,g-1,p,g-1);w&&t.push(w)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function wc(n,e,t,i,r,s,a){const o=n.geometry.attributes.position;if(ku.fromBufferAttribute(o,r),Bu.fromBufferAttribute(o,s),t.distanceSqToSegment(ku,Bu,pf,Ag)>i)return;pf.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(pf);if(!(c<e.near||c>e.far))return{distance:c,point:Ag.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const Rg=new Q,Cg=new Q;class Sw extends Mw{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Rg.fromBufferAttribute(t,r),Cg.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Rg.distanceTo(Cg);e.setAttribute("lineDistance",new nt(i,1))}else Qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ww extends Zi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Pg=new yt,lp=new b0,Ec=new Vs,Tc=new Q;class Ew extends Ft{constructor(e=new Bt,t=new ww){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ec.copy(i.boundingSphere),Ec.applyMatrix4(r),Ec.radius+=s,e.ray.intersectsSphere(Ec)===!1)return;Pg.copy(r).invert(),lp.copy(e.ray).applyMatrix4(Pg);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){const d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=d,w=p;g<w;g++){const M=c.getX(g);Tc.fromBufferAttribute(f,M),Lg(Tc,M,l,r,e,t,this)}}else{const d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let g=d,w=p;g<w;g++)Tc.fromBufferAttribute(f,g),Lg(Tc,g,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Lg(n,e,t,i,r,s,a){const o=lp.distanceSqToPoint(n);if(o<t){const l=new Q;lp.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class fx extends Un{constructor(e=[],t=qa,i,r,s,a,o,l,c,h){super(e,t,i,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Tw extends Un{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ja extends Un{constructor(e,t,i=or,r,s,a,o=_n,l=_n,c,h=cs,f=1){if(h!==cs&&h!==Jr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:f};super(d,r,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new w0(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class dx extends Ja{constructor(e,t=or,i=qa,r,s,a=_n,o=_n,l,c=cs){const h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,i,r,s,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class px extends Un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class di extends Bt{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],f=[];let d=0,p=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(f,2));function g(w,M,u,_,y,x,m,E,v,S,R){const A=x/v,I=m/S,C=x/2,z=m/2,F=E/2,$=v+1,V=S+1;let D=0,H=0;const B=new Q;for(let K=0;K<V;K++){const te=K*I-z;for(let ve=0;ve<$;ve++){const we=ve*A-C;B[w]=we*_,B[M]=te*y,B[u]=F,c.push(B.x,B.y,B.z),B[w]=0,B[M]=0,B[u]=E>0?1:-1,h.push(B.x,B.y,B.z),f.push(ve/v),f.push(1-K/S),D+=1}}for(let K=0;K<S;K++)for(let te=0;te<v;te++){const ve=d+te+$*K,we=d+te+$*(K+1),J=d+(te+1)+$*(K+1),Y=d+(te+1)+$*K;l.push(ve,we,Y),l.push(we,J,Y),H+=6}o.addGroup(p,H,R),p+=H,d+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new di(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class pi extends Bt{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const a=[],o=[],l=[],c=[],h=t/2,f=Math.PI/2*e,d=t,p=2*f+d,g=i*2+s,w=r+1,M=new Q,u=new Q;for(let _=0;_<=g;_++){let y=0,x=0,m=0,E=0;if(_<=i){const R=_/i,A=R*Math.PI/2;x=-h-e*Math.cos(A),m=e*Math.sin(A),E=-e*Math.cos(A),y=R*f}else if(_<=i+s){const R=(_-i)/s;x=-h+R*t,m=e,E=0,y=f+R*d}else{const R=(_-i-s)/i,A=R*Math.PI/2;x=h+e*Math.sin(A),m=e*Math.cos(A),E=e*Math.sin(A),y=f+d+R*f}const v=Math.max(0,Math.min(1,y/p));let S=0;_===0?S=.5/r:_===g&&(S=-.5/r);for(let R=0;R<=r;R++){const A=R/r,I=A*Math.PI*2,C=Math.sin(I),z=Math.cos(I);u.x=-m*z,u.y=x,u.z=m*C,o.push(u.x,u.y,u.z),M.set(-m*z,E,m*C),M.normalize(),l.push(M.x,M.y,M.z),c.push(A+S,v)}if(_>0){const R=(_-1)*w;for(let A=0;A<r;A++){const I=R+A,C=R+A+1,z=_*w+A,F=_*w+A+1;a.push(I,C,z),a.push(C,F,z)}}}this.setIndex(a),this.setAttribute("position",new nt(o,3)),this.setAttribute("normal",new nt(l,3)),this.setAttribute("uv",new nt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pi(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Lr extends Bt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],a=[],o=[],l=[],c=new Q,h=new Xe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){const p=i+f/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new nt(a,3)),this.setAttribute("normal",new nt(o,3)),this.setAttribute("uv",new nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class _t extends Bt{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const h=[],f=[],d=[],p=[];let g=0;const w=[],M=i/2;let u=0;_(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new nt(f,3)),this.setAttribute("normal",new nt(d,3)),this.setAttribute("uv",new nt(p,2));function _(){const x=new Q,m=new Q;let E=0;const v=(t-e)/i;for(let S=0;S<=s;S++){const R=[],A=S/s,I=A*(t-e)+e;for(let C=0;C<=r;C++){const z=C/r,F=z*l+o,$=Math.sin(F),V=Math.cos(F);m.x=I*$,m.y=-A*i+M,m.z=I*V,f.push(m.x,m.y,m.z),x.set($,v,V).normalize(),d.push(x.x,x.y,x.z),p.push(z,1-A),R.push(g++)}w.push(R)}for(let S=0;S<r;S++)for(let R=0;R<s;R++){const A=w[R][S],I=w[R+1][S],C=w[R+1][S+1],z=w[R][S+1];(e>0||R!==0)&&(h.push(A,I,z),E+=3),(t>0||R!==s-1)&&(h.push(I,C,z),E+=3)}c.addGroup(u,E,0),u+=E}function y(x){const m=g,E=new Xe,v=new Q;let S=0;const R=x===!0?e:t,A=x===!0?1:-1;for(let C=1;C<=r;C++)f.push(0,M*A,0),d.push(0,A,0),p.push(.5,.5),g++;const I=g;for(let C=0;C<=r;C++){const F=C/r*l+o,$=Math.cos(F),V=Math.sin(F);v.x=R*V,v.y=M*A,v.z=R*$,f.push(v.x,v.y,v.z),d.push(0,A,0),E.x=$*.5+.5,E.y=V*.5*A+.5,p.push(E.x,E.y),g++}for(let C=0;C<r;C++){const z=m+C,F=I+C;x===!0?h.push(F,F+1,z):h.push(F+1,F,z),S+=3}c.addGroup(u,S,x===!0?1:2),u+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Pn extends _t{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Pn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class lh extends Bt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],a=[];o(r),c(i),h(),this.setAttribute("position",new nt(s,3)),this.setAttribute("normal",new nt(s.slice(),3)),this.setAttribute("uv",new nt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const y=new Q,x=new Q,m=new Q;for(let E=0;E<t.length;E+=3)p(t[E+0],y),p(t[E+1],x),p(t[E+2],m),l(y,x,m,_)}function l(_,y,x,m){const E=m+1,v=[];for(let S=0;S<=E;S++){v[S]=[];const R=_.clone().lerp(x,S/E),A=y.clone().lerp(x,S/E),I=E-S;for(let C=0;C<=I;C++)C===0&&S===E?v[S][C]=R:v[S][C]=R.clone().lerp(A,C/I)}for(let S=0;S<E;S++)for(let R=0;R<2*(E-S)-1;R++){const A=Math.floor(R/2);R%2===0?(d(v[S][A+1]),d(v[S+1][A]),d(v[S][A])):(d(v[S][A+1]),d(v[S+1][A+1]),d(v[S+1][A]))}}function c(_){const y=new Q;for(let x=0;x<s.length;x+=3)y.x=s[x+0],y.y=s[x+1],y.z=s[x+2],y.normalize().multiplyScalar(_),s[x+0]=y.x,s[x+1]=y.y,s[x+2]=y.z}function h(){const _=new Q;for(let y=0;y<s.length;y+=3){_.x=s[y+0],_.y=s[y+1],_.z=s[y+2];const x=M(_)/2/Math.PI+.5,m=u(_)/Math.PI+.5;a.push(x,1-m)}g(),f()}function f(){for(let _=0;_<a.length;_+=6){const y=a[_+0],x=a[_+2],m=a[_+4],E=Math.max(y,x,m),v=Math.min(y,x,m);E>.9&&v<.1&&(y<.2&&(a[_+0]+=1),x<.2&&(a[_+2]+=1),m<.2&&(a[_+4]+=1))}}function d(_){s.push(_.x,_.y,_.z)}function p(_,y){const x=_*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function g(){const _=new Q,y=new Q,x=new Q,m=new Q,E=new Xe,v=new Xe,S=new Xe;for(let R=0,A=0;R<s.length;R+=9,A+=6){_.set(s[R+0],s[R+1],s[R+2]),y.set(s[R+3],s[R+4],s[R+5]),x.set(s[R+6],s[R+7],s[R+8]),E.set(a[A+0],a[A+1]),v.set(a[A+2],a[A+3]),S.set(a[A+4],a[A+5]),m.copy(_).add(y).add(x).divideScalar(3);const I=M(m);w(E,A+0,_,I),w(v,A+2,y,I),w(S,A+4,x,I)}}function w(_,y,x,m){m<0&&_.x===1&&(a[y]=_.x-1),x.x===0&&x.z===0&&(a[y]=m/2/Math.PI+.5)}function M(_){return Math.atan2(_.z,-_.x)}function u(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lh(e.vertices,e.indices,e.radius,e.detail)}}class Dl extends lh{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Dl(e.radius,e.detail)}}class R0 extends lh{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new R0(e.radius,e.detail)}}class vn extends Bt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,f=e/o,d=t/l,p=[],g=[],w=[],M=[];for(let u=0;u<h;u++){const _=u*d-a;for(let y=0;y<c;y++){const x=y*f-s;g.push(x,-_,0),w.push(0,0,1),M.push(y/o),M.push(1-u/l)}}for(let u=0;u<l;u++)for(let _=0;_<o;_++){const y=_+c*u,x=_+c*(u+1),m=_+1+c*(u+1),E=_+1+c*u;p.push(y,x,E),p.push(x,m,E)}this.setIndex(p),this.setAttribute("position",new nt(g,3)),this.setAttribute("normal",new nt(w,3)),this.setAttribute("uv",new nt(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ca extends Bt{constructor(e=.5,t=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);const o=[],l=[],c=[],h=[];let f=e;const d=(t-e)/r,p=new Q,g=new Xe;for(let w=0;w<=r;w++){for(let M=0;M<=i;M++){const u=s+M/i*a;p.x=f*Math.cos(u),p.y=f*Math.sin(u),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}f+=d}for(let w=0;w<r;w++){const M=w*(i+1);for(let u=0;u<i;u++){const _=u+M,y=_,x=_+i+1,m=_+i+2,E=_+1;o.push(y,x,E),o.push(x,m,E)}}this.setIndex(o),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(c,3)),this.setAttribute("uv",new nt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ca(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class gt extends Bt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],f=new Q,d=new Q,p=[],g=[],w=[],M=[];for(let u=0;u<=i;u++){const _=[],y=u/i,x=a+y*o,m=e*Math.cos(x),E=Math.sqrt(e*e-m*m);let v=0;u===0&&a===0?v=.5/t:u===i&&l===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){const R=S/t,A=r+R*s;f.x=-E*Math.cos(A),f.y=m,f.z=E*Math.sin(A),g.push(f.x,f.y,f.z),d.copy(f).normalize(),w.push(d.x,d.y,d.z),M.push(R+v,1-y),_.push(c++)}h.push(_)}for(let u=0;u<i;u++)for(let _=0;_<t;_++){const y=h[u][_+1],x=h[u][_],m=h[u+1][_],E=h[u+1][_+1];(u!==0||a>0)&&p.push(y,x,E),(u!==i-1||l<Math.PI)&&p.push(x,m,E)}this.setIndex(p),this.setAttribute("position",new nt(g,3)),this.setAttribute("normal",new nt(w,3)),this.setAttribute("uv",new nt(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class gn extends Bt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],h=[],f=[],d=new Q,p=new Q,g=new Q;for(let w=0;w<=i;w++){const M=a+w/i*o;for(let u=0;u<=r;u++){const _=u/r*s;p.x=(e+t*Math.cos(M))*Math.cos(_),p.y=(e+t*Math.cos(M))*Math.sin(_),p.z=t*Math.sin(M),c.push(p.x,p.y,p.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),g.subVectors(p,d).normalize(),h.push(g.x,g.y,g.z),f.push(u/r),f.push(w/i)}}for(let w=1;w<=i;w++)for(let M=1;M<=r;M++){const u=(r+1)*w+M-1,_=(r+1)*(w-1)+M-1,y=(r+1)*(w-1)+M,x=(r+1)*w+M;l.push(u,_,x),l.push(_,y,x)}this.setIndex(l),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function ja(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(Ig(r))r.isRenderTargetTexture?(Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Ig(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Hn(n){const e={};for(let t=0;t<n.length;t++){const i=ja(n[t]);for(const r in i)e[r]=i[r]}return e}function Ig(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function bw(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function mx(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}const Tl={clone:ja,merge:Hn};var Aw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fn extends Zi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Aw,this.fragmentShader=Rw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ja(e.uniforms),this.uniformsGroups=bw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new qe().setHex(r.value);break;case"v2":this.uniforms[i].value=new Xe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new Q().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Wt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Je().fromArray(r.value);break;case"m4":this.uniforms[i].value=new yt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class gx extends fn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Vt extends Zi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Za,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Cw extends Zi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new qe(16777215),this.specular=new qe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Za,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=sh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Dg extends Zi{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new qe(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Za,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class Pw extends Zi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Za,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=sh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Lw extends Zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=OS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Iw extends Zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class ch extends Ft{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class vx extends ch{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const mf=new yt,Ng=new Q,Ug=new Q;class _x{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xe(512,512),this.mapType=fi,this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new El,this._frameExtents=new Xe(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Ng.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ng),Ug.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ug),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){mf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(mf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Sl||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(mf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const bc=new Q,Ac=new ds,ji=new Q;class xx extends Ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(bc,Ac,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bc,Ac,ji.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(bc,Ac,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bc,Ac,ji.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const kr=new Q,Fg=new Xe,Og=new Xe;class ui extends xx{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=op*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Wh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return op*2*Math.atan(Math.tan(Wh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){kr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(kr.x,kr.y).multiplyScalar(-e/kr.z),kr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(kr.x,kr.y).multiplyScalar(-e/kr.z)}getViewSize(e,t){return this.getViewBounds(e,Fg,Og),t.subVectors(Og,Fg)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Wh*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Dw extends _x{constructor(){super(new ui(90,1,.5,500)),this.isPointLightShadow=!0}}class Pa extends ch{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Dw}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class C0 extends xx{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Nw extends _x{constructor(){super(new C0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class cp extends ch{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.shadow=new Nw}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const aa=-90,oa=1;class up extends Ft{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new ui(aa,oa,e,t);r.layers=this.layers,this.add(r);const s=new ui(aa,oa,e,t);s.layers=this.layers,this.add(s);const a=new ui(aa,oa,e,t);a.layers=this.layers,this.add(a);const o=new ui(aa,oa,e,t);o.layers=this.layers,this.add(o);const l=new ui(aa,oa,e,t);l.layers=this.layers,this.add(l);const c=new ui(aa,oa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===Wi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Sl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const w=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let M=!1;e.isWebGLRenderer===!0?M=e.state.buffers.depth.getReversed():M=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=w,e.setRenderTarget(i,5,r),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Uw extends ui{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Fw{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Ow.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Ow(){this._document.hidden===!1&&this.reset()}function zg(n,e,t,i){const r=zw(i);switch(t){case Z_:return n*e;case x0:return n*e/r.components*r.byteLength;case y0:return n*e/r.components*r.byteLength;case zs:return n*e*2/r.components*r.byteLength;case M0:return n*e*2/r.components*r.byteLength;case Q_:return n*e*3/r.components*r.byteLength;case rr:return n*e*4/r.components*r.byteLength;case S0:return n*e*4/r.components*r.byteLength;case tu:case nu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case iu:case ru:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Id:case Nd:return Math.max(n,16)*Math.max(e,8)/4;case Ld:case Dd:return Math.max(n,8)*Math.max(e,8)/2;case Ud:case Fd:case zd:case kd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Od:case Iu:case Bd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Hd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Gd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Vd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Wd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Xd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Yd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case $d:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case qd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Kd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Zd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Qd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Jd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case jd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ep:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case tp:case np:case ip:return Math.ceil(n/4)*Math.ceil(e/4)*16;case rp:case sp:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Du:case ap:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zw(n){switch(n){case fi:case Y_:return{byteLength:1,components:1};case Ml:case $_:case Yn:return{byteLength:2,components:1};case v0:case _0:return{byteLength:2,components:4};case or:case g0:case Vi:return{byteLength:4,components:1};case q_:case K_:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:c0}}));typeof window<"u"&&(window.__THREE__?Qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=c0);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function yx(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function kw(n){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){const h=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,h);else{f.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<f.length;p++){const g=f[d],w=f[p];w.start<=g.start+g.count+1?g.count=Math.max(g.count,w.start+w.count-g.start):(++d,f[d]=w)}f.length=d+1;for(let p=0,g=f.length;p<g;p++){const w=f[p];n.bufferSubData(c,w.start*h.BYTES_PER_ELEMENT,h,w.start,w.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Bw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hw=`#ifdef USE_ALPHAHASH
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
#endif`,Gw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ww=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yw=`#ifdef USE_AOMAP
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
#endif`,$w=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qw=`#ifdef USE_BATCHING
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
#endif`,Kw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jw=`#ifdef USE_IRIDESCENCE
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
#endif`,e2=`#ifdef USE_BUMPMAP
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
#endif`,t2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,n2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,i2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,r2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,s2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,a2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,o2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,l2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,c2=`#define PI 3.141592653589793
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
} // validated`,u2=`vec3 transformedNormal = objectNormal;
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
#endif`,h2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,f2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,d2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,p2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,m2="gl_FragColor = linearToOutputTexel( gl_FragColor );",g2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,v2=`#ifdef USE_ENVMAP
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
#endif`,_2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,x2=`#ifdef USE_ENVMAP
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
#endif`,y2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,M2=`#ifdef USE_ENVMAP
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
#endif`,S2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,w2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,E2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,T2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,b2=`#ifdef USE_GRADIENTMAP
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
}`,A2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,R2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,C2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,P2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,L2=`#ifdef USE_ENVMAP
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
#endif`,I2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,D2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,N2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,U2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,F2=`PhysicalMaterial material;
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
#endif`,O2=`uniform sampler2D dfgLUT;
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
}`,z2=`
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
#endif`,k2=`#if defined( RE_IndirectDiffuse )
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
#endif`,B2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,H2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,G2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,V2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Y2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,q2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,K2=`#if defined( USE_POINTS_UV )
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
#endif`,Z2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Q2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,J2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,j2=`#if defined( USE_MORPHCOLORS )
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
#endif`,eE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tE=`#ifdef USE_MORPHTARGETS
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
#endif`,nE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,aE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,oE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lE=`#ifdef USE_NORMALMAP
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
#endif`,cE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,uE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_E=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ME=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,SE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,EE=`float getShadowMask() {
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
}`,TE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bE=`#ifdef USE_SKINNING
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
#endif`,AE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,RE=`#ifdef USE_SKINNING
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
#endif`,CE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,PE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,LE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,IE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,DE=`#ifdef USE_TRANSMISSION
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
#endif`,NE=`#ifdef USE_TRANSMISSION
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
#endif`,UE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,FE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,OE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const kE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,BE=`uniform sampler2D t2D;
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
}`,HE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,GE=`uniform float backgroundBlurriness;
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
}`,VE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,WE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,XE=`#include <common>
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
}`,YE=`#if DEPTH_PACKING == 3200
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
}`,$E=`#define DISTANCE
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
}`,qE=`#define DISTANCE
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
}`,KE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ZE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,QE=`uniform float scale;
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
}`,JE=`uniform vec3 diffuse;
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
}`,jE=`#include <common>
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
}`,eT=`uniform vec3 diffuse;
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
}`,tT=`#define LAMBERT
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
}`,nT=`#define LAMBERT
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
}`,iT=`#define MATCAP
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
}`,rT=`#define MATCAP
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
}`,sT=`#define NORMAL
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
}`,aT=`#define NORMAL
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
}`,oT=`#define PHONG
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
}`,lT=`#define PHONG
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
}`,cT=`#define STANDARD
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
}`,uT=`#define STANDARD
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
}`,hT=`#define TOON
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
}`,fT=`#define TOON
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
}`,dT=`uniform float size;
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
}`,pT=`uniform vec3 diffuse;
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
}`,mT=`#include <common>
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
}`,gT=`uniform vec3 color;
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
}`,vT=`uniform float rotation;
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
}`,_T=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:Bw,alphahash_pars_fragment:Hw,alphamap_fragment:Gw,alphamap_pars_fragment:Vw,alphatest_fragment:Ww,alphatest_pars_fragment:Xw,aomap_fragment:Yw,aomap_pars_fragment:$w,batching_pars_vertex:qw,batching_vertex:Kw,begin_vertex:Zw,beginnormal_vertex:Qw,bsdfs:Jw,iridescence_fragment:jw,bumpmap_pars_fragment:e2,clipping_planes_fragment:t2,clipping_planes_pars_fragment:n2,clipping_planes_pars_vertex:i2,clipping_planes_vertex:r2,color_fragment:s2,color_pars_fragment:a2,color_pars_vertex:o2,color_vertex:l2,common:c2,defaultnormal_vertex:u2,displacementmap_pars_vertex:h2,displacementmap_vertex:f2,emissivemap_fragment:d2,emissivemap_pars_fragment:p2,colorspace_fragment:m2,colorspace_pars_fragment:g2,envmap_fragment:v2,envmap_common_pars_fragment:_2,envmap_pars_fragment:x2,envmap_pars_vertex:y2,envmap_physical_pars_fragment:L2,envmap_vertex:M2,fog_vertex:S2,fog_pars_vertex:w2,fog_fragment:E2,fog_pars_fragment:T2,gradientmap_pars_fragment:b2,lightmap_pars_fragment:A2,lights_lambert_fragment:R2,lights_lambert_pars_fragment:C2,lights_pars_begin:P2,lights_toon_fragment:I2,lights_toon_pars_fragment:D2,lights_phong_fragment:N2,lights_phong_pars_fragment:U2,lights_physical_fragment:F2,lights_physical_pars_fragment:O2,lights_fragment_begin:z2,lights_fragment_maps:k2,lights_fragment_end:B2,lightprobes_pars_fragment:H2,logdepthbuf_fragment:G2,logdepthbuf_pars_fragment:V2,logdepthbuf_pars_vertex:W2,logdepthbuf_vertex:X2,map_fragment:Y2,map_pars_fragment:$2,map_particle_fragment:q2,map_particle_pars_fragment:K2,metalnessmap_fragment:Z2,metalnessmap_pars_fragment:Q2,morphinstance_vertex:J2,morphcolor_vertex:j2,morphnormal_vertex:eE,morphtarget_pars_vertex:tE,morphtarget_vertex:nE,normal_fragment_begin:iE,normal_fragment_maps:rE,normal_pars_fragment:sE,normal_pars_vertex:aE,normal_vertex:oE,normalmap_pars_fragment:lE,clearcoat_normal_fragment_begin:cE,clearcoat_normal_fragment_maps:uE,clearcoat_pars_fragment:hE,iridescence_pars_fragment:fE,opaque_fragment:dE,packing:pE,premultiplied_alpha_fragment:mE,project_vertex:gE,dithering_fragment:vE,dithering_pars_fragment:_E,roughnessmap_fragment:xE,roughnessmap_pars_fragment:yE,shadowmap_pars_fragment:ME,shadowmap_pars_vertex:SE,shadowmap_vertex:wE,shadowmask_pars_fragment:EE,skinbase_vertex:TE,skinning_pars_vertex:bE,skinning_vertex:AE,skinnormal_vertex:RE,specularmap_fragment:CE,specularmap_pars_fragment:PE,tonemapping_fragment:LE,tonemapping_pars_fragment:IE,transmission_fragment:DE,transmission_pars_fragment:NE,uv_pars_fragment:UE,uv_pars_vertex:FE,uv_vertex:OE,worldpos_vertex:zE,background_vert:kE,background_frag:BE,backgroundCube_vert:HE,backgroundCube_frag:GE,cube_vert:VE,cube_frag:WE,depth_vert:XE,depth_frag:YE,distance_vert:$E,distance_frag:qE,equirect_vert:KE,equirect_frag:ZE,linedashed_vert:QE,linedashed_frag:JE,meshbasic_vert:jE,meshbasic_frag:eT,meshlambert_vert:tT,meshlambert_frag:nT,meshmatcap_vert:iT,meshmatcap_frag:rT,meshnormal_vert:sT,meshnormal_frag:aT,meshphong_vert:oT,meshphong_frag:lT,meshphysical_vert:cT,meshphysical_frag:uT,meshtoon_vert:hT,meshtoon_frag:fT,points_vert:dT,points_frag:pT,shadow_vert:mT,shadow_frag:gT,sprite_vert:vT,sprite_frag:_T},Ue={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},nr={basic:{uniforms:Hn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:Hn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:Hn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:Hn([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:Hn([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new qe(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:Hn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:Hn([Ue.points,Ue.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:Hn([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:Hn([Ue.common,Ue.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:Hn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:Hn([Ue.sprite,Ue.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:Hn([Ue.common,Ue.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:Hn([Ue.lights,Ue.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};nr.physical={uniforms:Hn([nr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};const Rc={r:0,b:0,g:0},xT=new yt,Mx=new Je;Mx.set(-1,0,0,0,1,0,0,0,1);function yT(n,e,t,i,r,s){const a=new qe(0);let o=r===!0?0:1,l,c,h=null,f=0,d=null;function p(_){let y=_.isScene===!0?_.background:null;if(y&&y.isTexture){const x=_.backgroundBlurriness>0;y=e.get(y,x)}return y}function g(_){let y=!1;const x=p(_);x===null?M(a,o):x&&x.isColor&&(M(x,1),y=!0);const m=n.xr.getEnvironmentBlendMode();m==="additive"?t.buffers.color.setClear(0,0,0,1,s):m==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function w(_,y){const x=p(y);x&&x.isCubeTexture?(c===void 0&&(c=new ot(new di(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:ja(nr.backgroundCube.uniforms),vertexShader:nr.backgroundCube.vertexShader,fragmentShader:nr.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(m,E,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(xT.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Mx),c.material.toneMapped=dt.getTransfer(x.colorSpace)!==wt,(h!==x||f!==x.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,d=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ot(new vn(2,2),new fn({name:"BackgroundMaterial",uniforms:ja(nr.background.uniforms),vertexShader:nr.background.vertexShader,fragmentShader:nr.background.fragmentShader,side:Os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=dt.getTransfer(x.colorSpace)!==wt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,d=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function M(_,y){_.getRGB(Rc,mx(n)),t.buffers.color.setClear(Rc.r,Rc.g,Rc.b,y,s)}function u(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),o=y,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,M(a,o)},render:g,addToRenderList:w,dispose:u}}function MT(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,a=!1;function o(I,C,z,F,$){let V=!1;const D=f(I,F,z,C);s!==D&&(s=D,c(s.object)),V=p(I,F,z,$),V&&g(I,F,z,$),$!==null&&e.update($,n.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,x(I,C,z,F),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function h(I){return n.deleteVertexArray(I)}function f(I,C,z,F){const $=F.wireframe===!0;let V=i[C.id];V===void 0&&(V={},i[C.id]=V);const D=I.isInstancedMesh===!0?I.id:0;let H=V[D];H===void 0&&(H={},V[D]=H);let B=H[z.id];B===void 0&&(B={},H[z.id]=B);let K=B[$];return K===void 0&&(K=d(l()),B[$]=K),K}function d(I){const C=[],z=[],F=[];for(let $=0;$<t;$++)C[$]=0,z[$]=0,F[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:z,attributeDivisors:F,object:I,attributes:{},index:null}}function p(I,C,z,F){const $=s.attributes,V=C.attributes;let D=0;const H=z.getAttributes();for(const B in H)if(H[B].location>=0){const te=$[B];let ve=V[B];if(ve===void 0&&(B==="instanceMatrix"&&I.instanceMatrix&&(ve=I.instanceMatrix),B==="instanceColor"&&I.instanceColor&&(ve=I.instanceColor)),te===void 0||te.attribute!==ve||ve&&te.data!==ve.data)return!0;D++}return s.attributesNum!==D||s.index!==F}function g(I,C,z,F){const $={},V=C.attributes;let D=0;const H=z.getAttributes();for(const B in H)if(H[B].location>=0){let te=V[B];te===void 0&&(B==="instanceMatrix"&&I.instanceMatrix&&(te=I.instanceMatrix),B==="instanceColor"&&I.instanceColor&&(te=I.instanceColor));const ve={};ve.attribute=te,te&&te.data&&(ve.data=te.data),$[B]=ve,D++}s.attributes=$,s.attributesNum=D,s.index=F}function w(){const I=s.newAttributes;for(let C=0,z=I.length;C<z;C++)I[C]=0}function M(I){u(I,0)}function u(I,C){const z=s.newAttributes,F=s.enabledAttributes,$=s.attributeDivisors;z[I]=1,F[I]===0&&(n.enableVertexAttribArray(I),F[I]=1),$[I]!==C&&(n.vertexAttribDivisor(I,C),$[I]=C)}function _(){const I=s.newAttributes,C=s.enabledAttributes;for(let z=0,F=C.length;z<F;z++)C[z]!==I[z]&&(n.disableVertexAttribArray(z),C[z]=0)}function y(I,C,z,F,$,V,D){D===!0?n.vertexAttribIPointer(I,C,z,$,V):n.vertexAttribPointer(I,C,z,F,$,V)}function x(I,C,z,F){w();const $=F.attributes,V=z.getAttributes(),D=C.defaultAttributeValues;for(const H in V){const B=V[H];if(B.location>=0){let K=$[H];if(K===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(K=I.instanceColor)),K!==void 0){const te=K.normalized,ve=K.itemSize,we=e.get(K);if(we===void 0)continue;const J=we.buffer,Y=we.type,L=we.bytesPerElement,ee=Y===n.INT||Y===n.UNSIGNED_INT||K.gpuType===g0;if(K.isInterleavedBufferAttribute){const ae=K.data,Ae=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,Oe=K.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let O=0;O<B.locationSize;O++)u(B.location+O,ae.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let O=0;O<B.locationSize;O++)M(B.location+O);n.bindBuffer(n.ARRAY_BUFFER,J);for(let O=0;O<B.locationSize;O++)y(B.location+O,ve/B.locationSize,Y,te,Ae*L,(Oe+ve/B.locationSize*O)*L,ee)}else{if(K.isInstancedBufferAttribute){for(let ae=0;ae<B.locationSize;ae++)u(B.location+ae,K.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ae=0;ae<B.locationSize;ae++)M(B.location+ae);n.bindBuffer(n.ARRAY_BUFFER,J);for(let ae=0;ae<B.locationSize;ae++)y(B.location+ae,ve/B.locationSize,Y,te,ve*L,ve/B.locationSize*ae*L,ee)}}else if(D!==void 0){const te=D[H];if(te!==void 0)switch(te.length){case 2:n.vertexAttrib2fv(B.location,te);break;case 3:n.vertexAttrib3fv(B.location,te);break;case 4:n.vertexAttrib4fv(B.location,te);break;default:n.vertexAttrib1fv(B.location,te)}}}}_()}function m(){R();for(const I in i){const C=i[I];for(const z in C){const F=C[z];for(const $ in F){const V=F[$];for(const D in V)h(V[D].object),delete V[D];delete F[$]}}delete i[I]}}function E(I){if(i[I.id]===void 0)return;const C=i[I.id];for(const z in C){const F=C[z];for(const $ in F){const V=F[$];for(const D in V)h(V[D].object),delete V[D];delete F[$]}}delete i[I.id]}function v(I){for(const C in i){const z=i[C];for(const F in z){const $=z[F];if($[I.id]===void 0)continue;const V=$[I.id];for(const D in V)h(V[D].object),delete V[D];delete $[I.id]}}}function S(I){for(const C in i){const z=i[C],F=I.isInstancedMesh===!0?I.id:0,$=z[F];if($!==void 0){for(const V in $){const D=$[V];for(const H in D)h(D[H].object),delete D[H];delete $[V]}delete z[F],Object.keys(z).length===0&&delete i[C]}}}function R(){A(),a=!0,s!==r&&(s=r,c(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:m,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:w,enableAttribute:M,disableUnusedAttributes:_}}function ST(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];t.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function wT(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(v){return!(v!==rr&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const S=v===Yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==fi&&v!==Vi&&!S&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(Qe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=n.getParameter(n.MAX_TEXTURE_SIZE),M=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),m=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:w,maxCubemapSize:M,maxAttributes:u,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:x,maxSamples:m,samples:E}}function ET(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new Wr,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const p=f.length!==0||d||i!==0||r;return r=d,i=f.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,p){const g=f.clippingPlanes,w=f.clipIntersection,M=f.clipShadows,u=n.get(f);if(!r||g===null||g.length===0||s&&!M)s?h(null):c();else{const _=s?0:i,y=_*4;let x=u.clippingState||null;l.value=x,x=h(g,d,y,p);for(let m=0;m!==y;++m)x[m]=t[m];u.clippingState=x,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,d,p,g){const w=f!==null?f.length:0;let M=null;if(w!==0){if(M=l.value,g!==!0||M===null){const u=p+w*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(M===null||M.length<u)&&(M=new Float32Array(u));for(let y=0,x=p;y!==w;++y,x+=4)a.copy(f[y]).applyMatrix4(_,o),a.normal.toArray(M,x),M[x+3]=a.constant}l.value=M,l.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,M}}class P0 extends $n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new fx(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new di(5,5,5),s=new fn({name:"CubemapFromEquirect",uniforms:ja(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Nn,blending:Ls});s.uniforms.tEquirect.value=t;const a=new ot(r,s),o=t.minFilter;return t.minFilter===Qr&&(t.minFilter=ei),new up(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}const kg=256,TT=3,bT=20,Sx=256,wx=16,AT=3,RT=new Q,CT=new qe;class bl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new up(1,10,null),this._boxMesh=new ot(new di(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=RT}=s,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,w=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,w===null&&(e.background=l.getClearColor(CT));const M=new up(i,r,h);return M.position.copy(o),M.update(l,e),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=g,e.background=w,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(kg,ZS(e))}_fromTexture(e,t){e.mapping===qa||e.mapping===xl?this._setSize(e.image.length===0?kg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Bg(e,!1,!1),i=Math.log2(e)-TT;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Bg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===qa||e.mapping===xl?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=PT(),this._integrationMaterial=LT());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/wx);for(let a=0;a<=i;a++){const o=bl.lodToRoughness(a,i);if(a>i-AT)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Sx*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=IT());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function Bg(n,e,t){return new P0(n,{minFilter:Qr,generateMipmaps:e,type:Yn,colorSpace:Nu,depthBuffer:t})}function Nl(n,e,t){return new fn({name:n,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:Nn,blending:Ls,depthTest:!1,depthWrite:!1})}function PT(){return Nl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sx}u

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
	`)}function LT(){return Nl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wx}},`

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
	`)}function IT(){return Nl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${bT}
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
	`)}function Hg(){return Nl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Gg(){return Nl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function DT(n){let e=new WeakMap,t=new WeakMap,i=null;function r(d,p=!1){return d==null?null:p?a(d):s(d)}function s(d){if(d&&d.isTexture){const p=d.mapping;if(p===kh||p===Bh)if(e.has(d)){const g=e.get(d).texture;return o(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const w=new P0(g.height);return w.fromEquirectangularTexture(n,d),e.set(d,w),d.addEventListener("dispose",c),o(w.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const p=d.mapping,g=p===kh||p===Bh,w=p===qa||p===xl;if(g||w){let M=t.get(d);const u=M!==void 0?M.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==u)return i===null&&(i=new bl(n)),M=g?i.fromEquirectangular(d,M):i.fromCubemap(d,M),M.texture.pmremVersion=d.pmremVersion,t.set(d,M),M.texture;if(M!==void 0)return M.texture;{const _=d.image;return g&&_&&_.height>0||w&&_&&l(_)?(i===null&&(i=new bl(n)),M=g?i.fromEquirectangular(d):i.fromCubemap(d),M.texture.pmremVersion=d.pmremVersion,t.set(d,M),d.addEventListener("dispose",h),M.texture):null}}}return d}function o(d,p){return p===kh?d.mapping=qa:p===Bh&&(d.mapping=xl),d}function l(d){let p=0;const g=6;for(let w=0;w<g;w++)d[w]!==void 0&&p++;return p===g}function c(d){const p=d.target;p.removeEventListener("dispose",c);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(d){const p=d.target;p.removeEventListener("dispose",h);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function NT(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&su("WebGLRenderer: "+i+" extension not supported."),r}}}function UT(n,e,t,i){const r={},s=new WeakMap,a=new FinalizationRegistry(g=>delete r[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const M in g.attributes)e.remove(g.attributes[M]);g.removeEventListener("dispose",o),delete r[g.id],a.unregister(g);const w=s.get(g);w&&(e.remove(w),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,w){return r[w.id]!==void 0||(w.addEventListener("dispose",o),r[w.id]=new WeakRef(w),a.register(w,w.id,w),t.memory.geometries++),w}function h(g){const w=g.attributes;for(const M in w)e.update(w[M],n.ARRAY_BUFFER)}function f(g){const w=g.index,M=g.attributes.position;let u=0;if(M===void 0)return;const _=w!==null?w.array.length:M.array.length/3-1,y=M.count>=65535?cx:lx,x=new y(Math.ceil(_/3)*6,1),m=x.array;if(w!==null){const v=w.array;u=w.version;for(let S=0,R=0;S<_;S+=3){const A=v[S+0],I=v[S+1],C=v[S+2];m[R++]=A,m[R++]=I,m[R++]=I,m[R++]=C,m[R++]=C,m[R++]=A}}else{u=M.version;for(let v=0,S=0;v<_;v+=3){const R=v+0,A=v+1,I=v+2;m[S++]=R,m[S++]=A,m[S++]=A,m[S++]=I,m[S++]=I,m[S++]=R}}x.version=u;const E=s.get(g);E&&e.remove(E),s.set(g,x)}function d(g){const w=s.get(g);if(w){const M=g.index;M!==null&&w.version<M.version&&f(g)}else f(g);return s.get(g)}function p(){for(const g in r){const w=r[g].deref();w!==void 0&&l(w)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function FT(n,e,t){let i;function r(f){i=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,d){n.drawElements(i,d,s,f*a),t.update(d,i,1)}function c(f,d,p){p!==0&&(n.drawElementsInstanced(i,d,s,f*a,p),t.update(d,i,p))}function h(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,p);let w=0;for(let M=0;M<p;M++)w+=d[M];t.update(w,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function OT(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:xt("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function zT(n,e,t){const i=new WeakMap,r=new Wt;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let d=i.get(o);if(d===void 0||d.count!==f){let A=function(){S.dispose(),i.delete(o),o.removeEventListener("dispose",A)};var p=A;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,w=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let x=0;g===!0&&(x=1),w===!0&&(x=2),M===!0&&(x=3);let m=o.attributes.position.count*x,E=1;m>e.maxTextureSize&&(E=Math.ceil(m/e.maxTextureSize),m=e.maxTextureSize);const v=new Float32Array(m*E*4*f),S=new sx(v,m,E,f);S.type=Vi,S.needsUpdate=!0;const R=x*4;for(let I=0;I<f;I++){const C=u[I],z=_[I],F=y[I],$=m*E*4*I;for(let V=0;V<C.count;V++){const D=V*R;g===!0&&(r.fromBufferAttribute(C,V),v[$+D+0]=r.x,v[$+D+1]=r.y,v[$+D+2]=r.z,v[$+D+3]=0),w===!0&&(r.fromBufferAttribute(z,V),v[$+D+4]=r.x,v[$+D+5]=r.y,v[$+D+6]=r.z,v[$+D+7]=0),M===!0&&(r.fromBufferAttribute(F,V),v[$+D+8]=r.x,v[$+D+9]=r.y,v[$+D+10]=r.z,v[$+D+11]=F.itemSize===4?r.w:1)}}d={count:f,texture:S,size:new Xe(m,E)},i.set(o,d),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let M=0;M<c.length;M++)g+=c[M];const w=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",w),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function kT(n,e,t,i,r){let s=new WeakMap;function a(c){const h=r.render.frame,f=c.geometry,d=e.get(c,f);if(s.get(d)!==h&&(e.update(d),s.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return d}function o(){s=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const BT={[u0]:"LINEAR_TONE_MAPPING",[h0]:"REINHARD_TONE_MAPPING",[f0]:"CINEON_TONE_MAPPING",[ah]:"ACES_FILMIC_TONE_MAPPING",[p0]:"AGX_TONE_MAPPING",[m0]:"NEUTRAL_TONE_MAPPING",[d0]:"CUSTOM_TONE_MAPPING"};function HT(n,e,t,i,r,s){const a=new $n(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Bt;h.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new nt([0,2,0,0,2,0],2));const f=new gx({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ot(h,f),p=new C0(-1,1,1,-1,0,1);let g=null,w=null,M=!1,u,_=null,y=[],x=!1;this.setSize=function(m,E){a.setSize(m,E),o!==null&&o.setSize(m,E),l!==null&&l.setSize(m,E);for(let v=0;v<y.length;v++){const S=y[v];S.setSize&&S.setSize(m,E)}},this.setEffects=function(m){y=m,x=y.length>0&&y[0].isRenderPass===!0;const E=a.width,v=a.height;y.length>0&&o===null&&(o=new $n(E,v,{type:Yn,depthBuffer:!1,stencilBuffer:!1}),l=new $n(E,v,{type:Yn,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&y.some(R=>R.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Ja(E,v),s===!0&&(c.format=Jr,c.type=Ka)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let R=0;R<y.length;R++){const A=y[R];A.setSize&&A.setSize(E,v),S&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(m,E){if(M||m.toneMapping===wr&&y.length===0)return!1;if(_=E,E!==null){const v=E.width,S=E.height;(a.width!==v||a.height!==S)&&this.setSize(v,S)}return x===!1&&m.setRenderTarget(a),u=m.toneMapping,m.toneMapping=wr,!0},this.hasRenderPass=function(){return x},this.end=function(m,E){m.toneMapping=u,M=!0;let v=a,S=o;for(let R=0;R<y.length;R++){const A=y[R];A.enabled!==!1&&(A.render(m,S,v,E),A.needsSwap!==!1&&(v=S,S=S===o?l:o))}if(g!==m.outputColorSpace||w!==m.toneMapping){g=m.outputColorSpace,w=m.toneMapping,f.defines={},dt.getTransfer(g)===wt&&(f.defines.SRGB_TRANSFER="");const R=BT[w];R&&(f.defines[R]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=v.texture,m.setRenderTarget(_),m.render(d,p),_=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}const Ex=new Un,Tx=new Ja(1,1),bx=new dx(1),Ax=new sx,Rx=new nw,Cx=new fx,Vg=[],Wg=[],Xg=new Float32Array(16),Yg=new Float32Array(9),$g=new Float32Array(4);function ro(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Vg[r];if(s===void 0&&(s=new Float32Array(r),Vg[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function on(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function ln(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function uh(n,e){let t=Wg[e];t===void 0&&(t=new Int32Array(e),Wg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function GT(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function VT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;n.uniform2fv(this.addr,e),ln(t,e)}}function WT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;n.uniform3fv(this.addr,e),ln(t,e)}}function XT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;n.uniform4fv(this.addr,e),ln(t,e)}}function YT(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(on(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(on(t,i))return;$g.set(i),n.uniformMatrix2fv(this.addr,!1,$g),ln(t,i)}}function $T(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(on(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(on(t,i))return;Yg.set(i),n.uniformMatrix3fv(this.addr,!1,Yg),ln(t,i)}}function qT(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(on(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(on(t,i))return;Xg.set(i),n.uniformMatrix4fv(this.addr,!1,Xg),ln(t,i)}}function KT(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function ZT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;n.uniform2iv(this.addr,e),ln(t,e)}}function QT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;n.uniform3iv(this.addr,e),ln(t,e)}}function JT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;n.uniform4iv(this.addr,e),ln(t,e)}}function jT(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function eb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;n.uniform2uiv(this.addr,e),ln(t,e)}}function tb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;n.uniform3uiv(this.addr,e),ln(t,e)}}function nb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;n.uniform4uiv(this.addr,e),ln(t,e)}}function hh(n){return n.version===0&&(n.compareFunction=ex,n.needsUpdate=!0),n}function ib(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=hh(Tx):s=Ex,t.setTexture2D(e||s,r)}function rb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Rx,r)}function sb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=hh(bx):s=Cx,t.setTextureCube(e||s,r)}function ab(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Ax,r)}function ob(n){switch(n){case 5126:return GT;case 35664:return VT;case 35665:return WT;case 35666:return XT;case 35674:return YT;case 35675:return $T;case 35676:return qT;case 5124:case 35670:return KT;case 35667:case 35671:return ZT;case 35668:case 35672:return QT;case 35669:case 35673:return JT;case 5125:return jT;case 36294:return eb;case 36295:return tb;case 36296:return nb;case 35678:case 36198:case 36298:case 36306:case 35682:return ib;case 35679:case 36299:case 36307:return rb;case 35680:case 36300:case 36308:case 36293:return sb;case 36289:case 36303:case 36311:case 36292:return ab}}function lb(n,e){n.uniform1fv(this.addr,e)}function cb(n,e){const t=ro(e,this.size,2);n.uniform2fv(this.addr,t)}function ub(n,e){const t=ro(e,this.size,3);n.uniform3fv(this.addr,t)}function hb(n,e){const t=ro(e,this.size,4);n.uniform4fv(this.addr,t)}function fb(n,e){const t=ro(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function db(n,e){const t=ro(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function pb(n,e){const t=ro(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function mb(n,e){n.uniform1iv(this.addr,e)}function gb(n,e){n.uniform2iv(this.addr,e)}function vb(n,e){n.uniform3iv(this.addr,e)}function _b(n,e){n.uniform4iv(this.addr,e)}function xb(n,e){n.uniform1uiv(this.addr,e)}function yb(n,e){n.uniform2uiv(this.addr,e)}function Mb(n,e){n.uniform3uiv(this.addr,e)}function Sb(n,e){n.uniform4uiv(this.addr,e)}function wb(n,e,t){const i=this.cache,r=e.length,s=uh(t,r);on(i,s)||(n.uniform1iv(this.addr,s),ln(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=hh(Tx):a=Ex;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function Eb(n,e,t){const i=this.cache,r=e.length,s=uh(t,r);on(i,s)||(n.uniform1iv(this.addr,s),ln(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Rx,s[a])}function Tb(n,e,t){const i=this.cache,r=e.length,s=uh(t,r);on(i,s)||(n.uniform1iv(this.addr,s),ln(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=hh(bx):a=Cx;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function bb(n,e,t){const i=this.cache,r=e.length,s=uh(t,r);on(i,s)||(n.uniform1iv(this.addr,s),ln(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Ax,s[a])}function Ab(n){switch(n){case 5126:return lb;case 35664:return cb;case 35665:return ub;case 35666:return hb;case 35674:return fb;case 35675:return db;case 35676:return pb;case 5124:case 35670:return mb;case 35667:case 35671:return gb;case 35668:case 35672:return vb;case 35669:case 35673:return _b;case 5125:return xb;case 36294:return yb;case 36295:return Mb;case 36296:return Sb;case 35678:case 36198:case 36298:case 36306:case 35682:return wb;case 35679:case 36299:case 36307:return Eb;case 35680:case 36300:case 36308:case 36293:return Tb;case 36289:case 36303:case 36311:case 36292:return bb}}class Rb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=ob(t.type)}}class Cb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ab(t.type)}}class Pb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const gf=/(\w+)(\])?(\[|\.)?/g;function qg(n,e){n.seq.push(e),n.map[e.id]=e}function Lb(n,e,t){const i=n.name,r=i.length;for(gf.lastIndex=0;;){const s=gf.exec(i),a=gf.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){qg(t,c===void 0?new Rb(o,n,e):new Cb(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new Pb(o),qg(t,f)),t=f}}}class au{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Lb(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function Kg(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Ib=37297;let Db=0;function Nb(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Zg=new Je;function Ub(n){dt._getMatrix(Zg,dt.workingColorSpace,n);const e=`mat3( ${Zg.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(n)){case Uu:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Qg(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Nb(n.getShaderSource(e),o)}else return s}function Fb(n,e){const t=Ub(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Ob={[u0]:"Linear",[h0]:"Reinhard",[f0]:"Cineon",[ah]:"ACESFilmic",[p0]:"AgX",[m0]:"Neutral",[d0]:"Custom"};function zb(n,e){const t=Ob[e];return t===void 0?(Qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Cc=new Q;function kb(){dt.getLuminanceCoefficients(Cc);const n=Cc.x.toFixed(4),e=Cc.y.toFixed(4),t=Cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zo).join(`
`)}function Hb(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Gb(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function zo(n){return n!==""}function Jg(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function jg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Vb=/^[ \t]*#include +<([\w\d./]+)>/gm;function hp(n){return n.replace(Vb,Wb)}function Wb(n,e){const t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return hp(t)}const Xb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ev(n){return n.replace(Xb,Yb)}function Yb(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function tv(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const $b={[eu]:"SHADOWMAP_TYPE_PCF",[Oo]:"SHADOWMAP_TYPE_VSM"};function qb(n){return $b[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Kb={[xl]:"ENVMAP_MODE_REFRACTION"};function Zb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Kb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Qb={[sh]:"ENVMAP_BLENDING_MULTIPLY",[NS]:"ENVMAP_BLENDING_MIX",[US]:"ENVMAP_BLENDING_ADD"};function Jb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Qb[n.combine]||"ENVMAP_BLENDING_NONE"}function jb(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=qb(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Zb(t),f=Jb(t),d=Bb(t),p=Hb(s),g=r.createProgram();let w,M,u=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(w=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(zo).join(`
`),w.length>0&&(w+=`
`),M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(zo).join(`
`),M.length>0&&(M+=`
`)):(w=[tv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zo).join(`
`),M=[tv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wr?"#define TONE_MAPPING":"",t.toneMapping!==wr?st.tonemapping_pars_fragment:"",t.toneMapping!==wr?zb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,Fb("linearToOutputTexel",t.outputColorSpace),kb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zo).join(`
`)),a=hp(a),a=Jg(a,t),a=jg(a,t),o=hp(o),o=Jg(o,t),o=jg(o,t),a=ev(a),o=ev(o),t.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,w=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,M=["#define varying in",t.glslVersion===ig?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ig?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);const _=u+w+a,y=u+M+o,x=Kg(r,r.VERTEX_SHADER,_),m=Kg(r,r.FRAGMENT_SHADER,y);r.attachShader(g,x),r.attachShader(g,m),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function E(A){if(n.debug.checkShaderErrors){const I=r.getProgramInfoLog(g)||"",C=r.getShaderInfoLog(x)||"",z=r.getShaderInfoLog(m)||"",F=I.trim(),$=C.trim(),V=z.trim();let D=!0,H=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,x,m);else{const B=Qg(r,x,"vertex"),K=Qg(r,m,"fragment");xt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+B+`
`+K)}else F!==""?Qe("WebGLProgram: Program Info Log:",F):($===""||V==="")&&(H=!1);H&&(A.diagnostics={runnable:D,programLog:F,vertexShader:{log:$,prefix:w},fragmentShader:{log:V,prefix:M}})}r.deleteShader(x),r.deleteShader(m),v=new au(r,g),S=Gb(r,g)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(g,Ib)),R},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Db++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=m,this}let eA=0;class tA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new nA(e),t.set(e,i)),i}}class nA{constructor(e){this.id=eA++,this.code=e,this.usedTimes=0}}function iA(n){return n===zs||n===Iu||n===Du}function rA(n,e,t,i,r,s){const a=new ax,o=new tA,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,S,R,A,I,C){const z=A.fog,F=I.geometry,$=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,V=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,D=e.get(v.envMap||$,V),H=d[v.type];let B=i.precision;v.precision!==null&&(B=i.getMaxPrecision(v.precision),B!==v.precision&&Qe("WebGLProgram.getParameters:",v.precision,"not supported, using",B,"instead."));const K=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,te=K!==void 0?K.length:0;let ve=0;F.morphAttributes.position!==void 0&&(ve=1),F.morphAttributes.normal!==void 0&&(ve=2),F.morphAttributes.color!==void 0&&(ve=3);let we,J,Y,L;if(H){const Re=nr[H];we=Re.vertexShader,J=Re.fragmentShader}else{we=v.vertexShader,J=v.fragmentShader;const Re=o.getVertexShaderStage(v),rt=o.getFragmentShaderStage(v);o.update(v,Re,rt),Y=Re.id,L=rt.id}const ee=n.getRenderTarget(),ae=n.state.buffers.depth.getReversed(),Ae=I.isInstancedMesh===!0,Oe=I.isBatchedMesh===!0,O=!!v.map,he=!!v.matcap,ge=!!D,ye=ge&&D.isPMREMTexture===!0,Ie=!!v.aoMap,Ge=!!v.lightMap,X=!!v.bumpMap&&v.wireframe===!1,_e=!!v.normalMap,xe=!!v.displacementMap,Ce=!!v.emissiveMap,ze=!!v.metalnessMap,it=!!v.roughnessMap,Ze=v.anisotropy>0,G=v.clearcoat>0,At=v.diffuseRoughness>0,Ke=v.dispersion>0,ct=v.retroreflectivity>0,Te=v.iridescence>0,et=v.sheen>0,Ne=v.transmission>0,$e=Ze&&!!v.anisotropyMap,P=G&&!!v.clearcoatMap,T=G&&!!v.clearcoatNormalMap,Z=G&&!!v.clearcoatRoughnessMap,ce=At&&!!v.diffuseRoughnessMap,se=Te&&!!v.iridescenceMap,me=Te&&!!v.iridescenceThicknessMap,Ee=et&&!!v.sheenColorMap,oe=et&&!!v.sheenRoughnessMap,ue=!!v.specularMap,Me=!!v.specularColorMap,k=!!v.specularIntensityMap,N=Ne&&!!v.transmissionMap,W=Ne&&!!v.thicknessMap,fe=!!v.gradientMap,de=!!v.alphaMap,U=v.alphaTest>0,j=!!v.alphaHash,pe=!!v.extensions;let ne=wr;v.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(ne=n.toneMapping);const Se=ye?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Be={shaderID:H,shaderType:v.type,shaderName:v.name,vertexShader:we,fragmentShader:J,defines:v.defines,customVertexShaderID:Y,customFragmentShaderID:L,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:B,batching:Oe,batchingColor:Oe&&I._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&I.instanceColor!==null,instancingMorph:Ae&&I.morphTexture!==null,outputColorSpace:ee===null?n.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:O,matcap:he,envMap:ge,envMapMode:ge&&D.mapping,envMapPMREM:ye,envMapMaxLod:ye?Se.length-1:null,envMapSize:ye?Se[0].width:null,aoMap:Ie,lightMap:Ge,bumpMap:X,normalMap:_e,displacementMap:xe,emissiveMap:Ce,normalMapObjectSpace:_e&&v.normalMapType===zS,normalMapTangentSpace:_e&&v.normalMapType===Za,packedNormalMap:_e&&v.normalMapType===Za&&iA(v.normalMap.format),metalnessMap:ze,roughnessMap:it,anisotropy:Ze,anisotropyMap:$e,clearcoat:G,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:Z,diffuseRoughness:At,diffuseRoughnessMap:ce,dispersion:Ke,retroreflection:ct,iridescence:Te,iridescenceMap:se,iridescenceThicknessMap:me,sheen:et,sheenColorMap:Ee,sheenRoughnessMap:oe,specularMap:ue,specularColorMap:Me,specularIntensityMap:k,transmission:Ne,transmissionMap:N,thicknessMap:W,gradientMap:fe,opaque:v.transparent===!1&&v.blending===Oa&&v.alphaToCoverage===!1,alphaMap:de,alphaTest:U,alphaHash:j,combine:v.combine,mapUv:O&&p(v.map.channel),aoMapUv:Ie&&p(v.aoMap.channel),lightMapUv:Ge&&p(v.lightMap.channel),bumpMapUv:X&&p(v.bumpMap.channel),normalMapUv:_e&&p(v.normalMap.channel),displacementMapUv:xe&&p(v.displacementMap.channel),emissiveMapUv:Ce&&p(v.emissiveMap.channel),metalnessMapUv:ze&&p(v.metalnessMap.channel),roughnessMapUv:it&&p(v.roughnessMap.channel),anisotropyMapUv:$e&&p(v.anisotropyMap.channel),clearcoatMapUv:P&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:se&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:me&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:oe&&p(v.sheenRoughnessMap.channel),specularMapUv:ue&&p(v.specularMap.channel),specularColorMapUv:Me&&p(v.specularColorMap.channel),specularIntensityMapUv:k&&p(v.specularIntensityMap.channel),transmissionMapUv:N&&p(v.transmissionMap.channel),thicknessMapUv:W&&p(v.thicknessMap.channel),alphaMapUv:de&&p(v.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(_e||Ze),vertexNormals:!!F.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!F.attributes.uv&&(O||de),fog:!!z,useFog:v.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||F.attributes.normal===void 0&&_e===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ae,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:ve,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:C.filter(Re=>Re.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:ne,decodeVideoTexture:O&&v.map.isVideoTexture===!0&&dt.getTransfer(v.map.colorSpace)===wt,decodeVideoTextureEmissive:Ce&&v.emissiveMap.isVideoTexture===!0&&dt.getTransfer(v.emissiveMap.colorSpace)===wt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Jn,flipSided:v.side===Nn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:pe&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&v.extensions.multiDraw===!0||Oe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Be.vertexUv1s=l.has(1),Be.vertexUv2s=l.has(2),Be.vertexUv3s=l.has(3),l.clear(),Be}function w(v){const S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(const R in v.defines)S.push(R),S.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(M(S,v),u(S,v),S.push(n.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function M(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function u(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){const S=d[v.type];let R;if(S){const A=nr[S];R=Tl.clone(A.uniforms)}else R=v.uniforms;return R}function y(v,S){let R=h.get(S);return R!==void 0?++R.usedTimes:(R=new jb(n,S,v,r),c.push(R),h.set(S,R)),R}function x(v){if(--v.usedTimes===0){const S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function m(v){o.remove(v)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:w,getUniforms:_,acquireProgram:y,releaseProgram:x,releaseShaderCache:m,programs:c,dispose:E}}function sA(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function aA(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function nv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function iv(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,g,w,M,u){let _=n[e];return _===void 0?(_={id:d.id,object:d,geometry:p,material:g,materialVariant:a(d),groupOrder:w,renderOrder:d.renderOrder,z:M,group:u},n[e]=_):(_.id=d.id,_.object=d,_.geometry=p,_.material=g,_.materialVariant=a(d),_.groupOrder=w,_.renderOrder=d.renderOrder,_.z=M,_.group=u),e++,_}function l(d,p,g,w,M,u,_){_.reversedDepth===!0&&(M=-M);const y=o(d,p,g,w,M,u);g.transmission>0?i.push(y):g.transparent===!0?r.push(y):t.push(y)}function c(d,p,g,w,M,u){const _=o(d,p,g,w,M,u);g.transmission>0?i.unshift(_):g.transparent===!0?r.unshift(_):t.unshift(_)}function h(d,p){t.length>1&&t.sort(d||aA),i.length>1&&i.sort(p||nv),r.length>1&&r.sort(p||nv)}function f(){for(let d=e,p=n.length;d<p;d++){const g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:f,sort:h}}function oA(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new iv,n.set(i,[a])):r>=s.length?(a=new iv,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function lA(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Q,color:new qe};break;case"SpotLight":t={position:new Q,direction:new Q,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Q,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Q,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return n[e.id]=t,t}}}function cA(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let uA=0;function hA(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function fA(n){const e=new lA,t=cA(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Q);const r=new Q,s=new yt,a=new yt;function o(c){let h=0,f=0,d=0;for(let C=0;C<9;C++)i.probe[C].set(0,0,0);let p=0,g=0,w=0,M=0,u=0,_=0,y=0,x=0,m=0,E=0,v=0,S=0,R=0,A=0;c.sort(hA);for(let C=0,z=c.length;C<z;C++){const F=c[C],$=F.color,V=F.intensity,D=F.distance;let H=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===zs?H=F.shadow.map.texture:H=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=$.r*V,f+=$.g*V,d+=$.b*V;else if(F.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(F.sh.coefficients[B],V);A++}else if(F.isSunLight){const B=e.get(F);if(B.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const K=F.shadow,te=t.get(F);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[g]=te,i.sunShadowMap[g]=H;const ve=K.getViewportCount();for(let we=0;we<ve;we++)i.sunShadowMatrix[w+we]=K.getMatrix(we),i.sunShadowCascade[w+we]=K._cascadeData[we];w+=ve,g++}i.sun[p]=B,p++}else if(F.isDirectionalLight){const B=e.get(F);if(B.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const K=F.shadow,te=t.get(F);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize=K.mapSize,i.directionalShadow[M]=te,i.directionalShadowMap[M]=H,i.directionalShadowMatrix[M]=F.shadow.matrix,m++}i.directional[M]=B,M++}else if(F.isSpotLight){const B=e.get(F);B.position.setFromMatrixPosition(F.matrixWorld),B.color.copy($).multiplyScalar(V),B.distance=D,B.coneCos=Math.cos(F.angle),B.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),B.decay=F.decay,i.spot[_]=B;const K=F.shadow;if(F.map&&(i.spotLightMap[S]=F.map,S++,K.updateMatrices(F),F.castShadow&&R++),i.spotLightMatrix[_]=K.matrix,F.castShadow){const te=t.get(F);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize=K.mapSize,i.spotShadow[_]=te,i.spotShadowMap[_]=H,v++}_++}else if(F.isRectAreaLight){const B=e.get(F);B.color.copy($).multiplyScalar(V),B.halfWidth.set(F.width*.5,0,0),B.halfHeight.set(0,F.height*.5,0),i.rectArea[y]=B,y++}else if(F.isPointLight){const B=e.get(F);if(B.color.copy(F.color).multiplyScalar(F.intensity),B.distance=F.distance,B.decay=F.decay,F.castShadow){const K=F.shadow,te=t.get(F);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize=K.mapSize,te.shadowCameraNear=K.camera.near,te.shadowCameraFar=K.camera.far,i.pointShadow[u]=te,i.pointShadowMap[u]=H,i.pointShadowMatrix[u]=F.shadow.matrix,E++}i.point[u]=B,u++}else if(F.isHemisphereLight){const B=e.get(F);B.skyColor.copy(F.color).multiplyScalar(V),B.groundColor.copy(F.groundColor).multiplyScalar(V),i.hemi[x]=B,x++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ue.LTC_FLOAT_1,i.rectAreaLTC2=Ue.LTC_FLOAT_2):(i.rectAreaLTC1=Ue.LTC_HALF_1,i.rectAreaLTC2=Ue.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;const I=i.hash;(I.sunLength!==p||I.directionalLength!==M||I.pointLength!==u||I.spotLength!==_||I.rectAreaLength!==y||I.hemiLength!==x||I.numSunShadows!==g||I.numDirectionalShadows!==m||I.numPointShadows!==E||I.numSpotShadows!==v||I.numSpotMaps!==S||I.numLightProbes!==A)&&(i.sun.length=p,i.directional.length=M,i.spot.length=_,i.rectArea.length=y,i.point.length=u,i.hemi.length=x,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=w,i.sunShadowCascade.length=w,i.directionalShadow.length=m,i.directionalShadowMap.length=m,i.directionalShadowMatrix.length=m,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+S-R,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=A,I.sunLength=p,I.directionalLength=M,I.pointLength=u,I.spotLength=_,I.rectAreaLength=y,I.hemiLength=x,I.numSunShadows=g,I.numDirectionalShadows=m,I.numPointShadows=E,I.numSpotShadows=v,I.numSpotMaps=S,I.numLightProbes=A,i.version=uA++)}function l(c,h){let f=0,d=0,p=0,g=0,w=0,M=0;const u=h.matrixWorldInverse;for(let _=0,y=c.length;_<y;_++){const x=c[_];if(x.isSunLight){const m=i.sun[f];m.direction.setFromMatrixPosition(x.matrixWorld),m.direction.transformDirection(u),f++}else if(x.isDirectionalLight){const m=i.directional[d];m.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),m.direction.sub(r),m.direction.transformDirection(u),d++}else if(x.isSpotLight){const m=i.spot[g];m.position.setFromMatrixPosition(x.matrixWorld),m.position.applyMatrix4(u),m.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),m.direction.sub(r),m.direction.transformDirection(u),g++}else if(x.isRectAreaLight){const m=i.rectArea[w];m.position.setFromMatrixPosition(x.matrixWorld),m.position.applyMatrix4(u),a.identity(),s.copy(x.matrixWorld),s.premultiply(u),a.extractRotation(s),m.halfWidth.set(x.width*.5,0,0),m.halfHeight.set(0,x.height*.5,0),m.halfWidth.applyMatrix4(a),m.halfHeight.applyMatrix4(a),w++}else if(x.isPointLight){const m=i.point[p];m.position.setFromMatrixPosition(x.matrixWorld),m.position.applyMatrix4(u),p++}else if(x.isHemisphereLight){const m=i.hemi[M];m.direction.setFromMatrixPosition(x.matrixWorld),m.direction.transformDirection(u),M++}}}return{setup:o,setupView:l,state:i}}function rv(n){const e=new fA(n),t=[],i=[],r=[];function s(f){h.camera=f,t.length=0,i.length=0,r.length=0}function a(f){f.isLightProbeGrid?r.push(f):t.push(f)}function o(f){i.push(f)}function l(){e.setup(t),r.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){e.setupView(t,f)}const h={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function dA(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new rv(n),e.set(r,[o])):s>=a.length?(o=new rv(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const pA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mA=`uniform sampler2D shadow_pass;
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
}`,gA=[new Q(1,0,0),new Q(-1,0,0),new Q(0,1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1)],vA=[new Q(0,-1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,-1,0),new Q(0,-1,0)],sv=new yt,Ao=new Q,vf=new Q;function _A(n,e,t){let i=new El;const r=new Xe,s=new Xe,a=new Wt,o=new Lw,l=new Iw,c={},h=t.maxTextureSize,f={[Os]:Nn,[Nn]:Os,[Jn]:Jn},d=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:pA,fragmentShader:mA}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new Bt;g.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new ot(g,d),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=eu;let u=this.type;this.render=function(E,v,S){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||E.length===0)return;this.type===G_&&(Qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=eu);const R=n.getRenderTarget(),A=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),C=n.state;C.setBlending(Ls),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const z=u!==this.type;z&&v.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach($=>$.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,$=E.length;F<$;F++){const V=E[F],D=V.shadow;if(D===void 0){Qe("WebGLShadowMap:",V,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;r.copy(D.mapSize);const H=D.getFrameExtents();r.multiply(H),s.copy(D.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/H.x),r.x=s.x*H.x,D.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/H.y),r.y=s.y*H.y,D.mapSize.y=s.y));const B=n.state.buffers.depth.getReversed();if(D.camera._reversedDepth=B,D.map===null||z===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Oo){if(V.isPointLight){Qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new $n(r.x,r.y,{format:zs,type:Yn,minFilter:ei,magFilter:ei,generateMipmaps:!1}),D.map.texture.name=V.name+".shadowMap",D.map.depthTexture=new Ja(r.x,r.y,Vi),D.map.depthTexture.name=V.name+".shadowMapDepth",D.map.depthTexture.format=cs,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=_n,D.map.depthTexture.magFilter=_n}else V.isPointLight?(D.map=new P0(r.x),D.map.depthTexture=new dx(r.x,or)):(D.map=new $n(r.x,r.y),D.map.depthTexture=new Ja(r.x,r.y,or)),D.map.depthTexture.name=V.name+".shadowMap",D.map.depthTexture.format=cs,this.type===eu?(D.map.depthTexture.compareFunction=B?j_:J_,D.map.depthTexture.minFilter=ei,D.map.depthTexture.magFilter=ei):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=_n,D.map.depthTexture.magFilter=_n);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==r.x||D.map.height!==r.y)&&D.map.setSize(r.x,r.y);const K=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();V.isPointLight!==!0&&D.updateMatrices(V,S);const te=D.camera.layers.mask&4294967294?D.camera.layers:S.layers;for(let ve=0;ve<K;ve++){const we=D.getCamera(ve);if(V.isPointLight){const J=D.camera,Y=D.matrix,L=V.distance||J.far;L!==J.far&&(J.far=L,J.updateProjectionMatrix()),Ao.setFromMatrixPosition(V.matrixWorld),J.position.copy(Ao),vf.copy(J.position),vf.add(gA[ve]),J.up.copy(vA[ve]),J.lookAt(vf),J.updateMatrixWorld(),Y.makeTranslation(-Ao.x,-Ao.y,-Ao.z),sv.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),D._frustum.setFromProjectionMatrix(sv,J.coordinateSystem,J.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)n.setRenderTarget(D.map,ve),n.clear();else{ve===0&&(n.setRenderTarget(D.map),n.clear());const J=D.getViewport(ve);a.set(s.x*J.x,s.y*J.y,s.x*J.z,s.y*J.w),C.viewport(a)}i=D.getFrustum(ve),x(v,S,we,V,te,this.type)}D.isPointLightShadow!==!0&&this.type===Oo&&_(D,S),D.needsUpdate=!1}u=this.type,M.needsUpdate=!1,n.setRenderTarget(R,A,I)};function _(E,v){const S=e.update(w);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new $n(r.x,r.y,{format:zs,type:Yn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(v,null,S,d,w,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(v,null,S,p,w,null)}function y(E,v,S,R){let A=null;const I=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)A=I;else if(A=S.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const C=A.uuid,z=v.uuid;let F=c[C];F===void 0&&(F={},c[C]=F);let $=F[z];$===void 0&&($=A.clone(),F[z]=$,v.addEventListener("dispose",m)),A=$}if(A.visible=v.visible,A.wireframe=v.wireframe,R===Oo?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:f[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const C=n.properties.get(A);C.light=S}return A}function x(E,v,S,R,A,I){if(E.visible===!1)return;if(E.layers.test(A)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&I===Oo)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);const F=e.update(E),$=E.material;if(Array.isArray($)){const V=F.groups;for(let D=0,H=V.length;D<H;D++){const B=V[D],K=$[B.materialIndex];if(K&&K.visible){const te=y(E,K,R,I);E.onBeforeShadow(n,E,v,S,F,te,B),n.renderBufferDirect(S,null,F,te,E,B),E.onAfterShadow(n,E,v,S,F,te,B)}}}else if($.visible){const V=y(E,$,R,I);E.onBeforeShadow(n,E,v,S,F,V,null),n.renderBufferDirect(S,null,F,V,E,null),E.onAfterShadow(n,E,v,S,F,V,null)}}const z=E.children;for(let F=0,$=z.length;F<$;F++)x(z[F],v,S,R,A,I)}function m(E){E.target.removeEventListener("dispose",m);for(const S in c){const R=c[S],A=E.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function xA(n,e){function t(){let k=!1;const N=new Wt;let W=null;const fe=new Wt(0,0,0,0);return{setMask:function(de){W!==de&&!k&&(n.colorMask(de,de,de,de),W=de)},setLocked:function(de){k=de},setClear:function(de,U,j,pe,ne){ne===!0&&(de*=pe,U*=pe,j*=pe),N.set(de,U,j,pe),fe.equals(N)===!1&&(n.clearColor(de,U,j,pe),fe.copy(N))},reset:function(){k=!1,W=null,fe.set(-1,0,0,0)}}}function i(){let k=!1,N=!1,W=null,fe=null,de=null;return{setReversed:function(U){if(N!==U){const j=e.get("EXT_clip_control");U?j.clipControlEXT(j.LOWER_LEFT_EXT,j.ZERO_TO_ONE_EXT):j.clipControlEXT(j.LOWER_LEFT_EXT,j.NEGATIVE_ONE_TO_ONE_EXT),N=U;const pe=de;de=null,this.setClear(pe)}},getReversed:function(){return N},setTest:function(U){U?ae(n.DEPTH_TEST):Ae(n.DEPTH_TEST)},setMask:function(U){W!==U&&!k&&(n.depthMask(U),W=U)},setFunc:function(U){if(N&&(U=qS[U]),fe!==U){switch(U){case wd:n.depthFunc(n.NEVER);break;case Ed:n.depthFunc(n.ALWAYS);break;case Td:n.depthFunc(n.LESS);break;case _l:n.depthFunc(n.LEQUAL);break;case bd:n.depthFunc(n.EQUAL);break;case Ad:n.depthFunc(n.GEQUAL);break;case Rd:n.depthFunc(n.GREATER);break;case Cd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}fe=U}},setLocked:function(U){k=U},setClear:function(U){de!==U&&(de=U,N&&(U=1-U),n.clearDepth(U))},reset:function(){k=!1,W=null,fe=null,de=null,N=!1}}}function r(){let k=!1,N=null,W=null,fe=null,de=null,U=null,j=null,pe=null,ne=null;return{setTest:function(Se){k||(Se?ae(n.STENCIL_TEST):Ae(n.STENCIL_TEST))},setMask:function(Se){N!==Se&&!k&&(n.stencilMask(Se),N=Se)},setFunc:function(Se,Be,Re){(W!==Se||fe!==Be||de!==Re)&&(n.stencilFunc(Se,Be,Re),W=Se,fe=Be,de=Re)},setOp:function(Se,Be,Re){(U!==Se||j!==Be||pe!==Re)&&(n.stencilOp(Se,Be,Re),U=Se,j=Be,pe=Re)},setLocked:function(Se){k=Se},setClear:function(Se){ne!==Se&&(n.clearStencil(Se),ne=Se)},reset:function(){k=!1,N=null,W=null,fe=null,de=null,U=null,j=null,pe=null,ne=null}}}const s=new t,a=new i,o=new r;let l={};const c=new WeakMap;let h={},f={},d={},p=new WeakMap,g=[],w=null,M=!1,u=null,_=null,y=null,x=null,m=null,E=null,v=null,S=new qe(0,0,0),R=0,A=!1,I=null,C=null,z=null,F=null,$=null;const V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,H=0;const B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(B)[1]),D=H>=1):B.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),D=H>=2);let K=null,te={};const ve=n.getParameter(n.SCISSOR_BOX),we=n.getParameter(n.VIEWPORT),J=new Wt().fromArray(ve),Y=new Wt().fromArray(we);function L(k,N,W,fe){const de=new Uint8Array(4),U=n.createTexture();n.bindTexture(k,U),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let j=0;j<W;j++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(N,0,n.RGBA,1,1,fe,0,n.RGBA,n.UNSIGNED_BYTE,de):n.texImage2D(N+j,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,de);return U}const ee={};ee[n.TEXTURE_2D]=L(n.TEXTURE_2D,n.TEXTURE_2D,1),ee[n.TEXTURE_CUBE_MAP]=L(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[n.TEXTURE_2D_ARRAY]=L(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ee[n.TEXTURE_3D]=L(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ae(n.DEPTH_TEST),a.setFunc(_l),X(!1),_e(eg),ae(n.CULL_FACE),Ie(Ls);function ae(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function Ae(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function Oe(k,N){return d[k]!==N?(n.bindFramebuffer(k,N),d[k]=N,k===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=N),k===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=N),!0):!1}function O(k,N){let W=g,fe=!1;if(k){W=p.get(N),W===void 0&&(W=[],p.set(N,W));const de=k.textures;if(W.length!==de.length||W[0]!==n.COLOR_ATTACHMENT0){for(let U=0,j=de.length;U<j;U++)W[U]=n.COLOR_ATTACHMENT0+U;W.length=de.length,fe=!0}}else W[0]!==n.BACK&&(W[0]=n.BACK,fe=!0);fe&&n.drawBuffers(W)}function he(k){return w!==k?(n.useProgram(k),w=k,!0):!1}const ge={[da]:n.FUNC_ADD,[vS]:n.FUNC_SUBTRACT,[_S]:n.FUNC_REVERSE_SUBTRACT};ge[xS]=n.MIN,ge[yS]=n.MAX;const ye={[MS]:n.ZERO,[SS]:n.ONE,[wS]:n.SRC_COLOR,[V_]:n.SRC_ALPHA,[CS]:n.SRC_ALPHA_SATURATE,[AS]:n.DST_COLOR,[TS]:n.DST_ALPHA,[ES]:n.ONE_MINUS_SRC_COLOR,[W_]:n.ONE_MINUS_SRC_ALPHA,[RS]:n.ONE_MINUS_DST_COLOR,[bS]:n.ONE_MINUS_DST_ALPHA,[PS]:n.CONSTANT_COLOR,[LS]:n.ONE_MINUS_CONSTANT_COLOR,[IS]:n.CONSTANT_ALPHA,[DS]:n.ONE_MINUS_CONSTANT_ALPHA};function Ie(k,N,W,fe,de,U,j,pe,ne,Se){if(k===Ls){M===!0&&(Ae(n.BLEND),M=!1);return}if(M===!1&&(ae(n.BLEND),M=!0),k!==gS){if(k!==u||Se!==A){if((_!==da||m!==da)&&(n.blendEquation(n.FUNC_ADD),_=da,m=da),Se)switch(k){case Oa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xn:n.blendFunc(n.ONE,n.ONE);break;case tg:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ng:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:xt("WebGLState: Invalid blending: ",k);break}else switch(k){case Oa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case tg:xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ng:xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:xt("WebGLState: Invalid blending: ",k);break}y=null,x=null,E=null,v=null,S.set(0,0,0),R=0,u=k,A=Se}return}de=de||N,U=U||W,j=j||fe,(N!==_||de!==m)&&(n.blendEquationSeparate(ge[N],ge[de]),_=N,m=de),(W!==y||fe!==x||U!==E||j!==v)&&(n.blendFuncSeparate(ye[W],ye[fe],ye[U],ye[j]),y=W,x=fe,E=U,v=j),(pe.equals(S)===!1||ne!==R)&&(n.blendColor(pe.r,pe.g,pe.b,ne),S.copy(pe),R=ne),u=k,A=!1}function Ge(k,N){k.side===Jn?Ae(n.CULL_FACE):ae(n.CULL_FACE);let W=k.side===Nn;N&&(W=!W),X(W),k.blending===Oa&&k.transparent===!1?Ie(Ls):Ie(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),s.setMask(k.colorWrite);const fe=k.stencilWrite;o.setTest(fe),fe&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ce(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ae(n.SAMPLE_ALPHA_TO_COVERAGE):Ae(n.SAMPLE_ALPHA_TO_COVERAGE)}function X(k){I!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),I=k)}function _e(k){k!==pS?(ae(n.CULL_FACE),k!==C&&(k===eg?n.cullFace(n.BACK):k===mS?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ae(n.CULL_FACE),C=k}function xe(k){k!==z&&(D&&n.lineWidth(k),z=k)}function Ce(k,N,W){k?(ae(n.POLYGON_OFFSET_FILL),(F!==N||$!==W)&&(F=N,$=W,a.getReversed()&&(N=-N,W=-W),n.polygonOffset(N,W))):Ae(n.POLYGON_OFFSET_FILL)}function ze(k){k?ae(n.SCISSOR_TEST):Ae(n.SCISSOR_TEST)}function it(k){k===void 0&&(k=n.TEXTURE0+V-1),K!==k&&(n.activeTexture(k),K=k)}function Ze(k,N,W){W===void 0&&(K===null?W=n.TEXTURE0+V-1:W=K);let fe=te[W];fe===void 0&&(fe={type:void 0,texture:void 0},te[W]=fe),(fe.type!==k||fe.texture!==N)&&(K!==W&&(n.activeTexture(W),K=W),n.bindTexture(k,N||ee[k]),fe.type=k,fe.texture=N)}function G(){const k=te[K];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function At(){try{n.compressedTexImage2D(...arguments)}catch(k){xt("WebGLState:",k)}}function Ke(){try{n.compressedTexImage3D(...arguments)}catch(k){xt("WebGLState:",k)}}function ct(){try{n.texSubImage2D(...arguments)}catch(k){xt("WebGLState:",k)}}function Te(){try{n.texSubImage3D(...arguments)}catch(k){xt("WebGLState:",k)}}function et(){try{n.compressedTexSubImage2D(...arguments)}catch(k){xt("WebGLState:",k)}}function Ne(){try{n.compressedTexSubImage3D(...arguments)}catch(k){xt("WebGLState:",k)}}function $e(){try{n.texStorage2D(...arguments)}catch(k){xt("WebGLState:",k)}}function P(){try{n.texStorage3D(...arguments)}catch(k){xt("WebGLState:",k)}}function T(){try{n.texImage2D(...arguments)}catch(k){xt("WebGLState:",k)}}function Z(){try{n.texImage3D(...arguments)}catch(k){xt("WebGLState:",k)}}function ce(k){return f[k]!==void 0?f[k]:n.getParameter(k)}function se(k,N){f[k]!==N&&(n.pixelStorei(k,N),f[k]=N)}function me(k){J.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),J.copy(k))}function Ee(k){Y.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),Y.copy(k))}function oe(k,N){let W=c.get(N);W===void 0&&(W=new WeakMap,c.set(N,W));let fe=W.get(k);fe===void 0&&(fe=n.getUniformBlockIndex(N,k.name),n.uniformBlockBinding(N,fe,fe),W.set(k,fe))}function ue(k,N,W){const de=c.get(N).get(k);l[de]!==W&&(n.bindBufferBase(n.UNIFORM_BUFFER,de,W),l[de]=W)}function Me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},K=null,te={},d={},l={},p=new WeakMap,g=[],w=null,M=!1,u=null,_=null,y=null,x=null,m=null,E=null,v=null,S=new qe(0,0,0),R=0,A=!1,I=null,C=null,z=null,F=null,$=null,J.set(0,0,n.canvas.width,n.canvas.height),Y.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ae,disable:Ae,bindFramebuffer:Oe,drawBuffers:O,useProgram:he,setBlending:Ie,setMaterial:Ge,setFlipSided:X,setCullFace:_e,setLineWidth:xe,setPolygonOffset:Ce,setScissorTest:ze,activeTexture:it,bindTexture:Ze,unbindTexture:G,compressedTexImage2D:At,compressedTexImage3D:Ke,texImage2D:T,texImage3D:Z,pixelStorei:se,getParameter:ce,updateUBOMapping:oe,uniformBlockBinding:ue,texStorage2D:$e,texStorage3D:P,texSubImage2D:ct,texSubImage3D:Te,compressedTexSubImage2D:et,compressedTexSubImage3D:Ne,scissor:me,viewport:Ee,reset:Me}}function yA(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xe,h=new WeakMap,f=new Set;let d;const p=new WeakMap,g=new Set,w=new FinalizationRegistry(P=>g.delete(P));let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(P,T){return M?new OffscreenCanvas(P,T):Fu("canvas")}function _(P,T,Z){let ce=1;const se=$e(P);if((se.width>Z||se.height>Z)&&(ce=Z/Math.max(se.width,se.height)),ce<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const me=Math.floor(ce*se.width),Ee=Math.floor(ce*se.height);d===void 0&&(d=u(me,Ee));const oe=T?u(me,Ee):d;return oe.width=me,oe.height=Ee,oe.getContext("2d").drawImage(P,0,0,me,Ee),Qe("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+me+"x"+Ee+")."),oe}else return"data"in P&&Qe("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),P;return P}function y(P){return P.generateMipmaps}function x(P){n.generateMipmap(P)}function m(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(P,T,Z,ce,se,me=!1){if(P!==null){if(n[P]!==void 0)return n[P];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Ee;ce&&(Ee=e.get("EXT_texture_norm16"),Ee||Qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=T;if(T===n.RED&&(Z===n.FLOAT&&(oe=n.R32F),Z===n.HALF_FLOAT&&(oe=n.R16F),Z===n.UNSIGNED_BYTE&&(oe=n.R8),Z===n.UNSIGNED_SHORT&&Ee&&(oe=Ee.R16_EXT),Z===n.SHORT&&Ee&&(oe=Ee.R16_SNORM_EXT)),T===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(oe=n.R8UI),Z===n.UNSIGNED_SHORT&&(oe=n.R16UI),Z===n.UNSIGNED_INT&&(oe=n.R32UI),Z===n.BYTE&&(oe=n.R8I),Z===n.SHORT&&(oe=n.R16I),Z===n.INT&&(oe=n.R32I)),T===n.RG&&(Z===n.FLOAT&&(oe=n.RG32F),Z===n.HALF_FLOAT&&(oe=n.RG16F),Z===n.UNSIGNED_BYTE&&(oe=n.RG8),Z===n.UNSIGNED_SHORT&&Ee&&(oe=Ee.RG16_EXT),Z===n.SHORT&&Ee&&(oe=Ee.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(oe=n.RG8UI),Z===n.UNSIGNED_SHORT&&(oe=n.RG16UI),Z===n.UNSIGNED_INT&&(oe=n.RG32UI),Z===n.BYTE&&(oe=n.RG8I),Z===n.SHORT&&(oe=n.RG16I),Z===n.INT&&(oe=n.RG32I)),T===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(oe=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(oe=n.RGB16UI),Z===n.UNSIGNED_INT&&(oe=n.RGB32UI),Z===n.BYTE&&(oe=n.RGB8I),Z===n.SHORT&&(oe=n.RGB16I),Z===n.INT&&(oe=n.RGB32I)),T===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(oe=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(oe=n.RGBA16UI),Z===n.UNSIGNED_INT&&(oe=n.RGBA32UI),Z===n.BYTE&&(oe=n.RGBA8I),Z===n.SHORT&&(oe=n.RGBA16I),Z===n.INT&&(oe=n.RGBA32I)),T===n.RGB&&(Z===n.UNSIGNED_SHORT&&Ee&&(oe=Ee.RGB16_EXT),Z===n.SHORT&&Ee&&(oe=Ee.RGB16_SNORM_EXT),Z===n.UNSIGNED_INT_5_9_9_9_REV&&(oe=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(oe=n.R11F_G11F_B10F)),T===n.RGBA){const ue=me?Uu:dt.getTransfer(se);Z===n.FLOAT&&(oe=n.RGBA32F),Z===n.HALF_FLOAT&&(oe=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(oe=ue===wt?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT&&Ee&&(oe=Ee.RGBA16_EXT),Z===n.SHORT&&Ee&&(oe=Ee.RGBA16_SNORM_EXT),Z===n.UNSIGNED_SHORT_4_4_4_4&&(oe=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(oe=n.RGB5_A1)}return(oe===n.R16F||oe===n.R32F||oe===n.RG16F||oe===n.RG32F||oe===n.RGBA16F||oe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function v(P,T){let Z;return P?T===null||T===or||T===Ka?Z=n.DEPTH24_STENCIL8:T===Vi?Z=n.DEPTH32F_STENCIL8:T===Ml&&(Z=n.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===or||T===Ka?Z=n.DEPTH_COMPONENT24:T===Vi?Z=n.DEPTH_COMPONENT32F:T===Ml&&(Z=n.DEPTH_COMPONENT16),Z}function S(P,T){return y(P)===!0||P.isFramebufferTexture&&P.minFilter!==_n&&P.minFilter!==ei?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function R(P){const T=new WeakRef(P);i.get(P).__ref=T,g.add(T),w.register(P,T,T)}function A(P){const T=i.get(P).__ref;T!==void 0&&(g.delete(T),w.unregister(T))}function I(P){z(P.target)}function C(P){F(P.target)}function z(P){P.removeEventListener("dispose",I),A(P),V(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&f.delete(P)}function F(P){P.removeEventListener("dispose",C),A(P),H(P)}function $(){for(const P of g){const T=P.deref();T!==void 0&&(T.isRenderTarget===!0?F(T):z(T))}g.clear(),f.clear()}function V(P){const T=i.get(P);if(T.__webglInit===void 0)return;const Z=P.source,ce=p.get(Z);if(ce){const se=ce[T.__cacheKey];se.usedTimes--,se.usedTimes===0&&D(P),Object.keys(ce).length===0&&p.delete(Z)}i.remove(P)}function D(P){const T=i.get(P);n.deleteTexture(T.__webglTexture);const Z=P.source,ce=p.get(Z);delete ce[T.__cacheKey],a.memory.textures--}function H(P){const T=i.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();const Z=P.depthTexture;if(Z&&Z.renderTarget===P&&z(Z),P.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(T.__webglFramebuffer[se]))for(let me=0;me<T.__webglFramebuffer[se].length;me++)n.deleteFramebuffer(T.__webglFramebuffer[se][me]);else n.deleteFramebuffer(T.__webglFramebuffer[se]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[se])}else{if(Array.isArray(T.__webglFramebuffer))for(let se=0;se<T.__webglFramebuffer.length;se++)n.deleteFramebuffer(T.__webglFramebuffer[se]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let se=0;se<T.__webglColorRenderbuffer.length;se++)T.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[se]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const ce=P.textures;for(let se=0,me=ce.length;se<me;se++){const Ee=i.get(ce[se]);Ee.__webglTexture&&(n.deleteTexture(Ee.__webglTexture),a.memory.textures--),i.remove(ce[se])}i.remove(P)}let B=0;function K(){B=0}function te(){return B}function ve(P){B=P}function we(){const P=B;return P>=r.maxTextures&&Qe("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+r.maxTextures),B+=1,P}function J(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function Y(P,T){const Z=i.get(P);if(P.isVideoTexture&&et(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Z.__version!==P.version){const ce=P.image;if(ce===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{Ge(Z,P,T);return}}else P.isExternalTexture&&(Z.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+T)}function L(P,T){const Z=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Z.__version!==P.version){Ge(Z,P,T);return}else P.isExternalTexture&&(Z.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+T)}function ee(P,T){const Z=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Z.__version!==P.version){Ge(Z,P,T);return}t.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+T)}function ae(P,T){const Z=i.get(P);if(P.version>0&&Z.__version!==P.version){X(Z,P,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+T)}const Ae={[yl]:n.REPEAT,[Mr]:n.CLAMP_TO_EDGE,[Pd]:n.MIRRORED_REPEAT},Oe={[_n]:n.NEAREST,[FS]:n.NEAREST_MIPMAP_NEAREST,[ec]:n.NEAREST_MIPMAP_LINEAR,[ei]:n.LINEAR,[Hh]:n.LINEAR_MIPMAP_NEAREST,[Qr]:n.LINEAR_MIPMAP_LINEAR},O={[BS]:n.NEVER,[ex]:n.ALWAYS,[HS]:n.LESS,[J_]:n.LEQUAL,[GS]:n.EQUAL,[j_]:n.GEQUAL,[VS]:n.GREATER,[WS]:n.NOTEQUAL};function he(P,T){if(T.type===Vi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===ei||T.magFilter===Hh||T.magFilter===ec||T.magFilter===Qr||T.minFilter===ei||T.minFilter===Hh||T.minFilter===ec||T.minFilter===Qr)&&Qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,Ae[T.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Ae[T.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Ae[T.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Oe[T.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Oe[T.minFilter]),T.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,O[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===_n||T.minFilter!==ec&&T.minFilter!==Qr||T.type===Vi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ge(P,T){let Z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",I),R(T));const ce=T.source;let se=p.get(ce);se===void 0&&(se={},p.set(ce,se));const me=J(T);if(me!==P.__cacheKey){se[me]===void 0&&(se[me]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),se[me].usedTimes++;const Ee=se[P.__cacheKey];Ee!==void 0&&(se[P.__cacheKey].usedTimes--,Ee.usedTimes===0&&D(T)),P.__cacheKey=me,P.__webglTexture=se[me].texture}return Z}function ye(P,T,Z){return Math.floor(Math.floor(P/Z)/T)}function Ie(P,T,Z,ce){const me=P.updateRanges;if(me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,Z,ce,T.data);else{me.sort((k,N)=>k.start-N.start);let Ee=0;for(let k=1;k<me.length;k++){const N=me[Ee],W=me[k],fe=N.start+N.count,de=ye(W.start,T.width,4),U=ye(N.start,T.width,4);W.start<=fe+1&&de===U&&ye(W.start+W.count-1,T.width,4)===de?N.count=Math.max(N.count,W.start+W.count-N.start):(++Ee,me[Ee]=W)}me.length=Ee+1;const oe=t.getParameter(n.UNPACK_ROW_LENGTH),ue=t.getParameter(n.UNPACK_SKIP_PIXELS),Me=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let k=0,N=me.length;k<N;k++){const W=me[k],fe=Math.floor(W.start/4),de=Math.ceil(W.count/4),U=fe%T.width,j=Math.floor(fe/T.width),pe=de,ne=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,U),t.pixelStorei(n.UNPACK_SKIP_ROWS,j),t.texSubImage2D(n.TEXTURE_2D,0,U,j,pe,ne,Z,ce,T.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,oe),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(n.UNPACK_SKIP_ROWS,Me)}}function Ge(P,T,Z){let ce=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ce=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ce=n.TEXTURE_3D);const se=ge(P,T),me=T.source;t.bindTexture(ce,P.__webglTexture,n.TEXTURE0+Z);const Ee=i.get(me);if(me.version!==Ee.__version||se===!0){if(t.activeTexture(n.TEXTURE0+Z),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const ne=dt.getPrimaries(dt.workingColorSpace),Se=T.colorSpace===$r?null:dt.getPrimaries(T.colorSpace),Be=T.colorSpace===$r||ne===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let ue=_(T.image,!1,r.maxTextureSize);ue=Ne(T,ue);const Me=s.convert(T.format,T.colorSpace),k=s.convert(T.type);let N=E(T.internalFormat,Me,k,T.normalized,T.colorSpace,T.isVideoTexture);he(ce,T);let W;const fe=T.mipmaps,de=T.isVideoTexture!==!0,U=Ee.__version===void 0||se===!0,j=me.dataReady,pe=S(T,ue);if(T.isDepthTexture)N=v(T.format===Jr,T.type),U&&(de?t.texStorage2D(n.TEXTURE_2D,1,N,ue.width,ue.height):t.texImage2D(n.TEXTURE_2D,0,N,ue.width,ue.height,0,Me,k,null));else if(T.isDataTexture)if(fe.length>0){de&&U&&t.texStorage2D(n.TEXTURE_2D,pe,N,fe[0].width,fe[0].height);for(let ne=0,Se=fe.length;ne<Se;ne++)W=fe[ne],de?j&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,W.width,W.height,Me,k,W.data):t.texImage2D(n.TEXTURE_2D,ne,N,W.width,W.height,0,Me,k,W.data);T.generateMipmaps=!1}else de?(U&&t.texStorage2D(n.TEXTURE_2D,pe,N,ue.width,ue.height),j&&Ie(T,ue,Me,k)):t.texImage2D(n.TEXTURE_2D,0,N,ue.width,ue.height,0,Me,k,ue.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){de&&U&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,N,fe[0].width,fe[0].height,ue.depth);for(let ne=0,Se=fe.length;ne<Se;ne++)if(W=fe[ne],T.format!==rr)if(Me!==null)if(de){if(j)if(T.layerUpdates.size>0){const Be=zg(W.width,W.height,T.format,T.type);for(const Re of T.layerUpdates){const rt=W.data.subarray(Re*Be/W.data.BYTES_PER_ELEMENT,(Re+1)*Be/W.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,Re,W.width,W.height,1,Me,rt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,W.width,W.height,ue.depth,Me,W.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ne,N,W.width,W.height,ue.depth,0,W.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?j&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,W.width,W.height,ue.depth,Me,k,W.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ne,N,W.width,W.height,ue.depth,0,Me,k,W.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{de&&U&&t.texStorage2D(n.TEXTURE_2D,pe,N,fe[0].width,fe[0].height);for(let ne=0,Se=fe.length;ne<Se;ne++)W=fe[ne],T.format!==rr?Me!==null?de?j&&t.compressedTexSubImage2D(n.TEXTURE_2D,ne,0,0,W.width,W.height,Me,W.data):t.compressedTexImage2D(n.TEXTURE_2D,ne,N,W.width,W.height,0,W.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?j&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,W.width,W.height,Me,k,W.data):t.texImage2D(n.TEXTURE_2D,ne,N,W.width,W.height,0,Me,k,W.data)}else if(T.isDataArrayTexture)if(de){if(U&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,N,ue.width,ue.height,ue.depth),j)if(T.layerUpdates.size>0){const ne=zg(ue.width,ue.height,T.format,T.type);for(const Se of T.layerUpdates){const Be=ue.data.subarray(Se*ne/ue.data.BYTES_PER_ELEMENT,(Se+1)*ne/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Se,ue.width,ue.height,1,Me,k,Be)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Me,k,ue.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,N,ue.width,ue.height,ue.depth,0,Me,k,ue.data);else if(T.isData3DTexture)de?(U&&t.texStorage3D(n.TEXTURE_3D,pe,N,ue.width,ue.height,ue.depth),j&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Me,k,ue.data)):t.texImage3D(n.TEXTURE_3D,0,N,ue.width,ue.height,ue.depth,0,Me,k,ue.data);else if(T.isFramebufferTexture){if(U)if(de)t.texStorage2D(n.TEXTURE_2D,pe,N,ue.width,ue.height);else{let ne=ue.width,Se=ue.height;for(let Be=0;Be<pe;Be++)t.texImage2D(n.TEXTURE_2D,Be,N,ne,Se,0,Me,k,null),ne>>=1,Se>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){const ne=n.canvas;if(ne.hasAttribute("layoutsubtree")||ne.setAttribute("layoutsubtree","true"),ue.parentNode!==ne){ne.appendChild(ue),f.add(T),ne.onpaint=Se=>{const Be=Se.changedElements;for(const Re of f)Be.includes(Re.image)&&(Re.needsUpdate=!0)},ne.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ue);else{const Be=n.RGBA,Re=n.RGBA,rt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Be,Re,rt,ue)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(fe.length>0){if(de&&U){const ne=$e(fe[0]);t.texStorage2D(n.TEXTURE_2D,pe,N,ne.width,ne.height)}for(let ne=0,Se=fe.length;ne<Se;ne++)W=fe[ne],de?j&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,Me,k,W):t.texImage2D(n.TEXTURE_2D,ne,N,Me,k,W);T.generateMipmaps=!1}else if(de){if(U){const ne=$e(ue);t.texStorage2D(n.TEXTURE_2D,pe,N,ne.width,ne.height)}j&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Me,k,ue)}else t.texImage2D(n.TEXTURE_2D,0,N,Me,k,ue);y(T)&&T.mipmapsAutoUpdate===!0&&x(ce),Ee.__version=me.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function X(P,T,Z){if(T.image.length!==6)return;const ce=ge(P,T),se=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+Z);const me=i.get(se);if(se.version!==me.__version||ce===!0){t.activeTexture(n.TEXTURE0+Z);const Ee=dt.getPrimaries(dt.workingColorSpace),oe=T.colorSpace===$r?null:dt.getPrimaries(T.colorSpace),ue=T.colorSpace===$r||Ee===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);const Me=T.isCompressedTexture||T.image[0].isCompressedTexture,k=T.image[0]&&T.image[0].isDataTexture,N=[];for(let Re=0;Re<6;Re++)!Me&&!k?N[Re]=_(T.image[Re],!0,r.maxCubemapSize):N[Re]=k?T.image[Re].image:T.image[Re],N[Re]=Ne(T,N[Re]);const W=N[0],fe=s.convert(T.format,T.colorSpace),de=s.convert(T.type);let U=E(T.internalFormat,fe,de,T.normalized,T.colorSpace);const j=T.isVideoTexture!==!0,pe=me.__version===void 0||ce===!0,ne=se.dataReady;let Se=S(T,W);he(n.TEXTURE_CUBE_MAP,T);let Be;if(T.isDepthTexture){if(U=v(T.format===Jr,T.type),pe)if(j)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,U,W.width,W.height);else for(let Re=0;Re<6;Re++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,U,W.width,W.height,0,fe,de,null)}else if(Me){j&&pe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,U,W.width,W.height);for(let Re=0;Re<6;Re++){Be=N[Re].mipmaps;for(let rt=0;rt<Be.length;rt++){const Ct=Be[rt];T.format!==rr?fe!==null?j?ne&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,rt,0,0,Ct.width,Ct.height,fe,Ct.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,rt,U,Ct.width,Ct.height,0,Ct.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,rt,0,0,Ct.width,Ct.height,fe,de,Ct.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,rt,U,Ct.width,Ct.height,0,fe,de,Ct.data)}}}else{if(Be=T.mipmaps,j&&pe){Be.length>0&&Se++;const Re=$e(N[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,U,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(k){j?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,N[Re].width,N[Re].height,fe,de,N[Re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,U,N[Re].width,N[Re].height,0,fe,de,N[Re].data);for(let rt=0;rt<Be.length;rt++){const Ot=Be[rt].image[Re].image;j?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,rt+1,0,0,Ot.width,Ot.height,fe,de,Ot.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,rt+1,U,Ot.width,Ot.height,0,fe,de,Ot.data)}}else{j?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,fe,de,N[Re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,U,fe,de,N[Re]);for(let rt=0;rt<Be.length;rt++){const Ct=Be[rt];j?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,rt+1,0,0,fe,de,Ct.image[Re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,rt+1,U,fe,de,Ct.image[Re])}}}y(T)&&T.mipmapsAutoUpdate===!0&&x(n.TEXTURE_CUBE_MAP),me.__version=se.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function _e(P,T,Z,ce,se,me){const Ee=s.convert(Z.format,Z.colorSpace),oe=s.convert(Z.type),ue=E(Z.internalFormat,Ee,oe,Z.normalized,Z.colorSpace),Me=i.get(T),k=i.get(Z);if(k.__renderTarget=T,!Me.__hasExternalTextures){const N=Math.max(1,T.width>>me),W=Math.max(1,T.height>>me);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,me,ue,N,W,T.depth,0,Ee,oe,null):t.texImage2D(se,me,ue,N,W,0,Ee,oe,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),Te(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,se,k.__webglTexture,0,ct(T)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ce,se,k.__webglTexture,me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function xe(P,T,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,P),T.depthBuffer){const ce=T.depthTexture,se=ce&&ce.isDepthTexture?ce.type:null,me=v(T.stencilBuffer,se),Ee=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Te(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct(T),me,T.width,T.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct(T),me,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,me,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ee,n.RENDERBUFFER,P)}else{const ce=T.textures;for(let se=0;se<ce.length;se++){const me=ce[se],Ee=s.convert(me.format,me.colorSpace),oe=s.convert(me.type),ue=E(me.internalFormat,Ee,oe,me.normalized,me.colorSpace);Te(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct(T),ue,T.width,T.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct(T),ue,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ue,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ce(P,T,Z){const ce=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const se=i.get(T.depthTexture);se.__renderTarget=T;const me=ce?T.depthTexture.image[0]:T.depthTexture.image;(!se.__webglTexture||me.width!==T.width||me.height!==T.height)&&(me.width=T.width,me.height=T.height,T.depthTexture.needsUpdate=!0),ce?ae(T.depthTexture,0):Y(T.depthTexture,0);const Ee=se.__webglTexture,oe=ct(T),ue=ce?n.TEXTURE_CUBE_MAP_POSITIVE_X+Z:n.TEXTURE_2D,Me=T.depthTexture.format===Jr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===cs)Te(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Me,ue,Ee,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,Me,ue,Ee,0);else if(T.depthTexture.format===Jr)Te(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Me,ue,Ee,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,Me,ue,Ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ze(P){const T=i.get(P),Z=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const ce=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ce){const se=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ce.removeEventListener("dispose",se)};ce.addEventListener("dispose",se),T.__depthDisposeCallback=se}T.__boundDepthTexture=ce}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(Z)for(let ce=0;ce<6;ce++)Ce(T.__webglFramebuffer[ce],P,ce);else P.texture.mipmaps.length>0?Ce(T.__webglFramebuffer[0],P,0):Ce(T.__webglFramebuffer,P,0);else if(Z){T.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ce]),T.__webglDepthbuffer[ce]===void 0)T.__webglDepthbuffer[ce]=n.createRenderbuffer(),xe(T.__webglDepthbuffer[ce],P,!1);else{const se=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=T.__webglDepthbuffer[ce];n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,me)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),xe(T.__webglDepthbuffer,P,!1);else{const se=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,me)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function it(P,T,Z){const ce=i.get(P);T!==void 0&&_e(ce.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&ze(P)}function Ze(P){const T=P.texture,Z=i.get(P),ce=i.get(T);P.addEventListener("dispose",C),R(P);const se=P.textures,me=P.isWebGLCubeRenderTarget===!0,Ee=se.length>1;if(Ee||(ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture()),ce.__version=T.version,a.memory.textures++),me){Z.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(T.mipmaps.length>0){Z.__webglFramebuffer[oe]=[];for(let ue=0;ue<T.mipmaps.length;ue++)Z.__webglFramebuffer[oe][ue]=n.createFramebuffer()}else Z.__webglFramebuffer[oe]=n.createFramebuffer()}else{if(T.mipmaps.length>0){Z.__webglFramebuffer=[];for(let oe=0;oe<T.mipmaps.length;oe++)Z.__webglFramebuffer[oe]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(Ee)for(let oe=0,ue=se.length;oe<ue;oe++){const Me=i.get(se[oe]);Me.__webglTexture===void 0&&(Me.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&Te(P)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let oe=0;oe<se.length;oe++){const ue=se[oe];Z.__webglColorRenderbuffer[oe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[oe]);const Me=s.convert(ue.format,ue.colorSpace),k=s.convert(ue.type),N=E(ue.internalFormat,Me,k,ue.normalized,ue.colorSpace,P.isXRRenderTarget===!0),W=ct(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,W,N,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,Z.__webglColorRenderbuffer[oe])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),xe(Z.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(me){t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),he(n.TEXTURE_CUBE_MAP,T);for(let oe=0;oe<6;oe++)if(T.mipmaps.length>0)for(let ue=0;ue<T.mipmaps.length;ue++)_e(Z.__webglFramebuffer[oe][ue],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ue);else _e(Z.__webglFramebuffer[oe],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);y(T)?x(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Ee){for(let oe=0,ue=se.length;oe<ue;oe++){const Me=se[oe],k=i.get(Me);let N=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(N=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(N,k.__webglTexture),he(N,Me),_e(Z.__webglFramebuffer,P,Me,n.COLOR_ATTACHMENT0+oe,N,0),y(Me)&&x(N)}t.unbindTexture()}else{let oe=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(oe=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,ce.__webglTexture),he(oe,T),T.mipmaps.length>0)for(let ue=0;ue<T.mipmaps.length;ue++)_e(Z.__webglFramebuffer[ue],P,T,n.COLOR_ATTACHMENT0,oe,ue);else _e(Z.__webglFramebuffer,P,T,n.COLOR_ATTACHMENT0,oe,0);y(T)?x(oe):T.mipmaps.length>0&&n.texParameteri(oe,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&ze(P)}function G(P){const T=P.textures;for(let Z=0,ce=T.length;Z<ce;Z++){const se=T[Z];if(y(se)&&se.mipmapsAutoUpdate===!0){const me=m(P),Ee=i.get(se).__webglTexture;t.bindTexture(me,Ee),x(me),t.unbindTexture()}}}const At=[];function Ke(P){if(P.samples>0){if(Te(P)===!1){const T=P.textures,Z=P.width,ce=P.height;let se=n.COLOR_BUFFER_BIT;const me=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=i.get(P),oe=T.length>1;if(oe)for(let Me=0;Me<T.length;Me++)t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Me=0;Me<T.length;Me++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),oe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[Me]);const k=i.get(T[Me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,k,0)}n.blitFramebuffer(0,0,Z,ce,0,0,Z,ce,se,n.NEAREST),l===!0&&(At.length=0,At.push(n.COLOR_ATTACHMENT0+Me),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&At.push(me),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,At))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),oe)for(let Me=0;Me<T.length;Me++){t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[Me]);const k=i.get(T[Me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,k,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){const T=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function ct(P){return Math.min(r.maxSamples,P.samples)}function Te(P){const T=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function et(P){const T=a.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function Ne(P,T){const Z=P.colorSpace,ce=P.format,se=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Z!==Nu&&Z!==$r&&(dt.getTransfer(Z)===wt?(ce!==rr||se!==fi)&&Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):xt("WebGLTextures: Unsupported texture color space:",Z)),T}function $e(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=we,this.resetTextureUnits=K,this.getTextureUnits=te,this.setTextureUnits=ve,this.setTexture2D=Y,this.setTexture2DArray=L,this.setTexture3D=ee,this.setTextureCube=ae,this.rebindTextures=it,this.setupRenderTarget=Ze,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Te,this.dispose=$}function MA(n,e){function t(i,r=$r){let s;const a=dt.getTransfer(r);if(i===fi)return n.UNSIGNED_BYTE;if(i===v0)return n.UNSIGNED_SHORT_4_4_4_4;if(i===_0)return n.UNSIGNED_SHORT_5_5_5_1;if(i===q_)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===K_)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Y_)return n.BYTE;if(i===$_)return n.SHORT;if(i===Ml)return n.UNSIGNED_SHORT;if(i===g0)return n.INT;if(i===or)return n.UNSIGNED_INT;if(i===Vi)return n.FLOAT;if(i===Yn)return n.HALF_FLOAT;if(i===Z_)return n.ALPHA;if(i===Q_)return n.RGB;if(i===rr)return n.RGBA;if(i===cs)return n.DEPTH_COMPONENT;if(i===Jr)return n.DEPTH_STENCIL;if(i===x0)return n.RED;if(i===y0)return n.RED_INTEGER;if(i===zs)return n.RG;if(i===M0)return n.RG_INTEGER;if(i===S0)return n.RGBA_INTEGER;if(i===tu||i===nu||i===iu||i===ru)if(a===wt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===tu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===nu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===iu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ru)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===tu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===nu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===iu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ru)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ld||i===Id||i===Dd||i===Nd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ld)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Id)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Dd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Nd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ud||i===Fd||i===Od||i===zd||i===kd||i===Iu||i===Bd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ud||i===Fd)return a===wt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Od)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===zd)return s.COMPRESSED_R11_EAC;if(i===kd)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Iu)return s.COMPRESSED_RG11_EAC;if(i===Bd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Hd||i===Gd||i===Vd||i===Wd||i===Xd||i===Yd||i===$d||i===qd||i===Kd||i===Zd||i===Qd||i===Jd||i===jd||i===ep)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Hd)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Gd)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Vd)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Wd)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xd)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Yd)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$d)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===qd)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Kd)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Zd)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Qd)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Jd)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===jd)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ep)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===tp||i===np||i===ip)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===tp)return a===wt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===np)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ip)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===rp||i===sp||i===Du||i===ap)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===rp)return s.COMPRESSED_RED_RGTC1_EXT;if(i===sp)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Du)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ap)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ka?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const SA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wA=`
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

}`;class EA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new px(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new fn({vertexShader:SA,fragmentShader:wA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ot(new vn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class TA extends Hs{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,p=null,g=null;const w=typeof XRWebGLBinding<"u",M=new EA,u={},_=t.getContextAttributes();let y=null,x=null;const m=[],E=[],v=new Xe;let S=null,R=null;const A=new ui;A.viewport=new Wt;const I=new ui;I.viewport=new Wt;const C=[A,I],z=new Uw;let F=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let Y=m[J];return Y===void 0&&(Y=new Qh,m[J]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(J){let Y=m[J];return Y===void 0&&(Y=new Qh,m[J]=Y),Y.getGripSpace()},this.getHand=function(J){let Y=m[J];return Y===void 0&&(Y=new Qh,m[J]=Y),Y.getHandSpace()};function V(J){const Y=E.indexOf(J.inputSource);if(Y===-1)return;const L=m[Y];L!==void 0&&(L.update(J.inputSource,J.frame,c||a),L.dispatchEvent({type:J.type,data:J.inputSource}))}function D(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",D),r.removeEventListener("inputsourceschange",H);for(let J=0;J<m.length;J++){const Y=E[J];Y!==null&&(E[J]=null,m[J].disconnect(Y))}F=null,$=null,M.reset();for(const J in u)delete u[J];if(e.setRenderTarget(y),p=null,d=null,f=null,r=null,x=null,we.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(v.width,v.height,!1),R!==null){const J=R.camera;J.fov=R.fov,J.zoom=R.zoom,J.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&w&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",D),r.addEventListener("inputsourceschange",H),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(v),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let L=null,ee=null,ae=null;_.depth&&(ae=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,L=_.stencil?Jr:cs,ee=_.stencil?Ka:or);const Ae={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(Ae),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new $n(d.textureWidth,d.textureHeight,{format:rr,type:fi,depthTexture:new Ja(d.textureWidth,d.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,L),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const L={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,L),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new $n(p.framebufferWidth,p.framebufferHeight,{format:rr,type:fi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),we.setContext(r),we.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function H(J){for(let Y=0;Y<J.removed.length;Y++){const L=J.removed[Y],ee=E.indexOf(L);ee>=0&&(E[ee]=null,m[ee].disconnect(L))}for(let Y=0;Y<J.added.length;Y++){const L=J.added[Y];let ee=E.indexOf(L);if(ee===-1){for(let Ae=0;Ae<m.length;Ae++)if(Ae>=E.length){E.push(L),ee=Ae;break}else if(E[Ae]===null){E[Ae]=L,ee=Ae;break}if(ee===-1)break}const ae=m[ee];ae&&ae.connect(L)}}function B(J,Y){Y===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(Y.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let Y=J.near,L=J.far;M.texture!==null&&(M.depthNear>0&&(Y=M.depthNear),M.depthFar>0&&(L=M.depthFar)),z.near=I.near=A.near=Y,z.far=I.far=A.far=L,(F!==z.near||$!==z.far)&&(r.updateRenderState({depthNear:z.near,depthFar:z.far}),F=z.near,$=z.far),z.layers.mask=J.layers.mask|6,A.layers.mask=z.layers.mask&-5,I.layers.mask=z.layers.mask&-3;const ee=J.parent,ae=z.cameras;B(z,ee);for(let Ae=0;Ae<ae.length;Ae++)B(ae[Ae],ee);z.projectionMatrix.copy(A.projectionMatrix),z.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&J.isPerspectiveCamera&&(R={camera:J,fov:J.fov,zoom:J.zoom}),K(J,z,ee)};function K(J,Y,L){L===null?J.matrix.copy(Y.matrixWorld):(J.matrix.copy(L.matrixWorld),J.matrix.invert(),J.matrix.multiply(Y.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(Y.projectionMatrix),J.projectionMatrixInverse.copy(Y.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=op*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(z)},this.getCameraTexture=function(J){return u[J]};let te=null;function ve(J,Y){if(h=Y.getViewerPose(c||a),g=Y,h!==null){const L=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let ee=!1;L.length!==z.cameras.length&&(z.cameras.length=0,ee=!0);for(let O=0;O<L.length;O++){const he=L[O];let ge=null;if(p!==null)ge=p.getViewport(he);else{const Ie=f.getViewSubImage(d,he);ge=Ie.viewport,O===0&&(e.setRenderTargetTextures(x,Ie.colorTexture,Ie.depthStencilTexture),e.setRenderTarget(x))}let ye=C[O];ye===void 0&&(ye=new ui,ye.layers.enable(O),ye.viewport=new Wt,C[O]=ye),ye.matrix.fromArray(he.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(he.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(ge.x,ge.y,ge.width,ge.height),O===0&&(z.matrix.copy(ye.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),ee===!0&&z.cameras.push(ye)}const ae=r.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&w){f=i.getBinding();const O=f.getDepthInformation(L[0]);O&&O.isValid&&O.texture&&M.init(O,r.renderState)}if(ae&&ae.includes("camera-access")&&w){e.state.unbindTexture(),f=i.getBinding();for(let O=0;O<L.length;O++){const he=L[O].camera;if(he){let ge=u[he];ge||(ge=new px,u[he]=ge);const ye=f.getCameraImage(he);ge.sourceTexture=ye}}}}for(let L=0;L<m.length;L++){const ee=E[L],ae=m[L];ee!==null&&ae!==void 0&&ae.update(ee,Y,c||a)}te&&te(J,Y),Y.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Y}),g=null}const we=new yx;we.setAnimationLoop(ve),this.setAnimationLoop=function(J){te=J},this.dispose=function(){}}}const bA=new yt,Px=new Je;Px.set(-1,0,0,0,1,0,0,0,1);function AA(n,e){function t(M,u){M.matrixAutoUpdate===!0&&M.updateMatrix(),u.value.copy(M.matrix)}function i(M,u){u.color.getRGB(M.fogColor.value,mx(n)),u.isFog?(M.fogNear.value=u.near,M.fogFar.value=u.far):u.isFogExp2&&(M.fogDensity.value=u.density)}function r(M,u,_,y,x){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?s(M,u):u.isMeshLambertMaterial?(s(M,u),u.envMap&&(M.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(s(M,u),f(M,u)):u.isMeshPhongMaterial?(s(M,u),h(M,u),u.envMap&&(M.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(s(M,u),d(M,u),u.isMeshPhysicalMaterial&&p(M,u,x)):u.isMeshMatcapMaterial?(s(M,u),g(M,u)):u.isMeshDepthMaterial?s(M,u):u.isMeshDistanceMaterial?(s(M,u),w(M,u)):u.isMeshNormalMaterial?s(M,u):u.isLineBasicMaterial?(a(M,u),u.isLineDashedMaterial&&o(M,u)):u.isPointsMaterial?l(M,u,_,y):u.isSpriteMaterial?c(M,u):u.isShadowMaterial?(M.color.value.copy(u.color),M.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(M,u){M.opacity.value=u.opacity,u.color&&M.diffuse.value.copy(u.color),u.emissive&&M.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(M.map.value=u.map,t(u.map,M.mapTransform)),u.alphaMap&&(M.alphaMap.value=u.alphaMap,t(u.alphaMap,M.alphaMapTransform)),u.bumpMap&&(M.bumpMap.value=u.bumpMap,t(u.bumpMap,M.bumpMapTransform),M.bumpScale.value=u.bumpScale,u.side===Nn&&(M.bumpScale.value*=-1)),u.normalMap&&(M.normalMap.value=u.normalMap,t(u.normalMap,M.normalMapTransform),M.normalScale.value.copy(u.normalScale),u.side===Nn&&M.normalScale.value.negate()),u.displacementMap&&(M.displacementMap.value=u.displacementMap,t(u.displacementMap,M.displacementMapTransform),M.displacementScale.value=u.displacementScale,M.displacementBias.value=u.displacementBias),u.emissiveMap&&(M.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,M.emissiveMapTransform)),u.specularMap&&(M.specularMap.value=u.specularMap,t(u.specularMap,M.specularMapTransform)),u.alphaTest>0&&(M.alphaTest.value=u.alphaTest);const _=e.get(u),y=_.envMap,x=_.envMapRotation;y&&(M.envMap.value=y,M.envMapRotation.value.setFromMatrix4(bA.makeRotationFromEuler(x)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&M.envMapRotation.value.premultiply(Px),M.reflectivity.value=u.reflectivity,M.ior.value=u.ior,M.refractionRatio.value=u.refractionRatio),u.lightMap&&(M.lightMap.value=u.lightMap,M.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,M.lightMapTransform)),u.aoMap&&(M.aoMap.value=u.aoMap,M.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,M.aoMapTransform))}function a(M,u){M.diffuse.value.copy(u.color),M.opacity.value=u.opacity,u.map&&(M.map.value=u.map,t(u.map,M.mapTransform))}function o(M,u){M.dashSize.value=u.dashSize,M.totalSize.value=u.dashSize+u.gapSize,M.scale.value=u.scale}function l(M,u,_,y){M.diffuse.value.copy(u.color),M.opacity.value=u.opacity,M.size.value=u.size*_,M.scale.value=y*.5,u.map&&(M.map.value=u.map,t(u.map,M.uvTransform)),u.alphaMap&&(M.alphaMap.value=u.alphaMap,t(u.alphaMap,M.alphaMapTransform)),u.alphaTest>0&&(M.alphaTest.value=u.alphaTest)}function c(M,u){M.diffuse.value.copy(u.color),M.opacity.value=u.opacity,M.rotation.value=u.rotation,u.map&&(M.map.value=u.map,t(u.map,M.mapTransform)),u.alphaMap&&(M.alphaMap.value=u.alphaMap,t(u.alphaMap,M.alphaMapTransform)),u.alphaTest>0&&(M.alphaTest.value=u.alphaTest)}function h(M,u){M.specular.value.copy(u.specular),M.shininess.value=Math.max(u.shininess,1e-4)}function f(M,u){u.gradientMap&&(M.gradientMap.value=u.gradientMap)}function d(M,u){M.metalness.value=u.metalness,u.metalnessMap&&(M.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,M.metalnessMapTransform)),M.roughness.value=u.roughness,u.roughnessMap&&(M.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,M.roughnessMapTransform)),u.envMap&&(M.envMapIntensity.value=u.envMapIntensity)}function p(M,u,_){M.ior.value=u.ior,u.diffuseRoughness>0&&(M.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(M.diffuseRoughnessMap.value=u.diffuseRoughnessMap,t(u.diffuseRoughnessMap,M.diffuseRoughnessMapTransform))),u.sheen>0&&(M.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),M.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(M.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,M.sheenColorMapTransform)),u.sheenRoughnessMap&&(M.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,M.sheenRoughnessMapTransform))),u.clearcoat>0&&(M.clearcoat.value=u.clearcoat,M.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(M.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,M.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(M.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Nn&&M.clearcoatNormalScale.value.negate())),u.dispersion>0&&(M.dispersion.value=u.dispersion),u.retroreflectivity>0&&(M.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(M.iridescence.value=u.iridescence,M.iridescenceIOR.value=u.iridescenceIOR,M.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,M.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(M.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,M.iridescenceMapTransform)),u.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),u.transmission>0&&(M.transmission.value=u.transmission,M.transmissionSamplerMap.value=_.texture,M.transmissionSamplerSize.value.set(_.width,_.height),u.transmissionMap&&(M.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,M.transmissionMapTransform)),M.thickness.value=u.thickness,u.thicknessMap&&(M.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=u.attenuationDistance,M.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(M.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(M.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=u.specularIntensity,M.specularColor.value.copy(u.specularColor),u.specularColorMap&&(M.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,M.specularColorMapTransform)),u.specularIntensityMap&&(M.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,M.specularIntensityMapTransform))}function g(M,u){u.matcap&&(M.matcap.value=u.matcap)}function w(M,u){const _=e.get(u).light;M.referencePosition.value.setFromMatrixPosition(_.matrixWorld),M.nearDistance.value=_.shadow.camera.near,M.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function RA(n,e,t,i){let r={},s={};function a(_,y){const x=y.program;i.uniformBlockBinding(_,x,r[_.id])}function o(_,y){let x=r[_.id];x===void 0&&(g(_),x=l(_),r[_.id]=x,_.addEventListener("dispose",M));const m=y.program;i.updateUBOMapping(_,m);const E=e.render.frame;s[_.id]!==E&&(c(_),s[_.id]=E)}function l(_){const y=n.createBuffer(),x=_.__size,m=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,x,m),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function c(_){const y=r[_.id],x=_.uniforms,m=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let E=0,v=x.length;E<v;E++){const S=x[E];if(Array.isArray(S))for(let R=0,A=S.length;R<A;R++)h(S[R],E,R,m);else h(S,E,0,m)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,y,x,m){if(d(_,y,x,m)===!0){const E=_.__offset,v=_.value;if(Array.isArray(v)){let S=0;for(let R=0;R<v.length;R++){const A=v[R],I=w(A,!0);f(A,_.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,_.__data)}}function f(_,y,x){typeof _=="number"||typeof _=="boolean"?y[x]=_:_.isMatrix3?(y[x]=_.elements[0],y[x+1]=_.elements[1],y[x+2]=_.elements[2],y[x+3]=0,y[x+4]=_.elements[3],y[x+5]=_.elements[4],y[x+6]=_.elements[5],y[x+7]=0,y[x+8]=_.elements[6],y[x+9]=_.elements[7],y[x+10]=_.elements[8],y[x+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-x),x):_.toArray(y,x)}function d(_,y,x,m){const E=_.value,v=y+"_"+x;if(Array.isArray(E)){m[v]===void 0&&(m[v]=[]);const S=m[v];let R=!1;for(let A=0;A<E.length;A++)p(E[A],S,A)===!0&&(R=!0);return R}return p(E,m,v)}function p(_,y,x){if(y[x]===void 0)return typeof _=="number"||typeof _=="boolean"?y[x]=_:ArrayBuffer.isView(_)?y[x]=_.slice():y[x]=_.clone(),!0;{const m=y[x];if(typeof _=="number"||typeof _=="boolean"){if(m!==_)return y[x]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(m.equals(_)===!1)return m.copy(_),!0}}return!1}function g(_){const y=_.uniforms;let x=0;const m=16;for(let v=0,S=y.length;v<S;v++){const R=Array.isArray(y[v])?y[v]:[y[v]];for(let A=0,I=R.length;A<I;A++){const C=R[A],z=Array.isArray(C.value)?C.value:[C.value],F=Array.isArray(y[v])||Array.isArray(C.value);let $=x;for(let D=0,H=z.length;D<H;D++){const B=z[D],K=w(B,F),te=x%m,ve=te%K.boundary,we=te+ve;x+=ve,we!==0&&m-we<K.storage&&(x+=m-we),D===0&&($=x),x+=K.storage}const V=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new V((x-$)/Float32Array.BYTES_PER_ELEMENT),C.__offset=$}}const E=x%m;return E>0&&(x+=m-E),_.__size=x,_.__cache={},this}function w(_,y){const x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=16,x.storage=48):_.isMatrix4?(x.boundary=16,x.storage=64):_.isTexture?Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(x.boundary=16,x.storage=_.byteLength):Qe("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function M(_){const y=_.target;y.removeEventListener("dispose",M),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function u(){for(const _ in r)n.deleteBuffer(r[_]);r={},s={}}return{bind:a,update:o,dispose:u}}const CA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let er=null;function PA(){return er===null&&(er=new hx(CA,16,16,zs,Yn),er.name="DFG_LUT",er.minFilter=ei,er.magFilter=ei,er.wrapS=Mr,er.wrapT=Mr,er.generateMipmaps=!1,er.needsUpdate=!0),er}class LA{constructor(e={}){const{canvas:t=YS(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:p=fi}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const w=p,M=new Set([S0,M0,y0]),u=new Set([fi,or,Ml,Ka,v0,_0]),_=new Uint32Array(4),y=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]};let m=null,E=null;const v=[],S=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let I=!1,C=null,z=null,F=null,$=null;this._outputColorSpace=ci;let V=0,D=0,H=null,B=-1,K=null;const te=new Wt,ve=new Wt;let we=null;const J=new qe(0);let Y=0,L=t.width,ee=t.height,ae=1,Ae=null,Oe=null;const O=new Wt(0,0,L,ee),he=new Wt(0,0,L,ee);let ge=!1;const ye=new El,Ie=new A0;let Ge=!1,X=!1;const _e=new yt,xe=new Q,Ce=new Wt,ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let it=!1;function Ze(){return H===null?ae:1}let G=i;function At(b,q){return t.getContext(b,q)}let Ke,ct,Te,et,Ne,$e,P,T,Z,ce,se,me,Ee,oe,ue,Me,k,N,W,fe,de,U,j;try{const b={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${c0}`),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",Re,!1),G===null){const q="webgl2";if(G=At(q,b),G===null)throw At(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}pe()}catch(b){throw t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),xt("WebGLRenderer: "+b.message),b}function pe(){Ke=new NT(G),Ke.init(),de=new MA(G,Ke),ct=new wT(G,Ke,e,de),Te=new xA(G,Ke),ct.reversedDepthBuffer&&d&&Te.buffers.depth.setReversed(!0),z=G.createFramebuffer(),F=G.createFramebuffer(),$=G.createFramebuffer(),et=new OT(G),Ne=new sA,$e=new yA(G,Ke,Te,Ne,ct,de,et),P=new DT(A),T=new kw(G),U=new MT(G,T),Z=new UT(G,T,et,U),ce=new kT(G,Z,T,U,et),N=new zT(G,ct,$e),ue=new ET(Ne),se=new rA(A,P,Ke,ct,U,ue),me=new AA(A,Ne),Ee=new oA,oe=new dA(Ke),k=new yT(A,P,Te,ce,g,l),Me=new _A(A,ce,ct),j=new RA(G,et,ct,Te),W=new ST(G,Ke,et),fe=new FT(G,Ke,et),et.programs=se.programs,A.capabilities=ct,A.extensions=Ke,A.properties=Ne,A.renderLists=Ee,A.shadowMap=Me,A.state=Te,A.info=et}w!==fi&&(R=new HT(w,t.width,t.height,o,r,s));const ne=new TA(A,G);this.xr=ne,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const b=Ke.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Ke.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(b){b!==void 0&&(ae=b,this.setSize(L,ee,!1))},this.getSize=function(b){return b.set(L,ee)},this.setSize=function(b,q,le=!0){if(ne.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}L=b,ee=q,t.width=Math.floor(b*ae),t.height=Math.floor(q*ae),le===!0&&(t.style.width=b+"px",t.style.height=q+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,b,q)},this.getDrawingBufferSize=function(b){return b.set(L*ae,ee*ae).floor()},this.setDrawingBufferSize=function(b,q,le){L=b,ee=q,ae=le,t.width=Math.floor(b*le),t.height=Math.floor(q*le),this.setViewport(0,0,b,q)},this.setEffects=function(b){if(w===fi){xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let q=0;q<b.length;q++)if(b[q].isOutputPass===!0){Qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(te)},this.getViewport=function(b){return b.copy(O)},this.setViewport=function(b,q,le,ie){b.isVector4?O.set(b.x,b.y,b.z,b.w):O.set(b,q,le,ie),Te.viewport(te.copy(O).multiplyScalar(Ze()).round())},this.getScissor=function(b){return b.copy(he)},this.setScissor=function(b,q,le,ie){b.isVector4?he.set(b.x,b.y,b.z,b.w):he.set(b,q,le,ie),Te.scissor(ve.copy(he).multiplyScalar(Ze()).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(b){Te.setScissorTest(ge=b)},this.setOpaqueSort=function(b){Ae=b},this.setTransparentSort=function(b){Oe=b},this.getClearColor=function(b){return b.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(b=!0,q=!0,le=!0){let ie=0;if(b){let re=!1;if(H!==null){const Le=H.texture.format;re=M.has(Le)}if(re){const Le=H.texture.type,He=u.has(Le),Pe=k.getClearColor(),Fe=k.getClearAlpha(),Ye=Pe.r,je=Pe.g,ut=Pe.b;He?(_[0]=Ye,_[1]=je,_[2]=ut,_[3]=Fe,G.clearBufferuiv(G.COLOR,0,_)):(y[0]=Ye,y[1]=je,y[2]=ut,y[3]=Fe,G.clearBufferiv(G.COLOR,0,y))}else ie|=G.COLOR_BUFFER_BIT}q&&(ie|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),le&&(ie|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie!==0&&G.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),C=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),k.dispose(),Ee.dispose(),oe.dispose(),$e.dispose(),Ne.dispose(),P.dispose(),ce.dispose(),Z.dispose(),U.dispose(),j.dispose(),se.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",ur),ne.removeEventListener("sessionend",Qi),Jt.stop()};function Se(b){b.preventDefault(),Ou("WebGLRenderer: Context Lost."),I=!0}function Be(){Ou("WebGLRenderer: Context Restored."),I=!1;const b=et.autoReset,q=Me.enabled,le=Me.autoUpdate,ie=Me.needsUpdate,re=Me.type;pe(),et.autoReset=b,Me.enabled=q,Me.autoUpdate=le,Me.needsUpdate=ie,Me.type=re}function Re(b){xt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function rt(b){const q=b.target;q.removeEventListener("dispose",rt),Ct(q)}function Ct(b){Ot(b),Ne.remove(b)}function Ot(b){const q=Ne.get(b).programs;q!==void 0&&(q.forEach(function(le){se.releaseProgram(le)}),b.isShaderMaterial&&se.releaseShaderCache(b))}this.renderBufferDirect=function(b,q,le,ie,re,Le){q===null&&(q=ze);const He=re.isMesh&&re.matrixWorld.determinantAffine()<0,Pe=Fx(b,q,le,ie,re);Te.setMaterial(ie,He);let Fe=le.index,Ye=1;if(ie.wireframe===!0){if(Fe=Z.getWireframeAttribute(le),Fe===void 0)return;Ye=2}const je=le.drawRange,ut=le.attributes.position;let Ve=je.start*Ye,ht=(je.start+je.count)*Ye;Le!==null&&(Ve=Math.max(Ve,Le.start*Ye),ht=Math.min(ht,(Le.start+Le.count)*Ye)),Fe!==null?(Ve=Math.max(Ve,0),ht=Math.min(ht,Fe.count)):ut!=null&&(Ve=Math.max(Ve,0),ht=Math.min(ht,ut.count));const jt=ht-Ve;if(jt<0||jt===1/0)return;U.setup(re,ie,Pe,le,Fe);let Pt,Rt=W;if(Fe!==null&&(Pt=T.get(Fe),Rt=fe,Rt.setIndex(Pt)),re.isMesh)ie.wireframe===!0?(Te.setLineWidth(ie.wireframeLinewidth*Ze()),Rt.setMode(G.LINES)):Rt.setMode(G.TRIANGLES);else if(re.isLine){let Mn=ie.linewidth;Mn===void 0&&(Mn=1),Te.setLineWidth(Mn*Ze()),re.isLineSegments?Rt.setMode(G.LINES):re.isLineLoop?Rt.setMode(G.LINE_LOOP):Rt.setMode(G.LINE_STRIP)}else re.isPoints?Rt.setMode(G.POINTS):re.isSprite&&Rt.setMode(G.TRIANGLES);if(re.isBatchedMesh)if(Ke.get("WEBGL_multi_draw"))Rt.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{const Mn=re._multiDrawStarts,We=re._multiDrawCounts,zn=re._multiDrawCount,Mt=Fe?T.get(Fe).bytesPerElement:1,ms=Ne.get(ie).currentProgram.getUniforms();for(let Sn=0;Sn<zn;Sn++)ms.setValue(G,"_gl_DrawID",Sn),Rt.render(Mn[Sn]/Mt,We[Sn])}else if(re.isInstancedMesh)Rt.renderInstances(Ve,jt,re.count);else if(le.isInstancedBufferGeometry){const Mn=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,We=Math.min(le.instanceCount,Mn);Rt.renderInstances(Ve,jt,We)}else Rt.render(Ve,jt)};function Qt(b,q,le,ie){C!==null&&b.isNodeMaterial&&C.setObject(ie,b),Ge===!0&&ue.setState(b,le,!1),b.transparent===!0&&b.side===Jn&&b.forceSinglePass===!1?(b.side=Nn,b.needsUpdate=!0,oo(b,q,ie),b.side=Os,b.needsUpdate=!0,oo(b,q,ie),b.side=Jn):oo(b,q,ie)}this.compile=function(b,q,le=null){le===null&&(le=b),C!==null&&C.renderStart(b,q,le),E=oe.get(le),E.init(q),S.push(E),le.traverseVisible(function(re){re.isLight&&re.layers.test(q.layers)&&(E.pushLight(re),re.castShadow&&E.pushShadow(re))}),b!==le&&b.traverseVisible(function(re){re.isLight&&re.layers.test(q.layers)&&(E.pushLight(re),re.castShadow&&E.pushShadow(re))}),E.setupLights(),C!==null&&C.updateLights(E.state.lightsArray),X=this.localClippingEnabled,Ge=ue.init(this.clippingPlanes,X),Ge===!0&&ue.setGlobalState(this.clippingPlanes,q),C!==null&&Me.render(E.state.shadowsArray,le,q);const ie=new Set;return b.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;const Le=re.material;if(Le)if(Array.isArray(Le))for(let He=0;He<Le.length;He++){const Pe=Le[He];Qt(Pe,le,q,re),ie.add(Pe)}else Qt(Le,le,q,re),ie.add(Le)}),E=S.pop(),C!==null&&C.renderEnd(),ie},this.compileAsync=function(b,q,le=null){const ie=this.compile(b,q,le);return new Promise(re=>{function Le(){if(ie.forEach(function(He){const Fe=Ne.get(He).currentProgram;(Fe===void 0||Fe.isReady())&&ie.delete(He)}),ie.size===0){re(b);return}setTimeout(Le,10)}Ke.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let On=null;function ri(b){On&&On(b)}function ur(){Jt.stop()}function Qi(){Jt.start()}const Jt=new yx;Jt.setAnimationLoop(ri),typeof self<"u"&&Jt.setContext(self),this.setAnimationLoop=function(b){On=b,ne.setAnimationLoop(b),b===null?Jt.stop():Jt.start()},ne.addEventListener("sessionstart",ur),ne.addEventListener("sessionend",Qi),this.render=function(b,q){if(q!==void 0&&q.isCamera!==!0){xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;C!==null&&C.renderStart(b,q);const le=ne.enabled===!0&&ne.isPresenting===!0,ie=R!==null&&(H===null||le)&&R.begin(A,H);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(q),q=ne.getCamera()),b.isScene===!0&&b.onBeforeRender(A,b,q,H),E=oe.get(b,S.length),E.init(q),E.state.textureUnits=$e.getTextureUnits(),S.push(E),_e.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?Ie.setFromArrayCamera(q):ye.setFromProjectionMatrix(_e,Wi,q.reversedDepth),X=this.localClippingEnabled,Ge=ue.init(this.clippingPlanes,X),m=Ee.get(b,v.length),m.init(),v.push(m),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){const He=A.xr.getDepthSensingMesh();He!==null&&si(He,q,-1/0,A.sortObjects)}si(b,q,0,A.sortObjects),m.finish(),C!==null&&C.updateLights(E.state.lightsArray),A.sortObjects===!0&&m.sort(Ae,Oe),it=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,it&&k.addToRenderList(m,b),this.info.autoReset===!0&&this.info.reset(),Ge===!0&&ue.beginShadows();const re=E.state.shadowsArray;if(Me.render(re,b,q),Ge===!0&&ue.endShadows(),(ie&&R.hasRenderPass())===!1){const He=m.opaque,Pe=m.transmissive;if(E.setupLights(),q.isArrayCamera){const Fe=q.cameras;if(Pe.length>0)for(let Ye=0,je=Fe.length;Ye<je;Ye++){const ut=Fe[Ye];Mi(He,Pe,b,ut)}it&&k.render(b);for(let Ye=0,je=Fe.length;Ye<je;Ye++){const ut=Fe[Ye];Ii(m,b,ut,ut.viewport)}}else Pe.length>0&&Mi(He,Pe,b,q),it&&k.render(b),Ii(m,b,q)}H!==null&&D===0&&($e.updateMultisampleRenderTarget(H),$e.updateRenderTargetMipmap(H)),ie&&R.end(A),b.isScene===!0&&b.onAfterRender(A,b,q),U.resetDefaultState(),B=-1,K=null,S.pop(),S.length>0?(E=S[S.length-1],$e.setTextureUnits(E.state.textureUnits),Ge===!0&&ue.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?m=v[v.length-1]:m=null,C!==null&&C.renderEnd()};function si(b,q,le,ie){if(b.visible===!1)return;if(b.layers.test(q.layers)){if(b.isGroup)le=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(q);else if(b.isLight)E.pushLight(b),b.castShadow&&E.pushShadow(b);else if(b.isSprite){const He=q.isArrayCamera?Ie:ye;if(!b.frustumCulled||b.intersectsFrustum(He)){ie&&Ce.setFromMatrixPosition(b.matrixWorld).applyMatrix4(_e);const Pe=ce.update(b),Fe=b.material;Fe.visible&&m.push(b,Pe,Fe,le,Ce.z,null,q)}}else if(b.isMesh||b.isLine||b.isPoints){const He=q.isArrayCamera?Ie:ye;if(!b.frustumCulled||b.intersectsFrustum(He)){const Pe=ce.update(b),Fe=b.material;if(ie&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ce.copy(b.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Ce.copy(Pe.boundingSphere.center)),Ce.applyMatrix4(b.matrixWorld).applyMatrix4(_e)),Array.isArray(Fe)){const Ye=Pe.groups;for(let je=0,ut=Ye.length;je<ut;je++){const Ve=Ye[je],ht=Fe[Ve.materialIndex];ht&&ht.visible&&m.push(b,Pe,ht,le,Ce.z,Ve,q)}}else Fe.visible&&m.push(b,Pe,Fe,le,Ce.z,null,q)}}}const Le=b.children;for(let He=0,Pe=Le.length;He<Pe;He++)si(Le[He],q,le,ie)}function Ii(b,q,le,ie){const{opaque:re,transmissive:Le,transparent:He}=b;E.setupLightsView(le),Ge===!0&&ue.setGlobalState(A.clippingPlanes,le),ie&&Te.viewport(te.copy(ie)),re.length>0&&Di(re,q,le),Le.length>0&&Di(Le,q,le),He.length>0&&Di(He,q,le),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Mi(b,q,le,ie){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[ie.id]===void 0){const Ve=Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[ie.id]=new $n(1,1,{generateMipmaps:!0,type:Ve?Yn:fi,minFilter:Qr,samples:Math.max(4,ct.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}const Le=E.state.transmissionRenderTarget[ie.id],He=ie.viewport||te;Le.setSize(He.z*A.transmissionResolutionScale,He.w*A.transmissionResolutionScale);const Pe=A.getRenderTarget(),Fe=A.getActiveCubeFace(),Ye=A.getActiveMipmapLevel();A.setRenderTarget(Le),A.getClearColor(J),Y=A.getClearAlpha(),Y<1&&A.setClearColor(16777215,.5),A.clear(),it&&k.render(le);const je=A.toneMapping;A.toneMapping=wr;const ut=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),E.setupLightsView(ie),Ge===!0&&ue.setGlobalState(A.clippingPlanes,ie),Di(b,le,ie),$e.updateMultisampleRenderTarget(Le),$e.updateRenderTargetMipmap(Le),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let ht=0,jt=q.length;ht<jt;ht++){const Pt=q[ht],{object:Rt,geometry:Mn,material:We,group:zn}=Pt;if(We.side===Jn&&Rt.layers.test(ie.layers)){const Mt=We.side;We.side=Nn,We.needsUpdate=!0,z0(Rt,le,ie,Mn,We,zn),We.side=Mt,We.needsUpdate=!0,Ve=!0}}Ve===!0&&($e.updateMultisampleRenderTarget(Le),$e.updateRenderTargetMipmap(Le))}A.setRenderTarget(Pe,Fe,Ye),A.setClearColor(J,Y),ut!==void 0&&(ie.viewport=ut),A.toneMapping=je}function Di(b,q,le){const ie=q.isScene===!0?q.overrideMaterial:null;for(let re=0,Le=b.length;re<Le;re++){const He=b[re],{object:Pe,geometry:Fe,group:Ye}=He;let je=He.material;je.allowOverride===!0&&ie!==null&&(je=ie),Pe.layers.test(le.layers)&&z0(Pe,q,le,Fe,je,Ye)}}function z0(b,q,le,ie,re,Le){C!==null&&re.isNodeMaterial&&C.setObject(b,re),b.onBeforeRender(A,q,le,ie,re,Le),b.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),re.onBeforeRender(A,q,le,ie,b,Le),re.transparent===!0&&re.side===Jn&&re.forceSinglePass===!1?(re.side=Nn,re.needsUpdate=!0,A.renderBufferDirect(le,q,ie,re,b,Le),re.side=Os,re.needsUpdate=!0,A.renderBufferDirect(le,q,ie,re,b,Le),re.side=Jn):A.renderBufferDirect(le,q,ie,re,b,Le),b.onAfterRender(A,q,le,ie,re,Le)}function k0(b){let q=0;for(const le of b)le.texture!==null&&q++;return q}function oo(b,q,le){q.isScene!==!0&&(q=ze);const ie=Ne.get(b),re=E.state.lights,Le=E.state.shadowsArray,He=re.state.version,Pe=se.getParameters(b,re.state,Le,q,le,E.state.lightProbeGridArray),Fe=se.getProgramCacheKey(Pe);let Ye=ie.programs;ie.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?q.environment:null,ie.fog=q.fog;const je=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;ie.envMap=P.get(b.envMap||ie.environment,je),ie.envMapRotation=ie.environment!==null&&b.envMap===null?q.environmentRotation:b.envMapRotation,Ye===void 0&&(b.addEventListener("dispose",rt),Ye=new Map,ie.programs=Ye,ie.programVariants=new Map);let ut=Ye.get(Fe);if(ut!==void 0){if(ie.currentProgram===ut&&ie.lightsStateVersion===He)return H0(b,Pe),ut}else Pe.uniforms=se.getUniforms(b),C!==null&&b.isNodeMaterial&&C.build(b,le,Pe),b.onBeforeCompile(Pe,A),ut=se.acquireProgram(Pe,Fe),Ye.set(Fe,ut),ie.uniforms=Pe.uniforms;const Ve=ie.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ve.clippingPlanes=ue.uniform),H0(b,Pe),ie.needsLights=zx(b),ie.lightsStateVersion=He,ie.needsLights&&(Ve.ambientLightColor.value=re.state.ambient,Ve.lightProbe.value=re.state.probe,Ve.sunLights.value=re.state.sun,Ve.sunLightShadows.value=re.state.sunShadow,Ve.directionalLights.value=re.state.directional,Ve.directionalLightShadows.value=re.state.directionalShadow,Ve.spotLights.value=re.state.spot,Ve.spotLightShadows.value=re.state.spotShadow,Ve.rectAreaLights.value=re.state.rectArea,Ve.ltc_1.value=re.state.rectAreaLTC1,Ve.ltc_2.value=re.state.rectAreaLTC2,Ve.pointLights.value=re.state.point,Ve.pointLightShadows.value=re.state.pointShadow,Ve.hemisphereLights.value=re.state.hemi,Ve.sunShadowMatrix.value=re.state.sunShadowMatrix,Ve.sunShadowCascade.value=re.state.sunShadowCascade,Ve.directionalShadowMatrix.value=re.state.directionalShadowMatrix,Ve.spotLightMatrix.value=re.state.spotLightMatrix,Ve.spotLightMap.value=re.state.spotLightMap,Ve.pointShadowMatrix.value=re.state.pointShadowMatrix),ie.numLightProbeGrids=k0(E.state.lightProbeGridArray),ie.currentProgram=ut,ie.uniformsList=null,ut}function Ux(b,q,le,ie,re){const Le=Ne.get(b),He=Le.currentProgram.id+","+ie+","+re;let Pe=Le.programVariants.get(He);return Pe===void 0?(Pe=oo(b,q,le),Le.programVariants.set(He,Pe)):(Le.currentProgram=Pe,Le.uniformsList=null,Le.outputColorSpace=ie,Le.toneMapping=re),Pe}function B0(b){if(b.uniformsList===null){const q=b.currentProgram.getUniforms();b.uniformsList=au.seqWithValue(q.seq,b.uniforms)}return b.uniformsList}function H0(b,q){const le=Ne.get(b);le.outputColorSpace=q.outputColorSpace,le.batching=q.batching,le.batchingColor=q.batchingColor,le.instancing=q.instancing,le.instancingColor=q.instancingColor,le.instancingMorph=q.instancingMorph,le.skinning=q.skinning,le.morphTargets=q.morphTargets,le.morphNormals=q.morphNormals,le.morphColors=q.morphColors,le.morphTargetsCount=q.morphTargetsCount,le.numClippingPlanes=q.numClippingPlanes,le.numIntersection=q.numClipIntersection,le.vertexAlphas=q.vertexAlphas,le.vertexTangents=q.vertexTangents,le.toneMapping=q.toneMapping}function Fx(b,q,le,ie,re){q.isScene!==!0&&(q=ze),$e.resetTextureUnits();const Le=q.fog,He=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial?q.environment:null,Pe=H===null?A.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:dt.workingColorSpace,Fe=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial&&!ie.envMap||ie.isMeshPhongMaterial&&!ie.envMap,Ye=P.get(ie.envMap||He,Fe),je=ie.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,ut=!!le.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),Ve=!!le.morphAttributes.position,ht=!!le.morphAttributes.normal,jt=!!le.morphAttributes.color;let Pt=wr;ie.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Pt=A.toneMapping);const Rt=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,Mn=Rt!==void 0?Rt.length:0,We=Ne.get(ie),zn=E.state.lights;if(Ge===!0&&(X===!0||b!==K)){const Ht=b===K&&ie.id===B;ue.setState(ie,b,Ht)}let Mt=!1,ms=!1;ie.version===We.__version?We.needsLights&&We.lightsStateVersion!==zn.state.version||re.isBatchedMesh&&We.batching===!1||!re.isBatchedMesh&&We.batching===!0||re.isBatchedMesh&&We.batchingColor===!0&&re._colorsTexture===null||re.isBatchedMesh&&We.batchingColor===!1&&re._colorsTexture!==null||re.isInstancedMesh&&We.instancing===!1||!re.isInstancedMesh&&We.instancing===!0||re.isSkinnedMesh&&We.skinning===!1||!re.isSkinnedMesh&&We.skinning===!0||re.isInstancedMesh&&We.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&We.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&We.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&We.instancingMorph===!1&&re.morphTexture!==null||We.envMap!==Ye||ie.fog===!0&&We.fog!==Le||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==ue.numPlanes||We.numIntersection!==ue.numIntersection)||We.vertexAlphas!==je||We.vertexTangents!==ut||We.morphTargets!==Ve||We.morphNormals!==ht||We.morphColors!==jt||We.morphTargetsCount!==Mn||We.numLightProbeGrids!==k0(E.state.lightProbeGridArray)?Mt=!0:(We.outputColorSpace!==Pe||We.toneMapping!==Pt)&&(ms=!0):(Mt=!0,We.__version=ie.version);let Sn=We.currentProgram;(Mt===!0||ms===!0)&&(Sn=ms===!0?Ux(ie,q,re,Pe,Pt):oo(ie,q,re),C&&ie.isNodeMaterial&&C.onUpdateProgram(ie,Sn,We));let Fl=!1,Dr=!1,gs=!1;const mt=Sn.getUniforms(),pn=We.uniforms;if(Te.useProgram(Sn.program)&&(Fl=!0,Dr=!0,gs=!0),ie.id!==B&&(B=ie.id,Dr=!0),Fl||K!==b){Te.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),mt.setValue(G,"projectionMatrix",b.projectionMatrix),mt.setValue(G,"viewMatrix",b.matrixWorldInverse);const cn=mt.map.cameraPosition;cn!==void 0&&cn.setValue(G,xe.setFromMatrixPosition(b.matrixWorld)),ct.logarithmicDepthBuffer&&mt.setValue(G,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&mt.setValue(G,"isOrthographic",b.isOrthographicCamera===!0),K!==b&&(K=b,Dr=!0,gs=!0)}if(We.needsLights&&(zn.state.sunShadowMap.length>0&&mt.setValue(G,"sunShadowMap",zn.state.sunShadowMap,$e),zn.state.directionalShadowMap.length>0&&mt.setValue(G,"directionalShadowMap",zn.state.directionalShadowMap,$e),zn.state.spotShadowMap.length>0&&mt.setValue(G,"spotShadowMap",zn.state.spotShadowMap,$e),zn.state.pointShadowMap.length>0&&mt.setValue(G,"pointShadowMap",zn.state.pointShadowMap,$e)),re.isSkinnedMesh){mt.setOptional(G,re,"bindMatrix"),mt.setOptional(G,re,"bindMatrixInverse");const Ht=re.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),mt.setValue(G,"boneTexture",Ht.boneTexture,$e))}re.isBatchedMesh&&(mt.setOptional(G,re,"batchingTexture"),mt.setValue(G,"batchingTexture",re._matricesTexture,$e),mt.setOptional(G,re,"batchingIdTexture"),mt.setValue(G,"batchingIdTexture",re._indirectTexture,$e),mt.setOptional(G,re,"batchingColorTexture"),re._colorsTexture!==null&&mt.setValue(G,"batchingColorTexture",re._colorsTexture,$e));const Ni=le.morphAttributes;if((Ni.position!==void 0||Ni.normal!==void 0||Ni.color!==void 0)&&N.update(re,le,Sn),(Dr||We.receiveShadow!==re.receiveShadow)&&(We.receiveShadow=re.receiveShadow,mt.setValue(G,"receiveShadow",re.receiveShadow)),(ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial)&&ie.envMap===null&&q.environment!==null&&(pn.envMapIntensity.value=q.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=PA()),Dr){if(mt.setValue(G,"toneMappingExposure",A.toneMappingExposure),We.needsLights&&Ox(pn,gs),Le&&ie.fog===!0&&me.refreshFogUniforms(pn,Le),me.refreshMaterialUniforms(pn,ie,ae,ee,E.state.transmissionRenderTarget[b.id]),We.needsLights&&We.numLightProbeGrids>0){const Ht=x;let cn=0;for(const hr of E.state.lightProbeGridArray)hr.texture!==null&&(Ht.textures[cn]=hr.texture,Ht.min[cn]=hr.boundingBox.min,Ht.max[cn]=hr.boundingBox.max,Ht.resolution[cn]=hr.resolution,cn++);for(const hr in Ht)Ht[hr].length=cn;pn.probesSH.value=Ht.textures,pn.probesMin.value=Ht.min,pn.probesMax.value=Ht.max,pn.probesResolution.value=Ht.resolution}au.upload(G,B0(We),pn,$e)}if(ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(au.upload(G,B0(We),pn,$e),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&mt.setValue(G,"center",re.center),mt.setValue(G,"modelViewMatrix",re.modelViewMatrix),mt.setValue(G,"normalMatrix",re.normalMatrix),mt.setValue(G,"modelMatrix",re.matrixWorld),ie.uniformsGroups!==void 0){const Ht=ie.uniformsGroups;for(let cn=0,hr=Ht.length;cn<hr;cn++){const V0=Ht[cn];j.update(V0,Sn),j.bind(V0,Sn)}}return Sn}function Ox(b,q){b.ambientLightColor.needsUpdate=q,b.lightProbe.needsUpdate=q,b.sunLights.needsUpdate=q,b.sunLightShadows.needsUpdate=q,b.directionalLights.needsUpdate=q,b.directionalLightShadows.needsUpdate=q,b.pointLights.needsUpdate=q,b.pointLightShadows.needsUpdate=q,b.spotLights.needsUpdate=q,b.spotLightShadows.needsUpdate=q,b.rectAreaLights.needsUpdate=q,b.hemisphereLights.needsUpdate=q}function zx(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(b,q,le){const ie=Ne.get(b);ie.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),Ne.get(b.texture).__webglTexture=q,Ne.get(b.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:le,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,q){const le=Ne.get(b);le.__webglFramebuffer=q,le.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(b,q=0,le=0){H=b,V=q,D=le;let ie=null,re=!1,Le=!1;if(b){const Pe=Ne.get(b);if(Pe.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(G.FRAMEBUFFER,Pe.__webglFramebuffer),te.copy(b.viewport),ve.copy(b.scissor),we=b.scissorTest,Te.viewport(te),Te.scissor(ve),Te.setScissorTest(we),B=-1;return}else if(Pe.__webglFramebuffer===void 0)$e.setupRenderTarget(b);else if(Pe.__hasExternalTextures)$e.rebindTextures(b,Ne.get(b.texture).__webglTexture,Ne.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const je=b.depthTexture;if(Pe.__boundDepthTexture!==je){if(je!==null&&Ne.has(je)&&(b.width!==je.image.width||b.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(b)}}const Fe=b.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Le=!0);const Ye=Ne.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ye[q])?ie=Ye[q][le]:ie=Ye[q],re=!0):b.samples>0&&$e.useMultisampledRTT(b)===!1?ie=Ne.get(b).__webglMultisampledFramebuffer:Array.isArray(Ye)?ie=Ye[le]:ie=Ye,te.copy(b.viewport),ve.copy(b.scissor),we=b.scissorTest}else te.copy(O).multiplyScalar(ae).floor(),ve.copy(he).multiplyScalar(ae).floor(),we=ge;if(le!==0&&(ie=z),Te.bindFramebuffer(G.FRAMEBUFFER,ie)&&Te.drawBuffers(b,ie),Te.viewport(te),Te.scissor(ve),Te.setScissorTest(we),re){const Pe=Ne.get(b.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+q,Pe.__webglTexture,le)}else if(Le){const Pe=q;for(let Fe=0;Fe<b.textures.length;Fe++){const Ye=Ne.get(b.textures[Fe]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Fe,Ye.__webglTexture,le,Pe)}}else if(b!==null&&le!==0){const Pe=Ne.get(b.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Pe.__webglTexture,le)}B=-1};function G0(b){const q=Ne.get(b);return(q.__readFormat!==b.format||q.__readType!==b.type)&&(q.__readFormat=b.format,q.__readType=b.type,q.__formatReadable=ct.textureFormatReadable(b.format),q.__typeReadable=ct.textureTypeReadable(b.type)),q}this.readRenderTargetPixels=function(b,q,le,ie,re,Le,He,Pe=0){if(!(b&&b.isWebGLRenderTarget)){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Ne.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&He!==void 0&&(Fe=Fe[He],Array.isArray(Fe)&&(Fe=Fe[0])),Fe){Te.bindFramebuffer(G.FRAMEBUFFER,Fe);try{const Ye=b.textures[Pe],je=Ye.format,ut=Ye.type;b.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Pe);const Ve=G0(Ye);if(Ve.__formatReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ve.__typeReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=b.width-ie&&le>=0&&le<=b.height-re&&G.readPixels(q,le,ie,re,de.convert(je),de.convert(ut),Le)}finally{const Ye=H!==null?Ne.get(H).__webglFramebuffer:null;Te.bindFramebuffer(G.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(b,q,le,ie,re,Le,He,Pe=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Ne.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&He!==void 0&&(Fe=Fe[He],Array.isArray(Fe)&&(Fe=Fe[0])),Fe)if(q>=0&&q<=b.width-ie&&le>=0&&le<=b.height-re){Te.bindFramebuffer(G.FRAMEBUFFER,Fe);const Ye=b.textures[Pe],je=Ye.format,ut=Ye.type;b.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Pe);const Ve=G0(Ye);if(Ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ht=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,ht),G.bufferData(G.PIXEL_PACK_BUFFER,Le.byteLength,G.STREAM_READ),G.readPixels(q,le,ie,re,de.convert(je),de.convert(ut),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);const jt=H!==null?Ne.get(H).__webglFramebuffer:null;Te.bindFramebuffer(G.FRAMEBUFFER,jt);const Pt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await $S(G,Pt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,ht),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Le),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(ht),G.deleteSync(Pt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,q=null,le=0){const ie=Math.pow(2,-le),re=Math.floor(b.image.width*ie),Le=Math.floor(b.image.height*ie),He=q!==null?q.x:0,Pe=q!==null?q.y:0;$e.setTexture2D(b,0),G.copyTexSubImage2D(G.TEXTURE_2D,le,0,0,He,Pe,re,Le),Te.unbindTexture()},this.copyTextureToTexture=function(b,q,le=null,ie=null,re=0,Le=0){let He,Pe,Fe,Ye,je,ut,Ve,ht,jt;const Pt=b.isCompressedTexture?b.mipmaps[Le]:b.image;if(le!==null)He=le.max.x-le.min.x,Pe=le.max.y-le.min.y,Fe=le.isBox3?le.max.z-le.min.z:1,Ye=le.min.x,je=le.min.y,ut=le.isBox3?le.min.z:0;else{const mt=Math.pow(2,-re);He=Math.floor(Pt.width*mt),Pe=Math.floor(Pt.height*mt),b.isDataArrayTexture?Fe=Pt.depth:b.isData3DTexture?Fe=Math.floor(Pt.depth*mt):Fe=1,Ye=0,je=0,ut=0}ie!==null?(Ve=ie.x,ht=ie.y,jt=ie.z):(Ve=0,ht=0,jt=0);const Rt=de.convert(q.format),Mn=de.convert(q.type);let We;q.isData3DTexture?($e.setTexture3D(q,0),We=G.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?($e.setTexture2DArray(q,0),We=G.TEXTURE_2D_ARRAY):($e.setTexture2D(q,0),We=G.TEXTURE_2D),Te.activeTexture(G.TEXTURE0),Te.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,q.flipY),Te.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Te.pixelStorei(G.UNPACK_ALIGNMENT,q.unpackAlignment);const zn=Te.getParameter(G.UNPACK_ROW_LENGTH),Mt=Te.getParameter(G.UNPACK_IMAGE_HEIGHT),ms=Te.getParameter(G.UNPACK_SKIP_PIXELS),Sn=Te.getParameter(G.UNPACK_SKIP_ROWS),Fl=Te.getParameter(G.UNPACK_SKIP_IMAGES);Te.pixelStorei(G.UNPACK_ROW_LENGTH,Pt.width),Te.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Pt.height),Te.pixelStorei(G.UNPACK_SKIP_PIXELS,Ye),Te.pixelStorei(G.UNPACK_SKIP_ROWS,je),Te.pixelStorei(G.UNPACK_SKIP_IMAGES,ut);const Dr=b.isDataArrayTexture||b.isData3DTexture,gs=q.isDataArrayTexture||q.isData3DTexture;if(b.isDepthTexture){const mt=Ne.get(b),pn=Ne.get(q),Ni=Ne.get(mt.__renderTarget),Ht=Ne.get(pn.__renderTarget);Te.bindFramebuffer(G.READ_FRAMEBUFFER,Ni.__webglFramebuffer),Te.bindFramebuffer(G.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let cn=0;cn<Fe;cn++)Dr&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ne.get(b).__webglTexture,re,ut+cn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ne.get(q).__webglTexture,Le,jt+cn)),G.blitFramebuffer(Ye,je,Ye+He,je+Pe,Ve,ht,Ve+He,ht+Pe,G.DEPTH_BUFFER_BIT,G.NEAREST);Te.bindFramebuffer(G.READ_FRAMEBUFFER,null),Te.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(re!==0||b.isRenderTargetTexture||Ne.has(b)){const mt=Ne.get(b),pn=Ne.get(q);Te.bindFramebuffer(G.READ_FRAMEBUFFER,F),Te.bindFramebuffer(G.DRAW_FRAMEBUFFER,$);for(let Ni=0;Ni<Fe;Ni++)Dr?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,mt.__webglTexture,re,ut+Ni):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,mt.__webglTexture,re),gs?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,pn.__webglTexture,Le,jt+Ni):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,pn.__webglTexture,Le),re!==0?G.blitFramebuffer(Ye,je,Ye+He,je+Pe,Ve,ht,Ve+He,ht+Pe,G.COLOR_BUFFER_BIT,G.NEAREST):gs?G.copyTexSubImage3D(We,Le,Ve,ht,jt+Ni,Ye,je,He,Pe):G.copyTexSubImage2D(We,Le,Ve,ht,Ye,je,He,Pe);Te.bindFramebuffer(G.READ_FRAMEBUFFER,null),Te.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else gs?b.isDataTexture||b.isData3DTexture?G.texSubImage3D(We,Le,Ve,ht,jt,He,Pe,Fe,Rt,Mn,Pt.data):q.isCompressedArrayTexture?G.compressedTexSubImage3D(We,Le,Ve,ht,jt,He,Pe,Fe,Rt,Pt.data):G.texSubImage3D(We,Le,Ve,ht,jt,He,Pe,Fe,Rt,Mn,Pt):b.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Le,Ve,ht,He,Pe,Rt,Mn,Pt.data):b.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Le,Ve,ht,Pt.width,Pt.height,Rt,Pt.data):G.texSubImage2D(G.TEXTURE_2D,Le,Ve,ht,He,Pe,Rt,Mn,Pt);Te.pixelStorei(G.UNPACK_ROW_LENGTH,zn),Te.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Mt),Te.pixelStorei(G.UNPACK_SKIP_PIXELS,ms),Te.pixelStorei(G.UNPACK_SKIP_ROWS,Sn),Te.pixelStorei(G.UNPACK_SKIP_IMAGES,Fl),Le===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&G.generateMipmap(We),Te.unbindTexture()},this.initRenderTarget=function(b){Ne.get(b).__webglFramebuffer===void 0&&$e.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?$e.setTextureCube(b,0):b.isData3DTexture?$e.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?$e.setTexture2DArray(b,0):$e.setTexture2D(b,0),Te.unbindTexture()},this.resetState=function(){V=0,D=0,H=null,Te.reset(),U.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}}const ou={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class so{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const IA=new C0(-1,1,1,-1,0,1);class DA extends Bt{constructor(){super(),this.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new nt([0,2,0,0,2,0],2))}}const NA=new DA;class L0{constructor(e){this._mesh=new ot(NA,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,IA)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Lx extends so{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof fn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Tl.clone(e.uniforms),this.material=new fn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new L0(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class av extends so{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class UA extends so{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class FA{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Xe);this._width=i.width,this._height=i.height,t=new $n(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Yn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Lx(ou),this.copyPass.material.blending=Ls,this.timer=new Fw}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}av!==void 0&&(a instanceof av?i=!0:a instanceof UA&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Xe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class OA extends so{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new qe}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}}const zA={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new qe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class eo extends so{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Xe(e.x,e.y):new Xe(256,256),this.clearColor=new qe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new $n(s,a,{type:Yn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const f=new $n(s,a,{type:Yn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new $n(s,a,{type:Yn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),a=Math.round(a/2)}const o=zA;this.highPassUniforms=Tl.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new fn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Xe(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new Q(1,1,1),new Q(1,1,1),new Q(1,1,1),new Q(1,1,1),new Q(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Tl.clone(ou.uniforms),this.blendMaterial=new fn({uniforms:this.copyUniforms,vertexShader:ou.vertexShader,fragmentShader:ou.fragmentShader,premultipliedAlpha:!0,blending:Xn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new qe,this._oldClearAlpha=1,this._basic=new lr,this._fsQuad=new L0(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Xe(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=eo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=eo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);const r=[],s=[];for(let a=1;a<e;a+=2){const o=t[a],l=a+1<e?t[a+1]:0,c=o+l;r.push((a*o+(a+1)*l)/c),s.push(c)}return new fn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new Xe(.5,.5)},direction:{value:new Xe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new fn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}eo.BlurDirectionX=new Xe(1,0);eo.BlurDirectionY=new Xe(0,1);const Pc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class kA extends so{constructor(){super(),this.isOutputPass=!0,this.uniforms=Tl.clone(Pc.uniforms),this.material=new gx({name:Pc.name,uniforms:this.uniforms,vertexShader:Pc.vertexShader,fragmentShader:Pc.fragmentShader}),this._fsQuad=new L0(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},dt.getTransfer(this._outputColorSpace)===wt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===u0?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===h0?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===f0?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ah?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===p0?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===m0?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===d0&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const BA=110,ft=n=>BA*Math.pow(2,n/12),Ro=[[-12,0,3,7],[-16,-4,3,8],[-14,-2,2,5],[-17,-5,2,7]],HA=[[12,15,19,24],[8,12,15,20],[10,14,17,22],[7,11,14,19]],tt=-99,GA=[[19,tt,tt,24,tt,22,19,tt,15,tt,tt,tt,17,tt,19,tt],[20,tt,tt,24,tt,20,17,tt,15,tt,tt,12,tt,tt,tt,tt],[17,tt,tt,22,tt,20,17,tt,14,tt,tt,tt,15,tt,17,tt],[19,tt,tt,14,tt,tt,11,tt,14,tt,tt,tt,tt,tt,tt,tt]];function VA(n){const{ctx:e,out:t}=n.audio,i=e.createGain();i.gain.value=.9;const r=e.createDynamicsCompressor();r.threshold.value=-14,r.knee.value=10,r.ratio.value=8,r.attack.value=.004,r.release.value=.22,r.connect(t),i.connect(r);let s=i;const a=Math.floor(e.sampleRate*2.2),o=e.createBuffer(2,a,e.sampleRate);for(let J=0;J<2;J+=1){const Y=o.getChannelData(J);for(let L=0;L<a;L+=1)Y[L]=(Math.random()*2-1)*Math.pow(1-L/a,3.4)}const l=e.createConvolver();l.buffer=o;const c=e.createGain();c.gain.value=.26,l.connect(c).connect(r);const h=e.createBuffer(1,e.sampleRate*2,e.sampleRate),f=h.getChannelData(0);for(let J=0;J<f.length;J+=1)f[J]=Math.random()*2-1;const d=(J,Y,L,ee)=>{const ae=e.createBufferSource();ae.buffer=h,ae.loop=!0;const Ae=e.createBiquadFilter();Ae.type=J,Ae.frequency.value=Y,Ae.Q.value=L;const Oe=e.createGain();return Oe.gain.value=0,ae.connect(Ae).connect(Oe).connect(i),ee&&Oe.connect(l),ae.start(0,Math.random()),{filter:Ae,gain:Oe}},p=d("bandpass",480,.8,!0),g=d("bandpass",900,5,!0),w=d("lowpass",95,.7,!1),M=d("bandpass",520,.5,!1),u=d("bandpass",2350,22,!0),_=e.createBiquadFilter();_.type="lowpass",_.frequency.value=340;const y=e.createGain();y.gain.value=0,_.connect(y).connect(i),y.connect(l);const x=Ro[0].map(J=>[-6,5].map(Y=>{const L=e.createOscillator();return L.type="sawtooth",L.frequency.value=ft(J),L.detune.value=Y,L.connect(_),L.start(),L})),m=e.createOscillator();m.type="triangle";const E=e.createGain();E.gain.value=0,m.connect(E).connect(i),m.start();const v=(J,Y,L,ee,ae,Ae,Oe=!1,O=.008)=>{const he=e.createOscillator(),ge=e.createGain();he.type=J,he.frequency.setValueAtTime(Y,ee),L!==Y&&he.frequency.exponentialRampToValueAtTime(Math.max(20,L),ee+ae),ge.gain.setValueAtTime(1e-4,ee),ge.gain.exponentialRampToValueAtTime(Ae,ee+O),ge.gain.exponentialRampToValueAtTime(1e-4,ee+ae),he.connect(ge).connect(s),Oe&&ge.connect(l),he.start(ee),he.stop(ee+ae+.05)},S=(J,Y,L,ee,ae,Ae,Oe=!1,O=.01,he=.8)=>{const ge=e.createBufferSource();ge.buffer=h,ge.loop=!0;const ye=e.createBiquadFilter();ye.type=J,ye.Q.value=he,ye.frequency.setValueAtTime(Y,ee),L!==Y&&ye.frequency.exponentialRampToValueAtTime(L,ee+ae);const Ie=e.createGain();Ie.gain.setValueAtTime(1e-4,ee),Ie.gain.exponentialRampToValueAtTime(Ae,ee+O),Ie.gain.exponentialRampToValueAtTime(1e-4,ee+ae),ge.connect(ye).connect(Ie).connect(s),Oe&&Ie.connect(l),ge.start(ee,Math.random()),ge.stop(ee+ae+.05)},R=(J,Y,L,ee)=>{for(const[ae,Ae]of[[1,1],[2.76,.6],[5.4,.35],[8.9,.18]])v("sine",Y*ae,Y*ae,J,ee/Math.sqrt(ae),L*Ae,!0,.002)},A=(J,Y)=>{for(const L of[19,22,26,31])v("triangle",ft(L)*.97,ft(L),J,Y,.05,!0,.12),v("sawtooth",ft(L)*.97,ft(L)*1.004,J,Y,.012,!0,.12);S("bandpass",2600,2400,J,Y,.07,!0,.08,1.5)};let I=0,C=0,z=0,F=0,$=0,V=0,D=0,H=0,B=0,K=0,te=0,ve=0;const we=(J,Y,L,ee)=>{for(const[ae,Ae]of[[1,1],[2.01,.35],[3.02,.12]]){const Oe=e.createOscillator(),O=e.createGain();Oe.type="triangle",Oe.frequency.setValueAtTime(Y*ae*.7,J),Oe.frequency.exponentialRampToValueAtTime(Y*ae*1.3,J+L*.25),Oe.frequency.setTargetAtTime(Y*ae*.92,J+L*.55,L*.2),O.gain.setValueAtTime(1e-4,J),O.gain.exponentialRampToValueAtTime(ee*Ae,J+L*.2),O.gain.exponentialRampToValueAtTime(1e-4,J+L),Oe.connect(O).connect(l),O.connect(s),Oe.start(J),Oe.stop(J+L+.05)}};return{update(J,Y){I+=J;const L=e.currentTime,ee=Math.min(1,Y.speed/25);if(p.filter.frequency.setTargetAtTime(420+Math.sin(I*.23)*140+Y.gust*500,L,.3),p.gain.gain.setTargetAtTime(.05+ee*.09+Y.gust*.24+Y.storm*.09,L,.25),g.filter.frequency.setTargetAtTime(620+Math.sin(I*.9)*120+Y.gust*420,L,.2),g.gain.gain.setTargetAtTime(.02+Y.gust*.26+Y.storm*.05,L,.25),w.gain.gain.setTargetAtTime(ee*.5,L,.3),M.gain.gain.setTargetAtTime(Math.max(Y.cab*.09*(.4+Y.pressure),Y.fire*.24),L,.3),_.frequency.setTargetAtTime(300+Y.hope*900,L,1),y.gain.setTargetAtTime(.028+Y.hope*.016,L,1.2),u.filter.frequency.setTargetAtTime(2100+Math.sin(I*7)*160+Y.speed*40,L,.1),u.gain.gain.setTargetAtTime(Y.brakes*.5,L,.35),z<L-.5&&(z=L),$<L-.5&&($=L),V<L-1&&(V=L),K<L-.5&&(K=L),Y.speed>.6){for(;z<L+.12;){const ae=F%4===0?1:.62;S("bandpass",560,210,z,.15,(.05+.13*Y.pressure)*ae*(.5+.5*Y.cab),!1,.012,.9),F+=1,z+=Math.max(.085,2.9/Y.speed)}for(;$<L+.12;){const ae=Y.bridge?150:92;for(const Ae of[0,.075,.21,.285])v("sine",ae,48,$+Ae,.07,.11*Math.min(1,ee*1.6),Y.bridge,.003);$+=13/Y.speed}}else z=L+.1,$=L+.1;for(;V<L+.15;){const ae=D%16;ae===0&&(C=D/16%Ro.length,x.forEach((he,ge)=>he.forEach(ye=>ye.frequency.setTargetAtTime(ft(Ro[C][ge]),V,.9))));const Ae=1-Math.min(1,Y.danger*1.3),Oe=Y.hope>.9||Y.hope>.5&&ae%8<6||Y.hope>.2&&ae%8===0||ae===0,O=GA[C][ae];if(O!==tt&&Oe&&Ae>.1)v("triangle",ft(O),ft(O),V,2.1,.052*Ae,!0,.03),v("sine",ft(O+12),ft(O+12),V,.9,.014*Ae,!0,.004);else if(Math.random()<.08+Y.hope*.2){const he=ft(HA[C][Math.floor(Math.random()*4)]);v("sine",he,he,V,1.7,.022,!0,.02)}if(ae%4===0&&Y.hope>.5){const he=ft(Ro[C][ae%8===0?0:1]-(ae%8===0?0:12));v("sine",he,he,V,1.6,.1*Y.hope,!1,.04)}D+=1,V+=.5}for(H<L&&(H=L+.55+Y.pressure*3,Y.pressure<.24&&Y.speed>1&&(v("sine",1180,1180,L,.5,.05,!0,.002),v("sine",1770,1770,L,.25,.02,!0,.002))),B>L&&Math.random()<J*16&&S("bandpass",520+Math.random()*900,480+Math.random()*700,L,.35+Math.random()*.5,.1,!0,.09,7),te<L-.5&&(te=L);te<L+.12;){if(Y.danger>.05&&(ve%8===0||ve%8===3||ve%8===6?(v("sine",104,46,te,.26,.3*Y.danger),S("lowpass",420,120,te,.1,.16*Y.danger)):Y.danger>.5&&S("highpass",5200,4200,te,.05,.03*Y.danger,!1,.002),ve%16===0)){const Ae=ft(Ro[C][1]-12);v("sawtooth",Ae,Ae,te,1.5,.035*Y.danger,!0,.05)}ve+=1,te+=.23-Y.danger*.03}for(;K<L+.1;){const ae=Math.max(Y.cab*.6,Y.fire);ae>.05&&S("highpass",1800+Math.random()*2600,1800,K,.04,ae*(.05+Math.random()*.12),!1,.002),K+=.05+Math.random()*.2}},work(J){const Y=e.currentTime;E.gain.setTargetAtTime(J>0?.05:0,Y,.04),m.frequency.setTargetAtTime(ft(12)*(1+J),Y,.05)},play(J,Y=0){const L=e.currentTime+.004;if(Math.abs(Y)>.05){const ee=e.createStereoPanner();ee.pan.value=Math.max(-.85,Math.min(.85,Y)),ee.connect(i),s=ee}else s=i;switch(J){case"scoop":S("bandpass",1400,3200,L,.2,.16,!1,.03,1.2);break;case"fed":S("lowpass",1100,240,L,.5,.42,!1,.02),v("sine",86,44,L,.3,.32),R(L,420,.03,.25);break;case"nofire":case"noflash":v("triangle",150,120,L,.12,.1),S("highpass",3e3,1800,L,.1,.06);break;case"swing":S("bandpass",500,2100,L,.2,.26,!1,.07,1.4);break;case"filled":[0,7,12].forEach((ee,ae)=>v("triangle",ft(ee+12),ft(ee+12),L+ae*.06,.8,.07,!0));break;case"flash":S("bandpass",420,2600,L,.55,.5,!0,.02,.6),v("sine",160,52,L,.4,.34),[12,19,24].forEach(ee=>v("triangle",ft(ee),ft(ee),L,.9,.06,!0));break;case"red":S("highpass",2200,4600,L,.9,.12,!0,.1),v("sawtooth",220,330,L,.5,.05,!0,.1);break;case"coalfall":v("sine",1300,320,L,.85,.035,!0,.05),v("sine",140,60,L+.88,.14,.12);break;case"singed":S("highpass",1800,4200,L,.35,.18),v("sine",140,70,L,.16,.18);break;case"bitten":v("sine",150,42,L,.34,.5),S("bandpass",1500,300,L,.3,.4,!0,.006),v("sawtooth",120,64,L,.35,.16);break;case"robbed":S("bandpass",1800,420,L,.4,.34,!0),[12,8,3].forEach((ee,ae)=>v("triangle",ft(ee),ft(ee-.3),L+ae*.09,.5,.08,!0));break;case"cleared":S("bandpass",900,2600,L,.22,.2,!1,.04),v("triangle",ft(19),ft(24),L,.25,.06,!0);break;case"howl":we(L,330,2.1,.13),we(L+.8,392,1.9,.08);break;case"oldhowl":we(L,165,3.2,.24),we(L+.5,196,3,.14),we(L+1.3,131,2.8,.16);break;case"aboard":v("sine",110,50,L,.18,.28),S("lowpass",700,180,L,.16,.24,!0);break;case"oldaboard":v("sine",82,28,L,.8,.7),S("lowpass",900,90,L,.6,.6,!0),R(L,120,.12,1.2);break;case"crouch":v("sawtooth",74,108,L,.42,.17,!1,.1),S("bandpass",260,620,L,.42,.2,!1,.12,3);break;case"dive":v("triangle",1250,620,L,.5,.11,!0,.03),v("triangle",1480,700,L+.16,.6,.1,!0,.03);break;case"struck":R(L,360,.16,.5),S("highpass",2400,5200,L,.4,.34,!0,.002),v("sine",170,46,L,.22,.5);break;case"oldstruck":R(L,230,.2,.9),S("bandpass",1700,420,L,.3,.44,!0,.002),v("sine",120,34,L,.4,.6);break;case"oldgone":we(L,150,2.6,.2),S("highpass",1800,6200,L,1.6,.42,!0,.004),v("sine",100,26,L,1.1,.75),[0,7,12,16,19,24].forEach((ee,ae)=>v("triangle",ft(ee),ft(ee),L+.5+ae*.12,2.2,.11,!0));break;case"owldown":S("highpass",3200,6e3,L,.3,.26,!0,.002),[12,16,19].forEach((ee,ae)=>v("triangle",ft(ee),ft(ee),L+.04+ae*.05,.6,.08,!0));break;case"packgone":we(L,300,2.4,.06),we(L+.6,262,2.4,.05);break;case"valve":S("highpass",2600,5200,L,1.5,.14,!0,.05);break;case"step":S("lowpass",480+Math.random()*200,160,L,.07,.13,!1,.004);break;case"jump":S("bandpass",420,1100,L,.16,.13,!1,.02);break;case"land":v("sine",120,52,L,.14,.3),S("lowpass",520,140,L,.12,.26);break;case"mantle":S("bandpass",700,300,L,.22,.2),v("triangle",190,90,L,.16,.14);break;case"gustwarn":S("bandpass",380,1300,L,1.5,.16,!0,1.1,4);break;case"gust":S("bandpass",1300,420,L,1.3,.3,!0,.08,1.2);break;case"beamwarn":for(const ee of[0,.17,.34])R(L+ee,880,.07,.3);break;case"dodged":S("bandpass",2200,380,L,.32,.28,!0,.03);break;case"beamhit":v("sine",130,38,L,.45,.6),S("lowpass",900,130,L,.4,.6,!0),R(L,210,.09,.6);break;case"flarewarn":S("lowpass",160,900,L,1.1,.3,!1,.9);break;case"flare":S("bandpass",900,300,L,1.3,.55,!0,.05,.5),v("sine",70,40,L,.9,.35);break;case"burnt":S("highpass",1600,4200,L,.5,.22),v("sawtooth",180,70,L,.3,.14);break;case"lit":S("lowpass",900,200,L,.6,.3,!0,.03),[0,4,7,12].forEach((ee,ae)=>v("triangle",ft(ee+12),ft(ee+12),L+.05+ae*.09,1.7,.09,!0));break;case"blown":S("bandpass",1500,300,L,.5,.24,!0),[10,7,3].forEach((ee,ae)=>v("triangle",ft(ee+12),ft(ee+11.8),L+ae*.13,.7,.08,!0));break;case"uncoupled":R(L,160,.26,1.6),v("sine",90,34,L,.7,.6),S("highpass",2400,5200,L+.1,1.4,.18,!0,.04),[0,7,12,16].forEach((ee,ae)=>v("triangle",ft(ee),ft(ee),L+.35+ae*.12,2,.1,!0));break;case"whistle":A(L,.55),A(L+.75,1.3);break;case"slip":S("bandpass",900,2600,L,.9,.3,!0,.3),v("sine",420,90,L,.9,.12,!0);break;case"win":A(L,1),B=L+7;for(const ee of[.2,.75,1.3])R(L+ee,740,.1,1.1);[0,4,7,12,16,19,24].forEach((ee,ae)=>v("triangle",ft(ee),ft(ee),L+.4+ae*.16,2.6,.12,!0));break;case"lose":[7,3,0,-5].forEach((ee,ae)=>v("triangle",ft(ee),ft(ee-.4),L+ae*.32,1.7,.15,!0,.03));break}s=i}}}const ka=1.55,ov=1.62,Hu=3.3,Zo=9.6,fp=3,Nt=3.9,Rn=13,I0=1.3,Al=10.8,WA=["mail","dining","timber","sleeper","tank","guard","burning"],XA={mail:1.55,dining:1.55,timber:1.3,sleeper:1.55,tank:.98,guard:1.55,burning:1.5},YA={mail:Nt,dining:Nt,timber:2.75,sleeper:Nt,tank:3.55,guard:Nt,burning:Nt},Tt=WA.map((n,e)=>{const t=Al+e*(Rn+I0);return{kind:n,z0:t,z1:t+Rn,half:XA[n],top:YA[n]}}),Dn=Tt[5],zt=Tt[6],pa=zt.z1,Ix=[{x0:-1.15,x1:-.35,z0:Tt[0].z0+4,z1:Tt[0].z0+4.8,top:Nt+.55},{x0:.35,x1:1.15,z0:Tt[0].z0+8.4,z1:Tt[0].z0+9.2,top:Nt+.55},{x0:-.7,x1:.7,z0:Tt[1].z0+1.6,z1:Tt[1].z1-1.6,top:Nt+.34},{x0:-1.5,x1:.55,z0:Tt[3].z0+7.6,z1:Tt[3].z0+8.7,top:Nt+.72},{x0:-.85,x1:.85,z0:Dn.z0+5.2,z1:Dn.z0+7.4,top:Nt+.85}],tn=[{x:1.12,y:Nt-.05,z:Tt[1].z0+.8,car:1},{x:-1.12,y:Nt-.05,z:Tt[3].z0+3.2,car:3},{x:1.12,y:Nt-.05,z:Dn.z0+2.4,car:5}],Bi={x:-.55,z:Dn.z1-.35};function Vn(n,e,t){if(e<Zo){if(Math.abs(n)>1.45)return null;if(e<Hu)return ka;const a=Math.min(1,Math.max(0,(e-Hu-.3)/2.6));return ka+a*a*(3-2*a)*(fp-ka)}const i=Math.floor((e-Al)/(Rn+I0));if(i<0||i>=Tt.length)return null;const r=Tt[i];if(e<r.z0||e>r.z1||Math.abs(n)>r.half||r.kind==="burning"&&!t)return null;let s=r.top-(r.kind==="timber"?0:.14*(n/r.half)*(n/r.half));for(const a of Ix)n>=a.x0&&n<=a.x1&&e>=a.z0&&e<=a.z1&&(s=Math.max(s,a.top));return s}const gi=2700,fh=190,In=6400,rn=5.3;function $A(n,e){const t=[];let i=620;for(;i<In-420;){if(!(i>gi-130&&i<gi+fh+90))if(i>1500&&n()<.3){for(let a=0;a<5;a+=1)t.push({at:i+a*9,kind:"shed"});i+=45}else t.push({at:i,kind:"gantry"});const s=Math.min(1,i/In);i+=(225-s*90+n()*90)*e}for(let r=0;r<4;r+=1)t.push({at:gi+20+r*50,kind:"portal"});return t.sort((r,s)=>r.at-s.at)}const Lt=n=>(Math.random()-.5)*n;class qA{constructor(e,t,i){this.glow=e,this.smoke=t,this.plenty=i}run(e,t,i,r){const{glow:s,smoke:a,plenty:o}=this,l=t.speed,c=.3+t.pressure*.7,h=t.gust*t.gustSide,f=d=>Math.random()<e*d;if(f(46*o)&&a.emit({x:Lt(.4),y:5.3,z:-8.9,vx:Lt(.8)+h*4,vy:7.5+Math.random()*3+c*2,vz:l*.35+Math.random()*3,life:2.4+Math.random()*1.2,size:1,grow:2.6,r:.16+c*.1,g:.13+c*.05,b:.15,alpha:.42}),f(40*c)&&s.emit({x:Lt(.5),y:5.3,z:-8.9,vx:Lt(2.4)+h*5,vy:5+Math.random()*6,vz:l*.45+Math.random()*7,life:1.6+Math.random()*1.8,size:.07+Math.random()*.07,r:2.6,g:.9+Math.random()*.5,b:.2,lift:-2.2,drag:.15}),l>1&&f(16*o)&&a.emit({x:(Math.random()<.5?-1:1)*1.5,y:.8,z:-8.6,vx:Lt(3),vy:1+Math.random(),vz:l*.5,life:1.1,size:.5,grow:2,r:.6,g:.66,b:.78,alpha:.3}),l>3&&f(34*o)){const d=Math.random()<.5?-1:1,p=Math.random()<.4?-10.5:Math.random()*92;a.emit({x:d*1.7,y:.25,z:p,vx:d*(2+Math.random()*3),vy:1+Math.random()*1.6,vz:l*.6,life:1.2,size:.5,grow:1.5,r:.6,g:.68,b:.85,alpha:.22,lift:-1.5})}f(6)&&a.emit({x:.4,y:5,z:Dn.z0+6.3,vx:0,vy:1.6,vz:l*.4,life:1.6,size:.3,grow:1,r:.3,g:.32,b:.38,alpha:.3}),f(9*c)&&s.emit({x:Lt(.4),y:1.95,z:1.25,vx:Lt(1),vy:.6+Math.random(),vz:1+Math.random()*1.6,life:.8,size:.05,r:2.6,g:1,b:.25,lift:.6}),i<300&&this.wagon(e,t,i,l,h),r&&l>2&&f(120*o)&&s.emit({x:Math.random()<.5?-.8:.8,y:.3,z:Math.random()*90,vx:Lt(3),vy:1+Math.random()*2,vz:3+Math.random()*4,life:.5,size:.07,r:2.6,g:1.5,b:.5,lift:-7})}wagon(e,t,i,r,s){const{glow:a,smoke:o,plenty:l}=this,c=(h,f)=>{for(let d=h*e+Math.random();d>=1;d-=1)f()};c((230+(t.flare>0?150:0))*l,()=>a.emit({x:Lt(2.5),y:2.6+Math.random()*1.5,z:zt.z0+.3+Math.random()*12.4+i,vx:Lt(.9)+s*3,vy:3+Math.random()*3.2,vz:2.5+Math.random()*4,life:.5+Math.random()*.55,size:.65+Math.random()*.75,grow:-.6,r:.85,g:.2+Math.random()*.12,b:.03})),c(34*l,()=>a.emit({x:Lt(2.4),y:4,z:zt.z0+Math.random()*12+i,vx:Lt(4),vy:4+Math.random()*6,vz:6+Math.random()*9,life:1.8,size:.1,r:2.6,g:1,b:.2,lift:-2})),c(20*l,()=>o.emit({x:Lt(2),y:5.4,z:zt.z0+2+Math.random()*10+i,vx:Lt(1),vy:5+Math.random()*2,vz:r*.45,life:2.6,size:1.4,grow:2.4,r:.2,g:.09,b:.06,alpha:.4})),t.flare>0&&c(260*l,()=>a.emit({x:Lt(2.6),y:4.9+Math.random()*.9,z:zt.z0+.4,vx:Lt(2),vy:.4+Math.random(),vz:-7-Math.random()*5,life:.42,size:.9,r:1.3,g:.45,b:.08,drag:1}))}lampLit(e,t,i){this.glow.burst(e,t+.9,i,46,4,1.1,.13,2.4,1.3,.4,-2)}lampOut(e,t,i){this.smoke.burst(e,t+1,i,8,1,1.2,.5,.5,.55,.65,.6,.35)}stoke(){this.glow.burst(0,2.15,1.5,22,3.2,.8,.09,2.6,1.1,.25,1.5);for(let e=0;e<14;e+=1)this.glow.emit({x:0,y:5.2,z:-8.9,vx:Lt(2),vy:6+Math.random()*5,vz:6+Math.random()*8,life:1.4+Math.random(),size:.13,r:2.6,g:1,b:.2,lift:-4})}valve(){for(let e=0;e<18;e+=1)this.smoke.emit({x:.25,y:4.1,z:-2.4,vx:Lt(1.5),vy:6+Math.random()*3,vz:3+Math.random()*6,life:1.2,size:.5,grow:2.4,r:.75,g:.8,b:.9,alpha:.4})}landing(e,t,i){this.smoke.burst(e,t+.05,i,9,1.8,.5,.28,.75,.82,.95,0,.45)}footfall(e,t,i){for(let r=0;r<3;r+=1)this.smoke.emit({x:e+Lt(.25),y:t+.06,z:i+Lt(.25),vx:Lt(1),vy:.5+Math.random()*.5,vz:1.8+Math.random(),life:.4,size:.16,grow:.5,r:.7,g:.78,b:.92,alpha:.4})}breath(e,t,i,r,s){for(let a=0;a<4;a+=1)this.smoke.emit({x:e+r*.22,y:t+Lt(.05),z:i+s*.22,vx:r*.6+Lt(.2),vy:.15+Math.random()*.2,vz:s*.6+1.1+Math.random()*.4,life:.7+Math.random()*.4,size:.09,grow:.42,r:.66,g:.74,b:.88,alpha:.28})}struck(e,t,i){this.glow.burst(e,t+1.6,i,12,4,.4,.1,1.6,1.2,.8)}shattered(e,t,i,r){this.glow.burst(e,t+.6,i,r?90:34,r?9:6,.8,.1,.7,1.5,2.4,-9),this.smoke.burst(e,t+.6,i,r?26:10,r?5:3,.8,r?.8:.5,.7,.82,1,0,.55)}flashed(e,t,i){for(let r=0;r<54;r+=1){const s=r/54*Math.PI*2,a=9+Math.random()*6;this.glow.emit({x:e,y:t+1.5,z:i,vx:Math.cos(s)*a,vy:Lt(3),vz:Math.sin(s)*a,life:.5+Math.random()*.4,size:.14,r:2.6,g:1.4,b:.4,drag:2.2,lift:-2})}}drawn(e,t,i,r,s,a){const o=.35+Math.random()*.15;this.glow.emit({x:e+Lt(.5),y:t+Lt(.4),z:i,vx:(r-e)/o,vy:(s-t)/o,vz:(a-i)/o,life:o,size:.11,r:2.6,g:1.2,b:.3})}welcome(e,t,i){this.glow.burst(e,t+2.4+Math.random()*3,i,40,6,1.6,.14,2.4,1.2+Math.random(),.4,-3)}scorched(e,t,i){this.glow.burst(e,t+.9,i,26,4,.7,.16,2.6,.9,.2,2)}cutLoose(){this.glow.burst(0,1.4,zt.z0-.6,60,6,1,.12,2.6,1.6,.6,-5),this.smoke.burst(0,1.4,zt.z0-.6,16,3,1.4,.8,.7,.75,.85,1,.4)}}function lv(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,l=new Bt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){const f=n[h];let d=0,p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in f.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(f.attributes[g]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in f.morphAttributes){if(!r.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(f.morphAttributes[g]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=f.index.count;else if(f.attributes.position!==void 0)g=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(t){let h=0;const f=[];for(let d=0;d<n.length;++d){const p=n[d].index;for(let g=0;g<p.count;++g)f.push(p.getX(g)+h);h+=n[d].attributes.position.count}l.setIndex(f)}for(const h in s){const f=cv(s[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(const h in a){const f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<f;++d){const p=[];for(let w=0;w<a[h].length;++w)p.push(a[h][w][d]);const g=cv(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function cv(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){const h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}const a=new e(s),o=new Zt(a,t,i);let l=0;for(let c=0;c<n.length;++c){const h=n[c];if(h.isInterleavedBufferAttribute){const f=l/t;for(let d=0,p=h.count;d<p;d++)for(let g=0;g<t;g++){const w=h.getComponent(d,g);o.setComponent(d+f,g,w)}}else a.set(h.array,l);l+=h.count*t}return r!==void 0&&(o.gpuType=r),o}const uv=new yt,KA=new qi,ZA=new ds,QA=new Q,JA=new Q;class St{constructor(){this.parts=new Map}add(e,t,i=0,r=0,s=0,a=0,o=0,l=0,c=1,h=1,f=1){const d=t.index?t.toNonIndexed():t.clone();uv.compose(QA.set(i,r,s),ZA.setFromEuler(KA.set(a,o,l)),JA.set(c,h,f)),d.applyMatrix4(uv);for(const g of["color","uv1","tangent"])d.getAttribute(g)&&d.deleteAttribute(g);const p=this.parts.get(e);return p?p.push(d):this.parts.set(e,[d]),this}box(e,t,i,r,s,a,o,l=1.5,c=0,h=0,f=0){const d=new di(t,i,r),p=d.getAttribute("uv"),g=d.getAttribute("normal");for(let w=0;w<p.count;w+=1){const M=Math.abs(g.getX(w))>.5?r:t,u=Math.abs(g.getY(w))>.5?r:i;p.setXY(w,p.getX(w)*M/l+s*.37,p.getY(w)*u/l+o*.21)}return this.add(e,d,s,a,o,c,h,f)}beam(e,t,i,r,s,a,o,l){const c=Math.ceil(Math.abs(o-a)/12),h=(o-a)/c;for(let f=0;f<c;f+=1)this.box(e,t,i,Math.abs(h),r,s,a+h*(f+.5),l);return this}bar(e,t,i,r,s,a,o,l,c=6){const h=new Q(i,r,s),f=new Q(a,o,l),d=f.clone().sub(h),p=new _t(t,t,d.length(),c);p.applyQuaternion(new ds().setFromUnitVectors(new Q(0,1,0),d.normalize()));const g=h.add(f).multiplyScalar(.5);return this.add(e,p,g.x,g.y,g.z)}weld(e,t=!0){const i=[];for(const[r,s]of this.parts){const a=lv(s,!1),o=new ot(a,r);o.castShadow=t,o.receiveShadow=!0,e.add(o),i.push(o);for(const l of s)l.dispose()}return this.parts.clear(),i}one(){const e=[];for(const t of this.parts.values())e.push(...t);return this.parts.clear(),lv(e,!1)}}function Ki(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const qt=(n,e,t)=>Math.max(e,Math.min(t,n)),hi=(n,e,t)=>{const i=qt((t-n)/(e-n),0,1);return i*i*(3-2*i)},Qo=(n,e)=>{let t=(e-n)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t};function Lc(n,e){let t=Math.imul(n|0,374761393)+Math.imul(e|0,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296}function Ri(n,e){const t=Math.floor(n),i=Math.floor(e);let r=n-t,s=e-i;r=r*r*(3-2*r),s=s*s*(3-2*s);const a=Lc(t,i),o=Lc(t+1,i),l=Lc(t,i+1),c=Lc(t+1,i+1);return a+(o-a)*r+(l-a)*s+(a-o-l+c)*r*s}function cr(n,e,t,i){const r=new Float32Array(n*n),s=Ki(i);let a=.5,o=0,l=e;for(let c=0;c<t;c+=1){const h=new Float32Array(l*l);for(let d=0;d<h.length;d+=1)h[d]=s();const f=n/l;for(let d=0;d<n;d+=1){const p=d/f,g=Math.floor(p)%l,w=(g+1)%l;let M=p-Math.floor(p);M=M*M*(3-2*M);for(let u=0;u<n;u+=1){const _=u/f,y=Math.floor(_)%l,x=(y+1)%l;let m=_-Math.floor(_);m=m*m*(3-2*m);const E=h[g*l+y],v=h[g*l+x],S=h[w*l+y],R=h[w*l+x];r[d*n+u]+=a*(E+(v-E)*m+(S-E)*M+(E-v-S+R)*m*M)}}o+=a,a*=.5,l*=2}for(let c=0;c<r.length;c+=1)r[c]/=o;return r}const Cn={most:4,chase:4.6,leap:.75,spring:.44,glide:2.3,dive:1.3,owlHeight:1.36},_f=-.95;class jA{constructor(e,t){this.weather=e,this.rand=t,this.wolves=[],this.owls=[],this.nextId=1,this.waits=[]}get old(){return this.wolves.find(e=>e.old&&e.state!=="flung")??null}summon(e){for(let t=0;t<e.wolves;t+=1)this.waits.push({in:t*1.9,what:"wolf"});for(let t=0;t<e.owls;t+=1)this.waits.push({in:t*2.1+(e.wolves>0?7:0),what:"owl"});e.old&&this.waits.push({in:0,what:"old"})}scatter(){this.waits.length=0;for(const e of this.wolves)e.state!=="flung"&&this.fling(e,e.side,.7);for(const e of this.owls)e.state!=="flung"&&(e.state="climb",e.t=0,e.passes=0)}step(e,t){for(const i of this.waits)i.in-=e,!(i.in>0)&&(i.what==="owl"?this.addOwl(t):this.addWolf(t,i.what==="old"));for(let i=this.waits.length-1;i>=0;i-=1)this.waits[i].in<=0&&this.waits.splice(i,1);for(const i of this.wolves)this.stepWolf(i,e,t);for(const i of this.owls)this.stepOwl(i,e,t);this.wolves=this.wolves.filter(i=>!(i.state==="flung"&&i.t>1.5)),this.owls=this.owls.filter(i=>!(i.state==="flung"&&i.t>1.3)&&!(i.state==="climb"&&i.t>2&&i.passes<=0))}addWolf(e,t){if(this.wolves.filter(o=>o.old===t).length>=(t?1:Cn.most))return;const i=[Tt[2],Tt[4],Tt[0]].map(o=>(o.z0+o.z1)/2+(this.rand()-.5)*5),r=i.filter(o=>Math.abs(o-e.z)>10),s=t?Math.abs(i[0]-e.z)>10?i[0]:i[1]:r[Math.floor(this.rand()*r.length)]??i[0],a=this.rand()<.5?-1:1;this.wolves.push({id:this.nextId,old:t,state:"chase",t:0,x:a*9,y:_f,z:s+52,vx:0,vy:0,vz:0,facing:Math.PI,side:a,boardZ:s,lamp:-1,health:t?this.weather.oldHealth:1,rest:.4,spent:!1,struck:0,pace:(t?3.7:4.3)+this.rand()*.6}),this.nextId+=1}turn(e,t,i,r){Math.abs(t)+Math.abs(i)<.01||(e.facing+=Qo(e.facing,Math.atan2(t,i))*Math.min(1,r*12))}become(e,t){e.state=t,e.t=0}fling(e,t,i){this.become(e,"flung"),e.vx=t*8*i,e.vy=5.5*i,e.vz=3,e.struck=1}stepWolf(e,t,i){if(e.t+=t,e.struck=Math.max(0,e.struck-t*3),e.rest=Math.max(0,e.rest-t),e.state==="flung"){e.vy-=16*t,e.vz+=(i.speed-e.vz)*Math.min(1,t*1.6),e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t;return}if(e.state==="chase"){const g=Math.max(.25,Cn.chase-e.t);e.z+=qt((e.boardZ-e.z)/g,-24,24)*t*1.25,e.x+=(e.side*5.2-e.x)*Math.min(1,t*.9),e.t>=Cn.chase&&(e.vx=e.x,e.vz=e.z,this.become(e,"leap"));return}if(e.state==="leap"){const g=Math.min(1,e.t/Cn.leap),w=Vn(0,e.boardZ,!0)??3;e.x=e.vx+(e.side*.35-e.vx)*g,e.z=e.vz+(e.boardZ-e.vz)*g,e.y=_f+(w-_f)*g+Math.sin(g*Math.PI)*1.7,this.turn(e,-e.side,-.4,t),g>=1&&(this.become(e,"prowl"),i.sound(e.old?"oldaboard":"aboard",e.x,e.y,e.z));return}const r=i.x-e.x,s=i.z-e.z,a=Math.abs(s),o=!i.sheltered&&!i.falling&&i.z>Al-1.4;if(e.state==="recover"){e.z+=e.vz*t,e.vz*=Math.max(0,1-t*5),this.settle(e,t,i),e.t>(e.old?.9:.8)&&(e.rest=e.old?.35:.9,this.become(e,"prowl"));return}if(e.state==="crouch"){if(this.turn(e,r,s,t),e.t>=this.weather.crouch){const g=qt(a+1.1,2.2,e.old?6.2:4.6)*(s>=0?1:-1);e.vz=g/Cn.spring,e.vx=qt(r,-1.4,1.4)/Cn.spring,e.spent=!1,this.become(e,"spring")}return}if(e.state==="spring"){const g=e.z;e.x+=e.vx*t,e.z+=e.vz*t,this.settle(e,t,i),!e.spent&&o&&(Math.abs(s)<.85||(g-i.z)*(e.z-i.z)<0)&&Math.abs(i.x-e.x)<1&&(e.spent=!0,i.y>e.y+.55?i.cleared():i.bitten(e.old,Math.sign(e.vz)*5.4)),e.t>=Cn.spring&&(e.vz*=.25,this.become(e,"recover"));return}if(e.state==="smother"){const g=tn[e.lamp];if(this.turn(e,g.x-e.x,g.z-e.z,t),this.settle(e,t,i),i.lamps[e.lamp]<=0){this.become(e,"prowl");return}i.smother(e.lamp,t*(e.old?.24:.17)),e.old&&o&&a<5&&this.become(e,"prowl");return}let l=-1,c=999;for(let g=0;g<tn.length;g+=1){if(i.lamps[g]<=0)continue;const w=Math.abs(tn[g].z-e.z);w<c&&(c=w,l=g)}const h=o&&(a<(e.old?7.5:5.2)||l<0);let f=0,d=e.z;if(h){if(f=i.x,d=i.z-Math.sign(s)*2.6,this.turn(e,r,s,t),a<(e.old?4.8:3.7)&&Math.abs(i.y-e.y)<1.3&&e.rest<=0&&Vn(e.x,e.z,i.wagonOn)!==null){this.become(e,"crouch"),i.sound("crouch",e.x,e.y,e.z);return}}else if(l>=0){const g=tn[l];if(f=g.x*.62,d=g.z+(e.z>g.z?.55:-.55),Math.abs(e.z-g.z)<.75){e.lamp=l,this.become(e,"smother");return}}const p=qt(d-e.z,-1,1)*e.pace*(1+i.storm*.18);e.vz=p,e.z+=p*t,e.x+=qt(f-e.x,-1,1)*2.4*t,h||this.turn(e,(f-e.x)*.4,d-e.z,t),this.settle(e,t,i)}settle(e,t,i){e.z=qt(e.z,Al+.5,Dn.z1-(i.wagonOn?4.6:.6));const r=Tt.find(o=>e.z>=o.z0&&e.z<=o.z1);r&&(e.x=qt(e.x,-r.half+.3,r.half-.3));const s=Vn(e.x,e.z,i.wagonOn),a=e.state==="spring"?Math.sin(Math.min(1,e.t/Cn.spring)*Math.PI)*.45:0;s===null?e.y+=(4.35-e.y)*Math.min(1,t*9):e.y+=(s+a-e.y)*Math.min(1,t*18)}addOwl(e){if(this.owls.length>=4)return;const t=this.rand()<.5?-1:1,i=Math.cos(e.facing)>=0?1:-1;this.owls.push({id:this.nextId,state:"glide",t:0,x:t*15,y:e.y+9,z:e.z+i*40,vx:0,vy:0,vz:0,side:t,from:i,passes:this.weather.passes,met:!1,carries:!1}),this.nextId+=1}stepOwl(e,t,i){if(e.t+=t,e.state==="flung"){e.vy-=13*t,e.vz+=(i.speed-e.vz)*Math.min(1,t*2),e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t;return}if(e.state==="glide"){e.t<Cn.glide*.6&&(e.from=Math.cos(i.facing)>=0?1:-1);const r=i.x+e.side*3.2,s=i.y+4,a=i.z+e.from*18,o=Math.min(1,t*1.9);if(e.vx=(r-e.x)*1.9,e.vz=(a-e.z)*1.9,e.vy=(s-e.y)*1.9,e.x+=(r-e.x)*o,e.y+=(s-e.y)*o,e.z+=(a-e.z)*o,e.t>=Cn.glide){if(i.sheltered||i.falling){e.t>Cn.glide+5&&(e.state="climb",e.t=0,e.passes=0);return}e.state="dive",e.t=0,e.met=!1,i.sound("dive",e.x,e.y,e.z)}return}if(e.state==="dive"){const r=Cn.dive-e.t;if(r>.04){const o=r>.3?Math.min(1,t*7):0;e.vx+=((i.x-e.x)/r-e.vx)*o,e.vy+=((i.y+Cn.owlHeight-e.y)/r-e.vy)*Math.min(1,t*9),e.vz=(i.z-e.z)/r}const s=e.z;e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t;const a=(s-i.z)*(e.z-i.z)<=0||Math.abs(e.z-i.z)<.6;if(!e.met&&a){e.met=!0;const o=e.y-i.y;!i.sheltered&&!i.falling&&Math.abs(e.x-i.x)<.9&&o>-.2&&o<i.height?(e.carries=!0,i.robbed()):!i.sheltered&&!i.falling&&i.height<1&&i.slipped()}(e.met||r<=0)&&(e.state="climb",e.t=0,e.passes-=1,e.vz=-e.from*13,e.vy=4.5,e.vx=e.side*-3);return}e.vy+=2*t,e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t,e.t>1.6&&e.passes>0&&(e.state="glide",e.t=.4,e.side=-e.side,e.carries=!1)}nearest(e,t,i,r){let s=null,a=r;for(const o of[...this.wolves.filter(l=>l.state!=="chase"&&l.state!=="flung"),...this.owls.filter(l=>l.state==="dive")]){const l=Math.hypot(o.x-e,(o.y-t)*.6,o.z-i);l<a&&(a=l,s=o)}return s}strike(e,t,i,r,s){const a=[],o=(l,c,h)=>{const f=Math.hypot(l-e,c-i);return f<h&&(f<1.1||Math.abs(Qo(r,Math.atan2(l-e,c-i)))<1.5)};for(const l of this.wolves)l.state==="chase"||l.state==="flung"||s.has(l.id)||Math.abs(l.y-t)>1.7||!o(l.x,l.z,l.old?2.9:2.6)||(s.add(l.id),a.push(this.wound(l,1,e,i)));for(const l of this.owls)l.state!=="dive"||s.has(l.id)||!o(l.x,l.z,3.6)||l.y-t>3||(s.add(l.id),this.drop(l,e),a.push({kind:"owl",x:l.x,y:l.y,z:l.z,carried:l.carries}));return a}drop(e,t){e.state="flung",e.t=0,e.vy=4,e.vx=(e.x>=t?1:-1)*6,e.vz=2}wound(e,t,i,r){return e.health-=t,e.struck=1,e.health<=0?(this.fling(e,Math.abs(e.x-i)>.15?Math.sign(e.x-i):e.side,1),{kind:e.old?"oldgone":"wolf",x:e.x,y:e.y,z:e.z,carried:!1}):(this.become(e,"recover"),e.vz=(e.z>=r?1:-1)*11,{kind:"old",x:e.x,y:e.y,z:e.z,carried:!1})}dazzle(e,t,i,r){const s=[];for(const a of this.wolves)a.state==="chase"||a.state==="flung"||Math.hypot(a.x-e,a.z-i)>r||s.push(this.wound(a,1,e,i));for(const a of this.owls)a.state==="flung"||a.state==="climb"||Math.hypot(a.x-e,a.z-i)>r+5||(this.drop(a,e),s.push({kind:"owl",x:a.x,y:a.y,z:a.z,carried:!1}));return s}burnAt(e,t,i){const r=[];for(const s of this.wolves)s.old||s.state!=="prowl"&&s.state!=="smother"||Math.hypot(s.x-e,s.z-t)>i||r.push(this.wound(s,1,e,t));return r}}function Tr(n,e,t){const i=new Tw(n);return e&&(i.wrapS=yl,i.wrapT=yl),t&&(i.colorSpace=ci),i.anisotropy=8,i}const br=n=>n.getContext("2d");function ao(n,e,t){const i=n.canvas2d(e,e),r=n.canvas2d(e,e),s=br(i),a=br(r),o=s.createImageData(e,e),l=a.createImageData(e,e),c=[0,0,0,0];for(let h=0;h<e;h+=1)for(let f=0;f<e;f+=1){const d=h*e+f;t(f,h,d,c);for(let p=0;p<3;p+=1)o.data[d*4+p]=Math.min(255,Math.max(0,c[p]*255)),l.data[d*4+p]=Math.min(255,Math.max(0,c[3]*255));o.data[d*4+3]=255,l.data[d*4+3]=255}return s.putImageData(o,0,0),a.putImageData(l,0,0),{map:Tr(i,!0,!0),bump:Tr(r,!0,!1)}}function e3(n){const t=cr(256,4,5,11),i=cr(256,48,2,12);return ao(n,256,(r,s,a,o)=>{const l=.5+.5*Math.sin(s/256*Math.PI*6+t[a]*26),c=t[a]*.72+l*.1+i[a]*.18,h=.76+c*.24;o[0]=h*.93,o[1]=h*.965,o[2]=h,o[3]=c})}function t3(n){const t=cr(256,5,5,31),i=cr(256,7,4,32);return ao(n,256,(r,s,a,o)=>{const l=r%128,c=s%128,h=Math.min(l,128-l,c,128-c)<1.5?1:0,f=r%16-8,d=Math.min(Math.abs(c-7),Math.abs(c-121)),p=d<4&&f*f+d*d<7?1:0,g=Math.min(1,Math.max(0,(i[a]-.6)*7)),w=(.7+t[a]*.42)*(1-h*.45)+p*.12;o[0]=w*(1-g*.12),o[1]=w*(1-g*.3),o[2]=w*(1-g*.4),o[3]=.5+p*.4-h*.4+t[a]*.12-g*.1})}function n3(n){const t=cr(256,4,5,51),i=32,r=Ki(52),s=[];for(let a=0;a<8;a+=1)s.push(.75+r()*.4);return ao(n,256,(a,o,l,c)=>{const h=Math.floor(a/i),d=a%i<2?1:0,p=t[(Math.floor(o/7)+h*40)%256*256+a*5%256],g=s[h]*(.62+p*.6)*(1-d*.7);c[0]=g*.62,c[1]=g*.46,c[2]=g*.34,c[3]=.65+p*.3-d*.6})}function i3(n){const t=cr(512,5,5,71),i=cr(512,40,3,72);return ao(n,512,(r,s,a,o)=>{const l=s%128<5?1:0,c=Math.min(1,Math.max(0,(t[a]+i[a]*.18-.56)*9)),h=.17+i[a]*.16+l*.07;o[0]=h+(.8-h)*c,o[1]=h*1.02+(.87-h)*c,o[2]=h*1.1+(.96-h)*c,o[3]=.3+i[a]*.25+l*.2+c*.35})}function r3(n){const t=cr(128,4,4,91);return ao(n,128,(i,r,s,a)=>{const o=((i>>1)+(r>>1))%2===0?1:0,l=.72+t[s]*.4-o*.1;a[0]=l,a[1]=l,a[2]=l,a[3]=.4+o*.35+t[s]*.25})}function s3(n){const t=cr(256,4,6,111),i=cr(256,9,4,112);return ao(n,256,(r,s,a,o)=>{const l=Math.max(0,1-Math.abs(i[a]-.5)*22),c=.24+t[a]*.5-l*.16;o[0]=c*.92,o[1]=c*.96,o[2]=c*1.08,o[3]=t[a]-l*.4})}function Ic(n,e,t,i,r,s){const l=n.canvas2d(1024,192),c=n.canvas2d(1024,192),h=n.canvas2d(1024,192),f=br(l),d=br(c),p=br(h),g=Ki(s);f.fillStyle=e,f.fillRect(0,0,1024,192),d.fillStyle="#808080",d.fillRect(0,0,1024,192),p.fillStyle="#000",p.fillRect(0,0,1024,192);for(let w=0;w<1024;w+=16)f.fillStyle=`rgba(0, 0, 0, ${.04+g()*.12})`,f.fillRect(w,0,16,192),d.fillStyle="#5a5a5a",d.fillRect(w,0,2,192);for(let w=0;w<200;w+=1){const M=g()*1024,u=10+g()*60;f.fillStyle=`rgba(20, 14, 10, ${.05+g()*.12})`,f.fillRect(M,192-u,2+g()*6,u)}if(f.strokeStyle=t,f.lineWidth=2.5,f.strokeRect(8,10,1008,168),f.strokeRect(8,112,1008,66),r!=="none"){const w=r==="many"?11:4,M=964/w;for(let u=0;u<w;u+=1){const _=r==="many"?56:44,y=30+M*(u+.5)-_/2,x=g()<.82;for(const E of[f,d])E.fillStyle=E===f?"#2a1a10":"#c8c8c8",E.fillRect(y-6,24,_+12,78);d.fillStyle="#404040",d.fillRect(y,30,_,66);const m=f.createLinearGradient(0,30,0,96);if(m.addColorStop(0,x?"#ffd58a":"#1b2431"),m.addColorStop(1,x?"#d8792c":"#0d131d"),f.fillStyle=m,f.fillRect(y,30,_,66),x){p.fillStyle=m,p.fillRect(y,30,_,66);for(const E of[f,p])E.fillStyle=E===f?"#7a2c1e":"#341009",E.fillRect(y,30,9,66),E.fillRect(y+_-9,30,9,66),g()<.3&&(E.fillStyle="#1a0e08",E.beginPath(),E.arc(y+_/2,66,9,0,Math.PI*2),E.fill(),E.fillRect(y+_/2-14,74,28,22))}for(const E of[f,p])E.fillStyle="#20130b",E.fillRect(y,50,_,3)}}return i&&(f.fillStyle=t,f.font="700 30px Georgia, serif",f.textAlign="center",f.textBaseline="middle",f.fillText(i,1024/2,r==="none"?66:143)),{map:Tr(l,!1,!0),bump:Tr(c,!1,!1),glow:Tr(h,!1,!0)}}function Ul(n){const t=n.canvas2d(128,128),i=br(t),r=i.createRadialGradient(64,64,0,64,64,64);return r.addColorStop(0,"rgba(255, 255, 255, 1)"),r.addColorStop(.25,"rgba(255, 255, 255, 0.5)"),r.addColorStop(.6,"rgba(255, 255, 255, 0.12)"),r.addColorStop(1,"rgba(255, 255, 255, 0)"),i.fillStyle=r,i.fillRect(0,0,128,128),Tr(t,!1,!0)}function hv(n,e){const t=n.canvas2d(512,96),i=br(t);return i.fillStyle="#efe4c8",i.fillRect(0,0,512,96),i.strokeStyle="#1c2230",i.lineWidth=6,i.strokeRect(9,9,494,78),i.fillStyle="#1c2230",i.font="700 50px Georgia, serif",i.textAlign="center",i.textBaseline="middle",i.fillText(e,256,50),Tr(t,!1,!0)}function fv(n){const e=n.canvas2d(96,128),t=br(e),i=t.createRadialGradient(48,84,6,48,74,84);i.addColorStop(0,"#fff0c4"),i.addColorStop(.4,"#ffbe62"),i.addColorStop(1,"#a8521a"),t.fillStyle=i,t.fillRect(0,0,96,128);for(const[r,s]of[[0,0],[96,0],[0,128],[96,128]]){const a=t.createRadialGradient(r,s,0,r,s,34);a.addColorStop(0,"rgba(120, 150, 190, 0.8)"),a.addColorStop(1,"rgba(120, 150, 190, 0)"),t.fillStyle=a,t.fillRect(0,0,96,128)}t.fillStyle="#1d120a";for(const r of[0,45,90])t.fillRect(r,0,6,128);for(const r of[0,40,82,122])t.fillRect(0,r,96,6);return Tr(e,!0,!0)}function a3(n){const e=n.canvas2d(256,256),t=br(e);t.fillStyle="#f4e6c2",t.fillRect(0,0,256,256),t.translate(128,128),t.fillStyle="#1a1510";for(let i=0;i<60;i+=1)t.save(),t.rotate(i/60*Math.PI*2),i%5===0?t.fillRect(-4,-118,8,26):t.fillRect(-1.5,-118,3,10),t.restore();return Tr(e,!1,!0)}const Jo=new qe(1713984),Es=new Q(-.52,.6,-.61).normalize(),o3=`
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
  gl_Position = p.xyww;
}`,l3=`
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
}`,c3=`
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
}`,u3=`
uniform float uAmount;
varying float vAlpha;
void main() {
  gl_FragColor = vec4(vec3(0.72, 0.82, 1.0) * vAlpha * uAmount, 1.0);
  #include <colorspace_fragment>
}`,dv={low:1800,medium:4500,high:8e3};function h3(n,e){const t=new Et,i={uTime:{value:0},uFogColor:{value:Jo.clone()},uMoon:{value:Es.clone()},uStorm:{value:0}},r=new ot(new gt(10,48,24),new fn({vertexShader:o3,fragmentShader:l3,uniforms:i,side:Nn,depthWrite:!1}));r.frustumCulled=!1,r.renderOrder=-10,t.add(r);const s=new Et,a=[],o=(M,u,_,y,x)=>{const E=[],v=[],S=[],R=[];for(let V=0;V<=180;V+=1){const D=V/180*Math.PI*2,H=Math.cos(D)*_,B=Math.sin(D)*_,K=u*(.25+.85*Ri(H+x,B+x)+.3*Ri(H*4+x,B*4));for(let te=0;te<=7;te+=1){const ve=te/7,we=M*(1-(1-ve)*.12)+(Ri(V*.7+te*3,x+te)-.5)*M*.05;E.push(Math.sin(D)*we,-26+(K+26)*ve,-Math.cos(D)*we);const J=Math.min(1,.16+ve*.6+.5*Ri(V*.45+te*1.7,x+te*2.3)),Y=hi(.05,.75,ve);v.push((.2+.72*J)*Y,(.23+.72*J)*Y,(.3+.7*J)*Y),S.push(V*.14,te*.3)}}for(let V=0;V<180;V+=1)for(let D=0;D<7;D+=1){const H=V*8+D;R.push(H,H+7+1,H+1,H+1,H+7+1,H+7+2)}const I=new Bt;I.setAttribute("position",new nt(E,3)),I.setAttribute("color",new nt(v,3)),I.setAttribute("uv",new nt(S,2)),I.setIndex(R),I.computeVertexNormals();const C=new qe(.2,.23,.28).multiplyScalar(y),z=Jo.clone().multiplyScalar(1.05),F=new Vt({vertexColors:!0,map:e.rock.map,bumpMap:e.rock.bumpMap,bumpScale:5,color:C,emissive:z,roughness:1,envMapIntensity:.3,fog:!1,side:Jn});a.push({material:F,color:C.clone(),haze:z.clone()});const $=new ot(I,F);$.frustumCulled=!1,s.add($)};o(1150,250,5,.6,21),o(860,135,7,1.1,48),t.add(s);const l=dv.high,c=Ki(9),h=new Float32Array(l*6),f=new Float32Array(l*2),d=new Float32Array(l*2);for(let M=0;M<l;M+=1){const u=c(),_=c(),y=c(),x=c();for(let m=0;m<2;m+=1)h.set([u,_,y],(M*2+m)*3),f[M*2+m]=m,d[M*2+m]=x}const p={uShift:{value:new Q},uSpeed:{value:new Q},uCentre:{value:new Q},uBox:{value:new Q(46,26,70)},uAmount:{value:.75}},g=new Bt;g.setAttribute("position",new Zt(h,3)),g.setAttribute("aTail",new Zt(f,1)),g.setAttribute("aSeed",new Zt(d,1));const w=new Sw(g,new fn({vertexShader:c3,fragmentShader:u3,uniforms:p,transparent:!0,depthWrite:!1,blending:Xn}));return w.frustumCulled=!1,w.renderOrder=7,t.add(w),{group:t,detail(M){g.setDrawRange(0,dv[M]*2)},update(M,u,_,y,x,m){i.uStorm.value=Math.min(.92,m),i.uTime.value=u;for(const E of a)E.material.color.copy(E.color).multiplyScalar(1-Math.min(.9,m)),E.material.emissive.copy(E.haze).lerp(Jo,Math.min(.95,m));s.position.set(_.position.x,0,_.position.z),p.uSpeed.value.set(x,-2.6,y),p.uShift.value.addScaledVector(p.uSpeed.value,M),p.uCentre.value.copy(_.position),p.uAmount.value+=((Math.abs(x)>4?1.5:.75)+m*1.1-p.uAmount.value)*Math.min(1,M*2)}}}const Dc=[8204066,2906698,3491694,7033910,5582927];function f3(n){const e=new Et,t=Ki(5),i=new Vt({map:n.cloth.map,bumpMap:n.cloth.bump,bumpScale:1.6,roughness:.93}),r=new Vt({map:n.cloth.map,bumpMap:n.cloth.bump,bumpScale:.5,color:14393980,roughness:.75}),s=new Vt({map:n.cloth.map,color:4204044,emissive:16753989,emissiveIntensity:4,roughness:.4}),a=Array.from({length:22},(x,m)=>({x:4.1+t()*2.6,z:6+t()*112,tall:.88+t()*.26,beat:t()*6,quick:.8+t()*.5,lantern:m%3===0,color:Dc[m%Dc.length],hat:Dc[(m*3+1)%Dc.length]})),o=(x,m,E)=>{const v=new qr(x,m,E);return v.castShadow=!0,v.receiveShadow=!0,v.frustumCulled=!1,e.add(v),v},l=o(new St().add(i,new pi(.21,.45,4,12),0,.98,0,0,0,0,1.05,1,.8).add(i,new _t(.23,.35,.7,14),0,.52,0,0,0,0,1,1,.85).add(i,new gn(.14,.06,8,16).rotateX(Math.PI/2),0,1.36,0).one(),i,a.length),c=o(new St().add(r,new gt(.135,14,10),0,1.53,0,0,0,0,.95,1.08,1).add(r,new gt(.03,8,6),0,1.52,.135).one(),r,a.length),h=o(new St().add(i,new gt(.155,14,8,0,Math.PI*2,0,Math.PI/2),0,1.57,0).add(i,new gn(.145,.035,8,16).rotateX(Math.PI/2),0,1.58,0).add(i,new gt(.05,8,6),0,1.75,0).one(),i,a.length),f=o(new St().add(i,new pi(.07,.42,4,8),0,-.24,0).add(i,new gt(.075,8,6),0,-.52,0).one(),i,a.length*2),d=a.filter(x=>x.lantern),p=o(new _t(.06,.07,.17,10).translate(0,-.68,0),s,d.length);p.castShadow=!1;const g=o(new vn(1.3,1.3).rotateX(-Math.PI/2),n.shade,a.length);g.castShadow=!1,g.receiveShadow=!1;const w=new qe,M=new yt().makeScale(1,1,1);a.forEach((x,m)=>{l.setColorAt(m,w.setHex(x.color)),h.setColorAt(m,w.setHex(x.hat)),f.setColorAt(m*2,w.setHex(x.color)),f.setColorAt(m*2+1,w),g.setMatrixAt(m,M.makeTranslation(x.x,1.18,x.z))});const u=new Ft,_=new Ft,y=new yt;return{group:e,update(x,m){let E=0;a.forEach((v,S)=>{const R=x*v.quick+v.beat,A=m?Math.abs(Math.sin(R*5))*.16:Math.max(0,Math.sin(R*2.2))*.025;u.position.set(v.x,1.08+A,v.z),u.rotation.set(0,-Math.PI/2+Math.sin(R*.6)*.35,Math.sin(R*(m?5:1.1))*.035),u.scale.setScalar(v.tall),u.updateMatrix(),l.setMatrixAt(S,u.matrix),c.setMatrixAt(S,u.matrix),h.setMatrixAt(S,u.matrix);for(let I=0;I<2;I+=1){const C=I===0?-1:1,z=I===0?m||v.lantern||Math.sin(R*.5)>.2:m&&S%2===0;_.position.set(C*.25,1.24,0),_.rotation.set(0,0,C*(z?2.5+Math.sin(R*(m?9:4.5))*.32:.16+Math.sin(R)*.04)),_.updateMatrix(),y.multiplyMatrices(u.matrix,_.matrix),f.setMatrixAt(S*2+I,y),I===0&&v.lantern&&(p.setMatrixAt(E,y),E+=1)}});for(const v of[l,c,h,f,p])v.instanceMatrix.needsUpdate=!0}}}const Br=90,la=18,Nc=230,Co={low:330,full:510},Uc={low:34,full:72},Hr={low:130,full:230},ca=[-190,-150,-118,-92,-72,-57,-45,-36,-29,-23,-18,-14,-11,-8.5,-6.8,-5.4,-4.2,-3.2,-2.2,0,2.2,3.2,4.2,5.4,6.8,8.5,11,14,18,23,29,36,45,57,72,92,118,150,190];function ma(n,e){const t=(Ri(n*.03+9,e*.05)-.5)*26,i=Math.abs(e)<6?.2:1,r=gi+6+t*i,s=gi+fh-6+t*i;return hi(r-8,r+26,n)*(1-hi(s-26,s+8,n))}function ga(n,e){const t=Math.abs(n);let i=t<3?0:-.95*hi(3,6.2,t);const r=hi(7,60,t);i+=r*((Ri(n*.016+40,e*.011)-.32)*24+(Ri(n*.05,e*.05+7)-.5)*5),i+=hi(9,19,t)*(Ri(n*.17+3,e*.17)-.5)*1.1;const s=hi(In-230,In-160,e)*(1-hi(20,50,t));i+=(-.95*hi(3,6.2,t)-i)*s;const a=ma(e,n);return i-a*(58+Ri(n*.04,e*.05)*14)}function d3(){const n=Ki(17),e=[],t=[],i=[],r=[],s=(f,d)=>{const p=Math.hypot(f.x,f.z)||1,g=Math.hypot(1,f.up);e.push(f.x,f.y,f.z),i.push(f.x/p/g,f.up/g,f.z/p/g),r.push(Math.atan2(f.z,f.x)*.9,f.y*.45);const w=d?[.026,.062,.05]:[.09,.06,.042];t.push(w[0]+(.72-w[0])*f.snow,w[1]+(.8-w[1])*f.snow,w[2]+(.92-w[2])*f.snow)},a=(f,...d)=>{for(const p of d)s(p,f)},o=(f,d,p,g,w,M)=>({x:Math.cos(f/d*Math.PI*2)*p,y:g,z:Math.sin(f/d*Math.PI*2)*p,snow:w,up:M});for(let f=0;f<6;f+=1){const[d,p,g,w]=[o(f,6,.24,-.6,0,.1),o(f+1,6,.24,-.6,0,.1),o(f+1,6,.13,1.9,0,.1),o(f,6,.13,1.9,0,.1)];a(!1,d,g,p,d,w,g)}const l=7,c=16;for(let f=0;f<l;f+=1){const d=1.95*Math.pow(1-f/(l+.7),.9),p=1.05+f*.82,g=1.5-f*.05,w=f*.41,M=[],u=[];for(let y=0;y<c;y+=1){const x=y%2===0,m=d*(x?.94+n()*.2:.62+n()*.1);M.push(o(y+w,c,d*.46,p+g*(x?.5:.4),x?.65+n()*.3:.1+n()*.2,1.1)),u.push(o(y+w,c,m,p-(x?.3*d*(.7+n()*.6):-.12),x?.12+n()*.4:0,x?.7:.25))}const _={x:.001,y:p+g,z:0,snow:f===l-1?1:.35,up:2};for(let y=0;y<c;y+=1){const x=(y+1)%c;a(!0,_,M[x],M[y],M[y],M[x],u[x],M[y],u[x],u[y])}}const h=new Bt;return h.setAttribute("position",new nt(e,3)),h.setAttribute("normal",new nt(i,3)),h.setAttribute("uv",new nt(r,2)),h.setAttribute("color",new nt(t,3)),h}function p3(n,e){const t=new Et,i=new St;i.box(n.rock,5.4,2.2,4.4,0,-.9,0,2);for(let r=0;r<7;r+=1){const s=.42+r*.36;for(const a of[-1,1])i.bar(n.wood,.2,-2.75,s,a*2,2.75,s,a*2,7).bar(n.wood,.2,a*2.5,s+.18,-2.25,a*2.5,s+.18,2.25,7)}i.box(n.darkWood,4.8,2.5,3.9,0,1.5,0,1.2);for(const r of[-1,1]){i.box(n.darkWood,6.2,.12,3,0,3.55,r*1.22,1.5,r*.62),i.box(n.snow,6.3,.3,3,0,3.75,r*1.22,4,r*.62);for(const s of[-1.4,1.4])i.box(e,.95,1.05,.08,s,1.75,r*2.18,1);i.box(e,.08,.95,.9,r*2.72,1.75,0,1)}return i.box(n.darkWood,.95,1.8,.1,0,1.15,2.2,1).box(n.rock,.8,2.6,.8,1.6,4.3,.5,1).box(n.snow,.9,.16,.9,1.6,5.65,.5,2),i.weld(t,!1),t}function m3(n,e){const t=new Et,i=Ul(n),r=e.snow.clone();r.vertexColors=!0;const s=new Vt({vertexColors:!0,roughness:.92,map:e.snow.map,bumpMap:e.snow.bumpMap,bumpScale:2.4,side:Jn}),a=d3(),o=new R0(1,1),l=o.getAttribute("position");for(let X=0;X<l.count;X+=1){const _e=.72+Ri(l.getX(X)*2+5,l.getY(X)*2+l.getZ(X)*3)*.6;l.setXYZ(X,l.getX(X)*_e,l.getY(X)*_e*.75,l.getZ(X)*_e)}o.computeVertexNormals();const c=new St().bar(e.darkWood,.11,0,-1.2,0,0,6.6,0,7).box(e.darkWood,1.7,.1,.1,0,6.1,0).box(e.darkWood,1.3,.1,.1,0,5.6,0).bar(e.darkWood,.04,-.75,6.1,0,-.75,6.3,0).bar(e.darkWood,.04,.75,6.1,0,.75,6.3,0).one(),h=new St;for(const X of[-.75,.75])for(let _e=0;_e<2;_e+=1)for(let xe=0;xe<8;xe+=1){const Ce=ze=>6.3-4*ze*(1-ze)*.9;h.bar(e.iron,.018,-9.2+X,Ce(xe/8)-.95,-(_e+xe/8)*45,-9.2+X,Ce((xe+1)/8)-.95,-(_e+(xe+1)/8)*45,3)}const f=h.one(),d=new Vt({map:fv(n),color:6965802,emissive:16777215,emissiveMap:fv(n),emissiveIntensity:1.15,roughness:.25}),p=p3(e,d),g=new vn(1,1).rotateX(-Math.PI/2).translate(0,0,.34),w=Math.atan2(-Es.x,-Es.z),M=Math.hypot(Es.x,Es.z)/Es.y;let u=n.quality==="low",_=u?Co.low:Co.full;const y=X=>Math.ceil((X+Nc)/Br)+1,x=y(Co.full),m=[],E=ca.length,v=[];for(let X=0;X<la;X+=1)for(let _e=0;_e<E-1;_e+=1){const xe=X*E+_e;v.push(xe,xe+1,xe+E,xe+1,xe+E+1,xe+E)}for(let X=0;X<x;X+=1){const _e=new Et,xe=new Bt,Ce=(la+1)*E,ze=new Zt(new Float32Array(Ce*3),3),it=new Zt(new Float32Array(Ce*3),3),Ze=new Zt(new Float32Array(Ce*3),3),G=new Zt(new Float32Array(Ce*2),2);xe.setAttribute("position",ze),xe.setAttribute("normal",Ze),xe.setAttribute("color",it),xe.setAttribute("uv",G),xe.setIndex(v);const At=new ot(xe,r);At.receiveShadow=!0,At.frustumCulled=!1;const Ke=new qr(a,s,Uc.full),ct=new qr(o,e.rock,12),Te=new qr(c,e.darkWood,2);for(const P of[Ke,ct,Te])P.frustumCulled=!1,_e.add(P);Te.castShadow=!0;const et=new qr(g,e.shade,Uc.full+14);et.frustumCulled=!1,et.renderOrder=1;const Ne=p.clone();_e.add(et,Ne);const $e=new ot(f,e.iron);$e.frustumCulled=!1,_e.add(At,$e),t.add(_e),m.push({index:-9999,some:{pines:0,shades:0},whole:{pines:0,shades:0},mesh:At,place:ze,tint:it,face:Ze,uv:G,pines:Ke,rocks:ct,poles:Te,shades:et,cabin:Ne,holder:_e})}const S=new Ft,R=new Ft;R.rotation.order="YXZ";const A=new Q,I=X=>{const _e=u?X.some:X.whole;X.pines.count=_e.pines,X.shades.count=_e.shades},C=(X,_e)=>{X.index=_e;const xe=_e*Br,{place:Ce,tint:ze,face:it,uv:Ze}=X;for(let T=0;T<=la;T+=1){const Z=xe+T/la*Br;for(let ce=0;ce<E;ce+=1){const se=ca[ce],me=T*E+ce,Ee=ga(se,Z);Ce.setXYZ(me,se,Ee,-(Z-xe));const oe=.8;A.set((ga(se-oe,Z)-ga(se+oe,Z))/(2*oe),1,(ga(se,Z+oe)-ga(se,Z-oe))/(2*oe)).normalize(),it.setXYZ(me,A.x,A.y,A.z);const ue=1-hi(.55,.85,A.y),Me=Math.abs(se)<3?.62:0,k=Math.max(ue,Me),N=Ri(se*.3,Z*.3)*.14;ze.setXYZ(me,.92-k*(.68-N),.95-k*(.69-N),1-k*(.68-N)),Ze.setXY(me,se/7,Z/7.5)}}Ce.needsUpdate=!0,ze.needsUpdate=!0,it.needsUpdate=!0,Ze.needsUpdate=!0;const G=Ki(_e*7919+13);let At=0;const Ke=(T,Z)=>{let ce=0;for(;ce<E-2&&ca[ce+1]<T;)ce+=1;const se=Math.min(1,Math.max(0,(T-ca[ce])/(ca[ce+1]-ca[ce]))),me=Math.min(la-.001,Math.max(0,(Z-xe)/Br*la)),Ee=Math.floor(me),oe=Ce.getY(Ee*E+ce)*(1-se)+Ce.getY(Ee*E+ce+1)*se,ue=Ce.getY((Ee+1)*E+ce)*(1-se)+Ce.getY((Ee+1)*E+ce+1)*se;return oe+(ue-oe)*(me-Ee)},ct=(T,Z,ce,se)=>{const me=ce*M,Ee=Ke(T+Math.sin(w)*me*.7,Z-Math.cos(w)*me*.7)-Ke(T,Z);R.position.set(T,Ke(T,Z)+.16,-(Z-xe)),R.rotation.set(-Math.atan2(Ee,me*.7),w,0),R.scale.set(se,1,me),R.updateMatrix(),X.shades.setMatrixAt(At,R.matrix),At+=1},Te=xe+20+G()*50,et=(G()<.5?-1:1)*(21+G()*13),Ne=_e>1&&G()<.42&&Te<In-320&&ma(Te-30,et)+ma(Te+30,et)<.01;X.cabin.visible=Ne,Ne&&(X.cabin.position.set(et,Ke(et,Te)+.25,-(Te-xe)),X.cabin.rotation.y=(G()-.5)*.9+(et>0?Math.PI/2:-Math.PI/2),ct(et,Te,4.4,9));let $e=0;const P=[];for(let T=0;T<Uc.full;T+=1){T===Uc.low&&(X.some.pines=$e);const Z=G()<.5?-1:1,ce=14.5+Math.pow(G(),1.4)*104,se=xe+G()*Br,me=Z*ce,Ee=Ri(me*.02+70,se*.014+3),oe=ma(se,me)>.02||Ee<.4||se>In-180&&ce<46,ue=.75+G()*1.15,[Me,k,N,W]=[(G()-.5)*.09,G()*6,(G()-.5)*.09,.9+G()*.4];oe||Ne&&Math.abs(me-et)<7&&Math.abs(se-Te)<7||(S.position.set(me,Ke(me,se)-.1,-(se-xe)),S.rotation.set(Me,k,N),S.scale.set(ue,ue*W,ue),S.updateMatrix(),X.pines.setMatrixAt($e,S.matrix),$e+=1,P.push([me,se,ue*W*5.6,ue*4.4]))}X.whole.pines=$e;for(let T=0;T<12;T+=1){const Z=(G()<.5?-1:1)*(10+G()*40),ce=xe+G()*Br,se=ce>In-180&&Math.abs(Z)<24?0:.5+G()*G()*3;S.position.set(Z,Ke(Z,ce),-(ce-xe)),S.rotation.set(G()*3,G()*6,0),S.scale.setScalar(se),S.updateMatrix(),X.rocks.setMatrixAt(T,S.matrix),se>0&&ct(Z,ce,se*1.3,se*3.2)}X.some.shades=At+X.some.pines;for(const[T,Z,ce,se]of P)ct(T,Z,ce,se);X.whole.shades=At,I(X);for(let T=0;T<2;T+=1)S.position.set(-9.2,-.95,-T*45),S.rotation.set(0,0,0),S.scale.setScalar(ma(xe+T*45,-9.2)>.3?0:1),S.updateMatrix(),X.poles.setMatrixAt(T,S.matrix);X.shades.instanceMatrix.needsUpdate=!0,X.pines.instanceMatrix.needsUpdate=!0,X.rocks.instanceMatrix.needsUpdate=!0,X.poles.instanceMatrix.needsUpdate=!0},z=new St,F=e.steel.clone();F.bumpMap=null;for(const X of[-.75,.75])z.beam(F,.07,.13,X,.08,-510,Nc,4);for(const X of z.weld(t))X.castShadow=!1;const $=.9,V=new qr(new St().box(e.darkWood,2.6,.12,.26,0,0,0).one(),e.darkWood,Hr.full);V.receiveShadow=!0,V.frustumCulled=!1;const D=Array.from({length:Hr.full},(X,_e)=>_e-Hr.full*.72).sort((X,_e)=>Math.abs(X+29)-Math.abs(_e+29));for(let X=0;X<Hr.full;X+=1)S.position.set(0,-.02,D[X]*$),S.rotation.set(0,0,0),S.scale.setScalar(1),S.updateMatrix(),V.setMatrixAt(X,S.matrix);t.add(V);const H=new Et,B=new St,K=fh+10;for(const X of[-1,1]){B.beam(e.red,.35,.5,X*2.5,-.35,-K,0,3),B.beam(e.red,.18,.18,X*2.75,1.15,-K,0,3),B.beam(e.red,.3,.4,X*2.2,-5.2,-K,0,3);for(let _e=0;_e<=40;_e+=1){const xe=-(_e/40)*K;B.box(e.red,.14,1.5,.14,X*2.75,.45,xe),_e<40&&B.bar(e.red,.09,X*2.35,_e%2?-5.1:-.5,xe,X*2.35,_e%2?-.5:-5.1,xe-K/40,5)}}for(let X=0;X<=25;X+=1)B.box(e.iron,5,.22,.3,0,-.32,-(X/25)*K);for(let X=1;X<5;X+=1){const _e=-(X/5)*K;for(const xe of[-1,1])for(const Ce of[-1,1])B.bar(e.red,.24,xe*2.2,-5.2,_e+Ce*1.4,xe*6.2,-66,_e+Ce*3.4,6);for(let xe=0;xe<5;xe+=1){const Ce=-10-xe*11,ze=2.2+(-5.2-Ce)/61*4;B.box(e.red,ze*2,.24,.24,0,Ce,_e),B.bar(e.red,.1,-ze,Ce,_e,ze+.7,Ce-11,_e,5),B.bar(e.red,.1,ze,Ce,_e,-ze-.7,Ce-11,_e,5)}}for(const X of B.weld(H))X.castShadow=!1,X.frustumCulled=!1;t.add(H);const te=new Vt({color:3803654,emissive:16722452,emissiveIntensity:5}),ve=X=>{const _e=new Et,xe=new St,Ce=X==="portal"?e.red:e.darkWood;if(xe.box(Ce,.3,rn+1.8,.3,-2.75,rn/2-.4,0).box(Ce,.3,rn+1.8,.3,2.75,rn/2-.4,0),xe.box(Ce,6,.42,.34,0,rn+.21,0),xe.bar(Ce,.09,-2.7,rn-1,0,-1.7,rn+.05,0).bar(Ce,.09,2.7,rn-1,0,1.7,rn+.05,0),X==="shed"){xe.box(e.darkWood,6.6,.12,9,0,rn+.5,0),xe.box(e.snow,6.7,.3,9,0,rn+.68,0,5);for(const Ze of[-1,1])xe.box(e.darkWood,.1,1.3,9,Ze*2.95,2.2,0)}else xe.box(e.snow,5.9,.12,.36,0,rn+.47,0);const ze=new Pn(.045,.4,5).rotateX(Math.PI),it=Ki(X.length);for(let Ze=0;Ze<13;Ze+=1)xe.add(e.steel,ze,-2.4+Ze*.4,rn-.1,.1,0,0,0,1,.5+it(),1);xe.add(te,new gt(.13,12,8),-2.1,rn-.16,.12).add(te,new gt(.13,12,8),2.1,rn-.16,.12),xe.weld(_e);for(const Ze of[-2.1,2.1]){const G=new wl(new Qa({map:i,color:16723992,transparent:!0,opacity:.9,blending:Xn,depthWrite:!1,fog:!1}));G.position.set(Ze,rn-.16,.2),G.scale.setScalar(1.7),_e.add(G)}return _e.visible=!1,t.add(_e),_e},we={gantry:[0,1,2,3,4,5].map(()=>ve("gantry")),shed:[0,1,2,3,4,5,6,7,8,9].map(()=>ve("shed")),portal:[0,1,2,3].map(()=>ve("portal"))};let J=[];const Y=new Et,L=new St,ee=pa+34;L.box(e.rock,7,1.5,ee,5.6,.25,ee/2-16,4),L.box(e.wood,7.1,.1,ee,5.6,1.03,ee/2-16,2),L.box(e.snow,3,.1,ee,7.7,1.1,ee/2-16,6),L.box(e.rock,6,5.4,34,13,2.2,38,3);for(const X of[-1,1])L.box(e.snow,4.6,.35,36,13+X*1.9,5.9,38,6,0,0,-X*.55);L.box(e.rock,5.4,9.5,5.4,13,4.2,16,3),L.add(e.snow,new Pn(4.6,4,4).rotateY(Math.PI/4),13,10.9,16);for(let X=0;X<6;X+=1){const _e=24+X*6;L.bar(e.green,.12,6.6,1,_e,6.6,4.9,_e,8),L.bar(e.green,.08,6.6,4,_e,8.4,4.9,_e,6)}L.box(e.green,4.6,.16,33,8,5,39,3,0,0,.08),L.box(e.snow,4.7,.16,33,8,5.14,39,5,0,0,.08),L.box(e.red,4,.5,.5,0,1.15,-15).box(e.darkWood,.5,2.4,.8,-1.2,.6,-15.4).box(e.darkWood,.5,2.4,.8,1.2,.6,-15.4);for(let X=0;X<9;X+=1)L.add(d,new vn(1.5,1.9).rotateY(-Math.PI/2),9.95,2.9,23.5+X*3.6).box(e.darkWood,.1,.12,1.8,9.92,1.88,23.5+X*3.6);const ae=a3(n),Ae=new Vt({map:ae,emissive:16770222,emissiveMap:ae,emissiveIntensity:1.1,roughness:.4});L.add(Ae,new Lr(1.3,28).rotateY(-Math.PI/2),10.24,7.4,16),L.add(e.brass,new gn(1.32,.1,8,32).rotateY(Math.PI/2),10.2,7.4,16),L.box(e.iron,.06,1,.1,10.16,7.8,16).box(e.iron,.06,.1,.75,10.16,7.4,16.3);const Oe=new Vt({color:4204556,emissive:16760944,emissiveIntensity:5}),O=[2,20,40,60,80,100,120];for(const X of O)L.bar(e.iron,.07,3.6,1,X,3.6,4.6,X,8).bar(e.iron,.045,3.6,4.5,X,3,4.75,X,6),L.add(Oe,new gt(.17,14,10),2.95,4.55,X).add(e.iron,new Pn(.33,.22,14),2.95,4.8,X);L.weld(Y);const he=new ot(new vn(5.2,1),new Vt({map:hv(n,"FAR HARROW"),roughness:.6,emissive:16777215,emissiveMap:hv(n,"FAR HARROW"),emissiveIntensity:.35,side:Jn}));he.position.set(6.55,3.9,60),he.rotation.y=-Math.PI/2,Y.add(he);for(const X of O){const _e=new wl(new Qa({map:i,color:16756832,transparent:!0,opacity:.8,blending:Xn,depthWrite:!1,fog:!1}));_e.position.set(2.95,4.5,X),_e.scale.setScalar(3),Y.add(_e);const xe=new ot(new vn(9,14).rotateX(-Math.PI/2),new lr({map:i,color:16752720,transparent:!0,opacity:.35,blending:Xn,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));xe.position.set(5.6,1.17,X),Y.add(xe)}const ge=f3(e);Y.add(ge.group),Y.visible=!1,t.add(Y);let ye=0;const Ie=X=>{const _e=Math.floor((X-Nc)/Br),xe=y(_);for(let Ce=0;Ce<x;Ce+=1){const ze=_e+Ce,it=m[(ze%x+x)%x];it.holder.visible=Ce<xe,!(Ce>=xe)&&(it.index!==ze&&C(it,ze),it.holder.position.z=X-ze*Br)}};V.count=u?Hr.low:Hr.full;const Ge={group:t,gorge:0,detail(X){u=X,_=X?Co.low:Co.full,V.count=X?Hr.low:Hr.full;for(const _e of m)I(_e);Ie(ye)},setBeams(X){J=X},update(X,_e){ye=X,Ie(X),V.position.z=X%$,Ge.gorge=ma(X-40,12),H.position.z=X-(gi-2),H.visible=H.position.z>-_&&H.position.z-K<Nc;const xe={gantry:0,shed:0,portal:0};for(const Ce of[we.gantry,we.shed,we.portal])for(const ze of Ce)ze.visible=!1;for(const Ce of J){const ze=X-Ce.at;if(ze>130||ze<-Math.min(_,420))continue;const it=we[Ce.kind];if(xe[Ce.kind]>=it.length)continue;const Ze=it[xe[Ce.kind]];xe[Ce.kind]+=1,Ze.visible=!0,Ze.position.z=ze}Y.position.z=X-In,Y.visible=Y.position.z>-_-40,Y.visible&&ge.update(_e,X>=In-40),te.emissiveIntensity=3.5+Math.sin(_e*8)*2}};return Ge}const ua=(n,e,t,i)=>{const r=new Et;return r.position.set(e,t,i),n.add(r),r};function g3(n,e,t,i){const r=new Et,s=Ul(n),a=new Vt({color:795184,emissive:9431295,emissiveIntensity:6,roughness:.3}),o=(y,x)=>new Vt({map:e.snow.map,bumpMap:e.rock.bumpMap,bumpScale:2.2,color:y,roughness:.3,metalness:.12,emissive:x,emissiveIntensity:1,flatShading:!0,transparent:!0}),l=(y,x,m,E,v,S)=>{const R=new wl(new Qa({map:s,color:y,blending:Xn,depthWrite:!1,transparent:!0,opacity:.6}));return R.position.set(E,v,S),R.scale.setScalar(x),m.add(R),R},c=y=>{const x=o(y?8368860:4353950,y?1854072:929874),m=Ki(y?77:12),E=new Et;E.scale.setScalar(y?1.55:1.08);const v=new ot(new vn(1.1,2).rotateX(-Math.PI/2),e.shade);v.position.y=.03,v.renderOrder=1,E.add(v);const S=ua(E,0,.62,0),R=new St;R.add(x,new gt(.24,12,9),0,.03,.3,0,0,0,.86,1.05,1.25),R.add(x,new pi(.17,.42,4,10).rotateX(Math.PI/2),0,.03,-.08),R.add(x,new gt(.19,12,8),0,.02,-.42,0,0,0,.9,1,1.15),R.add(x,new pi(.13,.22,4,10),0,.2,.52,.85);const A=new Pn(.045,.3,4);for(let D=0;D<16;D+=1){const H=-1.9+D/15*3.8;R.add(x,A,Math.sin(H)*.19,.17+Math.cos(H)*.17,.4-m()*.08,-.95,0,-H*.7,1,.8+m()*.7,1)}for(let D=0;D<11;D+=1)R.add(x,A,(m()-.5)*.1,.24,.28-D*.078,-.75,0,(m()-.5)*.6,.9,.55+m()*.6,.9);R.weld(S);const I=ua(S,0,.36,.66),C=new St;C.add(x,new gt(.145,12,9),0,0,0,0,0,0,.95,.9,1.1),C.add(x,new _t(.05,.095,.26,7).rotateX(Math.PI/2),0,-.03,.2),C.add(x,new _t(.03,.055,.2,6).rotateX(Math.PI/2),0,-.1,.16,.22);for(const D of[-1,1])C.add(x,new Pn(.055,.2,4),D*.085,.16,-.03,-.12,0,-D*.18),C.add(a,new gt(.024,8,6),D*.068,.035,.125),C.add(a,new Pn(.011,.06,4).rotateX(Math.PI),D*.032,-.085,.29);if(y)for(let D=0;D<9;D+=1){const H=-1.3+D/8*2.6;C.add(x,new Pn(.03,.42,5),Math.sin(H)*.13,.13+Math.cos(H)*.12,-.05,-.35,0,-H*.8,1,.7+D%2*.5,1)}C.weld(I);const z=l(7331071,.75,I,0,.03,.2),F=ua(S,0,.08,-.6),$=new St;$.add(x,new Pn(.085,.4,7).rotateX(-Math.PI/2),0,0,-.27).add(x,new Pn(.09,.2,7).rotateX(Math.PI/2),0,0,.02),$.weld(F);const V=[];for(const D of[!0,!1])for(const H of[!0,!1]){const B=ua(S,(H?-1:1)*.13,-.04,D?.34:-.42);new St().add(x,new pi(D?.06:.08,.2,3,7),0,-.13,0).weld(B);const K=ua(B,0,-.28,0);new St().add(x,new pi(.042,.2,3,6),0,-.13,0).add(x,new gt(.06,7,5),0,-.27,.03,0,0,0,1,.6,1.3).weld(K),V.push({top:B,low:K,front:D,left:H})}return E.visible=!1,r.add(E),{root:E,body:S,head:I,tail:F,legs:V,coat:x,shine:z,stride:m()*6,spin:0}},h=()=>{const y=o(15004415,3893132),x=new Et;x.scale.setScalar(1.35);const m=new St;m.add(y,new gt(.17,12,9),0,0,0,0,0,0,.95,.9,1.5),m.add(y,new gt(.14,12,9),0,.06,.25),m.add(y,new Lr(.12,12),-.05,.07,.385,0,-.25).add(y,new Lr(.12,12),.05,.07,.385,0,.25),m.add(a,new gt(.035,8,6),-.055,.085,.385).add(a,new gt(.035,8,6),.055,.085,.385),m.add(e.steel,new Pn(.02,.07,5).rotateX(2.4),0,.03,.4);for(let R=0;R<5;R+=1)m.add(y,new di(.06,.012,.3),(R-2)*.05,0,-.36,0,(R-2)*.13);for(const R of[-1,1])m.add(e.steel,new Pn(.02,.12,5).rotateX(Math.PI-.5),R*.07,-.17,.08);m.weld(x);const E=[-1,1].map(R=>{const A=ua(x,R*.1,.05,.05),I=new St;I.add(y,new pi(.035,.62,3,6).rotateZ(Math.PI/2),R*.36,0,.06);for(let C=0;C<9;C+=1){const z=.12+C*.075;I.add(y,new di(.095,.012,.3+Math.sin(C/8*2.4)*.12),R*z,0,-.12,0,-R*C*.07)}return I.weld(A),A}),v=l(16752704,.7,x,0,-.22,.1),S=l(10479871,.9,x,0,.08,.42);return x.visible=!1,r.add(x),{root:x,wings:E,coat:y,ember:v,shine:S,spin:0}},f=Array.from({length:Cn.most},()=>c(!1)),d=c(!0),p=[0,1,2,3].map(()=>h()),g=(y,x,m,E,v,S,R,A)=>t.emit({x:y,y:x,z:m,vx:E,vy:v,vz:S,life:.7,size:R,grow:.9,r:.62,g:.76,b:.95,alpha:A}),w=(y,x,m,E,v)=>{y.root.visible=!0;const S=x.state==="chase";y.root.position.set(x.x,S?ga(x.x,v.s-x.z)+.05:x.y,x.z),y.root.rotation.set(0,x.facing,0);const R=S?1:x.state==="prowl"?Math.min(1,Math.abs(x.vz)/4):0;y.stride+=m*(S?17:4+R*11);const A=y.stride;let I=0,C=Math.sin(A)*.12*R,z=-C*.8,F=0,$=.5-R*.4;x.state==="smother"&&(I=.2,C=.18,z=.35+Math.sin(E*14)*.14,$=-.4),x.state==="crouch"&&(I=.24,C=.16+Math.sin(E*46)*.012,z=-.2,$=-.9),(x.state==="spring"||x.state==="leap")&&(F=1,C=x.state==="leap"?-.35+Math.min(1,x.t/Cn.leap)*.6:-.12),x.state==="recover"&&(z=Math.sin(E*22)*.3,I=.08),y.body.position.y=.62-I+Math.abs(Math.cos(A))*.07*R,y.body.rotation.x=C,y.head.rotation.x=z,y.head.rotation.y=x.state==="recover"?Math.sin(E*26)*.35:0,y.tail.rotation.x=$+Math.sin(E*7)*.1;for(const V of y.legs){const D=A+(V.front?0:2.5)+(V.left?.55:0),H=Math.sin(D)*.95*R;V.top.rotation.x=H+F*(V.front?-1.25:1.1)-I*(V.front?2.6:-1.9)-C,V.low.rotation.x=(V.front?-1:1)*Math.max(0,Math.cos(D))*.9*R+I*(V.front?4.4:-4.2)-F*(V.front?-.25:.3)}x.state==="flung"?(y.spin+=m*9,y.root.rotation.set(y.spin,x.facing,y.spin*.7)):y.spin=0,y.coat.emissiveIntensity=.85+x.struck*7+(x.state==="crouch"?.35+Math.sin(E*30)*.35:0),y.shine.material.opacity=x.state==="crouch"?.75:.45,y.shine.scale.setScalar(x.state==="crouch"?.95:.7),S&&Math.random()<m*26?g(x.x,y.root.position.y+.15,x.z+.4,(Math.random()-.5)*2,1.4,v.speed*.6,.5,.35):x.state==="smother"&&Math.random()<m*34?g(x.x+Math.sin(x.facing)*.8+(Math.random()-.5)*.4,x.y+.6+Math.random()*.6,x.z+Math.cos(x.facing)*.8,(Math.random()-.5)*1.4,.3,1.2,.35,.6):!S&&Math.random()<m*(x.old?22:7)&&g(x.x+(Math.random()-.5)*.4,x.y+.5+Math.random()*.5,x.z,0,.3,3,.35,.3)},M=(y,x,m,E)=>{if(y.root.visible=!0,y.root.position.set(x.x,x.y,x.z),x.state==="flung")y.spin+=m*11,y.root.rotation.set(y.spin,y.spin*.6,y.spin*.3);else{y.spin=0;const S=Math.hypot(x.vx,x.vz);y.root.rotation.set(S>.5?-Math.atan2(x.vy,S)*.7:0,Math.atan2(x.vx,x.vz),0,"YXZ"),x.state==="glide"&&(y.root.rotation.y=Math.atan2(-x.side*.3,-x.from))}const v=x.state==="dive"?.55+Math.sin(E*9)*.06:Math.sin(E*11+x.id)*.65;y.wings.forEach((S,R)=>{const A=R===0?-1:1;S.rotation.z=A*v,S.rotation.y=x.state==="dive"?A*.55:0}),y.ember.visible=x.carries,y.coat.emissiveIntensity=x.state==="flung"?5:1,y.shine.material.opacity=x.state==="dive"?.95:.45,y.shine.scale.setScalar(x.state==="dive"?1.3:.8),x.state==="dive"&&Math.random()<m*40&&g(x.x,x.y,x.z,0,0,0,.3,.4),x.carries&&Math.random()<m*40&&i.emit({x:x.x,y:x.y-.25,z:x.z,vx:0,vy:.4,vz:2,life:.6,size:.1,r:2.6,g:1.1,b:.3})},u=[...f,d,...p].map(y=>({root:y.root,size:y.root.scale.x}));let _=!1;return{group:r,warm(y){_=!0;for(const{root:x}of u)x.visible=!0,x.position.copy(y),x.scale.setScalar(.001)},update(y,x,m,E){if(_){_=!1;for(const{root:S,size:R}of u)S.scale.setScalar(R)}for(const S of f)S.root.visible=!1;for(const S of p)S.root.visible=!1;d.root.visible=!1;let v=0;for(const S of m.pack.wolves){const R=S.old?d:v<f.length?f[v]:null;if(S.old||(v+=1),!R)continue;w(R,S,y,x,m);const A=R.root.position.distanceTo(E);R.coat.opacity=Math.max(.3,Math.min(1,(A-(S.old?2.8:1.5))/1.8))}m.pack.owls.forEach((S,R)=>{R<p.length&&M(p[R],S,y,x)})}}}function v3(n){const e=(V,D=.92)=>new Vt({map:n.cloth.map,bumpMap:n.cloth.bump,bumpScale:1.5,color:V,roughness:D}),t=e(3099256),i=e(3814704),r=e(4860954,.55),s=e(12729122),a=e(14195314,.7),o=e(9143160);for(const V of[t,s,a])V.emissive.copy(V.color),V.emissiveIntensity=.06;const l=new Et,c=new Et;l.add(c);const h=(V,D,H,B)=>{const K=new Et;return K.position.set(D,H,B),V.add(K),K},f=h(c,0,.82,0),d=h(f,0,0,0),p=new St;p.add(t,new pi(.235,.3,6,16),0,.33,0,0,0,0,1.08,1,.82),p.add(t,new _t(.245,.36,.42,18,1,!1),0,-.03,0,0,0,0,1,1,.85),p.add(r,new gn(.25,.035,8,24).rotateX(Math.PI/2),0,.16,0,0,0,0,1.04,1.3,.86),p.add(n.brass,new di(.09,.07,.03),0,.16,.225);for(let V=0;V<3;V+=1)for(const D of[-1,1])p.add(n.brass,new gt(.02,8,6),D*.075,.27+V*.1,.19);p.add(t,new gn(.14,.06,8,18).rotateX(Math.PI/2),0,.59,0),p.add(s,new gn(.135,.055,8,18).rotateX(Math.PI/2),0,.63,0,.15),p.weld(d);const g=h(d,0,.74,.01),w=new St;w.add(a,new gt(.15,20,14),0,.03,0,0,0,0,.95,1.08,1),w.add(a,new gt(.035,10,8),0,.02,.15),w.add(o,new gt(.13,14,10),0,-.055,.055,0,0,0,.95,.75,.9),w.add(o,new gt(.152,16,10),0,.035,-.02,0,0,0,1,1,1),w.add(t,new _t(.185,.16,.1,20),0,.17,-.01),w.add(r,new _t(.163,.163,.045,20),0,.115,0),w.add(r,new _t(.16,.16,.02,20,1,!1,-1.1,2.2),0,.1,.055,.18,0,0,1,1,1.25);for(const V of[-1,1])w.add(n.brass,new gn(.045,.013,8,16),V*.055,.17,.165),w.add(n.steel,new Lr(.043,14),V*.055,.17,.167);w.weld(g);const M=(V,D,H,B,K,te,ve,we,J)=>{const Y=h(V,D,H,0);new St().add(B,new pi(ve,we-ve,4,12),0,-we/2,0).weld(Y);const L=h(Y,0,-we,0),ee=new St().add(K,new pi(ve*.88,we-ve,4,12),0,-we/2,0);return J?ee.add(te,new pi(.075,.13,4,10).rotateX(Math.PI/2),0,-we+.02,.05).add(te,new _t(.095,.085,.2,12),0,-we+.14,0):ee.add(te,new gt(.075,12,8),0,-we+.02,0).add(te,new _t(.085,.075,.09,12),0,-we+.09,0),ee.weld(L),{top:Y,mid:L}},u=[M(f,-.12,0,i,i,r,.1,.39,!0),M(f,.12,0,i,i,r,.1,.39,!0)],_=[M(d,-.29,.52,t,t,r,.078,.29,!1),M(d,.29,.52,t,t,r,.078,.29,!1)],y=[];let x=h(d,.05,.62,-.13);for(let V=0;V<6;V+=1){const D=h(x,0,0,V===0?0:-.13);new St().add(s,new di(.13-V*.004,.025,.14),0,0,-.065).weld(D),y.push(D),x=D}const m=h(f,-.3,.1,.08);new St().add(n.brass,new _t(.055,.065,.03,12),0,-.2,0).add(n.brass,new Pn(.065,.06,12),0,-.03,0).add(n.brass,new gn(.04,.008,6,12),0,.02,0).weld(m);const E=new Vt({color:4204044,emissive:16753989,emissiveIntensity:5}),v=new ot(new _t(.045,.045,.13,12),E);v.position.y=-.12,m.add(v);const S=new Et;new St().bar(n.wood,.022,0,0,0,0,0,.85,8).add(n.steel,new di(.26,.02,.3),0,-.01,.98).add(n.steel,new di(.02,.06,.3),.13,.02,.98).add(n.steel,new di(.02,.06,.3),-.13,.02,.98).bar(n.wood,.02,-.08,0,0,.08,0,0,6).weld(S),d.add(S);const R=new ot(new Dl(.13,0),n.coal);R.position.set(0,.07,.98),S.add(R);let A=0,I=0,C=0,z=0,F=0;const $=(V,D,H,B)=>V+(D-V)*(1-Math.exp(-H*B));return{group:l,lantern:m,update(V,D){A+=V*(D.grounded?2.6+D.speed*9.5:3),I=$(I,D.ducked?1:0,V,16),z=$(z,D.grounded?0:1,V,14);const H=D.speed*(1-z)*(1-I*.6),B=Math.sin(A),K=Math.sin(D.time*2.1)*.012,te=D.gust*Math.cos(D.facing);C=$(C,te*.3,V,8),c.rotation.z=C+(D.stunned?Math.sin(D.time*25)*.08:0),c.rotation.x=D.falling?c.rotation.x+V*5:$(c.rotation.x,H*.2+(D.stunned?-.45:0),V,12);const ve=Math.sin(D.time*2)*.004;f.position.y=.82-I*.43+Math.abs(Math.cos(A))*.06*H-(D.working!=="none"?.06:0)+ve,d.rotation.x=I*1.05+z*(D.climb>0?.1:.25),d.rotation.y=B*.12*H,d.scale.y=1+K,g.rotation.x=-I*.75,g.rotation.y=(1-H)*Math.sin(D.time*.7)*.25*(1-I),u.forEach((Y,L)=>{const ee=L===0?1:-1,ae=Math.sin(A)*ee;Y.top.rotation.x=-ae*.95*H-I*1.45-z*(ee>0?.9:-.25),Y.mid.rotation.x=Math.max(0,Math.cos(A)*ee)*1.25*H+.12*H+I*2.1+z*(ee>0?1.1:.7)}),F=$(F,D.flash>.25?1:0,V,D.flash>.25?30:9);const we=D.swing>0;if(D.blow>0){const Y=D.blow;d.rotation.y=Y<.22?-(Y/.22)*1.2:-1.2+Math.min(1,(Y-.22)/.42)*2.6,d.rotation.x+=.22,c.rotation.z+=Math.sin(Y*Math.PI)*.12}if(_.forEach((Y,L)=>{const ee=L===0?1:-1;let Ae=Math.sin(A)*ee*.9*H-.1-I*.4-z*.9,Oe=ee*-(.1+z*.75),O=-.35-H*.95-I*.5;if(D.working==="lamp"&&(Ae=L===1?-1.35+Math.sin(D.time*11)*.09:-.95,O=-.45,Oe=ee*.1),D.working==="fire"&&(Ae=L===0?-1.15+Math.sin(D.time*7)*.05:-.5,O=-.35,Oe=ee*.12),D.working==="lever"){const he=Math.sin(D.time*6)*.25;Ae=-.95+he,O=-.5-he,Oe=ee*.18}D.blow>0&&(Ae=-1.15,O=-.25,Oe=ee*.05),F>.05&&L===0&&(Ae=-2.7,O=-.15,Oe=.1),(we||D.inCab&&D.working!=="fire")&&(Ae=-.75-(we?Math.sin(D.swing*Math.PI)*.45:0)+(L===1?.22:0),O=-.75,Oe=ee*.22),Y.top.rotation.x=$(Y.top.rotation.x,Ae,V,20),Y.top.rotation.z=$(Y.top.rotation.z,Oe,V,20),Y.mid.rotation.x=$(Y.mid.rotation.x,O,V,20)}),D.inCab&&D.working!=="fire"){S.scale.setScalar(1);const Y=D.swing,L=we?Y<.45?-Math.sin(Y/.45*Math.PI)*.3:Math.sin((Y-.45)/.55*Math.PI)*.45:0;S.position.set(-.06,.12+(we?Math.sin(Y*Math.PI)*.16:0),.12+L),S.rotation.set(.25-L*.4,0,0),d.rotation.y=we&&Y<.45?Math.sin(Y/.45*Math.PI)*.75:0,d.rotation.x+=L>0?L*.6:0,R.visible=we&&Y>.2&&Y<.62}else D.blow>0?(S.position.set(0,.4,.3),S.rotation.set(-.42,0,.9),S.scale.setScalar(1.15),R.visible=!1):(S.scale.setScalar(1),S.position.set(.22,.72,-.27),S.rotation.set(Math.PI/2+.05,.5,0),R.visible=!1);y.forEach((Y,L)=>{const ee=Math.sin(D.time*11-L*.9)*(.13+L*.03);Y.rotation.x=(L===0?.25-H*.2-d.rotation.x:.03)+ee*.8,Y.rotation.y=ee*.7+D.gust*Math.cos(D.facing)*(L===0?.9:.14)}),m.rotation.x=Math.sin(A)*.35*H-d.rotation.x*.2,m.rotation.z=Math.sin(D.time*3)*.07;const J=D.working==="fire"?.75:0;m.position.set(-.3+J*.1,.1+F*1.15+J*.45,.08+F*.12+J*.62),E.emissiveIntensity=D.fire<.02?.1:1.4+D.fire*4.6+D.glare*9}}}const _3=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,x3=`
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
}`;function y3(){return new Lx(new fn({uniforms:{tDiffuse:{value:null}},vertexShader:_3,fragmentShader:x3,depthTest:!1,depthWrite:!1}))}function M3(n){const e=new T0,t=new gt(20,24,12),i=t.getAttribute("position"),r=new Float32Array(i.count*3);for(let l=0;l<i.count;l+=1){const c=Math.min(1,Math.max(0,i.getY(l)/20*.5+.5));r[l*3]=.05+c*.09,r[l*3+1]=.07+c*.15,r[l*3+2]=.12+c*.27}t.setAttribute("color",new Zt(r,3)),e.add(new ot(t,new lr({side:Nn,vertexColors:!0})));const s=(l,c,h,f,d,p,g)=>{const w=new lr;w.color.setRGB(d,p,g);const M=new ot(new gt(f,12,8),w);M.position.set(l,c,h),e.add(M)};s(-9,12,-9,2.6,5,7,10),s(3,3,14,2.6,9,4,1.4);const a=new bl(n.renderer),o=a.fromScene(e,.04).texture;return a.dispose(),o}function S3(n){const e=t3(n),t=n3(n),i=i3(n),r=e3(n),s=s3(n),a=(o,l,c,h,f)=>new Vt({map:o.map,bumpMap:o.bump,bumpScale:f,color:l,roughness:c,metalness:h});return{iron:a(e,3422788,.42,.8,1.4),red:a(e,9380888,.45,.35,1.2),green:a(e,2312506,.4,.45,1.2),brass:a(e,14263361,.28,.95,.6),steel:a(e,10134445,.32,.9,.6),wood:a(t,16777215,.8,0,2),darkWood:a(t,9075312,.85,0,2),charred:a(t,2760989,.95,0,3),roof:a(i,16777215,.82,.05,2.5),coal:a(s,1908774,.62,.1,3),snow:a(r,16777215,.88,0,2.2),rock:a(s,16777215,.9,0,5),cloth:r3(n),shade:new lr({map:Ul(n),color:264466,transparent:!0,opacity:.72,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-8,polygonOffsetUnits:-40})}}const w3={clear:{drain:.0078,lampLife:205,gustGap:14,push:.85,beams:1.15,harm:.72,stormLow:0,stormHigh:.6,more:0,crouch:.75,oldHealth:3,bonus:1,passes:1},frost:{drain:.009,lampLife:170,gustGap:11.5,push:1,beams:.95,harm:.95,stormLow:.12,stormHigh:.85,more:1,crouch:.6,oldHealth:4,bonus:1.5,passes:2},blizzard:{drain:.0104,lampLife:145,gustGap:9,push:1.12,beams:.8,harm:1.2,stormLow:.45,stormHigh:1,more:1,crouch:.48,oldHealth:5,bonus:2.2,passes:2}},E3=n=>n==="frost"||n==="blizzard"?n:"clear",xf=[{at:0,part:"yard"},{at:560,part:"cutting"},{at:1160,part:"pack"},{at:gi-60,part:"gorge"},{at:gi+fh+130,part:"storm"},{at:4650,part:"old"},{at:In-620,part:"harbour"}];function T3(n){const e=(i,r)=>({at:i,wolves:r,owls:0,old:!1}),t=(i,r)=>({at:i,wolves:0,owls:r,old:!1});return[e(1160,1),e(1980,1+n.more),t(3080,1),e(3400,2),t(3780,1+n.more),{at:4180,wolves:1+n.more,owls:1,old:!1},{at:4650,wolves:0,owls:0,old:!0},t(5120,1+n.more),e(5420,2)]}function pv(n,e){const t=hi(3e3,3700,n)*(1-hi(5500,6050,n));return e.stormLow*(1-hi(5500,6100,n))*(1-t)+e.stormHigh*t}const at={runSpeed:6.6,duckSpeed:2.3,jumpSpeed:7.4,gravity:18,swingTime:.68,lampTime:2,leverTime:3.2,standing:1.72,ducking:.85,coal:.085,blowTime:.44,blowFrom:.36,blowTo:.12,lampFire:.28,lampWarmth:.16,flashFire:.3,flashReach:9,red:.9},yf={kind:"none"},ha=.42,mv=.95,wi={fall:.9,burn:7,reach:.72};class Mf{constructor(e,t){this.x=0,this.y=ka,this.z=2.7,this.vx=0,this.vy=0,this.vz=0,this.facing=Math.PI,this.grounded=!0,this.ducked=!1,this.falling=!1,this.stun=0,this.grip=1,this.pressure=.55,this.speed=21,this.s=0,this.time=0,this.swing=0,this.work=yf,this.working=!1,this.effort=0,this.lamps=[0,0,0],this.wagonOn=!0,this.lantern=.12,this.filling=!1,this.everFilled=!1,this.blow=0,this.flash=0,this.coals=[],this.storm=0,this.part="yard",this.gust=0,this.gustSide=1,this.gustWarn=0,this.beams=[],this.beamIn=99,this.flareWarn=0,this.flare=0,this.score=0,this.progress=0,this.coalFed=0,this.relit=0,this.dodged=0,this.hits=0,this.wolvesDown=0,this.owlsDown=0,this.oldDown=!1,this.blown=0,this.cutAt=0,this.ending=null,this.events=[],this.coyote=0,this.jumpWanted=0,this.gustIn=22,this.gustLeft=0,this.nextBeam=0,this.warnedBeam=-1,this.metBeam=-1,this.flareIn=4,this.fallFor=0,this.valve=0,this.everLit=[!1,!1,!1],this.saidBridge=!1,this.saidStation=!1,this.safe=0,this.met=new Set,this.nextComing=0,this.nextPart=1,this.coalIn=2,this.saidRed=!1,this.scattered=!1,this.calm=1,this.usedLast=!1,this.askedUse=!1,this.weather=w3[t],this.rand=Ki(e),this.beams=$A(this.rand,this.weather.beams),this.schedule=T3(this.weather),this.pack=new jA(this.weather,this.rand),this.storm=pv(0,this.weather)}get lit(){return this.lamps.filter(e=>e>0).length}get inCab(){return this.z<Hu+.5}get sheltered(){return this.z<Zo-1}get toBridge(){return Math.max(0,gi-this.s)}get toStation(){return Math.max(0,In-this.s)}get inRed(){return this.pressure>at.red}get byWagon(){return this.wagonOn&&this.z>Dn.z1-3.6&&!this.falling}get height(){return this.ducked?at.ducking:at.standing}get tooHigh(){const e=this.grounded?this.y:Vn(this.x,this.z,this.wagonOn);return e!==null&&e+at.ducking>rn}say(e){this.events.push(e)}hurt(e){this.grip=Math.max(0,this.grip-e*this.weather.harm),this.stun=.55,this.safe=1.1,this.blow=0,this.effort=0,this.hits+=1}step(e,t){if(this.events.length=0,this.ending||(this.time+=e,this.safe=Math.max(0,this.safe-e),this.runEngine(e),!this.falling&&this.outOfTime()))return;this.unfold(e),this.gusts(e);const i=this.z;this.walk(e,t),this.passBeams(e,i),this.burn(e),this.carryFire(e),this.fight(e,t),this.pack.step(e,this),this.burningCoal(e),this.labour(e,t);const r=.55*(this.s/In)+.1*this.everLit.filter(Boolean).length+(this.wagonOn?0:.14);this.progress=Math.max(this.progress,Math.min(.99,r)),this.judge()}runEngine(e){const t=1+.45*(this.s/In);this.pressure=Math.max(0,this.pressure-this.weather.drain*t*e);const i=this.s;let r=15.5+this.pressure*9+(this.inRed?2.5:0);this.toStation<260&&(r=Math.min(r,Math.sqrt(2*1.35*this.toStation)+.4)),this.speed+=qt(r-this.speed,-3*e,1.4*e),this.s+=this.speed*e,this.score+=(this.s-i)*(this.inRed?.4:.2),!this.saidBridge&&this.toBridge<700&&(this.saidBridge=!0,this.say({type:"whistle"})),i<gi&&this.s>=gi&&this.say({type:"bridge"}),!this.saidStation&&this.toStation<700&&(this.saidStation=!0,this.say({type:"station"})),this.valve=Math.max(0,this.valve-e);for(let s=0;s<this.lamps.length;s+=1)this.lamps[s]<=0||this.dimLamp(s,e/this.weather.lampLife*(1+this.storm*.35))}dimLamp(e,t){this.toStation<200||(this.lamps[e]=Math.max(0,this.lamps[e]-t),this.lamps[e]<=0&&(this.blown+=1,this.say({type:"blown",lamp:e})))}gusts(e){if(this.gustLeft>0){this.gustLeft-=e,this.gust=Math.min(1,this.gust+e*3),this.gustLeft<=0&&(this.gustIn=this.weather.gustGap*(1-this.storm*.3)+this.rand()*6);return}if(this.gust=Math.max(0,this.gust-e*2),this.gustWarn>0){if(this.gustWarn-=e,this.gustWarn<=0){this.gustWarn=0,this.gustLeft=2.3,this.say({type:"gust"});for(let t=0;t<this.lamps.length;t+=1)this.lamps[t]>0&&this.dimLamp(t,.05)}return}this.gustIn-=e,this.gustIn<=0&&this.toStation>250&&(this.gustWarn=1.5,this.gustSide=this.rand()<.5?-1:1,this.say({type:"gustwarn"}))}walk(e,t){if(this.stun=Math.max(0,this.stun-e),this.jumpWanted=t.jump?.12:Math.max(0,this.jumpWanted-e),this.falling){this.fallFor+=e,this.vy-=at.gravity*e,this.y+=this.vy*e,this.x+=this.vx*e,this.vz+=(this.speed-this.vz)*Math.min(1,e*2.5),this.z+=this.vz*e;return}this.ducked=t.duck&&this.grounded;const i=this.stun<=0,r=(this.ducked?at.duckSpeed:at.runSpeed)*(this.swing>0||this.working?.12:this.blow>0?.7:1);let s=i?t.x*r:0;const a=i?t.z*r:0,o=Vn(this.x,this.z,this.wagonOn);this.grounded&&o!==null&&!this.sheltered&&Vn(this.x+Math.sign(s||1)*.36,this.z,this.wagonOn)===null&&s!==0&&(s*=.3);const l=this.ducked?.25:this.stun>0?.3:2.9;this.sheltered||(s+=this.gust*this.gustSide*l*this.weather.push);const c=1-Math.exp(-e*(this.grounded?13:5));if(this.vx+=(s-this.vx)*c,this.vz+=(a-this.vz)*c,this.jumpWanted>0&&i&&!this.ducked&&(this.grounded||this.coyote>0)&&(this.vy=at.jumpSpeed,this.grounded=!1,this.coyote=0,this.jumpWanted=0,this.say({type:"jump"})),this.moveAxis(this.vx*e,0,t.x*this.vx>0),this.moveAxis(0,this.vz*e,t.z*this.vz>0),this.z<ov&&(this.z=ov,this.vz=Math.max(0,this.vz)),this.sheltered){const d=this.z<Hu?1.05:1.15;Math.abs(this.x)>d&&(this.x=Math.sign(this.x)*d,this.vx=0)}const h=Vn(this.x,this.z,this.wagonOn);if(this.grounded)h===null||h<this.y-ha&&!this.ducked?(this.grounded=!1,this.coyote=.13,this.vy=0):this.y+=(h-this.y)*Math.min(1,e*(h<this.y-ha?13:22));else if(this.coyote=Math.max(0,this.coyote-e),this.vy-=at.gravity*e,this.y+=this.vy*e,h!==null&&this.vy<=0&&this.y<=h){const d=this.vy<-6;this.y=h,this.vy=0,this.grounded=!0,d&&(this.stun=Math.max(this.stun,.08)),this.say({type:"land"})}if(Math.hypot(s,a)>.6&&i&&!this.working&&this.blow<=0){let p=(Math.atan2(t.x,t.z)-this.facing)%(Math.PI*2);p>Math.PI&&(p-=Math.PI*2),p<-Math.PI&&(p+=Math.PI*2),Math.hypot(t.x,t.z)>.1&&(this.facing+=p*Math.min(1,e*13))}this.y<2.3&&this.vy<0&&!this.grounded&&!this.sheltered&&this.catchEdge()||this.y<2&&!this.sheltered&&(h===null||h>this.y+mv)&&this.letGo()}moveAxis(e,t,i){if(e===0&&t===0)return;const r=this.x+e,s=this.z+t,a=Vn(r,s,this.wagonOn);if(this.ducked&&this.grounded&&(a===null||a<this.y-ha&&!i)){e!==0?this.vx=0:this.vz=0;return}if(a!==null&&a>this.y+(this.grounded?ha:.05)){const o=Vn(this.x,this.z,this.wagonOn),l=o!==null&&o>this.y+ha;if(!this.grounded&&!l&&a-this.y<mv&&this.vy<4){this.y=a,this.vy=0,this.grounded=!0,this.vx*=.35,this.vz*=.35,this.x=r,this.z=s,this.say({type:"mantle"});return}if(!l&&a>this.y+ha){e!==0?this.vx=0:this.vz=0;return}if(!this.grounded&&!l){e!==0?this.vx=0:this.vz=0;return}}this.x=r,this.z=s}catchEdge(){const e=Vn(qt(this.x,-.7,.7),this.z,this.wagonOn)!==null,t=(e?.5:.28)*this.weather.harm;if(this.grip<=t||Math.abs(this.x)>(e?3:1.3))return!1;if(e)return this.hold(Math.sign(this.x)*.8,this.z,t);let i=0,r=I0;for(const s of Tt)if(!(s.kind==="burning"&&!this.wagonOn))for(const[a,o]of[[s.z0,.4],[s.z1,-.4]]){const l=Math.abs(a-this.z);l<r&&(r=l,i=a+o)}return i===0?!1:this.hold(qt(this.x,-.7,.7),i,t)}hold(e,t,i){return this.x=e,this.z=t,this.y=Vn(e,t,this.wagonOn)??this.y,this.safe=1,this.vx=0,this.vy=0,this.vz=0,this.grounded=!0,this.grip-=i,this.stun=.5,this.say({type:"caught"}),!0}letGo(){this.falling||(this.falling=!0,this.grounded=!1,this.ducked=!1,this.working=!1,this.say({type:"slip"}))}passBeams(e,t){const i=this.speed*e;for(this.beamIn=99;this.nextBeam<this.beams.length&&this.s-this.beams[this.nextBeam].at>zt.z1+20;)this.nextBeam+=1;for(let r=this.nextBeam;r<this.beams.length;r+=1){const s=this.s-this.beams[r].at;if(r<=this.metBeam)continue;if(s>this.z&&(this.metBeam=r),s-i<=t&&s>this.z&&!this.falling){this.y+this.height>rn&&!this.sheltered?(this.hurt(.34),this.ducked=!1,this.vz=5.5,this.vx=(this.x>=0?-1:1)*.8,this.vy=2,this.grounded=!1,this.say({type:"beamhit"})):this.ducked&&(this.dodged+=1,this.score+=40,this.say({type:"dodged"}));continue}if(s>this.z)continue;const a=(this.z-s)/Math.max(1,this.speed);if(a<this.beamIn&&(this.beamIn=a),a<2&&this.warnedBeam<r&&!this.sheltered){const o=this.warnedBeam<0||this.beams[r].at-this.beams[this.warnedBeam].at>12;this.warnedBeam=r,o&&this.say({type:"beamwarn"})}break}}burn(e){if(!this.wagonOn){this.flare=0,this.flareWarn=0;return}this.flare>0?(this.flare=Math.max(0,this.flare-e),this.z>Dn.z1-3.4&&this.safe<=0&&!this.ducked&&!this.falling&&(this.hurt(.26),this.vz=-6,this.vy=2.5,this.grounded=!1,this.say({type:"burnt"})),this.flare<=0&&(this.flareIn=3.6/Math.sqrt(this.weather.harm)+this.rand()*1.6)):this.flareWarn>0?(this.flareWarn-=e,this.flareWarn<=0&&(this.flareWarn=0,this.flare=1.3,this.say({type:"flare"}))):(this.flareIn-=e,this.flareIn<=0&&(this.flareWarn=1.1,this.say({type:"flarewarn"}))),this.z>zt.z0&&this.grounded&&this.stun<=0&&this.safe<.6&&(this.hurt(.2),this.vz=-7,this.vy=3.5,this.grounded=!1,this.say({type:"burnt"}))}reachable(){if(this.falling||!this.grounded)return yf;if(this.inCab)return{kind:"coal"};for(let e=0;e<tn.length;e+=1)if(this.lamps[e]<.72&&Math.hypot(this.x-tn[e].x,this.z-tn[e].z)<2.1)return{kind:"lamp",lamp:e};return this.wagonOn&&Math.hypot(this.x-Bi.x,this.z-Bi.z)<1.9&&this.z<Dn.z1?{kind:"lever"}:yf}labour(e,t){if(this.askedUse=t.use&&!this.usedLast,this.swing>0){const s=this.swing;this.swing=Math.max(0,this.swing-e);const a=at.swingTime*.42;if(s>a&&this.swing<=a){const o=this.pressure;this.pressure=Math.min(1,this.pressure+at.coal),this.coalFed+=1,this.score+=o<.97?10:0,this.say({type:"fed"}),this.pressure>=1&&this.valve<=0&&(this.valve=3,this.say({type:"valve"}))}}const i=this.reachable();if(i.kind===this.work.kind&&(i.kind!=="lamp"||this.work.kind==="lamp"&&this.work.lamp===i.lamp)||(this.effort=0),this.work=i,t.shovel&&this.swing<=0&&this.stun<=0&&this.inCab&&this.grounded&&(this.swing=at.swingTime,this.facing=Math.PI,this.say({type:"scoop"})),this.working=!1,this.filling=!1,i.kind==="coal"&&t.use&&this.swing<=0&&this.stun<=0&&this.lantern<1?(this.filling=!0,this.working=!0,this.facing=Math.PI,this.lantern=Math.min(1,this.lantern+e*.62),this.pressure=Math.max(0,this.pressure-e*.045),this.effort=this.lantern,this.lantern>=1&&(this.everFilled=!0,this.effort=0,this.say({type:"filled"}))):i.kind==="coal"&&(this.effort=0),i.kind==="lamp"||i.kind==="lever"){const s=i.kind==="lamp"&&this.lantern<this.fireFor(i.lamp);if(t.use&&s&&this.askedUse&&this.say({type:"nofire"}),t.use&&!s&&!this.ducked&&this.stun<=0&&this.blow<=0){this.working=!0;const a=i.kind==="lamp"?tn[i.lamp]:Bi;this.facing=Math.atan2(a.x-this.x,a.z-this.z),this.effort+=e/(i.kind==="lamp"?at.lampTime:at.leverTime),this.effort>=1&&(this.effort=0,this.working=!1,i.kind==="lamp"?this.light(i.lamp):this.uncouple())}else this.effort=Math.max(0,this.effort-e*.12)}this.usedLast=t.use,!this.falling&&this.grip>0&&(this.grip=Math.min(1,this.grip+e*(this.inCab?.07:.006)))}fireFor(e){return at.lampFire*(1-this.lamps[e])}light(e){const t=this.lamps[e]<=0;this.lantern=Math.max(0,this.lantern-this.fireFor(e)),this.grip=Math.min(1,this.grip+at.lampWarmth*(1-this.lamps[e])),this.lamps[e]=1,this.relit+=1,this.score+=this.everLit[e]?t?120:50:300,this.everLit[e]=!0,this.say({type:"lit",lamp:e})}uncouple(){this.wagonOn=!1,this.cutAt=this.toBridge,this.score+=500+Math.round(this.toBridge*.2),this.say({type:"uncoupled"})}unfold(e){if(this.storm=pv(this.s,this.weather)*this.calm,this.oldDown&&(this.calm=Math.max(.45,this.calm-e*.08)),this.nextPart<xf.length&&this.s>=xf[this.nextPart].at&&(this.part=xf[this.nextPart].part,this.nextPart+=1,this.say({type:"part",part:this.part})),this.nextComing<this.schedule.length&&this.s>=this.schedule[this.nextComing].at){const t=this.schedule[this.nextComing];this.nextComing+=1,this.pack.summon(t),this.say({type:"coming",what:t})}!this.scattered&&this.toStation<260&&(this.scattered=!0,this.pack.wolves.length+this.pack.owls.length>0&&this.say({type:"packgone"}),this.pack.scatter())}carryFire(e){if(this.flash=Math.max(0,this.flash-e*1.8),this.falling)return;if(this.byWagon){const i=this.lantern;this.lantern=Math.min(1,this.lantern+e*.24),i<1&&this.lantern>=1&&this.say({type:"filled"});return}if(this.sheltered)return;const t=this.ducked?0:.0022*(1+this.storm)+this.gust*.045;this.lantern=Math.max(0,this.lantern-t*e)}fight(e,t){const i=this.blow;if(this.blow=Math.max(0,this.blow-e),t.shovel&&!this.inCab&&this.blow<=0&&i<=0&&this.stun<=0&&!this.falling&&!this.ducked&&!this.working){this.blow=at.blowTime,this.met.clear();const r=this.pack.nearest(this.x,this.y,this.z,4.6);r&&(this.facing=Math.atan2(r.x-this.x,r.z-this.z)),this.say({type:"swing"})}this.blow>0&&this.blow<=at.blowFrom&&this.blow>=at.blowTo&&this.tally(this.pack.strike(this.x,this.y,this.z,this.facing,this.met)),t.flash&&!this.falling&&this.stun<=0&&(this.lantern>=at.flashFire&&this.flash<=.3?(this.lantern-=at.flashFire,this.flash=1,this.say({type:"flash"}),this.tally(this.pack.dazzle(this.x,this.y,this.z,at.flashReach))):this.lantern<at.flashFire&&this.say({type:"noflash"}))}tally(e){for(const t of e)t.kind==="owl"?(this.owlsDown+=1,this.score+=90,this.lantern=Math.min(1,this.lantern+(this.flash>.9?0:t.carried?.4:.2))):t.kind==="wolf"?(this.wolvesDown+=1,this.score+=120):t.kind==="old"?this.score+=100:(this.oldDown=!0,this.wolvesDown+=1,this.score+=800,this.pack.scatter()),this.say({type:"struck",blow:t})}bitten(e,t){this.safe>0||(this.hurt(e?.28:.2),this.vz=t,this.vy=2.4,this.grounded=!1,this.say({type:"bitten"}))}robbed(){this.safe>0||(this.hurt(.08),this.lantern=Math.max(0,this.lantern-.32),this.say({type:"robbed"}))}cleared(){this.score+=60,this.say({type:"cleared"})}slipped(){this.dodged+=1,this.score+=40,this.say({type:"dodged"})}smother(e,t){this.dimLamp(e,t)}sound(e,t,i,r){this.say({type:e,x:t,y:i,z:r})}burningCoal(e){if(this.inRed&&this.toStation>300&&(this.saidRed||(this.saidRed=!0,this.say({type:"red"})),this.coalIn-=e,this.coalIn<=0&&this.coals.length<6)){this.coalIn=1.5+this.rand()*1.1;const t=Tt[0].z0+1+this.rand()*(Tt[3].z1-Tt[0].z0-2),i=(this.rand()-.5)*2,r=Vn(i,t,!0);r!==null&&tn.every(s=>Math.abs(s.z-t)>2)&&(this.coals.push({x:i,y:r,z:t,age:0,hit:!1}),this.say({type:"coalfall",x:i,y:r,z:t}))}for(const t of this.coals)t.age+=e,!(t.age<wi.fall||t.hit)&&(this.grounded&&this.safe<=0&&!this.falling&&Math.hypot(t.x-this.x,t.z-this.z)<wi.reach&&(t.hit=!0,t.age=Math.max(t.age,wi.fall+wi.burn-.6),this.hurt(.1),this.stun=.2,this.vy=3.4,this.grounded=!1,this.say({type:"singed"})),this.tally(this.pack.burnAt(t.x,t.z,wi.reach)));this.coals=this.coals.filter(t=>t.age<wi.fall+wi.burn)}outOfTime(){return this.pressure<=0?this.ending="pressure":this.wagonOn&&this.s>=gi&&(this.ending="bridge"),this.ending!==null}judge(){if(this.grip<=0&&!this.falling&&(this.vx=this.x>=0?4:-4,this.vy=3,this.letGo()),this.falling){this.fallFor>1.05&&(this.ending=this.grip<=0?"grip":"fell");return}this.outOfTime()||(this.toStation<=.6||this.toStation<6&&this.speed<.7)&&(this.lit===tn.length?(this.score+=Math.round((1e3+this.grip*300+this.lamps.reduce((e,t)=>e+t,0)*100)*this.weather.bonus),this.progress=1,this.ending="arrived"):this.ending="dark")}}const Ba="#f6ecd9",b3="#b9c4d8",A3="rgba(8, 13, 24, 0.72)",jo="#ffb24a",Rs="#ff7a4a",R3="#a9b7cf",el="#8fe0ff",Dx="ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif",Nx=`600 12px ${Dx}`,C3=`800 20px ${Dx}`,fa=-10.6,Zn=new Q;function P3(n){const e=n.getContext("2d");e&&e.clearRect(0,0,n.width,n.height)}function L3(n){const{width:e,inset:t,free:i}=n,r=(n.objective?n.objective.right:t.left)+20;let s=e-t.right-20;for(const l of[n.pause,n.counters])l&&l.top+l.bottom<n.height&&l.left>r&&(s=Math.min(s,l.left-16));if(n.shape!=="upright"&&s-r>=240){const l=Math.min(s-r,430);return{l:s-l,t:t.top+12,r:s,b:t.top+64}}const a=n.shape==="upright"?12:16,o=Math.min(i.right-i.left-a*2,430);return{l:i.left+a,t:i.top+8,r:i.left+a+o,b:i.top+60}}function dp(n,e){n.fillStyle=A3,n.beginPath(),n.roundRect(e.l,e.t,e.r-e.l,e.b-e.t,8),n.fill()}const gv=n=>n>=1e3?`${(n/1e3).toFixed(1)} km`:`${Math.ceil(n/10)*10} m`;function vv(n,e,t,i){n.beginPath(),n.moveTo(e,t-i),n.quadraticCurveTo(e+i*.85,t,e,t+i*.55),n.quadraticCurveTo(e-i*.85,t,e,t-i),n.fill()}function I3(n,e,t){const{sim:i}=t;dp(n,e);const r=e.l+12,s=e.r-12,a=e.t+19,o=pa-fa,l=p=>s-(p-fa)/o*(s-r),c=(p,g,w,M)=>n.fillRect(l(g),w,l(p)-l(g),M);n.fillStyle="#8f9db6",c(fa,-.5,a+1,7),c(.6,Tt[0].z0-1.2,a-1,9),n.fillRect(l(-7.6),a-5,3,7),n.fillStyle=i.pressure<.25?Rs:jo,c(-.4,2.6,a+8-9*i.pressure,9*i.pressure);for(const p of Tt){if(p.kind==="burning"&&!i.wagonOn)continue;n.fillStyle=p.kind==="burning"?Rs:"#5d6b86";const g=p.kind==="timber"?3:p.kind==="tank"?1:0;c(p.z0,p.z1,a-1+g,9-g)}i.wagonOn&&(n.fillStyle="#ffd08a",vv(n,l((Tt[6].z0+Tt[6].z1)/2),a-3,6)),tn.forEach((p,g)=>{const w=l(p.z),M=i.lamps[g];M>0?(n.fillStyle=M<.3?Rs:jo,vv(n,w,a-6,4+M*4)):(n.strokeStyle=R3,n.lineWidth=1.5,n.beginPath(),n.arc(w,a-8,3.6,0,Math.PI*2),n.moveTo(w-4,a-4),n.lineTo(w+4,a-12),n.stroke())}),n.fillStyle="#ff5b45";for(const p of t.beams){const g=i.s-p.at;g>fa&&g<pa&&n.fillRect(l(g)-1,a-11,2.5,20)}n.fillStyle=el;for(const p of i.pack.wolves){if(p.state==="flung")continue;const g=l(Math.max(fa,Math.min(pa,p.z))),w=p.state==="chase"?a+13:a,M=p.old?1.6:1;n.beginPath(),n.moveTo(g-5*M,w-7*M),n.lineTo(g-1.5*M,w-3*M),n.lineTo(g+1.5*M,w-3*M),n.lineTo(g+5*M,w-7*M),n.lineTo(g+3.5*M,w+2),n.lineTo(g-3.5*M,w+2),n.closePath(),n.fill()}n.strokeStyle=el,n.lineWidth=2;for(const p of i.pack.owls){if(p.state==="flung"||p.z<fa||p.z>pa)continue;const g=l(p.z);n.beginPath(),n.moveTo(g-6,a-14),n.quadraticCurveTo(g-3,a-17,g,a-12),n.quadraticCurveTo(g+3,a-17,g+6,a-14),n.stroke()}const h=l(Math.min(pa,i.z));n.fillStyle=Ba,n.beginPath(),n.moveTo(h,a+1),n.lineTo(h-5,a+13),n.lineTo(h+5,a+13),n.closePath(),n.fill();const f=e.b-11;n.font=Nx,n.textBaseline="middle",n.textAlign="right",n.fillStyle=i.wagonOn&&i.toBridge<900?"#ffb199":Ba,n.fillText(i.toBridge>0?`Bridge ${gv(i.toBridge)}`:`Station ${gv(i.toStation)}`,s,f);const d=s-104;n.fillStyle="rgba(255, 255, 255, 0.2)",n.fillRect(r,f-1.5,d-r,3),n.fillStyle=Ba,n.fillRect(r,f-1.5,(d-r)*Math.min(1,i.s/In),3),n.strokeStyle=i.wagonOn?Rs:b3,n.lineWidth=2,n.beginPath(),n.arc(r+(d-r)*(gi/In),f+4,5,Math.PI,0),n.stroke()}function D3(n,e,t){const i=n.getContext("2d");if(!i)return;const{sim:r,camera:s}=t,a=n.width,o=n.height;i.clearRect(0,0,a,o);const l=Math.max(0,.45-r.grip)/.45,c=Math.min(.6,l*.35+(t.reducedMotion?0:t.hurt*.4)),h=i.createRadialGradient(a/2,o/2,Math.min(a,o)*.4,a/2,o/2,Math.hypot(a,o)*.56);h.addColorStop(0,"rgba(4, 7, 14, 0)"),h.addColorStop(1,`rgba(${Math.round(4+c*220)}, ${Math.round(7+c*20)}, 14, ${(.42+c*.4).toFixed(3)})`),i.fillStyle=h,i.fillRect(0,0,a,o);const f=L3(e);I3(i,f,t);const d=e.free,p={l:d.left+14,t:Math.max(d.top,f.b)+10,r:d.right-14,b:d.bottom-8};if(p.b-p.t<44||p.r-p.l<120)return;const g=[],w=C=>C.l>=p.l&&C.r<=p.r&&C.t>=p.t&&C.b<=p.b&&g.every(z=>C.r<z.l||C.l>z.r||C.b<z.t||C.t>z.b),M=r.beamIn<1.9&&!r.sheltered&&r.y+at.standing>rn,u=(r.flareWarn>0||r.flare>0)&&r.z>Dn.z1-5,_=(r.gustWarn>0||r.gust>.15)&&!r.sheltered,y=r.pack.wolves.find(C=>(C.state==="crouch"||C.state==="spring"&&!C.spent)&&Math.abs(C.z-r.z)<7),x=r.pack.owls.find(C=>C.state==="dive"&&!C.met);let m="",E=-1,v=Ba;if(M?(m=r.tooHigh?"Step down, then duck":"Duck: low beam",v="#ff9d8c",E=r.beamIn/1.9):x?(m="Duck or strike: owl",v=el,E=1-x.t/Cn.dive):u?(m="Duck: fire",v="#ffb27a",r.flareWarn>0&&(E=r.flareWarn/1.1)):y?(m="Strike or jump: wolf",v=el,E=y.state==="crouch"?1-y.t/r.weather.crouch:0):_&&(m="Duck: gust",v="#cfe0ff"),m){i.font=C3;const C=i.measureText(m).width+28;Zn.set(t.player.x,t.player.y+2.5,t.player.z).project(s);const z=Math.max(p.l+C/2,Math.min(p.r-C/2,a/2+(Zn.z<1?Zn.x:0)*(a/2))),F=Math.max(p.t+20,Math.min(p.t+20+(p.b-p.t)*.3,o/2-Zn.y*(o/2))),$={l:z-C/2,t:F-18,r:z+C/2,b:F+18};dp(i,$),i.fillStyle=v,E>=0&&i.fillRect($.l+8,$.b-5,(C-16)*Math.max(0,Math.min(1,E)),2.5),i.textAlign="center",i.textBaseline="middle",i.fillText(m,z,F),g.push({l:$.l-6,t:$.t-6,r:$.r+6,b:$.b+6})}if((r.work.kind==="lamp"||r.work.kind==="lever"||r.filling)&&r.effort>0){const C=r.work.kind==="lamp"?tn[r.work.lamp]:null;if(r.filling?Zn.set(0,3.7,1.6).project(s):Zn.set(C?C.x:-.5,5.75,C?C.z:Dn.z1-.4).project(s),Zn.z<1){const z=Math.max(p.l+24,Math.min(p.r-24,a/2+Zn.x*(a/2)));let F=Math.max(p.t+24,Math.min(p.b-24,o/2-Zn.y*(o/2)));const $=g[0];$&&z+24>$.l&&z-24<$.r&&F+24>$.t&&F-24<$.b&&(F=Math.min(p.b-24,$.b+26)),g.push({l:z-24,t:F-24,r:z+24,b:F+24}),i.lineWidth=6,i.lineCap="round",i.strokeStyle="rgba(8, 13, 24, 0.8)",i.beginPath(),i.arc(z,F,19,0,Math.PI*2),i.stroke(),i.strokeStyle=jo,i.beginPath(),i.arc(z,F,19,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,r.effort)),i.stroke()}}const S=[];tn.map((C,z)=>({i:z,away:Math.abs(C.z-r.z)+(r.lamps[z]<=0?0:200)})).filter(({i:C})=>r.lamps[C]<.3&&!r.pack.wolves.some(z=>z.state==="smother"&&z.lamp===C)).sort((C,z)=>C.away-z.away).slice(0,1).forEach(({i:C})=>{const z=tn[C];r.lamps[C]<=0?S.push({x:z.x,y:z.y+1.75,z:z.z,color:jo,name:"Lamp"}):S.push({x:z.x,y:z.y+1.75,z:z.z,color:Rs,name:"Lamp low"})}),r.pack.wolves.filter(C=>C.state==="smother"||C.old&&C.state!=="flung"&&C.state!=="chase").slice(0,2).forEach(C=>{S.push({x:C.x,y:C.y+(C.old?2.3:1.7),z:C.z,color:el,name:C.state==="smother"?"Lamp under attack":"Old Rime"})}),r.wagonOn&&S.push({x:-.55,y:5.7,z:Dn.z1-.3,color:Rs,name:"Coupling"}),r.pressure<.4?S.push({x:0,y:4.2,z:2.2,color:r.pressure<.25?Rs:Ba,name:"Coal"}):r.lantern<at.lampFire&&r.lit<tn.length&&!r.inCab&&S.push({x:0,y:4.2,z:2.2,color:jo,name:"Fire"}),i.font=Nx,i.textAlign="center",i.textBaseline="middle";const A=Math.tan(s.fov*Math.PI/360),I=S.map(C=>{Zn.set(C.x,C.y,C.z).applyMatrix4(s.matrixWorldInverse);const z=-Zn.z,F=Math.max(.1,z)*A;return{marker:C,depth:z,sx:a/2+Zn.x/(F*s.aspect)*(a/2),sy:o/2-Zn.y/F*(o/2),right:Zn.x>0,away:Math.abs(C.z-r.z)}}).sort((C,z)=>C.away-z.away);for(const{marker:C,depth:z,sx:F,sy:$,right:V,away:D}of I){if(D<3.2)continue;const H=`${C.name} ${Math.round(D)} m`,B=i.measureText(H).width/2+8;let K=Math.max(p.l+B,Math.min(p.r-B,F)),te=Math.max(p.t+10,Math.min(p.b-26,$));const ve=z<.5;ve&&(K=V?p.r-B:p.l+B,te=p.t+(p.b-p.t)*.62);let we=null;for(let J=0;J<16&&!we;J+=1)for(const Y of J===0?[1]:[-1,1]){const L=te+Y*J*12,ee={l:K-B,t:L-9,r:K+B,b:L+25};if(w(ee)){we=ee,te=L;break}}if(we){if(g.push(we),i.fillStyle=C.color,i.beginPath(),ve){const J=V?1:-1;i.moveTo(K+9*J,te),i.lineTo(K-5*J,te-7),i.lineTo(K-5*J,te+7)}else i.moveTo(K,te+7),i.lineTo(K-7,te-5),i.lineTo(K+7,te-5);i.closePath(),i.fill(),dp(i,{l:K-B,t:te+9,r:K+B,b:te+25}),i.fillStyle=Ba,i.fillText(H,K,te+17.5)}}}const N3=`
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
}`,U3=`
varying vec4 vColor;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  gl_FragColor = vec4(vColor.rgb * a * a * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,F3=`
varying vec4 vColor;
void main() {
  vec2 p = (gl_PointCoord - 0.5) * 2.0;
  float d = length(p);
  float ragged = 0.12 * sin(p.x * 7.0 + vColor.r * 40.0) * sin(p.y * 6.0);
  float a = smoothstep(1.0, 0.1, d + ragged);
  gl_FragColor = vec4(vColor.rgb, a * vColor.a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Po=17;class _v{constructor(e,t){this.count=0,this.geometry=new Bt,this.uniforms={uScale:{value:600},uFog:{value:.006}},this.capacity=e,this.limit=e,this.data=new Float32Array(e*Po),this.positions=new Float32Array(e*3),this.colors=new Float32Array(e*4),this.sizes=new Float32Array(e),this.place=new Zt(this.positions,3).setUsage(Vh),this.tint=new Zt(this.colors,4).setUsage(Vh),this.width=new Zt(this.sizes,1).setUsage(Vh),this.geometry.setAttribute("position",this.place),this.geometry.setAttribute("aColor",this.tint),this.geometry.setAttribute("aSize",this.width);const i=new fn({vertexShader:N3,fragmentShader:t==="glow"?U3:F3,uniforms:this.uniforms,blending:t==="glow"?Xn:Oa,depthWrite:!1,transparent:!0});this.points=new Ew(this.geometry,i),this.points.frustumCulled=!1,this.points.renderOrder=t==="glow"?6:5,this.geometry.setDrawRange(0,0)}emit(e){if(this.count>=this.limit)return;const t=this.count*Po,i=this.data;i[t]=e.x,i[t+1]=e.y,i[t+2]=e.z,i[t+3]=e.vx,i[t+4]=e.vy,i[t+5]=e.vz,i[t+6]=e.life,i[t+7]=e.life,i[t+8]=e.size,i[t+9]=e.r,i[t+10]=e.g,i[t+11]=e.b,i[t+12]=e.lift??0,i[t+13]=e.drag??0,i[t+14]=e.alpha??1,i[t+15]=e.grow??0,this.count+=1}setLimit(e){this.limit=Math.min(this.capacity,e),this.count=Math.min(this.count,this.limit),this.geometry.setDrawRange(0,this.count)}burst(e,t,i,r,s,a,o,l,c,h,f=0,d=1){for(let p=0;p<r;p+=1){const g=Math.random()*Math.PI*2,w=Math.random()*2-1,M=Math.sqrt(1-w*w),u=s*(.35+Math.random()*.65);this.emit({x:e,y:t,z:i,vx:Math.cos(g)*M*u,vy:w*u*.6+s*.25,vz:Math.sin(g)*M*u,life:a*(.5+Math.random()*.5),size:o*(.6+Math.random()*.8),r:l,g:c,b:h,lift:f,drag:1.6,alpha:d})}}clear(){this.count=0,this.geometry.setDrawRange(0,0)}update(e,t,i,r){const s=this.data;let a=0;for(;a<this.count;){const o=a*Po;if(s[o+6]-=e,s[o+6]<=0){this.count-=1;const h=this.count*Po;if(h!==o)for(let f=0;f<Po;f+=1)s[o+f]=s[h+f];continue}const l=Math.max(0,1-s[o+13]*e);s[o+3]*=l,s[o+4]=s[o+4]*l+s[o+12]*e,s[o+5]*=l,s[o]+=s[o+3]*e,s[o+1]+=s[o+4]*e,s[o+2]+=s[o+5]*e,s[o+8]+=s[o+15]*e;const c=s[o+6]/s[o+7];this.positions[a*3]=s[o],this.positions[a*3+1]=s[o+1],this.positions[a*3+2]=s[o+2],this.colors[a*4]=s[o+9],this.colors[a*4+1]=s[o+10],this.colors[a*4+2]=s[o+11],this.colors[a*4+3]=Math.min(1,c*2)*Math.min(1,(1-c)*8)*s[o+14],this.sizes[a]=s[o+8],a+=1}this.geometry.setDrawRange(0,this.count),this.place.needsUpdate=!0,this.tint.needsUpdate=!0,this.width.needsUpdate=!0,this.uniforms.uScale.value=t/(2*Math.tan(i*Math.PI/360)),this.uniforms.uFog.value=r}}const O3=10;function z3(n,e,t,i){const r=new Et,s=Ul(n),a=(u,_)=>new lr({color:u,transparent:!0,opacity:_,blending:Xn,depthWrite:!1,side:Jn,fog:!1}),o=a(12572927,0),l=new ot(new Ca(.95,2.15,26,1,Math.PI/2-.75,1.5).rotateX(Math.PI/2),o);l.renderOrder=8;const c=a(16756816,0),h=new ot(new Ca(.86,1,48).rotateX(-Math.PI/2),c);h.renderOrder=8;const f=new wl(new Qa({map:s,color:16760944,blending:Xn,depthWrite:!1,transparent:!0,opacity:0,fog:!1}));f.renderOrder=8;const d=new Pa(16760944,0,24,1.5);r.add(l,h,f,d);let p=0;const g=new ot(new Ca(1.12,1.3,48).rotateX(-Math.PI/2),a(16752704,.5));g.renderOrder=8,g.visible=!1,r.add(g);const w=u=>n.reducedMotion?Math.min(O3,u*.35):u,M=[0,1,2,3,4,5].map(u=>{const _=new Et,y=new Vt({map:e.coal.map,bumpMap:e.coal.bumpMap,bumpScale:3,color:3149834,emissive:16734744,emissiveIntensity:4,roughness:1}),x=new ot(new Dl(.17,0),y);x.castShadow=!0,x.rotation.set(u,u*2,0);const m=new lr({map:s,color:16738848,transparent:!0,opacity:0,blending:Xn,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),E=new ot(new vn(2.6,2.6).rotateX(-Math.PI/2),m),v=a(16742970,0),S=new ot(new Ca(wi.reach-.08,wi.reach,28).rotateX(-Math.PI/2),v);return S.position.y=.1,E.position.y=.09,_.add(x,E,S),_.visible=!1,r.add(_),{holder:_,lump:x,coat:y,patchMaterial:m,ring:S,ringMaterial:v}});return{group:r,pulse(u,_,y,x,m){const E=w(m);E<p||(d.position.set(u,_,y),d.color.setHex(x),p=E)},update(u,_,y){p=Math.max(0,p-p*u*6-u*4),d.intensity=p;const x=y.blow>0?1-y.blow/at.blowTime:0;l.visible=x>.08,l.visible&&(l.position.set(y.x,y.y+.95,y.z),l.rotation.set(.1,y.facing+1.1-x*2.3,.12),o.opacity=Math.sin(Math.min(1,x*1.15)*Math.PI)*.42);const m=n.reducedMotion;if(g.visible=m&&y.flash>0,g.visible&&g.position.set(y.x,y.y+.12,y.z),h.visible=f.visible=!m&&y.flash>0,h.visible){const E=1-y.flash,v=.6+(1-(1-E)*(1-E))*at.flashReach;h.position.set(y.x,y.y+.5,y.z),h.scale.set(v,1,v),c.opacity=y.flash*.75,f.position.set(y.x,y.y+1.8,y.z),f.scale.setScalar(3+E*5),f.material.opacity=y.flash*y.flash*.85}M.forEach((E,v)=>{const S=y.coals[v];if(E.holder.visible=S!==void 0,!S)return;E.holder.position.set(S.x,S.y,S.z);const R=Math.max(0,1-S.age/wi.fall),A=Math.max(0,Math.min(1,wi.fall+wi.burn-S.age));E.lump.position.set(0,.1+R*9,-R*12),E.lump.scale.setScalar(A),E.ring.scale.setScalar(1+R*1.2),E.ringMaterial.opacity=R>0?.8:.22*A;const I=.8+Math.sin(_*19+v*3)*.2;E.patchMaterial.opacity=R>0?(1-R)*.2:.75*I*A,E.coat.emissiveIntensity=4*I,R>0?t.emit({x:S.x,y:S.y+.1+R*9,z:S.z-R*12,vx:0,vy:.5,vz:1,life:.35,size:.22,r:2.4,g:.8,b:.15}):Math.random()<u*38&&t.emit({x:S.x+(Math.random()-.5)*.7,y:S.y+.1,z:S.z+(Math.random()-.5)*.7,vx:0,vy:1.3+Math.random(),vz:1.6,life:.4+Math.random()*.25,size:.42*A,grow:-.6,r:.95,g:.28,b:.04}),R<=0&&Math.random()<u*5&&i.emit({x:S.x,y:S.y+.6,z:S.z,vx:0,vy:1.4,vz:3,life:1,size:.3,grow:1,r:.2,g:.14,b:.14,alpha:.3})})}}}const Sf=.15;function k3(n,e){const t=new Et,i=new Et;t.add(i);const r=Ul(n),s=Ki(404),a=[],o=new lr({map:r,color:16751176,transparent:!0,opacity:.2,blending:Xn,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});let l=0;const c=new St,h=(O,he,ge=28)=>new _t(O,O,he,ge).rotateX(Math.PI/2);c.add(e.iron,h(1.02,8.6),0,2.55,-4.3),c.add(e.iron,h(1.1,1.5),0,2.55,-9),c.add(e.iron,new gt(1.1,24,10,0,Math.PI*2,0,Math.PI/2).rotateX(-Math.PI/2),0,2.55,-9.74,0,0,0,1,1,.28),c.add(e.brass,new gn(.3,.04,8,24),0,2.55,-10.02),c.bar(e.brass,.03,-.28,2.55,-10.06,.28,2.55,-10.06).bar(e.brass,.03,0,2.27,-10.06,0,2.83,-10.06);for(const O of[-7.6,-5.6,-3.6,-1.7])c.add(e.brass,new gn(1.035,.035,6,36),0,2.55,O);c.add(e.iron,new _t(.3,.36,1.1,20),0,4,-8.9),c.add(e.iron,new _t(.62,.32,.6,20),0,4.8,-8.9),c.add(e.brass,new gn(.62,.05,8,28).rotateX(Math.PI/2),0,5.1,-8.9),c.add(e.brass,new gt(.46,20,12),0,3.72,-5,0,0,0,1,.95,1),c.add(e.brass,new _t(.46,.52,.4,20),0,3.5,-5),c.add(e.iron,new gt(.4,18,10),0,3.65,-6.8),c.bar(e.brass,.05,.25,3.5,-2.4,.25,4.05,-2.4,8).bar(e.brass,.05,-.2,3.5,-2.4,-.2,3.95,-2.4,8);for(const O of[-1,1]){c.box(e.red,.5,.1,9.4,O*1.2,1.95,-4.9),c.box(e.brass,.03,.05,9.4,O*1.46,1.93,-4.9),c.bar(e.brass,.028,O*1.1,3.05,-9.3,O*1.1,3.05,-.5),c.bar(e.steel,.06,O*.9,3.3,-8.6,O*1.05,2.9,-3),c.add(e.iron,h(.36,1.3,18),O*1.3,.95,-8.1),c.add(e.brass,h(.38,.08,18),O*1.3,.95,-8.75),c.box(e.red,.12,.5,9.8,O*.62,1.2,-4.8);for(let he=0;he<4;he+=1)c.box(e.iron,.1,.5,.1,O*1.2,1.7,-8.5+he*2.4)}c.box(e.red,2.7,.4,.2,0,1.15,-10.3);const f=new _t(1.5,1.7,1.1,3,1,!1,Math.PI).toNonIndexed();c.add(e.iron,f,0,.72,-10.6,0,0,0,1,1,.75),c.add(e.brass,h(.26,.4,20),0,3.95,-9.85),c.box(e.iron,2.7,.12,3.1,0,ka-.07,1.8),c.box(e.iron,1.9,1.75,.3,0,2.42,1);for(const O of[-1,1])c.box(e.green,.1,1.15,2.6,O*1.42,2.12,1.6),c.box(e.brass,.14,.06,2.6,O*1.42,2.72,1.6),c.bar(e.green,.05,O*1.4,2.7,.45,O*1.4,4.02,.45),c.box(e.wood,.4,.08,.5,O*1.15,2.1,1.35),c.add(e.brass,h(.13,.08,16),O*.45,3.08,1.19);c.add(e.brass,h(.17,.08,18),0,3.1,1.19),c.bar(e.brass,.025,-.8,2.75,1.2,.8,2.75,1.2).bar(e.steel,.03,.62,2.7,1.2,.72,2.3,1.5).bar(e.red,.05,.72,2.3,1.5,.74,2.2,1.56),c.add(e.iron,new gn(.42,.06,8,24),0,2.12,1.17);const d=Zo-3.5;for(const O of[-1,1])c.box(e.green,.1,1.9,d,O*1.42,2.15,3.5+d/2),c.box(e.brass,.13,.05,d,O*1.42,3.11,3.5+d/2);c.box(e.green,2.9,1.7,.1,0,2.05,Zo-.05),c.box(e.iron,2.6,.3,6.6,0,1.1,6.4),c.box(e.iron,2.2,.12,.7,0,ka-.06,3.4);const p=new Dl(.2,0);for(let O=0;O<150;O+=1){const he=(s()-.5)*2.5,ge=4.1+s()*5.3,ye=Vn(he*.9,ge,!0)??fp,Ie=.6+s()*.9;c.add(e.coal,p,he,ye-.1-s()*.06,ge,s()*6,s()*6,0,Ie,Ie*.7,Ie)}const g=new vn(2.75,6,10,20).rotateX(-Math.PI/2),w=g.getAttribute("position");for(let O=0;O<w.count;O+=1){const he=w.getZ(O)+6.6;w.setXYZ(O,w.getX(O),(Vn(0,Math.min(9.5,he),!0)??fp)-.05-s()*.07,he)}g.computeVertexNormals(),c.add(e.coal,g);const M={mail:Ic(n,"#5c1a16","#d9a441","NIGHT MAIL","few",1),dining:Ic(n,"#17382f","#d9b25e","THE EMBERLINE","many",2),timber:null,sleeper:Ic(n,"#1b2c4a","#c9b070","PLATEAU SLEEPER","many",3),tank:null,guard:Ic(n,"#6a2419","#d9a441","GUARD","few",4),burning:null},u=(O,he,ge)=>{const ye=O.x1-O.x0,Ie=O.z1-O.z0;c.box(ge,ye-.08,O.top-he-.05,Ie-.08,(O.x0+O.x1)/2,(O.top+he)/2-.03,(O.z0+O.z1)/2,.9),c.box(e.roof,ye+.06,.07,Ie+.06,(O.x0+O.x1)/2,O.top-.035,(O.z0+O.z1)/2,3)},_=(O,he,ge)=>{const ye=new vn(2,ge-he,14,12).rotateX(-Math.PI/2),Ie=ye.getAttribute("position"),Ge=ye.getAttribute("uv");for(let X=0;X<Ie.count;X+=1){const _e=Ie.getX(X),xe=Ie.getZ(X)+(he+ge)/2,Ce=_e*(O+.12),ze=Math.abs(_e)>.93?-.2:0;Ie.setXYZ(X,Ce,Nt-.14*_e*_e+ze,xe),Ge.setXY(X,Ce/3.2+he*.13,xe/3.2)}return ye.computeVertexNormals(),ye},y=(O,he)=>{const ge=(O+he)/2;c.box(e.iron,2.3,.32,he-O-.3,0,1.28,ge),c.box(e.iron,1.5,.5,2.6,0,.9,ge);for(const ye of[O+2.2,he-2.2])c.box(e.iron,.12,.4,2.6,-.95,.72,ye),c.box(e.iron,.12,.4,2.6,.95,.72,ye);for(const ye of[-.75,.75])c.bar(e.steel,.07,ye,1.25,O-.45,ye,1.25,O+.1,8),c.add(e.steel,new _t(.2,.2,.06,16).rotateX(Math.PI/2),ye,1.25,O-.5),c.bar(e.steel,.07,ye,1.25,he-.1,ye,1.25,he+.45,8),c.add(e.steel,new _t(.2,.2,.06,16).rotateX(Math.PI/2),ye,1.25,he+.5)};for(const O of Tt){if(O.kind==="burning")continue;const he=(O.z0+O.z1)/2;y(O.z0,O.z1),c.bar(e.iron,.09,0,1.15,O.z0-1.2,0,1.15,O.z0+.1);const ge=M[O.kind];if(ge){const ye=new Vt({map:ge.map,bumpMap:ge.bump,bumpScale:1.6,emissiveMap:ge.glow,emissive:16777215,emissiveIntensity:1.5,roughness:.42,metalness:.15});for(const Ge of[-1,1]){const X=new ot(new vn(Rn,2.35),ye);X.position.set(Ge*O.half,2.55,he),X.rotation.y=Ge*Math.PI/2,X.castShadow=!0,X.receiveShadow=!0,t.add(X);const _e=new ot(new vn(1,1),o);_e.position.set(Ge*5.1,-.05,he),_e.scale.set(7.6,Rn*1.25,1),_e.rotation.set(-Math.PI/2,0,0),a.push(_e)}const Ie=O.kind==="guard"||O.kind==="mail"?e.red:e.darkWood;c.box(Ie,O.half*2,2.35,.1,0,2.55,O.z0+.05).box(Ie,O.half*2,2.35,.1,0,2.55,O.z1-.05),c.box(e.iron,.8,1.7,.06,0,2.3,O.z0-.02).box(e.iron,.8,1.7,.06,0,2.3,O.z1+.02),c.add(e.roof,_(O.half,O.z0-.05,O.z1+.05)),c.box(e.darkWood,O.half*2,.14,Rn,0,Nt-.2,he);for(const Ge of[-1,1])c.box(e.brass,.05,.06,Rn,Ge*(O.half+.12),Nt-.33,he);for(const Ge of[.75,1.15])c.bar(e.steel,.025,Ge,1.4,O.z1+.09,Ge,Nt-.1,O.z1+.09);for(let Ge=0;Ge<6;Ge+=1)c.bar(e.steel,.02,.75,1.6+Ge*.36,O.z1+.09,1.15,1.6+Ge*.36,O.z1+.09)}else if(O.kind==="timber"){c.box(e.darkWood,2.8,.16,Rn,0,1.5,he);for(let Ie=0;Ie<5;Ie+=1)for(const Ge of[-1,1])c.bar(e.iron,.05,Ge*1.42,1.4,O.z0+.8+Ie*2.85,Ge*1.42,2.95,O.z0+.8+Ie*2.85);const ye=new _t(.3,.33,Rn-.2,12).rotateX(Math.PI/2);for(let Ie=0;Ie<2;Ie+=1)for(let Ge=0;Ge<5;Ge+=1)c.add(e.wood,ye,-1.08+Ge*.54,1.88+Ie*.55,he+(s()-.5)*.25,0,0,s()*6,1,1,1);for(const Ie of[O.z0+2.4,O.z1-2.4])c.bar(e.steel,.035,-1.35,2.74,Ie,1.35,2.74,Ie);c.box(e.snow,1.7,.05,2.6,.1,2.72,he+1.5,4).box(e.snow,1.2,.05,1.6,-.4,2.72,O.z0+3.4,4)}else{c.add(e.iron,new _t(1.32,1.32,Rn-1.4,30).rotateX(Math.PI/2),0,2.16,he);for(const ye of[-1,1])c.add(e.iron,new gt(1.32,24,12),0,2.16,he+ye*(Rn/2-.7),0,0,0,1,1,.3);for(const ye of[-4.5,-1.5,1.5,4.5])c.add(e.brass,new gn(1.34,.04,6,36),0,2.16,he+ye);c.box(e.wood,O.half*2,.1,Rn,0,O.top-.05,he);for(const ye of[-1,1])c.box(e.brass,.05,.05,Rn,ye*O.half,O.top-.02,he);c.box(e.darkWood,2.6,.14,Rn,0,1.45,he);for(let ye=0;ye<4;ye+=1)c.box(e.iron,1.5,.6,.12,0,3.2,O.z0+1+ye*3.6)}}for(const O of Ix)u(O,Nt-.1,O.top>Nt+.7?e.red:O.top>Nt+.5?e.iron:e.darkWood);c.box(e.iron,.5,.12,.3,Bi.x,Nt+.02,Bi.z),c.bar(e.steel,.05,Bi.x,Nt,Bi.z,Bi.x+.12,Nt+1.05,Bi.z-.16,8),c.add(e.red,new gt(.11,12,8),Bi.x+.12,Nt+1.07,Bi.z-.16),c.weld(t);const x=new Et,m=new St;m.box(e.green,2.9,.95,.1,0,3.6,.45),m.box(e.green,.55,1.9,.1,-1.18,2.4,.45).box(e.green,.55,1.9,.1,1.18,2.4,.45);const E=new _t(2.4,2.4,2.1,20,1,!1,-.66,1.32).rotateX(Math.PI/2).rotateZ(Math.PI);m.add(e.iron,E,0,1.75,1.05,0,0,Math.PI),m.weld(x),t.add(x);const v=new Vt({map:e.charred.map,bumpMap:e.charred.bumpMap,bumpScale:3,color:3807756,emissive:16730640,emissiveIntensity:1.1,roughness:.95}),S=(zt.z0+zt.z1)/2;y(zt.z0,zt.z1),c.bar(e.iron,.09,0,1.15,zt.z0-1.2,0,1.15,zt.z0+.1),c.box(e.charred,2.9,.14,Rn,0,1.5,S),c.box(v,2.5,1.5,Rn-.6,0,2.3,S,1.1);for(const O of[-1,1]){for(let he=0;he<26;he+=1){if(s()<.22)continue;const ge=1.2+s()*1.15;c.box(e.charred,.09,ge,.42,O*1.46,1.5+ge/2,zt.z0+.3+he*.49,1.2,0,0,(s()-.5)*.08)}for(let he=0;he<6;he+=1)c.box(e.charred,.16,2.4,.16,O*1.44,2.7,zt.z0+.15+he*2.54)}for(let O=0;O<9;O+=1)c.box(e.charred,3,.14,.16,0,Nt-.08,zt.z0+.2+O*1.57,1.2,0,(s()-.5)*.25,(s()-.5)*.1);c.box(e.charred,2.9,2.3,.12,0,2.6,zt.z0+.06),c.weld(i);const R=(O,he)=>{const ge=new St;ge.add(e.steel,new gn(O-.05,.055,6,26)),ge.add(e.steel,new _t(.13,.13,.16,12).rotateX(Math.PI/2));for(let ye=0;ye<he;ye+=1){const Ie=ye/he*Math.PI*2;ge.bar(e.steel,.035,0,0,0,Math.cos(Ie)*(O-.07),Math.sin(Ie)*(O-.07),0,5)}return ge.one().rotateY(Math.PI/2)},A=[-8.2,-9.6,4.6,6,7.6,9].map(O=>({z:O,wagon:!1}));for(const O of Tt)for(const he of[O.z0+1.3,O.z0+3.1,O.z1-3.1,O.z1-1.3])A.push({z:he,wagon:O.kind==="burning"});const I=new qr(R(.45,8),e.steel,A.length*2),C=[-2,-4,-6],z=new qr(R(.85,14),e.red,C.length*2);for(const O of[I,z])O.frustumCulled=!1,O.castShadow=O===z,t.add(O);const F=[];for(const O of[-1,1]){const he=new St().box(e.steel,.07,.13,4.3,0,0,0).add(e.brass,new _t(.1,.1,.12,12).rotateZ(Math.PI/2),0,0,0).add(e.brass,new _t(.1,.1,.12,12).rotateZ(Math.PI/2),0,0,2).add(e.brass,new _t(.1,.1,.12,12).rotateZ(Math.PI/2),0,0,-2),ge=new Et;for(const ye of he.weld(ge))F.push(ye);ge.position.x=O*1.02,t.add(ge)}const $=new Ft;let V=0;const D=(O,he,ge,ye,Ie,Ge)=>{const X=new wl(new Qa({map:r,color:O,blending:Xn,depthWrite:!1,transparent:!0,fog:!1}));return X.position.set(ge,ye,Ie),X.scale.setScalar(he),Ge.add(X),X},H=new Vt({map:e.coal.map,bumpMap:e.coal.bumpMap,bumpScale:4,color:4200456,emissive:16742948,emissiveMap:e.coal.map,emissiveIntensity:6,roughness:1}),B=new ot(new Lr(.4,24),H);B.position.set(0,2.12,1.165),t.add(B);const K=new Pa(16747066,40,13,1.7);K.position.set(0,2.35,2),t.add(K);const te=D(16742954,2.2,0,2.15,1.35,t),ve=new Pa(16741424,26,12,1.8);ve.position.set(0,5.9,-8.7),t.add(ve);const we=new ot(new Lr(.22,20).rotateY(Math.PI),new Vt({color:16773324,emissive:16769708,emissiveIntensity:5}));we.position.set(0,3.95,-10.06),t.add(we),D(16768160,2.4,0,3.95,-10.2,t);const J=new Pn(5.5,46,28,1,!0).translate(0,-23,0).rotateX(Math.PI/2),Y=new ot(J,new fn({transparent:!0,depthWrite:!1,blending:Xn,side:Jn,vertexShader:"varying float vAlong; void main() { vAlong = -position.z / 46.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float vAlong; void main() { float a = pow(1.0 - clamp(vAlong, 0.0, 1.0), 2.2) * 0.075; gl_FragColor = vec4(vec3(1.0, 0.86, 0.62) * a, 1.0); }"}));Y.position.set(0,3.95,-10.1),Y.rotation.x=-.05,Y.frustumCulled=!1,t.add(Y);const L=new Pa(16738848,120,26,1.6);L.position.set(0,5.2,zt.z0+3),t.add(L);const ee=D(16734744,9,0,4.4,zt.z0+4,i),ae=tn.map(O=>{const he=new Et;he.position.set(O.x,O.y,O.z);const ge=new St;ge.bar(e.iron,.05,0,0,0,0,.55,0,8),ge.add(e.brass,new _t(.2,.24,.1,18),0,.58,0),ge.add(e.brass,new Pn(.24,.2,18),0,1.13,0),ge.add(e.brass,new gn(.1,.02,6,16),0,1.28,0);for(let _e=0;_e<4;_e+=1){const xe=_e/4*Math.PI*2+.78;ge.bar(e.brass,.018,Math.cos(xe)*.19,.6,Math.sin(xe)*.19,Math.cos(xe)*.19,1.06,Math.sin(xe)*.19)}ge.weld(he);const ye=new Vt({color:3227978,emissive:16754240,emissiveIntensity:0,roughness:.12,metalness:.1,transparent:!0,opacity:.9}),Ie=new ot(new _t(.155,.155,.44,18),ye);Ie.position.y=.84,he.add(Ie);const Ge=new Pa(16754248,0,11,1.7);Ge.position.y=1,he.add(Ge);const X=D(16752704,2.6,0,.88,0,he);return t.add(he),{glass:ye,light:Ge,shine:X,level:0}});for(const O of a)O.renderOrder=2,t.add(O);const Ae=(O,he,ge)=>{const ye=new ot(new vn(5.6,(he-O)*1.35).rotateX(-Math.PI/2),e.shade);ye.position.set(0,.06,(O+he)/2),ye.renderOrder=1,ge.add(ye)};Ae(-10.5,0,t),Ae(0,Zo,t);for(const O of Tt)Ae(O.z0,O.z1,O.kind==="burning"?i:t);const Oe={group:t,adrift:0,reset(){Oe.adrift=0,l=0,i.visible=!0,i.rotation.set(0,0,0);for(const O of ae)O.level=0},update(O,he,ge){V-=ge.speed*O/.45,ge.wagonOn||(l=Math.min(ge.speed*.8,l+O*3.4),Oe.adrift+=l*O),i.position.z=Oe.adrift,i.visible=Oe.adrift<330,A.forEach((xe,Ce)=>{for(let ze=0;ze<2;ze+=1)$.position.set(ze===0?-.75:.75,Sf+.45,xe.z+(xe.wagon?Oe.adrift:0)),$.rotation.set(V,0,0),$.updateMatrix(),I.setMatrixAt(Ce*2+ze,$.matrix)});const ye=V*.45/.85;C.forEach((xe,Ce)=>{for(let ze=0;ze<2;ze+=1)$.position.set(ze===0?-.8:.8,Sf+.85,xe),$.rotation.set(ye+ze*1.57,0,0),$.updateMatrix(),z.setMatrixAt(Ce*2+ze,$.matrix)}),I.instanceMatrix.needsUpdate=!0,z.instanceMatrix.needsUpdate=!0,F.forEach((xe,Ce)=>{const ze=ye+(Ce<F.length/2?0:1.57);xe.position.set(0,Sf+.85+Math.sin(ze)*.42,-4+Math.cos(ze)*.42)}),t.position.y=ge.still?0:Math.sin(he*9)*.006,x.visible=!ge.openCab;const Ie=.86+Math.sin(he*17)*.07+Math.sin(he*31+1)*.07,Ge=.25+ge.pressure*.75;H.emissiveIntensity=(2+Ge*3.5+ge.stoked*4)*Ie,K.intensity=(5+Ge*17+ge.stoked*24)*Ie,te.material.opacity=(.16+Ge*.3+ge.stoked*.25)*Ie,ve.intensity=(6+Ge*26)*Ie;const X=1+ge.flare*1.1+ge.flareWarn*.5,_e=Math.max(0,1-Oe.adrift/300);L.position.z=zt.z0+3+Oe.adrift,L.intensity=110*Ie*X*_e,ee.material.opacity=Math.min(1,.5*Ie*X),v.emissiveIntensity=1.4*Ie*X,ae.forEach((xe,Ce)=>{const ze=ge.lamps[Ce];xe.level+=((ze>0?.35+ze*.65:0)-xe.level)*Math.min(1,O*7);const it=ze>0&&ze<.3?.6+.4*Math.abs(Math.sin(he*9+Ce)):.94+Math.sin(he*13+Ce*2)*.06;xe.glass.emissiveIntensity=xe.level*3.4*it,xe.light.intensity=xe.level*10*it,xe.shine.material.opacity=xe.level*.5*it});for(const xe of a)xe.visible=!ge.overBridge}};return Oe}const Fc=.0052,B3=6.4,xv=5,wf={low:1024,medium:1024,high:2048},yv={low:0,medium:0,high:4},H3=4650,Mv={arrived:{title:"The line is lit",reason:"Three lamps burning, the fire left behind, and everyone aboard is safe at Far Harrow."},dark:{title:"They never saw you",reason:"The train came into Far Harrow with a lamp out. All three must burn at the platform."},fell:{title:"Lost to the snow",reason:"You fell from the train. Jump the gaps, and duck to hold on in a gust."},grip:{title:"You could not hold on",reason:"One blow too many. Warm your hands in the cab to get your grip back."},pressure:{title:"The boiler went cold",reason:"The pressure fell to nothing and the train stopped on the plateau. Go back and shovel sooner."},bridge:{title:"The bridge is burning",reason:"The wagon was still coupled at the bridge. Pull the coupling at the tail in time."}};function G3(n){const e=new T0,t=new ui(58,16/9,.1,1600);n.renderer.toneMappingExposure=1.25,e.background=Jo;const i=new E0(Jo.getHex(),Fc);e.fog=i,e.environment=M3(n),e.environmentIntensity=.7;const r=S3(n),s=m3(n,r),a=k3(n,r),o=h3(n,r),l=v3(r),c=new _v(2200,"glow"),h=new _v(800,"smoke"),f=new qA(c,h,1),d=g3(n,r,h,c),p=z3(n,r,c,h),g=new ot(new vn(1.15,1.15).rotateX(-Math.PI/2),r.shade.clone());g.renderOrder=1,e.add(g,d.group,p.group,s.group,a.group,o.group,l.group,c.points,h.points),e.add(new vx(7311300,2765896,.6));const w=new cp(11126015,1.65);w.castShadow=!0,w.shadow.camera.left=-26,w.shadow.camera.right=26,w.shadow.camera.top=26,w.shadow.camera.bottom=-26,w.shadow.camera.near=1,w.shadow.camera.far=110,w.shadow.bias=-6e-4,w.shadow.normalBias=.05,e.add(w,w.target);const M=new Pa(16754002,6,9,1.6);e.add(M);const u=VA(n);let _=null;const y=()=>{var fe;const{quality:N}=n;if(N===_)return;_=N;const W=N==="low";s.detail(W),o.detail(N),c.setLimit(W?700:2200),h.setLimit(W?260:800),f.plenty=W?.45:1,w.castShadow=!W,w.shadow.mapSize.x!==wf[N]&&(w.shadow.mapSize.set(wf[N],wf[N]),(fe=w.shadow.map)==null||fe.dispose(),w.shadow.map=null)};let x=0,m=new Mf(1,"clear"),E=0,v=0,S=.27,R=0,A=0,I=0,C=0,z=0,F=0,$="",V="keyboard",D=0,H=0,B=0,K=0,te=0,ve=!1,we=0,J=3;const Y=new Set;let L=!1,ee=!1,ae=null,Ae=0,Oe=0;const O=new Q(0,2.9,2.7),he=new Q,ge=new Q,ye=new Q,Ie=new Xe,Ge=(N,W)=>{m.falling?he.copy(O):he.set(m.x*.8,m.y+(m.ducked?1:1.35),m.z),W?O.copy(he):(O.x+=(he.x-O.x)*(1-Math.exp(-N*12)),O.z+=(he.z-O.z)*(1-Math.exp(-N*16)),O.y+=(he.y-O.y)*(1-Math.exp(-N*(m.grounded?9:5))));const fe=B3*(t.aspect<.8?1.25:1)*(1+B*.16),de=Math.cos(S)*fe;t.position.set(O.x+Math.sin(v)*de,O.y+Math.sin(S)*fe,O.z+Math.cos(v)*de);const U=Math.abs(t.position.x)<1.9?4.75:1.2,j=Math.min(O.z,t.position.z)-m.speed*.45,pe=Math.max(O.z,t.position.z)+1,ne=m.beams.some(Se=>Se.kind==="shed"&&m.s-Se.at+4.6>j&&m.s-Se.at-4.6<pe);Oe=W?ne?1:0:Oe+((ne?1:0)-Oe)*(1-Math.exp(-N*9)),t.position.y>xv&&(t.position.y+=(xv-t.position.y)*Oe),t.position.y<U&&!(m.inCab&&Math.abs(Qo(0,v))<1.2)&&(t.position.y=U),A>.001&&(t.position.x+=(Math.random()-.5)*A,t.position.y+=(Math.random()-.5)*A,A*=Math.max(0,1-N*6)),t.lookAt(O.x,O.y+(t.aspect<.8?-.75:.55)*(1-Oe*.7),O.z),t.updateMatrixWorld()},X=(N,W,fe=1)=>{K>0&&fe<te||(n.hud.say(N,W),K=W,te=fe)},_e=(N,W,fe)=>Y.has(N)?!1:(Y.add(N),X(W,fe,3),!0),xe=(N,W,fe)=>V==="touch"?W:V==="gamepad"?fe:N,Ce=()=>xe("F or left mouse","Shovel","Right trigger"),ze=()=>xe("Space","Tap Jump","A"),it=()=>xe("Shift","Tap Flash","B"),Ze=N=>{n.reducedMotion||(A=Math.max(A,N))},G=(N,W)=>{D=Math.max(D,N),n.reducedMotion||(H=W)},At=N=>{switch(N){case"cutting":X("The pines close in. Duck when the bell rings.",4,2);break;case"storm":X("The storm comes down. Gusts are harder and lamps burn faster.",4.5,2);break;case"harbour":X("The storm is lifting. Trim the lamps for the platform.",4.5,2);break}},Ke=(N,W)=>{const fe=N-O.x,de=W-O.z;return(fe*Math.cos(v)-de*Math.sin(v))/(4+Math.hypot(fe,de))},ct=N=>{const{x:W,y:fe,z:de}=m;switch(N.type){case"lit":{const U=tn[N.lamp],j=tn.length-m.lit;u.play("lit"),f.lampLit(U.x,U.y,U.z),p.pulse(U.x,U.y+1.4,U.z,16756816,60),m.pack.old===null&&X(j>0?`Lamp lit. ${j} still dark.`:m.wagonOn?"All three lamps burn. Now the wagon.":"All three lamps burn. Keep them lit.",3);break}case"blown":{const U=tn[N.lamp];u.play("blown"),f.lampOut(U.x,U.y,U.z),X(m.pack.wolves.some(j=>j.state==="smother"&&j.lamp===N.lamp)?"A wolf has smothered a lamp.":"The wind has put a lamp out.",3,2);break}case"fed":u.play("fed"),C=1,f.stoke();break;case"valve":u.play("valve"),f.valve(),X("Full pressure. The boiler can take no more.",2.5);break;case"jump":u.play("jump"),f.landing(W,fe,de);break;case"land":u.play("land"),f.landing(W,fe,de);break;case"mantle":u.play("mantle"),Ze(.05);break;case"caught":u.play("mantle"),I=.6,Ze(.2),G(.05,-2),_e("edge",`You caught the edge, and it cost you grip. ${ze()} to clear the gaps.`,4.5)||X("You caught the edge. Your grip will not take many of those.",3,2);break;case"gust":u.play("gust",-m.gustSide*Math.cos(v)*.6),Ze(.08);break;case"dodged":u.play("dodged"),Ze(.05);break;case"beamhit":u.play("beamhit"),I=1,Ze(.45),f.struck(W,fe,de),G(.07,4),p.pulse(W,fe+1.7,de,16769200,40),X(m.tooHigh?"Struck by a beam. Step down before you duck.":"Struck by a beam. Duck when the bell rings.",3,2);break;case"flarewarn":de>Dn.z0&&u.play("flarewarn");break;case"flare":de>Dn.z0-14&&(u.play("flare"),Ze(.07));break;case"burnt":u.play("burnt"),I=1,Ze(.3),f.scorched(W,fe,de),G(.06,4),p.pulse(W,fe+1,de,16742954,70),X("The fire caught you. Duck when it roars.",3,2);break;case"uncoupled":u.play("uncoupled",Ke(0,Dn.z1)*.5),Ze(.3),f.cutLoose(),G(.08,5),p.pulse(0,3.4,Dn.z1+.6,16760944,110),X(m.lit===3?"The wagon is away. From here, lantern fire comes only from the firebox.":"The wagon is away. Now the lamps.",4.5,2);break;case"whistle":u.play("whistle"),m.wagonOn&&X("The bridge is close. Pull the coupling at the tail.",4.5,4);break;case"bridge":X("Over the gorge. The girders are low.",3,2);break;case"station":u.play("whistle"),X(m.lit===3?"Far Harrow ahead. Three lamps burning.":"Far Harrow ahead, and a lamp is out.",4.5,3);break;case"nofire":u.play("nofire"),X(m.wagonOn?"The lantern is too low. Take fire from the firebox or the burning wagon.":"The lantern is too low. Take fire from the firebox.",3,2);break;case"filled":u.play("filled"),p.pulse(W,fe+1.2,de,16756816,26),X(m.byWagon?"The wagon fire has filled your lantern.":"The lantern is full. Carry it to the lamps.",2.6);break;case"flash":u.play("flash"),n.reducedMotion||(f.flashed(W,fe,de),p.pulse(W,fe+2.2,de,16759904,190)),G(.05,6),Ze(.12);break;case"noflash":u.play("noflash"),X("The lantern is too low to flash.",2,2);break;case"red":u.play("red"),X("In the red: faster, double score, but burning coal falls on the roofs.",4.5,2);break;case"coalfall":u.play("coalfall",Ke(N.x,N.z));break;case"singed":u.play("singed"),I=.5,Ze(.12),f.scorched(W,fe-.6,de);break;case"bitten":u.play("bitten"),I=1,Ze(.35),G(.07,4),f.struck(W,fe-.6,de),p.pulse(W,fe+1,de,10476799,44),X("Bitten. Strike a wolf as it crouches, or jump its spring.",3,2);break;case"robbed":u.play("robbed"),I=.7,Ze(.2),G(.05,3),p.pulse(W,fe+1.5,de,16752704,50),X("An owl took fire from your lantern. Duck under it, or strike it down.",3,2);break;case"cleared":u.play("cleared"),p.pulse(W,fe,de,12576511,16);break;case"part":At(N.part);break;case"coming":N.what.old?(u.play("oldhowl"),X(`Old Rime is coming. It takes ${m.weather.oldHealth} blows to break him.`,5,4)):N.what.wolves>0?(u.play("howl"),_e("wolf",`Rime wolves hunt the lamps. ${Ce()} to strike them off the roof.`,5.5)||X(N.what.wolves>1?"Wolves beside the train.":"A wolf beside the train.",2.5)):_e("owl",`Rime owls hunt your lantern. Duck under them, or ${Ce()} to strike and take their fire.`,5.5);break;case"aboard":u.play("aboard",Ke(N.x,N.z)),f.landing(N.x,N.y,N.z);break;case"oldaboard":u.play("oldaboard",Ke(N.x,N.z)),Ze(.4),f.shattered(N.x,N.y-.6,N.z,!1),_e("flash",`${it()} to flash the lantern: it staggers him, for a third of your fire.`,4.5);break;case"crouch":u.play("crouch",Ke(N.x,N.z)),p.pulse(N.x,N.y+1.2,N.z,8379647,5);break;case"dive":u.play("dive",Ke(N.x,N.z));break;case"struck":{const{blow:U}=N,j=U.kind==="oldgone";u.play(U.kind==="owl"?"owldown":U.kind==="old"?"oldstruck":j?"oldgone":"struck"),f.shattered(U.x,U.y,U.z,j),p.pulse(U.x,U.y+.8,U.z,U.kind==="owl"?16760960:11068159,j?200:55),G(j?.16:.055,j?7:-2.5),Ze(j?.5:.16),j?X("Old Rime is broken. The storm loses its heart.",4.5,4):U.kind==="owl"&&m.flash<=.9&&X("Struck down. Its fire is yours.",2);break}case"packgone":u.play("packgone"),X("The frost turns back from the lights.",3,2);break;default:u.play(N.type)}},Te=(N,W)=>{E+=N,I=Math.max(0,I-N*2.2),C=Math.max(0,C-N*2),ye.set(m.x,m.y,m.z),K=Math.max(0,K-N),l.group.position.copy(ye),l.group.rotation.y=m.facing;const fe=W?Math.min(1,Math.hypot(m.vx,m.vz)/at.runSpeed):0;l.update(N,{time:E,speed:fe,grounded:m.grounded,climb:m.vy,ducked:m.ducked,falling:m.falling,stunned:m.stun>.1,working:m.filling?"fire":m.working&&m.work.kind==="lamp"?"lamp":m.working&&m.work.kind==="lever"?"lever":"none",swing:m.swing>0?1-m.swing/at.swingTime:0,inCab:m.inCab&&fe<.45,gust:m.sheltered?0:m.gust*m.gustSide,facing:m.facing,blow:m.blow>0?1-m.blow/at.blowTime:0,flash:m.flash,glare:n.reducedMotion?0:m.flash,fire:m.lantern}),l.group.updateMatrixWorld(!0),l.lantern.getWorldPosition(ge),M.position.set(ge.x+Math.sin(m.facing)*.5,ge.y+.6,ge.z+Math.cos(m.facing)*.5);const de=m.lantern>.02&&m.lantern<.28?.7+.3*Math.abs(Math.sin(E*8)):1;M.intensity=(1.2+m.lantern*9)*de*(.93+Math.sin(E*15)*.07),M.distance=6+m.lantern*5,W&&m.filling&&Math.random()<N*60&&f.drawn(0,2.1,1.3,ge.x,ge.y,ge.z),W&&m.byWagon&&m.lantern<1&&Math.random()<N*60&&f.drawn(0,4.4,zt.z0+.3,ge.x,ge.y,ge.z),J>0?(J-=1,d.warm(he.set(0,0,-20).applyMatrix4(t.matrixWorld))):d.update(N,E,m,t.position),p.update(N,E,m);const U=Fc*(1+m.storm*1.35);i.density+=(U-i.density)*Math.min(1,N*1.5),Math.abs(H)>.01&&(H*=Math.max(0,1-N*9),t.fov=58+H,t.updateProjectionMatrix()),m.grounded&&!m.falling&&fe>.25&&(z+=N*(2.6+fe*9.5),z>Math.PI&&(z-=Math.PI,u.play("step"),m.sheltered||f.footfall(m.x,m.y,m.z))),F-=N*(1+fe),F<=0&&!m.falling&&(F=2.3,W&&f.breath(m.x,m.y+(m.ducked?.75:1.55),m.z,Math.sin(m.facing),Math.cos(m.facing)));const j=m.falling?null:Vn(m.x,m.z,m.wagonOn);if(g.visible=j!==null,j!==null){const pe=qt((m.y-j)/2.4,0,1);g.position.set(m.x,j+.035,m.z),g.scale.setScalar(1-pe*.45),g.material.opacity=.8-pe*.35}a.update(N,E,{speed:m.speed,pressure:m.pressure,lamps:m.lamps,wagonOn:m.wagonOn,flare:m.flare,flareWarn:m.flareWarn,stoked:C,openCab:t.position.z<1.6&&m.z<9&&L,overBridge:s.gorge>.1,still:n.reducedMotion}),s.update(m.s,E),o.update(N,E,t,m.speed,1.2+m.gust*m.gustSide*15+m.storm*5*m.gustSide,m.storm),w.target.position.set(0,2,Math.round(qt(m.z,-4,96)/4)*4),w.position.copy(w.target.position).addScaledVector(Es,55),f.run(N,m,a.adrift,L&&m.toStation<170),n.renderer.getDrawingBufferSize(Ie),c.update(N,Ie.y,t.fov,i.density),h.update(N,Ie.y,t.fov,i.density)},et=N=>u.update(N,{speed:m.speed,pressure:m.pressure,cab:qt(1-(m.z-2)/40,0,1),fire:m.wagonOn?qt(1-(zt.z0-m.z)/45,0,1):qt(.6-a.adrift/90,0,1),gust:m.sheltered?m.gust*.4:m.gust,hope:m.lit/3,bridge:s.gorge>.1,danger:B,storm:m.storm,brakes:L&&m.toStation<230&&!ee?qt(m.speed/16,0,1)*qt((230-m.toStation)/60,0,1):0}),Ne=()=>{if(m.coalFed<2&&m.time<20)return"Shovel coal into the firebox";if(m.pressure<.24)return m.inCab?"Pressure is failing: shovel coal":"Pressure is failing: back to the cab";const N=tn.length-m.lit;return m.lit===0&&!m.everFilled&&m.lantern<.9&&m.relit===0?"Fill your lantern at the firebox":m.relit===0&&m.z<Al&&m.lantern>=at.lampFire?`Turn to the tail. ${ze()} to clear the gaps`:m.pack.old?N>0?`Break Old Rime. Lamps lit: ${m.lit} of 3`:"Break Old Rime before he smothers the lamps":m.wagonOn&&(N===0||m.toBridge<900)?"Uncouple the burning wagon at the tail":N>0&&m.lantern<at.lampFire?m.wagonOn?"Fetch fire: the firebox or the burning wagon":"Fetch fire from the firebox":N>0?`Relight the signal lamps: ${m.lit} of 3`:"Keep the lamps lit to Far Harrow"},$e=N=>{const W=m.work.kind==="coal"&&m.coalFed>=2&&m.lantern<.9,fe=m.work.kind==="lamp"?`lamp${m.work.lamp}`:W?"fire":m.work.kind;if(fe===$||($=fe,fe==="coal"&&ve&&m.pressure>.6))return;const de=N.device==="touch"?"Hold Use":N.device==="gamepad"?"Hold X":"Hold E";if(m.work.kind==="lamp")m.lantern>=m.fireFor(m.work.lamp)?X(m.lamps[m.work.lamp]>0?`${de} to trim the lamp`:`${de} to light the lamp`,2.5):X("The lantern is too low for this lamp",2.5);else if(m.work.kind==="lever")X(`${de} to pull the coupling. Duck when the fire roars.`,4,2);else if(W)ve=!0,X(`${de} to take fire into your lantern`,4);else if(m.work.kind==="coal"&&m.pressure<.9){const U=N.device==="touch"?"Hold Shovel":N.device==="gamepad"?"Hold right trigger":"Hold left mouse or F";X(`${U} to feed the fire`,m.time<1?6:2.5)}},P=()=>{const N=(m.oldDown?1:0)+(m.grip>=.5?1:0)+(m.blown<=4?1:0);return N===3?"Master":N===2?"Driver":N===1?"Fireman":"Stoker"},T=N=>{ee=!0;const W=N==="arrived";u.play(W?"win":"lose"),u.work(0),n.hud.say(""),ae=null,n.end({won:W,title:Mv[N].title,reason:Mv[N].reason,results:[{label:"Time",value:`${Math.floor(m.time/60)}:${String(Math.floor(m.time%60)).padStart(2,"0")}`},W?{label:"Rating",value:P()}:{label:"Distance",value:`${(m.s/1e3).toFixed(1)}/${(In/1e3).toFixed(1)} km`},{label:"Lamps",value:`${m.lit}/3`},{label:"Wagon",value:m.wagonOn?"Coupled":`${m.cutAt>=995?`${(m.cutAt/1e3).toFixed(1)} km`:`${Math.round(m.cutAt/10)*10} m`} early`},{label:"Foes beaten",value:String(m.wolvesDown+m.owlsDown)},{label:"Old Rime",value:m.oldDown?"Broken":m.s<H3?"Unseen":"Escaped"}]})};let Z=null,ce="",se=1;const me=new Xe,Ee=N=>{if(y(),n.quality==="low"){N.render(e,t);return}if(N.getDrawingBufferSize(me),!Z){const de=new $n(me.x,me.y,{type:Yn,samples:yv[n.quality]});Z=new FA(N,de),se=N.getPixelRatio(),Z.setSize(me.x/se,me.y/se),Z.addPass(new OA(e,t)),Z.addPass(y3()),Z.addPass(new eo(new Xe(me.x/2,me.y/2),.55,.65,1)),Z.addPass(new kA)}const W=yv[n.quality];if(Z.renderTarget1.samples!==W)for(const de of[Z.renderTarget1,Z.renderTarget2])de.samples=W,de.dispose();const fe=`${me.x}x${me.y}`;fe!==ce&&(ce=fe,Z.setSize(me.x/se,me.y/se)),Z.render()},oe=()=>{m=new Mf(1,"clear"),m.lamps=[.8,0,.9],m.lantern=.8,L=!1,ee=!1,ae=null,s.setBeams([]),a.reset(),c.clear(),h.clear(),A=0,I=0,C=0,D=0,H=0,B=0,i.density=Fc,t.fov=58,t.updateProjectionMatrix()},ue=()=>{if(!L)return!1;if(!m.ending)return!0;const N=n.hud.layout();return ae&&N.width===ae.width&&N.height===ae.height?N!==ae:(ae=N,!1)},Me={x:0,z:0,jump:!1,duck:!1,use:!1,shovel:!1,flash:!1},k={scene:e,camera:t,render:Ee,start(N){x+=1,m=new Mf(x*97+Math.floor(Math.random()*1e6),E3(N.difficulty)),s.setBeams(m.beams),a.reset(),c.clear(),h.clear(),v=0,S=.27,A=0,I=0,C=0,$="",R=0,D=0,H=0,B=0,K=0,ve=!1,we=0,Y.clear(),t.fov=58,t.updateProjectionMatrix(),i.density=Fc*(1+m.storm*1.35),L=!0,ee=!1,u.work(0),Ge(0,!0)},update(N,W){if(ee)return;if(V=W.device,v-=W.look.x,S=qt(S-W.look.y,.02,1.2),R=Math.abs(W.look.x)>5e-4?0:R+N,R>.35&&W.move.y>.5){const pe=Math.abs(Qo(v,Math.PI))<Math.PI/2?Math.PI:0,ne=Qo(v,pe);Math.abs(ne)<.65&&(v+=ne*Math.min(1,N*2.2))}Me.x=-Math.sin(v)*W.move.y+Math.cos(v)*W.move.x,Me.z=-Math.cos(v)*W.move.y-Math.sin(v)*W.move.x,Me.jump=W.pressed("jump"),Me.duck=W.held("secondary"),Me.use=W.held("use"),Me.shovel=W.held("primary"),Me.flash=W.pressed("dash"),D=Math.max(0,D-N);const fe=D>0?N*.15:N;m.step(fe,Me);for(const pe of m.events)ct(pe);const de=m.pack.wolves.filter(pe=>pe.state!=="flung").length+m.pack.owls.length;B+=(qt((m.pack.old?.65:0)+de*.4,0,1)-B)*Math.min(1,N*1.5),u.work(m.working?Math.max(.01,m.effort):0),Ge(N,!1),Te(fe,!0),et(N),$e(W);const U=n.hud;U.objective(Ne()),U.meter("pressure","Boiler pressure",m.pressure),U.meter("lantern","Lantern fire",m.lantern),U.meter("grip","Grip",m.grip);const{old:j}=m.pack;U.meter("old","Old Rime",j&&j.state!=="chase"?j.health/m.weather.oldHealth:null),U.counter("lamps","Lamps",`${m.lit} / 3`),U.counter("line","Far Harrow",`${(m.toStation/1e3).toFixed(1)} km`),U.counter("score","Score",String(Math.floor(m.score))),D3(U.canvas,U.layout(),{camera:t,sim:m,beams:m.beams,hurt:I,reducedMotion:n.reducedMotion,player:ye}),m.ending&&T(m.ending)},idle(N){if(P3(n.hud.canvas),ue()&&oe(),L){const W=m.ending==="fell"||m.ending==="grip",fe=W?18:0;m.speed+=qt(fe-m.speed,-4*N,4*N),m.ending!=="arrived"&&m.ending!=="dark"&&(m.s+=m.speed*N),W?m.z+=m.speed*N:v+=N*(n.reducedMotion?0:.1),Ge(N,!1),m.ending==="arrived"&&(we-=N,we<=0&&(we=n.reducedMotion?1.6:.55,f.welcome(4+Math.random()*3,2,m.z-12+Math.random()*24)))}else{Ae+=N*(n.reducedMotion?0:.08),m.s=(m.s+m.speed*N)%2200;const W=t.aspect<.8;t.position.set(W?9:8.2+Math.sin(Ae)*.8,W?7:4.4,(W?-30:-21)+Math.sin(Ae*.7)*1.5),t.lookAt(W?0:5.6,W?-9:3.3,W?-6:4),t.updateMatrixWorld()}B*=Math.max(0,1-N),Te(N,!1),et(N),u.work(0)},snapshot(){return{score:Math.max(0,Math.floor(m.score)),progress:m.progress,health:m.falling?0:m.grip,stats:{moveSpeed:at.runSpeed,jumpHeight:Number((at.jumpSpeed*at.jumpSpeed/(2*at.gravity)).toFixed(2)),coalPerSwing:at.coal,boilerPressure:Number(m.pressure.toFixed(3)),trainSpeed:Number(m.speed.toFixed(1)),lampsLit:m.lit,wagonCoupled:m.wagonOn?1:0,roofPosition:Number(m.z.toFixed(1)),lanternFire:Number(m.lantern.toFixed(3)),flashCost:at.flashFire,flashReach:at.flashReach,wolvesNear:m.pack.wolves.length,owlsNear:m.pack.owls.length,storm:Number(m.storm.toFixed(2))}}}};return y(),oe(),k}const V3={title:"Emberline",tagline:"Keep the fire in. Bring the night train home.",briefing:"Your train races across a frozen plateau with three dark lamps and a burning wagon. Shovel coal, refill your lantern at the firebox, and relight the roof lamps. Cut the wagon before the bridge and reach Far Harrow with all three burning as wolves hunt the light.",theme:{accent:"#ffb24a",ink:"#f6ecd9",surface:"#0b1220"},actions:{primary:"Shovel",secondary:"Duck",jump:"Jump",use:"Use",dash:"Flash"},options:[{id:"difficulty",label:"Level",choices:[{id:"clear",label:"Calm"},{id:"frost",label:"Frost"},{id:"blizzard",label:"Storm"}]}],setup:G3},W3=["primary","secondary","jump","dash","use"],Sv=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],wv={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},Oc={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},X3={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},Ef=56,Y3=.16;class $3{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,a=r.clientY-this.stickOrigin.y,o=Math.hypot(s,a)||1,l=Math.min(o,Ef);this.stickVector={x:s/o*(l/Ef),y:-a/o*(l/Ef)};const c=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-c.left,y:this.stickOrigin.y-c.top,dx:s/o*l,dy:a/o*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var d,p;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,a=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const o=new Set(this.touchHeld);for(const g of t)Oc[g]&&o.add(Oc[g]);for(const g of this.tapped)Oc[g]&&o.add(Oc[g]);this.tapped.clear(),this.mouseButtons.has(0)&&o.add("primary"),this.mouseButtons.has(2)&&o.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let c=!1;for(const g of l){if(!g||!g.connected)continue;const w=m=>Math.abs(g.axes[m]??0)>Y3?g.axes[m]:0,M=w(0),u=w(1),_=w(2),y=w(3);let x=M!==0||u!==0||_!==0||y!==0;i+=M,r-=u,s+=_*2.6*e,a-=y*1.8*e;for(const[m,E]of Object.entries(X3))(d=g.buttons[Number(m)])!=null&&d.pressed&&(o.add(E),x=!0);(p=g.buttons[9])!=null&&p.pressed&&(c=!0),x&&(this.device="gamepad")}c&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=c;const h=Math.hypot(i,r);h>1&&(i/=h,r/=h);const f=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*f,y:a*f*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=o}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const q3=[],Tf={items:q3},Ev=Tf==null?void 0:Tf.items,D0=(Array.isArray(Ev)?Ev:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),K3=new Set(D0.map(n=>n.id)),Tv=D0.some(n=>n.kind==="coin"),zc={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},Z3={low:1,medium:1.5,high:2},Q3={low:1e6,medium:16e5,high:16e5},pp=new Set,Bn=n=>(n&&pp.size<4e3&&pp.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...pp],writable:!1,configurable:!1});function De(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function J3(n,e){var de;await ly();let t={...zc},i={},r=0;try{const U=JSON.parse(wn.loadSaved()||"{}");if(U&&typeof U=="object"){const j=U.settings||{};t={volume:typeof j.volume=="number"?Math.min(1,Math.max(0,j.volume)):zc.volume,sensitivity:typeof j.sensitivity=="number"?Math.min(3,Math.max(.2,j.sensitivity)):zc.sensitivity,invertY:j.invertY===!0,quality:["low","medium","high"].includes(j.quality)?j.quality:zc.quality,reducedMotion:typeof j.reducedMotion=="boolean"?j.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},U.store&&typeof U.store=="object"&&(i=U.store),typeof U.best=="number"&&Number.isFinite(U.best)&&(r=Math.max(0,Math.floor(U.best)))}}catch{}const s=()=>wn.save(JSON.stringify({settings:t,store:i,best:r})),a=new URLSearchParams(window.location.search),o=a.has("preview"),l=a.has("still"),c=De("canvas",{id:"toki-view",tabindex:0}),h=De("canvas",{id:"toki-hud-canvas"}),f=De("div",{class:"toki-objective"}),d=De("div",{class:"toki-meters"}),p=De("div",{class:"toki-counters"}),g=De("div",{class:"toki-say",role:"status"}),w=De("div",{class:"toki-crosshair",hidden:!0}),M=De("div",{class:"toki-say-room"},[g]),u=De("div",{id:"toki-hud"},[f,d,p,M,w]),_=De("div",{class:"toki-safe"}),y=De("div",{class:"toki-stick",hidden:!0},[De("div",{class:"toki-knob"})]),x=De("div",{class:"toki-touch-buttons",hidden:!0}),m=De("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>it()}),E=De("div",{id:"toki-screen",hidden:!0}),v=De("div",{id:"toki-shell"},[c,h,u,y,x,m,E,_]);v.style.setProperty("--accent",n.theme.accent),v.style.setProperty("--ink",n.theme.ink),v.style.setProperty("--surface",n.theme.surface),e.replaceChildren(v),document.title=n.title;const S=new LA({canvas:c,antialias:t.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=t.quality!=="low",S.shadowMap.type=G_,S.toneMapping=ah,S.info.autoReset=!1;let R=1,A=0,I=!1;const C=()=>{const U=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),j=Math.sqrt(Q3[t.quality]/U),pe=Math.min(window.devicePixelRatio||1,Z3[t.quality],j)*R;Math.abs(pe-S.getPixelRatio())>.01&&S.setPixelRatio(pe)};C();const z=new AudioContext,F=z.createGain(),$=z.createAnalyser();$.fftSize=512,F.gain.value=t.volume,F.connect($),$.connect(z.destination);const V=new Float32Array($.fftSize);let D=0;const H=new Map,B=new Map;let K=0,te=null,ve=!1;const we=[],J=()=>{const U=v.getBoundingClientRect(),j=e.clientWidth||1,pe=e.clientHeight||1,ne=Mi=>{const Di=Mi.getBoundingClientRect();return Di.width<1||Di.height<1?null:Object.freeze({left:Math.floor(Di.left-U.left),top:Math.floor(Di.top-U.top),right:Math.ceil(Di.right-U.left),bottom:Math.ceil(Di.bottom-U.top)})},Se=window.getComputedStyle(_),Be=Mi=>Math.max(0,Math.round(parseFloat(Mi)||0)),Re=Object.freeze({top:Be(Se.paddingTop),right:Be(Se.paddingRight),bottom:Be(Se.paddingBottom),left:Be(Se.paddingLeft)}),rt=window.getComputedStyle(v).getPropertyValue("--toki-shape").trim(),Ct=ne(f),Ot=ne(d),Qt=ne(p),On=ne(M),ri=ne(x),ur=ne(m);let Qi=Re.left,Jt=Re.top,si=j-Re.right,Ii=pe-Re.bottom;for(const Mi of[Ct,ur,Qt,Ot,On])Mi&&(Mi.top+Mi.bottom<pe?Jt=Math.max(Jt,Mi.bottom):Ii=Math.min(Ii,Mi.top));return ri&&ri.top<Ii&&ri.bottom>Jt&&((ri.left-Qi)*(Ii-Jt)>=(si-Qi)*(ri.top-Jt)?si=Math.min(si,ri.left):Ii=ri.top),si=Math.max(Qi,si),Ii=Math.max(Jt,Ii),Object.freeze({width:j,height:pe,shape:rt==="upright"||rt==="short"?rt:"wide",touch:!m.hidden,inset:Re,objective:Ct,meters:Ot,counters:Qt,say:On,actions:ri,pause:ur,free:Object.freeze({left:Qi,top:Jt,right:si,bottom:Ii})})},Y={layout(){return te??(te=J())},onLayout(U){typeof U=="function"&&we.length<8&&we.push(U)},objective(U){f.textContent!==U&&(te=null),f.textContent=Bn(U),f.hidden=!U},meter(U,j,pe){let ne=H.get(U);if(pe===null){ne==null||ne.row.remove(),H.delete(U),te=null;return}if(!ne){te=null;const Se=De("div",{class:"toki-meter-fill"}),Be=De("div",{class:"toki-meter"},[De("span",{text:Bn(j)}),De("div",{class:"toki-meter-track"},[Se])]);d.append(Be),ne={row:Be,fill:Se},H.set(U,ne)}ne.fill.style.width=`${Math.round(Math.min(1,Math.max(0,pe))*100)}%`},counter(U,j,pe){let ne=B.get(U);if(pe===null){ne==null||ne.row.remove(),B.delete(U),te=null;return}if(!ne){te=null;const Se=De("strong"),Be=De("div",{class:"toki-counter"},[De("span",{text:Bn(j)}),Se]);p.append(Be),ne={row:Be,value:Se},B.set(U,ne)}ne.value.textContent!==pe&&((ne.value.textContent||"").length!==pe.length&&(te=null),ne.value.textContent=Bn(pe))},say(U,j=4){g.textContent=Bn(U),g.hidden=!U,te=null,window.clearTimeout(K),U&&(K=window.setTimeout(()=>{g.hidden=!0,te=null},j*1e3))},crosshair(U){w.hidden=!U},canvas:h},L=()=>{var U;Y.objective("");for(const j of[...H.keys()])Y.meter(j,"",null);for(const j of[...B.keys()])Y.counter(j,"",null);Y.say(""),Y.crosshair(!1),(U=h.getContext("2d"))==null||U.clearRect(0,0,h.width,h.height)};let ee=o?"preview":"title",ae=!1,Ae={title:"",reason:"",results:[],newBest:!1};const Oe=(U,j)=>typeof U=="string"||typeof U=="number"?String(U).replace(/\s+/g," ").trim().slice(0,j):"",O={renderer:S,audio:{ctx:z,out:F},hud:Y,owns:U=>K3.has(U)&&wn.owns(U),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(U,j){const pe=document.createElement("canvas");return pe.width=Math.max(1,Math.min(4096,Math.floor(U))),pe.height=Math.max(1,Math.min(4096,Math.floor(j))),pe},end(U){if(ee!=="playing")return;ee="ended",ae=!!(U!=null&&U.won),ge.releaseAll(),Ge();const j=Math.max(0,Math.floor(X.snapshot().score||0)),pe=(Array.isArray(U==null?void 0:U.results)?U.results:[]).slice(0,6).map(Se=>({label:Oe(Se==null?void 0:Se.label,24),value:Oe(Se==null?void 0:Se.value,24)})).filter(Se=>Se.label&&Se.value),ne=j>r;ne&&(r=j,s()),Ae={title:Oe(U==null?void 0:U.title,40),reason:Oe(U==null?void 0:U.reason,160),results:pe,newBest:ne},wn.gameOver(j,ae),ce("ended")},store:{get:U=>i[U],set(U,j){U.length>32||Object.keys(i).length>=16&&!(U in i)||(i[U]=typeof j=="string"?j.slice(0,120):j,s())}}};if(o){const U=(a.get("preview")||"").split(",").filter(Boolean);wn.setOwnedForPreview(U),u.hidden=!0;const j=new T0;j.background=new qe(1645345),j.add(new vx(14673663,2105898,1.1));const pe=new cp(16777215,2.4);pe.position.set(3,5,4),pe.castShadow=!0,j.add(pe);const ne=new cp(10467327,1.2);ne.position.set(-4,2,-3),j.add(ne);const Se=new ot(new Lr(1.6,48),new Vt({color:2369070,roughness:.9}));Se.rotation.x=-Math.PI/2,Se.receiveShadow=!0,j.add(Se);const Be=n.preview?n.preview(O,U):new Et,Re=new ps().setFromObject(Be),rt=Re.getSize(new Q),Ct=Re.getCenter(new Q),Ot=1.5/Math.max(rt.x,rt.y,rt.z,.001),Qt=new Et;Be.position.sub(Ct),Qt.add(Be),Qt.scale.setScalar(Ot),Qt.position.y=rt.y*Ot/2+.02,j.add(Qt);const On=new ui(38,1,.1,50);On.position.set(2.1,1.5,2.6),On.lookAt(0,.7,0);const ri=()=>{const Jt=e.clientWidth||1,si=e.clientHeight||1;S.setSize(Jt,si,!1),On.aspect=Jt/si,On.updateProjectionMatrix()};new ResizeObserver(ri).observe(e),ri();let ur=0;const Qi=Jt=>{l||(Qt.rotation.y=Jt*6e-4),S.info.reset(),S.render(j,On),ur+=1,wn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:ur,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,look:Hc,audioPeak:0,camera:[On.position.x,On.position.y,On.position.z],yaw:0,pitch:0,device:"keyboard"}),ur===3&&wn.ready(),window.requestAnimationFrame(Qi)};window.requestAnimationFrame(Qi);return}const he=W3.filter(U=>typeof n.actions[U]=="string"),ge=new $3({surface:c,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{ee==="playing"?it():ee==="paused"&&Ke==="pause"&&Ze()},onTouch:()=>{ct=!0,Te()},onStick:U=>{y.hidden=!U,U&&(y.style.left=`${U.x}px`,y.style.top=`${U.y}px`,y.firstElementChild.style.transform=`translate(${U.dx}px, ${U.dy}px)`)}});for(const U of he){const j=De("button",{type:"button",class:`toki-touch toki-touch-${U}`,text:Bn(n.actions[U])}),pe=ne=>Se=>{Se.preventDefault(),ge.setTouchAction(U,ne)};j.addEventListener("pointerdown",pe(!0));for(const ne of["pointerup","pointercancel","pointerleave"])j.addEventListener(ne,pe(!1));x.append(j)}let ye=!1;const Ie=()=>{var U;if(ge.device==="keyboard")try{const j=c.requestPointerLock();(U=j==null?void 0:j.catch)==null||U.call(j,()=>{})}catch{}},Ge=()=>{document.pointerLockElement&&document.exitPointerLock(),ye=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===c?ye=!0:ye&&ee==="playing"&&(ye=!1,it())}),document.addEventListener("visibilitychange",()=>{document.hidden&&ee==="playing"&&it()}),c.addEventListener("pointerdown",U=>{window.focus(),ee==="playing"&&U.pointerType==="mouse"&&Ie()});const X=n.setup(O),_e={};for(const U of n.options||[])_e[U.id]=((de=U.choices[0])==null?void 0:de.id)??"";let xe=0,Ce=0;const ze=()=>{L(),ge.releaseAll(),X.start({..._e}),xe=0,Ce=0,D=0,ee="playing",ce(null),z.resume(),wn.gameplayStart(),Ie(),I=!1,A=0},it=()=>{ee==="playing"&&(ee="paused",ge.releaseAll(),Ge(),z.suspend(),ce("pause"))},Ze=()=>{ee==="paused"&&(ee="playing",ce(null),z.resume(),Ie())},G=()=>{L(),ee="title",z.resume(),ce("title")};wn.onPause(()=>it()),wn.onContinue(()=>{ee!=="ended"||ae||!Tv||!X.resume||(ge.releaseAll(),X.resume(),ee="playing",ce(null),z.resume())}),window.addEventListener("keydown",U=>{U.code!=="Enter"||U.repeat||Ke!=="title"&&Ke!=="ended"&&Ke!=="pause"||(U.preventDefault(),Ke==="pause"?Ze():ze())});const At=U=>{var j;U&&(window.parent===window||(j=navigator.userActivation)!=null&&j.hasBeenActive)&&U.focus({preventScroll:!0})};let Ke=null,ct=!1;function Te(){const U=ct&&Ke===null;x.hidden===U&&(te=null,ve=!0),x.hidden=!U,m.hidden=!U}let et="title";const Ne=(U,j,pe,ne=!1)=>De("button",{id:U,type:"button",class:ne?"toki-button toki-primary":"toki-button",text:j,onclick:pe}),$e=(U,j,pe,ne)=>De("div",{class:"toki-field"},[De("span",{class:"toki-label",text:U}),De("div",{class:"toki-segmented",role:"group","aria-label":U},j.map(Se=>De("button",{type:"button",class:"toki-segment","aria-pressed":String(pe()===Se.id),text:Se.label,onclick:()=>{ne(Se.id),ce(Ke)}})))]),P=(U,j,pe,ne,Se,Be)=>{const Re=De("input",{type:"range",min:j,max:pe,step:ne,value:Se,"aria-label":U,oninput:()=>{Be(Number(Re.value)),s()}});return De("label",{class:"toki-field"},[De("span",{class:"toki-label",text:U}),Re])},T=(U,j,pe)=>{const ne=De("input",{type:"checkbox","aria-label":U,oninput:()=>{pe(ne.checked),s()}});return ne.checked=j,De("label",{class:"toki-field toki-toggle"},[De("span",{class:"toki-label",text:U}),ne])},Z=()=>D0.length>0&&wn.hasStore()?Ne("toki-store","Store",()=>wn.openStore()):null;function ce(U){if(Ke=U,Te(),E.hidden=U===null,E.dataset.screen=U??"",u.hidden=ee!=="playing"&&ee!=="paused",te=null,U===null){E.replaceChildren(),At(c);return}let j;if(U==="title")j=De("div",{class:"toki-panel toki-title"},[De("h1",{text:Bn(n.title)}),De("p",{class:"toki-tagline",text:Bn(n.tagline)}),De("p",{class:"toki-briefing",text:Bn(n.briefing)}),...(n.options||[]).map(pe=>$e(Bn(pe.label),pe.choices.map(ne=>({id:ne.id,label:Bn(ne.label)})),()=>_e[pe.id],ne=>{_e[pe.id]=ne})),De("div",{class:"toki-row"},[Ne("toki-play","Play",ze,!0),Z(),Ne("toki-settings","Settings",()=>{et="title",ce("settings")}),Ne("toki-controls","Controls",()=>{et="title",ce("controls")})])]);else if(U==="pause")j=De("div",{class:"toki-panel"},[De("h2",{text:"Paused"}),De("div",{class:"toki-column"},[Ne("toki-resume","Resume",Ze,!0),Z(),Ne("toki-settings","Settings",()=>{et="pause",ce("settings")}),Ne("toki-controls","Controls",()=>{et="pause",ce("controls")}),Ne("toki-restart","Restart",ze),Ne("toki-title","Quit to title",G)])]);else if(U==="ended"){const pe=Math.max(0,Math.floor(X.snapshot().score||0)),ne=Se=>Se.toLocaleString("en-US");j=De("div",{class:`toki-panel toki-ended ${ae?"toki-won":"toki-lost"}`},[De("p",{class:"toki-tagline",text:ae?"Run complete":"Run over"}),De("h2",{text:Bn(Ae.title)||(ae?"You made it":"Not this time")}),Ae.reason?De("p",{class:"toki-briefing",text:Bn(Ae.reason)}):null,De("div",{class:"toki-scoreline"},[De("div",{class:"toki-score"},[De("span",{class:"toki-label",text:"Score"}),De("strong",{text:ne(pe)})]),De("div",{class:"toki-score toki-best"},[De("span",{class:"toki-label",text:Ae.newBest?"New best":"Best"}),De("strong",{text:ne(Math.max(r,pe))})])]),Ae.results.length?De("dl",{class:"toki-results"},Ae.results.flatMap(Se=>[De("dt",{text:Bn(Se.label)}),De("dd",{text:Bn(Se.value)})])):null,De("div",{class:"toki-row"},[Ne("toki-again","Play again",ze,!0),!ae&&Tv&&X.resume&&wn.hasContinue()?Ne("toki-continue","Continue",()=>wn.offerContinue()):null,Z(),Ne("toki-title","Title",G)])])}else if(U==="settings")j=De("div",{class:"toki-panel"},[De("h2",{text:"Settings"}),P("Volume",0,1,.05,t.volume,pe=>{t.volume=pe,F.gain.value=pe}),P("Look sensitivity",.2,3,.1,t.sensitivity,pe=>{t.sensitivity=pe}),T("Invert look up and down",t.invertY,pe=>{t.invertY=pe}),$e("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,pe=>{t.quality=pe,S.shadowMap.enabled=pe!=="low",R=1,I=!1,A=0,C(),s()}),T("Reduce motion",t.reducedMotion,pe=>{t.reducedMotion=pe}),De("div",{class:"toki-row"},[Ne("toki-back","Back",()=>ce(et),!0)])]);else{const pe=[["Move",Sv[0][1],"Left stick"],["Look",Sv[1][1],"Right stick"],...he.map(ne=>[n.actions[ne],wv[ne].keyboard,wv[ne].controller]),["Pause","Esc or P","Start"]];j=De("div",{class:"toki-panel"},[De("h2",{text:"Controls"}),De("table",{class:"toki-table"},[De("thead",{},[De("tr",{},[De("th",{text:""}),De("th",{text:"Keyboard and mouse"}),De("th",{text:"Controller"})])]),De("tbody",{},pe.map(([ne,Se,Be])=>De("tr",{},[De("th",{text:ne}),De("td",{text:Se}),De("td",{text:Be})])))]),De("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),De("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),De("div",{class:"toki-row"},[Ne("toki-back","Back",()=>ce(et),!0)])])}E.replaceChildren(j),E.scrollTop=0,At(j.querySelector(".toki-primary"))}const se=()=>{var pe;const U=e.clientWidth||1,j=e.clientHeight||1;C(),S.setSize(U,j,!1),X.camera.aspect=U/j,X.camera.updateProjectionMatrix(),h.width=U,h.height=j,te=null,ve=!0,(pe=X.resize)==null||pe.call(X,U,j)};new ResizeObserver(se).observe(e),se();const me=new Q,Ee=new Q;let oe=Hc;const ue=()=>{const U=X.scene,j={...Hc,environment:U.environment!==null,fog:U.fog!==null,post:typeof X.render=="function"};return U.traverseVisible(pe=>{if(pe instanceof ch){j.lights+=1,pe.castShadow&&(j.shadowLights+=1);return}if(!(pe instanceof ot))return;j.meshes+=1,pe.castShadow&&(j.casters+=1);const ne=Array.isArray(pe.material)?pe.material[0]:pe.material;ne&&(ne instanceof Vt?(j.lit+=1,(ne.map||ne.bumpMap||ne.normalMap||ne.roughnessMap)&&(j.textured+=1),(ne.bumpMap||ne.normalMap)&&(j.relief+=1),(j.environment||ne.envMap)&&(j.reflecting+=1)):ne instanceof Pw||ne instanceof Cw||ne instanceof Dg?(j.lit+=1,(ne.map||ne.bumpMap||ne.normalMap)&&(j.textured+=1),(ne.bumpMap||ne.normalMap)&&(j.relief+=1),!(ne instanceof Dg)&&ne.envMap&&(j.reflecting+=1)):ne instanceof lr?j.unlit+=1:j.custom+=1)}),j},Me=[];let k=performance.now(),N=0,W=0;const fe=U=>{var Ct;const j=(U-k)/1e3;k=U;const pe=Math.min(Math.max(j,0),1/20);if(W+=1,ve){ve=!1;const Ot=Y.layout();for(const Qt of we)Qt(Ot)}ee==="playing"?(ge.beginFrame(pe),X.update(pe,ge),xe+=1,Ce+=pe):(ee==="title"||ee==="ended")&&((Ct=X.idle)==null||Ct.call(X,pe)),S.info.reset(),X.render?X.render(S):S.render(X.scene,X.camera);const ne=j>.25;ee!=="paused"&&!ne&&(Me.push(j),Me.length>90&&Me.shift());const Se=Me.reduce((Ot,Qt)=>Ot+Qt,0)/Math.max(1,Me.length),Be=Se>0?1/Se:0;if(W%6===0&&z.state==="running"){$.getFloatTimeDomainData(V);let Ot=0;for(let Qt=0;Qt<V.length;Qt+=1)Ot+=V[Qt]*V[Qt];D=Math.max(D,Math.sqrt(Ot/V.length))}if(ne)N=0;else if(ee!=="paused"&&Me.length>=45&&!I){if(A>0)Be<A*1.1&&(I=!0,R=1,C(),Me.length=0),A=0,N=0;else if(N=Be<50?N+j:0,N>1.5&&R>.5){const Ot=R===1;Ot&&(A=Be),R=Math.max(.5,R*(Ot?.7:.85)),C(),N=0,Me.length=0}}(W===2||W%60===0)&&(oe=ue());const Re=X.snapshot();X.camera.getWorldPosition(Ee),X.camera.getWorldDirection(me);const rt={phase:ee,score:Math.max(0,Math.floor(Re.score||0)),progress:Math.min(1,Math.max(0,Re.progress||0)),health:Math.min(1,Math.max(0,Re.health??1)),stats:Re.stats||{},tick:xe,runSeconds:Ce,fps:Be,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,look:oe,audioPeak:D,camera:[Ee.x,Ee.y,Ee.z],yaw:Math.atan2(me.x,me.z),pitch:Math.asin(Math.max(-1,Math.min(1,me.y))),device:ge.device};wn.report(rt),W===2&&wn.ready(),window.requestAnimationFrame(fe)};ce("title"),window.requestAnimationFrame(fe)}function j3(){const n=ko.useRef(null),e=ko.useRef(!1);return ko.useEffect(()=>{e.current||!n.current||(e.current=!0,J3(V3,n.current))},[]),Ov.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}H_(document.getElementById("root")).render(Ov.jsx(j3,{}));
