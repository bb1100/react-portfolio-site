function dx(r,e){for(var t=0;t<e.length;t++){const a=e[t];if(typeof a!="string"&&!Array.isArray(a)){for(const o in a)if(o!=="default"&&!(o in r)){const l=Object.getOwnPropertyDescriptor(a,o);l&&Object.defineProperty(r,o,l.get?l:{enumerable:!0,get:()=>a[o]})}}}return Object.freeze(Object.defineProperty(r,Symbol.toStringTag,{value:"Module"}))}(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))a(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&a(u)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function a(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();var hx=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function jd(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var df={exports:{}},Zs={},hf={exports:{}},xt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var km;function px(){if(km)return xt;km=1;var r=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),a=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),x=Symbol.iterator;function _(C){return C===null||typeof C!="object"?null:(C=x&&C[x]||C["@@iterator"],typeof C=="function"?C:null)}var y={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,w={};function g(C,j,he){this.props=C,this.context=j,this.refs=w,this.updater=he||y}g.prototype.isReactComponent={},g.prototype.setState=function(C,j){if(typeof C!="object"&&typeof C!="function"&&C!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,C,j,"setState")},g.prototype.forceUpdate=function(C){this.updater.enqueueForceUpdate(this,C,"forceUpdate")};function S(){}S.prototype=g.prototype;function b(C,j,he){this.props=C,this.context=j,this.refs=w,this.updater=he||y}var F=b.prototype=new S;F.constructor=b,M(F,g.prototype),F.isPureReactComponent=!0;var I=Array.isArray,P=Object.prototype.hasOwnProperty,L={current:null},A={key:!0,ref:!0,__self:!0,__source:!0};function D(C,j,he){var Oe,J={},ve=null,xe=null;if(j!=null)for(Oe in j.ref!==void 0&&(xe=j.ref),j.key!==void 0&&(ve=""+j.key),j)P.call(j,Oe)&&!A.hasOwnProperty(Oe)&&(J[Oe]=j[Oe]);var Ne=arguments.length-2;if(Ne===1)J.children=he;else if(1<Ne){for(var me=Array(Ne),Ke=0;Ke<Ne;Ke++)me[Ke]=arguments[Ke+2];J.children=me}if(C&&C.defaultProps)for(Oe in Ne=C.defaultProps,Ne)J[Oe]===void 0&&(J[Oe]=Ne[Oe]);return{$$typeof:r,type:C,key:ve,ref:xe,props:J,_owner:L.current}}function Q(C,j){return{$$typeof:r,type:C.type,key:j,ref:C.ref,props:C.props,_owner:C._owner}}function k(C){return typeof C=="object"&&C!==null&&C.$$typeof===r}function $(C){var j={"=":"=0",":":"=2"};return"$"+C.replace(/[=:]/g,function(he){return j[he]})}var ne=/\/+/g;function H(C,j){return typeof C=="object"&&C!==null&&C.key!=null?$(""+C.key):j.toString(36)}function se(C,j,he,Oe,J){var ve=typeof C;(ve==="undefined"||ve==="boolean")&&(C=null);var xe=!1;if(C===null)xe=!0;else switch(ve){case"string":case"number":xe=!0;break;case"object":switch(C.$$typeof){case r:case e:xe=!0}}if(xe)return xe=C,J=J(xe),C=Oe===""?"."+H(xe,0):Oe,I(J)?(he="",C!=null&&(he=C.replace(ne,"$&/")+"/"),se(J,j,he,"",function(Ke){return Ke})):J!=null&&(k(J)&&(J=Q(J,he+(!J.key||xe&&xe.key===J.key?"":(""+J.key).replace(ne,"$&/")+"/")+C)),j.push(J)),1;if(xe=0,Oe=Oe===""?".":Oe+":",I(C))for(var Ne=0;Ne<C.length;Ne++){ve=C[Ne];var me=Oe+H(ve,Ne);xe+=se(ve,j,he,me,J)}else if(me=_(C),typeof me=="function")for(C=me.call(C),Ne=0;!(ve=C.next()).done;)ve=ve.value,me=Oe+H(ve,Ne++),xe+=se(ve,j,he,me,J);else if(ve==="object")throw j=String(C),Error("Objects are not valid as a React child (found: "+(j==="[object Object]"?"object with keys {"+Object.keys(C).join(", ")+"}":j)+"). If you meant to render a collection of children, use an array instead.");return xe}function oe(C,j,he){if(C==null)return C;var Oe=[],J=0;return se(C,Oe,"","",function(ve){return j.call(he,ve,J++)}),Oe}function de(C){if(C._status===-1){var j=C._result;j=j(),j.then(function(he){(C._status===0||C._status===-1)&&(C._status=1,C._result=he)},function(he){(C._status===0||C._status===-1)&&(C._status=2,C._result=he)}),C._status===-1&&(C._status=0,C._result=j)}if(C._status===1)return C._result.default;throw C._result}var q={current:null},X={transition:null},Y={ReactCurrentDispatcher:q,ReactCurrentBatchConfig:X,ReactCurrentOwner:L};return xt.Children={map:oe,forEach:function(C,j,he){oe(C,function(){j.apply(this,arguments)},he)},count:function(C){var j=0;return oe(C,function(){j++}),j},toArray:function(C){return oe(C,function(j){return j})||[]},only:function(C){if(!k(C))throw Error("React.Children.only expected to receive a single React element child.");return C}},xt.Component=g,xt.Fragment=t,xt.Profiler=o,xt.PureComponent=b,xt.StrictMode=a,xt.Suspense=h,xt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Y,xt.cloneElement=function(C,j,he){if(C==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+C+".");var Oe=M({},C.props),J=C.key,ve=C.ref,xe=C._owner;if(j!=null){if(j.ref!==void 0&&(ve=j.ref,xe=L.current),j.key!==void 0&&(J=""+j.key),C.type&&C.type.defaultProps)var Ne=C.type.defaultProps;for(me in j)P.call(j,me)&&!A.hasOwnProperty(me)&&(Oe[me]=j[me]===void 0&&Ne!==void 0?Ne[me]:j[me])}var me=arguments.length-2;if(me===1)Oe.children=he;else if(1<me){Ne=Array(me);for(var Ke=0;Ke<me;Ke++)Ne[Ke]=arguments[Ke+2];Oe.children=Ne}return{$$typeof:r,type:C.type,key:J,ref:ve,props:Oe,_owner:xe}},xt.createContext=function(C){return C={$$typeof:u,_currentValue:C,_currentValue2:C,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},C.Provider={$$typeof:l,_context:C},C.Consumer=C},xt.createElement=D,xt.createFactory=function(C){var j=D.bind(null,C);return j.type=C,j},xt.createRef=function(){return{current:null}},xt.forwardRef=function(C){return{$$typeof:d,render:C}},xt.isValidElement=k,xt.lazy=function(C){return{$$typeof:v,_payload:{_status:-1,_result:C},_init:de}},xt.memo=function(C,j){return{$$typeof:p,type:C,compare:j===void 0?null:j}},xt.startTransition=function(C){var j=X.transition;X.transition={};try{C()}finally{X.transition=j}},xt.unstable_act=function(){throw Error("act(...) is not supported in production builds of React.")},xt.useCallback=function(C,j){return q.current.useCallback(C,j)},xt.useContext=function(C){return q.current.useContext(C)},xt.useDebugValue=function(){},xt.useDeferredValue=function(C){return q.current.useDeferredValue(C)},xt.useEffect=function(C,j){return q.current.useEffect(C,j)},xt.useId=function(){return q.current.useId()},xt.useImperativeHandle=function(C,j,he){return q.current.useImperativeHandle(C,j,he)},xt.useInsertionEffect=function(C,j){return q.current.useInsertionEffect(C,j)},xt.useLayoutEffect=function(C,j){return q.current.useLayoutEffect(C,j)},xt.useMemo=function(C,j){return q.current.useMemo(C,j)},xt.useReducer=function(C,j,he){return q.current.useReducer(C,j,he)},xt.useRef=function(C){return q.current.useRef(C)},xt.useState=function(C){return q.current.useState(C)},xt.useSyncExternalStore=function(C,j,he){return q.current.useSyncExternalStore(C,j,he)},xt.useTransition=function(){return q.current.useTransition()},xt.version="18.2.0",xt}var zm;function Qd(){return zm||(zm=1,hf.exports=px()),hf.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Gm;function mx(){if(Gm)return Zs;Gm=1;var r=Qd(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),a=Object.prototype.hasOwnProperty,o=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(d,h,p){var v,x={},_=null,y=null;p!==void 0&&(_=""+p),h.key!==void 0&&(_=""+h.key),h.ref!==void 0&&(y=h.ref);for(v in h)a.call(h,v)&&!l.hasOwnProperty(v)&&(x[v]=h[v]);if(d&&d.defaultProps)for(v in h=d.defaultProps,h)x[v]===void 0&&(x[v]=h[v]);return{$$typeof:e,type:d,key:_,ref:y,props:x,_owner:o.current}}return Zs.Fragment=t,Zs.jsx=u,Zs.jsxs=u,Zs}var Hm;function gx(){return Hm||(Hm=1,df.exports=mx()),df.exports}var O=gx(),St=Qd();const $d=jd(St),Vm=dx({__proto__:null,default:$d},[St]);var wl={},pf={exports:{}},jn={},mf={exports:{}},gf={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Wm;function vx(){return Wm||(Wm=1,function(r){function e(X,Y){var C=X.length;X.push(Y);e:for(;0<C;){var j=C-1>>>1,he=X[j];if(0<o(he,Y))X[j]=Y,X[C]=he,C=j;else break e}}function t(X){return X.length===0?null:X[0]}function a(X){if(X.length===0)return null;var Y=X[0],C=X.pop();if(C!==Y){X[0]=C;e:for(var j=0,he=X.length,Oe=he>>>1;j<Oe;){var J=2*(j+1)-1,ve=X[J],xe=J+1,Ne=X[xe];if(0>o(ve,C))xe<he&&0>o(Ne,ve)?(X[j]=Ne,X[xe]=C,j=xe):(X[j]=ve,X[J]=C,j=J);else if(xe<he&&0>o(Ne,C))X[j]=Ne,X[xe]=C,j=xe;else break e}}return Y}function o(X,Y){var C=X.sortIndex-Y.sortIndex;return C!==0?C:X.id-Y.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;r.unstable_now=function(){return l.now()}}else{var u=Date,d=u.now();r.unstable_now=function(){return u.now()-d}}var h=[],p=[],v=1,x=null,_=3,y=!1,M=!1,w=!1,g=typeof setTimeout=="function"?setTimeout:null,S=typeof clearTimeout=="function"?clearTimeout:null,b=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function F(X){for(var Y=t(p);Y!==null;){if(Y.callback===null)a(p);else if(Y.startTime<=X)a(p),Y.sortIndex=Y.expirationTime,e(h,Y);else break;Y=t(p)}}function I(X){if(w=!1,F(X),!M)if(t(h)!==null)M=!0,de(P);else{var Y=t(p);Y!==null&&q(I,Y.startTime-X)}}function P(X,Y){M=!1,w&&(w=!1,S(D),D=-1),y=!0;var C=_;try{for(F(Y),x=t(h);x!==null&&(!(x.expirationTime>Y)||X&&!$());){var j=x.callback;if(typeof j=="function"){x.callback=null,_=x.priorityLevel;var he=j(x.expirationTime<=Y);Y=r.unstable_now(),typeof he=="function"?x.callback=he:x===t(h)&&a(h),F(Y)}else a(h);x=t(h)}if(x!==null)var Oe=!0;else{var J=t(p);J!==null&&q(I,J.startTime-Y),Oe=!1}return Oe}finally{x=null,_=C,y=!1}}var L=!1,A=null,D=-1,Q=5,k=-1;function $(){return!(r.unstable_now()-k<Q)}function ne(){if(A!==null){var X=r.unstable_now();k=X;var Y=!0;try{Y=A(!0,X)}finally{Y?H():(L=!1,A=null)}}else L=!1}var H;if(typeof b=="function")H=function(){b(ne)};else if(typeof MessageChannel<"u"){var se=new MessageChannel,oe=se.port2;se.port1.onmessage=ne,H=function(){oe.postMessage(null)}}else H=function(){g(ne,0)};function de(X){A=X,L||(L=!0,H())}function q(X,Y){D=g(function(){X(r.unstable_now())},Y)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(X){X.callback=null},r.unstable_continueExecution=function(){M||y||(M=!0,de(P))},r.unstable_forceFrameRate=function(X){0>X||125<X?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Q=0<X?Math.floor(1e3/X):5},r.unstable_getCurrentPriorityLevel=function(){return _},r.unstable_getFirstCallbackNode=function(){return t(h)},r.unstable_next=function(X){switch(_){case 1:case 2:case 3:var Y=3;break;default:Y=_}var C=_;_=Y;try{return X()}finally{_=C}},r.unstable_pauseExecution=function(){},r.unstable_requestPaint=function(){},r.unstable_runWithPriority=function(X,Y){switch(X){case 1:case 2:case 3:case 4:case 5:break;default:X=3}var C=_;_=X;try{return Y()}finally{_=C}},r.unstable_scheduleCallback=function(X,Y,C){var j=r.unstable_now();switch(typeof C=="object"&&C!==null?(C=C.delay,C=typeof C=="number"&&0<C?j+C:j):C=j,X){case 1:var he=-1;break;case 2:he=250;break;case 5:he=1073741823;break;case 4:he=1e4;break;default:he=5e3}return he=C+he,X={id:v++,callback:Y,priorityLevel:X,startTime:C,expirationTime:he,sortIndex:-1},C>j?(X.sortIndex=C,e(p,X),t(h)===null&&X===t(p)&&(w?(S(D),D=-1):w=!0,q(I,C-j))):(X.sortIndex=he,e(h,X),M||y||(M=!0,de(P))),X},r.unstable_shouldYield=$,r.unstable_wrapCallback=function(X){var Y=_;return function(){var C=_;_=Y;try{return X.apply(this,arguments)}finally{_=C}}}}(gf)),gf}var Xm;function _x(){return Xm||(Xm=1,mf.exports=vx()),mf.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ym;function xx(){if(Ym)return jn;Ym=1;var r=Qd(),e=_x();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,s=1;s<arguments.length;s++)i+="&args[]="+encodeURIComponent(arguments[s]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var a=new Set,o={};function l(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(o[n]=i,n=0;n<i.length;n++)a.add(i[n])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,v={},x={};function _(n){return h.call(x,n)?!0:h.call(v,n)?!1:p.test(n)?x[n]=!0:(v[n]=!0,!1)}function y(n,i,s,c){if(s!==null&&s.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:s!==null?!s.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function M(n,i,s,c){if(i===null||typeof i>"u"||y(n,i,s,c))return!0;if(c)return!1;if(s!==null)switch(s.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function w(n,i,s,c,f,m,E){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=f,this.mustUseProperty=s,this.propertyName=n,this.type=i,this.sanitizeURL=m,this.removeEmptyString=E}var g={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){g[n]=new w(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];g[i]=new w(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){g[n]=new w(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){g[n]=new w(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){g[n]=new w(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){g[n]=new w(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){g[n]=new w(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){g[n]=new w(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){g[n]=new w(n,5,!1,n.toLowerCase(),null,!1,!1)});var S=/[\-:]([a-z])/g;function b(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(S,b);g[i]=new w(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(S,b);g[i]=new w(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(S,b);g[i]=new w(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){g[n]=new w(n,1,!1,n.toLowerCase(),null,!1,!1)}),g.xlinkHref=new w("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){g[n]=new w(n,1,!1,n.toLowerCase(),null,!0,!0)});function F(n,i,s,c){var f=g.hasOwnProperty(i)?g[i]:null;(f!==null?f.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(M(i,s,f,c)&&(s=null),c||f===null?_(i)&&(s===null?n.removeAttribute(i):n.setAttribute(i,""+s)):f.mustUseProperty?n[f.propertyName]=s===null?f.type===3?!1:"":s:(i=f.attributeName,c=f.attributeNamespace,s===null?n.removeAttribute(i):(f=f.type,s=f===3||f===4&&s===!0?"":""+s,c?n.setAttributeNS(c,i,s):n.setAttribute(i,s))))}var I=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,P=Symbol.for("react.element"),L=Symbol.for("react.portal"),A=Symbol.for("react.fragment"),D=Symbol.for("react.strict_mode"),Q=Symbol.for("react.profiler"),k=Symbol.for("react.provider"),$=Symbol.for("react.context"),ne=Symbol.for("react.forward_ref"),H=Symbol.for("react.suspense"),se=Symbol.for("react.suspense_list"),oe=Symbol.for("react.memo"),de=Symbol.for("react.lazy"),q=Symbol.for("react.offscreen"),X=Symbol.iterator;function Y(n){return n===null||typeof n!="object"?null:(n=X&&n[X]||n["@@iterator"],typeof n=="function"?n:null)}var C=Object.assign,j;function he(n){if(j===void 0)try{throw Error()}catch(s){var i=s.stack.trim().match(/\n( *(at )?)/);j=i&&i[1]||""}return`
`+j+n}var Oe=!1;function J(n,i){if(!n||Oe)return"";Oe=!0;var s=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(le){var c=le}Reflect.construct(n,[],i)}else{try{i.call()}catch(le){c=le}n.call(i.prototype)}else{try{throw Error()}catch(le){c=le}n()}}catch(le){if(le&&c&&typeof le.stack=="string"){for(var f=le.stack.split(`
`),m=c.stack.split(`
`),E=f.length-1,U=m.length-1;1<=E&&0<=U&&f[E]!==m[U];)U--;for(;1<=E&&0<=U;E--,U--)if(f[E]!==m[U]){if(E!==1||U!==1)do if(E--,U--,0>U||f[E]!==m[U]){var G=`
`+f[E].replace(" at new "," at ");return n.displayName&&G.includes("<anonymous>")&&(G=G.replace("<anonymous>",n.displayName)),G}while(1<=E&&0<=U);break}}}finally{Oe=!1,Error.prepareStackTrace=s}return(n=n?n.displayName||n.name:"")?he(n):""}function ve(n){switch(n.tag){case 5:return he(n.type);case 16:return he("Lazy");case 13:return he("Suspense");case 19:return he("SuspenseList");case 0:case 2:case 15:return n=J(n.type,!1),n;case 11:return n=J(n.type.render,!1),n;case 1:return n=J(n.type,!0),n;default:return""}}function xe(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case A:return"Fragment";case L:return"Portal";case Q:return"Profiler";case D:return"StrictMode";case H:return"Suspense";case se:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case $:return(n.displayName||"Context")+".Consumer";case k:return(n._context.displayName||"Context")+".Provider";case ne:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case oe:return i=n.displayName||null,i!==null?i:xe(n.type)||"Memo";case de:i=n._payload,n=n._init;try{return xe(n(i))}catch{}}return null}function Ne(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return xe(i);case 8:return i===D?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function me(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Ke(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Wt(n){var i=Ke(n)?"checked":"value",s=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var f=s.get,m=s.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return f.call(this)},set:function(E){c=""+E,m.call(this,E)}}),Object.defineProperty(n,i,{enumerable:s.enumerable}),{getValue:function(){return c},setValue:function(E){c=""+E},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function tt(n){n._valueTracker||(n._valueTracker=Wt(n))}function _t(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var s=i.getValue(),c="";return n&&(c=Ke(n)?n.checked?"true":"false":n.value),n=c,n!==s?(i.setValue(n),!0):!1}function Ie(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function He(n,i){var s=i.checked;return C({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:s??n._wrapperState.initialChecked})}function Bt(n,i){var s=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;s=me(i.value!=null?i.value:s),n._wrapperState={initialChecked:c,initialValue:s,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function yt(n,i){i=i.checked,i!=null&&F(n,"checked",i,!1)}function tn(n,i){yt(n,i);var s=me(i.value),c=i.type;if(s!=null)c==="number"?(s===0&&n.value===""||n.value!=s)&&(n.value=""+s):n.value!==""+s&&(n.value=""+s);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?ln(n,i.type,s):i.hasOwnProperty("defaultValue")&&ln(n,i.type,me(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function Tt(n,i,s){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,s||i===n.value||(n.value=i),n.defaultValue=i}s=n.name,s!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,s!==""&&(n.name=s)}function ln(n,i,s){(i!=="number"||Ie(n.ownerDocument)!==n)&&(s==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+s&&(n.defaultValue=""+s))}var Mt=Array.isArray;function Kt(n,i,s,c){if(n=n.options,i){i={};for(var f=0;f<s.length;f++)i["$"+s[f]]=!0;for(s=0;s<n.length;s++)f=i.hasOwnProperty("$"+n[s].value),n[s].selected!==f&&(n[s].selected=f),f&&c&&(n[s].defaultSelected=!0)}else{for(s=""+me(s),i=null,f=0;f<n.length;f++){if(n[f].value===s){n[f].selected=!0,c&&(n[f].defaultSelected=!0);return}i!==null||n[f].disabled||(i=n[f])}i!==null&&(i.selected=!0)}}function cn(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return C({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function On(n,i){var s=i.value;if(s==null){if(s=i.children,i=i.defaultValue,s!=null){if(i!=null)throw Error(t(92));if(Mt(s)){if(1<s.length)throw Error(t(93));s=s[0]}i=s}i==null&&(i=""),s=i}n._wrapperState={initialValue:me(s)}}function V(n,i){var s=me(i.value),c=me(i.defaultValue);s!=null&&(s=""+s,s!==n.value&&(n.value=s),i.defaultValue==null&&n.defaultValue!==s&&(n.defaultValue=s)),c!=null&&(n.defaultValue=""+c)}function Bn(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function Gt(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function kt(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?Gt(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Ce,nn=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,s,c,f){MSApp.execUnsafeLocalFunction(function(){return n(i,s,c,f)})}:n}(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Ce=Ce||document.createElement("div"),Ce.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Ce.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function nt(n,i){if(i){var s=n.firstChild;if(s&&s===n.lastChild&&s.nodeType===3){s.nodeValue=i;return}}n.textContent=i}var ot={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},N=["Webkit","ms","Moz","O"];Object.keys(ot).forEach(function(n){N.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),ot[i]=ot[n]})});function T(n,i,s){return i==null||typeof i=="boolean"||i===""?"":s||typeof i!="number"||i===0||ot.hasOwnProperty(n)&&ot[n]?(""+i).trim():i+"px"}function Z(n,i){n=n.style;for(var s in i)if(i.hasOwnProperty(s)){var c=s.indexOf("--")===0,f=T(s,i[s],c);s==="float"&&(s="cssFloat"),c?n.setProperty(s,f):n[s]=f}}var Ae=C({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function pe(n,i){if(i){if(Ae[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function Re(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Pe=null;function ue(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var fe=null,we=null,Ge=null;function B(n){if(n=Os(n)){if(typeof fe!="function")throw Error(t(280));var i=n.stateNode;i&&(i=zo(i),fe(n.stateNode,n.type,i))}}function ce(n){we?Ge?Ge.push(n):Ge=[n]:we=n}function _e(){if(we){var n=we,i=Ge;if(Ge=we=null,B(n),i)for(n=0;n<i.length;n++)B(i[n])}}function Ee(n,i){return n(i)}function Ue(){}var Fe=!1;function rt(n,i,s){if(Fe)return n(i,s);Fe=!0;try{return Ee(n,i,s)}finally{Fe=!1,(we!==null||Ge!==null)&&(Ue(),_e())}}function ge(n,i){var s=n.stateNode;if(s===null)return null;var c=zo(s);if(c===null)return null;s=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(s&&typeof s!="function")throw Error(t(231,i,typeof s));return s}var ft=!1;if(d)try{var Xe={};Object.defineProperty(Xe,"passive",{get:function(){ft=!0}}),window.addEventListener("test",Xe,Xe),window.removeEventListener("test",Xe,Xe)}catch{ft=!1}function Be(n,i,s,c,f,m,E,U,G){var le=Array.prototype.slice.call(arguments,3);try{i.apply(s,le)}catch(ye){this.onError(ye)}}var ct=!1,Xt=null,Cn=!1,xa=null,vs={onError:function(n){ct=!0,Xt=n}};function Uc(n,i,s,c,f,m,E,U,G){ct=!1,Xt=null,Be.apply(vs,arguments)}function So(n,i,s,c,f,m,E,U,G){if(Uc.apply(this,arguments),ct){if(ct){var le=Xt;ct=!1,Xt=null}else throw Error(t(198));Cn||(Cn=!0,xa=le)}}function Di(n){var i=n,s=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(s=i.return),n=i.return;while(n)}return i.tag===3?s:null}function Ni(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function Aa(n){if(Di(n)!==n)throw Error(t(188))}function yo(n){var i=n.alternate;if(!i){if(i=Di(n),i===null)throw Error(t(188));return i!==n?null:n}for(var s=n,c=i;;){var f=s.return;if(f===null)break;var m=f.alternate;if(m===null){if(c=f.return,c!==null){s=c;continue}break}if(f.child===m.child){for(m=f.child;m;){if(m===s)return Aa(f),n;if(m===c)return Aa(f),i;m=m.sibling}throw Error(t(188))}if(s.return!==c.return)s=f,c=m;else{for(var E=!1,U=f.child;U;){if(U===s){E=!0,s=f,c=m;break}if(U===c){E=!0,c=f,s=m;break}U=U.sibling}if(!E){for(U=m.child;U;){if(U===s){E=!0,s=m,c=f;break}if(U===c){E=!0,c=m,s=f;break}U=U.sibling}if(!E)throw Error(t(189))}}if(s.alternate!==c)throw Error(t(190))}if(s.tag!==3)throw Error(t(188));return s.stateNode.current===s?n:i}function _s(n){return n=yo(n),n!==null?jr(n):null}function jr(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=jr(n);if(i!==null)return i;n=n.sibling}return null}var xs=e.unstable_scheduleCallback,As=e.unstable_cancelCallback,Qr=e.unstable_shouldYield,Fc=e.unstable_requestPaint,jt=e.unstable_now,Mo=e.unstable_getCurrentPriorityLevel,Ss=e.unstable_ImmediatePriority,Eo=e.unstable_UserBlockingPriority,Sa=e.unstable_NormalPriority,wo=e.unstable_LowPriority,R=e.unstable_IdlePriority,z=null,ie=null;function ee(n){if(ie&&typeof ie.onCommitFiberRoot=="function")try{ie.onCommitFiberRoot(z,n,void 0,(n.current.flags&128)===128)}catch{}}var K=Math.clz32?Math.clz32:De,Le=Math.log,Ye=Math.LN2;function De(n){return n>>>=0,n===0?32:31-(Le(n)/Ye|0)|0}var ke=64,et=4194304;function it(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function ht(n,i){var s=n.pendingLanes;if(s===0)return 0;var c=0,f=n.suspendedLanes,m=n.pingedLanes,E=s&268435455;if(E!==0){var U=E&~f;U!==0?c=it(U):(m&=E,m!==0&&(c=it(m)))}else E=s&~f,E!==0?c=it(E):m!==0&&(c=it(m));if(c===0)return 0;if(i!==0&&i!==c&&(i&f)===0&&(f=c&-c,m=i&-i,f>=m||f===16&&(m&4194240)!==0))return i;if((c&4)!==0&&(c|=s&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)s=31-K(i),f=1<<s,c|=n[s],i&=~f;return c}function Qe(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function pt(n,i){for(var s=n.suspendedLanes,c=n.pingedLanes,f=n.expirationTimes,m=n.pendingLanes;0<m;){var E=31-K(m),U=1<<E,G=f[E];G===-1?((U&s)===0||(U&c)!==0)&&(f[E]=Qe(U,i)):G<=i&&(n.expiredLanes|=U),m&=~U}}function Ht(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Ft(){var n=ke;return ke<<=1,(ke&4194240)===0&&(ke=64),n}function bt(n){for(var i=[],s=0;31>s;s++)i.push(n);return i}function rn(n,i,s){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-K(i),n[i]=s}function qe(n,i){var s=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<s;){var f=31-K(s),m=1<<f;i[f]=0,c[f]=-1,n[f]=-1,s&=~m}}function pn(n,i){var s=n.entangledLanes|=i;for(n=n.entanglements;s;){var c=31-K(s),f=1<<c;f&i|n[c]&i&&(n[c]|=i),s&=~f}}var Ze=0;function Ii(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var mn,Sr,mi,Ui,At,an=!1,bn=[],wt=null,zt=null,gn=null,yr=new Map,ys=new Map,Mr=[],Iv="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Sh(n,i){switch(n){case"focusin":case"focusout":wt=null;break;case"dragenter":case"dragleave":zt=null;break;case"mouseover":case"mouseout":gn=null;break;case"pointerover":case"pointerout":yr.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":ys.delete(i.pointerId)}}function Ms(n,i,s,c,f,m){return n===null||n.nativeEvent!==m?(n={blockedOn:i,domEventName:s,eventSystemFlags:c,nativeEvent:m,targetContainers:[f]},i!==null&&(i=Os(i),i!==null&&Sr(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,f!==null&&i.indexOf(f)===-1&&i.push(f),n)}function Uv(n,i,s,c,f){switch(i){case"focusin":return wt=Ms(wt,n,i,s,c,f),!0;case"dragenter":return zt=Ms(zt,n,i,s,c,f),!0;case"mouseover":return gn=Ms(gn,n,i,s,c,f),!0;case"pointerover":var m=f.pointerId;return yr.set(m,Ms(yr.get(m)||null,n,i,s,c,f)),!0;case"gotpointercapture":return m=f.pointerId,ys.set(m,Ms(ys.get(m)||null,n,i,s,c,f)),!0}return!1}function yh(n){var i=$r(n.target);if(i!==null){var s=Di(i);if(s!==null){if(i=s.tag,i===13){if(i=Ni(s),i!==null){n.blockedOn=i,At(n.priority,function(){mi(s)});return}}else if(i===3&&s.stateNode.current.memoizedState.isDehydrated){n.blockedOn=s.tag===3?s.stateNode.containerInfo:null;return}}}n.blockedOn=null}function To(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var s=Bc(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(s===null){s=n.nativeEvent;var c=new s.constructor(s.type,s);Pe=c,s.target.dispatchEvent(c),Pe=null}else return i=Os(s),i!==null&&Sr(i),n.blockedOn=s,!1;i.shift()}return!0}function Mh(n,i,s){To(n)&&s.delete(i)}function Fv(){an=!1,wt!==null&&To(wt)&&(wt=null),zt!==null&&To(zt)&&(zt=null),gn!==null&&To(gn)&&(gn=null),yr.forEach(Mh),ys.forEach(Mh)}function Es(n,i){n.blockedOn===i&&(n.blockedOn=null,an||(an=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,Fv)))}function ws(n){function i(f){return Es(f,n)}if(0<bn.length){Es(bn[0],n);for(var s=1;s<bn.length;s++){var c=bn[s];c.blockedOn===n&&(c.blockedOn=null)}}for(wt!==null&&Es(wt,n),zt!==null&&Es(zt,n),gn!==null&&Es(gn,n),yr.forEach(i),ys.forEach(i),s=0;s<Mr.length;s++)c=Mr[s],c.blockedOn===n&&(c.blockedOn=null);for(;0<Mr.length&&(s=Mr[0],s.blockedOn===null);)yh(s),s.blockedOn===null&&Mr.shift()}var ya=I.ReactCurrentBatchConfig,Ro=!0;function Ov(n,i,s,c){var f=Ze,m=ya.transition;ya.transition=null;try{Ze=1,Oc(n,i,s,c)}finally{Ze=f,ya.transition=m}}function Bv(n,i,s,c){var f=Ze,m=ya.transition;ya.transition=null;try{Ze=4,Oc(n,i,s,c)}finally{Ze=f,ya.transition=m}}function Oc(n,i,s,c){if(Ro){var f=Bc(n,i,s,c);if(f===null)tu(n,i,c,Co,s),Sh(n,c);else if(Uv(f,n,i,s,c))c.stopPropagation();else if(Sh(n,c),i&4&&-1<Iv.indexOf(n)){for(;f!==null;){var m=Os(f);if(m!==null&&mn(m),m=Bc(n,i,s,c),m===null&&tu(n,i,c,Co,s),m===f)break;f=m}f!==null&&c.stopPropagation()}else tu(n,i,c,null,s)}}var Co=null;function Bc(n,i,s,c){if(Co=null,n=ue(c),n=$r(n),n!==null)if(i=Di(n),i===null)n=null;else if(s=i.tag,s===13){if(n=Ni(i),n!==null)return n;n=null}else if(s===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return Co=n,null}function Eh(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Mo()){case Ss:return 1;case Eo:return 4;case Sa:case wo:return 16;case R:return 536870912;default:return 16}default:return 16}}var Er=null,kc=null,bo=null;function wh(){if(bo)return bo;var n,i=kc,s=i.length,c,f="value"in Er?Er.value:Er.textContent,m=f.length;for(n=0;n<s&&i[n]===f[n];n++);var E=s-n;for(c=1;c<=E&&i[s-c]===f[m-c];c++);return bo=f.slice(n,1<c?1-c:void 0)}function Po(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function Lo(){return!0}function Th(){return!1}function Jn(n){function i(s,c,f,m,E){this._reactName=s,this._targetInst=f,this.type=c,this.nativeEvent=m,this.target=E,this.currentTarget=null;for(var U in n)n.hasOwnProperty(U)&&(s=n[U],this[U]=s?s(m):m[U]);return this.isDefaultPrevented=(m.defaultPrevented!=null?m.defaultPrevented:m.returnValue===!1)?Lo:Th,this.isPropagationStopped=Th,this}return C(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var s=this.nativeEvent;s&&(s.preventDefault?s.preventDefault():typeof s.returnValue!="unknown"&&(s.returnValue=!1),this.isDefaultPrevented=Lo)},stopPropagation:function(){var s=this.nativeEvent;s&&(s.stopPropagation?s.stopPropagation():typeof s.cancelBubble!="unknown"&&(s.cancelBubble=!0),this.isPropagationStopped=Lo)},persist:function(){},isPersistent:Lo}),i}var Ma={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},zc=Jn(Ma),Ts=C({},Ma,{view:0,detail:0}),kv=Jn(Ts),Gc,Hc,Rs,Do=C({},Ts,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Wc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Rs&&(Rs&&n.type==="mousemove"?(Gc=n.screenX-Rs.screenX,Hc=n.screenY-Rs.screenY):Hc=Gc=0,Rs=n),Gc)},movementY:function(n){return"movementY"in n?n.movementY:Hc}}),Rh=Jn(Do),zv=C({},Do,{dataTransfer:0}),Gv=Jn(zv),Hv=C({},Ts,{relatedTarget:0}),Vc=Jn(Hv),Vv=C({},Ma,{animationName:0,elapsedTime:0,pseudoElement:0}),Wv=Jn(Vv),Xv=C({},Ma,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),Yv=Jn(Xv),qv=C({},Ma,{data:0}),Ch=Jn(qv),jv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Qv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},$v={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Kv(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=$v[n])?!!i[n]:!1}function Wc(){return Kv}var Zv=C({},Ts,{key:function(n){if(n.key){var i=jv[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=Po(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?Qv[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Wc,charCode:function(n){return n.type==="keypress"?Po(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Po(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Jv=Jn(Zv),e_=C({},Do,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),bh=Jn(e_),t_=C({},Ts,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Wc}),n_=Jn(t_),i_=C({},Ma,{propertyName:0,elapsedTime:0,pseudoElement:0}),r_=Jn(i_),a_=C({},Do,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),s_=Jn(a_),o_=[9,13,27,32],Xc=d&&"CompositionEvent"in window,Cs=null;d&&"documentMode"in document&&(Cs=document.documentMode);var l_=d&&"TextEvent"in window&&!Cs,Ph=d&&(!Xc||Cs&&8<Cs&&11>=Cs),Lh=" ",Dh=!1;function Nh(n,i){switch(n){case"keyup":return o_.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ih(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Ea=!1;function c_(n,i){switch(n){case"compositionend":return Ih(i);case"keypress":return i.which!==32?null:(Dh=!0,Lh);case"textInput":return n=i.data,n===Lh&&Dh?null:n;default:return null}}function u_(n,i){if(Ea)return n==="compositionend"||!Xc&&Nh(n,i)?(n=wh(),bo=kc=Er=null,Ea=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Ph&&i.locale!=="ko"?null:i.data;default:return null}}var f_={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Uh(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!f_[n.type]:i==="textarea"}function Fh(n,i,s,c){ce(c),i=Oo(i,"onChange"),0<i.length&&(s=new zc("onChange","change",null,s,c),n.push({event:s,listeners:i}))}var bs=null,Ps=null;function d_(n){ep(n,0)}function No(n){var i=ba(n);if(_t(i))return n}function h_(n,i){if(n==="change")return i}var Oh=!1;if(d){var Yc;if(d){var qc="oninput"in document;if(!qc){var Bh=document.createElement("div");Bh.setAttribute("oninput","return;"),qc=typeof Bh.oninput=="function"}Yc=qc}else Yc=!1;Oh=Yc&&(!document.documentMode||9<document.documentMode)}function kh(){bs&&(bs.detachEvent("onpropertychange",zh),Ps=bs=null)}function zh(n){if(n.propertyName==="value"&&No(Ps)){var i=[];Fh(i,Ps,n,ue(n)),rt(d_,i)}}function p_(n,i,s){n==="focusin"?(kh(),bs=i,Ps=s,bs.attachEvent("onpropertychange",zh)):n==="focusout"&&kh()}function m_(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return No(Ps)}function g_(n,i){if(n==="click")return No(i)}function v_(n,i){if(n==="input"||n==="change")return No(i)}function __(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var gi=typeof Object.is=="function"?Object.is:__;function Ls(n,i){if(gi(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var s=Object.keys(n),c=Object.keys(i);if(s.length!==c.length)return!1;for(c=0;c<s.length;c++){var f=s[c];if(!h.call(i,f)||!gi(n[f],i[f]))return!1}return!0}function Gh(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Hh(n,i){var s=Gh(n);n=0;for(var c;s;){if(s.nodeType===3){if(c=n+s.textContent.length,n<=i&&c>=i)return{node:s,offset:i-n};n=c}e:{for(;s;){if(s.nextSibling){s=s.nextSibling;break e}s=s.parentNode}s=void 0}s=Gh(s)}}function Vh(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?Vh(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function Wh(){for(var n=window,i=Ie();i instanceof n.HTMLIFrameElement;){try{var s=typeof i.contentWindow.location.href=="string"}catch{s=!1}if(s)n=i.contentWindow;else break;i=Ie(n.document)}return i}function jc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function x_(n){var i=Wh(),s=n.focusedElem,c=n.selectionRange;if(i!==s&&s&&s.ownerDocument&&Vh(s.ownerDocument.documentElement,s)){if(c!==null&&jc(s)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in s)s.selectionStart=i,s.selectionEnd=Math.min(n,s.value.length);else if(n=(i=s.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var f=s.textContent.length,m=Math.min(c.start,f);c=c.end===void 0?m:Math.min(c.end,f),!n.extend&&m>c&&(f=c,c=m,m=f),f=Hh(s,m);var E=Hh(s,c);f&&E&&(n.rangeCount!==1||n.anchorNode!==f.node||n.anchorOffset!==f.offset||n.focusNode!==E.node||n.focusOffset!==E.offset)&&(i=i.createRange(),i.setStart(f.node,f.offset),n.removeAllRanges(),m>c?(n.addRange(i),n.extend(E.node,E.offset)):(i.setEnd(E.node,E.offset),n.addRange(i)))}}for(i=[],n=s;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof s.focus=="function"&&s.focus(),s=0;s<i.length;s++)n=i[s],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var A_=d&&"documentMode"in document&&11>=document.documentMode,wa=null,Qc=null,Ds=null,$c=!1;function Xh(n,i,s){var c=s.window===s?s.document:s.nodeType===9?s:s.ownerDocument;$c||wa==null||wa!==Ie(c)||(c=wa,"selectionStart"in c&&jc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),Ds&&Ls(Ds,c)||(Ds=c,c=Oo(Qc,"onSelect"),0<c.length&&(i=new zc("onSelect","select",null,i,s),n.push({event:i,listeners:c}),i.target=wa)))}function Io(n,i){var s={};return s[n.toLowerCase()]=i.toLowerCase(),s["Webkit"+n]="webkit"+i,s["Moz"+n]="moz"+i,s}var Ta={animationend:Io("Animation","AnimationEnd"),animationiteration:Io("Animation","AnimationIteration"),animationstart:Io("Animation","AnimationStart"),transitionend:Io("Transition","TransitionEnd")},Kc={},Yh={};d&&(Yh=document.createElement("div").style,"AnimationEvent"in window||(delete Ta.animationend.animation,delete Ta.animationiteration.animation,delete Ta.animationstart.animation),"TransitionEvent"in window||delete Ta.transitionend.transition);function Uo(n){if(Kc[n])return Kc[n];if(!Ta[n])return n;var i=Ta[n],s;for(s in i)if(i.hasOwnProperty(s)&&s in Yh)return Kc[n]=i[s];return n}var qh=Uo("animationend"),jh=Uo("animationiteration"),Qh=Uo("animationstart"),$h=Uo("transitionend"),Kh=new Map,Zh="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function wr(n,i){Kh.set(n,i),l(i,[n])}for(var Zc=0;Zc<Zh.length;Zc++){var Jc=Zh[Zc],S_=Jc.toLowerCase(),y_=Jc[0].toUpperCase()+Jc.slice(1);wr(S_,"on"+y_)}wr(qh,"onAnimationEnd"),wr(jh,"onAnimationIteration"),wr(Qh,"onAnimationStart"),wr("dblclick","onDoubleClick"),wr("focusin","onFocus"),wr("focusout","onBlur"),wr($h,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ns="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),M_=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ns));function Jh(n,i,s){var c=n.type||"unknown-event";n.currentTarget=s,So(c,i,void 0,n),n.currentTarget=null}function ep(n,i){i=(i&4)!==0;for(var s=0;s<n.length;s++){var c=n[s],f=c.event;c=c.listeners;e:{var m=void 0;if(i)for(var E=c.length-1;0<=E;E--){var U=c[E],G=U.instance,le=U.currentTarget;if(U=U.listener,G!==m&&f.isPropagationStopped())break e;Jh(f,U,le),m=G}else for(E=0;E<c.length;E++){if(U=c[E],G=U.instance,le=U.currentTarget,U=U.listener,G!==m&&f.isPropagationStopped())break e;Jh(f,U,le),m=G}}}if(Cn)throw n=xa,Cn=!1,xa=null,n}function Yt(n,i){var s=i[ou];s===void 0&&(s=i[ou]=new Set);var c=n+"__bubble";s.has(c)||(tp(i,n,2,!1),s.add(c))}function eu(n,i,s){var c=0;i&&(c|=4),tp(s,n,c,i)}var Fo="_reactListening"+Math.random().toString(36).slice(2);function Is(n){if(!n[Fo]){n[Fo]=!0,a.forEach(function(s){s!=="selectionchange"&&(M_.has(s)||eu(s,!1,n),eu(s,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[Fo]||(i[Fo]=!0,eu("selectionchange",!1,i))}}function tp(n,i,s,c){switch(Eh(i)){case 1:var f=Ov;break;case 4:f=Bv;break;default:f=Oc}s=f.bind(null,i,s,n),f=void 0,!ft||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(f=!0),c?f!==void 0?n.addEventListener(i,s,{capture:!0,passive:f}):n.addEventListener(i,s,!0):f!==void 0?n.addEventListener(i,s,{passive:f}):n.addEventListener(i,s,!1)}function tu(n,i,s,c,f){var m=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var E=c.tag;if(E===3||E===4){var U=c.stateNode.containerInfo;if(U===f||U.nodeType===8&&U.parentNode===f)break;if(E===4)for(E=c.return;E!==null;){var G=E.tag;if((G===3||G===4)&&(G=E.stateNode.containerInfo,G===f||G.nodeType===8&&G.parentNode===f))return;E=E.return}for(;U!==null;){if(E=$r(U),E===null)return;if(G=E.tag,G===5||G===6){c=m=E;continue e}U=U.parentNode}}c=c.return}rt(function(){var le=m,ye=ue(s),Me=[];e:{var Se=Kh.get(n);if(Se!==void 0){var Ve=zc,je=n;switch(n){case"keypress":if(Po(s)===0)break e;case"keydown":case"keyup":Ve=Jv;break;case"focusin":je="focus",Ve=Vc;break;case"focusout":je="blur",Ve=Vc;break;case"beforeblur":case"afterblur":Ve=Vc;break;case"click":if(s.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Ve=Rh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Ve=Gv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Ve=n_;break;case qh:case jh:case Qh:Ve=Wv;break;case $h:Ve=r_;break;case"scroll":Ve=kv;break;case"wheel":Ve=s_;break;case"copy":case"cut":case"paste":Ve=Yv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Ve=bh}var $e=(i&4)!==0,un=!$e&&n==="scroll",te=$e?Se!==null?Se+"Capture":null:Se;$e=[];for(var W=le,re;W!==null;){re=W;var Te=re.stateNode;if(re.tag===5&&Te!==null&&(re=Te,te!==null&&(Te=ge(W,te),Te!=null&&$e.push(Us(W,Te,re)))),un)break;W=W.return}0<$e.length&&(Se=new Ve(Se,je,null,s,ye),Me.push({event:Se,listeners:$e}))}}if((i&7)===0){e:{if(Se=n==="mouseover"||n==="pointerover",Ve=n==="mouseout"||n==="pointerout",Se&&s!==Pe&&(je=s.relatedTarget||s.fromElement)&&($r(je)||je[Ki]))break e;if((Ve||Se)&&(Se=ye.window===ye?ye:(Se=ye.ownerDocument)?Se.defaultView||Se.parentWindow:window,Ve?(je=s.relatedTarget||s.toElement,Ve=le,je=je?$r(je):null,je!==null&&(un=Di(je),je!==un||je.tag!==5&&je.tag!==6)&&(je=null)):(Ve=null,je=le),Ve!==je)){if($e=Rh,Te="onMouseLeave",te="onMouseEnter",W="mouse",(n==="pointerout"||n==="pointerover")&&($e=bh,Te="onPointerLeave",te="onPointerEnter",W="pointer"),un=Ve==null?Se:ba(Ve),re=je==null?Se:ba(je),Se=new $e(Te,W+"leave",Ve,s,ye),Se.target=un,Se.relatedTarget=re,Te=null,$r(ye)===le&&($e=new $e(te,W+"enter",je,s,ye),$e.target=re,$e.relatedTarget=un,Te=$e),un=Te,Ve&&je)t:{for($e=Ve,te=je,W=0,re=$e;re;re=Ra(re))W++;for(re=0,Te=te;Te;Te=Ra(Te))re++;for(;0<W-re;)$e=Ra($e),W--;for(;0<re-W;)te=Ra(te),re--;for(;W--;){if($e===te||te!==null&&$e===te.alternate)break t;$e=Ra($e),te=Ra(te)}$e=null}else $e=null;Ve!==null&&np(Me,Se,Ve,$e,!1),je!==null&&un!==null&&np(Me,un,je,$e,!0)}}e:{if(Se=le?ba(le):window,Ve=Se.nodeName&&Se.nodeName.toLowerCase(),Ve==="select"||Ve==="input"&&Se.type==="file")var Je=h_;else if(Uh(Se))if(Oh)Je=v_;else{Je=m_;var at=p_}else(Ve=Se.nodeName)&&Ve.toLowerCase()==="input"&&(Se.type==="checkbox"||Se.type==="radio")&&(Je=g_);if(Je&&(Je=Je(n,le))){Fh(Me,Je,s,ye);break e}at&&at(n,Se,le),n==="focusout"&&(at=Se._wrapperState)&&at.controlled&&Se.type==="number"&&ln(Se,"number",Se.value)}switch(at=le?ba(le):window,n){case"focusin":(Uh(at)||at.contentEditable==="true")&&(wa=at,Qc=le,Ds=null);break;case"focusout":Ds=Qc=wa=null;break;case"mousedown":$c=!0;break;case"contextmenu":case"mouseup":case"dragend":$c=!1,Xh(Me,s,ye);break;case"selectionchange":if(A_)break;case"keydown":case"keyup":Xh(Me,s,ye)}var st;if(Xc)e:{switch(n){case"compositionstart":var lt="onCompositionStart";break e;case"compositionend":lt="onCompositionEnd";break e;case"compositionupdate":lt="onCompositionUpdate";break e}lt=void 0}else Ea?Nh(n,s)&&(lt="onCompositionEnd"):n==="keydown"&&s.keyCode===229&&(lt="onCompositionStart");lt&&(Ph&&s.locale!=="ko"&&(Ea||lt!=="onCompositionStart"?lt==="onCompositionEnd"&&Ea&&(st=wh()):(Er=ye,kc="value"in Er?Er.value:Er.textContent,Ea=!0)),at=Oo(le,lt),0<at.length&&(lt=new Ch(lt,n,null,s,ye),Me.push({event:lt,listeners:at}),st?lt.data=st:(st=Ih(s),st!==null&&(lt.data=st)))),(st=l_?c_(n,s):u_(n,s))&&(le=Oo(le,"onBeforeInput"),0<le.length&&(ye=new Ch("onBeforeInput","beforeinput",null,s,ye),Me.push({event:ye,listeners:le}),ye.data=st))}ep(Me,i)})}function Us(n,i,s){return{instance:n,listener:i,currentTarget:s}}function Oo(n,i){for(var s=i+"Capture",c=[];n!==null;){var f=n,m=f.stateNode;f.tag===5&&m!==null&&(f=m,m=ge(n,s),m!=null&&c.unshift(Us(n,m,f)),m=ge(n,i),m!=null&&c.push(Us(n,m,f))),n=n.return}return c}function Ra(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function np(n,i,s,c,f){for(var m=i._reactName,E=[];s!==null&&s!==c;){var U=s,G=U.alternate,le=U.stateNode;if(G!==null&&G===c)break;U.tag===5&&le!==null&&(U=le,f?(G=ge(s,m),G!=null&&E.unshift(Us(s,G,U))):f||(G=ge(s,m),G!=null&&E.push(Us(s,G,U)))),s=s.return}E.length!==0&&n.push({event:i,listeners:E})}var E_=/\r\n?/g,w_=/\u0000|\uFFFD/g;function ip(n){return(typeof n=="string"?n:""+n).replace(E_,`
`).replace(w_,"")}function Bo(n,i,s){if(i=ip(i),ip(n)!==i&&s)throw Error(t(425))}function ko(){}var nu=null,iu=null;function ru(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var au=typeof setTimeout=="function"?setTimeout:void 0,T_=typeof clearTimeout=="function"?clearTimeout:void 0,rp=typeof Promise=="function"?Promise:void 0,R_=typeof queueMicrotask=="function"?queueMicrotask:typeof rp<"u"?function(n){return rp.resolve(null).then(n).catch(C_)}:au;function C_(n){setTimeout(function(){throw n})}function su(n,i){var s=i,c=0;do{var f=s.nextSibling;if(n.removeChild(s),f&&f.nodeType===8)if(s=f.data,s==="/$"){if(c===0){n.removeChild(f),ws(i);return}c--}else s!=="$"&&s!=="$?"&&s!=="$!"||c++;s=f}while(s);ws(i)}function Tr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function ap(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var s=n.data;if(s==="$"||s==="$!"||s==="$?"){if(i===0)return n;i--}else s==="/$"&&i++}n=n.previousSibling}return null}var Ca=Math.random().toString(36).slice(2),Fi="__reactFiber$"+Ca,Fs="__reactProps$"+Ca,Ki="__reactContainer$"+Ca,ou="__reactEvents$"+Ca,b_="__reactListeners$"+Ca,P_="__reactHandles$"+Ca;function $r(n){var i=n[Fi];if(i)return i;for(var s=n.parentNode;s;){if(i=s[Ki]||s[Fi]){if(s=i.alternate,i.child!==null||s!==null&&s.child!==null)for(n=ap(n);n!==null;){if(s=n[Fi])return s;n=ap(n)}return i}n=s,s=n.parentNode}return null}function Os(n){return n=n[Fi]||n[Ki],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function ba(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function zo(n){return n[Fs]||null}var lu=[],Pa=-1;function Rr(n){return{current:n}}function qt(n){0>Pa||(n.current=lu[Pa],lu[Pa]=null,Pa--)}function Vt(n,i){Pa++,lu[Pa]=n.current,n.current=i}var Cr={},Pn=Rr(Cr),Vn=Rr(!1),Kr=Cr;function La(n,i){var s=n.type.contextTypes;if(!s)return Cr;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var f={},m;for(m in s)f[m]=i[m];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=f),f}function Wn(n){return n=n.childContextTypes,n!=null}function Go(){qt(Vn),qt(Pn)}function sp(n,i,s){if(Pn.current!==Cr)throw Error(t(168));Vt(Pn,i),Vt(Vn,s)}function op(n,i,s){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return s;c=c.getChildContext();for(var f in c)if(!(f in i))throw Error(t(108,Ne(n)||"Unknown",f));return C({},s,c)}function Ho(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Cr,Kr=Pn.current,Vt(Pn,n),Vt(Vn,Vn.current),!0}function lp(n,i,s){var c=n.stateNode;if(!c)throw Error(t(169));s?(n=op(n,i,Kr),c.__reactInternalMemoizedMergedChildContext=n,qt(Vn),qt(Pn),Vt(Pn,n)):qt(Vn),Vt(Vn,s)}var Zi=null,Vo=!1,cu=!1;function cp(n){Zi===null?Zi=[n]:Zi.push(n)}function L_(n){Vo=!0,cp(n)}function br(){if(!cu&&Zi!==null){cu=!0;var n=0,i=Ze;try{var s=Zi;for(Ze=1;n<s.length;n++){var c=s[n];do c=c(!0);while(c!==null)}Zi=null,Vo=!1}catch(f){throw Zi!==null&&(Zi=Zi.slice(n+1)),xs(Ss,br),f}finally{Ze=i,cu=!1}}return null}var Da=[],Na=0,Wo=null,Xo=0,si=[],oi=0,Zr=null,Ji=1,er="";function Jr(n,i){Da[Na++]=Xo,Da[Na++]=Wo,Wo=n,Xo=i}function up(n,i,s){si[oi++]=Ji,si[oi++]=er,si[oi++]=Zr,Zr=n;var c=Ji;n=er;var f=32-K(c)-1;c&=~(1<<f),s+=1;var m=32-K(i)+f;if(30<m){var E=f-f%5;m=(c&(1<<E)-1).toString(32),c>>=E,f-=E,Ji=1<<32-K(i)+f|s<<f|c,er=m+n}else Ji=1<<m|s<<f|c,er=n}function uu(n){n.return!==null&&(Jr(n,1),up(n,1,0))}function fu(n){for(;n===Wo;)Wo=Da[--Na],Da[Na]=null,Xo=Da[--Na],Da[Na]=null;for(;n===Zr;)Zr=si[--oi],si[oi]=null,er=si[--oi],si[oi]=null,Ji=si[--oi],si[oi]=null}var ei=null,ti=null,Qt=!1,vi=null;function fp(n,i){var s=fi(5,null,null,0);s.elementType="DELETED",s.stateNode=i,s.return=n,i=n.deletions,i===null?(n.deletions=[s],n.flags|=16):i.push(s)}function dp(n,i){switch(n.tag){case 5:var s=n.type;return i=i.nodeType!==1||s.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,ei=n,ti=Tr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,ei=n,ti=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(s=Zr!==null?{id:Ji,overflow:er}:null,n.memoizedState={dehydrated:i,treeContext:s,retryLane:1073741824},s=fi(18,null,null,0),s.stateNode=i,s.return=n,n.child=s,ei=n,ti=null,!0):!1;default:return!1}}function du(n){return(n.mode&1)!==0&&(n.flags&128)===0}function hu(n){if(Qt){var i=ti;if(i){var s=i;if(!dp(n,i)){if(du(n))throw Error(t(418));i=Tr(s.nextSibling);var c=ei;i&&dp(n,i)?fp(c,s):(n.flags=n.flags&-4097|2,Qt=!1,ei=n)}}else{if(du(n))throw Error(t(418));n.flags=n.flags&-4097|2,Qt=!1,ei=n}}}function hp(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;ei=n}function Yo(n){if(n!==ei)return!1;if(!Qt)return hp(n),Qt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!ru(n.type,n.memoizedProps)),i&&(i=ti)){if(du(n))throw pp(),Error(t(418));for(;i;)fp(n,i),i=Tr(i.nextSibling)}if(hp(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var s=n.data;if(s==="/$"){if(i===0){ti=Tr(n.nextSibling);break e}i--}else s!=="$"&&s!=="$!"&&s!=="$?"||i++}n=n.nextSibling}ti=null}}else ti=ei?Tr(n.stateNode.nextSibling):null;return!0}function pp(){for(var n=ti;n;)n=Tr(n.nextSibling)}function Ia(){ti=ei=null,Qt=!1}function pu(n){vi===null?vi=[n]:vi.push(n)}var D_=I.ReactCurrentBatchConfig;function _i(n,i){if(n&&n.defaultProps){i=C({},i),n=n.defaultProps;for(var s in n)i[s]===void 0&&(i[s]=n[s]);return i}return i}var qo=Rr(null),jo=null,Ua=null,mu=null;function gu(){mu=Ua=jo=null}function vu(n){var i=qo.current;qt(qo),n._currentValue=i}function _u(n,i,s){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===s)break;n=n.return}}function Fa(n,i){jo=n,mu=Ua=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(Xn=!0),n.firstContext=null)}function li(n){var i=n._currentValue;if(mu!==n)if(n={context:n,memoizedValue:i,next:null},Ua===null){if(jo===null)throw Error(t(308));Ua=n,jo.dependencies={lanes:0,firstContext:n}}else Ua=Ua.next=n;return i}var ea=null;function xu(n){ea===null?ea=[n]:ea.push(n)}function mp(n,i,s,c){var f=i.interleaved;return f===null?(s.next=s,xu(i)):(s.next=f.next,f.next=s),i.interleaved=s,tr(n,c)}function tr(n,i){n.lanes|=i;var s=n.alternate;for(s!==null&&(s.lanes|=i),s=n,n=n.return;n!==null;)n.childLanes|=i,s=n.alternate,s!==null&&(s.childLanes|=i),s=n,n=n.return;return s.tag===3?s.stateNode:null}var Pr=!1;function Au(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function gp(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function nr(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function Lr(n,i,s){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(Rt&2)!==0){var f=c.pending;return f===null?i.next=i:(i.next=f.next,f.next=i),c.pending=i,tr(n,s)}return f=c.interleaved,f===null?(i.next=i,xu(c)):(i.next=f.next,f.next=i),c.interleaved=i,tr(n,s)}function Qo(n,i,s){if(i=i.updateQueue,i!==null&&(i=i.shared,(s&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,s|=c,i.lanes=s,pn(n,s)}}function vp(n,i){var s=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,s===c)){var f=null,m=null;if(s=s.firstBaseUpdate,s!==null){do{var E={eventTime:s.eventTime,lane:s.lane,tag:s.tag,payload:s.payload,callback:s.callback,next:null};m===null?f=m=E:m=m.next=E,s=s.next}while(s!==null);m===null?f=m=i:m=m.next=i}else f=m=i;s={baseState:c.baseState,firstBaseUpdate:f,lastBaseUpdate:m,shared:c.shared,effects:c.effects},n.updateQueue=s;return}n=s.lastBaseUpdate,n===null?s.firstBaseUpdate=i:n.next=i,s.lastBaseUpdate=i}function $o(n,i,s,c){var f=n.updateQueue;Pr=!1;var m=f.firstBaseUpdate,E=f.lastBaseUpdate,U=f.shared.pending;if(U!==null){f.shared.pending=null;var G=U,le=G.next;G.next=null,E===null?m=le:E.next=le,E=G;var ye=n.alternate;ye!==null&&(ye=ye.updateQueue,U=ye.lastBaseUpdate,U!==E&&(U===null?ye.firstBaseUpdate=le:U.next=le,ye.lastBaseUpdate=G))}if(m!==null){var Me=f.baseState;E=0,ye=le=G=null,U=m;do{var Se=U.lane,Ve=U.eventTime;if((c&Se)===Se){ye!==null&&(ye=ye.next={eventTime:Ve,lane:0,tag:U.tag,payload:U.payload,callback:U.callback,next:null});e:{var je=n,$e=U;switch(Se=i,Ve=s,$e.tag){case 1:if(je=$e.payload,typeof je=="function"){Me=je.call(Ve,Me,Se);break e}Me=je;break e;case 3:je.flags=je.flags&-65537|128;case 0:if(je=$e.payload,Se=typeof je=="function"?je.call(Ve,Me,Se):je,Se==null)break e;Me=C({},Me,Se);break e;case 2:Pr=!0}}U.callback!==null&&U.lane!==0&&(n.flags|=64,Se=f.effects,Se===null?f.effects=[U]:Se.push(U))}else Ve={eventTime:Ve,lane:Se,tag:U.tag,payload:U.payload,callback:U.callback,next:null},ye===null?(le=ye=Ve,G=Me):ye=ye.next=Ve,E|=Se;if(U=U.next,U===null){if(U=f.shared.pending,U===null)break;Se=U,U=Se.next,Se.next=null,f.lastBaseUpdate=Se,f.shared.pending=null}}while(!0);if(ye===null&&(G=Me),f.baseState=G,f.firstBaseUpdate=le,f.lastBaseUpdate=ye,i=f.shared.interleaved,i!==null){f=i;do E|=f.lane,f=f.next;while(f!==i)}else m===null&&(f.shared.lanes=0);ia|=E,n.lanes=E,n.memoizedState=Me}}function _p(n,i,s){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],f=c.callback;if(f!==null){if(c.callback=null,c=s,typeof f!="function")throw Error(t(191,f));f.call(c)}}}var xp=new r.Component().refs;function Su(n,i,s,c){i=n.memoizedState,s=s(c,i),s=s==null?i:C({},i,s),n.memoizedState=s,n.lanes===0&&(n.updateQueue.baseState=s)}var Ko={isMounted:function(n){return(n=n._reactInternals)?Di(n)===n:!1},enqueueSetState:function(n,i,s){n=n._reactInternals;var c=zn(),f=Ur(n),m=nr(c,f);m.payload=i,s!=null&&(m.callback=s),i=Lr(n,m,f),i!==null&&(Si(i,n,f,c),Qo(i,n,f))},enqueueReplaceState:function(n,i,s){n=n._reactInternals;var c=zn(),f=Ur(n),m=nr(c,f);m.tag=1,m.payload=i,s!=null&&(m.callback=s),i=Lr(n,m,f),i!==null&&(Si(i,n,f,c),Qo(i,n,f))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var s=zn(),c=Ur(n),f=nr(s,c);f.tag=2,i!=null&&(f.callback=i),i=Lr(n,f,c),i!==null&&(Si(i,n,c,s),Qo(i,n,c))}};function Ap(n,i,s,c,f,m,E){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,m,E):i.prototype&&i.prototype.isPureReactComponent?!Ls(s,c)||!Ls(f,m):!0}function Sp(n,i,s){var c=!1,f=Cr,m=i.contextType;return typeof m=="object"&&m!==null?m=li(m):(f=Wn(i)?Kr:Pn.current,c=i.contextTypes,m=(c=c!=null)?La(n,f):Cr),i=new i(s,m),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Ko,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=f,n.__reactInternalMemoizedMaskedChildContext=m),i}function yp(n,i,s,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(s,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(s,c),i.state!==n&&Ko.enqueueReplaceState(i,i.state,null)}function yu(n,i,s,c){var f=n.stateNode;f.props=s,f.state=n.memoizedState,f.refs=xp,Au(n);var m=i.contextType;typeof m=="object"&&m!==null?f.context=li(m):(m=Wn(i)?Kr:Pn.current,f.context=La(n,m)),f.state=n.memoizedState,m=i.getDerivedStateFromProps,typeof m=="function"&&(Su(n,i,m,s),f.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(i=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),i!==f.state&&Ko.enqueueReplaceState(f,f.state,null),$o(n,s,f,c),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308)}function Bs(n,i,s){if(n=s.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(s._owner){if(s=s._owner,s){if(s.tag!==1)throw Error(t(309));var c=s.stateNode}if(!c)throw Error(t(147,n));var f=c,m=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===m?i.ref:(i=function(E){var U=f.refs;U===xp&&(U=f.refs={}),E===null?delete U[m]:U[m]=E},i._stringRef=m,i)}if(typeof n!="string")throw Error(t(284));if(!s._owner)throw Error(t(290,n))}return n}function Zo(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function Mp(n){var i=n._init;return i(n._payload)}function Ep(n){function i(te,W){if(n){var re=te.deletions;re===null?(te.deletions=[W],te.flags|=16):re.push(W)}}function s(te,W){if(!n)return null;for(;W!==null;)i(te,W),W=W.sibling;return null}function c(te,W){for(te=new Map;W!==null;)W.key!==null?te.set(W.key,W):te.set(W.index,W),W=W.sibling;return te}function f(te,W){return te=Or(te,W),te.index=0,te.sibling=null,te}function m(te,W,re){return te.index=re,n?(re=te.alternate,re!==null?(re=re.index,re<W?(te.flags|=2,W):re):(te.flags|=2,W)):(te.flags|=1048576,W)}function E(te){return n&&te.alternate===null&&(te.flags|=2),te}function U(te,W,re,Te){return W===null||W.tag!==6?(W=sf(re,te.mode,Te),W.return=te,W):(W=f(W,re),W.return=te,W)}function G(te,W,re,Te){var Je=re.type;return Je===A?ye(te,W,re.props.children,Te,re.key):W!==null&&(W.elementType===Je||typeof Je=="object"&&Je!==null&&Je.$$typeof===de&&Mp(Je)===W.type)?(Te=f(W,re.props),Te.ref=Bs(te,W,re),Te.return=te,Te):(Te=vl(re.type,re.key,re.props,null,te.mode,Te),Te.ref=Bs(te,W,re),Te.return=te,Te)}function le(te,W,re,Te){return W===null||W.tag!==4||W.stateNode.containerInfo!==re.containerInfo||W.stateNode.implementation!==re.implementation?(W=of(re,te.mode,Te),W.return=te,W):(W=f(W,re.children||[]),W.return=te,W)}function ye(te,W,re,Te,Je){return W===null||W.tag!==7?(W=oa(re,te.mode,Te,Je),W.return=te,W):(W=f(W,re),W.return=te,W)}function Me(te,W,re){if(typeof W=="string"&&W!==""||typeof W=="number")return W=sf(""+W,te.mode,re),W.return=te,W;if(typeof W=="object"&&W!==null){switch(W.$$typeof){case P:return re=vl(W.type,W.key,W.props,null,te.mode,re),re.ref=Bs(te,null,W),re.return=te,re;case L:return W=of(W,te.mode,re),W.return=te,W;case de:var Te=W._init;return Me(te,Te(W._payload),re)}if(Mt(W)||Y(W))return W=oa(W,te.mode,re,null),W.return=te,W;Zo(te,W)}return null}function Se(te,W,re,Te){var Je=W!==null?W.key:null;if(typeof re=="string"&&re!==""||typeof re=="number")return Je!==null?null:U(te,W,""+re,Te);if(typeof re=="object"&&re!==null){switch(re.$$typeof){case P:return re.key===Je?G(te,W,re,Te):null;case L:return re.key===Je?le(te,W,re,Te):null;case de:return Je=re._init,Se(te,W,Je(re._payload),Te)}if(Mt(re)||Y(re))return Je!==null?null:ye(te,W,re,Te,null);Zo(te,re)}return null}function Ve(te,W,re,Te,Je){if(typeof Te=="string"&&Te!==""||typeof Te=="number")return te=te.get(re)||null,U(W,te,""+Te,Je);if(typeof Te=="object"&&Te!==null){switch(Te.$$typeof){case P:return te=te.get(Te.key===null?re:Te.key)||null,G(W,te,Te,Je);case L:return te=te.get(Te.key===null?re:Te.key)||null,le(W,te,Te,Je);case de:var at=Te._init;return Ve(te,W,re,at(Te._payload),Je)}if(Mt(Te)||Y(Te))return te=te.get(re)||null,ye(W,te,Te,Je,null);Zo(W,Te)}return null}function je(te,W,re,Te){for(var Je=null,at=null,st=W,lt=W=0,Mn=null;st!==null&&lt<re.length;lt++){st.index>lt?(Mn=st,st=null):Mn=st.sibling;var Ct=Se(te,st,re[lt],Te);if(Ct===null){st===null&&(st=Mn);break}n&&st&&Ct.alternate===null&&i(te,st),W=m(Ct,W,lt),at===null?Je=Ct:at.sibling=Ct,at=Ct,st=Mn}if(lt===re.length)return s(te,st),Qt&&Jr(te,lt),Je;if(st===null){for(;lt<re.length;lt++)st=Me(te,re[lt],Te),st!==null&&(W=m(st,W,lt),at===null?Je=st:at.sibling=st,at=st);return Qt&&Jr(te,lt),Je}for(st=c(te,st);lt<re.length;lt++)Mn=Ve(st,te,lt,re[lt],Te),Mn!==null&&(n&&Mn.alternate!==null&&st.delete(Mn.key===null?lt:Mn.key),W=m(Mn,W,lt),at===null?Je=Mn:at.sibling=Mn,at=Mn);return n&&st.forEach(function(Br){return i(te,Br)}),Qt&&Jr(te,lt),Je}function $e(te,W,re,Te){var Je=Y(re);if(typeof Je!="function")throw Error(t(150));if(re=Je.call(re),re==null)throw Error(t(151));for(var at=Je=null,st=W,lt=W=0,Mn=null,Ct=re.next();st!==null&&!Ct.done;lt++,Ct=re.next()){st.index>lt?(Mn=st,st=null):Mn=st.sibling;var Br=Se(te,st,Ct.value,Te);if(Br===null){st===null&&(st=Mn);break}n&&st&&Br.alternate===null&&i(te,st),W=m(Br,W,lt),at===null?Je=Br:at.sibling=Br,at=Br,st=Mn}if(Ct.done)return s(te,st),Qt&&Jr(te,lt),Je;if(st===null){for(;!Ct.done;lt++,Ct=re.next())Ct=Me(te,Ct.value,Te),Ct!==null&&(W=m(Ct,W,lt),at===null?Je=Ct:at.sibling=Ct,at=Ct);return Qt&&Jr(te,lt),Je}for(st=c(te,st);!Ct.done;lt++,Ct=re.next())Ct=Ve(st,te,lt,Ct.value,Te),Ct!==null&&(n&&Ct.alternate!==null&&st.delete(Ct.key===null?lt:Ct.key),W=m(Ct,W,lt),at===null?Je=Ct:at.sibling=Ct,at=Ct);return n&&st.forEach(function(fx){return i(te,fx)}),Qt&&Jr(te,lt),Je}function un(te,W,re,Te){if(typeof re=="object"&&re!==null&&re.type===A&&re.key===null&&(re=re.props.children),typeof re=="object"&&re!==null){switch(re.$$typeof){case P:e:{for(var Je=re.key,at=W;at!==null;){if(at.key===Je){if(Je=re.type,Je===A){if(at.tag===7){s(te,at.sibling),W=f(at,re.props.children),W.return=te,te=W;break e}}else if(at.elementType===Je||typeof Je=="object"&&Je!==null&&Je.$$typeof===de&&Mp(Je)===at.type){s(te,at.sibling),W=f(at,re.props),W.ref=Bs(te,at,re),W.return=te,te=W;break e}s(te,at);break}else i(te,at);at=at.sibling}re.type===A?(W=oa(re.props.children,te.mode,Te,re.key),W.return=te,te=W):(Te=vl(re.type,re.key,re.props,null,te.mode,Te),Te.ref=Bs(te,W,re),Te.return=te,te=Te)}return E(te);case L:e:{for(at=re.key;W!==null;){if(W.key===at)if(W.tag===4&&W.stateNode.containerInfo===re.containerInfo&&W.stateNode.implementation===re.implementation){s(te,W.sibling),W=f(W,re.children||[]),W.return=te,te=W;break e}else{s(te,W);break}else i(te,W);W=W.sibling}W=of(re,te.mode,Te),W.return=te,te=W}return E(te);case de:return at=re._init,un(te,W,at(re._payload),Te)}if(Mt(re))return je(te,W,re,Te);if(Y(re))return $e(te,W,re,Te);Zo(te,re)}return typeof re=="string"&&re!==""||typeof re=="number"?(re=""+re,W!==null&&W.tag===6?(s(te,W.sibling),W=f(W,re),W.return=te,te=W):(s(te,W),W=sf(re,te.mode,Te),W.return=te,te=W),E(te)):s(te,W)}return un}var Oa=Ep(!0),wp=Ep(!1),ks={},Oi=Rr(ks),zs=Rr(ks),Gs=Rr(ks);function ta(n){if(n===ks)throw Error(t(174));return n}function Mu(n,i){switch(Vt(Gs,i),Vt(zs,n),Vt(Oi,ks),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:kt(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=kt(i,n)}qt(Oi),Vt(Oi,i)}function Ba(){qt(Oi),qt(zs),qt(Gs)}function Tp(n){ta(Gs.current);var i=ta(Oi.current),s=kt(i,n.type);i!==s&&(Vt(zs,n),Vt(Oi,s))}function Eu(n){zs.current===n&&(qt(Oi),qt(zs))}var Zt=Rr(0);function Jo(n){for(var i=n;i!==null;){if(i.tag===13){var s=i.memoizedState;if(s!==null&&(s=s.dehydrated,s===null||s.data==="$?"||s.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var wu=[];function Tu(){for(var n=0;n<wu.length;n++)wu[n]._workInProgressVersionPrimary=null;wu.length=0}var el=I.ReactCurrentDispatcher,Ru=I.ReactCurrentBatchConfig,na=0,Jt=null,vn=null,Sn=null,tl=!1,Hs=!1,Vs=0,N_=0;function Ln(){throw Error(t(321))}function Cu(n,i){if(i===null)return!1;for(var s=0;s<i.length&&s<n.length;s++)if(!gi(n[s],i[s]))return!1;return!0}function bu(n,i,s,c,f,m){if(na=m,Jt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,el.current=n===null||n.memoizedState===null?O_:B_,n=s(c,f),Hs){m=0;do{if(Hs=!1,Vs=0,25<=m)throw Error(t(301));m+=1,Sn=vn=null,i.updateQueue=null,el.current=k_,n=s(c,f)}while(Hs)}if(el.current=rl,i=vn!==null&&vn.next!==null,na=0,Sn=vn=Jt=null,tl=!1,i)throw Error(t(300));return n}function Pu(){var n=Vs!==0;return Vs=0,n}function Bi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Sn===null?Jt.memoizedState=Sn=n:Sn=Sn.next=n,Sn}function ci(){if(vn===null){var n=Jt.alternate;n=n!==null?n.memoizedState:null}else n=vn.next;var i=Sn===null?Jt.memoizedState:Sn.next;if(i!==null)Sn=i,vn=n;else{if(n===null)throw Error(t(310));vn=n,n={memoizedState:vn.memoizedState,baseState:vn.baseState,baseQueue:vn.baseQueue,queue:vn.queue,next:null},Sn===null?Jt.memoizedState=Sn=n:Sn=Sn.next=n}return Sn}function Ws(n,i){return typeof i=="function"?i(n):i}function Lu(n){var i=ci(),s=i.queue;if(s===null)throw Error(t(311));s.lastRenderedReducer=n;var c=vn,f=c.baseQueue,m=s.pending;if(m!==null){if(f!==null){var E=f.next;f.next=m.next,m.next=E}c.baseQueue=f=m,s.pending=null}if(f!==null){m=f.next,c=c.baseState;var U=E=null,G=null,le=m;do{var ye=le.lane;if((na&ye)===ye)G!==null&&(G=G.next={lane:0,action:le.action,hasEagerState:le.hasEagerState,eagerState:le.eagerState,next:null}),c=le.hasEagerState?le.eagerState:n(c,le.action);else{var Me={lane:ye,action:le.action,hasEagerState:le.hasEagerState,eagerState:le.eagerState,next:null};G===null?(U=G=Me,E=c):G=G.next=Me,Jt.lanes|=ye,ia|=ye}le=le.next}while(le!==null&&le!==m);G===null?E=c:G.next=U,gi(c,i.memoizedState)||(Xn=!0),i.memoizedState=c,i.baseState=E,i.baseQueue=G,s.lastRenderedState=c}if(n=s.interleaved,n!==null){f=n;do m=f.lane,Jt.lanes|=m,ia|=m,f=f.next;while(f!==n)}else f===null&&(s.lanes=0);return[i.memoizedState,s.dispatch]}function Du(n){var i=ci(),s=i.queue;if(s===null)throw Error(t(311));s.lastRenderedReducer=n;var c=s.dispatch,f=s.pending,m=i.memoizedState;if(f!==null){s.pending=null;var E=f=f.next;do m=n(m,E.action),E=E.next;while(E!==f);gi(m,i.memoizedState)||(Xn=!0),i.memoizedState=m,i.baseQueue===null&&(i.baseState=m),s.lastRenderedState=m}return[m,c]}function Rp(){}function Cp(n,i){var s=Jt,c=ci(),f=i(),m=!gi(c.memoizedState,f);if(m&&(c.memoizedState=f,Xn=!0),c=c.queue,Nu(Lp.bind(null,s,c,n),[n]),c.getSnapshot!==i||m||Sn!==null&&Sn.memoizedState.tag&1){if(s.flags|=2048,Xs(9,Pp.bind(null,s,c,f,i),void 0,null),yn===null)throw Error(t(349));(na&30)!==0||bp(s,i,f)}return f}function bp(n,i,s){n.flags|=16384,n={getSnapshot:i,value:s},i=Jt.updateQueue,i===null?(i={lastEffect:null,stores:null},Jt.updateQueue=i,i.stores=[n]):(s=i.stores,s===null?i.stores=[n]:s.push(n))}function Pp(n,i,s,c){i.value=s,i.getSnapshot=c,Dp(i)&&Np(n)}function Lp(n,i,s){return s(function(){Dp(i)&&Np(n)})}function Dp(n){var i=n.getSnapshot;n=n.value;try{var s=i();return!gi(n,s)}catch{return!0}}function Np(n){var i=tr(n,1);i!==null&&Si(i,n,1,-1)}function Ip(n){var i=Bi();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ws,lastRenderedState:n},i.queue=n,n=n.dispatch=F_.bind(null,Jt,n),[i.memoizedState,n]}function Xs(n,i,s,c){return n={tag:n,create:i,destroy:s,deps:c,next:null},i=Jt.updateQueue,i===null?(i={lastEffect:null,stores:null},Jt.updateQueue=i,i.lastEffect=n.next=n):(s=i.lastEffect,s===null?i.lastEffect=n.next=n:(c=s.next,s.next=n,n.next=c,i.lastEffect=n)),n}function Up(){return ci().memoizedState}function nl(n,i,s,c){var f=Bi();Jt.flags|=n,f.memoizedState=Xs(1|i,s,void 0,c===void 0?null:c)}function il(n,i,s,c){var f=ci();c=c===void 0?null:c;var m=void 0;if(vn!==null){var E=vn.memoizedState;if(m=E.destroy,c!==null&&Cu(c,E.deps)){f.memoizedState=Xs(i,s,m,c);return}}Jt.flags|=n,f.memoizedState=Xs(1|i,s,m,c)}function Fp(n,i){return nl(8390656,8,n,i)}function Nu(n,i){return il(2048,8,n,i)}function Op(n,i){return il(4,2,n,i)}function Bp(n,i){return il(4,4,n,i)}function kp(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function zp(n,i,s){return s=s!=null?s.concat([n]):null,il(4,4,kp.bind(null,i,n),s)}function Iu(){}function Gp(n,i){var s=ci();i=i===void 0?null:i;var c=s.memoizedState;return c!==null&&i!==null&&Cu(i,c[1])?c[0]:(s.memoizedState=[n,i],n)}function Hp(n,i){var s=ci();i=i===void 0?null:i;var c=s.memoizedState;return c!==null&&i!==null&&Cu(i,c[1])?c[0]:(n=n(),s.memoizedState=[n,i],n)}function Vp(n,i,s){return(na&21)===0?(n.baseState&&(n.baseState=!1,Xn=!0),n.memoizedState=s):(gi(s,i)||(s=Ft(),Jt.lanes|=s,ia|=s,n.baseState=!0),i)}function I_(n,i){var s=Ze;Ze=s!==0&&4>s?s:4,n(!0);var c=Ru.transition;Ru.transition={};try{n(!1),i()}finally{Ze=s,Ru.transition=c}}function Wp(){return ci().memoizedState}function U_(n,i,s){var c=Ur(n);if(s={lane:c,action:s,hasEagerState:!1,eagerState:null,next:null},Xp(n))Yp(i,s);else if(s=mp(n,i,s,c),s!==null){var f=zn();Si(s,n,c,f),qp(s,i,c)}}function F_(n,i,s){var c=Ur(n),f={lane:c,action:s,hasEagerState:!1,eagerState:null,next:null};if(Xp(n))Yp(i,f);else{var m=n.alternate;if(n.lanes===0&&(m===null||m.lanes===0)&&(m=i.lastRenderedReducer,m!==null))try{var E=i.lastRenderedState,U=m(E,s);if(f.hasEagerState=!0,f.eagerState=U,gi(U,E)){var G=i.interleaved;G===null?(f.next=f,xu(i)):(f.next=G.next,G.next=f),i.interleaved=f;return}}catch{}finally{}s=mp(n,i,f,c),s!==null&&(f=zn(),Si(s,n,c,f),qp(s,i,c))}}function Xp(n){var i=n.alternate;return n===Jt||i!==null&&i===Jt}function Yp(n,i){Hs=tl=!0;var s=n.pending;s===null?i.next=i:(i.next=s.next,s.next=i),n.pending=i}function qp(n,i,s){if((s&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,s|=c,i.lanes=s,pn(n,s)}}var rl={readContext:li,useCallback:Ln,useContext:Ln,useEffect:Ln,useImperativeHandle:Ln,useInsertionEffect:Ln,useLayoutEffect:Ln,useMemo:Ln,useReducer:Ln,useRef:Ln,useState:Ln,useDebugValue:Ln,useDeferredValue:Ln,useTransition:Ln,useMutableSource:Ln,useSyncExternalStore:Ln,useId:Ln,unstable_isNewReconciler:!1},O_={readContext:li,useCallback:function(n,i){return Bi().memoizedState=[n,i===void 0?null:i],n},useContext:li,useEffect:Fp,useImperativeHandle:function(n,i,s){return s=s!=null?s.concat([n]):null,nl(4194308,4,kp.bind(null,i,n),s)},useLayoutEffect:function(n,i){return nl(4194308,4,n,i)},useInsertionEffect:function(n,i){return nl(4,2,n,i)},useMemo:function(n,i){var s=Bi();return i=i===void 0?null:i,n=n(),s.memoizedState=[n,i],n},useReducer:function(n,i,s){var c=Bi();return i=s!==void 0?s(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=U_.bind(null,Jt,n),[c.memoizedState,n]},useRef:function(n){var i=Bi();return n={current:n},i.memoizedState=n},useState:Ip,useDebugValue:Iu,useDeferredValue:function(n){return Bi().memoizedState=n},useTransition:function(){var n=Ip(!1),i=n[0];return n=I_.bind(null,n[1]),Bi().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,s){var c=Jt,f=Bi();if(Qt){if(s===void 0)throw Error(t(407));s=s()}else{if(s=i(),yn===null)throw Error(t(349));(na&30)!==0||bp(c,i,s)}f.memoizedState=s;var m={value:s,getSnapshot:i};return f.queue=m,Fp(Lp.bind(null,c,m,n),[n]),c.flags|=2048,Xs(9,Pp.bind(null,c,m,s,i),void 0,null),s},useId:function(){var n=Bi(),i=yn.identifierPrefix;if(Qt){var s=er,c=Ji;s=(c&~(1<<32-K(c)-1)).toString(32)+s,i=":"+i+"R"+s,s=Vs++,0<s&&(i+="H"+s.toString(32)),i+=":"}else s=N_++,i=":"+i+"r"+s.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},B_={readContext:li,useCallback:Gp,useContext:li,useEffect:Nu,useImperativeHandle:zp,useInsertionEffect:Op,useLayoutEffect:Bp,useMemo:Hp,useReducer:Lu,useRef:Up,useState:function(){return Lu(Ws)},useDebugValue:Iu,useDeferredValue:function(n){var i=ci();return Vp(i,vn.memoizedState,n)},useTransition:function(){var n=Lu(Ws)[0],i=ci().memoizedState;return[n,i]},useMutableSource:Rp,useSyncExternalStore:Cp,useId:Wp,unstable_isNewReconciler:!1},k_={readContext:li,useCallback:Gp,useContext:li,useEffect:Nu,useImperativeHandle:zp,useInsertionEffect:Op,useLayoutEffect:Bp,useMemo:Hp,useReducer:Du,useRef:Up,useState:function(){return Du(Ws)},useDebugValue:Iu,useDeferredValue:function(n){var i=ci();return vn===null?i.memoizedState=n:Vp(i,vn.memoizedState,n)},useTransition:function(){var n=Du(Ws)[0],i=ci().memoizedState;return[n,i]},useMutableSource:Rp,useSyncExternalStore:Cp,useId:Wp,unstable_isNewReconciler:!1};function ka(n,i){try{var s="",c=i;do s+=ve(c),c=c.return;while(c);var f=s}catch(m){f=`
Error generating stack: `+m.message+`
`+m.stack}return{value:n,source:i,stack:f,digest:null}}function Uu(n,i,s){return{value:n,source:null,stack:s??null,digest:i??null}}function Fu(n,i){try{console.error(i.value)}catch(s){setTimeout(function(){throw s})}}var z_=typeof WeakMap=="function"?WeakMap:Map;function jp(n,i,s){s=nr(-1,s),s.tag=3,s.payload={element:null};var c=i.value;return s.callback=function(){fl||(fl=!0,Ku=c),Fu(n,i)},s}function Qp(n,i,s){s=nr(-1,s),s.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var f=i.value;s.payload=function(){return c(f)},s.callback=function(){Fu(n,i)}}var m=n.stateNode;return m!==null&&typeof m.componentDidCatch=="function"&&(s.callback=function(){Fu(n,i),typeof c!="function"&&(Nr===null?Nr=new Set([this]):Nr.add(this));var E=i.stack;this.componentDidCatch(i.value,{componentStack:E!==null?E:""})}),s}function $p(n,i,s){var c=n.pingCache;if(c===null){c=n.pingCache=new z_;var f=new Set;c.set(i,f)}else f=c.get(i),f===void 0&&(f=new Set,c.set(i,f));f.has(s)||(f.add(s),n=ex.bind(null,n,i,s),i.then(n,n))}function Kp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function Zp(n,i,s,c,f){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,s.flags|=131072,s.flags&=-52805,s.tag===1&&(s.alternate===null?s.tag=17:(i=nr(-1,1),i.tag=2,Lr(s,i,1))),s.lanes|=1),n):(n.flags|=65536,n.lanes=f,n)}var G_=I.ReactCurrentOwner,Xn=!1;function kn(n,i,s,c){i.child=n===null?wp(i,null,s,c):Oa(i,n.child,s,c)}function Jp(n,i,s,c,f){s=s.render;var m=i.ref;return Fa(i,f),c=bu(n,i,s,c,m,f),s=Pu(),n!==null&&!Xn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~f,ir(n,i,f)):(Qt&&s&&uu(i),i.flags|=1,kn(n,i,c,f),i.child)}function em(n,i,s,c,f){if(n===null){var m=s.type;return typeof m=="function"&&!af(m)&&m.defaultProps===void 0&&s.compare===null&&s.defaultProps===void 0?(i.tag=15,i.type=m,tm(n,i,m,c,f)):(n=vl(s.type,null,c,i,i.mode,f),n.ref=i.ref,n.return=i,i.child=n)}if(m=n.child,(n.lanes&f)===0){var E=m.memoizedProps;if(s=s.compare,s=s!==null?s:Ls,s(E,c)&&n.ref===i.ref)return ir(n,i,f)}return i.flags|=1,n=Or(m,c),n.ref=i.ref,n.return=i,i.child=n}function tm(n,i,s,c,f){if(n!==null){var m=n.memoizedProps;if(Ls(m,c)&&n.ref===i.ref)if(Xn=!1,i.pendingProps=c=m,(n.lanes&f)!==0)(n.flags&131072)!==0&&(Xn=!0);else return i.lanes=n.lanes,ir(n,i,f)}return Ou(n,i,s,c,f)}function nm(n,i,s){var c=i.pendingProps,f=c.children,m=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Vt(Ga,ni),ni|=s;else{if((s&1073741824)===0)return n=m!==null?m.baseLanes|s:s,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Vt(Ga,ni),ni|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=m!==null?m.baseLanes:s,Vt(Ga,ni),ni|=c}else m!==null?(c=m.baseLanes|s,i.memoizedState=null):c=s,Vt(Ga,ni),ni|=c;return kn(n,i,f,s),i.child}function im(n,i){var s=i.ref;(n===null&&s!==null||n!==null&&n.ref!==s)&&(i.flags|=512,i.flags|=2097152)}function Ou(n,i,s,c,f){var m=Wn(s)?Kr:Pn.current;return m=La(i,m),Fa(i,f),s=bu(n,i,s,c,m,f),c=Pu(),n!==null&&!Xn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~f,ir(n,i,f)):(Qt&&c&&uu(i),i.flags|=1,kn(n,i,s,f),i.child)}function rm(n,i,s,c,f){if(Wn(s)){var m=!0;Ho(i)}else m=!1;if(Fa(i,f),i.stateNode===null)sl(n,i),Sp(i,s,c),yu(i,s,c,f),c=!0;else if(n===null){var E=i.stateNode,U=i.memoizedProps;E.props=U;var G=E.context,le=s.contextType;typeof le=="object"&&le!==null?le=li(le):(le=Wn(s)?Kr:Pn.current,le=La(i,le));var ye=s.getDerivedStateFromProps,Me=typeof ye=="function"||typeof E.getSnapshotBeforeUpdate=="function";Me||typeof E.UNSAFE_componentWillReceiveProps!="function"&&typeof E.componentWillReceiveProps!="function"||(U!==c||G!==le)&&yp(i,E,c,le),Pr=!1;var Se=i.memoizedState;E.state=Se,$o(i,c,E,f),G=i.memoizedState,U!==c||Se!==G||Vn.current||Pr?(typeof ye=="function"&&(Su(i,s,ye,c),G=i.memoizedState),(U=Pr||Ap(i,s,U,c,Se,G,le))?(Me||typeof E.UNSAFE_componentWillMount!="function"&&typeof E.componentWillMount!="function"||(typeof E.componentWillMount=="function"&&E.componentWillMount(),typeof E.UNSAFE_componentWillMount=="function"&&E.UNSAFE_componentWillMount()),typeof E.componentDidMount=="function"&&(i.flags|=4194308)):(typeof E.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=G),E.props=c,E.state=G,E.context=le,c=U):(typeof E.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{E=i.stateNode,gp(n,i),U=i.memoizedProps,le=i.type===i.elementType?U:_i(i.type,U),E.props=le,Me=i.pendingProps,Se=E.context,G=s.contextType,typeof G=="object"&&G!==null?G=li(G):(G=Wn(s)?Kr:Pn.current,G=La(i,G));var Ve=s.getDerivedStateFromProps;(ye=typeof Ve=="function"||typeof E.getSnapshotBeforeUpdate=="function")||typeof E.UNSAFE_componentWillReceiveProps!="function"&&typeof E.componentWillReceiveProps!="function"||(U!==Me||Se!==G)&&yp(i,E,c,G),Pr=!1,Se=i.memoizedState,E.state=Se,$o(i,c,E,f);var je=i.memoizedState;U!==Me||Se!==je||Vn.current||Pr?(typeof Ve=="function"&&(Su(i,s,Ve,c),je=i.memoizedState),(le=Pr||Ap(i,s,le,c,Se,je,G)||!1)?(ye||typeof E.UNSAFE_componentWillUpdate!="function"&&typeof E.componentWillUpdate!="function"||(typeof E.componentWillUpdate=="function"&&E.componentWillUpdate(c,je,G),typeof E.UNSAFE_componentWillUpdate=="function"&&E.UNSAFE_componentWillUpdate(c,je,G)),typeof E.componentDidUpdate=="function"&&(i.flags|=4),typeof E.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof E.componentDidUpdate!="function"||U===n.memoizedProps&&Se===n.memoizedState||(i.flags|=4),typeof E.getSnapshotBeforeUpdate!="function"||U===n.memoizedProps&&Se===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=je),E.props=c,E.state=je,E.context=G,c=le):(typeof E.componentDidUpdate!="function"||U===n.memoizedProps&&Se===n.memoizedState||(i.flags|=4),typeof E.getSnapshotBeforeUpdate!="function"||U===n.memoizedProps&&Se===n.memoizedState||(i.flags|=1024),c=!1)}return Bu(n,i,s,c,m,f)}function Bu(n,i,s,c,f,m){im(n,i);var E=(i.flags&128)!==0;if(!c&&!E)return f&&lp(i,s,!1),ir(n,i,m);c=i.stateNode,G_.current=i;var U=E&&typeof s.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&E?(i.child=Oa(i,n.child,null,m),i.child=Oa(i,null,U,m)):kn(n,i,U,m),i.memoizedState=c.state,f&&lp(i,s,!0),i.child}function am(n){var i=n.stateNode;i.pendingContext?sp(n,i.pendingContext,i.pendingContext!==i.context):i.context&&sp(n,i.context,!1),Mu(n,i.containerInfo)}function sm(n,i,s,c,f){return Ia(),pu(f),i.flags|=256,kn(n,i,s,c),i.child}var ku={dehydrated:null,treeContext:null,retryLane:0};function zu(n){return{baseLanes:n,cachePool:null,transitions:null}}function om(n,i,s){var c=i.pendingProps,f=Zt.current,m=!1,E=(i.flags&128)!==0,U;if((U=E)||(U=n!==null&&n.memoizedState===null?!1:(f&2)!==0),U?(m=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(f|=1),Vt(Zt,f&1),n===null)return hu(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(E=c.children,n=c.fallback,m?(c=i.mode,m=i.child,E={mode:"hidden",children:E},(c&1)===0&&m!==null?(m.childLanes=0,m.pendingProps=E):m=_l(E,c,0,null),n=oa(n,c,s,null),m.return=i,n.return=i,m.sibling=n,i.child=m,i.child.memoizedState=zu(s),i.memoizedState=ku,n):Gu(i,E));if(f=n.memoizedState,f!==null&&(U=f.dehydrated,U!==null))return H_(n,i,E,c,U,f,s);if(m){m=c.fallback,E=i.mode,f=n.child,U=f.sibling;var G={mode:"hidden",children:c.children};return(E&1)===0&&i.child!==f?(c=i.child,c.childLanes=0,c.pendingProps=G,i.deletions=null):(c=Or(f,G),c.subtreeFlags=f.subtreeFlags&14680064),U!==null?m=Or(U,m):(m=oa(m,E,s,null),m.flags|=2),m.return=i,c.return=i,c.sibling=m,i.child=c,c=m,m=i.child,E=n.child.memoizedState,E=E===null?zu(s):{baseLanes:E.baseLanes|s,cachePool:null,transitions:E.transitions},m.memoizedState=E,m.childLanes=n.childLanes&~s,i.memoizedState=ku,c}return m=n.child,n=m.sibling,c=Or(m,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=s),c.return=i,c.sibling=null,n!==null&&(s=i.deletions,s===null?(i.deletions=[n],i.flags|=16):s.push(n)),i.child=c,i.memoizedState=null,c}function Gu(n,i){return i=_l({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function al(n,i,s,c){return c!==null&&pu(c),Oa(i,n.child,null,s),n=Gu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function H_(n,i,s,c,f,m,E){if(s)return i.flags&256?(i.flags&=-257,c=Uu(Error(t(422))),al(n,i,E,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(m=c.fallback,f=i.mode,c=_l({mode:"visible",children:c.children},f,0,null),m=oa(m,f,E,null),m.flags|=2,c.return=i,m.return=i,c.sibling=m,i.child=c,(i.mode&1)!==0&&Oa(i,n.child,null,E),i.child.memoizedState=zu(E),i.memoizedState=ku,m);if((i.mode&1)===0)return al(n,i,E,null);if(f.data==="$!"){if(c=f.nextSibling&&f.nextSibling.dataset,c)var U=c.dgst;return c=U,m=Error(t(419)),c=Uu(m,c,void 0),al(n,i,E,c)}if(U=(E&n.childLanes)!==0,Xn||U){if(c=yn,c!==null){switch(E&-E){case 4:f=2;break;case 16:f=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:f=32;break;case 536870912:f=268435456;break;default:f=0}f=(f&(c.suspendedLanes|E))!==0?0:f,f!==0&&f!==m.retryLane&&(m.retryLane=f,tr(n,f),Si(c,n,f,-1))}return rf(),c=Uu(Error(t(421))),al(n,i,E,c)}return f.data==="$?"?(i.flags|=128,i.child=n.child,i=tx.bind(null,n),f._reactRetry=i,null):(n=m.treeContext,ti=Tr(f.nextSibling),ei=i,Qt=!0,vi=null,n!==null&&(si[oi++]=Ji,si[oi++]=er,si[oi++]=Zr,Ji=n.id,er=n.overflow,Zr=i),i=Gu(i,c.children),i.flags|=4096,i)}function lm(n,i,s){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),_u(n.return,i,s)}function Hu(n,i,s,c,f){var m=n.memoizedState;m===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:s,tailMode:f}:(m.isBackwards=i,m.rendering=null,m.renderingStartTime=0,m.last=c,m.tail=s,m.tailMode=f)}function cm(n,i,s){var c=i.pendingProps,f=c.revealOrder,m=c.tail;if(kn(n,i,c.children,s),c=Zt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&lm(n,s,i);else if(n.tag===19)lm(n,s,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(Vt(Zt,c),(i.mode&1)===0)i.memoizedState=null;else switch(f){case"forwards":for(s=i.child,f=null;s!==null;)n=s.alternate,n!==null&&Jo(n)===null&&(f=s),s=s.sibling;s=f,s===null?(f=i.child,i.child=null):(f=s.sibling,s.sibling=null),Hu(i,!1,f,s,m);break;case"backwards":for(s=null,f=i.child,i.child=null;f!==null;){if(n=f.alternate,n!==null&&Jo(n)===null){i.child=f;break}n=f.sibling,f.sibling=s,s=f,f=n}Hu(i,!0,s,null,m);break;case"together":Hu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function sl(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function ir(n,i,s){if(n!==null&&(i.dependencies=n.dependencies),ia|=i.lanes,(s&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,s=Or(n,n.pendingProps),i.child=s,s.return=i;n.sibling!==null;)n=n.sibling,s=s.sibling=Or(n,n.pendingProps),s.return=i;s.sibling=null}return i.child}function V_(n,i,s){switch(i.tag){case 3:am(i),Ia();break;case 5:Tp(i);break;case 1:Wn(i.type)&&Ho(i);break;case 4:Mu(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,f=i.memoizedProps.value;Vt(qo,c._currentValue),c._currentValue=f;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(Vt(Zt,Zt.current&1),i.flags|=128,null):(s&i.child.childLanes)!==0?om(n,i,s):(Vt(Zt,Zt.current&1),n=ir(n,i,s),n!==null?n.sibling:null);Vt(Zt,Zt.current&1);break;case 19:if(c=(s&i.childLanes)!==0,(n.flags&128)!==0){if(c)return cm(n,i,s);i.flags|=128}if(f=i.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),Vt(Zt,Zt.current),c)break;return null;case 22:case 23:return i.lanes=0,nm(n,i,s)}return ir(n,i,s)}var um,Vu,fm,dm;um=function(n,i){for(var s=i.child;s!==null;){if(s.tag===5||s.tag===6)n.appendChild(s.stateNode);else if(s.tag!==4&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===i)break;for(;s.sibling===null;){if(s.return===null||s.return===i)return;s=s.return}s.sibling.return=s.return,s=s.sibling}},Vu=function(){},fm=function(n,i,s,c){var f=n.memoizedProps;if(f!==c){n=i.stateNode,ta(Oi.current);var m=null;switch(s){case"input":f=He(n,f),c=He(n,c),m=[];break;case"select":f=C({},f,{value:void 0}),c=C({},c,{value:void 0}),m=[];break;case"textarea":f=cn(n,f),c=cn(n,c),m=[];break;default:typeof f.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=ko)}pe(s,c);var E;s=null;for(le in f)if(!c.hasOwnProperty(le)&&f.hasOwnProperty(le)&&f[le]!=null)if(le==="style"){var U=f[le];for(E in U)U.hasOwnProperty(E)&&(s||(s={}),s[E]="")}else le!=="dangerouslySetInnerHTML"&&le!=="children"&&le!=="suppressContentEditableWarning"&&le!=="suppressHydrationWarning"&&le!=="autoFocus"&&(o.hasOwnProperty(le)?m||(m=[]):(m=m||[]).push(le,null));for(le in c){var G=c[le];if(U=f?.[le],c.hasOwnProperty(le)&&G!==U&&(G!=null||U!=null))if(le==="style")if(U){for(E in U)!U.hasOwnProperty(E)||G&&G.hasOwnProperty(E)||(s||(s={}),s[E]="");for(E in G)G.hasOwnProperty(E)&&U[E]!==G[E]&&(s||(s={}),s[E]=G[E])}else s||(m||(m=[]),m.push(le,s)),s=G;else le==="dangerouslySetInnerHTML"?(G=G?G.__html:void 0,U=U?U.__html:void 0,G!=null&&U!==G&&(m=m||[]).push(le,G)):le==="children"?typeof G!="string"&&typeof G!="number"||(m=m||[]).push(le,""+G):le!=="suppressContentEditableWarning"&&le!=="suppressHydrationWarning"&&(o.hasOwnProperty(le)?(G!=null&&le==="onScroll"&&Yt("scroll",n),m||U===G||(m=[])):(m=m||[]).push(le,G))}s&&(m=m||[]).push("style",s);var le=m;(i.updateQueue=le)&&(i.flags|=4)}},dm=function(n,i,s,c){s!==c&&(i.flags|=4)};function Ys(n,i){if(!Qt)switch(n.tailMode){case"hidden":i=n.tail;for(var s=null;i!==null;)i.alternate!==null&&(s=i),i=i.sibling;s===null?n.tail=null:s.sibling=null;break;case"collapsed":s=n.tail;for(var c=null;s!==null;)s.alternate!==null&&(c=s),s=s.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function Dn(n){var i=n.alternate!==null&&n.alternate.child===n.child,s=0,c=0;if(i)for(var f=n.child;f!==null;)s|=f.lanes|f.childLanes,c|=f.subtreeFlags&14680064,c|=f.flags&14680064,f.return=n,f=f.sibling;else for(f=n.child;f!==null;)s|=f.lanes|f.childLanes,c|=f.subtreeFlags,c|=f.flags,f.return=n,f=f.sibling;return n.subtreeFlags|=c,n.childLanes=s,i}function W_(n,i,s){var c=i.pendingProps;switch(fu(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Dn(i),null;case 1:return Wn(i.type)&&Go(),Dn(i),null;case 3:return c=i.stateNode,Ba(),qt(Vn),qt(Pn),Tu(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(Yo(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,vi!==null&&(ef(vi),vi=null))),Vu(n,i),Dn(i),null;case 5:Eu(i);var f=ta(Gs.current);if(s=i.type,n!==null&&i.stateNode!=null)fm(n,i,s,c,f),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return Dn(i),null}if(n=ta(Oi.current),Yo(i)){c=i.stateNode,s=i.type;var m=i.memoizedProps;switch(c[Fi]=i,c[Fs]=m,n=(i.mode&1)!==0,s){case"dialog":Yt("cancel",c),Yt("close",c);break;case"iframe":case"object":case"embed":Yt("load",c);break;case"video":case"audio":for(f=0;f<Ns.length;f++)Yt(Ns[f],c);break;case"source":Yt("error",c);break;case"img":case"image":case"link":Yt("error",c),Yt("load",c);break;case"details":Yt("toggle",c);break;case"input":Bt(c,m),Yt("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!m.multiple},Yt("invalid",c);break;case"textarea":On(c,m),Yt("invalid",c)}pe(s,m),f=null;for(var E in m)if(m.hasOwnProperty(E)){var U=m[E];E==="children"?typeof U=="string"?c.textContent!==U&&(m.suppressHydrationWarning!==!0&&Bo(c.textContent,U,n),f=["children",U]):typeof U=="number"&&c.textContent!==""+U&&(m.suppressHydrationWarning!==!0&&Bo(c.textContent,U,n),f=["children",""+U]):o.hasOwnProperty(E)&&U!=null&&E==="onScroll"&&Yt("scroll",c)}switch(s){case"input":tt(c),Tt(c,m,!0);break;case"textarea":tt(c),Bn(c);break;case"select":case"option":break;default:typeof m.onClick=="function"&&(c.onclick=ko)}c=f,i.updateQueue=c,c!==null&&(i.flags|=4)}else{E=f.nodeType===9?f:f.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Gt(s)),n==="http://www.w3.org/1999/xhtml"?s==="script"?(n=E.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=E.createElement(s,{is:c.is}):(n=E.createElement(s),s==="select"&&(E=n,c.multiple?E.multiple=!0:c.size&&(E.size=c.size))):n=E.createElementNS(n,s),n[Fi]=i,n[Fs]=c,um(n,i,!1,!1),i.stateNode=n;e:{switch(E=Re(s,c),s){case"dialog":Yt("cancel",n),Yt("close",n),f=c;break;case"iframe":case"object":case"embed":Yt("load",n),f=c;break;case"video":case"audio":for(f=0;f<Ns.length;f++)Yt(Ns[f],n);f=c;break;case"source":Yt("error",n),f=c;break;case"img":case"image":case"link":Yt("error",n),Yt("load",n),f=c;break;case"details":Yt("toggle",n),f=c;break;case"input":Bt(n,c),f=He(n,c),Yt("invalid",n);break;case"option":f=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},f=C({},c,{value:void 0}),Yt("invalid",n);break;case"textarea":On(n,c),f=cn(n,c),Yt("invalid",n);break;default:f=c}pe(s,f),U=f;for(m in U)if(U.hasOwnProperty(m)){var G=U[m];m==="style"?Z(n,G):m==="dangerouslySetInnerHTML"?(G=G?G.__html:void 0,G!=null&&nn(n,G)):m==="children"?typeof G=="string"?(s!=="textarea"||G!=="")&&nt(n,G):typeof G=="number"&&nt(n,""+G):m!=="suppressContentEditableWarning"&&m!=="suppressHydrationWarning"&&m!=="autoFocus"&&(o.hasOwnProperty(m)?G!=null&&m==="onScroll"&&Yt("scroll",n):G!=null&&F(n,m,G,E))}switch(s){case"input":tt(n),Tt(n,c,!1);break;case"textarea":tt(n),Bn(n);break;case"option":c.value!=null&&n.setAttribute("value",""+me(c.value));break;case"select":n.multiple=!!c.multiple,m=c.value,m!=null?Kt(n,!!c.multiple,m,!1):c.defaultValue!=null&&Kt(n,!!c.multiple,c.defaultValue,!0);break;default:typeof f.onClick=="function"&&(n.onclick=ko)}switch(s){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return Dn(i),null;case 6:if(n&&i.stateNode!=null)dm(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(s=ta(Gs.current),ta(Oi.current),Yo(i)){if(c=i.stateNode,s=i.memoizedProps,c[Fi]=i,(m=c.nodeValue!==s)&&(n=ei,n!==null))switch(n.tag){case 3:Bo(c.nodeValue,s,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Bo(c.nodeValue,s,(n.mode&1)!==0)}m&&(i.flags|=4)}else c=(s.nodeType===9?s:s.ownerDocument).createTextNode(c),c[Fi]=i,i.stateNode=c}return Dn(i),null;case 13:if(qt(Zt),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Qt&&ti!==null&&(i.mode&1)!==0&&(i.flags&128)===0)pp(),Ia(),i.flags|=98560,m=!1;else if(m=Yo(i),c!==null&&c.dehydrated!==null){if(n===null){if(!m)throw Error(t(318));if(m=i.memoizedState,m=m!==null?m.dehydrated:null,!m)throw Error(t(317));m[Fi]=i}else Ia(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Dn(i),m=!1}else vi!==null&&(ef(vi),vi=null),m=!0;if(!m)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=s,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(Zt.current&1)!==0?_n===0&&(_n=3):rf())),i.updateQueue!==null&&(i.flags|=4),Dn(i),null);case 4:return Ba(),Vu(n,i),n===null&&Is(i.stateNode.containerInfo),Dn(i),null;case 10:return vu(i.type._context),Dn(i),null;case 17:return Wn(i.type)&&Go(),Dn(i),null;case 19:if(qt(Zt),m=i.memoizedState,m===null)return Dn(i),null;if(c=(i.flags&128)!==0,E=m.rendering,E===null)if(c)Ys(m,!1);else{if(_n!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(E=Jo(n),E!==null){for(i.flags|=128,Ys(m,!1),c=E.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=s,s=i.child;s!==null;)m=s,n=c,m.flags&=14680066,E=m.alternate,E===null?(m.childLanes=0,m.lanes=n,m.child=null,m.subtreeFlags=0,m.memoizedProps=null,m.memoizedState=null,m.updateQueue=null,m.dependencies=null,m.stateNode=null):(m.childLanes=E.childLanes,m.lanes=E.lanes,m.child=E.child,m.subtreeFlags=0,m.deletions=null,m.memoizedProps=E.memoizedProps,m.memoizedState=E.memoizedState,m.updateQueue=E.updateQueue,m.type=E.type,n=E.dependencies,m.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),s=s.sibling;return Vt(Zt,Zt.current&1|2),i.child}n=n.sibling}m.tail!==null&&jt()>Ha&&(i.flags|=128,c=!0,Ys(m,!1),i.lanes=4194304)}else{if(!c)if(n=Jo(E),n!==null){if(i.flags|=128,c=!0,s=n.updateQueue,s!==null&&(i.updateQueue=s,i.flags|=4),Ys(m,!0),m.tail===null&&m.tailMode==="hidden"&&!E.alternate&&!Qt)return Dn(i),null}else 2*jt()-m.renderingStartTime>Ha&&s!==1073741824&&(i.flags|=128,c=!0,Ys(m,!1),i.lanes=4194304);m.isBackwards?(E.sibling=i.child,i.child=E):(s=m.last,s!==null?s.sibling=E:i.child=E,m.last=E)}return m.tail!==null?(i=m.tail,m.rendering=i,m.tail=i.sibling,m.renderingStartTime=jt(),i.sibling=null,s=Zt.current,Vt(Zt,c?s&1|2:s&1),i):(Dn(i),null);case 22:case 23:return nf(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(ni&1073741824)!==0&&(Dn(i),i.subtreeFlags&6&&(i.flags|=8192)):Dn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function X_(n,i){switch(fu(i),i.tag){case 1:return Wn(i.type)&&Go(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Ba(),qt(Vn),qt(Pn),Tu(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return Eu(i),null;case 13:if(qt(Zt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));Ia()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return qt(Zt),null;case 4:return Ba(),null;case 10:return vu(i.type._context),null;case 22:case 23:return nf(),null;case 24:return null;default:return null}}var ol=!1,Nn=!1,Y_=typeof WeakSet=="function"?WeakSet:Set,We=null;function za(n,i){var s=n.ref;if(s!==null)if(typeof s=="function")try{s(null)}catch(c){sn(n,i,c)}else s.current=null}function Wu(n,i,s){try{s()}catch(c){sn(n,i,c)}}var hm=!1;function q_(n,i){if(nu=Ro,n=Wh(),jc(n)){if("selectionStart"in n)var s={start:n.selectionStart,end:n.selectionEnd};else e:{s=(s=n.ownerDocument)&&s.defaultView||window;var c=s.getSelection&&s.getSelection();if(c&&c.rangeCount!==0){s=c.anchorNode;var f=c.anchorOffset,m=c.focusNode;c=c.focusOffset;try{s.nodeType,m.nodeType}catch{s=null;break e}var E=0,U=-1,G=-1,le=0,ye=0,Me=n,Se=null;t:for(;;){for(var Ve;Me!==s||f!==0&&Me.nodeType!==3||(U=E+f),Me!==m||c!==0&&Me.nodeType!==3||(G=E+c),Me.nodeType===3&&(E+=Me.nodeValue.length),(Ve=Me.firstChild)!==null;)Se=Me,Me=Ve;for(;;){if(Me===n)break t;if(Se===s&&++le===f&&(U=E),Se===m&&++ye===c&&(G=E),(Ve=Me.nextSibling)!==null)break;Me=Se,Se=Me.parentNode}Me=Ve}s=U===-1||G===-1?null:{start:U,end:G}}else s=null}s=s||{start:0,end:0}}else s=null;for(iu={focusedElem:n,selectionRange:s},Ro=!1,We=i;We!==null;)if(i=We,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,We=n;else for(;We!==null;){i=We;try{var je=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(je!==null){var $e=je.memoizedProps,un=je.memoizedState,te=i.stateNode,W=te.getSnapshotBeforeUpdate(i.elementType===i.type?$e:_i(i.type,$e),un);te.__reactInternalSnapshotBeforeUpdate=W}break;case 3:var re=i.stateNode.containerInfo;re.nodeType===1?re.textContent="":re.nodeType===9&&re.documentElement&&re.removeChild(re.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Te){sn(i,i.return,Te)}if(n=i.sibling,n!==null){n.return=i.return,We=n;break}We=i.return}return je=hm,hm=!1,je}function qs(n,i,s){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var f=c=c.next;do{if((f.tag&n)===n){var m=f.destroy;f.destroy=void 0,m!==void 0&&Wu(i,s,m)}f=f.next}while(f!==c)}}function ll(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var s=i=i.next;do{if((s.tag&n)===n){var c=s.create;s.destroy=c()}s=s.next}while(s!==i)}}function Xu(n){var i=n.ref;if(i!==null){var s=n.stateNode;switch(n.tag){case 5:n=s;break;default:n=s}typeof i=="function"?i(n):i.current=n}}function pm(n){var i=n.alternate;i!==null&&(n.alternate=null,pm(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Fi],delete i[Fs],delete i[ou],delete i[b_],delete i[P_])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function mm(n){return n.tag===5||n.tag===3||n.tag===4}function gm(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||mm(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Yu(n,i,s){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?s.nodeType===8?s.parentNode.insertBefore(n,i):s.insertBefore(n,i):(s.nodeType===8?(i=s.parentNode,i.insertBefore(n,s)):(i=s,i.appendChild(n)),s=s._reactRootContainer,s!=null||i.onclick!==null||(i.onclick=ko));else if(c!==4&&(n=n.child,n!==null))for(Yu(n,i,s),n=n.sibling;n!==null;)Yu(n,i,s),n=n.sibling}function qu(n,i,s){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?s.insertBefore(n,i):s.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(qu(n,i,s),n=n.sibling;n!==null;)qu(n,i,s),n=n.sibling}var wn=null,xi=!1;function Dr(n,i,s){for(s=s.child;s!==null;)vm(n,i,s),s=s.sibling}function vm(n,i,s){if(ie&&typeof ie.onCommitFiberUnmount=="function")try{ie.onCommitFiberUnmount(z,s)}catch{}switch(s.tag){case 5:Nn||za(s,i);case 6:var c=wn,f=xi;wn=null,Dr(n,i,s),wn=c,xi=f,wn!==null&&(xi?(n=wn,s=s.stateNode,n.nodeType===8?n.parentNode.removeChild(s):n.removeChild(s)):wn.removeChild(s.stateNode));break;case 18:wn!==null&&(xi?(n=wn,s=s.stateNode,n.nodeType===8?su(n.parentNode,s):n.nodeType===1&&su(n,s),ws(n)):su(wn,s.stateNode));break;case 4:c=wn,f=xi,wn=s.stateNode.containerInfo,xi=!0,Dr(n,i,s),wn=c,xi=f;break;case 0:case 11:case 14:case 15:if(!Nn&&(c=s.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){f=c=c.next;do{var m=f,E=m.destroy;m=m.tag,E!==void 0&&((m&2)!==0||(m&4)!==0)&&Wu(s,i,E),f=f.next}while(f!==c)}Dr(n,i,s);break;case 1:if(!Nn&&(za(s,i),c=s.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=s.memoizedProps,c.state=s.memoizedState,c.componentWillUnmount()}catch(U){sn(s,i,U)}Dr(n,i,s);break;case 21:Dr(n,i,s);break;case 22:s.mode&1?(Nn=(c=Nn)||s.memoizedState!==null,Dr(n,i,s),Nn=c):Dr(n,i,s);break;default:Dr(n,i,s)}}function _m(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var s=n.stateNode;s===null&&(s=n.stateNode=new Y_),i.forEach(function(c){var f=nx.bind(null,n,c);s.has(c)||(s.add(c),c.then(f,f))})}}function Ai(n,i){var s=i.deletions;if(s!==null)for(var c=0;c<s.length;c++){var f=s[c];try{var m=n,E=i,U=E;e:for(;U!==null;){switch(U.tag){case 5:wn=U.stateNode,xi=!1;break e;case 3:wn=U.stateNode.containerInfo,xi=!0;break e;case 4:wn=U.stateNode.containerInfo,xi=!0;break e}U=U.return}if(wn===null)throw Error(t(160));vm(m,E,f),wn=null,xi=!1;var G=f.alternate;G!==null&&(G.return=null),f.return=null}catch(le){sn(f,i,le)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)xm(i,n),i=i.sibling}function xm(n,i){var s=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Ai(i,n),ki(n),c&4){try{qs(3,n,n.return),ll(3,n)}catch($e){sn(n,n.return,$e)}try{qs(5,n,n.return)}catch($e){sn(n,n.return,$e)}}break;case 1:Ai(i,n),ki(n),c&512&&s!==null&&za(s,s.return);break;case 5:if(Ai(i,n),ki(n),c&512&&s!==null&&za(s,s.return),n.flags&32){var f=n.stateNode;try{nt(f,"")}catch($e){sn(n,n.return,$e)}}if(c&4&&(f=n.stateNode,f!=null)){var m=n.memoizedProps,E=s!==null?s.memoizedProps:m,U=n.type,G=n.updateQueue;if(n.updateQueue=null,G!==null)try{U==="input"&&m.type==="radio"&&m.name!=null&&yt(f,m),Re(U,E);var le=Re(U,m);for(E=0;E<G.length;E+=2){var ye=G[E],Me=G[E+1];ye==="style"?Z(f,Me):ye==="dangerouslySetInnerHTML"?nn(f,Me):ye==="children"?nt(f,Me):F(f,ye,Me,le)}switch(U){case"input":tn(f,m);break;case"textarea":V(f,m);break;case"select":var Se=f._wrapperState.wasMultiple;f._wrapperState.wasMultiple=!!m.multiple;var Ve=m.value;Ve!=null?Kt(f,!!m.multiple,Ve,!1):Se!==!!m.multiple&&(m.defaultValue!=null?Kt(f,!!m.multiple,m.defaultValue,!0):Kt(f,!!m.multiple,m.multiple?[]:"",!1))}f[Fs]=m}catch($e){sn(n,n.return,$e)}}break;case 6:if(Ai(i,n),ki(n),c&4){if(n.stateNode===null)throw Error(t(162));f=n.stateNode,m=n.memoizedProps;try{f.nodeValue=m}catch($e){sn(n,n.return,$e)}}break;case 3:if(Ai(i,n),ki(n),c&4&&s!==null&&s.memoizedState.isDehydrated)try{ws(i.containerInfo)}catch($e){sn(n,n.return,$e)}break;case 4:Ai(i,n),ki(n);break;case 13:Ai(i,n),ki(n),f=n.child,f.flags&8192&&(m=f.memoizedState!==null,f.stateNode.isHidden=m,!m||f.alternate!==null&&f.alternate.memoizedState!==null||($u=jt())),c&4&&_m(n);break;case 22:if(ye=s!==null&&s.memoizedState!==null,n.mode&1?(Nn=(le=Nn)||ye,Ai(i,n),Nn=le):Ai(i,n),ki(n),c&8192){if(le=n.memoizedState!==null,(n.stateNode.isHidden=le)&&!ye&&(n.mode&1)!==0)for(We=n,ye=n.child;ye!==null;){for(Me=We=ye;We!==null;){switch(Se=We,Ve=Se.child,Se.tag){case 0:case 11:case 14:case 15:qs(4,Se,Se.return);break;case 1:za(Se,Se.return);var je=Se.stateNode;if(typeof je.componentWillUnmount=="function"){c=Se,s=Se.return;try{i=c,je.props=i.memoizedProps,je.state=i.memoizedState,je.componentWillUnmount()}catch($e){sn(c,s,$e)}}break;case 5:za(Se,Se.return);break;case 22:if(Se.memoizedState!==null){ym(Me);continue}}Ve!==null?(Ve.return=Se,We=Ve):ym(Me)}ye=ye.sibling}e:for(ye=null,Me=n;;){if(Me.tag===5){if(ye===null){ye=Me;try{f=Me.stateNode,le?(m=f.style,typeof m.setProperty=="function"?m.setProperty("display","none","important"):m.display="none"):(U=Me.stateNode,G=Me.memoizedProps.style,E=G!=null&&G.hasOwnProperty("display")?G.display:null,U.style.display=T("display",E))}catch($e){sn(n,n.return,$e)}}}else if(Me.tag===6){if(ye===null)try{Me.stateNode.nodeValue=le?"":Me.memoizedProps}catch($e){sn(n,n.return,$e)}}else if((Me.tag!==22&&Me.tag!==23||Me.memoizedState===null||Me===n)&&Me.child!==null){Me.child.return=Me,Me=Me.child;continue}if(Me===n)break e;for(;Me.sibling===null;){if(Me.return===null||Me.return===n)break e;ye===Me&&(ye=null),Me=Me.return}ye===Me&&(ye=null),Me.sibling.return=Me.return,Me=Me.sibling}}break;case 19:Ai(i,n),ki(n),c&4&&_m(n);break;case 21:break;default:Ai(i,n),ki(n)}}function ki(n){var i=n.flags;if(i&2){try{e:{for(var s=n.return;s!==null;){if(mm(s)){var c=s;break e}s=s.return}throw Error(t(160))}switch(c.tag){case 5:var f=c.stateNode;c.flags&32&&(nt(f,""),c.flags&=-33);var m=gm(n);qu(n,m,f);break;case 3:case 4:var E=c.stateNode.containerInfo,U=gm(n);Yu(n,U,E);break;default:throw Error(t(161))}}catch(G){sn(n,n.return,G)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function j_(n,i,s){We=n,Am(n)}function Am(n,i,s){for(var c=(n.mode&1)!==0;We!==null;){var f=We,m=f.child;if(f.tag===22&&c){var E=f.memoizedState!==null||ol;if(!E){var U=f.alternate,G=U!==null&&U.memoizedState!==null||Nn;U=ol;var le=Nn;if(ol=E,(Nn=G)&&!le)for(We=f;We!==null;)E=We,G=E.child,E.tag===22&&E.memoizedState!==null?Mm(f):G!==null?(G.return=E,We=G):Mm(f);for(;m!==null;)We=m,Am(m),m=m.sibling;We=f,ol=U,Nn=le}Sm(n)}else(f.subtreeFlags&8772)!==0&&m!==null?(m.return=f,We=m):Sm(n)}}function Sm(n){for(;We!==null;){var i=We;if((i.flags&8772)!==0){var s=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:Nn||ll(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!Nn)if(s===null)c.componentDidMount();else{var f=i.elementType===i.type?s.memoizedProps:_i(i.type,s.memoizedProps);c.componentDidUpdate(f,s.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var m=i.updateQueue;m!==null&&_p(i,m,c);break;case 3:var E=i.updateQueue;if(E!==null){if(s=null,i.child!==null)switch(i.child.tag){case 5:s=i.child.stateNode;break;case 1:s=i.child.stateNode}_p(i,E,s)}break;case 5:var U=i.stateNode;if(s===null&&i.flags&4){s=U;var G=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":G.autoFocus&&s.focus();break;case"img":G.src&&(s.src=G.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var le=i.alternate;if(le!==null){var ye=le.memoizedState;if(ye!==null){var Me=ye.dehydrated;Me!==null&&ws(Me)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Nn||i.flags&512&&Xu(i)}catch(Se){sn(i,i.return,Se)}}if(i===n){We=null;break}if(s=i.sibling,s!==null){s.return=i.return,We=s;break}We=i.return}}function ym(n){for(;We!==null;){var i=We;if(i===n){We=null;break}var s=i.sibling;if(s!==null){s.return=i.return,We=s;break}We=i.return}}function Mm(n){for(;We!==null;){var i=We;try{switch(i.tag){case 0:case 11:case 15:var s=i.return;try{ll(4,i)}catch(G){sn(i,s,G)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var f=i.return;try{c.componentDidMount()}catch(G){sn(i,f,G)}}var m=i.return;try{Xu(i)}catch(G){sn(i,m,G)}break;case 5:var E=i.return;try{Xu(i)}catch(G){sn(i,E,G)}}}catch(G){sn(i,i.return,G)}if(i===n){We=null;break}var U=i.sibling;if(U!==null){U.return=i.return,We=U;break}We=i.return}}var Q_=Math.ceil,cl=I.ReactCurrentDispatcher,ju=I.ReactCurrentOwner,ui=I.ReactCurrentBatchConfig,Rt=0,yn=null,fn=null,Tn=0,ni=0,Ga=Rr(0),_n=0,js=null,ia=0,ul=0,Qu=0,Qs=null,Yn=null,$u=0,Ha=1/0,rr=null,fl=!1,Ku=null,Nr=null,dl=!1,Ir=null,hl=0,$s=0,Zu=null,pl=-1,ml=0;function zn(){return(Rt&6)!==0?jt():pl!==-1?pl:pl=jt()}function Ur(n){return(n.mode&1)===0?1:(Rt&2)!==0&&Tn!==0?Tn&-Tn:D_.transition!==null?(ml===0&&(ml=Ft()),ml):(n=Ze,n!==0||(n=window.event,n=n===void 0?16:Eh(n.type)),n)}function Si(n,i,s,c){if(50<$s)throw $s=0,Zu=null,Error(t(185));rn(n,s,c),((Rt&2)===0||n!==yn)&&(n===yn&&((Rt&2)===0&&(ul|=s),_n===4&&Fr(n,Tn)),qn(n,c),s===1&&Rt===0&&(i.mode&1)===0&&(Ha=jt()+500,Vo&&br()))}function qn(n,i){var s=n.callbackNode;pt(n,i);var c=ht(n,n===yn?Tn:0);if(c===0)s!==null&&As(s),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(s!=null&&As(s),i===1)n.tag===0?L_(wm.bind(null,n)):cp(wm.bind(null,n)),R_(function(){(Rt&6)===0&&br()}),s=null;else{switch(Ii(c)){case 1:s=Ss;break;case 4:s=Eo;break;case 16:s=Sa;break;case 536870912:s=R;break;default:s=Sa}s=Nm(s,Em.bind(null,n))}n.callbackPriority=i,n.callbackNode=s}}function Em(n,i){if(pl=-1,ml=0,(Rt&6)!==0)throw Error(t(327));var s=n.callbackNode;if(Va()&&n.callbackNode!==s)return null;var c=ht(n,n===yn?Tn:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=gl(n,c);else{i=c;var f=Rt;Rt|=2;var m=Rm();(yn!==n||Tn!==i)&&(rr=null,Ha=jt()+500,aa(n,i));do try{Z_();break}catch(U){Tm(n,U)}while(!0);gu(),cl.current=m,Rt=f,fn!==null?i=0:(yn=null,Tn=0,i=_n)}if(i!==0){if(i===2&&(f=Ht(n),f!==0&&(c=f,i=Ju(n,f))),i===1)throw s=js,aa(n,0),Fr(n,c),qn(n,jt()),s;if(i===6)Fr(n,c);else{if(f=n.current.alternate,(c&30)===0&&!$_(f)&&(i=gl(n,c),i===2&&(m=Ht(n),m!==0&&(c=m,i=Ju(n,m))),i===1))throw s=js,aa(n,0),Fr(n,c),qn(n,jt()),s;switch(n.finishedWork=f,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:sa(n,Yn,rr);break;case 3:if(Fr(n,c),(c&130023424)===c&&(i=$u+500-jt(),10<i)){if(ht(n,0)!==0)break;if(f=n.suspendedLanes,(f&c)!==c){zn(),n.pingedLanes|=n.suspendedLanes&f;break}n.timeoutHandle=au(sa.bind(null,n,Yn,rr),i);break}sa(n,Yn,rr);break;case 4:if(Fr(n,c),(c&4194240)===c)break;for(i=n.eventTimes,f=-1;0<c;){var E=31-K(c);m=1<<E,E=i[E],E>f&&(f=E),c&=~m}if(c=f,c=jt()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*Q_(c/1960))-c,10<c){n.timeoutHandle=au(sa.bind(null,n,Yn,rr),c);break}sa(n,Yn,rr);break;case 5:sa(n,Yn,rr);break;default:throw Error(t(329))}}}return qn(n,jt()),n.callbackNode===s?Em.bind(null,n):null}function Ju(n,i){var s=Qs;return n.current.memoizedState.isDehydrated&&(aa(n,i).flags|=256),n=gl(n,i),n!==2&&(i=Yn,Yn=s,i!==null&&ef(i)),n}function ef(n){Yn===null?Yn=n:Yn.push.apply(Yn,n)}function $_(n){for(var i=n;;){if(i.flags&16384){var s=i.updateQueue;if(s!==null&&(s=s.stores,s!==null))for(var c=0;c<s.length;c++){var f=s[c],m=f.getSnapshot;f=f.value;try{if(!gi(m(),f))return!1}catch{return!1}}}if(s=i.child,i.subtreeFlags&16384&&s!==null)s.return=i,i=s;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Fr(n,i){for(i&=~Qu,i&=~ul,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var s=31-K(i),c=1<<s;n[s]=-1,i&=~c}}function wm(n){if((Rt&6)!==0)throw Error(t(327));Va();var i=ht(n,0);if((i&1)===0)return qn(n,jt()),null;var s=gl(n,i);if(n.tag!==0&&s===2){var c=Ht(n);c!==0&&(i=c,s=Ju(n,c))}if(s===1)throw s=js,aa(n,0),Fr(n,i),qn(n,jt()),s;if(s===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,sa(n,Yn,rr),qn(n,jt()),null}function tf(n,i){var s=Rt;Rt|=1;try{return n(i)}finally{Rt=s,Rt===0&&(Ha=jt()+500,Vo&&br())}}function ra(n){Ir!==null&&Ir.tag===0&&(Rt&6)===0&&Va();var i=Rt;Rt|=1;var s=ui.transition,c=Ze;try{if(ui.transition=null,Ze=1,n)return n()}finally{Ze=c,ui.transition=s,Rt=i,(Rt&6)===0&&br()}}function nf(){ni=Ga.current,qt(Ga)}function aa(n,i){n.finishedWork=null,n.finishedLanes=0;var s=n.timeoutHandle;if(s!==-1&&(n.timeoutHandle=-1,T_(s)),fn!==null)for(s=fn.return;s!==null;){var c=s;switch(fu(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&Go();break;case 3:Ba(),qt(Vn),qt(Pn),Tu();break;case 5:Eu(c);break;case 4:Ba();break;case 13:qt(Zt);break;case 19:qt(Zt);break;case 10:vu(c.type._context);break;case 22:case 23:nf()}s=s.return}if(yn=n,fn=n=Or(n.current,null),Tn=ni=i,_n=0,js=null,Qu=ul=ia=0,Yn=Qs=null,ea!==null){for(i=0;i<ea.length;i++)if(s=ea[i],c=s.interleaved,c!==null){s.interleaved=null;var f=c.next,m=s.pending;if(m!==null){var E=m.next;m.next=f,c.next=E}s.pending=c}ea=null}return n}function Tm(n,i){do{var s=fn;try{if(gu(),el.current=rl,tl){for(var c=Jt.memoizedState;c!==null;){var f=c.queue;f!==null&&(f.pending=null),c=c.next}tl=!1}if(na=0,Sn=vn=Jt=null,Hs=!1,Vs=0,ju.current=null,s===null||s.return===null){_n=1,js=i,fn=null;break}e:{var m=n,E=s.return,U=s,G=i;if(i=Tn,U.flags|=32768,G!==null&&typeof G=="object"&&typeof G.then=="function"){var le=G,ye=U,Me=ye.tag;if((ye.mode&1)===0&&(Me===0||Me===11||Me===15)){var Se=ye.alternate;Se?(ye.updateQueue=Se.updateQueue,ye.memoizedState=Se.memoizedState,ye.lanes=Se.lanes):(ye.updateQueue=null,ye.memoizedState=null)}var Ve=Kp(E);if(Ve!==null){Ve.flags&=-257,Zp(Ve,E,U,m,i),Ve.mode&1&&$p(m,le,i),i=Ve,G=le;var je=i.updateQueue;if(je===null){var $e=new Set;$e.add(G),i.updateQueue=$e}else je.add(G);break e}else{if((i&1)===0){$p(m,le,i),rf();break e}G=Error(t(426))}}else if(Qt&&U.mode&1){var un=Kp(E);if(un!==null){(un.flags&65536)===0&&(un.flags|=256),Zp(un,E,U,m,i),pu(ka(G,U));break e}}m=G=ka(G,U),_n!==4&&(_n=2),Qs===null?Qs=[m]:Qs.push(m),m=E;do{switch(m.tag){case 3:m.flags|=65536,i&=-i,m.lanes|=i;var te=jp(m,G,i);vp(m,te);break e;case 1:U=G;var W=m.type,re=m.stateNode;if((m.flags&128)===0&&(typeof W.getDerivedStateFromError=="function"||re!==null&&typeof re.componentDidCatch=="function"&&(Nr===null||!Nr.has(re)))){m.flags|=65536,i&=-i,m.lanes|=i;var Te=Qp(m,U,i);vp(m,Te);break e}}m=m.return}while(m!==null)}bm(s)}catch(Je){i=Je,fn===s&&s!==null&&(fn=s=s.return);continue}break}while(!0)}function Rm(){var n=cl.current;return cl.current=rl,n===null?rl:n}function rf(){(_n===0||_n===3||_n===2)&&(_n=4),yn===null||(ia&268435455)===0&&(ul&268435455)===0||Fr(yn,Tn)}function gl(n,i){var s=Rt;Rt|=2;var c=Rm();(yn!==n||Tn!==i)&&(rr=null,aa(n,i));do try{K_();break}catch(f){Tm(n,f)}while(!0);if(gu(),Rt=s,cl.current=c,fn!==null)throw Error(t(261));return yn=null,Tn=0,_n}function K_(){for(;fn!==null;)Cm(fn)}function Z_(){for(;fn!==null&&!Qr();)Cm(fn)}function Cm(n){var i=Dm(n.alternate,n,ni);n.memoizedProps=n.pendingProps,i===null?bm(n):fn=i,ju.current=null}function bm(n){var i=n;do{var s=i.alternate;if(n=i.return,(i.flags&32768)===0){if(s=W_(s,i,ni),s!==null){fn=s;return}}else{if(s=X_(s,i),s!==null){s.flags&=32767,fn=s;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{_n=6,fn=null;return}}if(i=i.sibling,i!==null){fn=i;return}fn=i=n}while(i!==null);_n===0&&(_n=5)}function sa(n,i,s){var c=Ze,f=ui.transition;try{ui.transition=null,Ze=1,J_(n,i,s,c)}finally{ui.transition=f,Ze=c}return null}function J_(n,i,s,c){do Va();while(Ir!==null);if((Rt&6)!==0)throw Error(t(327));s=n.finishedWork;var f=n.finishedLanes;if(s===null)return null;if(n.finishedWork=null,n.finishedLanes=0,s===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var m=s.lanes|s.childLanes;if(qe(n,m),n===yn&&(fn=yn=null,Tn=0),(s.subtreeFlags&2064)===0&&(s.flags&2064)===0||dl||(dl=!0,Nm(Sa,function(){return Va(),null})),m=(s.flags&15990)!==0,(s.subtreeFlags&15990)!==0||m){m=ui.transition,ui.transition=null;var E=Ze;Ze=1;var U=Rt;Rt|=4,ju.current=null,q_(n,s),xm(s,n),x_(iu),Ro=!!nu,iu=nu=null,n.current=s,j_(s),Fc(),Rt=U,Ze=E,ui.transition=m}else n.current=s;if(dl&&(dl=!1,Ir=n,hl=f),m=n.pendingLanes,m===0&&(Nr=null),ee(s.stateNode),qn(n,jt()),i!==null)for(c=n.onRecoverableError,s=0;s<i.length;s++)f=i[s],c(f.value,{componentStack:f.stack,digest:f.digest});if(fl)throw fl=!1,n=Ku,Ku=null,n;return(hl&1)!==0&&n.tag!==0&&Va(),m=n.pendingLanes,(m&1)!==0?n===Zu?$s++:($s=0,Zu=n):$s=0,br(),null}function Va(){if(Ir!==null){var n=Ii(hl),i=ui.transition,s=Ze;try{if(ui.transition=null,Ze=16>n?16:n,Ir===null)var c=!1;else{if(n=Ir,Ir=null,hl=0,(Rt&6)!==0)throw Error(t(331));var f=Rt;for(Rt|=4,We=n.current;We!==null;){var m=We,E=m.child;if((We.flags&16)!==0){var U=m.deletions;if(U!==null){for(var G=0;G<U.length;G++){var le=U[G];for(We=le;We!==null;){var ye=We;switch(ye.tag){case 0:case 11:case 15:qs(8,ye,m)}var Me=ye.child;if(Me!==null)Me.return=ye,We=Me;else for(;We!==null;){ye=We;var Se=ye.sibling,Ve=ye.return;if(pm(ye),ye===le){We=null;break}if(Se!==null){Se.return=Ve,We=Se;break}We=Ve}}}var je=m.alternate;if(je!==null){var $e=je.child;if($e!==null){je.child=null;do{var un=$e.sibling;$e.sibling=null,$e=un}while($e!==null)}}We=m}}if((m.subtreeFlags&2064)!==0&&E!==null)E.return=m,We=E;else e:for(;We!==null;){if(m=We,(m.flags&2048)!==0)switch(m.tag){case 0:case 11:case 15:qs(9,m,m.return)}var te=m.sibling;if(te!==null){te.return=m.return,We=te;break e}We=m.return}}var W=n.current;for(We=W;We!==null;){E=We;var re=E.child;if((E.subtreeFlags&2064)!==0&&re!==null)re.return=E,We=re;else e:for(E=W;We!==null;){if(U=We,(U.flags&2048)!==0)try{switch(U.tag){case 0:case 11:case 15:ll(9,U)}}catch(Je){sn(U,U.return,Je)}if(U===E){We=null;break e}var Te=U.sibling;if(Te!==null){Te.return=U.return,We=Te;break e}We=U.return}}if(Rt=f,br(),ie&&typeof ie.onPostCommitFiberRoot=="function")try{ie.onPostCommitFiberRoot(z,n)}catch{}c=!0}return c}finally{Ze=s,ui.transition=i}}return!1}function Pm(n,i,s){i=ka(s,i),i=jp(n,i,1),n=Lr(n,i,1),i=zn(),n!==null&&(rn(n,1,i),qn(n,i))}function sn(n,i,s){if(n.tag===3)Pm(n,n,s);else for(;i!==null;){if(i.tag===3){Pm(i,n,s);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(Nr===null||!Nr.has(c))){n=ka(s,n),n=Qp(i,n,1),i=Lr(i,n,1),n=zn(),i!==null&&(rn(i,1,n),qn(i,n));break}}i=i.return}}function ex(n,i,s){var c=n.pingCache;c!==null&&c.delete(i),i=zn(),n.pingedLanes|=n.suspendedLanes&s,yn===n&&(Tn&s)===s&&(_n===4||_n===3&&(Tn&130023424)===Tn&&500>jt()-$u?aa(n,0):Qu|=s),qn(n,i)}function Lm(n,i){i===0&&((n.mode&1)===0?i=1:(i=et,et<<=1,(et&130023424)===0&&(et=4194304)));var s=zn();n=tr(n,i),n!==null&&(rn(n,i,s),qn(n,s))}function tx(n){var i=n.memoizedState,s=0;i!==null&&(s=i.retryLane),Lm(n,s)}function nx(n,i){var s=0;switch(n.tag){case 13:var c=n.stateNode,f=n.memoizedState;f!==null&&(s=f.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),Lm(n,s)}var Dm;Dm=function(n,i,s){if(n!==null)if(n.memoizedProps!==i.pendingProps||Vn.current)Xn=!0;else{if((n.lanes&s)===0&&(i.flags&128)===0)return Xn=!1,V_(n,i,s);Xn=(n.flags&131072)!==0}else Xn=!1,Qt&&(i.flags&1048576)!==0&&up(i,Xo,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;sl(n,i),n=i.pendingProps;var f=La(i,Pn.current);Fa(i,s),f=bu(null,i,c,n,f,s);var m=Pu();return i.flags|=1,typeof f=="object"&&f!==null&&typeof f.render=="function"&&f.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Wn(c)?(m=!0,Ho(i)):m=!1,i.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,Au(i),f.updater=Ko,i.stateNode=f,f._reactInternals=i,yu(i,c,n,s),i=Bu(null,i,c,!0,m,s)):(i.tag=0,Qt&&m&&uu(i),kn(null,i,f,s),i=i.child),i;case 16:c=i.elementType;e:{switch(sl(n,i),n=i.pendingProps,f=c._init,c=f(c._payload),i.type=c,f=i.tag=rx(c),n=_i(c,n),f){case 0:i=Ou(null,i,c,n,s);break e;case 1:i=rm(null,i,c,n,s);break e;case 11:i=Jp(null,i,c,n,s);break e;case 14:i=em(null,i,c,_i(c.type,n),s);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:_i(c,f),Ou(n,i,c,f,s);case 1:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:_i(c,f),rm(n,i,c,f,s);case 3:e:{if(am(i),n===null)throw Error(t(387));c=i.pendingProps,m=i.memoizedState,f=m.element,gp(n,i),$o(i,c,null,s);var E=i.memoizedState;if(c=E.element,m.isDehydrated)if(m={element:c,isDehydrated:!1,cache:E.cache,pendingSuspenseBoundaries:E.pendingSuspenseBoundaries,transitions:E.transitions},i.updateQueue.baseState=m,i.memoizedState=m,i.flags&256){f=ka(Error(t(423)),i),i=sm(n,i,c,s,f);break e}else if(c!==f){f=ka(Error(t(424)),i),i=sm(n,i,c,s,f);break e}else for(ti=Tr(i.stateNode.containerInfo.firstChild),ei=i,Qt=!0,vi=null,s=wp(i,null,c,s),i.child=s;s;)s.flags=s.flags&-3|4096,s=s.sibling;else{if(Ia(),c===f){i=ir(n,i,s);break e}kn(n,i,c,s)}i=i.child}return i;case 5:return Tp(i),n===null&&hu(i),c=i.type,f=i.pendingProps,m=n!==null?n.memoizedProps:null,E=f.children,ru(c,f)?E=null:m!==null&&ru(c,m)&&(i.flags|=32),im(n,i),kn(n,i,E,s),i.child;case 6:return n===null&&hu(i),null;case 13:return om(n,i,s);case 4:return Mu(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=Oa(i,null,c,s):kn(n,i,c,s),i.child;case 11:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:_i(c,f),Jp(n,i,c,f,s);case 7:return kn(n,i,i.pendingProps,s),i.child;case 8:return kn(n,i,i.pendingProps.children,s),i.child;case 12:return kn(n,i,i.pendingProps.children,s),i.child;case 10:e:{if(c=i.type._context,f=i.pendingProps,m=i.memoizedProps,E=f.value,Vt(qo,c._currentValue),c._currentValue=E,m!==null)if(gi(m.value,E)){if(m.children===f.children&&!Vn.current){i=ir(n,i,s);break e}}else for(m=i.child,m!==null&&(m.return=i);m!==null;){var U=m.dependencies;if(U!==null){E=m.child;for(var G=U.firstContext;G!==null;){if(G.context===c){if(m.tag===1){G=nr(-1,s&-s),G.tag=2;var le=m.updateQueue;if(le!==null){le=le.shared;var ye=le.pending;ye===null?G.next=G:(G.next=ye.next,ye.next=G),le.pending=G}}m.lanes|=s,G=m.alternate,G!==null&&(G.lanes|=s),_u(m.return,s,i),U.lanes|=s;break}G=G.next}}else if(m.tag===10)E=m.type===i.type?null:m.child;else if(m.tag===18){if(E=m.return,E===null)throw Error(t(341));E.lanes|=s,U=E.alternate,U!==null&&(U.lanes|=s),_u(E,s,i),E=m.sibling}else E=m.child;if(E!==null)E.return=m;else for(E=m;E!==null;){if(E===i){E=null;break}if(m=E.sibling,m!==null){m.return=E.return,E=m;break}E=E.return}m=E}kn(n,i,f.children,s),i=i.child}return i;case 9:return f=i.type,c=i.pendingProps.children,Fa(i,s),f=li(f),c=c(f),i.flags|=1,kn(n,i,c,s),i.child;case 14:return c=i.type,f=_i(c,i.pendingProps),f=_i(c.type,f),em(n,i,c,f,s);case 15:return tm(n,i,i.type,i.pendingProps,s);case 17:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:_i(c,f),sl(n,i),i.tag=1,Wn(c)?(n=!0,Ho(i)):n=!1,Fa(i,s),Sp(i,c,f),yu(i,c,f,s),Bu(null,i,c,!0,n,s);case 19:return cm(n,i,s);case 22:return nm(n,i,s)}throw Error(t(156,i.tag))};function Nm(n,i){return xs(n,i)}function ix(n,i,s,c){this.tag=n,this.key=s,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function fi(n,i,s,c){return new ix(n,i,s,c)}function af(n){return n=n.prototype,!(!n||!n.isReactComponent)}function rx(n){if(typeof n=="function")return af(n)?1:0;if(n!=null){if(n=n.$$typeof,n===ne)return 11;if(n===oe)return 14}return 2}function Or(n,i){var s=n.alternate;return s===null?(s=fi(n.tag,i,n.key,n.mode),s.elementType=n.elementType,s.type=n.type,s.stateNode=n.stateNode,s.alternate=n,n.alternate=s):(s.pendingProps=i,s.type=n.type,s.flags=0,s.subtreeFlags=0,s.deletions=null),s.flags=n.flags&14680064,s.childLanes=n.childLanes,s.lanes=n.lanes,s.child=n.child,s.memoizedProps=n.memoizedProps,s.memoizedState=n.memoizedState,s.updateQueue=n.updateQueue,i=n.dependencies,s.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},s.sibling=n.sibling,s.index=n.index,s.ref=n.ref,s}function vl(n,i,s,c,f,m){var E=2;if(c=n,typeof n=="function")af(n)&&(E=1);else if(typeof n=="string")E=5;else e:switch(n){case A:return oa(s.children,f,m,i);case D:E=8,f|=8;break;case Q:return n=fi(12,s,i,f|2),n.elementType=Q,n.lanes=m,n;case H:return n=fi(13,s,i,f),n.elementType=H,n.lanes=m,n;case se:return n=fi(19,s,i,f),n.elementType=se,n.lanes=m,n;case q:return _l(s,f,m,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case k:E=10;break e;case $:E=9;break e;case ne:E=11;break e;case oe:E=14;break e;case de:E=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=fi(E,s,i,f),i.elementType=n,i.type=c,i.lanes=m,i}function oa(n,i,s,c){return n=fi(7,n,c,i),n.lanes=s,n}function _l(n,i,s,c){return n=fi(22,n,c,i),n.elementType=q,n.lanes=s,n.stateNode={isHidden:!1},n}function sf(n,i,s){return n=fi(6,n,null,i),n.lanes=s,n}function of(n,i,s){return i=fi(4,n.children!==null?n.children:[],n.key,i),i.lanes=s,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function ax(n,i,s,c,f){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=bt(0),this.expirationTimes=bt(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=bt(0),this.identifierPrefix=c,this.onRecoverableError=f,this.mutableSourceEagerHydrationData=null}function lf(n,i,s,c,f,m,E,U,G){return n=new ax(n,i,s,U,G),i===1?(i=1,m===!0&&(i|=8)):i=0,m=fi(3,null,null,i),n.current=m,m.stateNode=n,m.memoizedState={element:c,isDehydrated:s,cache:null,transitions:null,pendingSuspenseBoundaries:null},Au(m),n}function sx(n,i,s){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:L,key:c==null?null:""+c,children:n,containerInfo:i,implementation:s}}function Im(n){if(!n)return Cr;n=n._reactInternals;e:{if(Di(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Wn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var s=n.type;if(Wn(s))return op(n,s,i)}return i}function Um(n,i,s,c,f,m,E,U,G){return n=lf(s,c,!0,n,f,m,E,U,G),n.context=Im(null),s=n.current,c=zn(),f=Ur(s),m=nr(c,f),m.callback=i??null,Lr(s,m,f),n.current.lanes=f,rn(n,f,c),qn(n,c),n}function xl(n,i,s,c){var f=i.current,m=zn(),E=Ur(f);return s=Im(s),i.context===null?i.context=s:i.pendingContext=s,i=nr(m,E),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=Lr(f,i,E),n!==null&&(Si(n,f,E,m),Qo(n,f,E)),E}function Al(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Fm(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var s=n.retryLane;n.retryLane=s!==0&&s<i?s:i}}function cf(n,i){Fm(n,i),(n=n.alternate)&&Fm(n,i)}function ox(){return null}var Om=typeof reportError=="function"?reportError:function(n){console.error(n)};function uf(n){this._internalRoot=n}Sl.prototype.render=uf.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));xl(n,i,null,null)},Sl.prototype.unmount=uf.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;ra(function(){xl(null,n,null,null)}),i[Ki]=null}};function Sl(n){this._internalRoot=n}Sl.prototype.unstable_scheduleHydration=function(n){if(n){var i=Ui();n={blockedOn:null,target:n,priority:i};for(var s=0;s<Mr.length&&i!==0&&i<Mr[s].priority;s++);Mr.splice(s,0,n),s===0&&yh(n)}};function ff(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function yl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Bm(){}function lx(n,i,s,c,f){if(f){if(typeof c=="function"){var m=c;c=function(){var le=Al(E);m.call(le)}}var E=Um(i,c,n,0,null,!1,!1,"",Bm);return n._reactRootContainer=E,n[Ki]=E.current,Is(n.nodeType===8?n.parentNode:n),ra(),E}for(;f=n.lastChild;)n.removeChild(f);if(typeof c=="function"){var U=c;c=function(){var le=Al(G);U.call(le)}}var G=lf(n,0,!1,null,null,!1,!1,"",Bm);return n._reactRootContainer=G,n[Ki]=G.current,Is(n.nodeType===8?n.parentNode:n),ra(function(){xl(i,G,s,c)}),G}function Ml(n,i,s,c,f){var m=s._reactRootContainer;if(m){var E=m;if(typeof f=="function"){var U=f;f=function(){var G=Al(E);U.call(G)}}xl(i,E,n,f)}else E=lx(s,i,n,f,c);return Al(E)}mn=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var s=it(i.pendingLanes);s!==0&&(pn(i,s|1),qn(i,jt()),(Rt&6)===0&&(Ha=jt()+500,br()))}break;case 13:ra(function(){var c=tr(n,1);if(c!==null){var f=zn();Si(c,n,1,f)}}),cf(n,1)}},Sr=function(n){if(n.tag===13){var i=tr(n,134217728);if(i!==null){var s=zn();Si(i,n,134217728,s)}cf(n,134217728)}},mi=function(n){if(n.tag===13){var i=Ur(n),s=tr(n,i);if(s!==null){var c=zn();Si(s,n,i,c)}cf(n,i)}},Ui=function(){return Ze},At=function(n,i){var s=Ze;try{return Ze=n,i()}finally{Ze=s}},fe=function(n,i,s){switch(i){case"input":if(tn(n,s),i=s.name,s.type==="radio"&&i!=null){for(s=n;s.parentNode;)s=s.parentNode;for(s=s.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<s.length;i++){var c=s[i];if(c!==n&&c.form===n.form){var f=zo(c);if(!f)throw Error(t(90));_t(c),tn(c,f)}}}break;case"textarea":V(n,s);break;case"select":i=s.value,i!=null&&Kt(n,!!s.multiple,i,!1)}},Ee=tf,Ue=ra;var cx={usingClientEntryPoint:!1,Events:[Os,ba,zo,ce,_e,tf]},Ks={findFiberByHostInstance:$r,bundleType:0,version:"18.2.0",rendererPackageName:"react-dom"},ux={bundleType:Ks.bundleType,version:Ks.version,rendererPackageName:Ks.rendererPackageName,rendererConfig:Ks.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:I.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=_s(n),n===null?null:n.stateNode},findFiberByHostInstance:Ks.findFiberByHostInstance||ox,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.2.0-next-9e3b772b8-20220608"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var El=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!El.isDisabled&&El.supportsFiber)try{z=El.inject(ux),ie=El}catch{}}return jn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=cx,jn.createPortal=function(n,i){var s=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!ff(i))throw Error(t(200));return sx(n,i,null,s)},jn.createRoot=function(n,i){if(!ff(n))throw Error(t(299));var s=!1,c="",f=Om;return i!=null&&(i.unstable_strictMode===!0&&(s=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(f=i.onRecoverableError)),i=lf(n,1,!1,null,null,s,!1,c,f),n[Ki]=i.current,Is(n.nodeType===8?n.parentNode:n),new uf(i)},jn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=_s(i),n=n===null?null:n.stateNode,n},jn.flushSync=function(n){return ra(n)},jn.hydrate=function(n,i,s){if(!yl(i))throw Error(t(200));return Ml(null,n,i,!0,s)},jn.hydrateRoot=function(n,i,s){if(!ff(n))throw Error(t(405));var c=s!=null&&s.hydratedSources||null,f=!1,m="",E=Om;if(s!=null&&(s.unstable_strictMode===!0&&(f=!0),s.identifierPrefix!==void 0&&(m=s.identifierPrefix),s.onRecoverableError!==void 0&&(E=s.onRecoverableError)),i=Um(i,null,n,1,s??null,f,!1,m,E),n[Ki]=i.current,Is(n),c)for(n=0;n<c.length;n++)s=c[n],f=s._getVersion,f=f(s._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[s,f]:i.mutableSourceEagerHydrationData.push(s,f);return new Sl(i)},jn.render=function(n,i,s){if(!yl(i))throw Error(t(200));return Ml(null,n,i,!1,s)},jn.unmountComponentAtNode=function(n){if(!yl(n))throw Error(t(40));return n._reactRootContainer?(ra(function(){Ml(null,null,n,!1,function(){n._reactRootContainer=null,n[Ki]=null})}),!0):!1},jn.unstable_batchedUpdates=tf,jn.unstable_renderSubtreeIntoContainer=function(n,i,s,c){if(!yl(s))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return Ml(n,i,s,!1,c)},jn.version="18.2.0-next-9e3b772b8-20220608",jn}var qm;function Ax(){if(qm)return pf.exports;qm=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),pf.exports=xx(),pf.exports}var jm;function Sx(){if(jm)return wl;jm=1;var r=Ax();return wl.createRoot=r.createRoot,wl.hydrateRoot=r.hydrateRoot,wl}var yx=Sx();const Mx=jd(yx);var Js={exports:{}},ha={exports:{}},Ex=ha.exports,Qm;function wx(){return Qm||(Qm=1,(function(){var r,e,t,a,o,l;typeof performance<"u"&&performance!==null&&performance.now?ha.exports=function(){return performance.now()}:typeof process<"u"&&process!==null&&process.hrtime?(ha.exports=function(){return(r()-o)/1e6},e=process.hrtime,r=function(){var u;return u=e(),u[0]*1e9+u[1]},a=r(),l=process.uptime()*1e9,o=a-l):Date.now?(ha.exports=function(){return Date.now()-t},t=Date.now()):(ha.exports=function(){return new Date().getTime()-t},t=new Date().getTime())}).call(Ex)),ha.exports}var $m;function Tx(){if($m)return Js.exports;$m=1;for(var r=wx(),e=typeof window>"u"?hx:window,t=["moz","webkit"],a="AnimationFrame",o=e["request"+a],l=e["cancel"+a]||e["cancelRequest"+a],u=0;!o&&u<t.length;u++)o=e[t[u]+"Request"+a],l=e[t[u]+"Cancel"+a]||e[t[u]+"CancelRequest"+a];if(!o||!l){var d=0,h=0,p=[],v=1e3/60;o=function(x){if(p.length===0){var _=r(),y=Math.max(0,v-(_-d));d=y+_,setTimeout(function(){var M=p.slice(0);p.length=0;for(var w=0;w<M.length;w++)if(!M[w].cancelled)try{M[w].callback(d)}catch(g){setTimeout(function(){throw g},0)}},Math.round(y))}return p.push({handle:++h,callback:x,cancelled:!1}),h},l=function(x){for(var _=0;_<p.length;_++)p[_].handle===x&&(p[_].cancelled=!0)}}return Js.exports=function(x){return o.call(e,x)},Js.exports.cancel=function(){l.apply(e,arguments)},Js.exports.polyfill=function(x){x||(x=e),x.requestAnimationFrame=o,x.cancelAnimationFrame=l},Js.exports}var Rx=Tx();const gg=jd(Rx);var mc;(function(r){r[r.MODE_TIMEOUT=0]="MODE_TIMEOUT",r[r.MODE_INTERVAL=1]="MODE_INTERVAL"})(mc||(mc={}));const Yr=new Map,ic=new Set;let gc=!1,Km=0;function vg(){return new Date().getTime()}function Cx(r){const{fn:e,args:t}=r;e(...t)}function bx(){ic.size!==0&&(ic.forEach(Cx),ic.clear())}const Px=r=>(e,t)=>{const{nextTick:a,ms:o,mode:l}=e;r-a>=0&&(ic.add(e),l===mc.MODE_TIMEOUT?Yr.delete(t):Yr.set(t,{...e,nextTick:a+o}))};function _g(){if(Yr.size===0){gc=!1;return}const r=vg();if(Yr.forEach(Px(r)),bx(),Yr.size===0){gc=!1;return}gg(_g)}function Lx({fn:r,ms:e,args:t,mode:a}){if(!r)return null;const o=Km;return Yr.set(o,{fn:r,ms:e,nextTick:vg()+e,args:t,mode:a}),gc||(gc=!0,gg(_g)),Km+=1,o}function Dx(r){r!=null&&Yr.has(r)&&Yr.delete(r)}const Nx=(r,e=0,...t)=>Lx({fn:r,ms:e,args:t,mode:mc.MODE_TIMEOUT}),Ix=Dx,Ux=(r,e,t,a,o)=>{const l=e/o;return-a*l*(l-2)+t},Fx=(()=>{let r,e;return(t,a,o)=>{let l;if(a!=="")try{const d=document.getElementById(a);d!==null&&(l=d)}catch{console.error(`Failed to get element by id ${a}, falling back to default`)}function u(){return l?l.scrollTop:document.documentElement.scrollTop||document.body.scrollTop}return new Promise((d,h)=>{const p=t?document.getElementById(t):document.body;if(!p)return void h(new Error(`Cannot find element: #${t}`));const{offset:v,duration:x,easing:_}=o,y=Date.now(),M=u(),w=function(g){const S=l?l.getBoundingClientRect().top:0;return g.getBoundingClientRect().top-S+u()}(p)+v;r&&(Ix(r),e()),e=d,function g(){const S=Date.now(),b=1-(Math.max(0,y+x-S)/x||0),F=_(b,x*b,0,1,x);var I;I=(w-M)*F+M,l?l.scrollTop=I:(document.documentElement.scrollTop=I,document.body.scrollTop=I),b<1?r=Nx(g,20):(r=void 0,d(t))}()})}})();function Ox(r){const e=`#${r}`;typeof window.history.pushState=="function"?window.history.pushState({},"",e):window.location.hash=e}function Zm(r){return typeof r=="string"?r.replace(/^#/,""):""}/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */const ns=r=>{var{to:e,target:t,animate:a={},beforeAnimate:o,afterAnimate:l,disableHistory:u=!1,children:d}=r,h=function(y,M){var w={};for(var g in y)Object.prototype.hasOwnProperty.call(y,g)&&M.indexOf(g)<0&&(w[g]=y[g]);if(y!=null&&typeof Object.getOwnPropertySymbols=="function"){var S=0;for(g=Object.getOwnPropertySymbols(y);S<g.length;S++)M.indexOf(g[S])<0&&Object.prototype.propertyIsEnumerable.call(y,g[S])&&(w[g[S]]=y[g[S]])}return w}(r,["to","target","animate","beforeAnimate","afterAnimate","disableHistory","children"]);const p=St.useMemo(()=>Zm(e),[e]),v=St.useMemo(()=>Zm(t),[t]),x=St.useMemo(()=>{const{offset:y=0,duration:M=400,easing:w=Ux}=a;return{offset:y,duration:M,easing:w}},[a]),_=St.useCallback(y=>{o&&o(y),y.preventDefault(),Fx(p,v,x).then(M=>{M&&(u||Ox(M),l&&l(y))})},[l,x,o,u,v,p]);return d?$d.createElement("a",Object.assign({href:`#${p}`,onClick:_},h),d):null},Bx=()=>O.jsx("div",{className:"section sticky-nav",children:O.jsx("div",{className:"container",children:O.jsx("div",{className:"navbar-wrapper",children:O.jsxs("div",{className:"links-wrapper",children:[O.jsx(ns,{to:"#work",children:"WORK"}),O.jsx(ns,{to:"#about",children:"ABOUT"}),O.jsx(ns,{to:"#home",className:"home",children:O.jsx("span",{className:"screen-reader-text",children:"Home"})}),O.jsx(ns,{to:"#promotion",children:"PLAY"}),O.jsx(ns,{to:"#contact",children:"CONTACT"})]})})})});function kx(r){if(r.sheet)return r.sheet;for(var e=0;e<document.styleSheets.length;e++)if(document.styleSheets[e].ownerNode===r)return document.styleSheets[e]}function zx(r){var e=document.createElement("style");return e.setAttribute("data-emotion",r.key),r.nonce!==void 0&&e.setAttribute("nonce",r.nonce),e.appendChild(document.createTextNode("")),e.setAttribute("data-s",""),e}var Gx=function(){function r(t){var a=this;this._insertTag=function(o){var l;a.tags.length===0?a.insertionPoint?l=a.insertionPoint.nextSibling:a.prepend?l=a.container.firstChild:l=a.before:l=a.tags[a.tags.length-1].nextSibling,a.container.insertBefore(o,l),a.tags.push(o)},this.isSpeedy=t.speedy===void 0?!0:t.speedy,this.tags=[],this.ctr=0,this.nonce=t.nonce,this.key=t.key,this.container=t.container,this.prepend=t.prepend,this.insertionPoint=t.insertionPoint,this.before=null}var e=r.prototype;return e.hydrate=function(a){a.forEach(this._insertTag)},e.insert=function(a){this.ctr%(this.isSpeedy?65e3:1)===0&&this._insertTag(zx(this));var o=this.tags[this.tags.length-1];if(this.isSpeedy){var l=kx(o);try{l.insertRule(a,l.cssRules.length)}catch{}}else o.appendChild(document.createTextNode(a));this.ctr++},e.flush=function(){this.tags.forEach(function(a){var o;return(o=a.parentNode)==null?void 0:o.removeChild(a)}),this.tags=[],this.ctr=0},r}(),Fn="-ms-",vc="-moz-",Pt="-webkit-",xg="comm",Kd="rule",Zd="decl",Hx="@import",Ag="@keyframes",Vx="@layer",Wx=Math.abs,Cc=String.fromCharCode,Xx=Object.assign;function Yx(r,e){return Rn(r,0)^45?(((e<<2^Rn(r,0))<<2^Rn(r,1))<<2^Rn(r,2))<<2^Rn(r,3):0}function Sg(r){return r.trim()}function qx(r,e){return(r=e.exec(r))?r[0]:r}function Lt(r,e,t){return r.replace(e,t)}function Jf(r,e){return r.indexOf(e)}function Rn(r,e){return r.charCodeAt(e)|0}function co(r,e,t){return r.slice(e,t)}function Vi(r){return r.length}function Jd(r){return r.length}function Tl(r,e){return e.push(r),r}function jx(r,e){return r.map(e).join("")}var bc=1,os=1,yg=0,Zn=0,hn=0,hs="";function Pc(r,e,t,a,o,l,u){return{value:r,root:e,parent:t,type:a,props:o,children:l,line:bc,column:os,length:u,return:""}}function eo(r,e){return Xx(Pc("",null,null,"",null,null,0),r,{length:-r.length},e)}function Qx(){return hn}function $x(){return hn=Zn>0?Rn(hs,--Zn):0,os--,hn===10&&(os=1,bc--),hn}function ai(){return hn=Zn<yg?Rn(hs,Zn++):0,os++,hn===10&&(os=1,bc++),hn}function qi(){return Rn(hs,Zn)}function rc(){return Zn}function go(r,e){return co(hs,r,e)}function uo(r){switch(r){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function Mg(r){return bc=os=1,yg=Vi(hs=r),Zn=0,[]}function Eg(r){return hs="",r}function ac(r){return Sg(go(Zn-1,ed(r===91?r+2:r===40?r+1:r)))}function Kx(r){for(;(hn=qi())&&hn<33;)ai();return uo(r)>2||uo(hn)>3?"":" "}function Zx(r,e){for(;--e&&ai()&&!(hn<48||hn>102||hn>57&&hn<65||hn>70&&hn<97););return go(r,rc()+(e<6&&qi()==32&&ai()==32))}function ed(r){for(;ai();)switch(hn){case r:return Zn;case 34:case 39:r!==34&&r!==39&&ed(hn);break;case 40:r===41&&ed(r);break;case 92:ai();break}return Zn}function Jx(r,e){for(;ai()&&r+hn!==57;)if(r+hn===84&&qi()===47)break;return"/*"+go(e,Zn-1)+"*"+Cc(r===47?r:ai())}function eA(r){for(;!uo(qi());)ai();return go(r,Zn)}function tA(r){return Eg(sc("",null,null,null,[""],r=Mg(r),0,[0],r))}function sc(r,e,t,a,o,l,u,d,h){for(var p=0,v=0,x=u,_=0,y=0,M=0,w=1,g=1,S=1,b=0,F="",I=o,P=l,L=a,A=F;g;)switch(M=b,b=ai()){case 40:if(M!=108&&Rn(A,x-1)==58){Jf(A+=Lt(ac(b),"&","&\f"),"&\f")!=-1&&(S=-1);break}case 34:case 39:case 91:A+=ac(b);break;case 9:case 10:case 13:case 32:A+=Kx(M);break;case 92:A+=Zx(rc()-1,7);continue;case 47:switch(qi()){case 42:case 47:Tl(nA(Jx(ai(),rc()),e,t),h);break;default:A+="/"}break;case 123*w:d[p++]=Vi(A)*S;case 125*w:case 59:case 0:switch(b){case 0:case 125:g=0;case 59+v:S==-1&&(A=Lt(A,/\f/g,"")),y>0&&Vi(A)-x&&Tl(y>32?e0(A+";",a,t,x-1):e0(Lt(A," ","")+";",a,t,x-2),h);break;case 59:A+=";";default:if(Tl(L=Jm(A,e,t,p,v,o,d,F,I=[],P=[],x),l),b===123)if(v===0)sc(A,e,L,L,I,l,x,d,P);else switch(_===99&&Rn(A,3)===110?100:_){case 100:case 108:case 109:case 115:sc(r,L,L,a&&Tl(Jm(r,L,L,0,0,o,d,F,o,I=[],x),P),o,P,x,d,a?I:P);break;default:sc(A,L,L,L,[""],P,0,d,P)}}p=v=y=0,w=S=1,F=A="",x=u;break;case 58:x=1+Vi(A),y=M;default:if(w<1){if(b==123)--w;else if(b==125&&w++==0&&$x()==125)continue}switch(A+=Cc(b),b*w){case 38:S=v>0?1:(A+="\f",-1);break;case 44:d[p++]=(Vi(A)-1)*S,S=1;break;case 64:qi()===45&&(A+=ac(ai())),_=qi(),v=x=Vi(F=A+=eA(rc())),b++;break;case 45:M===45&&Vi(A)==2&&(w=0)}}return l}function Jm(r,e,t,a,o,l,u,d,h,p,v){for(var x=o-1,_=o===0?l:[""],y=Jd(_),M=0,w=0,g=0;M<a;++M)for(var S=0,b=co(r,x+1,x=Wx(w=u[M])),F=r;S<y;++S)(F=Sg(w>0?_[S]+" "+b:Lt(b,/&\f/g,_[S])))&&(h[g++]=F);return Pc(r,e,t,o===0?Kd:d,h,p,v)}function nA(r,e,t){return Pc(r,e,t,xg,Cc(Qx()),co(r,2,-2),0)}function e0(r,e,t,a){return Pc(r,e,t,Zd,co(r,0,a),co(r,a+1,-1),a)}function rs(r,e){for(var t="",a=Jd(r),o=0;o<a;o++)t+=e(r[o],o,r,e)||"";return t}function iA(r,e,t,a){switch(r.type){case Vx:if(r.children.length)break;case Hx:case Zd:return r.return=r.return||r.value;case xg:return"";case Ag:return r.return=r.value+"{"+rs(r.children,a)+"}";case Kd:r.value=r.props.join(",")}return Vi(t=rs(r.children,a))?r.return=r.value+"{"+t+"}":""}function rA(r){var e=Jd(r);return function(t,a,o,l){for(var u="",d=0;d<e;d++)u+=r[d](t,a,o,l)||"";return u}}function aA(r){return function(e){e.root||(e=e.return)&&r(e)}}function sA(r){var e=Object.create(null);return function(t){return e[t]===void 0&&(e[t]=r(t)),e[t]}}var oA=function(e,t,a){for(var o=0,l=0;o=l,l=qi(),o===38&&l===12&&(t[a]=1),!uo(l);)ai();return go(e,Zn)},lA=function(e,t){var a=-1,o=44;do switch(uo(o)){case 0:o===38&&qi()===12&&(t[a]=1),e[a]+=oA(Zn-1,t,a);break;case 2:e[a]+=ac(o);break;case 4:if(o===44){e[++a]=qi()===58?"&\f":"",t[a]=e[a].length;break}default:e[a]+=Cc(o)}while(o=ai());return e},cA=function(e,t){return Eg(lA(Mg(e),t))},t0=new WeakMap,uA=function(e){if(!(e.type!=="rule"||!e.parent||e.length<1)){for(var t=e.value,a=e.parent,o=e.column===a.column&&e.line===a.line;a.type!=="rule";)if(a=a.parent,!a)return;if(!(e.props.length===1&&t.charCodeAt(0)!==58&&!t0.get(a))&&!o){t0.set(e,!0);for(var l=[],u=cA(t,l),d=a.props,h=0,p=0;h<u.length;h++)for(var v=0;v<d.length;v++,p++)e.props[p]=l[h]?u[h].replace(/&\f/g,d[v]):d[v]+" "+u[h]}}},fA=function(e){if(e.type==="decl"){var t=e.value;t.charCodeAt(0)===108&&t.charCodeAt(2)===98&&(e.return="",e.value="")}};function wg(r,e){switch(Yx(r,e)){case 5103:return Pt+"print-"+r+r;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 6391:case 5879:case 5623:case 6135:case 4599:case 4855:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:return Pt+r+r;case 5349:case 4246:case 4810:case 6968:case 2756:return Pt+r+vc+r+Fn+r+r;case 6828:case 4268:return Pt+r+Fn+r+r;case 6165:return Pt+r+Fn+"flex-"+r+r;case 5187:return Pt+r+Lt(r,/(\w+).+(:[^]+)/,Pt+"box-$1$2"+Fn+"flex-$1$2")+r;case 5443:return Pt+r+Fn+"flex-item-"+Lt(r,/flex-|-self/,"")+r;case 4675:return Pt+r+Fn+"flex-line-pack"+Lt(r,/align-content|flex-|-self/,"")+r;case 5548:return Pt+r+Fn+Lt(r,"shrink","negative")+r;case 5292:return Pt+r+Fn+Lt(r,"basis","preferred-size")+r;case 6060:return Pt+"box-"+Lt(r,"-grow","")+Pt+r+Fn+Lt(r,"grow","positive")+r;case 4554:return Pt+Lt(r,/([^-])(transform)/g,"$1"+Pt+"$2")+r;case 6187:return Lt(Lt(Lt(r,/(zoom-|grab)/,Pt+"$1"),/(image-set)/,Pt+"$1"),r,"")+r;case 5495:case 3959:return Lt(r,/(image-set\([^]*)/,Pt+"$1$`$1");case 4968:return Lt(Lt(r,/(.+:)(flex-)?(.*)/,Pt+"box-pack:$3"+Fn+"flex-pack:$3"),/s.+-b[^;]+/,"justify")+Pt+r+r;case 4095:case 3583:case 4068:case 2532:return Lt(r,/(.+)-inline(.+)/,Pt+"$1$2")+r;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(Vi(r)-1-e>6)switch(Rn(r,e+1)){case 109:if(Rn(r,e+4)!==45)break;case 102:return Lt(r,/(.+:)(.+)-([^]+)/,"$1"+Pt+"$2-$3$1"+vc+(Rn(r,e+3)==108?"$3":"$2-$3"))+r;case 115:return~Jf(r,"stretch")?wg(Lt(r,"stretch","fill-available"),e)+r:r}break;case 4949:if(Rn(r,e+1)!==115)break;case 6444:switch(Rn(r,Vi(r)-3-(~Jf(r,"!important")&&10))){case 107:return Lt(r,":",":"+Pt)+r;case 101:return Lt(r,/(.+:)([^;!]+)(;|!.+)?/,"$1"+Pt+(Rn(r,14)===45?"inline-":"")+"box$3$1"+Pt+"$2$3$1"+Fn+"$2box$3")+r}break;case 5936:switch(Rn(r,e+11)){case 114:return Pt+r+Fn+Lt(r,/[svh]\w+-[tblr]{2}/,"tb")+r;case 108:return Pt+r+Fn+Lt(r,/[svh]\w+-[tblr]{2}/,"tb-rl")+r;case 45:return Pt+r+Fn+Lt(r,/[svh]\w+-[tblr]{2}/,"lr")+r}return Pt+r+Fn+r+r}return r}var dA=function(e,t,a,o){if(e.length>-1&&!e.return)switch(e.type){case Zd:e.return=wg(e.value,e.length);break;case Ag:return rs([eo(e,{value:Lt(e.value,"@","@"+Pt)})],o);case Kd:if(e.length)return jx(e.props,function(l){switch(qx(l,/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":return rs([eo(e,{props:[Lt(l,/:(read-\w+)/,":"+vc+"$1")]})],o);case"::placeholder":return rs([eo(e,{props:[Lt(l,/:(plac\w+)/,":"+Pt+"input-$1")]}),eo(e,{props:[Lt(l,/:(plac\w+)/,":"+vc+"$1")]}),eo(e,{props:[Lt(l,/:(plac\w+)/,Fn+"input-$1")]})],o)}return""})}},hA=[dA],pA=function(e){var t=e.key;if(t==="css"){var a=document.querySelectorAll("style[data-emotion]:not([data-s])");Array.prototype.forEach.call(a,function(w){var g=w.getAttribute("data-emotion");g.indexOf(" ")!==-1&&(document.head.appendChild(w),w.setAttribute("data-s",""))})}var o=e.stylisPlugins||hA,l={},u,d=[];u=e.container||document.head,Array.prototype.forEach.call(document.querySelectorAll('style[data-emotion^="'+t+' "]'),function(w){for(var g=w.getAttribute("data-emotion").split(" "),S=1;S<g.length;S++)l[g[S]]=!0;d.push(w)});var h,p=[uA,fA];{var v,x=[iA,aA(function(w){v.insert(w)})],_=rA(p.concat(o,x)),y=function(g){return rs(tA(g),_)};h=function(g,S,b,F){v=b,y(g?g+"{"+S.styles+"}":S.styles),F&&(M.inserted[S.name]=!0)}}var M={key:t,sheet:new Gx({key:t,container:u,nonce:e.nonce,speedy:e.speedy,prepend:e.prepend,insertionPoint:e.insertionPoint}),nonce:e.nonce,inserted:l,registered:{},insert:h};return M.sheet.hydrate(d),M},vf={exports:{}},It={};/** @license React v16.13.1
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var n0;function mA(){if(n0)return It;n0=1;var r=typeof Symbol=="function"&&Symbol.for,e=r?Symbol.for("react.element"):60103,t=r?Symbol.for("react.portal"):60106,a=r?Symbol.for("react.fragment"):60107,o=r?Symbol.for("react.strict_mode"):60108,l=r?Symbol.for("react.profiler"):60114,u=r?Symbol.for("react.provider"):60109,d=r?Symbol.for("react.context"):60110,h=r?Symbol.for("react.async_mode"):60111,p=r?Symbol.for("react.concurrent_mode"):60111,v=r?Symbol.for("react.forward_ref"):60112,x=r?Symbol.for("react.suspense"):60113,_=r?Symbol.for("react.suspense_list"):60120,y=r?Symbol.for("react.memo"):60115,M=r?Symbol.for("react.lazy"):60116,w=r?Symbol.for("react.block"):60121,g=r?Symbol.for("react.fundamental"):60117,S=r?Symbol.for("react.responder"):60118,b=r?Symbol.for("react.scope"):60119;function F(P){if(typeof P=="object"&&P!==null){var L=P.$$typeof;switch(L){case e:switch(P=P.type,P){case h:case p:case a:case l:case o:case x:return P;default:switch(P=P&&P.$$typeof,P){case d:case v:case M:case y:case u:return P;default:return L}}case t:return L}}}function I(P){return F(P)===p}return It.AsyncMode=h,It.ConcurrentMode=p,It.ContextConsumer=d,It.ContextProvider=u,It.Element=e,It.ForwardRef=v,It.Fragment=a,It.Lazy=M,It.Memo=y,It.Portal=t,It.Profiler=l,It.StrictMode=o,It.Suspense=x,It.isAsyncMode=function(P){return I(P)||F(P)===h},It.isConcurrentMode=I,It.isContextConsumer=function(P){return F(P)===d},It.isContextProvider=function(P){return F(P)===u},It.isElement=function(P){return typeof P=="object"&&P!==null&&P.$$typeof===e},It.isForwardRef=function(P){return F(P)===v},It.isFragment=function(P){return F(P)===a},It.isLazy=function(P){return F(P)===M},It.isMemo=function(P){return F(P)===y},It.isPortal=function(P){return F(P)===t},It.isProfiler=function(P){return F(P)===l},It.isStrictMode=function(P){return F(P)===o},It.isSuspense=function(P){return F(P)===x},It.isValidElementType=function(P){return typeof P=="string"||typeof P=="function"||P===a||P===p||P===l||P===o||P===x||P===_||typeof P=="object"&&P!==null&&(P.$$typeof===M||P.$$typeof===y||P.$$typeof===u||P.$$typeof===d||P.$$typeof===v||P.$$typeof===g||P.$$typeof===S||P.$$typeof===b||P.$$typeof===w)},It.typeOf=F,It}var i0;function gA(){return i0||(i0=1,vf.exports=mA()),vf.exports}var _f,r0;function vA(){if(r0)return _f;r0=1;var r=gA(),e={childContextTypes:!0,contextType:!0,contextTypes:!0,defaultProps:!0,displayName:!0,getDefaultProps:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,mixins:!0,propTypes:!0,type:!0},t={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},a={$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},o={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},l={};l[r.ForwardRef]=a,l[r.Memo]=o;function u(M){return r.isMemo(M)?o:l[M.$$typeof]||e}var d=Object.defineProperty,h=Object.getOwnPropertyNames,p=Object.getOwnPropertySymbols,v=Object.getOwnPropertyDescriptor,x=Object.getPrototypeOf,_=Object.prototype;function y(M,w,g){if(typeof w!="string"){if(_){var S=x(w);S&&S!==_&&y(M,S,g)}var b=h(w);p&&(b=b.concat(p(w)));for(var F=u(M),I=u(w),P=0;P<b.length;++P){var L=b[P];if(!t[L]&&!(g&&g[L])&&!(I&&I[L])&&!(F&&F[L])){var A=v(w,L);try{d(M,L,A)}catch{}}}}return M}return _f=y,_f}vA();var _A=!0;function Tg(r,e,t){var a="";return t.split(" ").forEach(function(o){r[o]!==void 0?e.push(r[o]+";"):o&&(a+=o+" ")}),a}var eh=function(e,t,a){var o=e.key+"-"+t.name;(a===!1||_A===!1)&&e.registered[o]===void 0&&(e.registered[o]=t.styles)},Rg=function(e,t,a){eh(e,t,a);var o=e.key+"-"+t.name;if(e.inserted[t.name]===void 0){var l=t;do e.insert(t===l?"."+o:"",l,e.sheet,!0),l=l.next;while(l!==void 0)}};function xA(r){for(var e=0,t,a=0,o=r.length;o>=4;++a,o-=4)t=r.charCodeAt(a)&255|(r.charCodeAt(++a)&255)<<8|(r.charCodeAt(++a)&255)<<16|(r.charCodeAt(++a)&255)<<24,t=(t&65535)*1540483477+((t>>>16)*59797<<16),t^=t>>>24,e=(t&65535)*1540483477+((t>>>16)*59797<<16)^(e&65535)*1540483477+((e>>>16)*59797<<16);switch(o){case 3:e^=(r.charCodeAt(a+2)&255)<<16;case 2:e^=(r.charCodeAt(a+1)&255)<<8;case 1:e^=r.charCodeAt(a)&255,e=(e&65535)*1540483477+((e>>>16)*59797<<16)}return e^=e>>>13,e=(e&65535)*1540483477+((e>>>16)*59797<<16),((e^e>>>15)>>>0).toString(36)}var AA={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,boxFlex:1,boxFlexGroup:1,boxOrdinalGroup:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexPositive:1,flexShrink:1,flexNegative:1,flexOrder:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,msGridRow:1,msGridRowSpan:1,msGridColumn:1,msGridColumnSpan:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1},SA=/[A-Z]|^ms/g,yA=/_EMO_([^_]+?)_([^]*?)_EMO_/g,Cg=function(e){return e.charCodeAt(1)===45},a0=function(e){return e!=null&&typeof e!="boolean"},xf=sA(function(r){return Cg(r)?r:r.replace(SA,"-$&").toLowerCase()}),s0=function(e,t){switch(e){case"animation":case"animationName":if(typeof t=="string")return t.replace(yA,function(a,o,l){return Wi={name:o,styles:l,next:Wi},o})}return AA[e]!==1&&!Cg(e)&&typeof t=="number"&&t!==0?t+"px":t};function fo(r,e,t){if(t==null)return"";var a=t;if(a.__emotion_styles!==void 0)return a;switch(typeof t){case"boolean":return"";case"object":{var o=t;if(o.anim===1)return Wi={name:o.name,styles:o.styles,next:Wi},o.name;var l=t;if(l.styles!==void 0){var u=l.next;if(u!==void 0)for(;u!==void 0;)Wi={name:u.name,styles:u.styles,next:Wi},u=u.next;var d=l.styles+";";return d}return MA(r,e,t)}case"function":{if(r!==void 0){var h=Wi,p=t(r);return Wi=h,fo(r,e,p)}break}}var v=t;if(e==null)return v;var x=e[v];return x!==void 0?x:v}function MA(r,e,t){var a="";if(Array.isArray(t))for(var o=0;o<t.length;o++)a+=fo(r,e,t[o])+";";else for(var l in t){var u=t[l];if(typeof u!="object"){var d=u;e!=null&&e[d]!==void 0?a+=l+"{"+e[d]+"}":a0(d)&&(a+=xf(l)+":"+s0(l,d)+";")}else if(Array.isArray(u)&&typeof u[0]=="string"&&(e==null||e[u[0]]===void 0))for(var h=0;h<u.length;h++)a0(u[h])&&(a+=xf(l)+":"+s0(l,u[h])+";");else{var p=fo(r,e,u);switch(l){case"animation":case"animationName":{a+=xf(l)+":"+p+";";break}default:a+=l+"{"+p+"}"}}}return a}var o0=/label:\s*([^\s;{]+)\s*(;|$)/g,Wi;function th(r,e,t){if(r.length===1&&typeof r[0]=="object"&&r[0]!==null&&r[0].styles!==void 0)return r[0];var a=!0,o="";Wi=void 0;var l=r[0];if(l==null||l.raw===void 0)a=!1,o+=fo(t,e,l);else{var u=l;o+=u[0]}for(var d=1;d<r.length;d++)if(o+=fo(t,e,r[d]),a){var h=l;o+=h[d]}o0.lastIndex=0;for(var p="",v;(v=o0.exec(o))!==null;)p+="-"+v[1];var x=xA(o)+p;return{name:x,styles:o,next:Wi}}var EA=function(e){return e()},wA=Vm.useInsertionEffect?Vm.useInsertionEffect:!1,bg=wA||EA,Pg=St.createContext(typeof HTMLElement<"u"?pA({key:"css"}):null);Pg.Provider;var Lg=function(e){return St.forwardRef(function(t,a){var o=St.useContext(Pg);return e(t,o,a)})},Dg=St.createContext({}),Lc={}.hasOwnProperty,td="__EMOTION_TYPE_PLEASE_DO_NOT_USE__",Ng=function(e,t){var a={};for(var o in t)Lc.call(t,o)&&(a[o]=t[o]);return a[td]=e,a},TA=function(e){var t=e.cache,a=e.serialized,o=e.isStringTag;return eh(t,a,o),bg(function(){return Rg(t,a,o)}),null},RA=Lg(function(r,e,t){var a=r.css;typeof a=="string"&&e.registered[a]!==void 0&&(a=e.registered[a]);var o=r[td],l=[a],u="";typeof r.className=="string"?u=Tg(e.registered,l,r.className):r.className!=null&&(u=r.className+" ");var d=th(l,void 0,St.useContext(Dg));u+=e.key+"-"+d.name;var h={};for(var p in r)Lc.call(r,p)&&p!=="css"&&p!==td&&(h[p]=r[p]);return h.className=u,t&&(h.ref=t),St.createElement(St.Fragment,null,St.createElement(TA,{cache:e,serialized:d,isStringTag:typeof o=="string"}),St.createElement(o,h))}),Ig=RA,CA=O.Fragment,En=function(e,t,a){return Lc.call(t,"css")?O.jsx(Ig,Ng(e,t),a):O.jsx(e,t,a)},l0=function(e,t){var a=arguments;if(t==null||!Lc.call(t,"css"))return St.createElement.apply(void 0,a);var o=a.length,l=new Array(o);l[0]=Ig,l[1]=Ng(e,t);for(var u=2;u<o;u++)l[u]=a[u];return St.createElement.apply(null,l)};(function(r){var e;e||(e=r.JSX||(r.JSX={}))})(l0||(l0={}));function Ug(){for(var r=arguments.length,e=new Array(r),t=0;t<r;t++)e[t]=arguments[t];return th(e)}function be(){var r=Ug.apply(void 0,arguments),e="animation-"+r.name;return{name:e,styles:"@keyframes "+e+"{"+r.styles+"}",anim:1,toString:function(){return"_EMO_"+this.name+"_"+this.styles+"_EMO_"}}}var bA=function r(e){for(var t=e.length,a=0,o="";a<t;a++){var l=e[a];if(l!=null){var u=void 0;switch(typeof l){case"boolean":break;case"object":{if(Array.isArray(l))u=r(l);else{u="";for(var d in l)l[d]&&d&&(u&&(u+=" "),u+=d)}break}default:u=l}u&&(o&&(o+=" "),o+=u)}}return o};function PA(r,e,t){var a=[],o=Tg(r,a,t);return a.length<2?t:o+e(a)}var LA=function(e){var t=e.cache,a=e.serializedArr;return bg(function(){for(var o=0;o<a.length;o++)Rg(t,a[o],!1)}),null},Af=Lg(function(r,e){var t=[],a=function(){for(var h=arguments.length,p=new Array(h),v=0;v<h;v++)p[v]=arguments[v];var x=th(p,e.registered);return t.push(x),eh(e,x,!1),e.key+"-"+x.name},o=function(){for(var h=arguments.length,p=new Array(h),v=0;v<h;v++)p[v]=arguments[v];return PA(e.registered,a,bA(p))},l={css:a,cx:o,theme:St.useContext(Dg)},u=r.children(l);return St.createElement(St.Fragment,null,St.createElement(LA,{cache:e,serializedArr:t}),u)}),DA=Object.defineProperty,NA=(r,e,t)=>e in r?DA(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t,Rl=(r,e,t)=>(NA(r,typeof e!="symbol"?e+"":e,t),t),nd=new Map,Cl=new WeakMap,c0=0,IA=void 0;function UA(r){return r?(Cl.has(r)||(c0+=1,Cl.set(r,c0.toString())),Cl.get(r)):"0"}function FA(r){return Object.keys(r).sort().filter(e=>r[e]!==void 0).map(e=>`${e}_${e==="root"?UA(r.root):r[e]}`).toString()}function OA(r){let e=FA(r),t=nd.get(e);if(!t){const a=new Map;let o;const l=new IntersectionObserver(u=>{u.forEach(d=>{var h;const p=d.isIntersecting&&o.some(v=>d.intersectionRatio>=v);r.trackVisibility&&typeof d.isVisible>"u"&&(d.isVisible=p),(h=a.get(d.target))==null||h.forEach(v=>{v(p,d)})})},r);o=l.thresholds||(Array.isArray(r.threshold)?r.threshold:[r.threshold||0]),t={id:e,observer:l,elements:a},nd.set(e,t)}return t}function Fg(r,e,t={},a=IA){if(typeof window.IntersectionObserver>"u"&&a!==void 0){const h=r.getBoundingClientRect();return e(a,{isIntersecting:a,target:r,intersectionRatio:typeof t.threshold=="number"?t.threshold:0,time:0,boundingClientRect:h,intersectionRect:h,rootBounds:h}),()=>{}}const{id:o,observer:l,elements:u}=OA(t);let d=u.get(r)||[];return u.has(r)||u.set(r,d),d.push(e),l.observe(r),function(){d.splice(d.indexOf(e),1),d.length===0&&(u.delete(r),l.unobserve(r)),u.size===0&&(l.disconnect(),nd.delete(o))}}function BA(r){return typeof r.children!="function"}var u0=class extends St.Component{constructor(r){super(r),Rl(this,"node",null),Rl(this,"_unobserveCb",null),Rl(this,"handleNode",e=>{this.node&&(this.unobserve(),!e&&!this.props.triggerOnce&&!this.props.skip&&this.setState({inView:!!this.props.initialInView,entry:void 0})),this.node=e||null,this.observeNode()}),Rl(this,"handleChange",(e,t)=>{e&&this.props.triggerOnce&&this.unobserve(),BA(this.props)||this.setState({inView:e,entry:t}),this.props.onChange&&this.props.onChange(e,t)}),this.state={inView:!!r.initialInView,entry:void 0}}componentDidUpdate(r){(r.rootMargin!==this.props.rootMargin||r.root!==this.props.root||r.threshold!==this.props.threshold||r.skip!==this.props.skip||r.trackVisibility!==this.props.trackVisibility||r.delay!==this.props.delay)&&(this.unobserve(),this.observeNode())}componentWillUnmount(){this.unobserve(),this.node=null}observeNode(){if(!this.node||this.props.skip)return;const{threshold:r,root:e,rootMargin:t,trackVisibility:a,delay:o,fallbackInView:l}=this.props;this._unobserveCb=Fg(this.node,this.handleChange,{threshold:r,root:e,rootMargin:t,trackVisibility:a,delay:o},l)}unobserve(){this._unobserveCb&&(this._unobserveCb(),this._unobserveCb=null)}render(){const{children:r}=this.props;if(typeof r=="function"){const{inView:y,entry:M}=this.state;return r({inView:y,entry:M,ref:this.handleNode})}const{as:e,triggerOnce:t,threshold:a,root:o,rootMargin:l,onChange:u,skip:d,trackVisibility:h,delay:p,initialInView:v,fallbackInView:x,..._}=this.props;return St.createElement(e||"div",{ref:this.handleNode,..._},r)}};function Og({threshold:r,delay:e,trackVisibility:t,rootMargin:a,root:o,triggerOnce:l,skip:u,initialInView:d,fallbackInView:h,onChange:p}={}){var v;const[x,_]=St.useState(null),y=St.useRef(),[M,w]=St.useState({inView:!!d,entry:void 0});y.current=p,St.useEffect(()=>{if(u||!x)return;let F;return F=Fg(x,(I,P)=>{w({inView:I,entry:P}),y.current&&y.current(I,P),P.isIntersecting&&l&&F&&(F(),F=void 0)},{root:o,rootMargin:a,threshold:r,trackVisibility:t,delay:e},h),()=>{F&&F()}},[Array.isArray(r)?r.toString():r,x,o,a,l,u,t,h,e]);const g=(v=M.entry)==null?void 0:v.target,S=St.useRef();!x&&g&&!l&&!u&&S.current!==g&&(S.current=g,w({inView:!!d,entry:void 0}));const b=[_,M.inView,M.entry];return b.ref=b[0],b.inView=b[1],b.entry=b[2],b}var Sf={exports:{}},Ut={};/**
 * @license React
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var f0;function kA(){if(f0)return Ut;f0=1;var r=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),a=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),d=Symbol.for("react.server_context"),h=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),v=Symbol.for("react.suspense_list"),x=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),y=Symbol.for("react.offscreen"),M;M=Symbol.for("react.module.reference");function w(g){if(typeof g=="object"&&g!==null){var S=g.$$typeof;switch(S){case r:switch(g=g.type,g){case t:case o:case a:case p:case v:return g;default:switch(g=g&&g.$$typeof,g){case d:case u:case h:case _:case x:case l:return g;default:return S}}case e:return S}}}return Ut.ContextConsumer=u,Ut.ContextProvider=l,Ut.Element=r,Ut.ForwardRef=h,Ut.Fragment=t,Ut.Lazy=_,Ut.Memo=x,Ut.Portal=e,Ut.Profiler=o,Ut.StrictMode=a,Ut.Suspense=p,Ut.SuspenseList=v,Ut.isAsyncMode=function(){return!1},Ut.isConcurrentMode=function(){return!1},Ut.isContextConsumer=function(g){return w(g)===u},Ut.isContextProvider=function(g){return w(g)===l},Ut.isElement=function(g){return typeof g=="object"&&g!==null&&g.$$typeof===r},Ut.isForwardRef=function(g){return w(g)===h},Ut.isFragment=function(g){return w(g)===t},Ut.isLazy=function(g){return w(g)===_},Ut.isMemo=function(g){return w(g)===x},Ut.isPortal=function(g){return w(g)===e},Ut.isProfiler=function(g){return w(g)===o},Ut.isStrictMode=function(g){return w(g)===a},Ut.isSuspense=function(g){return w(g)===p},Ut.isSuspenseList=function(g){return w(g)===v},Ut.isValidElementType=function(g){return typeof g=="string"||typeof g=="function"||g===t||g===o||g===a||g===p||g===v||g===y||typeof g=="object"&&g!==null&&(g.$$typeof===_||g.$$typeof===x||g.$$typeof===l||g.$$typeof===u||g.$$typeof===h||g.$$typeof===M||g.getModuleId!==void 0)},Ut.typeOf=w,Ut}var d0;function zA(){return d0||(d0=1,Sf.exports=kA()),Sf.exports}var GA=zA();be`
  from,
  20%,
  53%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
    transform: translate3d(0, 0, 0);
  }

  40%,
  43% {
    animation-timing-function: cubic-bezier(0.755, 0.05, 0.855, 0.06);
    transform: translate3d(0, -30px, 0) scaleY(1.1);
  }

  70% {
    animation-timing-function: cubic-bezier(0.755, 0.05, 0.855, 0.06);
    transform: translate3d(0, -15px, 0) scaleY(1.05);
  }

  80% {
    transition-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
    transform: translate3d(0, 0, 0) scaleY(0.95);
  }

  90% {
    transform: translate3d(0, -4px, 0) scaleY(1.02);
  }
`;be`
  from,
  50%,
  to {
    opacity: 1;
  }

  25%,
  75% {
    opacity: 0;
  }
`;be`
  0% {
    transform: translateX(0);
  }

  6.5% {
    transform: translateX(-6px) rotateY(-9deg);
  }

  18.5% {
    transform: translateX(5px) rotateY(7deg);
  }

  31.5% {
    transform: translateX(-3px) rotateY(-5deg);
  }

  43.5% {
    transform: translateX(2px) rotateY(3deg);
  }

  50% {
    transform: translateX(0);
  }
`;be`
  0% {
    transform: scale(1);
  }

  14% {
    transform: scale(1.3);
  }

  28% {
    transform: scale(1);
  }

  42% {
    transform: scale(1.3);
  }

  70% {
    transform: scale(1);
  }
`;be`
  from,
  11.1%,
  to {
    transform: translate3d(0, 0, 0);
  }

  22.2% {
    transform: skewX(-12.5deg) skewY(-12.5deg);
  }

  33.3% {
    transform: skewX(6.25deg) skewY(6.25deg);
  }

  44.4% {
    transform: skewX(-3.125deg) skewY(-3.125deg);
  }

  55.5% {
    transform: skewX(1.5625deg) skewY(1.5625deg);
  }

  66.6% {
    transform: skewX(-0.78125deg) skewY(-0.78125deg);
  }

  77.7% {
    transform: skewX(0.390625deg) skewY(0.390625deg);
  }

  88.8% {
    transform: skewX(-0.1953125deg) skewY(-0.1953125deg);
  }
`;be`
  from {
    transform: scale3d(1, 1, 1);
  }

  50% {
    transform: scale3d(1.05, 1.05, 1.05);
  }

  to {
    transform: scale3d(1, 1, 1);
  }
`;be`
  from {
    transform: scale3d(1, 1, 1);
  }

  30% {
    transform: scale3d(1.25, 0.75, 1);
  }

  40% {
    transform: scale3d(0.75, 1.25, 1);
  }

  50% {
    transform: scale3d(1.15, 0.85, 1);
  }

  65% {
    transform: scale3d(0.95, 1.05, 1);
  }

  75% {
    transform: scale3d(1.05, 0.95, 1);
  }

  to {
    transform: scale3d(1, 1, 1);
  }
`;be`
  from,
  to {
    transform: translate3d(0, 0, 0);
  }

  10%,
  30%,
  50%,
  70%,
  90% {
    transform: translate3d(-10px, 0, 0);
  }

  20%,
  40%,
  60%,
  80% {
    transform: translate3d(10px, 0, 0);
  }
`;be`
  from,
  to {
    transform: translate3d(0, 0, 0);
  }

  10%,
  30%,
  50%,
  70%,
  90% {
    transform: translate3d(-10px, 0, 0);
  }

  20%,
  40%,
  60%,
  80% {
    transform: translate3d(10px, 0, 0);
  }
`;be`
  from,
  to {
    transform: translate3d(0, 0, 0);
  }

  10%,
  30%,
  50%,
  70%,
  90% {
    transform: translate3d(0, -10px, 0);
  }

  20%,
  40%,
  60%,
  80% {
    transform: translate3d(0, 10px, 0);
  }
`;be`
  20% {
    transform: rotate3d(0, 0, 1, 15deg);
  }

  40% {
    transform: rotate3d(0, 0, 1, -10deg);
  }

  60% {
    transform: rotate3d(0, 0, 1, 5deg);
  }

  80% {
    transform: rotate3d(0, 0, 1, -5deg);
  }

  to {
    transform: rotate3d(0, 0, 1, 0deg);
  }
`;be`
  from {
    transform: scale3d(1, 1, 1);
  }

  10%,
  20% {
    transform: scale3d(0.9, 0.9, 0.9) rotate3d(0, 0, 1, -3deg);
  }

  30%,
  50%,
  70%,
  90% {
    transform: scale3d(1.1, 1.1, 1.1) rotate3d(0, 0, 1, 3deg);
  }

  40%,
  60%,
  80% {
    transform: scale3d(1.1, 1.1, 1.1) rotate3d(0, 0, 1, -3deg);
  }

  to {
    transform: scale3d(1, 1, 1);
  }
`;be`
  from {
    transform: translate3d(0, 0, 0);
  }

  15% {
    transform: translate3d(-25%, 0, 0) rotate3d(0, 0, 1, -5deg);
  }

  30% {
    transform: translate3d(20%, 0, 0) rotate3d(0, 0, 1, 3deg);
  }

  45% {
    transform: translate3d(-15%, 0, 0) rotate3d(0, 0, 1, -3deg);
  }

  60% {
    transform: translate3d(10%, 0, 0) rotate3d(0, 0, 1, 2deg);
  }

  75% {
    transform: translate3d(-5%, 0, 0) rotate3d(0, 0, 1, -1deg);
  }

  to {
    transform: translate3d(0, 0, 0);
  }
`;const HA=be`
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
`,VA=be`
  from {
    opacity: 0;
    transform: translate3d(-100%, 100%, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,WA=be`
  from {
    opacity: 0;
    transform: translate3d(100%, 100%, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,XA=be`
  from {
    opacity: 0;
    transform: translate3d(0, -100%, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,YA=be`
  from {
    opacity: 0;
    transform: translate3d(0, -2000px, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,nh=be`
  from {
    opacity: 0;
    transform: translate3d(-100%, 0, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,qA=be`
  from {
    opacity: 0;
    transform: translate3d(-2000px, 0, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,jA=be`
  from {
    opacity: 0;
    transform: translate3d(100%, 0, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,QA=be`
  from {
    opacity: 0;
    transform: translate3d(2000px, 0, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,$A=be`
  from {
    opacity: 0;
    transform: translate3d(-100%, -100%, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,KA=be`
  from {
    opacity: 0;
    transform: translate3d(100%, -100%, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,ZA=be`
  from {
    opacity: 0;
    transform: translate3d(0, 100%, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,JA=be`
  from {
    opacity: 0;
    transform: translate3d(0, 2000px, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`;function eS({duration:r=1e3,delay:e=0,timingFunction:t="ease",keyframes:a=nh,iterationCount:o=1}){return Ug`
    animation-duration: ${r}ms;
    animation-timing-function: ${t};
    animation-delay: ${e}ms;
    animation-name: ${a};
    animation-direction: normal;
    animation-fill-mode: both;
    animation-iteration-count: ${o};

    @media (prefers-reduced-motion: reduce) {
      animation: none;
    }
  `}function tS(r){return r==null}function nS(r){return typeof r=="string"||typeof r=="number"||typeof r=="boolean"}function Bg(r,e){return t=>t?r():e()}function ho(r){return Bg(r,()=>null)}function id(r){return ho(()=>({opacity:0}))(r)}const kg=r=>{const{cascade:e=!1,damping:t=.5,delay:a=0,duration:o=1e3,fraction:l=0,keyframes:u=nh,triggerOnce:d=!1,className:h,style:p,childClassName:v,childStyle:x,children:_,onVisibilityChange:y}=r,M=St.useMemo(()=>eS({keyframes:u,duration:o}),[o,u]);return tS(_)?null:nS(_)?En(rS,{...r,animationStyles:M,children:String(_)}):GA.isFragment(_)?En(zg,{...r,animationStyles:M}):En(CA,{children:St.Children.map(_,(w,g)=>{if(!St.isValidElement(w))return null;const S=a+(e?g*o*t:0);switch(w.type){case"ol":case"ul":return En(Af,{children:({cx:b})=>En(w.type,{...w.props,className:b(h,w.props.className),style:Object.assign({},p,w.props.style),children:En(kg,{...r,children:w.props.children})})});case"li":return En(u0,{threshold:l,triggerOnce:d,onChange:y,children:({inView:b,ref:F})=>En(Af,{children:({cx:I})=>En(w.type,{...w.props,ref:F,className:I(v,w.props.className),css:ho(()=>M)(b),style:Object.assign({},x,w.props.style,id(!b),{animationDelay:S+"ms"})})})});default:return En(u0,{threshold:l,triggerOnce:d,onChange:y,children:({inView:b,ref:F})=>En("div",{ref:F,className:h,css:ho(()=>M)(b),style:Object.assign({},p,id(!b),{animationDelay:S+"ms"}),children:En(Af,{children:({cx:I})=>En(w.type,{...w.props,className:I(v,w.props.className),style:Object.assign({},x,w.props.style)})})})})}})})},iS={display:"inline-block",whiteSpace:"pre"},rS=r=>{const{animationStyles:e,cascade:t=!1,damping:a=.5,delay:o=0,duration:l=1e3,fraction:u=0,triggerOnce:d=!1,className:h,style:p,children:v,onVisibilityChange:x}=r,{ref:_,inView:y}=Og({triggerOnce:d,threshold:u,onChange:x});return Bg(()=>En("div",{ref:_,className:h,style:Object.assign({},p,iS),children:v.split("").map((M,w)=>En("span",{css:ho(()=>e)(y),style:{animationDelay:o+w*l*a+"ms"},children:M},w))}),()=>En(zg,{...r,children:v}))(t)},zg=r=>{const{animationStyles:e,fraction:t=0,triggerOnce:a=!1,className:o,style:l,children:u,onVisibilityChange:d}=r,{ref:h,inView:p}=Og({triggerOnce:a,threshold:t,onChange:d});return En("div",{ref:h,className:o,css:ho(()=>e)(p),style:Object.assign({},l,id(!p)),children:u})};be`
  from,
  20%,
  40%,
  60%,
  80%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }

  0% {
    opacity: 0;
    transform: scale3d(0.3, 0.3, 0.3);
  }

  20% {
    transform: scale3d(1.1, 1.1, 1.1);
  }

  40% {
    transform: scale3d(0.9, 0.9, 0.9);
  }

  60% {
    opacity: 1;
    transform: scale3d(1.03, 1.03, 1.03);
  }

  80% {
    transform: scale3d(0.97, 0.97, 0.97);
  }

  to {
    opacity: 1;
    transform: scale3d(1, 1, 1);
  }
`;be`
  from,
  60%,
  75%,
  90%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }

  0% {
    opacity: 0;
    transform: translate3d(0, -3000px, 0) scaleY(3);
  }

  60% {
    opacity: 1;
    transform: translate3d(0, 25px, 0) scaleY(0.9);
  }

  75% {
    transform: translate3d(0, -10px, 0) scaleY(0.95);
  }

  90% {
    transform: translate3d(0, 5px, 0) scaleY(0.985);
  }

  to {
    transform: translate3d(0, 0, 0);
  }
`;be`
  from,
  60%,
  75%,
  90%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }

  0% {
    opacity: 0;
    transform: translate3d(-3000px, 0, 0) scaleX(3);
  }

  60% {
    opacity: 1;
    transform: translate3d(25px, 0, 0) scaleX(1);
  }

  75% {
    transform: translate3d(-10px, 0, 0) scaleX(0.98);
  }

  90% {
    transform: translate3d(5px, 0, 0) scaleX(0.995);
  }

  to {
    transform: translate3d(0, 0, 0);
  }
`;be`
  from,
  60%,
  75%,
  90%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }

  from {
    opacity: 0;
    transform: translate3d(3000px, 0, 0) scaleX(3);
  }

  60% {
    opacity: 1;
    transform: translate3d(-25px, 0, 0) scaleX(1);
  }

  75% {
    transform: translate3d(10px, 0, 0) scaleX(0.98);
  }

  90% {
    transform: translate3d(-5px, 0, 0) scaleX(0.995);
  }

  to {
    transform: translate3d(0, 0, 0);
  }
`;be`
  from,
  60%,
  75%,
  90%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }

  from {
    opacity: 0;
    transform: translate3d(0, 3000px, 0) scaleY(5);
  }

  60% {
    opacity: 1;
    transform: translate3d(0, -20px, 0) scaleY(0.9);
  }

  75% {
    transform: translate3d(0, 10px, 0) scaleY(0.95);
  }

  90% {
    transform: translate3d(0, -5px, 0) scaleY(0.985);
  }

  to {
    transform: translate3d(0, 0, 0);
  }
`;be`
  20% {
    transform: scale3d(0.9, 0.9, 0.9);
  }

  50%,
  55% {
    opacity: 1;
    transform: scale3d(1.1, 1.1, 1.1);
  }

  to {
    opacity: 0;
    transform: scale3d(0.3, 0.3, 0.3);
  }
`;be`
  20% {
    transform: translate3d(0, 10px, 0) scaleY(0.985);
  }

  40%,
  45% {
    opacity: 1;
    transform: translate3d(0, -20px, 0) scaleY(0.9);
  }

  to {
    opacity: 0;
    transform: translate3d(0, 2000px, 0) scaleY(3);
  }
`;be`
  20% {
    opacity: 1;
    transform: translate3d(20px, 0, 0) scaleX(0.9);
  }

  to {
    opacity: 0;
    transform: translate3d(-2000px, 0, 0) scaleX(2);
  }
`;be`
  20% {
    opacity: 1;
    transform: translate3d(-20px, 0, 0) scaleX(0.9);
  }

  to {
    opacity: 0;
    transform: translate3d(2000px, 0, 0) scaleX(2);
  }
`;be`
  20% {
    transform: translate3d(0, -10px, 0) scaleY(0.985);
  }

  40%,
  45% {
    opacity: 1;
    transform: translate3d(0, 20px, 0) scaleY(0.9);
  }

  to {
    opacity: 0;
    transform: translate3d(0, -2000px, 0) scaleY(3);
  }
`;const aS=be`
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
  }
`,sS=be`
  from {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }

  to {
    opacity: 0;
    transform: translate3d(-100%, 100%, 0);
  }
`,oS=be`
  from {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }

  to {
    opacity: 0;
    transform: translate3d(100%, 100%, 0);
  }
`,lS=be`
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
    transform: translate3d(0, 100%, 0);
  }
`,cS=be`
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
    transform: translate3d(0, 2000px, 0);
  }
`,uS=be`
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
    transform: translate3d(-100%, 0, 0);
  }
`,fS=be`
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
    transform: translate3d(-2000px, 0, 0);
  }
`,dS=be`
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
    transform: translate3d(100%, 0, 0);
  }
`,hS=be`
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
    transform: translate3d(2000px, 0, 0);
  }
`,pS=be`
  from {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }

  to {
    opacity: 0;
    transform: translate3d(-100%, -100%, 0);
  }
`,mS=be`
  from {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }

  to {
    opacity: 0;
    transform: translate3d(100%, -100%, 0);
  }
`,gS=be`
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
    transform: translate3d(0, -100%, 0);
  }
`,vS=be`
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
    transform: translate3d(0, -2000px, 0);
  }
`;function _S(r,e,t){switch(t){case"bottom-left":return e?sS:VA;case"bottom-right":return e?oS:WA;case"down":return r?e?cS:YA:e?lS:XA;case"left":return r?e?fS:qA:e?uS:nh;case"right":return r?e?hS:QA:e?dS:jA;case"top-left":return e?pS:$A;case"top-right":return e?mS:KA;case"up":return r?e?vS:JA:e?gS:ZA;default:return e?aS:HA}}const Pi=r=>{const{big:e=!1,direction:t,reverse:a=!1,...o}=r,l=St.useMemo(()=>_S(e,a,t),[e,t,a]);return En(kg,{keyframes:l,...o})};be`
  from {
    transform: perspective(400px) scale3d(1, 1, 1) translate3d(0, 0, 0) rotate3d(0, 1, 0, -360deg);
    animation-timing-function: ease-out;
  }

  40% {
    transform: perspective(400px) scale3d(1, 1, 1) translate3d(0, 0, 150px)
      rotate3d(0, 1, 0, -190deg);
    animation-timing-function: ease-out;
  }

  50% {
    transform: perspective(400px) scale3d(1, 1, 1) translate3d(0, 0, 150px)
      rotate3d(0, 1, 0, -170deg);
    animation-timing-function: ease-in;
  }

  80% {
    transform: perspective(400px) scale3d(0.95, 0.95, 0.95) translate3d(0, 0, 0)
      rotate3d(0, 1, 0, 0deg);
    animation-timing-function: ease-in;
  }

  to {
    transform: perspective(400px) scale3d(1, 1, 1) translate3d(0, 0, 0) rotate3d(0, 1, 0, 0deg);
    animation-timing-function: ease-in;
  }
`;be`
  from {
    transform: perspective(400px) rotate3d(1, 0, 0, 90deg);
    animation-timing-function: ease-in;
    opacity: 0;
  }

  40% {
    transform: perspective(400px) rotate3d(1, 0, 0, -20deg);
    animation-timing-function: ease-in;
  }

  60% {
    transform: perspective(400px) rotate3d(1, 0, 0, 10deg);
    opacity: 1;
  }

  80% {
    transform: perspective(400px) rotate3d(1, 0, 0, -5deg);
  }

  to {
    transform: perspective(400px);
  }
`;be`
  from {
    transform: perspective(400px) rotate3d(0, 1, 0, 90deg);
    animation-timing-function: ease-in;
    opacity: 0;
  }

  40% {
    transform: perspective(400px) rotate3d(0, 1, 0, -20deg);
    animation-timing-function: ease-in;
  }

  60% {
    transform: perspective(400px) rotate3d(0, 1, 0, 10deg);
    opacity: 1;
  }

  80% {
    transform: perspective(400px) rotate3d(0, 1, 0, -5deg);
  }

  to {
    transform: perspective(400px);
  }
`;be`
  from {
    transform: perspective(400px);
  }

  30% {
    transform: perspective(400px) rotate3d(1, 0, 0, -20deg);
    opacity: 1;
  }

  to {
    transform: perspective(400px) rotate3d(1, 0, 0, 90deg);
    opacity: 0;
  }
`;be`
  from {
    transform: perspective(400px);
  }

  30% {
    transform: perspective(400px) rotate3d(0, 1, 0, -15deg);
    opacity: 1;
  }

  to {
    transform: perspective(400px) rotate3d(0, 1, 0, 90deg);
    opacity: 0;
  }
`;be`
  0% {
    animation-timing-function: ease-in-out;
  }

  20%,
  60% {
    transform: rotate3d(0, 0, 1, 80deg);
    animation-timing-function: ease-in-out;
  }

  40%,
  80% {
    transform: rotate3d(0, 0, 1, 60deg);
    animation-timing-function: ease-in-out;
    opacity: 1;
  }

  to {
    transform: translate3d(0, 700px, 0);
    opacity: 0;
  }
`;be`
  from {
    opacity: 0;
    transform: scale(0.1) rotate(30deg);
    transform-origin: center bottom;
  }

  50% {
    transform: rotate(-10deg);
  }

  70% {
    transform: rotate(3deg);
  }

  to {
    opacity: 1;
    transform: scale(1);
  }
`;be`
  from {
    opacity: 0;
    transform: translate3d(-100%, 0, 0) rotate3d(0, 0, 1, -120deg);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`;be`
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
    transform: translate3d(100%, 0, 0) rotate3d(0, 0, 1, 120deg);
  }
`;be`
  from {
    transform: rotate3d(0, 0, 1, -200deg);
    opacity: 0;
  }

  to {
    transform: translate3d(0, 0, 0);
    opacity: 1;
  }
`;be`
  from {
    transform: rotate3d(0, 0, 1, -45deg);
    opacity: 0;
  }

  to {
    transform: translate3d(0, 0, 0);
    opacity: 1;
  }
`;be`
  from {
    transform: rotate3d(0, 0, 1, 45deg);
    opacity: 0;
  }

  to {
    transform: translate3d(0, 0, 0);
    opacity: 1;
  }
`;be`
  from {
    transform: rotate3d(0, 0, 1, 45deg);
    opacity: 0;
  }

  to {
    transform: translate3d(0, 0, 0);
    opacity: 1;
  }
`;be`
  from {
    transform: rotate3d(0, 0, 1, -90deg);
    opacity: 0;
  }

  to {
    transform: translate3d(0, 0, 0);
    opacity: 1;
  }
`;be`
  from {
    opacity: 1;
  }

  to {
    transform: rotate3d(0, 0, 1, 200deg);
    opacity: 0;
  }
`;be`
  from {
    opacity: 1;
  }

  to {
    transform: rotate3d(0, 0, 1, 45deg);
    opacity: 0;
  }
`;be`
  from {
    opacity: 1;
  }

  to {
    transform: rotate3d(0, 0, 1, -45deg);
    opacity: 0;
  }
`;be`
  from {
    opacity: 1;
  }

  to {
    transform: rotate3d(0, 0, 1, -45deg);
    opacity: 0;
  }
`;be`
  from {
    opacity: 1;
  }

  to {
    transform: rotate3d(0, 0, 1, 90deg);
    opacity: 0;
  }
`;be`
  from {
    transform: translate3d(0, -100%, 0);
    visibility: visible;
  }

  to {
    transform: translate3d(0, 0, 0);
  }
`;be`
  from {
    transform: translate3d(-100%, 0, 0);
    visibility: visible;
  }

  to {
    transform: translate3d(0, 0, 0);
  }
`;be`
  from {
    transform: translate3d(100%, 0, 0);
    visibility: visible;
  }

  to {
    transform: translate3d(0, 0, 0);
  }
`;be`
  from {
    transform: translate3d(0, 100%, 0);
    visibility: visible;
  }

  to {
    transform: translate3d(0, 0, 0);
  }
`;be`
  from {
    transform: translate3d(0, 0, 0);
  }

  to {
    visibility: hidden;
    transform: translate3d(0, 100%, 0);
  }
`;be`
  from {
    transform: translate3d(0, 0, 0);
  }

  to {
    visibility: hidden;
    transform: translate3d(-100%, 0, 0);
  }
`;be`
  from {
    transform: translate3d(0, 0, 0);
  }

  to {
    visibility: hidden;
    transform: translate3d(100%, 0, 0);
  }
`;be`
  from {
    transform: translate3d(0, 0, 0);
  }

  to {
    visibility: hidden;
    transform: translate3d(0, -100%, 0);
  }
`;be`
  from {
    opacity: 0;
    transform: scale3d(0.3, 0.3, 0.3);
  }

  50% {
    opacity: 1;
  }
`;be`
  from {
    opacity: 0;
    transform: scale3d(0.1, 0.1, 0.1) translate3d(0, -1000px, 0);
    animation-timing-function: cubic-bezier(0.55, 0.055, 0.675, 0.19);
  }

  60% {
    opacity: 1;
    transform: scale3d(0.475, 0.475, 0.475) translate3d(0, 60px, 0);
    animation-timing-function: cubic-bezier(0.175, 0.885, 0.32, 1);
  }
`;be`
  from {
    opacity: 0;
    transform: scale3d(0.1, 0.1, 0.1) translate3d(-1000px, 0, 0);
    animation-timing-function: cubic-bezier(0.55, 0.055, 0.675, 0.19);
  }

  60% {
    opacity: 1;
    transform: scale3d(0.475, 0.475, 0.475) translate3d(10px, 0, 0);
    animation-timing-function: cubic-bezier(0.175, 0.885, 0.32, 1);
  }
`;be`
  from {
    opacity: 0;
    transform: scale3d(0.1, 0.1, 0.1) translate3d(1000px, 0, 0);
    animation-timing-function: cubic-bezier(0.55, 0.055, 0.675, 0.19);
  }

  60% {
    opacity: 1;
    transform: scale3d(0.475, 0.475, 0.475) translate3d(-10px, 0, 0);
    animation-timing-function: cubic-bezier(0.175, 0.885, 0.32, 1);
  }
`;be`
  from {
    opacity: 0;
    transform: scale3d(0.1, 0.1, 0.1) translate3d(0, 1000px, 0);
    animation-timing-function: cubic-bezier(0.55, 0.055, 0.675, 0.19);
  }

  60% {
    opacity: 1;
    transform: scale3d(0.475, 0.475, 0.475) translate3d(0, -60px, 0);
    animation-timing-function: cubic-bezier(0.175, 0.885, 0.32, 1);
  }
`;be`
  from {
    opacity: 1;
  }

  50% {
    opacity: 0;
    transform: scale3d(0.3, 0.3, 0.3);
  }

  to {
    opacity: 0;
  }
`;be`
  40% {
    opacity: 1;
    transform: scale3d(0.475, 0.475, 0.475) translate3d(0, -60px, 0);
    animation-timing-function: cubic-bezier(0.55, 0.055, 0.675, 0.19);
  }

  to {
    opacity: 0;
    transform: scale3d(0.1, 0.1, 0.1) translate3d(0, 2000px, 0);
    animation-timing-function: cubic-bezier(0.175, 0.885, 0.32, 1);
  }
`;be`
  40% {
    opacity: 1;
    transform: scale3d(0.475, 0.475, 0.475) translate3d(42px, 0, 0);
  }

  to {
    opacity: 0;
    transform: scale(0.1) translate3d(-2000px, 0, 0);
  }
`;be`
  40% {
    opacity: 1;
    transform: scale3d(0.475, 0.475, 0.475) translate3d(-42px, 0, 0);
  }

  to {
    opacity: 0;
    transform: scale(0.1) translate3d(2000px, 0, 0);
  }
`;be`
  40% {
    opacity: 1;
    transform: scale3d(0.475, 0.475, 0.475) translate3d(0, 60px, 0);
    animation-timing-function: cubic-bezier(0.55, 0.055, 0.675, 0.19);
  }

  to {
    opacity: 0;
    transform: scale3d(0.1, 0.1, 0.1) translate3d(0, -2000px, 0);
    animation-timing-function: cubic-bezier(0.175, 0.885, 0.32, 1);
  }
`;const xS="/assets/portrait-QTGEDldA.jpg",AS="/assets/work1-3LdaxMN9.jpg",SS="/assets/work2-C6BslE7f.jpg",yS="/assets/work3-Bjc4m6kq.jpg",MS="/assets/work4-CtRcW7d7.jpg",ES="/assets/work5-C8w2NjKl.jpg",wS="/assets/work6-D-jGCRm8.jpg",TS="/assets/work7-M3vi-3HZ.jpg",RS="/assets/work8-CWvmS85z.jpg",CS="/assets/work9-C0QGPIbt.jpg",bS="/assets/work10-C-_AljJP.jpg",PS="/assets/work11-DqdgrQna.jpg",LS="/assets/work12-DoxJIA-l.jpg",DS="/assets/work13-MmBnWxyj.jpg",NS="/assets/work14-DqFdY9Cz.jpg",IS="/assets/work15-b1bw3aXq.jpg",US="/assets/work16-aFx2EOqU.jpg",FS="/assets/work17-BIeDlUAo.jpg",OS="/assets/work18-BiJTfXwV.jpg",BS="/assets/work19-BFcm2mUA.jpg",kS="/assets/work20-BhlbmqVc.jpg",zS="/assets/work21-C8bb0AVV.jpg",GS="/assets/work22-81bfuMCG.jpg",HS="/assets/work23-CJMKcpfU.jpg",VS="/assets/work24-Coo61_lP.jpg",WS="/assets/codepen1-Dha8gpXx.png",XS="/assets/codepen2-L1qFVogk.png",YS="/assets/codepen3-B1qz0N0Q.png",qS="/assets/bbc-XgwbsCNd.png",jS="/assets/coachella-CahPu9Nn.png",QS="data:image/svg+xml,%3csvg%20id='logosandtypes_com'%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20150%20150'%3e%3cpath%20d='M0%200h150v150H0V0z'%20fill='none'/%3e%3cpath%20d='M70.2%20129.7V68.3l14.3%2010.4-6%2018.1L94%2085.6l15.5%2011.2-5.9-18.1%2015.3-11.4H99.8L93.9%2049l-6%2018.3H70.2v-46c21.7%203.1%2040.6%2012.4%2053.2%2033.2h1.6V17.6H22.4l11.1%208.1v99.9l-11.1%208.1h105.8V93h-2c-17%2026.6-33.6%2034.4-56%2036.7'%20fill-rule='evenodd'%20clip-rule='evenodd'%20fill='%23231f20'/%3e%3c/svg%3e",$S="/assets/gardenmuseum-DEsqFwYD.png",KS="/assets/girlswhocode-Cd7Jnrx0.png",ZS="data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='utf-8'?%3e%3c!--%20Generator:%20Adobe%20Illustrator%2023.1.1,%20SVG%20Export%20Plug-In%20.%20SVG%20Version:%206.00%20Build%200)%20--%3e%3csvg%20version='1.1'%20id='Layer_1'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%20x='0px'%20y='0px'%20viewBox='0%200%20567.2%20128.3'%20style='enable-background:new%200%200%20567.2%20128.3;'%20xml:space='preserve'%3e%3cg%3e%3cpolygon%20points='131.1,118.5%20111.6,118.5%20111.7,0%2086.8,0%2086.8,125.8%20112.2,125.8%20112.2,125.8%20131.1,125.8%20'/%3e%3cg%3e%3cpath%20d='M165.4,0L136,125.8l7.5,0l12.7-54.5h25l10.4,54.5h24.8L188.5,0H165.4%20M158,64.1l12.1-51.6l9.8,51.6H158z'/%3e%3c/g%3e%3cpolyline%20points='288.1,0%20268,86.7%20250,0%20229.9,0%20229.9,0%20222.6,0.1%20222.6,125.8%20229.9,125.8%20229.9,17.4%20234.4,35.3%20254.7,125.8%20265.4,125.8%20266.6,125.8%20290.3,24.4%20290.3,125.8%20315.2,125.8%20315.2,0%20288.1,0%20'/%3e%3cpath%20d='M348.4,40.2c0,0-0.2,16.5-0.2,23.1c0,6.6,0.2,22.3,0.2,22.3c0,18.5,4.5,32.9,17,32.9c12.4,0,17-14.4,17-32.9%20c0,0,0.2-15.7,0.2-22.3c0-6.6-0.2-23.1-0.2-23.1c0-18.5-4.5-32.8-17-32.8C352.9,7.3,348.4,21.6,348.4,40.2%20M407.4,62.8%20c0,61-35.3,63-42,63c-6.7,0-42-1.8-42-62.9S358.6,0,365.3,0C372.1,0,407.4,1.7,407.4,62.8'/%3e%3cpath%20d='M459.6,117.2c19.2,0,17.6-34.4,17.6-34.4c0-9.4,0-82.1,0-82.8h7.3c0,0.7,0.7,73.4,0.7,82.8c0,1.1,0,2.2,0,3.3%20c-0.3,10.6-1.7,23-9.2,30.8c-0.5,0.5-1,1-1.6,1.5c-8.3,7.2-21.5,8.2-31.7,6.7c-10.3-1.6-19.9-7.3-23.9-18c-3-8.1-3.2-16.9-3.2-25.5%20c0-0.1,0-81.6,0-81.6h24.8v90.6c0,0.1,0,0.2,0,0.3C440.5,90.9,440.1,117.2,459.6,117.2z'/%3e%3cpath%20d='M548.8,69.5c3.6-1.5,6.9-3,9.5-6c7.8-9.4,7.8-19.5,7.8-28.4c0-17.2-8.2-29-23.2-33.6c-0.2-0.1-0.4-0.1-0.7-0.2%20c-0.1,0-0.1,0-0.2-0.1l0,0c0,0-0.1,0-0.1,0c-0.2-0.1-0.4-0.1-0.6-0.2c0,0,0,0,0,0c-0.2-0.1-0.4-0.1-0.7-0.1c0,0-0.1,0-0.1,0%20c-0.2,0-0.4-0.1-0.7-0.1c0,0,0,0,0,0c-0.2,0-0.4-0.1-0.7-0.1c-0.1,0-0.1,0-0.2,0c-0.2,0-0.5-0.1-0.7-0.1c0,0-0.1,0-0.1,0%20c-0.2,0-0.4,0-0.6-0.1c0,0-0.1,0-0.1,0c-0.2,0-0.4,0-0.6-0.1c0,0-0.1,0-0.1,0c-0.2,0-0.3,0-0.5,0c0,0-0.1,0-0.1,0%20c-0.2,0-0.4,0-0.5,0c0,0-0.1,0-0.1,0c-0.2,0-0.3,0-0.4,0c0,0-0.1,0-0.1,0c-0.2,0-0.3,0-0.5,0c0,0-0.1,0-0.1,0c-0.1,0-0.3,0-0.4,0%20c0,0,0,0-0.1,0c-0.1,0-0.3,0-0.4,0c0,0-0.1,0-0.1,0c-0.1,0-0.2,0-0.3,0c0,0,0,0,0,0c-0.1,0-0.2,0-0.2,0c0,0,0,0,0,0%20c-0.1,0-0.1,0-0.1,0l-14.4,0l0,0h-24.7v125.8h25l0-54.5h6.2l16,54.3l0.1,0.2h26.3L548.8,69.5z%20M524,64c-0.5,0-5.7,0-5.7,0%20c0-7.1,0-56.4,0-56.3c2.1,0,4.8,0.2,6.9,0.6c13.3,2.7,18.2,16.3,18.4,27.8c0.1,6-0.2,12.6-2.5,18.3c-0.6,1.6-1.7,3-2.8,4.4%20c-1.1,1.3-2.3,2.7-3.8,3.5C531.4,64,527.5,64,524,64'/%3e%3cpath%20d='M69.5,15.8c3.2,4.9,6.7,16,6.7,32c-6.1,0-16.5,0.1-21.8,0.1v-1.4c0-5.1-0.1-6.1-0.1-6.1c0-18.7-4.1-32.8-13.4-32.8%20c-11.6,0-15.8,14.1-15.8,32.8l0,36.8c0,5.2,0.1,9.6,0.1,9.6c0,19.1,4.9,32.5,16.8,32.5c11.9,0,15.6-13.4,15.6-32.5l0.1-1%20c0.1-4.4,0.2-8,0.1-14.6c-5.8,0-12.8,0-18.6,0c0-1.7,0-5.6,0-7.3c12.9,0,25.8,0.1,38.7,0.1c0,21.6,0,40.1,0,61.7%20c-4.9,0-10.6,0-15.4,0c-0.2-20.9,0.2-13.9-0.2-20.9c-1.1,7.9-5.1,15.7-11.9,19.9c-7.3,4.6-17.1,4.4-24.9,0.7%20c-7.8-3.7-13.8-10.6-17.5-18.2c-3.8-7.8-5.6-16.5-6.7-25.1c-0.9-7.2-1.3-14.4-1-21.6C0.7,43.1,4.5,22.2,18.3,9.9%20C24.3,3.8,32.5,0,41.4,0c8.3,0,15.9,3.2,21.8,8.5c0,0,0.1,0.1,0.2,0.2C65.6,10.7,67.6,13,69.5,15.8z'/%3e%3c/g%3e%3c/svg%3e",JS="/assets/ijm-Ci6uiIth.png",ey="data:image/svg+xml,%3c?xml%20version='1.0'%20?%3e%3c!--%20Uploaded%20to:%20SVG%20Repo,%20www.svgrepo.com,%20Generator:%20SVG%20Repo%20Mixer%20Tools%20--%3e%3csvg%20fill='%23000000'%20width='800px'%20height='800px'%20viewBox='0%200%2032%2032'%20id='Camada_1'%20version='1.1'%20xml:space='preserve'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%3e%3cg%3e%3cpath%20d='M22.3,8.4c-0.8,0-1.4,0.6-1.4,1.4c0,0.8,0.6,1.4,1.4,1.4c0.8,0,1.4-0.6,1.4-1.4C23.7,9,23.1,8.4,22.3,8.4z'/%3e%3cpath%20d='M16,10.2c-3.3,0-5.9,2.7-5.9,5.9s2.7,5.9,5.9,5.9s5.9-2.7,5.9-5.9S19.3,10.2,16,10.2z%20M16,19.9c-2.1,0-3.8-1.7-3.8-3.8%20c0-2.1,1.7-3.8,3.8-3.8c2.1,0,3.8,1.7,3.8,3.8C19.8,18.2,18.1,19.9,16,19.9z'/%3e%3cpath%20d='M20.8,4h-9.5C7.2,4,4,7.2,4,11.2v9.5c0,4,3.2,7.2,7.2,7.2h9.5c4,0,7.2-3.2,7.2-7.2v-9.5C28,7.2,24.8,4,20.8,4z%20M25.7,20.8%20c0,2.7-2.2,5-5,5h-9.5c-2.7,0-5-2.2-5-5v-9.5c0-2.7,2.2-5,5-5h9.5c2.7,0,5,2.2,5,5V20.8z'/%3e%3c/g%3e%3c/svg%3e",ty="data:image/svg+xml,%3c?xml%20version='1.0'%20?%3e%3c!--%20Uploaded%20to:%20SVG%20Repo,%20www.svgrepo.com,%20Generator:%20SVG%20Repo%20Mixer%20Tools%20--%3e%3csvg%20fill='%23000000'%20width='800px'%20height='800px'%20viewBox='0%200%2032%2032'%20id='Camada_1'%20version='1.1'%20xml:space='preserve'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%3e%3cpath%20d='M5,19.5c0-4.6,2.3-9.4,5-9.4c1.5,0,2.7,0.9,4.6,3.6c-1.8,2.8-2.9,4.5-2.9,4.5c-2.4,3.8-3.2,4.6-4.5,4.6%20C5.9,22.9,5,21.7,5,19.5%20M20.7,17.8L19,15c-0.4-0.7-0.9-1.4-1.3-2c1.5-2.3,2.7-3.5,4.2-3.5c3,0,5.4,4.5,5.4,10.1%20c0,2.1-0.7,3.3-2.1,3.3S23.3,22,20.7,17.8%20M16.4,11c-2.2-2.9-4.1-4-6.3-4C5.5,7,2,13.1,2,19.5c0,4,1.9,6.5,5.1,6.5%20c2.3,0,3.9-1.1,6.9-6.3c0,0,1.2-2.2,2.1-3.7c0.3,0.5,0.6,1,0.9,1.6l1.4,2.4c2.7,4.6,4.2,6.1,6.9,6.1c3.1,0,4.8-2.6,4.8-6.7%20C30,12.6,26.4,7,22.1,7C19.8,7,18,8.8,16.4,11'/%3e%3c/svg%3e",ny="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQQAAAEKBAMAAAAGLDZJAAAACXBIWXMAAC4jAAAuIwF4pT92AAAAFVBMVEVHcEwAAAAAAAAAAAAAAAAAAAAAAADtBGx6AAAABnRSTlMAgb1FH+QRVG8gAAAIlElEQVR4Ae1cTXebOhClNc0aJy1r7LSsSdx6TdpTr92Pw9rNC/7/P+EZxyDEXM2MwLzTc568CNJId+bq6hNMHEXhExQICgQFggJBgaBAUCAoMF6Bb5tNMR5NkfFmsymp2WWJH9bH5vO8+uyq4mdf3OZnhz/vSh3w6bX+GbRSYjjP8ePZ1flPfcfVbMt6gBOqLlr72OsiNQxOqV+yH5vBdA6L3GKg4PB2AJjMYcjgePzN6xBXhMLxDw/hS79Qf8eEh4TSoEBQICgQFPj7FEjBct6Z/vHnu+vAIPEM/VWgZmeqIYQ1ph0YJUqAXaCKxlYACG+qDBikEgB+A+r1TAgCvBiT0KS9qdmlbnrxQBJBOixK0MOP5RUNrp1Vg2QQBEXubO+IC8uADkKPa/Zz3/lWJt6y7tYrpZtQLSgQFAgK/O8VaJ7EsJ/STyLRX0H8CRvb0fd+WNirj8eDP4WMQFjDCArCieV49KQg+juQFoiQa1PY+1M4EAhrEMdWRuCiCp7HphEUFkvh856wZg1vBHfLgoWHwqBAUCAoEBToFBBX1KXHEj3Ombiv+HwxsbNu5FHmpWu7SYhb5bEuTW0hlaOolm0PPMgU9MdH8dSGD2GxRRJmkHigMVEkdypuTgXD9o34YSEgkfZROF0AWJTjun1rgnDUphD0SFEnyzf2TuZcWEIgMYq3MZvNZwIKhqBAUCAoEBRwKyDdiV7KS7eHaKoLxUbVbFro24wLq+/9Tc2ddh9+tm6QVfLRJcOTVc2dce/6wnc5xuV7zGFRmSpsyv24RHF2e/VcJ4jDImfj9gr3CH62aY4aFw5ABz2DY+GkoDk4XdpSk/Hwpuo1k0/WpZtCKAkKjFXgclQux+Kn4eLNcm3mwHqpfaFzWtQe+uHWhG8n4PquV2HmZLzM27D9a32sl+XMoV/dx49VP/AgvfoPSDzl9SCqla10L9hOECv+YAWEmZ/FhAAN9JZ98yGHQQfGmnWxFgneDPxdPes+K7Tc1GeGsdyyNpL7mo/1rcSV7tBtyU7pamQ15uzbMohm7omsC8Qk0Hj+NKbNz8hTwUTmiuJ8DIXpr/QbTnE6hsHpHyxK42NiSrEkYo7uWxZPRo/Yv8b6wzOUo/qTJparDjnrO4KwZvVdGmaRsM5VhWOHYkvouVCF4Sp9b32NvU4eDldYKzOuhXLZuDVpIFgpx2Fq7AbeRmU1OxPlcAX9KVvPCZpTD5Mtnh2i+HbJl9JvKjZruco4tEj675tfLfwVMi9sk1HhtWXwFyGKJi+LtnL+IkTXPkNmSGrBtrVbMTX3UwgHiq++OCUgCG+6sgingyQfj5ZeXQTv10aj3dS+p3hPGfRPo2kop6WgYjOWndPPhAKvTfvaS+OFd8k0elg0wz7ZsPBZIdML7StfPG7wZpiRr43JhnI781feoYyW6gGJ/t/buJmUKpzNtgtmGowNd+3hLZ3UUBasXCFn7AftRvGObcfEQt3SkE6MwsJV/xo6yw5laCX20Ie5WftBt0jP2g+nH7WA7baMM/eDZk7MuC69Dgh5ddqakTNPStwnZl2XXttUWB1PM7Pt00bSjEa1LLPt04aC9M1QaqrOlRKm5exTsmlXYuk+zMw+JRsK/LTcNVXm/vDTMp07fOO/Lofi9/LeQ+F5vVquP/nyLnohh0m/oVCvLr4WD7kXi/0wbi/vs1HX92WHjKOHyoMENxhSvZ/h9ww+31twh1h9U34YCVotbvX8ixZDrop/a7iE+UWwJ8OjmkOG4GebejT+wC7UHNyL007ZDGdfflA6cI/HVOeBeZabKz1gFU/WSufgvdNBpB1NpcOFEs/u9191rUgcFHSjcbgg2M7iXMXhYKO6nG5t/NjVhwndyc+l5FbTAOdsaAlN8pJrKCRtKNdVJYPr8FYpKIgiRNFW4eZYwhaoDgsZhFpGlQyJBWkzGuhz2dZmrqlChj3EayaEe3HvudRM7pdefZPcKcgXpjqTqmRPeFZuZaB7e7EI7WRPeFinMjCzIjkzilGFZ2UlUqhLZ1S7IBdd4Vkpw5T9EGm+Vips0uecYp/cAxg0KXoiAUAFrAAwaFI8KMkAUJ7NeBQDV1GUir16ADh5ZcJzGbiKonHObkTiGYwGjXKvovZsRQoFjIaNleQNzS6RAl5NMIMolyiggZVKIMTbQUCxMqAGibzx5uYgIc8vABQpZADkNMnjsaRYqR+EB2UDh/IRrBggTlmRQkkxjKWS/BUELNMmENaQSxQSAhd3KTSLiBdj2M5AwWtOKmZlZuheUuIQRisq8WIMN5IKmal7SYkUDgTCGsSFISNwkcKeQFjDCH8iJGMjkkLR34FARghHfPQN4gwbQSHpB5DTgUKjUVDhL1FB3PYODVHrI87jxKouZ6QFek9ciBQKAuENEoWMwMURXBAIb6gEDhmBixQIQjDkAoWE4gUE/mkh6qazSBSKrmaXECCehyb5zrbsIneJlJfB89AkPgFFtzJbnoLnoSmKbnh/SNUdD/G6l2qkFXZ/1CQBknU9pkwICw1qkjArC2XkrpqwQmddRZMQIKWpqUzlbM8WyAsLQaMHOenZtiyFXkWTZCGo6wwUptjnTXiOs+Mxg1FYIzu4fkMoCykhhDdWTE8kGJq7IVg37Kazbt3+6rKrZSW+uyFYNwtNM8zKgBamxgEDKWgA2cI8Bs5c6Nwlw6h+YG7wXf0QRV9dFBIXad7uHOAvTpxLuRHr0muM1NGmxEkh+oIhDMLtqylxyOAajA0Ey/CnbMpGfbaoTfgHp1r/cIUs2lL/6yIHHIQZ/oFCPvpHNggw0aWRFRPav4y/MSkyy5g3YS7+h9JNZEDedpIZnIZkvy/q+zEttzFPVa9z+ddQOqB5b699la8rGpWIu581er4vtR6+LU8/o7G6U9eX/MYPjcPlRqoXyoMCQYGgQFAgKBAUCAoEBYICrAL/AmWF/YTft33iAAAAAElFTkSuQmCC",iy="/assets/rca-Bzp-epPw.png",ry="/assets/royalcollegeofart-DkZTOUum.png",ay="/assets/snap-Ddy7YJ95.png",sy="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAoAAAAKACAYAAAAMzckjAAAOY0lEQVR4nO3cT2sc9wHH4f0vObaLqZxEF/uQHHJIsLFfgFFwqIt7CgH7HnrpMX98CPSQvIE4YFLoqb6UmipvwVBCC6amONBeA06LXUIoMXHirHe1M2UUrbrRrCXFFOKd7/PAsvLsrKzfb2Y1H+3ObgsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOIBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP9HbZOZpyzL9CkA9uHYsWN/LsuyWxRFpyiK7vQe7XZ7sojzV41l9t+XLl365VtvvfVJbcUd1tbWfnPz5s2fHThw4JvBYDDc2NgYLC0tfbOxsdGvrfwEabd3P8RX46i25fnz53939erVD2sr0Gg9mxeAndbX15e/+OKLY+Px+HhRFJu3VkEx/QNy9utFdfv27RdbrdaeAXjjxo1fjEaj48PhsDWdiyb59NNP/+YBkKeTPgEAPNLxR93QBNWzeTY9qQQgAJG63e7YlieVAAQg0s5zAiGJAAQgkjfEkUwAAlCzqO/0BfZHAAJQs9dHiDRBWZaOgcSy8wMQyUvAJBOAANTMfvBzUyU8y7kf5iGTAAQACCMAAQDCCEAAgDACEAAgjAAEAAgjAAEAwghAAIAwAhAAIIwABAAIIwABAMIIQACAMAIQACCMAAQACCMAAQDCCEAAgDACEAAgjAAEAAgjAAEAwghAAIAwAhAAIIwABAAIIwABAMIIQACAMAIQACCMAAQACCMAAQDCCEAAgDACEAAgjAAEAAgjAAEAwghAAIAwAhAAIIwABAAIIwABAMIIQACAMAIQACCMAAQACCMAAQDCCEAAgDACEAAgjAAEAAgjAAEAwghAAIAwAhAAIIwABAAIIwABAMIIQACAMAIQACCMAAQACCMAAQDCCEAAgDACEAAgjAAEAAgjAAEAwghAAIAwAhAAIIwABAAIIwABAMIIQABq2u32pLYQaAwBCAAQRgACAIQRgAAAYXo2eJ5r164d/Pjjj1/78ssvV7vd7rj13fk+2/Mwe+7PZDLpt9vtYua2781XURSdH/P2fr8/HI1Gy9Xy6ucej8fLKysrd86ePXvt1Vdf3fMcptdff/1X1XVZlp2yLKv/r1uWZXdr2eby3f7/H3v81c84XVaNv/rZq2XTMZ06der622+//Ult4HO88cYbFz7//PNjvV5ve5/Y2Nh4orf/Xrf3er3R119/fWR1dfX2lStXfl8fdd3ly5dP3Lp1a21r7K3dvv+TsP13U42h3++Pq3kYj8eD6v7PP//8rXffffdPu9wNgCZ65513fl4dO9rtdnX0WPhLt9vdvB4MBtvX77333pmtgNv1cuTIkX9M79/pdLbnpClzc+LEiY92G//08sEHH7w4GAw+q+6zvLy8PR/zvuciXabbsdPp/Pv9998/MW/sOy8nT578qCnbf7oNq/FMv672+Xnj3nlZX1/vLy0tfW8/mJ2XJszRm2+++dq8se+8LC0tfTY7h027nDlz5rcO9nm8BAxMHW/wTKzWlgAEE4CBdr6MRHPZ1gDMIwADTc8pEgcAkEkABtvrBHIAoJkEYDABCDxK9Y74R9wENIAADFR9PEj6HKQQ+Tyu6cchAc0kBAAAwgjAQNNnhZr2JpDpeIqi8AaXLT9kHjxb+D/motXqdDp7fpA6sLgEIABAGAEIABBGAAIAhBGAAABhBCAAQBgBCAAQRgACAIQRgAAAYQQgAEAYAQgAEEYAAgCEEYAAAGEEIABAGAEIABBGAAIAhBGAAABhBCAAQBgBCAAQRgACAIQRgAAAYQQgAEAYAQgAEEYAAgCEEYAAAGEEIABAGAEIABBGAAIAhBGAAABhBCAAQBgBCAAQRgACAIQRgAAAYQQgAEAYAQgAEEYAAgCEEYAAAGEEIABAGAEIABBGAAIAhBGAAABhBCAAQBgBCAAQRgACAIQRgAAAYQQgAEAYAQgAEEYAAgCEEYAAAGEEIABAGAEIABBGAAIAhBGAAABhBCAAQBgBCAAQRgACAIQRgAAAYQQgAEAYAQgAEEYAAgCEEYAAAGEEIABAGAEIABBGAAIAhBGAAABhBCAAQBgBCAAQRgACAIQRgAAAYQQgAEAYAQgAEEYAAgCEEYAAAGEEIABAGAEIABBGAAIAhBGAAABhBCAAQBgBCAAQRgACAIQRgAAAYQQgAEAYAQgAEEYAAgCEEYAAAGEEIABAGAEIABBGAAIAhBGAAABhBCAAQBgBCAAQRgACAIQRgAAAYQQgAEAYAQgAEEYAAgCEEYAAAGEEIABAGAEIABBGAAIAhBGAAABhBCAAQBgBCAAQRgACAIQRgAAAYQQgAEAYAQgAEEYAAgCEEYAAAGEEIABAGAEIABBGAAIAhBGAAABhBCAAQBgBCAAQRgACAIQRgAAAYQQgAEAYAQgAEEYAAgCEEYAAAGEEIABAGAEIABBGAAIAhBGAAABhBCAAQBgBCAAQRgACAIQRgAAAYQQgAEAYAQgAEEYAAgCEEYAAAGEEIABAGAEIABBGAAIAhBGAAABhBCAAQBgBCAAQRgACAIQRgAAAYQQgAEAYAQgAEEYAAgCEEYAAAGEEIABAGAEIABBGAAIAhBGAAABhBCAAQBgBCAAQRgACAIQRgAAAYQQgAEAYAQgAEEYAAgCEEYAAAGEEIABAGAEIABBGAAIAhBGAAABhBCAAQBgBCAAQRgACAIQRgAAAYQQgAEAYAQgAEEYAAgCEEYAAAGEEIABAGAEIABBGAAIAhBGAAABhBCAAQBgBCAAQRgACAIQRgAAAYQQgAEAYAQgAEEYAAgCEEYAAAGEEIABAGAEIABBGAAIAhBGAAABhBCAAQBgBCAAQRgACAIQRgAAAYQQgAEAYAQgAEEYAAgCEEYAAAGEEIABAGAEIABBGAAIAhBGAAABhBCAAQBgBCAAQRgACAIQRgAAAYQQgAEAYAQgAEEYAAgCEEYAAAGEEIABAGAEIABBGAAIAhBGAAABhBCAAQBgBCAAQRgACAIQRgAAAYQQgAEAYAQgAEEYAAgCEEYAAAGEEIABAGAEIABBGAAIAhBGAAABhBCAAQBgBCAAQRgACAIQRgAAAYQQgAEAYAQgAEEYAAgCEEYAAAGEEIABAGAEIABBGAAIAhBGANEZZlptD6XQ621/vpd1ub69R3We/91sU4/G4bw//4Wb3i2Q7HxNNe3wURdGtLQzUtO3K/ghAaDAhw+PqdDqTpk9eu91u/Bj3w++JTAIQGswBjseV8KyQ8CGZAIQGc4DjcZVl2fiXR9vtdlFbGKb6HeEPxUwCEIAaUdB8W/GXPg2xBCAANZ1OJ/7ZMWgyAQhATVmWjT8+JIxxL1vv9PZu6EDxOz8AdZPJpIqCf9ZuaBAff0Kynq2fp9/vjweDQWs0Gi38+R/VL/DJZLL52X/VeFrfja/V7Xb3df7SgwcPDne73c15KIpi+4AwvX7S52fnAWz2nJ7qer8HuOrzApeWlqrr1nA4rH2vRVXt5w8fPtzcJ3q93mg/w3j66afvVPPWhHOjqn262r+rx8h0Xzh69Oid2opzXLhwYXjx4sUDrR2Pg0Wal3n7/+zP/9RTT92vrTDHysrK3bt37x6f/b3QhH3kh+4TNIsADLS6unp7bW3t8lY8DRZ5BgaDwXAymXSq616vN/72228PHz58+D/PPvvs7drKc6ytra1XLwNVc7HzQ2G3ovCJfmmkKIrNZ/Fn3804e1A6ffr09dqd5njuuef+fu7cuV/fv39/pZrLBw8e/KQKpo2NjYXeP7rd7mg0Gi0fOnTo3jPPPPOv2gpznDp16vpwODx48ODBe+PxeLm+xuJYXl7+pnpcVI+RabRUgbvfAbz88st/3Bk5s28OWfSXDl966aW/1BbO8corr/zh3r17m4+lag6rx8bDhw8PVvtJfe3F0e/3h1999dVPX3jhhb8u8jgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgHgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8eVqt1n8BUIcHfrvRRlkAAAAASUVORK5CYII=",oy="/assets/tiktok-DRW116j_.png",ly="/assets/universal-Oq_-qLfp.png",Qn={headername:"BALRAJ CREATIVE x TECHNOLOGIST",workHeading:"Projects",workPara:O.jsxs(O.Fragment,{children:[O.jsx("p",{children:"A selection of spatial and real-time projects bringing together art and technology for unique, boundary pushing designs and builds."}),O.jsx("p",{children:"Click each video to see more."})]}),projects:[{id:23,videoThumb:VS,videoTitle:"Elton John",paragraph:O.jsx(O.Fragment,{children:O.jsx("p",{children:"Bringing his legacy into the world of AR on TikTok for fans to try and create videos with. From a sequin baseball hat to muticolour star glasses as custom 3D models, UI and VFX. Made with Effect House, Blender 3D with custom made textures, materials and interaction logic."})}),videoSrcURL:"https://player.vimeo.com/video/909145520?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479"},{id:21,videoThumb:GS,videoTitle:"Harmony the Hare, Coachella",paragraph:O.jsx(O.Fragment,{children:O.jsx("p",{children:"Created with Coachella and Meta from creative to final delivery. Harmony is the audio, spatial and time reactive sidekick who explores the festival with you. The official Discord community created an AI generated image as the inspiration for Harmony. I designed with concept sketches and UX flows to form the colourful character and get the user to move intuitively in their world to become highly immersed. The spatial understanding and interactions were built myself, with JavaScript and audio reactive fur and refractive layered glass with GLSL."})}),videoSrcURL:"https://player.vimeo.com/video/1079365814?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479"},{id:9,videoThumb:bS,videoTitle:"Latto x Girls Who Code",paragraph:O.jsx(O.Fragment,{children:O.jsx("p",{children:"Made in collaboration with Meta, Girls Who Code and RCA Records. Mentoring and training young women of colour interested in STEM and music to concept, design, code with JavaScript in an AR engine and develop team skills. Effect features makeup using face tracking that adapts to lighting, for the front camera and a world effect, for the back camera."})}),videoSrcURL:"https://player.vimeo.com/video/786771636?h=7e55e38721&amp;badge=0&amp;autopause=0&amp;player_id=0&amp;loop=1",projectLink:"https://l.facebook.com/l.php?u=https%3A%2F%2Fwww.instagram.com%2Freel%2FCoabmejtY6V%2F%3Futm_source%3Dig_web_copy_link%26fbclid%3DIwAR0L4ssQKf261iZkcvRo4ZsW1jMqbYay4g2AEpA1SsixtemFyrKf7k62sZ4&h=AT10H9bWPgLKMuF1CN1Dh-HwdqrLeEkpkGo_z1loJC0ZW2_MSq9gcxzDCr7wyjcTsZhMhL2i67Zga-tzNXceq_jXK8v58hlMHNr9Qlz1hNjhiH_JpJqPgRJc-rQepWlkV7TqdT0&__tn__=-UK-R&c[0]=AT2Um7VVVhwX4BgPCDbhk5_IMX4ISrnLFpsHQmeh2P3cg5PgYPKRcqm88kWEL6-nww22ku-ft80omRgfoZLQiP0z794FluSnF8ANCTEf7CGBpGbx3GlJTUWyXAXhDXKgL5w9FzgUrVy9WbmI7vP9dFPs9iSi5MikWINdd283_UN1T5_cn2EYUNuGZTOrvuImdEV5OPwp7tvPMPyrq3Uv5TJRK-hIUQ"},{id:0,videoThumb:AS,videoTitle:"Glamour x Willow TikTok Cover",paragraph:O.jsx(O.Fragment,{children:O.jsx("p",{children:"Glamour UK digital makeup and gems cover look for TikTok. Inclusive makeup and procedurally animated 3D gems."})}),videoSrcURL:"https://player.vimeo.com/video/775340965?h=825942e541?amp;loop=1",projectLink:"https://www.glamourmagazine.co.uk/article/balraj-bains-interview"},{id:1,videoThumb:SS,videoTitle:"Garden Museum Installation",paragraph:O.jsx(O.Fragment,{children:O.jsx("p",{children:"Magical virtual tree for British Flowers Week. The design subverts reality with the tree growing from a leafy ceiling. Built as Augmented Reality, the magical glow intensifies as sunset hits and returns to its base state during the day. Featuring scripted animations and custom render pipeline poisson blurs and a 3D custom designed and modelled tree."})}),videoSrcURL:"https://player.vimeo.com/video/775356208?h=60e613c2f4?amp;loop=1"},{id:2,videoThumb:yS,videoTitle:"Metal Nails",paragraph:O.jsx(O.Fragment,{children:O.jsx("p",{children:"Viral 3D digital art nails. Custom hand gesture developed with JavaScript. Nails designed and modelled as custom 3D models with hand painted textures. For Snapchat made with Lens Studio."})}),videoSrcURL:"https://player.vimeo.com/video/775359980?h=e74225c983?amp;loop=1"},{id:3,videoThumb:MS,videoTitle:"Dream Pod",paragraph:O.jsxs(O.Fragment,{children:[O.jsx("p",{children:"Relaxing audio-reactive raymarching shader with PBR world particles. Shader's shape animates to the user's Instagram track of choice. Made with Meta Spark and GLSL."}),O.jsx("p",{children:"Video by Manuel Borrero"})]}),videoSrcURL:"https://player.vimeo.com/video/775361868?h=f82d60529b&amp;badge=0&amp;autopause=0&amp;player_id=0&amp;loop=1"},{id:4,videoThumb:ES,videoTitle:"Maybelline Lash Generator",paragraph:O.jsxs(O.Fragment,{children:[O.jsx("p",{children:"Multiple rounds scripted 3D game to provide randomised mascara products and matching label, audio, makeup and immersive shaders. Tap to restart the game. Made with Meta Spark and Blender."}),O.jsx("p",{children:"Video by Panta X Rhei"})]}),videoSrcURL:"https://player.vimeo.com/video/777518332?h=04dc71f533&amp;badge=0&amp;autopause=0&amp;player_id=0&amp;loop=1"},{id:5,videoThumb:wS,videoTitle:"Creators Week Wearable",paragraph:O.jsx(O.Fragment,{children:O.jsx("p",{children:"Meta @Creators digital swag for the in person events week using the exclusive Instagram brand gradient for a future fashion piece. Optical flow and head movement controls mist emission. Visual shaders to map the gradient to the glasses."})}),videoSrcURL:"https://player.vimeo.com/video/775346908?h=af5a829f42&amp;badge=0&amp;autopause=0&amp;player_id=0&amp;loop=1"},{id:12,videoThumb:DS,videoTitle:"Midnight Tarot",paragraph:O.jsx(O.Fragment,{children:O.jsx("p",{children:"Winner of Lenslist's 'These Long Nights' challenge. Custom render pipeline and shader setup to create a living tarot card where the user and surrounding elements are similar to a portals experience. Card spins to reveal itself from a blurred blank background with audio to immerse the user into the storyline. Crown made of particles and occluded with segmentation to maintain correct scale. Team project with Katya Pavlenko."})}),videoSrcURL:"https://player.vimeo.com/video/780921727?h=23696ca1c6&badge=0&autopause=0&player_id=0&app_id=58479/embed;loop=1"},{id:19,videoThumb:kS,videoTitle:"Too Much Mod",paragraph:O.jsx(O.Fragment,{children:O.jsx("p",{children:"Cyber character with metallic skin shader and voice distortion. Turns the user into a cyborg. Detecting a change in face detection triggers electric flame mode inspired by Cyberpunk 2077 character Lizzie Wizzie. 3D models combined with occluders, segmentation, mapped SDF shaders and particles for spatial believability."})}),videoSrcURL:"https://player.vimeo.com/video/788520699?h=a8a8d6df0c&amp;badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479;loop=1"}],projects2:[{id:22,videoThumb:HS,videoTitle:"Crystal Collection Game",paragraph:O.jsxs(O.Fragment,{children:[O.jsx("h3",{children:"A Cozy, Atmospheric Desktop Web Explorer"}),O.jsxs("p",{children:[O.jsx("strong",{children:"Role:"})," Creator (Design & Dev) | ",O.jsx("strong",{children:"Tech:"})," Unity3D, C#, WebGL, URP, Shader Graph, HLSL, AI Tools, Blender"]}),O.jsx("h4",{children:"The Vision (Creative Leadership)"}),O.jsxs("p",{children:["Inspired by the soft escape of the night, magic, and 2000s childhood film and TV, I designed a welcoming, low-stress mini-game aimed at ",O.jsx("strong",{children:"non-traditional gamers"}),". This is a space for players seeking immersive, magical atmospheres where they can take a breath to dream."]}),O.jsxs("p",{children:["By shifting the focus to deep ",O.jsx("strong",{children:"world-building"}),', removing punishing "game over" loops, and leaning into rich environmental storytelling, I created an accessible web experience that prioritizes player ',O.jsx("strong",{children:"curiosity"})," and safety."]}),O.jsx("h4",{children:"The Execution (Tech Skills)"}),O.jsxs("ul",{children:[O.jsxs("li",{children:[O.jsx("strong",{children:"Procedural Lighting & VFX:"})," Leveraged Unity's URP, node-based graphs, and custom HLSL to build dynamic, bioluminescent lighting that breathes as the player explores."]}),O.jsxs("li",{children:[O.jsx("strong",{children:"Character & Motion Control:"})," Scripted custom character skeleton adjustments in C# to regulate the avatar's range of motion, creating a smoother, more deliberate physical presence."]}),O.jsxs("li",{children:[O.jsx("strong",{children:"Environment & Audio:"})," Formed custom terrain design integrated with a mouse-aimed lantern mechanic and adaptive ambient audio to evoke a classic, nostalgic Y2K web game experience."]})]}),O.jsx("p",{children:"Play in desktop browser, allow some time for loading."})]}),videoSrcURL:"https://player.vimeo.com/video/909123948?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479",projectLink:"/crystalcollectiongame",isHorizontal:!0,layout:"stacked"},{id:20,videoThumb:zS,videoTitle:"Fur Slides",paragraph:O.jsx(O.Fragment,{children:O.jsx("p",{children:"Snapchat Lens made with FootTracking ML to erase the feet and shoes, to replace them with digital fashion of a custom fur slides shoe design."})}),videoSrcURL:"https://player.vimeo.com/video/797185742?h=6fcf8f2130&amp;badge=0&amp;autopause=0&amp;player_id=0&amp;loop=1"},{id:7,videoThumb:RS,videoTitle:"Identity 2.0 Exhibition",paragraph:O.jsx(O.Fragment,{children:O.jsx("p",{children:"This Machine is Black explores race and technology and surreal cyber future identity. The effect usess SDFs, 3D models cusotmised to the face tracker, procedural noise and glow, delay frames, texture distortion, with dynamic text to display the date."})}),videoSrcURL:"https://player.vimeo.com/video/775356092?h=a168a33143&amp;badge=0&amp;autopause=0&amp;player_id=0&amp;loop=1",projectLink:"https://identity20.org/thismachineisblack/"},{id:8,videoThumb:CS,videoTitle:"Heads Up! Videocall Game",paragraph:O.jsx(O.Fragment,{children:O.jsx("p",{children:"Played on the Ellen Show and on Meta Messenger's blog, made with Nexus, this timed game uses Multipeer to create a multi-pack liveplay in app responsive game. Each user receives a unique 3D costume and results are shown at the end."})}),videoSrcURL:"https://www.youtube.com/embed/XpSJE1CNXMo",projectLink:"https://messengernews.fb.com/2021/12/14/play-heads-up-with-your-friends-on-instagram-and-messenger/",isHorizontal:!0,layout:"stacked"},{id:6,videoThumb:TS,videoTitle:"Zodiac Soulmate Quiz",paragraph:O.jsxs(O.Fragment,{children:[O.jsx("p",{children:"Pastel magic themed, Effect House challenge winning randomiser quiz on Tiktok. Procedurally animated rotations and colour transition on answer reveal."}),O.jsx("p",{children:"Video by lala_sadii"})]}),videoSrcURL:"https://player.vimeo.com/video/775364856?h=4b9d587bd5&amp;badge=0&amp;autopause=0&amp;player_id=0&amp;loop=1"},{id:10,videoThumb:PS,videoTitle:"Immersive Future World",paragraph:O.jsx(O.Fragment,{children:O.jsx("p",{children:"Our Future collaboration world and self facing project. Featuring an underwater world with 3D animated models, sunbeam SDFs, wave distortion shader, noise detail and a face oxygen mask. Team project with Katya Pavlenko."})}),videoSrcURL:"https://player.vimeo.com/video/780922300?h=6935fed973&amp;badge=0&amp;autopause=0&amp;player_id=0&amp;loop=1"},{id:11,videoThumb:LS,videoTitle:"Break Free to Fly",paragraph:O.jsx(O.Fragment,{children:O.jsx("p",{children:"A team Meta x IJM immersive narrative project, following the story of trafficked children to raise awareness of their stories. The journey follows a butterfly from a dark room and breaks through to a safe restoration space."})}),videoSrcURL:"https://player.vimeo.com/video/775357990?h=e176c29a7a&amp;badge=0&amp;autopause=0&amp;player_id=0&amp;loop=1",projectLink:"https://www.ijm.org/news/meta-partners-ijm-immersive-awareness-campaign"},{id:13,videoThumb:NS,videoTitle:"Cyberpunk Makeup",paragraph:O.jsx(O.Fragment,{children:O.jsx("p",{children:"An audio reactive and makeup effect. SDFs used to generate shapes and hair segmentation texture, 3D models animated with head, screen and dissolve shader animations. 3D necklace modelled and textured with Blender and rigged with a neck occluder. Post processing blur and gradient applied for atmosphere."})}),videoSrcURL:"https://player.vimeo.com/video/780922175?h=58b53c9a5d&amp;badge=0&amp;autopause=0&amp;player_id=0&amp;loop=1"},{id:14,videoThumb:IS,videoTitle:"Evangelion Rei",paragraph:O.jsx(O.Fragment,{children:O.jsx("p",{children:"Anime character made with custom render pipeline, hair removal, rigged 3D wig, clips, eyes, moon and blend shapes for face meshes and makeup, custom textures for eyebrows and particles."})}),videoSrcURL:"https://player.vimeo.com/video/780922090?h=d1cf47010e&amp;badge=0&amp;autopause=0&amp;player_id=0&amp;loop=1"},{id:15,videoThumb:US,videoTitle:"Jellied",paragraph:O.jsx(O.Fragment,{children:O.jsx("p",{children:"Lens studio custom shader to render the user semi-invisible with fluid texture distortion and segmentation."})}),videoSrcURL:"https://player.vimeo.com/video/775363611?h=382eaea382&badge=0&autopause=0&player_id=0&app_id=58479/embed;loop=1"},{id:16,videoThumb:FS,videoTitle:"Swiftie",paragraph:O.jsx(O.Fragment,{children:O.jsx("p",{children:"Body avatar drive comedy effect made with Effect House and Blender, used by BBC Radio 1."})}),videoSrcURL:"https://player.vimeo.com/video/775364444?h=be8611f310&amp;badge=0&amp;autopause=0&amp;player_id=0&amp;loop=1"},{id:17,videoThumb:OS,videoTitle:"Metal Punk",paragraph:O.jsx(O.Fragment,{children:O.jsx("p",{children:"Glass refraction spikes with custom render pipeline to render layered meshes within the glass. Eyebrows lowered interaction to emit nose particles and customised HDRI texture. Post-processing applied for TV effect and neck tattoo rigged to head rotation."})}),videoSrcURL:"https://player.vimeo.com/video/780922129?h=42544eafef&amp;badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479;loop=1"},{id:18,videoThumb:BS,videoTitle:"Life in Colour II",paragraph:O.jsx(O.Fragment,{children:O.jsx("p",{children:"Delay frame with shader code for a gamma corrected rainbow tile effect driven by the user's movement."})}),videoSrcURL:"https://player.vimeo.com/video/780922248?h=c9c03f5f1a&badge=0&autopause=0&player_id=0&app_id=58479/embed;loop=1"}],promotionHeading:"Playground",promotionPara:O.jsx(O.Fragment,{children:O.jsx("p",{children:"Enter the playground, shaders are cool, so are metallic 3D ponies that roam the web."})}),codepens:[{heading:"Reflective Horse",paragraph:"Three.js and GLSL GLFT import, rotation matrix, PBR Material, Lighting and Environment Mapping.",imgUrl:WS,projectLink:"https://codepen.io/bb1100/pen/MWrEbZY"},{heading:"Fireball",paragraph:"Three.js and GLSL noise and vertex displacement. User input interactivity and light chunks.",imgUrl:XS,projectLink:"https://codepen.io/bb1100/pen/QWaMxpo"},{heading:"Pastel Party",paragraph:"Explosion of circles bouncing in the window. Made with P5.js.",imgUrl:YS,projectLink:"https://codepen.io/bb1100/pen/dyOgyXq"}],aboutParagraph:O.jsxs(O.Fragment,{children:[O.jsxs("p",{children:[O.jsx("b",{children:"Immersive Director, Multi-Disciplinary Artist and Creative Technologist"})," with experience in XR, wearables, product, design, research and writing for immersive experiences and social innovation spaces. Former Technical Artist at ",O.jsx("b",{children:"Meta Reality Labs"})," working Extended Realities. Clients include ",O.jsx("b",{children:"Universal, Nexus Studios and more"}),"."]}),O.jsxs("p",{children:["Specialities include creative, protoyping and delivery of industry leading projects with an interest in beautiful design, intuitive UX and immersive narrative. Collaborations with creatives, production and engineers of vast specialities supports exploring spatial design processes. Platforms and tools include",O.jsx("b",{children:" Unreal Engine 5, Unity 3D, RealityKit, Reality Composer Pro, Web, 3D Web, WebXR, A-Frame, 8th Wall, P5, TouchDesigner, 3D direction, Blender, Maya, ZBrush, Substance Suite, GLSL, C#, JavaScript, TypeScript, React."})]}),O.jsxs("p",{children:["Press includes ",O.jsx("b",{children:" BBC, Glamour UK, Tiktok Newsroom, Meta, Techcrunch, AWE, VidCon, Creative Lives in Progress, Lenslist. "}),"Talks, judging and workshops include",O.jsx("b",{children:" Somerset House, Royal Collage of Art, Meta, Snap, Lenslist, Hacktiv8, Reskill."})]})]}),aboutImage:xS,clients:[{img:ly,title:"",para:"",url:""},{img:ey,title:"",para:"",url:""},{img:ty,title:"",para:"",url:""},{img:qS,title:"",para:"",url:""},{img:ay,title:"",para:"",url:""},{img:iy,title:"",para:"",url:""},{img:ny,title:"",para:"",url:""},{img:ry,title:"",para:"",url:""},{img:oy,title:"",para:"",url:""},{img:JS,title:"",para:"",url:""},{img:QS,title:"",para:"",url:""},{img:sy,title:"",para:"",url:""},{img:ZS,title:"",para:"",url:""},{img:$S,title:"",para:"",url:""},{img:KS,title:"",para:"",url:""},{img:jS,title:"",para:"",url:""}],social:[{title:"Codepen",url:"https://codepen.io/bb1100"},{title:"Shop",url:"https://shop.blraj.com"}]};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ih="188",cy=0,h0=1,uy=2,oc=1,fy=2,so=3,pa=0,Kn=1,ur=2,as=0,lo=1,rd=2,p0=3,m0=4,dy=5,is=100,hy=101,py=102,my=103,gy=104,vy=200,_y=201,xy=202,Ay=203,Gg=204,Hg=205,Sy=206,yy=207,My=208,Ey=209,wy=210,Ty=211,Ry=212,Cy=213,by=214,ad=0,sd=1,od=2,po=3,ld=4,cd=5,ud=6,fd=7,Vg=0,Py=1,Ly=2,pr=0,Wg=1,Xg=2,Yg=3,qg=4,jg=5,Qg=6,$g=7,Kg=300,qr=301,ma=302,lc=303,cc=304,dd=1e3,dr=1001,hd=1002,on=1003,yf=1004,g0=1005,$n=1006,Dy=1007,ls=1008,pi=1009,Zg=1010,Jg=1011,mo=1012,rh=1013,Qi=1014,Ri=1015,Li=1016,ah=1017,sh=1018,cs=1020,ev=35902,tv=35899,nv=1021,iv=1022,Yi=1023,_r=1026,fr=1027,rv=1028,oh=1029,ga=1030,lh=1031,ch=1033,uc=33776,fc=33777,dc=33778,hc=33779,pd=35840,md=35841,gd=35842,vd=35843,_d=36196,xd=37492,Ad=37496,Sd=37488,yd=37489,_c=37490,Md=37491,Ed=37808,wd=37809,Td=37810,Rd=37811,Cd=37812,bd=37813,Pd=37814,Ld=37815,Dd=37816,Nd=37817,Id=37818,Ud=37819,Fd=37820,Od=37821,Bd=36492,kd=36494,zd=36495,Gd=36283,Hd=36284,xc=36285,Vd=36286,Ny=3200,v0=0,Iy=1,Wr="",hi="srgb",Ac="srgb-linear",Sc="linear",Ot="srgb",Mf=7680,Uy=519,Fy=512,Oy=513,By=514,av=515,ky=516,zy=517,sv=518,ov=519,Gy=35044,_0="300 es",Ci=2e3,yc=2001;function Hy(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Mc(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Vy(){const r=Mc("canvas");return r.style.display="block",r}const x0={};function A0(...r){const e="THREE."+r.shift();console.log(e,...r)}function lv(r){const e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function ut(...r){r=lv(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function Dt(...r){r=lv(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function hr(...r){const e=r.join(" ");e in x0||(x0[e]=!0,ut(...r))}function Wy(r,e,t){return new Promise(function(a,o){function l(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:o();break;case r.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:a()}}setTimeout(l,t)})}const Xy={[ad]:ad,[od]:ud,[ld]:ld,[po]:cd,[sd]:sd,[ud]:od,[fd]:fd,[cd]:po};class _a{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const a=this._listeners;a[e]===void 0&&(a[e]=[]),a[e].indexOf(t)===-1&&a[e].push(t)}hasEventListener(e,t){const a=this._listeners;return a===void 0?!1:a[e]!==void 0&&a[e].indexOf(t)!==-1}removeEventListener(e,t){const a=this._listeners;if(a===void 0)return;const o=a[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const a=t[e.type];if(a!==void 0){e.target=this;const o=a.slice(0);for(let l=0,u=o.length;l<u;l++)o[l].call(this,e);e.target=null}}}const In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ef=Math.PI/180,Wd=180/Math.PI;function vo(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(In[r&255]+In[r>>8&255]+In[r>>16&255]+In[r>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[t&63|128]+In[t>>8&255]+"-"+In[t>>16&255]+In[t>>24&255]+In[a&255]+In[a>>8&255]+In[a>>16&255]+In[a>>24&255]).toLowerCase()}function vt(r,e,t){return Math.max(e,Math.min(t,r))}function Yy(r,e){return(r%e+e)%e}function wf(r,e,t){return(1-t)*r+t*e}function Xd(r){return Math.pow(2,Math.floor(Math.log2(r)))}function uh(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qy(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;const t=uh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function jy(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;const t=uh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}const gh=class gh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,a=this.y,o=e.elements;return this.x=o[0]*t+o[3]*a+o[6],this.y=o[1]*t+o[4]*a+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this}clampLength(e,t){const a=this.length();return this.divideScalar(a||1).multiplyScalar(vt(a,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const a=this.dot(e)/t;return Math.acos(vt(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,a=this.y-e.y;return t*t+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,a){return this.x=e.x+(t.x-e.x)*a,this.y=e.y+(t.y-e.y)*a,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const a=Math.cos(t),o=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*a-u*o+e.x,this.y=l*o+u*a+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};gh.prototype.isVector2=!0;let gt=gh;class ps{constructor(e=0,t=0,a=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=a,this._w=o}static slerpFlat(e,t,a,o,l,u,d){let h=a[o+0],p=a[o+1],v=a[o+2],x=a[o+3],_=l[u+0],y=l[u+1],M=l[u+2],w=l[u+3];if(x!==w||h!==_||p!==y||v!==M){let g=h*_+p*y+v*M+x*w;g<0&&(_=-_,y=-y,M=-M,w=-w,g=-g);let S=1-d;if(g<.9995){const b=Math.acos(g),F=Math.sin(b);S=Math.sin(S*b)/F,d=Math.sin(d*b)/F,h=h*S+_*d,p=p*S+y*d,v=v*S+M*d,x=x*S+w*d}else{h=h*S+_*d,p=p*S+y*d,v=v*S+M*d,x=x*S+w*d;const b=1/Math.sqrt(h*h+p*p+v*v+x*x);h*=b,p*=b,v*=b,x*=b}}e[t]=h,e[t+1]=p,e[t+2]=v,e[t+3]=x}static multiplyQuaternionsFlat(e,t,a,o,l,u){const d=a[o],h=a[o+1],p=a[o+2],v=a[o+3],x=l[u],_=l[u+1],y=l[u+2],M=l[u+3];return e[t]=d*M+v*x+h*y-p*_,e[t+1]=h*M+v*_+p*x-d*y,e[t+2]=p*M+v*y+d*_-h*x,e[t+3]=v*M-d*x-h*_-p*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,a,o){return this._x=e,this._y=t,this._z=a,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const a=e._x,o=e._y,l=e._z,u=e._order,d=Math.cos,h=Math.sin,p=d(a/2),v=d(o/2),x=d(l/2),_=h(a/2),y=h(o/2),M=h(l/2);switch(u){case"XYZ":this._x=_*v*x+p*y*M,this._y=p*y*x-_*v*M,this._z=p*v*M+_*y*x,this._w=p*v*x-_*y*M;break;case"YXZ":this._x=_*v*x+p*y*M,this._y=p*y*x-_*v*M,this._z=p*v*M-_*y*x,this._w=p*v*x+_*y*M;break;case"ZXY":this._x=_*v*x-p*y*M,this._y=p*y*x+_*v*M,this._z=p*v*M+_*y*x,this._w=p*v*x-_*y*M;break;case"ZYX":this._x=_*v*x-p*y*M,this._y=p*y*x+_*v*M,this._z=p*v*M-_*y*x,this._w=p*v*x+_*y*M;break;case"YZX":this._x=_*v*x+p*y*M,this._y=p*y*x+_*v*M,this._z=p*v*M-_*y*x,this._w=p*v*x-_*y*M;break;case"XZY":this._x=_*v*x-p*y*M,this._y=p*y*x-_*v*M,this._z=p*v*M+_*y*x,this._w=p*v*x+_*y*M;break;default:ut("Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const a=t/2,o=Math.sin(a);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(a),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,a=t[0],o=t[4],l=t[8],u=t[1],d=t[5],h=t[9],p=t[2],v=t[6],x=t[10],_=a+d+x;if(_>0){const y=.5/Math.sqrt(_+1);this._w=.25/y,this._x=(v-h)*y,this._y=(l-p)*y,this._z=(u-o)*y}else if(a>d&&a>x){const y=2*Math.sqrt(1+a-d-x);this._w=(v-h)/y,this._x=.25*y,this._y=(o+u)/y,this._z=(l+p)/y}else if(d>x){const y=2*Math.sqrt(1+d-a-x);this._w=(l-p)/y,this._x=(o+u)/y,this._y=.25*y,this._z=(h+v)/y}else{const y=2*Math.sqrt(1+x-a-d);this._w=(u-o)/y,this._x=(l+p)/y,this._y=(h+v)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let a=e.dot(t)+1;return a<1e-8?(a=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=a):(this._x=0,this._y=-e.z,this._z=e.y,this._w=a)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=a),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){const a=this.angleTo(e);if(a===0)return this;const o=Math.min(1,t/a);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const a=e._x,o=e._y,l=e._z,u=e._w,d=t._x,h=t._y,p=t._z,v=t._w;return this._x=a*v+u*d+o*p-l*h,this._y=o*v+u*h+l*d-a*p,this._z=l*v+u*p+a*h-o*d,this._w=u*v-a*d-o*h-l*p,this._onChangeCallback(),this}slerp(e,t){let a=e._x,o=e._y,l=e._z,u=e._w,d=this.dot(e);d<0&&(a=-a,o=-o,l=-l,u=-u,d=-d);let h=1-t;if(d<.9995){const p=Math.acos(d),v=Math.sin(p);h=Math.sin(h*p)/v,t=Math.sin(t*p)/v,this._x=this._x*h+a*t,this._y=this._y*h+o*t,this._z=this._z*h+l*t,this._w=this._w*h+u*t,this._onChangeCallback()}else this._x=this._x*h+a*t,this._y=this._y*h+o*t,this._z=this._z*h+l*t,this._w=this._w*h+u*t,this.normalize();return this}slerpQuaternions(e,t,a){return this.copy(e).slerp(t,a)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),a=Math.random(),o=Math.sqrt(1-a),l=Math.sqrt(a);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const vh=class vh{constructor(e=0,t=0,a=0){this.x=e,this.y=t,this.z=a}set(e,t,a){return a===void 0&&(a=this.z),this.x=e,this.y=t,this.z=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(S0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(S0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,a=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*a+l[6]*o,this.y=l[1]*t+l[4]*a+l[7]*o,this.z=l[2]*t+l[5]*a+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,a=this.y,o=this.z,l=e.elements,u=1/(l[3]*t+l[7]*a+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*a+l[8]*o+l[12])*u,this.y=(l[1]*t+l[5]*a+l[9]*o+l[13])*u,this.z=(l[2]*t+l[6]*a+l[10]*o+l[14])*u,this}applyQuaternion(e){const t=this.x,a=this.y,o=this.z,l=e.x,u=e.y,d=e.z,h=e.w,p=2*(u*o-d*a),v=2*(d*t-l*o),x=2*(l*a-u*t);return this.x=t+h*p+u*x-d*v,this.y=a+h*v+d*p-l*x,this.z=o+h*x+l*v-u*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,a=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*a+l[8]*o,this.y=l[1]*t+l[5]*a+l[9]*o,this.z=l[2]*t+l[6]*a+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this}clampLength(e,t){const a=this.length();return this.divideScalar(a||1).multiplyScalar(vt(a,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,a){return this.x=e.x+(t.x-e.x)*a,this.y=e.y+(t.y-e.y)*a,this.z=e.z+(t.z-e.z)*a,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const a=e.x,o=e.y,l=e.z,u=t.x,d=t.y,h=t.z;return this.x=o*h-l*d,this.y=l*u-a*h,this.z=a*d-o*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const a=e.dot(this)/t;return this.copy(e).multiplyScalar(a)}projectOnPlane(e){return Tf.copy(this).projectOnVector(e),this.sub(Tf)}reflect(e){return this.sub(Tf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const a=this.dot(e)/t;return Math.acos(vt(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,a=this.y-e.y,o=this.z-e.z;return t*t+a*a+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,a){const o=Math.sin(t)*e;return this.x=o*Math.sin(a),this.y=Math.cos(t)*e,this.z=o*Math.cos(a),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,a){return this.x=e*Math.sin(t),this.y=a,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),a=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=a,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,a=Math.sqrt(1-t*t);return this.x=a*Math.cos(e),this.y=t,this.z=a*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};vh.prototype.isVector3=!0;let ae=vh;const Tf=new ae,S0=new ps,_h=class _h{constructor(e,t,a,o,l,u,d,h,p){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,a,o,l,u,d,h,p)}set(e,t,a,o,l,u,d,h,p){const v=this.elements;return v[0]=e,v[1]=o,v[2]=d,v[3]=t,v[4]=l,v[5]=h,v[6]=a,v[7]=u,v[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,a=e.elements;return t[0]=a[0],t[1]=a[1],t[2]=a[2],t[3]=a[3],t[4]=a[4],t[5]=a[5],t[6]=a[6],t[7]=a[7],t[8]=a[8],this}extractBasis(e,t,a){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const a=e.elements,o=t.elements,l=this.elements,u=a[0],d=a[3],h=a[6],p=a[1],v=a[4],x=a[7],_=a[2],y=a[5],M=a[8],w=o[0],g=o[3],S=o[6],b=o[1],F=o[4],I=o[7],P=o[2],L=o[5],A=o[8];return l[0]=u*w+d*b+h*P,l[3]=u*g+d*F+h*L,l[6]=u*S+d*I+h*A,l[1]=p*w+v*b+x*P,l[4]=p*g+v*F+x*L,l[7]=p*S+v*I+x*A,l[2]=_*w+y*b+M*P,l[5]=_*g+y*F+M*L,l[8]=_*S+y*I+M*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],a=e[1],o=e[2],l=e[3],u=e[4],d=e[5],h=e[6],p=e[7],v=e[8];return t*u*v-t*d*p-a*l*v+a*d*h+o*l*p-o*u*h}invert(){const e=this.elements,t=e[0],a=e[1],o=e[2],l=e[3],u=e[4],d=e[5],h=e[6],p=e[7],v=e[8],x=v*u-d*p,_=d*h-v*l,y=p*l-u*h,M=t*x+a*_+o*y;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/M;return e[0]=x*w,e[1]=(o*p-v*a)*w,e[2]=(d*a-o*u)*w,e[3]=_*w,e[4]=(v*t-o*h)*w,e[5]=(o*l-d*t)*w,e[6]=y*w,e[7]=(a*h-p*t)*w,e[8]=(u*t-a*l)*w,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,a,o,l,u,d){const h=Math.cos(l),p=Math.sin(l);return this.set(a*h,a*p,-a*(h*u+p*d)+u+e,-o*p,o*h,-o*(-p*u+h*d)+d+t,0,0,1),this}scale(e,t){return hr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Rf.makeScale(e,t)),this}rotate(e){return hr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Rf.makeRotation(-e)),this}translate(e,t){return hr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Rf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),a=Math.sin(e);return this.set(t,-a,0,a,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,a=e.elements;for(let o=0;o<9;o++)if(t[o]!==a[o])return!1;return!0}fromArray(e,t=0){for(let a=0;a<9;a++)this.elements[a]=e[a+t];return this}toArray(e=[],t=0){const a=this.elements;return e[t]=a[0],e[t+1]=a[1],e[t+2]=a[2],e[t+3]=a[3],e[t+4]=a[4],e[t+5]=a[5],e[t+6]=a[6],e[t+7]=a[7],e[t+8]=a[8],e}clone(){return new this.constructor().fromArray(this.elements)}};_h.prototype.isMatrix3=!0;let dt=_h;const Rf=new dt,y0=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),M0=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qy(){const r={enabled:!0,workingColorSpace:Ac,spaces:{},convert:function(o,l,u){return this.enabled===!1||l===u||!l||!u||(this.spaces[l].transfer===Ot&&(o.r=mr(o.r),o.g=mr(o.g),o.b=mr(o.b)),this.spaces[l].primaries!==this.spaces[u].primaries&&(o.applyMatrix3(this.spaces[l].toXYZ),o.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===Ot&&(o.r=ss(o.r),o.g=ss(o.g),o.b=ss(o.b))),o},workingToColorSpace:function(o,l){return this.convert(o,this.workingColorSpace,l)},colorSpaceToWorking:function(o,l){return this.convert(o,l,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Wr?Sc:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,l=this.workingColorSpace){return o.fromArray(this.spaces[l].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,l,u){return o.copy(this.spaces[u].fromXYZ).multiply(this.spaces[l].toXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],a=[.3127,.329];return r.define({[Ac]:{primaries:e,whitePoint:a,transfer:Sc,toXYZ:y0,fromXYZ:M0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hi},outputColorSpaceConfig:{drawingBufferColorSpace:hi}},[hi]:{primaries:e,whitePoint:a,transfer:Ot,toXYZ:y0,fromXYZ:M0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hi}}}),r}const Et=Qy();function mr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ss(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Wa;class $y{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let a;if(e instanceof HTMLCanvasElement)a=e;else{Wa===void 0&&(Wa=Mc("canvas")),Wa.width=e.width,Wa.height=e.height;const o=Wa.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),a=Wa}return a.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Mc("canvas");t.width=e.width,t.height=e.height;const a=t.getContext("2d");a.drawImage(e,0,0,e.width,e.height);const o=a.getImageData(0,0,e.width,e.height),l=o.data;for(let u=0;u<l.length;u++)l[u]=mr(l[u]/255)*255;return a.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let a=0;a<t.length;a++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[a]=Math.floor(mr(t[a]/255)*255):t[a]=mr(t[a]);return{data:t,width:e.width,height:e.height}}else return ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ky=0;class fh{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ky++}),this.uuid=vo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const a={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let u=0,d=o.length;u<d;u++)o[u].isDataTexture?l.push(Cf(o[u].image)):l.push(Cf(o[u]))}else l=Cf(o);a.url=l}return t||(e.images[this.uuid]=a),a}}function Cf(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?$y.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(ut("Texture: Unable to serialize Texture."),{})}let Zy=0;const bf=new ae;class Hn extends _a{constructor(e=Hn.DEFAULT_IMAGE,t=Hn.DEFAULT_MAPPING,a=dr,o=dr,l=$n,u=ls,d=Yi,h=pi,p=Hn.DEFAULT_ANISOTROPY,v=Wr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zy++}),this.uuid=vo(),this.name="",this.source=new fh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=a,this.wrapT=o,this.magFilter=l,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=h,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bf).x}get height(){return this.source.getSize(bf).y}get depth(){return this.source.getSize(bf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const a=e[t];if(a===void 0){ut(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){ut(`Texture.setValues(): property '${t}' does not exist.`);continue}o&&a&&o.isVector2&&a.isVector2||o&&a&&o.isVector3&&a.isVector3||o&&a&&o.isMatrix3&&a.isMatrix3?o.copy(a):this[t]=a}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const a={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),t||(e.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case dd:e.x=e.x-Math.floor(e.x);break;case dr:e.x=e.x<0?0:1;break;case hd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case dd:e.y=e.y-Math.floor(e.y);break;case dr:e.y=e.y<0?0:1;break;case hd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=Kg;Hn.DEFAULT_ANISOTROPY=1;const xh=class xh{constructor(e=0,t=0,a=0,o=1){this.x=e,this.y=t,this.z=a,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,a,o){return this.x=e,this.y=t,this.z=a,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,a=this.y,o=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*a+u[8]*o+u[12]*l,this.y=u[1]*t+u[5]*a+u[9]*o+u[13]*l,this.z=u[2]*t+u[6]*a+u[10]*o+u[14]*l,this.w=u[3]*t+u[7]*a+u[11]*o+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=vt(e.w,-1,1);this.w=2*Math.acos(t);const a=Math.sqrt(1-t*t);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/a,this.y=e.y/a,this.z=e.z/a),this}setAxisAngleFromRotationMatrix(e){let t,a,o,l;const h=e.elements,p=h[0],v=h[4],x=h[8],_=h[1],y=h[5],M=h[9],w=h[2],g=h[6],S=h[10];if(Math.abs(v-_)<.01&&Math.abs(x-w)<.01&&Math.abs(M-g)<.01){if(Math.abs(v+_)<.1&&Math.abs(x+w)<.1&&Math.abs(M+g)<.1&&Math.abs(p+y+S-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const F=(p+1)/2,I=(y+1)/2,P=(S+1)/2,L=(v+_)/4,A=(x+w)/4,D=(M+g)/4;return F>I&&F>P?F<.01?(a=0,o=.707106781,l=.707106781):(a=Math.sqrt(F),o=L/a,l=A/a):I>P?I<.01?(a=.707106781,o=0,l=.707106781):(o=Math.sqrt(I),a=L/o,l=D/o):P<.01?(a=.707106781,o=.707106781,l=0):(l=Math.sqrt(P),a=A/l,o=D/l),this.set(a,o,l,t),this}let b=Math.sqrt((g-M)*(g-M)+(x-w)*(x-w)+(_-v)*(_-v));return Math.abs(b)<.001&&(b=1),this.x=(g-M)/b,this.y=(x-w)/b,this.z=(_-v)/b,this.w=Math.acos((p+y+S-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this.w=vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this.w=vt(this.w,e,t),this}clampLength(e,t){const a=this.length();return this.divideScalar(a||1).multiplyScalar(vt(a,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,a){return this.x=e.x+(t.x-e.x)*a,this.y=e.y+(t.y-e.y)*a,this.z=e.z+(t.z-e.z)*a,this.w=e.w+(t.w-e.w)*a,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};xh.prototype.isVector4=!0;let $t=xh;class Jy extends _a{constructor(e=1,t=1,a={}){super(),a=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},a),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=a.depth,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t),this.textures=[];const o=a.count;for(let l=0;l<o;l++)this.textures[l]=new Hn({width:e,height:t,depth:a.depth}),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(a),this.depthBuffer=a.depthBuffer,this.stencilBuffer=a.stencilBuffer,this.resolveColorBuffer=a.resolveColorBuffer,this.resolveDepthBuffer=a.resolveDepthBuffer,this.resolveStencilBuffer=a.resolveStencilBuffer,this.storeMultisampledColorBuffer=a.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=a.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=a.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=a.depthTexture,this.samples=a.samples,this.multiview=a.multiview,this.useArrayDepthTexture=a.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:$n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let a=0;a<this.textures.length;a++)this.textures[a].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,a=1){if(this.width!==e||this.height!==t||this.depth!==a){this.width=e,this.height=t,this.depth=a;for(let l=0,u=this.textures.length;l<u;l++){const d=this.textures[l],h=d.images?d.images[0]:d.image;h.width=e,h.height=t,h.depth=a,d.isData3DTexture!==!0&&(d.isArrayTexture=h.depth>1)}const o=this._depthTexture;this.textures.length===0&&o!==null&&o.renderTarget===this&&(o.image.width=e,o.image.height=t,o.image.depth=a),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,a=e.textures.length;t<a;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const o=Object.assign({},e.textures[t].image);this.textures[t].source=new fh(o)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bi extends Jy{constructor(e=1,t=1,a={}){super(e,t,a),this.isWebGLRenderTarget=!0}}class cv extends Hn{constructor(e=null,t=1,a=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:a,depth:o},this.magFilter=on,this.minFilter=on,this.wrapR=dr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class eM extends Hn{constructor(e=null,t=1,a=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:a,depth:o},this.magFilter=on,this.minFilter=on,this.wrapR=dr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Rc=class Rc{constructor(e,t,a,o,l,u,d,h,p,v,x,_,y,M,w,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,a,o,l,u,d,h,p,v,x,_,y,M,w,g)}set(e,t,a,o,l,u,d,h,p,v,x,_,y,M,w,g){const S=this.elements;return S[0]=e,S[4]=t,S[8]=a,S[12]=o,S[1]=l,S[5]=u,S[9]=d,S[13]=h,S[2]=p,S[6]=v,S[10]=x,S[14]=_,S[3]=y,S[7]=M,S[11]=w,S[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Rc().fromArray(this.elements)}copy(e){const t=this.elements,a=e.elements;return t[0]=a[0],t[1]=a[1],t[2]=a[2],t[3]=a[3],t[4]=a[4],t[5]=a[5],t[6]=a[6],t[7]=a[7],t[8]=a[8],t[9]=a[9],t[10]=a[10],t[11]=a[11],t[12]=a[12],t[13]=a[13],t[14]=a[14],t[15]=a[15],this}copyPosition(e){const t=this.elements,a=e.elements;return t[12]=a[12],t[13]=a[13],t[14]=a[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,a){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),a.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this)}makeBasis(e,t,a){return this.set(e.x,t.x,a.x,0,e.y,t.y,a.y,0,e.z,t.z,a.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,a=e.elements,o=1/Xa.setFromMatrixColumn(e,0).length(),l=1/Xa.setFromMatrixColumn(e,1).length(),u=1/Xa.setFromMatrixColumn(e,2).length();return t[0]=a[0]*o,t[1]=a[1]*o,t[2]=a[2]*o,t[3]=0,t[4]=a[4]*l,t[5]=a[5]*l,t[6]=a[6]*l,t[7]=0,t[8]=a[8]*u,t[9]=a[9]*u,t[10]=a[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,a=e.x,o=e.y,l=e.z,u=Math.cos(a),d=Math.sin(a),h=Math.cos(o),p=Math.sin(o),v=Math.cos(l),x=Math.sin(l);if(e.order==="XYZ"){const _=u*v,y=u*x,M=d*v,w=d*x;t[0]=h*v,t[4]=-h*x,t[8]=p,t[1]=y+M*p,t[5]=_-w*p,t[9]=-d*h,t[2]=w-_*p,t[6]=M+y*p,t[10]=u*h}else if(e.order==="YXZ"){const _=h*v,y=h*x,M=p*v,w=p*x;t[0]=_+w*d,t[4]=M*d-y,t[8]=u*p,t[1]=u*x,t[5]=u*v,t[9]=-d,t[2]=y*d-M,t[6]=w+_*d,t[10]=u*h}else if(e.order==="ZXY"){const _=h*v,y=h*x,M=p*v,w=p*x;t[0]=_-w*d,t[4]=-u*x,t[8]=M+y*d,t[1]=y+M*d,t[5]=u*v,t[9]=w-_*d,t[2]=-u*p,t[6]=d,t[10]=u*h}else if(e.order==="ZYX"){const _=u*v,y=u*x,M=d*v,w=d*x;t[0]=h*v,t[4]=M*p-y,t[8]=_*p+w,t[1]=h*x,t[5]=w*p+_,t[9]=y*p-M,t[2]=-p,t[6]=d*h,t[10]=u*h}else if(e.order==="YZX"){const _=u*h,y=u*p,M=d*h,w=d*p;t[0]=h*v,t[4]=w-_*x,t[8]=M*x+y,t[1]=x,t[5]=u*v,t[9]=-d*v,t[2]=-p*v,t[6]=y*x+M,t[10]=_-w*x}else if(e.order==="XZY"){const _=u*h,y=u*p,M=d*h,w=d*p;t[0]=h*v,t[4]=-x,t[8]=p*v,t[1]=_*x+w,t[5]=u*v,t[9]=y*x-M,t[2]=M*x-y,t[6]=d*v,t[10]=w*x+_}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tM,e,nM)}lookAt(e,t,a){const o=this.elements;return ii.subVectors(e,t),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),kr.crossVectors(a,ii),kr.lengthSq()===0&&(Math.abs(a.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),kr.crossVectors(a,ii)),kr.normalize(),bl.crossVectors(ii,kr),o[0]=kr.x,o[4]=bl.x,o[8]=ii.x,o[1]=kr.y,o[5]=bl.y,o[9]=ii.y,o[2]=kr.z,o[6]=bl.z,o[10]=ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const a=e.elements,o=t.elements,l=this.elements,u=a[0],d=a[4],h=a[8],p=a[12],v=a[1],x=a[5],_=a[9],y=a[13],M=a[2],w=a[6],g=a[10],S=a[14],b=a[3],F=a[7],I=a[11],P=a[15],L=o[0],A=o[4],D=o[8],Q=o[12],k=o[1],$=o[5],ne=o[9],H=o[13],se=o[2],oe=o[6],de=o[10],q=o[14],X=o[3],Y=o[7],C=o[11],j=o[15];return l[0]=u*L+d*k+h*se+p*X,l[4]=u*A+d*$+h*oe+p*Y,l[8]=u*D+d*ne+h*de+p*C,l[12]=u*Q+d*H+h*q+p*j,l[1]=v*L+x*k+_*se+y*X,l[5]=v*A+x*$+_*oe+y*Y,l[9]=v*D+x*ne+_*de+y*C,l[13]=v*Q+x*H+_*q+y*j,l[2]=M*L+w*k+g*se+S*X,l[6]=M*A+w*$+g*oe+S*Y,l[10]=M*D+w*ne+g*de+S*C,l[14]=M*Q+w*H+g*q+S*j,l[3]=b*L+F*k+I*se+P*X,l[7]=b*A+F*$+I*oe+P*Y,l[11]=b*D+F*ne+I*de+P*C,l[15]=b*Q+F*H+I*q+P*j,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],a=e[4],o=e[8],l=e[12],u=e[1],d=e[5],h=e[9],p=e[13],v=e[2],x=e[6],_=e[10],y=e[14],M=e[3],w=e[7],g=e[11],S=e[15],b=h*y-p*_,F=d*y-p*x,I=d*_-h*x,P=u*y-p*v,L=u*_-h*v,A=u*x-d*v;return t*(w*b-g*F+S*I)-a*(M*b-g*P+S*L)+o*(M*F-w*P+S*A)-l*(M*I-w*L+g*A)}determinantAffine(){const e=this.elements,t=e[0],a=e[4],o=e[8],l=e[1],u=e[5],d=e[9],h=e[2],p=e[6],v=e[10];return t*(u*v-d*p)-a*(l*v-d*h)+o*(l*p-u*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,a){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=a),this}invert(){const e=this.elements,t=e[0],a=e[1],o=e[2],l=e[3],u=e[4],d=e[5],h=e[6],p=e[7],v=e[8],x=e[9],_=e[10],y=e[11],M=e[12],w=e[13],g=e[14],S=e[15],b=t*d-a*u,F=t*h-o*u,I=t*p-l*u,P=a*h-o*d,L=a*p-l*d,A=o*p-l*h,D=v*w-x*M,Q=v*g-_*M,k=v*S-y*M,$=x*g-_*w,ne=x*S-y*w,H=_*S-y*g,se=b*H-F*ne+I*$+P*k-L*Q+A*D;if(se===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const oe=1/se;return e[0]=(d*H-h*ne+p*$)*oe,e[1]=(o*ne-a*H-l*$)*oe,e[2]=(w*A-g*L+S*P)*oe,e[3]=(_*L-x*A-y*P)*oe,e[4]=(h*k-u*H-p*Q)*oe,e[5]=(t*H-o*k+l*Q)*oe,e[6]=(g*I-M*A-S*F)*oe,e[7]=(v*A-_*I+y*F)*oe,e[8]=(u*ne-d*k+p*D)*oe,e[9]=(a*k-t*ne-l*D)*oe,e[10]=(M*L-w*I+S*b)*oe,e[11]=(x*I-v*L-y*b)*oe,e[12]=(d*Q-u*$-h*D)*oe,e[13]=(t*$-a*Q+o*D)*oe,e[14]=(w*F-M*P-g*b)*oe,e[15]=(v*P-x*F+_*b)*oe,this}scale(e){const t=this.elements,a=e.x,o=e.y,l=e.z;return t[0]*=a,t[4]*=o,t[8]*=l,t[1]*=a,t[5]*=o,t[9]*=l,t[2]*=a,t[6]*=o,t[10]*=l,t[3]*=a,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],a=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,a,o))}makeTranslation(e,t,a){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,a,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),a=Math.sin(e);return this.set(1,0,0,0,0,t,-a,0,0,a,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),a=Math.sin(e);return this.set(t,0,a,0,0,1,0,0,-a,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),a=Math.sin(e);return this.set(t,-a,0,0,a,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const a=Math.cos(t),o=Math.sin(t),l=1-a,u=e.x,d=e.y,h=e.z,p=l*u,v=l*d;return this.set(p*u+a,p*d-o*h,p*h+o*d,0,p*d+o*h,v*d+a,v*h-o*u,0,p*h-o*d,v*h+o*u,l*h*h+a,0,0,0,0,1),this}makeScale(e,t,a){return this.set(e,0,0,0,0,t,0,0,0,0,a,0,0,0,0,1),this}makeShear(e,t,a,o,l,u){return this.set(1,a,l,0,e,1,u,0,t,o,1,0,0,0,0,1),this}compose(e,t,a){const o=this.elements,l=t._x,u=t._y,d=t._z,h=t._w,p=l+l,v=u+u,x=d+d,_=l*p,y=l*v,M=l*x,w=u*v,g=u*x,S=d*x,b=h*p,F=h*v,I=h*x,P=a.x,L=a.y,A=a.z;return o[0]=(1-(w+S))*P,o[1]=(y+I)*P,o[2]=(M-F)*P,o[3]=0,o[4]=(y-I)*L,o[5]=(1-(_+S))*L,o[6]=(g+b)*L,o[7]=0,o[8]=(M+F)*A,o[9]=(g-b)*A,o[10]=(1-(_+w))*A,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,a){const o=this.elements;e.x=o[12],e.y=o[13],e.z=o[14];const l=this.determinantAffine();if(l===0)return a.set(1,1,1),t.identity(),this;let u=Xa.set(o[0],o[1],o[2]).length();const d=Xa.set(o[4],o[5],o[6]).length(),h=Xa.set(o[8],o[9],o[10]).length();l<0&&(u=-u),yi.copy(this);const p=1/u,v=1/d,x=1/h;return yi.elements[0]*=p,yi.elements[1]*=p,yi.elements[2]*=p,yi.elements[4]*=v,yi.elements[5]*=v,yi.elements[6]*=v,yi.elements[8]*=x,yi.elements[9]*=x,yi.elements[10]*=x,t.setFromRotationMatrix(yi),a.x=u,a.y=d,a.z=h,this}makePerspective(e,t,a,o,l,u,d=Ci,h=!1){const p=this.elements,v=2*l/(t-e),x=2*l/(a-o),_=(t+e)/(t-e),y=(a+o)/(a-o);let M,w;if(h)M=l/(u-l),w=u*l/(u-l);else if(d===Ci)M=-(u+l)/(u-l),w=-2*u*l/(u-l);else if(d===yc)M=-u/(u-l),w=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=v,p[4]=0,p[8]=_,p[12]=0,p[1]=0,p[5]=x,p[9]=y,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=w,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,t,a,o,l,u,d=Ci,h=!1){const p=this.elements,v=2/(t-e),x=2/(a-o),_=-(t+e)/(t-e),y=-(a+o)/(a-o);let M,w;if(h)M=1/(u-l),w=u/(u-l);else if(d===Ci)M=-2/(u-l),w=-(u+l)/(u-l);else if(d===yc)M=-1/(u-l),w=-l/(u-l);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=v,p[4]=0,p[8]=0,p[12]=_,p[1]=0,p[5]=x,p[9]=0,p[13]=y,p[2]=0,p[6]=0,p[10]=M,p[14]=w,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const t=this.elements,a=e.elements;for(let o=0;o<16;o++)if(t[o]!==a[o])return!1;return!0}fromArray(e,t=0){for(let a=0;a<16;a++)this.elements[a]=e[a+t];return this}toArray(e=[],t=0){const a=this.elements;return e[t]=a[0],e[t+1]=a[1],e[t+2]=a[2],e[t+3]=a[3],e[t+4]=a[4],e[t+5]=a[5],e[t+6]=a[6],e[t+7]=a[7],e[t+8]=a[8],e[t+9]=a[9],e[t+10]=a[10],e[t+11]=a[11],e[t+12]=a[12],e[t+13]=a[13],e[t+14]=a[14],e[t+15]=a[15],e}};Rc.prototype.isMatrix4=!0;let en=Rc;const Xa=new ae,yi=new en,tM=new ae(0,0,0),nM=new ae(1,1,1),kr=new ae,bl=new ae,ii=new ae,E0=new en,w0=new ps;class va{constructor(e=0,t=0,a=0,o=va.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=a,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,a,o=this._order){return this._x=e,this._y=t,this._z=a,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,a=!0){const o=e.elements,l=o[0],u=o[4],d=o[8],h=o[1],p=o[5],v=o[9],x=o[2],_=o[6],y=o[10];switch(t){case"XYZ":this._y=Math.asin(vt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,y),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(_,p),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,y),this._z=Math.atan2(h,p)):(this._y=Math.atan2(-x,l),this._z=0);break;case"ZXY":this._x=Math.asin(vt(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-x,y),this._z=Math.atan2(-u,p)):(this._y=0,this._z=Math.atan2(h,l));break;case"ZYX":this._y=Math.asin(-vt(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(_,y),this._z=Math.atan2(h,l)):(this._x=0,this._z=Math.atan2(-u,p));break;case"YZX":this._z=Math.asin(vt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-v,p),this._y=Math.atan2(-x,l)):(this._x=0,this._y=Math.atan2(d,y));break;case"XZY":this._z=Math.asin(-vt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(_,p),this._y=Math.atan2(d,l)):(this._x=Math.atan2(-v,y),this._y=0);break;default:ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,a===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,a){return E0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(E0,t,a)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return w0.setFromEuler(this),this.setFromQuaternion(w0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}va.DEFAULT_ORDER="XYZ";class uv{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let iM=0;const T0=new ae,Ya=new ps,ar=new en,Pl=new ae,to=new ae,rM=new ae,aM=new ps,R0=new ae(1,0,0),C0=new ae(0,1,0),b0=new ae(0,0,1),P0={type:"added"},sM={type:"removed"},qa={type:"childadded",child:null},Pf={type:"childremoved",child:null};let Lf=!0,Df=!0;class $i extends _a{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:iM++}),this.uuid=vo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=$i.DEFAULT_UP.clone();const e=new ae,t=new va,a=new ps,o=new ae(1,1,1);function l(){a.setFromEuler(t,!1)}function u(){t.setFromQuaternion(a,void 0,!1)}t._onChange(l),a._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new en},normalMatrix:{value:new dt}}),this.matrix=new en,this.matrixWorld=new en,this.matrixAutoUpdate=Lf,this.matrixWorldAutoUpdate=Df,this.matrixWorldNeedsUpdate=!1,this.layers=new uv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ya.setFromAxisAngle(e,t),this.quaternion.multiply(Ya),this}rotateOnWorldAxis(e,t){return Ya.setFromAxisAngle(e,t),this.quaternion.premultiply(Ya),this}rotateX(e){return this.rotateOnAxis(R0,e)}rotateY(e){return this.rotateOnAxis(C0,e)}rotateZ(e){return this.rotateOnAxis(b0,e)}translateOnAxis(e,t){return T0.copy(e).applyQuaternion(this.quaternion),this.position.add(T0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(R0,e)}translateY(e){return this.translateOnAxis(C0,e)}translateZ(e){return this.translateOnAxis(b0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ar.copy(this.matrixWorld).invert())}lookAt(e,t,a){e.isVector3?Pl.copy(e):Pl.set(e,t,a);const o=this.parent;this.updateWorldMatrix(!0,!1),to.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ar.lookAt(to,Pl,this.up):ar.lookAt(Pl,to,this.up),this.quaternion.setFromRotationMatrix(ar),o&&(ar.extractRotation(o.matrixWorld),Ya.setFromRotationMatrix(ar),this.quaternion.premultiply(Ya.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(P0),qa.child=e,this.dispatchEvent(qa),qa.child=null):Dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sM),Pf.child=e,this.dispatchEvent(Pf),Pf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ar.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ar.multiply(e.parent.matrixWorld)),e.applyMatrix4(ar),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(P0),qa.child=e,this.dispatchEvent(qa),qa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let a=0,o=this.children.length;a<o;a++){const u=this.children[a].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,a=[]){this[e]===t&&a.push(this);const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].getObjectsByProperty(e,t,a);return a}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,e,rM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,aM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let a=0,o=t.length;a<o;a++)t[a].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let a=0,o=t.length;a<o;a++)t[a].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,a=e.y,o=e.z,l=this.matrix.elements;l[12]+=t-l[0]*t-l[4]*a-l[8]*o,l[13]+=a-l[1]*t-l[5]*a-l[9]*o,l[14]+=o-l[2]*t-l[6]*a-l[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let a=0,o=t.length;a<o;a++)t[a].updateMatrixWorld(e)}updateWorldMatrix(e,t,a=!1){const o=this.parent;if(e===!0&&o!==null&&o.updateWorldMatrix(!0,!1)===!0&&(a=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||a)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,a=!0),t===!0){const l=this.children;for(let u=0,d=l.length;u<d;u++)l[u].updateWorldMatrix(!1,!0,a)}return a}toJSON(e){const t=e===void 0||typeof e=="string",a={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,o.name=this.name,o.castShadow=this.castShadow,o.receiveShadow=this.receiveShadow,o.visible=this.visible,o.frustumCulled=this.frustumCulled,o.renderOrder=this.renderOrder,o.static=this.static,o.matrixAutoUpdate=this.matrixAutoUpdate,o.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(o.count=this.count),this.isInstancedMesh&&(o.type="InstancedMesh",o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(o.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(d=>({...d})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function l(d,h){return d[h.uuid]===void 0&&(d[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const h=d.shapes;if(Array.isArray(h))for(let p=0,v=h.length;p<v;p++){const x=h[p];l(e.shapes,x)}else l(e.shapes,h)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let h=0,p=this.material.length;h<p;h++)d.push(l(e.materials,this.material[h]));o.material=d}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let d=0;d<this.children.length;d++)o.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let d=0;d<this.animations.length;d++){const h=this.animations[d];o.animations.push(l(e.animations,h))}}if(t){const d=u(e.geometries),h=u(e.materials),p=u(e.textures),v=u(e.images),x=u(e.shapes),_=u(e.skeletons),y=u(e.animations),M=u(e.nodes);d.length>0&&(a.geometries=d),h.length>0&&(a.materials=h),p.length>0&&(a.textures=p),v.length>0&&(a.images=v),x.length>0&&(a.shapes=x),_.length>0&&(a.skeletons=_),y.length>0&&(a.animations=y),M.length>0&&(a.nodes=M)}return a.object=o,a;function u(d){const h=[];for(const p in d){const v=d[p];delete v.metadata,h.push(v)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let a=0;a<e.children.length;a++){const o=e.children[a];this.add(o.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return hr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Lf}static set DEFAULT_MATRIX_AUTO_UPDATE(e){hr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Lf=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return hr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Df}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){hr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Df=e}}$i.DEFAULT_UP=new ae(0,1,0);class Ll extends $i{constructor(){super(),this.isGroup=!0,this.type="Group"}}const oM={type:"move"};class Nf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ll,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ll,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ae,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ae),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ll,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ae,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ae,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const a of e.hand.values())this._getHandJoint(t,a)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,a){let o=null,l=null,u=null;const d=this._targetRay,h=this._grip,p=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(p&&e.hand){u=!0;for(const w of e.hand.values()){const g=t.getJointPose(w,a),S=this._getHandJoint(p,w);g!==null&&(S.matrix.fromArray(g.transform.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=g.radius),S.visible=g!==null}const v=p.joints["index-finger-tip"],x=p.joints["thumb-tip"],_=v.position.distanceTo(x.position),y=.02,M=.005;p.inputState.pinching&&_>y+M?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&_<=y-M&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,a),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:e,target:this})));d!==null&&(o=t.getPose(e.targetRaySpace,a),o===null&&l!==null&&(o=l),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(oM)))}return d!==null&&(d.visible=o!==null),h!==null&&(h.visible=l!==null),p!==null&&(p.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const a=new Ll;a.matrixAutoUpdate=!1,a.visible=!1,e.joints[t.jointName]=a,e.add(a)}return e.joints[t.jointName]}}const fv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},la={h:0,s:0,l:0};function If(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class Nt{constructor(e,t,a){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,a)}set(e,t,a){if(t===void 0&&a===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,a);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.colorSpaceToWorking(this,t),this}setRGB(e,t,a,o=Et.workingColorSpace){return this.r=e,this.g=t,this.b=a,Et.colorSpaceToWorking(this,o),this}setHSL(e,t,a,o=Et.workingColorSpace){if(e=Yy(e,1),t=vt(t,0,1),a=vt(a,0,1),t===0)this.r=this.g=this.b=a;else{const l=a<=.5?a*(1+t):a+t-a*t,u=2*a-l;this.r=If(u,l,e+1/3),this.g=If(u,l,e),this.b=If(u,l,e-1/3)}return Et.colorSpaceToWorking(this,o),this}setStyle(e,t=hi){function a(l){l!==void 0&&parseFloat(l)<1&&ut("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=o[1],d=o[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return a(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return a(l[4]),this.setRGB(Math.min(100,parseFloat(l[1]))/100,Math.min(100,parseFloat(l[2]))/100,Math.min(100,parseFloat(l[3]))/100,t);break;case"hsl":case"hsla":if(l=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return a(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:ut("Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);ut("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hi){const a=fv[e.toLowerCase()];return a!==void 0?this.setHex(a,t):ut("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mr(e.r),this.g=mr(e.g),this.b=mr(e.b),this}copyLinearToSRGB(e){return this.r=ss(e.r),this.g=ss(e.g),this.b=ss(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hi){return Et.workingToColorSpace(Un.copy(this),e),Math.round(vt(Un.r*255,0,255))*65536+Math.round(vt(Un.g*255,0,255))*256+Math.round(vt(Un.b*255,0,255))}getHexString(e=hi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.workingToColorSpace(Un.copy(this),t);const a=Un.r,o=Un.g,l=Un.b,u=Math.max(a,o,l),d=Math.min(a,o,l);let h,p;const v=(d+u)/2;if(d===u)h=0,p=0;else{const x=u-d;switch(p=v<=.5?x/(u+d):x/(2-u-d),u){case a:h=(o-l)/x+(o<l?6:0);break;case o:h=(l-a)/x+2;break;case l:h=(a-o)/x+4;break}h/=6}return e.h=h,e.s=p,e.l=v,e}getRGB(e,t=Et.workingColorSpace){return Et.workingToColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=hi){Et.workingToColorSpace(Un.copy(this),e);const t=Un.r,a=Un.g,o=Un.b;return e!==hi?`color(${e} ${t.toFixed(3)} ${a.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(a*255)},${Math.round(o*255)})`}offsetHSL(e,t,a){return this.getHSL(Mi),this.setHSL(Mi.h+e,Mi.s+t,Mi.l+a)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,a){return this.r=e.r+(t.r-e.r)*a,this.g=e.g+(t.g-e.g)*a,this.b=e.b+(t.b-e.b)*a,this}lerpHSL(e,t){this.getHSL(Mi),e.getHSL(la),Mi.s===0&&(Mi.h=la.h),la.s===0&&(la.h=Mi.h);const a=wf(Mi.h,la.h,t),o=wf(Mi.s,la.s,t),l=wf(Mi.l,la.l,t);return this.setHSL(a,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,a=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*a+l[6]*o,this.g=l[1]*t+l[4]*a+l[7]*o,this.b=l[2]*t+l[5]*a+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Un=new Nt;Nt.NAMES=fv;class L0 extends $i{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new va,this.environmentIntensity=1,this.environmentRotation=new va,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ei=new ae,sr=new ae,Uf=new ae,or=new ae,ja=new ae,Qa=new ae,D0=new ae,Ff=new ae,Of=new ae,Bf=new ae,kf=new $t,zf=new $t,Gf=new $t;class Xr{constructor(e=new ae,t=new ae,a=new ae){this.a=e,this.b=t,this.c=a}static getNormal(e,t,a,o){o.subVectors(a,t),Ei.subVectors(e,t),o.cross(Ei);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,a,o,l){Ei.subVectors(o,t),sr.subVectors(a,t),Uf.subVectors(e,t);const u=Ei.dot(Ei),d=Ei.dot(sr),h=Ei.dot(Uf),p=sr.dot(sr),v=sr.dot(Uf),x=u*p-d*d;if(x===0)return l.set(0,0,0),null;const _=1/x,y=(p*h-d*v)*_,M=(u*v-d*h)*_;return l.set(1-y-M,M,y)}static containsPoint(e,t,a,o){return this.getBarycoord(e,t,a,o,or)===null?!1:or.x>=0&&or.y>=0&&or.x+or.y<=1}static getInterpolation(e,t,a,o,l,u,d,h){return this.getBarycoord(e,t,a,o,or)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(l,or.x),h.addScaledVector(u,or.y),h.addScaledVector(d,or.z),h)}static getInterpolatedAttribute(e,t,a,o,l,u){return kf.setScalar(0),zf.setScalar(0),Gf.setScalar(0),kf.fromBufferAttribute(e,t),zf.fromBufferAttribute(e,a),Gf.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(kf,l.x),u.addScaledVector(zf,l.y),u.addScaledVector(Gf,l.z),u}static isFrontFacing(e,t,a,o){return Ei.subVectors(a,t),sr.subVectors(e,t),Ei.cross(sr).dot(o)<0}set(e,t,a){return this.a.copy(e),this.b.copy(t),this.c.copy(a),this}setFromPointsAndIndices(e,t,a,o){return this.a.copy(e[t]),this.b.copy(e[a]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,a,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,a),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),sr.subVectors(this.a,this.b),Ei.cross(sr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Xr.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Xr.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,a,o,l){return Xr.getInterpolation(e,this.a,this.b,this.c,t,a,o,l)}containsPoint(e){return Xr.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Xr.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const a=this.a,o=this.b,l=this.c;let u,d;ja.subVectors(o,a),Qa.subVectors(l,a),Ff.subVectors(e,a);const h=ja.dot(Ff),p=Qa.dot(Ff);if(h<=0&&p<=0)return t.copy(a);Of.subVectors(e,o);const v=ja.dot(Of),x=Qa.dot(Of);if(v>=0&&x<=v)return t.copy(o);const _=h*x-v*p;if(_<=0&&h>=0&&v<=0&&h-v>0)return u=h/(h-v),t.copy(a).addScaledVector(ja,u);Bf.subVectors(e,l);const y=ja.dot(Bf),M=Qa.dot(Bf);if(M>=0&&y<=M)return t.copy(l);const w=y*p-h*M;if(w<=0&&p>=0&&M<=0)return d=p/(p-M),t.copy(a).addScaledVector(Qa,d);const g=v*M-y*x;if(g<=0&&x-v>=0&&y-M>=0)return D0.subVectors(l,o),d=(x-v)/(x-v+(y-M)),t.copy(o).addScaledVector(D0,d);const S=1/(g+w+_);return u=w*S,d=_*S,t.copy(a).addScaledVector(ja,u).addScaledVector(Qa,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class _o{constructor(e=new ae(1/0,1/0,1/0),t=new ae(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,a=e.length;t<a;t+=3)this.expandByPoint(wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,a=e.count;t<a;t++)this.expandByPoint(wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,a=e.length;t<a;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const a=wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(a),this.max.copy(e).add(a),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const a=e.geometry;if(a!==void 0){const l=a.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let u=0,d=l.count;u<d;u++)e.isMesh===!0?e.getVertexPosition(u,wi):wi.fromBufferAttribute(l,u),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Dl.copy(e.boundingBox)):(a.boundingBox===null&&a.computeBoundingBox(),Dl.copy(a.boundingBox)),Dl.applyMatrix4(e.matrixWorld),this.union(Dl)}const o=e.children;for(let l=0,u=o.length;l<u;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,a;return e.normal.x>0?(t=e.normal.x*this.min.x,a=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,a=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,a+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,a+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,a+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,a+=e.normal.z*this.min.z),t<=-e.constant&&a>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(no),Nl.subVectors(this.max,no),$a.subVectors(e.a,no),Ka.subVectors(e.b,no),Za.subVectors(e.c,no),!Hf(lM,$a,Ka,Za,Nl)))return!1;zr.subVectors(Ka,$a),Gr.subVectors(Za,Ka),ca.subVectors($a,Za);let t=[0,-zr.z,zr.y,0,-Gr.z,Gr.y,0,-ca.z,ca.y,zr.z,0,-zr.x,Gr.z,0,-Gr.x,ca.z,0,-ca.x,-zr.y,zr.x,0,-Gr.y,Gr.x,0,-ca.y,ca.x,0];return Hf(t,$a,Ka,Za,Nl)?(Il.crossVectors(zr,Gr),t=[Il.x,Il.y,Il.z],Hf(t,$a,Ka,Za,Nl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(lr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),lr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),lr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),lr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),lr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),lr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),lr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),lr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(lr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const lr=[new ae,new ae,new ae,new ae,new ae,new ae,new ae,new ae],wi=new ae,Dl=new _o,$a=new ae,Ka=new ae,Za=new ae,zr=new ae,Gr=new ae,ca=new ae,no=new ae,Nl=new ae,Il=new ae,ua=new ae,lM=[1,0,0,0,1,0,0,0,1];function Hf(r,e,t,a,o){for(let l=0,u=r.length-3;l<=u;l+=3){ua.fromArray(r,l);const d=o.x*Math.abs(ua.x)+o.y*Math.abs(ua.y)+o.z*Math.abs(ua.z),h=e.dot(ua),p=t.dot(ua),v=a.dot(ua);if(Math.max(-Math.max(h,p,v),Math.min(h,p,v))>d)return!1}return!0}const dn=new ae,Ul=new gt;let cM=0;class gr extends _a{constructor(e,t,a=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cM++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=a,this.usage=Gy,this.updateRanges=[],this.gpuType=Ri,this.version=0,this._normalizationScale=e!==void 0?uh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,a){e*=this.itemSize,a*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[a+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,a=this.count;t<a;t++)Ul.fromBufferAttribute(this,t),Ul.applyMatrix3(e),this.setXY(t,Ul.x,Ul.y);else if(this.itemSize===3)for(let t=0,a=this.count;t<a;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix3(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let t=0,a=this.count;t<a;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,a=this.count;t<a;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,a=this.count;t<a;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let a=this.array[e*this.itemSize+t];return this.normalized&&(a=this._denormalize(a)),a}setComponent(e,t,a){return this.normalized&&(a=this._normalize(a)),this.array[e*this.itemSize+t]=a,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=a,this}setXYZ(e,t,a,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),a=this._normalize(a),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=a,this.array[e+2]=o,this}setXYZW(e,t,a,o,l){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),a=this._normalize(a),o=this._normalize(o),l=this._normalize(l)),this.array[e+0]=t,this.array[e+1]=a,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):qy(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):jy(e,this.array)}}class dv extends gr{constructor(e,t,a){super(new Uint16Array(e),t,a)}}class hv extends gr{constructor(e,t,a){super(new Uint32Array(e),t,a)}}class vr extends gr{constructor(e,t,a){super(new Float32Array(e),t,a)}}const uM=new _o,io=new ae,Vf=new ae;class Dc{constructor(e=new ae,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const a=this.center;t!==void 0?a.copy(t):uM.setFromPoints(e).getCenter(a);let o=0;for(let l=0,u=e.length;l<u;l++)o=Math.max(o,a.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const a=this.center.distanceToSquared(e);return t.copy(e),a>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;io.subVectors(e,this.center);const t=io.lengthSq();if(t>this.radius*this.radius){const a=Math.sqrt(t),o=(a-this.radius)*.5;this.center.addScaledVector(io,o/a),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(io.copy(e.center).add(Vf)),this.expandByPoint(io.copy(e.center).sub(Vf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let fM=0;const di=new en,Wf=new $i,Ja=new ae,ri=new _o,ro=new _o,zi=new ae,Fl=new ae,Ol=new ae;class Ar extends _a{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fM++}),this.uuid=vo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hy(e)?hv:dv)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,a=0){this.groups.push({start:e,count:t,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const a=this.attributes.normal;if(a!==void 0){const l=new dt().getNormalMatrix(e);a.applyNormalMatrix(l),a.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return di.makeRotationFromQuaternion(e),this.applyMatrix4(di),this}rotateX(e){return di.makeRotationX(e),this.applyMatrix4(di),this}rotateY(e){return di.makeRotationY(e),this.applyMatrix4(di),this}rotateZ(e){return di.makeRotationZ(e),this.applyMatrix4(di),this}translate(e,t,a){return di.makeTranslation(e,t,a),this.applyMatrix4(di),this}scale(e,t,a){return di.makeScale(e,t,a),this.applyMatrix4(di),this}lookAt(e){return Wf.lookAt(e),Wf.updateMatrix(),this.applyMatrix4(Wf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ja).negate(),this.translate(Ja.x,Ja.y,Ja.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const a=[];for(let o=0,l=e.length;o<l;o++){const u=e[o];a.push(u.x,u.y,u.z||0)}this.setAttribute("position",new vr(a,3))}else{const a=Math.min(e.length,t.count);for(let o=0;o<a;o++){const l=e[o];t.setXYZ(o,l.x,l.y,l.z||0)}e.length>t.count&&ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _o);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ae(-1/0,-1/0,-1/0),new ae(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let a=0,o=t.length;a<o;a++){const l=t[a];ri.setFromBufferAttribute(l),this.morphTargetsRelative?(Fl.addVectors(this.boundingBox.min,ri.min),Ol.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(Fl),this.boundingBox.expandByPoint(Ol)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dc);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ae,1/0);return}if(e){const a=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const d=t[l];ro.setFromBufferAttribute(d),this.morphTargetsRelative?(Fl.addVectors(ri.min,ro.min),Ol.addVectors(ri.max,ro.max),ri.expandByPoint(Fl),ri.expandByPoint(Ol)):(ri.expandByPoint(ro.min),ri.expandByPoint(ro.max))}ri.getCenter(a);let o=0;for(let l=0,u=e.count;l<u;l++)zi.fromBufferAttribute(e,l),o=Math.max(o,a.distanceToSquared(zi));if(t)for(let l=0,u=t.length;l<u;l++){const d=t[l],h=this.morphTargetsRelative;for(let p=0,v=d.count;p<v;p++)zi.fromBufferAttribute(d,p),h&&(Ja.fromBufferAttribute(e,p),zi.add(Ja)),o=Math.max(o,a.distanceToSquared(zi))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&Dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const a=t.position,o=t.normal,l=t.uv;let u=this.getAttribute("tangent");(u===void 0||u.count!==a.count)&&(u=new gr(new Float32Array(4*a.count),4),this.setAttribute("tangent",u));const d=[],h=[],p=new Uint8Array(a.count);for(let Q=0;Q<a.count;Q++)d[Q]=new ae,h[Q]=new ae;const v=new ae,x=new ae,_=new ae,y=new gt,M=new gt,w=new gt,g=new ae,S=new ae;function b(Q,k,$){p[Q]=p[k]=p[$]=1,v.fromBufferAttribute(a,Q),x.fromBufferAttribute(a,k),_.fromBufferAttribute(a,$),y.fromBufferAttribute(l,Q),M.fromBufferAttribute(l,k),w.fromBufferAttribute(l,$),x.sub(v),_.sub(v),M.sub(y),w.sub(y);const ne=1/(M.x*w.y-w.x*M.y);isFinite(ne)&&(g.copy(x).multiplyScalar(w.y).addScaledVector(_,-M.y).multiplyScalar(ne),S.copy(_).multiplyScalar(M.x).addScaledVector(x,-w.x).multiplyScalar(ne),d[Q].add(g),d[k].add(g),d[$].add(g),h[Q].add(S),h[k].add(S),h[$].add(S))}let F=this.groups;F.length===0&&(F=[{start:0,count:e.count}]);for(let Q=0,k=F.length;Q<k;++Q){const $=F[Q],ne=$.start,H=$.count;for(let se=ne,oe=Math.min(e.count,ne+H);se<oe;se+=3)b(e.getX(se+0),e.getX(se+1),e.getX(se+2))}const I=new ae,P=new ae,L=new ae,A=new ae;function D(Q){L.fromBufferAttribute(o,Q),A.copy(L);const k=d[Q];I.copy(k),I.sub(L.multiplyScalar(L.dot(k))).normalize(),I.lengthSq()===0&&(Math.abs(A.x)<.9?I.set(1,0,0):I.set(0,1,0),I.crossVectors(A,I).normalize()),P.crossVectors(A,k);const ne=P.dot(h[Q])<0?-1:1;u.setXYZW(Q,I.x,I.y,I.z,ne)}for(let Q=0,k=a.count;Q<k;++Q)p[Q]&&D(Q);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let a=this.getAttribute("normal");if(a===void 0||a.count!==t.count)a=new gr(new Float32Array(t.count*3),3),this.setAttribute("normal",a);else for(let _=0,y=a.count;_<y;_++)a.setXYZ(_,0,0,0);const o=new ae,l=new ae,u=new ae,d=new ae,h=new ae,p=new ae,v=new ae,x=new ae;if(e)for(let _=0,y=e.count;_<y;_+=3){const M=e.getX(_+0),w=e.getX(_+1),g=e.getX(_+2);o.fromBufferAttribute(t,M),l.fromBufferAttribute(t,w),u.fromBufferAttribute(t,g),v.subVectors(u,l),x.subVectors(o,l),v.cross(x),d.fromBufferAttribute(a,M),h.fromBufferAttribute(a,w),p.fromBufferAttribute(a,g),d.add(v),h.add(v),p.add(v),a.setXYZ(M,d.x,d.y,d.z),a.setXYZ(w,h.x,h.y,h.z),a.setXYZ(g,p.x,p.y,p.z)}else for(let _=0,y=t.count;_<y;_+=3)o.fromBufferAttribute(t,_+0),l.fromBufferAttribute(t,_+1),u.fromBufferAttribute(t,_+2),v.subVectors(u,l),x.subVectors(o,l),v.cross(x),a.setXYZ(_+0,v.x,v.y,v.z),a.setXYZ(_+1,v.x,v.y,v.z),a.setXYZ(_+2,v.x,v.y,v.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,a=e.count;t<a;t++)zi.fromBufferAttribute(e,t),zi.normalize(),e.setXYZ(t,zi.x,zi.y,zi.z)}toNonIndexed(){function e(d,h){const p=d.array,v=d.itemSize,x=d.normalized,_=new p.constructor(h.length*v);let y=0,M=0;for(let w=0,g=h.length;w<g;w++){d.isInterleavedBufferAttribute?y=h[w]*d.data.stride+d.offset:y=h[w]*v;for(let S=0;S<v;S++)_[M++]=p[y++]}return new gr(_,v,x)}if(this.index===null)return ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ar,a=this.index.array,o=this.attributes;for(const d in o){const h=o[d],p=e(h,a);t.setAttribute(d,p)}const l=this.morphAttributes;for(const d in l){const h=[],p=l[d];for(let v=0,x=p.length;v<x;v++){const _=p[v],y=e(_,a);h.push(y)}t.morphAttributes[d]=h}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let d=0,h=u.length;d<h;d++){const p=u[d];t.addGroup(p.start,p.count,p.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const h=this.parameters;for(const p in h)h[p]!==void 0&&(e[p]=h[p]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const a=this.attributes;for(const h in a){const p=a[h];e.data.attributes[h]=p.toJSON(e.data)}const o={};let l=!1;for(const h in this.morphAttributes){const p=this.morphAttributes[h],v=[];for(let x=0,_=p.length;x<_;x++){const y=p[x];v.push(y.toJSON(e.data))}v.length>0&&(o[h]=v,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const a=e.index;a!==null&&this.setIndex(a.clone());const o=e.attributes;for(const p in o){const v=o[p];this.setAttribute(p,v.clone(t))}const l=e.morphAttributes;for(const p in l){const v=[],x=l[p];for(let _=0,y=x.length;_<y;_++)v.push(x[_].clone(t));this.morphAttributes[p]=v}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let p=0,v=u.length;p<v;p++){const x=u[p];this.addGroup(x.start,x.count,x.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Xf=new ae,dM=new ae,hM=new dt;class Vr{constructor(e=new ae(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,a,o){return this.normal.set(e,t,a),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,a){const o=Xf.subVectors(a,t).cross(dM.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,a=!0){const o=e.delta(Xf),l=this.normal.dot(o);if(l===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/l;return a===!0&&(u<0||u>1)?null:t.copy(e.start).addScaledVector(o,u)}intersectsLine(e){const t=this.distanceToPoint(e.start),a=this.distanceToPoint(e.end);return t<0&&a>0||a<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const a=t||hM.getNormalMatrix(e),o=this.coplanarPoint(Xf).applyMatrix4(e),l=this.normal.applyMatrix3(a).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let pM=0;class xo extends _a{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pM++}),this.uuid=vo(),this.name="",this.type="Material",this.blending=lo,this.side=pa,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gg,this.blendDst=Hg,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=po,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uy,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mf,this.stencilZFail=Mf,this.stencilZPass=Mf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const a=e[t];if(a===void 0){ut(`Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){ut(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(a):o&&o.isVector2&&a&&a.isVector2||o&&o.isEuler&&a&&a.isEuler||o&&o.isVector3&&a&&a.isVector3?o.copy(a):this[t]=a}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const a={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};a.uuid=this.uuid,a.type=this.type,a.blending=this.blending,a.side=this.side,a.shadowSide=this.shadowSide,a.vertexColors=this.vertexColors,a.opacity=this.opacity,a.transparent=this.transparent,a.blendSrc=this.blendSrc,a.blendDst=this.blendDst,a.blendEquation=this.blendEquation,a.blendSrcAlpha=this.blendSrcAlpha,a.blendDstAlpha=this.blendDstAlpha,a.blendEquationAlpha=this.blendEquationAlpha,a.blendColor=this.blendColor.getHex(),a.blendAlpha=this.blendAlpha,a.depthFunc=this.depthFunc,a.depthTest=this.depthTest,a.depthWrite=this.depthWrite,a.colorWrite=this.colorWrite,a.clipIntersection=this.clipIntersection,a.clipShadows=this.clipShadows,a.stencilWriteMask=this.stencilWriteMask,a.stencilFunc=this.stencilFunc,a.stencilRef=this.stencilRef,a.stencilFuncMask=this.stencilFuncMask,a.stencilFail=this.stencilFail,a.stencilZFail=this.stencilZFail,a.stencilZPass=this.stencilZPass,a.stencilWrite=this.stencilWrite,a.polygonOffset=this.polygonOffset,a.polygonOffsetFactor=this.polygonOffsetFactor,a.polygonOffsetUnits=this.polygonOffsetUnits,a.dithering=this.dithering,a.alphaTest=this.alphaTest,a.alphaHash=this.alphaHash,a.alphaToCoverage=this.alphaToCoverage,a.premultipliedAlpha=this.premultipliedAlpha,a.forceSinglePass=this.forceSinglePass,a.allowOverride=this.allowOverride,a.visible=this.visible,a.toneMapped=this.toneMapped,a.name=this.name,this.color&&this.color.isColor&&(a.color=this.color.getHex()),this.roughness!==void 0&&(a.roughness=this.roughness),this.metalness!==void 0&&(a.metalness=this.metalness),this.sheen!==void 0&&(a.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(a.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(a.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(a.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(a.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(a.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(a.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(a.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(a.shininess=this.shininess),this.clearcoat!==void 0&&(a.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(a.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(a.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(a.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(a.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(a.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(a.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,a.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(a.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(a.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(a.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(a.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(a.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(a.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(a.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(a.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(a.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(a.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(a.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(a.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(a.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(a.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(a.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(a.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(a.lightMap=this.lightMap.toJSON(e).uuid,a.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(a.aoMap=this.aoMap.toJSON(e).uuid,a.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(a.bumpMap=this.bumpMap.toJSON(e).uuid,a.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(a.normalMap=this.normalMap.toJSON(e).uuid,a.normalMapType=this.normalMapType,a.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(a.displacementMap=this.displacementMap.toJSON(e).uuid,a.displacementScale=this.displacementScale,a.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(a.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(a.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(a.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(a.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(a.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(a.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(a.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(a.combine=this.combine)),this.envMapRotation!==void 0&&(a.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(a.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(a.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(a.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(a.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(a.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(a.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(a.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(a.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(a.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(a.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(a.size=this.size),this.sizeAttenuation!==void 0&&(a.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(a.clippingPlanes=this.clippingPlanes.map(l=>l.toJSON())),this.rotation!==void 0&&(a.rotation=this.rotation),this.depthPacking!==void 0&&(a.depthPacking=this.depthPacking),this.linewidth!==void 0&&(a.linewidth=this.linewidth),this.linecap!==void 0&&(a.linecap=this.linecap),this.linejoin!==void 0&&(a.linejoin=this.linejoin),this.dashSize!==void 0&&(a.dashSize=this.dashSize),this.gapSize!==void 0&&(a.gapSize=this.gapSize),this.scale!==void 0&&(a.scale=this.scale),this.wireframe!==void 0&&(a.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(a.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(a.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(a.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(a.flatShading=this.flatShading),this.fog!==void 0&&(a.fog=this.fog),Object.keys(this.userData).length>0&&(a.userData=this.userData);function o(l){const u=[];for(const d in l){const h=l[d];delete h.metadata,u.push(h)}return u}if(t){const l=o(e.textures),u=o(e.images);l.length>0&&(a.textures=l),u.length>0&&(a.images=u)}return a}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Nt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(a=>new Vr().fromJSON(a))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let a=e.normalScale;Array.isArray(a)===!1&&(a=[a,a]),this.normalScale=new gt().fromArray(a)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let a=null;if(t!==null){const o=t.length;a=new Array(o);for(let l=0;l!==o;++l)a[l]=t[l].clone()}return this.clippingPlanes=a,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const cr=new ae,Yf=new ae,Bl=new ae,kl=new ae;class pv{constructor(e=new ae,t=new ae(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const a=t.dot(this.direction);return a<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,a)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=cr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cr.copy(this.origin).addScaledVector(this.direction,t),cr.distanceToSquared(e))}distanceSqToSegment(e,t,a,o){Yf.copy(e).add(t).multiplyScalar(.5),Bl.copy(t).sub(e).normalize(),kl.copy(this.origin).sub(Yf);const l=e.distanceTo(t)*.5,u=-this.direction.dot(Bl),d=kl.dot(this.direction),h=-kl.dot(Bl),p=kl.lengthSq(),v=Math.abs(1-u*u);let x,_,y,M;if(v>0)if(x=u*h-d,_=u*d-h,M=l*v,x>=0)if(_>=-M)if(_<=M){const w=1/v;x*=w,_*=w,y=x*(x+u*_+2*d)+_*(u*x+_+2*h)+p}else _=l,x=Math.max(0,-(u*_+d)),y=-x*x+_*(_+2*h)+p;else _=-l,x=Math.max(0,-(u*_+d)),y=-x*x+_*(_+2*h)+p;else _<=-M?(x=Math.max(0,-(-u*l+d)),_=x>0?-l:Math.min(Math.max(-l,-h),l),y=-x*x+_*(_+2*h)+p):_<=M?(x=0,_=Math.min(Math.max(-l,-h),l),y=_*(_+2*h)+p):(x=Math.max(0,-(u*l+d)),_=x>0?l:Math.min(Math.max(-l,-h),l),y=-x*x+_*(_+2*h)+p);else _=u>0?-l:l,x=Math.max(0,-(u*_+d)),y=-x*x+_*(_+2*h)+p;return a&&a.copy(this.origin).addScaledVector(this.direction,x),o&&o.copy(Yf).addScaledVector(Bl,_),y}intersectSphere(e,t){if(e.radius<0)return null;cr.subVectors(e.center,this.origin);const a=cr.dot(this.direction),o=cr.dot(cr)-a*a,l=e.radius*e.radius;if(o>l)return null;const u=Math.sqrt(l-o),d=a-u,h=a+u;return h<0?null:d<0?this.at(h,t):this.at(d,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const a=-(this.origin.dot(e.normal)+e.constant)/t;return a>=0?a:null}intersectPlane(e,t){const a=this.distanceToPlane(e);return a===null?null:this.at(a,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let a,o,l,u,d,h;const p=1/this.direction.x,v=1/this.direction.y,x=1/this.direction.z,_=this.origin;return p>=0?(a=(e.min.x-_.x)*p,o=(e.max.x-_.x)*p):(a=(e.max.x-_.x)*p,o=(e.min.x-_.x)*p),v>=0?(l=(e.min.y-_.y)*v,u=(e.max.y-_.y)*v):(l=(e.max.y-_.y)*v,u=(e.min.y-_.y)*v),a>u||l>o||((l>a||isNaN(a))&&(a=l),(u<o||isNaN(o))&&(o=u),x>=0?(d=(e.min.z-_.z)*x,h=(e.max.z-_.z)*x):(d=(e.max.z-_.z)*x,h=(e.min.z-_.z)*x),a>h||d>o)||((d>a||a!==a)&&(a=d),(h<o||o!==o)&&(o=h),o<0)?null:this.at(a>=0?a:o,t)}intersectsBox(e){return this.intersectBox(e,cr)!==null}intersectTriangle(e,t,a,o,l){const u=this.origin,d=this.direction,h=d.x,p=d.y,v=d.z,x=e.x-u.x,_=e.y-u.y,y=e.z-u.z,M=t.x-u.x,w=t.y-u.y,g=t.z-u.z,S=a.x-u.x,b=a.y-u.y,F=a.z-u.z,I=Math.abs(h),P=Math.abs(p),L=Math.abs(v);let A,D,Q,k,$,ne,H,se,oe,de,q,X;if(I>=P&&I>=L?(Q=h,ne=x,oe=M,X=S,h>=0?(A=p,D=v,k=_,$=y,H=w,se=g,de=b,q=F):(A=v,D=p,k=y,$=_,H=g,se=w,de=F,q=b)):P>=L?(Q=p,ne=_,oe=w,X=b,p>=0?(A=v,D=h,k=y,$=x,H=g,se=M,de=F,q=S):(A=h,D=v,k=x,$=y,H=M,se=g,de=S,q=F)):(Q=v,ne=y,oe=g,X=F,v>=0?(A=h,D=p,k=x,$=_,H=M,se=w,de=S,q=b):(A=p,D=h,k=_,$=x,H=w,se=M,de=b,q=S)),Q===0)return null;const Y=A/Q,C=D/Q,j=1/Q,he=k-Y*ne,Oe=$-C*ne,J=H-Y*oe,ve=se-C*oe,xe=de-Y*X,Ne=q-C*X,me=xe*ve-Ne*J,Ke=he*Ne-Oe*xe,Wt=J*Oe-ve*he;if(o){if(me<0||Ke<0||Wt<0)return null}else if((me<0||Ke<0||Wt<0)&&(me>0||Ke>0||Wt>0))return null;const tt=me+Ke+Wt;if(tt===0)return null;const _t=j*(me*ne+Ke*oe+Wt*X);return(tt>0?_t<0:_t>0)?null:this.at(_t/tt,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class mM extends xo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new va,this.combine=Vg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const N0=new en,fa=new pv,zl=new Dc,I0=new ae,Gl=new ae,Hl=new ae,Vl=new ae,U0=new ae,F0=new ae,O0=new ae,Wl=new gt,Xl=new gt,Yl=new gt,qf=new $t,ql=new $t,B0=new ae,jl=new ae;class xr extends $i{constructor(e=new Ar,t=new mM){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,a=Object.keys(t);if(a.length>0){const o=t[a[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,a){const o=this.geometry,l=o.attributes[e],u=o.morphAttributes[e],d=o.morphTargetsRelative;a.fromBufferAttribute(l,t);const h=this.morphTargetInfluences;if(u&&h){ql.setScalar(0);for(let p=0,v=u.length;p<v;p++){const x=h[p];x!==0&&(qf.fromBufferAttribute(u[p],t),d?ql.addScaledVector(qf,x):ql.addScaledVector(qf.sub(a),x))}a.add(ql)}return a}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const a=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(a.boundingSphere===null&&a.computeBoundingSphere(),zl.copy(a.boundingSphere),zl.applyMatrix4(l),fa.copy(e.ray).recast(e.near),!(zl.containsPoint(fa.origin)===!1&&(fa.intersectSphere(zl,I0)===null||fa.origin.distanceToSquared(I0)>(e.far-e.near)**2))&&(N0.copy(l).invert(),fa.copy(e.ray).applyMatrix4(N0),!(a.boundingBox!==null&&fa.intersectsBox(a.boundingBox)===!1)&&this._computeIntersections(e,t,fa)))}_computeIntersections(e,t,a){let o;const l=this.geometry,u=this.material,d=l.index,h=l.attributes.position,p=l.attributes.uv,v=l.attributes.uv1,x=l.attributes.normal,_=l.groups,y=l.drawRange;if(d!==null)if(Array.isArray(u))for(let M=0,w=_.length;M<w;M++){const g=_[M],S=u[g.materialIndex],b=Math.max(g.start,y.start),F=Math.min(d.count,Math.min(g.start+g.count,y.start+y.count));for(let I=b,P=F;I<P;I+=3){const L=d.getX(I),A=d.getX(I+1),D=d.getX(I+2);o=Ql(this,S,e,a,p,v,x,L,A,D),o&&(o.faceIndex=Math.floor(I/3),o.face.materialIndex=g.materialIndex,t.push(o))}}else{const M=Math.max(0,y.start),w=Math.min(d.count,y.start+y.count);for(let g=M,S=w;g<S;g+=3){const b=d.getX(g),F=d.getX(g+1),I=d.getX(g+2);o=Ql(this,u,e,a,p,v,x,b,F,I),o&&(o.faceIndex=Math.floor(g/3),t.push(o))}}else if(h!==void 0)if(Array.isArray(u))for(let M=0,w=_.length;M<w;M++){const g=_[M],S=u[g.materialIndex],b=Math.max(g.start,y.start),F=Math.min(h.count,Math.min(g.start+g.count,y.start+y.count));for(let I=b,P=F;I<P;I+=3){const L=I,A=I+1,D=I+2;o=Ql(this,S,e,a,p,v,x,L,A,D),o&&(o.faceIndex=Math.floor(I/3),o.face.materialIndex=g.materialIndex,t.push(o))}}else{const M=Math.max(0,y.start),w=Math.min(h.count,y.start+y.count);for(let g=M,S=w;g<S;g+=3){const b=g,F=g+1,I=g+2;o=Ql(this,u,e,a,p,v,x,b,F,I),o&&(o.faceIndex=Math.floor(g/3),t.push(o))}}}}function gM(r,e,t,a,o,l,u,d){let h;if(e.side===Kn?h=a.intersectTriangle(u,l,o,!0,d):h=a.intersectTriangle(o,l,u,e.side===pa,d),h===null)return null;jl.copy(d),jl.applyMatrix4(r.matrixWorld);const p=t.ray.origin.distanceTo(jl);return p<t.near||p>t.far?null:{distance:p,point:jl.clone(),object:r}}function Ql(r,e,t,a,o,l,u,d,h,p){r.getVertexAttribute("position",d,Gl),r.getVertexAttribute("position",h,Hl),r.getVertexAttribute("position",p,Vl);const v=gM(r,e,t,a,Gl,Hl,Vl,B0);if(v){const x=new ae;Xr.getBarycoord(B0,Gl,Hl,Vl,x),o&&(r.getVertexAttribute("uv",d,Wl),r.getVertexAttribute("uv",h,Xl),r.getVertexAttribute("uv",p,Yl),v.uv=new gt().addScaledVector(Wl,x.x).addScaledVector(Xl,x.y).addScaledVector(Yl,x.z)),l&&(r.getVertexAttribute("uv1",d,Wl),r.getVertexAttribute("uv1",h,Xl),r.getVertexAttribute("uv1",p,Yl),v.uv1=new gt().addScaledVector(Wl,x.x).addScaledVector(Xl,x.y).addScaledVector(Yl,x.z)),u&&(r.getVertexAttribute("normal",d,U0),r.getVertexAttribute("normal",h,F0),r.getVertexAttribute("normal",p,O0),v.normal=new ae().addScaledVector(U0,x.x).addScaledVector(F0,x.y).addScaledVector(O0,x.z),v.normal.dot(a.direction)>0&&v.normal.multiplyScalar(-1));const _={a:d,b:h,c:p,normal:new ae,materialIndex:0};Xr.getNormal(Gl,Hl,Vl,_.normal),v.face=_,v.barycoord=x}return v}class vM extends Hn{constructor(e=null,t=1,a=1,o,l,u,d,h,p=on,v=on,x,_){super(null,u,d,h,p,v,o,l,x,_),this.isDataTexture=!0,this.image={data:e,width:t,height:a},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const da=new Dc,_M=new gt(.5,.5),$l=new ae;class Ec{constructor(e=new Vr,t=new Vr,a=new Vr,o=new Vr,l=new Vr,u=new Vr){this.planes=[e,t,a,o,l,u]}set(e,t,a,o,l,u){const d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(a),d[3].copy(o),d[4].copy(l),d[5].copy(u),this}copy(e){const t=this.planes;for(let a=0;a<6;a++)t[a].copy(e.planes[a]);return this}setFromProjectionMatrix(e,t=Ci,a=!1){const o=this.planes,l=e.elements,u=l[0],d=l[1],h=l[2],p=l[3],v=l[4],x=l[5],_=l[6],y=l[7],M=l[8],w=l[9],g=l[10],S=l[11],b=l[12],F=l[13],I=l[14],P=l[15];if(o[0].setComponents(p-u,y-v,S-M,P-b).normalize(),o[1].setComponents(p+u,y+v,S+M,P+b).normalize(),o[2].setComponents(p+d,y+x,S+w,P+F).normalize(),o[3].setComponents(p-d,y-x,S-w,P-F).normalize(),a)o[4].setComponents(h,_,g,I).normalize(),o[5].setComponents(p-h,y-_,S-g,P-I).normalize();else if(o[4].setComponents(p-h,y-_,S-g,P-I).normalize(),t===Ci)o[5].setComponents(p+h,y+_,S+g,P+I).normalize();else if(t===yc)o[5].setComponents(h,_,g,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),da.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),da.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(da)}intersectsSprite(e){da.center.set(0,0,0);const t=_M.distanceTo(e.center);return da.radius=.7071067811865476+t,da.applyMatrix4(e.matrixWorld),this.intersectsSphere(da)}intersectsSphere(e){const t=this.planes,a=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(a)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let a=0;a<6;a++){const o=t[a];if($l.x=o.normal.x>0?e.max.x:e.min.x,$l.y=o.normal.y>0?e.max.y:e.min.y,$l.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint($l)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let a=0;a<6;a++)if(t[a].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const k0=new en;class dh{constructor(){this.coordinateSystem=Ci,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,a=this._frustums;for(let o=0;o<t.length;o++){const l=t[o];k0.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),a[o]===void 0&&(a[o]=new Ec),a[o].setFromProjectionMatrix(k0,l.coordinateSystem,l.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let a=0;a<this._count;a++)if(t[a].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let a=0;a<this._count;a++)if(t[a].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let a=0;a<this._count;a++)if(t[a].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let a=0;a<this._count;a++)if(t[a].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let a=0;a<this._count;a++)if(t[a].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,a=e._frustums;for(let o=0;o<e._count;o++)t[o]===void 0&&(t[o]=new Ec),t[o].copy(a[o]);return this._count=e._count,this}clone(){return new dh().copy(this)}}class xM extends xo{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const z0=new en,Yd=new pv,Kl=new Dc,Zl=new ae;class AM extends $i{constructor(e=new Ar,t=new xM){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const a=this.geometry,o=this.matrixWorld,l=e.params.Points.threshold,u=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),Kl.copy(a.boundingSphere),Kl.applyMatrix4(o),Kl.radius+=l,e.ray.intersectsSphere(Kl)===!1)return;z0.copy(o).invert(),Yd.copy(e.ray).applyMatrix4(z0);const d=l/o.getMaxScaleOnAxis(),h=d*d,p=a.index,x=a.attributes.position;if(p!==null){const _=Math.max(0,u.start),y=Math.min(p.count,u.start+u.count);for(let M=_,w=y;M<w;M++){const g=p.getX(M);Zl.fromBufferAttribute(x,g),G0(Zl,g,h,o,e,t,this)}}else{const _=Math.max(0,u.start),y=Math.min(x.count,u.start+u.count);for(let M=_,w=y;M<w;M++)Zl.fromBufferAttribute(x,M),G0(Zl,M,h,o,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,a=Object.keys(t);if(a.length>0){const o=t[a[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}}function G0(r,e,t,a,o,l,u){const d=Yd.distanceSqToPoint(r);if(d<t){const h=new ae;Yd.closestPointToPoint(r,h),h.applyMatrix4(a);const p=o.ray.origin.distanceTo(h);if(p<o.near||p>o.far)return;l.push({distance:p,distanceToRay:Math.sqrt(d),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:u})}}class mv extends Hn{constructor(e=[],t=qr,a,o,l,u,d,h,p,v){super(e,t,a,o,l,u,d,h,p,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class us extends Hn{constructor(e,t,a=Qi,o,l,u,d=on,h=on,p,v=_r,x=1){if(v!==_r&&v!==fr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const _={width:e,height:t,depth:x};super(_,o,l,u,d,h,v,a,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class gv extends us{constructor(e,t=Qi,a=qr,o,l,u=on,d=on,h,p=_r){const v={width:e,height:e,depth:1},x=[v,v,v,v,v,v];super(e,e,t,a,o,l,u,d,h,p),this.image=x,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class vv extends Hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ao extends Ar{constructor(e=1,t=1,a=1,o=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:a,widthSegments:o,heightSegments:l,depthSegments:u};const d=this;o=Math.floor(o),l=Math.floor(l),u=Math.floor(u);const h=[],p=[],v=[],x=[];let _=0,y=0;M("z","y","x",-1,-1,a,t,e,u,l,0),M("z","y","x",1,-1,a,t,-e,u,l,1),M("x","z","y",1,1,e,a,t,o,u,2),M("x","z","y",1,-1,e,a,-t,o,u,3),M("x","y","z",1,-1,e,t,a,o,l,4),M("x","y","z",-1,-1,e,t,-a,o,l,5),this.setIndex(h),this.setAttribute("position",new vr(p,3)),this.setAttribute("normal",new vr(v,3)),this.setAttribute("uv",new vr(x,2));function M(w,g,S,b,F,I,P,L,A,D,Q){const k=I/A,$=P/D,ne=I/2,H=P/2,se=L/2,oe=A+1,de=D+1;let q=0,X=0;const Y=new ae;for(let C=0;C<de;C++){const j=C*$-H;for(let he=0;he<oe;he++){const Oe=he*k-ne;Y[w]=Oe*b,Y[g]=j*F,Y[S]=se,p.push(Y.x,Y.y,Y.z),Y[w]=0,Y[g]=0,Y[S]=L>0?1:-1,v.push(Y.x,Y.y,Y.z),x.push(he/A),x.push(1-C/D),q+=1}}for(let C=0;C<D;C++)for(let j=0;j<A;j++){const he=_+j+oe*C,Oe=_+j+oe*(C+1),J=_+(j+1)+oe*(C+1),ve=_+(j+1)+oe*C;h.push(he,Oe,ve),h.push(Oe,J,ve),X+=6}d.addGroup(y,X,Q),y+=X,_+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ao(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class SM{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ut("Curve: .getPoint() not implemented.")}getPointAt(e,t){const a=this.getUtoTmapping(e);return this.getPoint(a,t)}getPoints(e=5){const t=[];for(let a=0;a<=e;a++)t.push(this.getPoint(a/e));return t}getSpacedPoints(e=5){const t=[];for(let a=0;a<=e;a++)t.push(this.getPointAt(a/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let a,o=this.getPoint(0),l=0;t.push(0);for(let u=1;u<=e;u++)a=this.getPoint(u/e),l+=a.distanceTo(o),t.push(l),o=a;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const a=this.getLengths();let o=0;const l=a.length;let u;t?u=t:u=e*a[l-1];let d=0,h=l-1,p;for(;d<=h;)if(o=Math.floor(d+(h-d)/2),p=a[o]-u,p<0)d=o+1;else if(p>0)h=o-1;else{h=o;break}if(o=h,a[o]===u)return o/(l-1);const v=a[o],_=a[o+1]-v,y=(u-v)/_;return(o+y)/(l-1)}getTangent(e,t){let o=e-1e-4,l=e+1e-4;o<0&&(o=0),l>1&&(l=1);const u=this.getPoint(o),d=this.getPoint(l),h=t||(u.isVector2?new gt:new ae);return h.copy(d).sub(u).normalize(),h}getTangentAt(e,t){const a=this.getUtoTmapping(e);return this.getTangent(a,t)}computeFrenetFrames(e,t=!1){const a=new ae,o=[],l=[],u=[],d=new ae,h=new en;for(let y=0;y<=e;y++){const M=y/e;o[y]=this.getTangentAt(M,new ae)}l[0]=new ae,u[0]=new ae;let p=Number.MAX_VALUE;const v=Math.abs(o[0].x),x=Math.abs(o[0].y),_=Math.abs(o[0].z);v<=p&&(p=v,a.set(1,0,0)),x<=p&&(p=x,a.set(0,1,0)),_<=p&&a.set(0,0,1),d.crossVectors(o[0],a).normalize(),l[0].crossVectors(o[0],d),u[0].crossVectors(o[0],l[0]);for(let y=1;y<=e;y++){if(l[y]=l[y-1].clone(),u[y]=u[y-1].clone(),d.crossVectors(o[y-1],o[y]),d.length()>Number.EPSILON){d.normalize();const M=Math.acos(vt(o[y-1].dot(o[y]),-1,1));l[y].applyMatrix4(h.makeRotationAxis(d,M))}u[y].crossVectors(o[y],l[y])}if(t===!0){let y=Math.acos(vt(l[0].dot(l[e]),-1,1));y/=e,o[0].dot(d.crossVectors(l[0],l[e]))>0&&(y=-y);for(let M=1;M<=e;M++)l[M].applyMatrix4(h.makeRotationAxis(o[M],y*M)),u[M].crossVectors(o[M],l[M])}return{tangents:o,normals:l,binormals:u}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}function hh(){let r=0,e=0,t=0,a=0;function o(l,u,d,h){r=l,e=d,t=-3*l+3*u-2*d-h,a=2*l-2*u+d+h}return{initCatmullRom:function(l,u,d,h,p){o(u,d,p*(d-l),p*(h-u))},initNonuniformCatmullRom:function(l,u,d,h,p,v,x){let _=(u-l)/p-(d-l)/(p+v)+(d-u)/v,y=(d-u)/v-(h-u)/(v+x)+(h-d)/x;_*=v,y*=v,o(u,d,_,y)},calc:function(l){const u=l*l,d=u*l;return r+e*l+t*u+a*d}}}const H0=new ae,V0=new ae,jf=new hh,Qf=new hh,$f=new hh;class yM extends SM{constructor(e=[],t=!1,a="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=a,this.tension=o}getPoint(e,t=new ae){const a=t,o=this.points,l=o.length,u=(l-(this.closed?0:1))*e;let d=Math.floor(u),h=u-d;this.closed?d+=d>0?0:(Math.floor(Math.abs(d)/l)+1)*l:h===0&&d===l-1&&(d=l-2,h=1);let p,v;this.closed||d>0?p=o[(d-1)%l]:(V0.subVectors(o[0],o[1]).add(o[0]),p=V0);const x=o[d%l],_=o[(d+1)%l];if(this.closed||d+2<l?v=o[(d+2)%l]:(H0.subVectors(o[l-1],o[l-2]).add(o[l-1]),v=H0),this.curveType==="centripetal"||this.curveType==="chordal"){const y=this.curveType==="chordal"?.5:.25;let M=Math.pow(p.distanceToSquared(x),y),w=Math.pow(x.distanceToSquared(_),y),g=Math.pow(_.distanceToSquared(v),y);w<1e-4&&(w=1),M<1e-4&&(M=w),g<1e-4&&(g=w),jf.initNonuniformCatmullRom(p.x,x.x,_.x,v.x,M,w,g),Qf.initNonuniformCatmullRom(p.y,x.y,_.y,v.y,M,w,g),$f.initNonuniformCatmullRom(p.z,x.z,_.z,v.z,M,w,g)}else this.curveType==="catmullrom"&&(jf.initCatmullRom(p.x,x.x,_.x,v.x,this.tension),Qf.initCatmullRom(p.y,x.y,_.y,v.y,this.tension),$f.initCatmullRom(p.z,x.z,_.z,v.z,this.tension));return a.set(jf.calc(h),Qf.calc(h),$f.calc(h)),a}copy(e){super.copy(e),this.points=[];for(let t=0,a=e.points.length;t<a;t++){const o=e.points[t];this.points.push(o.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,a=this.points.length;t<a;t++){const o=this.points[t];e.points.push(o.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,a=e.points.length;t<a;t++){const o=e.points[t];this.points.push(new ae().fromArray(o))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}class fs extends Ar{constructor(e=1,t=1,a=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:a,heightSegments:o};const l=e/2,u=t/2,d=Math.floor(a),h=Math.floor(o),p=d+1,v=h+1,x=e/d,_=t/h,y=[],M=[],w=[],g=[];for(let S=0;S<v;S++){const b=S*_-u;for(let F=0;F<p;F++){const I=F*x-l;M.push(I,-b,0),w.push(0,0,1),g.push(F/d),g.push(1-S/h)}}for(let S=0;S<h;S++)for(let b=0;b<d;b++){const F=b+p*S,I=b+p*(S+1),P=b+1+p*(S+1),L=b+1+p*S;y.push(F,I,L),y.push(I,P,L)}this.setIndex(y),this.setAttribute("position",new vr(M,3)),this.setAttribute("normal",new vr(w,3)),this.setAttribute("uv",new vr(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fs(e.width,e.height,e.widthSegments,e.heightSegments)}}function ds(r){const e={};for(const t in r){e[t]={};for(const a in r[t]){const o=r[t][a];if(W0(o))o.isRenderTargetTexture?(ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][a]=null):e[t][a]=o.clone();else if(Array.isArray(o))if(W0(o[0])){const l=[];for(let u=0,d=o.length;u<d;u++)l[u]=o[u].clone();e[t][a]=l}else e[t][a]=o.slice();else e[t][a]=o}}return e}function Gn(r){const e={};for(let t=0;t<r.length;t++){const a=ds(r[t]);for(const o in a)e[o]=a[o]}return e}function W0(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function MM(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function _v(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}const EM={clone:ds,merge:Gn};var wM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,TM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ji extends xo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wM,this.fragmentShader=TM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ds(e.uniforms),this.uniformsGroups=MM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?t.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[o]={type:"m4",value:u.toArray()}:t.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const a={};for(const o in this.extensions)this.extensions[o]===!0&&(a[o]=!0);return Object.keys(a).length>0&&(t.extensions=a),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const a in e.uniforms){const o=e.uniforms[a];switch(this.uniforms[a]={},o.type){case"t":this.uniforms[a].value=t[o.value]||null;break;case"c":this.uniforms[a].value=new Nt().setHex(o.value);break;case"v2":this.uniforms[a].value=new gt().fromArray(o.value);break;case"v3":this.uniforms[a].value=new ae().fromArray(o.value);break;case"v4":this.uniforms[a].value=new $t().fromArray(o.value);break;case"m3":this.uniforms[a].value=new dt().fromArray(o.value);break;case"m4":this.uniforms[a].value=new en().fromArray(o.value);break;default:this.uniforms[a].value=o.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const a in e.extensions)this.extensions[a]=e.extensions[a];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class RM extends ji{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class CM extends xo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ny,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class bM extends xo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Jl=new ae,ec=new ps,Gi=new ae;class xv extends $i{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new en,this.projectionMatrix=new en,this.projectionMatrixInverse=new en,this.coordinateSystem=Ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Jl,ec,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jl,ec,Gi.set(1,1,1)).invert()}updateWorldMatrix(e,t,a=!1){const o=super.updateWorldMatrix(e,t,a);return this.matrixWorld.decompose(Jl,ec,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jl,ec,Gi.set(1,1,1)).invert(),o}clone(){return new this.constructor().copy(this)}}const Hr=new ae,X0=new gt,Y0=new gt;class Ti extends xv{constructor(e=50,t=1,a=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=a,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Wd*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ef*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wd*2*Math.atan(Math.tan(Ef*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,a){Hr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hr.x,Hr.y).multiplyScalar(-e/Hr.z),Hr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(Hr.x,Hr.y).multiplyScalar(-e/Hr.z)}getViewSize(e,t){return this.getViewBounds(e,X0,Y0),t.subVectors(Y0,X0)}setViewOffset(e,t,a,o,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=a,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ef*.5*this.fov)/this.zoom,a=2*t,o=this.aspect*a,l=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const h=u.fullWidth,p=u.fullHeight;l+=u.offsetX*o/h,t-=u.offsetY*a/p,o*=u.width/h,a*=u.height/p}const d=this.filmOffset;d!==0&&(l+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-a,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Av extends xv{constructor(e=-1,t=1,a=1,o=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=a,this.bottom=o,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,a,o,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=a,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),a=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=a-e,u=a+e,d=o+t,h=o-t;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=p*this.view.offsetX,u=l+p*this.view.width,d-=v*this.view.offsetY,h=d-v*this.view.height}this.projectionMatrix.makeOrthographic(l,u,d,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const es=-90,ts=1;class ph extends $i{constructor(e,t,a){super(),this.type="CubeCamera",this.renderTarget=a,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Ti(es,ts,e,t);o.layers=this.layers,this.add(o);const l=new Ti(es,ts,e,t);l.layers=this.layers,this.add(l);const u=new Ti(es,ts,e,t);u.layers=this.layers,this.add(u);const d=new Ti(es,ts,e,t);d.layers=this.layers,this.add(d);const h=new Ti(es,ts,e,t);h.layers=this.layers,this.add(h);const p=new Ti(es,ts,e,t);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[a,o,l,u,d,h]=t;for(const p of t)this.remove(p);if(e===Ci)a.up.set(0,1,0),a.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===yc)a.up.set(0,-1,0),a.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of t)this.add(p),p.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:a,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,d,h,p,v]=this.children,x=e.getRenderTarget(),_=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const w=a.texture.mipmapsAutoUpdate;a.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(a,0,o),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(a,1,o),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(a,2,o),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(a,3,o),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(a,4,o),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),a.texture.mipmapsAutoUpdate=w,e.setRenderTarget(a,5,o),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,v),e.setRenderTarget(x,_,y),e.xr.enabled=M,a.texture.needsPMREMUpdate=!0}}class PM extends Ti{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Ah=class Ah{constructor(e,t,a,o){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,a,o)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let a=0;a<4;a++)this.elements[a]=e[a+t];return this}set(e,t,a,o){const l=this.elements;return l[0]=e,l[2]=t,l[1]=a,l[3]=o,this}};Ah.prototype.isMatrix2=!0;let q0=Ah;function j0(r,e,t,a){const o=LM(a);switch(t){case nv:return r*e;case rv:return r*e/o.components*o.byteLength;case oh:return r*e/o.components*o.byteLength;case ga:return r*e*2/o.components*o.byteLength;case lh:return r*e*2/o.components*o.byteLength;case iv:return r*e*3/o.components*o.byteLength;case Yi:return r*e*4/o.components*o.byteLength;case ch:return r*e*4/o.components*o.byteLength;case uc:case fc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case dc:case hc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case md:case vd:return Math.max(r,16)*Math.max(e,8)/4;case pd:case gd:return Math.max(r,8)*Math.max(e,8)/2;case _d:case xd:case Sd:case yd:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Ad:case _c:case Md:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ed:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case wd:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Td:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Rd:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Cd:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case bd:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Pd:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Ld:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Dd:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Nd:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Id:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Ud:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Fd:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Od:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Bd:case kd:case zd:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Gd:case Hd:return Math.ceil(r/4)*Math.ceil(e/4)*8;case xc:case Vd:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function LM(r){switch(r){case pi:case Zg:return{byteLength:1,components:1};case mo:case Jg:case Li:return{byteLength:2,components:1};case ah:case sh:return{byteLength:2,components:4};case Qi:case rh:case Ri:return{byteLength:4,components:1};case ev:case tv:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ih}}));typeof window<"u"&&(window.__THREE__?ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ih);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Sv(){let r=null,e=!1,t=null,a=null;function o(l,u){a=r.requestAnimationFrame(o),t(l,u)}return{start:function(){e!==!0&&t!==null&&r!==null&&(a=r.requestAnimationFrame(o),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(a),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){r=l}}}function DM(r){const e=new WeakMap;function t(h,p){const v=h.array,x=h.usage,_=v.byteLength,y=r.createBuffer();r.bindBuffer(p,y),r.bufferData(p,v,x),h.onUploadCallback();let M;if(v instanceof Float32Array)M=r.FLOAT;else if(typeof Float16Array<"u"&&v instanceof Float16Array)M=r.HALF_FLOAT;else if(v instanceof Uint16Array)M=r.UNSIGNED_SHORT;else if(v instanceof Int16Array)M=r.SHORT;else if(v instanceof Uint32Array)M=r.UNSIGNED_INT;else if(v instanceof Int32Array)M=r.INT;else if(v instanceof Int8Array)M=r.BYTE;else if(v instanceof Uint8Array)M=r.UNSIGNED_BYTE;else if(v instanceof Uint8ClampedArray)M=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+v);return{buffer:y,type:M,bytesPerElement:v.BYTES_PER_ELEMENT,version:h.version,size:_}}function a(h,p,v){const x=p.array,_=p.updateRanges;if(r.bindBuffer(v,h),_.length===0)r.bufferSubData(v,0,x);else{_.sort(o);let y=0;for(let M=1;M<_.length;M++){const w=_[y],g=_[M];g.start<=w.start+w.count+1?w.count=Math.max(w.count,g.start+g.count-w.start):(++y,_[y]=g)}_.length=y+1;for(let M=0,w=_.length;M<w;M++){const g=_[M];r.bufferSubData(v,g.start*x.BYTES_PER_ELEMENT,x,g.start,g.count)}p.clearUpdateRanges()}p.onUploadCallback()}function o(h,p){return h.start-p.start}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function u(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=e.get(h);p&&(r.deleteBuffer(p.buffer),e.delete(h))}function d(h,p){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const x=e.get(h);(!x||x.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const v=e.get(h);if(v===void 0)e.set(h,t(h,p));else if(v.version<h.version){if(v.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(v.buffer,h,p),v.version=h.version}}return{get:l,remove:u,update:d}}var NM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,IM=`#ifdef USE_ALPHAHASH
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
#endif`,UM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,FM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,OM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,BM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kM=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,zM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,GM=`#ifdef USE_BATCHING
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
#endif`,HM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,VM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,WM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,XM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,YM=`#ifdef USE_IRIDESCENCE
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
#endif`,qM=`#ifdef USE_BUMPMAP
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
#endif`,jM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,QM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$M=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,KM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ZM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,JM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,e1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,t1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,n1=`#define PI 3.141592653589793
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
} // validated`,i1=`vec3 transformedNormal = objectNormal;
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
#endif`,r1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,a1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,s1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,o1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,l1="gl_FragColor = linearToOutputTexel( gl_FragColor );",c1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,u1=`#ifdef USE_ENVMAP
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
#endif`,f1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,d1=`#ifdef USE_ENVMAP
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
#endif`,h1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,p1=`#ifdef USE_ENVMAP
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
#endif`,m1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,g1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,v1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,x1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,A1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,S1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,y1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,M1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,E1=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,w1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,T1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,R1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,C1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,b1=`PhysicalMaterial material;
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
#endif`,P1=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,L1=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,D1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,N1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,I1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,U1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,F1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,k1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,z1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,G1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,H1=`#if defined( USE_POINTS_UV )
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
#endif`,V1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,W1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,X1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Y1=`#if defined( USE_MORPHCOLORS )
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
#endif`,q1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j1=`#ifdef USE_MORPHTARGETS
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
#endif`,Q1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,K1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Z1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,tE=`#ifdef USE_NORMALMAP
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
#endif`,nE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,iE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rE=`#ifdef USE_CLEARCOATMAP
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
#endif`,sE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,oE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,uE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fE=`#ifdef DITHERING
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
#endif`,hE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,mE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vE=`float getShadowMask() {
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
}`,_E=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xE=`#ifdef USE_SKINNING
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
#endif`,yE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ME=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,EE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,TE=`#ifdef USE_TRANSMISSION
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
#endif`,bE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,PE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,LE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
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
}`,IE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,UE=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,FE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,OE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,BE=`#include <common>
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
}`,kE=`#if DEPTH_PACKING == 3200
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
}`,zE=`#define DISTANCE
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
}`,HE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,VE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,WE=`uniform float scale;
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
}`,XE=`uniform vec3 diffuse;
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
}`,YE=`#include <common>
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
}`,jE=`#define LAMBERT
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
}`,QE=`#define LAMBERT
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
}`,$E=`#define MATCAP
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
}`,KE=`#define MATCAP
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
}`,ZE=`#define NORMAL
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
}`,JE=`#define NORMAL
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
}`,ew=`#define PHONG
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
}`,tw=`#define PHONG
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
}`,nw=`#define STANDARD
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
}`,iw=`#define STANDARD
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
}`,rw=`#define TOON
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
}`,aw=`#define TOON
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
}`,sw=`uniform float size;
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
}`,ow=`uniform vec3 diffuse;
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
}`,lw=`#include <common>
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
}`,cw=`uniform vec3 color;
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
}`,uw=`uniform float rotation;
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
}`,fw=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:NM,alphahash_pars_fragment:IM,alphamap_fragment:UM,alphamap_pars_fragment:FM,alphatest_fragment:OM,alphatest_pars_fragment:BM,aomap_fragment:kM,aomap_pars_fragment:zM,batching_pars_vertex:GM,batching_vertex:HM,begin_vertex:VM,beginnormal_vertex:WM,bsdfs:XM,iridescence_fragment:YM,bumpmap_pars_fragment:qM,clipping_planes_fragment:jM,clipping_planes_pars_fragment:QM,clipping_planes_pars_vertex:$M,clipping_planes_vertex:KM,color_fragment:ZM,color_pars_fragment:JM,color_pars_vertex:e1,color_vertex:t1,common:n1,defaultnormal_vertex:i1,displacementmap_pars_vertex:r1,displacementmap_vertex:a1,emissivemap_fragment:s1,emissivemap_pars_fragment:o1,colorspace_fragment:l1,colorspace_pars_fragment:c1,envmap_fragment:u1,envmap_common_pars_fragment:f1,envmap_pars_fragment:d1,envmap_pars_vertex:h1,envmap_physical_pars_fragment:E1,envmap_vertex:p1,fog_vertex:m1,fog_pars_vertex:g1,fog_fragment:v1,fog_pars_fragment:_1,gradientmap_pars_fragment:x1,lightmap_pars_fragment:A1,lights_lambert_fragment:S1,lights_lambert_pars_fragment:y1,lights_pars_begin:M1,lights_toon_fragment:w1,lights_toon_pars_fragment:T1,lights_phong_fragment:R1,lights_phong_pars_fragment:C1,lights_physical_fragment:b1,lights_physical_pars_fragment:P1,lights_fragment_begin:L1,lights_fragment_maps:D1,lights_fragment_end:N1,lightprobes_pars_fragment:I1,logdepthbuf_fragment:U1,logdepthbuf_pars_fragment:F1,logdepthbuf_pars_vertex:O1,logdepthbuf_vertex:B1,map_fragment:k1,map_pars_fragment:z1,map_particle_fragment:G1,map_particle_pars_fragment:H1,metalnessmap_fragment:V1,metalnessmap_pars_fragment:W1,morphinstance_vertex:X1,morphcolor_vertex:Y1,morphnormal_vertex:q1,morphtarget_pars_vertex:j1,morphtarget_vertex:Q1,normal_fragment_begin:$1,normal_fragment_maps:K1,normal_pars_fragment:Z1,normal_pars_vertex:J1,normal_vertex:eE,normalmap_pars_fragment:tE,clearcoat_normal_fragment_begin:nE,clearcoat_normal_fragment_maps:iE,clearcoat_pars_fragment:rE,iridescence_pars_fragment:aE,opaque_fragment:sE,packing:oE,premultiplied_alpha_fragment:lE,project_vertex:cE,dithering_fragment:uE,dithering_pars_fragment:fE,roughnessmap_fragment:dE,roughnessmap_pars_fragment:hE,shadowmap_pars_fragment:pE,shadowmap_pars_vertex:mE,shadowmap_vertex:gE,shadowmask_pars_fragment:vE,skinbase_vertex:_E,skinning_pars_vertex:xE,skinning_vertex:AE,skinnormal_vertex:SE,specularmap_fragment:yE,specularmap_pars_fragment:ME,tonemapping_fragment:EE,tonemapping_pars_fragment:wE,transmission_fragment:TE,transmission_pars_fragment:RE,uv_pars_fragment:CE,uv_pars_vertex:bE,uv_vertex:PE,worldpos_vertex:LE,background_vert:DE,background_frag:NE,backgroundCube_vert:IE,backgroundCube_frag:UE,cube_vert:FE,cube_frag:OE,depth_vert:BE,depth_frag:kE,distance_vert:zE,distance_frag:GE,equirect_vert:HE,equirect_frag:VE,linedashed_vert:WE,linedashed_frag:XE,meshbasic_vert:YE,meshbasic_frag:qE,meshlambert_vert:jE,meshlambert_frag:QE,meshmatcap_vert:$E,meshmatcap_frag:KE,meshnormal_vert:ZE,meshnormal_frag:JE,meshphong_vert:ew,meshphong_frag:tw,meshphysical_vert:nw,meshphysical_frag:iw,meshtoon_vert:rw,meshtoon_frag:aw,points_vert:sw,points_frag:ow,shadow_vert:lw,shadow_frag:cw,sprite_vert:uw,sprite_frag:fw};class mh extends bi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const a={width:e,height:e,depth:1},o=[a,a,a,a,a,a];this.texture=new mv(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const a={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Ao(5,5,5),l=new ji({name:"CubemapFromEquirect",uniforms:ds(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:Kn,blending:as});l.uniforms.tEquirect.value=t;const u=new xr(o,l),d=t.minFilter;return t.minFilter===ls&&(t.minFilter=$n),new ph(1,10,this).update(e,u),t.minFilter=d,u.geometry.dispose(),u.material.dispose(),this}clear(e,t=!0,a=!0,o=!0){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,a,o);e.setRenderTarget(l)}}class yv{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ph(1,10,null),this._boxMesh=new xr(new Ao(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let a;return e.mapping===qr||e.mapping===ma?(this._cubemapMaterial===null&&(this._cubemapMaterial=$0(this._name)),a=this._cubemapMaterial,a.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Q0(this._name)),a=this._equirectMaterial),a.uniforms.envMap.value=e,this.render(t,0,a),t}render(e,t,a){const o=this._boxMesh,l=this._cubeCamera;o.material=a,l.renderTarget=e,l.activeMipmapLevel=t;const u=e.width>>t;e.viewport.set(0,0,u,u),l.update(this._renderer,o),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Q0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function wc(r,e,t){return new mh(r,{minFilter:ls,generateMipmaps:e,type:Li,colorSpace:Ac,depthBuffer:t})}function ms(r,e,t){return new ji({name:r,uniforms:e,vertexShader:mt.cube_vert,fragmentShader:t,side:Kn,blending:as,depthTest:!1,depthWrite:!1})}function Q0(r){return ms(r+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function $0(r){return ms(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const dw=256,K0=256,hw=512;class pw{constructor(e){this._cubeMapGenerator=new yv(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,a=null){const o=t*9-1,l=(o<0?Math.max(o+1,0):Math.pow(2,o))/64,u=Math.min(Math.max(Xd(6/l),16),dw),d=Math.min(2*u,K0),h=2/d,p=2/u,v=Math.max(Math.sqrt(Math.max(l*l-p*p/3-h*h/6,0)),.25*p);a!==null&&a.width!==u&&(a.dispose(),a=null),a===null&&(a=wc(u,!1,!1),a.texture.minFilter=$n);const x=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=mw());const _=this._blurMaterial.uniforms;return _.envMap.value=x.texture,_.falloff.value=-.5/(v*v),_.level.value=Math.log2(x.width/d),_.sourceSize.value=d,_.radius.value=u>16?Math.ceil(4*v/h):0,this._cubeMapGenerator.render(a,0,this._blurMaterial),a}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,o=e.mapping===qr||e.mapping===ma?t[0].width||t[0].image.width:t.width/8,l=Math.min(Math.max(Xd(o),K0),hw);return this._sourceTarget!==null&&this._sourceTarget.width!==l&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=wc(l,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function mw(){return ms("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const ze={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},Xi={basic:{uniforms:Gn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:Gn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Nt(0)},envMapIntensity:{value:1}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:Gn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:Gn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:Gn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new Nt(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:Gn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:Gn([ze.points,ze.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:Gn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:Gn([ze.common,ze.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:Gn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:Gn([ze.sprite,ze.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:Gn([ze.common,ze.displacementmap,{referencePosition:{value:new ae},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:Gn([ze.lights,ze.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};Xi.physical={uniforms:Gn([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new dt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};const tc={r:0,b:0,g:0},gw=new en,Mv=new dt;Mv.set(-1,0,0,0,1,0,0,0,1);function vw(r,e,t,a,o,l){const u=new Nt(0);let d=o===!0?0:1,h,p,v=null,x=0,_=null,y=new WeakMap,M=null;function w(P){let L=P.isScene===!0?P.background:null;if(L&&L.isTexture){const A=L.mapping;(A===qr||A===ma||A===lc||A===cc)&&P.backgroundBlurriness>0&&L.isPMREMTexture===!1?L=g(P):L=e.get(L)}return L}function g(P){const L=P.background;let A=y.get(P);A===void 0&&(A={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){A.texture.removeEventListener("dispose",A.onTextureDispose),A.texture=null,A.renderTarget.dispose(),A.renderTarget=null}},y.set(P,A));const D=P.backgroundBlurriness;if(A.texture!==L||A.version!==L.pmremVersion||A.blurriness!==D){const Q=L.image;if(!(Q&&(L.isCubeTexture===!0?Q.length===6&&Q.includes(void 0)===!1:Q.height>0)))return null;M===null&&(M=new pw(r)),A.renderTarget=M.fromTexture(L,D,A.renderTarget),A.texture!==L&&(A.texture!==null&&A.texture.removeEventListener("dispose",A.onTextureDispose),L.addEventListener("dispose",A.onTextureDispose),A.texture=L),A.version=L.pmremVersion,A.blurriness=D}return A.renderTarget.texture}function S(P){let L=!1;const A=w(P);A===null?F(u,d):A&&A.isColor&&(F(A,1),L=!0);const D=r.xr.getEnvironmentBlendMode();D==="additive"?t.buffers.color.setClear(0,0,0,1,l):D==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,l),(r.autoClear||L)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function b(P,L){const A=w(L);A&&A.isCubeTexture?(p===void 0&&(p=new xr(new Ao(1,1,1),new ji({name:"BackgroundCubeMaterial",uniforms:ds(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(D,Q,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(p)),p.material.uniforms.envMap.value=A,p.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(gw.makeRotationFromEuler(L.backgroundRotation)).transpose(),A.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(Mv),p.material.toneMapped=Et.getTransfer(A.colorSpace)!==Ot,(v!==A||x!==A.version||_!==r.toneMapping)&&(p.material.needsUpdate=!0,v=A,x=A.version,_=r.toneMapping),p.layers.enableAll(),P.unshift(p,p.geometry,p.material,0,0,null)):A&&A.isTexture&&(h===void 0&&(h=new xr(new fs(2,2),new ji({name:"BackgroundMaterial",uniforms:ds(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:pa,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(h)),h.material.uniforms.t2D.value=A,h.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,h.material.toneMapped=Et.getTransfer(A.colorSpace)!==Ot,A.matrixAutoUpdate===!0&&A.updateMatrix(),h.material.uniforms.uvTransform.value.copy(A.matrix),(v!==A||x!==A.version||_!==r.toneMapping)&&(h.material.needsUpdate=!0,v=A,x=A.version,_=r.toneMapping),h.layers.enableAll(),P.unshift(h,h.geometry,h.material,0,0,null))}function F(P,L){P.getRGB(tc,_v(r)),t.buffers.color.setClear(tc.r,tc.g,tc.b,L,l)}function I(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),y=new WeakMap,M!==null&&(M.dispose(),M=null)}return{getClearColor:function(){return u},setClearColor:function(P,L=1){u.set(P),d=L,F(u,d)},getClearAlpha:function(){return d},setClearAlpha:function(P){d=P,F(u,d)},render:S,addToRenderList:b,dispose:I}}function _w(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),a={},o=_(null);let l=o,u=!1;function d($,ne,H,se,oe){let de=!1;const q=x($,se,H,ne);l!==q&&(l=q,p(l.object)),de=y($,se,H,oe),de&&M($,se,H,oe),oe!==null&&e.update(oe,r.ELEMENT_ARRAY_BUFFER),(de||u)&&(u=!1,I($,ne,H,se),oe!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(oe).buffer))}function h(){return r.createVertexArray()}function p($){return r.bindVertexArray($)}function v($){return r.deleteVertexArray($)}function x($,ne,H,se){const oe=se.wireframe===!0;let de=a[ne.id];de===void 0&&(de={},a[ne.id]=de);const q=$.isInstancedMesh===!0?$.id:0;let X=de[q];X===void 0&&(X={},de[q]=X);let Y=X[H.id];Y===void 0&&(Y={},X[H.id]=Y);let C=Y[oe];return C===void 0&&(C=_(h()),Y[oe]=C),C}function _($){const ne=[],H=[],se=[];for(let oe=0;oe<t;oe++)ne[oe]=0,H[oe]=0,se[oe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ne,enabledAttributes:H,attributeDivisors:se,object:$,attributes:{},index:null}}function y($,ne,H,se){const oe=l.attributes,de=ne.attributes;let q=0;const X=H.getAttributes();for(const Y in X)if(X[Y].location>=0){const j=oe[Y];let he=de[Y];if(he===void 0&&(Y==="instanceMatrix"&&$.instanceMatrix&&(he=$.instanceMatrix),Y==="instanceColor"&&$.instanceColor&&(he=$.instanceColor)),j===void 0||j.attribute!==he||he&&j.data!==he.data)return!0;q++}return l.attributesNum!==q||l.index!==se}function M($,ne,H,se){const oe={},de=ne.attributes;let q=0;const X=H.getAttributes();for(const Y in X)if(X[Y].location>=0){let j=de[Y];j===void 0&&(Y==="instanceMatrix"&&$.instanceMatrix&&(j=$.instanceMatrix),Y==="instanceColor"&&$.instanceColor&&(j=$.instanceColor));const he={};he.attribute=j,j&&j.data&&(he.data=j.data),oe[Y]=he,q++}l.attributes=oe,l.attributesNum=q,l.index=se}function w(){const $=l.newAttributes;for(let ne=0,H=$.length;ne<H;ne++)$[ne]=0}function g($){S($,0)}function S($,ne){const H=l.newAttributes,se=l.enabledAttributes,oe=l.attributeDivisors;H[$]=1,se[$]===0&&(r.enableVertexAttribArray($),se[$]=1),oe[$]!==ne&&(r.vertexAttribDivisor($,ne),oe[$]=ne)}function b(){const $=l.newAttributes,ne=l.enabledAttributes;for(let H=0,se=ne.length;H<se;H++)ne[H]!==$[H]&&(r.disableVertexAttribArray(H),ne[H]=0)}function F($,ne,H,se,oe,de,q){q===!0?r.vertexAttribIPointer($,ne,H,oe,de):r.vertexAttribPointer($,ne,H,se,oe,de)}function I($,ne,H,se){w();const oe=se.attributes,de=H.getAttributes(),q=ne.defaultAttributeValues;for(const X in de){const Y=de[X];if(Y.location>=0){let C=oe[X];if(C===void 0&&(X==="instanceMatrix"&&$.instanceMatrix&&(C=$.instanceMatrix),X==="instanceColor"&&$.instanceColor&&(C=$.instanceColor)),C!==void 0){const j=C.normalized,he=C.itemSize,Oe=e.get(C);if(Oe===void 0)continue;const J=Oe.buffer,ve=Oe.type,xe=Oe.bytesPerElement,Ne=ve===r.INT||ve===r.UNSIGNED_INT||C.gpuType===rh;if(C.isInterleavedBufferAttribute){const me=C.data,Ke=me.isInterleavedBuffer===!0?me.stride:me.itemSize,Wt=C.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let tt=0;tt<Y.locationSize;tt++)S(Y.location+tt,me.meshPerAttribute);$.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let tt=0;tt<Y.locationSize;tt++)g(Y.location+tt);r.bindBuffer(r.ARRAY_BUFFER,J);for(let tt=0;tt<Y.locationSize;tt++)F(Y.location+tt,he/Y.locationSize,ve,j,Ke*xe,(Wt+he/Y.locationSize*tt)*xe,Ne)}else{if(C.isInstancedBufferAttribute){for(let me=0;me<Y.locationSize;me++)S(Y.location+me,C.meshPerAttribute);$.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let me=0;me<Y.locationSize;me++)g(Y.location+me);r.bindBuffer(r.ARRAY_BUFFER,J);for(let me=0;me<Y.locationSize;me++)F(Y.location+me,he/Y.locationSize,ve,j,he*xe,he/Y.locationSize*me*xe,Ne)}}else if(q!==void 0){const j=q[X];if(j!==void 0)switch(j.length){case 2:r.vertexAttrib2fv(Y.location,j);break;case 3:r.vertexAttrib3fv(Y.location,j);break;case 4:r.vertexAttrib4fv(Y.location,j);break;default:r.vertexAttrib1fv(Y.location,j)}}}}b()}function P(){Q();for(const $ in a){const ne=a[$];for(const H in ne){const se=ne[H];for(const oe in se){const de=se[oe];for(const q in de)v(de[q].object),delete de[q];delete se[oe]}}delete a[$]}}function L($){if(a[$.id]===void 0)return;const ne=a[$.id];for(const H in ne){const se=ne[H];for(const oe in se){const de=se[oe];for(const q in de)v(de[q].object),delete de[q];delete se[oe]}}delete a[$.id]}function A($){for(const ne in a){const H=a[ne];for(const se in H){const oe=H[se];if(oe[$.id]===void 0)continue;const de=oe[$.id];for(const q in de)v(de[q].object),delete de[q];delete oe[$.id]}}}function D($){for(const ne in a){const H=a[ne],se=$.isInstancedMesh===!0?$.id:0,oe=H[se];if(oe!==void 0){for(const de in oe){const q=oe[de];for(const X in q)v(q[X].object),delete q[X];delete oe[de]}delete H[se],Object.keys(H).length===0&&delete a[ne]}}}function Q(){k(),u=!0,l!==o&&(l=o,p(l.object))}function k(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:d,reset:Q,resetDefaultState:k,dispose:P,releaseStatesOfGeometry:L,releaseStatesOfObject:D,releaseStatesOfProgram:A,initAttributes:w,enableAttribute:g,disableUnusedAttributes:b}}function xw(r,e,t){let a;function o(h){a=h}function l(h,p){r.drawArrays(a,h,p),t.update(p,a,1)}function u(h,p,v){v!==0&&(r.drawArraysInstanced(a,h,p,v),t.update(p,a,v))}function d(h,p,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,h,0,p,0,v);let _=0;for(let y=0;y<v;y++)_+=p[y];t.update(_,a,1)}this.setMode=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=d}function Aw(r,e,t,a){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");o=r.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(A){return!(A!==Yi&&a.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(A){const D=A===Li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==pi&&A!==Ri&&!D&&a.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function h(A){if(A==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=t.precision!==void 0?t.precision:"highp";const v=h(p);v!==p&&(ut("WebGLRenderer:",p,"not supported, using",v,"instead."),p=v);const x=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),_=t.logarithmicDepthBuffer===!0&&x===!1;t.reversedDepthBuffer===!0&&x===!1&&ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&x===!0&&ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const y=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),M=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),S=r.getParameter(r.MAX_VERTEX_ATTRIBS),b=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),F=r.getParameter(r.MAX_VARYING_VECTORS),I=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),P=r.getParameter(r.MAX_SAMPLES),L=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:h,textureFormatReadable:u,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:_,reversedDepthBuffer:x,maxTextures:y,maxVertexTextures:M,maxTextureSize:w,maxCubemapSize:g,maxAttributes:S,maxVertexUniforms:b,maxVaryings:F,maxFragmentUniforms:I,maxSamples:P,samples:L}}function Sw(r){const e=this;let t=null,a=0,o=!1,l=!1;const u=new Vr,d=new dt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(x,_){const y=x.length!==0||_||a!==0||o;return o=_,a=x.length,y},this.beginShadows=function(){l=!0,v(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(x,_){t=v(x,_,0)},this.setState=function(x,_,y){const M=x.clippingPlanes,w=x.clipIntersection,g=x.clipShadows,S=r.get(x);if(!o||M===null||M.length===0||l&&!g)l?v(null):p();else{const b=l?0:a,F=b*4;let I=S.clippingState||null;h.value=I,I=v(M,_,F,y);for(let P=0;P!==F;++P)I[P]=t[P];S.clippingState=I,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=b}};function p(){h.value!==t&&(h.value=t,h.needsUpdate=a>0),e.numPlanes=a,e.numIntersection=0}function v(x,_,y,M){const w=x!==null?x.length:0;let g=null;if(w!==0){if(g=h.value,M!==!0||g===null){const S=y+w*4,b=_.matrixWorldInverse;d.getNormalMatrix(b),(g===null||g.length<S)&&(g=new Float32Array(S));for(let F=0,I=y;F!==w;++F,I+=4)u.copy(x[F]).applyMatrix4(b,d),u.normal.toArray(g,I),g[I+3]=u.constant}h.value=g,h.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,g}}const Z0=256,yw=3,Mw=20,Ev=256,wv=16,Ew=3,ww=new ae,Tw=new Nt;class Tc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new yv(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,a=.1,o=100,l={}){const{size:u=256,position:d=ww}=l,h=this._renderer;this._setSize(u);const p=this._allocateTarget(),v=this._getSourceTarget(!0);t>0&&(v.texture.mipmapsAutoUpdate=!1);const x=h.autoClear,_=h.autoClearColor,y=h.autoClearDepth,M=h.autoClearStencil,w=e.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,w===null&&(e.background=h.getClearColor(Tw));const g=new ph(a,o,v);return g.position.copy(d),g.update(h,e),h.autoClear=x,h.autoClearColor=_,h.autoClearDepth=y,h.autoClearStencil=M,e.background=w,t>0&&(v.texture.mipmapsAutoUpdate=!0,this._blur(p,t)),this._applyPMREM(p),p}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Z0,Xd(e))}_fromTexture(e,t){e.mapping===qr||e.mapping===ma?this._setSize(e.image.length===0?Z0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const a=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(a),a}_allocateTarget(){const e=this._cubeSize,t=wc(e,!1,!1),a=Math.log2(e)-yw;for(let o=0;o<=a;o++)t.texture.mipmaps.push({width:e>>o,height:e>>o});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,a=this._sourceTarget;return(a===null||a.width!==t||e&&a.depthBuffer===!1)&&(a!==null&&a.dispose(),this._sourceTarget=wc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Rw(),this._integrationMaterial=Cw());const t=this._cubeSize,a=e.texture.mipmaps.length-1,o=this._ggxMaterial.uniforms;o.envMap.value=this._sourceTarget.texture;const l=this._integrationMaterial.uniforms;l.envMap.value=this._sourceTarget.texture,l.sourceLod.value=Math.log2(t/wv);for(let u=0;u<=a;u++){const d=Tc.lodToRoughness(u,a);if(u>a-Ew)l.roughness.value=d,this._cubeMapGenerator.render(e,u,this._integrationMaterial);else{const h=d>0?Math.log2(t)+.5*Math.log2(6/(Ev*Math.pow(d,4)))+.5:0;o.roughness.value=d,o.lodBias.value=h,this._cubeMapGenerator.render(e,u,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=bw());const a=this._blurMaterial,o=a.uniforms,l=this._sourceTarget;o.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,o.envMap.value=l.texture,this._cubeMapGenerator.render(e,0,a),o.envMap.value=e.texture,this._cubeMapGenerator.render(l,0,a)}}function Rw(){return ms("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ev}u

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
	`)}function Cw(){return ms("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wv}},`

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
	`)}function bw(){return ms("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function Pw(r){let e=new WeakMap,t=new WeakMap,a=null;function o(_,y=!1){return _==null?null:y?u(_):l(_)}function l(_){if(_&&_.isTexture){const y=_.mapping;if(y===lc||y===cc)if(e.has(_)){const M=e.get(_).texture;return d(M,_.mapping)}else{const M=_.image;if(M&&M.height>0){const w=new mh(M.height);return w.fromEquirectangularTexture(r,_),e.set(_,w),_.addEventListener("dispose",p),d(w.texture,_.mapping)}else return null}}return _}function u(_){if(_&&_.isTexture&&_.isPMREMTexture!==!0){const y=_.mapping,M=y===lc||y===cc,w=y===qr||y===ma;if(M||w){let g=t.get(_);const S=g!==void 0?g.texture.pmremVersion:0;if(_.isRenderTargetTexture&&_.pmremVersion!==S)return a===null&&(a=new Tc(r)),g=M?a.fromEquirectangular(_,g):a.fromCubemap(_,g),g.texture.pmremVersion=_.pmremVersion,t.set(_,g),g.texture;if(g!==void 0)return g.texture;{const b=_.image;return M&&b&&b.height>0||w&&b&&h(b)?(a===null&&(a=new Tc(r)),g=M?a.fromEquirectangular(_):a.fromCubemap(_),g.texture.pmremVersion=_.pmremVersion,t.set(_,g),_.addEventListener("dispose",v),g.texture):null}}}return _}function d(_,y){return y===lc?_.mapping=qr:y===cc&&(_.mapping=ma),_}function h(_){let y=0;const M=6;for(let w=0;w<M;w++)_[w]!==void 0&&y++;return y===M}function p(_){const y=_.target;y.removeEventListener("dispose",p);const M=e.get(y);M!==void 0&&(e.delete(y),M.dispose())}function v(_){const y=_.target;y.removeEventListener("dispose",v);const M=t.get(y);M!==void 0&&(t.delete(y),M.dispose())}function x(){e=new WeakMap,t=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:o,dispose:x}}function Lw(r){const e={};function t(a){if(e[a]!==void 0)return e[a];const o=r.getExtension(a);return e[a]=o,o}return{has:function(a){return t(a)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(a){const o=t(a);return o===null&&hr("WebGLRenderer: "+a+" extension not supported."),o}}}function Dw(r,e,t,a){const o={},l=new WeakMap,u=new FinalizationRegistry(M=>delete o[M]);function d(M){h(M.target)}function h(M){M.index!==null&&e.remove(M.index);for(const g in M.attributes)e.remove(M.attributes[g]);M.removeEventListener("dispose",d),delete o[M.id],u.unregister(M);const w=l.get(M);w&&(e.remove(w),l.delete(M)),a.releaseStatesOfGeometry(M),M.isInstancedBufferGeometry===!0&&delete M._maxInstanceCount,t.memory.geometries--}function p(M,w){return o[w.id]!==void 0||(w.addEventListener("dispose",d),o[w.id]=new WeakRef(w),u.register(w,w.id,w),t.memory.geometries++),w}function v(M){const w=M.attributes;for(const g in w)e.update(w[g],r.ARRAY_BUFFER)}function x(M){const w=M.index,g=M.attributes.position;let S=0;if(g===void 0)return;const b=w!==null?w.count:g.count-1,F=g.count>=65535?hv:dv,I=new F(Math.ceil(b/3)*6,1),P=I.array;if(w!==null){const A=w.array;S=w.version;for(let D=0,Q=0;D<b;D+=3){const k=A[D+0],$=A[D+1],ne=A[D+2];P[Q++]=k,P[Q++]=$,P[Q++]=$,P[Q++]=ne,P[Q++]=ne,P[Q++]=k}}else{S=g.version;for(let A=0,D=0;A<b;A+=3){const Q=A+0,k=A+1,$=A+2;P[D++]=Q,P[D++]=k,P[D++]=k,P[D++]=$,P[D++]=$,P[D++]=Q}}I.version=S;const L=l.get(M);L&&e.remove(L),l.set(M,I)}function _(M){const w=l.get(M);if(w){const g=M.index;g!==null&&w.version<g.version&&x(M)}else x(M);return l.get(M)}function y(){for(const M in o){const w=o[M].deref();w!==void 0&&h(w)}}return{get:p,update:v,getWireframeAttribute:_,dispose:y}}function Nw(r,e,t){let a;function o(x){a=x}let l,u;function d(x){l=x.type,u=x.bytesPerElement}function h(x,_){r.drawElements(a,_,l,x*u),t.update(_,a,1)}function p(x,_,y){y!==0&&(r.drawElementsInstanced(a,_,l,x*u,y),t.update(_,a,y))}function v(x,_,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,_,0,l,x,0,y);let w=0;for(let g=0;g<y;g++)w+=_[g];t.update(w,a,1)}this.setMode=o,this.setIndex=d,this.render=h,this.renderInstances=p,this.renderMultiDraw=v}function Iw(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function a(l,u,d){switch(t.calls++,u){case r.TRIANGLES:t.triangles+=d*(l/3);break;case r.LINES:t.lines+=d*(l/2);break;case r.LINE_STRIP:t.lines+=d*(l-1);break;case r.LINE_LOOP:t.lines+=d*l;break;case r.POINTS:t.points+=d*l;break;default:Dt("WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:a}}function Uw(r,e,t){const a=new WeakMap,o=new $t;function l(u,d,h){const p=u.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,x=v!==void 0?v.length:0;let _=a.get(d);if(_===void 0||_.count!==x){let k=function(){D.dispose(),a.delete(d),d.removeEventListener("dispose",k)};var y=k;_!==void 0&&_.texture.dispose();const M=d.morphAttributes.position!==void 0,w=d.morphAttributes.normal!==void 0,g=d.morphAttributes.color!==void 0,S=d.morphAttributes.position||[],b=d.morphAttributes.normal||[],F=d.morphAttributes.color||[];let I=0;M===!0&&(I=1),w===!0&&(I=2),g===!0&&(I=3);let P=d.attributes.position.count*I,L=1;P>e.maxTextureSize&&(L=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const A=new Float32Array(P*L*4*x),D=new cv(A,P,L,x);D.type=Ri,D.needsUpdate=!0;const Q=I*4;for(let $=0;$<x;$++){const ne=S[$],H=b[$],se=F[$],oe=P*L*4*$;for(let de=0;de<ne.count;de++){const q=de*Q;M===!0&&(o.fromBufferAttribute(ne,de),A[oe+q+0]=o.x,A[oe+q+1]=o.y,A[oe+q+2]=o.z,A[oe+q+3]=0),w===!0&&(o.fromBufferAttribute(H,de),A[oe+q+4]=o.x,A[oe+q+5]=o.y,A[oe+q+6]=o.z,A[oe+q+7]=0),g===!0&&(o.fromBufferAttribute(se,de),A[oe+q+8]=o.x,A[oe+q+9]=o.y,A[oe+q+10]=o.z,A[oe+q+11]=se.itemSize===4?o.w:1)}}_={count:x,texture:D,size:new gt(P,L)},a.set(d,_),d.addEventListener("dispose",k)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)h.getUniforms().setValue(r,"morphTexture",u.morphTexture,t);else{let M=0;for(let g=0;g<p.length;g++)M+=p[g];const w=d.morphTargetsRelative?1:1-M;h.getUniforms().setValue(r,"morphTargetBaseInfluence",w),h.getUniforms().setValue(r,"morphTargetInfluences",p)}h.getUniforms().setValue(r,"morphTargetsTexture",_.texture,t),h.getUniforms().setValue(r,"morphTargetsTextureSize",_.size)}return{update:l}}function Fw(r,e,t,a,o){let l=new WeakMap;function u(p){const v=o.render.frame,x=p.geometry,_=e.get(p,x);if(l.get(_)!==v&&(e.update(_),l.set(_,v)),p.isInstancedMesh&&(p.hasEventListener("dispose",h)===!1&&p.addEventListener("dispose",h),l.get(p)!==v&&(t.update(p.instanceMatrix,r.ARRAY_BUFFER),p.instanceColor!==null&&t.update(p.instanceColor,r.ARRAY_BUFFER),l.set(p,v))),p.isSkinnedMesh){const y=p.skeleton;l.get(y)!==v&&(y.update(),l.set(y,v))}return _}function d(){l=new WeakMap}function h(p){const v=p.target;v.removeEventListener("dispose",h),a.releaseStatesOfObject(v),t.remove(v.instanceMatrix),v.instanceColor!==null&&t.remove(v.instanceColor)}return{update:u,dispose:d}}const Ow={[Wg]:"LINEAR_TONE_MAPPING",[Xg]:"REINHARD_TONE_MAPPING",[Yg]:"CINEON_TONE_MAPPING",[qg]:"ACES_FILMIC_TONE_MAPPING",[Qg]:"AGX_TONE_MAPPING",[$g]:"NEUTRAL_TONE_MAPPING",[jg]:"CUSTOM_TONE_MAPPING"};function Bw(r,e,t,a,o,l){const u=new bi(e,t,{type:r,depthBuffer:o,stencilBuffer:l,samples:a?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let d=null,h=null,p=null;const v=new Ar;v.setAttribute("position",new vr([-1,3,0,-1,-1,0,3,-1,0],3)),v.setAttribute("uv",new vr([0,2,0,0,2,0],2));const x=new RM({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),_=new xr(v,x),y=new Av(-1,1,1,-1,0,1);let M=null,w=null,g=!1,S,b=null,F=[],I=!1,P=performance.now();this.setSize=function(L,A){u.setSize(L,A),d!==null&&d.setSize(L,A),h!==null&&h.setSize(L,A);for(let D=0;D<F.length;D++){const Q=F[D];Q.setSize&&Q.setSize(L,A)}},this.setEffects=function(L){F=L,I=F.length>0&&F[0].isRenderPass===!0;const A=u.width,D=u.height;F.length>0&&d===null&&(d=new bi(A,D,{type:Li,depthBuffer:!1,stencilBuffer:!1}),h=new bi(A,D,{type:Li,depthBuffer:!1,stencilBuffer:!1}));const Q=o===!0&&F.some(k=>k.needsDepthTexture===!0);Q!==(u.depthTexture!==null)&&(Q===!0&&p===null&&(p=new us(A,D),l===!0&&(p.format=fr,p.type=cs)),u.dispose(),u.depthTexture=Q?p:null,u.resolveDepthBuffer=Q,u.storeMultisampledDepthBuffer=Q);for(let k=0;k<F.length;k++){const $=F[k];$.setSize&&$.setSize(A,D),Q&&$.needsDepthTexture===!0&&$.setDepthTexture&&$.setDepthTexture(p)}},this.begin=function(L,A){if(g||L.toneMapping===pr&&F.length===0)return!1;if(b=A,A!==null){const D=A.width,Q=A.height;(u.width!==D||u.height!==Q)&&this.setSize(D,Q)}return I===!1&&L.setRenderTarget(u),S=L.toneMapping,L.toneMapping=pr,!0},this.hasRenderPass=function(){return I},this.end=function(L){L.toneMapping=S,g=!0;const A=performance.now(),D=(A-P)/1e3;P=A;let Q=u,k=d;for(let $=0;$<F.length;$++){const ne=F[$];ne.enabled!==!1&&(ne.render(L,k,Q,D),ne.needsSwap!==!1&&(Q=k,k=k===d?h:d))}if(M!==L.outputColorSpace||w!==L.toneMapping){M=L.outputColorSpace,w=L.toneMapping,x.defines={},Et.getTransfer(M)===Ot&&(x.defines.SRGB_TRANSFER="");const $=Ow[w];$&&(x.defines[$]=""),x.needsUpdate=!0}x.uniforms.tDiffuse.value=Q.texture,L.setRenderTarget(b),L.render(_,y),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){u.dispose(),d!==null&&d.dispose(),h!==null&&h.dispose(),p!==null&&p.dispose(),v.dispose(),x.dispose()}}const Tv=new Hn,Rv=new us(1,1),Cv=new gv(1),bv=new cv,Pv=new eM,Lv=new mv,J0=[],eg=[],tg=new Float32Array(16),ng=new Float32Array(9),ig=new Float32Array(4);function gs(r,e,t){const a=r[0];if(a<=0||a>0)return r;const o=e*t;let l=J0[o];if(l===void 0&&(l=new Float32Array(o),J0[o]=l),e!==0){a.toArray(l,0);for(let u=1,d=0;u!==e;++u)d+=t,r[u].toArray(l,d)}return l}function xn(r,e){if(r.length!==e.length)return!1;for(let t=0,a=r.length;t<a;t++)if(r[t]!==e[t])return!1;return!0}function An(r,e){for(let t=0,a=e.length;t<a;t++)r[t]=e[t]}function Nc(r,e){let t=eg[e];t===void 0&&(t=new Int32Array(e),eg[e]=t);for(let a=0;a!==e;++a)t[a]=r.allocateTextureUnit();return t}function kw(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function zw(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;r.uniform2fv(this.addr,e),An(t,e)}}function Gw(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xn(t,e))return;r.uniform3fv(this.addr,e),An(t,e)}}function Hw(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;r.uniform4fv(this.addr,e),An(t,e)}}function Vw(r,e){const t=this.cache,a=e.elements;if(a===void 0){if(xn(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),An(t,e)}else{if(xn(t,a))return;ig.set(a),r.uniformMatrix2fv(this.addr,!1,ig),An(t,a)}}function Ww(r,e){const t=this.cache,a=e.elements;if(a===void 0){if(xn(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),An(t,e)}else{if(xn(t,a))return;ng.set(a),r.uniformMatrix3fv(this.addr,!1,ng),An(t,a)}}function Xw(r,e){const t=this.cache,a=e.elements;if(a===void 0){if(xn(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),An(t,e)}else{if(xn(t,a))return;tg.set(a),r.uniformMatrix4fv(this.addr,!1,tg),An(t,a)}}function Yw(r,e){const t=this.cache;e=Number(e),t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function qw(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;r.uniform2iv(this.addr,e),An(t,e)}}function jw(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;r.uniform3iv(this.addr,e),An(t,e)}}function Qw(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;r.uniform4iv(this.addr,e),An(t,e)}}function $w(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Kw(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;r.uniform2uiv(this.addr,e),An(t,e)}}function Zw(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;r.uniform3uiv(this.addr,e),An(t,e)}}function Jw(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;r.uniform4uiv(this.addr,e),An(t,e)}}function Ic(r){return r.version===0&&(r.compareFunction=ov,r.needsUpdate=!0),r}function eT(r,e,t){const a=this.cache,o=t.allocateTextureUnit();a[0]!==o&&(r.uniform1i(this.addr,o),a[0]=o);let l;this.type===r.SAMPLER_2D_SHADOW?l=Ic(Rv):l=Tv,t.setTexture2D(e||l,o)}function tT(r,e,t){const a=this.cache,o=t.allocateTextureUnit();a[0]!==o&&(r.uniform1i(this.addr,o),a[0]=o),t.setTexture3D(e||Pv,o)}function nT(r,e,t){const a=this.cache,o=t.allocateTextureUnit();a[0]!==o&&(r.uniform1i(this.addr,o),a[0]=o);let l;this.type===r.SAMPLER_CUBE_SHADOW?l=Ic(Cv):l=Lv,t.setTextureCube(e||l,o)}function iT(r,e,t){const a=this.cache,o=t.allocateTextureUnit();a[0]!==o&&(r.uniform1i(this.addr,o),a[0]=o),t.setTexture2DArray(e||bv,o)}function rT(r){switch(r){case 5126:return kw;case 35664:return zw;case 35665:return Gw;case 35666:return Hw;case 35674:return Vw;case 35675:return Ww;case 35676:return Xw;case 5124:case 35670:return Yw;case 35667:case 35671:return qw;case 35668:case 35672:return jw;case 35669:case 35673:return Qw;case 5125:return $w;case 36294:return Kw;case 36295:return Zw;case 36296:return Jw;case 35678:case 36198:case 36298:case 36306:case 35682:return eT;case 35679:case 36299:case 36307:return tT;case 35680:case 36300:case 36308:case 36293:return nT;case 36289:case 36303:case 36311:case 36292:return iT}}function aT(r,e){r.uniform1fv(this.addr,e)}function sT(r,e){const t=gs(e,this.size,2);r.uniform2fv(this.addr,t)}function oT(r,e){const t=gs(e,this.size,3);r.uniform3fv(this.addr,t)}function lT(r,e){const t=gs(e,this.size,4);r.uniform4fv(this.addr,t)}function cT(r,e){const t=gs(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function uT(r,e){const t=gs(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function fT(r,e){const t=gs(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function dT(r,e){r.uniform1iv(this.addr,e)}function hT(r,e){r.uniform2iv(this.addr,e)}function pT(r,e){r.uniform3iv(this.addr,e)}function mT(r,e){r.uniform4iv(this.addr,e)}function gT(r,e){r.uniform1uiv(this.addr,e)}function vT(r,e){r.uniform2uiv(this.addr,e)}function _T(r,e){r.uniform3uiv(this.addr,e)}function xT(r,e){r.uniform4uiv(this.addr,e)}function AT(r,e,t){const a=this.cache,o=e.length,l=Nc(t,o);xn(a,l)||(r.uniform1iv(this.addr,l),An(a,l));let u;this.type===r.SAMPLER_2D_SHADOW?u=Ic(Rv):u=Tv;for(let d=0;d!==o;++d)t.setTexture2D(e[d]||u,l[d])}function ST(r,e,t){const a=this.cache,o=e.length,l=Nc(t,o);xn(a,l)||(r.uniform1iv(this.addr,l),An(a,l));for(let u=0;u!==o;++u)t.setTexture3D(e[u]||Pv,l[u])}function yT(r,e,t){const a=this.cache,o=e.length,l=Nc(t,o);xn(a,l)||(r.uniform1iv(this.addr,l),An(a,l));let u;this.type===r.SAMPLER_CUBE_SHADOW?u=Ic(Cv):u=Lv;for(let d=0;d!==o;++d)t.setTextureCube(e[d]||u,l[d])}function MT(r,e,t){const a=this.cache,o=e.length,l=Nc(t,o);xn(a,l)||(r.uniform1iv(this.addr,l),An(a,l));for(let u=0;u!==o;++u)t.setTexture2DArray(e[u]||bv,l[u])}function ET(r){switch(r){case 5126:return aT;case 35664:return sT;case 35665:return oT;case 35666:return lT;case 35674:return cT;case 35675:return uT;case 35676:return fT;case 5124:case 35670:return dT;case 35667:case 35671:return hT;case 35668:case 35672:return pT;case 35669:case 35673:return mT;case 5125:return gT;case 36294:return vT;case 36295:return _T;case 36296:return xT;case 35678:case 36198:case 36298:case 36306:case 35682:return AT;case 35679:case 36299:case 36307:return ST;case 35680:case 36300:case 36308:case 36293:return yT;case 36289:case 36303:case 36311:case 36292:return MT}}class wT{constructor(e,t,a){this.id=e,this.addr=a,this.cache=[],this.type=t.type,this.setValue=rT(t.type)}}class TT{constructor(e,t,a){this.id=e,this.addr=a,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ET(t.type)}}class RT{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,a){const o=this.seq;for(let l=0,u=o.length;l!==u;++l){const d=o[l];d.setValue(e,t[d.id],a)}}}const Kf=/(\w+)(\])?(\[|\.)?/g;function rg(r,e){r.seq.push(e),r.map[e.id]=e}function CT(r,e,t){const a=r.name,o=a.length;for(Kf.lastIndex=0;;){const l=Kf.exec(a),u=Kf.lastIndex;let d=l[1];const h=l[2]==="]",p=l[3];if(h&&(d=d|0),p===void 0||p==="["&&u+2===o){rg(t,p===void 0?new wT(d,r,e):new TT(d,r,e));break}else{let x=t.map[d];x===void 0&&(x=new RT(d),rg(t,x)),t=x}}}class pc{constructor(e,t){this.seq=[],this.map={};const a=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let u=0;u<a;++u){const d=e.getActiveUniform(t,u),h=e.getUniformLocation(t,d.name);CT(d,h,this)}const o=[],l=[];for(const u of this.seq)u.type===e.SAMPLER_2D_SHADOW||u.type===e.SAMPLER_CUBE_SHADOW||u.type===e.SAMPLER_2D_ARRAY_SHADOW?o.push(u):l.push(u);o.length>0&&(this.seq=o.concat(l))}setValue(e,t,a,o){const l=this.map[t];l!==void 0&&l.setValue(e,a,o)}setOptional(e,t,a){const o=t[a];o!==void 0&&this.setValue(e,a,o)}static upload(e,t,a,o){for(let l=0,u=t.length;l!==u;++l){const d=t[l],h=a[d.id];h.needsUpdate!==!1&&d.setValue(e,h.value,o)}}static seqWithValue(e,t){const a=[];for(let o=0,l=e.length;o!==l;++o){const u=e[o];u.id in t&&a.push(u)}return a}}function ag(r,e,t){const a=r.createShader(e);return r.shaderSource(a,t),r.compileShader(a),a}const bT=37297;let PT=0;function LT(r,e){const t=r.split(`
`),a=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=o;u<l;u++){const d=u+1;a.push(`${d===e?">":" "} ${d}: ${t[u]}`)}return a.join(`
`)}const sg=new dt;function DT(r){Et._getMatrix(sg,Et.workingColorSpace,r);const e=`mat3( ${sg.elements.map(t=>t.toFixed(4))} )`;switch(Et.getTransfer(r)){case Sc:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return ut("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function og(r,e,t){const a=r.getShaderParameter(e,r.COMPILE_STATUS),l=(r.getShaderInfoLog(e)||"").trim();if(a&&l==="")return"";const u=/ERROR: 0:(\d+)/.exec(l);if(u){const d=parseInt(u[1]);return t.toUpperCase()+`

`+l+`

`+LT(r.getShaderSource(e),d)}else return l}function NT(r,e){const t=DT(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const IT={[Wg]:"Linear",[Xg]:"Reinhard",[Yg]:"Cineon",[qg]:"ACESFilmic",[Qg]:"AgX",[$g]:"Neutral",[jg]:"Custom"};function UT(r,e){const t=IT[e];return t===void 0?(ut("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const nc=new ae;function FT(){Et.getLuminanceCoefficients(nc);const r=nc.x.toFixed(4),e=nc.y.toFixed(4),t=nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function OT(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oo).join(`
`)}function BT(r){const e=[];for(const t in r){const a=r[t];a!==!1&&e.push("#define "+t+" "+a)}return e.join(`
`)}function kT(r,e){const t={},a=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let o=0;o<a;o++){const l=r.getActiveAttrib(e,o),u=l.name;let d=1;l.type===r.FLOAT_MAT2&&(d=2),l.type===r.FLOAT_MAT3&&(d=3),l.type===r.FLOAT_MAT4&&(d=4),t[u]={type:l.type,location:r.getAttribLocation(e,u),locationSize:d}}return t}function oo(r){return r!==""}function lg(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function cg(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const zT=/^[ \t]*#include +<([\w\d./]+)>/gm;function qd(r){return r.replace(zT,GT)}function GT(r,e){const t=mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return qd(t)}const HT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ug(r){return r.replace(HT,VT)}function VT(r,e,t,a){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=a.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function fg(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const WT={[oc]:"SHADOWMAP_TYPE_PCF",[so]:"SHADOWMAP_TYPE_VSM"};function XT(r){return WT[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const YT={[ma]:"ENVMAP_MODE_REFRACTION"};function qT(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":YT[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const jT={[Vg]:"ENVMAP_BLENDING_MULTIPLY",[Py]:"ENVMAP_BLENDING_MIX",[Ly]:"ENVMAP_BLENDING_ADD"};function QT(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":jT[r.combine]||"ENVMAP_BLENDING_NONE"}function $T(r,e,t,a){const o=r.getContext(),l=t.defines;let u=t.vertexShader,d=t.fragmentShader;const h=XT(t),p=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",v=qT(t),x=QT(t),_=OT(t),y=BT(l),M=o.createProgram();let w,g,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(w=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(oo).join(`
`),w.length>0&&(w+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(oo).join(`
`),g.length>0&&(g+=`
`)):(w=[fg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+v:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oo).join(`
`),g=[fg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.envMap?"#define "+v:"",t.envMap?"#define "+x:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pr?"#define TONE_MAPPING":"",t.toneMapping!==pr?mt.tonemapping_pars_fragment:"",t.toneMapping!==pr?UT("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,NT("linearToOutputTexel",t.outputColorSpace),FT(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oo).join(`
`)),u=qd(u),u=lg(u,t),u=cg(u,t),d=qd(d),d=lg(d,t),d=cg(d,t),u=ug(u),d=ug(d),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,w=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,g=["#define varying in",t.glslVersion===_0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const b=S+w+u,F=S+g+d,I=ag(o,o.VERTEX_SHADER,b),P=ag(o,o.FRAGMENT_SHADER,F);o.attachShader(M,I),o.attachShader(M,P),t.index0AttributeName!==void 0?o.bindAttribLocation(M,0,t.index0AttributeName):t.hasPositionAttribute===!0&&o.bindAttribLocation(M,0,"position"),o.linkProgram(M);function L(k){if(r.debug.checkShaderErrors){const $=o.getProgramInfoLog(M)||"",ne=o.getShaderInfoLog(I)||"",H=o.getShaderInfoLog(P)||"",se=$.trim(),oe=ne.trim(),de=H.trim();let q=!0,X=!0;if(o.getProgramParameter(M,o.LINK_STATUS)===!1)if(q=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(o,M,I,P);else{const Y=og(o,I,"vertex"),C=og(o,P,"fragment");Dt("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(M,o.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+se+`
`+Y+`
`+C)}else se!==""?ut("WebGLProgram: Program Info Log:",se):(oe===""||de==="")&&(X=!1);X&&(k.diagnostics={runnable:q,programLog:se,vertexShader:{log:oe,prefix:w},fragmentShader:{log:de,prefix:g}})}o.deleteShader(I),o.deleteShader(P),A=new pc(o,M),D=kT(o,M)}let A;this.getUniforms=function(){return A===void 0&&L(this),A};let D;this.getAttributes=function(){return D===void 0&&L(this),D};let Q=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Q===!1&&(Q=o.getProgramParameter(M,bT)),Q},this.destroy=function(){a.releaseStatesOfProgram(this),o.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=PT++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=I,this.fragmentShader=P,this}let KT=0;class ZT{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,a){const o=this._getShaderCacheForMaterial(e);return o.has(t)===!1&&(o.add(t),t.usedTimes++),o.has(a)===!1&&(o.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const a of t)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let a=t.get(e);return a===void 0&&(a=new Set,t.set(e,a)),a}_getShaderStage(e){const t=this.shaderCache;let a=t.get(e);return a===void 0&&(a=new JT(e),t.set(e,a)),a}}class JT{constructor(e){this.id=KT++,this.code=e,this.usedTimes=0}}function e3(r){return r===ga||r===_c||r===xc}function t3(r,e,t,a,o,l){const u=new uv,d=new ZT,h=new Set,p=[],v=new Map,x=a.logarithmicDepthBuffer,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(A){return h.add(A),A===0?"uv":`uv${A}`}function M(A,D,Q,k,$,ne){const H=k.fog,se=$.geometry,oe=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?k.environment:null,de=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap,q=e.get(A.envMap||oe,de),X=_[A.type];let Y=a.precision;A.precision!==null&&(Y=a.getMaxPrecision(A.precision),Y!==A.precision&&ut("WebGLProgram.getParameters:",A.precision,"not supported, using",Y,"instead."));const C=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,j=C!==void 0?C.length:0;let he=0;se.morphAttributes.position!==void 0&&(he=1),se.morphAttributes.normal!==void 0&&(he=2),se.morphAttributes.color!==void 0&&(he=3);let Oe,J,ve,xe;if(X){const Be=Xi[X];Oe=Be.vertexShader,J=Be.fragmentShader}else{Oe=A.vertexShader,J=A.fragmentShader;const Be=d.getVertexShaderStage(A),ct=d.getFragmentShaderStage(A);d.update(A,Be,ct),ve=Be.id,xe=ct.id}const Ne=r.getRenderTarget(),me=r.state.buffers.depth.getReversed(),Ke=$.isInstancedMesh===!0,Wt=$.isBatchedMesh===!0,tt=!!A.map,_t=!!A.matcap,Ie=!!q,He=Ie&&q.isPMREMTexture===!0,Bt=!!A.aoMap,yt=!!A.lightMap,tn=!!A.bumpMap&&A.wireframe===!1,Tt=!!A.normalMap,ln=!!A.displacementMap,Mt=!!A.emissiveMap,Kt=!!A.metalnessMap,cn=!!A.roughnessMap,On=A.anisotropy>0,V=A.clearcoat>0,Bn=A.diffuseRoughness>0,Gt=A.dispersion>0,kt=A.retroreflectivity>0,Ce=A.iridescence>0,nn=A.sheen>0,nt=A.transmission>0,ot=On&&!!A.anisotropyMap,N=V&&!!A.clearcoatMap,T=V&&!!A.clearcoatNormalMap,Z=V&&!!A.clearcoatRoughnessMap,Ae=Bn&&!!A.diffuseRoughnessMap,pe=Ce&&!!A.iridescenceMap,Re=Ce&&!!A.iridescenceThicknessMap,Pe=nn&&!!A.sheenColorMap,ue=nn&&!!A.sheenRoughnessMap,fe=!!A.specularMap,we=!!A.specularColorMap,Ge=!!A.specularIntensityMap,B=nt&&!!A.transmissionMap,ce=nt&&!!A.thicknessMap,_e=!!A.gradientMap,Ee=!!A.alphaMap,Ue=A.alphaTest>0,Fe=!!A.alphaHash,rt=!!A.extensions;let ge=pr;A.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(ge=r.toneMapping);const ft=He?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Xe={shaderID:X,shaderType:A.type,shaderName:A.name,vertexShader:Oe,fragmentShader:J,defines:A.defines,customVertexShaderID:ve,customFragmentShaderID:xe,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:Y,batching:Wt,batchingColor:Wt&&$._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&$.instanceColor!==null,instancingMorph:Ke&&$.morphTexture!==null,outputColorSpace:Ne===null?r.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:Et.workingColorSpace,alphaToCoverage:!!A.alphaToCoverage,map:tt,matcap:_t,envMap:Ie,envMapMode:Ie&&q.mapping,envMapPMREM:He,envMapMaxLod:He?ft.length-1:null,envMapSize:He?ft[0].width:null,aoMap:Bt,lightMap:yt,bumpMap:tn,normalMap:Tt,displacementMap:ln,emissiveMap:Mt,normalMapObjectSpace:Tt&&A.normalMapType===Iy,normalMapTangentSpace:Tt&&A.normalMapType===v0,packedNormalMap:Tt&&A.normalMapType===v0&&e3(A.normalMap.format),metalnessMap:Kt,roughnessMap:cn,anisotropy:On,anisotropyMap:ot,clearcoat:V,clearcoatMap:N,clearcoatNormalMap:T,clearcoatRoughnessMap:Z,diffuseRoughness:Bn,diffuseRoughnessMap:Ae,dispersion:Gt,retroreflection:kt,iridescence:Ce,iridescenceMap:pe,iridescenceThicknessMap:Re,sheen:nn,sheenColorMap:Pe,sheenRoughnessMap:ue,specularMap:fe,specularColorMap:we,specularIntensityMap:Ge,transmission:nt,transmissionMap:B,thicknessMap:ce,gradientMap:_e,opaque:A.transparent===!1&&A.blending===lo&&A.alphaToCoverage===!1,alphaMap:Ee,alphaTest:Ue,alphaHash:Fe,combine:A.combine,mapUv:tt&&y(A.map.channel),aoMapUv:Bt&&y(A.aoMap.channel),lightMapUv:yt&&y(A.lightMap.channel),bumpMapUv:tn&&y(A.bumpMap.channel),normalMapUv:Tt&&y(A.normalMap.channel),displacementMapUv:ln&&y(A.displacementMap.channel),emissiveMapUv:Mt&&y(A.emissiveMap.channel),metalnessMapUv:Kt&&y(A.metalnessMap.channel),roughnessMapUv:cn&&y(A.roughnessMap.channel),anisotropyMapUv:ot&&y(A.anisotropyMap.channel),clearcoatMapUv:N&&y(A.clearcoatMap.channel),clearcoatNormalMapUv:T&&y(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&y(A.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ae&&y(A.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&y(A.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&y(A.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&y(A.sheenColorMap.channel),sheenRoughnessMapUv:ue&&y(A.sheenRoughnessMap.channel),specularMapUv:fe&&y(A.specularMap.channel),specularColorMapUv:we&&y(A.specularColorMap.channel),specularIntensityMapUv:Ge&&y(A.specularIntensityMap.channel),transmissionMapUv:B&&y(A.transmissionMap.channel),thicknessMapUv:ce&&y(A.thicknessMap.channel),alphaMapUv:Ee&&y(A.alphaMap.channel),vertexTangents:!!se.attributes.tangent&&(Tt||On),vertexNormals:!!se.attributes.normal,vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!se.attributes.uv&&(tt||Ee),fog:!!H,useFog:A.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:A.wireframe===!1&&(A.flatShading===!0||se.attributes.normal===void 0&&Tt===!1&&(A.isMeshLambertMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isMeshPhysicalMaterial)),sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:x,reversedDepthBuffer:me,skinning:$.isSkinnedMesh===!0,hasPositionAttribute:se.attributes.position!==void 0,morphTargets:se.morphAttributes.position!==void 0,morphNormals:se.morphAttributes.normal!==void 0,morphColors:se.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:he,numSunLights:D.sun.length,numDirLights:D.directional.length,numPointLights:D.point.length,numSpotLights:D.spot.length,numSpotLightMaps:D.spotLightMap.length,numRectAreaLights:D.rectArea.length,numHemiLights:D.hemi.length,numSunLightShadows:D.sunShadowMap.length,numDirLightShadows:D.directionalShadowMap.length,numPointLightShadows:D.pointShadowMap.length,numSpotLightShadows:D.spotShadowMap.length,numSpotLightShadowsWithMaps:D.numSpotLightShadowsWithMaps,numLightProbeGrids:ne.filter(Be=>Be.texture!==null).length,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:A.dithering,shadowMapEnabled:r.shadowMap.enabled&&Q.length>0,shadowMapType:r.shadowMap.type,toneMapping:ge,decodeVideoTexture:tt&&A.map.isVideoTexture===!0&&Et.getTransfer(A.map.colorSpace)===Ot,decodeVideoTextureEmissive:Mt&&A.emissiveMap.isVideoTexture===!0&&Et.getTransfer(A.emissiveMap.colorSpace)===Ot,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===ur,flipSided:A.side===Kn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:rt&&A.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&A.extensions.multiDraw===!0||Wt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Xe.vertexUv1s=h.has(1),Xe.vertexUv2s=h.has(2),Xe.vertexUv3s=h.has(3),h.clear(),Xe}function w(A){const D=[];if(A.shaderID?D.push(A.shaderID):(D.push(A.customVertexShaderID),D.push(A.customFragmentShaderID)),A.defines!==void 0)for(const Q in A.defines)D.push(Q),D.push(A.defines[Q]);return A.isRawShaderMaterial===!1&&(g(D,A),S(D,A)),D.push(A.customProgramCacheKey),D.join()}function g(A,D){A.push(D.precision),A.push(D.outputColorSpace),A.push(D.envMapMode),A.push(D.envMapPMREM),A.push(D.envMapMaxLod),A.push(D.envMapSize),A.push(D.mapUv),A.push(D.alphaMapUv),A.push(D.lightMapUv),A.push(D.aoMapUv),A.push(D.bumpMapUv),A.push(D.normalMapUv),A.push(D.displacementMapUv),A.push(D.emissiveMapUv),A.push(D.metalnessMapUv),A.push(D.roughnessMapUv),A.push(D.anisotropyMapUv),A.push(D.clearcoatMapUv),A.push(D.clearcoatNormalMapUv),A.push(D.clearcoatRoughnessMapUv),A.push(D.diffuseRoughnessMapUv),A.push(D.iridescenceMapUv),A.push(D.iridescenceThicknessMapUv),A.push(D.sheenColorMapUv),A.push(D.sheenRoughnessMapUv),A.push(D.specularMapUv),A.push(D.specularColorMapUv),A.push(D.specularIntensityMapUv),A.push(D.transmissionMapUv),A.push(D.thicknessMapUv),A.push(D.combine),A.push(D.fogExp2),A.push(D.sizeAttenuation),A.push(D.morphTargetsCount),A.push(D.numSunLights),A.push(D.numDirLights),A.push(D.numPointLights),A.push(D.numSpotLights),A.push(D.numSpotLightMaps),A.push(D.numHemiLights),A.push(D.numRectAreaLights),A.push(D.numSunLightShadows),A.push(D.numDirLightShadows),A.push(D.numPointLightShadows),A.push(D.numSpotLightShadows),A.push(D.numSpotLightShadowsWithMaps),A.push(D.numLightProbeGrids),A.push(D.shadowMapType),A.push(D.toneMapping),A.push(D.numClippingPlanes),A.push(D.numClipIntersection),A.push(D.depthPacking)}function S(A,D){u.disableAll(),D.instancing&&u.enable(0),D.instancingColor&&u.enable(1),D.instancingMorph&&u.enable(2),D.matcap&&u.enable(3),D.envMap&&u.enable(4),D.normalMapObjectSpace&&u.enable(5),D.normalMapTangentSpace&&u.enable(6),D.clearcoat&&u.enable(7),D.iridescence&&u.enable(8),D.alphaTest&&u.enable(9),D.vertexColors&&u.enable(10),D.vertexAlphas&&u.enable(11),D.vertexUv1s&&u.enable(12),D.vertexUv2s&&u.enable(13),D.vertexUv3s&&u.enable(14),D.vertexTangents&&u.enable(15),D.anisotropy&&u.enable(16),D.alphaHash&&u.enable(17),D.batching&&u.enable(18),D.dispersion&&u.enable(19),D.retroreflection&&u.enable(24),D.diffuseRoughness&&u.enable(25),D.batchingColor&&u.enable(20),D.gradientMap&&u.enable(21),D.packedNormalMap&&u.enable(22),D.vertexNormals&&u.enable(23),A.push(u.mask),u.disableAll(),D.fog&&u.enable(0),D.useFog&&u.enable(1),D.flatShading&&u.enable(2),D.logarithmicDepthBuffer&&u.enable(3),D.reversedDepthBuffer&&u.enable(4),D.skinning&&u.enable(5),D.morphTargets&&u.enable(6),D.morphNormals&&u.enable(7),D.morphColors&&u.enable(8),D.premultipliedAlpha&&u.enable(9),D.shadowMapEnabled&&u.enable(10),D.doubleSided&&u.enable(11),D.flipSided&&u.enable(12),D.useDepthPacking&&u.enable(13),D.dithering&&u.enable(14),D.transmission&&u.enable(15),D.sheen&&u.enable(16),D.opaque&&u.enable(17),D.pointsUvs&&u.enable(18),D.decodeVideoTexture&&u.enable(19),D.decodeVideoTextureEmissive&&u.enable(20),D.alphaToCoverage&&u.enable(21),D.numLightProbeGrids>0&&u.enable(22),D.hasPositionAttribute&&u.enable(23),A.push(u.mask)}function b(A){const D=_[A.type];let Q;if(D){const k=Xi[D];Q=EM.clone(k.uniforms)}else Q=A.uniforms;return Q}function F(A,D){let Q=v.get(D);return Q!==void 0?++Q.usedTimes:(Q=new $T(r,D,A,o),p.push(Q),v.set(D,Q)),Q}function I(A){if(--A.usedTimes===0){const D=p.indexOf(A);p[D]=p[p.length-1],p.pop(),v.delete(A.cacheKey),A.destroy()}}function P(A){d.remove(A)}function L(){d.dispose()}return{getParameters:M,getProgramCacheKey:w,getUniforms:b,acquireProgram:F,releaseProgram:I,releaseShaderCache:P,programs:p,dispose:L}}function n3(){let r=new WeakMap;function e(u){return r.has(u)}function t(u){let d=r.get(u);return d===void 0&&(d={},r.set(u,d)),d}function a(u){r.delete(u)}function o(u,d,h){r.get(u)[d]=h}function l(){r=new WeakMap}return{has:e,get:t,remove:a,update:o,dispose:l}}function i3(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function dg(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function hg(){const r=[];let e=0;const t=[],a=[],o=[];function l(){e=0,t.length=0,a.length=0,o.length=0}function u(_){let y=0;return _.isInstancedMesh&&(y+=2),_.isSkinnedMesh&&(y+=1),y}function d(_,y,M,w,g,S){let b=r[e];return b===void 0?(b={id:_.id,object:_,geometry:y,material:M,materialVariant:u(_),groupOrder:w,renderOrder:_.renderOrder,z:g,group:S},r[e]=b):(b.id=_.id,b.object=_,b.geometry=y,b.material=M,b.materialVariant=u(_),b.groupOrder=w,b.renderOrder=_.renderOrder,b.z=g,b.group=S),e++,b}function h(_,y,M,w,g,S,b){b.reversedDepth===!0&&(g=-g);const F=d(_,y,M,w,g,S);M.transmission>0?a.push(F):M.transparent===!0?o.push(F):t.push(F)}function p(_,y,M,w,g,S){const b=d(_,y,M,w,g,S);M.transmission>0?a.unshift(b):M.transparent===!0?o.unshift(b):t.unshift(b)}function v(_,y){t.length>1&&t.sort(_||i3),a.length>1&&a.sort(y||dg),o.length>1&&o.sort(y||dg)}function x(){for(let _=e,y=r.length;_<y;_++){const M=r[_];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:t,transmissive:a,transparent:o,init:l,push:h,unshift:p,finish:x,sort:v}}function r3(){let r=new WeakMap;function e(a,o){const l=r.get(a);let u;return l===void 0?(u=new hg,r.set(a,[u])):o>=l.length?(u=new hg,l.push(u)):u=l[o],u}function t(){r=new WeakMap}return{get:e,dispose:t}}function a3(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ae,color:new Nt};break;case"SpotLight":t={position:new ae,direction:new ae,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ae,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ae,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":t={color:new Nt,position:new ae,halfWidth:new ae,halfHeight:new ae};break}return r[e.id]=t,t}}}function s3(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let o3=0;function l3(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function c3(r){const e=new a3,t=s3(),a={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},o=new ae,l=new en,u=new en;function d(p){let v=0,x=0,_=0,y=0,M=0,w=0,g=0,S=0,b=0,F=0,I=0,P=0,L=0,A=0,D=0,Q=0;p.sort(l3);for(let $=0,ne=p.length;$<ne;$++){const H=p[$],se=H.color,oe=H.intensity,de=H.distance;let q=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===ga?q=H.shadow.map.texture:q=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)v+=se.r*oe,x+=se.g*oe,_+=se.b*oe;else if(H.isSunLight){const X=e.get(H);if(X.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const Y=H.shadow,C=t.get(H);C.shadowIntensity=Y.intensity,C.shadowBias=Y.bias,C.shadowNormalBias=Y.normalBias,C.shadowRadius=Y.radius,C.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),a.sunShadow[M]=C,a.sunShadowMap[M]=q;const j=Y.getViewportCount();for(let he=0;he<j;he++)a.sunShadowMatrix[w+he]=Y.getMatrix(he),a.sunShadowCascade[w+he]=Y._cascadeData[he];w+=j,M++}a.sun[y]=X,y++}else if(H.isDirectionalLight){const X=e.get(H);if(X.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const Y=H.shadow,C=t.get(H);C.shadowIntensity=Y.intensity,C.shadowBias=Y.bias,C.shadowNormalBias=Y.normalBias,C.shadowRadius=Y.radius,C.shadowMapSize=Y.mapSize,a.directionalShadow[g]=C,a.directionalShadowMap[g]=q,a.directionalShadowMatrix[g]=H.shadow.matrix,P++}a.directional[g]=X,g++}else if(H.isSpotLight){const X=e.get(H);X.position.setFromMatrixPosition(H.matrixWorld),X.color.copy(se).multiplyScalar(oe),X.distance=de,X.coneCos=Math.cos(H.angle),X.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),X.decay=H.decay,a.spot[b]=X;const Y=H.shadow;if(H.map&&(a.spotLightMap[D]=H.map,D++,Y.updateMatrices(H),H.castShadow&&Q++),a.spotLightMatrix[b]=Y.matrix,H.castShadow){const C=t.get(H);C.shadowIntensity=Y.intensity,C.shadowBias=Y.bias,C.shadowNormalBias=Y.normalBias,C.shadowRadius=Y.radius,C.shadowMapSize=Y.mapSize,a.spotShadow[b]=C,a.spotShadowMap[b]=q,A++}b++}else if(H.isRectAreaLight){const X=e.get(H);X.color.copy(se).multiplyScalar(oe),X.halfWidth.set(H.width*.5,0,0),X.halfHeight.set(0,H.height*.5,0),a.rectArea[F]=X,F++}else if(H.isPointLight){const X=e.get(H);if(X.color.copy(H.color).multiplyScalar(H.intensity),X.distance=H.distance,X.decay=H.decay,H.castShadow){const Y=H.shadow,C=t.get(H);C.shadowIntensity=Y.intensity,C.shadowBias=Y.bias,C.shadowNormalBias=Y.normalBias,C.shadowRadius=Y.radius,C.shadowMapSize=Y.mapSize,C.shadowCameraNear=Y.camera.near,C.shadowCameraFar=Y.camera.far,a.pointShadow[S]=C,a.pointShadowMap[S]=q,a.pointShadowMatrix[S]=H.shadow.matrix,L++}a.point[S]=X,S++}else if(H.isHemisphereLight){const X=e.get(H);X.skyColor.copy(H.color).multiplyScalar(oe),X.groundColor.copy(H.groundColor).multiplyScalar(oe),a.hemi[I]=X,I++}}F>0&&(r.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=ze.LTC_FLOAT_1,a.rectAreaLTC2=ze.LTC_FLOAT_2):(a.rectAreaLTC1=ze.LTC_HALF_1,a.rectAreaLTC2=ze.LTC_HALF_2)),a.ambient[0]=v,a.ambient[1]=x,a.ambient[2]=_;const k=a.hash;(k.sunLength!==y||k.directionalLength!==g||k.pointLength!==S||k.spotLength!==b||k.rectAreaLength!==F||k.hemiLength!==I||k.numSunShadows!==M||k.numDirectionalShadows!==P||k.numPointShadows!==L||k.numSpotShadows!==A||k.numSpotMaps!==D)&&(a.sun.length=y,a.directional.length=g,a.spot.length=b,a.rectArea.length=F,a.point.length=S,a.hemi.length=I,a.sunShadow.length=M,a.sunShadowMap.length=M,a.sunShadowMatrix.length=w,a.sunShadowCascade.length=w,a.directionalShadow.length=P,a.directionalShadowMap.length=P,a.directionalShadowMatrix.length=P,a.pointShadow.length=L,a.pointShadowMap.length=L,a.pointShadowMatrix.length=L,a.spotShadow.length=A,a.spotShadowMap.length=A,a.spotLightMatrix.length=A+D-Q,a.spotLightMap.length=D,a.numSpotLightShadowsWithMaps=Q,k.sunLength=y,k.directionalLength=g,k.pointLength=S,k.spotLength=b,k.rectAreaLength=F,k.hemiLength=I,k.numSunShadows=M,k.numDirectionalShadows=P,k.numPointShadows=L,k.numSpotShadows=A,k.numSpotMaps=D,a.version=o3++)}function h(p,v){let x=0,_=0,y=0,M=0,w=0,g=0;const S=v.matrixWorldInverse;for(let b=0,F=p.length;b<F;b++){const I=p[b];if(I.isSunLight){const P=a.sun[x];P.direction.setFromMatrixPosition(I.matrixWorld),P.direction.transformDirection(S),x++}else if(I.isDirectionalLight){const P=a.directional[_];P.direction.setFromMatrixPosition(I.matrixWorld),o.setFromMatrixPosition(I.target.matrixWorld),P.direction.sub(o),P.direction.transformDirection(S),_++}else if(I.isSpotLight){const P=a.spot[M];P.position.setFromMatrixPosition(I.matrixWorld),P.position.applyMatrix4(S),P.direction.setFromMatrixPosition(I.matrixWorld),o.setFromMatrixPosition(I.target.matrixWorld),P.direction.sub(o),P.direction.transformDirection(S),M++}else if(I.isRectAreaLight){const P=a.rectArea[w];P.position.setFromMatrixPosition(I.matrixWorld),P.position.applyMatrix4(S),u.identity(),l.copy(I.matrixWorld),l.premultiply(S),u.extractRotation(l),P.halfWidth.set(I.width*.5,0,0),P.halfHeight.set(0,I.height*.5,0),P.halfWidth.applyMatrix4(u),P.halfHeight.applyMatrix4(u),w++}else if(I.isPointLight){const P=a.point[y];P.position.setFromMatrixPosition(I.matrixWorld),P.position.applyMatrix4(S),y++}else if(I.isHemisphereLight){const P=a.hemi[g];P.direction.setFromMatrixPosition(I.matrixWorld),P.direction.transformDirection(S),g++}}}return{setup:d,setupView:h,state:a}}function pg(r){const e=new c3(r),t=[],a=[],o=[];function l(x){v.camera=x,t.length=0,a.length=0,o.length=0}function u(x){x.isLightProbeGrid?o.push(x):t.push(x)}function d(x){a.push(x)}function h(){e.setup(t),o.sort((x,_)=>x.priority-_.priority||x.id-_.id)}function p(x){e.setupView(t,x)}const v={lightsArray:t,shadowsArray:a,lightProbeGridArray:o,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:l,state:v,setupLights:h,setupLightsView:p,pushLight:u,pushShadow:d}}function u3(r){let e=new WeakMap;function t(o,l=0){const u=e.get(o);let d;return u===void 0?(d=new pg(r),e.set(o,[d])):l>=u.length?(d=new pg(r),u.push(d)):d=u[l],d}function a(){e=new WeakMap}return{get:t,dispose:a}}const f3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d3=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,h3=[new ae(1,0,0),new ae(-1,0,0),new ae(0,1,0),new ae(0,-1,0),new ae(0,0,1),new ae(0,0,-1)],p3=[new ae(0,-1,0),new ae(0,-1,0),new ae(0,0,1),new ae(0,0,-1),new ae(0,-1,0),new ae(0,-1,0)],mg=new en,ao=new ae,Zf=new ae;function m3(r,e,t){let a=new Ec;const o=new gt,l=new gt,u=new $t,d=new CM,h=new bM,p={},v=t.maxTextureSize,x={[pa]:Kn,[Kn]:pa,[ur]:ur},_=new ji({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:f3,fragmentShader:d3}),y=_.clone();y.defines.HORIZONTAL_PASS=1;const M=new Ar;M.setAttribute("position",new gr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new xr(M,_),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oc;let S=this.type;this.render=function(L,A,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||L.length===0)return;this.type===fy&&(ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=oc);const Q=r.getRenderTarget(),k=r.getActiveCubeFace(),$=r.getActiveMipmapLevel(),ne=r.state;ne.setBlending(as),ne.buffers.depth.getReversed()===!0?ne.buffers.color.setClear(0,0,0,0):ne.buffers.color.setClear(1,1,1,1),ne.buffers.depth.setTest(!0),ne.setScissorTest(!1);const H=S!==this.type;H&&A.traverse(function(se){se.material&&(Array.isArray(se.material)?se.material.forEach(oe=>oe.needsUpdate=!0):se.material.needsUpdate=!0)});for(let se=0,oe=L.length;se<oe;se++){const de=L[se],q=de.shadow;if(q===void 0){ut("WebGLShadowMap:",de,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;o.copy(q.mapSize);const X=q.getFrameExtents();o.multiply(X),l.copy(q.mapSize),(o.x>v||o.y>v)&&(o.x>v&&(l.x=Math.floor(v/X.x),o.x=l.x*X.x,q.mapSize.x=l.x),o.y>v&&(l.y=Math.floor(v/X.y),o.y=l.y*X.y,q.mapSize.y=l.y));const Y=r.state.buffers.depth.getReversed();if(q.camera._reversedDepth=Y,q.map===null||H===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===so){if(de.isPointLight){ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new bi(o.x,o.y,{format:ga,type:Li,minFilter:$n,magFilter:$n,generateMipmaps:!1}),q.map.texture.name=de.name+".shadowMap",q.map.depthTexture=new us(o.x,o.y,Ri),q.map.depthTexture.name=de.name+".shadowMapDepth",q.map.depthTexture.format=_r,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=on,q.map.depthTexture.magFilter=on}else de.isPointLight?(q.map=new mh(o.x),q.map.depthTexture=new gv(o.x,Qi)):(q.map=new bi(o.x,o.y),q.map.depthTexture=new us(o.x,o.y,Qi)),q.map.depthTexture.name=de.name+".shadowMap",q.map.depthTexture.format=_r,this.type===oc?(q.map.depthTexture.compareFunction=Y?sv:av,q.map.depthTexture.minFilter=$n,q.map.depthTexture.magFilter=$n):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=on,q.map.depthTexture.magFilter=on);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==o.x||q.map.height!==o.y)&&q.map.setSize(o.x,o.y);const C=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();de.isPointLight!==!0&&q.updateMatrices(de,D);const j=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:D.layers;for(let he=0;he<C;he++){const Oe=q.getCamera(he);if(de.isPointLight){const J=q.camera,ve=q.matrix,xe=de.distance||J.far;xe!==J.far&&(J.far=xe,J.updateProjectionMatrix()),ao.setFromMatrixPosition(de.matrixWorld),J.position.copy(ao),Zf.copy(J.position),Zf.add(h3[he]),J.up.copy(p3[he]),J.lookAt(Zf),J.updateMatrixWorld(),ve.makeTranslation(-ao.x,-ao.y,-ao.z),mg.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),q._frustum.setFromProjectionMatrix(mg,J.coordinateSystem,J.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)r.setRenderTarget(q.map,he),r.clear();else{he===0&&(r.setRenderTarget(q.map),r.clear());const J=q.getViewport(he);u.set(l.x*J.x,l.y*J.y,l.x*J.z,l.y*J.w),ne.viewport(u)}a=q.getFrustum(he),I(A,D,Oe,de,j,this.type)}q.isPointLightShadow!==!0&&this.type===so&&b(q,D),q.needsUpdate=!1}S=this.type,g.needsUpdate=!1,r.setRenderTarget(Q,k,$)};function b(L,A){const D=e.update(w);_.defines.VSM_SAMPLES!==L.blurSamples&&(_.defines.VSM_SAMPLES=L.blurSamples,y.defines.VSM_SAMPLES=L.blurSamples,_.needsUpdate=!0,y.needsUpdate=!0),L.mapPass===null?L.mapPass=new bi(o.x,o.y,{format:ga,type:Li}):(L.mapPass.width!==L.map.width||L.mapPass.height!==L.map.height)&&L.mapPass.setSize(L.map.width,L.map.height),_.uniforms.shadow_pass.value=L.map.depthTexture,_.uniforms.resolution.value.set(L.map.width,L.map.height),_.uniforms.radius.value=L.radius,r.setRenderTarget(L.mapPass),r.clear(),r.renderBufferDirect(A,null,D,_,w,null),y.uniforms.shadow_pass.value=L.mapPass.texture,y.uniforms.resolution.value.set(L.map.width,L.map.height),y.uniforms.radius.value=L.radius,r.setRenderTarget(L.map),r.clear(),r.renderBufferDirect(A,null,D,y,w,null)}function F(L,A,D,Q){let k=null;const $=D.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if($!==void 0)k=$;else if(k=D.isPointLight===!0?h:d,r.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const ne=k.uuid,H=A.uuid;let se=p[ne];se===void 0&&(se={},p[ne]=se);let oe=se[H];oe===void 0&&(oe=k.clone(),se[H]=oe,A.addEventListener("dispose",P)),k=oe}if(k.visible=A.visible,k.wireframe=A.wireframe,Q===so?k.side=A.shadowSide!==null?A.shadowSide:A.side:k.side=A.shadowSide!==null?A.shadowSide:x[A.side],k.alphaMap=A.alphaMap,k.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,k.map=A.map,k.clipShadows=A.clipShadows,k.clippingPlanes=A.clippingPlanes,k.clipIntersection=A.clipIntersection,k.displacementMap=A.displacementMap,k.displacementScale=A.displacementScale,k.displacementBias=A.displacementBias,k.wireframeLinewidth=A.wireframeLinewidth,k.linewidth=A.linewidth,D.isPointLight===!0&&k.isMeshDistanceMaterial===!0){const ne=r.properties.get(k);ne.light=D}return k}function I(L,A,D,Q,k,$){if(L.visible===!1)return;if(L.layers.test(k)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&$===so)&&(!L.frustumCulled||L.intersectsFrustum(a))){L.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,L.matrixWorld);const se=e.update(L),oe=L.material;if(Array.isArray(oe)){const de=se.groups;for(let q=0,X=de.length;q<X;q++){const Y=de[q],C=oe[Y.materialIndex];if(C&&C.visible){const j=F(L,C,Q,$);L.onBeforeShadow(r,L,A,D,se,j,Y),r.renderBufferDirect(D,null,se,j,L,Y),L.onAfterShadow(r,L,A,D,se,j,Y)}}}else if(oe.visible){const de=F(L,oe,Q,$);L.onBeforeShadow(r,L,A,D,se,de,null),r.renderBufferDirect(D,null,se,de,L,null),L.onAfterShadow(r,L,A,D,se,de,null)}}const H=L.children;for(let se=0,oe=H.length;se<oe;se++)I(H[se],A,D,Q,k,$)}function P(L){L.target.removeEventListener("dispose",P);for(const D in p){const Q=p[D],k=L.target.uuid;k in Q&&(Q[k].dispose(),delete Q[k])}}}function g3(r,e){function t(){let B=!1;const ce=new $t;let _e=null;const Ee=new $t(0,0,0,0);return{setMask:function(Ue){_e!==Ue&&!B&&(r.colorMask(Ue,Ue,Ue,Ue),_e=Ue)},setLocked:function(Ue){B=Ue},setClear:function(Ue,Fe,rt,ge,ft){ft===!0&&(Ue*=ge,Fe*=ge,rt*=ge),ce.set(Ue,Fe,rt,ge),Ee.equals(ce)===!1&&(r.clearColor(Ue,Fe,rt,ge),Ee.copy(ce))},reset:function(){B=!1,_e=null,Ee.set(-1,0,0,0)}}}function a(){let B=!1,ce=!1,_e=null,Ee=null,Ue=null;return{setReversed:function(Fe){if(ce!==Fe){const rt=e.get("EXT_clip_control");Fe?rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.ZERO_TO_ONE_EXT):rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.NEGATIVE_ONE_TO_ONE_EXT),ce=Fe;const ge=Ue;Ue=null,this.setClear(ge)}},getReversed:function(){return ce},setTest:function(Fe){Fe?me(r.DEPTH_TEST):Ke(r.DEPTH_TEST)},setMask:function(Fe){_e!==Fe&&!B&&(r.depthMask(Fe),_e=Fe)},setFunc:function(Fe){if(ce&&(Fe=Xy[Fe]),Ee!==Fe){switch(Fe){case ad:r.depthFunc(r.NEVER);break;case sd:r.depthFunc(r.ALWAYS);break;case od:r.depthFunc(r.LESS);break;case po:r.depthFunc(r.LEQUAL);break;case ld:r.depthFunc(r.EQUAL);break;case cd:r.depthFunc(r.GEQUAL);break;case ud:r.depthFunc(r.GREATER);break;case fd:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Ee=Fe}},setLocked:function(Fe){B=Fe},setClear:function(Fe){Ue!==Fe&&(Ue=Fe,ce&&(Fe=1-Fe),r.clearDepth(Fe))},reset:function(){B=!1,_e=null,Ee=null,Ue=null,ce=!1}}}function o(){let B=!1,ce=null,_e=null,Ee=null,Ue=null,Fe=null,rt=null,ge=null,ft=null;return{setTest:function(Xe){B||(Xe?me(r.STENCIL_TEST):Ke(r.STENCIL_TEST))},setMask:function(Xe){ce!==Xe&&!B&&(r.stencilMask(Xe),ce=Xe)},setFunc:function(Xe,Be,ct){(_e!==Xe||Ee!==Be||Ue!==ct)&&(r.stencilFunc(Xe,Be,ct),_e=Xe,Ee=Be,Ue=ct)},setOp:function(Xe,Be,ct){(Fe!==Xe||rt!==Be||ge!==ct)&&(r.stencilOp(Xe,Be,ct),Fe=Xe,rt=Be,ge=ct)},setLocked:function(Xe){B=Xe},setClear:function(Xe){ft!==Xe&&(r.clearStencil(Xe),ft=Xe)},reset:function(){B=!1,ce=null,_e=null,Ee=null,Ue=null,Fe=null,rt=null,ge=null,ft=null}}}const l=new t,u=new a,d=new o;let h={};const p=new WeakMap;let v={},x={},_={},y=new WeakMap,M=[],w=null,g=!1,S=null,b=null,F=null,I=null,P=null,L=null,A=null,D=new Nt(0,0,0),Q=0,k=!1,$=null,ne=null,H=null,se=null,oe=null;const de=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,X=0;const Y=r.getParameter(r.VERSION);Y.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(Y)[1]),q=X>=1):Y.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),q=X>=2);let C=null,j={};const he=r.getParameter(r.SCISSOR_BOX),Oe=r.getParameter(r.VIEWPORT),J=new $t().fromArray(he),ve=new $t().fromArray(Oe);function xe(B,ce,_e,Ee){const Ue=new Uint8Array(4),Fe=r.createTexture();r.bindTexture(B,Fe),r.texParameteri(B,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(B,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let rt=0;rt<_e;rt++)B===r.TEXTURE_3D||B===r.TEXTURE_2D_ARRAY?r.texImage3D(ce,0,r.RGBA,1,1,Ee,0,r.RGBA,r.UNSIGNED_BYTE,Ue):r.texImage2D(ce+rt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Ue);return Fe}const Ne={};Ne[r.TEXTURE_2D]=xe(r.TEXTURE_2D,r.TEXTURE_2D,1),Ne[r.TEXTURE_CUBE_MAP]=xe(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[r.TEXTURE_2D_ARRAY]=xe(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Ne[r.TEXTURE_3D]=xe(r.TEXTURE_3D,r.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),d.setClear(0),me(r.DEPTH_TEST),u.setFunc(po),Tt(!1),ln(h0),me(r.CULL_FACE),yt(as);function me(B){v[B]!==!0&&(r.enable(B),v[B]=!0)}function Ke(B){v[B]!==!1&&(r.disable(B),v[B]=!1)}function Wt(B,ce){return B===r.FRAMEBUFFER?_[r.DRAW_FRAMEBUFFER]===ce&&_[r.READ_FRAMEBUFFER]===ce?!1:(r.bindFramebuffer(r.FRAMEBUFFER,ce),_[r.DRAW_FRAMEBUFFER]=ce,_[r.READ_FRAMEBUFFER]=ce,!0):_[B]===ce?!1:(r.bindFramebuffer(B,ce),_[B]=ce,!0)}function tt(B){return B===r.FRAMEBUFFER&&(B=r.DRAW_FRAMEBUFFER),_[B]||null}function _t(B,ce){let _e=M,Ee=!1;if(B){_e=y.get(ce),_e===void 0&&(_e=[],y.set(ce,_e));const Ue=B.textures;if(_e.length!==Ue.length||_e[0]!==r.COLOR_ATTACHMENT0){for(let Fe=0,rt=Ue.length;Fe<rt;Fe++)_e[Fe]=r.COLOR_ATTACHMENT0+Fe;_e.length=Ue.length,Ee=!0}}else _e[0]!==r.BACK&&(_e[0]=r.BACK,Ee=!0);Ee&&r.drawBuffers(_e)}function Ie(B){return w!==B?(r.useProgram(B),w=B,!0):!1}const He={[is]:r.FUNC_ADD,[hy]:r.FUNC_SUBTRACT,[py]:r.FUNC_REVERSE_SUBTRACT};He[my]=r.MIN,He[gy]=r.MAX;const Bt={[vy]:r.ZERO,[_y]:r.ONE,[xy]:r.SRC_COLOR,[Gg]:r.SRC_ALPHA,[wy]:r.SRC_ALPHA_SATURATE,[My]:r.DST_COLOR,[Sy]:r.DST_ALPHA,[Ay]:r.ONE_MINUS_SRC_COLOR,[Hg]:r.ONE_MINUS_SRC_ALPHA,[Ey]:r.ONE_MINUS_DST_COLOR,[yy]:r.ONE_MINUS_DST_ALPHA,[Ty]:r.CONSTANT_COLOR,[Ry]:r.ONE_MINUS_CONSTANT_COLOR,[Cy]:r.CONSTANT_ALPHA,[by]:r.ONE_MINUS_CONSTANT_ALPHA};function yt(B,ce,_e,Ee,Ue,Fe,rt,ge,ft,Xe){if(B===as){g===!0&&(Ke(r.BLEND),g=!1);return}if(g===!1&&(me(r.BLEND),g=!0),B!==dy){if(B!==S||Xe!==k){if((b!==is||P!==is)&&(r.blendEquation(r.FUNC_ADD),b=is,P=is),Xe)switch(B){case lo:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case rd:r.blendFunc(r.ONE,r.ONE);break;case p0:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case m0:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Dt("WebGLState: Invalid blending: ",B);break}else switch(B){case lo:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case rd:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case p0:Dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case m0:Dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Dt("WebGLState: Invalid blending: ",B);break}F=null,I=null,L=null,A=null,D.set(0,0,0),Q=0,S=B,k=Xe}return}Ue=Ue||ce,Fe=Fe||_e,rt=rt||Ee,(ce!==b||Ue!==P)&&(r.blendEquationSeparate(He[ce],He[Ue]),b=ce,P=Ue),(_e!==F||Ee!==I||Fe!==L||rt!==A)&&(r.blendFuncSeparate(Bt[_e],Bt[Ee],Bt[Fe],Bt[rt]),F=_e,I=Ee,L=Fe,A=rt),(ge.equals(D)===!1||ft!==Q)&&(r.blendColor(ge.r,ge.g,ge.b,ft),D.copy(ge),Q=ft),S=B,k=!1}function tn(B,ce){B.side===ur?Ke(r.CULL_FACE):me(r.CULL_FACE);let _e=B.side===Kn;ce&&(_e=!_e),Tt(_e),B.blending===lo&&B.transparent===!1?yt(as):yt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),u.setFunc(B.depthFunc),u.setTest(B.depthTest),u.setMask(B.depthWrite),l.setMask(B.colorWrite);const Ee=B.stencilWrite;d.setTest(Ee),Ee&&(d.setMask(B.stencilWriteMask),d.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),d.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Kt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?me(r.SAMPLE_ALPHA_TO_COVERAGE):Ke(r.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(B){$!==B&&(B?r.frontFace(r.CW):r.frontFace(r.CCW),$=B)}function ln(B){B!==cy?(me(r.CULL_FACE),B!==ne&&(B===h0?r.cullFace(r.BACK):B===uy?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ke(r.CULL_FACE),ne=B}function Mt(B){B!==H&&(q&&r.lineWidth(B),H=B)}function Kt(B,ce,_e){B?(me(r.POLYGON_OFFSET_FILL),(se!==ce||oe!==_e)&&(se=ce,oe=_e,u.getReversed()&&(ce=-ce,_e=-_e),r.polygonOffset(ce,_e))):Ke(r.POLYGON_OFFSET_FILL)}function cn(B){B?me(r.SCISSOR_TEST):Ke(r.SCISSOR_TEST)}function On(B){B===void 0&&(B=r.TEXTURE0+de-1),C!==B&&(r.activeTexture(B),C=B)}function V(B,ce,_e){_e===void 0&&(C===null?_e=r.TEXTURE0+de-1:_e=C);let Ee=j[_e];Ee===void 0&&(Ee={type:void 0,texture:void 0},j[_e]=Ee),(Ee.type!==B||Ee.texture!==ce)&&(C!==_e&&(r.activeTexture(_e),C=_e),r.bindTexture(B,ce||Ne[B]),Ee.type=B,Ee.texture=ce)}function Bn(){const B=j[C];B!==void 0&&B.type!==void 0&&(r.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Gt(){try{r.compressedTexImage2D(...arguments)}catch(B){Dt("WebGLState:",B)}}function kt(){try{r.compressedTexImage3D(...arguments)}catch(B){Dt("WebGLState:",B)}}function Ce(){try{r.texSubImage2D(...arguments)}catch(B){Dt("WebGLState:",B)}}function nn(){try{r.texSubImage3D(...arguments)}catch(B){Dt("WebGLState:",B)}}function nt(){try{r.compressedTexSubImage2D(...arguments)}catch(B){Dt("WebGLState:",B)}}function ot(){try{r.compressedTexSubImage3D(...arguments)}catch(B){Dt("WebGLState:",B)}}function N(){try{r.texStorage2D(...arguments)}catch(B){Dt("WebGLState:",B)}}function T(){try{r.texStorage3D(...arguments)}catch(B){Dt("WebGLState:",B)}}function Z(){try{r.texImage2D(...arguments)}catch(B){Dt("WebGLState:",B)}}function Ae(){try{r.texImage3D(...arguments)}catch(B){Dt("WebGLState:",B)}}function pe(B){return x[B]!==void 0?x[B]:r.getParameter(B)}function Re(B,ce){x[B]!==ce&&(r.pixelStorei(B,ce),x[B]=ce)}function Pe(B){J.equals(B)===!1&&(r.scissor(B.x,B.y,B.z,B.w),J.copy(B))}function ue(B){ve.equals(B)===!1&&(r.viewport(B.x,B.y,B.z,B.w),ve.copy(B))}function fe(B,ce){let _e=p.get(ce);_e===void 0&&(_e=new WeakMap,p.set(ce,_e));let Ee=_e.get(B);Ee===void 0&&(Ee=r.getUniformBlockIndex(ce,B.name),r.uniformBlockBinding(ce,Ee,Ee),_e.set(B,Ee))}function we(B,ce,_e){const Ue=p.get(ce).get(B);h[Ue]!==_e&&(r.bindBufferBase(r.UNIFORM_BUFFER,Ue,_e),h[Ue]=_e)}function Ge(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),u.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),v={},x={},C=null,j={},_={},h={},y=new WeakMap,M=[],w=null,g=!1,S=null,b=null,F=null,I=null,P=null,L=null,A=null,D=new Nt(0,0,0),Q=0,k=!1,$=null,ne=null,H=null,se=null,oe=null,J.set(0,0,r.canvas.width,r.canvas.height),ve.set(0,0,r.canvas.width,r.canvas.height),l.reset(),u.reset(),d.reset()}return{buffers:{color:l,depth:u,stencil:d},enable:me,disable:Ke,bindFramebuffer:Wt,getBoundFramebuffer:tt,drawBuffers:_t,useProgram:Ie,setBlending:yt,setMaterial:tn,setFlipSided:Tt,setCullFace:ln,setLineWidth:Mt,setPolygonOffset:Kt,setScissorTest:cn,activeTexture:On,bindTexture:V,unbindTexture:Bn,compressedTexImage2D:Gt,compressedTexImage3D:kt,texImage2D:Z,texImage3D:Ae,pixelStorei:Re,getParameter:pe,updateUBOMapping:fe,uniformBlockBinding:we,texStorage2D:N,texStorage3D:T,texSubImage2D:Ce,texSubImage3D:nn,compressedTexSubImage2D:nt,compressedTexSubImage3D:ot,scissor:Pe,viewport:ue,reset:Ge}}function v3(r,e,t,a,o,l,u){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new gt,v=new WeakMap,x=new Set;let _;const y=new WeakMap,M=new Set,w=new FinalizationRegistry(N=>M.delete(N));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(N,T){return g?new OffscreenCanvas(N,T):Mc("canvas")}function b(N,T,Z){let Ae=1;const pe=ot(N);if((pe.width>Z||pe.height>Z)&&(Ae=Z/Math.max(pe.width,pe.height)),Ae<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const Re=Math.floor(Ae*pe.width),Pe=Math.floor(Ae*pe.height);_===void 0&&(_=S(Re,Pe));const ue=T?S(Re,Pe):_;return ue.width=Re,ue.height=Pe,ue.getContext("2d").drawImage(N,0,0,Re,Pe),ut("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+Re+"x"+Pe+")."),ue}else return"data"in N&&ut("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),N;return N}function F(N){return N.type===Ri&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function I(N){r.generateMipmap(N)}function P(N){return N.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?r.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function L(N,T,Z,Ae,pe,Re=!1){if(N!==null){if(r[N]!==void 0)return r[N];ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Pe;Ae&&(Pe=e.get("EXT_texture_norm16"),Pe||ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ue=T;if(T===r.RED&&(Z===r.FLOAT&&(ue=r.R32F),Z===r.HALF_FLOAT&&(ue=r.R16F),Z===r.UNSIGNED_BYTE&&(ue=r.R8),Z===r.UNSIGNED_SHORT&&Pe&&(ue=Pe.R16_EXT),Z===r.SHORT&&Pe&&(ue=Pe.R16_SNORM_EXT)),T===r.RED_INTEGER&&(Z===r.UNSIGNED_BYTE&&(ue=r.R8UI),Z===r.UNSIGNED_SHORT&&(ue=r.R16UI),Z===r.UNSIGNED_INT&&(ue=r.R32UI),Z===r.BYTE&&(ue=r.R8I),Z===r.SHORT&&(ue=r.R16I),Z===r.INT&&(ue=r.R32I)),T===r.RG&&(Z===r.FLOAT&&(ue=r.RG32F),Z===r.HALF_FLOAT&&(ue=r.RG16F),Z===r.UNSIGNED_BYTE&&(ue=r.RG8),Z===r.UNSIGNED_SHORT&&Pe&&(ue=Pe.RG16_EXT),Z===r.SHORT&&Pe&&(ue=Pe.RG16_SNORM_EXT)),T===r.RG_INTEGER&&(Z===r.UNSIGNED_BYTE&&(ue=r.RG8UI),Z===r.UNSIGNED_SHORT&&(ue=r.RG16UI),Z===r.UNSIGNED_INT&&(ue=r.RG32UI),Z===r.BYTE&&(ue=r.RG8I),Z===r.SHORT&&(ue=r.RG16I),Z===r.INT&&(ue=r.RG32I)),T===r.RGB_INTEGER&&(Z===r.UNSIGNED_BYTE&&(ue=r.RGB8UI),Z===r.UNSIGNED_SHORT&&(ue=r.RGB16UI),Z===r.UNSIGNED_INT&&(ue=r.RGB32UI),Z===r.BYTE&&(ue=r.RGB8I),Z===r.SHORT&&(ue=r.RGB16I),Z===r.INT&&(ue=r.RGB32I)),T===r.RGBA_INTEGER&&(Z===r.UNSIGNED_BYTE&&(ue=r.RGBA8UI),Z===r.UNSIGNED_SHORT&&(ue=r.RGBA16UI),Z===r.UNSIGNED_INT&&(ue=r.RGBA32UI),Z===r.BYTE&&(ue=r.RGBA8I),Z===r.SHORT&&(ue=r.RGBA16I),Z===r.INT&&(ue=r.RGBA32I)),T===r.RGB&&(Z===r.UNSIGNED_SHORT&&Pe&&(ue=Pe.RGB16_EXT),Z===r.SHORT&&Pe&&(ue=Pe.RGB16_SNORM_EXT),Z===r.UNSIGNED_INT_5_9_9_9_REV&&(ue=r.RGB9_E5),Z===r.UNSIGNED_INT_10F_11F_11F_REV&&(ue=r.R11F_G11F_B10F)),T===r.RGBA){const fe=Re?Sc:Et.getTransfer(pe);Z===r.FLOAT&&(ue=r.RGBA32F),Z===r.HALF_FLOAT&&(ue=r.RGBA16F),Z===r.UNSIGNED_BYTE&&(ue=fe===Ot?r.SRGB8_ALPHA8:r.RGBA8),Z===r.UNSIGNED_SHORT&&Pe&&(ue=Pe.RGBA16_EXT),Z===r.SHORT&&Pe&&(ue=Pe.RGBA16_SNORM_EXT),Z===r.UNSIGNED_SHORT_4_4_4_4&&(ue=r.RGBA4),Z===r.UNSIGNED_SHORT_5_5_5_1&&(ue=r.RGB5_A1)}return(ue===r.R16F||ue===r.R32F||ue===r.RG16F||ue===r.RG32F||ue===r.RGBA16F||ue===r.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function A(N,T){let Z;return N?T===null||T===Qi||T===cs?Z=r.DEPTH24_STENCIL8:T===Ri?Z=r.DEPTH32F_STENCIL8:T===mo&&(Z=r.DEPTH24_STENCIL8,ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Qi||T===cs?Z=r.DEPTH_COMPONENT24:T===Ri?Z=r.DEPTH_COMPONENT32F:T===mo&&(Z=r.DEPTH_COMPONENT16),Z}function D(N,T){return F(N)===!0||N.isFramebufferTexture&&N.minFilter!==on&&N.minFilter!==$n?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function Q(N){const T=new WeakRef(N);a.get(N).__ref=T,M.add(T),w.register(N,T,T)}function k(N){const T=a.get(N).__ref;T!==void 0&&(M.delete(T),w.unregister(T))}function $(N){H(N.target)}function ne(N){se(N.target)}function H(N){N.removeEventListener("dispose",$),k(N),de(N),N.isVideoTexture&&v.delete(N),N.isHTMLTexture&&x.delete(N)}function se(N){N.removeEventListener("dispose",ne),k(N),X(N)}function oe(){for(const N of M){const T=N.deref();T!==void 0&&(T.isRenderTarget===!0?se(T):H(T))}M.clear(),x.clear()}function de(N){const T=a.get(N);if(T.__webglInit===void 0)return;const Z=N.source,Ae=y.get(Z);if(Ae){const pe=Ae[T.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&q(N),Object.keys(Ae).length===0&&y.delete(Z)}a.remove(N)}function q(N){const T=a.get(N);r.deleteTexture(T.__webglTexture);const Z=N.source,Ae=y.get(Z);delete Ae[T.__cacheKey],u.memory.textures--}function X(N){const T=a.get(N);T.__depthDisposeCallback&&T.__depthDisposeCallback();const Z=N.depthTexture;if(Z&&Z.renderTarget===N&&H(Z),N.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(T.__webglFramebuffer[pe]))for(let Re=0;Re<T.__webglFramebuffer[pe].length;Re++)r.deleteFramebuffer(T.__webglFramebuffer[pe][Re]);else r.deleteFramebuffer(T.__webglFramebuffer[pe]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[pe])}else{if(Array.isArray(T.__webglFramebuffer))for(let pe=0;pe<T.__webglFramebuffer.length;pe++)r.deleteFramebuffer(T.__webglFramebuffer[pe]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let pe=0;pe<T.__webglColorRenderbuffer.length;pe++)T.__webglColorRenderbuffer[pe]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[pe]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const Ae=N.textures;for(let pe=0,Re=Ae.length;pe<Re;pe++){const Pe=a.get(Ae[pe]);Pe.__webglTexture&&(r.deleteTexture(Pe.__webglTexture),u.memory.textures--),a.remove(Ae[pe])}a.remove(N)}let Y=0;function C(){Y=0}function j(){return Y}function he(N){Y=N}function Oe(){const N=Y;return N>=o.maxTextures&&ut("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+o.maxTextures),Y+=1,N}function J(N){const T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.mipmapsAutoUpdate),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function ve(N,T){const Z=a.get(N);if(N.isVideoTexture&&nn(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&Z.__version!==N.version){const Ae=N.image;if(Ae===null)ut("WebGLRenderer: Texture marked for update but no image data found.");else if(Ae.complete===!1)ut("WebGLRenderer: Texture marked for update but image is incomplete");else{yt(Z,N,T);return}}else N.isExternalTexture&&(Z.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,Z.__webglTexture,r.TEXTURE0+T)}function xe(N,T){const Z=a.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Z.__version!==N.version){yt(Z,N,T);return}else N.isExternalTexture&&(Z.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,Z.__webglTexture,r.TEXTURE0+T)}function Ne(N,T){const Z=a.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Z.__version!==N.version){yt(Z,N,T);return}t.bindTexture(r.TEXTURE_3D,Z.__webglTexture,r.TEXTURE0+T)}function me(N,T){const Z=a.get(N);if(N.version>0&&Z.__version!==N.version){tn(Z,N,T);return}t.bindTexture(r.TEXTURE_CUBE_MAP,Z.__webglTexture,r.TEXTURE0+T)}const Ke={[dd]:r.REPEAT,[dr]:r.CLAMP_TO_EDGE,[hd]:r.MIRRORED_REPEAT},Wt={[on]:r.NEAREST,[yf]:r.NEAREST_MIPMAP_NEAREST,[g0]:r.NEAREST_MIPMAP_LINEAR,[$n]:r.LINEAR,[Dy]:r.LINEAR_MIPMAP_NEAREST,[ls]:r.LINEAR_MIPMAP_LINEAR},tt={[Fy]:r.NEVER,[ov]:r.ALWAYS,[Oy]:r.LESS,[av]:r.LEQUAL,[By]:r.EQUAL,[sv]:r.GEQUAL,[ky]:r.GREATER,[zy]:r.NOTEQUAL};function _t(N,T){let Z=T.magFilter,Ae=T.minFilter;if(T.type===Ri&&T.format!==_r&&T.format!==fr&&e.has("OES_texture_float_linear")===!1&&((Z!==on||Ae!==on&&Ae!==yf)&&hr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=on,Ae=Ae!==on&&Ae!==$n&&T.mipmaps.length>0?yf:on),r.texParameteri(N,r.TEXTURE_WRAP_S,Ke[T.wrapS]),r.texParameteri(N,r.TEXTURE_WRAP_T,Ke[T.wrapT]),(N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY)&&r.texParameteri(N,r.TEXTURE_WRAP_R,Ke[T.wrapR]),r.texParameteri(N,r.TEXTURE_MAG_FILTER,Wt[Z]),r.texParameteri(N,r.TEXTURE_MIN_FILTER,Wt[Ae]),T.compareFunction&&(r.texParameteri(N,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(N,r.TEXTURE_COMPARE_FUNC,tt[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===on||T.minFilter!==g0&&T.minFilter!==ls||T.type===Ri&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||a.get(T).__currentAnisotropy){const pe=e.get("EXT_texture_filter_anisotropic");r.texParameterf(N,pe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,o.getMaxAnisotropy())),a.get(T).__currentAnisotropy=T.anisotropy}}}function Ie(N,T){let Z=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",$),Q(T));const Ae=T.source;let pe=y.get(Ae);pe===void 0&&(pe={},y.set(Ae,pe));const Re=J(T);if(Re!==N.__cacheKey){pe[Re]===void 0&&(pe[Re]={texture:r.createTexture(),usedTimes:0},u.memory.textures++,Z=!0),pe[Re].usedTimes++;const Pe=pe[N.__cacheKey];Pe!==void 0&&(pe[N.__cacheKey].usedTimes--,Pe.usedTimes===0&&q(T)),N.__cacheKey=Re,N.__webglTexture=pe[Re].texture}return Z}function He(N,T,Z){return Math.floor(Math.floor(N/Z)/T)}function Bt(N,T,Z,Ae){const Re=N.updateRanges;if(Re.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,Z,Ae,T.data);else{Re.sort((Ge,B)=>Ge.start-B.start);let Pe=0;for(let Ge=1;Ge<Re.length;Ge++){const B=Re[Pe],ce=Re[Ge],_e=B.start+B.count,Ee=He(ce.start,T.width,4),Ue=He(B.start,T.width,4);ce.start<=_e+1&&Ee===Ue&&He(ce.start+ce.count-1,T.width,4)===Ee?B.count=Math.max(B.count,ce.start+ce.count-B.start):(++Pe,Re[Pe]=ce)}Re.length=Pe+1;const ue=t.getParameter(r.UNPACK_ROW_LENGTH),fe=t.getParameter(r.UNPACK_SKIP_PIXELS),we=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,T.width);for(let Ge=0,B=Re.length;Ge<B;Ge++){const ce=Re[Ge],_e=Math.floor(ce.start/4),Ee=Math.ceil(ce.count/4),Ue=_e%T.width,Fe=Math.floor(_e/T.width),rt=Ee,ge=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,Ue),t.pixelStorei(r.UNPACK_SKIP_ROWS,Fe),t.texSubImage2D(r.TEXTURE_2D,0,Ue,Fe,rt,ge,Z,Ae,T.data)}N.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,ue),t.pixelStorei(r.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(r.UNPACK_SKIP_ROWS,we)}}function yt(N,T,Z){let Ae=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Ae=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Ae=r.TEXTURE_3D);const pe=Ie(N,T),Re=T.source;t.bindTexture(Ae,N.__webglTexture,r.TEXTURE0+Z);const Pe=a.get(Re);if(Re.version!==Pe.__version||pe===!0){if(t.activeTexture(r.TEXTURE0+Z),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const ge=Et.getPrimaries(Et.workingColorSpace),ft=T.colorSpace===Wr?null:Et.getPrimaries(T.colorSpace),Xe=T.colorSpace===Wr||ge===ft?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment);let fe=b(T.image,!1,o.maxTextureSize);fe=nt(T,fe);const we=l.convert(T.format,T.colorSpace),Ge=l.convert(T.type);let B=L(T.internalFormat,we,Ge,T.normalized,T.colorSpace,T.isVideoTexture);_t(Ae,T);let ce;const _e=T.mipmaps,Ee=T.isVideoTexture!==!0,Ue=Pe.__version===void 0||pe===!0,Fe=Re.dataReady,rt=D(T,fe);if(T.isDepthTexture)B=A(T.format===fr,T.type),Ue&&(Ee?t.texStorage2D(r.TEXTURE_2D,1,B,fe.width,fe.height):t.texImage2D(r.TEXTURE_2D,0,B,fe.width,fe.height,0,we,Ge,null));else if(T.isDataTexture)if(_e.length>0){Ee&&Ue&&t.texStorage2D(r.TEXTURE_2D,rt,B,_e[0].width,_e[0].height);for(let ge=0,ft=_e.length;ge<ft;ge++)ce=_e[ge],Ee?Fe&&t.texSubImage2D(r.TEXTURE_2D,ge,0,0,ce.width,ce.height,we,Ge,ce.data):t.texImage2D(r.TEXTURE_2D,ge,B,ce.width,ce.height,0,we,Ge,ce.data);T.generateMipmaps=!1}else Ee?(Ue&&t.texStorage2D(r.TEXTURE_2D,rt,B,fe.width,fe.height),Fe&&Bt(T,fe,we,Ge)):t.texImage2D(r.TEXTURE_2D,0,B,fe.width,fe.height,0,we,Ge,fe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ee&&Ue&&t.texStorage3D(r.TEXTURE_2D_ARRAY,rt,B,_e[0].width,_e[0].height,fe.depth);for(let ge=0,ft=_e.length;ge<ft;ge++)if(ce=_e[ge],T.format!==Yi)if(we!==null)if(Ee){if(Fe)if(T.layerUpdates.size>0){const Xe=j0(ce.width,ce.height,T.format,T.type);for(const Be of T.layerUpdates){const ct=ce.data.subarray(Be*Xe/ce.data.BYTES_PER_ELEMENT,(Be+1)*Xe/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ge,0,0,Be,ce.width,ce.height,1,we,ct)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ge,0,0,0,ce.width,ce.height,fe.depth,we,ce.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ge,B,ce.width,ce.height,fe.depth,0,ce.data,0,0);else ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?Fe&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ge,0,0,0,ce.width,ce.height,fe.depth,we,Ge,ce.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ge,B,ce.width,ce.height,fe.depth,0,we,Ge,ce.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Ee&&Ue&&t.texStorage2D(r.TEXTURE_2D,rt,B,_e[0].width,_e[0].height);for(let ge=0,ft=_e.length;ge<ft;ge++)ce=_e[ge],T.format!==Yi?we!==null?Ee?Fe&&t.compressedTexSubImage2D(r.TEXTURE_2D,ge,0,0,ce.width,ce.height,we,ce.data):t.compressedTexImage2D(r.TEXTURE_2D,ge,B,ce.width,ce.height,0,ce.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?Fe&&t.texSubImage2D(r.TEXTURE_2D,ge,0,0,ce.width,ce.height,we,Ge,ce.data):t.texImage2D(r.TEXTURE_2D,ge,B,ce.width,ce.height,0,we,Ge,ce.data)}else if(T.isDataArrayTexture)if(Ee){if(Ue&&t.texStorage3D(r.TEXTURE_2D_ARRAY,rt,B,fe.width,fe.height,fe.depth),Fe)if(T.layerUpdates.size>0){const ge=j0(fe.width,fe.height,T.format,T.type);for(const ft of T.layerUpdates){const Xe=fe.data.subarray(ft*ge/fe.data.BYTES_PER_ELEMENT,(ft+1)*ge/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ft,fe.width,fe.height,1,we,Ge,Xe)}T.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,we,Ge,fe.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,B,fe.width,fe.height,fe.depth,0,we,Ge,fe.data);else if(T.isData3DTexture)Ee?(Ue&&t.texStorage3D(r.TEXTURE_3D,rt,B,fe.width,fe.height,fe.depth),Fe&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,we,Ge,fe.data)):t.texImage3D(r.TEXTURE_3D,0,B,fe.width,fe.height,fe.depth,0,we,Ge,fe.data);else if(T.isFramebufferTexture){if(Ue)if(Ee)t.texStorage2D(r.TEXTURE_2D,rt,B,fe.width,fe.height);else{let ge=fe.width,ft=fe.height;for(let Xe=0;Xe<rt;Xe++)t.texImage2D(r.TEXTURE_2D,Xe,B,ge,ft,0,we,Ge,null),ge>>=1,ft>>=1}}else if(T.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){const ge=r.canvas;if(ge.getAttribute("content")!=="drawable"&&ge.setAttribute("content","drawable"),fe.hasAttribute("drawable")||fe.setAttribute("drawable",""),fe.parentNode!==ge){ge.appendChild(fe),x.add(T),ge.onpaint=ct=>{const Xt=ct.changedElements;for(const Cn of x)Xt.includes(Cn.image)&&(Cn.needsUpdate=!0)},ge.requestPaint();return}let ft;try{ft=ge.getElementImageDefaultSize(fe)}catch(ct){if(ct.name!=="InvalidStateError")throw ct;ge.requestPaint();return}const Xe=Math.ceil(ft.width),Be=Math.ceil(ft.height);if(Xe===0||Be===0)return;(Ue||N.__width!==Xe||N.__height!==Be)&&(t.texImage2D(r.TEXTURE_2D,0,r.RGBA8,Xe,Be,0,r.RGBA,r.UNSIGNED_BYTE,null),N.__width=Xe,N.__height=Be),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,fe,{width:Xe,height:Be}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(_e.length>0){if(Ee&&Ue){const ge=ot(_e[0]);t.texStorage2D(r.TEXTURE_2D,rt,B,ge.width,ge.height)}for(let ge=0,ft=_e.length;ge<ft;ge++)ce=_e[ge],Ee?Fe&&t.texSubImage2D(r.TEXTURE_2D,ge,0,0,we,Ge,ce):t.texImage2D(r.TEXTURE_2D,ge,B,we,Ge,ce);T.generateMipmaps=!1}else if(Ee){if(Ue){const ge=ot(fe);t.texStorage2D(r.TEXTURE_2D,rt,B,ge.width,ge.height)}Fe&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,we,Ge,fe)}else t.texImage2D(r.TEXTURE_2D,0,B,we,Ge,fe);F(T)&&T.mipmapsAutoUpdate===!0&&I(Ae),Pe.__version=Re.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function tn(N,T,Z){if(T.image.length!==6)return;const Ae=Ie(N,T),pe=T.source;t.bindTexture(r.TEXTURE_CUBE_MAP,N.__webglTexture,r.TEXTURE0+Z);const Re=a.get(pe);if(pe.version!==Re.__version||Ae===!0){t.activeTexture(r.TEXTURE0+Z);const Pe=Et.getPrimaries(Et.workingColorSpace),ue=T.colorSpace===Wr?null:Et.getPrimaries(T.colorSpace),fe=T.colorSpace===Wr||Pe===ue?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);const we=T.isCompressedTexture||T.image[0].isCompressedTexture,Ge=T.image[0]&&T.image[0].isDataTexture,B=[];for(let Be=0;Be<6;Be++)!we&&!Ge?B[Be]=b(T.image[Be],!0,o.maxCubemapSize):B[Be]=Ge?T.image[Be].image:T.image[Be],B[Be]=nt(T,B[Be]);const ce=B[0],_e=l.convert(T.format,T.colorSpace),Ee=l.convert(T.type);let Ue=L(T.internalFormat,_e,Ee,T.normalized,T.colorSpace);const Fe=T.isVideoTexture!==!0,rt=Re.__version===void 0||Ae===!0,ge=pe.dataReady;let ft=D(T,ce);_t(r.TEXTURE_CUBE_MAP,T);let Xe;if(T.isDepthTexture){if(Ue=A(T.format===fr,T.type),rt)if(Fe)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,Ue,ce.width,ce.height);else for(let Be=0;Be<6;Be++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ue,ce.width,ce.height,0,_e,Ee,null)}else if(we){Fe&&rt&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ft,Ue,ce.width,ce.height);for(let Be=0;Be<6;Be++){Xe=B[Be].mipmaps;for(let ct=0;ct<Xe.length;ct++){const Xt=Xe[ct];T.format!==Yi?_e!==null?Fe?ge&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,ct,0,0,Xt.width,Xt.height,_e,Xt.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,ct,Ue,Xt.width,Xt.height,0,Xt.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?ge&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,ct,0,0,Xt.width,Xt.height,_e,Ee,Xt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,ct,Ue,Xt.width,Xt.height,0,_e,Ee,Xt.data)}}}else{if(Xe=T.mipmaps,Fe&&rt){Xe.length>0&&ft++;const Be=ot(B[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,ft,Ue,Be.width,Be.height)}for(let Be=0;Be<6;Be++)if(Ge){Fe?ge&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,B[Be].width,B[Be].height,_e,Ee,B[Be].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ue,B[Be].width,B[Be].height,0,_e,Ee,B[Be].data);for(let ct=0;ct<Xe.length;ct++){const Cn=Xe[ct].image[Be].image;Fe?ge&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,ct+1,0,0,Cn.width,Cn.height,_e,Ee,Cn.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,ct+1,Ue,Cn.width,Cn.height,0,_e,Ee,Cn.data)}}else{Fe?ge&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,_e,Ee,B[Be]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ue,_e,Ee,B[Be]);for(let ct=0;ct<Xe.length;ct++){const Xt=Xe[ct];Fe?ge&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,ct+1,0,0,_e,Ee,Xt.image[Be]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,ct+1,Ue,_e,Ee,Xt.image[Be])}}}F(T)&&T.mipmapsAutoUpdate===!0&&I(r.TEXTURE_CUBE_MAP),Re.__version=pe.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Tt(N,T,Z,Ae,pe,Re){const Pe=l.convert(Z.format,Z.colorSpace),ue=l.convert(Z.type),fe=L(Z.internalFormat,Pe,ue,Z.normalized,Z.colorSpace),we=a.get(T),Ge=a.get(Z);if(Ge.__renderTarget=T,!we.__hasExternalTextures){const B=Math.max(1,T.width>>Re),ce=Math.max(1,T.height>>Re);pe===r.TEXTURE_3D||pe===r.TEXTURE_2D_ARRAY?t.texImage3D(pe,Re,fe,B,ce,T.depth,0,Pe,ue,null):t.texImage2D(pe,Re,fe,B,ce,0,Pe,ue,null)}t.bindFramebuffer(r.FRAMEBUFFER,N),Ce(T)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Ae,pe,Ge.__webglTexture,0,kt(T)):(pe===r.TEXTURE_2D||pe>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Ae,pe,Ge.__webglTexture,Re),t.bindFramebuffer(r.FRAMEBUFFER,null)}function ln(N,T,Z){if(r.bindRenderbuffer(r.RENDERBUFFER,N),T.depthBuffer){const Ae=T.depthTexture,pe=Ae&&Ae.isDepthTexture?Ae.type:null,Re=A(T.stencilBuffer,pe),Pe=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;Ce(T)?d.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,kt(T),Re,T.width,T.height):Z?r.renderbufferStorageMultisample(r.RENDERBUFFER,kt(T),Re,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,Re,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Pe,r.RENDERBUFFER,N)}else{const Ae=T.textures;for(let pe=0;pe<Ae.length;pe++){const Re=Ae[pe],Pe=l.convert(Re.format,Re.colorSpace),ue=l.convert(Re.type),fe=L(Re.internalFormat,Pe,ue,Re.normalized,Re.colorSpace);Ce(T)?d.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,kt(T),fe,T.width,T.height):Z?r.renderbufferStorageMultisample(r.RENDERBUFFER,kt(T),fe,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,fe,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Mt(N,T,Z){const Ae=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const pe=a.get(T.depthTexture);pe.__renderTarget=T;const Re=Ae?T.depthTexture.image[0]:T.depthTexture.image;(!pe.__webglTexture||Re.width!==T.width||Re.height!==T.height)&&(Re.width=T.width,Re.height=T.height,T.depthTexture.needsUpdate=!0),Ae?me(T.depthTexture,0):ve(T.depthTexture,0);const Pe=pe.__webglTexture,ue=kt(T),fe=Ae?r.TEXTURE_CUBE_MAP_POSITIVE_X+Z:r.TEXTURE_2D,we=T.depthTexture.format===fr?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(T.depthTexture.format===_r)Ce(T)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,we,fe,Pe,0,ue):r.framebufferTexture2D(r.FRAMEBUFFER,we,fe,Pe,0);else if(T.depthTexture.format===fr)Ce(T)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,we,fe,Pe,0,ue):r.framebufferTexture2D(r.FRAMEBUFFER,we,fe,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Kt(N){const T=a.get(N),Z=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){const Ae=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Ae){const pe=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Ae.removeEventListener("dispose",pe)};Ae.addEventListener("dispose",pe),T.__depthDisposeCallback=pe}T.__boundDepthTexture=Ae}if(N.depthTexture&&!T.__autoAllocateDepthBuffer)if(Z)for(let Ae=0;Ae<6;Ae++)Mt(T.__webglFramebuffer[Ae],N,Ae);else N.texture.mipmaps.length>0?Mt(T.__webglFramebuffer[0],N,0):Mt(T.__webglFramebuffer,N,0);else if(Z){T.__webglDepthbuffer=[];for(let Ae=0;Ae<6;Ae++)if(t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[Ae]),T.__webglDepthbuffer[Ae]===void 0)T.__webglDepthbuffer[Ae]=r.createRenderbuffer(),ln(T.__webglDepthbuffer[Ae],N,!1);else{const pe=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Re=T.__webglDepthbuffer[Ae];r.bindRenderbuffer(r.RENDERBUFFER,Re),r.framebufferRenderbuffer(r.FRAMEBUFFER,pe,r.RENDERBUFFER,Re)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),ln(T.__webglDepthbuffer,N,!1);else{const pe=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Re=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Re),r.framebufferRenderbuffer(r.FRAMEBUFFER,pe,r.RENDERBUFFER,Re)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function cn(N,T,Z){const Ae=a.get(N);T!==void 0&&Tt(Ae.__webglFramebuffer,N,N.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),Z!==void 0&&Kt(N)}function On(N){const T=N.texture,Z=a.get(N),Ae=a.get(T);N.addEventListener("dispose",ne),Q(N);const pe=N.textures,Re=N.isWebGLCubeRenderTarget===!0,Pe=pe.length>1;if(Pe||(Ae.__webglTexture===void 0&&(Ae.__webglTexture=r.createTexture()),Ae.__version=T.version,u.memory.textures++),Re){Z.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(T.mipmaps.length>0){Z.__webglFramebuffer[ue]=[];for(let fe=0;fe<T.mipmaps.length;fe++)Z.__webglFramebuffer[ue][fe]=r.createFramebuffer()}else Z.__webglFramebuffer[ue]=r.createFramebuffer()}else{if(T.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ue=0;ue<T.mipmaps.length;ue++)Z.__webglFramebuffer[ue]=r.createFramebuffer()}else Z.__webglFramebuffer=r.createFramebuffer();if(Pe)for(let ue=0,fe=pe.length;ue<fe;ue++){const we=a.get(pe[ue]);we.__webglTexture===void 0&&(we.__webglTexture=r.createTexture(),u.memory.textures++)}if(N.samples>0&&Ce(N)===!1){Z.__webglMultisampledFramebuffer=r.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ue=0;ue<pe.length;ue++){const fe=pe[ue];Z.__webglColorRenderbuffer[ue]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,Z.__webglColorRenderbuffer[ue]);const we=l.convert(fe.format,fe.colorSpace),Ge=l.convert(fe.type),B=L(fe.internalFormat,we,Ge,fe.normalized,fe.colorSpace,N.isXRRenderTarget===!0),ce=kt(N);r.renderbufferStorageMultisample(r.RENDERBUFFER,ce,B,N.width,N.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ue,r.RENDERBUFFER,Z.__webglColorRenderbuffer[ue])}r.bindRenderbuffer(r.RENDERBUFFER,null),N.depthBuffer&&(Z.__webglDepthRenderbuffer=r.createRenderbuffer(),ln(Z.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Re){t.bindTexture(r.TEXTURE_CUBE_MAP,Ae.__webglTexture),_t(r.TEXTURE_CUBE_MAP,T);for(let ue=0;ue<6;ue++)if(T.mipmaps.length>0)for(let fe=0;fe<T.mipmaps.length;fe++)Tt(Z.__webglFramebuffer[ue][fe],N,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,fe);else Tt(Z.__webglFramebuffer[ue],N,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);F(T)?I(r.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Pe){for(let ue=0,fe=pe.length;ue<fe;ue++){const we=pe[ue],Ge=a.get(we);let B=r.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(B=N.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(B,Ge.__webglTexture),_t(B,we),Tt(Z.__webglFramebuffer,N,we,r.COLOR_ATTACHMENT0+ue,B,0),F(we)&&I(B)}t.unbindTexture()}else{let ue=r.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ue=N.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ue,Ae.__webglTexture),_t(ue,T),T.mipmaps.length>0)for(let fe=0;fe<T.mipmaps.length;fe++)Tt(Z.__webglFramebuffer[fe],N,T,r.COLOR_ATTACHMENT0,ue,fe);else Tt(Z.__webglFramebuffer,N,T,r.COLOR_ATTACHMENT0,ue,0);F(T)?I(ue):T.mipmaps.length>0&&r.texParameteri(ue,r.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&Kt(N)}function V(N){const T=N.textures;for(let Z=0,Ae=T.length;Z<Ae;Z++){const pe=T[Z];if(F(pe)&&pe.mipmapsAutoUpdate===!0){const Re=P(N),Pe=a.get(pe).__webglTexture;t.bindTexture(Re,Pe),I(Re),t.unbindTexture()}}}const Bn=[];function Gt(N){if(N.samples>0){if(Ce(N)===!1){const T=N.textures,Z=N.width,Ae=N.height;let pe=r.COLOR_BUFFER_BIT;const Re=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Pe=a.get(N),ue=T.length>1;if(ue)for(let we=0;we<T.length;we++)t.bindFramebuffer(r.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+we,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Pe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+we,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let we=0;we<T.length;we++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(pe|=r.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(pe|=r.STENCIL_BUFFER_BIT)),ue){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Pe.__webglColorRenderbuffer[we]);const Ge=a.get(T[we]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Ge,0)}r.blitFramebuffer(0,0,Z,Ae,0,0,Z,Ae,pe,r.NEAREST),h===!0&&(Bn.length=0,Bn.push(r.COLOR_ATTACHMENT0+we),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Bn.push(Re),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Bn))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ue)for(let we=0;we<T.length;we++){t.bindFramebuffer(r.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+we,r.RENDERBUFFER,Pe.__webglColorRenderbuffer[we]);const Ge=a.get(T[we]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Pe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+we,r.TEXTURE_2D,Ge,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&h){const T=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function kt(N){return Math.min(o.maxSamples,N.samples)}function Ce(N){const T=a.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function nn(N){const T=u.render.frame;v.get(N)!==T&&(v.set(N,T),N.update())}function nt(N,T){const Z=N.colorSpace,Ae=N.format,pe=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Z!==Ac&&Z!==Wr&&(Et.getTransfer(Z)===Ot?(Ae!==Yi||pe!==pi)&&ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Dt("WebGLTextures: Unsupported texture color space:",Z)),T}function ot(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(p.width=N.naturalWidth||N.width,p.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(p.width=N.displayWidth,p.height=N.displayHeight):(p.width=N.width,p.height=N.height),p}this.allocateTextureUnit=Oe,this.resetTextureUnits=C,this.getTextureUnits=j,this.setTextureUnits=he,this.setTexture2D=ve,this.setTexture2DArray=xe,this.setTexture3D=Ne,this.setTextureCube=me,this.rebindTextures=cn,this.setupRenderTarget=On,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Gt,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=Ce,this.dispose=oe}function _3(r,e){function t(a,o=Wr){let l;const u=Et.getTransfer(o);if(a===pi)return r.UNSIGNED_BYTE;if(a===ah)return r.UNSIGNED_SHORT_4_4_4_4;if(a===sh)return r.UNSIGNED_SHORT_5_5_5_1;if(a===ev)return r.UNSIGNED_INT_5_9_9_9_REV;if(a===tv)return r.UNSIGNED_INT_10F_11F_11F_REV;if(a===Zg)return r.BYTE;if(a===Jg)return r.SHORT;if(a===mo)return r.UNSIGNED_SHORT;if(a===rh)return r.INT;if(a===Qi)return r.UNSIGNED_INT;if(a===Ri)return r.FLOAT;if(a===Li)return r.HALF_FLOAT;if(a===nv)return r.ALPHA;if(a===iv)return r.RGB;if(a===Yi)return r.RGBA;if(a===_r)return r.DEPTH_COMPONENT;if(a===fr)return r.DEPTH_STENCIL;if(a===rv)return r.RED;if(a===oh)return r.RED_INTEGER;if(a===ga)return r.RG;if(a===lh)return r.RG_INTEGER;if(a===ch)return r.RGBA_INTEGER;if(a===uc||a===fc||a===dc||a===hc)if(u===Ot)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(a===uc)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===fc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===dc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===hc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(a===uc)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===fc)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===dc)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===hc)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===pd||a===md||a===gd||a===vd)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(a===pd)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===md)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===gd)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===vd)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===_d||a===xd||a===Ad||a===Sd||a===yd||a===_c||a===Md)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(a===_d||a===xd)return u===Ot?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(a===Ad)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC;if(a===Sd)return l.COMPRESSED_R11_EAC;if(a===yd)return l.COMPRESSED_SIGNED_R11_EAC;if(a===_c)return l.COMPRESSED_RG11_EAC;if(a===Md)return l.COMPRESSED_SIGNED_RG11_EAC}else return null;if(a===Ed||a===wd||a===Td||a===Rd||a===Cd||a===bd||a===Pd||a===Ld||a===Dd||a===Nd||a===Id||a===Ud||a===Fd||a===Od)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(a===Ed)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===wd)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===Td)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===Rd)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===Cd)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===bd)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===Pd)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===Ld)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===Dd)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===Nd)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===Id)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===Ud)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===Fd)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===Od)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===Bd||a===kd||a===zd)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(a===Bd)return u===Ot?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===kd)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===zd)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===Gd||a===Hd||a===xc||a===Vd)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(a===Gd)return l.COMPRESSED_RED_RGTC1_EXT;if(a===Hd)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===xc)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===Vd)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===cs?r.UNSIGNED_INT_24_8:r[a]!==void 0?r[a]:null}return{convert:t}}const x3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,A3=`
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

}`;class S3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const a=new vv(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,a=new ji({vertexShader:x3,fragmentShader:A3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xr(new fs(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class y3 extends _a{constructor(e,t){super();const a=this;let o=null,l=1,u=null,d="local-floor",h=1,p=null,v=null,x=null,_=null,y=null,M=null;const w=typeof XRWebGLBinding<"u",g=new S3,S={},b=t.getContextAttributes();let F=null,I=null;const P=[],L=[],A=new gt;let D=null,Q=null;const k=new Ti;k.viewport=new $t;const $=new Ti;$.viewport=new $t;const ne=[k,$],H=new PM;let se=null,oe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ve=P[J];return ve===void 0&&(ve=new Nf,P[J]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(J){let ve=P[J];return ve===void 0&&(ve=new Nf,P[J]=ve),ve.getGripSpace()},this.getHand=function(J){let ve=P[J];return ve===void 0&&(ve=new Nf,P[J]=ve),ve.getHandSpace()};function de(J){const ve=L.indexOf(J.inputSource);if(ve===-1)return;const xe=P[ve];xe!==void 0&&(xe.update(J.inputSource,J.frame,p||u),xe.dispatchEvent({type:J.type,data:J.inputSource}))}function q(){o.removeEventListener("select",de),o.removeEventListener("selectstart",de),o.removeEventListener("selectend",de),o.removeEventListener("squeeze",de),o.removeEventListener("squeezestart",de),o.removeEventListener("squeezeend",de),o.removeEventListener("end",q),o.removeEventListener("inputsourceschange",X);for(let J=0;J<P.length;J++){const ve=L[J];ve!==null&&(L[J]=null,P[J].disconnect(ve))}se=null,oe=null,g.reset();for(const J in S)delete S[J];if(e.setRenderTarget(F),y=null,_=null,x=null,o=null,I=null,Oe.stop(),a.isPresenting=!1,e.setPixelRatio(D),e.setSize(A.width,A.height,!1),Q!==null){const J=Q.camera;J.fov=Q.fov,J.zoom=Q.zoom,J.updateProjectionMatrix(),Q=null}a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){l=J,a.isPresenting===!0&&ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){d=J,a.isPresenting===!0&&ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||u},this.setReferenceSpace=function(J){p=J},this.getBaseLayer=function(){return _!==null?_:y},this.getBinding=function(){return x===null&&w&&(x=new XRWebGLBinding(o,t)),x},this.getFrame=function(){return M},this.getSession=function(){return o},this.setSession=async function(J){if(o=J,o!==null){if(F=e.getRenderTarget(),o.addEventListener("select",de),o.addEventListener("selectstart",de),o.addEventListener("selectend",de),o.addEventListener("squeeze",de),o.addEventListener("squeezestart",de),o.addEventListener("squeezeend",de),o.addEventListener("end",q),o.addEventListener("inputsourceschange",X),b.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(A),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Ne=null,me=null;b.depth&&(me=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=b.stencil?fr:_r,Ne=b.stencil?cs:Qi);const Ke={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:l};x=this.getBinding(),_=x.createProjectionLayer(Ke),o.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),I=new bi(_.textureWidth,_.textureHeight,{format:Yi,type:pi,depthTexture:new us(_.textureWidth,_.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}else{const xe={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:l};y=new XRWebGLLayer(o,t,xe),o.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),I=new bi(y.framebufferWidth,y.framebufferHeight,{format:Yi,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1,storeMultisampledDepthBuffer:y.ignoreDepthValues===!1,storeMultisampledStencilBuffer:y.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(h),p=null,u=await o.requestReferenceSpace(d),Oe.setContext(o),Oe.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(J){for(let ve=0;ve<J.removed.length;ve++){const xe=J.removed[ve],Ne=L.indexOf(xe);Ne>=0&&(L[Ne]=null,P[Ne].disconnect(xe))}for(let ve=0;ve<J.added.length;ve++){const xe=J.added[ve];let Ne=L.indexOf(xe);if(Ne===-1){for(let Ke=0;Ke<P.length;Ke++)if(Ke>=L.length){L.push(xe),Ne=Ke;break}else if(L[Ke]===null){L[Ke]=xe,Ne=Ke;break}if(Ne===-1)break}const me=P[Ne];me&&me.connect(xe)}}function Y(J,ve){ve===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ve.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(o===null)return;let ve=J.near,xe=J.far;g.texture!==null&&(g.depthNear>0&&(ve=g.depthNear),g.depthFar>0&&(xe=g.depthFar)),H.near=$.near=k.near=ve,H.far=$.far=k.far=xe,(se!==H.near||oe!==H.far)&&(o.updateRenderState({depthNear:H.near,depthFar:H.far}),se=H.near,oe=H.far),H.layers.mask=J.layers.mask|6,k.layers.mask=H.layers.mask&-5,$.layers.mask=H.layers.mask&-3;const Ne=J.parent,me=H.cameras;Y(H,Ne);for(let Ke=0;Ke<me.length;Ke++)Y(me[Ke],Ne);H.projectionMatrix.copy(k.projectionMatrix),H.projectionMatrixInverse.copy(k.projectionMatrixInverse),Q===null&&J.isPerspectiveCamera&&(Q={camera:J,fov:J.fov,zoom:J.zoom}),C(J,H,Ne)};function C(J,ve,xe){xe===null?J.matrix.copy(ve.matrixWorld):(J.matrix.copy(xe.matrixWorld),J.matrix.invert(),J.matrix.multiply(ve.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ve.projectionMatrix),J.projectionMatrixInverse.copy(ve.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Wd*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(_===null&&y===null))return h},this.setFoveation=function(J){h=J,_!==null&&(_.fixedFoveation=J),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(H)},this.getCameraTexture=function(J){return S[J]};let j=null;function he(J,ve){if(v=ve.getViewerPose(p||u),M=ve,v!==null){const xe=v.views;y!==null&&(e.setRenderTargetFramebuffer(I,y.framebuffer),e.setRenderTarget(I));let Ne=!1;xe.length!==H.cameras.length&&(H.cameras.length=0,Ne=!0);for(let tt=0;tt<xe.length;tt++){const _t=xe[tt];let Ie=null;if(y!==null)Ie=y.getViewport(_t);else{const Bt=x.getViewSubImage(_,_t);Ie=Bt.viewport,tt===0&&(e.setRenderTargetTextures(I,Bt.colorTexture,Bt.depthStencilTexture),e.setRenderTarget(I))}let He=ne[tt];He===void 0&&(He=new Ti,He.layers.enable(tt),He.viewport=new $t,ne[tt]=He),He.matrix.fromArray(_t.transform.matrix),He.matrix.decompose(He.position,He.quaternion,He.scale),He.projectionMatrix.fromArray(_t.projectionMatrix),He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),tt===0&&(H.matrix.copy(He.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Ne===!0&&H.cameras.push(He)}const me=o.enabledFeatures;if(me&&me.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&w){x=a.getBinding();const tt=x.getDepthInformation(xe[0]);tt&&tt.isValid&&tt.texture&&g.init(tt,o.renderState)}if(me&&me.includes("camera-access")&&w){e.state.unbindTexture(),x=a.getBinding();for(let tt=0;tt<xe.length;tt++){const _t=xe[tt].camera;if(_t){let Ie=S[_t];Ie||(Ie=new vv,S[_t]=Ie);const He=x.getCameraImage(_t);Ie.sourceTexture=He}}}}for(let xe=0;xe<P.length;xe++){const Ne=L[xe],me=P[xe];Ne!==null&&me!==void 0&&me.update(Ne,ve,p||u)}j&&j(J,ve),ve.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:ve}),M=null}const Oe=new Sv;Oe.setAnimationLoop(he),this.setAnimationLoop=function(J){j=J},this.dispose=function(){}}}const M3=new en,Dv=new dt;Dv.set(-1,0,0,0,1,0,0,0,1);function E3(r,e){function t(g,S){g.matrixAutoUpdate===!0&&g.updateMatrix(),S.value.copy(g.matrix)}function a(g,S){S.color.getRGB(g.fogColor.value,_v(r)),S.isFog?(g.fogNear.value=S.near,g.fogFar.value=S.far):S.isFogExp2&&(g.fogDensity.value=S.density)}function o(g,S,b,F,I){S.isNodeMaterial?S.uniformsNeedUpdate=!1:S.isMeshBasicMaterial?l(g,S):S.isMeshLambertMaterial?(l(g,S),S.envMap&&(g.envMapIntensity.value=S.envMapIntensity)):S.isMeshToonMaterial?(l(g,S),x(g,S)):S.isMeshPhongMaterial?(l(g,S),v(g,S),S.envMap&&(g.envMapIntensity.value=S.envMapIntensity)):S.isMeshStandardMaterial?(l(g,S),_(g,S),S.isMeshPhysicalMaterial&&y(g,S,I)):S.isMeshMatcapMaterial?(l(g,S),M(g,S)):S.isMeshDepthMaterial?l(g,S):S.isMeshDistanceMaterial?(l(g,S),w(g,S)):S.isMeshNormalMaterial?l(g,S):S.isLineBasicMaterial?(u(g,S),S.isLineDashedMaterial&&d(g,S)):S.isPointsMaterial?h(g,S,b,F):S.isSpriteMaterial?p(g,S):S.isShadowMaterial?(g.color.value.copy(S.color),g.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function l(g,S){g.opacity.value=S.opacity,S.color&&g.diffuse.value.copy(S.color),S.emissive&&g.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(g.map.value=S.map,t(S.map,g.mapTransform)),S.alphaMap&&(g.alphaMap.value=S.alphaMap,t(S.alphaMap,g.alphaMapTransform)),S.bumpMap&&(g.bumpMap.value=S.bumpMap,t(S.bumpMap,g.bumpMapTransform),g.bumpScale.value=S.bumpScale,S.side===Kn&&(g.bumpScale.value*=-1)),S.normalMap&&(g.normalMap.value=S.normalMap,t(S.normalMap,g.normalMapTransform),g.normalScale.value.copy(S.normalScale),S.side===Kn&&g.normalScale.value.negate()),S.displacementMap&&(g.displacementMap.value=S.displacementMap,t(S.displacementMap,g.displacementMapTransform),g.displacementScale.value=S.displacementScale,g.displacementBias.value=S.displacementBias),S.emissiveMap&&(g.emissiveMap.value=S.emissiveMap,t(S.emissiveMap,g.emissiveMapTransform)),S.specularMap&&(g.specularMap.value=S.specularMap,t(S.specularMap,g.specularMapTransform)),S.alphaTest>0&&(g.alphaTest.value=S.alphaTest);const b=e.get(S),F=b.envMap,I=b.envMapRotation;F&&(g.envMap.value=F,g.envMapRotation.value.setFromMatrix4(M3.makeRotationFromEuler(I)).transpose(),F.isCubeTexture&&F.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Dv),g.reflectivity.value=S.reflectivity,g.ior.value=S.ior,g.refractionRatio.value=S.refractionRatio),S.lightMap&&(g.lightMap.value=S.lightMap,g.lightMapIntensity.value=S.lightMapIntensity,t(S.lightMap,g.lightMapTransform)),S.aoMap&&(g.aoMap.value=S.aoMap,g.aoMapIntensity.value=S.aoMapIntensity,t(S.aoMap,g.aoMapTransform))}function u(g,S){g.diffuse.value.copy(S.color),g.opacity.value=S.opacity,S.map&&(g.map.value=S.map,t(S.map,g.mapTransform))}function d(g,S){g.dashSize.value=S.dashSize,g.totalSize.value=S.dashSize+S.gapSize,g.scale.value=S.scale}function h(g,S,b,F){g.diffuse.value.copy(S.color),g.opacity.value=S.opacity,g.size.value=S.size*b,g.scale.value=F*.5,S.map&&(g.map.value=S.map,t(S.map,g.uvTransform)),S.alphaMap&&(g.alphaMap.value=S.alphaMap,t(S.alphaMap,g.alphaMapTransform)),S.alphaTest>0&&(g.alphaTest.value=S.alphaTest)}function p(g,S){g.diffuse.value.copy(S.color),g.opacity.value=S.opacity,g.rotation.value=S.rotation,S.map&&(g.map.value=S.map,t(S.map,g.mapTransform)),S.alphaMap&&(g.alphaMap.value=S.alphaMap,t(S.alphaMap,g.alphaMapTransform)),S.alphaTest>0&&(g.alphaTest.value=S.alphaTest)}function v(g,S){g.specular.value.copy(S.specular),g.shininess.value=Math.max(S.shininess,1e-4)}function x(g,S){S.gradientMap&&(g.gradientMap.value=S.gradientMap)}function _(g,S){g.metalness.value=S.metalness,S.metalnessMap&&(g.metalnessMap.value=S.metalnessMap,t(S.metalnessMap,g.metalnessMapTransform)),g.roughness.value=S.roughness,S.roughnessMap&&(g.roughnessMap.value=S.roughnessMap,t(S.roughnessMap,g.roughnessMapTransform)),S.envMap&&(g.envMapIntensity.value=S.envMapIntensity)}function y(g,S,b){g.ior.value=S.ior,S.diffuseRoughness>0&&(g.diffuseRoughness.value=S.diffuseRoughness,S.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=S.diffuseRoughnessMap,t(S.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),S.sheen>0&&(g.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),g.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(g.sheenColorMap.value=S.sheenColorMap,t(S.sheenColorMap,g.sheenColorMapTransform)),S.sheenRoughnessMap&&(g.sheenRoughnessMap.value=S.sheenRoughnessMap,t(S.sheenRoughnessMap,g.sheenRoughnessMapTransform))),S.clearcoat>0&&(g.clearcoat.value=S.clearcoat,g.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(g.clearcoatMap.value=S.clearcoatMap,t(S.clearcoatMap,g.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,t(S.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(g.clearcoatNormalMap.value=S.clearcoatNormalMap,t(S.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===Kn&&g.clearcoatNormalScale.value.negate())),S.dispersion>0&&(g.dispersion.value=S.dispersion),S.retroreflectivity>0&&(g.retroreflectivity.value=S.retroreflectivity),S.iridescence>0&&(g.iridescence.value=S.iridescence,g.iridescenceIOR.value=S.iridescenceIOR,g.iridescenceThicknessMinimum.value=S.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=S.iridescenceThicknessMaximum,S.iridescenceMap&&(g.iridescenceMap.value=S.iridescenceMap,t(S.iridescenceMap,g.iridescenceMapTransform)),S.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=S.iridescenceThicknessMap,t(S.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),S.transmission>0&&(g.transmission.value=S.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),S.transmissionMap&&(g.transmissionMap.value=S.transmissionMap,t(S.transmissionMap,g.transmissionMapTransform)),g.thickness.value=S.thickness,S.thicknessMap&&(g.thicknessMap.value=S.thicknessMap,t(S.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=S.attenuationDistance,g.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(g.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(g.anisotropyMap.value=S.anisotropyMap,t(S.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=S.specularIntensity,g.specularColor.value.copy(S.specularColor),S.specularColorMap&&(g.specularColorMap.value=S.specularColorMap,t(S.specularColorMap,g.specularColorMapTransform)),S.specularIntensityMap&&(g.specularIntensityMap.value=S.specularIntensityMap,t(S.specularIntensityMap,g.specularIntensityMapTransform))}function M(g,S){S.matcap&&(g.matcap.value=S.matcap)}function w(g,S){const b=e.get(S).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:o}}function w3(r,e,t,a){let o={},l={};function u(b,F){const I=F.program;a.uniformBlockBinding(b,I,o[b.id])}function d(b,F){let I=o[b.id];I===void 0&&(M(b),I=h(b),o[b.id]=I,b.addEventListener("dispose",g));const P=F.program;a.updateUBOMapping(b,P);const L=e.render.frame;l[b.id]!==L&&(p(b),l[b.id]=L)}function h(b){const F=r.createBuffer(),I=b.__size,P=b.usage;return r.bindBuffer(r.UNIFORM_BUFFER,F),r.bufferData(r.UNIFORM_BUFFER,I,P),r.bindBuffer(r.UNIFORM_BUFFER,null),F}function p(b){const F=o[b.id],I=b.uniforms,P=b.__cache;r.bindBuffer(r.UNIFORM_BUFFER,F);for(let L=0,A=I.length;L<A;L++){const D=I[L];if(Array.isArray(D))for(let Q=0,k=D.length;Q<k;Q++)v(D[Q],L,Q,P);else v(D,L,0,P)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function v(b,F,I,P){if(_(b,F,I,P)===!0){const L=b.__offset,A=b.value;if(Array.isArray(A)){let D=0;for(let Q=0;Q<A.length;Q++){const k=A[Q],$=w(k,!0);x(k,b.__data,D),D+=$.storage/Float32Array.BYTES_PER_ELEMENT}}else x(A,b.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,L,b.__data)}}function x(b,F,I){typeof b=="number"||typeof b=="boolean"?F[I]=b:b.isMatrix3?(F[I]=b.elements[0],F[I+1]=b.elements[1],F[I+2]=b.elements[2],F[I+3]=0,F[I+4]=b.elements[3],F[I+5]=b.elements[4],F[I+6]=b.elements[5],F[I+7]=0,F[I+8]=b.elements[6],F[I+9]=b.elements[7],F[I+10]=b.elements[8],F[I+11]=0):ArrayBuffer.isView(b)?F.set(b.subarray(0,F.length-I),I):b.toArray(F,I)}function _(b,F,I,P){const L=b.value,A=F+"_"+I;if(Array.isArray(L)){P[A]===void 0&&(P[A]=[]);const D=P[A];let Q=!1;for(let k=0;k<L.length;k++)y(L[k],D,k)===!0&&(Q=!0);return Q}return y(L,P,A)}function y(b,F,I){if(F[I]===void 0)return typeof b=="number"||typeof b=="boolean"?F[I]=b:ArrayBuffer.isView(b)?F[I]=b.slice():F[I]=b.clone(),!0;{const P=F[I];if(typeof b=="number"||typeof b=="boolean"){if(P!==b)return F[I]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(P.equals(b)===!1)return P.copy(b),!0}}return!1}function M(b){const F=b.uniforms;let I=0;const P=16;for(let A=0,D=F.length;A<D;A++){const Q=Array.isArray(F[A])?F[A]:[F[A]];for(let k=0,$=Q.length;k<$;k++){const ne=Q[k],H=Array.isArray(ne.value)?ne.value:[ne.value],se=Array.isArray(F[A])||Array.isArray(ne.value);let oe=I;for(let q=0,X=H.length;q<X;q++){const Y=H[q],C=w(Y,se),j=I%P,he=j%C.boundary,Oe=j+he;I+=he,Oe!==0&&P-Oe<C.storage&&(I+=P-Oe),q===0&&(oe=I),I+=C.storage}const de=ne.type==="int"?Int32Array:ne.type==="uint"?Uint32Array:Float32Array;ne.__data=new de((I-oe)/Float32Array.BYTES_PER_ELEMENT),ne.__offset=oe}}const L=I%P;return L>0&&(I+=P-L),b.__size=I,b.__cache={},this}function w(b,F){const I={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(I.boundary=4,I.storage=4):b.isVector2?(I.boundary=8,I.storage=8):b.isVector3||b.isColor?(I.boundary=16,I.storage=12):b.isVector4?(I.boundary=16,I.storage=16):b.isMatrix3?(I.boundary=16,I.storage=48):b.isMatrix4?(I.boundary=16,I.storage=64):b.isTexture?ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(I.boundary=16,I.storage=b.byteLength):ut("WebGLRenderer: Unsupported uniform value type.",b),F===!0&&(I.boundary=16,I.storage=Math.ceil(I.storage/16)*16),I}function g(b){const F=b.target;F.removeEventListener("dispose",g),r.deleteBuffer(o[F.id]),delete o[F.id],delete l[F.id]}function S(){for(const b in o)r.deleteBuffer(o[b]);o={},l={}}return{bind:u,update:d,dispose:S}}const T3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Hi=null;function R3(){return Hi===null&&(Hi=new vM(T3,16,16,ga,Li),Hi.name="DFG_LUT",Hi.minFilter=$n,Hi.magFilter=$n,Hi.wrapS=dr,Hi.wrapT=dr,Hi.generateMipmaps=!1,Hi.needsUpdate=!0),Hi}class C3{constructor(e={}){const{canvas:t=Vy(),context:a=null,depth:o=!0,stencil:l=!1,alpha:u=!1,antialias:d=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:p=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:x=!1,reversedDepthBuffer:_=!1,outputBufferType:y=pi}=e;this.isWebGLRenderer=!0;let M;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=a.getContextAttributes().alpha}else M=u;const w=y,g=new Set([ch,lh,oh]),S=new Set([pi,Qi,mo,cs,ah,sh]),b=new Uint32Array(4),F=new Int32Array(4),I={textures:[],min:[],max:[],resolution:[],intensity:[]};let P=null,L=null;const A=[],D=[];let Q=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const k=this;let $=!1,ne=null,H=null,se=null,oe=null;this._outputColorSpace=hi;let de=0,q=0,X=null,Y=-1,C=null;const j=new $t,he=new $t;let Oe=null;const J=new Nt(0);let ve=0,xe=t.width,Ne=t.height,me=1,Ke=null,Wt=null;const tt=new $t(0,0,xe,Ne),_t=new $t(0,0,xe,Ne);let Ie=!1;const He=new Ec,Bt=new dh;let yt=!1,tn=!1;const Tt=new en,ln=new ae,Mt=new $t,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let cn=!1;function On(){return X===null?me:1}let V=a;function Bn(R,z){return t.getContext(R,z)}let Gt,kt,Ce,nn,nt,ot,N,T,Z,Ae,pe,Re,Pe,ue,fe,we,Ge,B,ce,_e,Ee,Ue,Fe;try{const R={alpha:!0,depth:o,stencil:l,antialias:d,premultipliedAlpha:h,preserveDrawingBuffer:p,powerPreference:v,failIfMajorPerformanceCaveat:x};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ih}`),t.addEventListener("webglcontextlost",ft,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",Be,!1),V===null){const z="webgl2";if(V=Bn(z,R),V===null)throw Bn(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}rt()}catch(R){throw t.removeEventListener("webglcontextlost",ft,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),Dt("WebGLRenderer: "+R.message),R}function rt(){Gt=new Lw(V),Gt.init(),Ee=new _3(V,Gt),kt=new Aw(V,Gt,e,Ee),Ce=new g3(V,Gt),kt.reversedDepthBuffer&&_&&Ce.buffers.depth.setReversed(!0),H=V.createFramebuffer(),se=V.createFramebuffer(),oe=V.createFramebuffer(),nn=new Iw(V),nt=new n3,ot=new v3(V,Gt,Ce,nt,kt,Ee,nn),N=new Pw(k),T=new DM(V),Ue=new _w(V,T),Z=new Dw(V,T,nn,Ue),Ae=new Fw(V,Z,T,Ue,nn),B=new Uw(V,kt,ot),fe=new Sw(nt),pe=new t3(k,N,Gt,kt,Ue,fe),Re=new E3(k,nt),Pe=new r3,ue=new u3(Gt),Ge=new vw(k,N,Ce,Ae,M,h),we=new m3(k,Ae,kt),Fe=new w3(V,nn,kt,Ce),ce=new xw(V,Gt,nn),_e=new Nw(V,Gt,nn),nn.programs=pe.programs,k.capabilities=kt,k.extensions=Gt,k.properties=nt,k.renderLists=Pe,k.shadowMap=we,k.state=Ce,k.info=nn}w!==pi&&(Q=new Bw(w,t.width,t.height,d,o,l));const ge=new y3(k,V);this.xr=ge,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const R=Gt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Gt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(R){R===void 0||R===me||(me=R,this.setSize(xe,Ne,!1))},this.getSize=function(R){return R.set(xe,Ne)},this.setSize=function(R,z,ie=!0){if(ge.isPresenting){ut("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=R,Ne=z,t.width=Math.floor(R*me),t.height=Math.floor(z*me),ie===!0&&(t.style.width=R+"px",t.style.height=z+"px"),Q!==null&&Q.setSize(t.width,t.height),this.setViewport(0,0,R,z)},this.getDrawingBufferSize=function(R){return R.set(xe*me,Ne*me).floor()},this.setDrawingBufferSize=function(R,z,ie){xe=R,Ne=z,me=ie,t.width=Math.floor(R*ie),t.height=Math.floor(z*ie),Q!==null&&Q.setSize(t.width,t.height),this.setViewport(0,0,R,z)},this.setEffects=function(R){if(w===pi){Dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let z=0;z<R.length;z++)if(R[z].isOutputPass===!0){ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Q.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(j)},this.getViewport=function(R){return R.copy(tt)},this.setViewport=function(R,z,ie,ee){R.isVector4?tt.set(R.x,R.y,R.z,R.w):tt.set(R,z,ie,ee),Ce.viewport(j.copy(tt).multiplyScalar(On()).round())},this.getScissor=function(R){return R.copy(_t)},this.setScissor=function(R,z,ie,ee){R.isVector4?_t.set(R.x,R.y,R.z,R.w):_t.set(R,z,ie,ee),Ce.scissor(he.copy(_t).multiplyScalar(On()).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(R){Ce.setScissorTest(Ie=R)},this.setOpaqueSort=function(R){Ke=R},this.setTransparentSort=function(R){Wt=R},this.getClearColor=function(R){return R.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor(...arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha(...arguments)},this.clear=function(R=!0,z=!0,ie=!0){let ee=0;if(R){let K=!1;if(X!==null){const Le=X.texture.format;K=g.has(Le)}if(K){const Le=X.texture.type,Ye=S.has(Le),De=Ge.getClearColor(),ke=Ge.getClearAlpha(),et=De.r,it=De.g,ht=De.b;Ye?(b[0]=et,b[1]=it,b[2]=ht,b[3]=ke,V.clearBufferuiv(V.COLOR,0,b)):(F[0]=et,F[1]=it,F[2]=ht,F[3]=ke,V.clearBufferiv(V.COLOR,0,F))}else ee|=V.COLOR_BUFFER_BIT}z&&(ee|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(ee|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&V.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),ne=R},this.dispose=function(){t.removeEventListener("webglcontextlost",ft,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),Q!==null&&Q.dispose(),Ge.dispose(),Pe.dispose(),ue.dispose(),ot.dispose(),nt.dispose(),N.dispose(),Ae.dispose(),Z.dispose(),Ue.dispose(),Fe.dispose(),pe.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",So),ge.removeEventListener("sessionend",Di),Ni.stop()};function ft(R){R.preventDefault(),A0("WebGLRenderer: Context Lost."),$=!0}function Xe(){A0("WebGLRenderer: Context Restored."),$=!1;const R=nn.autoReset,z=we.enabled,ie=we.autoUpdate,ee=we.needsUpdate,K=we.type;rt(),nn.autoReset=R,we.enabled=z,we.autoUpdate=ie,we.needsUpdate=ee,we.type=K}function Be(R){Dt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ct(R){const z=R.target;z.removeEventListener("dispose",ct),Xt(z)}function Xt(R){Cn(R),nt.remove(R)}function Cn(R){const z=nt.get(R).programs;z!==void 0&&(z.forEach(function(ie){pe.releaseProgram(ie)}),(R.isShaderMaterial||R.isNodeMaterial)&&pe.releaseShaderCache(R))}this.renderBufferDirect=function(R,z,ie,ee,K,Le){z===null&&(z=Kt);const Ye=K.isMesh&&K.matrixWorld.determinantAffine()<0,De=Ss(R,z,ie,ee,K);Ce.setMaterial(ee,Ye);let ke=ie.index,et=1;if(ee.wireframe===!0){if(ke=Z.getWireframeAttribute(ie),ke===void 0)return;et=2}const it=ie.drawRange,ht=ie.attributes.position;let Qe=it.start*et,pt=(it.start+it.count)*et;Le!==null&&(Qe=Math.max(Qe,Le.start*et),pt=Math.min(pt,(Le.start+Le.count)*et)),ke!==null?(Qe=Math.max(Qe,0),pt=Math.min(pt,ke.count)):ht!=null&&(Qe=Math.max(Qe,0),pt=Math.min(pt,ht.count));const Ht=pt-Qe;if(Ht<0||Ht===1/0)return;Ue.setup(K,ee,De,ie,ke);let Ft,bt=ce;if(ke!==null&&(Ft=T.get(ke),bt=_e,bt.setIndex(Ft)),K.isMesh)ee.wireframe===!0?(Ce.setLineWidth(ee.wireframeLinewidth*On()),bt.setMode(V.LINES)):bt.setMode(V.TRIANGLES);else if(K.isLine){let rn=ee.linewidth;rn===void 0&&(rn=1),Ce.setLineWidth(rn*On()),K.isLineSegments?bt.setMode(V.LINES):K.isLineLoop?bt.setMode(V.LINE_LOOP):bt.setMode(V.LINE_STRIP)}else K.isPoints?bt.setMode(V.POINTS):K.isSprite&&bt.setMode(V.TRIANGLES);if(K.isBatchedMesh)if(Gt.get("WEBGL_multi_draw"))bt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const rn=K._multiDrawStarts,qe=K._multiDrawCounts,pn=K._multiDrawCount,Ze=ke?T.get(ke).bytesPerElement:1,Ii=nt.get(ee).currentProgram.getUniforms();for(let mn=0;mn<pn;mn++)Ii.setValue(V,"_gl_DrawID",mn),bt.render(rn[mn]/Ze,qe[mn])}else if(K.isInstancedMesh)bt.renderInstances(Qe,Ht,K.count);else if(ie.isInstancedBufferGeometry){const rn=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,qe=Math.min(ie.instanceCount,rn);bt.renderInstances(Qe,Ht,qe)}else bt.render(Qe,Ht)};function xa(R,z,ie,ee){ne!==null&&R.isNodeMaterial&&ne.setObject(ee,R),yt===!0&&fe.setState(R,ie,!1),R.transparent===!0&&R.side===ur&&R.forceSinglePass===!1?(R.side=Kn,R.needsUpdate=!0,Qr(R,z,ee),R.side=pa,R.needsUpdate=!0,Qr(R,z,ee),R.side=ur):Qr(R,z,ee)}this.compile=function(R,z,ie=null){ie===null&&(ie=R),ne!==null&&ne.renderStart(R,z,ie),L=ue.get(ie),L.init(z),D.push(L),ie.traverseVisible(function(K){K.isLight&&K.layers.test(z.layers)&&(L.pushLight(K),K.castShadow&&L.pushShadow(K))}),R!==ie&&R.traverseVisible(function(K){K.isLight&&K.layers.test(z.layers)&&(L.pushLight(K),K.castShadow&&L.pushShadow(K))}),L.setupLights(),ne!==null&&ne.updateLights(L.state.lightsArray),tn=this.localClippingEnabled,yt=fe.init(this.clippingPlanes,tn),yt===!0&&fe.setGlobalState(this.clippingPlanes,z),ne!==null&&we.render(L.state.shadowsArray,ie,z);const ee=new Set;return R.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Le=K.material;if(Le)if(Array.isArray(Le))for(let Ye=0;Ye<Le.length;Ye++){const De=Le[Ye];xa(De,ie,z,K),ee.add(De)}else xa(Le,ie,z,K),ee.add(Le)}),L=D.pop(),ne!==null&&ne.renderEnd(),ee},this.compileAsync=function(R,z,ie=null){const ee=this.compile(R,z,ie);return new Promise(K=>{function Le(){if(ee.forEach(function(Ye){const ke=nt.get(Ye).currentProgram;(ke===void 0||ke.isReady())&&ee.delete(Ye)}),ee.size===0){K(R);return}setTimeout(Le,10)}Gt.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let vs=null;function Uc(R){vs&&vs(R)}function So(){Ni.stop()}function Di(){Ni.start()}const Ni=new Sv;Ni.setAnimationLoop(Uc),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(R){vs=R,ge.setAnimationLoop(R),R===null?Ni.stop():Ni.start()},ge.addEventListener("sessionstart",So),ge.addEventListener("sessionend",Di),this.render=function(R,z){if(z!==void 0&&z.isCamera!==!0){Dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if($===!0)return;ne!==null&&ne.renderStart(R,z);const ie=ge.enabled===!0&&ge.isPresenting===!0,ee=Q!==null&&(X===null||ie)&&Q.begin(k,X);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(Q===null||Q.isCompositing()===!1)&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(z),z=ge.getCamera()),R.isScene===!0&&R.onBeforeRender(k,R,z,X),L=ue.get(R,D.length),L.init(z),L.state.textureUnits=ot.getTextureUnits(),D.push(L),Tt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Bt.setFromArrayCamera(z):He.setFromProjectionMatrix(Tt,Ci,z.reversedDepth),tn=this.localClippingEnabled,yt=fe.init(this.clippingPlanes,tn),P=Pe.get(R,A.length),P.init(),A.push(P),this.info.render.frame++,ge.enabled===!0&&ge.isPresenting===!0){const Ye=k.xr.getDepthSensingMesh();Ye!==null&&Aa(Ye,z,-1/0,k.sortObjects)}Aa(R,z,0,k.sortObjects),P.finish(),ne!==null&&ne.updateLights(L.state.lightsArray),k.sortObjects===!0&&P.sort(Ke,Wt),cn=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,cn&&Ge.addToRenderList(P,R),this.info.autoReset===!0&&this.info.reset(),yt===!0&&fe.beginShadows();const K=L.state.shadowsArray;if(we.render(K,R,z),yt===!0&&fe.endShadows(),(ee&&Q.hasRenderPass())===!1){const Ye=P.opaque,De=P.transmissive;if(L.setupLights(),z.isArrayCamera){const ke=z.cameras;if(De.length>0)for(let et=0,it=ke.length;et<it;et++){const ht=ke[et];_s(Ye,De,R,ht)}cn&&Ge.render(R);for(let et=0,it=ke.length;et<it;et++){const ht=ke[et];yo(P,R,ht,ht.viewport)}}else De.length>0&&_s(Ye,De,R,z),cn&&Ge.render(R),yo(P,R,z)}X!==null&&q===0&&(ot.updateMultisampleRenderTarget(X),ot.updateRenderTargetMipmap(X)),ee&&Q.end(k),R.isScene===!0&&R.onAfterRender(k,R,z),Ue.resetDefaultState(),Y=-1,C=null,D.pop(),D.length>0?(L=D[D.length-1],ot.setTextureUnits(L.state.textureUnits),yt===!0&&fe.setGlobalState(k.clippingPlanes,L.state.camera)):L=null,A.pop(),A.length>0?P=A[A.length-1]:P=null,ne!==null&&ne.renderEnd()};function Aa(R,z,ie,ee){if(R.visible===!1)return;if(R.layers.test(z.layers)){if(R.isGroup)ie=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(z);else if(R.isLight)L.pushLight(R),R.castShadow&&L.pushShadow(R);else if(R.isSprite){const Ye=z.isArrayCamera?Bt:He;if(!R.frustumCulled||R.intersectsFrustum(Ye)){ee&&Mt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Tt);const De=Ae.update(R),ke=R.material;ke.visible&&P.push(R,De,ke,ie,Mt.z,null,z)}}else if(R.isMesh||R.isLine||R.isPoints){const Ye=z.isArrayCamera?Bt:He;if(!R.frustumCulled||R.intersectsFrustum(Ye)){const De=Ae.update(R),ke=R.material;if(ee&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Mt.copy(R.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),Mt.copy(De.boundingSphere.center)),Mt.applyMatrix4(R.matrixWorld).applyMatrix4(Tt)),Array.isArray(ke)){const et=De.groups;for(let it=0,ht=et.length;it<ht;it++){const Qe=et[it],pt=ke[Qe.materialIndex];pt&&pt.visible&&P.push(R,De,pt,ie,Mt.z,Qe,z)}}else ke.visible&&P.push(R,De,ke,ie,Mt.z,null,z)}}}const Le=R.children;for(let Ye=0,De=Le.length;Ye<De;Ye++)Aa(Le[Ye],z,ie,ee)}function yo(R,z,ie,ee){const{opaque:K,transmissive:Le,transparent:Ye}=R;L.setupLightsView(ie),yt===!0&&fe.setGlobalState(k.clippingPlanes,ie),ee&&Ce.viewport(j.copy(ee)),K.length>0&&jr(K,z,ie),Le.length>0&&jr(Le,z,ie),Ye.length>0&&jr(Ye,z,ie),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function _s(R,z,ie,ee){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[ee.id]===void 0){const Qe=Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[ee.id]=new bi(1,1,{generateMipmaps:!0,type:Qe?Li:pi,minFilter:ls,samples:Math.max(4,kt.samples),stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Et.workingColorSpace})}const Le=L.state.transmissionRenderTarget[ee.id],Ye=ee.viewport||j;Le.setSize(Ye.z*k.transmissionResolutionScale,Ye.w*k.transmissionResolutionScale);const De=k.getRenderTarget(),ke=k.getActiveCubeFace(),et=k.getActiveMipmapLevel();k.setRenderTarget(Le),k.getClearColor(J),ve=k.getClearAlpha(),ve<1&&k.setClearColor(16777215,.5),k.clear(),cn&&Ge.render(ie);const it=k.toneMapping;k.toneMapping=pr;const ht=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),L.setupLightsView(ee),yt===!0&&fe.setGlobalState(k.clippingPlanes,ee),jr(R,ie,ee),ot.updateMultisampleRenderTarget(Le),ot.updateRenderTargetMipmap(Le),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let pt=0,Ht=z.length;pt<Ht;pt++){const Ft=z[pt],{object:bt,geometry:rn,material:qe,group:pn}=Ft;if(qe.side===ur&&bt.layers.test(ee.layers)){const Ze=qe.side;qe.side=Kn,qe.needsUpdate=!0,xs(bt,ie,ee,rn,qe,pn),qe.side=Ze,qe.needsUpdate=!0,Qe=!0}}Qe===!0&&(ot.updateMultisampleRenderTarget(Le),ot.updateRenderTargetMipmap(Le))}k.setRenderTarget(De,ke,et),k.setClearColor(J,ve),ht!==void 0&&(ee.viewport=ht),k.toneMapping=it}function jr(R,z,ie){const ee=z.isScene===!0?z.overrideMaterial:null;for(let K=0,Le=R.length;K<Le;K++){const Ye=R[K],{object:De,geometry:ke,group:et}=Ye;let it=Ye.material;it.allowOverride===!0&&ee!==null&&(it=ee),De.layers.test(ie.layers)&&xs(De,z,ie,ke,it,et)}}function xs(R,z,ie,ee,K,Le){ne!==null&&K.isNodeMaterial&&ne.setObject(R,K),R.onBeforeRender(k,z,ie,ee,K,Le),R.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),K.onBeforeRender(k,z,ie,ee,R,Le),K.transparent===!0&&K.side===ur&&K.forceSinglePass===!1?(K.side=Kn,K.needsUpdate=!0,k.renderBufferDirect(ie,z,ee,K,R,Le),K.side=pa,K.needsUpdate=!0,k.renderBufferDirect(ie,z,ee,K,R,Le),K.side=ur):k.renderBufferDirect(ie,z,ee,K,R,Le),R.onAfterRender(k,z,ie,ee,K,Le)}function As(R){let z=0;for(const ie of R)ie.texture!==null&&z++;return z}function Qr(R,z,ie){z.isScene!==!0&&(z=Kt);const ee=nt.get(R),K=L.state.lights,Le=L.state.shadowsArray,Ye=K.state.version,De=pe.getParameters(R,K.state,Le,z,ie,L.state.lightProbeGridArray),ke=pe.getProgramCacheKey(De);let et=ee.programs;ee.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?z.environment:null,ee.fog=z.fog;const it=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;ee.envMap=N.get(R.envMap||ee.environment,it),ee.envMapRotation=ee.environment!==null&&R.envMap===null?z.environmentRotation:R.envMapRotation,et===void 0&&(R.addEventListener("dispose",ct),et=new Map,ee.programs=et,ee.programVariants=new Map);let ht=et.get(ke);if(ht!==void 0){if(ee.currentProgram===ht&&ee.lightsStateVersion===Ye)return Mo(R,De),ht}else De.uniforms=pe.getUniforms(R),ne!==null&&R.isNodeMaterial&&ne.build(R,ie,De),R.onBeforeCompile(De,k),ht=pe.acquireProgram(De,ke),et.set(ke,ht),ee.uniforms=De.uniforms;const Qe=ee.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Qe.clippingPlanes=fe.uniform),Mo(R,De),ee.needsLights=Sa(R),ee.lightsStateVersion=Ye,ee.needsLights&&(Qe.ambientLightColor.value=K.state.ambient,Qe.sunLights.value=K.state.sun,Qe.sunLightShadows.value=K.state.sunShadow,Qe.directionalLights.value=K.state.directional,Qe.directionalLightShadows.value=K.state.directionalShadow,Qe.spotLights.value=K.state.spot,Qe.spotLightShadows.value=K.state.spotShadow,Qe.rectAreaLights.value=K.state.rectArea,Qe.ltc_1.value=K.state.rectAreaLTC1,Qe.ltc_2.value=K.state.rectAreaLTC2,Qe.pointLights.value=K.state.point,Qe.pointLightShadows.value=K.state.pointShadow,Qe.hemisphereLights.value=K.state.hemi,Qe.sunShadowMatrix.value=K.state.sunShadowMatrix,Qe.sunShadowCascade.value=K.state.sunShadowCascade,Qe.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Qe.spotLightMatrix.value=K.state.spotLightMatrix,Qe.spotLightMap.value=K.state.spotLightMap,Qe.pointShadowMatrix.value=K.state.pointShadowMatrix),ee.numLightProbeGrids=As(L.state.lightProbeGridArray),ee.currentProgram=ht,ee.uniformsList=null,ht}function Fc(R,z,ie,ee,K){const Le=nt.get(R),Ye=Le.currentProgram.id+","+ee+","+K;let De=Le.programVariants.get(Ye);return De===void 0?(De=Qr(R,z,ie),Le.programVariants.set(Ye,De)):(Le.currentProgram=De,Le.uniformsList=null,Le.outputColorSpace=ee,Le.toneMapping=K),De}function jt(R){if(R.uniformsList===null){const z=R.currentProgram.getUniforms();R.uniformsList=pc.seqWithValue(z.seq,R.uniforms)}return R.uniformsList}function Mo(R,z){const ie=nt.get(R);ie.outputColorSpace=z.outputColorSpace,ie.batching=z.batching,ie.batchingColor=z.batchingColor,ie.instancing=z.instancing,ie.instancingColor=z.instancingColor,ie.instancingMorph=z.instancingMorph,ie.skinning=z.skinning,ie.morphTargets=z.morphTargets,ie.morphNormals=z.morphNormals,ie.morphColors=z.morphColors,ie.morphTargetsCount=z.morphTargetsCount,ie.numClippingPlanes=z.numClippingPlanes,ie.numIntersection=z.numClipIntersection,ie.vertexAlphas=z.vertexAlphas,ie.vertexTangents=z.vertexTangents,ie.toneMapping=z.toneMapping}function Ss(R,z,ie,ee,K){z.isScene!==!0&&(z=Kt),ot.resetTextureUnits();const Le=z.fog,Ye=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?z.environment:null,De=X===null?k.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Et.workingColorSpace,ke=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,et=N.get(ee.envMap||Ye,ke),it=ee.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,ht=!!ie.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Qe=!!ie.morphAttributes.position,pt=!!ie.morphAttributes.normal,Ht=!!ie.morphAttributes.color;let Ft=pr;ee.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Ft=k.toneMapping);const bt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,rn=bt!==void 0?bt.length:0,qe=nt.get(ee),pn=L.state.lights;if(yt===!0&&(tn===!0||R!==C)){const wt=R===C&&ee.id===Y;fe.setState(ee,R,wt)}let Ze=!1,Ii=!1;ee.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==pn.state.version||K.isBatchedMesh&&qe.batching===!1||!K.isBatchedMesh&&qe.batching===!0||K.isBatchedMesh&&qe.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&qe.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&qe.instancing===!1||!K.isInstancedMesh&&qe.instancing===!0||K.isSkinnedMesh&&qe.skinning===!1||!K.isSkinnedMesh&&qe.skinning===!0||K.isInstancedMesh&&qe.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&qe.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&qe.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&qe.instancingMorph===!1&&K.morphTexture!==null||qe.envMap!==et||ee.fog===!0&&qe.fog!==Le||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==fe.numPlanes||qe.numIntersection!==fe.numIntersection)||qe.vertexAlphas!==it||qe.vertexTangents!==ht||qe.morphTargets!==Qe||qe.morphNormals!==pt||qe.morphColors!==Ht||qe.morphTargetsCount!==rn||qe.numLightProbeGrids!==As(L.state.lightProbeGridArray)?Ze=!0:(qe.outputColorSpace!==De||qe.toneMapping!==Ft)&&(Ii=!0):(Ze=!0,qe.__version=ee.version);let mn=qe.currentProgram;(Ze===!0||Ii===!0)&&(mn=Ii===!0?Fc(ee,z,K,De,Ft):Qr(ee,z,K),ne&&ee.isNodeMaterial&&ne.onUpdateProgram(ee,mn,qe));let Sr=!1,mi=!1,Ui=!1;const At=mn.getUniforms(),an=qe.uniforms;if(Ce.useProgram(mn.program)&&(Sr=!0,mi=!0,Ui=!0),ee.id!==Y&&(Y=ee.id,mi=!0),Sr||C!==R){Ce.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),At.setValue(V,"projectionMatrix",R.projectionMatrix),At.setValue(V,"viewMatrix",R.matrixWorldInverse);const zt=At.map.cameraPosition;zt!==void 0&&zt.setValue(V,ln.setFromMatrixPosition(R.matrixWorld)),kt.logarithmicDepthBuffer&&At.setValue(V,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&At.setValue(V,"isOrthographic",R.isOrthographicCamera===!0),C!==R&&(C=R,mi=!0,Ui=!0)}if(qe.needsLights&&(pn.state.sunShadowMap.length>0&&At.setValue(V,"sunShadowMap",pn.state.sunShadowMap,ot),pn.state.directionalShadowMap.length>0&&At.setValue(V,"directionalShadowMap",pn.state.directionalShadowMap,ot),pn.state.spotShadowMap.length>0&&At.setValue(V,"spotShadowMap",pn.state.spotShadowMap,ot),pn.state.pointShadowMap.length>0&&At.setValue(V,"pointShadowMap",pn.state.pointShadowMap,ot)),K.isSkinnedMesh){At.setOptional(V,K,"bindMatrix"),At.setOptional(V,K,"bindMatrixInverse");const wt=K.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),At.setValue(V,"boneTexture",wt.boneTexture,ot))}K.isBatchedMesh&&(At.setOptional(V,K,"batchingTexture"),At.setValue(V,"batchingTexture",K._matricesTexture,ot),At.setOptional(V,K,"batchingIdTexture"),At.setValue(V,"batchingIdTexture",K._indirectTexture,ot),At.setOptional(V,K,"batchingColorTexture"),K._colorsTexture!==null&&At.setValue(V,"batchingColorTexture",K._colorsTexture,ot));const bn=ie.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&B.update(K,ie,mn),(mi||qe.receiveShadow!==K.receiveShadow)&&(qe.receiveShadow=K.receiveShadow,At.setValue(V,"receiveShadow",K.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&z.environment!==null&&(an.envMapIntensity.value=z.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=R3()),mi){if(At.setValue(V,"toneMappingExposure",k.toneMappingExposure),qe.needsLights&&Eo(an,Ui),Le&&ee.fog===!0&&Re.refreshFogUniforms(an,Le),Re.refreshMaterialUniforms(an,ee,me,Ne,L.state.transmissionRenderTarget[R.id]),qe.needsLights&&qe.numLightProbeGrids>0){const wt=I;let zt=0;for(const gn of L.state.lightProbeGridArray)gn.texture!==null&&(wt.textures[zt]=gn.texture,wt.min[zt]=gn.boundingBox.min,wt.max[zt]=gn.boundingBox.max,wt.resolution[zt]=gn.resolution,wt.intensity[zt]=gn.intensity,zt++);for(const gn in wt)wt[gn].length=zt;an.probesSH.value=wt.textures,an.probesMin.value=wt.min,an.probesMax.value=wt.max,an.probesResolution.value=wt.resolution,an.probesIntensity.value=wt.intensity}pc.upload(V,jt(qe),an,ot)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(pc.upload(V,jt(qe),an,ot),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&At.setValue(V,"center",K.center),At.setValue(V,"modelViewMatrix",K.modelViewMatrix),At.setValue(V,"normalMatrix",K.normalMatrix),At.setValue(V,"modelMatrix",K.matrixWorld),ee.uniformsGroups!==void 0){const wt=ee.uniformsGroups;for(let zt=0,gn=wt.length;zt<gn;zt++){const yr=wt[zt];Fe.update(yr,mn),Fe.bind(yr,mn)}}return mn}function Eo(R,z){R.ambientLightColor.needsUpdate=z,R.sunLights.needsUpdate=z,R.sunLightShadows.needsUpdate=z,R.directionalLights.needsUpdate=z,R.directionalLightShadows.needsUpdate=z,R.pointLights.needsUpdate=z,R.pointLightShadows.needsUpdate=z,R.spotLights.needsUpdate=z,R.spotLightShadows.needsUpdate=z,R.rectAreaLights.needsUpdate=z,R.hemisphereLights.needsUpdate=z}function Sa(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return de},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(R,z,ie){const ee=nt.get(R);ee.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),nt.get(R.texture).__webglTexture=z,nt.get(R.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:ie,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,z){const ie=nt.get(R);ie.__webglFramebuffer=z,ie.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(R,z=0,ie=0){X=R,de=z,q=ie;let ee=null,K=!1,Le=!1;if(R){const De=nt.get(R);if(De.__useDefaultFramebuffer!==void 0){Ce.bindFramebuffer(V.FRAMEBUFFER,De.__webglFramebuffer),j.copy(R.viewport),he.copy(R.scissor),Oe=R.scissorTest,Ce.viewport(j),Ce.scissor(he),Ce.setScissorTest(Oe),Y=-1;return}else if(De.__webglFramebuffer===void 0)ot.setupRenderTarget(R);else if(De.__hasExternalTextures)ot.rebindTextures(R,nt.get(R.texture).__webglTexture,nt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const it=R.depthTexture;if(De.__boundDepthTexture!==it){if(it!==null&&nt.has(it)&&(R.width!==it.image.width||R.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ot.setupDepthRenderbuffer(R)}}const ke=R.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Le=!0);const et=nt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(et[z])?ee=et[z][ie]:ee=et[z],K=!0):R.samples>0&&ot.useMultisampledRTT(R)===!1?ee=nt.get(R).__webglMultisampledFramebuffer:Array.isArray(et)?ee=et[ie]:ee=et,j.copy(R.viewport),he.copy(R.scissor),Oe=R.scissorTest}else j.copy(tt).multiplyScalar(me).round(),he.copy(_t).multiplyScalar(me).round(),Oe=Ie;if(ie!==0&&(ee=H),Ce.bindFramebuffer(V.FRAMEBUFFER,ee)&&Ce.drawBuffers(R,ee),Ce.viewport(j),Ce.scissor(he),Ce.setScissorTest(Oe),K){const De=nt.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+z,De.__webglTexture,ie)}else if(Le){const De=z;for(let ke=0;ke<R.textures.length;ke++){const et=nt.get(R.textures[ke]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+ke,et.__webglTexture,ie,De)}}else if(R!==null&&ie!==0){const De=nt.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,De.__webglTexture,ie)}Y=-1};function wo(R){const z=nt.get(R);return(z.__readFormat!==R.format||z.__readType!==R.type)&&(z.__readFormat=R.format,z.__readType=R.type,z.__formatReadable=kt.textureFormatReadable(R.format),z.__typeReadable=kt.textureTypeReadable(R.type)),z}this.readRenderTargetPixels=function(R,z,ie,ee,K,Le,Ye,De=0){if(!(R&&R.isWebGLRenderTarget)){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=nt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ye!==void 0&&(ke=ke[Ye]),Array.isArray(ke)&&(ke=ke[0]),ke){const et=Ce.getBoundFramebuffer(V.READ_FRAMEBUFFER);Ce.bindFramebuffer(V.READ_FRAMEBUFFER,ke);try{const it=R.textures[De],ht=it.format,Qe=it.type;R.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+De);const pt=wo(it);if(pt.__formatReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pt.__typeReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=R.width-ee&&ie>=0&&ie<=R.height-K&&V.readPixels(z,ie,ee,K,Ee.convert(ht),Ee.convert(Qe),Le)}finally{Ce.bindFramebuffer(V.READ_FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(R,z,ie,ee,K,Le,Ye,De=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=nt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ye!==void 0&&(ke=ke[Ye]),Array.isArray(ke)&&(ke=ke[0]),ke)if(z>=0&&z<=R.width-ee&&ie>=0&&ie<=R.height-K){const et=Ce.getBoundFramebuffer(V.READ_FRAMEBUFFER);Ce.bindFramebuffer(V.READ_FRAMEBUFFER,ke);const it=R.textures[De],ht=it.format,Qe=it.type;R.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+De);const pt=wo(it);if(pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ht=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Ht),V.bufferData(V.PIXEL_PACK_BUFFER,Le.byteLength,V.STREAM_READ),V.readPixels(z,ie,ee,K,Ee.convert(ht),Ee.convert(Qe),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),Ce.bindFramebuffer(V.READ_FRAMEBUFFER,et);const Ft=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Wy(V,Ft,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Ht),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Le),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Ht),V.deleteSync(Ft),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,z=null,ie=0){const ee=Math.pow(2,-ie),K=Math.floor(R.image.width*ee),Le=Math.floor(R.image.height*ee),Ye=z!==null?z.x:0,De=z!==null?z.y:0;ot.setTexture2D(R,0),Ce.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,ie,0,0,Ye,De,K,Le),Ce.unbindTexture()},this.copyTextureToTexture=function(R,z,ie=null,ee=null,K=0,Le=0){let Ye,De,ke,et,it,ht,Qe,pt,Ht;const Ft=R.isCompressedTexture?R.mipmaps[Le]:R.image;if(ie!==null)Ye=ie.max.x-ie.min.x,De=ie.max.y-ie.min.y,ke=ie.isBox3?ie.max.z-ie.min.z:1,et=ie.min.x,it=ie.min.y,ht=ie.isBox3?ie.min.z:0;else{const At=Math.pow(2,-K);Ye=Math.floor(R.width*At),De=Math.floor(R.height*At),R.isDataArrayTexture?ke=Ft.depth:R.isData3DTexture?ke=Math.floor(Ft.depth*At):ke=1,et=0,it=0,ht=0}ee!==null?(Qe=ee.x,pt=ee.y,Ht=ee.z):(Qe=0,pt=0,Ht=0);const bt=Ee.convert(z.format),rn=Ee.convert(z.type);let qe;z.isData3DTexture?(ot.setTexture3D(z,0),qe=V.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(ot.setTexture2DArray(z,0),qe=V.TEXTURE_2D_ARRAY):(ot.setTexture2D(z,0),qe=V.TEXTURE_2D),Ce.activeTexture(V.TEXTURE0),Ce.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,z.flipY),Ce.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Ce.pixelStorei(V.UNPACK_ALIGNMENT,z.unpackAlignment);const pn=Ce.getParameter(V.UNPACK_ROW_LENGTH),Ze=Ce.getParameter(V.UNPACK_IMAGE_HEIGHT),Ii=Ce.getParameter(V.UNPACK_SKIP_PIXELS),mn=Ce.getParameter(V.UNPACK_SKIP_ROWS),Sr=Ce.getParameter(V.UNPACK_SKIP_IMAGES);Ce.pixelStorei(V.UNPACK_ROW_LENGTH,Ft.width),Ce.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ft.height),Ce.pixelStorei(V.UNPACK_SKIP_PIXELS,et),Ce.pixelStorei(V.UNPACK_SKIP_ROWS,it),Ce.pixelStorei(V.UNPACK_SKIP_IMAGES,ht);const mi=R.isDataArrayTexture||R.isData3DTexture,Ui=z.isDataArrayTexture||z.isData3DTexture;if(R.isDepthTexture){const At=nt.get(R),an=nt.get(z),bn=nt.get(At.__renderTarget),wt=nt.get(an.__renderTarget);Ce.bindFramebuffer(V.READ_FRAMEBUFFER,bn.__webglFramebuffer),Ce.bindFramebuffer(V.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let zt=0;zt<ke;zt++)mi&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,nt.get(R).__webglTexture,K,ht+zt),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,nt.get(z).__webglTexture,Le,Ht+zt)),V.blitFramebuffer(et,it,et+Ye,it+De,Qe,pt,Qe+Ye,pt+De,V.DEPTH_BUFFER_BIT,V.NEAREST);Ce.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(K!==0||R.isRenderTargetTexture||nt.has(R)){const At=nt.get(R),an=nt.get(z);Ce.bindFramebuffer(V.READ_FRAMEBUFFER,se),Ce.bindFramebuffer(V.DRAW_FRAMEBUFFER,oe);for(let bn=0;bn<ke;bn++)mi?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,At.__webglTexture,K,ht+bn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,At.__webglTexture,K),Ui?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,an.__webglTexture,Le,Ht+bn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,an.__webglTexture,Le),K!==0?V.blitFramebuffer(et,it,et+Ye,it+De,Qe,pt,Qe+Ye,pt+De,V.COLOR_BUFFER_BIT,V.NEAREST):Ui?V.copyTexSubImage3D(qe,Le,Qe,pt,Ht+bn,et,it,Ye,De):V.copyTexSubImage2D(qe,Le,Qe,pt,et,it,Ye,De);Ce.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Ui?R.isDataTexture||R.isData3DTexture?V.texSubImage3D(qe,Le,Qe,pt,Ht,Ye,De,ke,bt,rn,Ft.data):z.isCompressedArrayTexture?V.compressedTexSubImage3D(qe,Le,Qe,pt,Ht,Ft.width,Ft.height,ke,bt,Ft.data):V.texSubImage3D(qe,Le,Qe,pt,Ht,Ye,De,ke,bt,rn,Ft):R.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Le,Qe,pt,Ye,De,bt,rn,Ft.data):R.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Le,Qe,pt,Ft.width,Ft.height,bt,Ft.data):V.texSubImage2D(V.TEXTURE_2D,Le,Qe,pt,Ye,De,bt,rn,Ft);Ce.pixelStorei(V.UNPACK_ROW_LENGTH,pn),Ce.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ze),Ce.pixelStorei(V.UNPACK_SKIP_PIXELS,Ii),Ce.pixelStorei(V.UNPACK_SKIP_ROWS,mn),Ce.pixelStorei(V.UNPACK_SKIP_IMAGES,Sr),Le===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&V.generateMipmap(qe),Ce.unbindTexture()},this.initRenderTarget=function(R){nt.get(R).__webglFramebuffer===void 0&&ot.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ot.setTextureCube(R,0):R.isData3DTexture?ot.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ot.setTexture2DArray(R,0):ot.setTexture2D(R,0),Ce.unbindTexture()},this.resetState=function(){de=0,q=0,X=null,Ce.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}}function b3({className:r,style:e}){const t=St.useRef(null);return St.useEffect(()=>{const a=t.current;let o;const l=new C3({antialias:!1}),u=Math.min(devicePixelRatio,1.5);l.setPixelRatio(u);const d=()=>a.clientWidth||1,h=()=>a.clientHeight||1;l.domElement.style.cssText="display:block;touch-action:none;cursor:crosshair",a.appendChild(l.domElement);const p=new L0,v=new Ti(55,1,.1,60);v.rotation.order="YXZ";const x={uTime:{value:0},uScale:{value:1},uAspect:{value:1},uMouse:{value:new gt(0,.25)},uPower:{value:.7},uTrail:{value:Array.from({length:12},(Ie,He)=>new gt(-He*.035,.25-He*.02))}},_=`
    uniform vec2 uTrail[12];
    vec2 gOff;
    float pow2(float x){ return x*x; }
    // rgb: dispersed colour, a: strength. p is screen space with x scaled by aspect
    vec4 streak(vec2 p, float time){
      p+=vec2(sin(p.y*7.+time*.7)+.5*sin(p.y*17.-time),sin(p.x*6.-time*.5)+.5*sin(p.x*15.+time*.8))*.008;
      float best=99., age=0.; vec2 off=vec2(0.);
      for(int i=0;i<11;i++){
        vec2 a=uTrail[i], ab=uTrail[i+1]-a;
        float h=clamp(dot(p-a,ab)/max(dot(ab,ab),1e-5),0.,1.);
        vec2 v=p-a-ab*h;
        float l=dot(v,v);
        if(l<best){ best=l; off=v; age=(float(i)+h)/11.; }
      }
      // one clean prism spectrum beside a hairline of white light
      float width=.048+age*.068;
      float x=dot(off,vec2(.6,.8))/width;
      float t=x*.95+.5;
      vec3 c=clamp(vec3(exp(-pow2((t-.85)*3.))+.3*exp(-pow2((t-.02)*5.)),exp(-pow2((t-.52)*3.2)),exp(-pow2((t-.2)*3.2))),0.,1.);
      c=mix(c,vec3(dot(c,vec3(.33))),.15);
      c+=vec3(.8,.88,1.)*exp(-pow2((x-.95)*5.))*.55;
      gOff=off;
      float taper=smoothstep(0.,.08,age+.03)*pow2(1.-age*.45);
      return vec4(c, exp(-best/(width*width)*.6)*taper*.5);
    }`,y=_+`
    uniform float uTime,uScale,uAspect,uPower,uSize,uAlpha;
    uniform vec2 uMouse;
    attribute float seed;
    varying vec3 vColor; varying float vAlpha,vStretch;
    uniform float uStretch;
    float bell(float x){ return exp(-x*x); }
    vec3 spectrum(float t){ // 0 violet, 1 red
      return clamp(vec3(
        bell((t-.85)*3.5)+.5*bell((t-.05)*6.),
        bell((t-.52)*3.8),
        bell((t-.2)*3.8)),0.,1.);
    }
    void main(){
      vec3 box=vec3(20.,12.,20.);
      vec3 p=position;
      p.y-=uTime*(4.+seed*1.8);
      p.x+=sin(uTime*.15+seed*6.28)*.03;
      p=mod(p-cameraPosition+box*.5,box)-box*.5+cameraPosition;
      vec4 mv=viewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*mv;

      // the pointer parts the mist
      vec2 d=(gl_Position.xy/gl_Position.w-uMouse)*vec2(uAspect,1.);
      float push=exp(-dot(d,d)*25.);
      gl_Position.xy+=d/(length(d)+.001)*push*.045*gl_Position.w/vec2(uAspect,1.);

      vec4 ribbon=streak(gl_Position.xy/gl_Position.w*vec2(uAspect,1.),uTime);
      float bow=ribbon.a*uPower;
      float reach=exp(-dot(d,d)*3.);
      float twinkle=.75+.25*sin(uTime*(2.+seed*4.)+seed*40.);
      float dist=-mv.z;
      float fade=smoothstep(.6,2.5,dist)*(1.-smoothstep(6.,10.,dist));
      vColor=mix(vec3(.55,.62,.72),ribbon.rgb*1.8,clamp(bow*.8,0.,1.));
      vAlpha=uAlpha*fade*twinkle*(.6+reach*.8+bow*1.2);
      float px=uScale/672.;
      float w=(.9+seed*.8)*uSize*px;
      float h=w*uStretch;
      float coc=min(abs(1.-4.2/max(dist,.6))*3.5*px,9.*px);
      float W=max(w+coc,1.4), H=max(h+coc,1.4);
      vAlpha*=pow(min(1.,w*h/(W*H)),.65);
      vStretch=H/W;
      gl_PointSize=H;
    }`,M=`
    varying vec3 vColor; varying float vAlpha,vStretch;
    void main(){
      vec2 q=gl_PointCoord*2.-1.;
      q.x*=vStretch;
      float tail=max(0.,1.-q.y*q.y);
      if(abs(q.x)>1.) discard;
      gl_FragColor=vec4(vColor,exp(-q.x*q.x*2.5)*tail*tail*vAlpha);
    }`,w=new xr(new fs(2,2),new ji({uniforms:{...x,uProj:{value:v.projectionMatrix},uWorld:{value:v.matrixWorld}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vN; void main(){ vN=position.xy; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:_+`
      uniform float uAspect;
      uniform float uTime,uPower; uniform vec2 uMouse; uniform mat4 uProj,uWorld;
      varying vec2 vN;
      float hash(vec3 p){ return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453); }
      float noise(vec3 p){
        vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
        #define H(x,y,z) hash(i+vec3(x,y,z))
        return mix(mix(mix(H(0,0,0),H(1,0,0),f.x),mix(H(0,1,0),H(1,1,0),f.x),f.y),
                   mix(mix(H(0,0,1),H(1,0,1),f.x),mix(H(0,1,1),H(1,1,1),f.x),f.y),f.z);
      }
      float fbm(vec3 p){ return .55*noise(p)+.3*noise(p*2.1)+.15*noise(p*4.3); }
      float bell(float x){ return exp(-x*x); }
      void main(){
        vec3 ray=normalize(vec3(vN.x/uProj[0][0],vN.y/uProj[1][1],-1.));
        vec3 m=normalize(vec3(uMouse.x/uProj[0][0],uMouse.y/uProj[1][1],-1.));
        vec3 w=mat3(uWorld)*ray;
        vec3 eye=uWorld[3].xyz;
        float d=0.;
        for(int i=0;i<5;i++){
          float k=float(i);
          vec3 q=(eye+w*(2.+k*1.5))*vec3(.85,.32,.85);
          q.y+=uTime*.11; q.x+=noise(q*.7+uTime*.04)*1.4;
          d+=smoothstep(.34,.82,fbm(q))*(1.-k*.13);
        }
        d*=.42;
        float light=bell(distance(ray,m)*1.9);
        float beam=bell((ray.x-m.x*.6)*3.6)*smoothstep(-.6,.7,ray.y);
        vec3 col=vec3(.36,.45,.58)*(d*(.075+light*.22+beam*.16)+beam*.012);
        vec4 ribbon=streak(vN*vec2(uAspect,1.),uTime);
        col+=ribbon.rgb*ribbon.a*uPower*(.19+d*.3);
        col+=(hash(vec3(gl_FragCoord.xy,1.))-.5)/255.;
        gl_FragColor=vec4(col,1.);
      }`}));w.frustumCulled=!1,w.renderOrder=-1,p.add(w);function g(Ie,He,Bt,yt){const tn=new Float32Array(Ie*3),Tt=new Float32Array(Ie);for(let cn=0;cn<Ie;cn++)tn.set([Math.random()*20,Math.random()*12,Math.random()*20],cn*3),Tt[cn]=Math.random();const ln=new Ar;ln.setAttribute("position",new gr(tn,3)),ln.setAttribute("seed",new gr(Tt,1));const Mt=new ji({uniforms:{...x,uSize:{value:He},uAlpha:{value:Bt},uStretch:{value:yt}},vertexShader:y,fragmentShader:M,transparent:!0,depthWrite:!1,blending:rd}),Kt=new AM(ln,Mt);Kt.frustumCulled=!1,p.add(Kt)}const S=d()<700;g(S?26e3:8e4,1.2,.31,8),g(S?5e3:14e3,1.4,.42,25);const b=new L0,F=new Av(-1,1,1,-1,0,1),I=new xr(new fs(2,2));b.add(I);const P=()=>new bi(1,1,{type:Li,depthBuffer:!1}),L=P(),A=P(),D=P(),Q=P(),k=P(),$=(Ie,He)=>new ji({uniforms:Ie,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:He}),ne=$({map:{value:null},d:{value:new gt}},`
      uniform sampler2D map; uniform vec2 d; varying vec2 v;
      void main(){
        vec3 c=texture2D(map,v).rgb*.227;
        c+=(texture2D(map,v+d*1.385).rgb+texture2D(map,v-d*1.385).rgb)*.316;
        c+=(texture2D(map,v+d*3.231).rgb+texture2D(map,v-d*3.231).rgb)*.07;
        gl_FragColor=vec4(c,1.);
      }`),H=$({uTrail:x.uTrail,uAspect:x.uAspect,uPower:x.uPower,s:{value:L.texture},g1:{value:D.texture},g2:{value:k.texture},uTime:x.uTime},_+`
      uniform float uAspect,uPower;
      uniform sampler2D s,g1,g2; uniform float uTime; varying vec2 v;
      void main(){
        float lens=streak((v*2.-1.)*vec2(uAspect,1.),uTime).a*uPower*2.;
        vec2 bend=gOff*lens*.35/vec2(uAspect,1.);
        vec3 c=vec3(texture2D(s,v-bend*1.25).r,texture2D(s,v-bend).g,texture2D(s,v-bend*.75).b)*(1.+lens*.35)+texture2D(g1,v).rgb*.55+texture2D(g2,v).rgb*.75;
        c=1.-exp(-c*1.15);
        c*=1.-.55*smoothstep(.3,.85,distance(v,vec2(.5)));
        c+=(fract(sin(dot(gl_FragCoord.xy+fract(uTime),vec2(12.99,78.23)))*43758.5)-.5)*.012;
        gl_FragColor=vec4(c,1.);
      }`);function se(Ie,He){I.material=Ie,l.setRenderTarget(He),l.render(b,F)}function oe(Ie,He,Bt){ne.uniforms.map.value=Ie.texture,ne.uniforms.d.value.set(1/He.width,0),se(ne,He),ne.uniforms.map.value=He.texture,ne.uniforms.d.value.set(0,1/He.height),se(ne,Bt)}const de=new yM([[0,0,6],[1.5,.3,2],[0,-.2,-2],[-1.5,.2,2]].map(Ie=>new ae(...Ie)),!0),q=new gt(0,.25);let X=0,Y=0,C=0,j=null,he=-10,Oe=0,J=0,ve=!matchMedia("(prefers-reduced-motion: reduce)").matches;const xe=l.domElement;function Ne(Ie){const He=xe.getBoundingClientRect();q.set((Ie.clientX-He.left)/He.width*2-1,1-(Ie.clientY-He.top)/He.height*2),he=Oe}xe.addEventListener("pointermove",Ie=>{Ne(Ie),j&&(X+=(Ie.clientX-j[0])*.003,Y=Math.max(-.6,Math.min(.6,Y+(Ie.clientY-j[1])*.003)),j=[Ie.clientX,Ie.clientY])}),xe.addEventListener("pointerdown",Ie=>{Ne(Ie),Ie.pointerType==="mouse"&&(j=[Ie.clientX,Ie.clientY],xe.setPointerCapture(Ie.pointerId))}),xe.addEventListener("pointerup",()=>j=null),xe.addEventListener("pointercancel",()=>j=null),xe.addEventListener("wheel",Ie=>{C-=Ie.deltaY*.005},{passive:!0}),a.addEventListener("keydown",o=Ie=>{Ie.code==="Space"&&(ve=!ve,Ie.preventDefault()),Ie.key==="ArrowUp"&&(C+=.5),Ie.key==="ArrowDown"&&(C-=.5),Ie.key==="ArrowLeft"&&(X+=.1),Ie.key==="ArrowRight"&&(X-=.1)});function me(){l.setSize(d(),h()),v.aspect=x.uAspect.value=d()/h(),v.updateProjectionMatrix(),x.uScale.value=h()*u/(2*Math.tan(v.fov*Math.PI/360))}function Ke(){const Ie=Math.max(8,Math.floor(d()*u)),He=Math.max(8,Math.floor(h()*u));L.setSize(Ie,He),A.setSize(Ie>>2,He>>2),D.setSize(Ie>>2,He>>2),Q.setSize(Ie>>3,He>>3),k.setSize(Ie>>3,He>>3)}const Wt=new ResizeObserver(()=>{me(),Ke()});Wt.observe(a),me(),Ke();let tt=performance.now(),_t=0;return l.setAnimationLoop(Ie=>{const He=Math.max(0,Math.min((Ie-tt)/1e3,.05));tt=Ie,Oe+=He,ve&&(J+=He/110);const Bt=1-Math.exp(-He*5);x.uTime.value=Oe,x.uMouse.value.lerp(q,Bt);const yt=x.uTrail.value,tn=x.uMouse.value;yt[0].set(tn.x*x.uAspect.value,tn.y);const Tt=1-Math.exp(-He*11);for(let Mt=1;Mt<12;Mt++)yt[Mt].x+=(yt[Mt-1].x-.032-yt[Mt].x)*Tt,yt[Mt].y+=(yt[Mt-1].y-.018+Math.sin(Oe*.9+Mt*.8)*.008-yt[Mt].y)*Tt;const ln=Oe-he>3;x.uPower.value+=((ln?.55:1)-x.uPower.value)*Bt*.4,_t+=(C-_t)*Bt,de.getPointAt(J%1,v.position),v.position.x-=Math.sin(X)*_t,v.position.z-=Math.cos(X)*_t,v.rotation.set(Y+x.uMouse.value.y*.03,X-x.uMouse.value.x*.05+Math.sin(J*6.283)*.2,0),l.setRenderTarget(L),l.render(p,v),oe(L,A,D),oe(D,Q,k),se(H,null)}),()=>{l.setAnimationLoop(null),Wt.disconnect(),a.removeEventListener("keydown",o),p.traverse(Ie=>{Ie.geometry?.dispose(),Ie.material?.dispose()}),[L,A,D,Q,k].forEach(Ie=>Ie.dispose()),[ne,H,I.geometry].forEach(Ie=>Ie.dispose()),l.dispose(),l.forceContextLoss(),xe.remove()}},[]),O.jsx("div",{ref:t,tabIndex:0,"aria-label":"Misty rain with a refraction streak that follows the pointer",className:r,style:{width:"100%",height:"100vh",overflow:"hidden",background:"#000",...e}})}const P3=()=>O.jsx(O.Fragment,{children:O.jsxs("header",{className:"section header",id:"home",children:[O.jsx(b3,{className:"header-sketch",style:{height:"100%"}}),O.jsx("div",{className:"container",children:O.jsxs("div",{className:"header-wrapper",children:[O.jsx(Pi,{children:O.jsx("h1",{children:Qn.headername})}),O.jsx(Pi,{delay:500,children:O.jsx("button",{className:"primary-btn",children:O.jsx(ns,{to:"#contact",children:"Work with me (◔◡◔)"})})})]})})]})}),L3=({videoSrcURL:r,videoTitle:e,paragraph:t,projectLink:a,isHorizontal:o})=>O.jsxs(O.Fragment,{children:[O.jsx("div",{className:`iframe-container ${o?"horizontal":""}`,children:O.jsx("iframe",{className:"responsive-iframe",src:r,title:e,allow:"accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",frameBorder:"0",webkitallowfullscreen:"true",mozallowfullscreen:"true",allowFullScreen:!0})}),O.jsxs("div",{className:"video-content",children:[O.jsx("h2",{className:"header",children:e}),t,a?O.jsx("a",{href:a,target:"_blank",rel:"noopener noreferrer",className:"btn",children:"Explore"}):null]})]}),Nv=({hide:r,videoSrcURL:e,videoTitle:t,paragraph:a,projectLink:o,modalClass:l,ariaAttr:u,isHorizontal:d,layout:h})=>O.jsxs(O.Fragment,{children:[O.jsx("div",{className:`modal-overlay ${l}`,"aria-hidden":"true"}),O.jsx("div",{className:`modal ${l}`,"aria-modal":!0,"aria-hidden":u,tabIndex:-1,role:"dialog",children:O.jsxs("div",{className:"modal-wrapper",children:[O.jsx("div",{className:"modal-header",children:O.jsx("button",{type:"button",className:"modal-close-button","aria-label":"Close",onClick:r,children:O.jsx("span",{"aria-hidden":"true",children:"✕"})})}),O.jsx("div",{className:`modal-content ${h==="stacked"?"stacked":""}`,children:O.jsx(L3,{videoTitle:t,paragraph:a,videoSrcURL:e,projectLink:o,isHorizontal:d})})]})})]}),D3=()=>{const[r,e]=St.useState(!1),t=l=>{if(r===l)return e(null);e(l)},a=()=>{let l=document.getElementById("slider");l.scrollLeft=l.scrollLeft-500},o=()=>{let l=document.getElementById("slider");l.scrollLeft=l.scrollLeft+500};return O.jsxs("div",{className:"section",id:"work",tabIndex:-1,children:[O.jsx("div",{className:"container",children:O.jsxs("div",{className:"work-wrapper",children:[O.jsxs(Pi,{children:[O.jsx("h1",{children:Qn.workHeading}),O.jsx("p",{className:"work-headline",children:Qn.workPara})]}),O.jsxs("div",{className:"grid-container",children:[O.jsx("div",{className:"arrows left",role:"button","aria-label":"arrow left",tabIndex:0,onClick:a,onKeyDown:a}),O.jsx("div",{className:"grid work",id:"slider",children:Qn.projects.map((l,u)=>O.jsx(O.Fragment,{children:O.jsx("button",{className:`modal-thumbnails ${r===u?"active":""}`,onClick:()=>t(u),children:O.jsx(Pi,{children:O.jsx("img",{loading:"lazy",src:l.videoThumb,alt:`Thumbnail for "${l.videoTitle}"`,title:l.videoTitle})})},l.index)}))}),O.jsx("div",{className:"arrows right",role:"button","aria-label":"arrow right",tabindex:0,onClick:o,onKeyDown:o})]})]})}),Qn.projects.map((l,u)=>O.jsx(O.Fragment,{children:r===u&&O.jsx(Nv,{hide:()=>t(!1),modalClass:`${r===u?"open":"closed"}`,ariaAttr:`${r===u?"false":"true"}`,videoTitle:l.videoTitle,paragraph:l.paragraph,videoSrcURL:l.videoSrcURL,projectLink:l.projectLink,isHorizontal:l.isHorizontal,layout:l.layout},l.index)}))]})},N3=()=>{const[r,e]=St.useState(!1),t=l=>{if(r===l)return e(null);e(l)},a=()=>{let l=document.getElementById("slider2");l.scrollLeft=l.scrollLeft-500},o=()=>{let l=document.getElementById("slider2");l.scrollLeft=l.scrollLeft+500};return O.jsxs("div",{className:"section",id:"work",tabIndex:-1,children:[O.jsx("div",{className:"container",children:O.jsx("div",{className:"work-wrapper",children:O.jsxs("div",{className:"grid-container",children:[O.jsx("div",{className:"arrows left",role:"button","aria-label":"arrow left",tabindex:0,onClick:a,onKeyDown:a}),O.jsx("div",{className:"grid work",id:"slider2",children:Qn.projects2.map((l,u)=>O.jsx(O.Fragment,{children:O.jsx("button",{className:`modal-thumbnails ${r===u?"active":""}`,onClick:()=>t(u),children:O.jsx(Pi,{children:O.jsx("img",{loading:"lazy",src:l.videoThumb,alt:`Thumbnail for "${l.videoTitle}"`,title:l.videoTitle})})},l.index)}))}),O.jsx("div",{className:"arrows right",role:"button","aria-label":"arrow right",tabindex:0,onClick:o,onKeyDown:o})]})})}),Qn.projects2.map((l,u)=>O.jsx(O.Fragment,{children:r===u&&O.jsx(Nv,{hide:()=>t(!1),modalClass:`${r===u?"open":"closed"}`,ariaAttr:`${r===u?"false":"true"}`,videoTitle:l.videoTitle,paragraph:l.paragraph,videoSrcURL:l.videoSrcURL,projectLink:l.projectLink,isHorizontal:l.isHorizontal,layout:l.layout},l.index)}))]})},I3=()=>O.jsx("div",{className:"secion",id:"about",tabIndex:-1,children:O.jsx("div",{className:"container",children:O.jsxs("div",{className:"about-section",children:[O.jsxs("div",{className:"content",children:[O.jsx(Pi,{children:O.jsx("h1",{children:"Hi hi hi ʘ‿ʘ"})}),Qn.aboutParagraph]}),O.jsx("div",{className:"image-wrapper",children:O.jsx("div",{className:"about-img",children:O.jsx(Pi,{children:O.jsx("img",{loading:"lazy",src:Qn.aboutImage,alt:"about"})})})})]})})}),U3=()=>O.jsx("div",{className:"section",children:O.jsx("div",{className:"container",children:O.jsxs("div",{className:"clients-container",children:[O.jsx(Pi,{children:O.jsx("h1",{})}),O.jsx("div",{className:"clients-grid",children:Qn.clients.map((r,e)=>O.jsx("div",{className:"client",children:O.jsxs(Pi,{children:[O.jsx("img",{loading:"lazy",src:r.img,alt:"css"}),O.jsx("h3",{children:r.title}),O.jsxs("p",{children:[r.para," ",r.url?O.jsx("a",{className:"link",href:r.url,children:"view ›"}):null]})]})},e))})]})})}),F3=({heading:r,paragraph:e,imgUrl:t,projectLink:a})=>O.jsx("div",{loading:"lazy",className:"card",style:{backgroundImage:"linear-gradient(to bottom, rgba(245, 246, 252, 0), rgba(0, 0, 0, 0.2)),url("+t+")"},children:O.jsxs("div",{className:"content",children:[O.jsx("h1",{className:"header",children:r}),O.jsx("p",{className:"text",children:e}),a?O.jsx("a",{href:a,target:"_blank",rel:"noopener noreferrer",className:"btn",children:"Explore"}):null]})}),O3=()=>O.jsx("div",{className:"section",id:"promotion",children:O.jsx("div",{className:"container",children:O.jsxs("div",{className:"promotion-wrapper",children:[O.jsx(Pi,{children:O.jsx("h1",{children:Qn.promotionHeading})}),O.jsx("p",{children:Qn.promotionPara}),O.jsx("div",{className:"grid promo",children:Qn.codepens.map((r,e)=>O.jsx(F3,{heading:r.heading,paragraph:r.paragraph,imgUrl:r.imgUrl,projectLink:r.projectLink},e))})]})})}),B3=()=>O.jsx("section",{className:"section",id:"contact",children:O.jsx("div",{className:"container",children:O.jsxs("div",{className:"contact-container",children:[O.jsx(Pi,{children:O.jsx("h1",{children:"Contact"})}),O.jsxs("h2",{className:"email-link",children:[" 📟 ",O.jsx("a",{className:"email-link",href:"mailto: hello@blraj.com",children:"hello@blraj.com"})]}),O.jsx("div",{className:"social-icons",children:Qn.social.map((r,e)=>O.jsx("a",{href:r.url,target:"_blank",rel:"noopener noreferrer",children:r.title},e))})]})})});function k3(){return O.jsx("div",{style:{position:"fixed",inset:0,width:"100%",height:"100%",background:"#000"},children:O.jsx("iframe",{src:"https://crystalcollectiongame.netlify.app/",title:"Crystal Collection Game",style:{width:"100%",height:"100%",border:"none",display:"block"},allow:"fullscreen; autoplay"})})}function z3(){return window.location.pathname==="/crystalcollectiongame"?O.jsx(k3,{}):O.jsxs(O.Fragment,{children:[O.jsx(P3,{}),O.jsx(Bx,{}),O.jsx(D3,{}),O.jsx(N3,{}),O.jsx(I3,{}),O.jsx(U3,{}),O.jsx(O3,{}),O.jsx(B3,{}),O.jsx("div",{className:"App"})]})}Mx.createRoot(document.getElementById("root")).render(O.jsx($d.StrictMode,{children:O.jsx(z3,{})}));
