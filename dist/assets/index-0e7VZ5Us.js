(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var sv={exports:{}},Ec={},av={exports:{}},et={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ll=Symbol.for("react.element"),Sy=Symbol.for("react.portal"),wy=Symbol.for("react.fragment"),Ey=Symbol.for("react.strict_mode"),Ty=Symbol.for("react.profiler"),by=Symbol.for("react.provider"),Ay=Symbol.for("react.context"),Ry=Symbol.for("react.forward_ref"),Cy=Symbol.for("react.suspense"),Py=Symbol.for("react.memo"),Ly=Symbol.for("react.lazy"),bm=Symbol.iterator;function Iy(t){return t===null||typeof t!="object"?null:(t=bm&&t[bm]||t["@@iterator"],typeof t=="function"?t:null)}var ov={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},lv=Object.assign,uv={};function Ha(t,e,n){this.props=t,this.context=e,this.refs=uv,this.updater=n||ov}Ha.prototype.isReactComponent={};Ha.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Ha.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function cv(){}cv.prototype=Ha.prototype;function Zh(t,e,n){this.props=t,this.context=e,this.refs=uv,this.updater=n||ov}var Qh=Zh.prototype=new cv;Qh.constructor=Zh;lv(Qh,Ha.prototype);Qh.isPureReactComponent=!0;var Am=Array.isArray,fv=Object.prototype.hasOwnProperty,Jh={current:null},dv={key:!0,ref:!0,__self:!0,__source:!0};function hv(t,e,n){var i,r={},s=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(s=""+e.key),e)fv.call(e,i)&&!dv.hasOwnProperty(i)&&(r[i]=e[i]);var o=arguments.length-2;if(o===1)r.children=n;else if(1<o){for(var l=Array(o),u=0;u<o;u++)l[u]=arguments[u+2];r.children=l}if(t&&t.defaultProps)for(i in o=t.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return{$$typeof:ll,type:t,key:s,ref:a,props:r,_owner:Jh.current}}function Dy(t,e){return{$$typeof:ll,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function jh(t){return typeof t=="object"&&t!==null&&t.$$typeof===ll}function Ny(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Rm=/\/+/g;function $c(t,e){return typeof t=="object"&&t!==null&&t.key!=null?Ny(""+t.key):e.toString(36)}function mu(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var a=!1;if(t===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(t.$$typeof){case ll:case Sy:a=!0}}if(a)return a=t,r=r(a),t=i===""?"."+$c(a,0):i,Am(r)?(n="",t!=null&&(n=t.replace(Rm,"$&/")+"/"),mu(r,e,n,"",function(u){return u})):r!=null&&(jh(r)&&(r=Dy(r,n+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(Rm,"$&/")+"/")+t)),e.push(r)),1;if(a=0,i=i===""?".":i+":",Am(t))for(var o=0;o<t.length;o++){s=t[o];var l=i+$c(s,o);a+=mu(s,e,n,l,r)}else if(l=Iy(t),typeof l=="function")for(t=l.call(t),o=0;!(s=t.next()).done;)s=s.value,l=i+$c(s,o++),a+=mu(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function ml(t,e,n){if(t==null)return t;var i=[],r=0;return mu(t,i,"","",function(s){return e.call(n,s,r++)}),i}function Uy(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var zn={current:null},gu={transition:null},Fy={ReactCurrentDispatcher:zn,ReactCurrentBatchConfig:gu,ReactCurrentOwner:Jh};function pv(){throw Error("act(...) is not supported in production builds of React.")}et.Children={map:ml,forEach:function(t,e,n){ml(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return ml(t,function(){e++}),e},toArray:function(t){return ml(t,function(e){return e})||[]},only:function(t){if(!jh(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};et.Component=Ha;et.Fragment=wy;et.Profiler=Ty;et.PureComponent=Zh;et.StrictMode=Ey;et.Suspense=Cy;et.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Fy;et.act=pv;et.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=lv({},t.props),r=t.key,s=t.ref,a=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,a=Jh.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var o=t.type.defaultProps;for(l in e)fv.call(e,l)&&!dv.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&o!==void 0?o[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){o=Array(l);for(var u=0;u<l;u++)o[u]=arguments[u+2];i.children=o}return{$$typeof:ll,type:t.type,key:r,ref:s,props:i,_owner:a}};et.createContext=function(t){return t={$$typeof:Ay,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:by,_context:t},t.Consumer=t};et.createElement=hv;et.createFactory=function(t){var e=hv.bind(null,t);return e.type=t,e};et.createRef=function(){return{current:null}};et.forwardRef=function(t){return{$$typeof:Ry,render:t}};et.isValidElement=jh;et.lazy=function(t){return{$$typeof:Ly,_payload:{_status:-1,_result:t},_init:Uy}};et.memo=function(t,e){return{$$typeof:Py,type:t,compare:e===void 0?null:e}};et.startTransition=function(t){var e=gu.transition;gu.transition={};try{t()}finally{gu.transition=e}};et.unstable_act=pv;et.useCallback=function(t,e){return zn.current.useCallback(t,e)};et.useContext=function(t){return zn.current.useContext(t)};et.useDebugValue=function(){};et.useDeferredValue=function(t){return zn.current.useDeferredValue(t)};et.useEffect=function(t,e){return zn.current.useEffect(t,e)};et.useId=function(){return zn.current.useId()};et.useImperativeHandle=function(t,e,n){return zn.current.useImperativeHandle(t,e,n)};et.useInsertionEffect=function(t,e){return zn.current.useInsertionEffect(t,e)};et.useLayoutEffect=function(t,e){return zn.current.useLayoutEffect(t,e)};et.useMemo=function(t,e){return zn.current.useMemo(t,e)};et.useReducer=function(t,e,n){return zn.current.useReducer(t,e,n)};et.useRef=function(t){return zn.current.useRef(t)};et.useState=function(t){return zn.current.useState(t)};et.useSyncExternalStore=function(t,e,n){return zn.current.useSyncExternalStore(t,e,n)};et.useTransition=function(){return zn.current.useTransition()};et.version="18.3.1";av.exports=et;var bo=av.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Oy=bo,ky=Symbol.for("react.element"),zy=Symbol.for("react.fragment"),By=Object.prototype.hasOwnProperty,Hy=Oy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Gy={key:!0,ref:!0,__self:!0,__source:!0};function mv(t,e,n){var i,r={},s=null,a=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)By.call(e,i)&&!Gy.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:ky,type:t,key:s,ref:a,props:r,_owner:Hy.current}}Ec.Fragment=zy;Ec.jsx=mv;Ec.jsxs=mv;sv.exports=Ec;var gv=sv.exports;const vu={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},Vy="arcade-sdk",Wy="arcade-host",vv=2,ad=/^[a-z][a-z0-9-]{1,23}$/,_v=4096;let _u={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:vu,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},Cm=!1,od=new Set,ld="",ud=null,Ao=!1,cd=null,vo=!1,xu="",_o=null;function hs(t){window.parent!==window&&window.parent.postMessage({ns:Vy,v:vv,...t},"*")}window.addEventListener("message",t=>{if(window.parent===window||t.source!==window.parent)return;const e=t.data;!e||typeof e!="object"||e.ns!==Wy||e.v!==vv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(od=new Set(e.owned.filter(n=>typeof n=="string"&&ad.test(n))),typeof e.saved=="string"&&e.saved.length<=_v&&(ld=e.saved),vo=e.store===!0,xu=typeof e.coin=="string"&&ad.test(e.coin)?e.coin:"",_o==null||_o(),_o=null):e.type==="continue"&&Ao&&ud?(Ao=!1,ud()):e.type==="pause"&&cd&&cd())});function Xy(t=600){return window.parent===window?Promise.resolve():new Promise(e=>{const n=window.setTimeout(e,t);_o=()=>{window.clearTimeout(n),e()},hs({type:"hello"})})}const gn={ready(){Cm||(Cm=!0,hs({type:"ready"}))},gameplayStart(){Ao=!1,hs({type:"gameplayStart"})},gameOver(t,e){Ao=!e,hs({type:"gameOver",score:Number.isFinite(t)?Math.max(0,Math.floor(t)):0,won:!!e})},report(t){_u=t},owns(t){return od.has(t)},setOwnedForPreview(t){od=new Set(t.filter(e=>ad.test(e)))},onContinue(t){ud=t},onPause(t){cd=t},hasStore(){return vo},hasContinue(){return vo&&xu!==""},openStore(){vo&&hs({type:"store"})},offerContinue(){vo&&xu&&Ao&&hs({type:"store",item:xu})},loadSaved(){return ld},save(t){t.length>_v||(ld=t,hs({type:"save",data:t}))}};Object.defineProperty(window,"__gameState",{value:()=>({..._u,stats:{..._u.stats},camera:[..._u.camera]}),writable:!1,configurable:!1});var xv={exports:{}},ai={},yv={exports:{}},Mv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(I,N){var W=I.length;I.push(N);e:for(;0<W;){var q=W-1>>>1,oe=I[q];if(0<r(oe,N))I[q]=N,I[W]=oe,W=q;else break e}}function n(I){return I.length===0?null:I[0]}function i(I){if(I.length===0)return null;var N=I[0],W=I.pop();if(W!==N){I[0]=W;e:for(var q=0,oe=I.length,Se=oe>>>1;q<Se;){var Z=2*(q+1)-1,H=I[Z],ne=Z+1,ie=I[ne];if(0>r(H,W))ne<oe&&0>r(ie,H)?(I[q]=ie,I[ne]=W,q=ne):(I[q]=H,I[Z]=W,q=Z);else if(ne<oe&&0>r(ie,W))I[q]=ie,I[ne]=W,q=ne;else break e}}return N}function r(I,N){var W=I.sortIndex-N.sortIndex;return W!==0?W:I.id-N.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var a=Date,o=a.now();t.unstable_now=function(){return a.now()-o}}var l=[],u=[],f=1,h=null,c=3,m=!1,v=!1,y=!1,p=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function x(I){for(var N=n(u);N!==null;){if(N.callback===null)i(u);else if(N.startTime<=I)i(u),N.sortIndex=N.expirationTime,e(l,N);else break;N=n(u)}}function M(I){if(y=!1,x(I),!v)if(n(l)!==null)v=!0,k(w);else{var N=n(u);N!==null&&C(M,N.startTime-I)}}function w(I,N){v=!1,y&&(y=!1,d(S),S=-1),m=!0;var W=c;try{for(x(N),h=n(l);h!==null&&(!(h.expirationTime>N)||I&&!D());){var q=h.callback;if(typeof q=="function"){h.callback=null,c=h.priorityLevel;var oe=q(h.expirationTime<=N);N=t.unstable_now(),typeof oe=="function"?h.callback=oe:h===n(l)&&i(l),x(N)}else i(l);h=n(l)}if(h!==null)var Se=!0;else{var Z=n(u);Z!==null&&C(M,Z.startTime-N),Se=!1}return Se}finally{h=null,c=W,m=!1}}var E=!1,_=null,S=-1,R=5,A=-1;function D(){return!(t.unstable_now()-A<R)}function F(){if(_!==null){var I=t.unstable_now();A=I;var N=!0;try{N=_(!0,I)}finally{N?G():(E=!1,_=null)}}else E=!1}var G;if(typeof g=="function")G=function(){g(F)};else if(typeof MessageChannel<"u"){var L=new MessageChannel,U=L.port2;L.port1.onmessage=F,G=function(){U.postMessage(null)}}else G=function(){p(F,0)};function k(I){_=I,E||(E=!0,G())}function C(I,N){S=p(function(){I(t.unstable_now())},N)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(I){I.callback=null},t.unstable_continueExecution=function(){v||m||(v=!0,k(w))},t.unstable_forceFrameRate=function(I){0>I||125<I?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<I?Math.floor(1e3/I):5},t.unstable_getCurrentPriorityLevel=function(){return c},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(I){switch(c){case 1:case 2:case 3:var N=3;break;default:N=c}var W=c;c=N;try{return I()}finally{c=W}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(I,N){switch(I){case 1:case 2:case 3:case 4:case 5:break;default:I=3}var W=c;c=I;try{return N()}finally{c=W}},t.unstable_scheduleCallback=function(I,N,W){var q=t.unstable_now();switch(typeof W=="object"&&W!==null?(W=W.delay,W=typeof W=="number"&&0<W?q+W:q):W=q,I){case 1:var oe=-1;break;case 2:oe=250;break;case 5:oe=1073741823;break;case 4:oe=1e4;break;default:oe=5e3}return oe=W+oe,I={id:f++,callback:N,priorityLevel:I,startTime:W,expirationTime:oe,sortIndex:-1},W>q?(I.sortIndex=W,e(u,I),n(l)===null&&I===n(u)&&(y?(d(S),S=-1):y=!0,C(M,W-q))):(I.sortIndex=oe,e(l,I),v||m||(v=!0,k(w))),I},t.unstable_shouldYield=D,t.unstable_wrapCallback=function(I){var N=c;return function(){var W=c;c=N;try{return I.apply(this,arguments)}finally{c=W}}}})(Mv);yv.exports=Mv;var Yy=yv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qy=bo,si=Yy;function _e(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Sv=new Set,Oo={};function Ds(t,e){Aa(t,e),Aa(t+"Capture",e)}function Aa(t,e){for(Oo[t]=e,t=0;t<e.length;t++)Sv.add(e[t])}var xr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),fd=Object.prototype.hasOwnProperty,$y=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Pm={},Lm={};function Ky(t){return fd.call(Lm,t)?!0:fd.call(Pm,t)?!1:$y.test(t)?Lm[t]=!0:(Pm[t]=!0,!1)}function Zy(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function Qy(t,e,n,i){if(e===null||typeof e>"u"||Zy(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Bn(t,e,n,i,r,s,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=a}var hn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){hn[t]=new Bn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];hn[e]=new Bn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){hn[t]=new Bn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){hn[t]=new Bn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){hn[t]=new Bn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){hn[t]=new Bn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){hn[t]=new Bn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){hn[t]=new Bn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){hn[t]=new Bn(t,5,!1,t.toLowerCase(),null,!1,!1)});var ep=/[\-:]([a-z])/g;function tp(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(ep,tp);hn[e]=new Bn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(ep,tp);hn[e]=new Bn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(ep,tp);hn[e]=new Bn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){hn[t]=new Bn(t,1,!1,t.toLowerCase(),null,!1,!1)});hn.xlinkHref=new Bn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){hn[t]=new Bn(t,1,!1,t.toLowerCase(),null,!0,!0)});function np(t,e,n,i){var r=hn.hasOwnProperty(e)?hn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(Qy(e,n,r,i)&&(n=null),i||r===null?Ky(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var wr=qy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,gl=Symbol.for("react.element"),ia=Symbol.for("react.portal"),ra=Symbol.for("react.fragment"),ip=Symbol.for("react.strict_mode"),dd=Symbol.for("react.profiler"),wv=Symbol.for("react.provider"),Ev=Symbol.for("react.context"),rp=Symbol.for("react.forward_ref"),hd=Symbol.for("react.suspense"),pd=Symbol.for("react.suspense_list"),sp=Symbol.for("react.memo"),Lr=Symbol.for("react.lazy"),Tv=Symbol.for("react.offscreen"),Im=Symbol.iterator;function $a(t){return t===null||typeof t!="object"?null:(t=Im&&t[Im]||t["@@iterator"],typeof t=="function"?t:null)}var Nt=Object.assign,Kc;function xo(t){if(Kc===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Kc=e&&e[1]||""}return`
`+Kc+t}var Zc=!1;function Qc(t,e){if(!t||Zc)return"";Zc=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(t,[],e)}else{try{e.call()}catch(u){i=u}t.call(e.prototype)}else{try{throw Error()}catch(u){i=u}t()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),a=r.length-1,o=s.length-1;1<=a&&0<=o&&r[a]!==s[o];)o--;for(;1<=a&&0<=o;a--,o--)if(r[a]!==s[o]){if(a!==1||o!==1)do if(a--,o--,0>o||r[a]!==s[o]){var l=`
`+r[a].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=a&&0<=o);break}}}finally{Zc=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?xo(t):""}function Jy(t){switch(t.tag){case 5:return xo(t.type);case 16:return xo("Lazy");case 13:return xo("Suspense");case 19:return xo("SuspenseList");case 0:case 2:case 15:return t=Qc(t.type,!1),t;case 11:return t=Qc(t.type.render,!1),t;case 1:return t=Qc(t.type,!0),t;default:return""}}function md(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case ra:return"Fragment";case ia:return"Portal";case dd:return"Profiler";case ip:return"StrictMode";case hd:return"Suspense";case pd:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case Ev:return(t.displayName||"Context")+".Consumer";case wv:return(t._context.displayName||"Context")+".Provider";case rp:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case sp:return e=t.displayName||null,e!==null?e:md(t.type)||"Memo";case Lr:e=t._payload,t=t._init;try{return md(t(e))}catch{}}return null}function jy(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return md(e);case 8:return e===ip?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Zr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function bv(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function e1(t){var e=bv(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function vl(t){t._valueTracker||(t._valueTracker=e1(t))}function Av(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=bv(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Bu(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function gd(t,e){var n=e.checked;return Nt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Dm(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Zr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Rv(t,e){e=e.checked,e!=null&&np(t,"checked",e,!1)}function vd(t,e){Rv(t,e);var n=Zr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?_d(t,e.type,n):e.hasOwnProperty("defaultValue")&&_d(t,e.type,Zr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Nm(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function _d(t,e,n){(e!=="number"||Bu(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var yo=Array.isArray;function va(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Zr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function xd(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(_e(91));return Nt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Um(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(_e(92));if(yo(n)){if(1<n.length)throw Error(_e(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Zr(n)}}function Cv(t,e){var n=Zr(e.value),i=Zr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function Fm(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function Pv(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function yd(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?Pv(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var _l,Lv=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(_l=_l||document.createElement("div"),_l.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=_l.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function ko(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Ro={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},t1=["Webkit","ms","Moz","O"];Object.keys(Ro).forEach(function(t){t1.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),Ro[e]=Ro[t]})});function Iv(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||Ro.hasOwnProperty(t)&&Ro[t]?(""+e).trim():e+"px"}function Dv(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=Iv(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var n1=Nt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Md(t,e){if(e){if(n1[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(_e(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(_e(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(_e(61))}if(e.style!=null&&typeof e.style!="object")throw Error(_e(62))}}function Sd(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var wd=null;function ap(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Ed=null,_a=null,xa=null;function Om(t){if(t=fl(t)){if(typeof Ed!="function")throw Error(_e(280));var e=t.stateNode;e&&(e=Cc(e),Ed(t.stateNode,t.type,e))}}function Nv(t){_a?xa?xa.push(t):xa=[t]:_a=t}function Uv(){if(_a){var t=_a,e=xa;if(xa=_a=null,Om(t),e)for(t=0;t<e.length;t++)Om(e[t])}}function Fv(t,e){return t(e)}function Ov(){}var Jc=!1;function kv(t,e,n){if(Jc)return t(e,n);Jc=!0;try{return Fv(t,e,n)}finally{Jc=!1,(_a!==null||xa!==null)&&(Ov(),Uv())}}function zo(t,e){var n=t.stateNode;if(n===null)return null;var i=Cc(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(_e(231,e,typeof n));return n}var Td=!1;if(xr)try{var Ka={};Object.defineProperty(Ka,"passive",{get:function(){Td=!0}}),window.addEventListener("test",Ka,Ka),window.removeEventListener("test",Ka,Ka)}catch{Td=!1}function i1(t,e,n,i,r,s,a,o,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(n,u)}catch(f){this.onError(f)}}var Co=!1,Hu=null,Gu=!1,bd=null,r1={onError:function(t){Co=!0,Hu=t}};function s1(t,e,n,i,r,s,a,o,l){Co=!1,Hu=null,i1.apply(r1,arguments)}function a1(t,e,n,i,r,s,a,o,l){if(s1.apply(this,arguments),Co){if(Co){var u=Hu;Co=!1,Hu=null}else throw Error(_e(198));Gu||(Gu=!0,bd=u)}}function Ns(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function zv(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function km(t){if(Ns(t)!==t)throw Error(_e(188))}function o1(t){var e=t.alternate;if(!e){if(e=Ns(t),e===null)throw Error(_e(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return km(r),t;if(s===i)return km(r),e;s=s.sibling}throw Error(_e(188))}if(n.return!==i.return)n=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===n){a=!0,n=r,i=s;break}if(o===i){a=!0,i=r,n=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===n){a=!0,n=s,i=r;break}if(o===i){a=!0,i=s,n=r;break}o=o.sibling}if(!a)throw Error(_e(189))}}if(n.alternate!==i)throw Error(_e(190))}if(n.tag!==3)throw Error(_e(188));return n.stateNode.current===n?t:e}function Bv(t){return t=o1(t),t!==null?Hv(t):null}function Hv(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=Hv(t);if(e!==null)return e;t=t.sibling}return null}var Gv=si.unstable_scheduleCallback,zm=si.unstable_cancelCallback,l1=si.unstable_shouldYield,u1=si.unstable_requestPaint,Bt=si.unstable_now,c1=si.unstable_getCurrentPriorityLevel,op=si.unstable_ImmediatePriority,Vv=si.unstable_UserBlockingPriority,Vu=si.unstable_NormalPriority,f1=si.unstable_LowPriority,Wv=si.unstable_IdlePriority,Tc=null,Zi=null;function d1(t){if(Zi&&typeof Zi.onCommitFiberRoot=="function")try{Zi.onCommitFiberRoot(Tc,t,void 0,(t.current.flags&128)===128)}catch{}}var Ui=Math.clz32?Math.clz32:m1,h1=Math.log,p1=Math.LN2;function m1(t){return t>>>=0,t===0?32:31-(h1(t)/p1|0)|0}var xl=64,yl=4194304;function Mo(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Wu(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,a=n&268435455;if(a!==0){var o=a&~r;o!==0?i=Mo(o):(s&=a,s!==0&&(i=Mo(s)))}else a=n&~r,a!==0?i=Mo(a):s!==0&&(i=Mo(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-Ui(e),r=1<<n,i|=t[n],e&=~r;return i}function g1(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function v1(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var a=31-Ui(s),o=1<<a,l=r[a];l===-1?(!(o&n)||o&i)&&(r[a]=g1(o,e)):l<=e&&(t.expiredLanes|=o),s&=~o}}function Ad(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Xv(){var t=xl;return xl<<=1,!(xl&4194240)&&(xl=64),t}function jc(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function ul(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-Ui(e),t[e]=n}function _1(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-Ui(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function lp(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Ui(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var pt=0;function Yv(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var qv,up,$v,Kv,Zv,Rd=!1,Ml=[],Gr=null,Vr=null,Wr=null,Bo=new Map,Ho=new Map,Ur=[],x1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Bm(t,e){switch(t){case"focusin":case"focusout":Gr=null;break;case"dragenter":case"dragleave":Vr=null;break;case"mouseover":case"mouseout":Wr=null;break;case"pointerover":case"pointerout":Bo.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ho.delete(e.pointerId)}}function Za(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=fl(e),e!==null&&up(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function y1(t,e,n,i,r){switch(e){case"focusin":return Gr=Za(Gr,t,e,n,i,r),!0;case"dragenter":return Vr=Za(Vr,t,e,n,i,r),!0;case"mouseover":return Wr=Za(Wr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return Bo.set(s,Za(Bo.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Ho.set(s,Za(Ho.get(s)||null,t,e,n,i,r)),!0}return!1}function Qv(t){var e=gs(t.target);if(e!==null){var n=Ns(e);if(n!==null){if(e=n.tag,e===13){if(e=zv(n),e!==null){t.blockedOn=e,Zv(t.priority,function(){$v(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function yu(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Cd(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);wd=i,n.target.dispatchEvent(i),wd=null}else return e=fl(n),e!==null&&up(e),t.blockedOn=n,!1;e.shift()}return!0}function Hm(t,e,n){yu(t)&&n.delete(e)}function M1(){Rd=!1,Gr!==null&&yu(Gr)&&(Gr=null),Vr!==null&&yu(Vr)&&(Vr=null),Wr!==null&&yu(Wr)&&(Wr=null),Bo.forEach(Hm),Ho.forEach(Hm)}function Qa(t,e){t.blockedOn===e&&(t.blockedOn=null,Rd||(Rd=!0,si.unstable_scheduleCallback(si.unstable_NormalPriority,M1)))}function Go(t){function e(r){return Qa(r,t)}if(0<Ml.length){Qa(Ml[0],t);for(var n=1;n<Ml.length;n++){var i=Ml[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Gr!==null&&Qa(Gr,t),Vr!==null&&Qa(Vr,t),Wr!==null&&Qa(Wr,t),Bo.forEach(e),Ho.forEach(e),n=0;n<Ur.length;n++)i=Ur[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<Ur.length&&(n=Ur[0],n.blockedOn===null);)Qv(n),n.blockedOn===null&&Ur.shift()}var ya=wr.ReactCurrentBatchConfig,Xu=!0;function S1(t,e,n,i){var r=pt,s=ya.transition;ya.transition=null;try{pt=1,cp(t,e,n,i)}finally{pt=r,ya.transition=s}}function w1(t,e,n,i){var r=pt,s=ya.transition;ya.transition=null;try{pt=4,cp(t,e,n,i)}finally{pt=r,ya.transition=s}}function cp(t,e,n,i){if(Xu){var r=Cd(t,e,n,i);if(r===null)cf(t,e,i,Yu,n),Bm(t,i);else if(y1(r,t,e,n,i))i.stopPropagation();else if(Bm(t,i),e&4&&-1<x1.indexOf(t)){for(;r!==null;){var s=fl(r);if(s!==null&&qv(s),s=Cd(t,e,n,i),s===null&&cf(t,e,i,Yu,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else cf(t,e,i,null,n)}}var Yu=null;function Cd(t,e,n,i){if(Yu=null,t=ap(i),t=gs(t),t!==null)if(e=Ns(t),e===null)t=null;else if(n=e.tag,n===13){if(t=zv(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Yu=t,null}function Jv(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(c1()){case op:return 1;case Vv:return 4;case Vu:case f1:return 16;case Wv:return 536870912;default:return 16}default:return 16}}var kr=null,fp=null,Mu=null;function jv(){if(Mu)return Mu;var t,e=fp,n=e.length,i,r="value"in kr?kr.value:kr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var a=n-t;for(i=1;i<=a&&e[n-i]===r[s-i];i++);return Mu=r.slice(t,1<i?1-i:void 0)}function Su(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Sl(){return!0}function Gm(){return!1}function oi(t){function e(n,i,r,s,a){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(n=t[o],this[o]=n?n(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Sl:Gm,this.isPropagationStopped=Gm,this}return Nt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Sl)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Sl)},persist:function(){},isPersistent:Sl}),e}var Ga={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},dp=oi(Ga),cl=Nt({},Ga,{view:0,detail:0}),E1=oi(cl),ef,tf,Ja,bc=Nt({},cl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:hp,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ja&&(Ja&&t.type==="mousemove"?(ef=t.screenX-Ja.screenX,tf=t.screenY-Ja.screenY):tf=ef=0,Ja=t),ef)},movementY:function(t){return"movementY"in t?t.movementY:tf}}),Vm=oi(bc),T1=Nt({},bc,{dataTransfer:0}),b1=oi(T1),A1=Nt({},cl,{relatedTarget:0}),nf=oi(A1),R1=Nt({},Ga,{animationName:0,elapsedTime:0,pseudoElement:0}),C1=oi(R1),P1=Nt({},Ga,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),L1=oi(P1),I1=Nt({},Ga,{data:0}),Wm=oi(I1),D1={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},N1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},U1={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function F1(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=U1[t])?!!e[t]:!1}function hp(){return F1}var O1=Nt({},cl,{key:function(t){if(t.key){var e=D1[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Su(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?N1[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:hp,charCode:function(t){return t.type==="keypress"?Su(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Su(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),k1=oi(O1),z1=Nt({},bc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Xm=oi(z1),B1=Nt({},cl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:hp}),H1=oi(B1),G1=Nt({},Ga,{propertyName:0,elapsedTime:0,pseudoElement:0}),V1=oi(G1),W1=Nt({},bc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),X1=oi(W1),Y1=[9,13,27,32],pp=xr&&"CompositionEvent"in window,Po=null;xr&&"documentMode"in document&&(Po=document.documentMode);var q1=xr&&"TextEvent"in window&&!Po,e_=xr&&(!pp||Po&&8<Po&&11>=Po),Ym=" ",qm=!1;function t_(t,e){switch(t){case"keyup":return Y1.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function n_(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var sa=!1;function $1(t,e){switch(t){case"compositionend":return n_(e);case"keypress":return e.which!==32?null:(qm=!0,Ym);case"textInput":return t=e.data,t===Ym&&qm?null:t;default:return null}}function K1(t,e){if(sa)return t==="compositionend"||!pp&&t_(t,e)?(t=jv(),Mu=fp=kr=null,sa=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return e_&&e.locale!=="ko"?null:e.data;default:return null}}var Z1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function $m(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!Z1[t.type]:e==="textarea"}function i_(t,e,n,i){Nv(i),e=qu(e,"onChange"),0<e.length&&(n=new dp("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var Lo=null,Vo=null;function Q1(t){p_(t,0)}function Ac(t){var e=la(t);if(Av(e))return t}function J1(t,e){if(t==="change")return e}var r_=!1;if(xr){var rf;if(xr){var sf="oninput"in document;if(!sf){var Km=document.createElement("div");Km.setAttribute("oninput","return;"),sf=typeof Km.oninput=="function"}rf=sf}else rf=!1;r_=rf&&(!document.documentMode||9<document.documentMode)}function Zm(){Lo&&(Lo.detachEvent("onpropertychange",s_),Vo=Lo=null)}function s_(t){if(t.propertyName==="value"&&Ac(Vo)){var e=[];i_(e,Vo,t,ap(t)),kv(Q1,e)}}function j1(t,e,n){t==="focusin"?(Zm(),Lo=e,Vo=n,Lo.attachEvent("onpropertychange",s_)):t==="focusout"&&Zm()}function eM(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Ac(Vo)}function tM(t,e){if(t==="click")return Ac(e)}function nM(t,e){if(t==="input"||t==="change")return Ac(e)}function iM(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var ki=typeof Object.is=="function"?Object.is:iM;function Wo(t,e){if(ki(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!fd.call(e,r)||!ki(t[r],e[r]))return!1}return!0}function Qm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Jm(t,e){var n=Qm(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Qm(n)}}function a_(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?a_(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function o_(){for(var t=window,e=Bu();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Bu(t.document)}return e}function mp(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function rM(t){var e=o_(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&a_(n.ownerDocument.documentElement,n)){if(i!==null&&mp(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=Jm(n,s);var a=Jm(n,i);r&&a&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==a.node||t.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var sM=xr&&"documentMode"in document&&11>=document.documentMode,aa=null,Pd=null,Io=null,Ld=!1;function jm(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Ld||aa==null||aa!==Bu(i)||(i=aa,"selectionStart"in i&&mp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Io&&Wo(Io,i)||(Io=i,i=qu(Pd,"onSelect"),0<i.length&&(e=new dp("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=aa)))}function wl(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var oa={animationend:wl("Animation","AnimationEnd"),animationiteration:wl("Animation","AnimationIteration"),animationstart:wl("Animation","AnimationStart"),transitionend:wl("Transition","TransitionEnd")},af={},l_={};xr&&(l_=document.createElement("div").style,"AnimationEvent"in window||(delete oa.animationend.animation,delete oa.animationiteration.animation,delete oa.animationstart.animation),"TransitionEvent"in window||delete oa.transitionend.transition);function Rc(t){if(af[t])return af[t];if(!oa[t])return t;var e=oa[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in l_)return af[t]=e[n];return t}var u_=Rc("animationend"),c_=Rc("animationiteration"),f_=Rc("animationstart"),d_=Rc("transitionend"),h_=new Map,e0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function es(t,e){h_.set(t,e),Ds(e,[t])}for(var of=0;of<e0.length;of++){var lf=e0[of],aM=lf.toLowerCase(),oM=lf[0].toUpperCase()+lf.slice(1);es(aM,"on"+oM)}es(u_,"onAnimationEnd");es(c_,"onAnimationIteration");es(f_,"onAnimationStart");es("dblclick","onDoubleClick");es("focusin","onFocus");es("focusout","onBlur");es(d_,"onTransitionEnd");Aa("onMouseEnter",["mouseout","mouseover"]);Aa("onMouseLeave",["mouseout","mouseover"]);Aa("onPointerEnter",["pointerout","pointerover"]);Aa("onPointerLeave",["pointerout","pointerover"]);Ds("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ds("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ds("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ds("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ds("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ds("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var So="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),lM=new Set("cancel close invalid load scroll toggle".split(" ").concat(So));function t0(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,a1(i,e,void 0,t),t.currentTarget=null}function p_(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],l=o.instance,u=o.currentTarget;if(o=o.listener,l!==s&&r.isPropagationStopped())break e;t0(r,o,u),s=l}else for(a=0;a<i.length;a++){if(o=i[a],l=o.instance,u=o.currentTarget,o=o.listener,l!==s&&r.isPropagationStopped())break e;t0(r,o,u),s=l}}}if(Gu)throw t=bd,Gu=!1,bd=null,t}function wt(t,e){var n=e[Fd];n===void 0&&(n=e[Fd]=new Set);var i=t+"__bubble";n.has(i)||(m_(e,t,2,!1),n.add(i))}function uf(t,e,n){var i=0;e&&(i|=4),m_(n,t,i,e)}var El="_reactListening"+Math.random().toString(36).slice(2);function Xo(t){if(!t[El]){t[El]=!0,Sv.forEach(function(n){n!=="selectionchange"&&(lM.has(n)||uf(n,!1,t),uf(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[El]||(e[El]=!0,uf("selectionchange",!1,e))}}function m_(t,e,n,i){switch(Jv(e)){case 1:var r=S1;break;case 4:r=w1;break;default:r=cp}n=r.bind(null,e,n,t),r=void 0,!Td||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function cf(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var l=a.tag;if((l===3||l===4)&&(l=a.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;a=a.return}for(;o!==null;){if(a=gs(o),a===null)return;if(l=a.tag,l===5||l===6){i=s=a;continue e}o=o.parentNode}}i=i.return}kv(function(){var u=s,f=ap(n),h=[];e:{var c=h_.get(t);if(c!==void 0){var m=dp,v=t;switch(t){case"keypress":if(Su(n)===0)break e;case"keydown":case"keyup":m=k1;break;case"focusin":v="focus",m=nf;break;case"focusout":v="blur",m=nf;break;case"beforeblur":case"afterblur":m=nf;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=Vm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=b1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=H1;break;case u_:case c_:case f_:m=C1;break;case d_:m=V1;break;case"scroll":m=E1;break;case"wheel":m=X1;break;case"copy":case"cut":case"paste":m=L1;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=Xm}var y=(e&4)!==0,p=!y&&t==="scroll",d=y?c!==null?c+"Capture":null:c;y=[];for(var g=u,x;g!==null;){x=g;var M=x.stateNode;if(x.tag===5&&M!==null&&(x=M,d!==null&&(M=zo(g,d),M!=null&&y.push(Yo(g,M,x)))),p)break;g=g.return}0<y.length&&(c=new m(c,v,null,n,f),h.push({event:c,listeners:y}))}}if(!(e&7)){e:{if(c=t==="mouseover"||t==="pointerover",m=t==="mouseout"||t==="pointerout",c&&n!==wd&&(v=n.relatedTarget||n.fromElement)&&(gs(v)||v[yr]))break e;if((m||c)&&(c=f.window===f?f:(c=f.ownerDocument)?c.defaultView||c.parentWindow:window,m?(v=n.relatedTarget||n.toElement,m=u,v=v?gs(v):null,v!==null&&(p=Ns(v),v!==p||v.tag!==5&&v.tag!==6)&&(v=null)):(m=null,v=u),m!==v)){if(y=Vm,M="onMouseLeave",d="onMouseEnter",g="mouse",(t==="pointerout"||t==="pointerover")&&(y=Xm,M="onPointerLeave",d="onPointerEnter",g="pointer"),p=m==null?c:la(m),x=v==null?c:la(v),c=new y(M,g+"leave",m,n,f),c.target=p,c.relatedTarget=x,M=null,gs(f)===u&&(y=new y(d,g+"enter",v,n,f),y.target=x,y.relatedTarget=p,M=y),p=M,m&&v)t:{for(y=m,d=v,g=0,x=y;x;x=ks(x))g++;for(x=0,M=d;M;M=ks(M))x++;for(;0<g-x;)y=ks(y),g--;for(;0<x-g;)d=ks(d),x--;for(;g--;){if(y===d||d!==null&&y===d.alternate)break t;y=ks(y),d=ks(d)}y=null}else y=null;m!==null&&n0(h,c,m,y,!1),v!==null&&p!==null&&n0(h,p,v,y,!0)}}e:{if(c=u?la(u):window,m=c.nodeName&&c.nodeName.toLowerCase(),m==="select"||m==="input"&&c.type==="file")var w=J1;else if($m(c))if(r_)w=nM;else{w=eM;var E=j1}else(m=c.nodeName)&&m.toLowerCase()==="input"&&(c.type==="checkbox"||c.type==="radio")&&(w=tM);if(w&&(w=w(t,u))){i_(h,w,n,f);break e}E&&E(t,c,u),t==="focusout"&&(E=c._wrapperState)&&E.controlled&&c.type==="number"&&_d(c,"number",c.value)}switch(E=u?la(u):window,t){case"focusin":($m(E)||E.contentEditable==="true")&&(aa=E,Pd=u,Io=null);break;case"focusout":Io=Pd=aa=null;break;case"mousedown":Ld=!0;break;case"contextmenu":case"mouseup":case"dragend":Ld=!1,jm(h,n,f);break;case"selectionchange":if(sM)break;case"keydown":case"keyup":jm(h,n,f)}var _;if(pp)e:{switch(t){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else sa?t_(t,n)&&(S="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(S="onCompositionStart");S&&(e_&&n.locale!=="ko"&&(sa||S!=="onCompositionStart"?S==="onCompositionEnd"&&sa&&(_=jv()):(kr=f,fp="value"in kr?kr.value:kr.textContent,sa=!0)),E=qu(u,S),0<E.length&&(S=new Wm(S,t,null,n,f),h.push({event:S,listeners:E}),_?S.data=_:(_=n_(n),_!==null&&(S.data=_)))),(_=q1?$1(t,n):K1(t,n))&&(u=qu(u,"onBeforeInput"),0<u.length&&(f=new Wm("onBeforeInput","beforeinput",null,n,f),h.push({event:f,listeners:u}),f.data=_))}p_(h,e)})}function Yo(t,e,n){return{instance:t,listener:e,currentTarget:n}}function qu(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=zo(t,n),s!=null&&i.unshift(Yo(t,s,r)),s=zo(t,e),s!=null&&i.push(Yo(t,s,r))),t=t.return}return i}function ks(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function n0(t,e,n,i,r){for(var s=e._reactName,a=[];n!==null&&n!==i;){var o=n,l=o.alternate,u=o.stateNode;if(l!==null&&l===i)break;o.tag===5&&u!==null&&(o=u,r?(l=zo(n,s),l!=null&&a.unshift(Yo(n,l,o))):r||(l=zo(n,s),l!=null&&a.push(Yo(n,l,o)))),n=n.return}a.length!==0&&t.push({event:e,listeners:a})}var uM=/\r\n?/g,cM=/\u0000|\uFFFD/g;function i0(t){return(typeof t=="string"?t:""+t).replace(uM,`
`).replace(cM,"")}function Tl(t,e,n){if(e=i0(e),i0(t)!==e&&n)throw Error(_e(425))}function $u(){}var Id=null,Dd=null;function Nd(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Ud=typeof setTimeout=="function"?setTimeout:void 0,fM=typeof clearTimeout=="function"?clearTimeout:void 0,r0=typeof Promise=="function"?Promise:void 0,dM=typeof queueMicrotask=="function"?queueMicrotask:typeof r0<"u"?function(t){return r0.resolve(null).then(t).catch(hM)}:Ud;function hM(t){setTimeout(function(){throw t})}function ff(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),Go(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);Go(e)}function Xr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function s0(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var Va=Math.random().toString(36).slice(2),qi="__reactFiber$"+Va,qo="__reactProps$"+Va,yr="__reactContainer$"+Va,Fd="__reactEvents$"+Va,pM="__reactListeners$"+Va,mM="__reactHandles$"+Va;function gs(t){var e=t[qi];if(e)return e;for(var n=t.parentNode;n;){if(e=n[yr]||n[qi]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=s0(t);t!==null;){if(n=t[qi])return n;t=s0(t)}return e}t=n,n=t.parentNode}return null}function fl(t){return t=t[qi]||t[yr],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function la(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(_e(33))}function Cc(t){return t[qo]||null}var Od=[],ua=-1;function ts(t){return{current:t}}function Tt(t){0>ua||(t.current=Od[ua],Od[ua]=null,ua--)}function Mt(t,e){ua++,Od[ua]=t.current,t.current=e}var Qr={},bn=ts(Qr),Xn=ts(!1),bs=Qr;function Ra(t,e){var n=t.type.contextTypes;if(!n)return Qr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function Yn(t){return t=t.childContextTypes,t!=null}function Ku(){Tt(Xn),Tt(bn)}function a0(t,e,n){if(bn.current!==Qr)throw Error(_e(168));Mt(bn,e),Mt(Xn,n)}function g_(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(_e(108,jy(t)||"Unknown",r));return Nt({},n,i)}function Zu(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Qr,bs=bn.current,Mt(bn,t),Mt(Xn,Xn.current),!0}function o0(t,e,n){var i=t.stateNode;if(!i)throw Error(_e(169));n?(t=g_(t,e,bs),i.__reactInternalMemoizedMergedChildContext=t,Tt(Xn),Tt(bn),Mt(bn,t)):Tt(Xn),Mt(Xn,n)}var lr=null,Pc=!1,df=!1;function v_(t){lr===null?lr=[t]:lr.push(t)}function gM(t){Pc=!0,v_(t)}function ns(){if(!df&&lr!==null){df=!0;var t=0,e=pt;try{var n=lr;for(pt=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}lr=null,Pc=!1}catch(r){throw lr!==null&&(lr=lr.slice(t+1)),Gv(op,ns),r}finally{pt=e,df=!1}}return null}var ca=[],fa=0,Qu=null,Ju=0,ci=[],fi=0,As=null,fr=1,dr="";function ps(t,e){ca[fa++]=Ju,ca[fa++]=Qu,Qu=t,Ju=e}function __(t,e,n){ci[fi++]=fr,ci[fi++]=dr,ci[fi++]=As,As=t;var i=fr;t=dr;var r=32-Ui(i)-1;i&=~(1<<r),n+=1;var s=32-Ui(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,fr=1<<32-Ui(e)+r|n<<r|i,dr=s+t}else fr=1<<s|n<<r|i,dr=t}function gp(t){t.return!==null&&(ps(t,1),__(t,1,0))}function vp(t){for(;t===Qu;)Qu=ca[--fa],ca[fa]=null,Ju=ca[--fa],ca[fa]=null;for(;t===As;)As=ci[--fi],ci[fi]=null,dr=ci[--fi],ci[fi]=null,fr=ci[--fi],ci[fi]=null}var ri=null,ni=null,At=!1,Pi=null;function x_(t,e){var n=pi(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function l0(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,ri=t,ni=Xr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,ri=t,ni=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=As!==null?{id:fr,overflow:dr}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=pi(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,ri=t,ni=null,!0):!1;default:return!1}}function kd(t){return(t.mode&1)!==0&&(t.flags&128)===0}function zd(t){if(At){var e=ni;if(e){var n=e;if(!l0(t,e)){if(kd(t))throw Error(_e(418));e=Xr(n.nextSibling);var i=ri;e&&l0(t,e)?x_(i,n):(t.flags=t.flags&-4097|2,At=!1,ri=t)}}else{if(kd(t))throw Error(_e(418));t.flags=t.flags&-4097|2,At=!1,ri=t}}}function u0(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;ri=t}function bl(t){if(t!==ri)return!1;if(!At)return u0(t),At=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Nd(t.type,t.memoizedProps)),e&&(e=ni)){if(kd(t))throw y_(),Error(_e(418));for(;e;)x_(t,e),e=Xr(e.nextSibling)}if(u0(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(_e(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){ni=Xr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}ni=null}}else ni=ri?Xr(t.stateNode.nextSibling):null;return!0}function y_(){for(var t=ni;t;)t=Xr(t.nextSibling)}function Ca(){ni=ri=null,At=!1}function _p(t){Pi===null?Pi=[t]:Pi.push(t)}var vM=wr.ReactCurrentBatchConfig;function ja(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(_e(309));var i=n.stateNode}if(!i)throw Error(_e(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(a){var o=r.refs;a===null?delete o[s]:o[s]=a},e._stringRef=s,e)}if(typeof t!="string")throw Error(_e(284));if(!n._owner)throw Error(_e(290,t))}return t}function Al(t,e){throw t=Object.prototype.toString.call(e),Error(_e(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function c0(t){var e=t._init;return e(t._payload)}function M_(t){function e(d,g){if(t){var x=d.deletions;x===null?(d.deletions=[g],d.flags|=16):x.push(g)}}function n(d,g){if(!t)return null;for(;g!==null;)e(d,g),g=g.sibling;return null}function i(d,g){for(d=new Map;g!==null;)g.key!==null?d.set(g.key,g):d.set(g.index,g),g=g.sibling;return d}function r(d,g){return d=Kr(d,g),d.index=0,d.sibling=null,d}function s(d,g,x){return d.index=x,t?(x=d.alternate,x!==null?(x=x.index,x<g?(d.flags|=2,g):x):(d.flags|=2,g)):(d.flags|=1048576,g)}function a(d){return t&&d.alternate===null&&(d.flags|=2),d}function o(d,g,x,M){return g===null||g.tag!==6?(g=xf(x,d.mode,M),g.return=d,g):(g=r(g,x),g.return=d,g)}function l(d,g,x,M){var w=x.type;return w===ra?f(d,g,x.props.children,M,x.key):g!==null&&(g.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Lr&&c0(w)===g.type)?(M=r(g,x.props),M.ref=ja(d,g,x),M.return=d,M):(M=Cu(x.type,x.key,x.props,null,d.mode,M),M.ref=ja(d,g,x),M.return=d,M)}function u(d,g,x,M){return g===null||g.tag!==4||g.stateNode.containerInfo!==x.containerInfo||g.stateNode.implementation!==x.implementation?(g=yf(x,d.mode,M),g.return=d,g):(g=r(g,x.children||[]),g.return=d,g)}function f(d,g,x,M,w){return g===null||g.tag!==7?(g=Ss(x,d.mode,M,w),g.return=d,g):(g=r(g,x),g.return=d,g)}function h(d,g,x){if(typeof g=="string"&&g!==""||typeof g=="number")return g=xf(""+g,d.mode,x),g.return=d,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case gl:return x=Cu(g.type,g.key,g.props,null,d.mode,x),x.ref=ja(d,null,g),x.return=d,x;case ia:return g=yf(g,d.mode,x),g.return=d,g;case Lr:var M=g._init;return h(d,M(g._payload),x)}if(yo(g)||$a(g))return g=Ss(g,d.mode,x,null),g.return=d,g;Al(d,g)}return null}function c(d,g,x,M){var w=g!==null?g.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return w!==null?null:o(d,g,""+x,M);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case gl:return x.key===w?l(d,g,x,M):null;case ia:return x.key===w?u(d,g,x,M):null;case Lr:return w=x._init,c(d,g,w(x._payload),M)}if(yo(x)||$a(x))return w!==null?null:f(d,g,x,M,null);Al(d,x)}return null}function m(d,g,x,M,w){if(typeof M=="string"&&M!==""||typeof M=="number")return d=d.get(x)||null,o(g,d,""+M,w);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case gl:return d=d.get(M.key===null?x:M.key)||null,l(g,d,M,w);case ia:return d=d.get(M.key===null?x:M.key)||null,u(g,d,M,w);case Lr:var E=M._init;return m(d,g,x,E(M._payload),w)}if(yo(M)||$a(M))return d=d.get(x)||null,f(g,d,M,w,null);Al(g,M)}return null}function v(d,g,x,M){for(var w=null,E=null,_=g,S=g=0,R=null;_!==null&&S<x.length;S++){_.index>S?(R=_,_=null):R=_.sibling;var A=c(d,_,x[S],M);if(A===null){_===null&&(_=R);break}t&&_&&A.alternate===null&&e(d,_),g=s(A,g,S),E===null?w=A:E.sibling=A,E=A,_=R}if(S===x.length)return n(d,_),At&&ps(d,S),w;if(_===null){for(;S<x.length;S++)_=h(d,x[S],M),_!==null&&(g=s(_,g,S),E===null?w=_:E.sibling=_,E=_);return At&&ps(d,S),w}for(_=i(d,_);S<x.length;S++)R=m(_,d,S,x[S],M),R!==null&&(t&&R.alternate!==null&&_.delete(R.key===null?S:R.key),g=s(R,g,S),E===null?w=R:E.sibling=R,E=R);return t&&_.forEach(function(D){return e(d,D)}),At&&ps(d,S),w}function y(d,g,x,M){var w=$a(x);if(typeof w!="function")throw Error(_e(150));if(x=w.call(x),x==null)throw Error(_e(151));for(var E=w=null,_=g,S=g=0,R=null,A=x.next();_!==null&&!A.done;S++,A=x.next()){_.index>S?(R=_,_=null):R=_.sibling;var D=c(d,_,A.value,M);if(D===null){_===null&&(_=R);break}t&&_&&D.alternate===null&&e(d,_),g=s(D,g,S),E===null?w=D:E.sibling=D,E=D,_=R}if(A.done)return n(d,_),At&&ps(d,S),w;if(_===null){for(;!A.done;S++,A=x.next())A=h(d,A.value,M),A!==null&&(g=s(A,g,S),E===null?w=A:E.sibling=A,E=A);return At&&ps(d,S),w}for(_=i(d,_);!A.done;S++,A=x.next())A=m(_,d,S,A.value,M),A!==null&&(t&&A.alternate!==null&&_.delete(A.key===null?S:A.key),g=s(A,g,S),E===null?w=A:E.sibling=A,E=A);return t&&_.forEach(function(F){return e(d,F)}),At&&ps(d,S),w}function p(d,g,x,M){if(typeof x=="object"&&x!==null&&x.type===ra&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case gl:e:{for(var w=x.key,E=g;E!==null;){if(E.key===w){if(w=x.type,w===ra){if(E.tag===7){n(d,E.sibling),g=r(E,x.props.children),g.return=d,d=g;break e}}else if(E.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Lr&&c0(w)===E.type){n(d,E.sibling),g=r(E,x.props),g.ref=ja(d,E,x),g.return=d,d=g;break e}n(d,E);break}else e(d,E);E=E.sibling}x.type===ra?(g=Ss(x.props.children,d.mode,M,x.key),g.return=d,d=g):(M=Cu(x.type,x.key,x.props,null,d.mode,M),M.ref=ja(d,g,x),M.return=d,d=M)}return a(d);case ia:e:{for(E=x.key;g!==null;){if(g.key===E)if(g.tag===4&&g.stateNode.containerInfo===x.containerInfo&&g.stateNode.implementation===x.implementation){n(d,g.sibling),g=r(g,x.children||[]),g.return=d,d=g;break e}else{n(d,g);break}else e(d,g);g=g.sibling}g=yf(x,d.mode,M),g.return=d,d=g}return a(d);case Lr:return E=x._init,p(d,g,E(x._payload),M)}if(yo(x))return v(d,g,x,M);if($a(x))return y(d,g,x,M);Al(d,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,g!==null&&g.tag===6?(n(d,g.sibling),g=r(g,x),g.return=d,d=g):(n(d,g),g=xf(x,d.mode,M),g.return=d,d=g),a(d)):n(d,g)}return p}var Pa=M_(!0),S_=M_(!1),ju=ts(null),ec=null,da=null,xp=null;function yp(){xp=da=ec=null}function Mp(t){var e=ju.current;Tt(ju),t._currentValue=e}function Bd(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function Ma(t,e){ec=t,xp=da=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(Vn=!0),t.firstContext=null)}function _i(t){var e=t._currentValue;if(xp!==t)if(t={context:t,memoizedValue:e,next:null},da===null){if(ec===null)throw Error(_e(308));da=t,ec.dependencies={lanes:0,firstContext:t}}else da=da.next=t;return e}var vs=null;function Sp(t){vs===null?vs=[t]:vs.push(t)}function w_(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,Sp(e)):(n.next=r.next,r.next=n),e.interleaved=n,Mr(t,i)}function Mr(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var Ir=!1;function wp(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function E_(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function pr(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Yr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,ot&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Mr(t,n)}return r=i.interleaved,r===null?(e.next=e,Sp(i)):(e.next=r.next,r.next=e),i.interleaved=e,Mr(t,n)}function wu(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,lp(t,n)}}function f0(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var a={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=a:s=s.next=a,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function tc(t,e,n,i){var r=t.updateQueue;Ir=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var l=o,u=l.next;l.next=null,a===null?s=u:a.next=u,a=l;var f=t.alternate;f!==null&&(f=f.updateQueue,o=f.lastBaseUpdate,o!==a&&(o===null?f.firstBaseUpdate=u:o.next=u,f.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;a=0,f=u=l=null,o=s;do{var c=o.lane,m=o.eventTime;if((i&c)===c){f!==null&&(f=f.next={eventTime:m,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var v=t,y=o;switch(c=e,m=n,y.tag){case 1:if(v=y.payload,typeof v=="function"){h=v.call(m,h,c);break e}h=v;break e;case 3:v.flags=v.flags&-65537|128;case 0:if(v=y.payload,c=typeof v=="function"?v.call(m,h,c):v,c==null)break e;h=Nt({},h,c);break e;case 2:Ir=!0}}o.callback!==null&&o.lane!==0&&(t.flags|=64,c=r.effects,c===null?r.effects=[o]:c.push(o))}else m={eventTime:m,lane:c,tag:o.tag,payload:o.payload,callback:o.callback,next:null},f===null?(u=f=m,l=h):f=f.next=m,a|=c;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;c=o,o=c.next,c.next=null,r.lastBaseUpdate=c,r.shared.pending=null}}while(!0);if(f===null&&(l=h),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=f,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Cs|=a,t.lanes=a,t.memoizedState=h}}function d0(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(_e(191,r));r.call(i)}}}var dl={},Qi=ts(dl),$o=ts(dl),Ko=ts(dl);function _s(t){if(t===dl)throw Error(_e(174));return t}function Ep(t,e){switch(Mt(Ko,e),Mt($o,t),Mt(Qi,dl),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:yd(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=yd(e,t)}Tt(Qi),Mt(Qi,e)}function La(){Tt(Qi),Tt($o),Tt(Ko)}function T_(t){_s(Ko.current);var e=_s(Qi.current),n=yd(e,t.type);e!==n&&(Mt($o,t),Mt(Qi,n))}function Tp(t){$o.current===t&&(Tt(Qi),Tt($o))}var Lt=ts(0);function nc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var hf=[];function bp(){for(var t=0;t<hf.length;t++)hf[t]._workInProgressVersionPrimary=null;hf.length=0}var Eu=wr.ReactCurrentDispatcher,pf=wr.ReactCurrentBatchConfig,Rs=0,Dt=null,Kt=null,sn=null,ic=!1,Do=!1,Zo=0,_M=0;function vn(){throw Error(_e(321))}function Ap(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!ki(t[n],e[n]))return!1;return!0}function Rp(t,e,n,i,r,s){if(Rs=s,Dt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Eu.current=t===null||t.memoizedState===null?SM:wM,t=n(i,r),Do){s=0;do{if(Do=!1,Zo=0,25<=s)throw Error(_e(301));s+=1,sn=Kt=null,e.updateQueue=null,Eu.current=EM,t=n(i,r)}while(Do)}if(Eu.current=rc,e=Kt!==null&&Kt.next!==null,Rs=0,sn=Kt=Dt=null,ic=!1,e)throw Error(_e(300));return t}function Cp(){var t=Zo!==0;return Zo=0,t}function Xi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return sn===null?Dt.memoizedState=sn=t:sn=sn.next=t,sn}function xi(){if(Kt===null){var t=Dt.alternate;t=t!==null?t.memoizedState:null}else t=Kt.next;var e=sn===null?Dt.memoizedState:sn.next;if(e!==null)sn=e,Kt=t;else{if(t===null)throw Error(_e(310));Kt=t,t={memoizedState:Kt.memoizedState,baseState:Kt.baseState,baseQueue:Kt.baseQueue,queue:Kt.queue,next:null},sn===null?Dt.memoizedState=sn=t:sn=sn.next=t}return sn}function Qo(t,e){return typeof e=="function"?e(t):e}function mf(t){var e=xi(),n=e.queue;if(n===null)throw Error(_e(311));n.lastRenderedReducer=t;var i=Kt,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var o=a=null,l=null,u=s;do{var f=u.lane;if((Rs&f)===f)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:t(i,u.action);else{var h={lane:f,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(o=l=h,a=i):l=l.next=h,Dt.lanes|=f,Cs|=f}u=u.next}while(u!==null&&u!==s);l===null?a=i:l.next=o,ki(i,e.memoizedState)||(Vn=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,Dt.lanes|=s,Cs|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function gf(t){var e=xi(),n=e.queue;if(n===null)throw Error(_e(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var a=r=r.next;do s=t(s,a.action),a=a.next;while(a!==r);ki(s,e.memoizedState)||(Vn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function b_(){}function A_(t,e){var n=Dt,i=xi(),r=e(),s=!ki(i.memoizedState,r);if(s&&(i.memoizedState=r,Vn=!0),i=i.queue,Pp(P_.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||sn!==null&&sn.memoizedState.tag&1){if(n.flags|=2048,Jo(9,C_.bind(null,n,i,r,e),void 0,null),on===null)throw Error(_e(349));Rs&30||R_(n,e,r)}return r}function R_(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Dt.updateQueue,e===null?(e={lastEffect:null,stores:null},Dt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function C_(t,e,n,i){e.value=n,e.getSnapshot=i,L_(e)&&I_(t)}function P_(t,e,n){return n(function(){L_(e)&&I_(t)})}function L_(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!ki(t,n)}catch{return!0}}function I_(t){var e=Mr(t,1);e!==null&&Fi(e,t,1,-1)}function h0(t){var e=Xi();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Qo,lastRenderedState:t},e.queue=t,t=t.dispatch=MM.bind(null,Dt,t),[e.memoizedState,t]}function Jo(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Dt.updateQueue,e===null?(e={lastEffect:null,stores:null},Dt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function D_(){return xi().memoizedState}function Tu(t,e,n,i){var r=Xi();Dt.flags|=t,r.memoizedState=Jo(1|e,n,void 0,i===void 0?null:i)}function Lc(t,e,n,i){var r=xi();i=i===void 0?null:i;var s=void 0;if(Kt!==null){var a=Kt.memoizedState;if(s=a.destroy,i!==null&&Ap(i,a.deps)){r.memoizedState=Jo(e,n,s,i);return}}Dt.flags|=t,r.memoizedState=Jo(1|e,n,s,i)}function p0(t,e){return Tu(8390656,8,t,e)}function Pp(t,e){return Lc(2048,8,t,e)}function N_(t,e){return Lc(4,2,t,e)}function U_(t,e){return Lc(4,4,t,e)}function F_(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function O_(t,e,n){return n=n!=null?n.concat([t]):null,Lc(4,4,F_.bind(null,e,t),n)}function Lp(){}function k_(t,e){var n=xi();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Ap(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function z_(t,e){var n=xi();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Ap(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function B_(t,e,n){return Rs&21?(ki(n,e)||(n=Xv(),Dt.lanes|=n,Cs|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,Vn=!0),t.memoizedState=n)}function xM(t,e){var n=pt;pt=n!==0&&4>n?n:4,t(!0);var i=pf.transition;pf.transition={};try{t(!1),e()}finally{pt=n,pf.transition=i}}function H_(){return xi().memoizedState}function yM(t,e,n){var i=$r(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},G_(t))V_(e,n);else if(n=w_(t,e,n,i),n!==null){var r=Fn();Fi(n,t,i,r),W_(n,e,i)}}function MM(t,e,n){var i=$r(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(G_(t))V_(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,o=s(a,n);if(r.hasEagerState=!0,r.eagerState=o,ki(o,a)){var l=e.interleaved;l===null?(r.next=r,Sp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=w_(t,e,r,i),n!==null&&(r=Fn(),Fi(n,t,i,r),W_(n,e,i))}}function G_(t){var e=t.alternate;return t===Dt||e!==null&&e===Dt}function V_(t,e){Do=ic=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function W_(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,lp(t,n)}}var rc={readContext:_i,useCallback:vn,useContext:vn,useEffect:vn,useImperativeHandle:vn,useInsertionEffect:vn,useLayoutEffect:vn,useMemo:vn,useReducer:vn,useRef:vn,useState:vn,useDebugValue:vn,useDeferredValue:vn,useTransition:vn,useMutableSource:vn,useSyncExternalStore:vn,useId:vn,unstable_isNewReconciler:!1},SM={readContext:_i,useCallback:function(t,e){return Xi().memoizedState=[t,e===void 0?null:e],t},useContext:_i,useEffect:p0,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Tu(4194308,4,F_.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Tu(4194308,4,t,e)},useInsertionEffect:function(t,e){return Tu(4,2,t,e)},useMemo:function(t,e){var n=Xi();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=Xi();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=yM.bind(null,Dt,t),[i.memoizedState,t]},useRef:function(t){var e=Xi();return t={current:t},e.memoizedState=t},useState:h0,useDebugValue:Lp,useDeferredValue:function(t){return Xi().memoizedState=t},useTransition:function(){var t=h0(!1),e=t[0];return t=xM.bind(null,t[1]),Xi().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Dt,r=Xi();if(At){if(n===void 0)throw Error(_e(407));n=n()}else{if(n=e(),on===null)throw Error(_e(349));Rs&30||R_(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,p0(P_.bind(null,i,s,t),[t]),i.flags|=2048,Jo(9,C_.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=Xi(),e=on.identifierPrefix;if(At){var n=dr,i=fr;n=(i&~(1<<32-Ui(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=Zo++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=_M++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},wM={readContext:_i,useCallback:k_,useContext:_i,useEffect:Pp,useImperativeHandle:O_,useInsertionEffect:N_,useLayoutEffect:U_,useMemo:z_,useReducer:mf,useRef:D_,useState:function(){return mf(Qo)},useDebugValue:Lp,useDeferredValue:function(t){var e=xi();return B_(e,Kt.memoizedState,t)},useTransition:function(){var t=mf(Qo)[0],e=xi().memoizedState;return[t,e]},useMutableSource:b_,useSyncExternalStore:A_,useId:H_,unstable_isNewReconciler:!1},EM={readContext:_i,useCallback:k_,useContext:_i,useEffect:Pp,useImperativeHandle:O_,useInsertionEffect:N_,useLayoutEffect:U_,useMemo:z_,useReducer:gf,useRef:D_,useState:function(){return gf(Qo)},useDebugValue:Lp,useDeferredValue:function(t){var e=xi();return Kt===null?e.memoizedState=t:B_(e,Kt.memoizedState,t)},useTransition:function(){var t=gf(Qo)[0],e=xi().memoizedState;return[t,e]},useMutableSource:b_,useSyncExternalStore:A_,useId:H_,unstable_isNewReconciler:!1};function Ai(t,e){if(t&&t.defaultProps){e=Nt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Hd(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Nt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Ic={isMounted:function(t){return(t=t._reactInternals)?Ns(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Fn(),r=$r(t),s=pr(i,r);s.payload=e,n!=null&&(s.callback=n),e=Yr(t,s,r),e!==null&&(Fi(e,t,r,i),wu(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Fn(),r=$r(t),s=pr(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=Yr(t,s,r),e!==null&&(Fi(e,t,r,i),wu(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Fn(),i=$r(t),r=pr(n,i);r.tag=2,e!=null&&(r.callback=e),e=Yr(t,r,i),e!==null&&(Fi(e,t,i,n),wu(e,t,i))}};function m0(t,e,n,i,r,s,a){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!Wo(n,i)||!Wo(r,s):!0}function X_(t,e,n){var i=!1,r=Qr,s=e.contextType;return typeof s=="object"&&s!==null?s=_i(s):(r=Yn(e)?bs:bn.current,i=e.contextTypes,s=(i=i!=null)?Ra(t,r):Qr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Ic,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function g0(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Ic.enqueueReplaceState(e,e.state,null)}function Gd(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},wp(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=_i(s):(s=Yn(e)?bs:bn.current,r.context=Ra(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Hd(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Ic.enqueueReplaceState(r,r.state,null),tc(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function Ia(t,e){try{var n="",i=e;do n+=Jy(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function vf(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function Vd(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var TM=typeof WeakMap=="function"?WeakMap:Map;function Y_(t,e,n){n=pr(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){ac||(ac=!0,jd=i),Vd(t,e)},n}function q_(t,e,n){n=pr(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){Vd(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){Vd(t,e),typeof i!="function"&&(qr===null?qr=new Set([this]):qr.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),n}function v0(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new TM;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=zM.bind(null,t,e,n),e.then(t,t))}function _0(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function x0(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=pr(-1,1),e.tag=2,Yr(n,e,1))),n.lanes|=1),t)}var bM=wr.ReactCurrentOwner,Vn=!1;function Nn(t,e,n,i){e.child=t===null?S_(e,null,n,i):Pa(e,t.child,n,i)}function y0(t,e,n,i,r){n=n.render;var s=e.ref;return Ma(e,r),i=Rp(t,e,n,i,s,r),n=Cp(),t!==null&&!Vn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Sr(t,e,r)):(At&&n&&gp(e),e.flags|=1,Nn(t,e,i,r),e.child)}function M0(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!zp(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,$_(t,e,s,i,r)):(t=Cu(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var a=s.memoizedProps;if(n=n.compare,n=n!==null?n:Wo,n(a,i)&&t.ref===e.ref)return Sr(t,e,r)}return e.flags|=1,t=Kr(s,i),t.ref=e.ref,t.return=e,e.child=t}function $_(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(Wo(s,i)&&t.ref===e.ref)if(Vn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(Vn=!0);else return e.lanes=t.lanes,Sr(t,e,r)}return Wd(t,e,n,i,r)}function K_(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Mt(pa,Jn),Jn|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,Mt(pa,Jn),Jn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,Mt(pa,Jn),Jn|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,Mt(pa,Jn),Jn|=i;return Nn(t,e,r,n),e.child}function Z_(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Wd(t,e,n,i,r){var s=Yn(n)?bs:bn.current;return s=Ra(e,s),Ma(e,r),n=Rp(t,e,n,i,s,r),i=Cp(),t!==null&&!Vn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Sr(t,e,r)):(At&&i&&gp(e),e.flags|=1,Nn(t,e,n,r),e.child)}function S0(t,e,n,i,r){if(Yn(n)){var s=!0;Zu(e)}else s=!1;if(Ma(e,r),e.stateNode===null)bu(t,e),X_(e,n,i),Gd(e,n,i,r),i=!0;else if(t===null){var a=e.stateNode,o=e.memoizedProps;a.props=o;var l=a.context,u=n.contextType;typeof u=="object"&&u!==null?u=_i(u):(u=Yn(n)?bs:bn.current,u=Ra(e,u));var f=n.getDerivedStateFromProps,h=typeof f=="function"||typeof a.getSnapshotBeforeUpdate=="function";h||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==i||l!==u)&&g0(e,a,i,u),Ir=!1;var c=e.memoizedState;a.state=c,tc(e,i,a,r),l=e.memoizedState,o!==i||c!==l||Xn.current||Ir?(typeof f=="function"&&(Hd(e,n,f,i),l=e.memoizedState),(o=Ir||m0(e,n,o,i,c,l,u))?(h||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),a.props=i,a.state=l,a.context=u,i=o):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,E_(t,e),o=e.memoizedProps,u=e.type===e.elementType?o:Ai(e.type,o),a.props=u,h=e.pendingProps,c=a.context,l=n.contextType,typeof l=="object"&&l!==null?l=_i(l):(l=Yn(n)?bs:bn.current,l=Ra(e,l));var m=n.getDerivedStateFromProps;(f=typeof m=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==h||c!==l)&&g0(e,a,i,l),Ir=!1,c=e.memoizedState,a.state=c,tc(e,i,a,r);var v=e.memoizedState;o!==h||c!==v||Xn.current||Ir?(typeof m=="function"&&(Hd(e,n,m,i),v=e.memoizedState),(u=Ir||m0(e,n,u,i,c,v,l)||!1)?(f||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,v,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,v,l)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&c===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&c===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=v),a.props=i,a.state=v,a.context=l,i=u):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&c===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&c===t.memoizedState||(e.flags|=1024),i=!1)}return Xd(t,e,n,i,s,r)}function Xd(t,e,n,i,r,s){Z_(t,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&o0(e,n,!1),Sr(t,e,s);i=e.stateNode,bM.current=e;var o=a&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&a?(e.child=Pa(e,t.child,null,s),e.child=Pa(e,null,o,s)):Nn(t,e,o,s),e.memoizedState=i.state,r&&o0(e,n,!0),e.child}function Q_(t){var e=t.stateNode;e.pendingContext?a0(t,e.pendingContext,e.pendingContext!==e.context):e.context&&a0(t,e.context,!1),Ep(t,e.containerInfo)}function w0(t,e,n,i,r){return Ca(),_p(r),e.flags|=256,Nn(t,e,n,i),e.child}var Yd={dehydrated:null,treeContext:null,retryLane:0};function qd(t){return{baseLanes:t,cachePool:null,transitions:null}}function J_(t,e,n){var i=e.pendingProps,r=Lt.current,s=!1,a=(e.flags&128)!==0,o;if((o=a)||(o=t!==null&&t.memoizedState===null?!1:(r&2)!==0),o?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),Mt(Lt,r&1),t===null)return zd(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,t=i.fallback,s?(i=e.mode,s=e.child,a={mode:"hidden",children:a},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=a):s=Uc(a,i,0,null),t=Ss(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=qd(n),e.memoizedState=Yd,t):Ip(e,a));if(r=t.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return AM(t,e,a,i,o,r,n);if(s){s=i.fallback,a=e.mode,r=t.child,o=r.sibling;var l={mode:"hidden",children:i.children};return!(a&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Kr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),o!==null?s=Kr(o,s):(s=Ss(s,a,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,a=t.child.memoizedState,a=a===null?qd(n):{baseLanes:a.baseLanes|n,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=t.childLanes&~n,e.memoizedState=Yd,i}return s=t.child,t=s.sibling,i=Kr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Ip(t,e){return e=Uc({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function Rl(t,e,n,i){return i!==null&&_p(i),Pa(e,t.child,null,n),t=Ip(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function AM(t,e,n,i,r,s,a){if(n)return e.flags&256?(e.flags&=-257,i=vf(Error(_e(422))),Rl(t,e,a,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Uc({mode:"visible",children:i.children},r,0,null),s=Ss(s,r,a,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&Pa(e,t.child,null,a),e.child.memoizedState=qd(a),e.memoizedState=Yd,s);if(!(e.mode&1))return Rl(t,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var o=i.dgst;return i=o,s=Error(_e(419)),i=vf(s,i,void 0),Rl(t,e,a,i)}if(o=(a&t.childLanes)!==0,Vn||o){if(i=on,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|a)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Mr(t,r),Fi(i,t,r,-1))}return kp(),i=vf(Error(_e(421))),Rl(t,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=BM.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,ni=Xr(r.nextSibling),ri=e,At=!0,Pi=null,t!==null&&(ci[fi++]=fr,ci[fi++]=dr,ci[fi++]=As,fr=t.id,dr=t.overflow,As=e),e=Ip(e,i.children),e.flags|=4096,e)}function E0(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),Bd(t.return,e,n)}function _f(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function j_(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Nn(t,e,i.children,n),i=Lt.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&E0(t,n,e);else if(t.tag===19)E0(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(Mt(Lt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&nc(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),_f(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&nc(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}_f(e,!0,n,null,s);break;case"together":_f(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function bu(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function Sr(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Cs|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(_e(153));if(e.child!==null){for(t=e.child,n=Kr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Kr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function RM(t,e,n){switch(e.tag){case 3:Q_(e),Ca();break;case 5:T_(e);break;case 1:Yn(e.type)&&Zu(e);break;case 4:Ep(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Mt(ju,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Mt(Lt,Lt.current&1),e.flags|=128,null):n&e.child.childLanes?J_(t,e,n):(Mt(Lt,Lt.current&1),t=Sr(t,e,n),t!==null?t.sibling:null);Mt(Lt,Lt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return j_(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Mt(Lt,Lt.current),i)break;return null;case 22:case 23:return e.lanes=0,K_(t,e,n)}return Sr(t,e,n)}var ex,$d,tx,nx;ex=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};$d=function(){};tx=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,_s(Qi.current);var s=null;switch(n){case"input":r=gd(t,r),i=gd(t,i),s=[];break;case"select":r=Nt({},r,{value:void 0}),i=Nt({},i,{value:void 0}),s=[];break;case"textarea":r=xd(t,r),i=xd(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=$u)}Md(n,i);var a;n=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var o=r[u];for(a in o)o.hasOwnProperty(a)&&(n||(n={}),n[a]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Oo.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(o=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==o&&(l!=null||o!=null))if(u==="style")if(o){for(a in o)!o.hasOwnProperty(a)||l&&l.hasOwnProperty(a)||(n||(n={}),n[a]="");for(a in l)l.hasOwnProperty(a)&&o[a]!==l[a]&&(n||(n={}),n[a]=l[a])}else n||(s||(s=[]),s.push(u,n)),n=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,o=o?o.__html:void 0,l!=null&&o!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Oo.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&wt("scroll",t),s||o===l||(s=[])):(s=s||[]).push(u,l))}n&&(s=s||[]).push("style",n);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};nx=function(t,e,n,i){n!==i&&(e.flags|=4)};function eo(t,e){if(!At)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function _n(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function CM(t,e,n){var i=e.pendingProps;switch(vp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return _n(e),null;case 1:return Yn(e.type)&&Ku(),_n(e),null;case 3:return i=e.stateNode,La(),Tt(Xn),Tt(bn),bp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(bl(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Pi!==null&&(nh(Pi),Pi=null))),$d(t,e),_n(e),null;case 5:Tp(e);var r=_s(Ko.current);if(n=e.type,t!==null&&e.stateNode!=null)tx(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(_e(166));return _n(e),null}if(t=_s(Qi.current),bl(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[qi]=e,i[qo]=s,t=(e.mode&1)!==0,n){case"dialog":wt("cancel",i),wt("close",i);break;case"iframe":case"object":case"embed":wt("load",i);break;case"video":case"audio":for(r=0;r<So.length;r++)wt(So[r],i);break;case"source":wt("error",i);break;case"img":case"image":case"link":wt("error",i),wt("load",i);break;case"details":wt("toggle",i);break;case"input":Dm(i,s),wt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},wt("invalid",i);break;case"textarea":Um(i,s),wt("invalid",i)}Md(n,s),r=null;for(var a in s)if(s.hasOwnProperty(a)){var o=s[a];a==="children"?typeof o=="string"?i.textContent!==o&&(s.suppressHydrationWarning!==!0&&Tl(i.textContent,o,t),r=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(s.suppressHydrationWarning!==!0&&Tl(i.textContent,o,t),r=["children",""+o]):Oo.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&wt("scroll",i)}switch(n){case"input":vl(i),Nm(i,s,!0);break;case"textarea":vl(i),Fm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=$u)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Pv(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=a.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=a.createElement(n,{is:i.is}):(t=a.createElement(n),n==="select"&&(a=t,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):t=a.createElementNS(t,n),t[qi]=e,t[qo]=i,ex(t,e,!1,!1),e.stateNode=t;e:{switch(a=Sd(n,i),n){case"dialog":wt("cancel",t),wt("close",t),r=i;break;case"iframe":case"object":case"embed":wt("load",t),r=i;break;case"video":case"audio":for(r=0;r<So.length;r++)wt(So[r],t);r=i;break;case"source":wt("error",t),r=i;break;case"img":case"image":case"link":wt("error",t),wt("load",t),r=i;break;case"details":wt("toggle",t),r=i;break;case"input":Dm(t,i),r=gd(t,i),wt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Nt({},i,{value:void 0}),wt("invalid",t);break;case"textarea":Um(t,i),r=xd(t,i),wt("invalid",t);break;default:r=i}Md(n,r),o=r;for(s in o)if(o.hasOwnProperty(s)){var l=o[s];s==="style"?Dv(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Lv(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&ko(t,l):typeof l=="number"&&ko(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Oo.hasOwnProperty(s)?l!=null&&s==="onScroll"&&wt("scroll",t):l!=null&&np(t,s,l,a))}switch(n){case"input":vl(t),Nm(t,i,!1);break;case"textarea":vl(t),Fm(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Zr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?va(t,!!i.multiple,s,!1):i.defaultValue!=null&&va(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=$u)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return _n(e),null;case 6:if(t&&e.stateNode!=null)nx(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(_e(166));if(n=_s(Ko.current),_s(Qi.current),bl(e)){if(i=e.stateNode,n=e.memoizedProps,i[qi]=e,(s=i.nodeValue!==n)&&(t=ri,t!==null))switch(t.tag){case 3:Tl(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Tl(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[qi]=e,e.stateNode=i}return _n(e),null;case 13:if(Tt(Lt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(At&&ni!==null&&e.mode&1&&!(e.flags&128))y_(),Ca(),e.flags|=98560,s=!1;else if(s=bl(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(_e(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(_e(317));s[qi]=e}else Ca(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;_n(e),s=!1}else Pi!==null&&(nh(Pi),Pi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||Lt.current&1?Zt===0&&(Zt=3):kp())),e.updateQueue!==null&&(e.flags|=4),_n(e),null);case 4:return La(),$d(t,e),t===null&&Xo(e.stateNode.containerInfo),_n(e),null;case 10:return Mp(e.type._context),_n(e),null;case 17:return Yn(e.type)&&Ku(),_n(e),null;case 19:if(Tt(Lt),s=e.memoizedState,s===null)return _n(e),null;if(i=(e.flags&128)!==0,a=s.rendering,a===null)if(i)eo(s,!1);else{if(Zt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(a=nc(t),a!==null){for(e.flags|=128,eo(s,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,t=a.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return Mt(Lt,Lt.current&1|2),e.child}t=t.sibling}s.tail!==null&&Bt()>Da&&(e.flags|=128,i=!0,eo(s,!1),e.lanes=4194304)}else{if(!i)if(t=nc(a),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),eo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!At)return _n(e),null}else 2*Bt()-s.renderingStartTime>Da&&n!==1073741824&&(e.flags|=128,i=!0,eo(s,!1),e.lanes=4194304);s.isBackwards?(a.sibling=e.child,e.child=a):(n=s.last,n!==null?n.sibling=a:e.child=a,s.last=a)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Bt(),e.sibling=null,n=Lt.current,Mt(Lt,i?n&1|2:n&1),e):(_n(e),null);case 22:case 23:return Op(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Jn&1073741824&&(_n(e),e.subtreeFlags&6&&(e.flags|=8192)):_n(e),null;case 24:return null;case 25:return null}throw Error(_e(156,e.tag))}function PM(t,e){switch(vp(e),e.tag){case 1:return Yn(e.type)&&Ku(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return La(),Tt(Xn),Tt(bn),bp(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Tp(e),null;case 13:if(Tt(Lt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(_e(340));Ca()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Tt(Lt),null;case 4:return La(),null;case 10:return Mp(e.type._context),null;case 22:case 23:return Op(),null;case 24:return null;default:return null}}var Cl=!1,Sn=!1,LM=typeof WeakSet=="function"?WeakSet:Set,Fe=null;function ha(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Ft(t,e,i)}else n.current=null}function Kd(t,e,n){try{n()}catch(i){Ft(t,e,i)}}var T0=!1;function IM(t,e){if(Id=Xu,t=o_(),mp(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var a=0,o=-1,l=-1,u=0,f=0,h=t,c=null;t:for(;;){for(var m;h!==n||r!==0&&h.nodeType!==3||(o=a+r),h!==s||i!==0&&h.nodeType!==3||(l=a+i),h.nodeType===3&&(a+=h.nodeValue.length),(m=h.firstChild)!==null;)c=h,h=m;for(;;){if(h===t)break t;if(c===n&&++u===r&&(o=a),c===s&&++f===i&&(l=a),(m=h.nextSibling)!==null)break;h=c,c=h.parentNode}h=m}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Dd={focusedElem:t,selectionRange:n},Xu=!1,Fe=e;Fe!==null;)if(e=Fe,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Fe=t;else for(;Fe!==null;){e=Fe;try{var v=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(v!==null){var y=v.memoizedProps,p=v.memoizedState,d=e.stateNode,g=d.getSnapshotBeforeUpdate(e.elementType===e.type?y:Ai(e.type,y),p);d.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var x=e.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(_e(163))}}catch(M){Ft(e,e.return,M)}if(t=e.sibling,t!==null){t.return=e.return,Fe=t;break}Fe=e.return}return v=T0,T0=!1,v}function No(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&Kd(e,n,s)}r=r.next}while(r!==i)}}function Dc(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function Zd(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function ix(t){var e=t.alternate;e!==null&&(t.alternate=null,ix(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[qi],delete e[qo],delete e[Fd],delete e[pM],delete e[mM])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function rx(t){return t.tag===5||t.tag===3||t.tag===4}function b0(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||rx(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Qd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=$u));else if(i!==4&&(t=t.child,t!==null))for(Qd(t,e,n),t=t.sibling;t!==null;)Qd(t,e,n),t=t.sibling}function Jd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(Jd(t,e,n),t=t.sibling;t!==null;)Jd(t,e,n),t=t.sibling}var un=null,Ci=!1;function Tr(t,e,n){for(n=n.child;n!==null;)sx(t,e,n),n=n.sibling}function sx(t,e,n){if(Zi&&typeof Zi.onCommitFiberUnmount=="function")try{Zi.onCommitFiberUnmount(Tc,n)}catch{}switch(n.tag){case 5:Sn||ha(n,e);case 6:var i=un,r=Ci;un=null,Tr(t,e,n),un=i,Ci=r,un!==null&&(Ci?(t=un,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):un.removeChild(n.stateNode));break;case 18:un!==null&&(Ci?(t=un,n=n.stateNode,t.nodeType===8?ff(t.parentNode,n):t.nodeType===1&&ff(t,n),Go(t)):ff(un,n.stateNode));break;case 4:i=un,r=Ci,un=n.stateNode.containerInfo,Ci=!0,Tr(t,e,n),un=i,Ci=r;break;case 0:case 11:case 14:case 15:if(!Sn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,a=s.destroy;s=s.tag,a!==void 0&&(s&2||s&4)&&Kd(n,e,a),r=r.next}while(r!==i)}Tr(t,e,n);break;case 1:if(!Sn&&(ha(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(o){Ft(n,e,o)}Tr(t,e,n);break;case 21:Tr(t,e,n);break;case 22:n.mode&1?(Sn=(i=Sn)||n.memoizedState!==null,Tr(t,e,n),Sn=i):Tr(t,e,n);break;default:Tr(t,e,n)}}function A0(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new LM),e.forEach(function(i){var r=HM.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function wi(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 5:un=o.stateNode,Ci=!1;break e;case 3:un=o.stateNode.containerInfo,Ci=!0;break e;case 4:un=o.stateNode.containerInfo,Ci=!0;break e}o=o.return}if(un===null)throw Error(_e(160));sx(s,a,r),un=null,Ci=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){Ft(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)ax(e,t),e=e.sibling}function ax(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(wi(e,t),Gi(t),i&4){try{No(3,t,t.return),Dc(3,t)}catch(y){Ft(t,t.return,y)}try{No(5,t,t.return)}catch(y){Ft(t,t.return,y)}}break;case 1:wi(e,t),Gi(t),i&512&&n!==null&&ha(n,n.return);break;case 5:if(wi(e,t),Gi(t),i&512&&n!==null&&ha(n,n.return),t.flags&32){var r=t.stateNode;try{ko(r,"")}catch(y){Ft(t,t.return,y)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,a=n!==null?n.memoizedProps:s,o=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{o==="input"&&s.type==="radio"&&s.name!=null&&Rv(r,s),Sd(o,a);var u=Sd(o,s);for(a=0;a<l.length;a+=2){var f=l[a],h=l[a+1];f==="style"?Dv(r,h):f==="dangerouslySetInnerHTML"?Lv(r,h):f==="children"?ko(r,h):np(r,f,h,u)}switch(o){case"input":vd(r,s);break;case"textarea":Cv(r,s);break;case"select":var c=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var m=s.value;m!=null?va(r,!!s.multiple,m,!1):c!==!!s.multiple&&(s.defaultValue!=null?va(r,!!s.multiple,s.defaultValue,!0):va(r,!!s.multiple,s.multiple?[]:"",!1))}r[qo]=s}catch(y){Ft(t,t.return,y)}}break;case 6:if(wi(e,t),Gi(t),i&4){if(t.stateNode===null)throw Error(_e(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(y){Ft(t,t.return,y)}}break;case 3:if(wi(e,t),Gi(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Go(e.containerInfo)}catch(y){Ft(t,t.return,y)}break;case 4:wi(e,t),Gi(t);break;case 13:wi(e,t),Gi(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Up=Bt())),i&4&&A0(t);break;case 22:if(f=n!==null&&n.memoizedState!==null,t.mode&1?(Sn=(u=Sn)||f,wi(e,t),Sn=u):wi(e,t),Gi(t),i&8192){if(u=t.memoizedState!==null,(t.stateNode.isHidden=u)&&!f&&t.mode&1)for(Fe=t,f=t.child;f!==null;){for(h=Fe=f;Fe!==null;){switch(c=Fe,m=c.child,c.tag){case 0:case 11:case 14:case 15:No(4,c,c.return);break;case 1:ha(c,c.return);var v=c.stateNode;if(typeof v.componentWillUnmount=="function"){i=c,n=c.return;try{e=i,v.props=e.memoizedProps,v.state=e.memoizedState,v.componentWillUnmount()}catch(y){Ft(i,n,y)}}break;case 5:ha(c,c.return);break;case 22:if(c.memoizedState!==null){C0(h);continue}}m!==null?(m.return=c,Fe=m):C0(h)}f=f.sibling}e:for(f=null,h=t;;){if(h.tag===5){if(f===null){f=h;try{r=h.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(o=h.stateNode,l=h.memoizedProps.style,a=l!=null&&l.hasOwnProperty("display")?l.display:null,o.style.display=Iv("display",a))}catch(y){Ft(t,t.return,y)}}}else if(h.tag===6){if(f===null)try{h.stateNode.nodeValue=u?"":h.memoizedProps}catch(y){Ft(t,t.return,y)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===t)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===t)break e;for(;h.sibling===null;){if(h.return===null||h.return===t)break e;f===h&&(f=null),h=h.return}f===h&&(f=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:wi(e,t),Gi(t),i&4&&A0(t);break;case 21:break;default:wi(e,t),Gi(t)}}function Gi(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(rx(n)){var i=n;break e}n=n.return}throw Error(_e(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(ko(r,""),i.flags&=-33);var s=b0(t);Jd(t,s,r);break;case 3:case 4:var a=i.stateNode.containerInfo,o=b0(t);Qd(t,o,a);break;default:throw Error(_e(161))}}catch(l){Ft(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function DM(t,e,n){Fe=t,ox(t)}function ox(t,e,n){for(var i=(t.mode&1)!==0;Fe!==null;){var r=Fe,s=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||Cl;if(!a){var o=r.alternate,l=o!==null&&o.memoizedState!==null||Sn;o=Cl;var u=Sn;if(Cl=a,(Sn=l)&&!u)for(Fe=r;Fe!==null;)a=Fe,l=a.child,a.tag===22&&a.memoizedState!==null?P0(r):l!==null?(l.return=a,Fe=l):P0(r);for(;s!==null;)Fe=s,ox(s),s=s.sibling;Fe=r,Cl=o,Sn=u}R0(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Fe=s):R0(t)}}function R0(t){for(;Fe!==null;){var e=Fe;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Sn||Dc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Sn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:Ai(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&d0(e,s,i);break;case 3:var a=e.updateQueue;if(a!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}d0(e,a,n)}break;case 5:var o=e.stateNode;if(n===null&&e.flags&4){n=o;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var f=u.memoizedState;if(f!==null){var h=f.dehydrated;h!==null&&Go(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(_e(163))}Sn||e.flags&512&&Zd(e)}catch(c){Ft(e,e.return,c)}}if(e===t){Fe=null;break}if(n=e.sibling,n!==null){n.return=e.return,Fe=n;break}Fe=e.return}}function C0(t){for(;Fe!==null;){var e=Fe;if(e===t){Fe=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Fe=n;break}Fe=e.return}}function P0(t){for(;Fe!==null;){var e=Fe;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Dc(4,e)}catch(l){Ft(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Ft(e,r,l)}}var s=e.return;try{Zd(e)}catch(l){Ft(e,s,l)}break;case 5:var a=e.return;try{Zd(e)}catch(l){Ft(e,a,l)}}}catch(l){Ft(e,e.return,l)}if(e===t){Fe=null;break}var o=e.sibling;if(o!==null){o.return=e.return,Fe=o;break}Fe=e.return}}var NM=Math.ceil,sc=wr.ReactCurrentDispatcher,Dp=wr.ReactCurrentOwner,mi=wr.ReactCurrentBatchConfig,ot=0,on=null,$t=null,dn=0,Jn=0,pa=ts(0),Zt=0,jo=null,Cs=0,Nc=0,Np=0,Uo=null,Hn=null,Up=0,Da=1/0,or=null,ac=!1,jd=null,qr=null,Pl=!1,zr=null,oc=0,Fo=0,eh=null,Au=-1,Ru=0;function Fn(){return ot&6?Bt():Au!==-1?Au:Au=Bt()}function $r(t){return t.mode&1?ot&2&&dn!==0?dn&-dn:vM.transition!==null?(Ru===0&&(Ru=Xv()),Ru):(t=pt,t!==0||(t=window.event,t=t===void 0?16:Jv(t.type)),t):1}function Fi(t,e,n,i){if(50<Fo)throw Fo=0,eh=null,Error(_e(185));ul(t,n,i),(!(ot&2)||t!==on)&&(t===on&&(!(ot&2)&&(Nc|=n),Zt===4&&Fr(t,dn)),qn(t,i),n===1&&ot===0&&!(e.mode&1)&&(Da=Bt()+500,Pc&&ns()))}function qn(t,e){var n=t.callbackNode;v1(t,e);var i=Wu(t,t===on?dn:0);if(i===0)n!==null&&zm(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&zm(n),e===1)t.tag===0?gM(L0.bind(null,t)):v_(L0.bind(null,t)),dM(function(){!(ot&6)&&ns()}),n=null;else{switch(Yv(i)){case 1:n=op;break;case 4:n=Vv;break;case 16:n=Vu;break;case 536870912:n=Wv;break;default:n=Vu}n=mx(n,lx.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function lx(t,e){if(Au=-1,Ru=0,ot&6)throw Error(_e(327));var n=t.callbackNode;if(Sa()&&t.callbackNode!==n)return null;var i=Wu(t,t===on?dn:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=lc(t,i);else{e=i;var r=ot;ot|=2;var s=cx();(on!==t||dn!==e)&&(or=null,Da=Bt()+500,Ms(t,e));do try{OM();break}catch(o){ux(t,o)}while(!0);yp(),sc.current=s,ot=r,$t!==null?e=0:(on=null,dn=0,e=Zt)}if(e!==0){if(e===2&&(r=Ad(t),r!==0&&(i=r,e=th(t,r))),e===1)throw n=jo,Ms(t,0),Fr(t,i),qn(t,Bt()),n;if(e===6)Fr(t,i);else{if(r=t.current.alternate,!(i&30)&&!UM(r)&&(e=lc(t,i),e===2&&(s=Ad(t),s!==0&&(i=s,e=th(t,s))),e===1))throw n=jo,Ms(t,0),Fr(t,i),qn(t,Bt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(_e(345));case 2:ms(t,Hn,or);break;case 3:if(Fr(t,i),(i&130023424)===i&&(e=Up+500-Bt(),10<e)){if(Wu(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){Fn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=Ud(ms.bind(null,t,Hn,or),e);break}ms(t,Hn,or);break;case 4:if(Fr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var a=31-Ui(i);s=1<<a,a=e[a],a>r&&(r=a),i&=~s}if(i=r,i=Bt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*NM(i/1960))-i,10<i){t.timeoutHandle=Ud(ms.bind(null,t,Hn,or),i);break}ms(t,Hn,or);break;case 5:ms(t,Hn,or);break;default:throw Error(_e(329))}}}return qn(t,Bt()),t.callbackNode===n?lx.bind(null,t):null}function th(t,e){var n=Uo;return t.current.memoizedState.isDehydrated&&(Ms(t,e).flags|=256),t=lc(t,e),t!==2&&(e=Hn,Hn=n,e!==null&&nh(e)),t}function nh(t){Hn===null?Hn=t:Hn.push.apply(Hn,t)}function UM(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!ki(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Fr(t,e){for(e&=~Np,e&=~Nc,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-Ui(e),i=1<<n;t[n]=-1,e&=~i}}function L0(t){if(ot&6)throw Error(_e(327));Sa();var e=Wu(t,0);if(!(e&1))return qn(t,Bt()),null;var n=lc(t,e);if(t.tag!==0&&n===2){var i=Ad(t);i!==0&&(e=i,n=th(t,i))}if(n===1)throw n=jo,Ms(t,0),Fr(t,e),qn(t,Bt()),n;if(n===6)throw Error(_e(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,ms(t,Hn,or),qn(t,Bt()),null}function Fp(t,e){var n=ot;ot|=1;try{return t(e)}finally{ot=n,ot===0&&(Da=Bt()+500,Pc&&ns())}}function Ps(t){zr!==null&&zr.tag===0&&!(ot&6)&&Sa();var e=ot;ot|=1;var n=mi.transition,i=pt;try{if(mi.transition=null,pt=1,t)return t()}finally{pt=i,mi.transition=n,ot=e,!(ot&6)&&ns()}}function Op(){Jn=pa.current,Tt(pa)}function Ms(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,fM(n)),$t!==null)for(n=$t.return;n!==null;){var i=n;switch(vp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Ku();break;case 3:La(),Tt(Xn),Tt(bn),bp();break;case 5:Tp(i);break;case 4:La();break;case 13:Tt(Lt);break;case 19:Tt(Lt);break;case 10:Mp(i.type._context);break;case 22:case 23:Op()}n=n.return}if(on=t,$t=t=Kr(t.current,null),dn=Jn=e,Zt=0,jo=null,Np=Nc=Cs=0,Hn=Uo=null,vs!==null){for(e=0;e<vs.length;e++)if(n=vs[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var a=s.next;s.next=r,i.next=a}n.pending=i}vs=null}return t}function ux(t,e){do{var n=$t;try{if(yp(),Eu.current=rc,ic){for(var i=Dt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}ic=!1}if(Rs=0,sn=Kt=Dt=null,Do=!1,Zo=0,Dp.current=null,n===null||n.return===null){Zt=1,jo=e,$t=null;break}e:{var s=t,a=n.return,o=n,l=e;if(e=dn,o.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,f=o,h=f.tag;if(!(f.mode&1)&&(h===0||h===11||h===15)){var c=f.alternate;c?(f.updateQueue=c.updateQueue,f.memoizedState=c.memoizedState,f.lanes=c.lanes):(f.updateQueue=null,f.memoizedState=null)}var m=_0(a);if(m!==null){m.flags&=-257,x0(m,a,o,s,e),m.mode&1&&v0(s,u,e),e=m,l=u;var v=e.updateQueue;if(v===null){var y=new Set;y.add(l),e.updateQueue=y}else v.add(l);break e}else{if(!(e&1)){v0(s,u,e),kp();break e}l=Error(_e(426))}}else if(At&&o.mode&1){var p=_0(a);if(p!==null){!(p.flags&65536)&&(p.flags|=256),x0(p,a,o,s,e),_p(Ia(l,o));break e}}s=l=Ia(l,o),Zt!==4&&(Zt=2),Uo===null?Uo=[s]:Uo.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var d=Y_(s,l,e);f0(s,d);break e;case 1:o=l;var g=s.type,x=s.stateNode;if(!(s.flags&128)&&(typeof g.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(qr===null||!qr.has(x)))){s.flags|=65536,e&=-e,s.lanes|=e;var M=q_(s,o,e);f0(s,M);break e}}s=s.return}while(s!==null)}dx(n)}catch(w){e=w,$t===n&&n!==null&&($t=n=n.return);continue}break}while(!0)}function cx(){var t=sc.current;return sc.current=rc,t===null?rc:t}function kp(){(Zt===0||Zt===3||Zt===2)&&(Zt=4),on===null||!(Cs&268435455)&&!(Nc&268435455)||Fr(on,dn)}function lc(t,e){var n=ot;ot|=2;var i=cx();(on!==t||dn!==e)&&(or=null,Ms(t,e));do try{FM();break}catch(r){ux(t,r)}while(!0);if(yp(),ot=n,sc.current=i,$t!==null)throw Error(_e(261));return on=null,dn=0,Zt}function FM(){for(;$t!==null;)fx($t)}function OM(){for(;$t!==null&&!l1();)fx($t)}function fx(t){var e=px(t.alternate,t,Jn);t.memoizedProps=t.pendingProps,e===null?dx(t):$t=e,Dp.current=null}function dx(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=PM(n,e),n!==null){n.flags&=32767,$t=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Zt=6,$t=null;return}}else if(n=CM(n,e,Jn),n!==null){$t=n;return}if(e=e.sibling,e!==null){$t=e;return}$t=e=t}while(e!==null);Zt===0&&(Zt=5)}function ms(t,e,n){var i=pt,r=mi.transition;try{mi.transition=null,pt=1,kM(t,e,n,i)}finally{mi.transition=r,pt=i}return null}function kM(t,e,n,i){do Sa();while(zr!==null);if(ot&6)throw Error(_e(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(_e(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(_1(t,s),t===on&&($t=on=null,dn=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Pl||(Pl=!0,mx(Vu,function(){return Sa(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=mi.transition,mi.transition=null;var a=pt;pt=1;var o=ot;ot|=4,Dp.current=null,IM(t,n),ax(n,t),rM(Dd),Xu=!!Id,Dd=Id=null,t.current=n,DM(n),u1(),ot=o,pt=a,mi.transition=s}else t.current=n;if(Pl&&(Pl=!1,zr=t,oc=r),s=t.pendingLanes,s===0&&(qr=null),d1(n.stateNode),qn(t,Bt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(ac)throw ac=!1,t=jd,jd=null,t;return oc&1&&t.tag!==0&&Sa(),s=t.pendingLanes,s&1?t===eh?Fo++:(Fo=0,eh=t):Fo=0,ns(),null}function Sa(){if(zr!==null){var t=Yv(oc),e=mi.transition,n=pt;try{if(mi.transition=null,pt=16>t?16:t,zr===null)var i=!1;else{if(t=zr,zr=null,oc=0,ot&6)throw Error(_e(331));var r=ot;for(ot|=4,Fe=t.current;Fe!==null;){var s=Fe,a=s.child;if(Fe.flags&16){var o=s.deletions;if(o!==null){for(var l=0;l<o.length;l++){var u=o[l];for(Fe=u;Fe!==null;){var f=Fe;switch(f.tag){case 0:case 11:case 15:No(8,f,s)}var h=f.child;if(h!==null)h.return=f,Fe=h;else for(;Fe!==null;){f=Fe;var c=f.sibling,m=f.return;if(ix(f),f===u){Fe=null;break}if(c!==null){c.return=m,Fe=c;break}Fe=m}}}var v=s.alternate;if(v!==null){var y=v.child;if(y!==null){v.child=null;do{var p=y.sibling;y.sibling=null,y=p}while(y!==null)}}Fe=s}}if(s.subtreeFlags&2064&&a!==null)a.return=s,Fe=a;else e:for(;Fe!==null;){if(s=Fe,s.flags&2048)switch(s.tag){case 0:case 11:case 15:No(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,Fe=d;break e}Fe=s.return}}var g=t.current;for(Fe=g;Fe!==null;){a=Fe;var x=a.child;if(a.subtreeFlags&2064&&x!==null)x.return=a,Fe=x;else e:for(a=g;Fe!==null;){if(o=Fe,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:Dc(9,o)}}catch(w){Ft(o,o.return,w)}if(o===a){Fe=null;break e}var M=o.sibling;if(M!==null){M.return=o.return,Fe=M;break e}Fe=o.return}}if(ot=r,ns(),Zi&&typeof Zi.onPostCommitFiberRoot=="function")try{Zi.onPostCommitFiberRoot(Tc,t)}catch{}i=!0}return i}finally{pt=n,mi.transition=e}}return!1}function I0(t,e,n){e=Ia(n,e),e=Y_(t,e,1),t=Yr(t,e,1),e=Fn(),t!==null&&(ul(t,1,e),qn(t,e))}function Ft(t,e,n){if(t.tag===3)I0(t,t,n);else for(;e!==null;){if(e.tag===3){I0(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(qr===null||!qr.has(i))){t=Ia(n,t),t=q_(e,t,1),e=Yr(e,t,1),t=Fn(),e!==null&&(ul(e,1,t),qn(e,t));break}}e=e.return}}function zM(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=Fn(),t.pingedLanes|=t.suspendedLanes&n,on===t&&(dn&n)===n&&(Zt===4||Zt===3&&(dn&130023424)===dn&&500>Bt()-Up?Ms(t,0):Np|=n),qn(t,e)}function hx(t,e){e===0&&(t.mode&1?(e=yl,yl<<=1,!(yl&130023424)&&(yl=4194304)):e=1);var n=Fn();t=Mr(t,e),t!==null&&(ul(t,e,n),qn(t,n))}function BM(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),hx(t,n)}function HM(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(_e(314))}i!==null&&i.delete(e),hx(t,n)}var px;px=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Xn.current)Vn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return Vn=!1,RM(t,e,n);Vn=!!(t.flags&131072)}else Vn=!1,At&&e.flags&1048576&&__(e,Ju,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;bu(t,e),t=e.pendingProps;var r=Ra(e,bn.current);Ma(e,n),r=Rp(null,e,i,t,r,n);var s=Cp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Yn(i)?(s=!0,Zu(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,wp(e),r.updater=Ic,e.stateNode=r,r._reactInternals=e,Gd(e,i,t,n),e=Xd(null,e,i,!0,s,n)):(e.tag=0,At&&s&&gp(e),Nn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(bu(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=VM(i),t=Ai(i,t),r){case 0:e=Wd(null,e,i,t,n);break e;case 1:e=S0(null,e,i,t,n);break e;case 11:e=y0(null,e,i,t,n);break e;case 14:e=M0(null,e,i,Ai(i.type,t),n);break e}throw Error(_e(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ai(i,r),Wd(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ai(i,r),S0(t,e,i,r,n);case 3:e:{if(Q_(e),t===null)throw Error(_e(387));i=e.pendingProps,s=e.memoizedState,r=s.element,E_(t,e),tc(e,i,null,n);var a=e.memoizedState;if(i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Ia(Error(_e(423)),e),e=w0(t,e,i,n,r);break e}else if(i!==r){r=Ia(Error(_e(424)),e),e=w0(t,e,i,n,r);break e}else for(ni=Xr(e.stateNode.containerInfo.firstChild),ri=e,At=!0,Pi=null,n=S_(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Ca(),i===r){e=Sr(t,e,n);break e}Nn(t,e,i,n)}e=e.child}return e;case 5:return T_(e),t===null&&zd(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,a=r.children,Nd(i,r)?a=null:s!==null&&Nd(i,s)&&(e.flags|=32),Z_(t,e),Nn(t,e,a,n),e.child;case 6:return t===null&&zd(e),null;case 13:return J_(t,e,n);case 4:return Ep(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=Pa(e,null,i,n):Nn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ai(i,r),y0(t,e,i,r,n);case 7:return Nn(t,e,e.pendingProps,n),e.child;case 8:return Nn(t,e,e.pendingProps.children,n),e.child;case 12:return Nn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,a=r.value,Mt(ju,i._currentValue),i._currentValue=a,s!==null)if(ki(s.value,a)){if(s.children===r.children&&!Xn.current){e=Sr(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var o=s.dependencies;if(o!==null){a=s.child;for(var l=o.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=pr(-1,n&-n),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var f=u.pending;f===null?l.next=l:(l.next=f.next,f.next=l),u.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),Bd(s.return,n,e),o.lanes|=n;break}l=l.next}}else if(s.tag===10)a=s.type===e.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(_e(341));a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),Bd(a,n,e),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}Nn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Ma(e,n),r=_i(r),i=i(r),e.flags|=1,Nn(t,e,i,n),e.child;case 14:return i=e.type,r=Ai(i,e.pendingProps),r=Ai(i.type,r),M0(t,e,i,r,n);case 15:return $_(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ai(i,r),bu(t,e),e.tag=1,Yn(i)?(t=!0,Zu(e)):t=!1,Ma(e,n),X_(e,i,r),Gd(e,i,r,n),Xd(null,e,i,!0,t,n);case 19:return j_(t,e,n);case 22:return K_(t,e,n)}throw Error(_e(156,e.tag))};function mx(t,e){return Gv(t,e)}function GM(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function pi(t,e,n,i){return new GM(t,e,n,i)}function zp(t){return t=t.prototype,!(!t||!t.isReactComponent)}function VM(t){if(typeof t=="function")return zp(t)?1:0;if(t!=null){if(t=t.$$typeof,t===rp)return 11;if(t===sp)return 14}return 2}function Kr(t,e){var n=t.alternate;return n===null?(n=pi(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Cu(t,e,n,i,r,s){var a=2;if(i=t,typeof t=="function")zp(t)&&(a=1);else if(typeof t=="string")a=5;else e:switch(t){case ra:return Ss(n.children,r,s,e);case ip:a=8,r|=8;break;case dd:return t=pi(12,n,e,r|2),t.elementType=dd,t.lanes=s,t;case hd:return t=pi(13,n,e,r),t.elementType=hd,t.lanes=s,t;case pd:return t=pi(19,n,e,r),t.elementType=pd,t.lanes=s,t;case Tv:return Uc(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case wv:a=10;break e;case Ev:a=9;break e;case rp:a=11;break e;case sp:a=14;break e;case Lr:a=16,i=null;break e}throw Error(_e(130,t==null?t:typeof t,""))}return e=pi(a,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function Ss(t,e,n,i){return t=pi(7,t,i,e),t.lanes=n,t}function Uc(t,e,n,i){return t=pi(22,t,i,e),t.elementType=Tv,t.lanes=n,t.stateNode={isHidden:!1},t}function xf(t,e,n){return t=pi(6,t,null,e),t.lanes=n,t}function yf(t,e,n){return e=pi(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function WM(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=jc(0),this.expirationTimes=jc(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=jc(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Bp(t,e,n,i,r,s,a,o,l){return t=new WM(t,e,n,o,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=pi(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},wp(s),t}function XM(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ia,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function gx(t){if(!t)return Qr;t=t._reactInternals;e:{if(Ns(t)!==t||t.tag!==1)throw Error(_e(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Yn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(_e(171))}if(t.tag===1){var n=t.type;if(Yn(n))return g_(t,n,e)}return e}function vx(t,e,n,i,r,s,a,o,l){return t=Bp(n,i,!0,t,r,s,a,o,l),t.context=gx(null),n=t.current,i=Fn(),r=$r(n),s=pr(i,r),s.callback=e??null,Yr(n,s,r),t.current.lanes=r,ul(t,r,i),qn(t,i),t}function Fc(t,e,n,i){var r=e.current,s=Fn(),a=$r(r);return n=gx(n),e.context===null?e.context=n:e.pendingContext=n,e=pr(s,a),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=Yr(r,e,a),t!==null&&(Fi(t,r,a,s),wu(t,r,a)),a}function uc(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function D0(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Hp(t,e){D0(t,e),(t=t.alternate)&&D0(t,e)}function YM(){return null}var _x=typeof reportError=="function"?reportError:function(t){console.error(t)};function Gp(t){this._internalRoot=t}Oc.prototype.render=Gp.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(_e(409));Fc(t,e,null,null)};Oc.prototype.unmount=Gp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Ps(function(){Fc(null,t,null,null)}),e[yr]=null}};function Oc(t){this._internalRoot=t}Oc.prototype.unstable_scheduleHydration=function(t){if(t){var e=Kv();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Ur.length&&e!==0&&e<Ur[n].priority;n++);Ur.splice(n,0,t),n===0&&Qv(t)}};function Vp(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function kc(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function N0(){}function qM(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=uc(a);s.call(u)}}var a=vx(e,i,t,0,null,!1,!1,"",N0);return t._reactRootContainer=a,t[yr]=a.current,Xo(t.nodeType===8?t.parentNode:t),Ps(),a}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var o=i;i=function(){var u=uc(l);o.call(u)}}var l=Bp(t,0,!1,null,null,!1,!1,"",N0);return t._reactRootContainer=l,t[yr]=l.current,Xo(t.nodeType===8?t.parentNode:t),Ps(function(){Fc(e,l,n,i)}),l}function zc(t,e,n,i,r){var s=n._reactRootContainer;if(s){var a=s;if(typeof r=="function"){var o=r;r=function(){var l=uc(a);o.call(l)}}Fc(e,a,t,r)}else a=qM(n,e,t,r,i);return uc(a)}qv=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Mo(e.pendingLanes);n!==0&&(lp(e,n|1),qn(e,Bt()),!(ot&6)&&(Da=Bt()+500,ns()))}break;case 13:Ps(function(){var i=Mr(t,1);if(i!==null){var r=Fn();Fi(i,t,1,r)}}),Hp(t,1)}};up=function(t){if(t.tag===13){var e=Mr(t,134217728);if(e!==null){var n=Fn();Fi(e,t,134217728,n)}Hp(t,134217728)}};$v=function(t){if(t.tag===13){var e=$r(t),n=Mr(t,e);if(n!==null){var i=Fn();Fi(n,t,e,i)}Hp(t,e)}};Kv=function(){return pt};Zv=function(t,e){var n=pt;try{return pt=t,e()}finally{pt=n}};Ed=function(t,e,n){switch(e){case"input":if(vd(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=Cc(i);if(!r)throw Error(_e(90));Av(i),vd(i,r)}}}break;case"textarea":Cv(t,n);break;case"select":e=n.value,e!=null&&va(t,!!n.multiple,e,!1)}};Fv=Fp;Ov=Ps;var $M={usingClientEntryPoint:!1,Events:[fl,la,Cc,Nv,Uv,Fp]},to={findFiberByHostInstance:gs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},KM={bundleType:to.bundleType,version:to.version,rendererPackageName:to.rendererPackageName,rendererConfig:to.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:wr.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Bv(t),t===null?null:t.stateNode},findFiberByHostInstance:to.findFiberByHostInstance||YM,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ll=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ll.isDisabled&&Ll.supportsFiber)try{Tc=Ll.inject(KM),Zi=Ll}catch{}}ai.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=$M;ai.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Vp(e))throw Error(_e(200));return XM(t,e,null,n)};ai.createRoot=function(t,e){if(!Vp(t))throw Error(_e(299));var n=!1,i="",r=_x;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Bp(t,1,!1,null,null,n,!1,i,r),t[yr]=e.current,Xo(t.nodeType===8?t.parentNode:t),new Gp(e)};ai.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(_e(188)):(t=Object.keys(t).join(","),Error(_e(268,t)));return t=Bv(e),t=t===null?null:t.stateNode,t};ai.flushSync=function(t){return Ps(t)};ai.hydrate=function(t,e,n){if(!kc(e))throw Error(_e(200));return zc(null,t,e,!0,n)};ai.hydrateRoot=function(t,e,n){if(!Vp(t))throw Error(_e(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",a=_x;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),e=vx(e,null,t,1,n??null,r,!1,s,a),t[yr]=e.current,Xo(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new Oc(e)};ai.render=function(t,e,n){if(!kc(e))throw Error(_e(200));return zc(null,t,e,!1,n)};ai.unmountComponentAtNode=function(t){if(!kc(t))throw Error(_e(40));return t._reactRootContainer?(Ps(function(){zc(null,null,t,!1,function(){t._reactRootContainer=null,t[yr]=null})}),!0):!1};ai.unstable_batchedUpdates=Fp;ai.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!kc(n))throw Error(_e(200));if(t==null||t._reactInternals===void 0)throw Error(_e(38));return zc(t,e,n,!1,i)};ai.version="18.3.1-next-f1338f8080-20240426";function xx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(xx)}catch(t){console.error(t)}}xx(),xv.exports=ai;var ZM=xv.exports,yx,U0=ZM;yx=U0.createRoot,U0.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Wp="187",QM=0,F0=1,JM=2,Pu=1,Mx=2,wo=3,Ls=0,En=1,di=2,ws=0,wa=1,Oi=2,O0=3,k0=4,jM=5,na=100,eS=101,tS=102,nS=103,iS=104,rS=200,sS=201,aS=202,oS=203,Sx=204,wx=205,lS=206,uS=207,cS=208,fS=209,dS=210,hS=211,pS=212,mS=213,gS=214,ih=0,rh=1,sh=2,el=3,ah=4,oh=5,lh=6,uh=7,Bc=0,vS=1,_S=2,mr=0,Xp=1,Yp=2,qp=3,Hc=4,$p=5,Kp=6,Zp=7,Ex=300,Na=301,tl=302,Mf=303,Sf=304,nl=1e3,hr=1001,ch=1002,cn=1003,xS=1004,Il=1005,Wn=1006,wf=1007,Br=1008,ti=1009,Tx=1010,bx=1011,il=1012,Qp=1013,Ji=1014,Ii=1015,On=1016,Jp=1017,jp=1018,Ua=1020,Ax=35902,Rx=35899,Cx=1021,Px=1022,$i=1023,Jr=1026,Hr=1027,em=1028,tm=1029,Is=1030,nm=1031,im=1033,Lu=33776,Iu=33777,Du=33778,Nu=33779,fh=35840,dh=35841,hh=35842,ph=35843,mh=36196,gh=37492,vh=37496,_h=37488,xh=37489,cc=37490,yh=37491,Mh=37808,Sh=37809,wh=37810,Eh=37811,Th=37812,bh=37813,Ah=37814,Rh=37815,Ch=37816,Ph=37817,Lh=37818,Ih=37819,Dh=37820,Nh=37821,Uh=36492,Fh=36494,Oh=36495,kh=36283,zh=36284,fc=36285,Bh=36286,yS=3200,Fa=0,MS=1,Or="",jn="srgb",dc="srgb-linear",hc="linear",dt="srgb",Ef=7680,SS=519,wS=512,ES=513,TS=514,Lx=515,bS=516,AS=517,Ix=518,Dx=519,Nx=35044,Tf=35048,z0="300 es",Di=2e3,rl=2001;function RS(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function pc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function CS(){const t=pc("canvas");return t.style.display="block",t}const B0={};function mc(...t){const e="THREE."+t.shift();console.log(e,...t)}function Ux(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function qe(...t){t=Ux(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function lt(...t){t=Ux(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Uu(...t){const e=t.join(" ");e in B0||(B0[e]=!0,qe(...t))}function PS(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const LS={[ih]:ih,[sh]:lh,[ah]:ah,[el]:oh,[rh]:rh,[lh]:sh,[uh]:uh,[oh]:el};class Us{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bf=Math.PI/180,Hh=180/Math.PI;function Fs(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xn[t&255]+xn[t>>8&255]+xn[t>>16&255]+xn[t>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[n&63|128]+xn[n>>8&255]+"-"+xn[n>>16&255]+xn[n>>24&255]+xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]).toLowerCase()}function rt(t,e,n){return Math.max(e,Math.min(n,t))}function IS(t,e){return(t%e+e)%e}function Af(t,e,n){return(1-n)*t+n*e}function DS(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Gc(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Fx(t,e){if(e.constructor===Float32Array)return t;const n=Gc(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function Ox(t,e){if(e.constructor===Float32Array)return t;const n=Gc(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const gm=class gm{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=rt(this.x,e.x,n.x),this.y=rt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=rt(this.x,e,n),this.y=rt(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};gm.prototype.isVector2=!0;let He=gm;class is{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let l=i[r+0],u=i[r+1],f=i[r+2],h=i[r+3],c=s[a+0],m=s[a+1],v=s[a+2],y=s[a+3];if(h!==y||l!==c||u!==m||f!==v){let p=l*c+u*m+f*v+h*y;p<0&&(c=-c,m=-m,v=-v,y=-y,p=-p);let d=1-o;if(p<.9995){const g=Math.acos(p),x=Math.sin(g);d=Math.sin(d*g)/x,o=Math.sin(o*g)/x,l=l*d+c*o,u=u*d+m*o,f=f*d+v*o,h=h*d+y*o}else{l=l*d+c*o,u=u*d+m*o,f=f*d+v*o,h=h*d+y*o;const g=1/Math.sqrt(l*l+u*u+f*f+h*h);l*=g,u*=g,f*=g,h*=g}}e[n]=l,e[n+1]=u,e[n+2]=f,e[n+3]=h}static multiplyQuaternionsFlat(e,n,i,r,s,a){const o=i[r],l=i[r+1],u=i[r+2],f=i[r+3],h=s[a],c=s[a+1],m=s[a+2],v=s[a+3];return e[n]=o*v+f*h+l*m-u*c,e[n+1]=l*v+f*c+u*h-o*m,e[n+2]=u*v+f*m+o*c-l*h,e[n+3]=f*v-o*h-l*c-u*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,u=o(i/2),f=o(r/2),h=o(s/2),c=l(i/2),m=l(r/2),v=l(s/2);switch(a){case"XYZ":this._x=c*f*h+u*m*v,this._y=u*m*h-c*f*v,this._z=u*f*v+c*m*h,this._w=u*f*h-c*m*v;break;case"YXZ":this._x=c*f*h+u*m*v,this._y=u*m*h-c*f*v,this._z=u*f*v-c*m*h,this._w=u*f*h+c*m*v;break;case"ZXY":this._x=c*f*h-u*m*v,this._y=u*m*h+c*f*v,this._z=u*f*v+c*m*h,this._w=u*f*h-c*m*v;break;case"ZYX":this._x=c*f*h-u*m*v,this._y=u*m*h+c*f*v,this._z=u*f*v-c*m*h,this._w=u*f*h+c*m*v;break;case"YZX":this._x=c*f*h+u*m*v,this._y=u*m*h+c*f*v,this._z=u*f*v-c*m*h,this._w=u*f*h-c*m*v;break;case"XZY":this._x=c*f*h-u*m*v,this._y=u*m*h-c*f*v,this._z=u*f*v+c*m*h,this._w=u*f*h+c*m*v;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],l=n[9],u=n[2],f=n[6],h=n[10],c=i+o+h;if(c>0){const m=.5/Math.sqrt(c+1);this._w=.25/m,this._x=(f-l)*m,this._y=(s-u)*m,this._z=(a-r)*m}else if(i>o&&i>h){const m=2*Math.sqrt(1+i-o-h);this._w=(f-l)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+u)/m}else if(o>h){const m=2*Math.sqrt(1+o-i-h);this._w=(s-u)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(l+f)/m}else{const m=2*Math.sqrt(1+h-i-o);this._w=(a-r)/m,this._x=(s+u)/m,this._y=(l+f)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,l=n._y,u=n._z,f=n._w;return this._x=i*f+a*o+r*u-s*l,this._y=r*f+a*l+s*o-i*u,this._z=s*f+a*u+i*l-r*o,this._w=a*f-i*o-r*l-s*u,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-n;if(o<.9995){const u=Math.acos(o),f=Math.sin(u);l=Math.sin(l*u)/f,n=Math.sin(n*u)/f,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const vm=class vm{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(H0.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(H0.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,u=2*(a*r-o*i),f=2*(o*n-s*r),h=2*(s*i-a*n);return this.x=n+l*u+a*h-o*f,this.y=i+l*f+o*u-s*h,this.z=r+l*h+s*f-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=rt(this.x,e.x,n.x),this.y=rt(this.y,e.y,n.y),this.z=rt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=rt(this.x,e,n),this.y=rt(this.y,e,n),this.z=rt(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,l=n.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Rf.copy(this).projectOnVector(e),this.sub(Rf)}reflect(e){return this.sub(Rf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};vm.prototype.isVector3=!0;let V=vm;const Rf=new V,H0=new is,_m=class _m{constructor(e,n,i,r,s,a,o,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,u)}set(e,n,i,r,s,a,o,l,u){const f=this.elements;return f[0]=e,f[1]=r,f[2]=o,f[3]=n,f[4]=s,f[5]=l,f[6]=i,f[7]=a,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],l=i[6],u=i[1],f=i[4],h=i[7],c=i[2],m=i[5],v=i[8],y=r[0],p=r[3],d=r[6],g=r[1],x=r[4],M=r[7],w=r[2],E=r[5],_=r[8];return s[0]=a*y+o*g+l*w,s[3]=a*p+o*x+l*E,s[6]=a*d+o*M+l*_,s[1]=u*y+f*g+h*w,s[4]=u*p+f*x+h*E,s[7]=u*d+f*M+h*_,s[2]=c*y+m*g+v*w,s[5]=c*p+m*x+v*E,s[8]=c*d+m*M+v*_,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],f=e[8];return n*a*f-n*o*u-i*s*f+i*o*l+r*s*u-r*a*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],f=e[8],h=f*a-o*u,c=o*l-f*s,m=u*s-a*l,v=n*h+i*c+r*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/v;return e[0]=h*y,e[1]=(r*u-f*i)*y,e[2]=(o*i-r*a)*y,e[3]=c*y,e[4]=(f*n-r*l)*y,e[5]=(r*s-o*n)*y,e[6]=m*y,e[7]=(i*l-u*n)*y,e[8]=(a*n-i*s)*y,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*a+u*o)+a+e,-r*u,r*l,-r*(-u*a+l*o)+o+n,0,0,1),this}scale(e,n){return Uu("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Cf.makeScale(e,n)),this}rotate(e){return Uu("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Cf.makeRotation(-e)),this}translate(e,n){return Uu("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Cf.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};_m.prototype.isMatrix3=!0;let $e=_m;const Cf=new $e,G0=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),V0=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function NS(){const t={enabled:!0,workingColorSpace:dc,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===dt&&(r.r=gr(r.r),r.g=gr(r.g),r.b=gr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dt&&(r.r=Ea(r.r),r.g=Ea(r.g),r.b=Ea(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Or?hc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[dc]:{primaries:e,whitePoint:i,transfer:hc,toXYZ:G0,fromXYZ:V0,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:jn},outputColorSpaceConfig:{drawingBufferColorSpace:jn}},[jn]:{primaries:e,whitePoint:i,transfer:dt,toXYZ:G0,fromXYZ:V0,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:jn}}}),t}const it=NS();function gr(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Ea(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let zs;class US{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{zs===void 0&&(zs=pc("canvas")),zs.width=e.width,zs.height=e.height;const r=zs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=zs}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=pc("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=gr(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(gr(n[i]/255)*255):n[i]=gr(n[i]);return{data:n,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let FS=0;class rm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:FS++}),this.uuid=Fs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Pf(r[a].image)):s.push(Pf(r[a]))}else s=Pf(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function Pf(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?US.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}let OS=0;const Lf=new V;class Tn extends Us{constructor(e=Tn.DEFAULT_IMAGE,n=Tn.DEFAULT_MAPPING,i=hr,r=hr,s=Wn,a=Br,o=$i,l=ti,u=Tn.DEFAULT_ANISOTROPY,f=Or){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:OS++}),this.uuid=Fs(),this.name="",this.source=new rm(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lf).x}get height(){return this.source.getSize(Lf).y}get depth(){return this.source.getSize(Lf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){qe(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){qe(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ex)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case nl:e.x=e.x-Math.floor(e.x);break;case hr:e.x=e.x<0?0:1;break;case ch:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case nl:e.y=e.y-Math.floor(e.y);break;case hr:e.y=e.y<0?0:1;break;case ch:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=Ex;Tn.DEFAULT_ANISOTROPY=1;const xm=class xm{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,u=l[0],f=l[4],h=l[8],c=l[1],m=l[5],v=l[9],y=l[2],p=l[6],d=l[10];if(Math.abs(f-c)<.01&&Math.abs(h-y)<.01&&Math.abs(v-p)<.01){if(Math.abs(f+c)<.1&&Math.abs(h+y)<.1&&Math.abs(v+p)<.1&&Math.abs(u+m+d-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const x=(u+1)/2,M=(m+1)/2,w=(d+1)/2,E=(f+c)/4,_=(h+y)/4,S=(v+p)/4;return x>M&&x>w?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=E/i,s=_/i):M>w?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=E/r,s=S/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=_/s,r=S/s),this.set(i,r,s,n),this}let g=Math.sqrt((p-v)*(p-v)+(h-y)*(h-y)+(c-f)*(c-f));return Math.abs(g)<.001&&(g=1),this.x=(p-v)/g,this.y=(h-y)/g,this.z=(c-f)/g,this.w=Math.acos((u+m+d-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=rt(this.x,e.x,n.x),this.y=rt(this.y,e.y,n.y),this.z=rt(this.z,e.z,n.z),this.w=rt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=rt(this.x,e,n),this.y=rt(this.y,e,n),this.z=rt(this.z,e,n),this.w=rt(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};xm.prototype.isVector4=!0;let It=xm;class kS extends Us{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new It(0,0,e,n),this.scissorTest=!1,this.viewport=new It(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Tn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:Wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new rm(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class kn extends kS{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class kx extends Tn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=cn,this.minFilter=cn,this.wrapR=hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class zS extends Tn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=cn,this.minFilter=cn,this.wrapR=hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const wc=class wc{constructor(e,n,i,r,s,a,o,l,u,f,h,c,m,v,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,u,f,h,c,m,v,y,p)}set(e,n,i,r,s,a,o,l,u,f,h,c,m,v,y,p){const d=this.elements;return d[0]=e,d[4]=n,d[8]=i,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=l,d[2]=u,d[6]=f,d[10]=h,d[14]=c,d[3]=m,d[7]=v,d[11]=y,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wc().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/Bs.setFromMatrixColumn(e,0).length(),s=1/Bs.setFromMatrixColumn(e,1).length(),a=1/Bs.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),u=Math.sin(r),f=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const c=a*f,m=a*h,v=o*f,y=o*h;n[0]=l*f,n[4]=-l*h,n[8]=u,n[1]=m+v*u,n[5]=c-y*u,n[9]=-o*l,n[2]=y-c*u,n[6]=v+m*u,n[10]=a*l}else if(e.order==="YXZ"){const c=l*f,m=l*h,v=u*f,y=u*h;n[0]=c+y*o,n[4]=v*o-m,n[8]=a*u,n[1]=a*h,n[5]=a*f,n[9]=-o,n[2]=m*o-v,n[6]=y+c*o,n[10]=a*l}else if(e.order==="ZXY"){const c=l*f,m=l*h,v=u*f,y=u*h;n[0]=c-y*o,n[4]=-a*h,n[8]=v+m*o,n[1]=m+v*o,n[5]=a*f,n[9]=y-c*o,n[2]=-a*u,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){const c=a*f,m=a*h,v=o*f,y=o*h;n[0]=l*f,n[4]=v*u-m,n[8]=c*u+y,n[1]=l*h,n[5]=y*u+c,n[9]=m*u-v,n[2]=-u,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){const c=a*l,m=a*u,v=o*l,y=o*u;n[0]=l*f,n[4]=y-c*h,n[8]=v*h+m,n[1]=h,n[5]=a*f,n[9]=-o*f,n[2]=-u*f,n[6]=m*h+v,n[10]=c-y*h}else if(e.order==="XZY"){const c=a*l,m=a*u,v=o*l,y=o*u;n[0]=l*f,n[4]=-h,n[8]=u*f,n[1]=c*h+y,n[5]=a*f,n[9]=m*h-v,n[2]=v*h-m,n[6]=o*f,n[10]=y*h+c}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(BS,e,HS)}lookAt(e,n,i){const r=this.elements;return Zn.subVectors(e,n),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),br.crossVectors(i,Zn),br.lengthSq()===0&&(Math.abs(i.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),br.crossVectors(i,Zn)),br.normalize(),Dl.crossVectors(Zn,br),r[0]=br.x,r[4]=Dl.x,r[8]=Zn.x,r[1]=br.y,r[5]=Dl.y,r[9]=Zn.y,r[2]=br.z,r[6]=Dl.z,r[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],l=i[8],u=i[12],f=i[1],h=i[5],c=i[9],m=i[13],v=i[2],y=i[6],p=i[10],d=i[14],g=i[3],x=i[7],M=i[11],w=i[15],E=r[0],_=r[4],S=r[8],R=r[12],A=r[1],D=r[5],F=r[9],G=r[13],L=r[2],U=r[6],k=r[10],C=r[14],I=r[3],N=r[7],W=r[11],q=r[15];return s[0]=a*E+o*A+l*L+u*I,s[4]=a*_+o*D+l*U+u*N,s[8]=a*S+o*F+l*k+u*W,s[12]=a*R+o*G+l*C+u*q,s[1]=f*E+h*A+c*L+m*I,s[5]=f*_+h*D+c*U+m*N,s[9]=f*S+h*F+c*k+m*W,s[13]=f*R+h*G+c*C+m*q,s[2]=v*E+y*A+p*L+d*I,s[6]=v*_+y*D+p*U+d*N,s[10]=v*S+y*F+p*k+d*W,s[14]=v*R+y*G+p*C+d*q,s[3]=g*E+x*A+M*L+w*I,s[7]=g*_+x*D+M*U+w*N,s[11]=g*S+x*F+M*k+w*W,s[15]=g*R+x*G+M*C+w*q,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],u=e[13],f=e[2],h=e[6],c=e[10],m=e[14],v=e[3],y=e[7],p=e[11],d=e[15],g=l*m-u*c,x=o*m-u*h,M=o*c-l*h,w=a*m-u*f,E=a*c-l*f,_=a*h-o*f;return n*(y*g-p*x+d*M)-i*(v*g-p*w+d*E)+r*(v*x-y*w+d*_)-s*(v*M-y*E+p*_)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],u=e[6],f=e[10];return n*(a*f-o*u)-i*(s*f-o*l)+r*(s*u-a*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],f=e[8],h=e[9],c=e[10],m=e[11],v=e[12],y=e[13],p=e[14],d=e[15],g=n*o-i*a,x=n*l-r*a,M=n*u-s*a,w=i*l-r*o,E=i*u-s*o,_=r*u-s*l,S=f*y-h*v,R=f*p-c*v,A=f*d-m*v,D=h*p-c*y,F=h*d-m*y,G=c*d-m*p,L=g*G-x*F+M*D+w*A-E*R+_*S;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/L;return e[0]=(o*G-l*F+u*D)*U,e[1]=(r*F-i*G-s*D)*U,e[2]=(y*_-p*E+d*w)*U,e[3]=(c*E-h*_-m*w)*U,e[4]=(l*A-a*G-u*R)*U,e[5]=(n*G-r*A+s*R)*U,e[6]=(p*M-v*_-d*x)*U,e[7]=(f*_-c*M+m*x)*U,e[8]=(a*F-o*A+u*S)*U,e[9]=(i*A-n*F-s*S)*U,e[10]=(v*E-y*M+d*g)*U,e[11]=(h*M-f*E-m*g)*U,e[12]=(o*R-a*D-l*S)*U,e[13]=(n*D-i*R+r*S)*U,e[14]=(y*x-v*w-p*g)*U,e[15]=(f*w-h*x+c*g)*U,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,l=e.z,u=s*a,f=s*o;return this.set(u*a+i,u*o-r*l,u*l+r*o,0,u*o+r*l,f*o+i,f*l-r*a,0,u*l-r*o,f*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,a=n._y,o=n._z,l=n._w,u=s+s,f=a+a,h=o+o,c=s*u,m=s*f,v=s*h,y=a*f,p=a*h,d=o*h,g=l*u,x=l*f,M=l*h,w=i.x,E=i.y,_=i.z;return r[0]=(1-(y+d))*w,r[1]=(m+M)*w,r[2]=(v-x)*w,r[3]=0,r[4]=(m-M)*E,r[5]=(1-(c+d))*E,r[6]=(p+g)*E,r[7]=0,r[8]=(v+x)*_,r[9]=(p-g)*_,r[10]=(1-(c+y))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let a=Bs.set(r[0],r[1],r[2]).length();const o=Bs.set(r[4],r[5],r[6]).length(),l=Bs.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Ei.copy(this);const u=1/a,f=1/o,h=1/l;return Ei.elements[0]*=u,Ei.elements[1]*=u,Ei.elements[2]*=u,Ei.elements[4]*=f,Ei.elements[5]*=f,Ei.elements[6]*=f,Ei.elements[8]*=h,Ei.elements[9]*=h,Ei.elements[10]*=h,n.setFromRotationMatrix(Ei),i.x=a,i.y=o,i.z=l,this}makePerspective(e,n,i,r,s,a,o=Di,l=!1){const u=this.elements,f=2*s/(n-e),h=2*s/(i-r),c=(n+e)/(n-e),m=(i+r)/(i-r);let v,y;if(l)v=s/(a-s),y=a*s/(a-s);else if(o===Di)v=-(a+s)/(a-s),y=-2*a*s/(a-s);else if(o===rl)v=-a/(a-s),y=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=f,u[4]=0,u[8]=c,u[12]=0,u[1]=0,u[5]=h,u[9]=m,u[13]=0,u[2]=0,u[6]=0,u[10]=v,u[14]=y,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=Di,l=!1){const u=this.elements,f=2/(n-e),h=2/(i-r),c=-(n+e)/(n-e),m=-(i+r)/(i-r);let v,y;if(l)v=1/(a-s),y=a/(a-s);else if(o===Di)v=-2/(a-s),y=-(a+s)/(a-s);else if(o===rl)v=-1/(a-s),y=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=f,u[4]=0,u[8]=0,u[12]=c,u[1]=0,u[5]=h,u[9]=0,u[13]=m,u[2]=0,u[6]=0,u[10]=v,u[14]=y,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};wc.prototype.isMatrix4=!0;let ht=wc;const Bs=new V,Ei=new ht,BS=new V(0,0,0),HS=new V(1,1,1),br=new V,Dl=new V,Zn=new V,W0=new ht,X0=new is;class zi{constructor(e=0,n=0,i=0,r=zi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],u=r[5],f=r[9],h=r[2],c=r[6],m=r[10];switch(n){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(c,u),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(rt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(c,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(c,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,m),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return W0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(W0,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return X0.setFromEuler(this),this.setFromQuaternion(X0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}zi.DEFAULT_ORDER="XYZ";class zx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let GS=0;const Y0=new V,Hs=new is,nr=new ht,Nl=new V,no=new V,VS=new V,WS=new is,q0=new V(1,0,0),$0=new V(0,1,0),K0=new V(0,0,1),Z0={type:"added"},XS={type:"removed"},Gs={type:"childadded",child:null},If={type:"childremoved",child:null};class kt extends Us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:GS++}),this.uuid=Fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=kt.DEFAULT_UP.clone();const e=new V,n=new zi,i=new is,r=new V(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ht},normalMatrix:{value:new $e}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=kt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Hs.setFromAxisAngle(e,n),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(e,n){return Hs.setFromAxisAngle(e,n),this.quaternion.premultiply(Hs),this}rotateX(e){return this.rotateOnAxis(q0,e)}rotateY(e){return this.rotateOnAxis($0,e)}rotateZ(e){return this.rotateOnAxis(K0,e)}translateOnAxis(e,n){return Y0.copy(e).applyQuaternion(this.quaternion),this.position.add(Y0.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(q0,e)}translateY(e){return this.translateOnAxis($0,e)}translateZ(e){return this.translateOnAxis(K0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(nr.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Nl.copy(e):Nl.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),no.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?nr.lookAt(no,Nl,this.up):nr.lookAt(Nl,no,this.up),this.quaternion.setFromRotationMatrix(nr),r&&(nr.extractRotation(r.matrixWorld),Hs.setFromRotationMatrix(nr),this.quaternion.premultiply(Hs.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(lt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Z0),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null):lt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(XS),If.child=e,this.dispatchEvent(If),If.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),nr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),nr.multiply(e.parent.matrixWorld)),e.applyMatrix4(nr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Z0),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,e,VS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,WS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let u=0,f=l.length;u<f;u++){const h=l[u];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(n){const o=a(e.geometries),l=a(e.materials),u=a(e.textures),f=a(e.images),h=a(e.shapes),c=a(e.skeletons),m=a(e.animations),v=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),c.length>0&&(i.skeletons=c),m.length>0&&(i.animations=m),v.length>0&&(i.nodes=v)}return i.object=r,i;function a(o){const l=[];for(const u in o){const f=o[u];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}kt.DEFAULT_UP=new V(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ot extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const YS={type:"move"};class Df{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,u=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(const y of e.hand.values()){const p=n.getJointPose(y,i),d=this._getHandJoint(u,y);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}const f=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],c=f.position.distanceTo(h.position),m=.02,v=.005;u.inputState.pinching&&c>m+v?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&c<=m-v&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(YS)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Ot;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const Bx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ar={h:0,s:0,l:0},Ul={h:0,s:0,l:0};function Nf(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Xe{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=jn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=it.workingColorSpace){return this.r=e,this.g=n,this.b=i,it.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=it.workingColorSpace){if(e=IS(e,1),n=rt(n,0,1),i=rt(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=Nf(a,s,e+1/3),this.g=Nf(a,s,e),this.b=Nf(a,s,e-1/3)}return it.colorSpaceToWorking(this,r),this}setStyle(e,n=jn){function i(s){s!==void 0&&parseFloat(s)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:qe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=jn){const i=Bx[e.toLowerCase()];return i!==void 0?this.setHex(i,n):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gr(e.r),this.g=gr(e.g),this.b=gr(e.b),this}copyLinearToSRGB(e){return this.r=Ea(e.r),this.g=Ea(e.g),this.b=Ea(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jn){return it.workingToColorSpace(yn.copy(this),e),Math.round(rt(yn.r*255,0,255))*65536+Math.round(rt(yn.g*255,0,255))*256+Math.round(rt(yn.b*255,0,255))}getHexString(e=jn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=it.workingColorSpace){it.workingToColorSpace(yn.copy(this),n);const i=yn.r,r=yn.g,s=yn.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,u;const f=(o+a)/2;if(o===a)l=0,u=0;else{const h=a-o;switch(u=f<=.5?h/(a+o):h/(2-a-o),a){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=u,e.l=f,e}getRGB(e,n=it.workingColorSpace){return it.workingToColorSpace(yn.copy(this),n),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=jn){it.workingToColorSpace(yn.copy(this),e);const n=yn.r,i=yn.g,r=yn.b;return e!==jn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(Ar),this.setHSL(Ar.h+e,Ar.s+n,Ar.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Ar),e.getHSL(Ul);const i=Af(Ar.h,Ul.h,n),r=Af(Ar.s,Ul.s,n),s=Af(Ar.l,Ul.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const yn=new Xe;Xe.NAMES=Bx;class sm{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xe(e),this.density=n}clone(){return new sm(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class am extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zi,this.environmentIntensity=1,this.environmentRotation=new zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const Ti=new V,ir=new V,Uf=new V,rr=new V,Vs=new V,Ws=new V,Q0=new V,Ff=new V,Of=new V,kf=new V,zf=new It,Bf=new It,Hf=new It;class hi{constructor(e=new V,n=new V,i=new V){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),Ti.subVectors(e,n),r.cross(Ti);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){Ti.subVectors(r,n),ir.subVectors(i,n),Uf.subVectors(e,n);const a=Ti.dot(Ti),o=Ti.dot(ir),l=Ti.dot(Uf),u=ir.dot(ir),f=ir.dot(Uf),h=a*u-o*o;if(h===0)return s.set(0,0,0),null;const c=1/h,m=(u*l-o*f)*c,v=(a*f-o*l)*c;return s.set(1-m-v,v,m)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,rr)===null?!1:rr.x>=0&&rr.y>=0&&rr.x+rr.y<=1}static getInterpolation(e,n,i,r,s,a,o,l){return this.getBarycoord(e,n,i,r,rr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,rr.x),l.addScaledVector(a,rr.y),l.addScaledVector(o,rr.z),l)}static getInterpolatedAttribute(e,n,i,r,s,a){return zf.setScalar(0),Bf.setScalar(0),Hf.setScalar(0),zf.fromBufferAttribute(e,n),Bf.fromBufferAttribute(e,i),Hf.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(zf,s.x),a.addScaledVector(Bf,s.y),a.addScaledVector(Hf,s.z),a}static isFrontFacing(e,n,i,r){return Ti.subVectors(i,n),ir.subVectors(e,n),Ti.cross(ir).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ti.subVectors(this.c,this.b),ir.subVectors(this.a,this.b),Ti.cross(ir).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return hi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return hi.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return hi.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return hi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return hi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let a,o;Vs.subVectors(r,i),Ws.subVectors(s,i),Ff.subVectors(e,i);const l=Vs.dot(Ff),u=Ws.dot(Ff);if(l<=0&&u<=0)return n.copy(i);Of.subVectors(e,r);const f=Vs.dot(Of),h=Ws.dot(Of);if(f>=0&&h<=f)return n.copy(r);const c=l*h-f*u;if(c<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),n.copy(i).addScaledVector(Vs,a);kf.subVectors(e,s);const m=Vs.dot(kf),v=Ws.dot(kf);if(v>=0&&m<=v)return n.copy(s);const y=m*u-l*v;if(y<=0&&u>=0&&v<=0)return o=u/(u-v),n.copy(i).addScaledVector(Ws,o);const p=f*v-m*h;if(p<=0&&h-f>=0&&m-v>=0)return Q0.subVectors(s,r),o=(h-f)/(h-f+(m-v)),n.copy(r).addScaledVector(Q0,o);const d=1/(p+y+c);return a=y*d,o=c*d,n.copy(i).addScaledVector(Vs,a).addScaledVector(Ws,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class rs{constructor(e=new V(1/0,1/0,1/0),n=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(bi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(bi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=bi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,bi):bi.fromBufferAttribute(s,a),bi.applyMatrix4(e.matrixWorld),this.expandByPoint(bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fl.copy(i.boundingBox)),Fl.applyMatrix4(e.matrixWorld),this.union(Fl)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bi),bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(io),Ol.subVectors(this.max,io),Xs.subVectors(e.a,io),Ys.subVectors(e.b,io),qs.subVectors(e.c,io),Rr.subVectors(Ys,Xs),Cr.subVectors(qs,Ys),os.subVectors(Xs,qs);let n=[0,-Rr.z,Rr.y,0,-Cr.z,Cr.y,0,-os.z,os.y,Rr.z,0,-Rr.x,Cr.z,0,-Cr.x,os.z,0,-os.x,-Rr.y,Rr.x,0,-Cr.y,Cr.x,0,-os.y,os.x,0];return!Gf(n,Xs,Ys,qs,Ol)||(n=[1,0,0,0,1,0,0,0,1],!Gf(n,Xs,Ys,qs,Ol))?!1:(kl.crossVectors(Rr,Cr),n=[kl.x,kl.y,kl.z],Gf(n,Xs,Ys,qs,Ol))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(sr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),sr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),sr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),sr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),sr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),sr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),sr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),sr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(sr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const sr=[new V,new V,new V,new V,new V,new V,new V,new V],bi=new V,Fl=new rs,Xs=new V,Ys=new V,qs=new V,Rr=new V,Cr=new V,os=new V,io=new V,Ol=new V,kl=new V,ls=new V;function Gf(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){ls.fromArray(t,s);const o=r.x*Math.abs(ls.x)+r.y*Math.abs(ls.y)+r.z*Math.abs(ls.z),l=e.dot(ls),u=n.dot(ls),f=i.dot(ls);if(Math.max(-Math.max(l,u,f),Math.min(l,u,f))>o)return!1}return!0}const Xt=new V,zl=new He;let qS=0;class Ht extends Us{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qS++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Nx,this.updateRanges=[],this.gpuType=Ii,this.version=0,this._normalizationScale=e!==void 0?Gc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)zl.fromBufferAttribute(this,n),zl.applyMatrix3(e),this.setXY(n,zl.x,zl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Xt.fromBufferAttribute(this,n),Xt.applyMatrix3(e),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Xt.fromBufferAttribute(this,n),Xt.applyMatrix4(e),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Xt.fromBufferAttribute(this,n),Xt.applyNormalMatrix(e),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Xt.fromBufferAttribute(this,n),Xt.transformDirection(e),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):Fx(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):Ox(e,this.array)}}class Hx extends Ht{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class Gx extends Ht{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class je extends Ht{constructor(e,n,i){super(new Float32Array(e),n,i)}}const $S=new rs,ro=new V,Vf=new V;class Os{constructor(e=new V,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):$S.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ro.subVectors(e,this.center);const n=ro.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(ro,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ro.copy(e.center).add(Vf)),this.expandByPoint(ro.copy(e.center).sub(Vf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let KS=0;const ui=new ht,Wf=new kt,$s=new V,Qn=new rs,so=new rs,en=new V;class Rt extends Us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:KS++}),this.uuid=Fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(RS(e)?Gx:Hx)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new $e().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,n,i){return ui.makeTranslation(e,n,i),this.applyMatrix4(ui),this}scale(e,n,i){return ui.makeScale(e,n,i),this.applyMatrix4(ui),this}lookAt(e){return Wf.lookAt(e),Wf.updateMatrix(),this.applyMatrix4(Wf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new je(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rs);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];Qn.setFromBufferAttribute(s),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Os);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){const i=this.boundingSphere.center;if(Qn.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){const o=n[s];so.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(Qn.min,so.min),Qn.expandByPoint(en),en.addVectors(Qn.max,so.max),Qn.expandByPoint(en)):(Qn.expandByPoint(so.min),Qn.expandByPoint(so.max))}Qn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)en.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(en));if(n)for(let s=0,a=n.length;s<a;s++){const o=n[s],l=this.morphTargetsRelative;for(let u=0,f=o.count;u<f;u++)en.fromBufferAttribute(o,u),l&&($s.fromBufferAttribute(e,u),en.add($s)),r=Math.max(r,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ht(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],u=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new V,l[R]=new V;const f=new V,h=new V,c=new V,m=new He,v=new He,y=new He,p=new V,d=new V;function g(R,A,D){u[R]=u[A]=u[D]=1,f.fromBufferAttribute(i,R),h.fromBufferAttribute(i,A),c.fromBufferAttribute(i,D),m.fromBufferAttribute(s,R),v.fromBufferAttribute(s,A),y.fromBufferAttribute(s,D),h.sub(f),c.sub(f),v.sub(m),y.sub(m);const F=1/(v.x*y.y-y.x*v.y);isFinite(F)&&(p.copy(h).multiplyScalar(y.y).addScaledVector(c,-v.y).multiplyScalar(F),d.copy(c).multiplyScalar(v.x).addScaledVector(h,-y.x).multiplyScalar(F),o[R].add(p),o[A].add(p),o[D].add(p),l[R].add(d),l[A].add(d),l[D].add(d))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let R=0,A=x.length;R<A;++R){const D=x[R],F=D.start,G=D.count;for(let L=F,U=F+G;L<U;L+=3)g(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const M=new V,w=new V,E=new V,_=new V;function S(R){E.fromBufferAttribute(r,R),_.copy(E);const A=o[R];M.copy(A),M.sub(E.multiplyScalar(E.dot(A))).normalize(),w.crossVectors(_,A);const F=w.dot(l[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,F)}for(let R=0,A=i.count;R<A;++R)u[R]&&S(R);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Ht(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let c=0,m=i.count;c<m;c++)i.setXYZ(c,0,0,0);const r=new V,s=new V,a=new V,o=new V,l=new V,u=new V,f=new V,h=new V;if(e)for(let c=0,m=e.count;c<m;c+=3){const v=e.getX(c+0),y=e.getX(c+1),p=e.getX(c+2);r.fromBufferAttribute(n,v),s.fromBufferAttribute(n,y),a.fromBufferAttribute(n,p),f.subVectors(a,s),h.subVectors(r,s),f.cross(h),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,y),u.fromBufferAttribute(i,p),o.add(f),l.add(f),u.add(f),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(p,u.x,u.y,u.z)}else for(let c=0,m=n.count;c<m;c+=3)r.fromBufferAttribute(n,c+0),s.fromBufferAttribute(n,c+1),a.fromBufferAttribute(n,c+2),f.subVectors(a,s),h.subVectors(r,s),f.cross(h),i.setXYZ(c+0,f.x,f.y,f.z),i.setXYZ(c+1,f.x,f.y,f.z),i.setXYZ(c+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)en.fromBufferAttribute(e,n),en.normalize(),e.setXYZ(n,en.x,en.y,en.z)}toNonIndexed(){function e(o,l){const u=o.array,f=o.itemSize,h=o.normalized,c=new u.constructor(l.length*f);let m=0,v=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?m=l[y]*o.data.stride+o.offset:m=l[y]*f;for(let d=0;d<f;d++)c[v++]=u[m++]}return new Ht(c,f,h)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Rt,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],u=e(l,i);n.setAttribute(o,u)}const s=this.morphAttributes;for(const o in s){const l=[],u=s[o];for(let f=0,h=u.length;f<h;f++){const c=u[f],m=e(c,i);l.push(m)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const u=a[o];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],f=[];for(let h=0,c=u.length;h<c;h++){const m=u[h];f.push(m.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const f=r[u];this.setAttribute(u,f.clone(n))}const s=e.morphAttributes;for(const u in s){const f=[],h=s[u];for(let c=0,m=h.length;c<m;c++)f.push(h[c].clone(n));this.morphAttributes[u]=f}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let u=0,f=a.length;u<f;u++){const h=a[u];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ZS{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=Nx,this.updateRanges=[],this.version=0,this.uuid=Fs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=n.array[i+r];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const n=J0(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[n]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const n=J0(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:n,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function J0(t){return t.buffer._uuid===void 0&&(t.buffer._uuid=Fs()),t.byteOffset===0&&t.byteLength===t.buffer.byteLength?t.buffer._uuid:t.buffer._uuid+":"+t.byteOffset+":"+t.byteLength}const Pn=new V;class gc{constructor(e,n,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?Gc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)Pn.fromBufferAttribute(this,n),Pn.applyMatrix4(e),this.setXYZ(n,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Pn.fromBufferAttribute(this,n),Pn.applyNormalMatrix(e),this.setXYZ(n,Pn.x,Pn.y,Pn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Pn.fromBufferAttribute(this,n),Pn.transformDirection(e),this.setXYZ(n,Pn.x,Pn.y,Pn.z);return this}getComponent(e,n){let i=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+n]=i,this}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=this._denormalize(n)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=this._denormalize(n)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=this._denormalize(n)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=this._denormalize(n)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){mc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return new Ht(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new gc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){mc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):Fx(e,this.data.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):Ox(e,this.data.array)}}const Xf=new V,QS=new V,JS=new $e;class Dr{constructor(e=new V(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=Xf.subVectors(i,n).cross(QS.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(Xf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:n.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||JS.getNormalMatrix(e),r=this.coplanarPoint(Xf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let jS=0;class Bi extends Us{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jS++}),this.uuid=Fs(),this.name="",this.type="Material",this.blending=wa,this.side=Ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sx,this.blendDst=wx,this.blendEquation=na,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=el,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=SS,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ef,this.stencilZFail=Ef,this.stencilZPass=Ef,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){qe(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){qe(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(n){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Dr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new He().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new He().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class vc extends Bi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ks;const ao=new V,Zs=new V,Qs=new V,Js=new He,oo=new He,Vx=new ht,Bl=new V,lo=new V,Hl=new V,j0=new He,Yf=new He,eg=new He;class Gh extends kt{constructor(e=new vc){if(super(),this.isSprite=!0,this.type="Sprite",Ks===void 0){Ks=new Rt;const n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ZS(n,5);Ks.setIndex([0,1,2,0,2,3]),Ks.setAttribute("position",new gc(i,3,0,!1)),Ks.setAttribute("uv",new gc(i,2,3,!1))}this.geometry=Ks,this.material=e,this.center=new He(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,n){e.camera===null&&lt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zs.setFromMatrixScale(this.matrixWorld),Vx.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Qs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zs.multiplyScalar(-Qs.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const a=this.center;Gl(Bl.set(-.5,-.5,0),Qs,a,Zs,r,s),Gl(lo.set(.5,-.5,0),Qs,a,Zs,r,s),Gl(Hl.set(.5,.5,0),Qs,a,Zs,r,s),j0.set(0,0),Yf.set(1,0),eg.set(1,1);let o=e.ray.intersectTriangle(Bl,lo,Hl,!1,ao);if(o===null&&(Gl(lo.set(-.5,.5,0),Qs,a,Zs,r,s),Yf.set(0,1),o=e.ray.intersectTriangle(Bl,Hl,lo,!1,ao),o===null))return;const l=e.ray.origin.distanceTo(ao);l<e.near||l>e.far||n.push({distance:l,point:ao.clone(),uv:hi.getInterpolation(ao,Bl,lo,Hl,j0,Yf,eg,new He),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const n=super.toJSON(e);return n.object.center=this.center.toArray(),n}}function Gl(t,e,n,i,r,s){Js.subVectors(t,n).addScalar(.5).multiply(i),r!==void 0?(oo.x=s*Js.x-r*Js.y,oo.y=r*Js.x+s*Js.y):oo.copy(Js),t.copy(e),t.x+=oo.x,t.y+=oo.y,t.applyMatrix4(Vx)}const ar=new V,qf=new V,Vl=new V,Wl=new V;class om{constructor(e=new V,n=new V(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ar)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=ar.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(ar.copy(this.origin).addScaledVector(this.direction,n),ar.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){qf.copy(e).add(n).multiplyScalar(.5),Vl.copy(n).sub(e).normalize(),Wl.copy(this.origin).sub(qf);const s=e.distanceTo(n)*.5,a=-this.direction.dot(Vl),o=Wl.dot(this.direction),l=-Wl.dot(Vl),u=Wl.lengthSq(),f=Math.abs(1-a*a);let h,c,m,v;if(f>0)if(h=a*l-o,c=a*o-l,v=s*f,h>=0)if(c>=-v)if(c<=v){const y=1/f;h*=y,c*=y,m=h*(h+a*c+2*o)+c*(a*h+c+2*l)+u}else c=s,h=Math.max(0,-(a*c+o)),m=-h*h+c*(c+2*l)+u;else c=-s,h=Math.max(0,-(a*c+o)),m=-h*h+c*(c+2*l)+u;else c<=-v?(h=Math.max(0,-(-a*s+o)),c=h>0?-s:Math.min(Math.max(-s,-l),s),m=-h*h+c*(c+2*l)+u):c<=v?(h=0,c=Math.min(Math.max(-s,-l),s),m=c*(c+2*l)+u):(h=Math.max(0,-(a*s+o)),c=h>0?s:Math.min(Math.max(-s,-l),s),m=-h*h+c*(c+2*l)+u);else c=a>0?-s:s,h=Math.max(0,-(a*c+o)),m=-h*h+c*(c+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(qf).addScaledVector(Vl,c),m}intersectSphere(e,n){if(e.radius<0)return null;ar.subVectors(e.center,this.origin);const i=ar.dot(this.direction),r=ar.dot(ar)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,l;const u=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,c=this.origin;return u>=0?(i=(e.min.x-c.x)*u,r=(e.max.x-c.x)*u):(i=(e.max.x-c.x)*u,r=(e.min.x-c.x)*u),f>=0?(s=(e.min.y-c.y)*f,a=(e.max.y-c.y)*f):(s=(e.max.y-c.y)*f,a=(e.min.y-c.y)*f),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-c.z)*h,l=(e.max.z-c.z)*h):(o=(e.max.z-c.z)*h,l=(e.min.z-c.z)*h),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,ar)!==null}intersectTriangle(e,n,i,r,s){const a=this.origin,o=this.direction,l=o.x,u=o.y,f=o.z,h=e.x-a.x,c=e.y-a.y,m=e.z-a.z,v=n.x-a.x,y=n.y-a.y,p=n.z-a.z,d=i.x-a.x,g=i.y-a.y,x=i.z-a.z,M=Math.abs(l),w=Math.abs(u),E=Math.abs(f);let _,S,R,A,D,F,G,L,U,k,C,I;if(M>=w&&M>=E?(R=l,F=h,U=v,I=d,l>=0?(_=u,S=f,A=c,D=m,G=y,L=p,k=g,C=x):(_=f,S=u,A=m,D=c,G=p,L=y,k=x,C=g)):w>=E?(R=u,F=c,U=y,I=g,u>=0?(_=f,S=l,A=m,D=h,G=p,L=v,k=x,C=d):(_=l,S=f,A=h,D=m,G=v,L=p,k=d,C=x)):(R=f,F=m,U=p,I=x,f>=0?(_=l,S=u,A=h,D=c,G=v,L=y,k=d,C=g):(_=u,S=l,A=c,D=h,G=y,L=v,k=g,C=d)),R===0)return null;const N=_/R,W=S/R,q=1/R,oe=A-N*F,Se=D-W*F,Z=G-N*U,H=L-W*U,ne=k-N*I,ie=C-W*I,le=ne*H-ie*Z,ve=oe*ie-Se*ne,X=Z*Se-H*oe;if(r){if(le<0||ve<0||X<0)return null}else if((le<0||ve<0||X<0)&&(le>0||ve>0||X>0))return null;const re=le+ve+X;if(re===0)return null;const K=q*(le*F+ve*U+X*I);return(re>0?K<0:K>0)?null:this.at(K/re,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class jr extends Bi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=Bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const tg=new ht,us=new om,Xl=new Os,ng=new V,Yl=new V,ql=new V,$l=new V,$f=new V,Kl=new V,ig=new V,Zl=new V;class mt extends kt{constructor(e=new Rt,n=new jr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Kl.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const f=o[l],h=s[l];f!==0&&($f.fromBufferAttribute(h,e),a?Kl.addScaledVector($f,f):Kl.addScaledVector($f.sub(n),f))}n.add(Kl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xl.copy(i.boundingSphere),Xl.applyMatrix4(s),us.copy(e.ray).recast(e.near),!(Xl.containsPoint(us.origin)===!1&&(us.intersectSphere(Xl,ng)===null||us.origin.distanceToSquared(ng)>(e.far-e.near)**2))&&(tg.copy(s).invert(),us.copy(e.ray).applyMatrix4(tg),!(i.boundingBox!==null&&us.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,us)))}_computeIntersections(e,n,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,u=s.attributes.uv,f=s.attributes.uv1,h=s.attributes.normal,c=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,y=c.length;v<y;v++){const p=c[v],d=a[p.materialIndex],g=Math.max(p.start,m.start),x=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let M=g,w=x;M<w;M+=3){const E=o.getX(M),_=o.getX(M+1),S=o.getX(M+2);r=Ql(this,d,e,i,u,f,h,E,_,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=p.materialIndex,n.push(r))}}else{const v=Math.max(0,m.start),y=Math.min(o.count,m.start+m.count);for(let p=v,d=y;p<d;p+=3){const g=o.getX(p),x=o.getX(p+1),M=o.getX(p+2);r=Ql(this,a,e,i,u,f,h,g,x,M),r&&(r.faceIndex=Math.floor(p/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,y=c.length;v<y;v++){const p=c[v],d=a[p.materialIndex],g=Math.max(p.start,m.start),x=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let M=g,w=x;M<w;M+=3){const E=M,_=M+1,S=M+2;r=Ql(this,d,e,i,u,f,h,E,_,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=p.materialIndex,n.push(r))}}else{const v=Math.max(0,m.start),y=Math.min(l.count,m.start+m.count);for(let p=v,d=y;p<d;p+=3){const g=p,x=p+1,M=p+2;r=Ql(this,a,e,i,u,f,h,g,x,M),r&&(r.faceIndex=Math.floor(p/3),n.push(r))}}}}function ew(t,e,n,i,r,s,a,o){let l;if(e.side===En?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Ls,o),l===null)return null;Zl.copy(o),Zl.applyMatrix4(t.matrixWorld);const u=n.ray.origin.distanceTo(Zl);return u<n.near||u>n.far?null:{distance:u,point:Zl.clone(),object:t}}function Ql(t,e,n,i,r,s,a,o,l,u){t.getVertexPosition(o,Yl),t.getVertexPosition(l,ql),t.getVertexPosition(u,$l);const f=ew(t,e,n,i,Yl,ql,$l,ig);if(f){const h=new V;hi.getBarycoord(ig,Yl,ql,$l,h),r&&(f.uv=hi.getInterpolatedAttribute(r,o,l,u,h,new He)),s&&(f.uv1=hi.getInterpolatedAttribute(s,o,l,u,h,new He)),a&&(f.normal=hi.getInterpolatedAttribute(a,o,l,u,h,new V),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const c={a:o,b:l,c:u,normal:new V,materialIndex:0};hi.getNormal(Yl,ql,$l,c.normal),f.face=c,f.barycoord=h}return f}class Wx extends Tn{constructor(e=null,n=1,i=1,r,s,a,o,l,u=cn,f=cn,h,c){super(null,a,o,l,u,f,r,s,h,c),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class rg extends Ht{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const js=new ht,sg=new ht,Jl=[],ag=new rs,tw=new ht,uo=new mt,co=new Os;class ma extends mt{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new rg(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,tw)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new rs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,js),ag.copy(e.boundingBox).applyMatrix4(js),this.boundingBox.union(ag)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Os),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,js),co.copy(e.boundingSphere).applyMatrix4(js),this.boundingSphere.union(co)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(uo.geometry=this.geometry,uo.material=this.material,uo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),co.copy(this.boundingSphere),co.applyMatrix4(i),e.ray.intersectsSphere(co)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,js),sg.multiplyMatrices(i,js),uo.matrixWorld=sg,uo.raycast(e,Jl);for(let a=0,o=Jl.length;a<o;a++){const l=Jl[a];l.instanceId=s,l.object=this,n.push(l)}Jl.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new rg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Wx(new Float32Array(r*this.count),r,this.count,em,Ii));const s=this.morphTexture.source.data.data;let a=0;for(let u=0;u<i.length;u++)a+=i[u];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const cs=new Os,nw=new He(.5,.5),jl=new V;class sl{constructor(e=new Dr,n=new Dr,i=new Dr,r=new Dr,s=new Dr,a=new Dr){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Di,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],u=s[3],f=s[4],h=s[5],c=s[6],m=s[7],v=s[8],y=s[9],p=s[10],d=s[11],g=s[12],x=s[13],M=s[14],w=s[15];if(r[0].setComponents(u-a,m-f,d-v,w-g).normalize(),r[1].setComponents(u+a,m+f,d+v,w+g).normalize(),r[2].setComponents(u+o,m+h,d+y,w+x).normalize(),r[3].setComponents(u-o,m-h,d-y,w-x).normalize(),i)r[4].setComponents(l,c,p,M).normalize(),r[5].setComponents(u-l,m-c,d-p,w-M).normalize();else if(r[4].setComponents(u-l,m-c,d-p,w-M).normalize(),n===Di)r[5].setComponents(u+l,m+c,d+p,w+M).normalize();else if(n===rl)r[5].setComponents(l,c,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),cs.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(e){cs.center.set(0,0,0);const n=nw.distanceTo(e.center);return cs.radius=.7071067811865476+n,cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(jl.x=r.normal.x>0?e.max.x:e.min.x,jl.y=r.normal.y>0?e.max.y:e.min.y,jl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(jl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const og=new ht;class lm{constructor(){this.coordinateSystem=Di,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];og.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new sl),i[r].setFromProjectionMatrix(og,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new sl),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new lm().copy(this)}}class Xx extends Bi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const _c=new V,xc=new V,lg=new ht,fo=new om,eu=new Os,Kf=new V,ug=new V;class iw extends kt{constructor(e=new Rt,n=new Xx){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let r=1,s=n.count;r<s;r++)_c.fromBufferAttribute(n,r-1),xc.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=_c.distanceTo(xc);e.setAttribute("lineDistance",new je(i,1))}else qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),eu.copy(i.boundingSphere),eu.applyMatrix4(r),eu.radius+=s,e.ray.intersectsSphere(eu)===!1)return;lg.copy(r).invert(),fo.copy(e.ray).applyMatrix4(lg);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=this.isLineSegments?2:1,f=i.index,c=i.attributes.position;if(f!==null){const m=Math.max(0,a.start),v=Math.min(f.count,a.start+a.count);for(let y=m,p=v-1;y<p;y+=u){const d=f.getX(y),g=f.getX(y+1),x=tu(this,e,fo,l,d,g,y);x&&n.push(x)}if(this.isLineLoop){const y=f.getX(v-1),p=f.getX(m),d=tu(this,e,fo,l,y,p,v-1);d&&n.push(d)}}else{const m=Math.max(0,a.start),v=Math.min(c.count,a.start+a.count);for(let y=m,p=v-1;y<p;y+=u){const d=tu(this,e,fo,l,y,y+1,y);d&&n.push(d)}if(this.isLineLoop){const y=tu(this,e,fo,l,v-1,m,v-1);y&&n.push(y)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function tu(t,e,n,i,r,s,a){const o=t.geometry.attributes.position;if(_c.fromBufferAttribute(o,r),xc.fromBufferAttribute(o,s),n.distanceSqToSegment(_c,xc,Kf,ug)>i)return;Kf.applyMatrix4(t.matrixWorld);const u=e.ray.origin.distanceTo(Kf);if(!(u<e.near||u>e.far))return{distance:u,point:ug.clone().applyMatrix4(t.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:t}}const cg=new V,fg=new V;class Yx extends iw{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[];for(let r=0,s=n.count;r<s;r+=2)cg.fromBufferAttribute(n,r),fg.fromBufferAttribute(n,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+cg.distanceTo(fg);e.setAttribute("lineDistance",new je(i,1))}else qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class rw extends Bi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const dg=new ht,Vh=new om,nu=new Os,iu=new V;class sw extends kt{constructor(e=new Rt,n=new rw){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),nu.copy(i.boundingSphere),nu.applyMatrix4(r),nu.radius+=s,e.ray.intersectsSphere(nu)===!1)return;dg.copy(r).invert(),Vh.copy(e.ray).applyMatrix4(dg);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=i.index,h=i.attributes.position;if(u!==null){const c=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let v=c,y=m;v<y;v++){const p=u.getX(v);iu.fromBufferAttribute(h,p),hg(iu,p,l,r,e,n,this)}}else{const c=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let v=c,y=m;v<y;v++)iu.fromBufferAttribute(h,v),hg(iu,v,l,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function hg(t,e,n,i,r,s,a){const o=Vh.distanceSqToPoint(t);if(o<n){const l=new V;Vh.closestPointToPoint(t,l),l.applyMatrix4(i);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class qx extends Tn{constructor(e=[],n=Na,i,r,s,a,o,l,u,f){super(e,n,i,r,s,a,o,l,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class aw extends Tn{constructor(e,n,i,r,s,a,o,l,u){super(e,n,i,r,s,a,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Oa extends Tn{constructor(e,n,i=Ji,r,s,a,o=cn,l=cn,u,f=Jr,h=1){if(f!==Jr&&f!==Hr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const c={width:e,height:n,depth:h};super(c,r,s,a,o,l,f,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class $x extends Oa{constructor(e,n=Ji,i=Na,r,s,a=cn,o=cn,l,u=Jr){const f={width:e,height:e,depth:1},h=[f,f,f,f,f,f];super(e,e,n,i,r,s,a,o,l,u),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Kx extends Tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Li extends Rt{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],u=[],f=[],h=[];let c=0,m=0;v("z","y","x",-1,-1,i,n,e,a,s,0),v("z","y","x",1,-1,i,n,-e,a,s,1),v("x","z","y",1,1,e,i,n,r,a,2),v("x","z","y",1,-1,e,i,-n,r,a,3),v("x","y","z",1,-1,e,n,i,r,s,4),v("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new je(u,3)),this.setAttribute("normal",new je(f,3)),this.setAttribute("uv",new je(h,2));function v(y,p,d,g,x,M,w,E,_,S,R){const A=M/_,D=w/S,F=M/2,G=w/2,L=E/2,U=_+1,k=S+1;let C=0,I=0;const N=new V;for(let W=0;W<k;W++){const q=W*D-G;for(let oe=0;oe<U;oe++){const Se=oe*A-F;N[y]=Se*g,N[p]=q*x,N[d]=L,u.push(N.x,N.y,N.z),N[y]=0,N[p]=0,N[d]=E>0?1:-1,f.push(N.x,N.y,N.z),h.push(oe/_),h.push(1-W/S),C+=1}}for(let W=0;W<S;W++)for(let q=0;q<_;q++){const oe=c+q+U*W,Se=c+q+U*(W+1),Z=c+(q+1)+U*(W+1),H=c+(q+1)+U*W;l.push(oe,Se,H),l.push(Se,Z,H),I+=6}o.addGroup(m,I,R),m+=I,c+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Li(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class xs extends Rt{constructor(e=1,n=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:n,capSegments:i,radialSegments:r,heightSegments:s},n=Math.max(0,n),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const a=[],o=[],l=[],u=[],f=n/2,h=Math.PI/2*e,c=n,m=2*h+c,v=i*2+s,y=r+1,p=new V,d=new V;for(let g=0;g<=v;g++){let x=0,M=0,w=0,E=0;if(g<=i){const R=g/i,A=R*Math.PI/2;M=-f-e*Math.cos(A),w=e*Math.sin(A),E=-e*Math.cos(A),x=R*h}else if(g<=i+s){const R=(g-i)/s;M=-f+R*n,w=e,E=0,x=h+R*c}else{const R=(g-i-s)/i,A=R*Math.PI/2;M=f+e*Math.sin(A),w=e*Math.cos(A),E=e*Math.sin(A),x=h+c+R*h}const _=Math.max(0,Math.min(1,x/m));let S=0;g===0?S=.5/r:g===v&&(S=-.5/r);for(let R=0;R<=r;R++){const A=R/r,D=A*Math.PI*2,F=Math.sin(D),G=Math.cos(D);d.x=-w*G,d.y=M,d.z=w*F,o.push(d.x,d.y,d.z),p.set(-w*G,E,w*F),p.normalize(),l.push(p.x,p.y,p.z),u.push(A+S,_)}if(g>0){const R=(g-1)*y;for(let A=0;A<r;A++){const D=R+A,F=R+A+1,G=g*y+A,L=g*y+A+1;a.push(D,F,G),a.push(F,L,G)}}}this.setIndex(a),this.setAttribute("position",new je(o,3)),this.setAttribute("normal",new je(l,3)),this.setAttribute("uv",new je(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xs(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class ka extends Rt{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const s=[],a=[],o=[],l=[],u=new V,f=new He;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,c=3;h<=n;h++,c+=3){const m=i+h/n*r;u.x=e*Math.cos(m),u.y=e*Math.sin(m),a.push(u.x,u.y,u.z),o.push(0,0,1),f.x=(a[c]/e+1)/2,f.y=(a[c+1]/e+1)/2,l.push(f.x,f.y)}for(let h=1;h<=n;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new je(a,3)),this.setAttribute("normal",new je(o,3)),this.setAttribute("uv",new je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ka(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ct extends Rt{constructor(e=1,n=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const f=[],h=[],c=[],m=[];let v=0;const y=[],p=i/2;let d=0;g(),a===!1&&(e>0&&x(!0),n>0&&x(!1)),this.setIndex(f),this.setAttribute("position",new je(h,3)),this.setAttribute("normal",new je(c,3)),this.setAttribute("uv",new je(m,2));function g(){const M=new V,w=new V;let E=0;const _=(n-e)/i;for(let S=0;S<=s;S++){const R=[],A=S/s,D=A*(n-e)+e;for(let F=0;F<=r;F++){const G=F/r,L=G*l+o,U=Math.sin(L),k=Math.cos(L);w.x=D*U,w.y=-A*i+p,w.z=D*k,h.push(w.x,w.y,w.z),M.set(U,_,k).normalize(),c.push(M.x,M.y,M.z),m.push(G,1-A),R.push(v++)}y.push(R)}for(let S=0;S<r;S++)for(let R=0;R<s;R++){const A=y[R][S],D=y[R+1][S],F=y[R+1][S+1],G=y[R][S+1];(e>0||R!==0)&&(f.push(A,D,G),E+=3),(n>0||R!==s-1)&&(f.push(D,F,G),E+=3)}u.addGroup(d,E,0),d+=E}function x(M){const w=v,E=new He,_=new V;let S=0;const R=M===!0?e:n,A=M===!0?1:-1;for(let F=1;F<=r;F++)h.push(0,p*A,0),c.push(0,A,0),m.push(.5,.5),v++;const D=v;for(let F=0;F<=r;F++){const L=F/r*l+o,U=Math.cos(L),k=Math.sin(L);_.x=R*k,_.y=p*A,_.z=R*U,h.push(_.x,_.y,_.z),c.push(0,A,0),E.x=U*.5+.5,E.y=k*.5*A+.5,m.push(E.x,E.y),v++}for(let F=0;F<r;F++){const G=w+F,L=D+F;M===!0?f.push(L,L+1,G):f.push(L+1,L,G),S+=3}u.addGroup(d,S,M===!0?1:2),d+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ct(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class vr extends ct{constructor(e=1,n=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,n,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new vr(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Vc extends Rt{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};const s=[],a=[];o(r),u(i),f(),this.setAttribute("position",new je(s,3)),this.setAttribute("normal",new je(s.slice(),3)),this.setAttribute("uv",new je(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(g){const x=new V,M=new V,w=new V;for(let E=0;E<n.length;E+=3)m(n[E+0],x),m(n[E+1],M),m(n[E+2],w),l(x,M,w,g)}function l(g,x,M,w){const E=w+1,_=[];for(let S=0;S<=E;S++){_[S]=[];const R=g.clone().lerp(M,S/E),A=x.clone().lerp(M,S/E),D=E-S;for(let F=0;F<=D;F++)F===0&&S===E?_[S][F]=R:_[S][F]=R.clone().lerp(A,F/D)}for(let S=0;S<E;S++)for(let R=0;R<2*(E-S)-1;R++){const A=Math.floor(R/2);R%2===0?(c(_[S][A+1]),c(_[S+1][A]),c(_[S][A])):(c(_[S][A+1]),c(_[S+1][A+1]),c(_[S+1][A]))}}function u(g){const x=new V;for(let M=0;M<s.length;M+=3)x.x=s[M+0],x.y=s[M+1],x.z=s[M+2],x.normalize().multiplyScalar(g),s[M+0]=x.x,s[M+1]=x.y,s[M+2]=x.z}function f(){const g=new V;for(let x=0;x<s.length;x+=3){g.x=s[x+0],g.y=s[x+1],g.z=s[x+2];const M=p(g)/2/Math.PI+.5,w=d(g)/Math.PI+.5;a.push(M,1-w)}v(),h()}function h(){for(let g=0;g<a.length;g+=6){const x=a[g+0],M=a[g+2],w=a[g+4],E=Math.max(x,M,w),_=Math.min(x,M,w);E>.9&&_<.1&&(x<.2&&(a[g+0]+=1),M<.2&&(a[g+2]+=1),w<.2&&(a[g+4]+=1))}}function c(g){s.push(g.x,g.y,g.z)}function m(g,x){const M=g*3;x.x=e[M+0],x.y=e[M+1],x.z=e[M+2]}function v(){const g=new V,x=new V,M=new V,w=new V,E=new He,_=new He,S=new He;for(let R=0,A=0;R<s.length;R+=9,A+=6){g.set(s[R+0],s[R+1],s[R+2]),x.set(s[R+3],s[R+4],s[R+5]),M.set(s[R+6],s[R+7],s[R+8]),E.set(a[A+0],a[A+1]),_.set(a[A+2],a[A+3]),S.set(a[A+4],a[A+5]),w.copy(g).add(x).add(M).divideScalar(3);const D=p(w);y(E,A+0,g,D),y(_,A+2,x,D),y(S,A+4,M,D)}}function y(g,x,M,w){w<0&&g.x===1&&(a[x]=g.x-1),M.x===0&&M.z===0&&(a[x]=w/2/Math.PI+.5)}function p(g){return Math.atan2(g.z,-g.x)}function d(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vc(e.vertices,e.indices,e.radius,e.detail)}}class Wc extends Vc{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,e,n),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new Wc(e.radius,e.detail)}}class um extends Vc{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new um(e.radius,e.detail)}}class Ki extends Rt{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,a=n/2,o=Math.floor(i),l=Math.floor(r),u=o+1,f=l+1,h=e/o,c=n/l,m=[],v=[],y=[],p=[];for(let d=0;d<f;d++){const g=d*c-a;for(let x=0;x<u;x++){const M=x*h-s;v.push(M,-g,0),y.push(0,0,1),p.push(x/o),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let g=0;g<o;g++){const x=g+u*d,M=g+u*(d+1),w=g+1+u*(d+1),E=g+1+u*d;m.push(x,M,E),m.push(M,w,E)}this.setIndex(m),this.setAttribute("position",new je(v,3)),this.setAttribute("normal",new je(y,3)),this.setAttribute("uv",new je(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ki(e.width,e.height,e.widthSegments,e.heightSegments)}}class qt extends Rt{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let u=0;const f=[],h=new V,c=new V,m=[],v=[],y=[],p=[];for(let d=0;d<=i;d++){const g=[],x=d/i,M=a+x*o,w=e*Math.cos(M),E=Math.sqrt(e*e-w*w);let _=0;d===0&&a===0?_=.5/n:d===i&&l===Math.PI&&(_=-.5/n);for(let S=0;S<=n;S++){const R=S/n,A=r+R*s;h.x=-E*Math.cos(A),h.y=w,h.z=E*Math.sin(A),v.push(h.x,h.y,h.z),c.copy(h).normalize(),y.push(c.x,c.y,c.z),p.push(R+_,1-x),g.push(u++)}f.push(g)}for(let d=0;d<i;d++)for(let g=0;g<n;g++){const x=f[d][g+1],M=f[d][g],w=f[d+1][g],E=f[d+1][g+1];(d!==0||a>0)&&m.push(x,M,E),(d!==i-1||l<Math.PI)&&m.push(M,w,E)}this.setIndex(m),this.setAttribute("position",new je(v,3)),this.setAttribute("normal",new je(y,3)),this.setAttribute("uv",new je(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Un extends Rt{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],f=[],h=[],c=new V,m=new V,v=new V;for(let y=0;y<=i;y++){const p=a+y/i*o;for(let d=0;d<=r;d++){const g=d/r*s;m.x=(e+n*Math.cos(p))*Math.cos(g),m.y=(e+n*Math.cos(p))*Math.sin(g),m.z=n*Math.sin(p),u.push(m.x,m.y,m.z),c.x=e*Math.cos(g),c.y=e*Math.sin(g),v.subVectors(m,c).normalize(),f.push(v.x,v.y,v.z),h.push(d/r),h.push(y/i)}}for(let y=1;y<=i;y++)for(let p=1;p<=r;p++){const d=(r+1)*y+p-1,g=(r+1)*(y-1)+p-1,x=(r+1)*(y-1)+p,M=(r+1)*y+p;l.push(d,g,M),l.push(g,x,M)}this.setIndex(l),this.setAttribute("position",new je(u,3)),this.setAttribute("normal",new je(f,3)),this.setAttribute("uv",new je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Un(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function za(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(pg(r))r.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(pg(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function Dn(t){const e={};for(let n=0;n<t.length;n++){const i=za(t[n]);for(const r in i)e[r]=i[r]}return e}function pg(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function ow(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Zx(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const al={clone:za,merge:Dn};var lw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fn extends Bi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lw,this.fragmentShader=uw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=za(e.uniforms),this.uniformsGroups=ow(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new Xe().setHex(r.value);break;case"v2":this.uniforms[i].value=new He().fromArray(r.value);break;case"v3":this.uniforms[i].value=new V().fromArray(r.value);break;case"v4":this.uniforms[i].value=new It().fromArray(r.value);break;case"m3":this.uniforms[i].value=new $e().fromArray(r.value);break;case"m4":this.uniforms[i].value=new ht().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Qx extends fn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class wn extends Bi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fa,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class cw extends Bi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Xe(16777215),this.specular=new Xe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fa,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=Bc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class mg extends Bi{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Xe(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fa,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class fw extends Bi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fa,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=Bc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class dw extends Bi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class hw extends Bi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Xc extends kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class Jx extends Xc{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const Zf=new ht,gg=new V,vg=new V;class jx{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sl,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new It(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;gg.setFromMatrixPosition(e.matrixWorld),n.position.copy(gg),vg.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(vg),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){Zf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Zf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===rl||e.reversedDepth?n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,1,0,0,0,0,1):n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,.5,.5,0,0,0,1),n.multiply(Zf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ru=new V,su=new is,Vi=new V;class ey extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=Di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ru,su,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ru,su,Vi.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(ru,su,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ru,su,Vi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Pr=new V,_g=new He,xg=new He;class ei extends ey{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Hh*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(bf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hh*2*Math.atan(Math.tan(bf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Pr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pr.x,Pr.y).multiplyScalar(-e/Pr.z),Pr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Pr.x,Pr.y).multiplyScalar(-e/Pr.z)}getViewSize(e,n){return this.getViewBounds(e,_g,xg),n.subVectors(xg,_g)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(bf*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,u=a.fullHeight;s+=a.offsetX*r/l,n-=a.offsetY*i/u,r*=a.width/l,i*=a.height/u}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class pw extends jx{constructor(){super(new ei(90,1,.5,500)),this.isPointLightShadow=!0}}class Eo extends Xc{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new pw}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class cm extends ey{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,a=s+u*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class mw extends jx{constructor(){super(new cm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Wh extends Xc{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new mw}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const ea=-90,ta=1;class Xh extends kt{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new ei(ea,ta,e,n);r.layers=this.layers,this.add(r);const s=new ei(ea,ta,e,n);s.layers=this.layers,this.add(s);const a=new ei(ea,ta,e,n);a.layers=this.layers,this.add(a);const o=new ei(ea,ta,e,n);o.layers=this.layers,this.add(o);const l=new ei(ea,ta,e,n);l.layers=this.layers,this.add(l);const u=new ei(ea,ta,e,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,l]=n;for(const u of n)this.remove(u);if(e===Di)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===rl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of n)this.add(u),u.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,u,f]=this.children,h=e.getRenderTarget(),c=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,2,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,3,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(n,f),e.setRenderTarget(h,c,m),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class gw extends ei{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class vw{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=_w.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function _w(){this._document.hidden===!1&&this.reset()}function yg(t,e,n,i){const r=xw(i);switch(n){case Cx:return t*e;case em:return t*e/r.components*r.byteLength;case tm:return t*e/r.components*r.byteLength;case Is:return t*e*2/r.components*r.byteLength;case nm:return t*e*2/r.components*r.byteLength;case Px:return t*e*3/r.components*r.byteLength;case $i:return t*e*4/r.components*r.byteLength;case im:return t*e*4/r.components*r.byteLength;case Lu:case Iu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Du:case Nu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case dh:case ph:return Math.max(t,16)*Math.max(e,8)/4;case fh:case hh:return Math.max(t,8)*Math.max(e,8)/2;case mh:case gh:case _h:case xh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case vh:case cc:case yh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Mh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Sh:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case wh:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Eh:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Th:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case bh:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Ah:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Rh:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Ch:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Ph:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Lh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Ih:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Dh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Nh:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Uh:case Fh:case Oh:return Math.ceil(t/4)*Math.ceil(e/4)*16;case kh:case zh:return Math.ceil(t/4)*Math.ceil(e/4)*8;case fc:case Bh:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function xw(t){switch(t){case ti:case Tx:return{byteLength:1,components:1};case il:case bx:case On:return{byteLength:2,components:1};case Jp:case jp:return{byteLength:2,components:4};case Ji:case Qp:case Ii:return{byteLength:4,components:1};case Ax:case Rx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wp}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ty(){let t=null,e=!1,n=null,i=null;function r(s,a){i=t.requestAnimationFrame(r),n(s,a)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function yw(t){const e=new WeakMap;function n(o,l){const u=o.array,f=o.usage,h=u.byteLength,c=t.createBuffer();t.bindBuffer(l,c),t.bufferData(l,u,f),o.onUploadCallback();let m;if(u instanceof Float32Array)m=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=t.HALF_FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?m=t.HALF_FLOAT:m=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=t.SHORT;else if(u instanceof Uint32Array)m=t.UNSIGNED_INT;else if(u instanceof Int32Array)m=t.INT;else if(u instanceof Int8Array)m=t.BYTE;else if(u instanceof Uint8Array)m=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:c,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,u){const f=l.array,h=l.updateRanges;if(t.bindBuffer(u,o),h.length===0)t.bufferSubData(u,0,f);else{h.sort((m,v)=>m.start-v.start);let c=0;for(let m=1;m<h.length;m++){const v=h[c],y=h[m];y.start<=v.start+v.count+1?v.count=Math.max(v.count,y.start+y.count-v.start):(++c,h[c]=y)}h.length=c+1;for(let m=0,v=h.length;m<v;m++){const y=h[m];t.bufferSubData(u,y.start*f.BYTES_PER_ELEMENT,f,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const u=e.get(o);if(u===void 0)e.set(o,n(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,o,l),u.version=o.version}}return{get:r,remove:s,update:a}}var Mw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sw=`#ifdef USE_ALPHAHASH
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
#endif`,ww=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ew=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bw=`#ifdef USE_ALPHATEST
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
#endif`,Rw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cw=`#ifdef USE_BATCHING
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
#endif`,Pw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Iw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dw=`float G_BlinnPhong_Implicit( ) {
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
#endif`,Uw=`#ifdef USE_BUMPMAP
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
#endif`,Fw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ow=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ww=`#define PI 3.141592653589793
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
} // validated`,Xw=`vec3 transformedNormal = objectNormal;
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
#endif`,Yw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$w=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zw="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jw=`#ifdef USE_ENVMAP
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
#endif`,jw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,eE=`#ifdef USE_ENVMAP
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
#endif`,tE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nE=`#ifdef USE_ENVMAP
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
#endif`,iE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,aE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,oE=`#ifdef USE_GRADIENTMAP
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
}`,lE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,uE=`LambertMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fE=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,dE=`#ifdef USE_ENVMAP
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
#endif`,hE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vE=`PhysicalMaterial material;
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
#endif`,_E=`uniform sampler2D dfgLUT;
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
}`,xE=`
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
#endif`,yE=`#if defined( RE_IndirectDiffuse )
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
#endif`,SE=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,wE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,EE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,TE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,AE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,RE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,CE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,PE=`#if defined( USE_POINTS_UV )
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
#endif`,LE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,IE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,DE=`#ifdef USE_INSTANCING_MORPH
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
#endif`,UE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,FE=`#ifdef USE_MORPHTARGETS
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
#endif`,OE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
#endif`,BE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,HE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,GE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,VE=`#ifdef USE_NORMALMAP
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
#endif`,WE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,XE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,YE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$E=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,KE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ZE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,QE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,JE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,eT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sT=`float getShadowMask() {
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
}`,aT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,oT=`#ifdef USE_SKINNING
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
#endif`,lT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uT=`#ifdef USE_SKINNING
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
#endif`,fT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pT=`#ifdef USE_TRANSMISSION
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
#endif`,mT=`#ifdef USE_TRANSMISSION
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
#endif`,gT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_T=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const yT=`varying vec2 vUv;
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
}`,ST=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wT=`uniform float backgroundBlurriness;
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
}`,ET=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,TT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bT=`#include <common>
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
}`,RT=`#define DISTANCE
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
}`,CT=`#define DISTANCE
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
}`,PT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,LT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,IT=`uniform float scale;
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
}`,DT=`uniform vec3 diffuse;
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
}`,UT=`uniform vec3 diffuse;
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
}`,FT=`#define LAMBERT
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
}`,OT=`#define LAMBERT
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
}`,kT=`#define MATCAP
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
}`,BT=`#define NORMAL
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
}`,HT=`#define NORMAL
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
}`,GT=`#define PHONG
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
}`,VT=`#define PHONG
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
}`,WT=`#define STANDARD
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
}`,XT=`#define STANDARD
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
}`,YT=`#define TOON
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
}`,qT=`#define TOON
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
}`,$T=`uniform float size;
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
}`,KT=`uniform vec3 diffuse;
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
}`,ZT=`#include <common>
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
}`,QT=`uniform vec3 color;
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
}`,JT=`uniform float rotation;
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
}`,jT=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:Mw,alphahash_pars_fragment:Sw,alphamap_fragment:ww,alphamap_pars_fragment:Ew,alphatest_fragment:Tw,alphatest_pars_fragment:bw,aomap_fragment:Aw,aomap_pars_fragment:Rw,batching_pars_vertex:Cw,batching_vertex:Pw,begin_vertex:Lw,beginnormal_vertex:Iw,bsdfs:Dw,iridescence_fragment:Nw,bumpmap_pars_fragment:Uw,clipping_planes_fragment:Fw,clipping_planes_pars_fragment:Ow,clipping_planes_pars_vertex:kw,clipping_planes_vertex:zw,color_fragment:Bw,color_pars_fragment:Hw,color_pars_vertex:Gw,color_vertex:Vw,common:Ww,defaultnormal_vertex:Xw,displacementmap_pars_vertex:Yw,displacementmap_vertex:qw,emissivemap_fragment:$w,emissivemap_pars_fragment:Kw,colorspace_fragment:Zw,colorspace_pars_fragment:Qw,envmap_fragment:Jw,envmap_common_pars_fragment:jw,envmap_pars_fragment:eE,envmap_pars_vertex:tE,envmap_physical_pars_fragment:dE,envmap_vertex:nE,fog_vertex:iE,fog_pars_vertex:rE,fog_fragment:sE,fog_pars_fragment:aE,gradientmap_pars_fragment:oE,lightmap_pars_fragment:lE,lights_lambert_fragment:uE,lights_lambert_pars_fragment:cE,lights_pars_begin:fE,lights_toon_fragment:hE,lights_toon_pars_fragment:pE,lights_phong_fragment:mE,lights_phong_pars_fragment:gE,lights_physical_fragment:vE,lights_physical_pars_fragment:_E,lights_fragment_begin:xE,lights_fragment_maps:yE,lights_fragment_end:ME,lightprobes_pars_fragment:SE,logdepthbuf_fragment:wE,logdepthbuf_pars_fragment:EE,logdepthbuf_pars_vertex:TE,logdepthbuf_vertex:bE,map_fragment:AE,map_pars_fragment:RE,map_particle_fragment:CE,map_particle_pars_fragment:PE,metalnessmap_fragment:LE,metalnessmap_pars_fragment:IE,morphinstance_vertex:DE,morphcolor_vertex:NE,morphnormal_vertex:UE,morphtarget_pars_vertex:FE,morphtarget_vertex:OE,normal_fragment_begin:kE,normal_fragment_maps:zE,normal_pars_fragment:BE,normal_pars_vertex:HE,normal_vertex:GE,normalmap_pars_fragment:VE,clearcoat_normal_fragment_begin:WE,clearcoat_normal_fragment_maps:XE,clearcoat_pars_fragment:YE,iridescence_pars_fragment:qE,opaque_fragment:$E,packing:KE,premultiplied_alpha_fragment:ZE,project_vertex:QE,dithering_fragment:JE,dithering_pars_fragment:jE,roughnessmap_fragment:eT,roughnessmap_pars_fragment:tT,shadowmap_pars_fragment:nT,shadowmap_pars_vertex:iT,shadowmap_vertex:rT,shadowmask_pars_fragment:sT,skinbase_vertex:aT,skinning_pars_vertex:oT,skinning_vertex:lT,skinnormal_vertex:uT,specularmap_fragment:cT,specularmap_pars_fragment:fT,tonemapping_fragment:dT,tonemapping_pars_fragment:hT,transmission_fragment:pT,transmission_pars_fragment:mT,uv_pars_fragment:gT,uv_pars_vertex:vT,uv_vertex:_T,worldpos_vertex:xT,background_vert:yT,background_frag:MT,backgroundCube_vert:ST,backgroundCube_frag:wT,cube_vert:ET,cube_frag:TT,depth_vert:bT,depth_frag:AT,distance_vert:RT,distance_frag:CT,equirect_vert:PT,equirect_frag:LT,linedashed_vert:IT,linedashed_frag:DT,meshbasic_vert:NT,meshbasic_frag:UT,meshlambert_vert:FT,meshlambert_frag:OT,meshmatcap_vert:kT,meshmatcap_frag:zT,meshnormal_vert:BT,meshnormal_frag:HT,meshphong_vert:GT,meshphong_frag:VT,meshphysical_vert:WT,meshphysical_frag:XT,meshtoon_vert:YT,meshtoon_frag:qT,points_vert:$T,points_frag:KT,shadow_vert:ZT,shadow_frag:QT,sprite_vert:JT,sprite_frag:jT},Ie={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Yi={basic:{uniforms:Dn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:Dn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:Dn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:Dn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:Dn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:Dn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:Dn([Ie.points,Ie.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:Dn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:Dn([Ie.common,Ie.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:Dn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:Dn([Ie.sprite,Ie.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:Dn([Ie.common,Ie.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:Dn([Ie.lights,Ie.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Yi.physical={uniforms:Dn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};const au={r:0,b:0,g:0},e2=new ht,ny=new $e;ny.set(-1,0,0,0,1,0,0,0,1);function t2(t,e,n,i,r,s){const a=new Xe(0);let o=r===!0?0:1,l,u,f=null,h=0,c=null;function m(g){let x=g.isScene===!0?g.background:null;if(x&&x.isTexture){const M=g.backgroundBlurriness>0;x=e.get(x,M)}return x}function v(g){let x=!1;const M=m(g);M===null?p(a,o):M&&M.isColor&&(p(M,1),x=!0);const w=t.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function y(g,x){const M=m(x);M&&M.isCubeTexture?(u===void 0&&(u=new mt(new Li(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:za(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=M,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(e2.makeRotationFromEuler(x.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(ny),u.material.toneMapped=it.getTransfer(M.colorSpace)!==dt,(f!==M||h!==M.version||c!==t.toneMapping)&&(u.material.needsUpdate=!0,f=M,h=M.version,c=t.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new mt(new Ki(2,2),new fn({name:"BackgroundMaterial",uniforms:za(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:Ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=it.getTransfer(M.colorSpace)!==dt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||h!==M.version||c!==t.toneMapping)&&(l.material.needsUpdate=!0,f=M,h=M.version,c=t.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function p(g,x){g.getRGB(au,Zx(t)),n.buffers.color.setClear(au.r,au.g,au.b,x,s)}function d(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(g,x=1){a.set(g),o=x,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(g){o=g,p(a,o)},render:v,addToRenderList:y,dispose:d}}function n2(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=c(null);let s=r,a=!1;function o(D,F,G,L,U){let k=!1;const C=h(D,L,G,F);s!==C&&(s=C,u(s.object)),k=m(D,L,G,U),k&&v(D,L,G,U),U!==null&&e.update(U,t.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,M(D,F,G,L),U!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return t.createVertexArray()}function u(D){return t.bindVertexArray(D)}function f(D){return t.deleteVertexArray(D)}function h(D,F,G,L){const U=L.wireframe===!0;let k=i[F.id];k===void 0&&(k={},i[F.id]=k);const C=D.isInstancedMesh===!0?D.id:0;let I=k[C];I===void 0&&(I={},k[C]=I);let N=I[G.id];N===void 0&&(N={},I[G.id]=N);let W=N[U];return W===void 0&&(W=c(l()),N[U]=W),W}function c(D){const F=[],G=[],L=[];for(let U=0;U<n;U++)F[U]=0,G[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:G,attributeDivisors:L,object:D,attributes:{},index:null}}function m(D,F,G,L){const U=s.attributes,k=F.attributes;let C=0;const I=G.getAttributes();for(const N in I)if(I[N].location>=0){const q=U[N];let oe=k[N];if(oe===void 0&&(N==="instanceMatrix"&&D.instanceMatrix&&(oe=D.instanceMatrix),N==="instanceColor"&&D.instanceColor&&(oe=D.instanceColor)),q===void 0||q.attribute!==oe||oe&&q.data!==oe.data)return!0;C++}return s.attributesNum!==C||s.index!==L}function v(D,F,G,L){const U={},k=F.attributes;let C=0;const I=G.getAttributes();for(const N in I)if(I[N].location>=0){let q=k[N];q===void 0&&(N==="instanceMatrix"&&D.instanceMatrix&&(q=D.instanceMatrix),N==="instanceColor"&&D.instanceColor&&(q=D.instanceColor));const oe={};oe.attribute=q,q&&q.data&&(oe.data=q.data),U[N]=oe,C++}s.attributes=U,s.attributesNum=C,s.index=L}function y(){const D=s.newAttributes;for(let F=0,G=D.length;F<G;F++)D[F]=0}function p(D){d(D,0)}function d(D,F){const G=s.newAttributes,L=s.enabledAttributes,U=s.attributeDivisors;G[D]=1,L[D]===0&&(t.enableVertexAttribArray(D),L[D]=1),U[D]!==F&&(t.vertexAttribDivisor(D,F),U[D]=F)}function g(){const D=s.newAttributes,F=s.enabledAttributes;for(let G=0,L=F.length;G<L;G++)F[G]!==D[G]&&(t.disableVertexAttribArray(G),F[G]=0)}function x(D,F,G,L,U,k,C){C===!0?t.vertexAttribIPointer(D,F,G,U,k):t.vertexAttribPointer(D,F,G,L,U,k)}function M(D,F,G,L){y();const U=L.attributes,k=G.getAttributes(),C=F.defaultAttributeValues;for(const I in k){const N=k[I];if(N.location>=0){let W=U[I];if(W===void 0&&(I==="instanceMatrix"&&D.instanceMatrix&&(W=D.instanceMatrix),I==="instanceColor"&&D.instanceColor&&(W=D.instanceColor)),W!==void 0){const q=W.normalized,oe=W.itemSize,Se=e.get(W);if(Se===void 0)continue;const Z=Se.buffer,H=Se.type,ne=Se.bytesPerElement,ie=H===t.INT||H===t.UNSIGNED_INT||W.gpuType===Qp;if(W.isInterleavedBufferAttribute){const le=W.data,ve=le.isInterleavedBuffer===!0?le.stride:le.itemSize,X=W.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let re=0;re<N.locationSize;re++)d(N.location+re,le.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let re=0;re<N.locationSize;re++)p(N.location+re);t.bindBuffer(t.ARRAY_BUFFER,Z);for(let re=0;re<N.locationSize;re++)x(N.location+re,oe/N.locationSize,H,q,ve*ne,(X+oe/N.locationSize*re)*ne,ie)}else{if(W.isInstancedBufferAttribute){for(let le=0;le<N.locationSize;le++)d(N.location+le,W.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let le=0;le<N.locationSize;le++)p(N.location+le);t.bindBuffer(t.ARRAY_BUFFER,Z);for(let le=0;le<N.locationSize;le++)x(N.location+le,oe/N.locationSize,H,q,oe*ne,oe/N.locationSize*le*ne,ie)}}else if(C!==void 0){const q=C[I];if(q!==void 0)switch(q.length){case 2:t.vertexAttrib2fv(N.location,q);break;case 3:t.vertexAttrib3fv(N.location,q);break;case 4:t.vertexAttrib4fv(N.location,q);break;default:t.vertexAttrib1fv(N.location,q)}}}}g()}function w(){R();for(const D in i){const F=i[D];for(const G in F){const L=F[G];for(const U in L){const k=L[U];for(const C in k)f(k[C].object),delete k[C];delete L[U]}}delete i[D]}}function E(D){if(i[D.id]===void 0)return;const F=i[D.id];for(const G in F){const L=F[G];for(const U in L){const k=L[U];for(const C in k)f(k[C].object),delete k[C];delete L[U]}}delete i[D.id]}function _(D){for(const F in i){const G=i[F];for(const L in G){const U=G[L];if(U[D.id]===void 0)continue;const k=U[D.id];for(const C in k)f(k[C].object),delete k[C];delete U[D.id]}}}function S(D){for(const F in i){const G=i[F],L=D.isInstancedMesh===!0?D.id:0,U=G[L];if(U!==void 0){for(const k in U){const C=U[k];for(const I in C)f(C[I].object),delete C[I];delete U[k]}delete G[L],Object.keys(G).length===0&&delete i[F]}}}function R(){A(),a=!0,s!==r&&(s=r,u(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:p,disableUnusedAttributes:g}}function i2(t,e,n){let i;function r(l){i=l}function s(l,u){t.drawArrays(i,l,u),n.update(u,i,1)}function a(l,u,f){f!==0&&(t.drawArraysInstanced(i,l,u,f),n.update(u,i,f))}function o(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,f);let c=0;for(let m=0;m<f;m++)c+=u[m];n.update(c,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function r2(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(_){return!(_!==$i&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const S=_===On&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==ti&&_!==Ii&&!S&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=n.precision!==void 0?n.precision:"highp";const f=l(u);f!==u&&(qe("WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);const h=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=n.logarithmicDepthBuffer===!0&&h===!1;n.reversedDepthBuffer===!0&&h===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&h===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const m=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_TEXTURE_SIZE),p=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),d=t.getParameter(t.MAX_VERTEX_ATTRIBS),g=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),x=t.getParameter(t.MAX_VARYING_VECTORS),M=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),w=t.getParameter(t.MAX_SAMPLES),E=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:c,reversedDepthBuffer:h,maxTextures:m,maxVertexTextures:v,maxTextureSize:y,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:g,maxVaryings:x,maxFragmentUniforms:M,maxSamples:w,samples:E}}function s2(t){const e=this;let n=null,i=0,r=!1,s=!1;const a=new Dr,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,c){const m=h.length!==0||c||i!==0||r;return r=c,i=h.length,m},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,c){n=f(h,c,0)},this.setState=function(h,c,m){const v=h.clippingPlanes,y=h.clipIntersection,p=h.clipShadows,d=t.get(h);if(!r||v===null||v.length===0||s&&!p)s?f(null):u();else{const g=s?0:i,x=g*4;let M=d.clippingState||null;l.value=M,M=f(v,c,x,m);for(let w=0;w!==x;++w)M[w]=n[w];d.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=g}};function u(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(h,c,m,v){const y=h!==null?h.length:0;let p=null;if(y!==0){if(p=l.value,v!==!0||p===null){const d=m+y*4,g=c.matrixWorldInverse;o.getNormalMatrix(g),(p===null||p.length<d)&&(p=new Float32Array(d));for(let x=0,M=m;x!==y;++x,M+=4)a.copy(h[x]).applyMatrix4(g,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}class fm extends kn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new qx(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Li(5,5,5),s=new fn({name:"CubemapFromEquirect",uniforms:za(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:En,blending:ws});s.uniforms.tEquirect.value=n;const a=new mt(r,s),o=n.minFilter;return n.minFilter===Br&&(n.minFilter=Wn),new Xh(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}}const Mg=256,a2=3,o2=20,iy=256,ry=16,l2=3,u2=new V,c2=new Xe;class ol{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Xh(1,10,null),this._boxMesh=new mt(new Li(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:a=256,position:o=u2}=s,l=this._renderer;this._setSize(a);const u=this._allocateTarget(),f=this._getSourceTarget(!0);n>0&&(f.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,c=l.autoClearColor,m=l.autoClearDepth,v=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(c2));const p=new Xh(i,r,f);return p.position.copy(o),p.update(l,e),l.autoClear=h,l.autoClearColor=c,l.autoClearDepth=m,l.autoClearStencil=v,e.background=y,n>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(u,n)),this._applyPMREM(u),u}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(Mg,DS(e))}_fromTexture(e,n){e.mapping===Na||e.mapping===tl?this._setSize(e.image.length===0?Mg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=Sg(e,!1,!1),i=Math.log2(e)-a2;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Sg(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const a=e.width>>n;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===Na||e.mapping===tl?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eg()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wg()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=f2(),this._integrationMaterial=d2());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/ry);for(let a=0;a<=i;a++){const o=ol.lodToRoughness(a,i);if(a>i-l2)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(n)+.5*Math.log2(6/(iy*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=h2());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function Sg(t,e,n){return new fm(t,{minFilter:Br,generateMipmaps:e,type:On,colorSpace:dc,depthBuffer:n})}function hl(t,e,n){return new fn({name:t,uniforms:e,vertexShader:Je.cube_vert,fragmentShader:n,side:En,blending:ws,depthTest:!1,depthWrite:!1})}function f2(){return hl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${iy}u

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
	`)}function d2(){return hl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ry}},`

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
	`)}function h2(){return hl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${o2}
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
	`)}function wg(){return hl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Eg(){return hl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function p2(t){let e=new WeakMap,n=new WeakMap,i=null;function r(c,m=!1){return c==null?null:m?a(c):s(c)}function s(c){if(c&&c.isTexture){const m=c.mapping;if(m===Mf||m===Sf)if(e.has(c)){const v=e.get(c).texture;return o(v,c.mapping)}else{const v=c.image;if(v&&v.height>0){const y=new fm(v.height);return y.fromEquirectangularTexture(t,c),e.set(c,y),c.addEventListener("dispose",u),o(y.texture,c.mapping)}else return null}}return c}function a(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){const m=c.mapping,v=m===Mf||m===Sf,y=m===Na||m===tl;if(v||y){let p=n.get(c);const d=p!==void 0?p.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==d)return i===null&&(i=new ol(t)),p=v?i.fromEquirectangular(c,p):i.fromCubemap(c,p),p.texture.pmremVersion=c.pmremVersion,n.set(c,p),p.texture;if(p!==void 0)return p.texture;{const g=c.image;return v&&g&&g.height>0||y&&g&&l(g)?(i===null&&(i=new ol(t)),p=v?i.fromEquirectangular(c):i.fromCubemap(c),p.texture.pmremVersion=c.pmremVersion,n.set(c,p),c.addEventListener("dispose",f),p.texture):null}}}return c}function o(c,m){return m===Mf?c.mapping=Na:m===Sf&&(c.mapping=tl),c}function l(c){let m=0;const v=6;for(let y=0;y<v;y++)c[y]!==void 0&&m++;return m===v}function u(c){const m=c.target;m.removeEventListener("dispose",u);const v=e.get(m);v!==void 0&&(e.delete(m),v.dispose())}function f(c){const m=c.target;m.removeEventListener("dispose",f);const v=n.get(m);v!==void 0&&(n.delete(m),v.dispose())}function h(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function m2(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Uu("WebGLRenderer: "+i+" extension not supported."),r}}}function g2(t,e,n,i){const r={},s=new WeakMap,a=new FinalizationRegistry(v=>delete r[v]);function o(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(const p in v.attributes)e.remove(v.attributes[p]);v.removeEventListener("dispose",o),delete r[v.id],a.unregister(v);const y=s.get(v);y&&(e.remove(y),s.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,n.memory.geometries--}function u(v,y){return r[y.id]!==void 0||(y.addEventListener("dispose",o),r[y.id]=new WeakRef(y),a.register(y,y.id,y),n.memory.geometries++),y}function f(v){const y=v.attributes;for(const p in y)e.update(y[p],t.ARRAY_BUFFER)}function h(v){const y=v.index,p=v.attributes.position;let d=0;if(p===void 0)return;const g=y!==null?y.array.length:p.array.length/3-1,x=p.count>=65535?Gx:Hx,M=new x(Math.ceil(g/3)*6,1),w=M.array;if(y!==null){const _=y.array;d=y.version;for(let S=0,R=0;S<g;S+=3){const A=_[S+0],D=_[S+1],F=_[S+2];w[R++]=A,w[R++]=D,w[R++]=D,w[R++]=F,w[R++]=F,w[R++]=A}}else{d=p.version;for(let _=0,S=0;_<g;_+=3){const R=_+0,A=_+1,D=_+2;w[S++]=R,w[S++]=A,w[S++]=A,w[S++]=D,w[S++]=D,w[S++]=R}}M.version=d;const E=s.get(v);E&&e.remove(E),s.set(v,M)}function c(v){const y=s.get(v);if(y){const p=v.index;p!==null&&y.version<p.version&&h(v)}else h(v);return s.get(v)}function m(){for(const v in r){const y=r[v].deref();y!==void 0&&l(y)}}return{get:u,update:f,getWireframeAttribute:c,dispose:m}}function v2(t,e,n){let i;function r(h){i=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function l(h,c){t.drawElements(i,c,s,h*a),n.update(c,i,1)}function u(h,c,m){m!==0&&(t.drawElementsInstanced(i,c,s,h*a,m),n.update(c,i,m))}function f(h,c,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,s,h,0,m);let y=0;for(let p=0;p<m;p++)y+=c[p];n.update(y,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=f}function _2(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(s/3);break;case t.LINES:n.lines+=o*(s/2);break;case t.LINE_STRIP:n.lines+=o*(s-1);break;case t.LINE_LOOP:n.lines+=o*s;break;case t.POINTS:n.points+=o*s;break;default:lt("WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function x2(t,e,n){const i=new WeakMap,r=new It;function s(a,o,l){const u=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=f!==void 0?f.length:0;let c=i.get(o);if(c===void 0||c.count!==h){let A=function(){S.dispose(),i.delete(o),o.removeEventListener("dispose",A)};var m=A;c!==void 0&&c.texture.dispose();const v=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let M=0;v===!0&&(M=1),y===!0&&(M=2),p===!0&&(M=3);let w=o.attributes.position.count*M,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const _=new Float32Array(w*E*4*h),S=new kx(_,w,E,h);S.type=Ii,S.needsUpdate=!0;const R=M*4;for(let D=0;D<h;D++){const F=d[D],G=g[D],L=x[D],U=w*E*4*D;for(let k=0;k<F.count;k++){const C=k*R;v===!0&&(r.fromBufferAttribute(F,k),_[U+C+0]=r.x,_[U+C+1]=r.y,_[U+C+2]=r.z,_[U+C+3]=0),y===!0&&(r.fromBufferAttribute(G,k),_[U+C+4]=r.x,_[U+C+5]=r.y,_[U+C+6]=r.z,_[U+C+7]=0),p===!0&&(r.fromBufferAttribute(L,k),_[U+C+8]=r.x,_[U+C+9]=r.y,_[U+C+10]=r.z,_[U+C+11]=L.itemSize===4?r.w:1)}}c={count:h,texture:S,size:new He(w,E)},i.set(o,c),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let v=0;for(let p=0;p<u.length;p++)v+=u[p];const y=o.morphTargetsRelative?1:1-v;l.getUniforms().setValue(t,"morphTargetBaseInfluence",y),l.getUniforms().setValue(t,"morphTargetInfluences",u)}l.getUniforms().setValue(t,"morphTargetsTexture",c.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",c.size)}return{update:s}}function y2(t,e,n,i,r){let s=new WeakMap;function a(u){const f=r.render.frame,h=u.geometry,c=e.get(u,h);if(s.get(c)!==f&&(e.update(c),s.set(c,f)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==f&&(n.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null&&n.update(u.instanceColor,t.ARRAY_BUFFER),s.set(u,f))),u.isSkinnedMesh){const m=u.skeleton;s.get(m)!==f&&(m.update(),s.set(m,f))}return c}function o(){s=new WeakMap}function l(u){const f=u.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),n.remove(f.instanceMatrix),f.instanceColor!==null&&n.remove(f.instanceColor)}return{update:a,dispose:o}}const M2={[Xp]:"LINEAR_TONE_MAPPING",[Yp]:"REINHARD_TONE_MAPPING",[qp]:"CINEON_TONE_MAPPING",[Hc]:"ACES_FILMIC_TONE_MAPPING",[Kp]:"AGX_TONE_MAPPING",[Zp]:"NEUTRAL_TONE_MAPPING",[$p]:"CUSTOM_TONE_MAPPING"};function S2(t,e,n,i,r,s){const a=new kn(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,u=null;const f=new Rt;f.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new je([0,2,0,0,2,0],2));const h=new Qx({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new mt(f,h),m=new cm(-1,1,1,-1,0,1);let v=null,y=null,p=!1,d,g=null,x=[],M=!1;this.setSize=function(w,E){a.setSize(w,E),o!==null&&o.setSize(w,E),l!==null&&l.setSize(w,E);for(let _=0;_<x.length;_++){const S=x[_];S.setSize&&S.setSize(w,E)}},this.setEffects=function(w){x=w,M=x.length>0&&x[0].isRenderPass===!0;const E=a.width,_=a.height;x.length>0&&o===null&&(o=new kn(E,_,{type:On,depthBuffer:!1,stencilBuffer:!1}),l=new kn(E,_,{type:On,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&x.some(R=>R.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&u===null&&(u=new Oa(E,_),s===!0&&(u.format=Hr,u.type=Ua)),a.dispose(),a.depthTexture=S?u:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let R=0;R<x.length;R++){const A=x[R];A.setSize&&A.setSize(E,_),S&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(u)}},this.begin=function(w,E){if(p||w.toneMapping===mr&&x.length===0)return!1;if(g=E,E!==null){const _=E.width,S=E.height;(a.width!==_||a.height!==S)&&this.setSize(_,S)}return M===!1&&w.setRenderTarget(a),d=w.toneMapping,w.toneMapping=mr,!0},this.hasRenderPass=function(){return M},this.end=function(w,E){w.toneMapping=d,p=!0;let _=a,S=o;for(let R=0;R<x.length;R++){const A=x[R];A.enabled!==!1&&(A.render(w,S,_,E),A.needsSwap!==!1&&(_=S,S=S===o?l:o))}if(v!==w.outputColorSpace||y!==w.toneMapping){v=w.outputColorSpace,y=w.toneMapping,h.defines={},it.getTransfer(v)===dt&&(h.defines.SRGB_TRANSFER="");const R=M2[y];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,w.setRenderTarget(g),w.render(c,m),g=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),f.dispose(),h.dispose()}}const sy=new Tn,ay=new Oa(1,1),oy=new $x(1),ly=new kx,uy=new zS,cy=new qx,Tg=[],bg=[],Ag=new Float32Array(16),Rg=new Float32Array(9),Cg=new Float32Array(4);function Wa(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=Tg[r];if(s===void 0&&(s=new Float32Array(r),Tg[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function Qt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Jt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Yc(t,e){let n=bg[e];n===void 0&&(n=new Int32Array(e),bg[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function w2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function E2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Qt(n,e))return;t.uniform2fv(this.addr,e),Jt(n,e)}}function T2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Qt(n,e))return;t.uniform3fv(this.addr,e),Jt(n,e)}}function b2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Qt(n,e))return;t.uniform4fv(this.addr,e),Jt(n,e)}}function A2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Qt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Jt(n,e)}else{if(Qt(n,i))return;Cg.set(i),t.uniformMatrix2fv(this.addr,!1,Cg),Jt(n,i)}}function R2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Qt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Jt(n,e)}else{if(Qt(n,i))return;Rg.set(i),t.uniformMatrix3fv(this.addr,!1,Rg),Jt(n,i)}}function C2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Qt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Jt(n,e)}else{if(Qt(n,i))return;Ag.set(i),t.uniformMatrix4fv(this.addr,!1,Ag),Jt(n,i)}}function P2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function L2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Qt(n,e))return;t.uniform2iv(this.addr,e),Jt(n,e)}}function I2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Qt(n,e))return;t.uniform3iv(this.addr,e),Jt(n,e)}}function D2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Qt(n,e))return;t.uniform4iv(this.addr,e),Jt(n,e)}}function N2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function U2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Qt(n,e))return;t.uniform2uiv(this.addr,e),Jt(n,e)}}function F2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Qt(n,e))return;t.uniform3uiv(this.addr,e),Jt(n,e)}}function O2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Qt(n,e))return;t.uniform4uiv(this.addr,e),Jt(n,e)}}function qc(t){return t.version===0&&(t.compareFunction=Dx,t.needsUpdate=!0),t}function k2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=qc(ay):s=sy,n.setTexture2D(e||s,r)}function z2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||uy,r)}function B2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=qc(oy):s=cy,n.setTextureCube(e||s,r)}function H2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||ly,r)}function G2(t){switch(t){case 5126:return w2;case 35664:return E2;case 35665:return T2;case 35666:return b2;case 35674:return A2;case 35675:return R2;case 35676:return C2;case 5124:case 35670:return P2;case 35667:case 35671:return L2;case 35668:case 35672:return I2;case 35669:case 35673:return D2;case 5125:return N2;case 36294:return U2;case 36295:return F2;case 36296:return O2;case 35678:case 36198:case 36298:case 36306:case 35682:return k2;case 35679:case 36299:case 36307:return z2;case 35680:case 36300:case 36308:case 36293:return B2;case 36289:case 36303:case 36311:case 36292:return H2}}function V2(t,e){t.uniform1fv(this.addr,e)}function W2(t,e){const n=Wa(e,this.size,2);t.uniform2fv(this.addr,n)}function X2(t,e){const n=Wa(e,this.size,3);t.uniform3fv(this.addr,n)}function Y2(t,e){const n=Wa(e,this.size,4);t.uniform4fv(this.addr,n)}function q2(t,e){const n=Wa(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function $2(t,e){const n=Wa(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function K2(t,e){const n=Wa(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function Z2(t,e){t.uniform1iv(this.addr,e)}function Q2(t,e){t.uniform2iv(this.addr,e)}function J2(t,e){t.uniform3iv(this.addr,e)}function j2(t,e){t.uniform4iv(this.addr,e)}function eb(t,e){t.uniform1uiv(this.addr,e)}function tb(t,e){t.uniform2uiv(this.addr,e)}function nb(t,e){t.uniform3uiv(this.addr,e)}function ib(t,e){t.uniform4uiv(this.addr,e)}function rb(t,e,n){const i=this.cache,r=e.length,s=Yc(n,r);Qt(i,s)||(t.uniform1iv(this.addr,s),Jt(i,s));let a;this.type===t.SAMPLER_2D_SHADOW?a=qc(ay):a=sy;for(let o=0;o!==r;++o)n.setTexture2D(e[o]||a,s[o])}function sb(t,e,n){const i=this.cache,r=e.length,s=Yc(n,r);Qt(i,s)||(t.uniform1iv(this.addr,s),Jt(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||uy,s[a])}function ab(t,e,n){const i=this.cache,r=e.length,s=Yc(n,r);Qt(i,s)||(t.uniform1iv(this.addr,s),Jt(i,s));let a;this.type===t.SAMPLER_CUBE_SHADOW?a=qc(oy):a=cy;for(let o=0;o!==r;++o)n.setTextureCube(e[o]||a,s[o])}function ob(t,e,n){const i=this.cache,r=e.length,s=Yc(n,r);Qt(i,s)||(t.uniform1iv(this.addr,s),Jt(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||ly,s[a])}function lb(t){switch(t){case 5126:return V2;case 35664:return W2;case 35665:return X2;case 35666:return Y2;case 35674:return q2;case 35675:return $2;case 35676:return K2;case 5124:case 35670:return Z2;case 35667:case 35671:return Q2;case 35668:case 35672:return J2;case 35669:case 35673:return j2;case 5125:return eb;case 36294:return tb;case 36295:return nb;case 36296:return ib;case 35678:case 36198:case 36298:case 36306:case 35682:return rb;case 35679:case 36299:case 36307:return sb;case 35680:case 36300:case 36308:case 36293:return ab;case 36289:case 36303:case 36311:case 36292:return ob}}class ub{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=G2(n.type)}}class cb{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=lb(n.type)}}class fb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,n[o.id],i)}}}const Qf=/(\w+)(\])?(\[|\.)?/g;function Pg(t,e){t.seq.push(e),t.map[e.id]=e}function db(t,e,n){const i=t.name,r=i.length;for(Qf.lastIndex=0;;){const s=Qf.exec(i),a=Qf.lastIndex;let o=s[1];const l=s[2]==="]",u=s[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===r){Pg(n,u===void 0?new ub(o,t,e):new cb(o,t,e));break}else{let h=n.map[o];h===void 0&&(h=new fb(o),Pg(n,h)),n=h}}}class Fu{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(n,a),l=e.getUniformLocation(n,o.name);db(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){const o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in n&&i.push(a)}return i}}function Lg(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const hb=37297;let pb=0;function mb(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}const Ig=new $e;function gb(t){it._getMatrix(Ig,it.workingColorSpace,t);const e=`mat3( ${Ig.elements.map(n=>n.toFixed(4))} )`;switch(it.getTransfer(t)){case hc:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Dg(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return n.toUpperCase()+`

`+s+`

`+mb(t.getShaderSource(e),o)}else return s}function vb(t,e){const n=gb(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const _b={[Xp]:"Linear",[Yp]:"Reinhard",[qp]:"Cineon",[Hc]:"ACESFilmic",[Kp]:"AgX",[Zp]:"Neutral",[$p]:"Custom"};function xb(t,e){const n=_b[e];return n===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const ou=new V;function yb(){it.getLuminanceCoefficients(ou);const t=ou.x.toFixed(4),e=ou.y.toFixed(4),n=ou.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mb(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(To).join(`
`)}function Sb(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function wb(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),a=s.name;let o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),n[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function To(t){return t!==""}function Ng(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ug(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Eb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yh(t){return t.replace(Eb,Tb)}function Tb(t,e){const n=Je[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Yh(n)}const bb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fg(t){return t.replace(bb,Ab)}function Ab(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Og(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}const Rb={[Pu]:"SHADOWMAP_TYPE_PCF",[wo]:"SHADOWMAP_TYPE_VSM"};function Cb(t){return Rb[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Pb={[tl]:"ENVMAP_MODE_REFRACTION"};function Lb(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":Pb[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Ib={[Bc]:"ENVMAP_BLENDING_MULTIPLY",[vS]:"ENVMAP_BLENDING_MIX",[_S]:"ENVMAP_BLENDING_ADD"};function Db(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":Ib[t.combine]||"ENVMAP_BLENDING_NONE"}function Nb(t,e,n,i){const r=t.getContext(),s=n.defines;let a=n.vertexShader,o=n.fragmentShader;const l=Cb(n),u=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Lb(n),h=Db(n),c=Mb(n),m=Sb(s),v=r.createProgram();let y,p,d=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(To).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(To).join(`
`),p.length>0&&(p+=`
`)):(y=[Og(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(To).join(`
`),p=[Og(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+f:"",n.envMap?"#define "+h:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==mr?"#define TONE_MAPPING":"",n.toneMapping!==mr?Je.tonemapping_pars_fragment:"",n.toneMapping!==mr?xb("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,vb("linearToOutputTexel",n.outputColorSpace),yb(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(To).join(`
`)),a=Yh(a),a=Ng(a,n),a=Ug(a,n),o=Yh(o),o=Ng(o,n),o=Ug(o,n),a=Fg(a),o=Fg(o),n.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,y=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",n.glslVersion===z0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===z0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const g=d+y+a,x=d+p+o,M=Lg(r,r.VERTEX_SHADER,g),w=Lg(r,r.FRAGMENT_SHADER,x);r.attachShader(v,M),r.attachShader(v,w),n.index0AttributeName!==void 0?r.bindAttribLocation(v,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function E(A){if(t.debug.checkShaderErrors){const D=r.getProgramInfoLog(v)||"",F=r.getShaderInfoLog(M)||"",G=r.getShaderInfoLog(w)||"",L=D.trim(),U=F.trim(),k=G.trim();let C=!0,I=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(C=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,v,M,w);else{const N=Dg(r,M,"vertex"),W=Dg(r,w,"fragment");lt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+N+`
`+W)}else L!==""?qe("WebGLProgram: Program Info Log:",L):(U===""||k==="")&&(I=!1);I&&(A.diagnostics={runnable:C,programLog:L,vertexShader:{log:U,prefix:y},fragmentShader:{log:k,prefix:p}})}r.deleteShader(M),r.deleteShader(w),_=new Fu(r,v),S=wb(r,v)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let R=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(v,hb)),R},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=pb++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=w,this}let Ub=0;class Fb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new Ob(e),n.set(e,i)),i}}class Ob{constructor(e){this.id=Ub++,this.code=e,this.usedTimes=0}}function kb(t){return t===Is||t===cc||t===fc}function zb(t,e,n,i,r,s){const a=new zx,o=new Fb,l=new Set,u=[],f=new Map,h=i.logarithmicDepthBuffer,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return l.add(_),_===0?"uv":`uv${_}`}function v(_,S,R,A,D,F){const G=A.fog,L=D.geometry,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,C=e.get(_.envMap||U,k),I=c[_.type];let N=i.precision;_.precision!==null&&(N=i.getMaxPrecision(_.precision),N!==_.precision&&qe("WebGLProgram.getParameters:",_.precision,"not supported, using",N,"instead."));const W=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,q=W!==void 0?W.length:0;let oe=0;L.morphAttributes.position!==void 0&&(oe=1),L.morphAttributes.normal!==void 0&&(oe=2),L.morphAttributes.color!==void 0&&(oe=3);let Se,Z,H,ne;if(I){const ye=Yi[I];Se=ye.vertexShader,Z=ye.fragmentShader}else{Se=_.vertexShader,Z=_.fragmentShader;const ye=o.getVertexShaderStage(_),Qe=o.getFragmentShaderStage(_);o.update(_,ye,Qe),H=ye.id,ne=Qe.id}const ie=t.getRenderTarget(),le=t.state.buffers.depth.getReversed(),ve=D.isInstancedMesh===!0,X=D.isBatchedMesh===!0,re=!!_.map,K=!!_.matcap,te=!!C,ue=te&&C.isPMREMTexture===!0,Ee=!!_.aoMap,Ae=!!_.lightMap,Ne=!!_.bumpMap&&_.wireframe===!1,Ge=!!_.normalMap,Ze=!!_.displacementMap,We=!!_.emissiveMap,ft=!!_.metalnessMap,St=!!_.roughnessMap,Ct=_.anisotropy>0,Y=_.clearcoat>0,An=_.diffuseRoughness>0,st=_.dispersion>0,gt=_.retroreflectivity>0,Ce=_.iridescence>0,_t=_.sheen>0,Ue=_.transmission>0,Ye=Ct&&!!_.anisotropyMap,P=Y&&!!_.clearcoatMap,T=Y&&!!_.clearcoatNormalMap,Q=Y&&!!_.clearcoatRoughnessMap,me=An&&!!_.diffuseRoughnessMap,he=Ce&&!!_.iridescenceMap,we=Ce&&!!_.iridescenceThicknessMap,Te=_t&&!!_.sheenColorMap,ce=_t&&!!_.sheenRoughnessMap,de=!!_.specularMap,xe=!!_.specularColorMap,O=!!_.specularIntensityMap,fe=Ue&&!!_.transmissionMap,ae=Ue&&!!_.thicknessMap,be=!!_.gradientMap,Me=!!_.alphaMap,z=_.alphaTest>0,ee=!!_.alphaHash,pe=!!_.extensions;let $=mr;_.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&($=t.toneMapping);const ge=ue?C.isCompressedCubeTexture?C.image[0].mipmaps:C.mipmaps:null,Oe={shaderID:I,shaderType:_.type,shaderName:_.name,vertexShader:Se,fragmentShader:Z,defines:_.defines,customVertexShaderID:H,customFragmentShaderID:ne,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:N,batching:X,batchingColor:X&&D._colorsTexture!==null,instancing:ve,instancingColor:ve&&D.instanceColor!==null,instancingMorph:ve&&D.morphTexture!==null,outputColorSpace:ie===null?t.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:re,matcap:K,envMap:te,envMapMode:te&&C.mapping,envMapPMREM:ue,envMapMaxLod:ue?ge.length-1:null,envMapSize:ue?ge[0].width:null,aoMap:Ee,lightMap:Ae,bumpMap:Ne,normalMap:Ge,displacementMap:Ze,emissiveMap:We,normalMapObjectSpace:Ge&&_.normalMapType===MS,normalMapTangentSpace:Ge&&_.normalMapType===Fa,packedNormalMap:Ge&&_.normalMapType===Fa&&kb(_.normalMap.format),metalnessMap:ft,roughnessMap:St,anisotropy:Ct,anisotropyMap:Ye,clearcoat:Y,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:Q,diffuseRoughness:An,diffuseRoughnessMap:me,dispersion:st,retroreflection:gt,iridescence:Ce,iridescenceMap:he,iridescenceThicknessMap:we,sheen:_t,sheenColorMap:Te,sheenRoughnessMap:ce,specularMap:de,specularColorMap:xe,specularIntensityMap:O,transmission:Ue,transmissionMap:fe,thicknessMap:ae,gradientMap:be,opaque:_.transparent===!1&&_.blending===wa&&_.alphaToCoverage===!1,alphaMap:Me,alphaTest:z,alphaHash:ee,combine:_.combine,mapUv:re&&m(_.map.channel),aoMapUv:Ee&&m(_.aoMap.channel),lightMapUv:Ae&&m(_.lightMap.channel),bumpMapUv:Ne&&m(_.bumpMap.channel),normalMapUv:Ge&&m(_.normalMap.channel),displacementMapUv:Ze&&m(_.displacementMap.channel),emissiveMapUv:We&&m(_.emissiveMap.channel),metalnessMapUv:ft&&m(_.metalnessMap.channel),roughnessMapUv:St&&m(_.roughnessMap.channel),anisotropyMapUv:Ye&&m(_.anisotropyMap.channel),clearcoatMapUv:P&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&m(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:me&&m(_.diffuseRoughnessMap.channel),iridescenceMapUv:he&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:we&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:ce&&m(_.sheenRoughnessMap.channel),specularMapUv:de&&m(_.specularMap.channel),specularColorMapUv:xe&&m(_.specularColorMap.channel),specularIntensityMapUv:O&&m(_.specularIntensityMap.channel),transmissionMapUv:fe&&m(_.transmissionMap.channel),thicknessMapUv:ae&&m(_.thicknessMap.channel),alphaMapUv:Me&&m(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Ge||Ct),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!L.attributes.uv&&(re||Me),fog:!!G,useFog:_.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&Ge===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:le,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:oe,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:F.filter(ye=>ye.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:t.shadowMap.enabled&&R.length>0,shadowMapType:t.shadowMap.type,toneMapping:$,decodeVideoTexture:re&&_.map.isVideoTexture===!0&&it.getTransfer(_.map.colorSpace)===dt,decodeVideoTextureEmissive:We&&_.emissiveMap.isVideoTexture===!0&&it.getTransfer(_.emissiveMap.colorSpace)===dt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===di,flipSided:_.side===En,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:pe&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&_.extensions.multiDraw===!0||X)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function y(_){const S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(const R in _.defines)S.push(R),S.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(p(S,_),d(S,_),S.push(t.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function p(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function d(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function g(_){const S=c[_.type];let R;if(S){const A=Yi[S];R=al.clone(A.uniforms)}else R=_.uniforms;return R}function x(_,S){let R=f.get(S);return R!==void 0?++R.usedTimes:(R=new Nb(t,S,_,r),u.push(R),f.set(S,R)),R}function M(_){if(--_.usedTimes===0){const S=u.indexOf(_);u[S]=u[u.length-1],u.pop(),f.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function E(){o.dispose()}return{getParameters:v,getProgramCacheKey:y,getUniforms:g,acquireProgram:x,releaseProgram:M,releaseShaderCache:w,programs:u,dispose:E}}function Bb(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function r(a,o,l){t.get(a)[o]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function Hb(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function kg(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function zg(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function a(c){let m=0;return c.isInstancedMesh&&(m+=2),c.isSkinnedMesh&&(m+=1),m}function o(c,m,v,y,p,d){let g=t[e];return g===void 0?(g={id:c.id,object:c,geometry:m,material:v,materialVariant:a(c),groupOrder:y,renderOrder:c.renderOrder,z:p,group:d},t[e]=g):(g.id=c.id,g.object=c,g.geometry=m,g.material=v,g.materialVariant=a(c),g.groupOrder=y,g.renderOrder=c.renderOrder,g.z=p,g.group=d),e++,g}function l(c,m,v,y,p,d,g){g.reversedDepth===!0&&(p=-p);const x=o(c,m,v,y,p,d);v.transmission>0?i.push(x):v.transparent===!0?r.push(x):n.push(x)}function u(c,m,v,y,p,d){const g=o(c,m,v,y,p,d);v.transmission>0?i.unshift(g):v.transparent===!0?r.unshift(g):n.unshift(g)}function f(c,m){n.length>1&&n.sort(c||Hb),i.length>1&&i.sort(m||kg),r.length>1&&r.sort(m||kg)}function h(){for(let c=e,m=t.length;c<m;c++){const v=t[c];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:h,sort:f}}function Gb(){let t=new WeakMap;function e(i,r){const s=t.get(i);let a;return s===void 0?(a=new zg,t.set(i,[a])):r>=s.length?(a=new zg,s.push(a)):a=s[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function Vb(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new V,color:new Xe};break;case"SpotLight":n={position:new V,direction:new V,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new V,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new V,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":n={color:new Xe,position:new V,halfWidth:new V,halfHeight:new V};break}return t[e.id]=n,n}}}function Wb(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let Xb=0;function Yb(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function qb(t){const e=new Vb,n=Wb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new V);const r=new V,s=new ht,a=new ht;function o(u){let f=0,h=0,c=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let m=0,v=0,y=0,p=0,d=0,g=0,x=0,M=0,w=0,E=0,_=0,S=0,R=0,A=0;u.sort(Yb);for(let F=0,G=u.length;F<G;F++){const L=u[F],U=L.color,k=L.intensity,C=L.distance;let I=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Is?I=L.shadow.map.texture:I=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)f+=U.r*k,h+=U.g*k,c+=U.b*k;else if(L.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(L.sh.coefficients[N],k);A++}else if(L.isSunLight){const N=e.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const W=L.shadow,q=n.get(L);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[v]=q,i.sunShadowMap[v]=I;const oe=W.getViewportCount();for(let Se=0;Se<oe;Se++)i.sunShadowMatrix[y+Se]=W.getMatrix(Se),i.sunShadowCascade[y+Se]=W._cascadeData[Se];y+=oe,v++}i.sun[m]=N,m++}else if(L.isDirectionalLight){const N=e.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const W=L.shadow,q=n.get(L);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize=W.mapSize,i.directionalShadow[p]=q,i.directionalShadowMap[p]=I,i.directionalShadowMatrix[p]=L.shadow.matrix,w++}i.directional[p]=N,p++}else if(L.isSpotLight){const N=e.get(L);N.position.setFromMatrixPosition(L.matrixWorld),N.color.copy(U).multiplyScalar(k),N.distance=C,N.coneCos=Math.cos(L.angle),N.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),N.decay=L.decay,i.spot[g]=N;const W=L.shadow;if(L.map&&(i.spotLightMap[S]=L.map,S++,W.updateMatrices(L),L.castShadow&&R++),i.spotLightMatrix[g]=W.matrix,L.castShadow){const q=n.get(L);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize=W.mapSize,i.spotShadow[g]=q,i.spotShadowMap[g]=I,_++}g++}else if(L.isRectAreaLight){const N=e.get(L);N.color.copy(U).multiplyScalar(k),N.halfWidth.set(L.width*.5,0,0),N.halfHeight.set(0,L.height*.5,0),i.rectArea[x]=N,x++}else if(L.isPointLight){const N=e.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),N.distance=L.distance,N.decay=L.decay,L.castShadow){const W=L.shadow,q=n.get(L);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize=W.mapSize,q.shadowCameraNear=W.camera.near,q.shadowCameraFar=W.camera.far,i.pointShadow[d]=q,i.pointShadowMap[d]=I,i.pointShadowMatrix[d]=L.shadow.matrix,E++}i.point[d]=N,d++}else if(L.isHemisphereLight){const N=e.get(L);N.skyColor.copy(L.color).multiplyScalar(k),N.groundColor.copy(L.groundColor).multiplyScalar(k),i.hemi[M]=N,M++}}x>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ie.LTC_FLOAT_1,i.rectAreaLTC2=Ie.LTC_FLOAT_2):(i.rectAreaLTC1=Ie.LTC_HALF_1,i.rectAreaLTC2=Ie.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=c;const D=i.hash;(D.sunLength!==m||D.directionalLength!==p||D.pointLength!==d||D.spotLength!==g||D.rectAreaLength!==x||D.hemiLength!==M||D.numSunShadows!==v||D.numDirectionalShadows!==w||D.numPointShadows!==E||D.numSpotShadows!==_||D.numSpotMaps!==S||D.numLightProbes!==A)&&(i.sun.length=m,i.directional.length=p,i.spot.length=g,i.rectArea.length=x,i.point.length=d,i.hemi.length=M,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+S-R,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=A,D.sunLength=m,D.directionalLength=p,D.pointLength=d,D.spotLength=g,D.rectAreaLength=x,D.hemiLength=M,D.numSunShadows=v,D.numDirectionalShadows=w,D.numPointShadows=E,D.numSpotShadows=_,D.numSpotMaps=S,D.numLightProbes=A,i.version=Xb++)}function l(u,f){let h=0,c=0,m=0,v=0,y=0,p=0;const d=f.matrixWorldInverse;for(let g=0,x=u.length;g<x;g++){const M=u[g];if(M.isSunLight){const w=i.sun[h];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(d),h++}else if(M.isDirectionalLight){const w=i.directional[c];w.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(d),c++}else if(M.isSpotLight){const w=i.spot[v];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(d),w.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(d),v++}else if(M.isRectAreaLight){const w=i.rectArea[y];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(d),a.identity(),s.copy(M.matrixWorld),s.premultiply(d),a.extractRotation(s),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){const w=i.point[m];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(d),m++}else if(M.isHemisphereLight){const w=i.hemi[p];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(d),p++}}}return{setup:o,setupView:l,state:i}}function Bg(t){const e=new qb(t),n=[],i=[],r=[];function s(h){f.camera=h,n.length=0,i.length=0,r.length=0}function a(h){h.isLightProbeGrid?r.push(h):n.push(h)}function o(h){i.push(h)}function l(){e.setup(n),r.sort((h,c)=>h.priority-c.priority||h.id-c.id)}function u(h){e.setupView(n,h)}const f={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:l,setupLightsView:u,pushLight:a,pushShadow:o}}function $b(t){let e=new WeakMap;function n(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Bg(t),e.set(r,[o])):s>=a.length?(o=new Bg(t),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:n,dispose:i}}const Kb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zb=`uniform sampler2D shadow_pass;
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
}`,Qb=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Jb=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Hg=new ht,ho=new V,Jf=new V;function jb(t,e,n){let i=new sl;const r=new He,s=new He,a=new It,o=new dw,l=new hw,u={},f=n.maxTextureSize,h={[Ls]:En,[En]:Ls,[di]:di},c=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:Kb,fragmentShader:Zb}),m=c.clone();m.defines.HORIZONTAL_PASS=1;const v=new Rt;v.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new mt(v,c),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pu;let d=this.type;this.render=function(E,_,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===Mx&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Pu);const R=t.getRenderTarget(),A=t.getActiveCubeFace(),D=t.getActiveMipmapLevel(),F=t.state;F.setBlending(ws),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const G=d!==this.type;G&&_.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(U=>U.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,U=E.length;L<U;L++){const k=E[L],C=k.shadow;if(C===void 0){qe("WebGLShadowMap:",k,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;r.copy(C.mapSize);const I=C.getFrameExtents();r.multiply(I),s.copy(C.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/I.x),r.x=s.x*I.x,C.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/I.y),r.y=s.y*I.y,C.mapSize.y=s.y));const N=t.state.buffers.depth.getReversed();if(C.camera._reversedDepth=N,C.map===null||G===!0){if(C.map!==null&&(C.map.depthTexture!==null&&(C.map.depthTexture.dispose(),C.map.depthTexture=null),C.map.dispose()),this.type===wo){if(k.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}C.map=new kn(r.x,r.y,{format:Is,type:On,minFilter:Wn,magFilter:Wn,generateMipmaps:!1}),C.map.texture.name=k.name+".shadowMap",C.map.depthTexture=new Oa(r.x,r.y,Ii),C.map.depthTexture.name=k.name+".shadowMapDepth",C.map.depthTexture.format=Jr,C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=cn,C.map.depthTexture.magFilter=cn}else k.isPointLight?(C.map=new fm(r.x),C.map.depthTexture=new $x(r.x,Ji)):(C.map=new kn(r.x,r.y),C.map.depthTexture=new Oa(r.x,r.y,Ji)),C.map.depthTexture.name=k.name+".shadowMap",C.map.depthTexture.format=Jr,this.type===Pu?(C.map.depthTexture.compareFunction=N?Ix:Lx,C.map.depthTexture.minFilter=Wn,C.map.depthTexture.magFilter=Wn):(C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=cn,C.map.depthTexture.magFilter=cn);C.camera.updateProjectionMatrix()}C.map.isWebGLCubeRenderTarget!==!0&&(C.map.width!==r.x||C.map.height!==r.y)&&C.map.setSize(r.x,r.y);const W=C.map.isWebGLCubeRenderTarget?6:C.getViewportCount();k.isPointLight!==!0&&C.updateMatrices(k,S);const q=C.camera.layers.mask&4294967294?C.camera.layers:S.layers;for(let oe=0;oe<W;oe++){const Se=C.getCamera(oe);if(k.isPointLight){const Z=C.camera,H=C.matrix,ne=k.distance||Z.far;ne!==Z.far&&(Z.far=ne,Z.updateProjectionMatrix()),ho.setFromMatrixPosition(k.matrixWorld),Z.position.copy(ho),Jf.copy(Z.position),Jf.add(Qb[oe]),Z.up.copy(Jb[oe]),Z.lookAt(Jf),Z.updateMatrixWorld(),H.makeTranslation(-ho.x,-ho.y,-ho.z),Hg.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),C._frustum.setFromProjectionMatrix(Hg,Z.coordinateSystem,Z.reversedDepth)}if(C.map.isWebGLCubeRenderTarget)t.setRenderTarget(C.map,oe),t.clear();else{oe===0&&(t.setRenderTarget(C.map),t.clear());const Z=C.getViewport(oe);a.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),F.viewport(a)}i=C.getFrustum(oe),M(_,S,Se,k,q,this.type)}C.isPointLightShadow!==!0&&this.type===wo&&g(C,S),C.needsUpdate=!1}d=this.type,p.needsUpdate=!1,t.setRenderTarget(R,A,D)};function g(E,_){const S=e.update(y);c.defines.VSM_SAMPLES!==E.blurSamples&&(c.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,c.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null?E.mapPass=new kn(r.x,r.y,{format:Is,type:On}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),c.uniforms.shadow_pass.value=E.map.depthTexture,c.uniforms.resolution.value.set(E.map.width,E.map.height),c.uniforms.radius.value=E.radius,t.setRenderTarget(E.mapPass),t.clear(),t.renderBufferDirect(_,null,S,c,y,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value.set(E.map.width,E.map.height),m.uniforms.radius.value=E.radius,t.setRenderTarget(E.map),t.clear(),t.renderBufferDirect(_,null,S,m,y,null)}function x(E,_,S,R){let A=null;const D=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)A=D;else if(A=S.isPointLight===!0?l:o,t.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const F=A.uuid,G=_.uuid;let L=u[F];L===void 0&&(L={},u[F]=L);let U=L[G];U===void 0&&(U=A.clone(),L[G]=U,_.addEventListener("dispose",w)),A=U}if(A.visible=_.visible,A.wireframe=_.wireframe,R===wo?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:h[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const F=t.properties.get(A);F.light=S}return A}function M(E,_,S,R,A,D){if(E.visible===!1)return;if(E.layers.test(A)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===wo)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);const L=e.update(E),U=E.material;if(Array.isArray(U)){const k=L.groups;for(let C=0,I=k.length;C<I;C++){const N=k[C],W=U[N.materialIndex];if(W&&W.visible){const q=x(E,W,R,D);E.onBeforeShadow(t,E,_,S,L,q,N),t.renderBufferDirect(S,null,L,q,E,N),E.onAfterShadow(t,E,_,S,L,q,N)}}}else if(U.visible){const k=x(E,U,R,D);E.onBeforeShadow(t,E,_,S,L,k,null),t.renderBufferDirect(S,null,L,k,E,null),E.onAfterShadow(t,E,_,S,L,k,null)}}const G=E.children;for(let L=0,U=G.length;L<U;L++)M(G[L],_,S,R,A,D)}function w(E){E.target.removeEventListener("dispose",w);for(const S in u){const R=u[S],A=E.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function eA(t,e){function n(){let O=!1;const fe=new It;let ae=null;const be=new It(0,0,0,0);return{setMask:function(Me){ae!==Me&&!O&&(t.colorMask(Me,Me,Me,Me),ae=Me)},setLocked:function(Me){O=Me},setClear:function(Me,z,ee,pe,$){$===!0&&(Me*=pe,z*=pe,ee*=pe),fe.set(Me,z,ee,pe),be.equals(fe)===!1&&(t.clearColor(Me,z,ee,pe),be.copy(fe))},reset:function(){O=!1,ae=null,be.set(-1,0,0,0)}}}function i(){let O=!1,fe=!1,ae=null,be=null,Me=null;return{setReversed:function(z){if(fe!==z){const ee=e.get("EXT_clip_control");z?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT),fe=z;const pe=Me;Me=null,this.setClear(pe)}},getReversed:function(){return fe},setTest:function(z){z?le(t.DEPTH_TEST):ve(t.DEPTH_TEST)},setMask:function(z){ae!==z&&!O&&(t.depthMask(z),ae=z)},setFunc:function(z){if(fe&&(z=LS[z]),be!==z){switch(z){case ih:t.depthFunc(t.NEVER);break;case rh:t.depthFunc(t.ALWAYS);break;case sh:t.depthFunc(t.LESS);break;case el:t.depthFunc(t.LEQUAL);break;case ah:t.depthFunc(t.EQUAL);break;case oh:t.depthFunc(t.GEQUAL);break;case lh:t.depthFunc(t.GREATER);break;case uh:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}be=z}},setLocked:function(z){O=z},setClear:function(z){Me!==z&&(Me=z,fe&&(z=1-z),t.clearDepth(z))},reset:function(){O=!1,ae=null,be=null,Me=null,fe=!1}}}function r(){let O=!1,fe=null,ae=null,be=null,Me=null,z=null,ee=null,pe=null,$=null;return{setTest:function(ge){O||(ge?le(t.STENCIL_TEST):ve(t.STENCIL_TEST))},setMask:function(ge){fe!==ge&&!O&&(t.stencilMask(ge),fe=ge)},setFunc:function(ge,Oe,ye){(ae!==ge||be!==Oe||Me!==ye)&&(t.stencilFunc(ge,Oe,ye),ae=ge,be=Oe,Me=ye)},setOp:function(ge,Oe,ye){(z!==ge||ee!==Oe||pe!==ye)&&(t.stencilOp(ge,Oe,ye),z=ge,ee=Oe,pe=ye)},setLocked:function(ge){O=ge},setClear:function(ge){$!==ge&&(t.clearStencil(ge),$=ge)},reset:function(){O=!1,fe=null,ae=null,be=null,Me=null,z=null,ee=null,pe=null,$=null}}}const s=new n,a=new i,o=new r;let l={};const u=new WeakMap;let f={},h={},c={},m=new WeakMap,v=[],y=null,p=!1,d=null,g=null,x=null,M=null,w=null,E=null,_=null,S=new Xe(0,0,0),R=0,A=!1,D=null,F=null,G=null,L=null,U=null;const k=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let C=!1,I=0;const N=t.getParameter(t.VERSION);N.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(N)[1]),C=I>=1):N.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),C=I>=2);let W=null,q={};const oe=t.getParameter(t.SCISSOR_BOX),Se=t.getParameter(t.VIEWPORT),Z=new It().fromArray(oe),H=new It().fromArray(Se);function ne(O,fe,ae,be){const Me=new Uint8Array(4),z=t.createTexture();t.bindTexture(O,z),t.texParameteri(O,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(O,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let ee=0;ee<ae;ee++)O===t.TEXTURE_3D||O===t.TEXTURE_2D_ARRAY?t.texImage3D(fe,0,t.RGBA,1,1,be,0,t.RGBA,t.UNSIGNED_BYTE,Me):t.texImage2D(fe+ee,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Me);return z}const ie={};ie[t.TEXTURE_2D]=ne(t.TEXTURE_2D,t.TEXTURE_2D,1),ie[t.TEXTURE_CUBE_MAP]=ne(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[t.TEXTURE_2D_ARRAY]=ne(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ie[t.TEXTURE_3D]=ne(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(t.DEPTH_TEST),a.setFunc(el),Ne(!1),Ge(F0),le(t.CULL_FACE),Ee(ws);function le(O){f[O]!==!0&&(t.enable(O),f[O]=!0)}function ve(O){f[O]!==!1&&(t.disable(O),f[O]=!1)}function X(O,fe){return c[O]!==fe?(t.bindFramebuffer(O,fe),c[O]=fe,O===t.DRAW_FRAMEBUFFER&&(c[t.FRAMEBUFFER]=fe),O===t.FRAMEBUFFER&&(c[t.DRAW_FRAMEBUFFER]=fe),!0):!1}function re(O,fe){let ae=v,be=!1;if(O){ae=m.get(fe),ae===void 0&&(ae=[],m.set(fe,ae));const Me=O.textures;if(ae.length!==Me.length||ae[0]!==t.COLOR_ATTACHMENT0){for(let z=0,ee=Me.length;z<ee;z++)ae[z]=t.COLOR_ATTACHMENT0+z;ae.length=Me.length,be=!0}}else ae[0]!==t.BACK&&(ae[0]=t.BACK,be=!0);be&&t.drawBuffers(ae)}function K(O){return y!==O?(t.useProgram(O),y=O,!0):!1}const te={[na]:t.FUNC_ADD,[eS]:t.FUNC_SUBTRACT,[tS]:t.FUNC_REVERSE_SUBTRACT};te[nS]=t.MIN,te[iS]=t.MAX;const ue={[rS]:t.ZERO,[sS]:t.ONE,[aS]:t.SRC_COLOR,[Sx]:t.SRC_ALPHA,[dS]:t.SRC_ALPHA_SATURATE,[cS]:t.DST_COLOR,[lS]:t.DST_ALPHA,[oS]:t.ONE_MINUS_SRC_COLOR,[wx]:t.ONE_MINUS_SRC_ALPHA,[fS]:t.ONE_MINUS_DST_COLOR,[uS]:t.ONE_MINUS_DST_ALPHA,[hS]:t.CONSTANT_COLOR,[pS]:t.ONE_MINUS_CONSTANT_COLOR,[mS]:t.CONSTANT_ALPHA,[gS]:t.ONE_MINUS_CONSTANT_ALPHA};function Ee(O,fe,ae,be,Me,z,ee,pe,$,ge){if(O===ws){p===!0&&(ve(t.BLEND),p=!1);return}if(p===!1&&(le(t.BLEND),p=!0),O!==jM){if(O!==d||ge!==A){if((g!==na||w!==na)&&(t.blendEquation(t.FUNC_ADD),g=na,w=na),ge)switch(O){case wa:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Oi:t.blendFunc(t.ONE,t.ONE);break;case O0:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case k0:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:lt("WebGLState: Invalid blending: ",O);break}else switch(O){case wa:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Oi:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case O0:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case k0:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",O);break}x=null,M=null,E=null,_=null,S.set(0,0,0),R=0,d=O,A=ge}return}Me=Me||fe,z=z||ae,ee=ee||be,(fe!==g||Me!==w)&&(t.blendEquationSeparate(te[fe],te[Me]),g=fe,w=Me),(ae!==x||be!==M||z!==E||ee!==_)&&(t.blendFuncSeparate(ue[ae],ue[be],ue[z],ue[ee]),x=ae,M=be,E=z,_=ee),(pe.equals(S)===!1||$!==R)&&(t.blendColor(pe.r,pe.g,pe.b,$),S.copy(pe),R=$),d=O,A=!1}function Ae(O,fe){O.side===di?ve(t.CULL_FACE):le(t.CULL_FACE);let ae=O.side===En;fe&&(ae=!ae),Ne(ae),O.blending===wa&&O.transparent===!1?Ee(ws):Ee(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),s.setMask(O.colorWrite);const be=O.stencilWrite;o.setTest(be),be&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),We(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?le(t.SAMPLE_ALPHA_TO_COVERAGE):ve(t.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(O){D!==O&&(O?t.frontFace(t.CW):t.frontFace(t.CCW),D=O)}function Ge(O){O!==QM?(le(t.CULL_FACE),O!==F&&(O===F0?t.cullFace(t.BACK):O===JM?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):ve(t.CULL_FACE),F=O}function Ze(O){O!==G&&(C&&t.lineWidth(O),G=O)}function We(O,fe,ae){O?(le(t.POLYGON_OFFSET_FILL),(L!==fe||U!==ae)&&(L=fe,U=ae,a.getReversed()&&(fe=-fe,ae=-ae),t.polygonOffset(fe,ae))):ve(t.POLYGON_OFFSET_FILL)}function ft(O){O?le(t.SCISSOR_TEST):ve(t.SCISSOR_TEST)}function St(O){O===void 0&&(O=t.TEXTURE0+k-1),W!==O&&(t.activeTexture(O),W=O)}function Ct(O,fe,ae){ae===void 0&&(W===null?ae=t.TEXTURE0+k-1:ae=W);let be=q[ae];be===void 0&&(be={type:void 0,texture:void 0},q[ae]=be),(be.type!==O||be.texture!==fe)&&(W!==ae&&(t.activeTexture(ae),W=ae),t.bindTexture(O,fe||ie[O]),be.type=O,be.texture=fe)}function Y(){const O=q[W];O!==void 0&&O.type!==void 0&&(t.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function An(){try{t.compressedTexImage2D(...arguments)}catch(O){lt("WebGLState:",O)}}function st(){try{t.compressedTexImage3D(...arguments)}catch(O){lt("WebGLState:",O)}}function gt(){try{t.texSubImage2D(...arguments)}catch(O){lt("WebGLState:",O)}}function Ce(){try{t.texSubImage3D(...arguments)}catch(O){lt("WebGLState:",O)}}function _t(){try{t.compressedTexSubImage2D(...arguments)}catch(O){lt("WebGLState:",O)}}function Ue(){try{t.compressedTexSubImage3D(...arguments)}catch(O){lt("WebGLState:",O)}}function Ye(){try{t.texStorage2D(...arguments)}catch(O){lt("WebGLState:",O)}}function P(){try{t.texStorage3D(...arguments)}catch(O){lt("WebGLState:",O)}}function T(){try{t.texImage2D(...arguments)}catch(O){lt("WebGLState:",O)}}function Q(){try{t.texImage3D(...arguments)}catch(O){lt("WebGLState:",O)}}function me(O){return h[O]!==void 0?h[O]:t.getParameter(O)}function he(O,fe){h[O]!==fe&&(t.pixelStorei(O,fe),h[O]=fe)}function we(O){Z.equals(O)===!1&&(t.scissor(O.x,O.y,O.z,O.w),Z.copy(O))}function Te(O){H.equals(O)===!1&&(t.viewport(O.x,O.y,O.z,O.w),H.copy(O))}function ce(O,fe){let ae=u.get(fe);ae===void 0&&(ae=new WeakMap,u.set(fe,ae));let be=ae.get(O);be===void 0&&(be=t.getUniformBlockIndex(fe,O.name),t.uniformBlockBinding(fe,be,be),ae.set(O,be))}function de(O,fe,ae){const Me=u.get(fe).get(O);l[Me]!==ae&&(t.bindBufferBase(t.UNIFORM_BUFFER,Me,ae),l[Me]=ae)}function xe(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),f={},h={},W=null,q={},c={},l={},m=new WeakMap,v=[],y=null,p=!1,d=null,g=null,x=null,M=null,w=null,E=null,_=null,S=new Xe(0,0,0),R=0,A=!1,D=null,F=null,G=null,L=null,U=null,Z.set(0,0,t.canvas.width,t.canvas.height),H.set(0,0,t.canvas.width,t.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:le,disable:ve,bindFramebuffer:X,drawBuffers:re,useProgram:K,setBlending:Ee,setMaterial:Ae,setFlipSided:Ne,setCullFace:Ge,setLineWidth:Ze,setPolygonOffset:We,setScissorTest:ft,activeTexture:St,bindTexture:Ct,unbindTexture:Y,compressedTexImage2D:An,compressedTexImage3D:st,texImage2D:T,texImage3D:Q,pixelStorei:he,getParameter:me,updateUBOMapping:ce,uniformBlockBinding:de,texStorage2D:Ye,texStorage3D:P,texSubImage2D:gt,texSubImage3D:Ce,compressedTexSubImage2D:_t,compressedTexSubImage3D:Ue,scissor:we,viewport:Te,reset:xe}}function tA(t,e,n,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new He,f=new WeakMap,h=new Set;let c;const m=new WeakMap,v=new Set,y=new FinalizationRegistry(P=>v.delete(P));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(P,T){return p?new OffscreenCanvas(P,T):pc("canvas")}function g(P,T,Q){let me=1;const he=Ye(P);if((he.width>Q||he.height>Q)&&(me=Q/Math.max(he.width,he.height)),me<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const we=Math.floor(me*he.width),Te=Math.floor(me*he.height);c===void 0&&(c=d(we,Te));const ce=T?d(we,Te):c;return ce.width=we,ce.height=Te,ce.getContext("2d").drawImage(P,0,0,we,Te),qe("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+we+"x"+Te+")."),ce}else return"data"in P&&qe("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),P;return P}function x(P){return P.generateMipmaps}function M(P){t.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?t.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function E(P,T,Q,me,he,we=!1){if(P!==null){if(t[P]!==void 0)return t[P];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Te;me&&(Te=e.get("EXT_texture_norm16"),Te||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ce=T;if(T===t.RED&&(Q===t.FLOAT&&(ce=t.R32F),Q===t.HALF_FLOAT&&(ce=t.R16F),Q===t.UNSIGNED_BYTE&&(ce=t.R8),Q===t.UNSIGNED_SHORT&&Te&&(ce=Te.R16_EXT),Q===t.SHORT&&Te&&(ce=Te.R16_SNORM_EXT)),T===t.RED_INTEGER&&(Q===t.UNSIGNED_BYTE&&(ce=t.R8UI),Q===t.UNSIGNED_SHORT&&(ce=t.R16UI),Q===t.UNSIGNED_INT&&(ce=t.R32UI),Q===t.BYTE&&(ce=t.R8I),Q===t.SHORT&&(ce=t.R16I),Q===t.INT&&(ce=t.R32I)),T===t.RG&&(Q===t.FLOAT&&(ce=t.RG32F),Q===t.HALF_FLOAT&&(ce=t.RG16F),Q===t.UNSIGNED_BYTE&&(ce=t.RG8),Q===t.UNSIGNED_SHORT&&Te&&(ce=Te.RG16_EXT),Q===t.SHORT&&Te&&(ce=Te.RG16_SNORM_EXT)),T===t.RG_INTEGER&&(Q===t.UNSIGNED_BYTE&&(ce=t.RG8UI),Q===t.UNSIGNED_SHORT&&(ce=t.RG16UI),Q===t.UNSIGNED_INT&&(ce=t.RG32UI),Q===t.BYTE&&(ce=t.RG8I),Q===t.SHORT&&(ce=t.RG16I),Q===t.INT&&(ce=t.RG32I)),T===t.RGB_INTEGER&&(Q===t.UNSIGNED_BYTE&&(ce=t.RGB8UI),Q===t.UNSIGNED_SHORT&&(ce=t.RGB16UI),Q===t.UNSIGNED_INT&&(ce=t.RGB32UI),Q===t.BYTE&&(ce=t.RGB8I),Q===t.SHORT&&(ce=t.RGB16I),Q===t.INT&&(ce=t.RGB32I)),T===t.RGBA_INTEGER&&(Q===t.UNSIGNED_BYTE&&(ce=t.RGBA8UI),Q===t.UNSIGNED_SHORT&&(ce=t.RGBA16UI),Q===t.UNSIGNED_INT&&(ce=t.RGBA32UI),Q===t.BYTE&&(ce=t.RGBA8I),Q===t.SHORT&&(ce=t.RGBA16I),Q===t.INT&&(ce=t.RGBA32I)),T===t.RGB&&(Q===t.UNSIGNED_SHORT&&Te&&(ce=Te.RGB16_EXT),Q===t.SHORT&&Te&&(ce=Te.RGB16_SNORM_EXT),Q===t.UNSIGNED_INT_5_9_9_9_REV&&(ce=t.RGB9_E5),Q===t.UNSIGNED_INT_10F_11F_11F_REV&&(ce=t.R11F_G11F_B10F)),T===t.RGBA){const de=we?hc:it.getTransfer(he);Q===t.FLOAT&&(ce=t.RGBA32F),Q===t.HALF_FLOAT&&(ce=t.RGBA16F),Q===t.UNSIGNED_BYTE&&(ce=de===dt?t.SRGB8_ALPHA8:t.RGBA8),Q===t.UNSIGNED_SHORT&&Te&&(ce=Te.RGBA16_EXT),Q===t.SHORT&&Te&&(ce=Te.RGBA16_SNORM_EXT),Q===t.UNSIGNED_SHORT_4_4_4_4&&(ce=t.RGBA4),Q===t.UNSIGNED_SHORT_5_5_5_1&&(ce=t.RGB5_A1)}return(ce===t.R16F||ce===t.R32F||ce===t.RG16F||ce===t.RG32F||ce===t.RGBA16F||ce===t.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function _(P,T){let Q;return P?T===null||T===Ji||T===Ua?Q=t.DEPTH24_STENCIL8:T===Ii?Q=t.DEPTH32F_STENCIL8:T===il&&(Q=t.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ji||T===Ua?Q=t.DEPTH_COMPONENT24:T===Ii?Q=t.DEPTH_COMPONENT32F:T===il&&(Q=t.DEPTH_COMPONENT16),Q}function S(P,T){return x(P)===!0||P.isFramebufferTexture&&P.minFilter!==cn&&P.minFilter!==Wn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function R(P){const T=new WeakRef(P);i.get(P).__ref=T,v.add(T),y.register(P,T,T)}function A(P){const T=i.get(P).__ref;T!==void 0&&(v.delete(T),y.unregister(T))}function D(P){G(P.target)}function F(P){L(P.target)}function G(P){P.removeEventListener("dispose",D),A(P),k(P),P.isVideoTexture&&f.delete(P),P.isHTMLTexture&&h.delete(P)}function L(P){P.removeEventListener("dispose",F),A(P),I(P)}function U(){for(const P of v){const T=P.deref();T!==void 0&&(T.isRenderTarget===!0?L(T):G(T))}v.clear(),h.clear()}function k(P){const T=i.get(P);if(T.__webglInit===void 0)return;const Q=P.source,me=m.get(Q);if(me){const he=me[T.__cacheKey];he.usedTimes--,he.usedTimes===0&&C(P),Object.keys(me).length===0&&m.delete(Q)}i.remove(P)}function C(P){const T=i.get(P);t.deleteTexture(T.__webglTexture);const Q=P.source,me=m.get(Q);delete me[T.__cacheKey],a.memory.textures--}function I(P){const T=i.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();const Q=P.depthTexture;if(Q&&Q.renderTarget===P&&G(Q),P.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(T.__webglFramebuffer[he]))for(let we=0;we<T.__webglFramebuffer[he].length;we++)t.deleteFramebuffer(T.__webglFramebuffer[he][we]);else t.deleteFramebuffer(T.__webglFramebuffer[he]);T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer[he])}else{if(Array.isArray(T.__webglFramebuffer))for(let he=0;he<T.__webglFramebuffer.length;he++)t.deleteFramebuffer(T.__webglFramebuffer[he]);else t.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&t.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let he=0;he<T.__webglColorRenderbuffer.length;he++)T.__webglColorRenderbuffer[he]&&t.deleteRenderbuffer(T.__webglColorRenderbuffer[he]);T.__webglDepthRenderbuffer&&t.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const me=P.textures;for(let he=0,we=me.length;he<we;he++){const Te=i.get(me[he]);Te.__webglTexture&&(t.deleteTexture(Te.__webglTexture),a.memory.textures--),i.remove(me[he])}i.remove(P)}let N=0;function W(){N=0}function q(){return N}function oe(P){N=P}function Se(){const P=N;return P>=r.maxTextures&&qe("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+r.maxTextures),N+=1,P}function Z(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function H(P,T){const Q=i.get(P);if(P.isVideoTexture&&_t(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Q.__version!==P.version){const me=P.image;if(me===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(Q,P,T);return}}else P.isExternalTexture&&(Q.__webglTexture=P.sourceTexture?P.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,Q.__webglTexture,t.TEXTURE0+T)}function ne(P,T){const Q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Q.__version!==P.version){Ae(Q,P,T);return}else P.isExternalTexture&&(Q.__webglTexture=P.sourceTexture?P.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,Q.__webglTexture,t.TEXTURE0+T)}function ie(P,T){const Q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Q.__version!==P.version){Ae(Q,P,T);return}n.bindTexture(t.TEXTURE_3D,Q.__webglTexture,t.TEXTURE0+T)}function le(P,T){const Q=i.get(P);if(P.version>0&&Q.__version!==P.version){Ne(Q,P,T);return}n.bindTexture(t.TEXTURE_CUBE_MAP,Q.__webglTexture,t.TEXTURE0+T)}const ve={[nl]:t.REPEAT,[hr]:t.CLAMP_TO_EDGE,[ch]:t.MIRRORED_REPEAT},X={[cn]:t.NEAREST,[xS]:t.NEAREST_MIPMAP_NEAREST,[Il]:t.NEAREST_MIPMAP_LINEAR,[Wn]:t.LINEAR,[wf]:t.LINEAR_MIPMAP_NEAREST,[Br]:t.LINEAR_MIPMAP_LINEAR},re={[wS]:t.NEVER,[Dx]:t.ALWAYS,[ES]:t.LESS,[Lx]:t.LEQUAL,[TS]:t.EQUAL,[Ix]:t.GEQUAL,[bS]:t.GREATER,[AS]:t.NOTEQUAL};function K(P,T){if(T.type===Ii&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Wn||T.magFilter===wf||T.magFilter===Il||T.magFilter===Br||T.minFilter===Wn||T.minFilter===wf||T.minFilter===Il||T.minFilter===Br)&&qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(P,t.TEXTURE_WRAP_S,ve[T.wrapS]),t.texParameteri(P,t.TEXTURE_WRAP_T,ve[T.wrapT]),(P===t.TEXTURE_3D||P===t.TEXTURE_2D_ARRAY)&&t.texParameteri(P,t.TEXTURE_WRAP_R,ve[T.wrapR]),t.texParameteri(P,t.TEXTURE_MAG_FILTER,X[T.magFilter]),t.texParameteri(P,t.TEXTURE_MIN_FILTER,X[T.minFilter]),T.compareFunction&&(t.texParameteri(P,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(P,t.TEXTURE_COMPARE_FUNC,re[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===cn||T.minFilter!==Il&&T.minFilter!==Br||T.type===Ii&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const Q=e.get("EXT_texture_filter_anisotropic");t.texParameterf(P,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function te(P,T){let Q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",D),R(T));const me=T.source;let he=m.get(me);he===void 0&&(he={},m.set(me,he));const we=Z(T);if(we!==P.__cacheKey){he[we]===void 0&&(he[we]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),he[we].usedTimes++;const Te=he[P.__cacheKey];Te!==void 0&&(he[P.__cacheKey].usedTimes--,Te.usedTimes===0&&C(T)),P.__cacheKey=we,P.__webglTexture=he[we].texture}return Q}function ue(P,T,Q){return Math.floor(Math.floor(P/Q)/T)}function Ee(P,T,Q,me){const we=P.updateRanges;if(we.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,T.width,T.height,Q,me,T.data);else{we.sort((O,fe)=>O.start-fe.start);let Te=0;for(let O=1;O<we.length;O++){const fe=we[Te],ae=we[O],be=fe.start+fe.count,Me=ue(ae.start,T.width,4),z=ue(fe.start,T.width,4);ae.start<=be+1&&Me===z&&ue(ae.start+ae.count-1,T.width,4)===Me?fe.count=Math.max(fe.count,ae.start+ae.count-fe.start):(++Te,we[Te]=ae)}we.length=Te+1;const ce=n.getParameter(t.UNPACK_ROW_LENGTH),de=n.getParameter(t.UNPACK_SKIP_PIXELS),xe=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,T.width);for(let O=0,fe=we.length;O<fe;O++){const ae=we[O],be=Math.floor(ae.start/4),Me=Math.ceil(ae.count/4),z=be%T.width,ee=Math.floor(be/T.width),pe=Me,$=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,z),n.pixelStorei(t.UNPACK_SKIP_ROWS,ee),n.texSubImage2D(t.TEXTURE_2D,0,z,ee,pe,$,Q,me,T.data)}P.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,ce),n.pixelStorei(t.UNPACK_SKIP_PIXELS,de),n.pixelStorei(t.UNPACK_SKIP_ROWS,xe)}}function Ae(P,T,Q){let me=t.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(me=t.TEXTURE_2D_ARRAY),T.isData3DTexture&&(me=t.TEXTURE_3D);const he=te(P,T),we=T.source;n.bindTexture(me,P.__webglTexture,t.TEXTURE0+Q);const Te=i.get(we);if(we.version!==Te.__version||he===!0){if(n.activeTexture(t.TEXTURE0+Q),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const $=it.getPrimaries(it.workingColorSpace),ge=T.colorSpace===Or?null:it.getPrimaries(T.colorSpace),Oe=T.colorSpace===Or||$===ge?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment);let de=g(T.image,!1,r.maxTextureSize);de=Ue(T,de);const xe=s.convert(T.format,T.colorSpace),O=s.convert(T.type);let fe=E(T.internalFormat,xe,O,T.normalized,T.colorSpace,T.isVideoTexture);K(me,T);let ae;const be=T.mipmaps,Me=T.isVideoTexture!==!0,z=Te.__version===void 0||he===!0,ee=we.dataReady,pe=S(T,de);if(T.isDepthTexture)fe=_(T.format===Hr,T.type),z&&(Me?n.texStorage2D(t.TEXTURE_2D,1,fe,de.width,de.height):n.texImage2D(t.TEXTURE_2D,0,fe,de.width,de.height,0,xe,O,null));else if(T.isDataTexture)if(be.length>0){Me&&z&&n.texStorage2D(t.TEXTURE_2D,pe,fe,be[0].width,be[0].height);for(let $=0,ge=be.length;$<ge;$++)ae=be[$],Me?ee&&n.texSubImage2D(t.TEXTURE_2D,$,0,0,ae.width,ae.height,xe,O,ae.data):n.texImage2D(t.TEXTURE_2D,$,fe,ae.width,ae.height,0,xe,O,ae.data);T.generateMipmaps=!1}else Me?(z&&n.texStorage2D(t.TEXTURE_2D,pe,fe,de.width,de.height),ee&&Ee(T,de,xe,O)):n.texImage2D(t.TEXTURE_2D,0,fe,de.width,de.height,0,xe,O,de.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Me&&z&&n.texStorage3D(t.TEXTURE_2D_ARRAY,pe,fe,be[0].width,be[0].height,de.depth);for(let $=0,ge=be.length;$<ge;$++)if(ae=be[$],T.format!==$i)if(xe!==null)if(Me){if(ee)if(T.layerUpdates.size>0){const Oe=yg(ae.width,ae.height,T.format,T.type);for(const ye of T.layerUpdates){const Qe=ae.data.subarray(ye*Oe/ae.data.BYTES_PER_ELEMENT,(ye+1)*Oe/ae.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,$,0,0,ye,ae.width,ae.height,1,xe,Qe)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,$,0,0,0,ae.width,ae.height,de.depth,xe,ae.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,$,fe,ae.width,ae.height,de.depth,0,ae.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?ee&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,$,0,0,0,ae.width,ae.height,de.depth,xe,O,ae.data):n.texImage3D(t.TEXTURE_2D_ARRAY,$,fe,ae.width,ae.height,de.depth,0,xe,O,ae.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Me&&z&&n.texStorage2D(t.TEXTURE_2D,pe,fe,be[0].width,be[0].height);for(let $=0,ge=be.length;$<ge;$++)ae=be[$],T.format!==$i?xe!==null?Me?ee&&n.compressedTexSubImage2D(t.TEXTURE_2D,$,0,0,ae.width,ae.height,xe,ae.data):n.compressedTexImage2D(t.TEXTURE_2D,$,fe,ae.width,ae.height,0,ae.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?ee&&n.texSubImage2D(t.TEXTURE_2D,$,0,0,ae.width,ae.height,xe,O,ae.data):n.texImage2D(t.TEXTURE_2D,$,fe,ae.width,ae.height,0,xe,O,ae.data)}else if(T.isDataArrayTexture)if(Me){if(z&&n.texStorage3D(t.TEXTURE_2D_ARRAY,pe,fe,de.width,de.height,de.depth),ee)if(T.layerUpdates.size>0){const $=yg(de.width,de.height,T.format,T.type);for(const ge of T.layerUpdates){const Oe=de.data.subarray(ge*$/de.data.BYTES_PER_ELEMENT,(ge+1)*$/de.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,ge,de.width,de.height,1,xe,O,Oe)}T.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,xe,O,de.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,fe,de.width,de.height,de.depth,0,xe,O,de.data);else if(T.isData3DTexture)Me?(z&&n.texStorage3D(t.TEXTURE_3D,pe,fe,de.width,de.height,de.depth),ee&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,xe,O,de.data)):n.texImage3D(t.TEXTURE_3D,0,fe,de.width,de.height,de.depth,0,xe,O,de.data);else if(T.isFramebufferTexture){if(z)if(Me)n.texStorage2D(t.TEXTURE_2D,pe,fe,de.width,de.height);else{let $=de.width,ge=de.height;for(let Oe=0;Oe<pe;Oe++)n.texImage2D(t.TEXTURE_2D,Oe,fe,$,ge,0,xe,O,null),$>>=1,ge>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in t){const $=t.canvas;if($.hasAttribute("layoutsubtree")||$.setAttribute("layoutsubtree","true"),de.parentNode!==$){$.appendChild(de),h.add(T),$.onpaint=ge=>{const Oe=ge.changedElements;for(const ye of h)Oe.includes(ye.image)&&(ye.needsUpdate=!0)},$.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,de);else{const Oe=t.RGBA,ye=t.RGBA,Qe=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,Oe,ye,Qe,de)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(be.length>0){if(Me&&z){const $=Ye(be[0]);n.texStorage2D(t.TEXTURE_2D,pe,fe,$.width,$.height)}for(let $=0,ge=be.length;$<ge;$++)ae=be[$],Me?ee&&n.texSubImage2D(t.TEXTURE_2D,$,0,0,xe,O,ae):n.texImage2D(t.TEXTURE_2D,$,fe,xe,O,ae);T.generateMipmaps=!1}else if(Me){if(z){const $=Ye(de);n.texStorage2D(t.TEXTURE_2D,pe,fe,$.width,$.height)}ee&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,xe,O,de)}else n.texImage2D(t.TEXTURE_2D,0,fe,xe,O,de);x(T)&&T.mipmapsAutoUpdate===!0&&M(me),Te.__version=we.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Ne(P,T,Q){if(T.image.length!==6)return;const me=te(P,T),he=T.source;n.bindTexture(t.TEXTURE_CUBE_MAP,P.__webglTexture,t.TEXTURE0+Q);const we=i.get(he);if(he.version!==we.__version||me===!0){n.activeTexture(t.TEXTURE0+Q);const Te=it.getPrimaries(it.workingColorSpace),ce=T.colorSpace===Or?null:it.getPrimaries(T.colorSpace),de=T.colorSpace===Or||Te===ce?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);const xe=T.isCompressedTexture||T.image[0].isCompressedTexture,O=T.image[0]&&T.image[0].isDataTexture,fe=[];for(let ye=0;ye<6;ye++)!xe&&!O?fe[ye]=g(T.image[ye],!0,r.maxCubemapSize):fe[ye]=O?T.image[ye].image:T.image[ye],fe[ye]=Ue(T,fe[ye]);const ae=fe[0],be=s.convert(T.format,T.colorSpace),Me=s.convert(T.type);let z=E(T.internalFormat,be,Me,T.normalized,T.colorSpace);const ee=T.isVideoTexture!==!0,pe=we.__version===void 0||me===!0,$=he.dataReady;let ge=S(T,ae);K(t.TEXTURE_CUBE_MAP,T);let Oe;if(T.isDepthTexture){if(z=_(T.format===Hr,T.type),pe)if(ee)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,z,ae.width,ae.height);else for(let ye=0;ye<6;ye++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,z,ae.width,ae.height,0,be,Me,null)}else if(xe){ee&&pe&&n.texStorage2D(t.TEXTURE_CUBE_MAP,ge,z,ae.width,ae.height);for(let ye=0;ye<6;ye++){Oe=fe[ye].mipmaps;for(let Qe=0;Qe<Oe.length;Qe++){const xt=Oe[Qe];T.format!==$i?be!==null?ee?$&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Qe,0,0,xt.width,xt.height,be,xt.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Qe,z,xt.width,xt.height,0,xt.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ee?$&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Qe,0,0,xt.width,xt.height,be,Me,xt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Qe,z,xt.width,xt.height,0,be,Me,xt.data)}}}else{if(Oe=T.mipmaps,ee&&pe){Oe.length>0&&ge++;const ye=Ye(fe[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,ge,z,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(O){ee?$&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,fe[ye].width,fe[ye].height,be,Me,fe[ye].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,z,fe[ye].width,fe[ye].height,0,be,Me,fe[ye].data);for(let Qe=0;Qe<Oe.length;Qe++){const bt=Oe[Qe].image[ye].image;ee?$&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Qe+1,0,0,bt.width,bt.height,be,Me,bt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Qe+1,z,bt.width,bt.height,0,be,Me,bt.data)}}else{ee?$&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,be,Me,fe[ye]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,z,be,Me,fe[ye]);for(let Qe=0;Qe<Oe.length;Qe++){const xt=Oe[Qe];ee?$&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Qe+1,0,0,be,Me,xt.image[ye]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Qe+1,z,be,Me,xt.image[ye])}}}x(T)&&T.mipmapsAutoUpdate===!0&&M(t.TEXTURE_CUBE_MAP),we.__version=he.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Ge(P,T,Q,me,he,we){const Te=s.convert(Q.format,Q.colorSpace),ce=s.convert(Q.type),de=E(Q.internalFormat,Te,ce,Q.normalized,Q.colorSpace),xe=i.get(T),O=i.get(Q);if(O.__renderTarget=T,!xe.__hasExternalTextures){const fe=Math.max(1,T.width>>we),ae=Math.max(1,T.height>>we);he===t.TEXTURE_3D||he===t.TEXTURE_2D_ARRAY?n.texImage3D(he,we,de,fe,ae,T.depth,0,Te,ce,null):n.texImage2D(he,we,de,fe,ae,0,Te,ce,null)}n.bindFramebuffer(t.FRAMEBUFFER,P),Ce(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,me,he,O.__webglTexture,0,gt(T)):(he===t.TEXTURE_2D||he>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,me,he,O.__webglTexture,we),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ze(P,T,Q){if(t.bindRenderbuffer(t.RENDERBUFFER,P),T.depthBuffer){const me=T.depthTexture,he=me&&me.isDepthTexture?me.type:null,we=_(T.stencilBuffer,he),Te=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;Ce(T)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,gt(T),we,T.width,T.height):Q?t.renderbufferStorageMultisample(t.RENDERBUFFER,gt(T),we,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,we,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Te,t.RENDERBUFFER,P)}else{const me=T.textures;for(let he=0;he<me.length;he++){const we=me[he],Te=s.convert(we.format,we.colorSpace),ce=s.convert(we.type),de=E(we.internalFormat,Te,ce,we.normalized,we.colorSpace);Ce(T)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,gt(T),de,T.width,T.height):Q?t.renderbufferStorageMultisample(t.RENDERBUFFER,gt(T),de,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,de,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function We(P,T,Q){const me=T.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const he=i.get(T.depthTexture);he.__renderTarget=T;const we=me?T.depthTexture.image[0]:T.depthTexture.image;(!he.__webglTexture||we.width!==T.width||we.height!==T.height)&&(we.width=T.width,we.height=T.height,T.depthTexture.needsUpdate=!0),me?le(T.depthTexture,0):H(T.depthTexture,0);const Te=he.__webglTexture,ce=gt(T),de=me?t.TEXTURE_CUBE_MAP_POSITIVE_X+Q:t.TEXTURE_2D,xe=T.depthTexture.format===Hr?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(T.depthTexture.format===Jr)Ce(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,xe,de,Te,0,ce):t.framebufferTexture2D(t.FRAMEBUFFER,xe,de,Te,0);else if(T.depthTexture.format===Hr)Ce(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,xe,de,Te,0,ce):t.framebufferTexture2D(t.FRAMEBUFFER,xe,de,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ft(P){const T=i.get(P),Q=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const me=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),me){const he=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,me.removeEventListener("dispose",he)};me.addEventListener("dispose",he),T.__depthDisposeCallback=he}T.__boundDepthTexture=me}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(Q)for(let me=0;me<6;me++)We(T.__webglFramebuffer[me],P,me);else P.texture.mipmaps.length>0?We(T.__webglFramebuffer[0],P,0):We(T.__webglFramebuffer,P,0);else if(Q){T.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[me]),T.__webglDepthbuffer[me]===void 0)T.__webglDepthbuffer[me]=t.createRenderbuffer(),Ze(T.__webglDepthbuffer[me],P,!1);else{const he=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,we=T.__webglDepthbuffer[me];t.bindRenderbuffer(t.RENDERBUFFER,we),t.framebufferRenderbuffer(t.FRAMEBUFFER,he,t.RENDERBUFFER,we)}}else if(P.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=t.createRenderbuffer(),Ze(T.__webglDepthbuffer,P,!1);else{const he=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,we=T.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,we),t.framebufferRenderbuffer(t.FRAMEBUFFER,he,t.RENDERBUFFER,we)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function St(P,T,Q){const me=i.get(P);T!==void 0&&Ge(me.__webglFramebuffer,P,P.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),Q!==void 0&&ft(P)}function Ct(P){const T=P.texture,Q=i.get(P),me=i.get(T);P.addEventListener("dispose",F),R(P);const he=P.textures,we=P.isWebGLCubeRenderTarget===!0,Te=he.length>1;if(Te||(me.__webglTexture===void 0&&(me.__webglTexture=t.createTexture()),me.__version=T.version,a.memory.textures++),we){Q.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(T.mipmaps.length>0){Q.__webglFramebuffer[ce]=[];for(let de=0;de<T.mipmaps.length;de++)Q.__webglFramebuffer[ce][de]=t.createFramebuffer()}else Q.__webglFramebuffer[ce]=t.createFramebuffer()}else{if(T.mipmaps.length>0){Q.__webglFramebuffer=[];for(let ce=0;ce<T.mipmaps.length;ce++)Q.__webglFramebuffer[ce]=t.createFramebuffer()}else Q.__webglFramebuffer=t.createFramebuffer();if(Te)for(let ce=0,de=he.length;ce<de;ce++){const xe=i.get(he[ce]);xe.__webglTexture===void 0&&(xe.__webglTexture=t.createTexture(),a.memory.textures++)}if(P.samples>0&&Ce(P)===!1){Q.__webglMultisampledFramebuffer=t.createFramebuffer(),Q.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let ce=0;ce<he.length;ce++){const de=he[ce];Q.__webglColorRenderbuffer[ce]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,Q.__webglColorRenderbuffer[ce]);const xe=s.convert(de.format,de.colorSpace),O=s.convert(de.type),fe=E(de.internalFormat,xe,O,de.normalized,de.colorSpace,P.isXRRenderTarget===!0),ae=gt(P);t.renderbufferStorageMultisample(t.RENDERBUFFER,ae,fe,P.width,P.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ce,t.RENDERBUFFER,Q.__webglColorRenderbuffer[ce])}t.bindRenderbuffer(t.RENDERBUFFER,null),P.depthBuffer&&(Q.__webglDepthRenderbuffer=t.createRenderbuffer(),Ze(Q.__webglDepthRenderbuffer,P,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(we){n.bindTexture(t.TEXTURE_CUBE_MAP,me.__webglTexture),K(t.TEXTURE_CUBE_MAP,T);for(let ce=0;ce<6;ce++)if(T.mipmaps.length>0)for(let de=0;de<T.mipmaps.length;de++)Ge(Q.__webglFramebuffer[ce][de],P,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,de);else Ge(Q.__webglFramebuffer[ce],P,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);x(T)?M(t.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}else if(Te){for(let ce=0,de=he.length;ce<de;ce++){const xe=he[ce],O=i.get(xe);let fe=t.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(fe=P.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(fe,O.__webglTexture),K(fe,xe),Ge(Q.__webglFramebuffer,P,xe,t.COLOR_ATTACHMENT0+ce,fe,0),x(xe)&&M(fe)}n.unbindTexture()}else{let ce=t.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ce=P.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ce,me.__webglTexture),K(ce,T),T.mipmaps.length>0)for(let de=0;de<T.mipmaps.length;de++)Ge(Q.__webglFramebuffer[de],P,T,t.COLOR_ATTACHMENT0,ce,de);else Ge(Q.__webglFramebuffer,P,T,t.COLOR_ATTACHMENT0,ce,0);x(T)?M(ce):T.mipmaps.length>0&&t.texParameteri(ce,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}P.depthBuffer&&ft(P)}function Y(P){const T=P.textures;for(let Q=0,me=T.length;Q<me;Q++){const he=T[Q];if(x(he)&&he.mipmapsAutoUpdate===!0){const we=w(P),Te=i.get(he).__webglTexture;n.bindTexture(we,Te),M(we),n.unbindTexture()}}}const An=[];function st(P){if(P.samples>0){if(Ce(P)===!1){const T=P.textures,Q=P.width,me=P.height;let he=t.COLOR_BUFFER_BIT;const we=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Te=i.get(P),ce=T.length>1;if(ce)for(let xe=0;xe<T.length;xe++)n.bindFramebuffer(t.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+xe,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Te.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+xe,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let xe=0;xe<T.length;xe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(he|=t.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(he|=t.STENCIL_BUFFER_BIT)),ce){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Te.__webglColorRenderbuffer[xe]);const O=i.get(T[xe]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,O,0)}t.blitFramebuffer(0,0,Q,me,0,0,Q,me,he,t.NEAREST),l===!0&&(An.length=0,An.push(t.COLOR_ATTACHMENT0+xe),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&An.push(we),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,An))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ce)for(let xe=0;xe<T.length;xe++){n.bindFramebuffer(t.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+xe,t.RENDERBUFFER,Te.__webglColorRenderbuffer[xe]);const O=i.get(T[xe]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Te.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+xe,t.TEXTURE_2D,O,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){const T=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[T])}}}function gt(P){return Math.min(r.maxSamples,P.samples)}function Ce(P){const T=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function _t(P){const T=a.render.frame;f.get(P)!==T&&(f.set(P,T),P.update())}function Ue(P,T){const Q=P.colorSpace,me=P.format,he=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Q!==dc&&Q!==Or&&(it.getTransfer(Q)===dt?(me!==$i||he!==ti)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):lt("WebGLTextures: Unsupported texture color space:",Q)),T}function Ye(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(u.width=P.naturalWidth||P.width,u.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(u.width=P.displayWidth,u.height=P.displayHeight):(u.width=P.width,u.height=P.height),u}this.allocateTextureUnit=Se,this.resetTextureUnits=W,this.getTextureUnits=q,this.setTextureUnits=oe,this.setTexture2D=H,this.setTexture2DArray=ne,this.setTexture3D=ie,this.setTextureCube=le,this.rebindTextures=St,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=ft,this.setupFrameBufferTexture=Ge,this.useMultisampledRTT=Ce,this.dispose=U}function nA(t,e){function n(i,r=Or){let s;const a=it.getTransfer(r);if(i===ti)return t.UNSIGNED_BYTE;if(i===Jp)return t.UNSIGNED_SHORT_4_4_4_4;if(i===jp)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Ax)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Rx)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Tx)return t.BYTE;if(i===bx)return t.SHORT;if(i===il)return t.UNSIGNED_SHORT;if(i===Qp)return t.INT;if(i===Ji)return t.UNSIGNED_INT;if(i===Ii)return t.FLOAT;if(i===On)return t.HALF_FLOAT;if(i===Cx)return t.ALPHA;if(i===Px)return t.RGB;if(i===$i)return t.RGBA;if(i===Jr)return t.DEPTH_COMPONENT;if(i===Hr)return t.DEPTH_STENCIL;if(i===em)return t.RED;if(i===tm)return t.RED_INTEGER;if(i===Is)return t.RG;if(i===nm)return t.RG_INTEGER;if(i===im)return t.RGBA_INTEGER;if(i===Lu||i===Iu||i===Du||i===Nu)if(a===dt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Lu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Iu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Du)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Nu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Lu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Iu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Du)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Nu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fh||i===dh||i===hh||i===ph)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===fh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===dh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===hh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ph)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===mh||i===gh||i===vh||i===_h||i===xh||i===cc||i===yh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===mh||i===gh)return a===dt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===vh)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===_h)return s.COMPRESSED_R11_EAC;if(i===xh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===cc)return s.COMPRESSED_RG11_EAC;if(i===yh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Mh||i===Sh||i===wh||i===Eh||i===Th||i===bh||i===Ah||i===Rh||i===Ch||i===Ph||i===Lh||i===Ih||i===Dh||i===Nh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Mh)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Sh)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===wh)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Eh)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Th)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bh)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ah)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Rh)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ch)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ph)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Lh)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ih)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Dh)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Nh)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Uh||i===Fh||i===Oh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Uh)return a===dt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Fh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Oh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===kh||i===zh||i===fc||i===Bh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===kh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===zh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Bh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ua?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const iA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rA=`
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

}`;class sA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new Kx(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new fn({vertexShader:iA,fragmentShader:rA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new mt(new Ki(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class aA extends Us{constructor(e,n){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,u=null,f=null,h=null,c=null,m=null,v=null;const y=typeof XRWebGLBinding<"u",p=new sA,d={},g=n.getContextAttributes();let x=null,M=null;const w=[],E=[],_=new He;let S=null,R=null;const A=new ei;A.viewport=new It;const D=new ei;D.viewport=new It;const F=[A,D],G=new gw;let L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let H=w[Z];return H===void 0&&(H=new Df,w[Z]=H),H.getTargetRaySpace()},this.getControllerGrip=function(Z){let H=w[Z];return H===void 0&&(H=new Df,w[Z]=H),H.getGripSpace()},this.getHand=function(Z){let H=w[Z];return H===void 0&&(H=new Df,w[Z]=H),H.getHandSpace()};function k(Z){const H=E.indexOf(Z.inputSource);if(H===-1)return;const ne=w[H];ne!==void 0&&(ne.update(Z.inputSource,Z.frame,u||a),ne.dispatchEvent({type:Z.type,data:Z.inputSource}))}function C(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",C),r.removeEventListener("inputsourceschange",I);for(let Z=0;Z<w.length;Z++){const H=E[Z];H!==null&&(E[Z]=null,w[Z].disconnect(H))}L=null,U=null,p.reset();for(const Z in d)delete d[Z];if(e.setRenderTarget(x),m=null,c=null,h=null,r=null,M=null,Se.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),R!==null){const Z=R.camera;Z.fov=R.fov,Z.zoom=R.zoom,Z.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(Z){u=Z},this.getBaseLayer=function(){return c!==null?c:m},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(r,n)),h},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",C),r.addEventListener("inputsourceschange",I),g.xrCompatible!==!0&&await n.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,ie=null,le=null;g.depth&&(le=g.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ne=g.stencil?Hr:Jr,ie=g.stencil?Ua:Ji);const ve={colorFormat:n.RGBA8,depthFormat:le,scaleFactor:s};h=this.getBinding(),c=h.createProjectionLayer(ve),r.updateRenderState({layers:[c]}),e.setPixelRatio(1),e.setSize(c.textureWidth,c.textureHeight,!1),M=new kn(c.textureWidth,c.textureHeight,{format:$i,type:ti,depthTexture:new Oa(c.textureWidth,c.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{const ne={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,n,ne),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new kn(m.framebufferWidth,m.framebufferHeight,{format:$i,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await r.requestReferenceSpace(o),Se.setContext(r),Se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function I(Z){for(let H=0;H<Z.removed.length;H++){const ne=Z.removed[H],ie=E.indexOf(ne);ie>=0&&(E[ie]=null,w[ie].disconnect(ne))}for(let H=0;H<Z.added.length;H++){const ne=Z.added[H];let ie=E.indexOf(ne);if(ie===-1){for(let ve=0;ve<w.length;ve++)if(ve>=E.length){E.push(ne),ie=ve;break}else if(E[ve]===null){E[ve]=ne,ie=ve;break}if(ie===-1)break}const le=w[ie];le&&le.connect(ne)}}function N(Z,H){H===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(H.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let H=Z.near,ne=Z.far;p.texture!==null&&(p.depthNear>0&&(H=p.depthNear),p.depthFar>0&&(ne=p.depthFar)),G.near=D.near=A.near=H,G.far=D.far=A.far=ne,(L!==G.near||U!==G.far)&&(r.updateRenderState({depthNear:G.near,depthFar:G.far}),L=G.near,U=G.far),G.layers.mask=Z.layers.mask|6,A.layers.mask=G.layers.mask&-5,D.layers.mask=G.layers.mask&-3;const ie=Z.parent,le=G.cameras;N(G,ie);for(let ve=0;ve<le.length;ve++)N(le[ve],ie);G.projectionMatrix.copy(A.projectionMatrix),G.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&Z.isPerspectiveCamera&&(R={camera:Z,fov:Z.fov,zoom:Z.zoom}),W(Z,G,ie)};function W(Z,H,ne){ne===null?Z.matrix.copy(H.matrixWorld):(Z.matrix.copy(ne.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(H.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(H.projectionMatrix),Z.projectionMatrixInverse.copy(H.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Hh*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(c===null&&m===null))return l},this.setFoveation=function(Z){l=Z,c!==null&&(c.fixedFoveation=Z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(G)},this.getCameraTexture=function(Z){return d[Z]};let q=null;function oe(Z,H){if(f=H.getViewerPose(u||a),v=H,f!==null){const ne=f.views;m!==null&&(e.setRenderTargetFramebuffer(M,m.framebuffer),e.setRenderTarget(M));let ie=!1;ne.length!==G.cameras.length&&(G.cameras.length=0,ie=!0);for(let re=0;re<ne.length;re++){const K=ne[re];let te=null;if(m!==null)te=m.getViewport(K);else{const Ee=h.getViewSubImage(c,K);te=Ee.viewport,re===0&&(e.setRenderTargetTextures(M,Ee.colorTexture,Ee.depthStencilTexture),e.setRenderTarget(M))}let ue=F[re];ue===void 0&&(ue=new ei,ue.layers.enable(re),ue.viewport=new It,F[re]=ue),ue.matrix.fromArray(K.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(K.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(te.x,te.y,te.width,te.height),re===0&&(G.matrix.copy(ue.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),ie===!0&&G.cameras.push(ue)}const le=r.enabledFeatures;if(le&&le.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){h=i.getBinding();const re=h.getDepthInformation(ne[0]);re&&re.isValid&&re.texture&&p.init(re,r.renderState)}if(le&&le.includes("camera-access")&&y){e.state.unbindTexture(),h=i.getBinding();for(let re=0;re<ne.length;re++){const K=ne[re].camera;if(K){let te=d[K];te||(te=new Kx,d[K]=te);const ue=h.getCameraImage(K);te.sourceTexture=ue}}}}for(let ne=0;ne<w.length;ne++){const ie=E[ne],le=w[ne];ie!==null&&le!==void 0&&le.update(ie,H,u||a)}q&&q(Z,H),H.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:H}),v=null}const Se=new ty;Se.setAnimationLoop(oe),this.setAnimationLoop=function(Z){q=Z},this.dispose=function(){}}}const oA=new ht,fy=new $e;fy.set(-1,0,0,0,1,0,0,0,1);function lA(t,e){function n(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,Zx(t)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function r(p,d,g,x,M){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(p,d):d.isMeshLambertMaterial?(s(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(p,d),h(p,d)):d.isMeshPhongMaterial?(s(p,d),f(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(p,d),c(p,d),d.isMeshPhysicalMaterial&&m(p,d,M)):d.isMeshMatcapMaterial?(s(p,d),v(p,d)):d.isMeshDepthMaterial?s(p,d):d.isMeshDistanceMaterial?(s(p,d),y(p,d)):d.isMeshNormalMaterial?s(p,d):d.isLineBasicMaterial?(a(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?l(p,d,g,x):d.isSpriteMaterial?u(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,n(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,n(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,n(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===En&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,n(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===En&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,n(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,n(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);const g=e.get(d),x=g.envMap,M=g.envMapRotation;x&&(p.envMap.value=x,p.envMapRotation.value.setFromMatrix4(oA.makeRotationFromEuler(M)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(fy),p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,n(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,p.aoMapTransform))}function a(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,n(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,g,x){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*g,p.scale.value=x*.5,d.map&&(p.map.value=d.map,n(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,n(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function u(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,n(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,n(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function f(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function h(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function c(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,g){p.ior.value=d.ior,d.diffuseRoughness>0&&(p.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=d.diffuseRoughnessMap,n(d.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===En&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.retroreflectivity>0&&(p.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=g.texture,p.transmissionSamplerSize.value.set(g.width,g.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,d){d.matcap&&(p.matcap.value=d.matcap)}function y(p,d){const g=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(g.matrixWorld),p.nearDistance.value=g.shadow.camera.near,p.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function uA(t,e,n,i){let r={},s={};function a(g,x){const M=x.program;i.uniformBlockBinding(g,M,r[g.id])}function o(g,x){let M=r[g.id];M===void 0&&(v(g),M=l(g),r[g.id]=M,g.addEventListener("dispose",p));const w=x.program;i.updateUBOMapping(g,w);const E=e.render.frame;s[g.id]!==E&&(u(g),s[g.id]=E)}function l(g){const x=t.createBuffer(),M=g.__size,w=g.usage;return t.bindBuffer(t.UNIFORM_BUFFER,x),t.bufferData(t.UNIFORM_BUFFER,M,w),t.bindBuffer(t.UNIFORM_BUFFER,null),x}function u(g){const x=r[g.id],M=g.uniforms,w=g.__cache;t.bindBuffer(t.UNIFORM_BUFFER,x);for(let E=0,_=M.length;E<_;E++){const S=M[E];if(Array.isArray(S))for(let R=0,A=S.length;R<A;R++)f(S[R],E,R,w);else f(S,E,0,w)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function f(g,x,M,w){if(c(g,x,M,w)===!0){const E=g.__offset,_=g.value;if(Array.isArray(_)){let S=0;for(let R=0;R<_.length;R++){const A=_[R],D=y(A,!0);h(A,g.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,g.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,E,g.__data)}}function h(g,x,M){typeof g=="number"||typeof g=="boolean"?x[M]=g:g.isMatrix3?(x[M]=g.elements[0],x[M+1]=g.elements[1],x[M+2]=g.elements[2],x[M+3]=0,x[M+4]=g.elements[3],x[M+5]=g.elements[4],x[M+6]=g.elements[5],x[M+7]=0,x[M+8]=g.elements[6],x[M+9]=g.elements[7],x[M+10]=g.elements[8],x[M+11]=0):ArrayBuffer.isView(g)?x.set(g.subarray(0,x.length-M),M):g.toArray(x,M)}function c(g,x,M,w){const E=g.value,_=x+"_"+M;if(Array.isArray(E)){w[_]===void 0&&(w[_]=[]);const S=w[_];let R=!1;for(let A=0;A<E.length;A++)m(E[A],S,A)===!0&&(R=!0);return R}return m(E,w,_)}function m(g,x,M){if(x[M]===void 0)return typeof g=="number"||typeof g=="boolean"?x[M]=g:ArrayBuffer.isView(g)?x[M]=g.slice():x[M]=g.clone(),!0;{const w=x[M];if(typeof g=="number"||typeof g=="boolean"){if(w!==g)return x[M]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(w.equals(g)===!1)return w.copy(g),!0}}return!1}function v(g){const x=g.uniforms;let M=0;const w=16;for(let _=0,S=x.length;_<S;_++){const R=Array.isArray(x[_])?x[_]:[x[_]];for(let A=0,D=R.length;A<D;A++){const F=R[A],G=Array.isArray(F.value)?F.value:[F.value],L=Array.isArray(x[_])||Array.isArray(F.value);let U=M;for(let C=0,I=G.length;C<I;C++){const N=G[C],W=y(N,L),q=M%w,oe=q%W.boundary,Se=q+oe;M+=oe,Se!==0&&w-Se<W.storage&&(M+=w-Se),C===0&&(U=M),M+=W.storage}const k=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new k((M-U)/Float32Array.BYTES_PER_ELEMENT),F.__offset=U}}const E=M%w;return E>0&&(M+=w-E),g.__size=M,g.__cache={},this}function y(g,x){const M={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(M.boundary=4,M.storage=4):g.isVector2?(M.boundary=8,M.storage=8):g.isVector3||g.isColor?(M.boundary=16,M.storage=12):g.isVector4?(M.boundary=16,M.storage=16):g.isMatrix3?(M.boundary=16,M.storage=48):g.isMatrix4?(M.boundary=16,M.storage=64):g.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(M.boundary=16,M.storage=g.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",g),x===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(g){const x=g.target;x.removeEventListener("dispose",p),t.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function d(){for(const g in r)t.deleteBuffer(r[g]);r={},s={}}return{bind:a,update:o,dispose:d}}const cA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Wi=null;function fA(){return Wi===null&&(Wi=new Wx(cA,16,16,Is,On),Wi.name="DFG_LUT",Wi.minFilter=Wn,Wi.magFilter=Wn,Wi.wrapS=hr,Wi.wrapT=hr,Wi.generateMipmaps=!1,Wi.needsUpdate=!0),Wi}class dA{constructor(e={}){const{canvas:n=CS(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:c=!1,outputBufferType:m=ti}=e;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=a;const y=m,p=new Set([im,nm,tm]),d=new Set([ti,Ji,il,Ua,Jp,jp]),g=new Uint32Array(4),x=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let w=null,E=null;const _=[],S=[];let R=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let D=!1,F=null,G=null,L=null,U=null;this._outputColorSpace=jn;let k=0,C=0,I=null,N=-1,W=null;const q=new It,oe=new It;let Se=null;const Z=new Xe(0);let H=0,ne=n.width,ie=n.height,le=1,ve=null,X=null;const re=new It(0,0,ne,ie),K=new It(0,0,ne,ie);let te=!1;const ue=new sl,Ee=new lm;let Ae=!1,Ne=!1;const Ge=new ht,Ze=new V,We=new It,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let St=!1;function Ct(){return I===null?le:1}let Y=i;function An(b,B){return n.getContext(b,B)}let st,gt,Ce,_t,Ue,Ye,P,T,Q,me,he,we,Te,ce,de,xe,O,fe,ae,be,Me,z,ee;try{const b={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Wp}`),n.addEventListener("webglcontextlost",ge,!1),n.addEventListener("webglcontextrestored",Oe,!1),n.addEventListener("webglcontextcreationerror",ye,!1),Y===null){const B="webgl2";if(Y=An(B,b),Y===null)throw An(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}pe()}catch(b){throw n.removeEventListener("webglcontextlost",ge,!1),n.removeEventListener("webglcontextrestored",Oe,!1),n.removeEventListener("webglcontextcreationerror",ye,!1),lt("WebGLRenderer: "+b.message),b}function pe(){st=new m2(Y),st.init(),Me=new nA(Y,st),gt=new r2(Y,st,e,Me),Ce=new eA(Y,st),gt.reversedDepthBuffer&&c&&Ce.buffers.depth.setReversed(!0),G=Y.createFramebuffer(),L=Y.createFramebuffer(),U=Y.createFramebuffer(),_t=new _2(Y),Ue=new Bb,Ye=new tA(Y,st,Ce,Ue,gt,Me,_t),P=new p2(A),T=new yw(Y),z=new n2(Y,T),Q=new g2(Y,T,_t,z),me=new y2(Y,Q,T,z,_t),fe=new x2(Y,gt,Ye),de=new s2(Ue),he=new zb(A,P,st,gt,z,de),we=new lA(A,Ue),Te=new Gb,ce=new $b(st),O=new t2(A,P,Ce,me,v,l),xe=new jb(A,me,gt),ee=new uA(Y,_t,gt,Ce),ae=new i2(Y,st,_t),be=new v2(Y,st,_t),_t.programs=he.programs,A.capabilities=gt,A.extensions=st,A.properties=Ue,A.renderLists=Te,A.shadowMap=xe,A.state=Ce,A.info=_t}y!==ti&&(R=new S2(y,n.width,n.height,o,r,s));const $=new aA(A,Y);this.xr=$,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){const b=st.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=st.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(b){b!==void 0&&(le=b,this.setSize(ne,ie,!1))},this.getSize=function(b){return b.set(ne,ie)},this.setSize=function(b,B,se=!0){if($.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}ne=b,ie=B,n.width=Math.floor(b*le),n.height=Math.floor(B*le),se===!0&&(n.style.width=b+"px",n.style.height=B+"px"),R!==null&&R.setSize(n.width,n.height),this.setViewport(0,0,b,B)},this.getDrawingBufferSize=function(b){return b.set(ne*le,ie*le).floor()},this.setDrawingBufferSize=function(b,B,se){ne=b,ie=B,le=se,n.width=Math.floor(b*se),n.height=Math.floor(B*se),this.setViewport(0,0,b,B)},this.setEffects=function(b){if(y===ti){lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let B=0;B<b.length;B++)if(b[B].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(q)},this.getViewport=function(b){return b.copy(re)},this.setViewport=function(b,B,se,J){b.isVector4?re.set(b.x,b.y,b.z,b.w):re.set(b,B,se,J),Ce.viewport(q.copy(re).multiplyScalar(Ct()).round())},this.getScissor=function(b){return b.copy(K)},this.setScissor=function(b,B,se,J){b.isVector4?K.set(b.x,b.y,b.z,b.w):K.set(b,B,se,J),Ce.scissor(oe.copy(K).multiplyScalar(Ct()).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(b){Ce.setScissorTest(te=b)},this.setOpaqueSort=function(b){ve=b},this.setTransparentSort=function(b){X=b},this.getClearColor=function(b){return b.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(b=!0,B=!0,se=!0){let J=0;if(b){let j=!1;if(I!==null){const Pe=I.texture.format;j=p.has(Pe)}if(j){const Pe=I.texture.type,ke=d.has(Pe),Re=O.getClearColor(),De=O.getClearAlpha(),Ve=Re.r,Ke=Re.g,tt=Re.b;ke?(g[0]=Ve,g[1]=Ke,g[2]=tt,g[3]=De,Y.clearBufferuiv(Y.COLOR,0,g)):(x[0]=Ve,x[1]=Ke,x[2]=tt,x[3]=De,Y.clearBufferiv(Y.COLOR,0,x))}else J|=Y.COLOR_BUFFER_BIT}B&&(J|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(J|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&Y.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),F=b},this.dispose=function(){n.removeEventListener("webglcontextlost",ge,!1),n.removeEventListener("webglcontextrestored",Oe,!1),n.removeEventListener("webglcontextcreationerror",ye,!1),O.dispose(),Te.dispose(),ce.dispose(),Ye.dispose(),Ue.dispose(),P.dispose(),me.dispose(),Q.dispose(),z.dispose(),ee.dispose(),he.dispose(),$.dispose(),$.removeEventListener("sessionstart",er),$.removeEventListener("sessionend",Hi),Vt.stop()};function ge(b){b.preventDefault(),mc("WebGLRenderer: Context Lost."),D=!0}function Oe(){mc("WebGLRenderer: Context Restored."),D=!1;const b=_t.autoReset,B=xe.enabled,se=xe.autoUpdate,J=xe.needsUpdate,j=xe.type;pe(),_t.autoReset=b,xe.enabled=B,xe.autoUpdate=se,xe.needsUpdate=J,xe.type=j}function ye(b){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Qe(b){const B=b.target;B.removeEventListener("dispose",Qe),xt(B)}function xt(b){bt(b),Ue.remove(b)}function bt(b){const B=Ue.get(b).programs;B!==void 0&&(B.forEach(function(se){he.releaseProgram(se)}),b.isShaderMaterial&&he.releaseShaderCache(b))}this.renderBufferDirect=function(b,B,se,J,j,Pe){B===null&&(B=ft);const ke=j.isMesh&&j.matrixWorld.determinantAffine()<0,Re=xy(b,B,se,J,j);Ce.setMaterial(J,ke);let De=se.index,Ve=1;if(J.wireframe===!0){if(De=Q.getWireframeAttribute(se),De===void 0)return;Ve=2}const Ke=se.drawRange,tt=se.attributes.position;let ze=Ke.start*Ve,nt=(Ke.start+Ke.count)*Ve;Pe!==null&&(ze=Math.max(ze,Pe.start*Ve),nt=Math.min(nt,(Pe.start+Pe.count)*Ve)),De!==null?(ze=Math.max(ze,0),nt=Math.min(nt,De.count)):tt!=null&&(ze=Math.max(ze,0),nt=Math.min(nt,tt.count));const Wt=nt-ze;if(Wt<0||Wt===1/0)return;z.setup(j,J,Re,se,De);let yt,vt=ae;if(De!==null&&(yt=T.get(De),vt=be,vt.setIndex(yt)),j.isMesh)J.wireframe===!0?(Ce.setLineWidth(J.wireframeLinewidth*Ct()),vt.setMode(Y.LINES)):vt.setMode(Y.TRIANGLES);else if(j.isLine){let pn=J.linewidth;pn===void 0&&(pn=1),Ce.setLineWidth(pn*Ct()),j.isLineSegments?vt.setMode(Y.LINES):j.isLineLoop?vt.setMode(Y.LINE_LOOP):vt.setMode(Y.LINE_STRIP)}else j.isPoints?vt.setMode(Y.POINTS):j.isSprite&&vt.setMode(Y.TRIANGLES);if(j.isBatchedMesh)if(st.get("WEBGL_multi_draw"))vt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const pn=j._multiDrawStarts,Be=j._multiDrawCounts,Cn=j._multiDrawCount,ut=De?T.get(De).bytesPerElement:1,ss=Ue.get(J).currentProgram.getUniforms();for(let mn=0;mn<Cn;mn++)ss.setValue(Y,"_gl_DrawID",mn),vt.render(pn[mn]/ut,Be[mn])}else if(j.isInstancedMesh)vt.renderInstances(ze,Wt,j.count);else if(se.isInstancedBufferGeometry){const pn=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Be=Math.min(se.instanceCount,pn);vt.renderInstances(ze,Wt,Be)}else vt.render(ze,Wt)};function Gt(b,B,se,J){F!==null&&b.isNodeMaterial&&F.setObject(J,b),Ae===!0&&de.setState(b,se,!1),b.transparent===!0&&b.side===di&&b.forceSinglePass===!1?(b.side=En,b.needsUpdate=!0,qa(b,B,J),b.side=Ls,b.needsUpdate=!0,qa(b,B,J),b.side=di):qa(b,B,J)}this.compile=function(b,B,se=null){se===null&&(se=b),F!==null&&F.renderStart(b,B,se),E=ce.get(se),E.init(B),S.push(E),se.traverseVisible(function(j){j.isLight&&j.layers.test(B.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),b!==se&&b.traverseVisible(function(j){j.isLight&&j.layers.test(B.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),E.setupLights(),F!==null&&F.updateLights(E.state.lightsArray),Ne=this.localClippingEnabled,Ae=de.init(this.clippingPlanes,Ne),Ae===!0&&de.setGlobalState(this.clippingPlanes,B),F!==null&&xe.render(E.state.shadowsArray,se,B);const J=new Set;return b.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const Pe=j.material;if(Pe)if(Array.isArray(Pe))for(let ke=0;ke<Pe.length;ke++){const Re=Pe[ke];Gt(Re,se,B,j),J.add(Re)}else Gt(Pe,se,B,j),J.add(Pe)}),E=S.pop(),F!==null&&F.renderEnd(),J},this.compileAsync=function(b,B,se=null){const J=this.compile(b,B,se);return new Promise(j=>{function Pe(){if(J.forEach(function(ke){const De=Ue.get(ke).currentProgram;(De===void 0||De.isReady())&&J.delete(ke)}),J.size===0){j(b);return}setTimeout(Pe,10)}st.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Rn=null;function $n(b){Rn&&Rn(b)}function er(){Vt.stop()}function Hi(){Vt.start()}const Vt=new ty;Vt.setAnimationLoop($n),typeof self<"u"&&Vt.setContext(self),this.setAnimationLoop=function(b){Rn=b,$.setAnimationLoop(b),b===null?Vt.stop():Vt.start()},$.addEventListener("sessionstart",er),$.addEventListener("sessionend",Hi),this.render=function(b,B){if(B!==void 0&&B.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;F!==null&&F.renderStart(b,B);const se=$.enabled===!0&&$.isPresenting===!0,J=R!==null&&(I===null||se)&&R.begin(A,I);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&($.cameraAutoUpdate===!0&&$.updateCamera(B),B=$.getCamera()),b.isScene===!0&&b.onBeforeRender(A,b,B,I),E=ce.get(b,S.length),E.init(B),E.state.textureUnits=Ye.getTextureUnits(),S.push(E),Ge.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?Ee.setFromArrayCamera(B):ue.setFromProjectionMatrix(Ge,Di,B.reversedDepth),Ne=this.localClippingEnabled,Ae=de.init(this.clippingPlanes,Ne),w=Te.get(b,_.length),w.init(),_.push(w),this.info.render.frame++,$.enabled===!0&&$.isPresenting===!0){const ke=A.xr.getDepthSensingMesh();ke!==null&&Kn(ke,B,-1/0,A.sortObjects)}Kn(b,B,0,A.sortObjects),w.finish(),F!==null&&F.updateLights(E.state.lightsArray),A.sortObjects===!0&&w.sort(ve,X),St=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,St&&O.addToRenderList(w,b),this.info.autoReset===!0&&this.info.reset(),Ae===!0&&de.beginShadows();const j=E.state.shadowsArray;if(xe.render(j,b,B),Ae===!0&&de.endShadows(),(J&&R.hasRenderPass())===!1){const ke=w.opaque,Re=w.transmissive;if(E.setupLights(),B.isArrayCamera){const De=B.cameras;if(Re.length>0)for(let Ve=0,Ke=De.length;Ve<Ke;Ve++){const tt=De[Ve];li(ke,Re,b,tt)}St&&O.render(b);for(let Ve=0,Ke=De.length;Ve<Ke;Ve++){const tt=De[Ve];yi(w,b,tt,tt.viewport)}}else Re.length>0&&li(ke,Re,b,B),St&&O.render(b),yi(w,b,B)}I!==null&&C===0&&(Ye.updateMultisampleRenderTarget(I),Ye.updateRenderTargetMipmap(I)),J&&R.end(A),b.isScene===!0&&b.onAfterRender(A,b,B),z.resetDefaultState(),N=-1,W=null,S.pop(),S.length>0?(E=S[S.length-1],Ye.setTextureUnits(E.state.textureUnits),Ae===!0&&de.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,F!==null&&F.renderEnd()};function Kn(b,B,se,J){if(b.visible===!1)return;if(b.layers.test(B.layers)){if(b.isGroup)se=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(B);else if(b.isLight)E.pushLight(b),b.castShadow&&E.pushShadow(b);else if(b.isSprite){const ke=B.isArrayCamera?Ee:ue;if(!b.frustumCulled||b.intersectsFrustum(ke)){J&&We.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ge);const Re=me.update(b),De=b.material;De.visible&&w.push(b,Re,De,se,We.z,null,B)}}else if(b.isMesh||b.isLine||b.isPoints){const ke=B.isArrayCamera?Ee:ue;if(!b.frustumCulled||b.intersectsFrustum(ke)){const Re=me.update(b),De=b.material;if(J&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),We.copy(b.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),We.copy(Re.boundingSphere.center)),We.applyMatrix4(b.matrixWorld).applyMatrix4(Ge)),Array.isArray(De)){const Ve=Re.groups;for(let Ke=0,tt=Ve.length;Ke<tt;Ke++){const ze=Ve[Ke],nt=De[ze.materialIndex];nt&&nt.visible&&w.push(b,Re,nt,se,We.z,ze,B)}}else De.visible&&w.push(b,Re,De,se,We.z,null,B)}}}const Pe=b.children;for(let ke=0,Re=Pe.length;ke<Re;ke++)Kn(Pe[ke],B,se,J)}function yi(b,B,se,J){const{opaque:j,transmissive:Pe,transparent:ke}=b;E.setupLightsView(se),Ae===!0&&de.setGlobalState(A.clippingPlanes,se),J&&Ce.viewport(q.copy(J)),j.length>0&&Mi(j,B,se),Pe.length>0&&Mi(Pe,B,se),ke.length>0&&Mi(ke,B,se),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function li(b,B,se,J){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[J.id]===void 0){const ze=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[J.id]=new kn(1,1,{generateMipmaps:!0,type:ze?On:ti,minFilter:Br,samples:Math.max(4,gt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}const Pe=E.state.transmissionRenderTarget[J.id],ke=J.viewport||q;Pe.setSize(ke.z*A.transmissionResolutionScale,ke.w*A.transmissionResolutionScale);const Re=A.getRenderTarget(),De=A.getActiveCubeFace(),Ve=A.getActiveMipmapLevel();A.setRenderTarget(Pe),A.getClearColor(Z),H=A.getClearAlpha(),H<1&&A.setClearColor(16777215,.5),A.clear(),St&&O.render(se);const Ke=A.toneMapping;A.toneMapping=mr;const tt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),E.setupLightsView(J),Ae===!0&&de.setGlobalState(A.clippingPlanes,J),Mi(b,se,J),Ye.updateMultisampleRenderTarget(Pe),Ye.updateRenderTargetMipmap(Pe),st.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let nt=0,Wt=B.length;nt<Wt;nt++){const yt=B[nt],{object:vt,geometry:pn,material:Be,group:Cn}=yt;if(Be.side===di&&vt.layers.test(J.layers)){const ut=Be.side;Be.side=En,Be.needsUpdate=!0,ym(vt,se,J,pn,Be,Cn),Be.side=ut,Be.needsUpdate=!0,ze=!0}}ze===!0&&(Ye.updateMultisampleRenderTarget(Pe),Ye.updateRenderTargetMipmap(Pe))}A.setRenderTarget(Re,De,Ve),A.setClearColor(Z,H),tt!==void 0&&(J.viewport=tt),A.toneMapping=Ke}function Mi(b,B,se){const J=B.isScene===!0?B.overrideMaterial:null;for(let j=0,Pe=b.length;j<Pe;j++){const ke=b[j],{object:Re,geometry:De,group:Ve}=ke;let Ke=ke.material;Ke.allowOverride===!0&&J!==null&&(Ke=J),Re.layers.test(se.layers)&&ym(Re,B,se,De,Ke,Ve)}}function ym(b,B,se,J,j,Pe){F!==null&&j.isNodeMaterial&&F.setObject(b,j),b.onBeforeRender(A,B,se,J,j,Pe),b.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),j.onBeforeRender(A,B,se,J,b,Pe),j.transparent===!0&&j.side===di&&j.forceSinglePass===!1?(j.side=En,j.needsUpdate=!0,A.renderBufferDirect(se,B,J,j,b,Pe),j.side=Ls,j.needsUpdate=!0,A.renderBufferDirect(se,B,J,j,b,Pe),j.side=di):A.renderBufferDirect(se,B,J,j,b,Pe),b.onAfterRender(A,B,se,J,j,Pe)}function Mm(b){let B=0;for(const se of b)se.texture!==null&&B++;return B}function qa(b,B,se){B.isScene!==!0&&(B=ft);const J=Ue.get(b),j=E.state.lights,Pe=E.state.shadowsArray,ke=j.state.version,Re=he.getParameters(b,j.state,Pe,B,se,E.state.lightProbeGridArray),De=he.getProgramCacheKey(Re);let Ve=J.programs;J.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?B.environment:null,J.fog=B.fog;const Ke=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;J.envMap=P.get(b.envMap||J.environment,Ke),J.envMapRotation=J.environment!==null&&b.envMap===null?B.environmentRotation:b.envMapRotation,Ve===void 0&&(b.addEventListener("dispose",Qe),Ve=new Map,J.programs=Ve,J.programVariants=new Map);let tt=Ve.get(De);if(tt!==void 0){if(J.currentProgram===tt&&J.lightsStateVersion===ke)return wm(b,Re),tt}else Re.uniforms=he.getUniforms(b),F!==null&&b.isNodeMaterial&&F.build(b,se,Re),b.onBeforeCompile(Re,A),tt=he.acquireProgram(Re,De),Ve.set(De,tt),J.uniforms=Re.uniforms;const ze=J.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(ze.clippingPlanes=de.uniform),wm(b,Re),J.needsLights=My(b),J.lightsStateVersion=ke,J.needsLights&&(ze.ambientLightColor.value=j.state.ambient,ze.lightProbe.value=j.state.probe,ze.sunLights.value=j.state.sun,ze.sunLightShadows.value=j.state.sunShadow,ze.directionalLights.value=j.state.directional,ze.directionalLightShadows.value=j.state.directionalShadow,ze.spotLights.value=j.state.spot,ze.spotLightShadows.value=j.state.spotShadow,ze.rectAreaLights.value=j.state.rectArea,ze.ltc_1.value=j.state.rectAreaLTC1,ze.ltc_2.value=j.state.rectAreaLTC2,ze.pointLights.value=j.state.point,ze.pointLightShadows.value=j.state.pointShadow,ze.hemisphereLights.value=j.state.hemi,ze.sunShadowMatrix.value=j.state.sunShadowMatrix,ze.sunShadowCascade.value=j.state.sunShadowCascade,ze.directionalShadowMatrix.value=j.state.directionalShadowMatrix,ze.spotLightMatrix.value=j.state.spotLightMatrix,ze.spotLightMap.value=j.state.spotLightMap,ze.pointShadowMatrix.value=j.state.pointShadowMatrix),J.numLightProbeGrids=Mm(E.state.lightProbeGridArray),J.currentProgram=tt,J.uniformsList=null,tt}function _y(b,B,se,J,j){const Pe=Ue.get(b),ke=Pe.currentProgram.id+","+J+","+j;let Re=Pe.programVariants.get(ke);return Re===void 0?(Re=qa(b,B,se),Pe.programVariants.set(ke,Re)):(Pe.currentProgram=Re,Pe.uniformsList=null,Pe.outputColorSpace=J,Pe.toneMapping=j),Re}function Sm(b){if(b.uniformsList===null){const B=b.currentProgram.getUniforms();b.uniformsList=Fu.seqWithValue(B.seq,b.uniforms)}return b.uniformsList}function wm(b,B){const se=Ue.get(b);se.outputColorSpace=B.outputColorSpace,se.batching=B.batching,se.batchingColor=B.batchingColor,se.instancing=B.instancing,se.instancingColor=B.instancingColor,se.instancingMorph=B.instancingMorph,se.skinning=B.skinning,se.morphTargets=B.morphTargets,se.morphNormals=B.morphNormals,se.morphColors=B.morphColors,se.morphTargetsCount=B.morphTargetsCount,se.numClippingPlanes=B.numClippingPlanes,se.numIntersection=B.numClipIntersection,se.vertexAlphas=B.vertexAlphas,se.vertexTangents=B.vertexTangents,se.toneMapping=B.toneMapping}function xy(b,B,se,J,j){B.isScene!==!0&&(B=ft),Ye.resetTextureUnits();const Pe=B.fog,ke=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?B.environment:null,Re=I===null?A.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:it.workingColorSpace,De=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Ve=P.get(J.envMap||ke,De),Ke=J.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,tt=!!se.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),ze=!!se.morphAttributes.position,nt=!!se.morphAttributes.normal,Wt=!!se.morphAttributes.color;let yt=mr;J.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(yt=A.toneMapping);const vt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,pn=vt!==void 0?vt.length:0,Be=Ue.get(J),Cn=E.state.lights;if(Ae===!0&&(Ne===!0||b!==W)){const Pt=b===W&&J.id===N;de.setState(J,b,Pt)}let ut=!1,ss=!1;J.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==Cn.state.version||j.isBatchedMesh&&Be.batching===!1||!j.isBatchedMesh&&Be.batching===!0||j.isBatchedMesh&&Be.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Be.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Be.instancing===!1||!j.isInstancedMesh&&Be.instancing===!0||j.isSkinnedMesh&&Be.skinning===!1||!j.isSkinnedMesh&&Be.skinning===!0||j.isInstancedMesh&&Be.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Be.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Be.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Be.instancingMorph===!1&&j.morphTexture!==null||Be.envMap!==Ve||J.fog===!0&&Be.fog!==Pe||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==de.numPlanes||Be.numIntersection!==de.numIntersection)||Be.vertexAlphas!==Ke||Be.vertexTangents!==tt||Be.morphTargets!==ze||Be.morphNormals!==nt||Be.morphColors!==Wt||Be.morphTargetsCount!==pn||Be.numLightProbeGrids!==Mm(E.state.lightProbeGridArray)?ut=!0:(Be.outputColorSpace!==Re||Be.toneMapping!==yt)&&(ss=!0):(ut=!0,Be.__version=J.version);let mn=Be.currentProgram;(ut===!0||ss===!0)&&(mn=ss===!0?_y(J,B,j,Re,yt):qa(J,B,j),F&&J.isNodeMaterial&&F.onUpdateProgram(J,mn,Be));let pl=!1,Er=!1,as=!1;const at=mn.getUniforms(),ln=Be.uniforms;if(Ce.useProgram(mn.program)&&(pl=!0,Er=!0,as=!0),J.id!==N&&(N=J.id,Er=!0),pl||W!==b){Ce.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),at.setValue(Y,"projectionMatrix",b.projectionMatrix),at.setValue(Y,"viewMatrix",b.matrixWorldInverse);const jt=at.map.cameraPosition;jt!==void 0&&jt.setValue(Y,Ze.setFromMatrixPosition(b.matrixWorld)),gt.logarithmicDepthBuffer&&at.setValue(Y,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&at.setValue(Y,"isOrthographic",b.isOrthographicCamera===!0),W!==b&&(W=b,Er=!0,as=!0)}if(Be.needsLights&&(Cn.state.sunShadowMap.length>0&&at.setValue(Y,"sunShadowMap",Cn.state.sunShadowMap,Ye),Cn.state.directionalShadowMap.length>0&&at.setValue(Y,"directionalShadowMap",Cn.state.directionalShadowMap,Ye),Cn.state.spotShadowMap.length>0&&at.setValue(Y,"spotShadowMap",Cn.state.spotShadowMap,Ye),Cn.state.pointShadowMap.length>0&&at.setValue(Y,"pointShadowMap",Cn.state.pointShadowMap,Ye)),j.isSkinnedMesh){at.setOptional(Y,j,"bindMatrix"),at.setOptional(Y,j,"bindMatrixInverse");const Pt=j.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),at.setValue(Y,"boneTexture",Pt.boneTexture,Ye))}j.isBatchedMesh&&(at.setOptional(Y,j,"batchingTexture"),at.setValue(Y,"batchingTexture",j._matricesTexture,Ye),at.setOptional(Y,j,"batchingIdTexture"),at.setValue(Y,"batchingIdTexture",j._indirectTexture,Ye),at.setOptional(Y,j,"batchingColorTexture"),j._colorsTexture!==null&&at.setValue(Y,"batchingColorTexture",j._colorsTexture,Ye));const Si=se.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0)&&fe.update(j,se,mn),(Er||Be.receiveShadow!==j.receiveShadow)&&(Be.receiveShadow=j.receiveShadow,at.setValue(Y,"receiveShadow",j.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&B.environment!==null&&(ln.envMapIntensity.value=B.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=fA()),Er){if(at.setValue(Y,"toneMappingExposure",A.toneMappingExposure),Be.needsLights&&yy(ln,as),Pe&&J.fog===!0&&we.refreshFogUniforms(ln,Pe),we.refreshMaterialUniforms(ln,J,le,ie,E.state.transmissionRenderTarget[b.id]),Be.needsLights&&Be.numLightProbeGrids>0){const Pt=M;let jt=0;for(const tr of E.state.lightProbeGridArray)tr.texture!==null&&(Pt.textures[jt]=tr.texture,Pt.min[jt]=tr.boundingBox.min,Pt.max[jt]=tr.boundingBox.max,Pt.resolution[jt]=tr.resolution,jt++);for(const tr in Pt)Pt[tr].length=jt;ln.probesSH.value=Pt.textures,ln.probesMin.value=Pt.min,ln.probesMax.value=Pt.max,ln.probesResolution.value=Pt.resolution}Fu.upload(Y,Sm(Be),ln,Ye)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Fu.upload(Y,Sm(Be),ln,Ye),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&at.setValue(Y,"center",j.center),at.setValue(Y,"modelViewMatrix",j.modelViewMatrix),at.setValue(Y,"normalMatrix",j.normalMatrix),at.setValue(Y,"modelMatrix",j.matrixWorld),J.uniformsGroups!==void 0){const Pt=J.uniformsGroups;for(let jt=0,tr=Pt.length;jt<tr;jt++){const Tm=Pt[jt];ee.update(Tm,mn),ee.bind(Tm,mn)}}return mn}function yy(b,B){b.ambientLightColor.needsUpdate=B,b.lightProbe.needsUpdate=B,b.sunLights.needsUpdate=B,b.sunLightShadows.needsUpdate=B,b.directionalLights.needsUpdate=B,b.directionalLightShadows.needsUpdate=B,b.pointLights.needsUpdate=B,b.pointLightShadows.needsUpdate=B,b.spotLights.needsUpdate=B,b.spotLightShadows.needsUpdate=B,b.rectAreaLights.needsUpdate=B,b.hemisphereLights.needsUpdate=B}function My(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(b,B,se){const J=Ue.get(b);J.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Ue.get(b.texture).__webglTexture=B,Ue.get(b.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:se,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,B){const se=Ue.get(b);se.__webglFramebuffer=B,se.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(b,B=0,se=0){I=b,k=B,C=se;let J=null,j=!1,Pe=!1;if(b){const Re=Ue.get(b);if(Re.__useDefaultFramebuffer!==void 0){Ce.bindFramebuffer(Y.FRAMEBUFFER,Re.__webglFramebuffer),q.copy(b.viewport),oe.copy(b.scissor),Se=b.scissorTest,Ce.viewport(q),Ce.scissor(oe),Ce.setScissorTest(Se),N=-1;return}else if(Re.__webglFramebuffer===void 0)Ye.setupRenderTarget(b);else if(Re.__hasExternalTextures)Ye.rebindTextures(b,Ue.get(b.texture).__webglTexture,Ue.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Ke=b.depthTexture;if(Re.__boundDepthTexture!==Ke){if(Ke!==null&&Ue.has(Ke)&&(b.width!==Ke.image.width||b.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(b)}}const De=b.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Pe=!0);const Ve=Ue.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ve[B])?J=Ve[B][se]:J=Ve[B],j=!0):b.samples>0&&Ye.useMultisampledRTT(b)===!1?J=Ue.get(b).__webglMultisampledFramebuffer:Array.isArray(Ve)?J=Ve[se]:J=Ve,q.copy(b.viewport),oe.copy(b.scissor),Se=b.scissorTest}else q.copy(re).multiplyScalar(le).floor(),oe.copy(K).multiplyScalar(le).floor(),Se=te;if(se!==0&&(J=G),Ce.bindFramebuffer(Y.FRAMEBUFFER,J)&&Ce.drawBuffers(b,J),Ce.viewport(q),Ce.scissor(oe),Ce.setScissorTest(Se),j){const Re=Ue.get(b.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+B,Re.__webglTexture,se)}else if(Pe){const Re=B;for(let De=0;De<b.textures.length;De++){const Ve=Ue.get(b.textures[De]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+De,Ve.__webglTexture,se,Re)}}else if(b!==null&&se!==0){const Re=Ue.get(b.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Re.__webglTexture,se)}N=-1};function Em(b){const B=Ue.get(b);return(B.__readFormat!==b.format||B.__readType!==b.type)&&(B.__readFormat=b.format,B.__readType=b.type,B.__formatReadable=gt.textureFormatReadable(b.format),B.__typeReadable=gt.textureTypeReadable(b.type)),B}this.readRenderTargetPixels=function(b,B,se,J,j,Pe,ke,Re=0){if(!(b&&b.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Ue.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ke!==void 0&&(De=De[ke],Array.isArray(De)&&(De=De[0])),De){Ce.bindFramebuffer(Y.FRAMEBUFFER,De);try{const Ve=b.textures[Re],Ke=Ve.format,tt=Ve.type;b.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Re);const ze=Em(Ve);if(ze.__formatReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ze.__typeReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=b.width-J&&se>=0&&se<=b.height-j&&Y.readPixels(B,se,J,j,Me.convert(Ke),Me.convert(tt),Pe)}finally{const Ve=I!==null?Ue.get(I).__webglFramebuffer:null;Ce.bindFramebuffer(Y.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(b,B,se,J,j,Pe,ke,Re=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Ue.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ke!==void 0&&(De=De[ke],Array.isArray(De)&&(De=De[0])),De)if(B>=0&&B<=b.width-J&&se>=0&&se<=b.height-j){Ce.bindFramebuffer(Y.FRAMEBUFFER,De);const Ve=b.textures[Re],Ke=Ve.format,tt=Ve.type;b.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Re);const ze=Em(Ve);if(ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const nt=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,nt),Y.bufferData(Y.PIXEL_PACK_BUFFER,Pe.byteLength,Y.STREAM_READ),Y.readPixels(B,se,J,j,Me.convert(Ke),Me.convert(tt),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null);const Wt=I!==null?Ue.get(I).__webglFramebuffer:null;Ce.bindFramebuffer(Y.FRAMEBUFFER,Wt);const yt=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await PS(Y,yt,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,nt),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Pe),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(nt),Y.deleteSync(yt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,B=null,se=0){const J=Math.pow(2,-se),j=Math.floor(b.image.width*J),Pe=Math.floor(b.image.height*J),ke=B!==null?B.x:0,Re=B!==null?B.y:0;Ye.setTexture2D(b,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,se,0,0,ke,Re,j,Pe),Ce.unbindTexture()},this.copyTextureToTexture=function(b,B,se=null,J=null,j=0,Pe=0){let ke,Re,De,Ve,Ke,tt,ze,nt,Wt;const yt=b.isCompressedTexture?b.mipmaps[Pe]:b.image;if(se!==null)ke=se.max.x-se.min.x,Re=se.max.y-se.min.y,De=se.isBox3?se.max.z-se.min.z:1,Ve=se.min.x,Ke=se.min.y,tt=se.isBox3?se.min.z:0;else{const at=Math.pow(2,-j);ke=Math.floor(yt.width*at),Re=Math.floor(yt.height*at),b.isDataArrayTexture?De=yt.depth:b.isData3DTexture?De=Math.floor(yt.depth*at):De=1,Ve=0,Ke=0,tt=0}J!==null?(ze=J.x,nt=J.y,Wt=J.z):(ze=0,nt=0,Wt=0);const vt=Me.convert(B.format),pn=Me.convert(B.type);let Be;B.isData3DTexture?(Ye.setTexture3D(B,0),Be=Y.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Ye.setTexture2DArray(B,0),Be=Y.TEXTURE_2D_ARRAY):(Ye.setTexture2D(B,0),Be=Y.TEXTURE_2D),Ce.activeTexture(Y.TEXTURE0),Ce.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,B.flipY),Ce.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),Ce.pixelStorei(Y.UNPACK_ALIGNMENT,B.unpackAlignment);const Cn=Ce.getParameter(Y.UNPACK_ROW_LENGTH),ut=Ce.getParameter(Y.UNPACK_IMAGE_HEIGHT),ss=Ce.getParameter(Y.UNPACK_SKIP_PIXELS),mn=Ce.getParameter(Y.UNPACK_SKIP_ROWS),pl=Ce.getParameter(Y.UNPACK_SKIP_IMAGES);Ce.pixelStorei(Y.UNPACK_ROW_LENGTH,yt.width),Ce.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,yt.height),Ce.pixelStorei(Y.UNPACK_SKIP_PIXELS,Ve),Ce.pixelStorei(Y.UNPACK_SKIP_ROWS,Ke),Ce.pixelStorei(Y.UNPACK_SKIP_IMAGES,tt);const Er=b.isDataArrayTexture||b.isData3DTexture,as=B.isDataArrayTexture||B.isData3DTexture;if(b.isDepthTexture){const at=Ue.get(b),ln=Ue.get(B),Si=Ue.get(at.__renderTarget),Pt=Ue.get(ln.__renderTarget);Ce.bindFramebuffer(Y.READ_FRAMEBUFFER,Si.__webglFramebuffer),Ce.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let jt=0;jt<De;jt++)Er&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ue.get(b).__webglTexture,j,tt+jt),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ue.get(B).__webglTexture,Pe,Wt+jt)),Y.blitFramebuffer(Ve,Ke,Ve+ke,Ke+Re,ze,nt,ze+ke,nt+Re,Y.DEPTH_BUFFER_BIT,Y.NEAREST);Ce.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(j!==0||b.isRenderTargetTexture||Ue.has(b)){const at=Ue.get(b),ln=Ue.get(B);Ce.bindFramebuffer(Y.READ_FRAMEBUFFER,L),Ce.bindFramebuffer(Y.DRAW_FRAMEBUFFER,U);for(let Si=0;Si<De;Si++)Er?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,at.__webglTexture,j,tt+Si):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,at.__webglTexture,j),as?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,ln.__webglTexture,Pe,Wt+Si):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,ln.__webglTexture,Pe),j!==0?Y.blitFramebuffer(Ve,Ke,Ve+ke,Ke+Re,ze,nt,ze+ke,nt+Re,Y.COLOR_BUFFER_BIT,Y.NEAREST):as?Y.copyTexSubImage3D(Be,Pe,ze,nt,Wt+Si,Ve,Ke,ke,Re):Y.copyTexSubImage2D(Be,Pe,ze,nt,Ve,Ke,ke,Re);Ce.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else as?b.isDataTexture||b.isData3DTexture?Y.texSubImage3D(Be,Pe,ze,nt,Wt,ke,Re,De,vt,pn,yt.data):B.isCompressedArrayTexture?Y.compressedTexSubImage3D(Be,Pe,ze,nt,Wt,ke,Re,De,vt,yt.data):Y.texSubImage3D(Be,Pe,ze,nt,Wt,ke,Re,De,vt,pn,yt):b.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,Pe,ze,nt,ke,Re,vt,pn,yt.data):b.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,Pe,ze,nt,yt.width,yt.height,vt,yt.data):Y.texSubImage2D(Y.TEXTURE_2D,Pe,ze,nt,ke,Re,vt,pn,yt);Ce.pixelStorei(Y.UNPACK_ROW_LENGTH,Cn),Ce.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,ut),Ce.pixelStorei(Y.UNPACK_SKIP_PIXELS,ss),Ce.pixelStorei(Y.UNPACK_SKIP_ROWS,mn),Ce.pixelStorei(Y.UNPACK_SKIP_IMAGES,pl),Pe===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&Y.generateMipmap(Be),Ce.unbindTexture()},this.initRenderTarget=function(b){Ue.get(b).__webglFramebuffer===void 0&&Ye.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ye.setTextureCube(b,0):b.isData3DTexture?Ye.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ye.setTexture2DArray(b,0):Ye.setTexture2D(b,0),Ce.unbindTexture()},this.resetState=function(){k=0,C=0,I=null,Ce.reset(),z.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),n.unpackColorSpace=it._getUnpackColorSpace()}}const Ou={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Xa{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const hA=new cm(-1,1,1,-1,0,1);class pA extends Rt{constructor(){super(),this.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new je([0,2,0,0,2,0],2))}}const mA=new pA;class dm{constructor(e){this._mesh=new mt(mA,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,hA)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class gA extends Xa{constructor(e,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,e instanceof fn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=al.clone(e.uniforms),this.material=new fn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new dm(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Gg extends Xa{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class vA extends Xa{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class _A{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){const i=e.getSize(new He);this._width=i.width,this._height=i.height,n=new kn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:On}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new gA(Ou),this.copyPass.material.blending=ws,this.timer=new vw}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Gg!==void 0&&(a instanceof Gg?i=!0:a instanceof vA&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){const n=this.renderer.getSize(new He);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class xA extends Xa{constructor(e,n,i=null,r=null,s=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Xe}render(e,n,i){const r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}}const yA={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Xe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ba extends Xa{constructor(e,n=1,i,r){super(),this.strength=n,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new He(e.x,e.y):new He(256,256),this.clearColor=new Xe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new kn(s,a,{type:On,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const h=new kn(s,a,{type:On,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+f,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const c=new kn(s,a,{type:On,depthBuffer:!1});c.texture.name="UnrealBloomPass.v"+f,c.texture.generateMipmaps=!1,this.renderTargetsVertical.push(c),s=Math.round(s/2),a=Math.round(a/2)}const o=yA;this.highPassUniforms=al.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new fn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new He(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=al.clone(Ou.uniforms),this.blendMaterial=new fn({uniforms:this.copyUniforms,vertexShader:Ou.vertexShader,fragmentShader:Ou.fragmentShader,premultipliedAlpha:!0,blending:Oi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Xe,this._oldClearAlpha=1,this._basic=new jr,this._fsQuad=new dm(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),r=Math.round(n/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new He(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,n,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ba.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ba.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const n=[],i=e/3;for(let a=0;a<e;a++)n.push(.39894*Math.exp(-.5*a*a/(i*i))/i);const r=[],s=[];for(let a=1;a<e;a+=2){const o=n[a],l=a+1<e?n[a+1]:0,u=o+l;r.push((a*o+(a+1)*l)/u),s.push(u)}return new fn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new He(.5,.5)},direction:{value:new He(.5,.5)},centerWeight:{value:n[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}}Ba.BlurDirectionX=new He(1,0);Ba.BlurDirectionY=new He(0,1);const lu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class MA extends Xa{constructor(){super(),this.isOutputPass=!0,this.uniforms=al.clone(lu.uniforms),this.material=new Qx({name:lu.name,uniforms:this.uniforms,vertexShader:lu.vertexShader,fragmentShader:lu.fragmentShader}),this._fsQuad=new dm(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},it.getTransfer(this._outputColorSpace)===dt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Xp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Yp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===qp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Hc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Kp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Zp?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===$p&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const SA=110,tn=t=>SA*Math.pow(2,t/12),jf=[[-12,0,3,7],[-16,-4,3,8],[-14,-2,2,5],[-17,-5,2,7]],wA=[[12,15,19,24],[8,12,15,20],[10,14,17,22],[7,11,14,19]];function EA(t){const{ctx:e,out:n}=t.audio,i=e.createGain();i.gain.value=.9,i.connect(n);const r=Math.floor(e.sampleRate*2.2),s=e.createBuffer(2,r,e.sampleRate);for(let k=0;k<2;k+=1){const C=s.getChannelData(k);for(let I=0;I<r;I+=1)C[I]=(Math.random()*2-1)*Math.pow(1-I/r,3.4)}const a=e.createConvolver();a.buffer=s;const o=e.createGain();o.gain.value=.26,a.connect(o).connect(n);const l=e.createBuffer(1,e.sampleRate*2,e.sampleRate),u=l.getChannelData(0);for(let k=0;k<u.length;k+=1)u[k]=Math.random()*2-1;const f=(k,C,I,N)=>{const W=e.createBufferSource();W.buffer=l,W.loop=!0;const q=e.createBiquadFilter();q.type=k,q.frequency.value=C,q.Q.value=I;const oe=e.createGain();return oe.gain.value=0,W.connect(q).connect(oe).connect(i),N&&oe.connect(a),W.start(0,Math.random()),{filter:q,gain:oe}},h=f("bandpass",480,.8,!0),c=f("bandpass",900,5,!0),m=f("lowpass",95,.7,!1),v=f("bandpass",520,.5,!1),y=e.createBiquadFilter();y.type="lowpass",y.frequency.value=340;const p=e.createGain();p.gain.value=0,y.connect(p).connect(i),p.connect(a);const d=jf[0].map(k=>[-6,5].map(C=>{const I=e.createOscillator();return I.type="sawtooth",I.frequency.value=tn(k),I.detune.value=C,I.connect(y),I.start(),I})),g=e.createOscillator();g.type="triangle";const x=e.createGain();x.gain.value=0,g.connect(x).connect(i),g.start();const M=(k,C,I,N,W,q,oe=!1,Se=.008)=>{const Z=e.createOscillator(),H=e.createGain();Z.type=k,Z.frequency.setValueAtTime(C,N),I!==C&&Z.frequency.exponentialRampToValueAtTime(Math.max(20,I),N+W),H.gain.setValueAtTime(1e-4,N),H.gain.exponentialRampToValueAtTime(q,N+Se),H.gain.exponentialRampToValueAtTime(1e-4,N+W),Z.connect(H).connect(i),oe&&H.connect(a),Z.start(N),Z.stop(N+W+.05)},w=(k,C,I,N,W,q,oe=!1,Se=.01,Z=.8)=>{const H=e.createBufferSource();H.buffer=l,H.loop=!0;const ne=e.createBiquadFilter();ne.type=k,ne.Q.value=Z,ne.frequency.setValueAtTime(C,N),I!==C&&ne.frequency.exponentialRampToValueAtTime(I,N+W);const ie=e.createGain();ie.gain.setValueAtTime(1e-4,N),ie.gain.exponentialRampToValueAtTime(q,N+Se),ie.gain.exponentialRampToValueAtTime(1e-4,N+W),H.connect(ne).connect(ie).connect(i),oe&&ie.connect(a),H.start(N,Math.random()),H.stop(N+W+.05)},E=(k,C,I,N)=>{for(const[W,q]of[[1,1],[2.76,.6],[5.4,.35],[8.9,.18]])M("sine",C*W,C*W,k,N/Math.sqrt(W),I*q,!0,.002)},_=(k,C)=>{for(const I of[19,22,26,31])M("triangle",tn(I)*.97,tn(I),k,C,.05,!0,.12),M("sawtooth",tn(I)*.97,tn(I)*1.004,k,C,.012,!0,.12);w("bandpass",2600,2400,k,C,.07,!0,.08,1.5)};let S=0,R=0,A=0,D=0,F=0,G=0,L=0,U=0;return{update(k,C){S+=k;const I=e.currentTime,N=Math.min(1,C.speed/25);if(h.filter.frequency.setTargetAtTime(420+Math.sin(S*.23)*140+C.gust*500,I,.3),h.gain.gain.setTargetAtTime(.05+N*.09+C.gust*.24,I,.25),c.filter.frequency.setTargetAtTime(620+Math.sin(S*.9)*120+C.gust*420,I,.2),c.gain.gain.setTargetAtTime(.02+C.gust*.26,I,.25),m.gain.gain.setTargetAtTime(N*.5,I,.3),v.gain.gain.setTargetAtTime(Math.max(C.cab*.09*(.4+C.pressure),C.fire*.24),I,.3),y.frequency.setTargetAtTime(300+C.hope*900,I,1),p.gain.setTargetAtTime(.028+C.hope*.016,I,1.2),I>=A&&(A=I+8,R=(R+1)%jf.length,d.forEach((W,q)=>W.forEach(oe=>oe.frequency.setTargetAtTime(tn(jf[R][q]),I,1.2)))),D<I-.5&&(D=I),G<I-.5&&(G=I),L<I-1&&(L=I),U<I-.5&&(U=I),C.speed>.6){for(;D<I+.12;){const W=F%4===0?1:.62;w("bandpass",560,210,D,.15,(.05+.13*C.pressure)*W*(.5+.5*C.cab),!1,.012,.9),F+=1,D+=Math.max(.085,2.9/C.speed)}for(;G<I+.12;){const W=C.bridge?150:92;for(const q of[0,.075,.21,.285])M("sine",W,48,G+q,.07,.11*Math.min(1,N*1.6),C.bridge,.003);G+=13/C.speed}}else D=I+.1,G=I+.1;for(;L<I+.15;){if(Math.random()<.1+C.hope*.55){const W=tn(wA[R][Math.floor(Math.random()*4)]);M("triangle",W,W,L,1.7,.03,!0)}L+=.5}for(;U<I+.1;){const W=Math.max(C.cab*.6,C.fire);W>.05&&w("highpass",1800+Math.random()*2600,1800,U,.04,W*(.05+Math.random()*.12),!1,.002),U+=.05+Math.random()*.2}},work(k){const C=e.currentTime;x.gain.setTargetAtTime(k>0?.05:0,C,.04),g.frequency.setTargetAtTime(tn(12)*(1+k),C,.05)},play(k){const C=e.currentTime+.004;switch(k){case"scoop":w("bandpass",1400,3200,C,.2,.16,!1,.03,1.2);break;case"fed":w("lowpass",1100,240,C,.5,.42,!1,.02),M("sine",86,44,C,.3,.32),E(C,420,.03,.25);break;case"noshovel":M("triangle",150,120,C,.12,.08);break;case"valve":w("highpass",2600,5200,C,1.5,.14,!0,.05);break;case"step":w("lowpass",480+Math.random()*200,160,C,.07,.13,!1,.004);break;case"jump":w("bandpass",420,1100,C,.16,.13,!1,.02);break;case"land":M("sine",120,52,C,.14,.3),w("lowpass",520,140,C,.12,.26);break;case"mantle":w("bandpass",700,300,C,.22,.2),M("triangle",190,90,C,.16,.14);break;case"gustwarn":w("bandpass",380,1300,C,1.5,.16,!0,1.1,4);break;case"gust":w("bandpass",1300,420,C,1.3,.3,!0,.08,1.2);break;case"beamwarn":for(const I of[0,.17,.34])E(C+I,880,.07,.3);break;case"dodged":w("bandpass",2200,380,C,.32,.28,!0,.03);break;case"beamhit":M("sine",130,38,C,.45,.6),w("lowpass",900,130,C,.4,.6,!0),E(C,210,.09,.6);break;case"flarewarn":w("lowpass",160,900,C,1.1,.3,!1,.9);break;case"flare":w("bandpass",900,300,C,1.3,.55,!0,.05,.5),M("sine",70,40,C,.9,.35);break;case"burnt":w("highpass",1600,4200,C,.5,.22),M("sawtooth",180,70,C,.3,.14);break;case"lit":w("lowpass",900,200,C,.6,.3,!0,.03),[0,4,7,12].forEach((I,N)=>M("triangle",tn(I+12),tn(I+12),C+.05+N*.09,1.7,.09,!0));break;case"blown":w("bandpass",1500,300,C,.5,.24,!0),[10,7,3].forEach((I,N)=>M("triangle",tn(I+12),tn(I+11.8),C+N*.13,.7,.08,!0));break;case"uncoupled":E(C,160,.26,1.6),M("sine",90,34,C,.7,.6),w("highpass",2400,5200,C+.1,1.4,.18,!0,.04),[0,7,12,16].forEach((I,N)=>M("triangle",tn(I),tn(I),C+.35+N*.12,2,.1,!0));break;case"whistle":_(C,.55),_(C+.75,1.3);break;case"slip":w("bandpass",900,2600,C,.9,.3,!0,.3),M("sine",420,90,C,.9,.12,!0);break;case"win":_(C,1),[0,4,7,12,16,19,24].forEach((I,N)=>M("triangle",tn(I),tn(I),C+.4+N*.16,2.6,.12,!0));break;case"lose":[7,3,0,-5].forEach((I,N)=>M("triangle",tn(I),tn(I-.4),C+N*.32,1.7,.15,!0,.03));break}}}}const Ta=1.55,Vg=1.62,yc=3.3,Mc=9.6,qh=3,Et=3.9,Mn=13,hm=1.3,dy=10.8,TA=["mail","dining","timber","sleeper","tank","guard","burning"],bA={mail:1.55,dining:1.55,timber:1.3,sleeper:1.55,tank:.98,guard:1.55,burning:1.5},AA={mail:Et,dining:Et,timber:2.75,sleeper:Et,tank:3.55,guard:Et,burning:Et},zt=TA.map((t,e)=>{const n=dy+e*(Mn+hm);return{kind:t,z0:n,z1:n+Mn,half:bA[t],top:AA[t]}}),gi=zt[5],Ut=zt[6],ku=Ut.z1,hy=[{x0:-1.15,x1:-.35,z0:zt[0].z0+4,z1:zt[0].z0+4.8,top:Et+.55},{x0:.35,x1:1.15,z0:zt[0].z0+8.4,z1:zt[0].z0+9.2,top:Et+.55},{x0:-.7,x1:.7,z0:zt[1].z0+1.6,z1:zt[1].z1-1.6,top:Et+.34},{x0:-1.5,x1:.55,z0:zt[3].z0+7.6,z1:zt[3].z0+8.7,top:Et+.72},{x0:-.85,x1:.85,z0:gi.z0+5.2,z1:gi.z0+7.4,top:Et+.85}],Gn=[{x:1.12,y:Et-.05,z:zt[1].z0+.8,car:1},{x:-1.12,y:Et-.05,z:zt[3].z0+3.2,car:3},{x:1.12,y:Et-.05,z:gi.z0+2.4,car:5}],Ri={x:-.55,z:gi.z1-.35};function Nr(t,e,n){if(e<Mc){if(Math.abs(t)>1.45)return null;if(e<yc)return Ta;const a=Math.min(1,Math.max(0,(e-yc-.3)/2.6));return Ta+a*a*(3-2*a)*(qh-Ta)}const i=Math.floor((e-dy)/(Mn+hm));if(i<0||i>=zt.length)return null;const r=zt[i];if(e<r.z0||e>r.z1||Math.abs(t)>r.half||r.kind==="burning"&&!n)return null;let s=r.top-(r.kind==="timber"?0:.14*(t/r.half)*(t/r.half));for(const a of hy)t>=a.x0&&t<=a.x1&&e>=a.z0&&e<=a.z1&&(s=Math.max(s,a.top));return s}const Ni=2700,pm=190,vi=5700,rn=5.3;function RA(t,e){const n=[];let i=620;for(;i<vi-420;){if(!(i>Ni-130&&i<Ni+pm+90))if(i>1500&&t()<.3){for(let a=0;a<5;a+=1)n.push({at:i+a*9,kind:"shed"});i+=45}else n.push({at:i,kind:"gantry"});const s=Math.min(1,i/vi);i+=(225-s*90+t()*90)*e}for(let r=0;r<4;r+=1)n.push({at:Ni+20+r*50,kind:"portal"});return n.sort((r,s)=>r.at-s.at)}const nn=t=>(Math.random()-.5)*t;class CA{constructor(e,n,i){this.glow=e,this.smoke=n,this.plenty=i}run(e,n,i,r){const{glow:s,smoke:a,plenty:o}=this,l=n.speed,u=.3+n.pressure*.7,f=n.gust*n.gustSide,h=c=>Math.random()<e*c;if(h(46*o)&&a.emit({x:nn(.4),y:5.3,z:-8.9,vx:nn(.8)+f*4,vy:7.5+Math.random()*3+u*2,vz:l*.35+Math.random()*3,life:2.4+Math.random()*1.2,size:1,grow:2.6,r:.16+u*.1,g:.13+u*.05,b:.15,alpha:.42}),h(40*u)&&s.emit({x:nn(.5),y:5.3,z:-8.9,vx:nn(2.4)+f*5,vy:5+Math.random()*6,vz:l*.45+Math.random()*7,life:1.6+Math.random()*1.8,size:.07+Math.random()*.07,r:2.6,g:.9+Math.random()*.5,b:.2,lift:-2.2,drag:.15}),l>1&&h(16*o)&&a.emit({x:(Math.random()<.5?-1:1)*1.5,y:.8,z:-8.6,vx:nn(3),vy:1+Math.random(),vz:l*.5,life:1.1,size:.5,grow:2,r:.6,g:.66,b:.78,alpha:.3}),l>3&&h(34*o)){const c=Math.random()<.5?-1:1,m=Math.random()<.4?-10.5:Math.random()*92;a.emit({x:c*1.7,y:.25,z:m,vx:c*(2+Math.random()*3),vy:1+Math.random()*1.6,vz:l*.6,life:1.2,size:.5,grow:1.5,r:.6,g:.68,b:.85,alpha:.22,lift:-1.5})}h(6)&&a.emit({x:.4,y:5,z:gi.z0+6.3,vx:0,vy:1.6,vz:l*.4,life:1.6,size:.3,grow:1,r:.3,g:.32,b:.38,alpha:.3}),h(9*u)&&s.emit({x:nn(.4),y:1.95,z:1.25,vx:nn(1),vy:.6+Math.random(),vz:1+Math.random()*1.6,life:.8,size:.05,r:2.6,g:1,b:.25,lift:.6}),i<300&&this.wagon(e,n,i,l,f),r&&l>2&&h(120*o)&&s.emit({x:Math.random()<.5?-.8:.8,y:.3,z:Math.random()*90,vx:nn(3),vy:1+Math.random()*2,vz:3+Math.random()*4,life:.5,size:.07,r:2.6,g:1.5,b:.5,lift:-7})}wagon(e,n,i,r,s){const{glow:a,smoke:o,plenty:l}=this,u=(f,h)=>{for(let c=f*e+Math.random();c>=1;c-=1)h()};u((230+(n.flare>0?150:0))*l,()=>a.emit({x:nn(2.5),y:2.6+Math.random()*1.5,z:Ut.z0+.3+Math.random()*12.4+i,vx:nn(.9)+s*3,vy:3+Math.random()*3.2,vz:2.5+Math.random()*4,life:.5+Math.random()*.55,size:.65+Math.random()*.75,grow:-.6,r:.85,g:.2+Math.random()*.12,b:.03})),u(34*l,()=>a.emit({x:nn(2.4),y:4,z:Ut.z0+Math.random()*12+i,vx:nn(4),vy:4+Math.random()*6,vz:6+Math.random()*9,life:1.8,size:.1,r:2.6,g:1,b:.2,lift:-2})),u(20*l,()=>o.emit({x:nn(2),y:5.4,z:Ut.z0+2+Math.random()*10+i,vx:nn(1),vy:5+Math.random()*2,vz:r*.45,life:2.6,size:1.4,grow:2.4,r:.2,g:.09,b:.06,alpha:.4})),n.flare>0&&u(260*l,()=>a.emit({x:nn(2.6),y:4.9+Math.random()*.9,z:Ut.z0+.4,vx:nn(2),vy:.4+Math.random(),vz:-7-Math.random()*5,life:.42,size:.9,r:1.3,g:.45,b:.08,drag:1}))}lampLit(e,n,i){this.glow.burst(e,n+.9,i,46,4,1.1,.13,2.4,1.3,.4,-2)}lampOut(e,n,i){this.smoke.burst(e,n+1,i,8,1,1.2,.5,.5,.55,.65,.6,.35)}stoke(){this.glow.burst(0,2.15,1.5,22,3.2,.8,.09,2.6,1.1,.25,1.5);for(let e=0;e<14;e+=1)this.glow.emit({x:0,y:5.2,z:-8.9,vx:nn(2),vy:6+Math.random()*5,vz:6+Math.random()*8,life:1.4+Math.random(),size:.13,r:2.6,g:1,b:.2,lift:-4})}valve(){for(let e=0;e<18;e+=1)this.smoke.emit({x:.25,y:4.1,z:-2.4,vx:nn(1.5),vy:6+Math.random()*3,vz:3+Math.random()*6,life:1.2,size:.5,grow:2.4,r:.75,g:.8,b:.9,alpha:.4})}landing(e,n,i){this.smoke.burst(e,n+.05,i,9,1.8,.5,.28,.75,.82,.95,0,.45)}struck(e,n,i){this.glow.burst(e,n+1.6,i,12,4,.4,.1,1.6,1.2,.8)}scorched(e,n,i){this.glow.burst(e,n+.9,i,26,4,.7,.16,2.6,.9,.2,2)}cutLoose(){this.glow.burst(0,1.4,Ut.z0-.6,60,6,1,.12,2.6,1.6,.6,-5),this.smoke.burst(0,1.4,Ut.z0-.6,16,3,1.4,.8,.7,.75,.85,1,.4)}}function Wg(t,e=!1){const n=t[0].index!==null,i=new Set(Object.keys(t[0].attributes)),r=new Set(Object.keys(t[0].morphAttributes)),s={},a={},o=t[0].morphTargetsRelative,l=new Rt;l.morphTargetsRelative=o;let u=0;for(let f=0;f<t.length;++f){const h=t[f];let c=0,m=0;if(n!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const v in h.attributes){if(!i.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+v+'" attribute exists among all geometries, or in none of them.'),null;s[v]===void 0&&(s[v]=[]),s[v].push(h.attributes[v]),c++}if(c!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const v in h.morphAttributes){if(!r.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[v].length!==t[0].morphAttributes[v].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+v+'" morph attribute.'),null;a[v]===void 0&&(a[v]=[]),a[v].push(h.morphAttributes[v]),m++}if(m!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let v;if(n)v=h.index.count;else if(h.attributes.position!==void 0)v=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,v,f),u+=v}}if(n){let f=0;const h=[];for(let c=0;c<t.length;++c){const m=t[c].index;for(let v=0;v<m.count;++v)h.push(m.getX(v)+f);f+=t[c].attributes.position.count}l.setIndex(h)}for(const f in s){const h=Xg(s[f]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,h)}for(const f in a){const h=a[f][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let c=0;c<h;++c){const m=[];for(let y=0;y<a[f].length;++y)m.push(a[f][y][c]);const v=Xg(m);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(v)}}}return l}function Xg(t){let e,n,i,r=-1,s=0;for(let u=0;u<t.length;++u){const f=t[u];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=f.itemSize),n!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=f.gpuType),r!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=f.count*n}const a=new e(s),o=new Ht(a,n,i);let l=0;for(let u=0;u<t.length;++u){const f=t[u];if(f.isInterleavedBufferAttribute){const h=l/n;for(let c=0,m=f.count;c<m;c++)for(let v=0;v<n;v++){const y=f.getComponent(c,v);o.setComponent(c+h,v,y)}}else a.set(f.array,l);l+=f.count*n}return r!==void 0&&(o.gpuType=r),o}const Yg=new ht,PA=new zi,LA=new is,IA=new V,DA=new V;class an{constructor(){this.parts=new Map}add(e,n,i=0,r=0,s=0,a=0,o=0,l=0,u=1,f=1,h=1){const c=n.index?n.toNonIndexed():n.clone();Yg.compose(IA.set(i,r,s),LA.setFromEuler(PA.set(a,o,l)),DA.set(u,f,h)),c.applyMatrix4(Yg);for(const v of["color","uv1","tangent"])c.getAttribute(v)&&c.deleteAttribute(v);const m=this.parts.get(e);return m?m.push(c):this.parts.set(e,[c]),this}box(e,n,i,r,s,a,o,l=1.5,u=0,f=0,h=0){const c=new Li(n,i,r),m=c.getAttribute("uv"),v=c.getAttribute("normal");for(let y=0;y<m.count;y+=1){const p=Math.abs(v.getX(y))>.5?r:n,d=Math.abs(v.getY(y))>.5?r:i;m.setXY(y,m.getX(y)*p/l+s*.37,m.getY(y)*d/l+o*.21)}return this.add(e,c,s,a,o,u,f,h)}bar(e,n,i,r,s,a,o,l,u=6){const f=new V(i,r,s),h=new V(a,o,l),c=h.clone().sub(f),m=new ct(n,n,c.length(),u);m.applyQuaternion(new is().setFromUnitVectors(new V(0,1,0),c.normalize()));const v=f.add(h).multiplyScalar(.5);return this.add(e,m,v.x,v.y,v.z)}weld(e,n=!0){const i=[];for(const[r,s]of this.parts){const a=Wg(s,!1),o=new mt(a,r);o.castShadow=n,o.receiveShadow=!0,e.add(o),i.push(o);for(const l of s)l.dispose()}return this.parts.clear(),i}one(){const e=[];for(const n of this.parts.values())e.push(...n);return this.parts.clear(),Wg(e,!1)}}function NA(t){const e=(L,U=.92)=>new wn({map:t.cloth.map,bumpMap:t.cloth.bump,bumpScale:1.5,color:L,roughness:U}),n=e(3099256),i=e(3814704),r=e(4860954,.55),s=e(12729122),a=e(14195314,.7),o=e(9143160);for(const L of[n,s,a])L.emissive.copy(L.color),L.emissiveIntensity=.06;const l=new Ot,u=new Ot;l.add(u);const f=(L,U,k,C)=>{const I=new Ot;return I.position.set(U,k,C),L.add(I),I},h=f(u,0,.82,0),c=f(h,0,0,0),m=new an;m.add(n,new xs(.235,.3,6,16),0,.33,0,0,0,0,1.08,1,.82),m.add(n,new ct(.245,.36,.42,18,1,!1),0,-.03,0,0,0,0,1,1,.85),m.add(r,new Un(.25,.035,8,24).rotateX(Math.PI/2),0,.16,0,0,0,0,1.04,1.3,.86),m.add(t.brass,new Li(.09,.07,.03),0,.16,.225);for(let L=0;L<3;L+=1)for(const U of[-1,1])m.add(t.brass,new qt(.02,8,6),U*.075,.27+L*.1,.19);m.add(n,new Un(.14,.06,8,18).rotateX(Math.PI/2),0,.59,0),m.add(s,new Un(.135,.055,8,18).rotateX(Math.PI/2),0,.63,0,.15),m.weld(c);const v=f(c,0,.74,.01),y=new an;y.add(a,new qt(.15,20,14),0,.03,0,0,0,0,.95,1.08,1),y.add(a,new qt(.035,10,8),0,.02,.15),y.add(o,new qt(.13,14,10),0,-.055,.055,0,0,0,.95,.75,.9),y.add(o,new qt(.152,16,10),0,.035,-.02,0,0,0,1,1,1),y.add(n,new ct(.185,.16,.1,20),0,.17,-.01),y.add(r,new ct(.163,.163,.045,20),0,.115,0),y.add(r,new ct(.16,.16,.02,20,1,!1,-1.1,2.2),0,.1,.055,.18,0,0,1,1,1.25);for(const L of[-1,1])y.add(t.brass,new Un(.045,.013,8,16),L*.055,.17,.165),y.add(t.steel,new ka(.043,14),L*.055,.17,.167);y.weld(v);const p=(L,U,k,C,I,N,W,q,oe)=>{const Se=f(L,U,k,0);new an().add(C,new xs(W,q-W,4,12),0,-q/2,0).weld(Se);const Z=f(Se,0,-q,0),H=new an().add(I,new xs(W*.88,q-W,4,12),0,-q/2,0);return oe?H.add(N,new xs(.075,.13,4,10).rotateX(Math.PI/2),0,-q+.02,.05).add(N,new ct(.095,.085,.2,12),0,-q+.14,0):H.add(N,new qt(.075,12,8),0,-q+.02,0).add(N,new ct(.085,.075,.09,12),0,-q+.09,0),H.weld(Z),{top:Se,mid:Z}},d=[p(h,-.12,0,i,i,r,.1,.39,!0),p(h,.12,0,i,i,r,.1,.39,!0)],g=[p(c,-.29,.52,n,n,r,.078,.29,!1),p(c,.29,.52,n,n,r,.078,.29,!1)],x=[];let M=f(c,.05,.62,-.13);for(let L=0;L<6;L+=1){const U=f(M,0,0,L===0?0:-.13);new an().add(s,new Li(.13-L*.004,.025,.14),0,0,-.065).weld(U),x.push(U),M=U}const w=f(h,-.3,.1,.08);new an().add(t.brass,new ct(.055,.065,.03,12),0,-.2,0).add(t.brass,new vr(.065,.06,12),0,-.03,0).add(t.brass,new Un(.04,.008,6,12),0,.02,0).weld(w);const E=new mt(new ct(.045,.045,.13,12),new wn({color:4204044,emissive:16753989,emissiveIntensity:5}));E.position.y=-.12,w.add(E);const _=new Ot;new an().bar(t.wood,.022,0,0,0,0,0,.85,8).add(t.steel,new Li(.26,.02,.3),0,-.01,.98).add(t.steel,new Li(.02,.06,.3),.13,.02,.98).add(t.steel,new Li(.02,.06,.3),-.13,.02,.98).bar(t.wood,.02,-.08,0,0,.08,0,0,6).weld(_),c.add(_);const S=new mt(new Wc(.13,0),t.coal);S.position.set(0,.07,.98),_.add(S);let R=0,A=0,D=0,F=0;const G=(L,U,k,C)=>L+(U-L)*(1-Math.exp(-k*C));return{group:l,lantern:w,update(L,U){R+=L*(U.grounded?2.6+U.speed*9.5:3),A=G(A,U.ducked?1:0,L,16),F=G(F,U.grounded?0:1,L,14);const k=U.speed*(1-F)*(1-A*.6),C=Math.sin(R),I=Math.sin(U.time*2.1)*.012,N=U.gust*Math.cos(U.facing);D=G(D,N*.3,L,8),u.rotation.z=D+(U.stunned?Math.sin(U.time*25)*.08:0),u.rotation.x=U.falling?u.rotation.x+L*5:G(u.rotation.x,k*.2+(U.stunned?-.45:0),L,12);const W=Math.sin(U.time*2)*.004;h.position.y=.82-A*.43+Math.abs(Math.cos(R))*.06*k-(U.working!=="none"?.06:0)+W,c.rotation.x=A*1.05+F*(U.climb>0?.1:.25),c.rotation.y=C*.12*k,c.scale.y=1+I,v.rotation.x=-A*.75,v.rotation.y=(1-k)*Math.sin(U.time*.7)*.25*(1-A),d.forEach((oe,Se)=>{const Z=Se===0?1:-1,H=Math.sin(R)*Z;oe.top.rotation.x=-H*.95*k-A*1.45-F*(Z>0?.9:-.25),oe.mid.rotation.x=Math.max(0,Math.cos(R)*Z)*1.25*k+.12*k+A*2.1+F*(Z>0?1.1:.7)});const q=U.swing>0;if(g.forEach((oe,Se)=>{const Z=Se===0?1:-1;let ne=Math.sin(R)*Z*.9*k-.1-A*.4-F*.9,ie=Z*-(.1+F*.75),le=-.35-k*.95-A*.5;if(U.working==="lamp"&&(ne=Se===1?-1.35+Math.sin(U.time*11)*.09:-.95,le=-.45,ie=Z*.1),U.working==="lever"){const ve=Math.sin(U.time*6)*.25;ne=-.95+ve,le=-.5-ve,ie=Z*.18}(q||U.inCab)&&(ne=-.75-(q?Math.sin(U.swing*Math.PI)*.45:0)+(Se===1?.22:0),le=-.75,ie=Z*.22),oe.top.rotation.x=G(oe.top.rotation.x,ne,L,20),oe.top.rotation.z=G(oe.top.rotation.z,ie,L,20),oe.mid.rotation.x=G(oe.mid.rotation.x,le,L,20)}),U.inCab){const oe=U.swing,Se=q?oe<.45?-Math.sin(oe/.45*Math.PI)*.3:Math.sin((oe-.45)/.55*Math.PI)*.45:0;_.position.set(-.06,.12+(q?Math.sin(oe*Math.PI)*.16:0),.12+Se),_.rotation.set(.25-Se*.4,0,0),c.rotation.y=q&&oe<.45?Math.sin(oe/.45*Math.PI)*.75:0,c.rotation.x+=Se>0?Se*.6:0,S.visible=q&&oe>.2&&oe<.62}else _.position.set(.22,.72,-.27),_.rotation.set(Math.PI/2+.05,.5,0),S.visible=!1;x.forEach((oe,Se)=>{const Z=Math.sin(U.time*11-Se*.9)*(.13+Se*.03);oe.rotation.x=(Se===0?.25-k*.2-c.rotation.x:.03)+Z*.8,oe.rotation.y=Z*.7+U.gust*Math.cos(U.facing)*(Se===0?.9:.14)}),w.rotation.x=Math.sin(R)*.35*k-c.rotation.x*.2,w.rotation.z=Math.sin(U.time*3)*.07}}}function _r(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}const ur=(t,e,n)=>Math.max(e,Math.min(n,t)),cr=(t,e,n)=>{const i=ur((n-t)/(e-t),0,1);return i*i*(3-2*i)},ed=(t,e)=>{let n=(e-t)%(Math.PI*2);return n>Math.PI&&(n-=Math.PI*2),n<-Math.PI&&(n+=Math.PI*2),n};function uu(t,e){let n=Math.imul(t|0,374761393)+Math.imul(e|0,668265263);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function ii(t,e){const n=Math.floor(t),i=Math.floor(e);let r=t-n,s=e-i;r=r*r*(3-2*r),s=s*s*(3-2*s);const a=uu(n,i),o=uu(n+1,i),l=uu(n,i+1),u=uu(n+1,i+1);return a+(o-a)*r+(l-a)*s+(a-o-l+u)*r*s}function ji(t,e,n,i){const r=new Float32Array(t*t),s=_r(i);let a=.5,o=0,l=e;for(let u=0;u<n;u+=1){const f=new Float32Array(l*l);for(let c=0;c<f.length;c+=1)f[c]=s();const h=t/l;for(let c=0;c<t;c+=1){const m=c/h,v=Math.floor(m)%l,y=(v+1)%l;let p=m-Math.floor(m);p=p*p*(3-2*p);for(let d=0;d<t;d+=1){const g=d/h,x=Math.floor(g)%l,M=(x+1)%l;let w=g-Math.floor(g);w=w*w*(3-2*w);const E=f[v*l+x],_=f[v*l+M],S=f[y*l+x],R=f[y*l+M];r[c*t+d]+=a*(E+(_-E)*w+(S-E)*p+(E-_-S+R)*w*p)}}o+=a,a*=.5,l*=2}for(let u=0;u<r.length;u+=1)r[u]/=o;return r}function Es(t,e,n){const i=new aw(t);return e&&(i.wrapS=nl,i.wrapT=nl),n&&(i.colorSpace=jn),i.anisotropy=8,i}const Ts=t=>t.getContext("2d");function Ya(t,e,n){const i=t.canvas2d(e,e),r=t.canvas2d(e,e),s=Ts(i),a=Ts(r),o=s.createImageData(e,e),l=a.createImageData(e,e),u=[0,0,0,0];for(let f=0;f<e;f+=1)for(let h=0;h<e;h+=1){const c=f*e+h;n(h,f,c,u);for(let m=0;m<3;m+=1)o.data[c*4+m]=Math.min(255,Math.max(0,u[m]*255)),l.data[c*4+m]=Math.min(255,Math.max(0,u[3]*255));o.data[c*4+3]=255,l.data[c*4+3]=255}return s.putImageData(o,0,0),a.putImageData(l,0,0),{map:Es(i,!0,!0),bump:Es(r,!0,!1)}}function UA(t){const n=ji(256,4,5,11),i=ji(256,48,2,12);return Ya(t,256,(r,s,a,o)=>{const l=.5+.5*Math.sin(s/256*Math.PI*6+n[a]*26),u=n[a]*.72+l*.1+i[a]*.18,f=.76+u*.24;o[0]=f*.93,o[1]=f*.965,o[2]=f,o[3]=u})}function FA(t){const n=ji(256,5,5,31),i=ji(256,7,4,32);return Ya(t,256,(r,s,a,o)=>{const l=r%128,u=s%128,f=Math.min(l,128-l,u,128-u)<1.5?1:0,h=r%16-8,c=Math.min(Math.abs(u-7),Math.abs(u-121)),m=c<4&&h*h+c*c<7?1:0,v=Math.min(1,Math.max(0,(i[a]-.6)*7)),y=(.7+n[a]*.42)*(1-f*.45)+m*.12;o[0]=y*(1-v*.12),o[1]=y*(1-v*.3),o[2]=y*(1-v*.4),o[3]=.5+m*.4-f*.4+n[a]*.12-v*.1})}function OA(t){const n=ji(256,4,5,51),i=32,r=_r(52),s=[];for(let a=0;a<8;a+=1)s.push(.75+r()*.4);return Ya(t,256,(a,o,l,u)=>{const f=Math.floor(a/i),c=a%i<2?1:0,m=n[(Math.floor(o/7)+f*40)%256*256+a*5%256],v=s[f]*(.62+m*.6)*(1-c*.7);u[0]=v*.62,u[1]=v*.46,u[2]=v*.34,u[3]=.65+m*.3-c*.6})}function kA(t){const n=ji(512,5,5,71),i=ji(512,40,3,72);return Ya(t,512,(r,s,a,o)=>{const l=s%128<5?1:0,u=Math.min(1,Math.max(0,(n[a]+i[a]*.18-.56)*9)),f=.17+i[a]*.16+l*.07;o[0]=f+(.8-f)*u,o[1]=f*1.02+(.87-f)*u,o[2]=f*1.1+(.96-f)*u,o[3]=.3+i[a]*.25+l*.2+u*.35})}function zA(t){const n=ji(128,4,4,91);return Ya(t,128,(i,r,s,a)=>{const o=((i>>1)+(r>>1))%2===0?1:0,l=.72+n[s]*.4-o*.1;a[0]=l,a[1]=l,a[2]=l,a[3]=.4+o*.35+n[s]*.25})}function BA(t){const n=ji(256,4,6,111),i=ji(256,9,4,112);return Ya(t,256,(r,s,a,o)=>{const l=Math.max(0,1-Math.abs(i[a]-.5)*22),u=.24+n[a]*.5-l*.16;o[0]=u*.92,o[1]=u*.96,o[2]=u*1.08,o[3]=n[a]-l*.4})}function cu(t,e,n,i,r,s){const l=t.canvas2d(1024,192),u=t.canvas2d(1024,192),f=t.canvas2d(1024,192),h=Ts(l),c=Ts(u),m=Ts(f),v=_r(s);h.fillStyle=e,h.fillRect(0,0,1024,192),c.fillStyle="#808080",c.fillRect(0,0,1024,192),m.fillStyle="#000",m.fillRect(0,0,1024,192);for(let y=0;y<1024;y+=16)h.fillStyle=`rgba(0, 0, 0, ${.04+v()*.12})`,h.fillRect(y,0,16,192),c.fillStyle="#5a5a5a",c.fillRect(y,0,2,192);for(let y=0;y<200;y+=1){const p=v()*1024,d=10+v()*60;h.fillStyle=`rgba(20, 14, 10, ${.05+v()*.12})`,h.fillRect(p,192-d,2+v()*6,d)}if(h.strokeStyle=n,h.lineWidth=2.5,h.strokeRect(8,10,1008,168),h.strokeRect(8,112,1008,66),r!=="none"){const y=r==="many"?11:4,p=964/y;for(let d=0;d<y;d+=1){const g=r==="many"?56:44,x=30+p*(d+.5)-g/2,M=v()<.82;for(const E of[h,c])E.fillStyle=E===h?"#2a1a10":"#c8c8c8",E.fillRect(x-6,24,g+12,78);c.fillStyle="#404040",c.fillRect(x,30,g,66);const w=h.createLinearGradient(0,30,0,96);if(w.addColorStop(0,M?"#ffd58a":"#1b2431"),w.addColorStop(1,M?"#d8792c":"#0d131d"),h.fillStyle=w,h.fillRect(x,30,g,66),M){m.fillStyle=w,m.fillRect(x,30,g,66);for(const E of[h,m])E.fillStyle=E===h?"#7a2c1e":"#341009",E.fillRect(x,30,9,66),E.fillRect(x+g-9,30,9,66),v()<.3&&(E.fillStyle="#1a0e08",E.beginPath(),E.arc(x+g/2,66,9,0,Math.PI*2),E.fill(),E.fillRect(x+g/2-14,74,28,22))}for(const E of[h,m])E.fillStyle="#20130b",E.fillRect(x,50,g,3)}}return i&&(h.fillStyle=n,h.font="700 30px Georgia, serif",h.textAlign="center",h.textBaseline="middle",h.fillText(i,1024/2,r==="none"?66:143)),{map:Es(l,!1,!0),bump:Es(u,!1,!1),glow:Es(f,!1,!0)}}function py(t){const n=t.canvas2d(128,128),i=Ts(n),r=i.createRadialGradient(64,64,0,64,64,64);return r.addColorStop(0,"rgba(255, 255, 255, 1)"),r.addColorStop(.25,"rgba(255, 255, 255, 0.5)"),r.addColorStop(.6,"rgba(255, 255, 255, 0.12)"),r.addColorStop(1,"rgba(255, 255, 255, 0)"),i.fillStyle=r,i.fillRect(0,0,128,128),Es(n,!1,!0)}function qg(t,e){const n=t.canvas2d(512,96),i=Ts(n);return i.fillStyle="#efe4c8",i.fillRect(0,0,512,96),i.strokeStyle="#1c2230",i.lineWidth=6,i.strokeRect(9,9,494,78),i.fillStyle="#1c2230",i.font="700 50px Georgia, serif",i.textAlign="center",i.textBaseline="middle",i.fillText(e,256,50),Es(n,!1,!0)}function HA(t){const e=new am,n=new qt(20,24,12),i=n.getAttribute("position"),r=new Float32Array(i.count*3);for(let l=0;l<i.count;l+=1){const u=Math.min(1,Math.max(0,i.getY(l)/20*.5+.5));r[l*3]=.05+u*.09,r[l*3+1]=.07+u*.15,r[l*3+2]=.12+u*.27}n.setAttribute("color",new Ht(r,3)),e.add(new mt(n,new jr({side:En,vertexColors:!0})));const s=(l,u,f,h,c,m,v)=>{const y=new jr;y.color.setRGB(c,m,v);const p=new mt(new qt(h,12,8),y);p.position.set(l,u,f),e.add(p)};s(-9,12,-9,2.6,5,7,10),s(3,3,14,2.6,9,4,1.4);const a=new ol(t.renderer),o=a.fromScene(e,.04).texture;return a.dispose(),o}function GA(t){const e=FA(t),n=OA(t),i=kA(t),r=UA(t),s=BA(t),a=(o,l,u,f,h)=>new wn({map:o.map,bumpMap:o.bump,bumpScale:h,color:l,roughness:u,metalness:f});return{iron:a(e,3422788,.42,.8,1.4),red:a(e,9380888,.45,.35,1.2),green:a(e,2312506,.4,.45,1.2),brass:a(e,14263361,.28,.95,.6),steel:a(e,10134445,.32,.9,.6),wood:a(n,16777215,.8,0,2),darkWood:a(n,9075312,.85,0,2),charred:a(n,2760989,.95,0,3),roof:a(i,16777215,.82,.05,2.5),coal:a(s,1908774,.62,.1,3),snow:a(r,16777215,.88,0,2.2),rock:a(s,16777215,.9,0,5),cloth:zA(t)}}const Yt={runSpeed:6.6,duckSpeed:2.3,jumpSpeed:7.4,gravity:18,swingTime:.68,lampTime:2,leverTime:3.2,standing:1.72,ducking:.85,coal:.085},td={kind:"none"},po=.42,$g=.95;class Kg{constructor(e,n){this.x=0,this.y=Ta,this.z=2.7,this.vx=0,this.vy=0,this.vz=0,this.facing=Math.PI,this.grounded=!0,this.ducked=!1,this.falling=!1,this.stun=0,this.grip=1,this.pressure=.62,this.speed=21,this.s=0,this.time=0,this.swing=0,this.work=td,this.working=!1,this.effort=0,this.lamps=[0,0,0],this.wagonOn=!0,this.gust=0,this.gustSide=1,this.gustWarn=0,this.beams=[],this.beamIn=99,this.flareWarn=0,this.flare=0,this.score=0,this.progress=0,this.coalFed=0,this.relit=0,this.dodged=0,this.hits=0,this.ending=null,this.events=[],this.coyote=0,this.jumpWanted=0,this.gustIn=16,this.gustLeft=0,this.nextBeam=0,this.warnedBeam=-1,this.flareIn=4,this.fallFor=0,this.valve=0,this.everLit=[!1,!1,!1],this.saidBridge=!1,this.saidStation=!1,this.hard=n,this.rand=_r(e),this.beams=RA(this.rand,n?.78:1)}get lit(){return this.lamps.filter(e=>e>0).length}get inCab(){return this.z<yc+.5}get sheltered(){return this.z<Mc-1}get toBridge(){return Math.max(0,Ni-this.s)}get toStation(){return Math.max(0,vi-this.s)}get height(){return this.ducked?Yt.ducking:Yt.standing}say(e){this.events.push(e)}hurt(e){this.grip=Math.max(0,this.grip-e*(this.hard?1.25:1)),this.stun=.55,this.effort=0,this.hits+=1}step(e,n){if(this.events.length=0,this.ending)return;this.time+=e,this.runEngine(e),this.weather(e);const i=this.z;this.walk(e,n),this.passBeams(e,i),this.burn(e),this.labour(e,n);const r=.55*(this.s/vi)+.1*this.everLit.filter(Boolean).length+(this.wagonOn?0:.14);this.progress=Math.max(this.progress,Math.min(.99,r)),this.judge()}runEngine(e){const n=1+.45*(this.s/vi);this.pressure=Math.max(0,this.pressure-.0086*n*(this.hard?1.2:1)*e);const i=this.s;let r=15.5+this.pressure*9;this.toStation<260&&(r=Math.min(r,Math.sqrt(2*1.35*this.toStation)+.4)),this.speed+=ur(r-this.speed,-3*e,1.4*e),this.s+=this.speed*e,this.score+=(this.s-i)*.2,!this.saidBridge&&this.toBridge<700&&(this.saidBridge=!0,this.say({type:"whistle"})),i<Ni&&this.s>=Ni&&this.say({type:"bridge"}),!this.saidStation&&this.toStation<700&&(this.saidStation=!0,this.say({type:"station"})),this.valve=Math.max(0,this.valve-e);for(let s=0;s<this.lamps.length;s+=1)this.lamps[s]<=0||this.dimLamp(s,e/175*(this.hard?1.25:1))}dimLamp(e,n){this.toStation<200||(this.lamps[e]=Math.max(0,this.lamps[e]-n),this.lamps[e]<=0&&this.say({type:"blown",lamp:e}))}weather(e){if(this.gustLeft>0){this.gustLeft-=e,this.gust=Math.min(1,this.gust+e*3),this.gustLeft<=0&&(this.gustIn=(this.hard?9:12)+this.rand()*7-Math.min(4,this.time/60));return}if(this.gust=Math.max(0,this.gust-e*2),this.gustWarn>0){if(this.gustWarn-=e,this.gustWarn<=0){this.gustWarn=0,this.gustLeft=2.3,this.say({type:"gust"});for(let n=0;n<this.lamps.length;n+=1)this.lamps[n]>0&&this.dimLamp(n,.05)}return}this.gustIn-=e,this.gustIn<=0&&this.toStation>250&&(this.gustWarn=1.5,this.gustSide=this.rand()<.5?-1:1,this.say({type:"gustwarn"}))}walk(e,n){if(this.stun=Math.max(0,this.stun-e),this.jumpWanted=n.jump?.12:Math.max(0,this.jumpWanted-e),this.falling){this.fallFor+=e,this.vy-=Yt.gravity*e,this.y+=this.vy*e,this.x+=this.vx*e,this.vz+=(this.speed-this.vz)*Math.min(1,e*2.5),this.z+=this.vz*e;return}this.ducked=n.duck&&this.grounded;const i=this.stun<=0,r=(this.ducked?Yt.duckSpeed:Yt.runSpeed)*(this.swing>0||this.working?.12:1);let s=i?n.x*r:0;const a=i?n.z*r:0,o=Nr(this.x,this.z,this.wagonOn);this.grounded&&o!==null&&!this.sheltered&&Nr(this.x+Math.sign(s||1)*.36,this.z,this.wagonOn)===null&&s!==0&&(s*=.3),this.sheltered||(s+=this.gust*this.gustSide*(this.ducked?.25:2.9)*(this.hard?1.15:1));const l=1-Math.exp(-e*(this.grounded?13:5));if(this.vx+=(s-this.vx)*l,this.vz+=(a-this.vz)*l,this.jumpWanted>0&&i&&!this.ducked&&(this.grounded||this.coyote>0)&&(this.vy=Yt.jumpSpeed,this.grounded=!1,this.coyote=0,this.jumpWanted=0,this.say({type:"jump"})),this.moveAxis(this.vx*e,0),this.moveAxis(0,this.vz*e),this.z<Vg&&(this.z=Vg,this.vz=Math.max(0,this.vz)),this.sheltered){const h=this.z<yc?1.05:1.15;Math.abs(this.x)>h&&(this.x=Math.sign(this.x)*h,this.vx=0)}const u=Nr(this.x,this.z,this.wagonOn);if(this.grounded)u===null||u<this.y-po?(this.grounded=!1,this.coyote=.13,this.vy=0):this.y+=(u-this.y)*Math.min(1,e*22);else if(this.coyote=Math.max(0,this.coyote-e),this.vy-=Yt.gravity*e,this.y+=this.vy*e,u!==null&&this.vy<=0&&this.y<=u){const h=this.vy<-6;this.y=u,this.vy=0,this.grounded=!0,h&&(this.stun=Math.max(this.stun,.08)),this.say({type:"land"})}if(Math.hypot(s,a)>.6&&i&&!this.working){let c=(Math.atan2(n.x,n.z)-this.facing)%(Math.PI*2);c>Math.PI&&(c-=Math.PI*2),c<-Math.PI&&(c+=Math.PI*2),Math.hypot(n.x,n.z)>.1&&(this.facing+=c*Math.min(1,e*13))}this.y<2.3&&this.vy<0&&!this.grounded&&!this.sheltered&&this.catchEdge()||this.y<2&&!this.sheltered&&(u===null||u>this.y+$g)&&this.letGo()}moveAxis(e,n){if(e===0&&n===0)return;const i=this.x+e,r=this.z+n,s=Nr(i,r,this.wagonOn);if(this.ducked&&this.grounded&&(s===null||s<this.y-po)){e!==0?this.vx=0:this.vz=0;return}if(s!==null&&s>this.y+(this.grounded?po:.05)){const a=Nr(this.x,this.z,this.wagonOn),o=a!==null&&a>this.y+po;if(!this.grounded&&!o&&s-this.y<$g&&this.vy<4){this.y=s,this.vy=0,this.grounded=!0,this.vx*=.35,this.vz*=.35,this.x=i,this.z=r,this.say({type:"mantle"});return}if(!o&&s>this.y+po){e!==0?this.vx=0:this.vz=0;return}if(!this.grounded&&!o){e!==0?this.vx=0:this.vz=0;return}}this.x=i,this.z=r}catchEdge(){const e=this.hard?.36:.28;if(this.grip<=e||Math.abs(this.x)>1.3)return!1;let n=0,i=hm;for(const r of zt)if(!(r.kind==="burning"&&!this.wagonOn))for(const[s,a]of[[r.z0,.4],[r.z1,-.4]]){const o=Math.abs(s-this.z);o<i&&(i=o,n=s+a)}return n===0?!1:(this.x=ur(this.x,-.7,.7),this.z=n,this.y=Nr(this.x,n,this.wagonOn)??this.y,this.vx=0,this.vy=0,this.vz=0,this.grounded=!0,this.grip-=e,this.stun=.5,this.say({type:"caught"}),!0)}letGo(){this.falling||(this.falling=!0,this.grounded=!1,this.ducked=!1,this.working=!1,this.say({type:"slip"}))}passBeams(e,n){const i=this.speed*e;for(this.beamIn=99;this.nextBeam<this.beams.length&&this.s-this.beams[this.nextBeam].at>Ut.z1+20;)this.nextBeam+=1;for(let r=this.nextBeam;r<this.beams.length;r+=1){const s=this.s-this.beams[r].at,a=s-i;if(a>this.z)continue;if(a<=n&&s>this.z&&!this.falling){this.y+this.height>rn&&!this.sheltered?(this.hurt(.34),this.ducked=!1,this.vz=5.5,this.vx=(this.x>=0?-1:1)*.8,this.vy=2,this.grounded=!1,this.say({type:"beamhit"})):this.ducked&&(this.dodged+=1,this.score+=40,this.say({type:"dodged"}));continue}if(s>this.z)continue;const o=(this.z-s)/Math.max(1,this.speed);if(o<this.beamIn&&(this.beamIn=o),o<2&&this.warnedBeam<r&&!this.sheltered){const l=this.warnedBeam<0||this.beams[r].at-this.beams[this.warnedBeam].at>12;this.warnedBeam=r,l&&this.say({type:"beamwarn"})}break}}burn(e){if(!this.wagonOn){this.flare=0,this.flareWarn=0;return}this.flare>0?(this.flare=Math.max(0,this.flare-e),this.z>gi.z1-3.4&&this.stun<=0&&!this.ducked&&!this.falling&&(this.hurt(.26),this.vz=-6,this.vy=2.5,this.grounded=!1,this.say({type:"burnt"})),this.flare<=0&&(this.flareIn=(this.hard?3.1:4)+this.rand()*1.6)):this.flareWarn>0?(this.flareWarn-=e,this.flareWarn<=0&&(this.flareWarn=0,this.flare=1.3,this.say({type:"flare"}))):(this.flareIn-=e,this.flareIn<=0&&(this.flareWarn=1.1,this.say({type:"flarewarn"}))),this.z>Ut.z0&&this.grounded&&this.stun<=0&&(this.hurt(.2),this.vz=-7,this.vy=3.5,this.grounded=!1,this.say({type:"burnt"}))}reachable(){if(this.falling||!this.grounded)return td;if(this.inCab)return{kind:"coal"};for(let e=0;e<Gn.length;e+=1)if(this.lamps[e]<.72&&Math.hypot(this.x-Gn[e].x,this.z-Gn[e].z)<2.1)return{kind:"lamp",lamp:e};return this.wagonOn&&Math.hypot(this.x-Ri.x,this.z-Ri.z)<1.9&&this.z<gi.z1?{kind:"lever"}:td}labour(e,n){if(this.swing>0){const a=this.swing;this.swing=Math.max(0,this.swing-e);const o=Yt.swingTime*.42;if(a>o&&this.swing<=o){const l=this.pressure;this.pressure=Math.min(1,this.pressure+Yt.coal),this.coalFed+=1,this.score+=l<.97?10:0,this.say({type:"fed"}),this.pressure>=1&&this.valve<=0&&(this.valve=3,this.say({type:"valve"}))}}const i=this.reachable();if(i.kind===this.work.kind&&(i.kind!=="lamp"||this.work.kind==="lamp"&&this.work.lamp===i.lamp)||(this.effort=0),this.work=i,(n.shovel||n.use&&i.kind==="coal")&&this.swing<=0&&this.stun<=0&&(i.kind==="coal"?(this.swing=Yt.swingTime,this.facing=Math.PI,this.say({type:"scoop"})):n.shovel&&this.grounded&&this.say({type:"noshovel"})),this.working=!1,i.kind==="lamp"||i.kind==="lever")if(n.use&&!this.ducked&&this.stun<=0){this.working=!0;const a=i.kind==="lamp"?Gn[i.lamp]:Ri;this.facing=Math.atan2(a.x-this.x,a.z-this.z),this.effort+=e/(i.kind==="lamp"?Yt.lampTime:Yt.leverTime),this.effort>=1&&(this.effort=0,this.working=!1,i.kind==="lamp"?this.light(i.lamp):this.uncouple())}else this.effort=Math.max(0,this.effort-e*.12);this.falling||(this.grip=Math.min(1,this.grip+e*(this.inCab?.07:.006)))}light(e){const n=this.lamps[e]<=0;this.lamps[e]=1,this.relit+=1,this.score+=this.everLit[e]?n?120:50:300,this.everLit[e]=!0,this.say({type:"lit",lamp:e})}uncouple(){this.wagonOn=!1,this.score+=500+Math.round(this.toBridge*.2),this.say({type:"uncoupled"})}judge(){if(this.grip<=0&&!this.falling&&(this.vx=this.x>=0?4:-4,this.vy=3,this.letGo()),this.falling){this.fallFor>1.05&&(this.ending=this.grip<=0?"grip":"fell");return}if(this.pressure<=0){this.ending="pressure";return}if(this.wagonOn&&this.s>=Ni){this.ending="bridge";return}(this.toStation<=.6||this.toStation<6&&this.speed<.7)&&(this.lit===Gn.length?(this.score+=1e3+Math.round(this.grip*300)+Math.round(this.lamps.reduce((e,n)=>e+n,0)*100),this.progress=1,this.ending="arrived"):this.ending="dark")}}const ba="#f6ecd9",VA="#b9c4d8",WA="rgba(8, 13, 24, 0.72)",Sc="#ffb24a",ys="#ff7a4a",XA="#a9b7cf",my="ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif",gy=`600 12px ${my}`,YA=`800 20px ${my}`,fu=-10.6,Ln=new V;function qA(t){const e=t.getContext("2d");e&&e.clearRect(0,0,t.width,t.height)}function $A(t){const{width:e,inset:n,free:i}=t,r=(t.objective?t.objective.right:n.left)+20;let s=e-n.right-20;for(const l of[t.pause,t.counters])l&&l.top+l.bottom<t.height&&l.left>r&&(s=Math.min(s,l.left-16));if(t.shape!=="upright"&&s-r>=240){const l=Math.min(s-r,430);return{l:s-l,t:n.top+12,r:s,b:n.top+64}}const a=t.shape==="upright"?12:16,o=Math.min(i.right-i.left-a*2,430);return{l:i.left+a,t:i.top+8,r:i.left+a+o,b:i.top+60}}function $h(t,e){t.fillStyle=WA,t.beginPath(),t.roundRect(e.l,e.t,e.r-e.l,e.b-e.t,8),t.fill()}const Zg=t=>t>=1e3?`${(t/1e3).toFixed(1)} km`:`${Math.ceil(t/10)*10} m`;function Qg(t,e,n,i){t.beginPath(),t.moveTo(e,n-i),t.quadraticCurveTo(e+i*.85,n,e,n+i*.55),t.quadraticCurveTo(e-i*.85,n,e,n-i),t.fill()}function KA(t,e,n){const{sim:i}=n;$h(t,e);const r=e.l+12,s=e.r-12,a=e.t+19,o=ku-fu,l=m=>s-(m-fu)/o*(s-r),u=(m,v,y,p)=>t.fillRect(l(v),y,l(m)-l(v),p);t.fillStyle="#8f9db6",u(fu,-.5,a+1,7),u(.6,zt[0].z0-1.2,a-1,9),t.fillRect(l(-7.6),a-5,3,7),t.fillStyle=i.pressure<.25?ys:Sc,u(-.4,2.6,a+8-9*i.pressure,9*i.pressure);for(const m of zt){if(m.kind==="burning"&&!i.wagonOn)continue;t.fillStyle=m.kind==="burning"?ys:"#5d6b86";const v=m.kind==="timber"?3:m.kind==="tank"?1:0;u(m.z0,m.z1,a-1+v,9-v)}i.wagonOn&&(t.fillStyle="#ffd08a",Qg(t,l((zt[6].z0+zt[6].z1)/2),a-3,6)),Gn.forEach((m,v)=>{const y=l(m.z),p=i.lamps[v];p>0?(t.fillStyle=p<.3?ys:Sc,Qg(t,y,a-6,4+p*4)):(t.strokeStyle=XA,t.lineWidth=1.5,t.beginPath(),t.arc(y,a-8,3.6,0,Math.PI*2),t.moveTo(y-4,a-4),t.lineTo(y+4,a-12),t.stroke())}),t.fillStyle="#ff5b45";for(const m of n.beams){const v=i.s-m.at;v>fu&&v<ku&&t.fillRect(l(v)-1,a-11,2.5,20)}const f=l(Math.min(ku,i.z));t.fillStyle=ba,t.beginPath(),t.moveTo(f,a+1),t.lineTo(f-5,a+13),t.lineTo(f+5,a+13),t.closePath(),t.fill();const h=e.b-11;t.font=gy,t.textBaseline="middle",t.textAlign="right",t.fillStyle=i.wagonOn&&i.toBridge<900?"#ffb199":ba,t.fillText(i.toBridge>0?`Bridge ${Zg(i.toBridge)}`:`Station ${Zg(i.toStation)}`,s,h);const c=s-104;t.fillStyle="rgba(255, 255, 255, 0.2)",t.fillRect(r,h-1.5,c-r,3),t.fillStyle=ba,t.fillRect(r,h-1.5,(c-r)*Math.min(1,i.s/vi),3),t.strokeStyle=i.wagonOn?ys:VA,t.lineWidth=2,t.beginPath(),t.arc(r+(c-r)*(Ni/vi),h+4,5,Math.PI,0),t.stroke()}function ZA(t,e,n){const i=t.getContext("2d");if(!i)return;const{sim:r,camera:s}=n,a=t.width,o=t.height;i.clearRect(0,0,a,o);const l=Math.max(0,.45-r.grip)/.45,u=Math.min(.6,l*.35+(n.reducedMotion?0:n.hurt*.4)),f=i.createRadialGradient(a/2,o/2,Math.min(a,o)*.4,a/2,o/2,Math.hypot(a,o)*.56);f.addColorStop(0,"rgba(4, 7, 14, 0)"),f.addColorStop(1,`rgba(${Math.round(4+u*220)}, ${Math.round(7+u*20)}, 14, ${(.42+u*.4).toFixed(3)})`),i.fillStyle=f,i.fillRect(0,0,a,o);const h=$A(e);KA(i,h,n);const c=e.free,m={l:c.left+14,t:Math.max(c.top,h.b)+10,r:c.right-14,b:c.bottom-8};if(m.b-m.t<44||m.r-m.l<120)return;const v=[],y=R=>R.l>=m.l&&R.r<=m.r&&R.t>=m.t&&R.b<=m.b&&v.every(A=>R.r<A.l||R.l>A.r||R.b<A.t||R.t>A.b),p=r.beamIn<1.9&&!r.sheltered&&r.y+Yt.standing>rn,d=(r.flareWarn>0||r.flare>0)&&r.z>gi.z1-5,g=(r.gustWarn>0||r.gust>.15)&&!r.sheltered;let x="",M=ba;if(p?(x="Duck: low beam",M="#ff9d8c"):d?(x="Duck: fire",M="#ffb27a"):g&&(s.getWorldDirection(Ln),x=r.gustSide*(Ln.z<0?1:-1)>0?"Gust: hold left":"Gust: hold right",M="#cfe0ff"),x){i.font=YA;const R=i.measureText(x).width+28;Ln.set(n.player.x,n.player.y+2.5,n.player.z).project(s);const A=Math.max(m.l+R/2,Math.min(m.r-R/2,a/2+(Ln.z<1?Ln.x:0)*(a/2))),D=Math.max(m.t+20,Math.min(m.t+20+(m.b-m.t)*.3,o/2-Ln.y*(o/2))),F={l:A-R/2,t:D-18,r:A+R/2,b:D+18};$h(i,F),i.fillStyle=M,p&&!r.ducked&&i.fillRect(F.l+8,F.b-5,(R-16)*Math.max(0,1-r.beamIn/1.9),2.5),i.textAlign="center",i.textBaseline="middle",i.fillText(x,A,D),v.push({l:F.l-6,t:F.t-6,r:F.r+6,b:F.b+6})}const w=[];Gn.map((R,A)=>({i:A,away:Math.abs(R.z-r.z)+(r.lamps[A]<=0?0:200)})).filter(({i:R})=>r.lamps[R]<.3).sort((R,A)=>R.away-A.away).slice(0,1).forEach(({i:R})=>{const A=Gn[R];r.lamps[R]<=0?w.push({x:A.x,y:A.y+1.75,z:A.z,color:Sc,name:"Lamp"}):w.push({x:A.x,y:A.y+1.75,z:A.z,color:ys,name:"Lamp low"})}),r.wagonOn&&w.push({x:-.55,y:5.7,z:gi.z1-.3,color:ys,name:"Coupling"}),r.pressure<.4&&w.push({x:0,y:4.2,z:2.2,color:r.pressure<.25?ys:ba,name:"Coal"}),i.font=gy,i.textAlign="center",i.textBaseline="middle";const _=Math.tan(s.fov*Math.PI/360),S=w.map(R=>{Ln.set(R.x,R.y,R.z).applyMatrix4(s.matrixWorldInverse);const A=-Ln.z,D=Math.max(.1,A)*_;return{marker:R,depth:A,sx:a/2+Ln.x/(D*s.aspect)*(a/2),sy:o/2-Ln.y/D*(o/2),right:Ln.x>0,away:Math.abs(R.z-r.z)}}).sort((R,A)=>R.away-A.away);for(const{marker:R,depth:A,sx:D,sy:F,right:G,away:L}of S){if(L<3.2)continue;const U=`${R.name} ${Math.round(L)} m`,k=i.measureText(U).width/2+8;let C=Math.max(m.l+k,Math.min(m.r-k,D)),I=Math.max(m.t+10,Math.min(m.b-26,F));const N=A<.5;N&&(C=G?m.r-k:m.l+k,I=m.t+(m.b-m.t)*.62);let W=null;for(let q=0;q<16&&!W;q+=1)for(const oe of q===0?[1]:[-1,1]){const Se=I+oe*q*12,Z={l:C-k,t:Se-9,r:C+k,b:Se+25};if(y(Z)){W=Z,I=Se;break}}if(W){if(v.push(W),i.fillStyle=R.color,i.beginPath(),N){const q=G?1:-1;i.moveTo(C+9*q,I),i.lineTo(C-5*q,I-7),i.lineTo(C-5*q,I+7)}else i.moveTo(C,I+7),i.lineTo(C-7,I-5),i.lineTo(C+7,I-5);i.closePath(),i.fill(),$h(i,{l:C-k,t:I+9,r:C+k,b:I+25}),i.fillStyle=ba,i.fillText(U,C,I+17.5)}}if((r.work.kind==="lamp"||r.work.kind==="lever")&&r.effort>0){const R=r.work.kind==="lamp"?Gn[r.work.lamp]:null;if(Ln.set(R?R.x:-.5,5.75,R?R.z:gi.z1-.4).project(s),Ln.z<1){const A=Math.max(m.l+24,Math.min(m.r-24,a/2+Ln.x*(a/2))),D=Math.max(m.t+24,Math.min(m.b-24,o/2-Ln.y*(o/2)));i.lineWidth=6,i.lineCap="round",i.strokeStyle="rgba(8, 13, 24, 0.8)",i.beginPath(),i.arc(A,D,19,0,Math.PI*2),i.stroke(),i.strokeStyle=Sc,i.beginPath(),i.arc(A,D,19,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,r.effort)),i.stroke()}}}const QA=`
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
}`,JA=`
varying vec4 vColor;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  gl_FragColor = vec4(vColor.rgb * a * a * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,jA=`
varying vec4 vColor;
void main() {
  vec2 p = (gl_PointCoord - 0.5) * 2.0;
  float d = length(p);
  float ragged = 0.12 * sin(p.x * 7.0 + vColor.r * 40.0) * sin(p.y * 6.0);
  float a = smoothstep(1.0, 0.1, d + ragged);
  gl_FragColor = vec4(vColor.rgb, a * vColor.a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,mo=17;class Jg{constructor(e,n){this.count=0,this.geometry=new Rt,this.uniforms={uScale:{value:600},uFog:{value:.006}},this.capacity=e,this.data=new Float32Array(e*mo),this.positions=new Float32Array(e*3),this.colors=new Float32Array(e*4),this.sizes=new Float32Array(e),this.place=new Ht(this.positions,3).setUsage(Tf),this.tint=new Ht(this.colors,4).setUsage(Tf),this.width=new Ht(this.sizes,1).setUsage(Tf),this.geometry.setAttribute("position",this.place),this.geometry.setAttribute("aColor",this.tint),this.geometry.setAttribute("aSize",this.width);const i=new fn({vertexShader:QA,fragmentShader:n==="glow"?JA:jA,uniforms:this.uniforms,blending:n==="glow"?Oi:wa,depthWrite:!1,transparent:!0});this.points=new sw(this.geometry,i),this.points.frustumCulled=!1,this.points.renderOrder=n==="glow"?6:5,this.geometry.setDrawRange(0,0)}emit(e){if(this.count>=this.capacity)return;const n=this.count*mo,i=this.data;i[n]=e.x,i[n+1]=e.y,i[n+2]=e.z,i[n+3]=e.vx,i[n+4]=e.vy,i[n+5]=e.vz,i[n+6]=e.life,i[n+7]=e.life,i[n+8]=e.size,i[n+9]=e.r,i[n+10]=e.g,i[n+11]=e.b,i[n+12]=e.lift??0,i[n+13]=e.drag??0,i[n+14]=e.alpha??1,i[n+15]=e.grow??0,this.count+=1}burst(e,n,i,r,s,a,o,l,u,f,h=0,c=1){for(let m=0;m<r;m+=1){const v=Math.random()*Math.PI*2,y=Math.random()*2-1,p=Math.sqrt(1-y*y),d=s*(.35+Math.random()*.65);this.emit({x:e,y:n,z:i,vx:Math.cos(v)*p*d,vy:y*d*.6+s*.25,vz:Math.sin(v)*p*d,life:a*(.5+Math.random()*.5),size:o*(.6+Math.random()*.8),r:l,g:u,b:f,lift:h,drag:1.6,alpha:c})}}clear(){this.count=0,this.geometry.setDrawRange(0,0)}update(e,n,i,r){const s=this.data;let a=0;for(;a<this.count;){const o=a*mo;if(s[o+6]-=e,s[o+6]<=0){this.count-=1;const f=this.count*mo;if(f!==o)for(let h=0;h<mo;h+=1)s[o+h]=s[f+h];continue}const l=Math.max(0,1-s[o+13]*e);s[o+3]*=l,s[o+4]=s[o+4]*l+s[o+12]*e,s[o+5]*=l,s[o]+=s[o+3]*e,s[o+1]+=s[o+4]*e,s[o+2]+=s[o+5]*e,s[o+8]+=s[o+15]*e;const u=s[o+6]/s[o+7];this.positions[a*3]=s[o],this.positions[a*3+1]=s[o+1],this.positions[a*3+2]=s[o+2],this.colors[a*4]=s[o+9],this.colors[a*4+1]=s[o+10],this.colors[a*4+2]=s[o+11],this.colors[a*4+3]=Math.min(1,u*2)*Math.min(1,(1-u)*8)*s[o+14],this.sizes[a]=s[o+8],a+=1}this.geometry.setDrawRange(0,this.count),this.place.needsUpdate=!0,this.tint.needsUpdate=!0,this.width.needsUpdate=!0,this.uniforms.uScale.value=n/(2*Math.tan(i*Math.PI/360)),this.uniforms.uFog.value=r}}const ga=new Xe(1713984),vy=new V(-.52,.6,-.61).normalize(),e3=`
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
  gl_Position = p.xyww;
}`,t3=`
uniform float uTime;
uniform vec3 uFogColor;
uniform vec3 uMoon;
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
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,n3=`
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
}`,i3=`
uniform float uAmount;
varying float vAlpha;
void main() {
  gl_FragColor = vec4(vec3(0.72, 0.82, 1.0) * vAlpha * uAmount, 1.0);
  #include <colorspace_fragment>
}`;function r3(t){const e=new Ot,n={uTime:{value:0},uFogColor:{value:ga.clone()},uMoon:{value:vy.clone()}},i=new mt(new qt(10,48,24),new fn({vertexShader:e3,fragmentShader:t3,uniforms:n,side:En,depthWrite:!1}));i.frustumCulled=!1,i.renderOrder=-10,e.add(i);const r=new Ot,s=(v,y,p,d,g)=>{const M=[],w=[],E=[];for(let A=0;A<=180;A+=1){const D=A/180*Math.PI*2,F=Math.cos(D)*p,G=Math.sin(D)*p,L=y*(.25+.85*ii(F+g,G+g)+.3*ii(F*4+g,G*4));for(let U=0;U<=5;U+=1){const k=U/5,C=v*(1-(1-k)*.12)+(ii(A*.7+U*3,g+U)-.5)*v*.05;M.push(Math.sin(D)*C,-26+(L+26)*k,-Math.cos(D)*C);const I=.55+.45*ii(A*.45+U*1.7,g+U*2.3),N=(.35+.65*k)*I*d;w.push(ga.r+N*.06,ga.g+N*.085,ga.b+N*.13)}}for(let A=0;A<180;A+=1)for(let D=0;D<5;D+=1){const F=A*6+D;E.push(F,F+5+1,F+1,F+1,F+5+1,F+5+2)}const S=new Rt;S.setAttribute("position",new je(M,3)),S.setAttribute("color",new je(w,3)),S.setIndex(E);const R=new mt(S,new jr({vertexColors:!0,fog:!1,side:di}));R.frustumCulled=!1,r.add(R)};s(1150,250,5,.6,21),s(860,135,7,1.1,48),e.add(r);const a=t.quality==="low"?1800:t.quality==="medium"?4500:8e3,o=_r(9),l=new Float32Array(a*6),u=new Float32Array(a*2),f=new Float32Array(a*2);for(let v=0;v<a;v+=1){const y=o(),p=o(),d=o(),g=o();for(let x=0;x<2;x+=1)l.set([y,p,d],(v*2+x)*3),u[v*2+x]=x,f[v*2+x]=g}const h={uShift:{value:new V},uSpeed:{value:new V},uCentre:{value:new V},uBox:{value:new V(46,26,70)},uAmount:{value:.75}},c=new Rt;c.setAttribute("position",new Ht(l,3)),c.setAttribute("aTail",new Ht(u,1)),c.setAttribute("aSeed",new Ht(f,1));const m=new Yx(c,new fn({vertexShader:n3,fragmentShader:i3,uniforms:h,transparent:!0,depthWrite:!1,blending:Oi}));return m.frustumCulled=!1,m.renderOrder=7,e.add(m),{group:e,update(v,y,p,d,g){n.uTime.value=y,r.position.set(p.position.x,0,p.position.z),h.uSpeed.value.set(g,-2.6,d),h.uShift.value.addScaledVector(h.uSpeed.value,v),h.uCentre.value.copy(p.position),h.uAmount.value+=((Math.abs(g)>4?1.5:.75)-h.uAmount.value)*Math.min(1,v*2)}}}const fs=90,du=18,go=230,jg=[-190,-150,-118,-92,-72,-57,-45,-36,-29,-23,-18,-14,-11,-8.5,-6.8,-5.4,-4.2,-3.2,-2.2,0,2.2,3.2,4.2,5.4,6.8,8.5,11,14,18,23,29,36,45,57,72,92,118,150,190];function zu(t,e){const n=(ii(t*.03+9,e*.05)-.5)*26,i=Math.abs(e)<6?.2:1,r=Ni+6+n*i,s=Ni+pm-6+n*i;return cr(r-8,r+26,t)*(1-cr(s-26,s+8,t))}function ds(t,e){const n=Math.abs(t);let i=n<3?0:-.95*cr(3,6.2,n);const r=cr(7,60,n);i+=r*((ii(t*.016+40,e*.011)-.32)*24+(ii(t*.05,e*.05+7)-.5)*5),i+=cr(6,14,n)*(ii(t*.17+3,e*.17)-.5)*1.1;const s=cr(vi-230,vi-160,e)*(1-cr(20,50,n));i+=(-.95*cr(3,6.2,n)-i)*s;const a=zu(e,t);return i-a*(58+ii(t*.04,e*.05)*14)}function s3(){const t=[[new ct(.14,.22,1.6,6).translate(0,.7,0),0]];for(let a=0;a<5;a+=1)t.push([new vr(1.75-a*.3,1.75,9,2).rotateY(a*.9).translate(0,1.9+a*1.02,0),1]);const e=[],n=[],i=[],r=[];for(const[a,o]of t){const l=a.toNonIndexed(),u=l.getAttribute("position"),f=l.getAttribute("normal"),h=l.getAttribute("uv");for(let c=0;c<u.count;c+=1){const m=ii(u.getX(c)*9+31,u.getY(c)*7+u.getZ(c)*11),v=o?(m-.5)*.22:0;e.push(u.getX(c)+v,u.getY(c)+v,u.getZ(c)-v),i.push(f.getX(c),f.getY(c),f.getZ(c)),r.push(h.getX(c)*3,h.getY(c)*2);const y=h.getY(c),p=o?Math.min(1,Math.max(0,y*1.1-.12+m*.35)):0,d=o?[.05,.1,.085]:[.1,.07,.05];n.push(d[0]+(.66-d[0])*p,d[1]+(.75-d[1])*p,d[2]+(.88-d[2])*p)}}const s=new Rt;return s.setAttribute("position",new je(e,3)),s.setAttribute("normal",new je(i,3)),s.setAttribute("uv",new je(r,2)),s.setAttribute("color",new je(n,3)),s}function a3(t,e){const n=new Ot,i=py(t),r=e.snow.clone();r.vertexColors=!0;const s=new wn({vertexColors:!0,roughness:.95,bumpMap:e.snow.bumpMap,bumpScale:1.6}),a=s3(),o=new um(1,1),l=o.getAttribute("position");for(let H=0;H<l.count;H+=1){const ne=.72+ii(l.getX(H)*2+5,l.getY(H)*2+l.getZ(H)*3)*.6;l.setXYZ(H,l.getX(H)*ne,l.getY(H)*ne*.75,l.getZ(H)*ne)}o.computeVertexNormals();const u=new an().bar(e.darkWood,.11,0,-1.2,0,0,6.6,0,7).box(e.darkWood,1.7,.1,.1,0,6.1,0).box(e.darkWood,1.3,.1,.1,0,5.6,0).bar(e.darkWood,.04,-.75,6.1,0,-.75,6.3,0).bar(e.darkWood,.04,.75,6.1,0,.75,6.3,0).one(),f=new Xx({color:658966,transparent:!0,opacity:.75}),h=t.quality==="low"?330:510,c=Math.ceil((h+go)/fs)+1,m=t.quality==="low"?34:72,v=[],y=jg.length,p=[];for(let H=0;H<du;H+=1)for(let ne=0;ne<y-1;ne+=1){const ie=H*y+ne;p.push(ie,ie+1,ie+y,ie+1,ie+y+1,ie+y)}for(let H=0;H<c;H+=1){const ne=new Ot,ie=new Rt,le=(du+1)*y,ve=new Ht(new Float32Array(le*3),3),X=new Ht(new Float32Array(le*3),3),re=new Ht(new Float32Array(le*3),3),K=new Ht(new Float32Array(le*2),2);ie.setAttribute("position",ve),ie.setAttribute("normal",re),ie.setAttribute("color",X),ie.setAttribute("uv",K),ie.setIndex(p);const te=new mt(ie,r);te.receiveShadow=!0,te.frustumCulled=!1;const ue=new ma(a,s,m),Ee=new ma(o,e.rock,12),Ae=new ma(u,e.darkWood,2);for(const Ze of[ue,Ee,Ae])Ze.frustumCulled=!1,ne.add(Ze);Ae.castShadow=!0;const Ne=[];for(const Ze of[-.75,.75])for(let We=0;We<2;We+=1)for(let ft=0;ft<8;ft+=1){const St=Ct=>6.3-4*Ct*(1-Ct)*.9;Ne.push(-9.2+Ze,St(ft/8)-.95,-(We+ft/8)*45,-9.2+Ze,St((ft+1)/8)-.95,-(We+(ft+1)/8)*45)}const Ge=new Yx(new Rt().setAttribute("position",new je(Ne,3)),f);Ge.frustumCulled=!1,ne.add(te,Ge),n.add(ne),v.push({index:-9999,mesh:te,place:ve,tint:X,face:re,uv:K,pines:ue,rocks:Ee,poles:Ae,holder:ne})}const d=new kt,g=new V,x=(H,ne)=>{H.index=ne;const ie=ne*fs,{place:le,tint:ve,face:X,uv:re}=H;for(let te=0;te<=du;te+=1){const ue=ie+te/du*fs;for(let Ee=0;Ee<y;Ee+=1){const Ae=jg[Ee],Ne=te*y+Ee,Ge=ds(Ae,ue);le.setXYZ(Ne,Ae,Ge,-(ue-ie));const Ze=.8;g.set((ds(Ae-Ze,ue)-ds(Ae+Ze,ue))/(2*Ze),1,(ds(Ae,ue+Ze)-ds(Ae,ue-Ze))/(2*Ze)).normalize(),X.setXYZ(Ne,g.x,g.y,g.z);const We=1-cr(.55,.85,g.y),ft=Math.abs(Ae)<3?.62:0,St=Math.max(We,ft),Ct=ii(Ae*.3,ue*.3)*.14;ve.setXYZ(Ne,.92-St*(.68-Ct),.95-St*(.69-Ct),1-St*(.68-Ct)),re.setXY(Ne,Ae/7,ue/7.5)}}le.needsUpdate=!0,ve.needsUpdate=!0,X.needsUpdate=!0,re.needsUpdate=!0;const K=_r(ne*7919+13);for(let te=0;te<m;te+=1){const ue=K()<.5?-1:1,Ee=13+Math.pow(K(),1.5)*105,Ae=ie+K()*fs,Ne=ue*Ee,Ge=ii(Ne*.02+70,Ae*.014+3),We=zu(Ae,Ne)>.02||Ge<.4||Ae>vi-180&&Ee<46?0:.75+K()*1.15;d.position.set(Ne,ds(Ne,Ae)-.25,-(Ae-ie)),d.rotation.set((K()-.5)*.09,K()*6,(K()-.5)*.09),d.scale.set(We,We*(.9+K()*.4),We),d.updateMatrix(),H.pines.setMatrixAt(te,d.matrix)}for(let te=0;te<12;te+=1){const ue=(K()<.5?-1:1)*(10+K()*40),Ee=ie+K()*fs,Ae=Ee>vi-180&&Math.abs(ue)<24?0:.5+K()*K()*3;d.position.set(ue,ds(ue,Ee),-(Ee-ie)),d.rotation.set(K()*3,K()*6,0),d.scale.setScalar(Ae),d.updateMatrix(),H.rocks.setMatrixAt(te,d.matrix)}for(let te=0;te<2;te+=1)d.position.set(-9.2,-.95,-te*45),d.rotation.set(0,0,0),d.scale.setScalar(zu(ie+te*45,-9.2)>.3?0:1),d.updateMatrix(),H.poles.setMatrixAt(te,d.matrix);H.pines.instanceMatrix.needsUpdate=!0,H.rocks.instanceMatrix.needsUpdate=!0,H.poles.instanceMatrix.needsUpdate=!0},M=new an;for(const H of[-.75,.75])M.box(e.steel,.07,.13,h+go,H,.08,(go-h)/2,4);for(const H of M.weld(n))H.castShadow=!1;const w=.9,E=t.quality==="low"?130:230,_=new ma(new an().box(e.darkWood,2.6,.12,.26,0,0,0).one(),e.darkWood,E);_.receiveShadow=!0,_.frustumCulled=!1;for(let H=0;H<E;H+=1)d.position.set(0,-.02,(H-E*.72)*w),d.rotation.set(0,0,0),d.scale.setScalar(1),d.updateMatrix(),_.setMatrixAt(H,d.matrix);n.add(_);const S=new Ot,R=new an,A=pm+10;for(const H of[-1,1]){R.box(e.red,.35,.5,A,H*2.5,-.35,-A/2,3),R.box(e.red,.18,.18,A,H*2.75,1.15,-A/2,3),R.box(e.red,.3,.4,A,H*2.2,-5.2,-A/2,3);for(let ne=0;ne<=40;ne+=1){const ie=-(ne/40)*A;R.box(e.red,.14,1.5,.14,H*2.75,.45,ie),ne<40&&R.bar(e.red,.09,H*2.35,ne%2?-5.1:-.5,ie,H*2.35,ne%2?-.5:-5.1,ie-A/40,5)}}for(let H=0;H<=25;H+=1)R.box(e.iron,5,.22,.3,0,-.32,-(H/25)*A);for(let H=1;H<5;H+=1){const ne=-(H/5)*A;for(const ie of[-1,1])for(const le of[-1,1])R.bar(e.red,.24,ie*2.2,-5.2,ne+le*1.4,ie*6.2,-66,ne+le*3.4,6);for(let ie=0;ie<5;ie+=1){const le=-10-ie*11,ve=2.2+(-5.2-le)/61*4;R.box(e.red,ve*2,.24,.24,0,le,ne),R.bar(e.red,.1,-ve,le,ne,ve+.7,le-11,ne,5),R.bar(e.red,.1,ve,le,ne,-ve-.7,le-11,ne,5)}}for(const H of R.weld(S))H.castShadow=!1,H.frustumCulled=!1;n.add(S);const D=new wn({color:3803654,emissive:16722452,emissiveIntensity:5}),F=H=>{const ne=new Ot,ie=new an,le=H==="portal"?e.red:e.darkWood;if(ie.box(le,.3,rn+1.8,.3,-2.75,rn/2-.4,0).box(le,.3,rn+1.8,.3,2.75,rn/2-.4,0),ie.box(le,6,.42,.34,0,rn+.21,0),ie.bar(le,.09,-2.7,rn-1,0,-1.7,rn+.05,0).bar(le,.09,2.7,rn-1,0,1.7,rn+.05,0),H==="shed"){ie.box(e.darkWood,6.6,.12,9,0,rn+.5,0),ie.box(e.snow,6.7,.3,9,0,rn+.68,0,5);for(const re of[-1,1])ie.box(e.darkWood,.1,1.3,9,re*2.95,2.2,0)}else ie.box(e.snow,5.9,.12,.36,0,rn+.47,0);const ve=new vr(.045,.4,5).rotateX(Math.PI),X=_r(H.length);for(let re=0;re<13;re+=1)ie.add(e.steel,ve,-2.4+re*.4,rn-.1,.1,0,0,0,1,.5+X(),1);ie.add(D,new qt(.13,12,8),-2.1,rn-.16,.12).add(D,new qt(.13,12,8),2.1,rn-.16,.12),ie.weld(ne);for(const re of[-2.1,2.1]){const K=new Gh(new vc({map:i,color:16723992,transparent:!0,opacity:.9,blending:Oi,depthWrite:!1,fog:!1}));K.position.set(re,rn-.16,.2),K.scale.setScalar(1.7),ne.add(K)}return ne.visible=!1,n.add(ne),ne},G={gantry:[0,1,2,3,4,5].map(()=>F("gantry")),shed:[0,1,2,3,4,5,6,7,8,9].map(()=>F("shed")),portal:[0,1,2,3].map(()=>F("portal"))};let L=[];const U=new Ot,k=new an,C=ku+34;k.box(e.rock,7,1.5,C,5.6,.25,C/2-16,4),k.box(e.wood,7.1,.1,C,5.6,1.03,C/2-16,2),k.box(e.snow,3,.1,C,7.7,1.1,C/2-16,6),k.box(e.rock,6,5.4,34,13,2.2,38,3);for(const H of[-1,1])k.box(e.snow,4.6,.35,36,13+H*1.9,5.9,38,6,0,0,-H*.55);k.box(e.rock,5.4,9.5,5.4,13,4.2,16,3),k.add(e.snow,new vr(4.6,4,4).rotateY(Math.PI/4),13,10.9,16);for(let H=0;H<6;H+=1){const ne=24+H*6;k.bar(e.green,.12,6.6,1,ne,6.6,4.9,ne,8),k.bar(e.green,.08,6.6,4,ne,8.4,4.9,ne,6)}k.box(e.green,4.6,.16,33,8,5,39,3,0,0,.08),k.box(e.snow,4.7,.16,33,8,5.14,39,5,0,0,.08),k.box(e.red,4,.5,.5,0,1.15,-15).box(e.darkWood,.5,2.4,.8,-1.2,.6,-15.4).box(e.darkWood,.5,2.4,.8,1.2,.6,-15.4);const I=new wn({color:3810320,emissive:16753736,emissiveIntensity:.85,roughness:.3});for(let H=0;H<9;H+=1)k.box(I,.08,1.9,1.5,9.97,2.9,23.5+H*3.6);const N=new wn({color:16773840,emissive:16770222,emissiveIntensity:1.6});k.add(N,new ct(1.3,1.3,.1,28).rotateZ(Math.PI/2),10.26,7.4,16),k.add(e.brass,new Un(1.32,.1,8,32).rotateY(Math.PI/2),10.2,7.4,16),k.box(e.iron,.06,1,.1,10.16,7.8,16).box(e.iron,.06,.1,.75,10.16,7.4,16.3);const W=new wn({color:4204556,emissive:16760944,emissiveIntensity:5}),q=[2,20,40,60,80,100,120];for(const H of q)k.bar(e.iron,.07,3.6,1,H,3.6,4.6,H,8).bar(e.iron,.045,3.6,4.5,H,3,4.75,H,6),k.add(W,new qt(.17,14,10),2.95,4.55,H).add(e.iron,new vr(.33,.22,14),2.95,4.8,H);const oe=_r(5);for(let H=0;H<16;H+=1){const ne=8+oe()*100,ie=4.6+oe()*2.6,le=H%3===0?e.red:H%3===1?e.green:e.darkWood,ve=.9+oe()*.25;k.add(le,new xs(.24,.75,4,10),ie,1.08+.62*ve,ne,0,0,0,1,ve,.8),k.add(e.wood,new qt(.15,12,8),ie,1.08+1.38*ve,ne),k.add(le,new ct(.17,.2,.12,12),ie,1.08+1.5*ve,ne)}k.weld(U);const Se=new mt(new Ki(5.2,1),new wn({map:qg(t,"FAR HARROW"),roughness:.6,emissive:16777215,emissiveMap:qg(t,"FAR HARROW"),emissiveIntensity:.35,side:di}));Se.position.set(6.55,3.9,60),Se.rotation.y=-Math.PI/2,U.add(Se);for(const H of q){const ne=new Gh(new vc({map:i,color:16756832,transparent:!0,opacity:.8,blending:Oi,depthWrite:!1,fog:!1}));ne.position.set(2.95,4.5,H),ne.scale.setScalar(3),U.add(ne);const ie=new mt(new Ki(9,14).rotateX(-Math.PI/2),new jr({map:i,color:16752720,transparent:!0,opacity:.35,blending:Oi,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));ie.position.set(5.6,1.17,H),U.add(ie)}U.visible=!1,n.add(U);const Z={group:n,gorge:0,setBeams(H){L=H},update(H,ne){const ie=Math.floor((H-go)/fs);for(let ve=0;ve<c;ve+=1){const X=ie+ve,re=v[(X%c+c)%c];re.index!==X&&x(re,X),re.holder.position.z=H-X*fs}_.position.z=H%w,Z.gorge=zu(H-40,12),S.position.z=H-(Ni-2),S.visible=S.position.z>-h&&S.position.z-A<go;const le={gantry:0,shed:0,portal:0};for(const ve of[G.gantry,G.shed,G.portal])for(const X of ve)X.visible=!1;for(const ve of L){const X=H-ve.at;if(X>130||X<-Math.min(h,420))continue;const re=G[ve.kind];if(le[ve.kind]>=re.length)continue;const K=re[le[ve.kind]];le[ve.kind]+=1,K.visible=!0,K.position.z=X}U.position.z=H-vi,U.visible=U.position.z>-h-40,D.emissiveIntensity=3.5+Math.sin(ne*8)*2}};return Z}const nd=.15;function o3(t,e){const n=new Ot,i=new Ot;n.add(i);const r=py(t),s=_r(404),a=[],o=new jr({map:r,color:16751176,transparent:!0,opacity:.2,blending:Oi,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});let l=0;const u=new an,f=(X,re,K=28)=>new ct(X,X,re,K).rotateX(Math.PI/2);u.add(e.iron,f(1.02,8.6),0,2.55,-4.3),u.add(e.iron,f(1.1,1.5),0,2.55,-9),u.add(e.iron,new qt(1.1,24,10,0,Math.PI*2,0,Math.PI/2).rotateX(-Math.PI/2),0,2.55,-9.74,0,0,0,1,1,.28),u.add(e.brass,new Un(.3,.04,8,24),0,2.55,-10.02),u.bar(e.brass,.03,-.28,2.55,-10.06,.28,2.55,-10.06).bar(e.brass,.03,0,2.27,-10.06,0,2.83,-10.06);for(const X of[-7.6,-5.6,-3.6,-1.7])u.add(e.brass,new Un(1.035,.035,6,36),0,2.55,X);u.add(e.iron,new ct(.3,.36,1.1,20),0,4,-8.9),u.add(e.iron,new ct(.62,.32,.6,20),0,4.8,-8.9),u.add(e.brass,new Un(.62,.05,8,28).rotateX(Math.PI/2),0,5.1,-8.9),u.add(e.brass,new qt(.46,20,12),0,3.72,-5,0,0,0,1,.95,1),u.add(e.brass,new ct(.46,.52,.4,20),0,3.5,-5),u.add(e.iron,new qt(.4,18,10),0,3.65,-6.8),u.bar(e.brass,.05,.25,3.5,-2.4,.25,4.05,-2.4,8).bar(e.brass,.05,-.2,3.5,-2.4,-.2,3.95,-2.4,8);for(const X of[-1,1]){u.box(e.red,.5,.1,9.4,X*1.2,1.95,-4.9),u.box(e.brass,.03,.05,9.4,X*1.46,1.93,-4.9),u.bar(e.brass,.028,X*1.1,3.05,-9.3,X*1.1,3.05,-.5),u.bar(e.steel,.06,X*.9,3.3,-8.6,X*1.05,2.9,-3),u.add(e.iron,f(.36,1.3,18),X*1.3,.95,-8.1),u.add(e.brass,f(.38,.08,18),X*1.3,.95,-8.75),u.box(e.red,.12,.5,9.8,X*.62,1.2,-4.8);for(let re=0;re<4;re+=1)u.box(e.iron,.1,.5,.1,X*1.2,1.7,-8.5+re*2.4)}u.box(e.red,2.7,.4,.2,0,1.15,-10.3);const h=new ct(1.5,1.7,1.1,3,1,!1,Math.PI).toNonIndexed();u.add(e.iron,h,0,.72,-10.6,0,0,0,1,1,.75),u.add(e.brass,f(.26,.4,20),0,3.95,-9.85),u.box(e.iron,2.7,.12,3.1,0,Ta-.07,1.8),u.box(e.iron,1.9,1.75,.3,0,2.42,1);for(const X of[-1,1])u.box(e.green,.1,1.15,2.6,X*1.42,2.12,1.6),u.box(e.brass,.14,.06,2.6,X*1.42,2.72,1.6),u.bar(e.green,.05,X*1.4,2.7,.45,X*1.4,4.02,.45),u.box(e.wood,.4,.08,.5,X*1.15,2.1,1.35),u.add(e.brass,f(.13,.08,16),X*.45,3.08,1.19);u.add(e.brass,f(.17,.08,18),0,3.1,1.19),u.bar(e.brass,.025,-.8,2.75,1.2,.8,2.75,1.2).bar(e.steel,.03,.62,2.7,1.2,.72,2.3,1.5).bar(e.red,.05,.72,2.3,1.5,.74,2.2,1.56),u.add(e.iron,new Un(.42,.06,8,24),0,2.12,1.17);const c=Mc-3.5;for(const X of[-1,1])u.box(e.green,.1,1.9,c,X*1.42,2.15,3.5+c/2),u.box(e.brass,.13,.05,c,X*1.42,3.11,3.5+c/2);u.box(e.green,2.9,1.7,.1,0,2.05,Mc-.05),u.box(e.iron,2.6,.3,6.6,0,1.1,6.4),u.box(e.iron,2.2,.12,.7,0,Ta-.06,3.4);const m=new Wc(.2,0);for(let X=0;X<150;X+=1){const re=(s()-.5)*2.5,K=4.1+s()*5.3,te=Nr(re*.9,K,!0)??qh,ue=.6+s()*.9;u.add(e.coal,m,re,te-.1-s()*.06,K,s()*6,s()*6,0,ue,ue*.7,ue)}const v=new Ki(2.75,6,10,20).rotateX(-Math.PI/2),y=v.getAttribute("position");for(let X=0;X<y.count;X+=1){const re=y.getZ(X)+6.6;y.setXYZ(X,y.getX(X),(Nr(0,Math.min(9.5,re),!0)??qh)-.05-s()*.07,re)}v.computeVertexNormals(),u.add(e.coal,v);const p={mail:cu(t,"#5c1a16","#d9a441","NIGHT MAIL","few",1),dining:cu(t,"#17382f","#d9b25e","THE EMBERLINE","many",2),timber:null,sleeper:cu(t,"#1b2c4a","#c9b070","PLATEAU SLEEPER","many",3),tank:null,guard:cu(t,"#6a2419","#d9a441","GUARD","few",4),burning:null},d=(X,re,K)=>{const te=X.x1-X.x0,ue=X.z1-X.z0;u.box(K,te-.08,X.top-re-.05,ue-.08,(X.x0+X.x1)/2,(X.top+re)/2-.03,(X.z0+X.z1)/2,.9),u.box(e.roof,te+.06,.07,ue+.06,(X.x0+X.x1)/2,X.top-.035,(X.z0+X.z1)/2,3)},g=(X,re,K)=>{const te=new Ki(2,K-re,14,12).rotateX(-Math.PI/2),ue=te.getAttribute("position"),Ee=te.getAttribute("uv");for(let Ae=0;Ae<ue.count;Ae+=1){const Ne=ue.getX(Ae),Ge=ue.getZ(Ae)+(re+K)/2,Ze=Ne*(X+.12),We=Math.abs(Ne)>.93?-.2:0;ue.setXYZ(Ae,Ze,Et-.14*Ne*Ne+We,Ge),Ee.setXY(Ae,Ze/3.2+re*.13,Ge/3.2)}return te.computeVertexNormals(),te},x=(X,re)=>{const K=(X+re)/2;u.box(e.iron,2.3,.32,re-X-.3,0,1.28,K),u.box(e.iron,1.5,.5,2.6,0,.9,K);for(const te of[X+2.2,re-2.2])u.box(e.iron,.12,.4,2.6,-.95,.72,te),u.box(e.iron,.12,.4,2.6,.95,.72,te);for(const te of[-.75,.75])u.bar(e.steel,.07,te,1.25,X-.45,te,1.25,X+.1,8),u.add(e.steel,new ct(.2,.2,.06,16).rotateX(Math.PI/2),te,1.25,X-.5),u.bar(e.steel,.07,te,1.25,re-.1,te,1.25,re+.45,8),u.add(e.steel,new ct(.2,.2,.06,16).rotateX(Math.PI/2),te,1.25,re+.5)};for(const X of zt){if(X.kind==="burning")continue;const re=(X.z0+X.z1)/2;x(X.z0,X.z1),u.bar(e.iron,.09,0,1.15,X.z0-1.2,0,1.15,X.z0+.1);const K=p[X.kind];if(K){const te=new wn({map:K.map,bumpMap:K.bump,bumpScale:1.6,emissiveMap:K.glow,emissive:16777215,emissiveIntensity:1.5,roughness:.42,metalness:.15});for(const Ee of[-1,1]){const Ae=new mt(new Ki(Mn,2.35),te);Ae.position.set(Ee*X.half,2.55,re),Ae.rotation.y=Ee*Math.PI/2,Ae.castShadow=!0,Ae.receiveShadow=!0,n.add(Ae);const Ne=new mt(new Ki(1,1),o);Ne.position.set(Ee*5.1,-.05,re),Ne.scale.set(7.6,Mn*1.25,1),Ne.rotation.set(-Math.PI/2,0,0),a.push(Ne)}const ue=X.kind==="guard"||X.kind==="mail"?e.red:e.darkWood;u.box(ue,X.half*2,2.35,.1,0,2.55,X.z0+.05).box(ue,X.half*2,2.35,.1,0,2.55,X.z1-.05),u.box(e.iron,.8,1.7,.06,0,2.3,X.z0-.02).box(e.iron,.8,1.7,.06,0,2.3,X.z1+.02),u.add(e.roof,g(X.half,X.z0-.05,X.z1+.05)),u.box(e.darkWood,X.half*2,.14,Mn,0,Et-.2,re);for(const Ee of[-1,1])u.box(e.brass,.05,.06,Mn,Ee*(X.half+.12),Et-.33,re);for(const Ee of[.75,1.15])u.bar(e.steel,.025,Ee,1.4,X.z1+.09,Ee,Et-.1,X.z1+.09);for(let Ee=0;Ee<6;Ee+=1)u.bar(e.steel,.02,.75,1.6+Ee*.36,X.z1+.09,1.15,1.6+Ee*.36,X.z1+.09)}else if(X.kind==="timber"){u.box(e.darkWood,2.8,.16,Mn,0,1.5,re);for(let ue=0;ue<5;ue+=1)for(const Ee of[-1,1])u.bar(e.iron,.05,Ee*1.42,1.4,X.z0+.8+ue*2.85,Ee*1.42,2.95,X.z0+.8+ue*2.85);const te=new ct(.3,.33,Mn-.2,12).rotateX(Math.PI/2);for(let ue=0;ue<2;ue+=1)for(let Ee=0;Ee<5;Ee+=1)u.add(e.wood,te,-1.08+Ee*.54,1.88+ue*.55,re+(s()-.5)*.25,0,0,s()*6,1,1,1);for(const ue of[X.z0+2.4,X.z1-2.4])u.bar(e.steel,.035,-1.35,2.74,ue,1.35,2.74,ue);u.box(e.snow,1.7,.05,2.6,.1,2.72,re+1.5,4).box(e.snow,1.2,.05,1.6,-.4,2.72,X.z0+3.4,4)}else{u.add(e.iron,new ct(1.32,1.32,Mn-1.4,30).rotateX(Math.PI/2),0,2.16,re);for(const te of[-1,1])u.add(e.iron,new qt(1.32,24,12),0,2.16,re+te*(Mn/2-.7),0,0,0,1,1,.3);for(const te of[-4.5,-1.5,1.5,4.5])u.add(e.brass,new Un(1.34,.04,6,36),0,2.16,re+te);u.box(e.wood,X.half*2,.1,Mn,0,X.top-.05,re);for(const te of[-1,1])u.box(e.brass,.05,.05,Mn,te*X.half,X.top-.02,re);u.box(e.darkWood,2.6,.14,Mn,0,1.45,re);for(let te=0;te<4;te+=1)u.box(e.iron,1.5,.6,.12,0,3.2,X.z0+1+te*3.6)}}for(const X of hy)d(X,Et-.1,X.top>Et+.7?e.red:X.top>Et+.5?e.iron:e.darkWood);u.box(e.iron,.5,.12,.3,Ri.x,Et+.02,Ri.z),u.bar(e.steel,.05,Ri.x,Et,Ri.z,Ri.x+.12,Et+1.05,Ri.z-.16,8),u.add(e.red,new qt(.11,12,8),Ri.x+.12,Et+1.07,Ri.z-.16),u.weld(n);const M=new Ot,w=new an;w.box(e.green,2.9,.95,.1,0,3.6,.45),w.box(e.green,.55,1.9,.1,-1.18,2.4,.45).box(e.green,.55,1.9,.1,1.18,2.4,.45);const E=new ct(2.4,2.4,2.1,20,1,!1,-.66,1.32).rotateX(Math.PI/2).rotateZ(Math.PI);w.add(e.iron,E,0,1.75,1.05,0,0,Math.PI),w.weld(M),n.add(M);const _=new wn({map:e.charred.map,bumpMap:e.charred.bumpMap,bumpScale:3,color:3807756,emissive:16730640,emissiveIntensity:1.1,roughness:.95}),S=(Ut.z0+Ut.z1)/2;x(Ut.z0,Ut.z1),u.bar(e.iron,.09,0,1.15,Ut.z0-1.2,0,1.15,Ut.z0+.1),u.box(e.charred,2.9,.14,Mn,0,1.5,S),u.box(_,2.5,1.5,Mn-.6,0,2.3,S,1.1);for(const X of[-1,1]){for(let re=0;re<26;re+=1){if(s()<.22)continue;const K=1.2+s()*1.15;u.box(e.charred,.09,K,.42,X*1.46,1.5+K/2,Ut.z0+.3+re*.49,1.2,0,0,(s()-.5)*.08)}for(let re=0;re<6;re+=1)u.box(e.charred,.16,2.4,.16,X*1.44,2.7,Ut.z0+.15+re*2.54)}for(let X=0;X<9;X+=1)u.box(e.charred,3,.14,.16,0,Et-.08,Ut.z0+.2+X*1.57,1.2,0,(s()-.5)*.25,(s()-.5)*.1);u.box(e.charred,2.9,2.3,.12,0,2.6,Ut.z0+.06),u.weld(i);const R=(X,re)=>{const K=new an;K.add(e.steel,new Un(X-.05,.055,6,26)),K.add(e.steel,new ct(.13,.13,.16,12).rotateX(Math.PI/2));for(let te=0;te<re;te+=1){const ue=te/re*Math.PI*2;K.bar(e.steel,.035,0,0,0,Math.cos(ue)*(X-.07),Math.sin(ue)*(X-.07),0,5)}return K.one().rotateY(Math.PI/2)},A=[-8.2,-9.6,4.6,6,7.6,9].map(X=>({z:X,wagon:!1}));for(const X of zt)for(const re of[X.z0+1.3,X.z0+3.1,X.z1-3.1,X.z1-1.3])A.push({z:re,wagon:X.kind==="burning"});const D=new ma(R(.45,8),e.steel,A.length*2),F=[-2,-4,-6],G=new ma(R(.85,14),e.red,F.length*2);for(const X of[D,G])X.frustumCulled=!1,X.castShadow=X===G,n.add(X);const L=[];for(const X of[-1,1]){const re=new an().box(e.steel,.07,.13,4.3,0,0,0).add(e.brass,new ct(.1,.1,.12,12).rotateZ(Math.PI/2),0,0,0).add(e.brass,new ct(.1,.1,.12,12).rotateZ(Math.PI/2),0,0,2).add(e.brass,new ct(.1,.1,.12,12).rotateZ(Math.PI/2),0,0,-2),K=new Ot;for(const te of re.weld(K))L.push(te);K.position.x=X*1.02,n.add(K)}const U=new kt;let k=0;const C=(X,re,K,te,ue,Ee)=>{const Ae=new Gh(new vc({map:r,color:X,blending:Oi,depthWrite:!1,transparent:!0,fog:!1}));return Ae.position.set(K,te,ue),Ae.scale.setScalar(re),Ee.add(Ae),Ae},I=new wn({map:e.coal.map,bumpMap:e.coal.bumpMap,bumpScale:4,color:4200456,emissive:16742948,emissiveMap:e.coal.map,emissiveIntensity:6,roughness:1}),N=new mt(new ka(.4,24),I);N.position.set(0,2.12,1.165),n.add(N);const W=new Eo(16747066,40,13,1.7);W.position.set(0,2.35,2),n.add(W);const q=C(16742954,2.2,0,2.15,1.35,n),oe=new Eo(16741424,26,12,1.8);oe.position.set(0,5.9,-8.7),n.add(oe);const Se=new mt(new ka(.22,20).rotateY(Math.PI),new wn({color:16773324,emissive:16769708,emissiveIntensity:5}));Se.position.set(0,3.95,-10.06),n.add(Se),C(16768160,2.4,0,3.95,-10.2,n);const Z=new vr(5.5,46,28,1,!0).translate(0,-23,0).rotateX(Math.PI/2),H=new mt(Z,new fn({transparent:!0,depthWrite:!1,blending:Oi,side:di,vertexShader:"varying float vAlong; void main() { vAlong = -position.z / 46.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float vAlong; void main() { float a = pow(1.0 - clamp(vAlong, 0.0, 1.0), 2.2) * 0.075; gl_FragColor = vec4(vec3(1.0, 0.86, 0.62) * a, 1.0); }"}));H.position.set(0,3.95,-10.1),H.rotation.x=-.05,H.frustumCulled=!1,n.add(H);const ne=new Eo(16738848,120,26,1.6);ne.position.set(0,5.2,Ut.z0+3),i.add(ne);const ie=C(16734744,9,0,4.4,Ut.z0+4,i),le=Gn.map(X=>{const re=new Ot;re.position.set(X.x,X.y,X.z);const K=new an;K.bar(e.iron,.05,0,0,0,0,.55,0,8),K.add(e.brass,new ct(.2,.24,.1,18),0,.58,0),K.add(e.brass,new vr(.24,.2,18),0,1.13,0),K.add(e.brass,new Un(.1,.02,6,16),0,1.28,0);for(let Ne=0;Ne<4;Ne+=1){const Ge=Ne/4*Math.PI*2+.78;K.bar(e.brass,.018,Math.cos(Ge)*.19,.6,Math.sin(Ge)*.19,Math.cos(Ge)*.19,1.06,Math.sin(Ge)*.19)}K.weld(re);const te=new wn({color:3227978,emissive:16754240,emissiveIntensity:0,roughness:.12,metalness:.1,transparent:!0,opacity:.9}),ue=new mt(new ct(.155,.155,.44,18),te);ue.position.y=.84,re.add(ue);const Ee=new Eo(16754248,0,11,1.7);Ee.position.y=1,re.add(Ee);const Ae=C(16752704,2.6,0,.88,0,re);return n.add(re),{glass:te,light:Ee,shine:Ae,level:0}});for(const X of a)X.renderOrder=2,n.add(X);const ve={group:n,adrift:0,reset(){ve.adrift=0,l=0,i.visible=!0,i.rotation.set(0,0,0);for(const X of le)X.level=0},update(X,re,K){k-=K.speed*X/.45,K.wagonOn||(l=Math.min(K.speed*.8,l+X*3.4),ve.adrift+=l*X),i.position.z=ve.adrift,i.visible=ve.adrift<330,A.forEach((Ge,Ze)=>{for(let We=0;We<2;We+=1)U.position.set(We===0?-.75:.75,nd+.45,Ge.z+(Ge.wagon?ve.adrift:0)),U.rotation.set(k,0,0),U.updateMatrix(),D.setMatrixAt(Ze*2+We,U.matrix)});const te=k*.45/.85;F.forEach((Ge,Ze)=>{for(let We=0;We<2;We+=1)U.position.set(We===0?-.8:.8,nd+.85,Ge),U.rotation.set(te+We*1.57,0,0),U.updateMatrix(),G.setMatrixAt(Ze*2+We,U.matrix)}),D.instanceMatrix.needsUpdate=!0,G.instanceMatrix.needsUpdate=!0,L.forEach((Ge,Ze)=>{const We=te+(Ze<L.length/2?0:1.57);Ge.position.set(0,nd+.85+Math.sin(We)*.42,-4+Math.cos(We)*.42)}),n.position.y=K.still?0:Math.sin(re*9)*.006,M.visible=!K.openCab;const ue=.86+Math.sin(re*17)*.07+Math.sin(re*31+1)*.07,Ee=.25+K.pressure*.75;I.emissiveIntensity=(2+Ee*3.5+K.stoked*4)*ue,W.intensity=(5+Ee*17+K.stoked*24)*ue,q.material.opacity=(.16+Ee*.3+K.stoked*.25)*ue,oe.intensity=(6+Ee*26)*ue;const Ae=1+K.flare*1.1+K.flareWarn*.5,Ne=Math.max(0,1-ve.adrift/300);ne.intensity=110*ue*Ae*Ne,ie.material.opacity=Math.min(1,.5*ue*Ae),_.emissiveIntensity=1.4*ue*Ae,le.forEach((Ge,Ze)=>{const We=K.lamps[Ze];Ge.level+=((We>0?.35+We*.65:0)-Ge.level)*Math.min(1,X*7);const ft=We>0&&We<.3?.6+.4*Math.abs(Math.sin(re*9+Ze)):.94+Math.sin(re*13+Ze*2)*.06;Ge.glass.emissiveIntensity=Ge.level*3.4*ft,Ge.light.intensity=Ge.level*10*ft,Ge.shine.material.opacity=Ge.level*.5*ft});for(const Ge of a)Ge.visible=!K.overBridge}};return ve}const id=.0052,l3=6.4,ev={arrived:{title:"The line is lit",reason:"Three lamps burning, the fire left behind, and everyone aboard is safe at Far Harrow."},dark:{title:"They never saw you",reason:"The train came into Far Harrow with a lamp out. All three must burn at the platform."},fell:{title:"Lost to the snow",reason:"You fell from the train. Jump the gaps, and duck to hold on in a gust."},grip:{title:"You could not hold on",reason:"One blow too many. Warm your hands in the cab to get your grip back."},pressure:{title:"The boiler went cold",reason:"The pressure fell to nothing and the train stopped on the plateau. Go back and shovel sooner."},bridge:{title:"The bridge is burning",reason:"The wagon was still coupled at the bridge. Pull the coupling at the tail in time."}};function u3(t){const e=new am,n=new ei(58,16/9,.1,1600);t.renderer.toneMappingExposure=1.25,e.background=ga,e.fog=new sm(ga.getHex(),id),e.environment=HA(t),e.environmentIntensity=.7;const i=GA(t),r=a3(t,i),s=o3(t,i),a=r3(t),o=NA(i),l=new Jg(t.quality==="low"?700:2200,"glow"),u=new Jg(t.quality==="low"?260:800,"smoke"),f=new CA(l,u,t.quality==="low"?.45:1);e.add(r.group,s.group,a.group,o.group,l.points,u.points),e.add(new Jx(7311300,2765896,.6));const h=new Wh(11126015,1.65);h.castShadow=!0;const c=t.quality==="high"?2048:1024;h.shadow.mapSize.set(c,c),h.shadow.camera.left=-26,h.shadow.camera.right=26,h.shadow.camera.top=26,h.shadow.camera.bottom=-26,h.shadow.camera.near=1,h.shadow.camera.far=110,h.shadow.bias=-6e-4,h.shadow.normalBias=.05,e.add(h,h.target);const m=new Eo(16754002,6,9,1.6);e.add(m);const v=EA(t);let y=0,p=new Kg(1,!1),d=0,g=0,x=.27,M=0,w=0,E=0,_=0,S=0,R="",A=!1,D=!1,F=0;const G=new V(0,2.9,2.7),L=new V,U=new V,k=new V,C=new He,I=(K,te)=>{p.falling?L.copy(G):L.set(p.x*.8,p.y+(p.ducked?1:1.35),p.z),te?G.copy(L):(G.x+=(L.x-G.x)*(1-Math.exp(-K*12)),G.z+=(L.z-G.z)*(1-Math.exp(-K*16)),G.y+=(L.y-G.y)*(1-Math.exp(-K*(p.grounded?9:5))));const ue=l3*(n.aspect<.8?1.25:1),Ee=Math.cos(x)*ue;n.position.set(G.x+Math.sin(g)*Ee,G.y+Math.sin(x)*ue,G.z+Math.cos(g)*Ee);const Ae=Math.abs(n.position.x)<1.9?4.75:1.2;n.position.y<Ae&&!(p.inCab&&Math.abs(ed(0,g))<1.2)&&(n.position.y=Ae),w>.001&&(n.position.x+=(Math.random()-.5)*w,n.position.y+=(Math.random()-.5)*w,w*=Math.max(0,1-K*6)),n.lookAt(G.x,G.y+(n.aspect<.8?-.75:.55),G.z),n.updateMatrixWorld()},N=K=>{t.reducedMotion||(w=Math.max(w,K))},W=K=>{const{x:te,y:ue,z:Ee}=p;switch(K.type){case"lit":{const Ae=Gn[K.lamp],Ne=Gn.length-p.lit;v.play("lit"),f.lampLit(Ae.x,Ae.y,Ae.z),t.hud.say(Ne>0?`Lamp lit. ${Ne} still dark.`:p.wagonOn?"All three lamps burn. Now the wagon.":"All three lamps burn. Keep them lit.",3.5);break}case"blown":{const Ae=Gn[K.lamp];v.play("blown"),f.lampOut(Ae.x,Ae.y,Ae.z),t.hud.say("The wind has put a lamp out.",3.5);break}case"fed":v.play("fed"),_=1,f.stoke();break;case"valve":v.play("valve"),f.valve(),t.hud.say("Full pressure. The boiler will hold for a while.",3);break;case"land":v.play("land"),f.landing(te,ue,Ee);break;case"mantle":v.play("mantle"),N(.05);break;case"caught":v.play("mantle"),E=.6,N(.2),t.hud.say("You caught the edge. Your grip will not take many of those.",3);break;case"gust":v.play("gust"),N(.08);break;case"dodged":v.play("dodged"),N(.05);break;case"beamhit":v.play("beamhit"),E=1,N(.45),f.struck(te,ue,Ee),t.hud.say("Struck by a beam. Duck when the bell sounds.",3);break;case"flarewarn":Ee>gi.z0&&v.play("flarewarn");break;case"flare":Ee>gi.z0-14&&(v.play("flare"),N(.07));break;case"burnt":v.play("burnt"),E=1,N(.3),f.scorched(te,ue,Ee),t.hud.say("The fire caught you. Duck when it roars.",3);break;case"uncoupled":v.play("uncoupled"),N(.3),f.cutLoose(),t.hud.say(p.lit===3?"The wagon is away. Hold the lamps to Far Harrow.":"The wagon is away. Now the lamps.",4);break;case"whistle":v.play("whistle"),p.wagonOn&&t.hud.say("The bridge is close. Pull the coupling at the tail.",4.5);break;case"bridge":t.hud.say("Over the gorge. The girders are low.",3);break;case"station":v.play("whistle"),t.hud.say(p.lit===3?"Far Harrow ahead. Three lamps burning.":"Far Harrow ahead, and a lamp is out.",4.5);break;case"noshovel":v.play("noshovel"),t.hud.say("The coal is in the cab, behind the engine.",2.2);break;default:v.play(K.type)}},q=(K,te)=>{d+=K,E=Math.max(0,E-K*2.2),_=Math.max(0,_-K*2),k.set(p.x,p.y,p.z),o.group.position.copy(k),o.group.rotation.y=p.facing;const ue=te?Math.min(1,Math.hypot(p.vx,p.vz)/Yt.runSpeed):0;o.update(K,{time:d,speed:ue,grounded:p.grounded,climb:p.vy,ducked:p.ducked,falling:p.falling,stunned:p.stun>.1,working:p.working&&p.work.kind==="lamp"?"lamp":p.working&&p.work.kind==="lever"?"lever":"none",swing:p.swing>0?1-p.swing/Yt.swingTime:0,inCab:p.inCab&&ue<.45,gust:p.sheltered?0:p.gust*p.gustSide,facing:p.facing}),o.group.updateMatrixWorld(!0),o.lantern.getWorldPosition(U),m.position.set(U.x+Math.sin(p.facing)*.5,U.y+.6,U.z+Math.cos(p.facing)*.5),m.intensity=6*(.93+Math.sin(d*15)*.07),p.grounded&&!p.falling&&ue>.25&&(S+=K*(2.6+ue*9.5),S>Math.PI&&(S-=Math.PI,v.play("step"))),s.update(K,d,{speed:p.speed,pressure:p.pressure,lamps:p.lamps,wagonOn:p.wagonOn,flare:p.flare,flareWarn:p.flareWarn,stoked:_,openCab:n.position.z<1.6&&p.z<9&&A,overBridge:r.gorge>.1,still:t.reducedMotion}),r.update(p.s,d),a.update(K,d,n,p.speed,1.2+p.gust*p.gustSide*15),h.target.position.set(0,2,ur(p.z,-4,96)),h.position.copy(h.target.position).addScaledVector(vy,55),f.run(K,p,s.adrift,A&&p.toStation<170),t.renderer.getDrawingBufferSize(C),l.update(K,C.y,n.fov,id),u.update(K,C.y,n.fov,id)},oe=K=>v.update(K,{speed:p.speed,pressure:p.pressure,cab:ur(1-(p.z-2)/40,0,1),fire:p.wagonOn?ur(1-(Ut.z0-p.z)/45,0,1):ur(.6-s.adrift/90,0,1),gust:p.sheltered?p.gust*.4:p.gust,hope:p.lit/3,bridge:r.gorge>.1}),Se=()=>{if(p.time<14&&p.coalFed<2)return"Shovel coal into the firebox";if(p.pressure<.24)return"Pressure is failing: back to the cab";const K=Gn.length-p.lit;return p.wagonOn&&(K===0||p.toBridge<900)?"Uncouple the burning wagon at the tail":K>0?`Relight the signal lamps: ${p.lit} of 3`:"Keep the lamps lit to Far Harrow"},Z=K=>{const te=p.work.kind==="lamp"?`lamp${p.work.lamp}`:p.work.kind;if(te===R)return;R=te;const ue=K.device==="touch"?"Hold Use":K.device==="gamepad"?"Hold X":"Hold E";if(p.work.kind==="lamp")t.hud.say(p.lamps[p.work.lamp]>0?`${ue} to trim the lamp`:`${ue} to light the lamp`,2.5);else if(p.work.kind==="lever")t.hud.say(`${ue} to pull the coupling. Duck from the fire.`,3);else if(p.work.kind==="coal"&&p.pressure<.9){const Ee=K.device==="touch"?"Hold Shovel":K.device==="gamepad"?"Hold right trigger":"Hold left mouse or F";t.hud.say(`${Ee} to feed the fire`,p.time<1?6:2.5)}},H=K=>{D=!0;const te=K==="arrived";v.play(te?"win":"lose"),v.work(0),t.end({won:te,title:ev[K].title,reason:ev[K].reason,results:[{label:"Time",value:`${Math.floor(p.time/60)}:${String(Math.floor(p.time%60)).padStart(2,"0")}`},{label:"Line run",value:`${(p.s/1e3).toFixed(1)} km`},{label:"Lamps burning",value:`${p.lit} of 3`},{label:"Burning wagon",value:p.wagonOn?"Still coupled":"Cut loose"},{label:"Coal shovelled",value:String(p.coalFed)},{label:"Beams ducked",value:String(p.dodged)}]})};let ne=null,ie="";const le=new He,ve=K=>{if(t.quality==="low"){K.render(e,n);return}if(K.getDrawingBufferSize(le),!ne){const ue=new kn(le.x,le.y,{type:On,samples:t.quality==="high"?4:0});ne=new _A(K,ue),ne.addPass(new xA(e,n)),ne.addPass(new Ba(new He(le.x/2,le.y/2),.55,.65,1)),ne.addPass(new MA)}const te=`${le.x}x${le.y}`;te!==ie&&(ie=te,ne.setSize(le.x,le.y)),ne.render()},X={x:0,z:0,jump:!1,duck:!1,use:!1,shovel:!1},re={scene:e,camera:n,render:ve,start(K){y+=1,p=new Kg(y*97+Math.floor(Math.random()*1e6),K.weather==="blizzard"),r.setBeams(p.beams),s.reset(),l.clear(),u.clear(),g=0,x=.27,w=0,E=0,_=0,R="",M=0,A=!0,D=!1,v.work(0),I(0,!0)},update(K,te){if(D)return;if(g-=te.look.x,x=ur(x-te.look.y,.02,1.2),M=Math.abs(te.look.x)>5e-4?0:M+K,M>.35&&te.move.y>.5){const Ee=Math.abs(ed(g,Math.PI))<Math.PI/2?Math.PI:0,Ae=ed(g,Ee);Math.abs(Ae)<.65&&(g+=Ae*Math.min(1,K*2.2))}X.x=-Math.sin(g)*te.move.y+Math.cos(g)*te.move.x,X.z=-Math.cos(g)*te.move.y-Math.sin(g)*te.move.x,X.jump=te.pressed("jump"),X.duck=te.held("secondary"),X.use=te.held("use"),X.shovel=te.held("primary"),p.step(K,X);for(const Ee of p.events)Ee.type==="noshovel"&&!te.pressed("primary")||W(Ee);v.work(p.working?Math.max(.01,p.effort):0),I(K,!1),q(K,!0),oe(K),Z(te);const ue=t.hud;ue.objective(Se()),ue.meter("pressure","Boiler pressure",p.pressure),ue.meter("grip","Grip",p.grip),ue.counter("lamps","Lamps",`${p.lit} / 3`),ue.counter("score","Score",String(Math.floor(p.score))),ZA(ue.canvas,ue.layout(),{camera:n,sim:p,beams:p.beams,hurt:E,reducedMotion:t.reducedMotion,player:k}),p.ending&&H(p.ending)},idle(K){if(qA(t.hud.canvas),A){const te=p.ending==="fell"||p.ending==="grip",ue=te?18:0;p.speed+=ur(ue-p.speed,-4*K,4*K),p.ending!=="arrived"&&p.ending!=="dark"&&(p.s+=p.speed*K),te?p.z+=p.speed*K:g+=K*(t.reducedMotion?0:.1),I(K,!1)}else{F+=K*(t.reducedMotion?0:.08),p.s=(p.s+p.speed*K)%2200;const te=n.aspect<.8;n.position.set(te?9:8.2+Math.sin(F)*.8,te?7:4.4,(te?-30:-21)+Math.sin(F*.7)*1.5),n.lookAt(te?0:5.6,te?-9:3.3,te?-6:4),n.updateMatrixWorld()}q(K,!1),oe(K),v.work(0)},snapshot(){return{score:Math.max(0,Math.floor(p.score)),progress:p.progress,health:p.falling?0:p.grip,stats:{moveSpeed:Yt.runSpeed,jumpHeight:Number((Yt.jumpSpeed*Yt.jumpSpeed/(2*Yt.gravity)).toFixed(2)),coalPerSwing:Yt.coal,boilerPressure:Number(p.pressure.toFixed(3)),trainSpeed:Number(p.speed.toFixed(1)),lampsLit:p.lit,wagonCoupled:p.wagonOn?1:0,roofPosition:Number(p.z.toFixed(1))}}}};return p.lamps=[.8,0,.9],re}const c3={title:"Emberline",tagline:"Keep the fire in. Bring the night train home.",briefing:"You drive the night train across a frozen plateau. Shovel coal to hold the boiler pressure, run the roofs to relight three signal lamps, and uncouple the burning wagon before the bridge. Reach Far Harrow with all three lamps lit.",theme:{accent:"#ffb24a",ink:"#f6ecd9",surface:"#0b1220"},actions:{primary:"Shovel",secondary:"Duck",jump:"Jump",use:"Use"},options:[{id:"weather",label:"Weather",choices:[{id:"clear",label:"Hard frost"},{id:"blizzard",label:"Blizzard"}]}],setup:u3},f3=["primary","secondary","jump","dash","use"],tv=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],nv={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},hu={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},d3={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},rd=56,h3=.16;class p3{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:n}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),n.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),n.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=n.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{n.setPointerCapture(r.pointerId)}catch{}}),n.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,a=r.clientY-this.stickOrigin.y,o=Math.hypot(s,a)||1,l=Math.min(o,rd);this.stickVector={x:s/o*(l/rd),y:-a/o*(l/rd)};const u=n.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/o*l,dy:a/o*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===n||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i)}setTouchAction(e,n){this.device="touch",n?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var c,m;const n=this.keys;let i=(n.has("KeyD")||n.has("ArrowRight")?1:0)-(n.has("KeyA")||n.has("ArrowLeft")?1:0),r=(n.has("KeyW")||n.has("ArrowUp")?1:0)-(n.has("KeyS")||n.has("ArrowDown")?1:0),s=this.lookPending.x+((n.has("KeyL")?1:0)-(n.has("KeyJ")?1:0))*2.2*e,a=this.lookPending.y+((n.has("KeyI")?1:0)-(n.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const o=new Set(this.touchHeld);for(const v of n)hu[v]&&o.add(hu[v]);for(const v of this.tapped)hu[v]&&o.add(hu[v]);this.tapped.clear(),this.mouseButtons.has(0)&&o.add("primary"),this.mouseButtons.has(2)&&o.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const v of l){if(!v||!v.connected)continue;const y=w=>Math.abs(v.axes[w]??0)>h3?v.axes[w]:0,p=y(0),d=y(1),g=y(2),x=y(3);let M=p!==0||d!==0||g!==0||x!==0;i+=p,r-=d,s+=g*2.6*e,a-=x*1.8*e;for(const[w,E]of Object.entries(d3))(c=v.buttons[Number(w)])!=null&&c.pressed&&(o.add(E),M=!0);(m=v.buttons[9])!=null&&m.pressed&&(u=!0),M&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const f=Math.hypot(i,r);f>1&&(i/=f,r/=f);const h=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*h,y:a*h*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=o}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const m3=[],sd={items:m3},iv=sd==null?void 0:sd.items,mm=(Array.isArray(iv)?iv:[]).filter(t=>!!t&&typeof t.id=="string"&&typeof t.kind=="string"),g3=new Set(mm.map(t=>t.id)),rv=mm.some(t=>t.kind==="coin"),pu={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},v3={low:1,medium:1.5,high:2},_3={low:1e6,medium:16e5,high:16e5},Kh=new Set,In=t=>(t&&Kh.size<4e3&&Kh.add(t.slice(0,300)),t);Object.defineProperty(window,"__shownText",{value:()=>[...Kh],writable:!1,configurable:!1});function Le(t,e={},n=[]){const i=document.createElement(t);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of n)r&&i.append(r);return i}async function x3(t,e){var Me;await Xy();let n={...pu},i={},r=0;try{const z=JSON.parse(gn.loadSaved()||"{}");if(z&&typeof z=="object"){const ee=z.settings||{};n={volume:typeof ee.volume=="number"?Math.min(1,Math.max(0,ee.volume)):pu.volume,sensitivity:typeof ee.sensitivity=="number"?Math.min(3,Math.max(.2,ee.sensitivity)):pu.sensitivity,invertY:ee.invertY===!0,quality:["low","medium","high"].includes(ee.quality)?ee.quality:pu.quality,reducedMotion:typeof ee.reducedMotion=="boolean"?ee.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},z.store&&typeof z.store=="object"&&(i=z.store),typeof z.best=="number"&&Number.isFinite(z.best)&&(r=Math.max(0,Math.floor(z.best)))}}catch{}const s=()=>gn.save(JSON.stringify({settings:n,store:i,best:r})),a=new URLSearchParams(window.location.search),o=a.has("preview"),l=a.has("still"),u=Le("canvas",{id:"toki-view",tabindex:0}),f=Le("canvas",{id:"toki-hud-canvas"}),h=Le("div",{class:"toki-objective"}),c=Le("div",{class:"toki-meters"}),m=Le("div",{class:"toki-counters"}),v=Le("div",{class:"toki-say",role:"status"}),y=Le("div",{class:"toki-crosshair",hidden:!0}),p=Le("div",{class:"toki-say-room"},[v]),d=Le("div",{id:"toki-hud"},[h,c,m,p,y]),g=Le("div",{class:"toki-safe"}),x=Le("div",{class:"toki-stick",hidden:!0},[Le("div",{class:"toki-knob"})]),M=Le("div",{class:"toki-touch-buttons",hidden:!0}),w=Le("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>St()}),E=Le("div",{id:"toki-screen",hidden:!0}),_=Le("div",{id:"toki-shell"},[u,f,d,x,M,w,E,g]);_.style.setProperty("--accent",t.theme.accent),_.style.setProperty("--ink",t.theme.ink),_.style.setProperty("--surface",t.theme.surface),e.replaceChildren(_),document.title=t.title;const S=new dA({canvas:u,antialias:n.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=n.quality!=="low",S.shadowMap.type=Mx,S.toneMapping=Hc,S.info.autoReset=!1;let R=1,A=0,D=!1;const F=()=>{const z=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),ee=Math.sqrt(_3[n.quality]/z),pe=Math.min(window.devicePixelRatio||1,v3[n.quality],ee)*R;Math.abs(pe-S.getPixelRatio())>.01&&S.setPixelRatio(pe)};F();const G=new AudioContext,L=G.createGain(),U=G.createAnalyser();U.fftSize=512,L.gain.value=n.volume,L.connect(U),U.connect(G.destination);const k=new Float32Array(U.fftSize);let C=0;const I=new Map,N=new Map;let W=0,q=null,oe=!1;const Se=[],Z=()=>{const z=_.getBoundingClientRect(),ee=e.clientWidth||1,pe=e.clientHeight||1,$=li=>{const Mi=li.getBoundingClientRect();return Mi.width<1||Mi.height<1?null:Object.freeze({left:Math.floor(Mi.left-z.left),top:Math.floor(Mi.top-z.top),right:Math.ceil(Mi.right-z.left),bottom:Math.ceil(Mi.bottom-z.top)})},ge=window.getComputedStyle(g),Oe=li=>Math.max(0,Math.round(parseFloat(li)||0)),ye=Object.freeze({top:Oe(ge.paddingTop),right:Oe(ge.paddingRight),bottom:Oe(ge.paddingBottom),left:Oe(ge.paddingLeft)}),Qe=window.getComputedStyle(_).getPropertyValue("--toki-shape").trim(),xt=$(h),bt=$(c),Gt=$(m),Rn=$(p),$n=$(M),er=$(w);let Hi=ye.left,Vt=ye.top,Kn=ee-ye.right,yi=pe-ye.bottom;for(const li of[xt,er,Gt,bt,Rn])li&&(li.top+li.bottom<pe?Vt=Math.max(Vt,li.bottom):yi=Math.min(yi,li.top));return $n&&$n.top<yi&&$n.bottom>Vt&&(($n.left-Hi)*(yi-Vt)>=(Kn-Hi)*($n.top-Vt)?Kn=Math.min(Kn,$n.left):yi=$n.top),Kn=Math.max(Hi,Kn),yi=Math.max(Vt,yi),Object.freeze({width:ee,height:pe,shape:Qe==="upright"||Qe==="short"?Qe:"wide",touch:!w.hidden,inset:ye,objective:xt,meters:bt,counters:Gt,say:Rn,actions:$n,pause:er,free:Object.freeze({left:Hi,top:Vt,right:Kn,bottom:yi})})},H={layout(){return q??(q=Z())},onLayout(z){typeof z=="function"&&Se.length<8&&Se.push(z)},objective(z){h.textContent!==z&&(q=null),h.textContent=In(z),h.hidden=!z},meter(z,ee,pe){let $=I.get(z);if(pe===null){$==null||$.row.remove(),I.delete(z),q=null;return}if(!$){q=null;const ge=Le("div",{class:"toki-meter-fill"}),Oe=Le("div",{class:"toki-meter"},[Le("span",{text:In(ee)}),Le("div",{class:"toki-meter-track"},[ge])]);c.append(Oe),$={row:Oe,fill:ge},I.set(z,$)}$.fill.style.width=`${Math.round(Math.min(1,Math.max(0,pe))*100)}%`},counter(z,ee,pe){let $=N.get(z);if(pe===null){$==null||$.row.remove(),N.delete(z),q=null;return}if(!$){q=null;const ge=Le("strong"),Oe=Le("div",{class:"toki-counter"},[Le("span",{text:In(ee)}),ge]);m.append(Oe),$={row:Oe,value:ge},N.set(z,$)}$.value.textContent!==pe&&(($.value.textContent||"").length!==pe.length&&(q=null),$.value.textContent=In(pe))},say(z,ee=4){v.textContent=In(z),v.hidden=!z,q=null,window.clearTimeout(W),z&&(W=window.setTimeout(()=>{v.hidden=!0,q=null},ee*1e3))},crosshair(z){y.hidden=!z},canvas:f},ne=()=>{var z;H.objective("");for(const ee of[...I.keys()])H.meter(ee,"",null);for(const ee of[...N.keys()])H.counter(ee,"",null);H.say(""),H.crosshair(!1),(z=f.getContext("2d"))==null||z.clearRect(0,0,f.width,f.height)};let ie=o?"preview":"title",le=!1,ve={title:"",reason:"",results:[],newBest:!1};const X=(z,ee)=>typeof z=="string"||typeof z=="number"?String(z).replace(/\s+/g," ").trim().slice(0,ee):"",re={renderer:S,audio:{ctx:G,out:L},hud:H,owns:z=>g3.has(z)&&gn.owns(z),get quality(){return n.quality},get reducedMotion(){return n.reducedMotion},canvas2d(z,ee){const pe=document.createElement("canvas");return pe.width=Math.max(1,Math.min(4096,Math.floor(z))),pe.height=Math.max(1,Math.min(4096,Math.floor(ee))),pe},end(z){if(ie!=="playing")return;ie="ended",le=!!(z!=null&&z.won),te.releaseAll(),Ae();const ee=Math.max(0,Math.floor(Ne.snapshot().score||0)),pe=(Array.isArray(z==null?void 0:z.results)?z.results:[]).slice(0,6).map(ge=>({label:X(ge==null?void 0:ge.label,24),value:X(ge==null?void 0:ge.value,24)})).filter(ge=>ge.label&&ge.value),$=ee>r;$&&(r=ee,s()),ve={title:X(z==null?void 0:z.title,40),reason:X(z==null?void 0:z.reason,160),results:pe,newBest:$},gn.gameOver(ee,le),me("ended")},store:{get:z=>i[z],set(z,ee){z.length>32||Object.keys(i).length>=16&&!(z in i)||(i[z]=typeof ee=="string"?ee.slice(0,120):ee,s())}}};if(o){const z=(a.get("preview")||"").split(",").filter(Boolean);gn.setOwnedForPreview(z),d.hidden=!0;const ee=new am;ee.background=new Xe(1645345),ee.add(new Jx(14673663,2105898,1.1));const pe=new Wh(16777215,2.4);pe.position.set(3,5,4),pe.castShadow=!0,ee.add(pe);const $=new Wh(10467327,1.2);$.position.set(-4,2,-3),ee.add($);const ge=new mt(new ka(1.6,48),new wn({color:2369070,roughness:.9}));ge.rotation.x=-Math.PI/2,ge.receiveShadow=!0,ee.add(ge);const Oe=t.preview?t.preview(re,z):new Ot,ye=new rs().setFromObject(Oe),Qe=ye.getSize(new V),xt=ye.getCenter(new V),bt=1.5/Math.max(Qe.x,Qe.y,Qe.z,.001),Gt=new Ot;Oe.position.sub(xt),Gt.add(Oe),Gt.scale.setScalar(bt),Gt.position.y=Qe.y*bt/2+.02,ee.add(Gt);const Rn=new ei(38,1,.1,50);Rn.position.set(2.1,1.5,2.6),Rn.lookAt(0,.7,0);const $n=()=>{const Vt=e.clientWidth||1,Kn=e.clientHeight||1;S.setSize(Vt,Kn,!1),Rn.aspect=Vt/Kn,Rn.updateProjectionMatrix()};new ResizeObserver($n).observe(e),$n();let er=0;const Hi=Vt=>{l||(Gt.rotation.y=Vt*6e-4),S.info.reset(),S.render(ee,Rn),er+=1,gn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:er,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,look:vu,audioPeak:0,camera:[Rn.position.x,Rn.position.y,Rn.position.z],yaw:0,pitch:0,device:"keyboard"}),er===3&&gn.ready(),window.requestAnimationFrame(Hi)};window.requestAnimationFrame(Hi);return}const K=f3.filter(z=>typeof t.actions[z]=="string"),te=new p3({surface:u,sensitivity:()=>n.sensitivity,invertY:()=>n.invertY,onPause:()=>{ie==="playing"?St():ie==="paused"&&st==="pause"&&Ct()},onTouch:()=>{gt=!0,Ce()},onStick:z=>{x.hidden=!z,z&&(x.style.left=`${z.x}px`,x.style.top=`${z.y}px`,x.firstElementChild.style.transform=`translate(${z.dx}px, ${z.dy}px)`)}});for(const z of K){const ee=Le("button",{type:"button",class:`toki-touch toki-touch-${z}`,text:In(t.actions[z])}),pe=$=>ge=>{ge.preventDefault(),te.setTouchAction(z,$)};ee.addEventListener("pointerdown",pe(!0));for(const $ of["pointerup","pointercancel","pointerleave"])ee.addEventListener($,pe(!1));M.append(ee)}let ue=!1;const Ee=()=>{var z;if(te.device==="keyboard")try{const ee=u.requestPointerLock();(z=ee==null?void 0:ee.catch)==null||z.call(ee,()=>{})}catch{}},Ae=()=>{document.pointerLockElement&&document.exitPointerLock(),ue=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?ue=!0:ue&&ie==="playing"&&(ue=!1,St())}),document.addEventListener("visibilitychange",()=>{document.hidden&&ie==="playing"&&St()}),u.addEventListener("pointerdown",z=>{window.focus(),ie==="playing"&&z.pointerType==="mouse"&&Ee()});const Ne=t.setup(re),Ge={};for(const z of t.options||[])Ge[z.id]=((Me=z.choices[0])==null?void 0:Me.id)??"";let Ze=0,We=0;const ft=()=>{ne(),te.releaseAll(),Ne.start({...Ge}),Ze=0,We=0,C=0,ie="playing",me(null),G.resume(),gn.gameplayStart(),Ee(),D=!1,A=0},St=()=>{ie==="playing"&&(ie="paused",te.releaseAll(),Ae(),G.suspend(),me("pause"))},Ct=()=>{ie==="paused"&&(ie="playing",me(null),G.resume(),Ee())},Y=()=>{ne(),ie="title",G.resume(),me("title")};gn.onPause(()=>St()),gn.onContinue(()=>{ie!=="ended"||le||!rv||!Ne.resume||(te.releaseAll(),Ne.resume(),ie="playing",me(null),G.resume())}),window.addEventListener("keydown",z=>{z.code!=="Enter"||z.repeat||st!=="title"&&st!=="ended"&&st!=="pause"||(z.preventDefault(),st==="pause"?Ct():ft())});const An=z=>{var ee;z&&(window.parent===window||(ee=navigator.userActivation)!=null&&ee.hasBeenActive)&&z.focus({preventScroll:!0})};let st=null,gt=!1;function Ce(){const z=gt&&st===null;M.hidden===z&&(q=null,oe=!0),M.hidden=!z,w.hidden=!z}let _t="title";const Ue=(z,ee,pe,$=!1)=>Le("button",{id:z,type:"button",class:$?"toki-button toki-primary":"toki-button",text:ee,onclick:pe}),Ye=(z,ee,pe,$)=>Le("div",{class:"toki-field"},[Le("span",{class:"toki-label",text:z}),Le("div",{class:"toki-segmented",role:"group","aria-label":z},ee.map(ge=>Le("button",{type:"button",class:"toki-segment","aria-pressed":String(pe()===ge.id),text:ge.label,onclick:()=>{$(ge.id),me(st)}})))]),P=(z,ee,pe,$,ge,Oe)=>{const ye=Le("input",{type:"range",min:ee,max:pe,step:$,value:ge,"aria-label":z,oninput:()=>{Oe(Number(ye.value)),s()}});return Le("label",{class:"toki-field"},[Le("span",{class:"toki-label",text:z}),ye])},T=(z,ee,pe)=>{const $=Le("input",{type:"checkbox","aria-label":z,oninput:()=>{pe($.checked),s()}});return $.checked=ee,Le("label",{class:"toki-field toki-toggle"},[Le("span",{class:"toki-label",text:z}),$])},Q=()=>mm.length>0&&gn.hasStore()?Ue("toki-store","Store",()=>gn.openStore()):null;function me(z){if(st=z,Ce(),E.hidden=z===null,E.dataset.screen=z??"",d.hidden=ie!=="playing"&&ie!=="paused",q=null,z===null){E.replaceChildren(),An(u);return}let ee;if(z==="title")ee=Le("div",{class:"toki-panel toki-title"},[Le("h1",{text:In(t.title)}),Le("p",{class:"toki-tagline",text:In(t.tagline)}),Le("p",{class:"toki-briefing",text:In(t.briefing)}),...(t.options||[]).map(pe=>Ye(In(pe.label),pe.choices.map($=>({id:$.id,label:In($.label)})),()=>Ge[pe.id],$=>{Ge[pe.id]=$})),Le("div",{class:"toki-row"},[Ue("toki-play","Play",ft,!0),Q(),Ue("toki-settings","Settings",()=>{_t="title",me("settings")}),Ue("toki-controls","Controls",()=>{_t="title",me("controls")})])]);else if(z==="pause")ee=Le("div",{class:"toki-panel"},[Le("h2",{text:"Paused"}),Le("div",{class:"toki-column"},[Ue("toki-resume","Resume",Ct,!0),Q(),Ue("toki-settings","Settings",()=>{_t="pause",me("settings")}),Ue("toki-controls","Controls",()=>{_t="pause",me("controls")}),Ue("toki-restart","Restart",ft),Ue("toki-title","Quit to title",Y)])]);else if(z==="ended"){const pe=Math.max(0,Math.floor(Ne.snapshot().score||0)),$=ge=>ge.toLocaleString("en-US");ee=Le("div",{class:`toki-panel toki-ended ${le?"toki-won":"toki-lost"}`},[Le("p",{class:"toki-tagline",text:le?"Run complete":"Run over"}),Le("h2",{text:In(ve.title)||(le?"You made it":"Not this time")}),ve.reason?Le("p",{class:"toki-briefing",text:In(ve.reason)}):null,Le("div",{class:"toki-scoreline"},[Le("div",{class:"toki-score"},[Le("span",{class:"toki-label",text:"Score"}),Le("strong",{text:$(pe)})]),Le("div",{class:"toki-score toki-best"},[Le("span",{class:"toki-label",text:ve.newBest?"New best":"Best"}),Le("strong",{text:$(Math.max(r,pe))})])]),ve.results.length?Le("dl",{class:"toki-results"},ve.results.flatMap(ge=>[Le("dt",{text:In(ge.label)}),Le("dd",{text:In(ge.value)})])):null,Le("div",{class:"toki-row"},[Ue("toki-again","Play again",ft,!0),!le&&rv&&Ne.resume&&gn.hasContinue()?Ue("toki-continue","Continue",()=>gn.offerContinue()):null,Q(),Ue("toki-title","Title",Y)])])}else if(z==="settings")ee=Le("div",{class:"toki-panel"},[Le("h2",{text:"Settings"}),P("Volume",0,1,.05,n.volume,pe=>{n.volume=pe,L.gain.value=pe}),P("Look sensitivity",.2,3,.1,n.sensitivity,pe=>{n.sensitivity=pe}),T("Invert look up and down",n.invertY,pe=>{n.invertY=pe}),Ye("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>n.quality,pe=>{n.quality=pe,S.shadowMap.enabled=pe!=="low",R=1,D=!1,A=0,F(),s()}),T("Reduce motion",n.reducedMotion,pe=>{n.reducedMotion=pe}),Le("div",{class:"toki-row"},[Ue("toki-back","Back",()=>me(_t),!0)])]);else{const pe=[["Move",tv[0][1],"Left stick"],["Look",tv[1][1],"Right stick"],...K.map($=>[t.actions[$],nv[$].keyboard,nv[$].controller]),["Pause","Esc or P","Start"]];ee=Le("div",{class:"toki-panel"},[Le("h2",{text:"Controls"}),Le("table",{class:"toki-table"},[Le("thead",{},[Le("tr",{},[Le("th",{text:""}),Le("th",{text:"Keyboard and mouse"}),Le("th",{text:"Controller"})])]),Le("tbody",{},pe.map(([$,ge,Oe])=>Le("tr",{},[Le("th",{text:$}),Le("td",{text:ge}),Le("td",{text:Oe})])))]),Le("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Le("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Le("div",{class:"toki-row"},[Ue("toki-back","Back",()=>me(_t),!0)])])}E.replaceChildren(ee),E.scrollTop=0,An(ee.querySelector(".toki-primary"))}const he=()=>{var pe;const z=e.clientWidth||1,ee=e.clientHeight||1;F(),S.setSize(z,ee,!1),Ne.camera.aspect=z/ee,Ne.camera.updateProjectionMatrix(),f.width=z,f.height=ee,q=null,oe=!0,(pe=Ne.resize)==null||pe.call(Ne,z,ee)};new ResizeObserver(he).observe(e),he();const we=new V,Te=new V;let ce=vu;const de=()=>{const z=Ne.scene,ee={...vu,environment:z.environment!==null,fog:z.fog!==null,post:typeof Ne.render=="function"};return z.traverseVisible(pe=>{if(pe instanceof Xc){ee.lights+=1,pe.castShadow&&(ee.shadowLights+=1);return}if(!(pe instanceof mt))return;ee.meshes+=1,pe.castShadow&&(ee.casters+=1);const $=Array.isArray(pe.material)?pe.material[0]:pe.material;$&&($ instanceof wn?(ee.lit+=1,($.map||$.bumpMap||$.normalMap||$.roughnessMap)&&(ee.textured+=1),($.bumpMap||$.normalMap)&&(ee.relief+=1),(ee.environment||$.envMap)&&(ee.reflecting+=1)):$ instanceof fw||$ instanceof cw||$ instanceof mg?(ee.lit+=1,($.map||$.bumpMap||$.normalMap)&&(ee.textured+=1),($.bumpMap||$.normalMap)&&(ee.relief+=1),!($ instanceof mg)&&$.envMap&&(ee.reflecting+=1)):$ instanceof jr?ee.unlit+=1:ee.custom+=1)}),ee},xe=[];let O=performance.now(),fe=0,ae=0;const be=z=>{var xt;const ee=(z-O)/1e3;O=z;const pe=Math.min(Math.max(ee,0),1/20);if(ae+=1,oe){oe=!1;const bt=H.layout();for(const Gt of Se)Gt(bt)}ie==="playing"?(te.beginFrame(pe),Ne.update(pe,te),Ze+=1,We+=pe):(ie==="title"||ie==="ended")&&((xt=Ne.idle)==null||xt.call(Ne,pe)),S.info.reset(),Ne.render?Ne.render(S):S.render(Ne.scene,Ne.camera);const $=ee>.25;ie!=="paused"&&!$&&(xe.push(ee),xe.length>90&&xe.shift());const ge=xe.reduce((bt,Gt)=>bt+Gt,0)/Math.max(1,xe.length),Oe=ge>0?1/ge:0;if(ae%6===0&&G.state==="running"){U.getFloatTimeDomainData(k);let bt=0;for(let Gt=0;Gt<k.length;Gt+=1)bt+=k[Gt]*k[Gt];C=Math.max(C,Math.sqrt(bt/k.length))}if($)fe=0;else if(ie!=="paused"&&xe.length>=45&&!D){if(A>0)Oe<A*1.1&&(D=!0,R=1,F(),xe.length=0),A=0,fe=0;else if(fe=Oe<50?fe+ee:0,fe>1.5&&R>.5){const bt=R===1;bt&&(A=Oe),R=Math.max(.5,R*(bt?.7:.85)),F(),fe=0,xe.length=0}}(ae===2||ae%60===0)&&(ce=de());const ye=Ne.snapshot();Ne.camera.getWorldPosition(Te),Ne.camera.getWorldDirection(we);const Qe={phase:ie,score:Math.max(0,Math.floor(ye.score||0)),progress:Math.min(1,Math.max(0,ye.progress||0)),health:Math.min(1,Math.max(0,ye.health??1)),stats:ye.stats||{},tick:Ze,runSeconds:We,fps:Oe,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,look:ce,audioPeak:C,camera:[Te.x,Te.y,Te.z],yaw:Math.atan2(we.x,we.z),pitch:Math.asin(Math.max(-1,Math.min(1,we.y))),device:te.device};gn.report(Qe),ae===2&&gn.ready(),window.requestAnimationFrame(be)};me("title"),window.requestAnimationFrame(be)}function y3(){const t=bo.useRef(null),e=bo.useRef(!1);return bo.useEffect(()=>{e.current||!t.current||(e.current=!0,x3(c3,t.current))},[]),gv.jsx("div",{id:"game-root",ref:t,style:{width:"100%",height:"100%"}})}yx(document.getElementById("root")).render(gv.jsx(y3,{}));
